import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { DashboardLayout } from '#/components/dashboard/dashboard-layout'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import {
  getCollectionsByUserFn,
  getItemsByCollectionFn,
} from '#/utils/collections/collections.function'
import {
  Cpu,
  FlaskConical,
  BarChart2,
  Heart,
  Palette,
  Lightbulb,
  Globe,
  Music,
  Wrench,
  Box,
  Plus,
} from 'lucide-react'

const COLLECTION_META: Record<
  string,
  { icon: React.ElementType; bg: string; color: string }
> = {
  'Technology & Engineering': { icon: Cpu, bg: '#eff8ff', color: '#1a6fa8' },
  'Science & Research': { icon: FlaskConical, bg: '#eaf3de', color: '#3b6d11' },
  'Business & Finance': { icon: BarChart2, bg: '#faeeda', color: '#854f0b' },
  'Health & Wellness': { icon: Heart, bg: '#fcebeb', color: '#a32d2d' },
  'Design & Creativity': { icon: Palette, bg: '#fbeaf0', color: '#993556' },
  'Personal Development': { icon: Lightbulb, bg: '#eeedfe', color: '#534ab7' },
  'Politics & Society': { icon: Globe, bg: '#e1f5ee', color: '#0f6e56' },
  'Arts & Culture': { icon: Music, bg: '#faece7', color: '#993c1d' },
  'Reference & Tools': { icon: Wrench, bg: '#f1efe8', color: '#5f5e5a' },
  Miscellaneous: { icon: Box, bg: '#f1efe8', color: '#5f5e5a' },
}

const TYPE_CONFIG = {
  NOTE: { label: 'Note', bg: '#f3f0ff', color: '#6d4fc2' },
  URL: { label: 'URL', bg: '#eff8ff', color: '#1a6fa8' },
  PDF: { label: 'PDF', bg: '#fff4ec', color: '#b84e1a' },
}

export const Route = createFileRoute('/dashboard/collections')({
  component: RouteComponent,
})

function RouteComponent() {
  const [activeCollection, setActiveCollection] = useState<{
    id: string
    name: string
  } | null>(null)

  const { data: collections = [] } = useQuery({
    queryKey: ['collections'],
    queryFn: () => getCollectionsByUserFn(),
  })

  const { data: collectionItems = [] } = useQuery({
    queryKey: ['collection-items', activeCollection?.id],
    queryFn: () =>
      getItemsByCollectionFn({ data: { collectionId: activeCollection!.id } }),
    enabled: !!activeCollection,
  })

  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="mb-6">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">
            Your collections
          </p>
          <p className="text-sm text-gray-500">
            Items are automatically sorted into these by AI when you save them.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 mb-8">
          {collections.map((col: any) => {
            const meta = COLLECTION_META[col.name]
            const Icon = meta.icon
            return (
              <button
                key={col.id}
                onClick={() =>
                  setActiveCollection({ id: col.id, name: col.name })
                }
                className="group text-left bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-300 hover:shadow-sm transition-all flex flex-col gap-3"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: meta.bg }}
                >
                  <Icon size={16} style={{ color: meta.color }} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 leading-snug">
                    {col.name}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {col.description}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        <div className="mb-3">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">
            Custom collections
          </p>
        </div>
        <button className="border border-dashed border-gray-300 rounded-xl p-4 flex items-center gap-2 text-sm text-gray-400 hover:bg-gray-50 transition-colors w-full max-w-45">
          <Plus size={16} />
          New collection
        </button>
      </div>

      <Sheet
        open={!!activeCollection}
        onOpenChange={(o) => !o && setActiveCollection(null)}
      >
        <SheetContent className="w-100 sm:w-105 flex flex-col gap-0 p-0">
          <SheetHeader className="px-5 py-4 border-b">
            <div className="flex items-center gap-3">
              {(() => {
                if (!activeCollection) return null
                const meta = COLLECTION_META[activeCollection.name]

                const Icon = meta.icon
                return (
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: meta.bg }}
                  >
                    <Icon size={16} style={{ color: meta.color }} />
                  </div>
                )
              })()}
              <SheetTitle className="text-base">
                {activeCollection?.name}
              </SheetTitle>
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3">
            {collectionItems.length === 0 ? (
              <div className="text-center py-16 text-sm text-gray-400">
                No items here yet.
                <br />
                Save something and AI will sort it here.
              </div>
            ) : (
              collectionItems.map((ci) => {
                const item = ci.item
                const type = TYPE_CONFIG[item.type]
                return (
                  <div
                    key={item.id}
                    className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-2"
                  >
                    <span
                      className="inline-flex text-xs font-medium px-2 py-0.5 rounded-md w-fit"
                      style={{ background: type.bg, color: type.color }}
                    >
                      {type.label}
                    </span>
                    <p className="text-sm font-semibold text-gray-900 leading-snug">
                      {item.title ?? 'Untitled'}
                    </p>
                    {item.summary && (
                      <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                        {item.summary}
                      </p>
                    )}
                  </div>
                )
              })
            )}
          </div>
        </SheetContent>
      </Sheet>
    </DashboardLayout>
  )
}
