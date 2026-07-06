import type { RequestHandler } from 'express'

// Wraps an async controller so any rejected promise is forwarded to Express's
// error handler (Express 4 doesn't catch async errors on its own).
export const asyncHandler =
  (fn: RequestHandler): RequestHandler =>
  (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next)
