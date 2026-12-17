import mongoose from 'mongoose'

export function requireDatabase(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      error: 'Database is not connected',
      database: mongoose.connection.readyState === 2 ? 'connecting' : 'disconnected',
    })
  }

  return next()
}
