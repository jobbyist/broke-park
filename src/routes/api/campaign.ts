import { createFileRoute } from '@tanstack/react-router'
import { PRODUCT, databaseConfig, goalUsd, paypalConfig, preordersOpen, pushConfig } from '~/server/config'
import { json } from '~/server/http'
import { usdRates } from '~/server/rates'
import { supporterOrder } from '~/server/session'
import { countSupporters, findPreorder } from '~/server/store'

/** Everything the page needs to know once it has loaded. Unknown figures are null, never invented. */
export const Route = createFileRoute('/api/campaign')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const open = preordersOpen()
        const orderId = supporterOrder(request)
        const [rates, supporters, order] = await Promise.all([
          usdRates(),
          open ? countSupporters().catch(() => null) : null,
          orderId && databaseConfig() ? findPreorder(orderId).catch(() => null) : null,
        ])
        return json({
          open,
          paypalClientId: open ? (paypalConfig()?.clientId ?? null) : null,
          pushPublicKey: databaseConfig() ? (pushConfig()?.publicKey ?? null) : null,
          country: request.headers.get('x-vercel-ip-country') ?? request.headers.get('cf-ipcountry'),
          rates,
          goal: goalUsd(),
          supporters,
          raised: supporters === null ? null : Math.round(supporters * Number(PRODUCT.usd) * 100) / 100,
          supporter: order?.status === 'completed',
        })
      },
    },
  },
})
