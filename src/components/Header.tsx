import { useEffect, useRef, useState } from 'react'
import { updates } from '~/content/site'
import { saved, useApp } from '~/lib/app'
import { supportedCurrencies } from '~/lib/currency'

const links = [
  ['#preorder', 'Extended scenes'],
  ['#cast', 'Cast'],
  ['#neighbourhood', 'Neighbourhood'],
  ['#merch', 'Merch'],
] as const

export function Header() {
  const { open, campaign, currency, setCurrency } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [unread, setUnread] = useState(false)
  const sentinel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setUnread(saved.get('bp-read') !== updates[0]?.id)
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry!.isIntersecting))
    observer.observe(sentinel.current!)
    return () => observer.disconnect()
  }, [])

  const rates = campaign.rates?.rates
  const choices = supportedCurrencies.filter((code) => code === 'USD' || code === currency || rates?.[code])

  return (
    <>
      <div ref={sentinel} className="header-sentinel" />
      <header className="header" data-scrolled={scrolled ? '' : undefined}>
        <a className="wordmark" href="#main" aria-label="BROKE PARK, back to top">
          <img src="/brand/logo-small.webp" width={280} height={175} alt="" />
        </a>
        <nav aria-label="Page sections">
          {links.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-tools">
          {rates && (
            <select aria-label="Show prices in" value={currency} onChange={(event) => setCurrency(event.target.value)}>
              {choices.map((code) => (
                <option key={code}>{code}</option>
              ))}
            </select>
          )}
          <button
            className="icon-button"
            aria-label={unread ? 'Updates, 1 or more unread' : 'Updates'}
            onClick={() => {
              if (updates[0]) saved.set('bp-read', updates[0].id)
              setUnread(false)
              open({ kind: 'updates' })
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 17h14l-2-3V10a5 5 0 00-10 0v4zM10 20h4" />
            </svg>
            {unread && <span className="dot" />}
          </button>
          <button className="button small header-buy" onClick={() => open({ kind: 'checkout' })}>
            {campaign.supporter ? 'My pre-order' : 'Pre-order'}
          </button>
        </div>
      </header>
    </>
  )
}
