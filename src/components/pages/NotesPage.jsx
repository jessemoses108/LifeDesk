import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useNotes } from '../../features/notes/NotesContext'
import NotesList from '../../features/notes/NotesList'
import NoteEditor from '../../features/notes/NoteEditor'
import Button from '../ui/Button'
import EmptyState from '../ui/EmptyState'

export default function NotesPage() {
  const { notes, addNote, updateNote, togglePin, deleteNote } = useNotes()
  // The Dashboard can navigate here with { state: { noteId } } to open a note directly.
  const location = useLocation()
  const [selectedId, setSelectedId] = useState(location.state?.noteId ?? null)
  const [searchTerm, setSearchTerm] = useState('')

  // Store only the ID, then look the note up. If we stored a copy of the note,
  // it would go stale the moment the user typed. A deleted note simply
  // resolves to null, with no cleanup needed.
  const selectedNote = notes.find((note) => note.id === selectedId) ?? null

  // Pinned first, then newest first (ISO strings sort correctly as text).
  const visibleNotes = notes
    .filter((note) =>
      `${note.title} ${note.body}`.toLowerCase().includes(searchTerm.trim().toLowerCase())
    )
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt.localeCompare(a.updatedAt))

  const handleNewNote = () => {
    setSearchTerm('') // so the new note isn't hidden by an active search
    setSelectedId(addNote())
  }
  const handleSearchChange = (event) => setSearchTerm(event.target.value)
  const handleSelectNote = (id) => setSelectedId(id)
  const handleBack = () => setSelectedId(null)
  const handleChange = (changes) => updateNote(selectedNote.id, changes)
  const handleTogglePin = () => togglePin(selectedNote.id, !selectedNote.pinned)
  const handleDelete = () => {
    const name = selectedNote.title.trim() || 'Untitled note'
    if (window.confirm(`Delete "${name}"?`)) {
      deleteNote(selectedNote.id)
    }
  }

  if (notes.length === 0) {
    return (
      <EmptyState
        title="No notes yet"
        description="Capture ideas, lists, or anything you want to remember."
        action={<Button onClick={handleNewNote}>Write your first note</Button>}
      />
    )
  }

  return (
    // Fixed height on desktop so each pane can scroll on its own.
    // 8.5rem roughly equals the header plus page padding; adjust if yours differs.
    <div className="grid gap-4 md:h-[calc(100vh-8.5rem)] md:grid-cols-[20rem_1fr]">
      {/* Mobile: show the list OR the editor. Desktop: always show both. */}
      <div className={`${selectedNote ? 'hidden md:flex' : 'flex'} min-h-0 flex-col`}>
        <NotesList
          notes={visibleNotes}
          selectedId={selectedId}
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          onSelect={handleSelectNote}
          onNewNote={handleNewNote}
        />
      </div>

      <section
        aria-label="Note editor"
        className={`${selectedNote ? 'flex' : 'hidden md:flex'} min-h-0 min-w-0 flex-col
          rounded-card border border-border bg-surface p-4`}
      >
        {selectedNote ? (
          <NoteEditor
            note={selectedNote}
            onChange={handleChange}
            onTogglePin={handleTogglePin}
            onDelete={handleDelete}
            onBack={handleBack}
          />
        ) : (
          <p className="m-auto text-sm text-muted">Select a note to start reading or editing.</p>
        )}
      </section>
    </div>
  )
}
