#!/usr/bin/env bash

set -e

source "$(dirname "$0")/common.sh"


# --- Check if already running ---
if ss -lptn | grep -q 4200; then
  PID=$(ss -lptn | grep 4200 | sed -n 's/.*pid=\([0-9]*\).*/\1/p')
  echo "Angular is already running (PID $PID)"
  exit 1
fi


# --- Start the application ---
cd "$FRONTEND_DIR"

echo "Starting Angular frontend..."

nohup ng serve --proxy-config proxy.conf.json > "$NG_LOG_FILE" 2>&1 &


# --- Startup check loop ---
echo "Waiting for Angular to start..."

MAX_ATTEMPTS=15
SLEEP_TIME=1
SUCCESS=false

for i in $(seq 1 $MAX_ATTEMPTS); do
  if ss -lptn | grep -q 4200; then
    SUCCESS=true
    break
  fi
  sleep $SLEEP_TIME
done


# --- Final result ---
if [ "$SUCCESS" = true ]; then
  PID=$(ss -lptn | grep 4200 | sed -n 's/.*pid=\([0-9]*\).*/\1/p')

  echo "Angular started successfully"
  echo "PID: $PID"
  echo "URL: $NG_APP_URL"
  echo "Logs: $NG_LOG_FILE"
else
  echo "ERROR: Angular failed to start"
  echo "Check logs: $NG_LOG_FILE"

  exit 1
fi
