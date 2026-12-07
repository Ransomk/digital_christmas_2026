import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { traditions } from '../data/traditions'
import Village from '../components/Village'

export default function Home() {
  return (
    <>
      <Village />
      <div className="relative mx-auto max-w-6xl px-4 pb-40 pt-12 text-center sm:py-16 sm:pb-48">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-display text-4xl text-gold sm:text-5xl md:text-7xl"
        >
          Merry Christmas! <span aria-hidden="true">🎄</span>
        </motion.h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-snow/90">
          Step into a world of twinkling lights, timeless traditions, joyful melodies, and magical Christmas stories.
        </p>
        <p className="mt-2 italic text-snow/70">Every Christmas tradition has a story. Let&apos;s discover them together!</p>

        <ul className="mt-10 flex flex-wrap justify-center gap-4 sm:mt-12">
          {traditions.map((t, i) => (
            <motion.li
              key={t.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.15 }}
              className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)]"
            >
              <Link
                to={`/${t.slug}`}
                className="block h-full rounded-xl border border-gold/30 bg-black/30 p-6 transition hover:-translate-y-1 hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <div className="text-4xl" aria-hidden="true">{t.emoji}</div>
                <h2 className="mt-2 font-display text-xl text-gold">{t.title}</h2>
                <p className="text-sm text-snow/80">{t.tagline}</p>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </>
  )
}
