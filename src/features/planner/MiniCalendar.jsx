import { formatMonthYear, weekdayLabels } from '../../utils/dates'
import { getDayLabel } from './plannerUtils'

export default function MiniCalendar({ year, month, days, itemsByDate, today, onSelectDate }) {
  const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`

  return (
    <section aria-label="Calendar" className="rounded-card border border-border bg-surface p-4">
      <h2 className="mb-3 text-lg font-semibold">{formatMonthYear(year, month)}</h2>

      <div aria-hidden="true" className="mb-1 grid grid-cols-7 text-center text-xs text-muted">
        {weekdayLabels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-0.5">
        {days.map((date) => {
          const items = itemsByDate[date]
          const isToday = date === today
          const isCurrentMonth = date.startsWith(monthPrefix)

          return (
            <button
              key={date}
              type="button"
              onClick={() => onSelectDate(date)}
              aria-label={getDayLabel(date, items)}
              aria-current={isToday ? 'date' : undefined}
              className={`relative flex h-10 items-center justify-center rounded-lg text-sm
                transition-colors hover:bg-bg
                focus-visible:outline-2 focus-visible:outline-accent
                ${isToday ? 'font-semibold ring-2 ring-accent' : ''}
                ${isCurrentMonth ? 'text-ink' : 'text-muted'}`}
            >
              {Number(date.slice(8))}
              <span aria-hidden="true" className="absolute bottom-1 flex gap-0.5">
                {items.events.length > 0 && <span className="size-1 rounded-full bg-accent" />}
                {items.tasks.length > 0 && <span className="size-1 rounded-full bg-warning" />}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
