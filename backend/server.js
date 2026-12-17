import 'dotenv/config'
import { createApp } from './app.js'
import { connectDatabase } from './config/db.js'

const port = Number(process.env.PORT) || 5000
const app = createApp()

const server = app.listen(port, () => {
  console.log(`CareerTrack API listening on port ${port}`)

  if (!process.env.MONGODB_URI) {
    console.warn('MONGODB_URI is not configured; application routes will return 503')
    return
  }

  connectDatabase(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((error) => console.error(`MongoDB connection failed: ${error.message}`))
})

function shutDown(signal) {
  console.log(`${signal} received; closing server`)
  server.close(() => process.exit(0))
}

process.on('SIGINT', () => shutDown('SIGINT'))
process.on('SIGTERM', () => shutDown('SIGTERM'))
