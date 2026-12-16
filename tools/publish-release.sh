#!/usr/bin/env bash
# Publish release/<version>/ to GitHub and check the copy on GitLab: docs/releasing.md.
#
#   tools/publish-release.sh VERSION [--not-latest]
#   tools/publish-release.sh VERSION --check-gitlab   only wait for GitLab and compare its files
#
# Needs the tag pushed to both hosts, a draft GitHub release for it, and the macOS workflow
# finished (its .dmg files are fetched from that draft). Writes SHA256SUMS.txt, uploads every
# file to the GitHub release and publishes it with docs/releases/VERSION.md as notes, links made
# absolute. The owner's mirror then copies the release to GitLab by itself: this waits for it,
# downloads every file there without signing in and compares it with SHA256SUMS.txt.
set -euo pipefail

version="${1:?version, e.g. 1.1.4}"
latest=true
check_only=
case "${2:-}" in
  "") ;;
  --not-latest) latest=false ;;
  --check-gitlab) check_only=1 ;;
  *) echo "Usage: $0 VERSION [--not-latest | --check-gitlab]" >&2; exit 2 ;;
esac
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
dir="$root/release/$version"
notes="$root/docs/releases/$version.md"
gitlab="https://gitlab.com/api/v4/projects/88353354/releases/v$version"
[ -d "$dir" ] && [ -f "$notes" ] || { echo "Missing $dir or $notes" >&2; exit 1; }
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

cd "$dir"
if [ -z "$check_only" ]; then
gh release download "v$version" --repo NostalgiaRealm/A2-Racer-4 --clobber --pattern '*.dmg' --pattern 'integrity-darwin*'
ls -1 | grep -v -e '^SHA256SUMS.txt$' -e '\.blockmap$' -e '\.yml$' -e '\.zip$' | LC_ALL=C sort | xargs -d '\n' sha256sum > SHA256SUMS.txt
echo "$version: $(wc -l < SHA256SUMS.txt) files, $(grep -h Tree integrity-*.json | sort -u | wc -l) distinct game tree hash"

python3 -I - "$notes" "$work/notes.md" "$version" <<'PY'
import re, sys
src, out, v = sys.argv[1:4]
base = 'https://github.com/NostalgiaRealm/A2-Racer-4/blob/v%s/' % v
t = open(src).read().replace('](../../CHANGELOG.md)', '](%sCHANGELOG.md)' % base)
t = re.sub(r'\]\(\.\./([a-z-]+\.md)\)', lambda m: '](%sdocs/%s)' % (base, m.group(1)), t)
t = re.sub(r'\]\(([0-9.]+\.md)\)', lambda m: '](%sdocs/releases/%s)' % (base, m.group(1)), t)
assert '](../' not in t
open(out, 'w').write(t)
PY

gh release upload "v$version" ./* --repo NostalgiaRealm/A2-Racer-4 --clobber
gh release edit "v$version" --repo NostalgiaRealm/A2-Racer-4 --draft=false --latest="$latest" \
  --title "A2 Racer 4 v$version" --notes-file "$work/notes.md" >/dev/null

fi

# The mirror adds the files one by one, about 5 minutes in all.
want=$(($(wc -l < SHA256SUMS.txt) + 1))
echo "Waiting for the GitLab mirror: $want files"
for _ in $(seq 60); do
  curl -sS "$gitlab" | python3 -I -c "
import json, sys
for l in json.load(sys.stdin).get('assets', {}).get('links', []): print(l['name'], l['direct_asset_url'])" > "$work/links" || : > "$work/links"
  [ "$(wc -l < "$work/links")" -ge "$want" ] && break
  sleep 15
done
have=$(wc -l < "$work/links")
[ "$have" -ge "$want" ] || { echo "GitLab has $have of $want files after 15 minutes: check the mirror, then run $0 $version --check-gitlab" >&2; exit 1; }
failed=
while read -r sum name; do
  url=$(awk -v n="$name" '$1 == n { print $2 }' "$work/links")
  got=$([ -n "$url" ] && curl -sfL "$url" | sha256sum | cut -d' ' -f1) || got=unreachable
  if [ "$got" = "$sum" ]; then echo "   $name: matches"
  else echo "   $name: differs or missing on GitLab" >&2; failed=1; fi
done < <(cat SHA256SUMS.txt; sha256sum SHA256SUMS.txt)
[ -z "$failed" ] || exit 1
echo "GitLab: all $want files match."
