import type { LucideIcon } from 'lucide-react'
import { ChevronDown } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

const controlClass =
  'h-14 w-full rounded-2xl border border-border bg-card pl-12 pr-4 text-base text-foreground shadow-xs outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/15'

type FieldShellProps = {
  id: string
  label: string
  icon: LucideIcon
  hint?: string
  children: ReactNode
}

function FieldShell({ id, label, icon: Icon, hint, children }: FieldShellProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        <Icon
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
        />
        {children}
      </div>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

type TextFieldProps = Omit<FieldShellProps, 'children'> & ComponentProps<'input'>

export function TextField({ id, label, icon, hint, className, ...props }: TextFieldProps) {
  return (
    <FieldShell id={id} label={label} icon={icon} hint={hint}>
      <input id={id} className={cn(controlClass, className)} {...props} />
    </FieldShell>
  )
}

type SelectFieldProps = Omit<FieldShellProps, 'children'> &
  ComponentProps<'select'> & {
    placeholder: string
    options: { value: string; label: string }[]
  }

export function SelectField({
  id,
  label,
  icon,
  hint,
  placeholder,
  options,
  className,
  value,
  ...props
}: SelectFieldProps) {
  return (
    <FieldShell id={id} label={label} icon={icon} hint={hint}>
      <select
        id={id}
        value={value}
        className={cn(
          controlClass,
          'appearance-none pr-11',
          !value && 'text-muted-foreground/70',
          className,
        )}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="text-foreground">
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
      />
    </FieldShell>
  )
}
