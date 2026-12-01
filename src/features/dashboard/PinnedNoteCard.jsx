import { Link } from 'react-router-dom'
import Button from '../../components/ui/Button'
import { linkClasses } from '../../components/ui/linkStyles'
import { formatDateTime } from '../../utils/dates'

export default function PinnedNoteCard({ note, onOpen }) {
  return (
    <section aria-label="Pinned note" className="rounded-card border border-border bg-surface p-4">
      <h2 className="mb-3 text-lg font-semibold">Pinned note</h2>

      {note ? (
        <div className="space-y-2">
          <h3 className="break-words font-medium">{note.title.trim() || 'Untitled note'}</h3>
          {/* whitespace-pre-wrap keeps the line breaks the user typed. */}
          <p className="line-clamp-6 whitespace-pre-wrap break-words text-sm text-muted">
            {note.body.trim() || 'No additional text'}
          </p>
          <p className="text-xs text-muted">Edited {formatDateTime(note.updatedAt)}</p>
          <Button variant="secondary" onClick={() => onOpen(note.id)}>
            Open note
          </Button>
        </div>
      ) : (
        <p className="text-sm text-muted">
          Pin a note to keep it here.{' '}
          <Link to="/notes" className={linkClasses}>Go to notes</Link>
        </p>
      )}
    </section>
  )
}
