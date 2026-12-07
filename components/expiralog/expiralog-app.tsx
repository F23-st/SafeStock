'use client'

import { useState } from 'react'
import { AddItemScreen } from '@/components/add-item/add-item-screen'
import {
  alertMessage,
  createSeedItems,
  createSeedNotifications,
  daysLeft,
  fefoLevel,
  type Item,
  type Notification,
} from '@/lib/expiralog'
import { BottomNav, type Tab } from './bottom-nav'
import { ItemListScreen } from './item-list-screen'
import { NotificationsScreen } from './notifications-screen'

type View = Tab | 'add'

export function ExpiraLogApp() {
  const [items, setItems] = useState<Item[]>(createSeedItems)
  const [notifications, setNotifications] = useState<Notification[]>(() =>
    createSeedNotifications(createSeedItems()),
  )
  const [view, setView] = useState<View>('list')

  function handleSave(data: Omit<Item, 'id'>) {
    const item: Item = { ...data, id: crypto.randomUUID() }
    setItems((current) => [...current, item])

    const days = daysLeft(item.expiry)
    if (days <= 7) {
      setNotifications((current) => [
        { id: `notif-${item.id}`, message: alertMessage(item), sentAt: 'Baru saja', level: fefoLevel(days) },
        ...current,
      ])
    }
    setView('list')
  }

  function handleToggleSeal(id: string) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, seal: item.seal === 'sealed' ? 'opened' : 'sealed' } : item,
      ),
    )
  }

  function handleDelete(id: string) {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-muted sm:p-6">
      <div className="relative flex h-dvh w-full max-w-[390px] flex-col overflow-hidden bg-background sm:h-[844px] sm:max-h-[calc(100dvh-3rem)] sm:rounded-[2.5rem] sm:shadow-2xl sm:ring-1 sm:ring-border">
        {view === 'add' ? (
          <AddItemScreen onBack={() => setView('list')} onSave={handleSave} />
        ) : (
          <>
            {view === 'list' ? (
              <ItemListScreen
                items={items}
                onAdd={() => setView('add')}
                onToggleSeal={handleToggleSeal}
                onDelete={handleDelete}
              />
            ) : (
              <NotificationsScreen notifications={notifications} />
            )}
            <BottomNav active={view} onChange={setView} notificationCount={notifications.length} />
          </>
        )}
      </div>
    </div>
  )
}
