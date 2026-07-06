import bcrypt from 'bcryptjs'

// bcryptjs is pure JavaScript (no native build), so it works cleanly in the
// Alpine container. 10 salt rounds is a sensible default for dev/prod.
const SALT_ROUNDS = 10

export function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, SALT_ROUNDS)
}

export function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash)
}
