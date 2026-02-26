import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'
import { totalDistanceKm } from '@/lib/haversine'
import { v4 as uuidv4 } from 'uuid'
import type { WalkEvent, WalkEventType, WalkStatus } from '@/lib/types'

interface WalkStore {
  // ─── State Machine ───────────────────────────────────────────────────────
  status: WalkStatus
  dogIds: string[]
  startedAt: number | null
  endedAt: number | null

  // ─── GPS ─────────────────────────────────────────────────────────────────
  coordinates: [number, number][]  // [lng, lat][]
  distanceKm: number
  currentPosition: [number, number] | null

  // ─── Events ──────────────────────────────────────────────────────────────
  events: WalkEvent[]

  // ─── Actions ─────────────────────────────────────────────────────────────
  startWalk: (dogIds: string[]) => void
  endWalk: () => void
  resetWalk: () => void
  addCoordinate: (lng: number, lat: number) => void
  addEvent: (
    type: WalkEventType,
    extra?: { note?: string; photoFile?: File }
  ) => WalkEvent
  removeEvent: (id: string) => void
}

const initialState = {
  status: 'idle' as WalkStatus,
  dogIds: [],
  startedAt: null,
  endedAt: null,
  coordinates: [],
  distanceKm: 0,
  currentPosition: null,
  events: [],
}

export const useWalkStore = create<WalkStore>()(
  subscribeWithSelector((set, get) => ({
    ...initialState,

    startWalk(dogIds) {
      set({ ...initialState, status: 'active', dogIds, startedAt: Date.now() })
    },

    endWalk() {
      set({ status: 'ended', endedAt: Date.now() })
    },

    resetWalk() {
      set(initialState)
    },

    addCoordinate(lng, lat) {
      const { coordinates } = get()
      const next: [number, number][] = [...coordinates, [lng, lat]]
      const distanceKm = totalDistanceKm(next)
      set({ coordinates: next, distanceKm, currentPosition: [lng, lat] })
    },

    addEvent(type, extra = {}) {
      const { coordinates, currentPosition } = get()
      const pos = currentPosition ?? coordinates[coordinates.length - 1] ?? [0, 0]
      const event: WalkEvent = {
        id:          uuidv4(),
        type,
        timestamp:   Date.now(),
        coordinates: pos,
        note:        extra.note,
        photoFile:   extra.photoFile,
      }
      set((s) => ({ events: [...s.events, event] }))
      return event
    },

    removeEvent(id) {
      set((s) => ({ events: s.events.filter((e) => e.id !== id) }))
    },
  })),
)
