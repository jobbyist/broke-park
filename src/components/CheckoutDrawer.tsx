import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { scenes } from '~/content/site'
import { useApp } from '~/lib/app'
import { loadPayPal } from '~/lib/paypal'
import { Sheet } from './Sheet'
import { Slip } from './Slip'
import { PushToggle } from './UpdatesDrawer'

type Paid = { status: 'completed' | 'pending' | 'refunded'; orderId: string }

export function CheckoutDrawer() {
  const { drawer, campaign } = useApp()
  const scene = drawer?.kind === 'checkout' ? scenes.find((s) => s.id === drawer.sceneId) : undefined
  const [paid, setPaid] = useState<Paid | null>(null)
  const supporter = campaign.supporter || paid?.status === 'completed'
  const title = supporter
    ? 'Paid. She wrote it down.'
    : paid
      ? 'PayPal is still checking'
      : campaign.open
        ? 'Pre-order Season One'
        : 'Pre-orders open soon'

  return (
    <Sheet
      kind="checkout"
      title={title}
      description="Pre-order Season One and unlock the extended scenes"
      className="sheet-checkout"
    >
      <div className="checkout">
        <Slip stamp={supporter ? 'Paid' : undefined} orderId={paid?.orderId} />
        <div className="checkout-main">
          {scene && (
            <p className="checkout-scene">
              <strong>{scene.title}</strong> {scene.teaser}
            </p>
          )}
          {supporter ? (
            <Thanks orderId={paid?.orderId} />
          ) : paid ? (
            <p>
              Your payment is pending, usually because of a bank transfer or a PayPal review. The scenes unlock when it clears.
              Keep this order number: {paid.orderId}.
            </p>
          ) : campaign.open ? (
            <Pay onPaid={setPaid} />
          ) : (
            <>
              <p>You cannot be charged yet. When pre-orders open, this is where you pay $9.99 with PayPal, once.</p>
              <PushToggle />
            </>
          )}
          {!supporter && campaign.open && <Restore />}
        </div>
      </div>
    </Sheet>
  )
}

function Thanks({ orderId }: { orderId?: string }) {
  return (
    <>
      <p>
        You are one of the people making Season One. The extended scenes are unlocked in this browser and open as they are
        finished.
      </p>
      {orderId && <p>On another device, unlock them with this order number and your PayPal email.</p>}
      <PushToggle />
    </>
  )
}

function Pay({ onPaid }: { onPaid: (paid: Paid) => void }) {
  const { campaign, refresh } = useApp()
  const [adult, setAdult] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'confirming' | 'failed'>('loading')
  const [attempt, setAttempt] = useState(0)
  const target = useRef<HTMLDivElement>(null)
  const clientId = campaign.paypalClientId

  useEffect(() => {
    if (!adult || !clientId) return
    let cancelled = false
    let buttons: { close: () => Promise<void> } | undefined
    setState('loading')
    loadPayPal(clientId)
      .then((paypal) => {
        if (cancelled || !target.current) return
        const instance = paypal.Buttons({
          style: { color: 'gold', shape: 'rect', height: 48 },
          createOrder: async () => {
            setMessage(null)
            const response = await fetch('/api/orders', { method: 'POST', body: JSON.stringify({ adult: true }) })
            const body = (await response.json()) as { id?: string; error?: string }
            if (!body.id) {
              setMessage(body.error ?? 'PayPal did not answer. You have not been charged.')
              throw new Error('order not created')
            }
            return body.id
          },
          onApprove: async ({ orderID }, actions) => {
            setState('confirming')
            const response = await fetch(`/api/orders/${orderID}/capture`, { method: 'POST' }).catch(() => null)
            const body = (await response?.json().catch(() => null)) as (Paid & { error?: string; retry?: boolean }) | null
            if (response?.ok && body) {
              onPaid(body)
              void refresh()
              return
            }
            setState('ready')
            setMessage(body?.error ?? 'We could not confirm the payment. Check your PayPal activity before you try again.')
            if (body?.retry) actions.restart()
          },
          onCancel: () => setMessage('Payment cancelled. You have not been charged.'),
          onError: (error) => {
            console.error('paypal', error)
            setMessage(
              (current) =>
                current ?? 'PayPal stopped before the payment finished. Check your PayPal activity before you try again.',
            )
          },
        })
        buttons = instance
        return instance.render(target.current).then(() => !cancelled && setState('ready'))
      })
      .catch(() => !cancelled && setState('failed'))
    return () => {
      cancelled = true
      void buttons?.close().catch(() => undefined)
    }
  }, [adult, clientId, attempt, onPaid, refresh])

  return (
    <div className="pay">
      <label className="check">
        <input type="checkbox" checked={adult} onChange={(event) => setAdult(event.target.checked)} />
        <span>I am 18 or older. I understand this is a pre-order and the season is still in production.</span>
      </label>
      {!adult && <p className="hint">Tick the box to see the PayPal button.</p>}
      <div ref={target} hidden={!adult || state === 'confirming'} data-vaul-no-drag />
      {adult && state === 'loading' && <p className="hint">Loading PayPal.</p>}
      {state === 'confirming' && <p className="hint">Confirming your payment. Keep this open.</p>}
      {adult && state === 'failed' && (
        <p className="hint">
          PayPal did not load. An ad blocker can cause this.{' '}
          <button className="link" onClick={() => setAttempt(attempt + 1)}>
            Try again
          </button>
        </p>
      )}
      {message && (
        <p className="message" role="alert">
          {message}
        </p>
      )}
    </div>
  )
}

function Restore() {
  const { refresh, toast } = useApp()
  const id = useId()
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setBusy(true)
    setError(null)
    try {
      const response = await fetch('/api/orders/restore', { method: 'POST', body: JSON.stringify(Object.fromEntries(form)) })
      if (!response.ok) return setError(((await response.json()) as { error: string }).error)
      await refresh()
      toast('Extended scenes unlocked.')
    } catch {
      setError('No connection. Try again in a minute.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <details className="restore">
      <summary>I already pre-ordered</summary>
      <form onSubmit={submit}>
        <label htmlFor={`${id}o`}>Order number</label>
        <input id={`${id}o`} name="orderId" required autoComplete="off" autoCapitalize="characters" />
        <label htmlFor={`${id}e`}>PayPal email</label>
        <input id={`${id}e`} name="email" type="email" required autoComplete="email" />
        {error && (
          <p className="message" role="alert">
            {error}
          </p>
        )}
        <button className="button small dark" disabled={busy}>
          Unlock my scenes
        </button>
      </form>
    </details>
  )
}
