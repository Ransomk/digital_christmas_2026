import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { traditions } from '../data/traditions'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded px-3 py-2 text-sm hover:text-gold ${isActive ? 'text-gold' : ''}`

  return (
    <header className="relative z-20 border-b border-white/10 bg-black/25 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="whitespace-nowrap font-display text-xl text-gold">
          🎄 Christmas Chronicles
        </Link>
        <button
          className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <ul id="main-menu" className={`${open ? 'flex' : 'hidden'} absolute left-0 top-full w-full flex-col bg-midnight p-4 lg:static lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-1 lg:bg-transparent lg:p-0`}>
          {traditions.map((t) => (
            <li key={t.slug}>
              <NavLink to={`/${t.slug}`} className={linkClass} onClick={() => setOpen(false)}>
                <span aria-hidden="true">{t.emoji}</span>
                <span>{t.title}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
