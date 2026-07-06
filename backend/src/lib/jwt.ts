import jwt, { type SignOptions } from 'jsonwebtoken'
import { env } from '../env.js'

// What we embed in the tokens. `sub` is the standard JWT claim for the subject
// (the user id). Keep this minimal — it's readable by anyone holding the token.
export interface TokenPayload {
  sub: number
  email: string
  role: string
}

type ExpiresIn = SignOptions['expiresIn']

export function signAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES as ExpiresIn,
  })
}

export function signRefreshToken(payload: TokenPayload): string {
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES as ExpiresIn,
  })
}

export function verifyAccessToken(token: string): TokenPayload {
  // jwt.verify returns `string | JwtPayload`; we always sign objects, so narrow.
  return jwt.verify(token, env.JWT_ACCESS_SECRET) as unknown as TokenPayload
}

export function verifyRefreshToken(token: string): TokenPayload {
  return jwt.verify(token, env.JWT_REFRESH_SECRET) as unknown as TokenPayload
}
