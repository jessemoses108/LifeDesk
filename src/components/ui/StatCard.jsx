export default function StatCard({
  label,
  value, // already formatted by the caller, e.g. "$8,500"
  trend, // a number like 6.3 or -2.4 (optional)
  trendLabel = 'vs last month',
  positiveIsGood = true, // set false for things like "Expense"
}) {
  const hasTrend = typeof trend === 'number'
  const isUp = trend >= 0
  // Rising expenses are bad news, so "good" depends on the metric.
  const isGood = isUp === positiveIsGood

  const trendStyle = isGood
    ? 'bg-success/15 text-success-ink'
    : 'bg-danger/15 text-danger-ink'

  return (
    <article className="rounded-card border border-border bg-surface p-5">
      <h3 className="text-sm text-muted">{label}</h3>
      <p className="mt-2 break-words text-2xl font-bold tracking-tight tabular-nums">{value}</p>

      {hasTrend && (
        <p className="mt-3 flex items-center gap-2 text-xs text-muted">
          <span
            className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-medium ${trendStyle}`}
          >
            <span aria-hidden="true">{isUp ? '↑' : '↓'}</span>
            <span className="sr-only">{isUp ? 'Up' : 'Down'}</span>
            {Math.abs(trend)}%
          </span>
          {trendLabel}
        </p>
      )}
    </article>
  )
}
