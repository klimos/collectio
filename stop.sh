#!/usr/bin/env bash

PID_FILE=".collectio.pid"

if [ ! -f "$PID_FILE" ]; then
  echo "Collectio is not running (no PID file)"
  exit 1
fi

PID=$(cat "$PID_FILE")

if ps -p $PID > /dev/null 2>&1; then
  echo "Stopping Collectio (PID $PID)..."
  kill $PID
  rm "$PID_FILE"
  echo "Stopped."
else
  echo "Process not found, cleaning up PID file"
  rm "$PID_FILE"
fi
