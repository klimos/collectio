#!/usr/bin/env bash

set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"
DATA_DIR="$ROOT_DIR/data"

BACKUP_FILE="$DATA_DIR/collectio.db.bkp"

echo "Creating database backup..."

# --- Preserve existing backup ---
if [ -f "$BACKUP_FILE" ]; then
  TIMESTAMP=$(date +"%Y%m%d-%H%M%S")
  ARCHIVE_FILE="$DATA_DIR/bkp/collectio.db.bkp.$TIMESTAMP"

  echo "Existing backup found"
  echo "Archiving to: bkp/$(basename "$ARCHIVE_FILE")"

  cp "$BACKUP_FILE" "$ARCHIVE_FILE"
fi

# --- Create new backup ---
cp "$DATA_DIR/collectio.db" "$BACKUP_FILE"

echo "Database backup created successfully"
echo "Backup file: $BACKUP_FILE"
