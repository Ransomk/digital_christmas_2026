import { useRef, useState } from 'react'
import { Music, Pause, Volume2, VolumeX } from 'lucide-react'

// Drop a licensed instrumental into public/audio/ and update this path.
const TRACK = `${import.meta.env.BASE_URL}audio/background.mp3`

/** Floating player. Never autoplays; user-controlled play/pause and mute. */
export default function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)

  const toggle = () => {
    const a = audio.current!
    if (playing) {
      a.pause()
      setPlaying(false)
    } else {
      // Stays "paused" if the file is missing or the browser blocks playback.
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2 rounded-full bg-midnight/90 px-3 py-2 ring-1 ring-gold/50">
      <audio ref={audio} src={TRACK} loop muted={muted} preload="none" />
      <Music size={18} aria-hidden="true" className="text-gold" />
      <button onClick={toggle} aria-label={playing ? 'Pause music' : 'Play music'}>
        {playing ? <Pause size={18} /> : <Music size={18} />}
      </button>
      <button onClick={() => setMuted(!muted)} aria-label={muted ? 'Unmute' : 'Mute'}>
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
    </div>
  )
}
