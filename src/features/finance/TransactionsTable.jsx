import IconButton from '../../components/ui/IconButton'
import { PencilIcon, TrashIcon } from '../../components/ui/icons'
import { formatDate } from '../../utils/dates'
import { formatMoney } from '../../utils/money'
import { getCategoryLabel } from './financeConstants'

export default function TransactionsTable({ transactions, displayCurrency, onEdit, onDelete }) {
  return (
    // The wrapper scrolls sideways on tiny screens instead of breaking the page.
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Transactions, newest first</caption>
        <thead className="text-xs text-muted">
          <tr>
            <th scope="col" className="py-2 pr-3 font-medium">Date</th>
            <th scope="col" className="py-2 pr-3 font-medium">Details</th>
            <th scope="col" className="py-2 pr-3 text-right font-medium">Amount</th>
            <th scope="col" className="py-2"><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {transactions.map((transaction) => {
            const category = getCategoryLabel(transaction.category)
            const isIncome = transaction.type === 'income'
            // The +/− sign means the color is never the only clue.
            const sign = isIncome ? '+' : '−'
            const isConverted = transaction.currency !== displayCurrency

            return (
              <tr key={transaction.id}>
                <td className="whitespace-nowrap py-3 pr-3 text-muted">
                  {formatDate(transaction.date)}
                </td>
                <td className="py-3 pr-3">
                  <span className="block font-medium">{category}</span>
                  {transaction.note && (
                    <span className="block text-xs text-muted">{transaction.note}</span>
                  )}
                </td>
                <td
                  className={`whitespace-nowrap py-3 pr-3 text-right tabular-nums
                    ${isIncome ? 'text-success-ink' : 'text-danger-ink'}`}
                >
                  <span className="block font-medium">
                    {sign}
                    {formatMoney(transaction.displayMinor, displayCurrency)}
                  </span>
                  {/* Converted amounts always show where they came from. */}
                  {isConverted && (
                    <span className="block text-xs font-normal text-muted">
                      Originally {formatMoney(transaction.amountMinor, transaction.currency)}
                    </span>
                  )}
                </td>
                <td className="whitespace-nowrap py-3 text-right">
                  <IconButton
                    label={`Edit ${category} transaction from ${formatDate(transaction.date)}`}
                    onClick={() => onEdit(transaction)}
                  >
                    <PencilIcon />
                  </IconButton>
                  <IconButton
                    label={`Delete ${category} transaction from ${formatDate(transaction.date)}`}
                    onClick={() => onDelete(transaction)}
                  >
                    <TrashIcon />
                  </IconButton>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
