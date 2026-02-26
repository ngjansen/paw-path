import { useState, type FormEvent, type ChangeEvent, useEffect } from 'react'
import { Modal }  from '@/components/ui/Modal'
import { Input }  from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { addDog, updateDog } from '@/services/dogsService'
import { useAuthStore } from '@/store/authStore'
import type { Dog, DogFormData } from '@/lib/types'

interface DogFormModalProps {
  open: boolean
  dog?: Dog | null
  onClose: () => void
}

export function DogFormModal({ open, dog, onClose }: DogFormModalProps) {
  const user = useAuthStore((s) => s.user)
  const [name,      setName]      = useState('')
  const [breed,     setBreed]     = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [preview,   setPreview]   = useState<string | null>(null)
  const [loading,   setLoading]   = useState(false)
  const [error,     setError]     = useState('')

  useEffect(() => {
    if (dog) {
      setName(dog.name)
      setBreed(dog.breed ?? '')
      setBirthDate(dog.birthDate ?? '')
      setPreview(dog.photoURL ?? null)
    } else {
      setName(''); setBreed(''); setBirthDate(''); setPhotoFile(null); setPreview(null)
    }
    setError('')
  }, [dog, open])

  function handlePhoto(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setPhotoFile(file)
    setPreview(URL.createObjectURL(file))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!user) return
    setError('')
    setLoading(true)
    try {
      const data: DogFormData = { name, breed: breed || undefined, birthDate: birthDate || undefined }
      if (photoFile) data.photoFile = photoFile
      if (dog) {
        await updateDog(user.uid, dog.id, data)
      } else {
        await addDog(user.uid, data)
      }
      onClose()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={dog ? 'Edit dog' : 'Add a dog'}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}
        <div className="flex flex-col items-center gap-2">
          <Avatar src={preview} name={name || '?'} size="lg" />
          <label className="cursor-pointer text-sm font-medium text-brand-600">
            {photoFile ? 'Change photo' : 'Add photo'}
            <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
          </label>
        </div>
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <Input label="Breed (optional)" value={breed} onChange={(e) => setBreed(e.target.value)} />
        <Input label="Birth date (optional)" type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
        <div className="flex gap-3 pt-2">
          <Button variant="secondary" type="button" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={loading} className="flex-1">
            {dog ? 'Save' : 'Add dog'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
