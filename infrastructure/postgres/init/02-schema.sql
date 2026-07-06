-- Initial database schema.
-- Runs once, after 01-extensions.sql, when the database is first created.
--
-- For now the schema lives here as plain SQL. Once the schema starts changing
-- regularly (and you have data you can't wipe), switch to a migration tool
-- like node-pg-migrate. Until then, this file is the source of truth.

-- Tracks files stored in MinIO / Spaces.
CREATE TABLE IF NOT EXISTS files (
  id           SERIAL PRIMARY KEY,
  object_key   TEXT NOT NULL,
  filename     TEXT NOT NULL,
  content_type TEXT,
  size_bytes   BIGINT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'user',
  is_verified   BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Example of a pgvector-backed table (uncomment when you need embeddings):
-- CREATE TABLE IF NOT EXISTS documents (
--   id         SERIAL PRIMARY KEY,
--   content    TEXT NOT NULL,
--   embedding  vector(1536),
--   created_at TIMESTAMPTZ NOT NULL DEFAULT now()
-- );
