import { AppProvider, useApp, type Campaign } from '~/lib/app'
import { AudioProvider } from '~/lib/audio'
import { useServiceWorker } from '~/lib/pwa'
import { CastSection } from './CastSection'
import { CheckoutDrawer } from './CheckoutDrawer'
import { CastDrawer } from './CastDrawer'
import { Footer } from './Footer'
import { Header } from './Header'
import { Hero } from './Hero'
import { MerchSection } from './MerchSection'
import { PreorderSection } from './PreorderSection'
import { TrailerDrawer } from './TrailerDrawer'
import { UpdatesDrawer } from './UpdatesDrawer'
import { WorldSection } from './WorldSection'

export function HomePage({ initial }: { initial?: Partial<Campaign> }) {
  return (
    <AppProvider initial={initial}>
      <Page />
    </AppProvider>
  )
}

function Page() {
  const { toast, toastText } = useApp()
  useServiceWorker()
  return (
    <AudioProvider onError={toast}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <PreorderSection />
        <CastSection />
        <WorldSection />
        <MerchSection />
      </main>
      <Footer />
      <TrailerDrawer />
      <CheckoutDrawer />
      <CastDrawer />
      <UpdatesDrawer />
      <div className="toast" role="status" data-show={toastText ? '' : undefined}>
        {toastText}
      </div>
    </AudioProvider>
  )
}
