'use client'

import { useState, useEffect } from 'react'
import { Modal } from '@/components/ui/Modal'
import type { Chore, TeamMember, Priority, RecurrenceType } from '@/lib/types'

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

interface ChoreFormModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  members: TeamMember[]
  initialData?: Chore
  onSave: (data: Omit<Chore, 'id' | 'createdAt'>) => void
}

const defaultForm = (): Omit<Chore, 'id' | 'createdAt'> => ({
  title: '',
  description: '',
  assigneeId: '',
  priority: 'medium',
  category: '',
  startDate: new Date().toISOString().slice(0, 10),
  endDate: '',
  recurrence: { type: 'none' },
})

export function ChoreFormModal({
  open,
  onOpenChange,
  members,
  initialData,
  onSave,
}: ChoreFormModalProps) {
  const [form, setForm] = useState(defaultForm())

  useEffect(() => {
    if (open) {
      if (initialData) {
        setForm({
          title: initialData.title,
          description: initialData.description ?? '',
          assigneeId: initialData.assigneeId,
          priority: initialData.priority,
          category: initialData.category,
          startDate: initialData.startDate,
          endDate: initialData.endDate ?? '',
          recurrence: { ...initialData.recurrence },
        })
      } else {
        setForm(defaultForm())
      }
    }
  }, [open, initialData])

  const recType = form.recurrence.type

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title.trim()) return
    const data: Omit<Chore, 'id' | 'createdAt'> = {
      ...form,
      title: form.title.trim(),
      description: form.description?.trim() || undefined,
      endDate: form.endDate || undefined,
      recurrence: {
        ...form.recurrence,
        // Clean up recurrence fields not relevant to current type
        interval: recType === 'daily' ? (form.recurrence.interval ?? 1) : undefined,
        daysOfWeek: recType === 'weekly' ? (form.recurrence.daysOfWeek ?? []) : undefined,
        dayOfMonth: recType === 'monthly' ? (form.recurrence.dayOfMonth ?? 1) : undefined,
      },
    }
    onSave(data)
    onOpenChange(false)
  }

  function toggleDayOfWeek(dow: number) {
    const current = form.recurrence.daysOfWeek ?? []
    const updated = current.includes(dow) ? current.filter(d => d !== dow) : [...current, dow]
    setForm(f => ({ ...f, recurrence: { ...f.recurrence, daysOfWeek: updated } }))
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={initialData ? 'Edit Chore' : 'New Chore'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
          <input
            required
            value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. Clean kitchen"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            value={form.description}
            onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            rows={2}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="Optional details..."
          />
        </div>

        {/* Assignee + Priority row */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Assignee</label>
            <select
              value={form.assigneeId}
              onChange={e => setForm(f => ({ ...f, assigneeId: e.target.value }))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="">Unassigned</option>
              {members.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
            <select
              value={form.priority}
              onChange={e => setForm(f => ({ ...f, priority: e.target.value as Priority }))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <input
            value={form.category}
            onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. Kitchen, Bathroom, Common areas"
          />
        </div>

        {/* Dates row */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
            <input
              type="date"
              required
              value={form.startDate}
              onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
            <input
              type="date"
              value={form.endDate}
              onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Recurrence */}
        <div className="border border-gray-200 rounded-lg p-3 space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Recurrence</label>
            <div className="flex gap-2">
              {(['none', 'daily', 'weekly', 'monthly'] as RecurrenceType[]).map(t => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setForm(f => ({ ...f, recurrence: { type: t } }))}
                  className={`flex-1 py-1.5 text-xs rounded-lg border transition-colors capitalize ${
                    recType === t
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Daily: interval */}
          {recType === 'daily' && (
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <span>Every</span>
              <input
                type="number"
                min={1}
                max={365}
                value={form.recurrence.interval ?? 1}
                onChange={e => setForm(f => ({
                  ...f,
                  recurrence: { ...f.recurrence, interval: parseInt(e.target.value) || 1 },
                }))}
                className="w-16 border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
              />
              <span>day(s)</span>
            </div>
          )}

          {/* Weekly: day picker */}
          {recType === 'weekly' && (
            <div>
              <p className="text-xs text-gray-500 mb-2">Select days of the week:</p>
              <div className="flex gap-1">
                {DAYS_OF_WEEK.map((label, dow) => {
                  const selected = (form.recurrence.daysOfWeek ?? []).includes(dow)
                  return (
                    <button
                      type="button"
                      key={dow}
                      onClick={() => toggleDayOfWeek(dow)}
                      className={`flex-1 py-1.5 text-xs rounded-lg border transition-colors ${
                        selected
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'
                      }`}
                    >
                      {label}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Monthly: day of month */}
          {recType === 'monthly' && (
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <span>Day</span>
              <input
                type="number"
                min={1}
                max={28}
                value={form.recurrence.dayOfMonth ?? 1}
                onChange={e => setForm(f => ({
                  ...f,
                  recurrence: { ...f.recurrence, dayOfMonth: parseInt(e.target.value) || 1 },
                }))}
                className="w-16 border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
              />
              <span>of each month</span>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
          >
            {initialData ? 'Save changes' : 'Create chore'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
