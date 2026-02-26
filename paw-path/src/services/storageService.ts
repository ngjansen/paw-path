import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { storage } from '@/lib/firebase'

export async function uploadDogPhoto(userId: string, dogId: string, file: File): Promise<string> {
  const storageRef = ref(storage, `users/${userId}/dogs/${dogId}/profile.jpg`)
  await uploadBytes(storageRef, file)
  return getDownloadURL(storageRef)
}

export async function uploadEventPhoto(
  userId: string,
  walkId: string,
  eventId: string,
  file: File,
): Promise<string> {
  const storageRef = ref(storage, `users/${userId}/walks/${walkId}/events/${eventId}.jpg`)
  await uploadBytes(storageRef, file)
  return getDownloadURL(storageRef)
}
