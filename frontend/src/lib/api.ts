// Thin API client for the Catalyst backend.
//
// The access token is kept in memory (not localStorage) so it can't be stolen
// from disk by XSS. The refresh token lives in an httpOnly cookie the browser
// sends automatically because every request uses `credentials: 'include'`.

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

export interface User {
  id: number
  email: string
  role: string
  is_verified: boolean
}

let accessToken: string | null = null

export function setAccessToken(token: string | null) {
  accessToken = token
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE}/api${path}`, {
    ...options,
    credentials: 'include', // send/receive the refresh cookie
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...options.headers,
    },
  })

  // 204 (logout) has no body.
  const data = res.status === 204 ? null : await res.json().catch(() => null)

  if (!res.ok) {
    throw new Error((data as { error?: string } | null)?.error ?? 'Request failed')
  }
  return data as T
}

interface AuthResponse {
  user: User
  accessToken: string
}

export async function register(email: string, password: string): Promise<User> {
  const data = await request<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  setAccessToken(data.accessToken)
  return data.user
}

export async function login(email: string, password: string): Promise<User> {
  const data = await request<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  setAccessToken(data.accessToken)
  return data.user
}

// Uses the refresh cookie to get a fresh access token. Used on app load for
// "silent login" and throws if there's no valid session.
export async function refresh(): Promise<User> {
  const data = await request<AuthResponse>('/auth/refresh', { method: 'POST' })
  setAccessToken(data.accessToken)
  return data.user
}

export async function logout(): Promise<void> {
  await request<null>('/auth/logout', { method: 'POST' })
  setAccessToken(null)
}
