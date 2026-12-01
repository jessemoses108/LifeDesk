export function eventsReducer(events, action) {
  switch (action.type) {
    case 'added':
      return [...events, action.event]
    case 'updated':
      return events.map((event) =>
        event.id === action.id ? { ...event, ...action.changes } : event
      )
    case 'deleted':
      return events.filter((event) => event.id !== action.id)
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}
