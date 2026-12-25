/** All server configuration comes from environment variables. See .env.example. */
const read = (name: string) => process.env[name]?.trim() || null

export const PRODUCT = { id: 'broke-park-s1-preorder', usd: '9.99', name: 'BROKE PARK Season One pre-order' }

export const paypalConfig = () => {
  const clientId = read('PAYPAL_CLIENT_ID')
  const secret = read('PAYPAL_CLIENT_SECRET')
  if (!clientId || !secret) return null
  const live = read('PAYPAL_ENV') === 'live'
  return {
    clientId,
    secret,
    live,
    webhookId: read('PAYPAL_WEBHOOK_ID'),
    base: read('PAYPAL_API_BASE') ?? (live ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com'),
  }
}

export const databaseConfig = () => {
  const url = read('SUPABASE_URL')
  const key = read('SUPABASE_SERVICE_ROLE_KEY')
  return url && key ? { url: url.replace(/\/$/, ''), key } : null
}

export const pushConfig = () => {
  const publicKey = read('VAPID_PUBLIC_KEY')
  const privateKey = read('VAPID_PRIVATE_KEY')
  const subject = read('VAPID_SUBJECT')
  return publicKey && privateKey && subject ? { publicKey, privateKey, subject } : null
}

export const sessionSecret = () => {
  const secret = read('SESSION_SECRET')
  return secret && secret.length >= 32 ? secret : null
}

export const adminToken = () => {
  const token = read('ADMIN_TOKEN')
  return token && token.length >= 32 ? token : null
}

export const goalUsd = () => {
  const goal = Number(read('CAMPAIGN_GOAL_USD'))
  return Number.isFinite(goal) && goal > 0 ? goal : null
}

/** Money is only taken when it can be recorded, unlocked again later, and the owner has switched it on. */
export const preordersOpen = () =>
  read('PREORDERS_OPEN') === 'true' && !!paypalConfig() && !!databaseConfig() && !!sessionSecret()
