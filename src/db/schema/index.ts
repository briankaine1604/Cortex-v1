import { relations } from 'drizzle-orm'
import { items, collections, collectionItems } from './app'

export * from './auth'
export * from './app'

export const collectionItemsRelations = relations(
  collectionItems,
  ({ one }) => ({
    item: one(items, {
      fields: [collectionItems.itemId],
      references: [items.id],
    }),
    collection: one(collections, {
      fields: [collectionItems.collectionId],
      references: [collections.id],
    }),
  }),
)
