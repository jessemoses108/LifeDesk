import { useState } from 'react'
import { useFinance } from '../../features/finance/FinanceContext'
import { getCategoryLabel } from '../../features/finance/financeConstants'
import {
  monthKey,
  percentChange,
  previousMonthKey,
  sumByType,
  sumSavedMinor,
  withDisplayAmounts,
  withDisplayGoals,
} from '../../features/finance/financeUtils'
import FinanceCharts from '../../features/finance/FinanceCharts'
import RatesForm from '../../features/finance/RatesForm'
import SavingsGoals from '../../features/finance/SavingsGoals'
import TransactionForm from '../../features/finance/TransactionForm'
import TransactionsTable from '../../features/finance/TransactionsTable'
import Button from '../ui/Button'
import EmptyState from '../ui/EmptyState'
import Modal from '../ui/Modal'
import SegmentedControl from '../ui/SegmentedControl'
import StatCard from '../ui/StatCard'
import { PlusIcon } from '../ui/icons'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { toDateInputValue } from '../../utils/dates'
import { BASE_CURRENCY, CURRENCIES, formatMoney } from '../../utils/money'

const currencyOptions = CURRENCIES.map((currency) => ({ id: currency.code, label: currency.code }))

export default function FinancePage() {
  const {
    transactions,
    goals,
    rates,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    updateRates,
  } = useFinance()
  // The currency we SHOW amounts in. It doesn't filter anything.
  const [displayCurrency, setDisplayCurrency] = useLocalStorage('lifedesk-currency', 'USD')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null) // null means "adding"
  const [isRatesOpen, setIsRatesOpen] = useState(false)

  // Every transaction, each with its converted amount attached.
  const converted = withDisplayAmounts(transactions, displayCurrency, rates)
  const inMonth = (key) => converted.filter((transaction) => monthKey(transaction.date) === key)

  const thisMonth = monthKey(toDateInputValue())
  const lastMonth = previousMonthKey(thisMonth)

  const incomeNow = sumByType(inMonth(thisMonth), 'income')
  const incomeBefore = sumByType(inMonth(lastMonth), 'income')
  const expenseNow = sumByType(inMonth(thisMonth), 'expense')
  const expenseBefore = sumByType(inMonth(lastMonth), 'expense')
  const balance = sumByType(converted, 'income') - sumByType(converted, 'expense')
  const totalSaved = sumSavedMinor(withDisplayGoals(goals, displayCurrency, rates))

  const sortedTransactions = [...converted].sort((a, b) => b.date.localeCompare(a.date))

  // e.g. "1 USD = ₦1,500.00"
  const rateSummary = CURRENCIES.filter((currency) => currency.code !== BASE_CURRENCY)
    .map(
      (currency) =>
        `1 ${BASE_CURRENCY} = ${formatMoney(Math.round(rates[currency.code] * 100), currency.code)}`
    )
    .join(' · ')

  const handleAddClick = () => {
    setEditingTransaction(null)
    setIsFormOpen(true)
  }

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => setIsFormOpen(false)

  const handleSubmitForm = (data) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, data)
    } else {
      addTransaction(data)
    }
    setIsFormOpen(false)
  }

  const handleDeleteTransaction = (transaction) => {
    const name = getCategoryLabel(transaction.category)
    if (window.confirm(`Delete this ${name} transaction?`)) {
      deleteTransaction(transaction.id)
    }
  }

  const handleOpenRates = () => setIsRatesOpen(true)
  const handleCloseRates = () => setIsRatesOpen(false)

  const handleSubmitRates = (newRates) => {
    updateRates(newRates)
    setIsRatesOpen(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          label="Show amounts in"
          options={currencyOptions}
          value={displayCurrency}
          onChange={setDisplayCurrency}
        />
        <Button onClick={handleAddClick}>
          <PlusIcon /> Add transaction
        </Button>
      </div>

      <p className="text-sm text-muted">
        Converted at {rateSummary}.{' '}
        <button
          type="button"
          onClick={handleOpenRates}
          className="font-medium text-ink underline underline-offset-2
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Edit rates
        </button>
      </p>

      <section aria-label="Summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total balance" value={formatMoney(balance, displayCurrency)} />
        <StatCard
          label="Income this month"
          value={formatMoney(incomeNow, displayCurrency)}
          trend={percentChange(incomeNow, incomeBefore)}
        />
        <StatCard
          label="Expenses this month"
          value={formatMoney(expenseNow, displayCurrency)}
          trend={percentChange(expenseNow, expenseBefore)}
          positiveIsGood={false}
        />
        <StatCard label="Total savings" value={formatMoney(totalSaved, displayCurrency)} />
      </section>

      <FinanceCharts transactions={converted} displayCurrency={displayCurrency} />

      <section aria-label="Transactions" className="rounded-card border border-border bg-surface p-4">
        <h2 className="mb-2 text-lg font-semibold">Transactions</h2>
        {sortedTransactions.length === 0 ? (
          <EmptyState
            title="No transactions yet"
            description="Add income or expenses in USD or Naira to see your balance and trends."
            action={<Button onClick={handleAddClick}>Add a transaction</Button>}
          />
        ) : (
          <TransactionsTable
            transactions={sortedTransactions}
            displayCurrency={displayCurrency}
            onEdit={handleEditTransaction}
            onDelete={handleDeleteTransaction}
          />
        )}
      </section>

      <SavingsGoals displayCurrency={displayCurrency} />

      <Modal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        title={editingTransaction ? 'Edit transaction' : 'New transaction'}
      >
        <TransactionForm
          initialTransaction={editingTransaction ?? undefined}
          defaultCurrency={displayCurrency}
          onSubmit={handleSubmitForm}
          onCancel={handleCloseForm}
        />
      </Modal>

      <Modal isOpen={isRatesOpen} onClose={handleCloseRates} title="Exchange rates">
        <RatesForm rates={rates} onSubmit={handleSubmitRates} onCancel={handleCloseRates} />
      </Modal>
    </div>
  )
}
