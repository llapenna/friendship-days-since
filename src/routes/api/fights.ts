import { createServerFileRoute } from '@tanstack/react-start/server'
import { z } from 'zod'

import { createFight, setLastFightAsFinished } from '@/lib/database'

export const ServerRoute = createServerFileRoute('/api/fights').methods({
  PUT: async () => {
    const fight = await setLastFightAsFinished()
    return new Response(JSON.stringify(fight), {
      headers: {
        'Content-Type': 'application/json',
      },
    })
  },
  POST: async (ctx) => {
    const body = await ctx.request.json()

    const data = z.object({
      issue: z.string(),
    })
    try {
      const { issue } = data.parse(body)
      const fight = await createFight({ issue })
      return new Response(JSON.stringify(fight), {
        headers: {
          'Content-Type': 'application/json',
        },
      })
    } catch (error) {
      return new Response(JSON.stringify({ error: 'Invalid request body' }), { status: 400 })
    }
  }
})