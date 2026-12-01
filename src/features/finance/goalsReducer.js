export function goalsReducer(goals, action) {
  switch (action.type) {
    case 'added':
      return [...goals, action.goal] // goals stay in the order you created them
    case 'updated':
      return goals.map((goal) =>
        goal.id === action.id ? { ...goal, ...action.changes } : goal
      )
    case 'deleted':
      return goals.filter((goal) => goal.id !== action.id)
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}
