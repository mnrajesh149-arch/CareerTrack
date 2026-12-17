import cors from 'cors'
import express from 'express'
import { getDatabaseStatus } from './config/db.js'
import applicationRoutes from './routes/applicationRoutes.js'
import authRoutes from './routes/authRoutes.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'

export function createApp() {
  const app = express()

  app.use(cors())
  app.use(express.json({ limit: '100kb' }))

  app.get('/api/health', (req, res) => {
    const database = getDatabaseStatus()
    const databaseAvailable = database.configured && database.state === 'connected'

    return res.status(databaseAvailable ? 200 : 503).json({
      status: databaseAvailable ? 'ok' : 'unavailable',
      database,
    })
  })

  app.use('/api/auth', authRoutes)
  app.use('/api/applications', applicationRoutes)
  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
