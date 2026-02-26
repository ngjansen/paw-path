import { useState, useRef, useCallback } from 'react'

interface Stopwatch {
  elapsed: number   // seconds
  isRunning: boolean
  start: (fromMs?: number) => void
  stop: () => void
  reset: () => void
}

/**
 * Tick-based stopwatch. `start` accepts an optional epoch-ms offset
 * so you can resume from a persisted startedAt timestamp.
 */
export function useStopwatch(): Stopwatch {
  const [elapsed, setElapsed]   = useState(0)
  const [isRunning, setRunning] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const startMsRef  = useRef<number>(0)

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setRunning(false)
  }, [])

  const start = useCallback((fromMs?: number) => {
    stop()
    startMsRef.current = fromMs ?? Date.now()
    setRunning(true)
    intervalRef.current = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startMsRef.current) / 1000))
    }, 1_000)
  }, [stop])

  const reset = useCallback(() => {
    stop()
    setElapsed(0)
  }, [stop])

  return { elapsed, isRunning, start, stop, reset }
}
