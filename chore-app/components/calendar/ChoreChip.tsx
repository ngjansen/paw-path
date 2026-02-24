'use client'

import * as Popover from '@radix-ui/react-popover'
import { format, parseISO } from 'date-fns'
import { Avatar } from '@/components/ui/Avatar'
import { PriorityBadge, CategoryBadge } from '@/components/ui/Badge'
import type { Chore, TeamMember, CompletionRecord } from '@/lib/types'

interface ChoreChipProps {
  chore: Chore
  occurrenceDate: string   // YYYY-MM-DD
  member?: TeamMember
  isCompleted: boolean
  completionRecord?: CompletionRecord
  onMarkComplete: (choreId: string, occurrenceDate: string, name: string, note?: string) => void
  onEdit: (chore: Chore) => void
  onDelete: (choreId: string) => void
}

const priorityBorder: Record<string, string> = {
  high: 'border-l-red-500',
  medium: 'border-l-yellow-400',
  low: 'border-l-green-500',
}

export function ChoreChip({
  chore,
  occurrenceDate,
  member,
  isCompleted,
  completionRecord,
  onMarkComplete,
  onEdit,
  onDelete,
}: ChoreChipProps) {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button
          className={`w-full text-left px-1.5 py-0.5 rounded text-xs border-l-2 ${priorityBorder[chore.priority]} ${
            isCompleted
              ? 'bg-gray-100 text-gray-400 line-through'
              : 'bg-white hover:bg-gray-50 text-gray-700'
          } shadow-sm truncate flex items-center gap-1 transition-colors`}
          style={member && !isCompleted ? { borderLeftColor: member.color } : undefined}
        >
          {member && (
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: member.color }}
            />
          )}
          <span className="truncate">{chore.title}</span>
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          className="z-50 w-72 bg-white rounded-xl shadow-xl border border-gray-200 p-4"
          sideOffset={4}
          align="start"
        >
          <div className="space-y-3">
            {/* Header */}
            <div>
              <h3 className={`font-semibold text-gray-900 ${isCompleted ? 'line-through text-gray-400' : ''}`}>
                {chore.title}
              </h3>
              {chore.description && (
                <p className="text-sm text-gray-500 mt-1">{chore.description}</p>
              )}
            </div>

            {/* Meta */}
            <div className="flex flex-wrap gap-1.5">
              <PriorityBadge priority={chore.priority} />
              {chore.category && <CategoryBadge category={chore.category} />}
            </div>

            {/* Assignee */}
            {member && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Avatar name={member.name} color={member.color} size="sm" />
                <span>{member.name}</span>
              </div>
            )}

            {/* Occurrence date */}
            <div className="text-xs text-gray-400">
              Scheduled: {format(parseISO(occurrenceDate), 'MMM d, yyyy')}
            </div>

            {/* Completion info */}
            {isCompleted && completionRecord && (
              <div className="bg-green-50 rounded-lg p-2 text-xs text-green-700 space-y-0.5">
                <div className="font-medium">Completed</div>
                <div>By: {completionRecord.completedBy}</div>
                <div>At: {format(parseISO(completionRecord.completedAt), 'MMM d, h:mm a')}</div>
                {completionRecord.note && <div>Note: {completionRecord.note}</div>}
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-2 pt-1">
              {!isCompleted && (
                <MarkCompleteButton
                  onConfirm={(name, note) => onMarkComplete(chore.id, occurrenceDate, name, note)}
                />
              )}
              <button
                onClick={() => onEdit(chore)}
                className="flex-1 px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => {
                  if (confirm(`Delete "${chore.title}"? This will remove all occurrences.`)) {
                    onDelete(chore.id)
                  }
                }}
                className="px-3 py-1.5 text-sm bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
          <Popover.Arrow className="fill-white" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}

// Inline mark complete with name input
function MarkCompleteButton({ onConfirm }: { onConfirm: (name: string, note?: string) => void }) {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button className="flex-1 px-3 py-1.5 text-sm bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors font-medium">
          Mark complete
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className="z-[60] w-64 bg-white rounded-xl shadow-xl border border-gray-200 p-4" sideOffset={4}>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const fd = new FormData(e.currentTarget)
              const name = (fd.get('name') as string).trim()
              const note = (fd.get('note') as string).trim() || undefined
              if (!name) return
              onConfirm(name, note)
            }}
            className="space-y-3"
          >
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Your name *</label>
              <input
                name="name"
                required
                autoFocus
                className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Note (optional)</label>
              <input
                name="note"
                className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Any notes?"
              />
            </div>
            <button
              type="submit"
              className="w-full px-3 py-1.5 text-sm bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors font-medium"
            >
              Confirm
            </button>
          </form>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}
