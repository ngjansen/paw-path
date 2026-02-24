'use client'

import { useState } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Avatar } from '@/components/ui/Avatar'
import type { TeamMember, Chore } from '@/lib/types'

const PRESET_COLORS = [
  '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
  '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1',
]

interface TeamPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  members: TeamMember[]
  chores: Chore[]
  onAddMember: (name: string, color: string) => void
  onRemoveMember: (id: string) => void
}

export function TeamPanel({
  open,
  onOpenChange,
  members,
  chores,
  onAddMember,
  onRemoveMember,
}: TeamPanelProps) {
  const [name, setName] = useState('')
  const [color, setColor] = useState(PRESET_COLORS[0])

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    onAddMember(name.trim(), color)
    setName('')
    setColor(PRESET_COLORS[0])
  }

  function handleRemove(member: TeamMember) {
    const assignedCount = chores.filter(c => c.assigneeId === member.id).length
    const msg = assignedCount > 0
      ? `${member.name} is assigned to ${assignedCount} chore(s). Remove them anyway?`
      : `Remove ${member.name} from the team?`
    if (confirm(msg)) {
      onRemoveMember(member.id)
    }
  }

  return (
    <Modal open={open} onOpenChange={onOpenChange} title="Team Members">
      <div className="space-y-5">
        {/* Member list */}
        <div className="space-y-2">
          {members.length === 0 && (
            <p className="text-sm text-gray-400 text-center py-4">No team members yet.</p>
          )}
          {members.map(member => {
            const assignedCount = chores.filter(c => c.assigneeId === member.id).length
            return (
              <div
                key={member.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <Avatar name={member.name} color={member.color} size="md" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{member.name}</p>
                  <p className="text-xs text-gray-400">
                    {assignedCount === 0
                      ? 'No chores assigned'
                      : `${assignedCount} chore${assignedCount > 1 ? 's' : ''} assigned`}
                  </p>
                </div>
                <button
                  onClick={() => handleRemove(member)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded"
                  title="Remove member"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )
          })}
        </div>

        {/* Add member form */}
        <div className="border-t border-gray-100 pt-4">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Add member</h3>
          <form onSubmit={handleAdd} className="space-y-3">
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Name"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div>
              <p className="text-xs text-gray-500 mb-1.5">Avatar color</p>
              <div className="flex gap-2 flex-wrap">
                {PRESET_COLORS.map(c => (
                  <button
                    type="button"
                    key={c}
                    onClick={() => setColor(c)}
                    className={`w-7 h-7 rounded-full transition-transform ${
                      color === c ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
            <button
              type="submit"
              disabled={!name.trim()}
              className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-lg text-sm font-medium transition-colors"
            >
              Add member
            </button>
          </form>
        </div>
      </div>
    </Modal>
  )
}
