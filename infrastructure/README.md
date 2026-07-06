# Infrastructure

Everything needed to run Catalyst locally, kept separate from the app code in
`frontend/` and `backend/`. The `docker-compose.yml` at the repo root ties it
all together.

## Quick start

```sh
cp .env.example .env          # first time only
./infrastructure/scripts/up.sh
```

Then open:

| Service        | URL                                            |
|----------------|------------------------------------------------|
| Frontend       | http://localhost:5173                          |
| Backend API    | http://localhost:3000/api/health               |
| MinIO console  | http://localhost:9001  (login from `.env`)     |
| Postgres       | localhost:5432                                 |

## Folders

| Folder            | What's in it                                                        |
|-------------------|---------------------------------------------------------------------|
| `postgres/init/`  | SQL that runs **once** when the DB is first created: enables pgvector, creates tables. |
| `minio/`          | `create-buckets.sh` — makes the storage bucket on startup.          |
| `redis/`          | `redis.conf` — config only; the service is **off** until you need it (see below). |
| `scripts/`        | `up` / `down` / `reset` — the everyday commands.                     |

## Scripts

| Command                          | Does                                              |
|----------------------------------|---------------------------------------------------|
| `./infrastructure/scripts/up.sh`    | Build + start the whole stack.                 |
| `./infrastructure/scripts/down.sh`  | Stop everything. **Data is kept.**             |
| `./infrastructure/scripts/reset.sh` | Wipe DB + files and start fresh (re-runs init).|

> Changing files in `postgres/init/` only takes effect on a fresh database.
> Run `reset.sh` to re-apply them.

## Future / production notes

Two things are intentionally stubbed so the path is clear when you need them —
neither adds moving parts today:

- **Redis** — config exists; the service is behind a Compose profile. Start it
  with `docker-compose --profile future up`, then set `REDIS_URL` in the backend.
- **DigitalOcean Spaces** (prod file storage) — Spaces is S3-compatible, same as
  MinIO. In production, point the backend's storage env vars at your Spaces
  endpoint/credentials instead of MinIO. No code change needed.

When the schema starts changing regularly, introduce
[`node-pg-migrate`](https://github.com/salsita/node-pg-migrate) in the backend
and move DDL out of `postgres/init/02-schema.sql`.
