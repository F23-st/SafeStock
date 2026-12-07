import { PackageCheck, PackageOpen } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { SealStatus } from '@/lib/expiralog'

export type { SealStatus }

const OPTIONS = [
  { value: 'sealed', label: 'Masih Tersegel', icon: PackageCheck },
  { value: 'opened', label: 'Sudah Dibuka', icon: PackageOpen },
] as const

type SealStatusToggleProps = {
  value: SealStatus
  onChange: (value: SealStatus) => void
}

export function SealStatusToggle({ value, onChange }: SealStatusToggleProps) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-medium text-foreground">Status Segel</legend>
      <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-muted p-1.5">
        {OPTIONS.map(({ value: optionValue, label, icon: Icon }) => {
          const checked = value === optionValue
          return (
            <label
              key={optionValue}
              className={cn(
                'flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-medium transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary/20',
                checked
                  ? 'bg-card text-primary shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <input
                type="radio"
                name="seal-status"
                value={optionValue}
                checked={checked}
                onChange={() => onChange(optionValue)}
                className="sr-only"
              />
              <Icon aria-hidden="true" className="size-4" />
              {label}
            </label>
          )
        })}
      </div>
      <p className="text-xs text-muted-foreground">
        {value === 'opened'
          ? 'Barang yang sudah dibuka biasanya lebih cepat kedaluwarsa.'
          : 'Kami akan mengingatkan sebelum tanggal kedaluwarsa.'}
      </p>
    </fieldset>
  )
}
