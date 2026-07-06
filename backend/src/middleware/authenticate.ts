import type { Request, Response, NextFunction } from 'express'
import { verifyAccessToken } from '../lib/jwt.js'
import { HttpError } from '../lib/errors.js'

// Protects routes: requires a valid `Authorization: Bearer <accessToken>` header,
// then attaches the decoded payload to req.user for downstream handlers.
export function authenticate(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    return next(new HttpError('Missing or invalid Authorization header', 401))
  }

  const token = header.slice('Bearer '.length)
  try {
    req.user = verifyAccessToken(token)
    next()
  } catch {
    next(new HttpError('Invalid or expired access token', 401))
  }
}
