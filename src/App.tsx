import { Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Snowfall from './components/Snowfall'
import MusicPlayer from './components/MusicPlayer'
import Home from './pages/Home'
import TraditionPage from './pages/TraditionPage'

export default function App() {
  const isHome = useLocation().pathname === '/'
  return (
    <>
      <Snowfall />
      {/* Landing page uses its own large cards for navigation; inner pages keep the top nav. */}
      {!isHome && <Nav />}
      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:slug" element={<TraditionPage />} />
        </Routes>
      </main>
      <MusicPlayer />
    </>
  )
}
