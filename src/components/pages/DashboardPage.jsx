import { useNavigate } from 'react-router-dom'
import { useTasks } from '../../features/tasks/TasksContext'
import { useNotes } from '../../features/notes/NotesContext'
import { useEvents } from '../../features/planner/EventsContext'
import { useFinance } from '../../features/finance/FinanceContext'
import { occursOn } from '../../features/planner/recurrence'
import { getItemsFor } from '../../features/planner/plannerUtils'
import MiniCalendar from '../../features/planner/MiniCalendar'
import TodayPanel from '../../features/dashboard/TodayPanel'
import PinnedNoteCard from '../../features/dashboard/PinnedNoteCard'
import SpendingSnapshot from '../../features/dashboard/SpendingSnapshot'
import {
  getExpenseByCategory,
  groupSegments,
  monthKey,
  sumByType,
  withDisplayAmounts,
} from '../../features/finance/financeUtils'
import StatCard from '../ui/StatCard'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { addDays, getMonthGrid, toDateInputValue } from '../../utils/dates'
import { formatMoney } from '../../utils/money'

export default function DashboardPage() {
  const navigate = useNavigate()
  const { tasks } = useTasks()
  const { notes } = useNotes()
  const { events } = useEvents()
  const { transactions, rates } = useFinance()
  // Same key the Finance page uses, so both pages agree on the currency.
  const [displayCurrency] = useLocalStorage('lifedesk-currency', 'USD')

  const today = toDateInputValue()
  const now = new Date()

  // --- Tasks and events ---
  const openTasks = tasks.filter((task) => task.status !== 'done')
  const todayItems = getItemsFor(today, events, tasks)
  const dueToday = todayItems.tasks.filter((task) => task.status !== 'done')
  const overdueTasks = openTasks.filter((task) => task.dueDate && task.dueDate < today)

  // Count event occurrences over today + the next 6 days.
  const eventsNextSevenDays = Array.from({ length: 7 }, (_, index) => addDays(today, index))
    .reduce((count, date) => count + events.filter((event) => occursOn(event, date)).length, 0)

  // --- Mini calendar (the current month) ---
  const days = getMonthGrid(now.getFullYear(), now.getMonth())
  const itemsByDate = Object.fromEntries(
    days.map((date) => [date, getItemsFor(date, events, tasks)])
  )

  // --- Money ---
  const converted = withDisplayAmounts(transactions, displayCurrency, rates)
  const balance = sumByType(converted, 'income') - sumByType(converted, 'expense')
  const spendingSegments = groupSegments(getExpenseByCategory(converted, monthKey(today)))

  // --- Notes: the most recently edited pinned note ---
  const pinnedNote =
    notes
      .filter((note) => note.pinned)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0] ?? null

  // Navigate with router state: the next page reads it from useLocation().
  const handleSelectDate = (date) => navigate('/planner', { state: { date } })
  const handleOpenNote = (noteId) => navigate('/notes', { state: { noteId } })

  return (
    <div className="space-y-4">
      <section aria-label="Overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Tasks due today" value={String(dueToday.length)} />
        <StatCard label="Events, next 7 days" value={String(eventsNextSevenDays)} />
        <StatCard label="Total balance" value={formatMoney(balance, displayCurrency)} />
        <StatCard label="Notes" value={String(notes.length)} />
      </section>

      {/* min-w-0 on grid children stops wide content from stretching the column. */}
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="min-w-0 space-y-4">
          <TodayPanel
            today={today}
            events={todayItems.events}
            tasks={dueToday}
            overdueTasks={overdueTasks}
          />
          <PinnedNoteCard note={pinnedNote} onOpen={handleOpenNote} />
        </div>

        <div className="min-w-0 space-y-4">
          <MiniCalendar
            year={now.getFullYear()}
            month={now.getMonth()}
            days={days}
            itemsByDate={itemsByDate}
            today={today}
            onSelectDate={handleSelectDate}
          />
          <SpendingSnapshot segments={spendingSegments} currency={displayCurrency} />
        </div>
      </div>
    </div>
  )
}
