'use client'

import { useState, useEffect, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { storage } from '@/lib/storage'
import type { TeamMember } from '@/lib/types'

export function useTeam() {
  const [members, setMembersState] = useState<TeamMember[]>([])

  useEffect(() => {
    setMembersState(storage.getMembers())
  }, [])

  const persist = useCallback((updated: TeamMember[]) => {
    storage.setMembers(updated)
    setMembersState(updated)
  }, [])

  const addMember = useCallback((name: string, color: string) => {
    const member: TeamMember = {
      id: uuidv4(),
      name: name.trim(),
      color,
      createdAt: new Date().toISOString(),
    }
    persist([...storage.getMembers(), member])
    return member
  }, [persist])

  const removeMember = useCallback((id: string) => {
    persist(storage.getMembers().filter(m => m.id !== id))
  }, [persist])

  const getMember = useCallback((id: string) => {
    return members.find(m => m.id === id)
  }, [members])

  return { members, addMember, removeMember, getMember }
}
