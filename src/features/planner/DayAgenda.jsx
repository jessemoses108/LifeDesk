import Button from '../../components/ui/Button'
import StatusPill from '../../components/ui/StatusPill'
import { PlusIcon } from '../../components/ui/icons'
import { formatLongDate } from '../../utils/dates'
import { STATUSES } from '../tasks/taskConstants'
import EventItem from './EventItem'

export default function DayAgenda({ date, events, tasks, onAddEvent, onEditEvent, onDeleteEvent }) {
  const isEmpty = events.length === 0 && tasks.length === 0

  return (
    <section aria-label="Day agenda" className="space-y-4 rounded-card border border-border bg-surface p-4">
      <h2 className="text-lg font-semibold">{formatLongDate(date)}</h2>
      <Button onClick={onAddEvent} className="w-full">
        <PlusIcon /> Add event
      </Button>

      {isEmpty && <p className="py-4 text-center text-sm text-muted">Nothing planned for this day.</p>}

      {events.length > 0 && (
        <ul className="space-y-2">
          {events.map((event) => (
            <li key={event.id}>
              <EventItem event={event} onEdit={onEditEvent} onDelete={onDeleteEvent} />
            </li>
          ))}
        </ul>
      )}

      {tasks.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-semibold text-muted">Tasks due</h3>
          <ul className="space-y-2">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-border p-3 text-sm"
              >
                <span className="min-w-0 break-words">{task.title}</span>
                <StatusPill tone={task.status === 'done' ? 'success' : 'warning'}>
                  {STATUSES.find((status) => status.id === task.status)?.label}
                </StatusPill>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
