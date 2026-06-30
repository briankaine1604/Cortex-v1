import type { WorkflowEvent, WorkflowStep } from 'cloudflare:workers'
import { WorkflowEntrypoint } from 'cloudflare:workers'
import { updateItem } from '../items.server'
import { processAi } from './process-ai'
import { processEmbedding } from './process-embeddings'

type ProcessItemParams = {
  itemId: string
  userId: string
  type: 'URL' | 'NOTE' | 'PDF'
  content: string
}

export class ProcessItemWorkflow extends WorkflowEntrypoint<ProcessItemParams> {
  async run(event: WorkflowEvent<ProcessItemParams>, step: WorkflowStep) {
    const { itemId, userId, type, content } = event.payload

    const aiResult = await step.do(
      'generate ai metadata',
      {
        retries: { limit: 3, delay: '5 seconds', backoff: 'exponential' },
      },
      async () => {
        return await processAi(content, type)
      },
    )

    await step.do(
      'update item in d1',
      {
        retries: { limit: 3, delay: '3 seconds', backoff: 'linear' },
      },
      async () => {
        await updateItem(itemId, {
          title: aiResult.title,
          summary: aiResult.summary,
          tags: aiResult.tags,
        })
        return { updated: true }
      },
    )

    await step.do(
      'upsert embedding to vectorize',
      {
        retries: { limit: 3, delay: '5 seconds', backoff: 'exponential' },
      },
      async () => {
        const textToEmbed = `${aiResult.title}\n${aiResult.summary}\n${content.slice(0, 500)}`
        await processEmbedding(textToEmbed, itemId, userId)
        return { embedded: true }
      },
    )
  }
}
