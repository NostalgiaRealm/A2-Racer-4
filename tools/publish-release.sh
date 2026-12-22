#!/usr/bin/env bash
# Publish release/<version>/ to GitHub and check the copy on GitLab: docs/releasing.md.
#
#   tools/publish-release.sh VERSION [--not-latest]
#   tools/publish-release.sh VERSION --gitlab         only the GitLab part, after GitHub is published
#   tools/publish-release.sh VERSION --check-gitlab   only compare the files on GitLab
#
# Needs the tag pushed to both hosts, a draft GitHub release for it, and the macOS workflow
# finished (its .dmg files are fetched from that draft). Writes SHA256SUMS.txt, uploads every
# file to the GitHub release and publishes it with docs/releases/VERSION.md as notes, links made
# absolute. Then GitLab straight away, without waiting for the owner's mirror: the files go to the
# generic package registry under a2-racer-4/<tag> and a release links them (an existing GitLab release
# for the tag is kept). Every file there is downloaded without signing in and compared with SHA256SUMS.txt.
set -euo pipefail

version="${1:?version, e.g. 1.1.4}"
latest=true
check_only=
gitlab_only=
case "${2:-}" in
  "") ;;
  --not-latest) latest=false ;;
  --check-gitlab) check_only=1 ;;
  --gitlab) gitlab_only=1 ;;
  *) echo "Usage: $0 VERSION [--not-latest | --gitlab | --check-gitlab]" >&2; exit 2 ;;
esac
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
dir="$root/release/$version"
notes="$root/docs/releases/$version.md"
api=https://gitlab.com/api/v4/projects/88353354
gitlab="$api/releases/v$version"
[ -d "$dir" ] && [ -f "$notes" ] || { echo "Missing $dir or $notes" >&2; exit 1; }
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

cd "$dir"
if [ -z "$check_only" ]; then
if [ -z "$gitlab_only" ]; then
# A2R4_SKIP_MAC=1 publishes without waiting for the macOS workflow; its upload adds the .dmg files later.
[ -n "${A2R4_SKIP_MAC:-}" ] || gh release download "v$version" --repo NostalgiaRealm/A2-Racer-4 --clobber --pattern '*.dmg' --pattern 'integrity-darwin*'
ls -1 | grep -v -e '^SHA256SUMS.txt$' -e '\.blockmap$' -e '\.yml$' -e '\.zip$' | LC_ALL=C sort | xargs -d '\n' sha256sum > SHA256SUMS.txt
echo "$version: $(wc -l < SHA256SUMS.txt) files, $(grep -h Tree integrity-*.json | sort -u | wc -l) distinct game tree hash"
fi

python3 -I - "$notes" "$work/notes.md" "$version" <<'PY'
import re, sys
src, out, v = sys.argv[1:4]
base = 'https://github.com/NostalgiaRealm/A2-Racer-4/blob/v%s/' % v
t = open(src).read().replace('](../../CHANGELOG.md)', '](%sCHANGELOG.md)' % base)
t = re.sub(r'\]\(\.\./([a-z-]+\.md(?:#[a-z0-9-]+)?)\)', lambda m: '](%sdocs/%s)' % (base, m.group(1)), t)
t = re.sub(r'\]\(([0-9.]+\.md)\)', lambda m: '](%sdocs/releases/%s)' % (base, m.group(1)), t)
assert '](../' not in t
open(out, 'w').write(t)
PY

if [ -z "$gitlab_only" ]; then
gh release upload "v$version" ./* --repo NostalgiaRealm/A2-Racer-4 --clobber
gh release edit "v$version" --repo NostalgiaRealm/A2-Racer-4 --draft=false --latest="$latest" \
  --title "A2 Racer 4 v$version" --notes-file "$work/notes.md" >/dev/null
fi

# GitLab: no waiting for the owner's mirror (Rick, 2026-12-16). An existing release is kept.
if curl -sSf "$gitlab" >/dev/null 2>&1; then echo "GitLab: release exists, checking it"
else
  echo "GitLab: uploading"
  token=$(glab config get token --host gitlab.com 2>/dev/null || "$HOME/.local/bin/glab" config get token --host gitlab.com)
  for f in *; do
    code=$(curl -sS -o /dev/null -w '%{http_code}' -H "PRIVATE-TOKEN: $token" --upload-file "$f" "$api/packages/generic/a2-racer-4/v$version/$f")
    [ "$code" = 201 ] || { echo "GitLab upload $f: $code" >&2; exit 1; }
  done
  python3 -I - "$work/notes.md" "$version" > "$work/release.json" <<'PY2'
import json, os, sys
notes, v = sys.argv[1:3]
base = 'https://gitlab.com/api/v4/projects/88353354/packages/generic/a2-racer-4/v%s/' % v
files = sorted(f for f in os.listdir('.') if os.path.isfile(f))
print(json.dumps({'name': 'A2 Racer 4 v' + v, 'tag_name': 'v' + v, 'description': open(notes).read(),
                  'assets': {'links': [{'name': f, 'url': base + f, 'direct_asset_path': '/' + f, 'link_type': 'other'} for f in files]}}))
PY2
  curl -sS -H "PRIVATE-TOKEN: $token" -H 'Content-Type: application/json' -X POST --data @"$work/release.json" "$api/releases" \
    | python3 -I -c "import json,sys; d=json.load(sys.stdin); print('GitLab', d.get('message') or (d['tag_name'], d['commit']['id'][:12], len(d['assets']['links'])))"
fi
fi

want=$(($(wc -l < SHA256SUMS.txt) + 1))
echo "Checking GitLab: $want files"
for _ in $(seq 60); do
  curl -sS "$gitlab" | python3 -I -c "
import json, sys
for l in json.load(sys.stdin).get('assets', {}).get('links', []): print(l['name'], l['direct_asset_url'])" > "$work/links" || : > "$work/links"
  [ "$(wc -l < "$work/links")" -ge "$want" ] && break
  sleep 15
done
have=$(wc -l < "$work/links")
[ "$have" -ge "$want" ] || { echo "GitLab has $have of $want files after 15 minutes: run $0 $version --check-gitlab" >&2; exit 1; }
failed=
while read -r sum name; do
  url=$(awk -v n="$name" '$1 == n { print $2 }' "$work/links")
  got=$([ -n "$url" ] && curl -sfL "$url" | sha256sum | cut -d' ' -f1) || got=unreachable
  if [ "$got" = "$sum" ]; then echo "   $name: matches"
  else echo "   $name: differs or missing on GitLab" >&2; failed=1; fi
done < <(cat SHA256SUMS.txt; sha256sum SHA256SUMS.txt)
[ -z "$failed" ] || exit 1
echo "GitLab: all $want files match."
