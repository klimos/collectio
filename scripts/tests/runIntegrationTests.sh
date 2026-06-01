#!/usr/bin/env bash

set +e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"

# --- Restore database ---
"$SCRIPT_DIR/restoreDb.sh"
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
