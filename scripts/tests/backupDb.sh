#!/usr/bin/env bash
# Archives the live database to data/bkp/ with a timestamp.
# Safe to run while the backend is running.

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
source "$SCRIPT_DIR/testDbLib.sh"

refuse_if_test_run_active || exit 1

if create_archive_backup; then
  echo "Backup created: $(basename "$ARCHIVE_FILE")"
  echo "Location: $BACKUP_DIR"
else
  echo "BACKUP FAILED. Nothing was changed."
  exit 1
fi
