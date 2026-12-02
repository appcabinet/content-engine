#!/usr/bin/env bash
# Bake a headline onto a clean thumbnail image with headless Chrome.
# Usage: render.sh <bg-image> <out.png> "<line 1>" ["<line 2>"] ["<line 3>"] [-- hl=2 side=left mode=dark]
# Output is 3840x2160 (1920x1080 layout at 2x).
set -euo pipefail

bg=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
out=$2; shift 2
lines=(); opts=()
while [ $# -gt 0 ]; do
  if [ "$1" = "--" ]; then shift; opts=("$@"); break; fi
  lines+=("$1"); shift
done

enc() { python3 -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1], safe=""))' "$1"; }
query="bg=$(enc "file://$bg")"
for i in "${!lines[@]}"; do query+="&l$((i + 1))=$(enc "${lines[$i]}")"; done
for o in "${opts[@]}"; do query+="&$o"; done

here=$(cd "$(dirname "$0")" && pwd)
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$chrome" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --window-size=1920,1080 --force-device-scale-factor=2 --virtual-time-budget=5000 \
  --screenshot="$out" "file://$here/overlay.html?$query" 2>/dev/null
echo "$out"
