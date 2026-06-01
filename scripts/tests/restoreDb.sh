#!/usr/bin/env bash

set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"
DATA_DIR="$ROOT_DIR/data"

echo "Restoring database..."

# --- Stop backend  ---
"$ROOT_DIR/scripts/springStop.sh" || true

# --- Restore database from backup  ---
cp "$DATA_DIR/collectio.db.bkp" "$DATA_DIR/collectio.db"
RESTORE_STATUS=$?

if [ $RESTORE_STATUS -ne 0 ]; then
  echo "ERROR: Database restore failed"
else
  echo "Database restored successfully"
fi

# --- Start backend  ---
"$ROOT_DIR/scripts/springStart.sh"
echo "Backend restarted"

exit $RESTORE_STATUS
