#!/usr/bin/env bash

set -e

source "$(dirname "$0")/common.sh"


# --- Check PID file ---
if [ ! -f "$SPRING_PID_FILE" ]; then
  echo "Collectio is NOT running (no PID file)"
  exit 1
fi

PID=$(cat "$SPRING_PID_FILE")


# --- Check process ---
if ! ps -p "$PID" > /dev/null 2>&1; then
  echo "Collectio is NOT running (stale PID file found)"
  rm -f "$SPRING_PID_FILE"
  exit 1
fi


# --- Check health endpoint ---
if curl -fs "$SPRING_APP_URL" > /dev/null; then
  echo "Collectio is RUNNING"
  echo "PID: $PID"
  echo "Health: OK"
else
  echo "Collectio process is running but HEALTH CHECK FAILED"
  echo "PID: $PID"
  echo "Check logs: $SPRING_LOG_FILE"
  exit 1
fi
