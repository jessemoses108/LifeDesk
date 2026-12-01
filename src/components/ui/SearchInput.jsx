import { SearchIcon } from './icons'

export default function SearchInput({ value, onChange, label = 'Search', className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
      <input
        type="search"
        aria-label={label} // no visible <label>, so we name it for screen readers
        value={value}
        onChange={onChange}
        placeholder="Search…"
        className="w-full rounded-xl border border-border bg-bg py-2 pl-9 pr-3 text-sm text-ink
          placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent"
      />
    </div>
  )
}
