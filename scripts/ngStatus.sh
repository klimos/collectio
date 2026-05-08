#!/usr/bin/env bash

set -e

source "$(dirname "$0")/common.sh"


# --- Check if Angular is running on port 4200 ---
if ! ss -lptn | grep -q 4200; then
  echo "Angular is NOT running (port 4200 not in use)"
  exit 1
fi

PID=$(ss -lptn | grep 4200 | sed -n 's/.*pid=\([0-9]*\).*/\1/p')


# --- Check process ---
if ! ps -p "$PID" > /dev/null 2>&1; then
  echo "Angular is NOT running (stale process detected)"
  exit 1
fi


# --- Check HTTP endpoint ---
if curl -fs "$NG_APP_URL" > /dev/null; then
  echo "Angular is RUNNING"
  echo "PID: $PID"
  echo "Health: OK"
  echo "URL: $NG_APP_URL"
else
  echo "Angular process is running but HEALTH CHECK FAILED"
  echo "PID: $PID"
  echo "Check logs: $NG_LOG_FILE"
  exit 1
fi
