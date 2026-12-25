import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { convert, currencyForCountry, formatMoney, guessCountry } from './currency'

export interface Campaign {
  open: boolean
  paypalClientId: string | null
  pushPublicKey: string | null
  country: string | null
  rates: { rates: Record<string, number>; updated: string } | null
  goal: number | null
  supporters: number | null
  raised: number | null
  supporter: boolean
}

export type DrawerState =
  { kind: 'trailer' } | { kind: 'checkout'; sceneId?: string } | { kind: 'cast'; id: string } | { kind: 'updates' }

interface App {
  campaign: Campaign
  loaded: boolean
  refresh: () => Promise<void>
  drawer: DrawerState | null
  open: (drawer: DrawerState) => void
  /** Puts keyboard focus back on whatever opened the first sheet. */
  returnFocus: () => void
  close: () => void
  currency: string
  setCurrency: (currency: string) => void
  /** Local price for a dollar amount, or null when the visitor uses dollars or rates are unavailable. */
  local: (usd: number) => string | null
  toast: (text: string) => void
  toastText: string | null
}

const empty: Campaign = {
  open: false,
  paypalClientId: null,
  pushPublicKey: null,
  country: null,
  rates: null,
  goal: null,
  supporters: null,
  raised: null,
  supporter: false,
}

const AppContext = createContext<App | null>(null)

const saved = {
  get: (key: string) => {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  },
  set: (key: string, value: string) => {
    try {
      localStorage.setItem(key, value)
    } catch {
      // Private browsing: the choice lasts for this visit only.
    }
  },
}
export { saved }

export function AppProvider({ children, initial }: { children: ReactNode; initial?: Partial<Campaign> }) {
  const [campaign, setCampaign] = useState<Campaign>({ ...empty, ...initial })
  const [loaded, setLoaded] = useState(false)
  const [drawer, setDrawer] = useState<DrawerState | null>(null)
  const [currency, setCurrencyState] = useState('USD')
  const [toastText, setToast] = useState<string | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const refresh = useCallback(async () => {
    let country: string | null = null
    try {
      const response = await fetch('/api/campaign')
      if (!response.ok) throw new Error(String(response.status))
      const next = (await response.json()) as Campaign
      setCampaign(next)
      country = next.country
    } catch {
      // The page still works without live data: dollars only, pre-orders shown as closed.
    }
    const chosen = saved.get('bp-currency')
    country ??= guessCountry(Intl.DateTimeFormat().resolvedOptions().timeZone, navigator.languages)
    setCurrencyState(chosen ?? currencyForCountry(country))
    setLoaded(true)
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const toast = useCallback((text: string) => {
    clearTimeout(timer.current)
    setToast(text)
    timer.current = setTimeout(() => setToast(null), 6000)
  }, [])

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    const onMessage = (event: MessageEvent<{ type?: string; title?: string; body?: string }>) => {
      if (event.data?.type === 'push') toast(`${event.data.title}. ${event.data.body}`)
    }
    navigator.serviceWorker.addEventListener('message', onMessage)
    return () => navigator.serviceWorker.removeEventListener('message', onMessage)
  }, [toast])

  const value = useMemo<App>(
    () => ({
      campaign,
      loaded,
      refresh,
      drawer,
      open: (next) => {
        if (!drawer) opener.current = document.activeElement as HTMLElement | null
        setDrawer(next)
      },
      returnFocus: () => opener.current?.focus(),
      close: () => setDrawer(null),
      currency,
      setCurrency: (next) => {
        saved.set('bp-currency', next)
        setCurrencyState(next)
      },
      local: (usd) => {
        const amount = convert(usd, currency, campaign.rates?.rates ?? null)
        return amount === null ? null : formatMoney(amount, currency)
      },
      toast,
      toastText,
    }),
    [campaign, loaded, refresh, drawer, currency, toast, toastText],
  )

  return <AppContext value={value}>{children}</AppContext>
}

export function useApp() {
  const app = useContext(AppContext)
  if (!app) throw new Error('useApp must be used inside AppProvider')
  return app
}
