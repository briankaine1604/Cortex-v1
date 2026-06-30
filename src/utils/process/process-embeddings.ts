import { createGoogleGenerativeAI } from '@ai-sdk/google'
import { embed } from 'ai'
import { env } from 'cloudflare:workers'

export async function processEmbedding(
  text: string,
  itemId: string,
  userId: string,
): Promise<void> {
  const google = createGoogleGenerativeAI({
    apiKey: env.GEMINI_API_KEY,
  })

  const truncated = text.slice(0, 1500)

  const { embedding } = await embed({
    model: google.embedding('gemini-embedding-001'),
    value: truncated,
    providerOptions: {
      google: {
        taskType: 'RETRIEVAL_DOCUMENT',
        outputDimensionality: 768,
      },
    },
  })

  await env.VECTORIZE.upsert([
    {
      id: itemId,
      values: embedding,
      metadata: {
        userId,
      },
    },
  ])

  console.log(
    '[embedding] upserted to vectorize for itemId:',
    itemId,
    'userId:',
    userId,
  )
}
