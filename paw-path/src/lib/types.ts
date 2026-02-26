import type { Timestamp } from 'firebase/firestore'

// ─── User ────────────────────────────────────────────────────────────────────
export interface UserProfile {
  uid: string
  email: string
  displayName?: string
  photoURL?: string
  createdAt: Timestamp
}

// ─── Dog ─────────────────────────────────────────────────────────────────────
export interface Dog {
  id: string
  ownerId: string
  name: string
  breed?: string
  birthDate?: string       // ISO date string
  photoURL?: string
  createdAt: Timestamp
}

export interface DogFormData {
  name: string
  breed?: string
  birthDate?: string
  photoFile?: File
}

// ─── Walk Events ─────────────────────────────────────────────────────────────
export type WalkEventType = 'pee' | 'poo' | 'note' | 'photo'

export interface WalkEvent {
  id: string
  type: WalkEventType
  timestamp: number        // epoch ms
  coordinates: [number, number]  // [lng, lat]
  note?: string
  photoURL?: string
  // held locally during walk, not stored in Firestore
  photoFile?: File
}

// ─── Walk ─────────────────────────────────────────────────────────────────────
export interface GeoLineString {
  type: 'LineString'
  coordinates: [number, number][]  // [lng, lat][]
}

export interface Walk {
  id: string
  userId: string
  dogIds: string[]
  startedAt: Timestamp
  endedAt: Timestamp
  durationSeconds: number
  distanceKm: number
  paceMinPerKm: string
  route: GeoLineString
  events: WalkEvent[]
  notes?: string
  createdAt: Timestamp
}

export interface WalkSummaryData {
  dogIds: string[]
  startedAt: number       // epoch ms
  endedAt: number
  durationSeconds: number
  distanceKm: number
  paceMinPerKm: string
  route: GeoLineString
  events: WalkEvent[]
  notes?: string
}

// ─── Walk Store State Machine ─────────────────────────────────────────────────
export type WalkStatus = 'idle' | 'active' | 'ended'

export interface WalkState {
  status: WalkStatus
  dogIds: string[]
  startedAt: number | null   // epoch ms
  endedAt: number | null
  coordinates: [number, number][]
  events: WalkEvent[]
  distanceKm: number
  elapsedSeconds: number
}
