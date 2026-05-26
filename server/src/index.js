import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import errorHandler from './middleware/errorHandler.js'

import authRouter from './routes/auth.js'
import overviewRouter from './routes/admin/overview.js'
import publishersRouter from './routes/admin/publishers.js'
import widgetsRouter from './routes/admin/widgets.js'
import sellersRouter from './routes/admin/sellers.js'
import merchantsRouter from './routes/admin/merchants.js'
import affiliatesRouter from './routes/admin/affiliates.js'
import streamsRouter from './routes/admin/streams.js'
import celebritiesRouter from './routes/admin/celebrities.js'
import looksRouter from './routes/admin/looks.js'
import productsRouter from './routes/admin/products.js'
import analyticsRouter from './routes/admin/analytics.js'
import conversionsRouter from './routes/admin/conversions.js'
import healthRouter from './routes/admin/health.js'
import usersRouter from './routes/admin/users.js'
import auditRouter from './routes/admin/audit.js'
import settingsRouter from './routes/admin/settings.js'
import widgetFeedRouter from './routes/widget.js'
import eventsRouter from './routes/events.js'
import redirectRouter from './routes/redirect.js'
import postbacksRouter from './routes/postbacks.js'
import publisherRouter from './routes/publisher/index.js'
import sellerRouter from './routes/seller/index.js'
import categoriesRouter from './routes/admin/categories.js'

const app = express()

app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: true }))
app.use(express.json({ limit: '2mb' }))

app.get('/health', (_, res) => res.json({ ok: true }))

app.use('/api/auth', authRouter)
app.use('/api/admin/overview', overviewRouter)
app.use('/api/admin/publishers', publishersRouter)
app.use('/api/admin/widgets', widgetsRouter)
app.use('/api/admin/sellers', sellersRouter)
app.use('/api/admin/merchants', merchantsRouter)
app.use('/api/admin/affiliates', affiliatesRouter)
app.use('/api/admin/streams', streamsRouter)
app.use('/api/admin/celebrities', celebritiesRouter)
app.use('/api/admin/looks', looksRouter)
app.use('/api/admin/products', productsRouter)
app.use('/api/admin/analytics', analyticsRouter)
app.use('/api/admin/conversions', conversionsRouter)
app.use('/api/admin/health', healthRouter)
app.use('/api/admin/users', usersRouter)
app.use('/api/admin/audit', auditRouter)
app.use('/api/admin/settings', settingsRouter)
app.use('/api/admin/categories', categoriesRouter)
app.use('/api/widget', widgetFeedRouter)
app.use('/api/events', eventsRouter)
app.use('/api/r', redirectRouter)
app.use('/api/postbacks', postbacksRouter)
app.use('/api/publisher', publisherRouter)
app.use('/api/seller', sellerRouter)

app.use(errorHandler)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Lukstream server running on http://localhost:${PORT}`)
})
