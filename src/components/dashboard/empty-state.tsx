import { WorkspaceIllustration } from './workspace-illustration'
import { Button } from '@/components/ui/button'
import { FileText, Link, Upload, Plus } from 'lucide-react'
import { QuickCard } from './quick-card'

export function EmptyState() {
  const quickActions = [
    {
      icon: FileText,
      title: 'Create a note',
      description: 'Start with a blank canvas for your ideas.',
    },
    {
      icon: Link,
      title: 'Save a link',
      description: 'Clip articles or web pages to read later.',
    },
    {
      icon: Upload,
      title: 'Upload document',
      description: 'Bring in PDFs, images, or office files.',
    },
  ]

  return (
    <div className="flex-1 flex flex-col items-center justify-start pt-20 gap-8 px-6 py-10">
      <WorkspaceIllustration />

      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-900 mb-2.5 tracking-tight">
          Your workspace is empty
        </h2>
        <p className="text-sm text-gray-500 leading-relaxed max-w-sm">
          Save your first note, link or document to get started. Cortex helps
          you organize your thoughts and insights in one clean, AI-powered
          space.
        </p>
      </div>

      <div className="flex items-center gap-2.5">
        <Button
          size="sm"
          className="bg-black hover:bg-gray-800 text-white gap-1.5"
        >
          <Plus size={14} />
          Save your first item
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="border-gray-200 text-gray-700 hover:bg-gray-50"
        >
          Import content
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-2.5 w-full max-w-lg">
        {quickActions.map((action) => (
          <QuickCard key={action.title} {...action} />
        ))}
      </div>
    </div>
  )
}
