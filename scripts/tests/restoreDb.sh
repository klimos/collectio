#!/usr/bin/env bash
# Lets you choose a backup from data/bkp/ and restore it as the live database.
# The current database is archived first, so the restore can be undone.

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
source "$SCRIPT_DIR/testDbLib.sh"

refuse_if_test_run_active || exit 1

shopt -s nullglob
backups=("$BACKUP_DIR"/collectio.db.bkp.*)
shopt -u nullglob

if [ ${#backups[@]} -eq 0 ]; then
  echo "No backups found in $BACKUP_DIR"
  exit 1
fi

echo "Available backups (oldest first):"
PS3="Choose a backup number: "
select choice in "${backups[@]}" "Quit"; do
  if [ "$choice" = "Quit" ]; then
    echo "Nothing restored."
    exit 0
  fi
  if [ -n "$choice" ]; then
    SOURCE="$choice"
    break
  fi
done

echo "Checking $(basename "$SOURCE")..."
if ! check_integrity "$SOURCE"; then
  echo "The selected backup is corrupt. Nothing was changed."
  exit 1
fi

read -r -p "Restore $(basename "$SOURCE") over the current database? [y/N] " answer
if [ "$answer" != "y" ] && [ "$answer" != "Y" ]; then
  echo "Cancelled. Nothing was changed."
  exit 0
fi

# Archive the current database before overwriting it
if ! create_archive_backup; then
  echo "Could not archive the current database. Nothing was changed."
  exit 1
fi
echo "Current database archived as $(basename "$ARCHIVE_FILE")"

if restore_db_from "$SOURCE"; then
  start_backend
  if wait_for_backend; then
    echo "Restore complete."
  else
    echo "Restore complete, but /health did not respond."
    exit 1
  fi
else
  echo "RESTORE FAILED. Your previous database is archived as $(basename "$ARCHIVE_FILE")"
  echo "The backend was NOT started."
  exit 1
fi
