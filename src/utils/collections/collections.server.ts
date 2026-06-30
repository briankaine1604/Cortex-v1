import { getDb } from '#/db/index.ts'
import { collections, collectionItems } from '#/db/schema'
import { eq, and } from 'drizzle-orm'

export const FIXED_COLLECTIONS = [
  {
    name: 'Technology & Engineering',
    description: 'Software, hardware, and engineering topics',
  },
  {
    name: 'Science & Research',
    description: 'Scientific papers, studies, and discoveries',
  },
  {
    name: 'Business & Finance',
    description: 'Markets, startups, strategy, and money',
  },
  {
    name: 'Health & Wellness',
    description: 'Mental and physical health, fitness, nutrition',
  },
  {
    name: 'Design & Creativity',
    description: 'UI/UX, art, architecture, and creative work',
  },
  {
    name: 'Personal Development',
    description: 'Productivity, learning, habits, and mindset',
  },
  {
    name: 'Politics & Society',
    description: 'News, policy, culture, and world affairs',
  },
  {
    name: 'Arts & Culture',
    description: 'Music, film, literature, and entertainment',
  },
  {
    name: 'Reference & Tools',
    description: 'Docs, tools, cheatsheets, and resources',
  },
  {
    name: 'Miscellaneous',
    description: 'Everything that does not fit elsewhere',
  },
]

export async function seedCollectionsForUser(userId: string) {
  const db = getDb()
  try {
    const rows = FIXED_COLLECTIONS.map((c) => ({
      userId,
      name: c.name,
      description: c.description,
    }))
    return await db.insert(collections).values(rows).returning()
  } catch (error) {
    console.error('[seedCollectionsForUser] failed:', error)
    throw error
  }
}

export async function getCollectionsByUser(userId: string) {
  const db = getDb()
  return db.query.collections.findMany({
    where: eq(collections.userId, userId),
    orderBy: (fields, { asc }) => [asc(fields.name)],
  })
}

export async function getCollectionById(id: string) {
  const db = getDb()
  return db.query.collections.findFirst({
    where: eq(collections.id, id),
  })
}

export async function assignItemToCollection(
  collectionId: string,
  itemId: string,
) {
  const db = getDb()
  try {
    return await db
      .insert(collectionItems)
      .values({ collectionId, itemId })
      .returning()
  } catch (error) {
    console.error('[assignItemToCollection] failed:', error)
    throw error
  }
}

export async function reassignItemCollection(
  itemId: string,
  oldCollectionId: string,
  newCollectionId: string,
) {
  const db = getDb()
  try {
    await db
      .delete(collectionItems)
      .where(
        and(
          eq(collectionItems.itemId, itemId),
          eq(collectionItems.collectionId, oldCollectionId),
        ),
      )
    return await db
      .insert(collectionItems)
      .values({ collectionId: newCollectionId, itemId })
      .returning()
  } catch (error) {
    console.error('[reassignItemCollection] failed:', error)
    throw error
  }
}

export async function getItemsByCollection(collectionId: string) {
  const db = getDb()
  return db.query.collectionItems.findMany({
    where: eq(collectionItems.collectionId, collectionId),
    with: { item: true },
  })
}

export async function getCollectionForItem(itemId: string) {
  const db = getDb()
  return db.query.collectionItems.findFirst({
    where: eq(collectionItems.itemId, itemId),
  })
}
