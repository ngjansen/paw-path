import { format, isToday, isSameMonth } from 'date-fns'
import { ChoreChip } from './ChoreChip'
import type { Chore, TeamMember, CompletionRecord } from '@/lib/types'

interface DayCellChore {
  chore: Chore
  occurrenceDate: string
}

interface DayCellProps {
  date: Date
  currentMonth: Date
  chores: DayCellChore[]
  members: TeamMember[]
  completions: CompletionRecord[]
  onMarkComplete: (choreId: string, occurrenceDate: string, name: string, note?: string) => void

  onEdit: (chore: Chore) => void
  onDelete: (choreId: string) => void
}

export function DayCell({
  date,
  currentMonth,
  chores,
  members,
  completions,
  onMarkComplete,
  onEdit,
  onDelete,
}: DayCellProps) {
  const isCurrentMonth = isSameMonth(date, currentMonth)
  const today = isToday(date)

  return (
    <div
      className={`min-h-[100px] p-1 border-b border-r border-gray-100 ${
        !isCurrentMonth ? 'bg-gray-50' : 'bg-white'
      }`}
    >
      <div
        className={`text-xs font-medium mb-1 w-6 h-6 flex items-center justify-center rounded-full ${
          today
            ? 'bg-blue-600 text-white'
            : isCurrentMonth
            ? 'text-gray-900'
            : 'text-gray-300'
        }`}
      >
        {format(date, 'd')}
      </div>
      <div className="space-y-0.5">
        {chores.map(({ chore, occurrenceDate }) => {
          const member = members.find(m => m.id === chore.assigneeId)
          const completed = completions.some(
            c => c.choreId === chore.id && c.occurrenceDate === occurrenceDate
          )
          const record = completions.find(
            c => c.choreId === chore.id && c.occurrenceDate === occurrenceDate
          )
          return (
            <ChoreChip
              key={`${chore.id}-${occurrenceDate}`}
              chore={chore}
              occurrenceDate={occurrenceDate}
              member={member}
              isCompleted={completed}
              completionRecord={record}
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
