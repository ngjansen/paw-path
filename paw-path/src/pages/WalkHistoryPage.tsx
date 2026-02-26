import { useEffect, useState } from 'react'
import { useNavigate }    from 'react-router-dom'
import { useAuthStore }   from '@/store/authStore'
import { fetchWalks }     from '@/services/walksService'
import { formatDuration } from '@/lib/paceCalc'
import { Button }         from '@/components/ui/Button'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorMessage }   from '@/components/ui/ErrorMessage'
import type { Walk }      from '@/lib/types'
import type { QueryDocumentSnapshot } from 'firebase/firestore'

export function WalkHistoryPage() {
  const navigate   = useNavigate()
  const user       = useAuthStore((s) => s.user)
  const [walks,    setWalks]    = useState<Walk[]>([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState('')
  const [lastDoc,  setLastDoc]  = useState<QueryDocumentSnapshot | null>(null)
  const [hasMore,  setHasMore]  = useState(true)

  async function load(after?: QueryDocumentSnapshot) {
    if (!user) return
    setLoading(true)
    setError('')
    try {
      const { walks: fetched, lastDoc: ld } = await fetchWalks(user.uid, after)
      setWalks((prev) => after ? [...prev, ...fetched] : fetched)
      setLastDoc(ld)
      setHasMore(fetched.length === 20)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { void load() }, [user])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-10 flex items-center gap-2 bg-white px-4 py-3 shadow-sm">
        <button onClick={() => navigate('/dogs')} className="text-brand-600 font-medium">← Back</button>
        <h1 className="text-xl font-extrabold text-brand-700">Walk history</h1>
      </div>

      <div className="mx-auto max-w-lg px-4 py-6 flex flex-col gap-3">
        {error && <ErrorMessage message={error} onRetry={() => void load()} />}

        {walks.map((walk) => {
          const date = walk.startedAt.toDate().toLocaleDateString([], {
            weekday: 'short', month: 'short', day: 'numeric',
          })
          const distLabel = walk.distanceKm >= 1
            ? `${walk.distanceKm.toFixed(2)} km`
            : `${(walk.distanceKm * 1000).toFixed(0)} m`
          return (
            <div key={walk.id} className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-gray-900">{date}</p>
                <p className="text-sm text-gray-400">
                  {walk.startedAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              <div className="mt-2 flex gap-4 text-sm text-gray-600">
                <span>{formatDuration(walk.durationSeconds)}</span>
                <span>{distLabel}</span>
                {walk.paceMinPerKm !== '—' && <span>{walk.paceMinPerKm} /km</span>}
                {walk.events.length > 0 && (
                  <span>{walk.events.length} event{walk.events.length !== 1 ? 's' : ''}</span>
                )}
              </div>
            </div>
          )
        })}

        {walks.length === 0 && !loading && (
          <div className="py-16 text-center text-gray-400">No walks yet. Get moving! 🐾</div>
        )}

        {loading && (
          <div className="flex justify-center py-8">
            <LoadingSpinner />
          </div>
        )}

        {hasMore && !loading && (
          <Button variant="secondary" onClick={() => void load(lastDoc ?? undefined)}>
            Load more
          </Button>
        )}
      </div>
    </div>
  )
}
