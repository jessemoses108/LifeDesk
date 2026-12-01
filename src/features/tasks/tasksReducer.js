// Business rule: a finished task is 100% complete.
function applyRules(task) {
  return task.status === 'done' ? { ...task, progress: 100 } : task
}

export function tasksReducer(tasks, action) {
  switch (action.type) {
    case 'added':
      return [applyRules(action.task), ...tasks] // newest first
    case 'updated':
      return tasks.map((task) =>
        task.id === action.id ? applyRules({ ...task, ...action.changes }) : task
      )
    case 'deleted':
      return tasks.filter((task) => task.id !== action.id)
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}
