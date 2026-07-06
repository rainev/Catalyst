#!/bin/sh
# Seed the admin user (from ADMIN_EMAIL / ADMIN_PASSWORD) into the running DB.
# The stack must already be up.
set -e
. "$(dirname -- "$0")/_lib.sh"

$COMPOSE exec backend npm run seed:admin
