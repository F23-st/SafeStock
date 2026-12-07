'use client'

import dynamic from 'next/dynamic'

// Rendered client-only so "days left" is computed from the user's local date, avoiding hydration mismatches.
export const ExpiraLogLoader = dynamic(
  () => import('./expiralog-app').then((mod) => mod.ExpiraLogApp),
  { ssr: false, loading: () => <div className="min-h-dvh bg-muted" /> },
)
