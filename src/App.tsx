import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { traditions } from './data/traditions'
import Nav from './components/Nav'
import Snowfall from './components/Snowfall'
import MusicPlayer from './components/MusicPlayer'
import Home from './pages/Home'
import TraditionPage from './pages/TraditionPage'

export default function App() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const mainRef = useRef<HTMLElement>(null)

  // On page change: scroll to top and update the tab title.
  useEffect(() => {
    window.scrollTo(0, 0)
    const t = traditions.find((x) => `/${x.slug}` === pathname)
    document.title = t ? `${t.title} | Christmas Chronicles` : 'Christmas Chronicles'
  }, [pathname])

  return (
    <>
      {/* A button, not an href="#main" link, because HashRouter owns the URL hash. */}
      <button
        type="button"
        onClick={() => mainRef.current?.focus()}
        className="absolute left-2 top-2 z-50 -translate-y-20 rounded bg-gold px-3 py-2 text-midnight focus:translate-y-0"
      >
        Skip to main content
      </button>
      <Snowfall />
      {/* Landing page uses its own large cards for navigation; inner pages keep the top nav. */}
      {!isHome && <Nav />}
      <main ref={mainRef} id="main" tabIndex={-1} className="relative z-10 outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:slug" element={<TraditionPage />} />
        </Routes>
      </main>
      <MusicPlayer />
    </>
  )
}
