import { useEffect, useRef } from 'react'

/**
 * Acquires a WakeLock while `active` is true, preventing screen sleep during walks.
 * Silently no-ops in unsupported browsers.
 */
export function useWakeLock(active: boolean) {
  const lockRef = useRef<WakeLockSentinel | null>(null)

  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return

    let cancelled = false

    navigator.wakeLock.request('screen').then((lock) => {
      if (cancelled) { void lock.release(); return }
      lockRef.current = lock
    }).catch(() => { /* silently ignore */ })

    return () => {
      cancelled = true
      lockRef.current?.release().catch(() => {})
      lockRef.current = null
    }
  }, [active])
}
