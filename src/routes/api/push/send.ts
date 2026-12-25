import { createFileRoute } from '@tanstack/react-router'
import { adminToken, databaseConfig, pushConfig } from '~/server/config'
import { fail, json, readJson } from '~/server/http'
import { broadcast } from '~/server/push'
import { safeEqual } from '~/server/session'

/** Owner only. Sends one notification to every subscriber. */
export const Route = createFileRoute('/api/push/send')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const token = adminToken()
        const given = request.headers.get('authorization')?.replace(/^Bearer /, '') ?? ''
        if (!token || !safeEqual(given, token)) return fail(401, 'Not allowed')
        if (!pushConfig() || !databaseConfig()) return fail(503, 'Push is not configured')
        const body = await readJson(request)
        const { title, body: text, url = '/' } = body ?? {}
        if (typeof title !== 'string' || typeof text !== 'string' || typeof url !== 'string' || !/^\/(?!\/)/.test(url))
          return fail(400, 'Send { title, body, url } where url is a path on this site')
        return json(await broadcast({ title: title.slice(0, 80), body: text.slice(0, 200), url }))
      },
    },
  },
})
