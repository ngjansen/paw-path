'use client'

import { useState, useMemo } from 'react'
import { format, parseISO } from 'date-fns'
import { Modal } from '@/components/ui/Modal'
import type { CompletionRecord, Chore, TeamMember } from '@/lib/types'

interface HistoryPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  completions: CompletionRecord[]
  chores: Chore[]
  members: TeamMember[]
}

export function HistoryPanel({
  open,
  onOpenChange,
  completions,
  chores,
  members,
}: HistoryPanelProps) {
  const [filterChore, setFilterChore] = useState('')
  const [filterMember, setFilterMember] = useState('')

  const filtered = useMemo(() => {
    return [...completions]
      .filter(c => !filterChore || c.choreId === filterChore)
      .filter(c => !filterMember || c.completedBy.toLowerCase().includes(filterMember.toLowerCase()))
      .sort((a, b) => b.completedAt.localeCompare(a.completedAt))
  }, [completions, filterChore, filterMember])

  function getChoreTitle(choreId: string) {
    return chores.find(c => c.id === choreId)?.title ?? '(deleted chore)'
  }

  return (
    <Modal open={open} onOpenChange={onOpenChange} title="Completion History" maxWidth="max-w-xl">
      <div className="space-y-4">
        {/* Filters */}
        <div className="flex gap-3">
          <select
            value={filterChore}
            onChange={e => setFilterChore(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">All chores</option>
            {chores.map(c => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
          <input
            value={filterMember}
            onChange={e => setFilterMember(e.target.value)}
            placeholder="Filter by name..."
            className="flex-1 border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* List */}
        <div className="space-y-2 max-h-[60vh] overflow-y-auto">
          {filtered.length === 0 && (
            <p className="text-sm text-gray-400 text-center py-8">No completions recorded yet.</p>
          )}
          {filtered.map(record => (
            <div
              key={record.id}
              className="p-3 rounded-lg border border-gray-100 hover:border-gray-200 bg-white"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {getChoreTitle(record.choreId)}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Occurrence: {format(parseISO(record.occurrenceDate), 'MMM d, yyyy')}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs font-medium text-gray-700">{record.completedBy}</p>
                  <p className="text-xs text-gray-400">
                    {format(parseISO(record.completedAt), 'MMM d, h:mm a')}
                  </p>
                </div>
              </div>
              {record.note && (
                <p className="mt-1.5 text-xs text-gray-500 italic border-t border-gray-100 pt-1.5">
                  {record.note}
                </p>
              )}
              <div className="mt-1.5">
                <span className="inline-flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Completed
                </span>
              </div>
            </div>
          ))}
        </div>

        {filtered.length > 0 && (
          <p className="text-xs text-gray-400 text-center">
            {filtered.length} record{filtered.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>
    </Modal>
  )
}
