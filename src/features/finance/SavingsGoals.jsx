import { useState } from 'react'
import Button from '../../components/ui/Button'
import EmptyState from '../../components/ui/EmptyState'
import Modal from '../../components/ui/Modal'
import { PlusIcon } from '../../components/ui/icons'
import { useFinance } from './FinanceContext'
import { withDisplayGoals } from './financeUtils'
import GoalCard from './GoalCard'
import GoalForm from './GoalForm'

export default function SavingsGoals({ displayCurrency }) {
  const { goals, rates, addGoal, updateGoal, deleteGoal } = useFinance()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingGoal, setEditingGoal] = useState(null) // null means "adding"

  const convertedGoals = withDisplayGoals(goals, displayCurrency, rates)

  const handleAddClick = () => {
    setEditingGoal(null)
    setIsFormOpen(true)
  }

  const handleEditGoal = (goal) => {
    setEditingGoal(goal)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => setIsFormOpen(false)

  const handleSubmitForm = (data) => {
    if (editingGoal) {
      updateGoal(editingGoal.id, data)
    } else {
      addGoal(data)
    }
    setIsFormOpen(false)
  }

  const handleDeleteGoal = (goal) => {
    if (window.confirm(`Delete the "${goal.name}" goal?`)) {
      deleteGoal(goal.id)
    }
  }

  return (
    <section aria-label="Savings goals" className="rounded-card border border-border bg-surface p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Savings goals</h2>
        {goals.length > 0 && (
          <Button variant="secondary" onClick={handleAddClick}>
            <PlusIcon /> Add goal
          </Button>
        )}
      </div>

      {goals.length === 0 ? (
        <EmptyState
          title="No savings goals yet"
          description="Set a target, like a new laptop or an emergency fund, and track your progress."
          action={<Button onClick={handleAddClick}>Add a goal</Button>}
        />
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {convertedGoals.map((goal) => (
            <li key={goal.id}>
              <GoalCard
                goal={goal}
                displayCurrency={displayCurrency}
                onEdit={handleEditGoal}
                onDelete={handleDeleteGoal}
              />
            </li>
          ))}
        </ul>
      )}

      <Modal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        title={editingGoal ? 'Edit goal' : 'New goal'}
      >
        <GoalForm
          initialGoal={editingGoal ?? undefined}
          defaultCurrency={displayCurrency}
          onSubmit={handleSubmitForm}
          onCancel={handleCloseForm}
        />
      </Modal>
    </section>
  )
}
