import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SaveItemDialog } from './save-item-dialog'
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import { AppSidebar } from './sidebar'

type DashboardLayoutProps = {
  children: React.ReactNode
  onSaved?: () => void
}

export function DashboardLayout({ children, onSaved }: DashboardLayoutProps) {
  const [open, setOpen] = useState(false)

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="sticky top-0 z-10 bg-white border-b px-6 py-3 flex items-center gap-3">
          <SidebarTrigger />
          <input
            placeholder="Search workspace..."
            className="w-80 h-9 border rounded-lg px-3 text-sm"
          />
          <div className="ml-auto">
            <Button
              size="sm"
              className="bg-black hover:bg-gray-800 text-white gap-1.5"
              onClick={() => setOpen(true)}
            >
              <Plus size={14} />
              Save item
            </Button>
          </div>
        </div>
        <main className="flex-1 overflow-y-auto bg-[#f9f9f8]">{children}</main>
      </SidebarInset>
      <SaveItemDialog open={open} onOpenChange={setOpen} onSaved={onSaved} />
    </SidebarProvider>
  )
}
