import { createServerFn } from '@tanstack/react-start'
import { getRequest } from '@tanstack/react-start/server'
import { auth } from '#/lib/auth'
import { env } from 'cloudflare:workers'
import {
  createItem,
  getItemsByUser,
  getItemById,
  deleteItem,
  updateItem,
  getMessagesByItem,
  saveMessage,
} from './items.server'
import { extractUrl } from './extract-url'
import { chatWithItem } from './chat.item'
import { searchItems } from './search.server'

type CreateItemInput = {
  type: 'URL' | 'NOTE' | 'PDF'
  title?: string
  content?: string
  sourceUrl?: string
  fileKey?: string
  tags?: string[]
}

async function getSession() {
  const request = getRequest()
  const session = await auth.api.getSession({ headers: request.headers })
  if (!session) throw new Error('Unauthorized')
  return session
}

async function triggerProcessing(params: {
  itemId: string
  userId: string
  type: 'URL' | 'NOTE' | 'PDF'
  content: string
}) {
  await env.PROCESS_ITEM_WORKFLOW.create({
    id: `process-${params.itemId}`,
    params,
  })
}

export const createNoteFn = createServerFn({ method: 'POST' })
  .inputValidator(
    (data: { title?: string; content: string; tags: string[] }) => data,
  )
  .handler(async ({ data }) => {
    const session = await getSession()

    const item = await createItem({
      userId: session.user.id,
      type: 'NOTE',
      title: data.title || undefined,
      content: data.content,
      tags: data.tags,
    })

    await triggerProcessing({
      itemId: item.id,
      userId: session.user.id,
      type: 'NOTE',
      content: data.content,
    })

    return item
  })

export const createUrlFn = createServerFn({ method: 'POST' })
  .inputValidator((data: { url: string; tags: string[] }) => data)
  .handler(async ({ data }) => {
    const session = await getSession()
    const content = await extractUrl(data.url)

    const item = await createItem({
      userId: session.user.id,
      type: 'URL',
      sourceUrl: data.url,
      content,
      tags: data.tags,
    })

    await triggerProcessing({
      itemId: item.id,
      userId: session.user.id,
      type: 'URL',
      content,
    })

    return item
  })

export const createItemFn = createServerFn({ method: 'POST' })
  .inputValidator((data: CreateItemInput) => data)
  .handler(async ({ data }) => {
    const session = await getSession()
    const item = await createItem({ ...data, userId: session.user.id })

    const textToProcess = data.content ?? data.sourceUrl ?? ''
    if (textToProcess) {
      await triggerProcessing({
        itemId: item.id,
        userId: session.user.id,
        type: data.type,
        content: textToProcess,
      })
    }

    return item
  })

export const getItemsByUserFn = createServerFn({ method: 'GET' }).handler(
  async () => {
    const session = await getSession()
    return getItemsByUser(session.user.id)
  },
)

export const getItemByIdFn = createServerFn({ method: 'GET' })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const item = await getItemById(data.id)
    return item ?? null
  })

export const deleteItemFn = createServerFn({ method: 'POST' })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    return deleteItem(data.id)
  })

export const updateItemFn = createServerFn({ method: 'POST' })
  .inputValidator(
    (data: { id: string; updates: Partial<CreateItemInput> }) => data,
  )
  .handler(async ({ data }) => {
    return updateItem(data.id, data.updates)
  })

export const searchItemsFn = createServerFn({ method: 'GET' })
  .inputValidator((data: { query: string }) => data)
  .handler(async ({ data }) => {
    const session = await getSession()
    return searchItems(data.query, session.user.id)
  })

export const chatWithItemFn = createServerFn({ method: 'POST' })
  .inputValidator(
    (data: {
      itemContent: string
      question: string
      history: { role: 'user' | 'ai'; text: string }[]
    }) => data,
  )
  .handler(async ({ data }) => {
    const answer = await chatWithItem(
      data.itemContent,
      data.question,
      data.history,
    )
    return { answer }
  })

export const getMessagesByItemFn = createServerFn({ method: 'GET' })
  .inputValidator((data: { itemId: string }) => data)
  .handler(async ({ data }) => {
    return getMessagesByItem(data.itemId)
  })

export const saveMessageFn = createServerFn({ method: 'POST' })
  .inputValidator(
    (data: {
      itemId: string
      userId: string
      role: 'user' | 'ai'
      content: string
    }) => data,
  )
  .handler(async ({ data }) => {
    return saveMessage(data.itemId, data.userId, data.role, data.content)
  })
