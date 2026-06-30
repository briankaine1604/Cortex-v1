import { processAi } from '#/utils/process/process-ai'
import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

const testProcessAiFn = createServerFn({ method: 'GET' }).handler(async () => {
  const result = await processAi(
    'Atomic Habits by James Clear is one of the best books on building good habits. Small 1% improvements compound over time into massive results.',
    'NOTE',
  )
  return result
})

export const Route = createFileRoute('/test')({
  loader: () => testProcessAiFn(),
  component: () => {
    const data = Route.useLoaderData()
    return <pre>{JSON.stringify(data, null, 2)}</pre>
  },
})
