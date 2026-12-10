#!/bin/sh
# Copy the connector from this repository to its installed location, so the Claude desktop app
# runs the committed version. The sign-in token cache is not touched.
#
#   sh outlook-connector/install.sh          install or update
#   sh outlook-connector/install.sh --check  only report whether the installed copy is current
set -eu

src=$(cd "$(dirname "$0")" && pwd)
dest="$HOME/.local/share/outlook-connector"
files="outlook_mcp.py requirements.txt SETUP.md"

differs() {
    [ -f "$dest/$1" ] && cmp -s "$src/$1" "$dest/$1" && return 1
    return 0
}

if [ "${1:-}" = "--check" ]; then
    stale=""
    for f in $files; do differs "$f" && stale="$stale $f"; done
    if [ -z "$stale" ]; then echo "Installed connector is current."; exit 0; fi
    echo "Installed connector differs:$stale"; exit 1
fi

mkdir -p "$dest"
deps_changed=0
differs requirements.txt && deps_changed=1
changed=""
for f in $files; do
    if differs "$f"; then cp "$src/$f" "$dest/$f"; changed="$changed $f"; fi
done

if [ ! -x "$dest/.venv/bin/python" ]; then
    python3 -m venv --without-pip "$dest/.venv"
    deps_changed=1
fi
if [ "$deps_changed" = 1 ]; then
    pip3 --python "$dest/.venv/bin/python" install -q -r "$dest/requirements.txt"
fi
"$dest/.venv/bin/python" -m py_compile "$dest/outlook_mcp.py"

if [ -z "$changed" ]; then
    echo "Installed connector was already current."
else
    echo "Updated:$changed"
    echo "Restart the Claude desktop app to load the new connector."
fi
