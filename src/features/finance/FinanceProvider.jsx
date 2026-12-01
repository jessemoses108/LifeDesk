import { FinanceContext } from './FinanceContext'
import { transactionsReducer } from './transactionsReducer'
import { goalsReducer } from './goalsReducer'
import { usePersistentReducer } from '../../hooks/usePersistentReducer'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { BASE_CURRENCY, DEFAULT_RATES } from '../../utils/money'

export default function FinanceProvider({ children }) {
  const [transactions, dispatchTransactions] = usePersistentReducer(
    transactionsReducer,
    'lifedesk-transactions',
    []
  )
  const [goals, dispatchGoals] = usePersistentReducer(goalsReducer, 'lifedesk-goals', [])
  const [storedRates, setStoredRates] = useLocalStorage('lifedesk-rates', DEFAULT_RATES)

  // Merging with the defaults means a currency added to the app later
  // still has a rate, even for users who saved their rates earlier.
  // The base currency is always exactly 1.
  const rates = { ...DEFAULT_RATES, ...storedRates, [BASE_CURRENCY]: 1 }

  const addTransaction = (data) =>
    dispatchTransactions({ type: 'added', transaction: { id: crypto.randomUUID(), ...data } })
  const updateTransaction = (id, changes) =>
    dispatchTransactions({ type: 'updated', id, changes })
  const deleteTransaction = (id) => dispatchTransactions({ type: 'deleted', id })

  const addGoal = (data) =>
    dispatchGoals({ type: 'added', goal: { id: crypto.randomUUID(), ...data } })
  const updateGoal = (id, changes) => dispatchGoals({ type: 'updated', id, changes })
  const deleteGoal = (id) => dispatchGoals({ type: 'deleted', id })

  const updateRates = (newRates) => setStoredRates((current) => ({ ...current, ...newRates }))

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        goals,
        rates,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        addGoal,
        updateGoal,
        deleteGoal,
        updateRates,
      }}
    >
      {children}
    </FinanceContext.Provider>
  )
}
