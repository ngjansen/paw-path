interface AvatarProps {
  src?: string | null
  name: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = { sm: 'h-8 w-8 text-sm', md: 'h-12 w-12 text-base', lg: 'h-20 w-20 text-2xl' }

export function Avatar({ src, name, size = 'md', className = '' }: AvatarProps) {
  const initials = name.charAt(0).toUpperCase()
  return src ? (
    <img
      src={src}
      alt={name}
      className={['rounded-full object-cover', sizeMap[size], className].join(' ')}
    />
  ) : (
    <div
      className={[
        'flex items-center justify-center rounded-full bg-brand-100 font-bold text-brand-700',
        sizeMap[size],
        className,
      ].join(' ')}
    >
      {initials}
    </div>
  )
}
