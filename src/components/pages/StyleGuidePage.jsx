import { useState } from 'react'
import Button from '../ui/Button'
import StatusPill from '../ui/StatusPill'
import ProgressBar from '../ui/ProgressBar'
import Avatar from '../ui/Avatar'
import IconButton from '../ui/IconButton'
import StatCard from '../ui/StatCard'
import EmptyState from '../ui/EmptyState'
import Modal from '../ui/Modal'
import { PlusIcon } from '../ui/icons'

// A developer-only page at /style-guide: every shared component in one place.
export default function StyleGuidePage() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <h2 className="text-2xl font-bold">Style guide</h2>

      <section aria-label="Buttons and pills" className="flex flex-wrap items-center gap-3">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Delete</Button>
        <Button disabled>Disabled</Button>
        <StatusPill tone="success">Success</StatusPill>
        <StatusPill tone="warning">In progress</StatusPill>
        <StatusPill tone="danger">Failed</StatusPill>
        <StatusPill>Draft</StatusPill>
      </section>

      <section aria-label="Avatars and icon buttons" className="flex items-center gap-3">
        <Avatar name="Maureen Lein" size="sm" />
        <Avatar name="Maureen Lein" />
        <Avatar name="Maureen Lein" size="lg" />
        <Avatar name="Broken Image" src="https://invalid.example/x.png" />
        <IconButton label="Add item" onClick={() => setIsModalOpen(true)}>
          <PlusIcon />
        </IconButton>
      </section>

      <section aria-label="Stat cards" className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Income" value="$8,500" trend={6.3} />
        <StatCard label="Expense" value="$6,222" trend={2.4} positiveIsGood={false} />
        <StatCard label="Savings" value="₦450,000" trend={-1.1} />
      </section>

      <section aria-label="Empty state">
        <EmptyState
          title="No tasks yet"
          description="Create your first task to get started."
          action={<Button onClick={() => setIsModalOpen(true)}>Open modal</Button>}
        />
      </section>

      <ProgressBar value={60} label="Demo progress" />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Demo modal">
        <p className="mb-4 text-sm text-muted">Press Esc, click the backdrop, or use the buttons.</p>
        <Button onClick={() => setIsModalOpen(false)}>Done</Button>
      </Modal>
    </div>
  )
}
