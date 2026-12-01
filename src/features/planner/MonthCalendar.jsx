import Button from '../../components/ui/Button'
import IconButton from '../../components/ui/IconButton'
import { ChevronLeftIcon, ChevronRightIcon } from '../../components/ui/icons'
import { formatMonthYear, weekdayLabels } from '../../utils/dates'
import { getDayLabel } from './plannerUtils'

export default function MonthCalendar({
  year,
  month,
  days, // 42 "YYYY-MM-DD" strings
  itemsByDate, // { "2026-10-29": { events: [...], tasks: [...] }, ... }
  selectedDate,
  today,
  onSelectDate,
  onPrevMonth,
  onNextMonth,
  onToday,
}) {
  const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}` // e.g. "2026-10"

  return (
    <section aria-label="Calendar" className="rounded-card border border-border bg-surface p-4">
      <div className="mb-4 flex items-center justify-between gap-2">
        {/* aria-live announces the new month to screen readers when it changes. */}
        <h2 aria-live="polite" className="text-lg font-semibold">
          {formatMonthYear(year, month)}
        </h2>
        <div className="flex items-center gap-1">
          <Button variant="secondary" onClick={onToday}>Today</Button>
          <IconButton label="Previous month" onClick={onPrevMonth}><ChevronLeftIcon /></IconButton>
          <IconButton label="Next month" onClick={onNextMonth}><ChevronRightIcon /></IconButton>
        </div>
      </div>

      {/* Weekday headings are visual only; each day button announces its full date. */}
      <div aria-hidden="true" className="mb-1 grid grid-cols-7 text-center text-xs text-muted">
        {weekdayLabels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((date) => {
          const { events, tasks } = itemsByDate[date]
          const isSelected = date === selectedDate
          const isToday = date === today
          const isCurrentMonth = date.startsWith(monthPrefix)
          const label = getDayLabel(date, { events, tasks })

          return (
            <button
              key={date}
              type="button"
              onClick={() => onSelectDate(date)}
              aria-label={label}
              aria-pressed={isSelected}
              aria-current={isToday ? 'date' : undefined}
              className={`flex min-h-14 flex-col items-center gap-1 rounded-xl border p-1 text-sm
                transition-colors hover:bg-bg
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
                ${isSelected ? 'border-accent bg-accent/15' : 'border-transparent'}
                ${isCurrentMonth ? 'text-ink' : 'text-muted'}`}
            >
              <span
                className={`flex size-7 items-center justify-center rounded-full
                  ${isToday ? 'bg-accent font-semibold text-white' : ''}`}
              >
                {Number(date.slice(8))}
              </span>
              <span aria-hidden="true" className="flex gap-0.5">
                {events.length > 0 && <span className="size-1.5 rounded-full bg-accent" />}
                {tasks.length > 0 && <span className="size-1.5 rounded-full bg-warning" />}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
