#!/usr/bin/env bash

set +e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"

# --- Create a backup of current database ---
"$SCRIPT_DIR/backupDb.sh"

# --- Setup empty database for test ---
"$SCRIPT_DIR/restoreEmptyDb.sh"
RESTORE_STATUS=$?

# --- Stop if restore database failed ---
if [ $RESTORE_STATUS -ne 0 ]; then
  echo ""
  echo "DATABASE RESTORE FAILED!"
  echo "You can run integration tests manually with:"
  echo "cd $ROOT_DIR/backend && ./mvnw test"
  exit 1
fi

# --- Execute Integration Tests  ---
echo "Running integration tests..."
cd "$ROOT_DIR/backend"
./mvnw test

# --- Restore database from backup ---
"$SCRIPT_DIR/restoreBackupDb.sh"
