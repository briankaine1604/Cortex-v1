'use client'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { FileText, FileUp, Link, X } from 'lucide-react'
import { useState } from 'react'
import { useSession } from '@/lib/auth-client'
import { createNoteFn, createUrlFn } from '#/utils/items.function'

type TabType = 'NOTE' | 'URL' | 'PDF'

type SaveItemDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultTab?: TabType
  onSaved?: () => void
}

// ── Tag Input ─────────────────────────────────────────────────────────────────

function TagInput({
  tags,
  onChange,
}: {
  tags: string[]
  onChange: (tags: string[]) => void
}) {
  const [input, setInput] = useState('')

  const addTag = () => {
    const trimmed = input.trim().replace(/^#/, '')
    if (trimmed && !tags.includes(trimmed)) onChange([...tags, trimmed])
    setInput('')
  }

  const removeTag = (tag: string) => onChange(tags.filter((t) => t !== tag))

  return (
    <div className="flex flex-wrap items-center gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium"
        >
          #{tag}
          <button
            onClick={() => removeTag(tag)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={11} />
          </button>
        </span>
      ))}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault()
            addTag()
          }
        }}
        placeholder="+ add tag"
        className="h-7 w-24 text-xs border border-dashed border-gray-300 rounded-md px-2 outline-none focus:border-gray-400 placeholder:text-gray-400 bg-transparent"
      />
    </div>
  )
}

// ── Tab Button ────────────────────────────────────────────────────────────────

function TabButton({
  active,
  icon: Icon,
  label,
  onClick,
}: {
  active: boolean
  icon: React.ElementType
  label: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all',
        active
          ? 'bg-white text-gray-900 shadow-sm'
          : 'text-gray-500 hover:text-gray-700',
      )}
    >
      <Icon size={14} strokeWidth={1.8} />
      {label}
    </button>
  )
}

// ── Main Dialog ───────────────────────────────────────────────────────────────

export function SaveItemDialog({
  open,
  onOpenChange,
  defaultTab = 'NOTE',
  onSaved,
}: SaveItemDialogProps) {
  const { data: session } = useSession()
  const [activeTab, setActiveTab] = useState<TabType>(defaultTab)
  const [tags, setTags] = useState<string[]>([])
  const [saving, setSaving] = useState(false)

  // NOTE state
  const [noteTitle, setNoteTitle] = useState('')
  const [noteContent, setNoteContent] = useState('')

  // URL state (stubbed)
  const [url, setUrl] = useState('')

  const reset = () => {
    setTags([])
    setNoteTitle('')
    setNoteContent('')
    setUrl('')
    setSaving(false)
  }

  const handleOpenChange = (val: boolean) => {
    if (!val) reset()
    onOpenChange(val)
  }

  const handleSave = async () => {
    if (!session?.user.id) return

    setSaving(true)
    try {
      if (activeTab === 'NOTE') {
        const content = noteContent.trim()
        if (!content) return
        await createNoteFn({
          data: {
            title: noteTitle.trim() || undefined,
            content,
            tags,
          },
        })
      } else if (activeTab === 'URL') {
        const trimmedUrl = url.trim()
        if (!trimmedUrl) return
        await createUrlFn({
          data: {
            url: trimmedUrl,
            tags,
          },
        })
      }
      handleOpenChange(false)
      onSaved?.()
    } catch (err) {
      console.error('[SaveItemDialog] save failed:', err)
    } finally {
      setSaving(false)
    }
  }
  const isSaveDisabled =
    saving ||
    (activeTab === 'NOTE' && !noteContent.trim()) ||
    (activeTab === 'URL' && !url.trim()) ||
    activeTab === 'PDF'

  const tabs: { type: TabType; icon: React.ElementType; label: string }[] = [
    { type: 'NOTE', icon: FileText, label: 'Note' },
    { type: 'URL', icon: Link, label: 'URL' },
    { type: 'PDF', icon: FileUp, label: 'PDF' },
  ]

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto py-2 pr-1">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              Save Item
            </DialogTitle>
          </DialogHeader>

          {/* Tabs */}
          <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
            {tabs.map(({ type, icon, label }) => (
              <TabButton
                key={type}
                active={activeTab === type}
                icon={icon}
                label={label}
                onClick={() => setActiveTab(type)}
              />
            ))}
          </div>

          {/* Forms */}
          <div className="py-1">
            {activeTab === 'NOTE' && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Title
                  </label>
                  <Input
                    placeholder="Note title (optional)"
                    className="h-9 text-sm"
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Content
                  </label>
                  <Textarea
                    placeholder="Start typing your thoughts..."
                    className="text-sm resize-none min-h-[160px]"
                    maxLength={2000}
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                  />
                </div>
                <TagInput tags={tags} onChange={setTags} />
              </div>
            )}

            {activeTab === 'URL' && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    URL
                  </label>
                  <Input
                    placeholder="https://..."
                    className="h-9 text-sm"
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                  />
                </div>
                <p className="text-xs text-gray-400">
                  URL extraction coming soon
                </p>
              </div>
            )}

            {activeTab === 'PDF' && (
              <div className="flex flex-col items-center justify-center py-8 gap-2 text-gray-400">
                <FileUp size={24} strokeWidth={1.5} />
                <p className="text-sm">PDF upload coming soon</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-2 pt-2 border-t">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleOpenChange(false)}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              className="bg-black hover:bg-gray-800 text-white"
              onClick={handleSave}
              disabled={isSaveDisabled}
            >
              {saving ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
