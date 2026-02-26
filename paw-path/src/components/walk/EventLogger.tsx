import { useState } from 'react'
import { useWalkStore }     from '@/store/walkStore'
import { NoteModal }        from './NoteModal'
import { EventPhotoModal }  from './EventPhotoModal'

const QUICK_EVENTS = [
  { type: 'pee' as const, emoji: '💧', label: 'Pee' },
  { type: 'poo' as const, emoji: '💩', label: 'Poo' },
]

export function EventLogger() {
  const addEvent = useWalkStore((s) => s.addEvent)
  const [noteOpen,  setNoteOpen]  = useState(false)
  const [photoOpen, setPhotoOpen] = useState(false)

  return (
    <>
      <div className="flex items-center justify-center gap-3 bg-white/95 backdrop-blur-sm px-4 py-3">
        {QUICK_EVENTS.map(({ type, emoji, label }) => (
          <button
            key={type}
            onClick={() => addEvent(type)}
            className="flex flex-col items-center rounded-2xl bg-gray-100 px-5 py-2.5 active:bg-gray-200 transition"
          >
            <span className="text-2xl">{emoji}</span>
            <span className="text-xs font-medium text-gray-600">{label}</span>
          </button>
        ))}
        <button
          onClick={() => setNoteOpen(true)}
          className="flex flex-col items-center rounded-2xl bg-gray-100 px-5 py-2.5 active:bg-gray-200 transition"
        >
          <span className="text-2xl">📝</span>
          <span className="text-xs font-medium text-gray-600">Note</span>
        </button>
        <button
          onClick={() => setPhotoOpen(true)}
          className="flex flex-col items-center rounded-2xl bg-gray-100 px-5 py-2.5 active:bg-gray-200 transition"
        >
          <span className="text-2xl">📷</span>
          <span className="text-xs font-medium text-gray-600">Photo</span>
        </button>
      </div>

      <NoteModal
        open={noteOpen}
        onClose={() => setNoteOpen(false)}
        onSave={(note) => addEvent('note', { note })}
      />
      <EventPhotoModal
        open={photoOpen}
        onClose={() => setPhotoOpen(false)}
        onSave={(file, caption) => addEvent('photo', { photoFile: file, note: caption })}
      />
    </>
  )
}
