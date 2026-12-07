import { useState } from 'react'
import { Play } from 'lucide-react'
import { PAUSE_EVENT } from './MusicPlayer'

interface Props {
  /** YouTube video ID. Leave empty to show a "coming soon" placeholder. */
  videoId?: string
  title: string
  /** Use a portrait frame for YouTube Shorts. */
  vertical?: boolean
}

/**
 * Click-to-load YouTube embed. Nothing is requested from YouTube until the
 * visitor clicks, which keeps pages light and works if YouTube is blocked.
 */
export default function YouTubeEmbed({ videoId, title, vertical }: Props) {
  const [loaded, setLoaded] = useState(false)
  const shape = vertical ? 'mx-auto aspect-[9/16] w-full max-w-xs' : 'aspect-video w-full'
  const frame = `${shape} overflow-hidden rounded-xl border border-gold/30 bg-black/40`

  if (!videoId) {
    return (
      <div className={`${frame} flex items-center justify-center text-snow/60`}>
        Video coming soon
      </div>
    )
  }

  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`

  return (
    <div>
      <div className={frame}>
        {loaded ? (
          <iframe
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => {
              // The video starts playing straight away, so stop the background music.
              window.dispatchEvent(new Event(PAUSE_EVENT))
              setLoaded(true)
            }}
            aria-label={`Play video: ${title}`}
            className="flex h-full w-full items-center justify-center gap-2 text-gold hover:bg-white/5"
          >
            <Play aria-hidden="true" /> Play video
          </button>
        )}
      </div>
      <p className="mt-2 text-sm text-snow/60">
        Video not loading?{' '}
        <a className="text-gold underline" href={watchUrl} target="_blank" rel="noreferrer">
          Watch on YouTube
        </a>
      </p>
    </div>
  )
}
