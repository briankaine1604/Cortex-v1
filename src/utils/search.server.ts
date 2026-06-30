import { createGoogleGenerativeAI } from '@ai-sdk/google'
import { embed } from 'ai'
import { env } from 'cloudflare:workers'
import { getDb } from '../db'
import { items } from '#/db/schema'
import { inArray, eq, and, sql } from 'drizzle-orm'

const cache = new Map<string, { results: any[]; expires: number }>()
const MAX_CACHE_SIZE = 100

export async function searchItems(query: string, userId: string, topK = 10) {
  const startTime = Date.now()
  const normalizedQuery = query.toLowerCase().trim()
  const cacheKey = `${userId}:${normalizedQuery}`

  const cached = cache.get(cacheKey)
  if (cached && cached.expires > Date.now()) {
    console.log(`[search] cache hit (${Date.now() - startTime}ms)`)
    return cached.results
  }

  const db = getDb()

  const keywordResults = await db.query.items.findMany({
    where: and(
      eq(items.userId, userId),
      sql`LOWER(${items.title}) LIKE ${`%${normalizedQuery}%`} 
          OR LOWER(${items.content}) LIKE ${`%${normalizedQuery}%`}`,
    ),
    limit: topK,
  })

  if (normalizedQuery.length < 5) {
    console.log(`[search] keyword-only path (${Date.now() - startTime}ms)`)
    return keywordResults
  }

  const google = createGoogleGenerativeAI({ apiKey: env.GEMINI_API_KEY })
  const { embedding } = await embed({
    model: google.embedding('gemini-embedding-001'),
    value: query,
    providerOptions: {
      google: { taskType: 'RETRIEVAL_QUERY', outputDimensionality: 768 },
    },
  })

  const vectorResponse = await env.VECTORIZE.query(embedding, {
    topK: topK * 3,
    filter: { userId },
    returnMetadata: 'none',
  })

  // ✅ Change 1: dynamic threshold based on query length
  const threshold =
    normalizedQuery.length < 8 ? 0.55 : normalizedQuery.length < 20 ? 0.5 : 0.45
  const matches = vectorResponse.matches.filter((m) => m.score > threshold)

  let vectorResults: any[] = []
  if (matches.length > 0) {
    const ids = matches.map((m) => m.id)
    const rows = await db.query.items.findMany({
      where: and(inArray(items.id, ids), eq(items.userId, userId)),
    })
    const scoreMap = Object.fromEntries(matches.map((m) => [m.id, m.score]))
    vectorResults = rows.map((item) => ({
      ...item,
      score: scoreMap[item.id] ?? 0,
    }))
  }

  const seenIds = new Set<string>()
  const merged: any[] = []

  for (const item of vectorResults) {
    seenIds.add(item.id)
    merged.push(item)
  }

  for (const item of keywordResults) {
    if (!seenIds.has(item.id)) {
      // ✅ Change 2: title exact match scores higher than a weak vector hit
      const titleMatch = item.title?.toLowerCase().includes(normalizedQuery)
      merged.push({ ...item, score: titleMatch ? 0.72 : 0.52 })
      seenIds.add(item.id)
    }
  }

  const finalResults = merged.sort((a, b) => b.score - a.score).slice(0, topK)

  if (cache.size >= MAX_CACHE_SIZE) {
    const firstKey = cache.keys().next().value
    if (firstKey) cache.delete(firstKey)
  }

  cache.set(cacheKey, {
    results: finalResults,
    expires: Date.now() + 5 * 60 * 1000,
  })

  console.log(
    `[search] threshold:${threshold} vector:${vectorResults.length} keyword:${keywordResults.length} merged:${finalResults.length} (${Date.now() - startTime}ms)`,
  )
  return finalResults
}
