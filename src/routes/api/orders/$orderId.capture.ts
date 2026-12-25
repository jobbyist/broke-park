import { createFileRoute } from '@tanstack/react-router'
import { preordersOpen } from '~/server/config'
import { fail, json } from '~/server/http'
import { PayPalError, captureOrder, isOrderId, toPreorder } from '~/server/paypal'
import { supporterCookie } from '~/server/session'
import { savePreorder } from '~/server/store'

export const Route = createFileRoute('/api/orders/$orderId/capture')({
  server: {
    handlers: {
      POST: async ({ params }) => {
        if (!preordersOpen()) return fail(503, 'Pre-orders are not open yet.')
        if (!isOrderId(params.orderId)) return fail(400, 'That order number is not valid.')
        let row
        try {
          row = toPreorder(await captureOrder(params.orderId))
        } catch (error) {
          console.error('capture order', params.orderId, error)
          if (error instanceof PayPalError && error.issue === 'INSTRUMENT_DECLINED')
            return json({ error: 'That card was declined. Pick another way to pay.', retry: true }, 422)
          return fail(502, 'We could not confirm the payment. Check your PayPal activity before you try again.')
        }
        if (!row) return fail(422, 'PayPal did not complete this payment.')
        // The money has moved. If saving fails, the PayPal webhook writes the same row again.
        await savePreorder(row).catch((error) => console.error('save preorder', row.order_id, error))
        return json({ status: row.status, orderId: row.order_id }, 200, { 'set-cookie': supporterCookie(row.order_id) })
      },
    },
  },
})
