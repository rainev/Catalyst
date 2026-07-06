import { Router } from 'express'
import { healthRoutes } from './health.routes.js'
import { authRoutes } from './auth.routes.js'

// Combines every feature's routes under a single /api router (mounted in app.ts).
// Add new feature routes here, e.g. apiRouter.use(fileRoutes).
export const apiRouter = Router()

apiRouter.use(healthRoutes)
apiRouter.use('/auth', authRoutes)
