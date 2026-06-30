import { items, messages } from '#/db/schema'
import { getDb } from '../db'
import { eq } from 'drizzle-orm'

type CreateItemInput = {
  userId: string
  type: 'URL' | 'NOTE' | 'PDF'
  title?: string
  content?: string
  summary?: string
  sourceUrl?: string
  fileKey?: string
  tags?: string[]
}

export async function createItem(data: CreateItemInput) {
  const db = getDb()
  try {
    const result = await db
      .insert(items)
      .values({
        userId: data.userId,
        type: data.type,
        title: data.title ?? null,
        content: data.content ?? null,
        sourceUrl: data.sourceUrl ?? null,
        fileKey: data.fileKey ?? null,
        tags: data.tags ? JSON.stringify(data.tags) : null,
      })
      .returning()
    return result[0]
  } catch (error) {
    console.error('[createItem] failed:', error)
    throw error
  }
}

export async function getItemsByUser(userId: string) {
  const db = getDb()
  return db.query.items.findMany({
    where: eq(items.userId, userId),
    orderBy: (fields, { desc }) => [desc(fields.createdAt)],
  })
}

export async function getItemById(id: string) {
  const db = getDb()
  return db.query.items.findFirst({
    where: eq(items.id, id),
  })
}

export async function deleteItem(id: string) {
  const db = getDb()
  try {
    return await db.delete(items).where(eq(items.id, id)).returning()
  } catch (error) {
    console.error('[deleteItem] failed:', error)
    throw error
  }
}

export async function updateItem(id: string, data: Partial<CreateItemInput>) {
  const db = getDb()
  try {
    return await db
      .update(items)
      .set({
        ...data,
        tags: data.tags ? JSON.stringify(data.tags) : undefined,
        summary: data.summary ?? undefined,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(items.id, id))
      .returning()
  } catch (error) {
    console.error('[updateItem] failed:', error)
    throw error
  }
}

export async function getMessagesByItem(itemId: string) {
  const db = getDb()
  return db.query.messages.findMany({
    where: eq(messages.itemId, itemId),
    orderBy: (fields, { asc }) => [asc(fields.createdAt)],
  })
}

export async function saveMessage(
  itemId: string,
  userId: string,
  role: 'user' | 'ai',
  content: string,
) {
  const db = getDb()
  return db
    .insert(messages)
    .values({ itemId, userId, role, content })
    .returning()
}
