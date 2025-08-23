import { toggleFinishedFight } from '@/lib/database'
import { createServerFileRoute } from '@tanstack/react-start/server'
import z from 'zod'

export const ServerRoute = createServerFileRoute('/api/fights/$id').methods({
  PUT: async (ctx) => {
    const id = ctx.params.id
    const body = await ctx.request.json()

    try {
      const data = z.object({
        value: z.boolean(),
      })
      const { value } = data.parse(body)
      const fight = await toggleFinishedFight(Number(id), value)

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
