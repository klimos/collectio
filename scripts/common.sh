#!/usr/bin/env bash

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

# --- Backend ---
BACKEND_DIR="$PROJECT_ROOT/backend"
SPRING_PID_FILE="$PROJECT_ROOT/.collectio.pid"
SPRING_LOG_FILE="$PROJECT_ROOT/logs/spring.log"
SPRING_APP_URL="http://localhost:8080/health"

# --- Frontend ---
FRONTEND_DIR="$PROJECT_ROOT/frontend"
NG_LOG_FILE="$PROJECT_ROOT/logs/ng.log"
NG_APP_URL="http://localhost:4200"

# --- Ensure runtime directories exist ---
mkdir -p "$PROJECT_ROOT/logs"
