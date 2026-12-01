import { useState } from 'react'

const sizes = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-14 text-lg',
}

// "Maureen Lein" -> "ML"
function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')
}

export default function Avatar({ name, src, size = 'md' }) {
  // If the image URL is broken, we fall back to initials instead of
  // showing a broken-image icon.
  const [hasImageError, setHasImageError] = useState(false)

  if (src && !hasImageError) {
    return (
      <img
        src={src}
        alt={name}
        onError={() => setHasImageError(true)}
        className={`${sizes[size]} rounded-full object-cover`}
      />
    )
  }

  return (
    <span
      role="img"
      aria-label={name}
      className={`${sizes[size]} inline-flex shrink-0 items-center justify-center
        rounded-full bg-accent-soft font-semibold text-accent-hover`}
    >
      {getInitials(name)}
    </span>
  )
}
