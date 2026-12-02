#!/usr/bin/env bash
# Re-download only the Eden MCP reference files this skill uses, and show what changed.
# Eden's other references (store, scheduling, routines, Custom AI...) are deliberately left out.
set -euo pipefail

DIR="$(cd "$(dirname "$0")/../references/eden" && pwd)"
BASE="https://eden.so/skills/eden-mcp/references"
FILES=(workspace-and-social.md errors.md connection-and-auth.md)

changed=0
for f in "${FILES[@]}"; do
  tmp="$(mktemp)"
  if ! curl -fsSL "$BASE/$f" -o "$tmp"; then
    echo "failed: $f (kept the local copy)"; rm -f "$tmp"; continue
  fi
  if [[ -f "$DIR/$f" ]] && cmp -s "$tmp" "$DIR/$f"; then
    echo "unchanged: $f"; rm -f "$tmp"
  else
    [[ -f "$DIR/$f" ]] && diff -u "$DIR/$f" "$tmp" | head -60 || true
    mv "$tmp" "$DIR/$f"; chmod 644 "$DIR/$f"; echo "updated: $f"; changed=1
  fi
done

date +%Y-%m-%d > "$DIR/.synced"
[[ $changed -eq 1 ]] && echo "Eden references changed: check SKILL.md still matches."
exit 0
