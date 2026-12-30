#!/bin/sh
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null 2>&1; then
  echo "This optional helper needs Python 3. See START-HERE.md."
  exit 1
fi
exec python3 serve_phone.py

