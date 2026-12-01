import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useEvents } from '../../features/planner/EventsContext'
import { useTasks } from '../../features/tasks/TasksContext'
import { getItemsFor } from '../../features/planner/plannerUtils'
import MonthCalendar from '../../features/planner/MonthCalendar'
import DayAgenda from '../../features/planner/DayAgenda'
import EventForm from '../../features/planner/EventForm'
import Modal from '../ui/Modal'
import { getMonthGrid, toDateInputValue } from '../../utils/dates'

export default function PlannerPage() {
  const { events, addEvent, updateEvent, deleteEvent } = useEvents()
  const { tasks } = useTasks()
  const today = toDateInputValue()

  // The Dashboard can navigate here with { state: { date } }; otherwise open on today.
  const location = useLocation()
  const startDate = location.state?.date ?? today

  // Which month is on screen (month is 0-11, like Date).
  const [viewDate, setViewDate] = useState(() => ({
    year: Number(startDate.slice(0, 4)),
    month: Number(startDate.slice(5, 7)) - 1,
  }))
  const [selectedDate, setSelectedDate] = useState(startDate)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null) // null means "adding"

  const days = getMonthGrid(viewDate.year, viewDate.month)
  const itemsByDate = Object.fromEntries(
    days.map((date) => [date, getItemsFor(date, events, tasks)])
  )
  const selectedItems = getItemsFor(selectedDate, events, tasks)

  const handlePrevMonth = () =>
    setViewDate(({ year, month }) =>
      month === 0 ? { year: year - 1, month: 11 } : { year, month: month - 1 }
    )

  const handleNextMonth = () =>
    setViewDate(({ year, month }) =>
      month === 11 ? { year: year + 1, month: 0 } : { year, month: month + 1 }
    )

  // Selecting a grayed-out day from a neighbouring month also jumps to that month.
  const handleSelectDate = (date) => {
    setSelectedDate(date)
    setViewDate({ year: Number(date.slice(0, 4)), month: Number(date.slice(5, 7)) - 1 })
  }

  const handleToday = () => handleSelectDate(today)

  const handleAddEvent = () => {
    setEditingEvent(null)
    setIsFormOpen(true)
  }

  const handleEditEvent = (event) => {
    setEditingEvent(event)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => setIsFormOpen(false)

  const handleSubmitForm = (data) => {
    if (editingEvent) {
      updateEvent(editingEvent.id, data)
    } else {
      addEvent(data)
    }
    handleSelectDate(data.date) // follow the event to its date
    setIsFormOpen(false)
  }

  const handleDeleteEvent = (event) => {
    const extra = event.recurrence !== 'none' ? ' and all its repeats' : ''
    if (window.confirm(`Delete "${event.title}"${extra}?`)) {
      deleteEvent(event.id)
    }
  }

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-[1fr_22rem]">
        <MonthCalendar
          year={viewDate.year}
          month={viewDate.month}
          days={days}
          itemsByDate={itemsByDate}
          selectedDate={selectedDate}
          today={today}
          onSelectDate={handleSelectDate}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
          onToday={handleToday}
        />
        <DayAgenda
          date={selectedDate}
          events={selectedItems.events}
          tasks={selectedItems.tasks}
          onAddEvent={handleAddEvent}
          onEditEvent={handleEditEvent}
          onDeleteEvent={handleDeleteEvent}
        />
      </div>

      <Modal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        title={editingEvent ? 'Edit event' : 'New event'}
      >
        <EventForm
          initialEvent={editingEvent ?? undefined}
          defaultDate={selectedDate}
          onSubmit={handleSubmitForm}
          onCancel={handleCloseForm}
        />
      </Modal>
    </>
  )
}
