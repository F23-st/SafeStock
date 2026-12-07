export type SealStatus = 'sealed' | 'opened'

export type Item = {
  id: string
  name: string
  category: string
  location: string
  expiry: string
  seal: SealStatus
}

export type Notification = {
  id: string
  message: string
  sentAt: string
  level: FefoLevel
}

export type FefoLevel = 'red' | 'yellow' | 'green'

export const CATEGORIES = [
  { value: 'Makanan & Minuman', label: 'Makanan & Minuman' },
  { value: 'Obat-obatan', label: 'Obat-obatan' },
  { value: 'Skincare', label: 'Skincare' },
]

export const LOCATIONS = [
  { value: 'Kulkas Rak Atas', label: 'Kulkas Rak Atas' },
  { value: 'Kulkas Rak Tengah', label: 'Kulkas Rak Tengah' },
  { value: 'Kotak Obat P3K', label: 'Kotak Obat P3K' },
  { value: 'Meja Dapur', label: 'Meja Dapur' },
]

function startOfToday() {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

function parseLocalDate(value: string) {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function toDateInput(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function dateFromToday(days: number) {
  const date = startOfToday()
  date.setDate(date.getDate() + days)
  return toDateInput(date)
}

export function daysLeft(expiry: string) {
  const diff = parseLocalDate(expiry).getTime() - startOfToday().getTime()
  return Math.round(diff / 86_400_000)
}

export function fefoLevel(days: number): FefoLevel {
  if (days <= 3) return 'red'
  if (days <= 7) return 'yellow'
  return 'green'
}

export function daysLeftLabel(days: number) {
  if (days < 0) return `Lewat ${Math.abs(days)} hari`
  if (days === 0) return 'Hari ini'
  return `${days} hari lagi`
}

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export function formatDate(value: string) {
  return dateFormatter.format(parseLocalDate(value))
}

export function alertMessage(item: Item) {
  const days = daysLeft(item.expiry)
  const when = days < 0 ? 'sudah expired' : days === 0 ? 'expired hari ini' : `akan expired dalam ${days} hari`
  return `Notifikasi dikirim: ${item.name} ${when} di ${item.location}`
}

export function createSeedItems(): Item[] {
  return [
    { id: 'seed-1', name: 'Susu UHT 1L', category: 'Makanan & Minuman', location: 'Kulkas Rak Tengah', expiry: dateFromToday(2), seal: 'opened' },
    { id: 'seed-2', name: 'Yoghurt Plain', category: 'Makanan & Minuman', location: 'Kulkas Rak Atas', expiry: dateFromToday(5), seal: 'sealed' },
    { id: 'seed-3', name: 'Paracetamol 500mg', category: 'Obat-obatan', location: 'Kotak Obat P3K', expiry: dateFromToday(6), seal: 'opened' },
    { id: 'seed-4', name: 'Kecap Manis', category: 'Makanan & Minuman', location: 'Meja Dapur', expiry: dateFromToday(45), seal: 'sealed' },
    { id: 'seed-5', name: 'Sunscreen SPF 50', category: 'Skincare', location: 'Meja Dapur', expiry: dateFromToday(120), seal: 'opened' },
  ]
}

export function createSeedNotifications(items: Item[]): Notification[] {
  return items
    .filter((item) => daysLeft(item.expiry) <= 7)
    .map((item, index) => ({
      id: `notif-${item.id}`,
      message: alertMessage(item),
      sentAt: index === 0 ? 'Hari ini, 07.00' : 'Kemarin, 07.00',
      level: fefoLevel(daysLeft(item.expiry)),
    }))
}
