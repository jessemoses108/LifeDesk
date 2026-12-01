import { Link } from 'react-router-dom'
import { linkClasses } from '../../components/ui/linkStyles'
import { toDateInputValue } from '../../utils/dates'
import DonutChart from '../finance/DonutChart'
import { getMonthLabel, monthKey } from '../finance/financeUtils'

// Reuses the DonutChart from the Finance page as-is.
export default function SpendingSnapshot({ segments, currency }) {
  const monthLabel = getMonthLabel(monthKey(toDateInputValue()), 'long')

  return (
    <section
      aria-label="Spending this month"
      className="rounded-card border border-border bg-surface p-4"
    >
      <h2 className="text-lg font-semibold">Spending this month</h2>
      <p className="mb-3 text-xs text-muted">{monthLabel}</p>

      {segments.length > 0 ? (
        <DonutChart segments={segments} currency={currency} />
      ) : (
        <p className="py-6 text-center text-sm text-muted">No expenses recorded this month.</p>
      )}

      <p className="mt-3 text-sm">
        <Link to="/finance" className={linkClasses}>Open finance</Link>
      </p>
    </section>
  )
}
