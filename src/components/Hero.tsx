import { useApp } from '~/lib/app'
import { Sky, Street, Taxi } from './Scenery'

export function Hero() {
  const { open } = useApp()
  return (
    <section className="hero" aria-labelledby="title">
      <div className="hero-scene">
        <Sky />
        <h1 id="title" className="hero-title">
          <img src="/brand/logo.webp" width={1400} height={876} alt="BROKE PARK" fetchPriority="high" />
        </h1>
        <Street />
        <Taxi className="hero-taxi" />
        <div className="trio">
          <img src="/cast/skhathi.webp" width={814} height={900} alt="Skhathi, in a black hoodie, holding his camera strap" />
          <img src="/cast/malo.webp" width={814} height={900} alt="Malo, in a dark beanie and grey tracksuit top" />
          <img src="/cast/oga4.webp" width={814} height={900} alt="Oga4, in a green and white tracksuit, pointing at you" />
        </div>
      </div>
      <div className="hero-strip">
        <div className="hero-strip-inner">
          <div>
            <p className="tagline">Everybody wants out.</p>
            <p>
              A neighbourhood where everybody has a plan, everybody knows somebody and absolutely nobody has money. An 18+
              animated series from the East Rand.
            </p>
          </div>
          <div className="hero-actions">
            <button className="button" onClick={() => open({ kind: 'trailer' })}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4l13 8-13 8z" />
              </svg>
              Watch trailer
            </button>
            <button className="button ghost" onClick={() => open({ kind: 'checkout' })}>
              $9.99 Pre-Order &amp; Unlock Extended Scenes
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
