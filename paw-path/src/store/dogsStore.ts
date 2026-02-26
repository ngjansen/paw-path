import { create } from 'zustand'
import type { Dog } from '@/lib/types'

interface DogsState {
  dogs: Dog[]
  selectedDogIds: string[]
  setDogs: (dogs: Dog[]) => void
  toggleDogSelection: (dogId: string) => void
  clearSelection: () => void
  selectAll: () => void
}

export const useDogsStore = create<DogsState>((set, get) => ({
  dogs: [],
  selectedDogIds: [],
  setDogs: (dogs) => set({ dogs }),
  toggleDogSelection: (dogId) => {
    const { selectedDogIds } = get()
    if (selectedDogIds.includes(dogId)) {
      set({ selectedDogIds: selectedDogIds.filter((id) => id !== dogId) })
    } else {
      set({ selectedDogIds: [...selectedDogIds, dogId] })
    }
  },
  clearSelection: () => set({ selectedDogIds: [] }),
  selectAll: () => set({ selectedDogIds: get().dogs.map((d) => d.id) }),
}))
