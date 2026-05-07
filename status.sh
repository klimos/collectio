#!/usr/bin/env bash

PID_FILE=".collectio.pid"

if [ ! -f "$PID_FILE" ]; then
  echo "Collectio is not running"
  exit 0
fi

PID=$(cat "$PID_FILE")

if ps -p $PID > /dev/null 2>&1; then
  echo "Collectio is running (PID $PID)"
else
  echo "PID file exists but process is not running"
fi
