import type { Request, Response, CookieOptions } from 'express'
import { asyncHandler } from '../middleware/asyncHandler.js'
import { HttpError } from '../lib/errors.js'
import { env } from '../env.js'
import * as authService from '../services/auth.service.js'

const REFRESH_COOKIE = 'refresh_token'

// The refresh token lives in an httpOnly cookie (invisible to JS → safer against
// XSS). `path` scopes it to the auth routes so it isn't sent on every request.
const refreshCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production', // HTTPS-only in prod
  sameSite: 'lax',
  path: '/api/auth',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days (match JWT_REFRESH_EXPIRES)
}

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body ?? {}
  if (!email || !password) throw new HttpError('Email and password are required', 400)

  const { user, accessToken, refreshToken } = await authService.register(email, password)
  res.cookie(REFRESH_COOKIE, refreshToken, refreshCookieOptions)
  res.status(201).json({ user, accessToken })
})

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body ?? {}
  if (!email || !password) throw new HttpError('Email and password are required', 400)

  const { user, accessToken, refreshToken } = await authService.login(email, password)
  res.cookie(REFRESH_COOKIE, refreshToken, refreshCookieOptions)
  res.json({ user, accessToken })
})

export const refresh = asyncHandler(async (req: Request, res: Response) => {
  const token = req.cookies?.[REFRESH_COOKIE]
  if (!token) throw new HttpError('Missing refresh token', 401)

  const { user, accessToken, refreshToken } = await authService.refresh(token)
  res.cookie(REFRESH_COOKIE, refreshToken, refreshCookieOptions)
  res.json({ user, accessToken })
})

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  res.clearCookie(REFRESH_COOKIE, { path: '/api/auth' })
  res.status(204).send()
})

// Protected by the authenticate middleware, so req.user is guaranteed here.
export const me = asyncHandler(async (req: Request, res: Response) => {
  const user = await authService.getCurrentUser(req.user!.sub)
  res.json({ user })
})
