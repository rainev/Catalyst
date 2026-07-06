import 'dotenv/config'
import { pool, query } from '../lib/db.js'
import { hashPassword } from '../lib/password.js'

// Creates (or updates) the admin user from ADMIN_EMAIL / ADMIN_PASSWORD.
// Idempotent: safe to run repeatedly. Run via `npm run seed:admin` or
// ./infrastructure/scripts/seed.sh.
async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL
  const password = process.env.ADMIN_PASSWORD
  if (!email || !password) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set to seed the admin user')
  }

  const passwordHash = await hashPassword(password)
  const result = await query(
    `INSERT INTO users (email, password_hash, role, is_verified)
     VALUES ($1, $2, 'admin', TRUE)
     ON CONFLICT (email) DO UPDATE
       SET password_hash = EXCLUDED.password_hash,
           role = 'admin',
           is_verified = TRUE,
           updated_at = now()
     RETURNING id, email, role`,
    [email, passwordHash],
  )

  const admin = result.rows[0]
  console.log(`Seeded admin user: ${admin.email} (id=${admin.id}, role=${admin.role})`)
}

seedAdmin()
  .then(() => pool.end())
  .catch((err) => {
    console.error('Admin seed failed:', err)
    process.exit(1)
  })
