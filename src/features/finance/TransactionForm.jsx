import { useState } from 'react'
import Button from '../../components/ui/Button'
import FormField from '../../components/ui/FormField'
import { inputClasses } from '../../components/ui/formStyles'
import { CURRENCIES, fromMinorUnits, toMinorUnits } from '../../utils/money'
import { toDateInputValue } from '../../utils/dates'
import { CATEGORIES, TRANSACTION_TYPES } from './financeConstants'

function buildInitialData(initialTransaction, defaultCurrency) {
  if (initialTransaction) {
    return {
      type: initialTransaction.type,
      // The input works with text like "19.99", not minor units.
      amount: fromMinorUnits(initialTransaction.amountMinor),
      currency: initialTransaction.currency,
      category: initialTransaction.category,
      date: initialTransaction.date,
      note: initialTransaction.note,
    }
  }
  return {
    type: 'expense',
    amount: '',
    currency: defaultCurrency,
    category: CATEGORIES.expense[0].id,
    date: toDateInputValue(), // today
    note: '',
  }
}

function validate(data) {
  const errors = {}
  if (!(Number(data.amount) > 0)) errors.amount = 'Enter an amount greater than zero.'
  if (!data.date) errors.date = 'Please pick a date.'
  return errors
}

export default function TransactionForm({ initialTransaction, defaultCurrency, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(() => buildInitialData(initialTransaction, defaultCurrency))
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => {
      const next = { ...current, [name]: value }
      // Income and expense have different categories, so reset to a valid one.
      if (name === 'type') next.category = CATEGORIES[value][0].id
      return next
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const foundErrors = validate(formData)
    setErrors(foundErrors)
    if (Object.keys(foundErrors).length > 0) return

    onSubmit({
      type: formData.type,
      amountMinor: toMinorUnits(formData.amount), // text -> whole cents/kobo
      currency: formData.currency,
      category: formData.category,
      date: formData.date,
      note: formData.note.trim(),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField label="Type">
        <select name="type" value={formData.type} onChange={handleChange} className={inputClasses}>
          {TRANSACTION_TYPES.map((type) => (
            <option key={type.id} value={type.id}>{type.label}</option>
          ))}
        </select>
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Amount" error={errors.amount}>
          <input
            type="number"
            name="amount"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={formData.amount}
            onChange={handleChange}
            aria-invalid={Boolean(errors.amount)}
            className={inputClasses}
          />
        </FormField>

        <FormField label="Currency">
          <select name="currency" value={formData.currency} onChange={handleChange} className={inputClasses}>
            {CURRENCIES.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.code} · {currency.label}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField label="Category">
        <select name="category" value={formData.category} onChange={handleChange} className={inputClasses}>
          {CATEGORIES[formData.type].map((category) => (
            <option key={category.id} value={category.id}>{category.label}</option>
          ))}
        </select>
      </FormField>

      <FormField label="Date" error={errors.date}>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          aria-invalid={Boolean(errors.date)}
          className={inputClasses}
        />
      </FormField>

      <FormField label="Note (optional)">
        <input name="note" value={formData.note} onChange={handleChange} className={inputClasses} />
      </FormField>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{initialTransaction ? 'Save changes' : 'Add transaction'}</Button>
      </div>
    </form>
  )
}
