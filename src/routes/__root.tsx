import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import appCss from '~/styles/app.css?url'

const title = 'BROKE PARK: Everybody wants out'
const description =
  'An original 18+ Afro-urban animated series set in the East Rand. Watch the trailer and pre-order Season One for $9.99.'
const siteUrl = import.meta.env.VITE_SITE_URL as string | undefined

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { title },
      { name: 'description', content: description },
      { name: 'theme-color', content: '#4b3f63' },
      { name: 'rating', content: 'mature' },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      ...(siteUrl ? [{ property: 'og:image', content: `${siteUrl}/og.jpg` }] : []),
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'manifest', href: '/manifest.webmanifest' },
      { rel: 'icon', href: '/icons/icon-32.png' },
      { rel: 'apple-touch-icon', href: '/icons/icon-180.png' },
    ],
  }),
  component: Root,
  notFoundComponent: () => (
    <main className="not-found">
      <h1>This road doesn't go anywhere</h1>
      <p>
        <a href="/">Go back to Broke Park</a>
      </p>
    </main>
  ),
})

function Root() {
  return (
    <html lang="en-ZA">
      <head>
        <HeadContent />
      </head>
      <body>
        <Outlet />
        <Scripts />
      </body>
    </html>
  )
}
