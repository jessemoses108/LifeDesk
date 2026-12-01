export function transactionsReducer(transactions, action) {
  switch (action.type) {
    case 'added':
      return [action.transaction, ...transactions]
    case 'updated':
      return transactions.map((transaction) =>
        transaction.id === action.id ? { ...transaction, ...action.changes } : transaction
      )
    case 'deleted':
      return transactions.filter((transaction) => transaction.id !== action.id)
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}
