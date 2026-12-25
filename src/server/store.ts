import { databaseConfig } from './config'

/** Thin client for the Supabase REST API. Tables are in supabase/migrations. */
export interface Preorder {
  order_id: string
  capture_id: string
  payer_email: string
  amount_usd: number
  status: 'completed' | 'pending' | 'refunded'
}

export interface PushRow {
  endpoint: string
  p256dh: string
  auth: string
}

async function rest(path: string, init: RequestInit = {}, prefer = 'return=minimal') {
  const db = databaseConfig()
  if (!db) throw new Error('Database is not configured')
  const response = await fetch(`${db.url}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: db.key, authorization: `Bearer ${db.key}`, 'content-type': 'application/json', prefer },
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`Database replied ${response.status} for ${path.split('?')[0]}`)
  return response
}

const upsert = (table: string, key: string, row: object, resolution: 'merge' | 'ignore') =>
  rest(
    `${table}?on_conflict=${key}`,
    { method: 'POST', body: JSON.stringify(row) },
    `resolution=${resolution}-duplicates,return=minimal`,
  )

export const savePreorder = (row: Preorder) => upsert('preorders', 'order_id', row, 'merge')

export const setPreorderStatus = (captureId: string, status: Preorder['status']) =>
  rest(`preorders?capture_id=eq.${encodeURIComponent(captureId)}`, { method: 'PATCH', body: JSON.stringify({ status }) })

export async function findPreorder(orderId: string): Promise<Preorder | null> {
  const response = await rest(`preorders?order_id=eq.${encodeURIComponent(orderId)}&limit=1`)
  const rows = (await response.json()) as Preorder[]
  return rows[0] ?? null
}

export async function countSupporters(): Promise<number> {
  const response = await rest('preorders?status=eq.completed&select=order_id', { method: 'HEAD' }, 'count=exact')
  return Number(response.headers.get('content-range')?.split('/')[1] ?? 0)
}

export const saveSubscription = (row: PushRow) => upsert('push_subscriptions', 'endpoint', row, 'merge')

export const deleteSubscription = (endpoint: string) =>
  rest(`push_subscriptions?endpoint=eq.${encodeURIComponent(endpoint)}`, { method: 'DELETE' })

export async function listSubscriptions(offset: number, limit: number): Promise<PushRow[]> {
  const response = await rest(`push_subscriptions?select=endpoint,p256dh,auth&order=endpoint&offset=${offset}&limit=${limit}`)
  return (await response.json()) as PushRow[]
}
