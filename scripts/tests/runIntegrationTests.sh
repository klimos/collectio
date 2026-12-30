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

echo "=== Running integration tests ==="
cd "$ROOT_DIR/backend" && ./mvnw test
