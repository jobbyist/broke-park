import { useEffect, useState } from 'react'
import { useApp } from '~/lib/app'

const text = 'BROKE PARK: Everybody wants out. An 18+ animated series from the East Rand.'

export function Footer() {
  const { open, toast, campaign } = useApp()
  const [url, setUrl] = useState('')
  useEffect(() => setUrl(location.origin + location.pathname), [])
  const query = (params: Record<string, string>) => new URLSearchParams(params).toString()

  const share = async () => {
    try {
      if (navigator.share) return await navigator.share({ title: 'BROKE PARK', text, url })
      await navigator.clipboard.writeText(url)
      toast('Link copied.')
    } catch (error) {
      if ((error as DOMException).name !== 'AbortError') toast('The link could not be copied. Copy it from the address bar.')
    }
  }

  return (
    <footer className="footer">
      <div className="wrap">
        <img className="footer-mark" src="/brand/logo.webp" width={1400} height={876} alt="BROKE PARK" loading="lazy" />
        <p className="lead">You know somebody who needs to see this.</p>
        <ul className="share">
          <li>
            <button className="button" onClick={share}>
              Share this page
            </button>
          </li>
          <li>
            <a href={`https://wa.me/?${query({ text: `${text} ${url}` })}`} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </li>
          <li>
            <a href={`https://x.com/intent/post?${query({ text, url })}`} target="_blank" rel="noreferrer">
              X
            </a>
          </li>
          <li>
            <a href={`https://www.facebook.com/sharer/sharer.php?${query({ u: url })}`} target="_blank" rel="noreferrer">
              Facebook
            </a>
          </li>
          <li>
            <button className="link" onClick={() => open({ kind: 'updates' })}>
              Get updates
            </button>
          </li>
        </ul>
        <p className="small-print">
          For viewers aged 18 and over. BROKE PARK is fiction; any neighbour you recognise is a coincidence.
          {campaign.rates && (
            <>
              {' '}
              Local prices are estimates. <a href="https://www.exchangerate-api.com">Rates By Exchange Rate API</a>
            </>
          )}
        </p>
      </div>
    </footer>
  )
}
