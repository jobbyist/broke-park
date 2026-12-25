import type { CSSProperties } from 'react'
import { scenes } from '~/content/site'
import { useApp } from '~/lib/app'
import { formatMoney } from '~/lib/currency'
import { Lock, Taxi } from './Scenery'
import { Slip } from './Slip'

export function PreorderSection() {
  const { open, campaign } = useApp()
  return (
    <section id="preorder" className="preorder" aria-labelledby="preorder-title">
      <div className="wrap preorder-top">
        <div className="preorder-copy">
          <h2 id="preorder-title">$9.99 gets Season One made</h2>
          <p className="lead">
            There is no studio behind this. Pre-orders pay for the production of Season One: ten episodes, fifteen minutes each,
            one continuous story.
          </p>
          <p>
            Your pre-order also unlocks the extended scenes, the longer and less polite cuts that do not fit into an episode. You
            pay once. It is not a subscription.
          </p>
          <button className="button dark" onClick={() => open({ kind: 'checkout' })}>
            {campaign.supporter ? 'See my pre-order' : 'Pre-order for $9.99'}
          </button>
        </div>
        <Slip />
      </div>
      <Road />
      <div className="wrap">
        <h3 className="scenes-title">Extended scenes</h3>
        <p className="scenes-intro">
          {campaign.supporter
            ? 'Yours. Each shutter goes up as the scene is finished.'
            : 'Shut until you pre-order. Each one opens as the scene is finished.'}
        </p>
        <ul className="scenes">
          {scenes.map((scene) => (
            <li key={scene.id}>
              <button
                className="scene"
                data-open={campaign.supporter ? '' : undefined}
                style={{ '--tone': scene.tone } as CSSProperties}
                onClick={() => open({ kind: 'checkout', sceneId: scene.id })}
              >
                <span className="scene-window">
                  <span className="scene-figure">
                    {scene.cast.map((id) => (
                      <img key={id} src={`/cast/${id}.webp`} width={814} height={900} alt="" loading="lazy" />
                    ))}
                  </span>
                  <span className="shutter">
                    <span className="shutter-title">{scene.title}</span>
                    <span className="shutter-bar">
                      {campaign.supporter ? <span className="shutter-tag">In production</span> : <Lock />}
                    </span>
                  </span>
                </span>
                <span className="scene-text">
                  <span className="scene-episode">{scene.episode}</span>
                  <span>{scene.teaser}</span>
                  {!campaign.supporter && <span className="visually-hidden">Locked. Opens the pre-order.</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Funding progress: a taxi on the road out of Broke Park. Shows only real figures. */
function Road() {
  const { campaign, loaded } = useApp()
  const { goal, raised, supporters } = campaign
  const share = goal && raised !== null ? Math.min(raised / goal, 1) : 0
  const people =
    supporters === null ? null : `${supporters.toLocaleString('en')} ${supporters === 1 ? 'supporter' : 'supporters'}`
  return (
    <div className="road-band">
      <div className="wrap">
        <div className="road-figures">
          <p>
            <strong>{people ?? 'Nobody has paid yet'}</strong>
            <span>
              {raised !== null
                ? `${formatMoney(raised, 'USD')} raised`
                : loaded
                  ? 'The count starts when pre-orders open.'
                  : 'Checking the book.'}
            </span>
          </p>
          <p>
            <strong>{goal ? formatMoney(goal, 'USD') : 'Goal to be announced'}</strong>
            <span>{goal ? 'makes Season One' : 'Mama Thandi is still counting.'}</span>
          </p>
        </div>
        <div
          className="road"
          role="progressbar"
          aria-label="Season One funding"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(share * 100)}
          aria-valuetext={goal && raised !== null ? `${Math.round(share * 100)} percent funded` : 'Not started'}
          style={{ '--share': share } as CSSProperties}
        >
          <Taxi className="road-taxi" />
        </div>
        <div className="road-ends" aria-hidden="true">
          <span>Broke Park</span>
          <span>Out</span>
        </div>
      </div>
    </div>
  )
}
