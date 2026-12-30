#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
node scripts/privacy.cjs
node verify.cjs
node contrast.cjs
node standalone.cjs
node portability.cjs
python3 -B check_phone.py
node scripts/build.cjs
