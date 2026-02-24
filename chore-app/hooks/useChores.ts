'use client'

import { useState, useEffect, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { storage } from '@/lib/storage'
import type { Chore, CompletionRecord } from '@/lib/types'

export function useChores() {
  const [chores, setChoresState] = useState<Chore[]>([])
  const [completions, setCompletionsState] = useState<CompletionRecord[]>([])

  useEffect(() => {
    setChoresState(storage.getChores())
    setCompletionsState(storage.getCompletions())
  }, [])

  const persistChores = useCallback((updated: Chore[]) => {
    storage.setChores(updated)
    setChoresState(updated)
  }, [])

  const persistCompletions = useCallback((updated: CompletionRecord[]) => {
    storage.setCompletions(updated)
    setCompletionsState(updated)
  }, [])

  const addChore = useCallback((data: Omit<Chore, 'id' | 'createdAt'>) => {
    const chore: Chore = {
      ...data,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    }
    persistChores([...storage.getChores(), chore])
    return chore
  }, [persistChores])

  const updateChore = useCallback((id: string, data: Partial<Omit<Chore, 'id' | 'createdAt'>>) => {
    const updated = storage.getChores().map(c => c.id === id ? { ...c, ...data } : c)
    persistChores(updated)
  }, [persistChores])

  const deleteChore = useCallback((id: string) => {
    persistChores(storage.getChores().filter(c => c.id !== id))
    // Also remove all completions for this chore
    persistCompletions(storage.getCompletions().filter(c => c.choreId !== id))
  }, [persistChores, persistCompletions])

  const markComplete = useCallback((
    choreId: string,
    occurrenceDate: string,
    completedBy: string,
    note?: string,
  ) => {
    const record: CompletionRecord = {
      id: uuidv4(),
      choreId,
      occurrenceDate,
      completedAt: new Date().toISOString(),
      completedBy,
      note,
    }
    persistCompletions([...storage.getCompletions(), record])
    return record
  }, [persistCompletions])

  const isCompleted = useCallback((choreId: string, occurrenceDate: string) => {
    return completions.some(
      c => c.choreId === choreId && c.occurrenceDate === occurrenceDate
    )
  }, [completions])

  const getCompletionRecord = useCallback((choreId: string, occurrenceDate: string) => {
    return completions.find(
      c => c.choreId === choreId && c.occurrenceDate === occurrenceDate
    )
  }, [completions])

  return {
    chores,
    completions,
    addChore,
    updateChore,
    deleteChore,
    markComplete,
    isCompleted,
    getCompletionRecord,
  }
}
