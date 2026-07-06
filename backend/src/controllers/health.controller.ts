import type { Request, Response } from 'express'
import { asyncHandler } from '../middleware/asyncHandler.js'
import * as healthService from '../services/health.service.js'

// Controllers are the HTTP boundary: read the request, call a service, shape the
// response. No business logic, no direct DB/storage access.

export const getHealth = (_req: Request, res: Response) => {
  res.json({ status: 'ok' })
}

// asyncHandler forwards any thrown/rejected error to the central error handler,
// so no try/catch is needed here.
export const getStatus = asyncHandler(async (_req: Request, res: Response) => {
  const status = await healthService.getStatus()
  res.json(status)
})
