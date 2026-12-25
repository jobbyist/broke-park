import { useEffect, useRef, type CSSProperties } from 'react'
import { castById, type CastMember } from '~/content/cast'
import { useApp } from '~/lib/app'
import { useAudio } from '~/lib/audio'
import { Sheet } from './Sheet'
import { VoiceButton } from './VoiceButton'

export function CastDrawer() {
  const { drawer } = useApp()
  const { stop } = useAudio()
  // Keep the last character on screen while the sheet slides away.
  const last = useRef<CastMember | undefined>(undefined)
  if (drawer?.kind === 'cast') last.current = castById(drawer.id)
  const member = last.current
  const isOpen = drawer?.kind === 'cast'

  const stopRef = useRef(stop)
  stopRef.current = stop
  useEffect(() => {
    if (!isOpen) return
    return () => stopRef.current()
  }, [isOpen])

  return (
    <Sheet
      kind="cast"
      title={member?.name ?? 'Cast'}
      description={member ? `${member.name}, ${member.title}` : ''}
      hideTitle
      className="sheet-cast"
    >
      {member && (
        <div className="spotlight" style={{ '--light': member.tones[0], '--shade': member.tones[1] } as CSSProperties}>
          <div className="spotlight-art">
            <img src={member.art.full} alt={`${member.name}, ${member.title}`} />
          </div>
          <div className="spotlight-text">
            <p className="spotlight-name" aria-hidden="true">
              {member.name}
            </p>
            <p className="cast-title">{member.title}</p>
            <p className="cast-role">
              {member.age}. {member.role}.
            </p>
            {member.voice ? (
              <>
                <blockquote>{member.voice.line}</blockquote>
                <VoiceButton member={member} />
                <p className="ai-note">Sample AI voice</p>
              </>
            ) : (
              <p className="pending">{member.name}’s voice clip is not ready yet.</p>
            )}
            <p>{member.bio}</p>
            <dl className="traits">
              <dt>The joke</dt>
              <dd>{member.comedy}</dd>
              <dt>The problem</dt>
              <dd>{member.flaw}</dd>
            </dl>
            <h3>Who they deal with</h3>
            <ul className="ties">
              {member.ties.map((tie) => (
                <li key={tie.who}>
                  <strong>{tie.who}</strong> {tie.what}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </Sheet>
  )
}
