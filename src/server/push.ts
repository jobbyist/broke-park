import { sendNotification } from 'web-push'
import { pushConfig } from './config'
import { deleteSubscription, listSubscriptions, type PushRow } from './store'

/** Only real browser push services, so a forged subscription cannot make the server call other hosts. */
const HOSTS = [/^fcm\.googleapis\.com$/, /\.push\.services\.mozilla\.com$/, /\.push\.apple\.com$/, /\.notify\.windows\.com$/]

export function parseSubscription(value: unknown): PushRow | null {
  const input = value as { endpoint?: unknown; keys?: { p256dh?: unknown; auth?: unknown } } | null
  const { endpoint, keys } = input ?? {}
  if (typeof endpoint !== 'string' || endpoint.length > 1000) return null
  if (typeof keys?.p256dh !== 'string' || typeof keys.auth !== 'string') return null
  if (!/^[\w-]{80,100}=*$/.test(keys.p256dh) || !/^[\w-]{16,32}=*$/.test(keys.auth)) return null
  try {
    const url = new URL(endpoint)
    if (url.protocol !== 'https:' || url.port || !HOSTS.some((host) => host.test(url.hostname))) return null
  } catch {
    return null
  }
  return { endpoint, p256dh: keys.p256dh, auth: keys.auth }
}

export async function broadcast(message: { title: string; body: string; url: string }) {
  const config = pushConfig()
  if (!config) throw new Error('Push is not configured')
  const options = { vapidDetails: config, TTL: 86_400, timeout: 10_000 }
  const result = { sent: 0, removed: 0, failed: 0 }
  const expired: string[] = []
  const page = 200
  for (let offset = 0; ; offset += page) {
    const rows = await listSubscriptions(offset, page)
    await Promise.all(
      rows.map(async ({ endpoint, p256dh, auth }) => {
        try {
          await sendNotification({ endpoint, keys: { p256dh, auth } }, JSON.stringify(message), options)
          result.sent++
        } catch (error) {
          const status = (error as { statusCode?: number }).statusCode
          if (status === 404 || status === 410) expired.push(endpoint)
          else result.failed++
        }
      }),
    )
    if (rows.length < page) break
  }
  // Removed after the loop so that deleting does not shift the pages being read.
  for (const endpoint of expired) {
    await deleteSubscription(endpoint)
    result.removed++
  }
  return result
}
