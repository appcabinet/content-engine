#!/usr/bin/env bash
# Scaffold a new content piece: content/{mm-yyyy}/{title}/ with library/, channels/, exports/.
# Usage: new.sh "<title>" [series]   → prints the folder path
set -euo pipefail
[ $# -ge 1 ] || { echo "usage: new.sh \"<title>\" [series]" >&2; exit 1; }

slug() { printf '%s' "$1" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+|-+$//g'; }

root="$(cd "$(dirname "$0")/../../../.." && pwd)"
dir="$root/content/$(date +%m-%Y)"
[ $# -ge 2 ] && dir="$dir/$(slug "$2")"
dir="$dir/$(slug "$1")"

[ -e "$dir" ] && { echo "exists: ${dir#$root/}" >&2; exit 1; }
mkdir -p "$dir"/{library,channels,exports}
echo "${dir#$root/}"
