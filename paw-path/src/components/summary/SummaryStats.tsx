import { formatDuration } from '@/lib/paceCalc'

interface SummaryStatsProps {
  durationSeconds: number
  distanceKm:      number
  paceMinPerKm:    string
}

export function SummaryStats({ durationSeconds, distanceKm, paceMinPerKm }: SummaryStatsProps) {
  const distLabel = distanceKm >= 1
    ? `${distanceKm.toFixed(2)} km`
    : `${(distanceKm * 1000).toFixed(0)} m`

  return (
    <div className="grid grid-cols-3 gap-3">
      <StatCard label="Duration"  value={formatDuration(durationSeconds)} />
      <StatCard label="Distance"  value={distLabel} />
      <StatCard label="Pace"      value={paceMinPerKm === '—' ? '—' : `${paceMinPerKm} /km`} />
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-brand-50 p-3 text-center">
      <p className="text-xs text-brand-600 font-medium">{label}</p>
      <p className="text-lg font-bold text-brand-900 tabular-nums">{value}</p>
    </div>
  )
}
