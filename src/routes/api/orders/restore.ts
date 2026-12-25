import { createFileRoute } from '@tanstack/react-router'
import { databaseConfig, sessionSecret } from '~/server/config'
import { fail, json, readJson } from '~/server/http'
import { isOrderId } from '~/server/paypal'
import { supporterCookie } from '~/server/session'
import { findPreorder } from '~/server/store'

/** Unlocks a pre-order on another device, using the order number and the PayPal email it was paid with. */
export const Route = createFileRoute('/api/orders/restore')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!databaseConfig() || !sessionSecret()) return fail(503, 'Pre-orders are not open yet.')
        const body = await readJson(request)
        const orderId = typeof body?.orderId === 'string' ? body.orderId.trim().toUpperCase() : null
        const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : null
        const order = email && isOrderId(orderId) ? await findPreorder(orderId).catch(() => null) : null
        if (!order || order.status !== 'completed' || order.payer_email !== email)
          return fail(404, 'No pre-order matches that order number and email. Check both and try again.')
        return json({ status: 'completed' }, 200, { 'set-cookie': supporterCookie(order.order_id) })
      },
    },
  },
})
