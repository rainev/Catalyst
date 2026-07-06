import type { TokenPayload } from '../lib/jwt.js'

// Lets `req.user` be typed everywhere once the authenticate middleware has set it.
declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload
    }
  }
}

export {}
