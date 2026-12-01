import { createContext, useContext } from 'react'

export const TasksContext = createContext(null)

// A custom hook so components write useTasks() instead of useContext(TasksContext).
export function useTasks() {
  const context = useContext(TasksContext)
  if (!context) {
    throw new Error('useTasks must be used inside <TasksProvider>')
  }
  return context
}
