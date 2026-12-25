import { createFileRoute } from '@tanstack/react-router'
import { fail, json, readJson } from '~/server/http'
import { isOrderId, readOrder, toPreorder, verifyWebhook } from '~/server/paypal'
import { savePreorder, setPreorderStatus } from '~/server/store'

interface CaptureEvent {
  event_type?: string
  resource?: {
    id?: string
    supplementary_data?: { related_ids?: { order_id?: string } }
    links?: { rel: string; href: string }[]
  }
}

/** Keeps our records in step with PayPal: late completions, missed saves, refunds and reversals. */
export const Route = createFileRoute('/api/paypal/webhook')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const event = (await readJson(request, 100_000)) as CaptureEvent | null
        if (!event) return fail(400, 'Unreadable event')
        try {
          if (!(await verifyWebhook(request.headers, event))) return fail(401, 'Signature not verified')
          const resource = event.resource ?? {}
          if (event.event_type === 'PAYMENT.CAPTURE.COMPLETED' || event.event_type === 'PAYMENT.CAPTURE.PENDING') {
            const orderId = resource.supplementary_data?.related_ids?.order_id
            // Read the order itself: it has the payer, and events can arrive out of order.
            const row = isOrderId(orderId) ? toPreorder(await readOrder(orderId)) : null
            if (row) await savePreorder(row)
          } else if (event.event_type === 'PAYMENT.CAPTURE.REFUNDED' || event.event_type === 'PAYMENT.CAPTURE.REVERSED') {
            // The resource is the refund; its "up" link points at the capture.
            const captureId = resource.links
              ?.find((link) => link.rel === 'up')
              ?.href.split('/')
              .pop()
            if (captureId) await setPreorderStatus(captureId, 'refunded')
          }
          return json({ ok: true })
        } catch (error) {
          console.error('paypal webhook', event.event_type, error)
          return fail(500, 'Try again') // PayPal retries
        }
      },
    },
  },
})
