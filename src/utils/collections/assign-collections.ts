import { createGoogleGenerativeAI } from '@ai-sdk/google'
import { generateText, Output } from 'ai'
import { z } from 'zod/v4'
import { env } from 'cloudflare:workers'
import { FIXED_COLLECTIONS } from './collections.server'

const collectionNames = FIXED_COLLECTIONS.map((c) => c.name) as [
  string,
  ...string[],
]

export async function assignCollection(item: {
  title?: string | null
  summary?: string | null
  tags?: string | null
}): Promise<string> {
  const google = createGoogleGenerativeAI({ apiKey: env.GEMINI_API_KEY })

  const { output: experimental_output } = await generateText({
    model: google('gemini-2.5-flash'),
    experimental_output: Output.object({
      schema: z.object({
        collection: z.enum(collectionNames),
      }),
    }),
    prompt: `
You are a content classifier for a personal knowledge app.

Given the item below, pick the single best collection from this list:
${collectionNames.map((n, i) => `${i + 1}. ${n}`).join('\n')}

Item:
Title: ${item.title ?? 'N/A'}
Summary: ${item.summary ?? 'N/A'}
Tags: ${item.tags ?? 'N/A'}

Respond with the exact collection name that best fits. If nothing fits well, use "Miscellaneous".
    `.trim(),
  })

  return experimental_output.collection
}
