import { createFileRoute } from '@tanstack/react-router'
import { databaseConfig, pushConfig } from '~/server/config'
import { fail, json, readJson } from '~/server/http'
import { parseSubscription } from '~/server/push'
import { deleteSubscription, saveSubscription } from '~/server/store'

export const Route = createFileRoute('/api/push/subscribe')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!pushConfig() || !databaseConfig()) return fail(503, 'Notifications are not switched on yet.')
        const row = parseSubscription(await readJson(request))
        if (!row) return fail(400, 'This browser sent a subscription we cannot use.')
        try {
          await saveSubscription(row)
          return json({ ok: true })
        } catch (error) {
          console.error('save subscription', error)
          return fail(502, 'Notifications could not be switched on. Try again in a minute.')
        }
      },
      DELETE: async ({ request }) => {
        const body = await readJson(request)
        if (!databaseConfig() || typeof body?.endpoint !== 'string') return fail(400, 'Nothing to remove.')
        try {
          await deleteSubscription(body.endpoint)
          return json({ ok: true })
        } catch (error) {
          console.error('delete subscription', error)
          return fail(502, 'Notifications could not be switched off. Try again in a minute.')
        }
      },
    },
  },
})
