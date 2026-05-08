#!/usr/bin/env bash

set +e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"


echo "======================================"
echo "Collectio system status"
echo "======================================"
echo


# --- Spring Boot status ---
echo "[Spring Boot]"
"$SCRIPT_DIR/springStatus.sh"
SPRING_STATUS=$?
echo


# --- Angular status ---
echo "[Angular Frontend]"
"$SCRIPT_DIR/ngStatus.sh"
NG_STATUS=$?
echo


# --- System state evaluation ---
echo "======================================"

if [ $SPRING_STATUS -eq 0 ] && [ $NG_STATUS -eq 0 ]; then
  echo "SYSTEM STATUS: UP"
elif [ $SPRING_STATUS -ne 0 ] && [ $NG_STATUS -ne 0 ]; then
  echo "SYSTEM STATUS: DOWN"
else
  echo "SYSTEM STATUS: DEGRADED"
fi

exit 0
