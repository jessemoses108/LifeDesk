import { TasksContext } from './TasksContext'
import { tasksReducer } from './tasksReducer'
import { usePersistentReducer } from '../../hooks/usePersistentReducer'

export default function TasksProvider({ children }) {
  const [tasks, dispatch] = usePersistentReducer(tasksReducer, 'lifedesk-tasks', [])

  // Components get friendly functions, not raw dispatch calls.
  // IDs are created here (outside the reducer) to keep the reducer pure.
  const addTask = (data) =>
    dispatch({ type: 'added', task: { id: crypto.randomUUID(), ...data } })
  const updateTask = (id, changes) => dispatch({ type: 'updated', id, changes })
  const deleteTask = (id) => dispatch({ type: 'deleted', id })

  return (
    <TasksContext.Provider value={{ tasks, addTask, updateTask, deleteTask }}>
      {children}
    </TasksContext.Provider>
  )
}
