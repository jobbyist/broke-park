import { PRODUCT, paypalConfig } from './config'
import type { Preorder } from './store'

interface Capture {
  id: string
  status: string
  custom_id?: string
  amount?: { currency_code: string; value: string }
}

interface Order {
  id: string
  status: string
  payer?: { email_address?: string }
  purchase_units?: { payments?: { captures?: Capture[] } }[]
}

export class PayPalError extends Error {
  constructor(
    readonly status: number,
    readonly issue: string,
  ) {
    super(`PayPal replied ${status} ${issue}`)
  }
}

let token: { value: string; expires: number; clientId: string } | null = null

async function accessToken() {
  const config = paypalConfig()
  if (!config) throw new Error('PayPal is not configured')
  if (token && token.clientId === config.clientId && token.expires > Date.now()) return token.value
  const response = await fetch(`${config.base}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      authorization: `Basic ${Buffer.from(`${config.clientId}:${config.secret}`).toString('base64')}`,
      'content-type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
    signal: AbortSignal.timeout(10_000),
  })
  if (!response.ok) throw new PayPalError(response.status, 'AUTH')
  const body = (await response.json()) as { access_token: string; expires_in: number }
  token = { value: body.access_token, expires: Date.now() + (body.expires_in - 60) * 1000, clientId: config.clientId }
  return token.value
}

async function call<T>(path: string, body?: unknown, requestId?: string): Promise<T> {
  const response = await fetch(`${paypalConfig()!.base}${path}`, {
    method: body === undefined ? 'GET' : 'POST',
    headers: {
      authorization: `Bearer ${await accessToken()}`,
      'content-type': 'application/json',
      ...(requestId ? { 'paypal-request-id': requestId } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(20_000),
  })
  const data = (await response.json().catch(() => ({}))) as T & { details?: { issue?: string }[]; name?: string }
  if (!response.ok) throw new PayPalError(response.status, data.details?.[0]?.issue ?? data.name ?? 'UNKNOWN')
  return data
}

/** The price is fixed here. Nothing the browser sends can change it. */
export const createOrder = () =>
  call<Order>(
    '/v2/checkout/orders',
    {
      intent: 'CAPTURE',
      purchase_units: [
        {
          custom_id: PRODUCT.id,
          description: PRODUCT.name,
          amount: { currency_code: 'USD', value: PRODUCT.usd },
        },
      ],
      payment_source: {
        paypal: { experience_context: { brand_name: 'BROKE PARK', shipping_preference: 'NO_SHIPPING', user_action: 'PAY_NOW' } },
      },
    },
    crypto.randomUUID(),
  )

export const isOrderId = (value: unknown): value is string => typeof value === 'string' && /^[A-Z0-9]{10,24}$/.test(value)

/** Captures the payment. Safe to repeat: an order that was already captured is read back instead. */
export async function captureOrder(orderId: string): Promise<Order> {
  try {
    return await call<Order>(`/v2/checkout/orders/${orderId}/capture`, {}, `capture-${orderId}`)
  } catch (error) {
    if (error instanceof PayPalError && error.issue === 'ORDER_ALREADY_CAPTURED')
      return call<Order>(`/v2/checkout/orders/${orderId}`)
    throw error
  }
}

/** Turns a captured order into the row we keep, or null when it is not a valid payment for this product. */
export function toPreorder(order: Order): Preorder | null {
  const capture = order.purchase_units?.[0]?.payments?.captures?.[0]
  if (!capture || capture.custom_id !== PRODUCT.id) return null
  if (capture.amount?.currency_code !== 'USD' || Number(capture.amount.value) !== Number(PRODUCT.usd)) return null
  const status = { COMPLETED: 'completed', PENDING: 'pending', REFUNDED: 'refunded' }[capture.status] as
    Preorder['status'] | undefined
  if (!status) return null
  return {
    order_id: order.id,
    capture_id: capture.id,
    payer_email: (order.payer?.email_address ?? '').toLowerCase(),
    amount_usd: Number(capture.amount.value),
    status,
  }
}

export const readOrder = (orderId: string) => call<Order>(`/v2/checkout/orders/${orderId}`)

export async function verifyWebhook(headers: Headers, event: unknown): Promise<boolean> {
  const webhookId = paypalConfig()?.webhookId
  if (!webhookId) return false
  const result = await call<{ verification_status: string }>('/v1/notifications/verify-webhook-signature', {
    auth_algo: headers.get('paypal-auth-algo'),
    cert_url: headers.get('paypal-cert-url'),
    transmission_id: headers.get('paypal-transmission-id'),
    transmission_sig: headers.get('paypal-transmission-sig'),
    transmission_time: headers.get('paypal-transmission-time'),
    webhook_id: webhookId,
    webhook_event: event,
  })
  return result.verification_status === 'SUCCESS'
}
