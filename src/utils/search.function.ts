import { createServerFn } from '@tanstack/react-start'
import { getRequest } from '@tanstack/react-start/server'
import { auth } from '#/lib/auth'
import { searchItems } from './search.server'

async function getSession() {
  const request = getRequest()
  const session = await auth.api.getSession({ headers: request.headers })
  if (!session) throw new Error('Unauthorized')
  return session
}

export const searchItemsFn = createServerFn({ method: 'POST' })
  .inputValidator((data: { query: string }) => data)
  .handler(async ({ data }) => {
    const session = await getSession()

    if (!session.user.id) {
      throw new Error('Unauthorized')
    }

    return await searchItems(data.query, session.user.id)
  })
