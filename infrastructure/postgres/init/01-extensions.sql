-- Enables the extensions Catalyst relies on.
-- Runs automatically the first time the database is created (empty data volume).

-- pgvector: vector similarity search (embeddings, semantic search).
CREATE EXTENSION IF NOT EXISTS vector;
