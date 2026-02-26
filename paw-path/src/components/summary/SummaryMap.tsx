import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import type { GeoLineString, WalkEvent } from '@/lib/types'

mapboxgl.accessToken = import.meta.env['VITE_MAPBOX_TOKEN'] as string

interface SummaryMapProps {
  route:  GeoLineString
  events: WalkEvent[]
}

export function SummaryMap({ route, events }: SummaryMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef       = useRef<mapboxgl.Map | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style:     'mapbox://styles/mapbox/outdoors-v12',
      center:    route.coordinates[0] ?? [103.8198, 1.3521],
      zoom:      14,
      interactive: false,
      attributionControl: false,
    })
    mapRef.current = map

    map.on('load', () => {
      map.addSource('route', {
        type: 'geojson',
        data: { type: 'Feature', properties: {}, geometry: route },
      })
      map.addLayer({
        id: 'route-line',
        type: 'line',
        source: 'route',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#16a34a', 'line-width': 5 },
      })

      // Fit bounds to route
      if (route.coordinates.length > 1) {
        const bounds = route.coordinates.reduce(
          (b, c) => b.extend(c as [number, number]),
          new mapboxgl.LngLatBounds(route.coordinates[0], route.coordinates[0]),
        )
        map.fitBounds(bounds, { padding: 40 })
      }

      // Event markers
      for (const evt of events) {
        const el = document.createElement('div')
        el.className = 'flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-md text-base border border-gray-200'
        el.textContent = evt.type === 'pee' ? '💧' : evt.type === 'poo' ? '💩' : evt.type === 'photo' ? '📷' : '📝'
        new mapboxgl.Marker({ element: el }).setLngLat(evt.coordinates).addTo(map)
      }
    })

    return () => { map.remove(); mapRef.current = null }
  }, [route, events])

  return <div ref={containerRef} className="h-full w-full rounded-2xl overflow-hidden" />
}
