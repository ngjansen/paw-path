import { useEffect, useState } from 'react'
import { useNavigate }      from 'react-router-dom'
import { useWalkStore }     from '@/store/walkStore'
import { useAuthStore }     from '@/store/authStore'
import { calcPace }         from '@/lib/paceCalc'
import { saveWalk }         from '@/services/walksService'
import { SummaryMap }       from '@/components/summary/SummaryMap'
import { SummaryStats }     from '@/components/summary/SummaryStats'
import { EventTimeline }    from '@/components/summary/EventTimeline'
import { Button }           from '@/components/ui/Button'
import { ErrorMessage }     from '@/components/ui/ErrorMessage'
import type { GeoLineString, WalkSummaryData } from '@/lib/types'

export function WalkSummaryPage() {
  const navigate   = useNavigate()
  const user       = useAuthStore((s) => s.user)
  const { status, dogIds, startedAt, endedAt, coordinates, events, distanceKm } = useWalkStore()
  const resetWalk  = useWalkStore((s) => s.resetWalk)

  const [saving, setSaving]   = useState(false)
  const [saved,  setSaved]    = useState(false)
  const [error,  setError]    = useState('')

  // Guard
  useEffect(() => {
    if (status === 'idle') navigate('/dogs', { replace: true })
  }, [status, navigate])

  const duration = startedAt && endedAt ? Math.floor((endedAt - startedAt) / 1000) : 0
  const pace     = calcPace(duration, distanceKm)

  const route: GeoLineString = { type: 'LineString', coordinates }

  async function handleSave() {
    if (!user || saving || saved) return
    setSaving(true)
    setError('')
    try {
      const summary: WalkSummaryData = {
        dogIds,
        startedAt: startedAt!,
        endedAt:   endedAt!,
        durationSeconds: duration,
        distanceKm,
        paceMinPerKm: pace,
        route,
        events,
      }
      await saveWalk(user.uid, summary)
      setSaved(true)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save walk')
    } finally {
      setSaving(false)
    }
  }

  function handleDone() {
    resetWalk()
    navigate('/dogs')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white px-4 py-3 shadow-sm">
        <h1 className="text-xl font-extrabold text-brand-700">Walk summary</h1>
      </div>

      <div className="mx-auto max-w-lg px-4 py-6 flex flex-col gap-6">
        {/* Map */}
        <div className="h-64 rounded-2xl overflow-hidden shadow-sm">
          {coordinates.length > 0 ? (
            <SummaryMap route={route} events={events} />
          ) : (
            <div className="flex h-full items-center justify-center bg-gray-100 text-gray-400">
              No route recorded
            </div>
          )}
        </div>

        {/* Stats */}
        <SummaryStats
          durationSeconds={duration}
          distanceKm={distanceKm}
          paceMinPerKm={pace}
        />

        {/* Events */}
        <section>
          <h2 className="mb-3 text-lg font-bold text-gray-900">Events</h2>
          <EventTimeline events={events} />
        </section>

        {/* Actions */}
        {error && <ErrorMessage message={error} />}

        {!saved ? (
          <Button size="lg" className="w-full" loading={saving} onClick={handleSave}>
            {saving ? 'Saving…' : 'Save walk'}
          </Button>
        ) : (
          <div className="rounded-2xl bg-brand-50 p-4 text-center">
            <p className="font-semibold text-brand-700">Walk saved!</p>
          </div>
        )}

        <Button variant="secondary" size="lg" className="w-full" onClick={handleDone}>
          Done
        </Button>
      </div>
    </div>
  )
}
