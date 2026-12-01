#!/bin/sh
cd "$(dirname "$0")/.." && python3 build.py && node tests/flows.js && node tests/offline.js || exit 1
for v in "light 390 844" "dark 390 844" "light 1280 800"; do for i in 0 1 2 3; do node tests/click.js $v 4 $i & done; wait; done
