import { deleteItemFn } from '#/utils/items.function'
import { useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { FileText, FileUp, Link as LinkIcon, Trash2 } from 'lucide-react'
import { useState } from 'react'

type Item = {
  id: string
  type: 'NOTE' | 'URL' | 'PDF'
  title: string | null
  summary: string | null
  tags: string | null
  sourceUrl: string | null
  createdAt: string
}

const typeConfig = {
  NOTE: { icon: FileText, label: 'Note', color: '#f3f0ff', text: '#6d4fc2' },
  URL: { icon: LinkIcon, label: 'URL', color: '#eff8ff', text: '#1a6fa8' },
  PDF: { icon: FileUp, label: 'PDF', color: '#fff4ec', text: '#b84e1a' },
}

export function ItemCard({ item }: { item: Item }) {
  const config = typeConfig[item.type]
  const Icon = config.icon
  const tags = item.tags ? (JSON.parse(item.tags) as string[]) : []
  const [deleting, setDeleting] = useState(false)
  const queryClient = useQueryClient()

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (deleting) return
    setDeleting(true)
    try {
      await deleteItemFn({ data: { id: item.id } })
      queryClient.invalidateQueries({ queryKey: ['items'] })
    } catch (err) {
      console.error('[deleteItem] failed:', err)
      setDeleting(false)
    }
  }

  return (
    <Link to="/dashboard/$itemId" params={{ itemId: item.id }}>
      <div className="group relative bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-300 hover:shadow-sm transition-all flex flex-col gap-3 cursor-pointer">
        {/* Delete button */}
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md hover:bg-red-50 text-gray-300 hover:text-red-400"
        >
          <Trash2 size={20} strokeWidth={1.8} />
        </button>

        <div className="flex items-center justify-between">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-md"
            style={{ background: config.color, color: config.text }}
          >
            <Icon size={11} strokeWidth={2} />
            {config.label}
          </span>
          <span className="text-xs text-gray-400 pr-5">
            {new Date(item.createdAt).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'short',
            })}
          </span>
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2">
            {item.title ?? 'Untitled'}
          </p>
          {item.summary && (
            <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-3">
              {item.summary}
            </p>
          )}
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-auto">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
