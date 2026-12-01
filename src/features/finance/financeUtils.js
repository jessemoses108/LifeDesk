import { toDateInputValue } from '../../utils/dates'
import { convertMinor } from '../../utils/money'
import { getCategoryLabel } from './financeConstants'

// "2026-10-27" -> "2026-10"
export const monthKey = (dateString) => dateString.slice(0, 7)

// "2026-01" -> "2025-12"
export function previousMonthKey(key) {
  const [year, month] = key.split('-').map(Number) // month is 1-12 here
  // new Date(year, month - 2, 1) is the 1st of the previous month;
  // JavaScript rolls January back into the previous December for us.
  return monthKey(toDateInputValue(new Date(year, month - 2, 1)))
}

// Adds a `displayMinor` field: the amount converted into the display currency.
// The original amountMinor and currency are left untouched.
export function withDisplayAmounts(transactions, displayCurrency, rates) {
  return transactions.map((transaction) => ({
    ...transaction,
    displayMinor: convertMinor(
      transaction.amountMinor,
      transaction.currency,
      displayCurrency,
      rates
    ),
  }))
}

// Sums the CONVERTED amount, so call it on the output of withDisplayAmounts.
export function sumByType(transactions, type) {
  return transactions
    .filter((transaction) => transaction.type === type)
    .reduce((total, transaction) => total + transaction.displayMinor, 0)
}

// 6.3 means "up 6.3%". Returns undefined when there's nothing to compare with
// (dividing by zero is meaningless, and StatCard hides a missing trend).
export function percentChange(current, previous) {
  if (previous === 0) return undefined
  return Math.round(((current - previous) / previous) * 1000) / 10
}

// Same idea as withDisplayAmounts: attach converted values, keep the originals.
export function withDisplayGoals(goals, displayCurrency, rates) {
  return goals.map((goal) => ({
    ...goal,
    displayTargetMinor: convertMinor(goal.targetMinor, goal.currency, displayCurrency, rates),
    displaySavedMinor: convertMinor(goal.savedMinor, goal.currency, displayCurrency, rates),
  }))
}

export const sumSavedMinor = (convertedGoals) =>
  convertedGoals.reduce((total, goal) => total + goal.displaySavedMinor, 0)

// Uses the ORIGINAL amounts: a ratio is the same in every currency.
export function getGoalPercent(goal) {
  if (goal.targetMinor <= 0) return 0
  return Math.round((goal.savedMinor / goal.targetMinor) * 100)
}

// The last `count` month keys in order, ending at endKey.
// getRecentMonthKeys(3, "2026-11") -> ["2026-09", "2026-10", "2026-11"]
export function getRecentMonthKeys(count, endKey) {
  const keys = [endKey]
  while (keys.length < count) {
    keys.unshift(previousMonthKey(keys[0]))
  }
  return keys
}

// "2026-10" -> "Oct" (short) or "October 2026" (long)
export function getMonthLabel(key, style = 'short') {
  const [year, monthNumber] = key.split('-').map(Number)
  const options = style === 'short' ? { month: 'short' } : { month: 'long', year: 'numeric' }
  return new Date(year, monthNumber - 1, 1).toLocaleDateString(undefined, options)
}

// Income and expense totals for each month key.
// Pass transactions that already went through withDisplayAmounts.
export function getMonthlyTotals(transactions, monthKeys) {
  return monthKeys.map((key) => {
    const inMonth = transactions.filter((transaction) => monthKey(transaction.date) === key)
    return {
      key,
      income: sumByType(inMonth, 'income'),
      expense: sumByType(inMonth, 'expense'),
    }
  })
}

// Expenses in one month grouped by category, biggest first.
export function getExpenseByCategory(transactions, key) {
  const totals = {}
  for (const transaction of transactions) {
    if (transaction.type === 'expense' && monthKey(transaction.date) === key) {
      totals[transaction.category] = (totals[transaction.category] ?? 0) + transaction.displayMinor
    }
  }
  return Object.entries(totals)
    .map(([id, total]) => ({ id, label: getCategoryLabel(id), total }))
    .sort((a, b) => b.total - a.total)
}

// A donut with 9 slivers is unreadable, so keep the biggest and merge the rest.
export function groupSegments(segments, maxVisible = 6) {
  if (segments.length <= maxVisible) return segments
  const top = segments.slice(0, maxVisible - 1)
  const restTotal = segments
    .slice(maxVisible - 1)
    .reduce((total, segment) => total + segment.total, 0)
  return [...top, { id: 'rest', label: 'Everything else', total: restTotal }]
}
