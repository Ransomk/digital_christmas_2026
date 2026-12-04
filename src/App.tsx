import { Route, Routes } from 'react-router-dom'
import Nav from './components/Nav'
import Snowfall from './components/Snowfall'
import MusicPlayer from './components/MusicPlayer'
import Home from './pages/Home'
import TraditionPage from './pages/TraditionPage'

export default function App() {
  return (
    <>
      <Snowfall />
      <Nav />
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
