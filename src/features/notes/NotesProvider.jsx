import { NotesContext } from './NotesContext'
import { notesReducer } from './notesReducer'
import { usePersistentReducer } from '../../hooks/usePersistentReducer'

export default function NotesProvider({ children }) {
  const [notes, dispatch] = usePersistentReducer(notesReducer, 'lifedesk-notes', [])

  // IDs and timestamps are created here, outside the reducer,
  // to keep the reducer pure (same lesson as the tasks store).
  const addNote = () => {
    const id = crypto.randomUUID()
    dispatch({
      type: 'added',
      note: { id, title: '', body: '', pinned: false, updatedAt: new Date().toISOString() },
    })
    return id // the page uses this to select the new note
  }

  // Editing text refreshes "last edited"...
  const updateNote = (id, changes) =>
    dispatch({
      type: 'updated',
      id,
      changes: { ...changes, updatedAt: new Date().toISOString() },
    })

  // ...but pinning isn't an edit, so it leaves the timestamp alone.
  const togglePin = (id, pinned) => dispatch({ type: 'updated', id, changes: { pinned } })

  const deleteNote = (id) => dispatch({ type: 'deleted', id })

  return (
    <NotesContext.Provider value={{ notes, addNote, updateNote, togglePin, deleteNote }}>
      {children}
    </NotesContext.Provider>
  )
}
