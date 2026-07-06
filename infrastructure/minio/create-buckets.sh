#!/bin/sh
# Creates the Catalyst storage bucket in MinIO.
# Run by the one-shot `minio-setup` service in docker-compose.yml on startup.
set -e

# Point the mc client at the running MinIO server.
mc alias set local "http://minio:9000" "$MINIO_ROOT_USER" "$MINIO_ROOT_PASSWORD"

# Create the bucket if it doesn't already exist (private by default).
mc mb --ignore-existing "local/$MINIO_BUCKET"

echo "MinIO bucket ready: $MINIO_BUCKET"
