import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { navItems } from './navItems'
import SearchInput from '../ui/SearchInput'
import ThemeToggle from './ThemeToggle'
import Avatar from '../ui/Avatar'

// Placeholder: replace with your own name.
const CURRENT_USER = { name: 'Your Name' }

export default function Header() {
  const { pathname } = useLocation()
  const [searchTerm, setSearchTerm] = useState('')

  // The page title comes from the URL, so it can never go out of sync.
  const currentPage = navItems.find((item) => item.to === pathname)
  const title = currentPage ? currentPage.label : 'LifeDesk'

  const handleSearchChange = (event) => setSearchTerm(event.target.value)

  return (
    <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-border bg-surface/90 px-4 py-3 backdrop-blur md:px-6">
      {/* The one h1 on each page lives here; page content uses h2 and below. */}
      <h1 className="text-xl font-bold">{title}</h1>

      <div className="ml-auto flex items-center gap-2">
        {/* Visual placeholder for now: a global search is a future upgrade. */}
        <SearchInput
          value={searchTerm}
          onChange={handleSearchChange}
          className="hidden w-64 sm:block"
        />
        <ThemeToggle />
        <Avatar name={CURRENT_USER.name} />
      </div>
    </header>
  )
}
