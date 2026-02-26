import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  onSnapshot,
  query,
  orderBy,
  type Unsubscribe,
} from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { uploadDogPhoto } from './storageService'
import type { Dog, DogFormData } from '@/lib/types'

function dogsCol(userId: string) {
  return collection(db, 'users', userId, 'dogs')
}

export function subscribeToDogs(userId: string, onChange: (dogs: Dog[]) => void): Unsubscribe {
  const q = query(dogsCol(userId), orderBy('createdAt', 'asc'))
  return onSnapshot(q, (snap) => {
    const dogs = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Dog)
    onChange(dogs)
  })
}

export async function addDog(userId: string, data: DogFormData): Promise<string> {
  const docRef = await addDoc(dogsCol(userId), {
    ownerId: userId,
    name: data.name,
    breed: data.breed ?? null,
    birthDate: data.birthDate ?? null,
    photoURL: null,
    createdAt: serverTimestamp(),
  })
  if (data.photoFile) {
    const photoURL = await uploadDogPhoto(userId, docRef.id, data.photoFile)
    await updateDoc(docRef, { photoURL })
  }
  return docRef.id
}

export async function updateDog(
  userId: string,
  dogId: string,
  data: Partial<DogFormData>,
): Promise<void> {
  const ref = doc(db, 'users', userId, 'dogs', dogId)
  const updates: Record<string, unknown> = {}
  if (data.name !== undefined)      updates['name']      = data.name
  if (data.breed !== undefined)     updates['breed']     = data.breed
  if (data.birthDate !== undefined) updates['birthDate'] = data.birthDate
  if (data.photoFile) {
    updates['photoURL'] = await uploadDogPhoto(userId, dogId, data.photoFile)
  }
  await updateDoc(ref, updates)
}

export async function deleteDog(userId: string, dogId: string): Promise<void> {
  await deleteDoc(doc(db, 'users', userId, 'dogs', dogId))
}
