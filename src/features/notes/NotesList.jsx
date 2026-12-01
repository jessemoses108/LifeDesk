import Button from '../../components/ui/Button'
import SearchInput from '../../components/ui/SearchInput'
import { PlusIcon } from '../../components/ui/icons'
import NoteListItem from './NoteListItem'

export default function NotesList({
  notes, // already filtered and sorted by the page
  selectedId,
  searchTerm,
  onSearchChange,
  onSelect,
  onNewNote,
}) {
  return (
    <div className="flex min-h-0 flex-col gap-3">
      <SearchInput label="Search notes" value={searchTerm} onChange={onSearchChange} />
      <Button onClick={onNewNote}>
        <PlusIcon /> New note
      </Button>

      {notes.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">No notes match your search.</p>
      ) : (
        // min-h-0 + overflow-y-auto: only this list scrolls, not the whole page.
        <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto">
          {notes.map((note) => (
            <li key={note.id}>
              <NoteListItem
                note={note}
                isSelected={note.id === selectedId}
                onSelect={onSelect}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
