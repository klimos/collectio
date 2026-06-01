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
  echo "DATABASE RESTORE FAILED"
  echo "You can run UI tests manually with:"
  echo "cd $ROOT_DIR/frontend && npx playwright test"
  exit 1
fi

# --- Ensure Angular is running  ---
"$ROOT_DIR/scripts/ngStatus.sh" >/dev/null 2>&1 \
 || "$ROOT_DIR/scripts/ngStart.sh"

# --- Execute Playwright UI Tests  ---
echo "Running Playwright tests..."
cd "$ROOT_DIR/frontend"
npx playwright test
