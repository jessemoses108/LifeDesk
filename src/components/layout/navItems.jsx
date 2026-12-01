import { DashboardIcon, TasksIcon, PlannerIcon, FinanceIcon, NotesIcon } from '../ui/icons'

// One list feeds both the sidebar and the mobile bottom bar.
// `end: true` on Dashboard stops "/" from matching every URL.
export const navItems = [
  { to: '/', label: 'Dashboard', icon: DashboardIcon, end: true },
  { to: '/tasks', label: 'Tasks', icon: TasksIcon },
  { to: '/planner', label: 'Planner', icon: PlannerIcon },
  { to: '/finance', label: 'Finance', icon: FinanceIcon },
  { to: '/notes', label: 'Notes', icon: NotesIcon },
]
