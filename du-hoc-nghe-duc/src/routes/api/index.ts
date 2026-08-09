import { Hono } from 'hono'
import type { Bindings } from '../../types'

import chatRoutes from './chat'
import quizRoutes from './career-quiz'
import leadsRoutes from './leads'
import agencyRoutes from './agency'
import candidateRoutes from './candidate'
import marketplaceRoutes from './marketplace'

const app = new Hono<{ Bindings: Bindings }>()

app.route('/', chatRoutes)
app.route('/', quizRoutes)
app.route('/', leadsRoutes)
app.route('/', agencyRoutes)
app.route('/', candidateRoutes)
app.route('/', marketplaceRoutes)

app.get('/health', (c) => c.json({ ok: true, service: 'du-hoc-nghe-duc', ts: new Date().toISOString() }))

export default app
