import TasksProvider from './tasks/TasksProvider'
import NotesProvider from './notes/NotesProvider'
import EventsProvider from './planner/EventsProvider'
import FinanceProvider from './finance/FinanceProvider'

// One place to register every data store. Add new providers here.
export default function AppProviders({ children }) {
  return (
    <TasksProvider>
      <NotesProvider>
        <EventsProvider>
          <FinanceProvider>{children}</FinanceProvider>
        </EventsProvider>
      </NotesProvider>
    </TasksProvider>
  )
}
