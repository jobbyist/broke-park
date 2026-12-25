import { merch } from '~/content/site'
import { useApp } from '~/lib/app'
import { Garment } from './Scenery'

export function MerchSection() {
  const { local } = useApp()
  return (
    <section id="merch" className="merch" aria-labelledby="merch-title">
      <div className="wrap">
        <h2 id="merch-title">Look rich. Stay broke.</h2>
        <p className="lead">Merchandise is on its way. These are early samples, so you do not get to see them properly yet.</p>
        <ul className="merch-grid">
          {merch.map((item) => {
            const localPrice = local(item.usd)
            return (
              <li key={item.id}>
                <div className="merch-art">
                  <Garment id={item.id} />
                  <span>Coming soon</span>
                </div>
                <h3>{item.name}</h3>
                <p>
                  ${item.usd} {localPrice && <span>about {localPrice}</span>}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
