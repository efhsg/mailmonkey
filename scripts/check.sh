#!/bin/sh
# Syntax checks of the app script and the Outlook connector (.claude/config/project.md →
# Commands). Writes nothing in the repository. Exit 0 only when both pass.
set -eu
cd "$(dirname "$0")/.."

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# inbox-app/index.html has one inline <script>.
sed -n '/<script>/,/<\/script>/p' inbox-app/index.html | sed '1d;$d' >"$tmp/app.js"
[ -s "$tmp/app.js" ] || { echo "FAIL app: no <script> found in inbox-app/index.html" >&2; exit 1; }
node --check "$tmp/app.js"
echo "PASS app syntax"

python3 -I -c 'import sys; compile(open(sys.argv[1], encoding="utf-8").read(), sys.argv[1], "exec")' \
    outlook-connector/outlook_mcp.py
echo "PASS connector syntax"
