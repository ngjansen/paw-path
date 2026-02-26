import { useEffect } from 'react'
import { subscribeToDogs } from '@/services/dogsService'
import { useDogsStore } from '@/store/dogsStore'
import { useAuthStore } from '@/store/authStore'

/**
 * Subscribes to the current user's dogs collection.
 * Automatically unsubscribes when user logs out.
 */
export function useDogs() {
  const user   = useAuthStore((s) => s.user)
  const setDogs = useDogsStore((s) => s.setDogs)

  useEffect(() => {
    if (!user) {
      setDogs([])
      return
    }
    const unsub = subscribeToDogs(user.uid, setDogs)
    return unsub
  }, [user, setDogs])
}
