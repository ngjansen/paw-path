'use client'

import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  format,
  isSameDay,
} from 'date-fns'
import { DayCell } from './DayCell'
import { getOccurrencesInRange } from '@/lib/recurrence'
import type { Chore, TeamMember, CompletionRecord } from '@/lib/types'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

interface MonthCalendarProps {
  currentMonth: Date
  chores: Chore[]
  members: TeamMember[]
  completions: CompletionRecord[]
  onMarkComplete: (choreId: string, occurrenceDate: string, name: string, note?: string) => void
  onEdit: (chore: Chore) => void
  onDelete: (choreId: string) => void
}

export function MonthCalendar({
  currentMonth,
  chores,
  members,
  completions,
  onMarkComplete,
  onEdit,
  onDelete,
}: MonthCalendarProps) {
  // Build grid: full weeks covering the month
  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const gridStart = startOfWeek(monthStart)
  const gridEnd = endOfWeek(monthEnd)

  // Build all days in the grid
  const days: Date[] = []
  let cursor = gridStart
  while (cursor <= gridEnd) {
    days.push(cursor)
    cursor = addDays(cursor, 1)
  }

  // Precompute occurrences for each chore in this month's grid range
  type DayChore = { chore: Chore; occurrenceDate: string }
  const choresByDay = new Map<string, DayChore[]>()

  for (const chore of chores) {
    const occurrences = getOccurrencesInRange(chore, gridStart, gridEnd)
    for (const occ of occurrences) {
      const key = format(occ, 'yyyy-MM-dd')
      const existing = choresByDay.get(key) ?? []
      existing.push({ chore, occurrenceDate: key })
      choresByDay.set(key, existing)
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 border-b border-gray-200">
        {WEEKDAYS.map(day => (
          <div
            key={day}
            className="py-2 text-center text-xs font-semibold text-gray-500 uppercase tracking-wide"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 flex-1 border-t border-l border-gray-100">
        {days.map(day => {
          const key = format(day, 'yyyy-MM-dd')
          const dayChorePairs = choresByDay.get(key) ?? []
          return (
            <DayCell
              key={key}
              date={day}
              currentMonth={currentMonth}
              chores={dayChorePairs}
              members={members}
              completions={completions}
              onMarkComplete={onMarkComplete}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          )
        })}
      </div>
    </div>
  )
}
