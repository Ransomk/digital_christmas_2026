import { useState } from 'react'
import YouTubeEmbed from './YouTubeEmbed'
import { PAUSE_EVENT } from './MusicPlayer'
import type { Tradition } from '../data/traditions'

type Carol = NonNullable<Tradition['carols']>[number]

/**
 * Carol playlist. Each carol plays a YouTube video if it has a videoId,
 * otherwise an audio file from public/audio/ if it has one, else a placeholder.
 */
export default function CarolPlaylist({ carols }: { carols: Carol[] }) {
  const [index, setIndex] = useState(0)
  // YouTubeEmbed is keyed by carol id below, so switching tracks resets to "Play video".
  const carol = carols[index]

  return (
    <div className="mt-3 grid gap-4 md:grid-cols-[14rem_1fr]">
      <ol className="space-y-2" aria-label="Carol playlist">
        {carols.map((c, i) => (
          <li key={c.id}>
            <button
              onClick={() => setIndex(i)}
              aria-current={i === index ? 'true' : undefined}
              className={`min-h-11 w-full rounded-lg border px-3 py-2 text-left text-sm ${
                i === index ? 'border-gold bg-white/10 text-gold' : 'border-gold/30 hover:border-gold'
              }`}
            >
              {i + 1}. {c.title}
            </button>
          </li>
        ))}
      </ol>

      <div>
        <h3 className="font-display text-xl text-gold">{carol.title}</h3>
        <p className="mt-1 text-sm text-snow/80">{carol.origin}</p>

        <div className="mt-4">
          {carol.videoId ? (
            <YouTubeEmbed key={carol.id} videoId={carol.videoId} title={carol.title} />
          ) : carol.audio ? (
            <audio key={carol.id} onPlay={() => window.dispatchEvent(new Event(PAUSE_EVENT))} controls preload="none" className="w-full" src={`${import.meta.env.BASE_URL}audio/${carol.audio}`} />
          ) : (
            <div className="flex aspect-video items-center justify-center rounded-xl border border-gold/30 bg-black/40 text-snow/60">
              Music coming soon
            </div>
          )}
        </div>

        {carol.lyrics && carol.lyrics.length > 0 && (
          <div className="mt-4">
            <h4 className="font-display text-lg text-gold">Lyrics</h4>
            <div className="mt-2 whitespace-pre-line italic">{carol.lyrics.join('\n')}</div>
          </div>
        )}
      </div>
    </div>
  )
}
