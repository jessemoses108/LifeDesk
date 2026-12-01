import { formatLongDate } from '../../utils/dates'
import { occursOn } from './recurrence'

// All-day events (no start time) sort first, then by start time.
export const byStartTime = (a, b) => (a.startTime || '').localeCompare(b.startTime || '')

// Everything that happens on one date: recurring events plus tasks due that day.
export function getItemsFor(date, events, tasks) {
  return {
    events: events.filter((event) => occursOn(event, date)).sort(byStartTime),
    tasks: tasks.filter((task) => task.dueDate === date),
  }
}

export function formatEventTime(event) {
  if (!event.startTime) return 'All day'
  return event.endTime ? `${event.startTime}–${event.endTime}` : event.startTime
}

const pluralize = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`

// "Thursday, 29 October 2026, 2 events, 1 task due" for screen readers.
export function getDayLabel(date, { events, tasks }) {
  const parts = []
  if (events.length) parts.push(pluralize(events.length, 'event'))
  if (tasks.length) parts.push(`${pluralize(tasks.length, 'task')} due`)
  return [formatLongDate(date), ...parts].join(', ')
}
