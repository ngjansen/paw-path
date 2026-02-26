import { useEffect, useRef, useState } from 'react'
import { useWalkStore } from '@/store/walkStore'

interface GpsState {
  error: string | null
  supported: boolean
}

const GPS_OPTIONS: PositionOptions = {
  enableHighAccuracy: true,
  timeout: 10_000,
  maximumAge: 5_000,
}

/**
 * Attaches navigator.geolocation.watchPosition to the walk store.
 * Only active when the walk is in 'active' state.
 */
export function useGps(): GpsState {
  const status      = useWalkStore((s) => s.status)
  const addCoord    = useWalkStore((s) => s.addCoordinate)
  const [error, setError] = useState<string | null>(null)
  const watchId     = useRef<number | null>(null)

  const supported = 'geolocation' in navigator

  useEffect(() => {
    if (status !== 'active' || !supported) return

    watchId.current = navigator.geolocation.watchPosition(
      (pos) => {
        setError(null)
        addCoord(pos.coords.longitude, pos.coords.latitude)
      },
      (err) => setError(err.message),
      GPS_OPTIONS,
    )

    return () => {
      if (watchId.current !== null) {
        navigator.geolocation.clearWatch(watchId.current)
        watchId.current = null
      }
    }
  }, [status, supported, addCoord])

  return { error, supported }
}
