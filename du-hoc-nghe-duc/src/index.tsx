import { Hono } from 'hono'
import { cors } from 'hono/cors'
import type { Bindings } from './types'

// Import page routes
import homeRoutes from './routes/home'
import careersRoutes from './routes/careers'
import marketsRoutes from './routes/markets'
import journeyRoutes from './routes/journey'
import costsRoutes from './routes/costs'
import blogRoutes from './routes/blog'
import contactRoutes from './routes/contact'
import quizRoutes from './routes/quiz'
import agencyRoutes from './routes/agency'
import candidateRoutes from './routes/candidate'
import authRoutes from './routes/auth'
import ordersRoutes from './routes/orders'

// Import API routes
import apiRoutes from './routes/api'

const app = new Hono<{ Bindings: Bindings }>()

// Enable CORS for API routes
app.use('/api/*', cors())

// Mount page routes
app.route('/', homeRoutes)
app.route('/', careersRoutes)
app.route('/', marketsRoutes)
app.route('/', journeyRoutes)
app.route('/', costsRoutes)
app.route('/', blogRoutes)
app.route('/', contactRoutes)
app.route('/', quizRoutes)
app.route('/', agencyRoutes)
app.route('/', candidateRoutes)
app.route('/', authRoutes)
app.route('/', ordersRoutes)

// Mount API routes
app.route('/api', apiRoutes)

export default app
