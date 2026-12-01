import IconButton from '../../components/ui/IconButton'
import StatusPill from '../../components/ui/StatusPill'
import { PencilIcon, TrashIcon } from '../../components/ui/icons'
import { RECURRENCE_OPTIONS } from './plannerConstants'
import { formatEventTime } from './plannerUtils'

export default function EventItem({ event, onEdit, onDelete }) {
  const isRecurring = event.recurrence !== 'none'
  const recurrenceLabel = RECURRENCE_OPTIONS.find((option) => option.id === event.recurrence)?.label

  return (
    <article className="flex items-start justify-between gap-2 rounded-xl border border-border bg-surface p-3">
      <div className="min-w-0 space-y-1">
        <h3 className="break-words font-medium">{event.title}</h3>
        <p className="text-sm text-muted">{formatEventTime(event)}</p>
        {isRecurring && <StatusPill>{recurrenceLabel}</StatusPill>}
      </div>
      <div className="flex shrink-0">
        <IconButton label={`Edit ${event.title}`} onClick={() => onEdit(event)}>
          <PencilIcon />
        </IconButton>
        <IconButton label={`Delete ${event.title}`} onClick={() => onDelete(event)}>
          <TrashIcon />
        </IconButton>
      </div>
    </article>
  )
}
