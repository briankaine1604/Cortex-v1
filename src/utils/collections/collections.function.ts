import { createServerFn } from '@tanstack/react-start'
import { getRequest } from '@tanstack/react-start/server'
import { auth } from '#/lib/auth'
import {
  getCollectionsByUser,
  getCollectionById,
  getItemsByCollection,
  getCollectionForItem,
  assignItemToCollection,
  reassignItemCollection,
  seedCollectionsForUser,
} from './collections.server'

async function getSession() {
  const request = getRequest()
  const session = await auth.api.getSession({ headers: request.headers })
  if (!session) throw new Error('Unauthorized')
  return session
}

export const getCollectionsByUserFn = createServerFn({ method: 'GET' }).handler(
  async () => {
    const session = await getSession()
    return getCollectionsByUser(session.user.id)
  },
)

export const getCollectionByIdFn = createServerFn({ method: 'GET' })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    return getCollectionById(data.id)
  })

export const getItemsByCollectionFn = createServerFn({ method: 'GET' })
  .inputValidator((data: { collectionId: string }) => data)
  .handler(async ({ data }) => {
    return getItemsByCollection(data.collectionId)
  })

export const getCollectionForItemFn = createServerFn({ method: 'GET' })
  .inputValidator((data: { itemId: string }) => data)
  .handler(async ({ data }) => {
    return getCollectionForItem(data.itemId)
  })

export const assignItemToCollectionFn = createServerFn({ method: 'POST' })
  .inputValidator((data: { collectionId: string; itemId: string }) => data)
  .handler(async ({ data }) => {
    return assignItemToCollection(data.collectionId, data.itemId)
  })

export const reassignItemCollectionFn = createServerFn({ method: 'POST' })
  .inputValidator(
    (data: {
      itemId: string
      oldCollectionId: string
      newCollectionId: string
    }) => data,
  )
  .handler(async ({ data }) => {
    return reassignItemCollection(
      data.itemId,
      data.oldCollectionId,
      data.newCollectionId,
    )
  })

export const seedMyCollectionsFn = createServerFn({ method: 'POST' }).handler(
  async () => {
    const session = await getSession()
    return seedCollectionsForUser(session.user.id)
  },
)
