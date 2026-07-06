// Central place that reads configuration from the environment.
// Missing a required variable throws here, at startup, with a clear message —
// instead of failing later with a cryptic DB/S3 error.
//
// Loaded before anything else (see index.ts), so the whole app can trust these.

function required(name: string): string {
  const value = process.env[name]
  if (value === undefined || value === '') {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

export const env = {
  // Server
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  PORT: Number(process.env.PORT ?? 3000),
  // Where the React app runs — needed for CORS + cookie handling.
  CLIENT_URL: process.env.CLIENT_URL ?? 'http://localhost:5173',

  // Auth / JWT
  JWT_ACCESS_SECRET: required('JWT_ACCESS_SECRET'),
  JWT_REFRESH_SECRET: required('JWT_REFRESH_SECRET'),
  JWT_ACCESS_EXPIRES: process.env.JWT_ACCESS_EXPIRES ?? '15m',
  JWT_REFRESH_EXPIRES: process.env.JWT_REFRESH_EXPIRES ?? '7d',

  // PostgreSQL
  PGHOST: required('PGHOST'),
  PGPORT: Number(required('PGPORT')),
  PGUSER: required('PGUSER'),
  PGPASSWORD: required('PGPASSWORD'),
  PGDATABASE: required('PGDATABASE'),

  // Object storage (MinIO in dev, DigitalOcean Spaces in prod)
  MINIO_ENDPOINT: required('MINIO_ENDPOINT'),
  MINIO_ROOT_USER: required('MINIO_ROOT_USER'),
  MINIO_ROOT_PASSWORD: required('MINIO_ROOT_PASSWORD'),
  MINIO_BUCKET: required('MINIO_BUCKET'),
}
