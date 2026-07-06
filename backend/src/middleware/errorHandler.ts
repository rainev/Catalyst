import type { Request, Response, NextFunction } from 'express'
import { HttpError } from '../lib/errors.js'

// Central error handler — mounted last in app.ts. Anything a controller throws
// (or passes to next(err)) lands here and becomes a consistent JSON response.
// The 4-arg signature is what tells Express this is an error handler.
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  const status = err instanceof HttpError ? err.status : 500

  // Expected client errors (4xx) return their message; unexpected 5xx errors are
  // logged in full but return a generic message so we don't leak internals.
  if (status >= 500) {
    console.error('Request error:', err)
    res.status(status).json({ error: 'Internal Server Error' })
    return
  }

  const message = err instanceof Error ? err.message : 'Request failed'
  res.status(status).json({ error: message })
}
