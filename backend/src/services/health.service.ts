import { query } from '../lib/db.js'
import { BUCKET } from '../lib/storage.js'

// Business logic lives in services. This layer talks to db/storage and returns
// plain data — it knows nothing about HTTP (no req/res).
export async function getStatus() {
  const result = await query('SELECT NOW() as now')
  return {
    db: { connected: true, time: result.rows[0].now },
    storage: { bucket: BUCKET },
  }
}
