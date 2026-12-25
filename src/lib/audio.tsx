import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

/** One shared audio element, so starting a voice always stops the previous one. */
interface AudioState {
  playing: string | null
  /** 0 to 1, for the clip that is playing or paused. */
  progress: number
  current: string | null
  toggle: (id: string, src: string) => void
  stop: () => void
}

const AudioContext = createContext<AudioState | null>(null)

export function AudioProvider({ children, onError }: { children: ReactNode; onError: (text: string) => void }) {
  const element = useRef<HTMLAudioElement | null>(null)
  const [current, setCurrent] = useState<string | null>(null)
  const [playing, setPlaying] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => () => element.current?.pause(), [])

  const value = useMemo<AudioState>(() => {
    const stop = () => element.current?.pause()
    return {
      playing,
      progress,
      current,
      stop,
      toggle: (id, src) => {
        const audio = (element.current ??= new Audio())
        if (current === id && !audio.paused) return audio.pause()
        if (current !== id) {
          audio.src = src
          setProgress(0)
          setCurrent(id)
        }
        audio.ontimeupdate = () => setProgress(audio.duration ? audio.currentTime / audio.duration : 0)
        audio.onplay = () => setPlaying(id)
        audio.onpause = () => setPlaying(null)
        audio.onended = () => {
          setPlaying(null)
          setProgress(0)
        }
        audio.play().catch((error: DOMException) => {
          // AbortError only means another clip was started first.
          if (error.name === 'AbortError') return
          setPlaying(null)
          onError('That voice clip did not load. Check your connection and try again.')
        })
      },
    }
  }, [current, playing, progress, onError])

  return <AudioContext value={value}>{children}</AudioContext>
}

export function useAudio() {
  const audio = useContext(AudioContext)
  if (!audio) throw new Error('useAudio must be used inside AudioProvider')
  return audio
}
