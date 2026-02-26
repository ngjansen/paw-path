import type { ReactNode } from 'react'
import { useAuthStore } from '@/store/authStore'
import { FullPageSpinner } from '@/components/ui/LoadingSpinner'

// Auth is bypassed — just wait for anonymous sign-in to resolve, then render.
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const loading = useAuthStore((s) => s.loading)
  if (loading) return <FullPageSpinner />
  return <>{children}</>
}
