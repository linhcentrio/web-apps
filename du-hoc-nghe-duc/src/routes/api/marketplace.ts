import { Hono } from 'hono'
import { listMarketplaceJobsD1 } from '../../domain/d1'
import { listMarketplaceJobs } from '../../domain/store'
import type { Bindings } from '../../types'

const app = new Hono<{ Bindings: Bindings }>()

app.get('/marketplace/jobs', async (c) => {
  const filters = {
    country: c.req.query('country') || undefined,
    category: c.req.query('category') || undefined
  }
  const items = c.env.DB ? await listMarketplaceJobsD1(c.env.DB, filters) : listMarketplaceJobs(filters)
  const countries = Array.from(new Set(items.map((job) => job.destinationCountry))).sort()
  return c.json({ success: true, data: items, filters, countries })
})

export default app
