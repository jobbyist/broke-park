/* Service worker: offline page, cached assets, push notifications. */
const CACHE = 'broke-park-v1'
const SHELL = ['/', '/manifest.webmanifest', '/icons/icon-192.png']

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('message', (event) => {
  if (event.data?.type !== 'cache' || !Array.isArray(event.data.files)) return
  event.waitUntil(caches.open(CACHE).then((cache) => Promise.allSettled(event.data.files.map((file) => cache.add(file)))))
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return
  // Video and audio are streamed in ranges, which the cache cannot store.
  if (request.headers.has('range') || /^\/(video|audio)\//.test(url.pathname)) return

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok && url.pathname === '/') {
            const copy = response.clone()
            event.waitUntil(caches.open(CACHE).then((cache) => cache.put('/', copy)))
          }
          return response
        })
        .catch(() => caches.match('/')),
    )
    return
  }

  // Files under /assets/ have a hash in the name, so a cached copy never goes stale.
  // Other files are served from cache and refreshed in the background.
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(request)
      if (cached && url.pathname.startsWith('/assets/')) return cached
      const network = fetch(request).then((response) => {
        if (response.ok) cache.put(request, response.clone())
        return response
      })
      if (!cached) return network
      event.waitUntil(network.catch(() => undefined))
      return cached
    }),
  )
})

self.addEventListener('push', (event) => {
  let message = {}
  try {
    message = event.data ? event.data.json() : {}
  } catch {
    message = { body: event.data.text() }
  }
  const { title = 'BROKE PARK', body = 'Something is happening in the Park.', url = '/' } = message
  event.waitUntil(
    Promise.all([
      self.registration.showNotification(title, { body, icon: '/icons/icon-192.png', badge: '/icons/badge-96.png', data: { url } }),
      self.clients
        .matchAll({ type: 'window' })
        .then((clients) => clients.forEach((client) => client.postMessage({ type: 'push', title, body }))),
    ]),
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = new URL(event.notification.data?.url ?? '/', location.origin)
  if (url.origin !== location.origin) return
  event.waitUntil(
    self.clients.matchAll({ type: 'window' }).then(async (clients) => {
      const open = clients[0]
      if (!open) return self.clients.openWindow(url.href)
      await open.focus()
      return open.navigate(url.href)
    }),
  )
})
