import type { WalkEvent } from '@/lib/types'

const TYPE_META: Record<string, { emoji: string; label: string }> = {
  pee:   { emoji: '💧', label: 'Pee' },
  poo:   { emoji: '💩', label: 'Poo' },
  note:  { emoji: '📝', label: 'Note' },
  photo: { emoji: '📷', label: 'Photo' },
}

interface EventTimelineProps {
  events: WalkEvent[]
}

export function EventTimeline({ events }: EventTimelineProps) {
  if (events.length === 0) {
    return <p className="py-4 text-center text-sm text-gray-400">No events logged</p>
  }

  return (
    <ul className="flex flex-col gap-2">
      {events.map((evt) => {
        const meta = TYPE_META[evt.type] ?? { emoji: '❓', label: evt.type }
        const time = new Date(evt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        return (
          <li key={evt.id} className="flex items-start gap-3 rounded-xl bg-gray-50 p-3">
            <span className="text-2xl">{meta.emoji}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700">{meta.label}</span>
                <span className="text-xs text-gray-400">{time}</span>
              </div>
              {evt.note && <p className="mt-0.5 text-sm text-gray-600">{evt.note}</p>}
              {evt.photoURL && (
                <img src={evt.photoURL} alt="event" className="mt-2 h-32 w-full rounded-lg object-cover" />
              )}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
