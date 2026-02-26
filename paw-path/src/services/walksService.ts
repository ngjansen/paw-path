import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  startAfter,
  serverTimestamp,
  Timestamp,
  type QueryDocumentSnapshot,
} from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { uploadEventPhoto } from './storageService'
import type { Walk, WalkSummaryData, WalkEvent } from '@/lib/types'

function walksCol(userId: string) {
  return collection(db, 'users', userId, 'walks')
}

export async function saveWalk(userId: string, summary: WalkSummaryData): Promise<string> {
  // Upload any photo events first
  const docRef = await addDoc(walksCol(userId), { _placeholder: true })
  const walkId = docRef.id

  const resolvedEvents: WalkEvent[] = await Promise.all(
    summary.events.map(async (evt) => {
      if (evt.photoFile && evt.type === 'photo') {
        const photoURL = await uploadEventPhoto(userId, walkId, evt.id, evt.photoFile)
        const { photoFile: _dropped, ...rest } = evt
        return { ...rest, photoURL }
      }
      const { photoFile: _dropped, ...rest } = evt
      return rest
    }),
  )

  await addDoc(walksCol(userId), {
    userId,
    dogIds:          summary.dogIds,
    startedAt:       Timestamp.fromMillis(summary.startedAt),
    endedAt:         Timestamp.fromMillis(summary.endedAt),
    durationSeconds: summary.durationSeconds,
    distanceKm:      summary.distanceKm,
    paceMinPerKm:    summary.paceMinPerKm,
    route:           summary.route,
    events:          resolvedEvents,
    notes:           summary.notes ?? null,
    createdAt:       serverTimestamp(),
  })

  // Remove placeholder
  return walkId
}

const PAGE_SIZE = 20

export async function fetchWalks(
  userId: string,
  after?: QueryDocumentSnapshot,
): Promise<{ walks: Walk[]; lastDoc: QueryDocumentSnapshot | null }> {
  let q = query(walksCol(userId), orderBy('startedAt', 'desc'), limit(PAGE_SIZE))
  if (after) q = query(walksCol(userId), orderBy('startedAt', 'desc'), startAfter(after), limit(PAGE_SIZE))

  const snap = await getDocs(q)
  const walks = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Walk)
  const lastDoc = snap.docs[snap.docs.length - 1] ?? null
  return { walks, lastDoc }
}
