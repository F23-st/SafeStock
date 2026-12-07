import { BellOff, Send } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { FefoLevel, Notification } from '@/lib/expiralog'

const ICON_STYLES: Record<FefoLevel, string> = {
  red: 'bg-fefo-red-soft text-fefo-red',
  yellow: 'bg-fefo-yellow-soft text-fefo-yellow-strong',
  green: 'bg-fefo-green-soft text-fefo-green',
}

export function NotificationsScreen({ notifications }: { notifications: Notification[] }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="bg-background px-5 pb-4 pt-5">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Riwayat Notifikasi Backend</h1>
        <p className="text-sm text-muted-foreground">Pengingat terjadwal yang telah dikirim sistem.</p>
      </header>

      <section className="flex-1 overflow-y-auto px-5 pb-6">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-muted">
              <BellOff aria-hidden="true" className="size-6 text-muted-foreground" />
            </span>
            <p className="text-sm text-muted-foreground">Belum ada notifikasi.</p>
          </div>
        ) : (
          <ul className="flex flex-col divide-y divide-border overflow-hidden rounded-3xl bg-card ring-1 ring-border">
            {notifications.map((notification) => (
              <li key={notification.id} className="flex gap-3 p-4">
                <span
                  className={cn(
                    'flex size-9 shrink-0 items-center justify-center rounded-full',
                    ICON_STYLES[notification.level],
                  )}
                >
                  <Send aria-hidden="true" className="size-4" />
                </span>
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="text-sm leading-relaxed text-foreground text-pretty">{notification.message}</p>
                  <p className="text-xs text-muted-foreground">{notification.sentAt}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
