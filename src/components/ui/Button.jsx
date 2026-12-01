// Tailwind finds classes by scanning your files for complete strings,
// so we list full class names here. Never build them like `bg-${color}`,
// because Tailwind won't detect those and the styles will be missing.
const variants = {
  primary: 'bg-accent text-white hover:bg-accent-hover',
  secondary: 'bg-surface text-ink border border-border hover:bg-bg',
  ghost: 'text-muted hover:bg-bg hover:text-ink',
  danger: 'bg-danger text-white hover:opacity-90',
}

export default function Button({
  variant = 'primary',
  type = 'button', // default "button" stops accidental form submits
  className = '',
  children,
  ...rest // passes onClick, disabled, aria-label, etc. through
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2
        text-sm font-medium transition-colors
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
