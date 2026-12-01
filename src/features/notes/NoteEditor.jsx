import IconButton from '../../components/ui/IconButton'
import { ArrowLeftIcon, PinIcon, TrashIcon } from '../../components/ui/icons'
import { inputClasses } from '../../components/ui/formStyles'
import { formatDateTime } from '../../utils/dates'

export default function NoteEditor({ note, onChange, onTogglePin, onDelete, onBack }) {
  const handleTitleChange = (event) => onChange({ title: event.target.value })
  const handleBodyChange = (event) => onChange({ body: event.target.value })

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div className="flex items-center gap-1">
        {/* Only needed on mobile, where the list is hidden while editing. */}
        <IconButton label="Back to notes" onClick={onBack} className="md:hidden">
          <ArrowLeftIcon />
        </IconButton>

        <p className="ml-1 text-xs text-muted">Edited {formatDateTime(note.updatedAt)}</p>

        <div className="ml-auto flex">
          {/* A toggle keeps ONE constant label and reports its state with
              aria-pressed. (The theme toggle swaps its label instead; both
              patterns are valid, but don't use both at once.) */}
          <IconButton label="Pin note" aria-pressed={note.pinned} onClick={onTogglePin}>
            <PinIcon className={`size-5 ${note.pinned ? 'text-accent' : ''}`} />
          </IconButton>
          <IconButton label="Delete note" onClick={onDelete}>
            <TrashIcon />
          </IconButton>
        </div>
      </div>

      <input
        aria-label="Note title"
        placeholder="Untitled note"
        value={note.title}
        onChange={handleTitleChange}
        className="w-full rounded-lg bg-transparent px-2 py-1 text-xl font-bold
          placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent"
      />

      <textarea
        aria-label="Note body"
        placeholder="Start writing…"
        value={note.body}
        onChange={handleBodyChange}
        className={`${inputClasses} min-h-64 flex-1 resize-none`}
      />
    </div>
  )
}
