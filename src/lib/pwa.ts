import { useCallback, useEffect, useState } from 'react'
import { useApp } from './app'

interface InstallPrompt extends Event {
  prompt: () => Promise<void>
}

export function useServiceWorker() {
  useEffect(() => {
    if (import.meta.env.PROD && 'serviceWorker' in navigator)
      navigator.serviceWorker
        .register('/sw.js')
        .then(() => navigator.serviceWorker.ready)
        .then((registration) => {
          // The first visit loads before the worker takes over, so hand it the files already on the page.
          const files = performance
            .getEntriesByType('resource')
            .map((entry) => new URL(entry.name))
            .filter((url) => url.origin === location.origin && /^\/(assets|brand|cast)\//.test(url.pathname))
            .map((url) => url.pathname)
          registration.active?.postMessage({ type: 'cache', files })
        })
        .catch((error) => console.error('service worker', error))
  }, [])
}

export function useInstall() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null)
  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault()
      setPrompt(event as InstallPrompt)
    }
    const onInstalled = () => setPrompt(null)
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])
  return prompt
    ? async () => {
        await prompt.prompt()
        setPrompt(null)
      }
    : null
}

export type PushStatus = 'checking' | 'off' | 'on' | 'blocked' | 'needs-install' | 'unsupported' | 'unavailable'

export function usePush() {
  const { campaign, loaded, toast } = useApp()
  const [status, setStatus] = useState<PushStatus>('checking')
  const [busy, setBusy] = useState(false)
  const key = campaign.pushPublicKey

  useEffect(() => {
    if (!loaded) return
    let cancelled = false
    const check = async (): Promise<PushStatus> => {
      if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
        // iPhone and iPad only offer web push once the site is on the Home Screen.
        const ios = /iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
        return ios && !matchMedia('(display-mode: standalone)').matches ? 'needs-install' : 'unsupported'
      }
      if (!key) return 'unavailable'
      if (Notification.permission === 'denied') return 'blocked'
      const registration = await navigator.serviceWorker.getRegistration()
      return (await registration?.pushManager.getSubscription()) ? 'on' : 'off'
    }
    check().then(
      (next) => !cancelled && setStatus(next),
      () => !cancelled && setStatus('unsupported'),
    )
    return () => {
      cancelled = true
    }
  }, [key, loaded])

  const turnOn = useCallback(async () => {
    if (!key) return
    setBusy(true)
    let subscription: PushSubscription | null = null
    try {
      const permission = await Notification.requestPermission()
      if (permission !== 'granted') {
        setStatus(permission === 'denied' ? 'blocked' : 'off')
        return
      }
      const registration = await navigator.serviceWorker.ready
      subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key })
      const response = await fetch('/api/push/subscribe', { method: 'POST', body: JSON.stringify(subscription) })
      if (!response.ok) throw new Error(String(response.status))
      setStatus('on')
      toast('Notifications are on.')
    } catch (error) {
      console.error('push', error)
      await subscription?.unsubscribe().catch(() => undefined)
      toast('Notifications could not be switched on. Try again in a minute.')
    } finally {
      setBusy(false)
    }
  }, [key, toast])

  const turnOff = useCallback(async () => {
    setBusy(true)
    try {
      const registration = await navigator.serviceWorker.getRegistration()
      const subscription = await registration?.pushManager.getSubscription()
      if (subscription) {
        await subscription.unsubscribe()
        // A subscription left on the server is removed the next time a message is sent.
        await fetch('/api/push/subscribe', { method: 'DELETE', body: JSON.stringify({ endpoint: subscription.endpoint }) }).catch(
          () => undefined,
        )
      }
      setStatus('off')
      toast('Notifications are off.')
    } catch {
      toast('Notifications could not be switched off. Try again in a minute.')
    } finally {
      setBusy(false)
    }
  }, [toast])

  return { status, busy, turnOn, turnOff }
}
