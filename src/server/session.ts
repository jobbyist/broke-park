import { createHmac, timingSafeEqual } from 'node:crypto'
import { sessionSecret } from './config'

/** A signed cookie that remembers which paid order unlocked this browser. */
const COOKIE = 'bp_supporter'
const sign = (value: string, secret: string) => createHmac('sha256', secret).update(value).digest('base64url')

export function safeEqual(a: string, b: string) {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  return left.length === right.length && timingSafeEqual(left, right)
}

export function supporterCookie(orderId: string) {
  const secret = sessionSecret()
  if (!secret) throw new Error('SESSION_SECRET is not configured')
  return `${COOKIE}=${orderId}.${sign(orderId, secret)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=63072000`
}

export function supporterOrder(request: Request): string | null {
  const secret = sessionSecret()
  const raw = request.headers.get('cookie')?.match(/(?:^|;\s*)bp_supporter=([^;]+)/)?.[1]
  if (!secret || !raw) return null
  const [orderId, signature] = raw.split('.')
  return orderId && signature && safeEqual(signature, sign(orderId, secret)) ? orderId : null
}
