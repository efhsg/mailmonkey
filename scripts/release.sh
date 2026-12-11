#!/bin/sh
# Release of a PromptManager Loop (`release_command` in .ai/loop.json), run in the main
# directory after the owner accepted the version: `sh scripts/release.sh <branch>`.
# Merges the branch into main with --no-ff, so the Loop's commit stays an ancestor of main,
# and pushes. Publishing the artifact stays a separate step: /publish in a Claude desktop
# session (.claude/rules/publishing.md).
#
# Only a branch that already contains main is merged, so main gets exactly the checked tree.
# A failed push resets main to where it was. Only a success writes the deploy log
# artifacts/deploy-<UTC>.log, with the line PromptManager reads:
#   <time> DEPLOY GESLAAGD: origin/main op <new commit>; back-up: previous main <old commit>
# Repeatable: a branch already in main is not merged again; an unpushed main is pushed.
#
# Exit: 0 released; 1 failed after a change (main reset when the push failed);
# 2 refused, nothing changed; 3 main moved: merge main into the branch and check again.
# Log of every run: artifacts/release-<UTC>.log.
set -u

[ $# -eq 1 ] && [ -n "$1" ] || { echo "Usage: sh scripts/release.sh <branch>" >&2; exit 2; }
branch=$1

root=$(cd "$(dirname "$0")/.." && pwd -P) || exit 2
cd "$root" || exit 2
mkdir -p artifacts || exit 2
started=$(date -u +%Y%m%dT%H%M%SZ)
log="$root/artifacts/release-$started.log"
(set -C && : >"$log") 2>/dev/null || { echo "Refused: $log exists; another release started this second." >&2; exit 2; }

ts() { date -u +%Y-%m-%dT%H:%M:%SZ; }
say() { printf '%s %s\n' "$(ts)" "$*" | tee -a "$log"; }
run() { say "\$ $*"; "$@" >>"$log" 2>&1; }
end() { say "$2"; say "Log: $log"; exit "$1"; }
refuse() { end 2 "Refused, nothing changed: $*"; }
short() { git rev-parse --short "$1"; }

say "mailmonkey release of $branch"

[ "$(git rev-parse --path-format=absolute --git-dir)" = "$(git rev-parse --path-format=absolute --git-common-dir)" ] ||
    refuse "$root is a linked worktree; run the script in the main directory"
[ "$(git symbolic-ref -q --short HEAD)" = main ] || refuse "the main directory is not on main"
target=$(git rev-parse --verify -q "refs/heads/$branch^{commit}") || refuse "no local branch $branch"
run git fetch --quiet origin main || refuse "origin/main cannot be fetched"
remote=$(git rev-parse refs/remotes/origin/main)
git merge-base --is-ancestor "$remote" HEAD || refuse "main is behind origin/main; pull first"
before=$(git rev-parse HEAD)

if git merge-base --is-ancestor "$target" HEAD; then
    say "$branch is already in main"
else
    git merge-base --is-ancestor HEAD "$target" ||
        end 3 "Main moved, nothing changed: merge main into $branch and check again."
    if ! run git merge --no-ff -m "CHG: Merge accepted Loop branch $branch" "$target"; then
        git merge --abort >/dev/null 2>&1
        refuse "git merge refused (see the log), for example because local changes would be overwritten"
    fi
fi

if [ "$(git rev-parse HEAD)" != "$remote" ]; then
    if ! run git push origin main; then
        git reset --quiet --keep "$before" >>"$log" 2>&1
        end 1 "RELEASE FAILED: push refused; main is back at $(short HEAD)."
    fi
fi

# The first commit on main that contains the branch; its first parent is the backup.
merge=$(git rev-list --first-parent --reverse "$target..HEAD" | while IFS= read -r commit; do
    if git merge-base --is-ancestor "$target" "$commit"; then echo "$commit"; break; fi
done)
merge=${merge:-$target}
backup=$(short "$merge^1")
new=$(short HEAD)

deploy="$root/artifacts/deploy-$started.log"
printf '%s DEPLOY GESLAAGD: origin/main op %s; back-up: previous main %s\n' "$(ts)" "$new" "$backup" >"$deploy"
say "DEPLOY GESLAAGD: origin/main op $new; back-up: previous main $backup"
say "Back-up: previous main $backup; restore with git revert -m 1 $(short "$merge") if needed."
if [ -n "$(git diff --name-only "$backup" HEAD -- outlook-connector/)" ]; then
    say "The Outlook connector changed: update its installed copy yourself (.claude/config/publishing.md)."
fi
say "Publishing is still needed: run /publish in a Claude desktop session, then reopen the Inbox Manager window."
end 0 "RELEASE GESLAAGD: $new is on main and pushed."
