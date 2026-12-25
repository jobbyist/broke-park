import { useState } from 'react'
import { places, type PlaceId } from '~/content/site'
import { Building } from './Scenery'

export function WorldSection() {
  const [active, setActive] = useState<PlaceId>('spaza')
  const place = places.find((p) => p.id === active)!
  return (
    <section id="neighbourhood" className="world" aria-labelledby="world-title">
      <div className="wrap">
        <h2 id="world-title">One road, two worlds</h2>
        <p className="lead">
          On the township side, people are trying to escape poverty. On the suburban side, people are desperately pretending they
          already have. Pick a place to look inside.
        </p>
      </div>
      <div className="row" role="group" aria-label="Places in Broke Park">
        {places.map((p) => (
          <button key={p.id} aria-pressed={p.id === active} onClick={() => setActive(p.id)}>
            <Building id={p.id} />
            <span>{p.name}</span>
          </button>
        ))}
      </div>
      <div className="wrap world-detail" aria-live="polite">
        <h3>{place.name}</h3>
        <p>{place.text}</p>
        <p className="regulars">Usually there: {place.regulars}.</p>
      </div>
    </section>
  )
}
