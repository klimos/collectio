#!/usr/bin/env bash

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$SCRIPT_DIR/backend"
PID_FILE="$SCRIPT_DIR/.collectio.pid"
LOG_FILE="$SCRIPT_DIR/collectio.log"

if [ -f "$PID_FILE" ]; then
  echo "Collectio is already running (PID $(cat $PID_FILE))"
  exit 1
fi

cd "$BACKEND_DIR"

echo "Starting Collectio..."

./mvnw spring-boot:run > "$LOG_FILE" 2>&1 &

PID=$!
echo $PID > "$PID_FILE"

echo "Started with PID $PID"
echo "Logs: $LOG_FILE"
