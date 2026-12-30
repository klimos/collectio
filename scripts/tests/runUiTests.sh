#!/usr/bin/env bash

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
source "$SCRIPT_DIR/testDbLib.sh"

trap cleanup_test_run EXIT
trap 'exit 130' INT TERM

echo "=== Preparing test database ==="
if ! prepare_test_db; then
  echo "DATABASE PREPARATION FAILED"
  exit 1
fi

echo "=== Starting backend on test database ==="
start_backend
if ! wait_for_backend; then
  echo "Backend did not start"
  exit 1
fi

"$ROOT_DIR/scripts/ngStatus.sh" >/dev/null 2>&1 \
  || "$ROOT_DIR/scripts/ngStart.sh"

echo "=== Running Playwright tests ==="
cd "$ROOT_DIR/frontend" && npx playwright test
