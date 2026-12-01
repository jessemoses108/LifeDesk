import { formatCompactMoney, formatMoney } from '../../utils/money'
import { CHART_COLORS } from './chartColors'

const SIZE = 160
const STROKE_WIDTH = 24
const CENTER = SIZE / 2
const RADIUS = (SIZE - STROKE_WIDTH) / 2 // the stroke is drawn centered on the circle's edge
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const GAP = 2 // small visual gap between segments

// `segments`: [{ id, label, total }] in minor units, biggest first.
// The parent only renders this when there is at least one segment.
export default function DonutChart({ segments, currency }) {
  const grandTotal = segments.reduce((sum, segment) => sum + segment.total, 0)

  // Work out where each arc starts. A circle's outline is a line of length
  // CIRCUMFERENCE, and each segment takes its proportional slice of it.
  const arcs = []
  let cumulativeLength = 0
  for (const segment of segments) {
    const length = (segment.total / grandTotal) * CIRCUMFERENCE
    arcs.push({ ...segment, length, offset: cumulativeLength })
    cumulativeLength += length
  }

  // A single full ring needs no gap.
  const gap = segments.length === 1 ? 0 : GAP

  return (
    <div className="space-y-4">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        role="img"
        aria-label={`Donut chart of this month's spending, ${formatMoney(grandTotal, currency)} in total. Each category is listed below.`}
        className="mx-auto h-auto w-full max-w-48"
      >
        {arcs.map((arc, index) => {
          const dash = Math.max(arc.length - gap, 0)
          return (
            <circle
              key={arc.id}
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              fill="none"
              strokeWidth={STROKE_WIDTH}
              // "draw `dash` units, then skip the rest of the circle".
              strokeDasharray={`${dash} ${CIRCUMFERENCE - dash}`}
              // Shift the dash backwards to where this segment starts.
              strokeDashoffset={-arc.offset}
              // Circles start at 3 o'clock; rotate so the first segment starts at 12.
              transform={`rotate(-90 ${CENTER} ${CENTER})`}
              className={CHART_COLORS[index % CHART_COLORS.length].stroke}
            />
          )
        })}

        <text
          x={CENTER}
          y={CENTER - 4}
          textAnchor="middle"
          fontSize="10"
          className="fill-muted"
        >
          Total
        </text>
        <text
          x={CENTER}
          y={CENTER + 14}
          textAnchor="middle"
          fontSize="18"
          fontWeight="700"
          className="fill-ink"
        >
          {formatCompactMoney(grandTotal, currency)}
        </text>
      </svg>

      {/* The legend is also the accessible version of the chart's data. */}
      <ul className="space-y-2 text-sm">
        {arcs.map((arc, index) => (
          <li key={arc.id} className="flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-2">
              <span
                aria-hidden="true"
                className={`size-2.5 shrink-0 rounded-sm ${CHART_COLORS[index % CHART_COLORS.length].bg}`}
              />
              <span className="truncate">{arc.label}</span>
            </span>
            <span className="shrink-0 tabular-nums text-muted">
              {formatMoney(arc.total, currency)} · {Math.round((arc.total / grandTotal) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
