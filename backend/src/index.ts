import 'dotenv/config'
import { createApp } from './app.js'
import { env } from './env.js'
import { ensureBucket } from './lib/storage.js'

// Entry point: bootstrap dependencies, then start the HTTP server.
async function start() {
  await ensureBucket()

  const app = createApp()
  app.listen(env.PORT, () => {
    console.log(`API listening on http://localhost:${env.PORT}`)
  })
}

start().catch((err) => {
  console.error('Failed to start server:', err)
  process.exit(1)
})
