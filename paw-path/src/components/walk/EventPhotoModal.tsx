import { useState, type ChangeEvent } from 'react'
import { Modal }  from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'

interface EventPhotoModalProps {
  open: boolean
  onClose: () => void
  onSave: (file: File, caption?: string) => void
}

export function EventPhotoModal({ open, onClose, onSave }: EventPhotoModalProps) {
  const [file,    setFile]    = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [caption, setCaption] = useState('')

  function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  function handleSave() {
    if (!file) return
    onSave(file, caption || undefined)
    setFile(null); setPreview(null); setCaption('')
    onClose()
  }

  function handleClose() {
    setFile(null); setPreview(null); setCaption('')
    onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="Add photo">
      <div className="flex flex-col gap-4">
        {preview ? (
          <img src={preview} alt="preview" className="h-48 w-full rounded-xl object-cover" />
        ) : (
          <label className="flex h-36 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 text-gray-400 hover:border-brand-400">
            <span className="text-3xl">📷</span>
            <span className="mt-1 text-sm">Tap to add photo</span>
            <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFile} />
          </label>
        )}
        {file && (
          <input
            type="text"
            placeholder="Caption (optional)"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-brand-500"
          />
        )}
        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={handleClose}>Cancel</Button>
          <Button className="flex-1" onClick={handleSave} disabled={!file}>Save photo</Button>
        </div>
      </div>
    </Modal>
  )
}
