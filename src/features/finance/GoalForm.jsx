import { useState } from 'react'
import Button from '../../components/ui/Button'
import FormField from '../../components/ui/FormField'
import { inputClasses } from '../../components/ui/formStyles'
import { CURRENCIES, fromMinorUnits, toMinorUnits } from '../../utils/money'

function buildInitialData(initialGoal, defaultCurrency) {
  if (initialGoal) {
    // Editing shows the goal's ORIGINAL currency and amounts, never converted ones,
    // so saving doesn't introduce rounding drift.
    return {
      name: initialGoal.name,
      currency: initialGoal.currency,
      target: fromMinorUnits(initialGoal.targetMinor),
      saved: fromMinorUnits(initialGoal.savedMinor),
    }
  }
  return { name: '', currency: defaultCurrency, target: '', saved: '' }
}

function validate(data) {
  const errors = {}
  if (!data.name.trim()) errors.name = 'Please name your goal.'
  if (!(Number(data.target) > 0)) errors.target = 'Enter a target greater than zero.'
  if (Number(data.saved || 0) < 0) errors.saved = "Saved amount can't be negative."
  return errors
}

export default function GoalForm({ initialGoal, defaultCurrency, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(() => buildInitialData(initialGoal, defaultCurrency))
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const foundErrors = validate(formData)
    setErrors(foundErrors)
    if (Object.keys(foundErrors).length > 0) return

    onSubmit({
      name: formData.name.trim(),
      currency: formData.currency,
      targetMinor: toMinorUnits(formData.target),
      savedMinor: toMinorUnits(formData.saved || 0), // blank counts as nothing saved yet
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField label="Goal name" error={errors.name}>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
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

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Target amount" error={errors.target}>
          <input
            type="number"
            name="target"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={formData.target}
            onChange={handleChange}
            aria-invalid={Boolean(errors.target)}
            className={inputClasses}
          />
        </FormField>

        <FormField label="Saved so far" error={errors.saved}>
          <input
            type="number"
            name="saved"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={formData.saved}
            onChange={handleChange}
            aria-invalid={Boolean(errors.saved)}
            className={inputClasses}
          />
        </FormField>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{initialGoal ? 'Save changes' : 'Add goal'}</Button>
      </div>
    </form>
  )
}
