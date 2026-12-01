import { daysBetween, parseDateString } from '../../utils/dates'

// Does `event` happen on `dateString` ("YYYY-MM-DD")?
// We store ONE event with a rule, never copies, and ask this question per day.
export function occursOn(event, dateString) {
  if (dateString < event.date) return false // never before the first date
  if (event.recurrenceEnd && dateString > event.recurrenceEnd) return false

  switch (event.recurrence) {
    case 'none':
      return dateString === event.date

    case 'daily':
      return true

    case 'weekly':
      return daysBetween(event.date, dateString) % 7 === 0

    case 'monthly': {
      const target = parseDateString(event.date).getDate()
      const day = parseDateString(dateString)
      // An event on the 31st has no 31st in April, so it moves to the
      // month's last day (day 0 of next month = last day of this one).
      const lastDay = new Date(day.getFullYear(), day.getMonth() + 1, 0).getDate()
      return day.getDate() === Math.min(target, lastDay)
    }

    default:
      return false
  }
}
