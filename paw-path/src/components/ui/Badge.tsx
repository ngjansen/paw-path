import type { ReactNode } from 'react'

type Color = 'green' | 'yellow' | 'red' | 'blue' | 'gray'

interface BadgeProps {
  color?: Color
  children: ReactNode
}

const colorMap: Record<Color, string> = {
  green:  'bg-brand-100 text-brand-700',
  yellow: 'bg-yellow-100 text-yellow-700',
  red:    'bg-red-100 text-red-700',
  blue:   'bg-blue-100 text-blue-700',
  gray:   'bg-gray-100 text-gray-600',
}

export function Badge({ color = 'gray', children }: BadgeProps) {
  return (
    <span className={['inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold', colorMap[color]].join(' ')}>
      {children}
    </span>
  )
}
