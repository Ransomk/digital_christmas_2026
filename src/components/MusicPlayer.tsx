import { useEffect, useRef, useState } from 'react'
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react'

/** Other components dispatch this on window when they start playing their own sound. */
export const PAUSE_EVENT = 'chronicles:pause-music'

const TRACK =`${import.meta.env.BASE_URL}audio/background.mp3`

/**
 * Floating player. Tries to start on load; if the browser blocks that, it starts on the
 * visitor's first click, tap or key press. Once the visitor uses the player's own
 * buttons, their choice (pause/mute) is respected.
 */
export default function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [failed, setFailed] = useState(false)

  const box = useRef<HTMLDivElement>(null)
  // Set once the visitor has pressed the player's own buttons; we then stop auto-starting.
  const userChose = useRef(false)

  useEffect(() => {
    const a = audio.current
    if (!a) return
    // Keep the gentle background level; carols/videos stay louder.
    a.volume = 0.4

    // Try to start on load. Browsers usually refuse until the visitor interacts.
    a.play().catch(() => {})

    // Fallback: start on the first click, tap or key press anywhere on the page.
    const start = (e: Event) => {
      if (userChose.current || box.current?.contains(e.target as Node)) return
      a.play().catch(() => {})
    }
    const events = ['pointerdown', 'keydown'] as const
    events.forEach((ev) => document.addEventListener(ev, start))
    const stop = () => events.forEach((ev) => document.removeEventListener(ev, start))
    a.addEventListener('playing', stop, { once: true })

    // A video or carol started: pause the background music and don't auto-restart it.
    const pauseForMedia = () => {
      userChose.current = true
      stop()
      a.pause()
    }
    window.addEventListener(PAUSE_EVENT, pauseForMedia)
    return () => {
      stop()
      window.removeEventListener(PAUSE_EVENT, pauseForMedia)
    }
  }, [])

  const toggle = () => {
    const a = audio.current
    if (!a) return
    userChose.current = true
    if (a.paused) {
      setFailed(false)
      a.play().catch(() => setFailed(true))
    } else {
      a.pause()
    }
  }

  const btn =
    'inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'

  return (
    <div
      ref={box}
      role="group"
      aria-label="Background music"
      className="fixed bottom-3 right-3 z-30 flex items-center gap-1 rounded-full bg-midnight/90 px-2 py-1 ring-1 ring-gold/50"
    >
      <audio
        ref={audio}
        src={TRACK}
        loop
        muted={muted}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <Music size={18} aria-hidden="true" className="ml-2 text-gold" />
      {!playing && !failed && (
        <span aria-hidden="true" className="text-xs text-gold">
          Play music
        </span>
      )}
      <button onClick={toggle} aria-label={playing ? 'Pause music' : 'Play music'} className={btn}>
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>
      <button
        onClick={() => setMuted(!muted)}
        aria-label={muted ? 'Unmute music' : 'Mute music'}
        aria-pressed={muted}
        className={btn}
      >
        {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
      </button>
      <span role="status" className="sr-only">
        {failed ? 'Music could not be played' : ''}
      </span>
      {failed && (
        <span aria-hidden="true" className="pr-2 text-xs text-snow/70">
          Music unavailable
        </span>
      )}
    </div>
  )
}
