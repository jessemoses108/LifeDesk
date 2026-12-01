import { toDateInputValue } from '../../utils/dates'
import BarChart from './BarChart'
import DonutChart from './DonutChart'
import { EXPENSE_COLOR, INCOME_COLOR } from './chartColors'
import {
  getExpenseByCategory,
  getMonthLabel,
  getMonthlyTotals,
  getRecentMonthKeys,
  groupSegments,
  monthKey,
} from './financeUtils'

const MONTHS_SHOWN = 6

// `transactions` must already be converted (the output of withDisplayAmounts).
export default function FinanceCharts({ transactions, displayCurrency }) {
  const thisMonth = monthKey(toDateInputValue())

  const monthly = getMonthlyTotals(
    transactions,
    getRecentMonthKeys(MONTHS_SHOWN, thisMonth)
  ).map((month) => ({
    ...month,
    label: getMonthLabel(month.key),
    fullLabel: getMonthLabel(month.key, 'long'),
  }))
  const hasMonthlyData = monthly.some((month) => month.income > 0 || month.expense > 0)

  const categories = groupSegments(getExpenseByCategory(transactions, thisMonth))

  return (
    <section aria-label="Charts" className="grid gap-4 lg:grid-cols-[3fr_2fr]">
      <div className="rounded-card border border-border bg-surface p-4">
        <h2 className="text-lg font-semibold">Income vs expenses</h2>
        <p className="mb-3 text-xs text-muted">Last {MONTHS_SHOWN} months</p>

        {hasMonthlyData ? (
          <>
            <ul className="mb-3 flex gap-4 text-xs text-muted">
              <li className="flex items-center gap-1.5">
                <span aria-hidden="true" className={`size-2.5 rounded-sm ${INCOME_COLOR.bg}`} />
                Income
              </li>
              <li className="flex items-center gap-1.5">
                <span aria-hidden="true" className={`size-2.5 rounded-sm ${EXPENSE_COLOR.bg}`} />
                Expenses
              </li>
            </ul>
            <BarChart data={monthly} currency={displayCurrency} />
          </>
        ) : (
          <p className="py-10 text-center text-sm text-muted">
            Add transactions to see your monthly trend.
          </p>
        )}
      </div>

      <div className="rounded-card border border-border bg-surface p-4">
        <h2 className="text-lg font-semibold">Spending by category</h2>
        <p className="mb-3 text-xs text-muted">{getMonthLabel(thisMonth, 'long')}</p>

        {categories.length > 0 ? (
          <DonutChart segments={categories} currency={displayCurrency} />
        ) : (
          <p className="py-10 text-center text-sm text-muted">No expenses recorded this month.</p>
        )}
      </div>
    </section>
  )
}
