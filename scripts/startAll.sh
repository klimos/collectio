#!/usr/bin/env bash

set +e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"


echo "======================================"
echo "Starting Collectio system"
echo "======================================"
echo


# --- Start Spring Boot ---
echo "[Spring Boot]"
"$SCRIPT_DIR/springStart.sh"
echo


# --- Start Angular Frontend ---
echo "[Angular Frontend]"
"$SCRIPT_DIR/ngStart.sh"
echo


# --- Verify final system state ---
echo "======================================"
echo "Verifying system status..."
echo

"$SCRIPT_DIR/springStatus.sh" > /dev/null 2>&1
SPRING_STATUS=$?

"$SCRIPT_DIR/ngStatus.sh" > /dev/null 2>&1
NG_STATUS=$?


# --- Final result ---
if [ $SPRING_STATUS -eq 0 ] && [ $NG_STATUS -eq 0 ]; then
  echo "SYSTEM START: SUCCESS"
else
  echo "SYSTEM START: FAILED"
  echo

  echo "Services DOWN:"

  if [ $SPRING_STATUS -ne 0 ]; then
    echo "- Spring Boot"
  fi

  if [ $NG_STATUS -ne 0 ]; then
    echo "- Angular Frontend"
  fi

  exit 1
fi

exit 0
