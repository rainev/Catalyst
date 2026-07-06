import pg from 'pg'
import { env } from '../env.js'

const { Pool } = pg

// Connection details come from the environment (see env.ts).
// The `db` host resolves to the Postgres service on the compose network.
export const pool = new Pool({
  host: env.PGHOST,
  port: env.PGPORT,
  user: env.PGUSER,
  password: env.PGPASSWORD,
  database: env.PGDATABASE,
})

// Small helper so services can run `query('SELECT ...', [params])`.
export function query(text: string, params?: unknown[]) {
  return pool.query(text, params)
}
