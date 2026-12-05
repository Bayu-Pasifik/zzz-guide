import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from './navItems'

export default function BottomTabs() {
  return (
    <nav
      aria-label="Navigasi bawah"
      className="border-border bg-surface fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t md:hidden"
    >
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 py-2 text-xs ${isActive ? 'text-accent' : 'text-muted'}`
          }
        >
          <span aria-hidden="true" className="text-base leading-none">
            {item.icon}
          </span>
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}
