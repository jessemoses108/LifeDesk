import StatusPill from '../../components/ui/StatusPill'
import ProgressBar from '../../components/ui/ProgressBar'
import IconButton from '../../components/ui/IconButton'
import { PencilIcon, TrashIcon } from '../../components/ui/icons'
import { formatDate, isOverdue } from '../../utils/dates'
import { STATUSES, PRIORITIES } from './taskConstants'

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const priority = PRIORITIES.find((p) => p.id === task.priority)
  const overdue = task.status !== 'done' && isOverdue(task.dueDate)

  return (
    <article className="rounded-card border border-border bg-surface p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h3 className="min-w-0 break-words font-semibold">{task.title}</h3>
        <StatusPill tone={priority.tone}>{priority.label}</StatusPill>
      </div>

      {task.description && (
        <p className="mt-1 line-clamp-2 text-sm text-muted">{task.description}</p>
      )}

      <div className="mt-3 space-y-2">
        {task.dueDate && (
          <p className={`text-xs ${overdue ? 'font-medium text-danger-ink' : 'text-muted'}`}>
            {/* The word "Overdue" means we never rely on color alone. */}
            {overdue ? 'Overdue · ' : 'Due '}
            {formatDate(task.dueDate)}
          </p>
        )}
        <ProgressBar value={task.progress} label={`Progress for ${task.title}`} />
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <select
          aria-label={`Status of ${task.title}`}
          value={task.status}
          onChange={(event) => onStatusChange(task, event.target.value)}
          className="rounded-lg border border-border bg-bg px-2 py-1 text-xs text-ink
            focus-visible:outline-2 focus-visible:outline-accent"
        >
          {STATUSES.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>

        <div className="flex">
          <IconButton label={`Edit ${task.title}`} onClick={() => onEdit(task)}>
            <PencilIcon />
          </IconButton>
          <IconButton label={`Delete ${task.title}`} onClick={() => onDelete(task)}>
            <TrashIcon />
          </IconButton>
        </div>
      </div>
    </article>
  )
}
