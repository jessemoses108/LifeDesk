export default function IconButton({ label, className = '', children, ...rest }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label} // gives mouse users a tooltip
      className={`inline-flex size-10 items-center justify-center rounded-xl text-muted
        transition-colors hover:bg-bg hover:text-ink
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
        ${className}`}
      {...rest}
    >
      {/* The icon is decoration; the label already describes the button. */}
      <span aria-hidden="true">{children}</span>
    </button>
  )
}
