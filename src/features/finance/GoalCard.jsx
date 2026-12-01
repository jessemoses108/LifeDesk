import IconButton from '../../components/ui/IconButton'
import ProgressBar from '../../components/ui/ProgressBar'
import StatusPill from '../../components/ui/StatusPill'
import { PencilIcon, TrashIcon } from '../../components/ui/icons'
import { formatMoney } from '../../utils/money'
import { getGoalPercent } from './financeUtils'

export default function GoalCard({ goal, displayCurrency, onEdit, onDelete }) {
  const percent = getGoalPercent(goal)
  const isReached = percent >= 100
  const isConverted = goal.currency !== displayCurrency

  return (
    <article className="rounded-card border border-border bg-surface p-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="min-w-0 break-words font-semibold">{goal.name}</h3>
        {isReached ? (
          <StatusPill tone="success">Goal reached</StatusPill>
        ) : (
          <span className="text-sm font-medium tabular-nums">{percent}%</span>
        )}
      </div>

      <p className="mt-1 text-sm tabular-nums text-muted">
        {formatMoney(goal.displaySavedMinor, displayCurrency)} of{' '}
        {formatMoney(goal.displayTargetMinor, displayCurrency)}
      </p>
      {isConverted && (
        <p className="text-xs tabular-nums text-muted">
          Set in {formatMoney(goal.targetMinor, goal.currency)}
        </p>
      )}

      <div className="mt-3">
        {/* The bar clamps at 100, so an over-saved goal won't overflow. */}
        <ProgressBar value={percent} label={`Progress for ${goal.name}`} />
      </div>

      <div className="mt-3 flex justify-end">
        <IconButton label={`Edit ${goal.name}`} onClick={() => onEdit(goal)}>
          <PencilIcon />
        </IconButton>
        <IconButton label={`Delete ${goal.name}`} onClick={() => onDelete(goal)}>
          <TrashIcon />
        </IconButton>
      </div>
    </article>
  )
}
