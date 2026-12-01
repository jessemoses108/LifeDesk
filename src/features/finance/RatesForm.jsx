import { useState } from 'react'
import Button from '../../components/ui/Button'
import FormField from '../../components/ui/FormField'
import { inputClasses } from '../../components/ui/formStyles'
import { BASE_CURRENCY, CURRENCIES } from '../../utils/money'

// Every currency except the base (the base is always "1").
const editableCurrencies = CURRENCIES.filter((currency) => currency.code !== BASE_CURRENCY)

export default function RatesForm({ rates, onSubmit, onCancel }) {
  // One text value per currency, e.g. { NGN: "1500" }.
  const [values, setValues] = useState(() =>
    Object.fromEntries(editableCurrencies.map((c) => [c.code, String(rates[c.code])]))
  )
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const foundErrors = {}
    for (const currency of editableCurrencies) {
      if (!(Number(values[currency.code]) > 0)) {
        foundErrors[currency.code] = 'Enter a rate greater than zero.'
      }
    }
    setErrors(foundErrors)
    if (Object.keys(foundErrors).length > 0) return

    onSubmit(
      Object.fromEntries(editableCurrencies.map((c) => [c.code, Number(values[c.code])]))
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-sm text-muted">
        Enter the rate yourself. It applies to all transactions, past and future, so
        update it whenever the real rate changes.
      </p>

      {editableCurrencies.map((currency) => (
        <FormField
          key={currency.code}
          label={`1 ${BASE_CURRENCY} equals (${currency.code})`}
          error={errors[currency.code]}
        >
          <input
            type="number"
            name={currency.code}
            inputMode="decimal"
            min="0"
            step="any" // rates need arbitrary decimals, unlike money
            value={values[currency.code]}
            onChange={handleChange}
            aria-invalid={Boolean(errors[currency.code])}
            className={inputClasses}
          />
        </FormField>
      ))}

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save rates</Button>
      </div>
    </form>
  )
}
