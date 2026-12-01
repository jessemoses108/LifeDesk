import StatusPill from '../../components/ui/StatusPill'
import TaskCard from './TaskCard'

export default function TaskColumn({ status, tasks, onEdit, onDelete, onStatusChange }) {
  const headingId = `column-${status.id}`

  return (
    // aria-labelledby names this region by its heading for screen readers.
    <section aria-labelledby={headingId} className="min-w-0 rounded-card bg-border/40 p-3">
      <div className="mb-3 flex items-center justify-between px-1">
        <h2 id={headingId} className="font-semibold">{status.label}</h2>
        <StatusPill>{tasks.length}</StatusPill>
      </div>

      {tasks.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">Nothing here yet</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskCard
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
                onStatusChange={onStatusChange}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
