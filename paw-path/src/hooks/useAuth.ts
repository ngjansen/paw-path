import { useEffect } from 'react'
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { useAuthStore } from '@/store/authStore'

/**
 * Bootstraps Firebase auth listener. If no user is signed in, automatically
 * signs in anonymously so Firestore has a real uid to work with.
 */
export function useAuth() {
  const setUser    = useAuthStore((s) => s.setUser)
  const setLoading = useAuthStore((s) => s.setLoading)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user)
        setLoading(false)
      } else {
        // No session — sign in anonymously and skip the login page
        signInAnonymously(auth).catch(() => {
          // Anonymous auth disabled or network error — still unblock loading
          setLoading(false)
        })
        // onAuthStateChanged will fire again once anonymous sign-in completes
      }
    })
    return unsub
  }, [setUser, setLoading])
}
