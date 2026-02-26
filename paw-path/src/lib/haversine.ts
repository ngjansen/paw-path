const R = 6371 // Earth radius in km

function toRad(deg: number): number {
  return deg * (Math.PI / 180)
}

/**
 * Haversine formula — returns distance in km between two lat/lng points.
 */
export function haversineKm(
  lat1: number, lon1: number,
  lat2: number, lon2: number,
): number {
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) ** 2
  return R * 2 * Math.asin(Math.sqrt(a))
}

/**
 * Sum total distance along an ordered array of [lng, lat] coordinates.
 */
export function totalDistanceKm(coords: [number, number][]): number {
  if (coords.length < 2) return 0
  let total = 0
  for (let i = 1; i < coords.length; i++) {
    const [lon1, lat1] = coords[i - 1]!
    const [lon2, lat2] = coords[i]!
    total += haversineKm(lat1, lon1, lat2, lon2)
  }
  return total
}
