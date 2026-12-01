import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'
import Header from './Header'

export default function AppLayout() {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[15rem_1fr]">
      {/* Skip link: invisible until a keyboard user tabs to it. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50
          focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to main content
      </a>

      <Sidebar />

      {/* min-w-0 lets this grid column shrink. Without it, a wide child
          (like a table) can push the whole page sideways. */}
      <div className="flex min-w-0 flex-col pb-20 md:pb-0">
        <Header />
        <main id="main-content" className="flex-1 p-4 md:p-6">
          <Outlet /> {/* the current page renders here */}
        </main>
      </div>

      <BottomNav />
    </div>
  )
}
