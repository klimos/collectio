#!/usr/bin/env bash

set -e

source "$(dirname "$0")/common.sh"


# --- Check PID file ---
if [ ! -f "$SPRING_PID_FILE" ]; then
  echo "Collectio is NOT running (no PID file)"
  exit 1
fi

PID=$(cat "$SPRING_PID_FILE")


# --- Check process exists ---
if ! ps -p "$PID" > /dev/null 2>&1; then
  echo "Stale PID file found (PID $PID). Cleaning up..."
  rm -f "$SPRING_PID_FILE"
  exit 1
fi

echo "Stopping Collectio (PID $PID)..."


# --- Graceful shutdown ---
kill -TERM "$PID" 2>/dev/null || true


# --- Wait for process to stop ---
MAX_ATTEMPTS=10
SLEEP_TIME=1
STOPPED=false

for i in $(seq 1 $MAX_ATTEMPTS); do
  if ! ps -p "$PID" > /dev/null 2>&1; then
    STOPPED=true
    break
  fi
  sleep $SLEEP_TIME
done


# --- Final result ---
if [ "$STOPPED" = true ]; then
  rm -f "$SPRING_PID_FILE"
  echo "Collectio stopped successfully"
else
  echo "ERROR: Collectio did not stop gracefully"
  echo "You may need to terminate it manually:"
  echo "kill -9 $PID"
  exit 1
fi
