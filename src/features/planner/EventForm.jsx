import { useState } from 'react'
import Button from '../../components/ui/Button'
import FormField from '../../components/ui/FormField'
import { inputClasses } from '../../components/ui/formStyles'
import { RECURRENCE_OPTIONS } from './plannerConstants'

const emptyEvent = {
  title: '',
  date: '',
  startTime: '',
  endTime: '',
  recurrence: 'none',
  recurrenceEnd: '',
}

// Returns an object of error messages. Empty object = valid.
function validate(data) {
  const errors = {}
  if (!data.title.trim()) errors.title = 'Please give your event a title.'
  if (!data.date) errors.date = 'Please pick a date.'
  if (data.endTime && !data.startTime) errors.endTime = 'Add a start time first.'
  // "HH:MM" strings compare correctly as plain text.
  else if (data.startTime && data.endTime && data.endTime <= data.startTime) {
    errors.endTime = 'End time must be after the start time.'
  }
  if (data.recurrence !== 'none' && data.recurrenceEnd && data.recurrenceEnd < data.date) {
    errors.recurrenceEnd = 'The end date must be on or after the event date.'
  }
  return errors
}

export default function EventForm({ initialEvent, defaultDate, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(initialEvent ?? { ...emptyEvent, date: defaultDate })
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
      ...formData,
      title: formData.title.trim(),
      // A one-off event shouldn't carry a leftover "repeat until" date.
      recurrenceEnd: formData.recurrence === 'none' ? '' : formData.recurrenceEnd,
    })
  }

  const isEditingSeries = Boolean(initialEvent) && initialEvent.recurrence !== 'none'

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {isEditingSeries && (
        <p className="rounded-xl bg-accent/15 p-3 text-xs">
          This event repeats. Changes apply to every repeat.
        </p>
      )}

      <FormField label="Title" error={errors.title}>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          aria-invalid={Boolean(errors.title)}
          className={inputClasses}
        />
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

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Start time (optional)">
          <input type="time" name="startTime" value={formData.startTime} onChange={handleChange} className={inputClasses} />
        </FormField>
        <FormField label="End time (optional)" error={errors.endTime}>
          <input
            type="time"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            aria-invalid={Boolean(errors.endTime)}
            className={inputClasses}
          />
        </FormField>
      </div>

      <FormField label="Repeat">
        <select name="recurrence" value={formData.recurrence} onChange={handleChange} className={inputClasses}>
          {RECURRENCE_OPTIONS.map((option) => (
            <option key={option.id} value={option.id}>{option.label}</option>
          ))}
        </select>
      </FormField>

      {/* This field only exists when it's relevant. */}
      {formData.recurrence !== 'none' && (
        <FormField label="Repeat until (optional)" error={errors.recurrenceEnd}>
          <input
            type="date"
            name="recurrenceEnd"
            value={formData.recurrenceEnd}
            onChange={handleChange}
            aria-invalid={Boolean(errors.recurrenceEnd)}
            className={inputClasses}
          />
        </FormField>
      )}

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{initialEvent ? 'Save changes' : 'Add event'}</Button>
      </div>
    </form>
  )
}
