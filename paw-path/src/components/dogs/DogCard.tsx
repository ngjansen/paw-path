import { Avatar }  from '@/components/ui/Avatar'
import { Button }  from '@/components/ui/Button'
import type { Dog } from '@/lib/types'

interface DogCardProps {
  dog: Dog
  onEdit: (dog: Dog) => void
  onDelete: (dog: Dog) => void
}

export function DogCard({ dog, onEdit, onDelete }: DogCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
      <Avatar src={dog.photoURL} name={dog.name} size="lg" />
      <div className="flex-1 min-w-0">
        <h3 className="truncate font-bold text-gray-900">{dog.name}</h3>
        {dog.breed && <p className="text-sm text-gray-500">{dog.breed}</p>}
      </div>
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" onClick={() => onEdit(dog)}>
          Edit
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onDelete(dog)} className="text-red-500">
          Delete
        </Button>
      </div>
    </div>
  )
}
