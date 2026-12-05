import { Link, NavLink } from 'react-router-dom'
import { NAV_ITEMS } from './navItems'
import SearchPalette from './SearchPalette'
import ThemeToggle from './ThemeToggle'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-sm px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? 'bg-accent text-accent-ink' : 'text-muted hover:text-text'
  }`

export default function Header() {
  return (
    <header className="border-border bg-bg/90 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex max-w-[100rem] items-center gap-4 px-4 py-3 md:px-8">
        <Link to="/" className="font-display text-accent text-xl tracking-wider uppercase">
          ZZZ Starter
        </Link>
        <nav aria-label="Navigasi utama" className="ml-auto hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div id="header-actions" className="ml-auto flex items-center gap-2 md:ml-2">
          <SearchPalette />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
