import { useEffect } from 'react'
import { useNavigate }      from 'react-router-dom'
import { useWalkStore }     from '@/store/walkStore'
import { useGps }           from '@/hooks/useGps'
import { useWakeLock }      from '@/hooks/useWakeLock'
import { useStopwatch }     from '@/hooks/useStopwatch'
import { WalkMap }          from '@/components/walk/WalkMap'
import { WalkStatsBar }     from '@/components/walk/WalkStatsBar'
import { EventLogger }      from '@/components/walk/EventLogger'
import { EndWalkButton }    from '@/components/walk/EndWalkButton'
import { ErrorMessage }     from '@/components/ui/ErrorMessage'

export function ActiveWalkPage() {
  const navigate    = useNavigate()
  const status      = useWalkStore((s) => s.status)
  const startedAt   = useWalkStore((s) => s.startedAt)
  const distanceKm  = useWalkStore((s) => s.distanceKm)
  const { error: gpsError } = useGps()
  const { elapsed, start }  = useStopwatch()

  // Guard: must arrive here with an active walk
  useEffect(() => {
    if (status === 'idle') navigate('/dogs', { replace: true })
    if (status === 'ended') navigate('/walk/summary', { replace: true })
  }, [status, navigate])

  // Start stopwatch from persisted startedAt
  useEffect(() => {
    if (startedAt) start(startedAt)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startedAt])

  useWakeLock(status === 'active')

  return (
    <div className="flex h-screen flex-col">
      {/* Map fills remaining space */}
      <div className="relative flex-1">
        <WalkMap />
        {gpsError && (
          <div className="absolute left-4 right-4 top-4 z-10">
            <ErrorMessage message={`GPS: ${gpsError}`} />
          </div>
        )}
      </div>

      {/* Bottom panel */}
      <div className="flex flex-col">
        <WalkStatsBar elapsed={elapsed} distanceKm={distanceKm} />
        <EventLogger />
        <EndWalkButton />
      </div>
    </div>
  )
}
