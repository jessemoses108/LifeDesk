import { useState } from 'react'
import Button from '../../components/ui/Button'
import FormField from '../../components/ui/FormField'
import { inputClasses } from '../../components/ui/formStyles'
import { STATUSES, PRIORITIES } from './taskConstants'

const emptyTask = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: '',
  progress: 0,
}

// One form for both creating and editing: if initialTask is passed, we're editing.
export default function TaskForm({ initialTask, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(initialTask ?? emptyTask)
  const [titleError, setTitleError] = useState('')

  // One handler for every field: each input's `name` matches a key in formData.
  const handleChange = (event) => {
    const { name, value, type } = event.target
    setFormData((current) => ({
      ...current,
      [name]: type === 'range' ? Number(value) : value, // range gives a string
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault() // stop the browser from reloading the page
    const title = formData.title.trim()
    if (!title) {
      setTitleError('Please give your task a title.')
      return
    }
    onSubmit({ ...formData, title })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField label="Title" error={titleError}>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          aria-invalid={Boolean(titleError)}
          className={inputClasses}
        />
      </FormField>

      <FormField label="Description">
        <textarea
          name="description"
          rows={3}
          value={formData.description}
          onChange={handleChange}
          className={inputClasses}
        />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Status">
          <select name="status" value={formData.status} onChange={handleChange} className={inputClasses}>
            {STATUSES.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
        </FormField>

        <FormField label="Priority">
          <select name="priority" value={formData.priority} onChange={handleChange} className={inputClasses}>
            {PRIORITIES.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField label="Due date">
        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          className={inputClasses}
        />
      </FormField>

      <FormField label={`Progress (${formData.progress}%)`}>
        <input
          type="range"
          name="progress"
          min="0"
          max="100"
          step="5"
          value={formData.progress}
          onChange={handleChange}
          className="w-full accent-accent"
        />
      </FormField>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{initialTask ? 'Save changes' : 'Create task'}</Button>
      </div>
    </form>
  )
}
