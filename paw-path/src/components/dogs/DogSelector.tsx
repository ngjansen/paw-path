import { Avatar }  from '@/components/ui/Avatar'
import { useDogsStore } from '@/store/dogsStore'
import type { Dog } from '@/lib/types'

interface DogSelectorProps {
  dogs: Dog[]
}

export function DogSelector({ dogs }: DogSelectorProps) {
  const selectedDogIds   = useDogsStore((s) => s.selectedDogIds)
  const toggleDogSelection = useDogsStore((s) => s.toggleDogSelection)

  return (
    <div>
      <p className="mb-3 text-sm font-medium text-gray-600">Select dogs for this walk:</p>
      <div className="flex flex-wrap gap-3">
        {dogs.map((dog) => {
          const selected = selectedDogIds.includes(dog.id)
          return (
            <button
              key={dog.id}
              type="button"
              onClick={() => toggleDogSelection(dog.id)}
              className={[
                'flex flex-col items-center gap-1.5 rounded-2xl p-3 transition',
                selected
                  ? 'bg-brand-600 text-white shadow-md'
                  : 'bg-white text-gray-700 shadow-sm hover:bg-brand-50',
              ].join(' ')}
            >
              <Avatar src={dog.photoURL} name={dog.name} size="md" />
              <span className="max-w-[72px] truncate text-xs font-semibold">{dog.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
