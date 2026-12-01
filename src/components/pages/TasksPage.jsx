import { useState } from 'react'
import { useTasks } from '../../features/tasks/TasksContext'
import { STATUSES } from '../../features/tasks/taskConstants'
import TaskColumn from '../../features/tasks/TaskColumn'
import TaskForm from '../../features/tasks/TaskForm'
import Button from '../ui/Button'
import EmptyState from '../ui/EmptyState'
import Modal from '../ui/Modal'
import { PlusIcon } from '../ui/icons'

export default function TasksPage() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null) // null means "creating"

  const handleNewTaskClick = () => {
    setEditingTask(null)
    setIsFormOpen(true)
  }

  const handleEditTask = (task) => {
    setEditingTask(task)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => setIsFormOpen(false)

  const handleSubmitForm = (data) => {
    if (editingTask) {
      updateTask(editingTask.id, data)
    } else {
      addTask(data)
    }
    setIsFormOpen(false)
  }

  const handleDeleteTask = (task) => {
    // Quick and accessible for now. A custom confirm dialog is a polish-phase upgrade.
    if (window.confirm(`Delete "${task.title}"?`)) {
      deleteTask(task.id)
    }
  }

  const handleStatusChange = (task, status) => updateTask(task.id, { status })

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={handleNewTaskClick}>
          <PlusIcon /> New task
        </Button>
      </div>

      {tasks.length === 0 ? (
        <EmptyState
          title="No tasks yet"
          description="Create your first task to start filling your board."
          action={<Button onClick={handleNewTaskClick}>Create a task</Button>}
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          {STATUSES.map((status) => (
            <TaskColumn
              key={status.id}
              status={status}
              tasks={tasks.filter((task) => task.status === status.id)}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        title={editingTask ? 'Edit task' : 'New task'}
      >
        <TaskForm
          initialTask={editingTask ?? undefined}
          onSubmit={handleSubmitForm}
          onCancel={handleCloseForm}
        />
      </Modal>
    </div>
  )
}
