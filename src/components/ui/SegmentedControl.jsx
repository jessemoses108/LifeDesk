export default function SegmentedControl({ label, options, value, onChange }) {
  return (
    // role="group" + aria-label announces "Currency, group" before the buttons.
    <div
      role="group"
      aria-label={label}
      className="inline-flex rounded-xl border border-border bg-surface p-1"
    >
      {options.map((option) => {
        const isActive = option.id === value
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.id)}
            className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
              ${isActive ? 'bg-accent text-white' : 'text-muted hover:text-ink'}`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
