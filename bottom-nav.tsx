import { Bell, ListChecks } from 'lucide-react'
import { cn } from '@/lib/utils'

export type Tab = 'list' | 'notifications'

type BottomNavProps = {
  active: Tab
  onChange: (tab: Tab) => void
  notificationCount: number
}

const TABS = [
  { id: 'list', label: 'Daftar Barang', icon: ListChecks },
  { id: 'notifications', label: 'Notifikasi', icon: Bell },
] as const

export function BottomNav({ active, onChange, notificationCount }: BottomNavProps) {
  return (
    <nav aria-label="Navigasi utama" className="border-t border-border bg-card px-6 pb-4 pt-2">
      <ul className="grid grid-cols-2">
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => onChange(id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex w-full flex-col items-center gap-1 py-1.5 text-xs font-medium transition',
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <span
                  className={cn(
                    'relative flex h-8 w-16 items-center justify-center rounded-full transition',
                    isActive && 'bg-primary/10',
                  )}
                >
                  <Icon aria-hidden="true" className="size-5" />
                  {id === 'notifications' && notificationCount > 0 && (
                    <span className="absolute right-3 top-0 flex min-w-4 items-center justify-center rounded-full bg-fefo-red px-1 text-[10px] font-semibold leading-4 text-white">
                      {notificationCount}
                    </span>
                  )}
                </span>
                {label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
