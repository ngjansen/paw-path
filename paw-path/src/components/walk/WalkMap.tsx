import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { useWalkStore } from '@/store/walkStore'

mapboxgl.accessToken = import.meta.env['VITE_MAPBOX_TOKEN'] as string

const SOURCE_ID = 'route'
const LAYER_ID  = 'route-line'

export function WalkMap() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapRef       = useRef<mapboxgl.Map | null>(null)
  const markerRef    = useRef<mapboxgl.Marker | null>(null)

  // ── Bootstrap map ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return

    const map = new mapboxgl.Map({
      container:   mapContainer.current,
      style:       'mapbox://styles/mapbox/outdoors-v12',
      center:      [103.8198, 1.3521], // Singapore default
      zoom:        15,
      attributionControl: false,
    })
    mapRef.current = map

    map.on('load', () => {
      map.addSource(SOURCE_ID, {
        type: 'geojson',
        data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [] } },
      })
      map.addLayer({
        id:     LAYER_ID,
        type:   'line',
        source: SOURCE_ID,
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint:  { 'line-color': '#16a34a', 'line-width': 5, 'line-opacity': 0.9 },
      })
    })

    // GPS marker
    const el = document.createElement('div')
    el.className = 'h-5 w-5 rounded-full bg-brand-600 border-2 border-white shadow-lg'
    markerRef.current = new mapboxgl.Marker({ element: el }).setLngLat([103.8198, 1.3521]).addTo(map)

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  // ── Subscribe to walk store — bypass React render ──────────────────────────
  useEffect(() => {
    const unsub = useWalkStore.subscribe(
      (state) => state.coordinates,
      (coords) => {
        const map = mapRef.current
        if (!map?.loaded()) return
        const source = map.getSource(SOURCE_ID) as mapboxgl.GeoJSONSource | undefined
        if (!source) return

        source.setData({
          type: 'Feature',
          properties: {},
          geometry: { type: 'LineString', coordinates: coords },
        })

        if (coords.length > 0) {
          const last = coords[coords.length - 1]!
          markerRef.current?.setLngLat(last)
          map.easeTo({ center: last, duration: 800 })
        }
      },
    )
    return unsub
  }, [])

  // ── Subscribe to events to place pins ─────────────────────────────────────
  useEffect(() => {
    const markersMap = new Map<string, mapboxgl.Marker>()

    const unsub = useWalkStore.subscribe(
      (state) => state.events,
      (events) => {
        const map = mapRef.current
        if (!map) return

        // Add new markers
        for (const evt of events) {
          if (markersMap.has(evt.id)) continue
          const el = document.createElement('div')
          el.className = 'flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-md text-base border border-gray-200'
          el.textContent = evt.type === 'pee' ? '💧' : evt.type === 'poo' ? '💩' : evt.type === 'photo' ? '📷' : '📝'
          const m = new mapboxgl.Marker({ element: el })
            .setLngLat(evt.coordinates)
            .addTo(map)
          markersMap.set(evt.id, m)
        }

        // Remove deleted markers
        for (const [id, marker] of markersMap) {
          if (!events.find((e) => e.id === id)) {
            marker.remove()
            markersMap.delete(id)
          }
        }
      },
    )

    return () => {
      unsub()
      markersMap.forEach((m) => m.remove())
    }
  }, [])

  return <div ref={mapContainer} className="h-full w-full" />
}
