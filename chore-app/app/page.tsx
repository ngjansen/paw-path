'use client'

import { useState, useCallback } from 'react'
import { addMonths, subMonths, format } from 'date-fns'
import { MonthCalendar } from '@/components/calendar/MonthCalendar'
import { ChoreFormModal } from '@/components/chores/ChoreFormModal'
import { TeamPanel } from '@/components/team/TeamPanel'
import { HistoryPanel } from '@/components/history/HistoryPanel'
import { useChores } from '@/hooks/useChores'
import { useTeam } from '@/hooks/useTeam'
import type { Chore } from '@/lib/types'

export default function HomePage() {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [choreModalOpen, setChoreModalOpen] = useState(false)
  const [teamPanelOpen, setTeamPanelOpen] = useState(false)
  const [historyPanelOpen, setHistoryPanelOpen] = useState(false)
  const [editingChore, setEditingChore] = useState<Chore | undefined>(undefined)

  const { chores, completions, addChore, updateChore, deleteChore, markComplete } = useChores()
  const { members, addMember, removeMember } = useTeam()

  const handleOpenNewChore = useCallback(() => {
    setEditingChore(undefined)
    setChoreModalOpen(true)
  }, [])

  const handleEditChore = useCallback((chore: Chore) => {
    setEditingChore(chore)
    setChoreModalOpen(true)
  }, [])

  const handleSaveChore = useCallback((data: Omit<Chore, 'id' | 'createdAt'>) => {
    if (editingChore) {
      updateChore(editingChore.id, data)
    } else {
      addChore(data)
    }
  }, [editingChore, addChore, updateChore])

  const handleMarkComplete = useCallback((
    choreId: string,
    occurrenceDate: string,
    name: string,
    note?: string,
  ) => {
    markComplete(choreId, occurrenceDate, name, note)
  }, [markComplete])

  return (
    <div className="flex flex-col h-screen">
      {/* Top nav */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between flex-shrink-0 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <h1 className="text-lg font-semibold text-gray-900">Office Chores</h1>
        </div>

        {/* Month navigation */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentMonth(m => subMonths(m, 1))}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-600"
            aria-label="Previous month"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setCurrentMonth(new Date())}
            className="px-3 py-1.5 text-sm font-medium text-gray-900 hover:bg-gray-100 rounded-lg transition-colors min-w-[140px] text-center"
          >
            {format(currentMonth, 'MMMM yyyy')}
          </button>
          <button
            onClick={() => setCurrentMonth(m => addMonths(m, 1))}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-600"
            aria-label="Next month"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setHistoryPanelOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            History
            {completions.length > 0 && (
              <span className="bg-gray-200 text-gray-600 text-xs rounded-full px-1.5 py-0.5 min-w-[1.25rem] text-center">
                {completions.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setTeamPanelOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Team
            {members.length > 0 && (
              <span className="bg-gray-200 text-gray-600 text-xs rounded-full px-1.5 py-0.5 min-w-[1.25rem] text-center">
                {members.length}
              </span>
            )}
          </button>
          <button
            onClick={handleOpenNewChore}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Chore
          </button>
        </div>
      </header>

      {/* Calendar */}
      <main className="flex-1 overflow-auto">
        <MonthCalendar
          currentMonth={currentMonth}
          chores={chores}
          members={members}
          completions={completions}
          onMarkComplete={handleMarkComplete}
          onEdit={handleEditChore}
          onDelete={deleteChore}
        />
      </main>

      {/* Empty state overlay */}
      {chores.length === 0 && (
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center">
          <div className="text-center pointer-events-auto bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <p className="text-gray-600 font-medium mb-1">No chores yet</p>
            <p className="text-gray-400 text-sm mb-4">Add team members and create chores to get started.</p>
            <div className="flex gap-2 justify-center">
              <button
                onClick={() => setTeamPanelOpen(true)}
                className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm rounded-lg transition-colors"
              >
                Add team members
              </button>
              <button
                onClick={handleOpenNewChore}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                Add first chore
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <ChoreFormModal
        open={choreModalOpen}
        onOpenChange={setChoreModalOpen}
        members={members}
        initialData={editingChore}
        onSave={handleSaveChore}
      />
      <TeamPanel
        open={teamPanelOpen}
        onOpenChange={setTeamPanelOpen}
        members={members}
        chores={chores}
        onAddMember={addMember}
        onRemoveMember={removeMember}
      />
      <HistoryPanel
        open={historyPanelOpen}
        onOpenChange={setHistoryPanelOpen}
        completions={completions}
        chores={chores}
        members={members}
      />
    </div>
  )
}
