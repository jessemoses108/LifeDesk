// We store the `id`, not the label, so you can rename a label later
// without breaking old transactions.
export const CATEGORIES = {
  expense: [
    { id: 'food', label: 'Food & Groceries' },
    { id: 'transport', label: 'Transport' },
    { id: 'housing', label: 'Housing' },
    { id: 'utilities', label: 'Utilities' },
    { id: 'subscriptions', label: 'Subscriptions' },
    { id: 'entertainment', label: 'Entertainment' },
    { id: 'health', label: 'Health & Beauty' },
    { id: 'shopping', label: 'Shopping' },
    { id: 'other', label: 'Other' },
  ],
  income: [
    { id: 'salary', label: 'Salary' },
    { id: 'freelance', label: 'Freelance' },
    { id: 'gift', label: 'Gift' },
    { id: 'investment', label: 'Investment' },
    { id: 'other', label: 'Other' },
  ],
}

export const TRANSACTION_TYPES = [
  { id: 'expense', label: 'Expense' },
  { id: 'income', label: 'Income' },
]

export function getCategoryLabel(categoryId) {
  const all = [...CATEGORIES.expense, ...CATEGORIES.income]
  return all.find((category) => category.id === categoryId)?.label ?? 'Uncategorised'
}
