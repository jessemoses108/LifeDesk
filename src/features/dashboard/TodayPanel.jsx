import { Link } from 'react-router-dom'
import StatusPill from '../../components/ui/StatusPill'
import { linkClasses } from '../../components/ui/linkStyles'
import { formatDate, formatLongDate } from '../../utils/dates'
import { formatEventTime } from '../planner/plannerUtils'
import { PRIORITIES } from '../tasks/taskConstants'

function TaskRow({ task, detail }) {
  const priority = PRIORITIES.find((p) => p.id === task.priority)
  return (
    <li className="flex items-center justify-between gap-2 rounded-xl border border-border p-3 text-sm">
      <span className="min-w-0">
        <span className="block break-words font-medium">{task.title}</span>
        {detail && <span className="block text-xs text-muted">{detail}</span>}
      </span>
      <StatusPill tone={priority.tone}>{priority.label}</StatusPill>
    </li>
  )
}

// events: today's events. tasks: open tasks due today. overdueTasks: open tasks past due.
export default function TodayPanel({ today, events, tasks, overdueTasks }) {
  const isEmpty = events.length === 0 && tasks.length === 0 && overdueTasks.length === 0

  return (
    <section aria-label="Today" className="space-y-4 rounded-card border border-border bg-surface p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-1">
        <h2 className="text-lg font-semibold">Today</h2>
        <p className="text-sm text-muted">{formatLongDate(today)}</p>
      </div>

      {isEmpty && (
        <p className="py-4 text-center text-sm text-muted">Nothing planned for today.</p>
      )}

      {overdueTasks.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-semibold text-danger-ink">Overdue</h3>
          <ul className="space-y-2">
            {overdueTasks.map((task) => (
              <TaskRow key={task.id} task={task} detail={`Due ${formatDate(task.dueDate)}`} />
            ))}
          </ul>
        </div>
      )}

      {events.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-semibold text-muted">Events</h3>
          <ul className="space-y-2">
            {events.map((event) => (
              <li
                key={event.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-border p-3 text-sm"
              >
                <span className="min-w-0 break-words font-medium">{event.title}</span>
                <span className="shrink-0 text-muted">{formatEventTime(event)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tasks.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-semibold text-muted">Tasks due today</h3>
          <ul className="space-y-2">
            {tasks.map((task) => (
              <TaskRow key={task.id} task={task} />
            ))}
          </ul>
        </div>
      )}

      <p className="flex gap-4 text-sm">
        <Link to="/planner" className={linkClasses}>Open planner</Link>
        <Link to="/tasks" className={linkClasses}>Open tasks</Link>
      </p>
    </section>
  )
}
