import { DashboardLayout } from '#/components/dashboard/dashboard-layout'
import { EmptyState } from '#/components/dashboard/empty-state'
import { ItemCard } from '#/components/dashboard/item-card'
import { useSession } from '#/lib/auth-client'
import { getItemsByUserFn } from '#/utils/items.function'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: session, isPending: sessionLoading } = useSession()
  // const userId = session?.user.id
  const queryClient = useQueryClient()

  const { data: items = [], isLoading: itemsLoading } = useQuery({
    queryKey: ['items'],
    queryFn: () => getItemsByUserFn(),
    enabled: !!session,
  })

  const isLoading = sessionLoading || itemsLoading
  const refetch = () => queryClient.invalidateQueries({ queryKey: ['items'] })

  return (
    <DashboardLayout onSaved={refetch}>
      {isLoading ? (
        <div className="flex items-center justify-center h-64 text-sm text-gray-400">
          Loading...
        </div>
      ) : items.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {items.map((item) => (
              <ItemCard key={item.id} item={item as any} />
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
