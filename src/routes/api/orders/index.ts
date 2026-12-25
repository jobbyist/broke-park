import { createFileRoute } from '@tanstack/react-router'
import { preordersOpen } from '~/server/config'
import { fail, json, readJson } from '~/server/http'
import { createOrder } from '~/server/paypal'

export const Route = createFileRoute('/api/orders/')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!preordersOpen()) return fail(503, 'Pre-orders are not open yet.')
        const body = await readJson(request)
        if (body?.adult !== true) return fail(400, 'Confirm that you are 18 or older to pre-order.')
        try {
          return json({ id: (await createOrder()).id })
        } catch (error) {
          console.error('create order', error)
          return fail(502, 'PayPal did not answer. You have not been charged. Try again in a minute.')
        }
      },
    },
  },
})
