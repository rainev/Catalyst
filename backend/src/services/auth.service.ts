import { hashPassword, verifyPassword } from '../lib/password.js'
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../lib/jwt.js'
import { HttpError } from '../lib/errors.js'
import * as userService from './user.service.js'
import type { User } from './user.service.js'

// Safe shape to return to clients — never includes the password hash.
export interface PublicUser {
  id: number
  email: string
  role: string
  is_verified: boolean
}

export interface AuthResult {
  user: PublicUser
  accessToken: string
  refreshToken: string
}

function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    is_verified: user.is_verified,
  }
}

function issueTokens(user: User) {
  const payload = { sub: user.id, email: user.email, role: user.role }
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
  }
}

export async function register(email: string, password: string): Promise<AuthResult> {
  const existing = await userService.findByEmail(email)
  if (existing) throw new HttpError('Email already registered', 409)

  const passwordHash = await hashPassword(password)
  const user = await userService.create(email, passwordHash)
  return { user: toPublicUser(user), ...issueTokens(user) }
}

export async function login(email: string, password: string): Promise<AuthResult> {
  const user = await userService.findByEmail(email)
  // Same error whether the email or the password is wrong — don't leak which.
  if (!user) throw new HttpError('Invalid credentials', 401)

  const ok = await verifyPassword(password, user.password_hash)
  if (!ok) throw new HttpError('Invalid credentials', 401)

  return { user: toPublicUser(user), ...issueTokens(user) }
}

// Verifies the refresh token and issues a fresh pair (rotation).
export async function refresh(refreshToken: string): Promise<AuthResult> {
  let payload
  try {
    payload = verifyRefreshToken(refreshToken)
  } catch {
    throw new HttpError('Invalid or expired refresh token', 401)
  }

  const user = await userService.findById(payload.sub)
  if (!user) throw new HttpError('User no longer exists', 401)

  return { user: toPublicUser(user), ...issueTokens(user) }
}

export async function getCurrentUser(userId: number): Promise<PublicUser> {
  const user = await userService.findById(userId)
  if (!user) throw new HttpError('User not found', 404)
  return toPublicUser(user)
}
