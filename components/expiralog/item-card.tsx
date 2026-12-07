import { CalendarDays, MapPin, PackageCheck, PackageOpen, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { daysLeft, daysLeftLabel, fefoLevel, formatDate, type FefoLevel, type Item } from '@/lib/expiralog'

const LEVEL_STYLES: Record<FefoLevel, { bar: string; badge: string; label: string }> = {
  red: { bar: 'bg-fefo-red', badge: 'bg-fefo-red-soft text-fefo-red', label: 'Segera' },
  yellow: { bar: 'bg-fefo-yellow', badge: 'bg-fefo-yellow-soft text-fefo-yellow-strong', label: 'Minggu ini' },
  green: { bar: 'bg-fefo-green', badge: 'bg-fefo-green-soft text-fefo-green', label: 'Aman' },
}

const TEXT_STYLES: Record<FefoLevel, string> = {
  red: 'text-fefo-red',
  yellow: 'text-fefo-yellow-strong',
  green: 'text-fefo-green',
}

type ItemCardProps = {
  item: Item
  onToggleSeal: (id: string) => void
  onDelete: (id: string) => void
}

export function ItemCard({ item, onToggleSeal, onDelete }: ItemCardProps) {
  const days = daysLeft(item.expiry)
  const level = fefoLevel(days)
  const styles = LEVEL_STYLES[level]
  const sealed = item.seal === 'sealed'

  return (
    <article className="relative overflow-hidden rounded-3xl bg-card p-4 pl-5 shadow-xs ring-1 ring-border">
      <span aria-hidden="true" className={cn('absolute inset-y-0 left-0 w-1.5', styles.bar)} />

      <div className="flex items-start gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-base font-semibold text-foreground">{item.name}</h3>
          </div>
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
            <MapPin aria-hidden="true" className="size-3.5" />
            {item.location}
          </span>
        </div>

        <span
          className={cn(
            'shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold',
            styles.badge,
          )}
        >
          {days < 0 ? 'Expired' : styles.label}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2 text-sm">
        <CalendarDays aria-hidden="true" className="size-4 text-muted-foreground" />
        <span className="text-muted-foreground">{formatDate(item.expiry)}</span>
        <span aria-hidden="true" className="text-border">
          {'•'}
        </span>
        <span className={cn('font-semibold', TEXT_STYLES[level])}>
          {daysLeftLabel(days)}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onToggleSeal(item.id)}
          aria-pressed={!sealed}
          aria-label={`Status segel ${item.name}: ${sealed ? 'Tersegel' : 'Sudah Dibuka'}. Ketuk untuk mengubah.`}
          className={cn(
            'flex h-10 flex-1 items-center justify-center gap-2 rounded-xl text-sm font-medium ring-1 transition active:scale-[0.98]',
            sealed
              ? 'bg-primary/10 text-primary ring-primary/20 hover:bg-primary/15'
              : 'bg-muted text-foreground ring-border hover:bg-muted/70',
          )}
        >
          {sealed ? (
            <PackageCheck aria-hidden="true" className="size-4" />
          ) : (
            <PackageOpen aria-hidden="true" className="size-4" />
          )}
          {sealed ? 'Tersegel' : 'Sudah Dibuka'}
        </button>
        <button
          type="button"
          onClick={() => onDelete(item.id)}
          aria-label={`Hapus ${item.name}`}
          className="flex size-10 items-center justify-center rounded-xl text-muted-foreground ring-1 ring-border transition hover:bg-fefo-red-soft hover:text-fefo-red hover:ring-fefo-red/30"
        >
          <Trash2 aria-hidden="true" className="size-4" />
        </button>
      </div>
    </article>
  )
}
