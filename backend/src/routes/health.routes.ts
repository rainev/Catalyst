import { Router } from 'express'
import { getHealth, getStatus } from '../controllers/health.controller.js'

// Routes only map paths + methods to controller functions. No logic here.
export const healthRoutes = Router()

healthRoutes.get('/health', getHealth)
healthRoutes.get('/status', getStatus)
