// src/server.ts
import {
  createStartHandler,
  defaultStreamHandler,
} from '@tanstack/react-start/server'
import { createServerEntry } from '@tanstack/react-start/server-entry'

// Export the Workflow so Cloudflare can find it
export { ProcessItemWorkflow } from './utils/process/process-item'

// Create the fetch handler
const fetch = createStartHandler(defaultStreamHandler)

// Export the server entry
export default createServerEntry({
  fetch,
})
