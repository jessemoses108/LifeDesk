import { EventsContext } from './EventsContext'
import { eventsReducer } from './eventsReducer'
import { usePersistentReducer } from '../../hooks/usePersistentReducer'

export default function EventsProvider({ children }) {
  const [events, dispatch] = usePersistentReducer(eventsReducer, 'lifedesk-events', [])

  const addEvent = (data) =>
    dispatch({ type: 'added', event: { id: crypto.randomUUID(), ...data } })
  const updateEvent = (id, changes) => dispatch({ type: 'updated', id, changes })
  const deleteEvent = (id) => dispatch({ type: 'deleted', id })

  return (
    <EventsContext.Provider value={{ events, addEvent, updateEvent, deleteEvent }}>
      {children}
    </EventsContext.Provider>
  )
}
