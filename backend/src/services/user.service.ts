import { query } from '../lib/db.js'

// The full row as stored in the DB (includes the password hash — never send this
// to a client directly).
export interface User {
  id: number
  email: string
  password_hash: string
  role: string
  is_verified: boolean
  created_at: string
  updated_at: string
}

export async function findByEmail(email: string): Promise<User | null> {
  const result = await query('SELECT * FROM users WHERE email = $1', [email])
  return result.rows[0] ?? null
}

export async function findById(id: number): Promise<User | null> {
  const result = await query('SELECT * FROM users WHERE id = $1', [id])
  return result.rows[0] ?? null
}

export async function create(email: string, passwordHash: string): Promise<User> {
  const result = await query(
    'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING *',
    [email, passwordHash],
  )
  return result.rows[0]
}
