/**
 * Calculates pace as "M:SS /km" string.
 * Returns "—" when distance is too small to compute.
 */
export function calcPace(durationSeconds: number, distanceKm: number): string {
  if (distanceKm < 0.01) return '—'
  const secPerKm = durationSeconds / distanceKm
  const mins = Math.floor(secPerKm / 60)
  const secs = Math.round(secPerKm % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

/**
 * Format elapsed seconds as HH:MM:SS or MM:SS.
 */
export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  if (h > 0) {
    return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}
