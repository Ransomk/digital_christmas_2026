import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { traditions } from '../data/traditions'

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="font-display text-5xl text-gold md:text-7xl"
      >
        Merry Christmas! 🎄
      </motion.h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-snow/90">
        Step into a world of twinkling lights, timeless traditions, joyful melodies, and magical Christmas stories.
      </p>
      <p className="mt-2 italic text-snow/70">Every Christmas tradition has a story. Let&apos;s discover them together!</p>

      <ul className="mt-12 flex flex-wrap justify-center gap-4">
        {traditions.map((t) => (
          <li key={t.slug} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)]">
            <Link
              to={`/${t.slug}`}
              className="block h-full rounded-xl border border-gold/30 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-gold"
            >
              <div className="text-4xl" aria-hidden="true">{t.emoji}</div>
              <h2 className="mt-2 font-display text-xl text-gold">{t.title}</h2>
              <p className="text-sm text-snow/70">{t.tagline}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
