import type { TeamMember, Chore, CompletionRecord } from './types'

const KEYS = {
  members: 'chore-app:members',
  chores: 'chore-app:chores',
  completions: 'chore-app:completions',
} as const

function getItem<T>(key: string): T[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T[]) : []
  } catch {
    return []
  }
}

function setItem<T>(key: string, value: T[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(key, JSON.stringify(value))
}

export const storage = {
  getMembers: () => getItem<TeamMember>(KEYS.members),
  setMembers: (v: TeamMember[]) => setItem(KEYS.members, v),

  getChores: () => getItem<Chore>(KEYS.chores),
  setChores: (v: Chore[]) => setItem(KEYS.chores, v),

  getCompletions: () => getItem<CompletionRecord>(KEYS.completions),
  setCompletions: (v: CompletionRecord[]) => setItem(KEYS.completions, v),
}
