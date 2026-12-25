/** Daily exchange rates from ExchangeRate-API's open endpoint, kept in memory until the next published update. */
export interface Rates {
  rates: Record<string, number>
  updated: string
}

let cache: { value: Rates; until: number } | null = null

export async function usdRates(): Promise<Rates | null> {
  if (cache && cache.until > Date.now()) return cache.value
  try {
    const response = await fetch('https://open.er-api.com/v6/latest/USD', { signal: AbortSignal.timeout(6000) })
    const body = (await response.json()) as {
      result: string
      rates: Record<string, number>
      time_last_update_unix: number
      time_next_update_unix: number
    }
    if (body.result !== 'success') throw new Error('Rates unavailable')
    const value = { rates: body.rates, updated: new Date(body.time_last_update_unix * 1000).toISOString() }
    cache = { value, until: Math.max(body.time_next_update_unix * 1000, Date.now() + 600_000) }
    return value
  } catch (error) {
    console.error('exchange rates', error)
    if (cache) cache.until = Date.now() + 600_000
    return cache?.value ?? null
  }
}
