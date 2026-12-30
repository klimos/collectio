#!/usr/bin/env bash
# Shared helpers for backup, restore and test runs. Sourced, not executed.
#
# data/
#   collectio.db        live database (replaced temporarily during tests)
#   empty.db            empty template, copied over collectio.db before tests
#   collectio.db.bkp    temporary copy of the live database during a test run
#   bkp/                archived backups, one timestamped file each

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"
DATA_DIR="$ROOT_DIR/data"
BACKUP_DIR="$DATA_DIR/bkp"

DB_FILE="$DATA_DIR/collectio.db"
EMPTY_DB_FILE="$DATA_DIR/empty.db"
TEMP_BACKUP="$DATA_DIR/collectio.db.bkp"

BACKEND_STOP=0      # set when this script stops the backend; cleanup restarts it
DB_REPLACED=0       # set when the live database has been moved aside
ARCHIVE_FILE=""     # set by create_archive_backup

stop_backend() {
  BACKEND_STOP=1
  "$ROOT_DIR/scripts/springStop.sh" || true
}

start_backend() {
  "$ROOT_DIR/scripts/springStart.sh"
}

wait_for_backend() {
  for _ in $(seq 1 60); do
    if curl -sf -o /dev/null http://localhost:8080/health; then
      return 0
    fi
    sleep 1
  done
  return 1
}

remove_db_files() {
  rm -f "$1" "$1-wal" "$1-shm" "$1-journal"
}

check_integrity() {
  local result
  result="$(sqlite3 "$1" "PRAGMA integrity_check;" 2>/dev/null)"
  if [ "$result" != "ok" ]; then
    echo "ERROR: integrity check failed for $(basename "$1"): ${result:-unreadable}"
    return 1
  fi
}

# Blocks backup and restore while a test run is active or was interrupted.
# In that state, collectio.db is the test database, not the live one.
refuse_if_test_run_active() {
  if [ -e "$TEMP_BACKUP" ]; then
    echo "ERROR: $(basename "$TEMP_BACKUP") exists. A test run is in progress,"
    echo "or a previous run was interrupted. $(basename "$DB_FILE") is probably the test database."
    echo "Resolve this before backing up or restoring."
    return 1
  fi
}

# Creates a timestamped, consistent backup of the live database in bkp/.
# Sets ARCHIVE_FILE. Safe to run while the backend is running.
create_archive_backup() {
  ARCHIVE_FILE=""

  if [ ! -f "$DB_FILE" ]; then
    echo "ERROR: $DB_FILE does not exist"
    return 1
  fi

  mkdir -p "$BACKUP_DIR" || return 1

  local target="$BACKUP_DIR/collectio.db.bkp.$(date +%Y%m%d-%H%M%S)"
  if [ -e "$target" ]; then
    echo "ERROR: $target already exists"
    return 1
  fi

  sqlite3 "$DB_FILE" ".backup '$target'" || return 1
  check_integrity "$target" || { rm -f "$target"; return 1; }

  ARCHIVE_FILE="$target"
}

# Replaces the live database with the given backup file.
# Leaves the backend stopped; the caller decides when to start it.
restore_db_from() {
  local source="$1"
  local staged="$DB_FILE.restore"

  stop_backend

  cp "$source" "$staged" || return 1
  remove_db_files "$DB_FILE"
  mv -f "$staged" "$DB_FILE" || return 1
}

# Test run, step 1 and 2: move the live database aside, then install the empty template.
prepare_test_db() {
  refuse_if_test_run_active || return 1

  if [ ! -f "$DB_FILE" ] || [ ! -f "$EMPTY_DB_FILE" ]; then
    echo "ERROR: $(basename "$DB_FILE") or $(basename "$EMPTY_DB_FILE") is missing"
    return 1
  fi

  if [ -e "$DB_FILE-journal" ]; then
    echo "ERROR: $(basename "$DB_FILE")-journal exists, so a write may be unfinished."
    echo "Check the database before running tests."
    return 1
  fi

  check_integrity "$EMPTY_DB_FILE" || return 1

  stop_backend

  # Moving the live database is a rename on the same filesystem, not a copy
  mv "$DB_FILE" "$TEMP_BACKUP" || return 1
  DB_REPLACED=1

  cp "$EMPTY_DB_FILE" "$DB_FILE" || return 1
}

# Test run, step 4 and 5: delete the test database, rename the live one back.
restore_live_database() {
  remove_db_files "$DB_FILE"
  mv -f "$TEMP_BACKUP" "$DB_FILE"
}

cleanup_test_run() {
  local exit_code=$?

  if [ "$DB_REPLACED" -eq 1 ]; then
    stop_backend
    if restore_live_database; then
      echo "Live database restored. Temporary backup removed."
      start_backend
    else
      echo "CRITICAL: automatic restore failed. The backend was NOT started."
      echo "Your live database is in: $TEMP_BACKUP"
      echo "Fix manually with the backend stopped:"
      echo "  rm -f \"$DB_FILE\" && mv \"$TEMP_BACKUP\" \"$DB_FILE\""
    fi
  elif [ "$BACKEND_STOP" -eq 1 ]; then
    start_backend
  fi

  exit "$exit_code"
}
