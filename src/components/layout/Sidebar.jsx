import { NavLink } from 'react-router-dom'
import { navItems } from './navItems'

export default function Sidebar() {
  return (
    // Mobile-first: hidden by default, becomes a column at the md breakpoint.
    <aside className="hidden bg-sidebar text-sidebar-ink md:sticky md:top-0 md:flex md:h-screen md:flex-col">
      <p className="px-6 py-6 text-xl font-bold text-white">LifeDesk</p>

      <nav aria-label="Main" className="flex-1 px-3">
        <ul className="space-y-1">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              {/* NavLink adds aria-current="page" to the active link for us,
                  and passes isActive so we can style it. */}
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors
                  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft
                  ${isActive
                    ? 'bg-accent-soft text-sidebar'
                    : 'hover:bg-white/10 hover:text-white'}`
                }
              >
                <Icon />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
