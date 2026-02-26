import { useState } from 'react'
import { useNavigate }    from 'react-router-dom'
import { useDogsStore }   from '@/store/dogsStore'
import { useWalkStore }   from '@/store/walkStore'
import { useAuthStore }   from '@/store/authStore'
import { deleteDog }      from '@/services/dogsService'
import { DogCard }        from '@/components/dogs/DogCard'
import { DogFormModal }   from '@/components/dogs/DogFormModal'
import { DogSelector }    from '@/components/dogs/DogSelector'
import { Button }         from '@/components/ui/Button'
import type { Dog }       from '@/lib/types'

export function DogsPage() {
  const user           = useAuthStore((s) => s.user)
  const dogs           = useDogsStore((s) => s.dogs)
  const selectedDogIds = useDogsStore((s) => s.selectedDogIds)
  const startWalk      = useWalkStore((s) => s.startWalk)
  const navigate       = useNavigate()

  const [modalOpen, setModalOpen] = useState(false)
  const [editDog,   setEditDog]   = useState<Dog | null>(null)

  function handleEdit(dog: Dog) {
    setEditDog(dog)
    setModalOpen(true)
  }

  async function handleDelete(dog: Dog) {
    if (!user) return
    if (confirm(`Delete ${dog.name}?`)) await deleteDog(user.uid, dog.id)
  }

  function handleStartWalk() {
    if (selectedDogIds.length === 0) return
    startWalk(selectedDogIds)
    navigate('/walk/active')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center justify-between bg-white px-4 py-3 shadow-sm">
        <h1 className="text-xl font-extrabold text-brand-700">🐾 PawPath</h1>
        <Button variant="ghost" size="sm" onClick={() => navigate('/history')}>
          History
        </Button>
      </div>

      <div className="mx-auto max-w-lg px-4 py-6 flex flex-col gap-6">
        {/* Dog list */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">My dogs</h2>
            <Button size="sm" onClick={() => { setEditDog(null); setModalOpen(true) }}>
              + Add dog
            </Button>
          </div>
          {dogs.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-gray-200 p-8 text-center">
              <p className="text-4xl">🐶</p>
              <p className="mt-2 text-gray-500">No dogs yet. Add your first dog!</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {dogs.map((d) => (
                <DogCard key={d.id} dog={d} onEdit={handleEdit} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </section>

        {/* Walk selector */}
        {dogs.length > 0 && (
          <section className="rounded-2xl bg-white p-4 shadow-sm">
            <DogSelector dogs={dogs} />
            <Button
              size="lg"
              className="mt-4 w-full"
              disabled={selectedDogIds.length === 0}
              onClick={handleStartWalk}
            >
              Start Walk 🚶
            </Button>
          </section>
        )}
      </div>

      <DogFormModal
        open={modalOpen}
        dog={editDog}
        onClose={() => { setModalOpen(false); setEditDog(null) }}
      />
    </div>
  )
}
