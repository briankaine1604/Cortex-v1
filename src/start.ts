import { createStart } from '@tanstack/react-start'
import { authMiddleware } from './lib/authMiddleware'

export const startInstance = createStart(() => ({
  requestMiddleware: [authMiddleware],
}))
