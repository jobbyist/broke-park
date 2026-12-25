import type { CSSProperties } from 'react'
import { cast, type CastMember } from '~/content/cast'
import { useApp } from '~/lib/app'
import { VoiceButton } from './VoiceButton'

export function CastSection() {
  return (
    <section id="cast" className="cast" aria-labelledby="cast-title">
      <div className="wrap">
        <h2 id="cast-title">Meet the cast</h2>
        <p className="lead">Nobody here is completely innocent. Everybody here has a reason.</p>
        <p className="ai-note">Press play to hear them. These are sample AI voices.</p>
        <ul className="cast-grid">
          {cast.map((member) => (
            <CastCard key={member.id} member={member} />
          ))}
        </ul>
      </div>
    </section>
  )
}

function CastCard({ member }: { member: CastMember }) {
  const { open } = useApp()
  const show = () => open({ kind: 'cast', id: member.id })
  return (
    <li className="cast-card" style={{ '--light': member.tones[0], '--shade': member.tones[1] } as CSSProperties}>
      <div className="cast-art">
        <img
          src={member.art.card}
          srcSet={`${member.art.card} 400w, ${member.art.full} 796w`}
          sizes="(max-width: 960px) 46vw, 17vw"
          width={400}
          height={1000}
          alt=""
          loading="lazy"
        />
      </div>
      <div className="cast-text">
        <h3>
          <button className="cast-open" onClick={show}>
            {member.name}
          </button>
        </h3>
        <p className="cast-title">{member.title}</p>
        <p className="cast-role">
          {member.age}. {member.role}.
        </p>
        <p>{member.hook}</p>
      </div>
      <VoiceButton member={member} />
    </li>
  )
}
