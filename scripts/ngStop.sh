#!/usr/bin/env bash

set -e

source "$(dirname "$0")/common.sh"


# --- Check if Angular is running on port 4200 ---
PID=$(ss -lptn | grep 4200 | sed -n 's/.*pid=\([0-9]*\).*/\1/p')

if [ -z "$PID" ]; then
  echo "Angular is NOT running (port 4200 not in use)"
  exit 1
fi


# --- Check process exists ---
if ! ps -p "$PID" > /dev/null 2>&1; then
  echo "Stale Angular process found (PID $PID). Cleaning up..."
  exit 1
fi

echo "Stopping Angular frontend (PID $PID)..."


# --- Graceful shutdown ---
kill -TERM "$PID" 2>/dev/null || true


# --- Wait for process to stop ---
MAX_ATTEMPTS=10
SLEEP_TIME=1
STOPPED=false

for i in $(seq 1 $MAX_ATTEMPTS); do
  if ! ss -lptn | grep -q 4200; then
    STOPPED=true
    break
  fi
  sleep $SLEEP_TIME
done


# --- Final result ---
if [ "$STOPPED" = true ]; then
  echo "Angular stopped successfully"
else
  echo "ERROR: Angular did not stop gracefully"
  echo "You may need to terminate it manually:"
  echo "kill -9 $PID"
  exit 1
fi
