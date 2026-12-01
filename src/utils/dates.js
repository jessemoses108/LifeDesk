// All dates in the app are plain "YYYY-MM-DD" strings (what <input type="date"> gives us).

// Today (or any Date) as "YYYY-MM-DD" in the user's LOCAL timezone.
export function toDateInputValue(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// "2026-10-29" -> a Date at local midnight.
// Adding a time makes JS read the date as LOCAL. Without it,
// new Date('2026-10-29') is read as UTC and can display as the day before.
export function parseDateString(dateString) {
  return new Date(`${dateString}T00:00:00`)
}

export function formatDate(dateString) {
  if (!dateString) return ''
  return parseDateString(dateString).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function isOverdue(dateString) {
  // ISO date strings sort alphabetically in date order,
  // so a plain string comparison is enough here.
  return Boolean(dateString) && dateString < toDateInputValue()
}

// For full timestamps like "2026-10-28T14:05:00.000Z" (date AND time).
export function formatDateTime(isoString) {
  return new Date(isoString).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

// ---- Calendar helpers ----

export const WEEK_STARTS_ON = 0 // 0 = Sunday, 1 = Monday. Change this one number to switch.

const ALL_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const weekdayLabels = [
  ...ALL_WEEKDAYS.slice(WEEK_STARTS_ON),
  ...ALL_WEEKDAYS.slice(0, WEEK_STARTS_ON),
]

export function daysBetween(fromDate, toDate) {
  // Math.round because daylight-saving changes make some days 23 or 25 hours long.
  return Math.round((parseDateString(toDate) - parseDateString(fromDate)) / 86_400_000)
}

// "2026-10-29", 7 -> "2026-11-05". Negative numbers go backwards.
export function addDays(dateString, amount) {
  const date = parseDateString(dateString)
  date.setDate(date.getDate() + amount) // setDate rolls over month ends for us
  return toDateInputValue(date)
}

// The 42 date strings (6 weeks) that fill the calendar for a month.
// `month` is 0-11, like JavaScript's Date.
export function getMonthGrid(year, month) {
  const firstOfMonth = new Date(year, month, 1)
  const offset = (firstOfMonth.getDay() - WEEK_STARTS_ON + 7) % 7 // days from the previous month
  return Array.from({ length: 42 }, (_, index) =>
    // Passing day numbers to the constructor lets JS roll over month boundaries.
    toDateInputValue(new Date(year, month, 1 - offset + index))
  )
}

export function formatMonthYear(year, month) {
  return new Date(year, month, 1).toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  })
}

export function formatLongDate(dateString) {
  return parseDateString(dateString).toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
