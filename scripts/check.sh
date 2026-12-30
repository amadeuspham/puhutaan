#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
node scripts/privacy.cjs
node verify.cjs
node contrast.cjs
node standalone.cjs
node scripts/build.cjs
node portability.cjs --pages
node tests/placement.cjs
python3 -B check_phone.py
