import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { traditions } from '../data/traditions'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded px-3 py-2 hover:text-gold ${isActive ? 'text-gold' : ''}`

  return (
    <header className="relative z-20 border-b border-white/10 bg-midnight/70 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="font-display text-xl text-gold">
          🎄 Christmas Chronicles
        </Link>
        <button
          className="md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <ul className={`${open ? 'flex' : 'hidden'} absolute left-0 top-full w-full flex-col bg-midnight p-4 md:static md:flex md:w-auto md:flex-row md:bg-transparent md:p-0`}>
          {traditions.map((t) => (
            <li key={t.slug}>
              <NavLink to={`/${t.slug}`} className={linkClass} onClick={() => setOpen(false)}>
                {t.emoji} {t.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
