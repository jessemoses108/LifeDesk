import { PinIcon } from '../../components/ui/icons'
import { formatDateTime } from '../../utils/dates'

export default function NoteListItem({ note, isSelected, onSelect }) {
  const title = note.title.trim() || 'Untitled note'
  const preview = note.body.trim() || 'No additional text'

  return (
    // The whole item is one <button>, so it's keyboard-accessible for free.
    // Buttons may only contain inline elements, which is why we use <span>s.
    <button
      type="button"
      onClick={() => onSelect(note.id)}
      aria-current={isSelected ? 'true' : undefined}
      className={`block w-full rounded-xl border bg-surface p-3 text-left transition-colors
        hover:bg-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
        ${isSelected ? 'border-accent ring-1 ring-accent' : 'border-border'}`}
    >
      <span className="flex items-center justify-between gap-2">
        <span className="truncate font-medium">{title}</span>
        {note.pinned && (
          <>
            <PinIcon className="size-4 shrink-0 text-accent" />
            <span className="sr-only">Pinned</span>
          </>
        )}
      </span>
      <span className="mt-1 block truncate text-sm text-muted">{preview}</span>
      <span className="mt-1 block text-xs text-muted">{formatDateTime(note.updatedAt)}</span>
    </button>
  )
}
