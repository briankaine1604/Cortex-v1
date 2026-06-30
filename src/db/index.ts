import { env } from 'cloudflare:workers'
import { drizzle } from 'drizzle-orm/d1'
import * as schema from '../db/schema'

export const getDb = () => {
  return drizzle(env.cortex_d1, { schema })
}

export const db = getDb()
