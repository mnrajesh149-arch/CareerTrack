import mongoose from 'mongoose'

const connectionStates = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
}

export async function connectDatabase(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI is not configured')
  }

  return mongoose.connect(uri)
}

export function getDatabaseStatus() {
  return {
    configured: Boolean(process.env.MONGODB_URI),
    state: connectionStates[mongoose.connection.readyState] ?? 'unknown',
  }
}
