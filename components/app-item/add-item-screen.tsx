'use client'

import { useState, type FormEvent } from 'react'
import { CalendarDays, ChevronLeft, LayoutGrid, MapPin, Tag } from 'lucide-react'
import { CATEGORIES, LOCATIONS, type Item } from '@/lib/expiralog'
import { SelectField, TextField } from './fields'
import { SealStatusToggle, type SealStatus } from './seal-status-toggle'

type AddItemScreenProps = {
  onBack: () => void
  onSave: (item: Omit<Item, 'id'>) => void
}

export function AddItemScreen({ onBack, onSave }: AddItemScreenProps) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [location, setLocation] = useState('')
  const [expiry, setExpiry] = useState('')
  const [seal, setSeal] = useState<SealStatus>('sealed')

  const isValid = Boolean(name.trim() && category && location && expiry)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isValid) return
    onSave({ name: name.trim(), category, location, expiry, seal })
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="flex items-center gap-2 border-b border-border/60 bg-background px-4 pb-3 pt-4">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali ke Daftar Barang"
          className="flex size-11 items-center justify-center rounded-full bg-card text-foreground shadow-xs ring-1 ring-border transition hover:bg-muted"
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <h1 className="flex-1 text-center text-lg font-semibold tracking-tight text-foreground">
          Tambah Barang Baru
        </h1>
        <span className="size-11" aria-hidden="true" />
      </header>

      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col" noValidate>
        <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-5 pb-6 pt-4">
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
            Catat barang rumah tangga agar SafeStock bisa mengingatkanmu sebelum kedaluwarsa.
          </p>

          <section className="flex flex-col gap-5 rounded-3xl bg-card p-5 shadow-xs ring-1 ring-border">
            <TextField
              id="item-name"
              label="Nama Barang"
              icon={Tag}
              placeholder="Contoh: Kecap Manis"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="off"
              required
            />
            <SelectField
              id="category"
              label="Kategori"
              icon={LayoutGrid}
              placeholder="Pilih kategori"
              options={CATEGORIES}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />
            <SelectField
              id="location"
              label="Lokasi Penyimpanan"
              icon={MapPin}
              placeholder="Pilih lokasi penyimpanan"
              options={LOCATIONS}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
            <TextField
              id="expiry"
              label="Tanggal Kedaluwarsa"
              icon={CalendarDays}
              type="date"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              className={expiry ? '' : 'text-muted-foreground/70'}
              required
            />
          </section>

          <section className="rounded-3xl bg-card p-5 shadow-xs ring-1 ring-border">
            <SealStatusToggle value={seal} onChange={setSeal} />
          </section>
        </div>

        <div className="border-t border-border/60 bg-background px-5 pb-5 pt-4">
          <button
            type="submit"
            disabled={!isValid}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:bg-primary/90 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-primary/40 disabled:shadow-none"
          >
            Simpan Barang
          </button>
        </div>
      </form>
    </div>
  )
}
