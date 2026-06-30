import { DashboardLayout } from '#/components/dashboard/dashboard-layout'
import {
  chatWithItemFn,
  deleteItemFn,
  getItemByIdFn,
} from '#/utils/items.function'
import { Button } from '@/components/ui/button'
import { createFileRoute, useRouter } from '@tanstack/react-router'
import {
  ArrowLeft,
  ExternalLink,
  FileText,
  FileUp,
  Link,
  Trash2,
} from 'lucide-react'
import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { useQuery, useQueryClient } from '@tanstack/react-query'

export const Route = createFileRoute('/dashboard/$itemId')({
  component: RouteComponent,
})

const typeConfig = {
  NOTE: { icon: FileText, label: 'Note', color: '#f3f0ff', text: '#6d4fc2' },
  URL: { icon: Link, label: 'URL', color: '#eff8ff', text: '#1a6fa8' },
  PDF: { icon: FileUp, label: 'PDF', color: '#fff4ec', text: '#b84e1a' },
}

type Message = { role: 'user' | 'assistant'; content: string }

function RouteComponent() {
  const { itemId } = Route.useParams()
  const router = useRouter()
  const queryClient = useQueryClient()
  const [deleting, setDeleting] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [chatLoading, setChatLoading] = useState(false)

  const { data: item, isLoading } = useQuery({
    queryKey: ['item', itemId],
    queryFn: () => getItemByIdFn({ data: { id: itemId } }),
    enabled: !!itemId,
  })

  const handleDelete = async () => {
    if (deleting) return
    setDeleting(true)
    try {
      await deleteItemFn({ data: { id: itemId } })
      queryClient.invalidateQueries({ queryKey: ['items'] })
      router.navigate({ to: '/dashboard' })
    } catch (err) {
      console.error('[deleteItem] failed:', err)
      setDeleting(false)
    }
  }

  const handleSend = async (text: string) => {
    if (!text.trim() || chatLoading || !item) return
    const next: Message[] = [...messages, { role: 'user', content: text }]
    setMessages(next)
    setInput('')
    setChatLoading(true)

    try {
      const { answer } = await chatWithItemFn({
        data: {
          itemContent: item.content ?? item.summary ?? '',
          question: text,
          history: messages.map((m) => ({
            role: m.role === 'assistant' ? ('ai' as const) : ('user' as const),
            text: m.content,
          })),
        },
      })
      setMessages((prev) => [...prev, { role: 'assistant', content: answer }])
    } catch (err) {
      console.error('[chat] failed:', err)
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Something went wrong, try again.' },
      ])
    } finally {
      setChatLoading(false)
    }
  }

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64 text-sm text-gray-400">
          Loading...
        </div>
      </DashboardLayout>
    )
  }

  if (!item) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64 text-sm text-gray-400">
          Item not found.
        </div>
      </DashboardLayout>
    )
  }

  const config = typeConfig[item.type]
  const Icon = config.icon
  const tags = item.tags ? (JSON.parse(item.tags) as string[]) : []

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-57px)]">
        {/* Left — item detail */}
        <div className="w-[55%] border-r border-gray-200 flex flex-col overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-3">
            <button
              onClick={() => router.history.back()}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ArrowLeft size={16} />
            </button>
            <span
              className="inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-md"
              style={{ background: config.color, color: config.text }}
            >
              <Icon size={11} strokeWidth={2} />
              {config.label}
            </span>
            <span className="text-xs text-gray-400 ml-auto">
              {item.createdAt
                ? new Date(item.createdAt).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })
                : ''}
            </span>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="p-1.5 rounded-md hover:bg-red-50 text-gray-300 hover:text-red-400 transition-colors"
            >
              <Trash2 size={14} strokeWidth={1.8} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5">
            <h1 className="text-xl font-semibold text-gray-900 leading-snug">
              {item.title ?? 'Untitled'}
            </h1>

            {item.summary && (
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  AI Summary
                </p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            )}

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {item.sourceUrl && (
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-blue-600 hover:underline"
              >
                <ExternalLink size={12} />
                {item.sourceUrl}
              </a>
            )}

            {item.content && item.type === 'NOTE' && (
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Content
                </p>
                <div className="text-sm text-gray-700 leading-relaxed prose prose-sm max-w-none">
                  <ReactMarkdown>{item.content}</ReactMarkdown>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right — chat */}
        <div className="w-[45%] flex flex-col">
          <div className="px-5 py-4 border-b border-gray-200">
            <p className="text-sm font-semibold text-gray-900">
              Ask about this item
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              Chat with AI about this content
            </p>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
            {messages.length === 0 && (
              <div className="flex flex-col gap-2 mt-2">
                {[
                  'What are the key takeaways?',
                  'Summarize in 3 bullet points',
                  'What action items can I pull from this?',
                ].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    className="text-left text-xs px-3 py-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors border border-gray-200"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] text-xs px-3 py-2 rounded-xl leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    <div className="prose prose-xs max-w-none">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}

            {chatLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-400 text-xs px-3 py-2 rounded-xl">
                  Thinking...
                </div>
              </div>
            )}
          </div>

          <div className="px-5 py-4 border-t border-gray-200 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend(input)
              }}
              placeholder="Ask anything about this item..."
              className="flex-1 h-9 text-xs border border-gray-200 rounded-lg px-3 outline-none focus:border-gray-400"
            />
            <Button
              size="sm"
              className="bg-black hover:bg-gray-800 text-white text-xs"
              onClick={() => handleSend(input)}
              disabled={chatLoading || !input.trim()}
            >
              Send
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
