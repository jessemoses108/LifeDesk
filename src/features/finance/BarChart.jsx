import { formatCompactMoney, formatMoney } from '../../utils/money'
import { EXPENSE_COLOR, INCOME_COLOR } from './chartColors'

// The chart's own coordinate space. The SVG stretches to fit its container,
// but all our math happens in these fixed numbers.
const WIDTH = 400
const HEIGHT = 240
const MARGIN = { top: 12, right: 8, bottom: 28, left: 44 } // room for the labels
const PLOT_WIDTH = WIDTH - MARGIN.left - MARGIN.right
const PLOT_HEIGHT = HEIGHT - MARGIN.top - MARGIN.bottom
const BASELINE = MARGIN.top + PLOT_HEIGHT // y position of the zero line
const TICK_INTERVALS = 4

// Round a rough step up to 1, 2, 2.5, 5 or 10 times a power of ten,
// e.g. 182.5 -> 200, 2250 -> 2500.
function niceStep(roughStep) {
  const base = 10 ** Math.floor(Math.log10(roughStep))
  const fraction = roughStep / base
  const nice = [1, 2, 2.5, 5, 10].find((candidate) => fraction <= candidate)
  return nice * base
}

// `data`: [{ key, label, fullLabel, income, expense }] in minor units.
// The parent only renders this when at least one value is above zero.
export default function BarChart({ data, currency }) {
  const maxValue = Math.max(...data.flatMap((month) => [month.income, month.expense]))
  const step = niceStep(maxValue / TICK_INTERVALS)
  const axisMax = step * TICK_INTERVALS
  const ticks = Array.from({ length: TICK_INTERVALS + 1 }, (_, index) => index * step)

  // Value -> vertical position. SVG's y grows DOWNWARD, so we subtract from the baseline.
  const yFor = (value) => BASELINE - (value / axisMax) * PLOT_HEIGHT

  const groupWidth = PLOT_WIDTH / data.length
  const barWidth = Math.min(groupWidth * 0.3, 24)

  return (
    <div>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="Bar chart of income and expenses by month. The same figures are in the table that follows."
        className="h-auto w-full"
      >
        {/* Gridlines and y-axis labels */}
        {ticks.map((tick) => (
          <g key={tick}>
            <line
              x1={MARGIN.left}
              x2={WIDTH - MARGIN.right}
              y1={yFor(tick)}
              y2={yFor(tick)}
              strokeWidth="1"
              className="stroke-border"
            />
            <text
              x={MARGIN.left - 6}
              y={yFor(tick)}
              dy="0.32em" // nudges the text down so it's centered on the line
              textAnchor="end"
              fontSize="10"
              className="fill-muted"
            >
              {formatCompactMoney(tick, currency)}
            </text>
          </g>
        ))}

        {/* One group of two bars per month */}
        {data.map((month, index) => {
          const centerX = MARGIN.left + index * groupWidth + groupWidth / 2
          return (
            <g key={month.key}>
              <rect
                x={centerX - barWidth - 1}
                y={yFor(month.income)}
                width={barWidth}
                height={BASELINE - yFor(month.income)}
                rx="2"
                className={INCOME_COLOR.fill}
              >
                {/* <title> gives mouse users a hover tooltip. */}
                <title>{`${month.fullLabel} income: ${formatMoney(month.income, currency)}`}</title>
              </rect>
              <rect
                x={centerX + 1}
                y={yFor(month.expense)}
                width={barWidth}
                height={BASELINE - yFor(month.expense)}
                rx="2"
                className={EXPENSE_COLOR.fill}
              >
                <title>{`${month.fullLabel} expenses: ${formatMoney(month.expense, currency)}`}</title>
              </rect>
              <text
                x={centerX}
                y={HEIGHT - 8}
                textAnchor="middle"
                fontSize="10"
                className="fill-muted"
              >
                {month.label}
              </text>
            </g>
          )
        })}
      </svg>

      {/* The text alternative: hidden visually, read by screen readers. */}
      <table className="sr-only">
        <caption>Income and expenses by month, in {currency}</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Income</th>
            <th scope="col">Expenses</th>
          </tr>
        </thead>
        <tbody>
          {data.map((month) => (
            <tr key={month.key}>
              <th scope="row">{month.fullLabel}</th>
              <td>{formatMoney(month.income, currency)}</td>
              <td>{formatMoney(month.expense, currency)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
