import { PackageSearch, Plus } from 'lucide-react'
import { daysLeft, fefoLevel, type Item } from '@/lib/expiralog'
import { ItemCard } from './item-card'

type ItemListScreenProps = {
  items: Item[]
  onAdd: () => void
  onToggleSeal: (id: string) => void
  onDelete: (id: string) => void
}

export function ItemListScreen({ items, onAdd, onToggleSeal, onDelete }: ItemListScreenProps) {
  const sorted = [...items].sort((a, b) => a.expiry.localeCompare(b.expiry))
  const counts = { red: 0, yellow: 0, green: 0 }
  for (const item of items) counts[fefoLevel(daysLeft(item.expiry))]++

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <header className="bg-background px-5 pb-4 pt-5">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">SafeStock</h1>
        <p className="text-sm text-muted-foreground">Urutan FEFO (First-Expired, First-Out)</p>

        <dl className="mt-4 grid grid-cols-3 gap-2">
          <Stat label="≤ 3 hari" value={counts.red} dotClass="bg-fefo-red" />
          <Stat label="≤ 7 hari" value={counts.yellow} dotClass="bg-fefo-yellow" />
          <Stat label="> 7 hari" value={counts.green} dotClass="bg-fefo-green" />
        </dl>
      </header>

      <section aria-labelledby="list-heading" className="flex-1 overflow-y-auto px-5 pb-28">
        <h2 id="list-heading" className="sr-only">
          Daftar barang tersimpan
        </h2>
        {sorted.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-muted">
              <PackageSearch aria-hidden="true" className="size-6 text-muted-foreground" />
            </span>
            <p className="font-medium text-foreground">Belum ada barang</p>
            <p className="max-w-60 text-sm text-muted-foreground">
              Ketuk tombol + untuk mencatat barang pertamamu.
            </p>
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {sorted.map((item) => (
              <li key={item.id}>
                <ItemCard item={item} onToggleSeal={onToggleSeal} onDelete={onDelete} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <button
        type="button"
        onClick={onAdd}
        aria-label="Tambah barang baru"
        className="absolute bottom-5 right-5 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/30 transition hover:bg-primary/90 active:scale-95"
      >
        <Plus aria-hidden="true" className="size-6" />
      </button>
    </div>
  )
}

function Stat({ label, value, dotClass }: { label: string; value: number; dotClass: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl bg-card px-3 py-2.5 ring-1 ring-border">
      <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <span aria-hidden="true" className={`size-2 rounded-full ${dotClass}`} />
        {label}
      </dt>
      <dd className="text-lg font-semibold text-foreground">{value}</dd>
    </div>
  )
}
