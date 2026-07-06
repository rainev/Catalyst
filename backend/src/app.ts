import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { apiRouter } from './routes/index.js'
import { errorHandler } from './middleware/errorHandler.js'
import { env } from './env.js'

// Builds and wires up the Express app. Kept separate from index.ts so it can be
// imported in tests without starting a server.
export function createApp() {
  const app = express()

  // credentials:true + a specific origin is required for the refresh cookie to
  // be sent/received cross-origin (Vite dev server → API).
  app.use(cors({ origin: env.CLIENT_URL, credentials: true }))
  app.use(express.json())
  app.use(cookieParser())

  // Feature routes.
  app.use('/api', apiRouter)

  // Error handler must be registered last.
  app.use(errorHandler)

  return app
}
