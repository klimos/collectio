#!/usr/bin/env bash

set -e

source "$(dirname "$0")/common.sh"


# --- Check existing PID ---
if [ -f "$SPRING_PID_FILE" ]; then
  PID=$(cat "$SPRING_PID_FILE")

  if ps -p "$PID" > /dev/null 2>&1; then
    echo "Collectio is already running (PID $PID)"
    exit 1
  else
    echo "Stale PID file found (PID $PID). Cleaning up..."
    rm -f "$SPRING_PID_FILE"
  fi
fi


# --- Start the application ---
cd "$BACKEND_DIR"

echo "Starting Collectio..."

./mvnw spring-boot:run > "$SPRING_LOG_FILE" 2>&1 &

PID=$!
echo $PID > "$SPRING_PID_FILE"


# --- Startup check loop ---
echo "Waiting for application to start..."

MAX_ATTEMPTS=10
SLEEP_TIME=1
SUCCESS=false

for i in $(seq 1 $MAX_ATTEMPTS); do
  if curl -s "$SPRING_APP_URL" > /dev/null; then
    SUCCESS=true
    break
  fi
  sleep $SLEEP_TIME
done

if [ "$SUCCESS" = true ]; then
  echo "Collectio started successfully"
  echo "PID: $PID"
  echo "Logs: $SPRING_LOG_FILE"
else
  echo "ERROR: Collectio failed to start"
  echo "Check logs: $SPRING_LOG_FILE"

  rm -f "$SPRING_PID_FILE"
  exit 1
fi
