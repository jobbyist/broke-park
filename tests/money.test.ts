import { beforeEach, describe, expect, it, vi } from 'vitest'
import { convert, currencyForCountry, formatMoney, guessCountry } from '~/lib/currency'
import { PRODUCT, preordersOpen } from '~/server/config'
import { isOrderId, toPreorder } from '~/server/paypal'
import { parseSubscription } from '~/server/push'
import { supporterCookie, supporterOrder } from '~/server/session'

const order = (capture: object = {}) => ({
  id: 'ORDER1234567890AB',
  status: 'COMPLETED',
  payer: { email_address: 'Fan@Example.com' },
  purchase_units: [
    {
      payments: {
        captures: [
          { id: 'CAP1', status: 'COMPLETED', custom_id: PRODUCT.id, amount: { currency_code: 'USD', value: '9.99' }, ...capture },
        ],
      },
    },
  ],
})

describe('toPreorder', () => {
  it('accepts a completed $9.99 payment and normalises the email', () => {
    expect(toPreorder(order())).toMatchObject({ status: 'completed', payer_email: 'fan@example.com', amount_usd: 9.99 })
  })
  it('keeps pending payments pending', () => {
    expect(toPreorder(order({ status: 'PENDING' }))?.status).toBe('pending')
  })
  it.each([
    ['a different amount', { amount: { currency_code: 'USD', value: '0.01' } }],
    ['a different currency', { amount: { currency_code: 'JPY', value: '9.99' } }],
    ['another product on the same account', { custom_id: 'something-else' }],
    ['a declined payment', { status: 'DECLINED' }],
  ])('rejects %s', (_, capture) => {
    expect(toPreorder(order(capture))).toBeNull()
  })
  it('rejects an order that was never captured', () => {
    expect(toPreorder({ id: 'X', status: 'APPROVED' })).toBeNull()
  })
})

describe('order numbers', () => {
  it('cannot carry a path', () => {
    expect(isOrderId('5O190127TN364715T')).toBe(true)
    expect(isOrderId('../v1/payments')).toBe(false)
    expect(isOrderId(undefined)).toBe(false)
  })
})

describe('preordersOpen', () => {
  beforeEach(() => vi.unstubAllEnvs())
  const all = {
    PREORDERS_OPEN: 'true',
    PAYPAL_CLIENT_ID: 'a',
    PAYPAL_CLIENT_SECRET: 'b',
    SUPABASE_URL: 'https://db.example',
    SUPABASE_SERVICE_ROLE_KEY: 'c',
    SESSION_SECRET: 'x'.repeat(32),
  }
  it('opens only with every requirement in place', () => {
    for (const [key, value] of Object.entries(all)) vi.stubEnv(key, value)
    expect(preordersOpen()).toBe(true)
  })
  it.each(Object.keys(all))('stays closed without %s', (missing) => {
    for (const [key, value] of Object.entries(all)) vi.stubEnv(key, key === missing ? '' : value)
    expect(preordersOpen()).toBe(false)
  })
})

describe('supporter cookie', () => {
  beforeEach(() => vi.stubEnv('SESSION_SECRET', 's'.repeat(40)))
  const request = (cookie: string) => new Request('https://x.example', { headers: { cookie } })
  it('round trips', () => {
    const pair = supporterCookie('ORDER1234567890AB').split(';')[0]!
    expect(supporterOrder(request(`a=b; ${pair}`))).toBe('ORDER1234567890AB')
  })
  it('rejects a changed order number', () => {
    const signature = supporterCookie('ORDER1234567890AB').split(';')[0]!.split('.')[1]
    expect(supporterOrder(request(`bp_supporter=ORDEROTHER.${signature}`))).toBeNull()
  })
})

describe('push subscriptions', () => {
  const keys = { p256dh: 'B'.repeat(87), auth: 'a'.repeat(22) }
  it('accepts real push services only', () => {
    expect(parseSubscription({ endpoint: 'https://fcm.googleapis.com/fcm/send/abc', keys })).not.toBeNull()
    expect(parseSubscription({ endpoint: 'https://web.push.apple.com/abc', keys })).not.toBeNull()
    expect(parseSubscription({ endpoint: 'https://169.254.169.254/latest', keys })).toBeNull()
    expect(parseSubscription({ endpoint: 'https://fcm.googleapis.com.evil.example/x', keys })).toBeNull()
    expect(parseSubscription(null)).toBeNull()
  })
})

describe('currency', () => {
  it('maps countries, with dollars as the fallback', () => {
    expect(currencyForCountry('ZA')).toBe('ZAR')
    expect(currencyForCountry('sn')).toBe('XOF')
    expect(currencyForCountry(null)).toBe('USD')
  })
  it('guesses from the time zone before the language', () => {
    expect(guessCountry('Africa/Johannesburg', ['en-US'])).toBe('ZA')
    expect(guessCountry('Asia/Tokyo', ['ja-JP'])).toBe('JP')
    expect(guessCountry('Etc/UTC', ['en'])).toBeNull()
  })
  it('shows nothing rather than a wrong price', () => {
    expect(convert(9.99, 'ZAR', { ZAR: 18 })).toBeCloseTo(179.82)
    expect(convert(9.99, 'ZAR', null)).toBeNull()
    expect(convert(9.99, 'USD', { USD: 1 })).toBeNull()
  })
  it('formats large amounts without cents', () => {
    expect(formatMoney(15000.4, 'NGN')).toBe('₦15,000')
  })
})
