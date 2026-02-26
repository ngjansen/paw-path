import { formatDuration } from '@/lib/paceCalc'
import { calcPace }       from '@/lib/paceCalc'

interface WalkStatsBarProps {
  elapsed:    number   // seconds
  distanceKm: number
}

export function WalkStatsBar({ elapsed, distanceKm }: WalkStatsBarProps) {
  const pace = calcPace(elapsed, distanceKm)

  return (
    <div className="flex items-center justify-around bg-white/95 backdrop-blur-sm px-4 py-3 shadow-sm">
      <Stat label="Duration" value={formatDuration(elapsed)} />
      <div className="h-8 w-px bg-gray-200" />
      <Stat label="Distance" value={distanceKm >= 1 ? `${distanceKm.toFixed(2)} km` : `${(distanceKm * 1000).toFixed(0)} m`} />
      <div className="h-8 w-px bg-gray-200" />
      <Stat label="Pace" value={pace === '—' ? pace : `${pace} /km`} />
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-xs font-medium text-gray-500">{label}</span>
      <span className="text-lg font-bold text-gray-900 tabular-nums">{value}</span>
    </div>
  )
}
