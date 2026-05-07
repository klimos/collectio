#!/usr/bin/env bash

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
BACKEND_DIR="$PROJECT_ROOT/backend"

PID_FILE="$PROJECT_ROOT/.collectio.pid"
LOG_FILE="$PROJECT_ROOT/logs/collectio.log"

APP_URL="http://localhost:8080/health"
