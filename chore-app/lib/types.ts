export type Priority = 'low' | 'medium' | 'high'
export type RecurrenceType = 'none' | 'daily' | 'weekly' | 'monthly'

export interface TeamMember {
  id: string
  name: string
  color: string        // hex color for avatar initials
  createdAt: string    // ISO
}

export interface Chore {
  id: string
  title: string
  description?: string
  assigneeId: string
  priority: Priority
  category: string
  startDate: string    // YYYY-MM-DD
  endDate?: string     // optional stop date
  recurrence: {
    type: RecurrenceType
    interval?: number          // every N days (daily)
    daysOfWeek?: number[]      // 0–6, Sunday=0 (weekly)
    dayOfMonth?: number        // 1–31 (monthly)
  }
  createdAt: string
}

export interface CompletionRecord {
  id: string
  choreId: string
  occurrenceDate: string   // which scheduled occurrence was completed
  completedAt: string      // actual timestamp
  completedBy: string      // free-text name
  note?: string
}
