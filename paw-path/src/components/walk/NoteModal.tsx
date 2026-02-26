import { useState } from 'react'
import { Modal }  from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'

interface NoteModalProps {
  open: boolean
  onClose: () => void
  onSave: (note: string) => void
}

export function NoteModal({ open, onClose, onSave }: NoteModalProps) {
  const [text, setText] = useState('')

  function handleSave() {
    if (!text.trim()) return
    onSave(text.trim())
    setText('')
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Add note">
      <div className="flex flex-col gap-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What's happening?"
          rows={4}
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 resize-none"
          autoFocus
        />
        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button className="flex-1" onClick={handleSave} disabled={!text.trim()}>Save note</Button>
        </div>
      </div>
    </Modal>
  )
}
