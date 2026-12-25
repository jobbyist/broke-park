import type { CSSProperties } from 'react'
import type { CastMember } from '~/content/cast'
import { useApp } from '~/lib/app'
import { useAudio } from '~/lib/audio'

/** Bar heights that differ per character but never change between visits. */
function bars(id: string, count = 28) {
  let seed = [...id].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7)
  return Array.from({ length: count }, (_, i) => {
    seed = (seed * 1103515245 + 12345) >>> 0
    return 0.25 + 0.75 * ((seed >>> 16) / 65536) * Math.sin(((i + 1) / (count + 1)) * Math.PI) ** 0.5
  })
}

export function VoiceButton({ member }: { member: CastMember }) {
  const { open } = useApp()
  const { playing, progress, current, toggle } = useAudio()
  const { voice, id, name } = member
  const active = playing === id
  const done = current === id ? progress : 0

  return (
    <button
      className="voice"
      data-playing={active ? '' : undefined}
      data-waiting={voice ? undefined : ''}
      aria-label={voice ? `${active ? 'Pause' : 'Play'} ${name}’s voice` : `${name}’s voice clip is not ready yet. Open profile`}
      onClick={() => (voice ? toggle(id, voice.src) : open({ kind: 'cast', id }))}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {active ? <path d="M6 5h4v14H6zM14 5h4v14h-4z" /> : <path d="M7 4l13 8-13 8z" />}
      </svg>
      {voice ? (
        <span className="wave" aria-hidden="true">
          {bars(id).map((height, i, all) => (
            <i key={i} data-done={i / all.length < done ? '' : undefined} style={{ '--h': height, '--i': i } as CSSProperties} />
          ))}
        </span>
      ) : (
        <span>Voice clip coming</span>
      )}
    </button>
  )
}
