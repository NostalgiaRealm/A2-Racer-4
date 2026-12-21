#!/usr/bin/env bash
# Sends visitors of the old Autobahn Raser III address to the German edition of this port.
# Run as root on the server, after the merged port is live at /a2racer4/; safe to run again.
#
#   sudo bash server-redirect-autobahnraser3.sh
#
# /autobahnraser3, /autobahnraser3/ and /autobahnraser3/index.html answer 301 with
# /a2racer4/?edition=de. Every other file under /autobahnraser3/ stays served, so a tab that is
# still open on the old port keeps loading its code and race archive. German saves and settings
# carry over by themselves: same origin, and the port keeps the old names (IndexedDB
# autobahnraser3, localStorage autobahnraser3.settings).
#
# It refuses to run while /a2racer4/ does not serve the German edition, and changes nothing for
# the other games. The site file is backed up first and put back if nginx -t fails.
set -euo pipefail

site=/etc/nginx/sites-available/games.nostalgiarealm.com
url=https://games.nostalgiarealm.com
target='/a2racer4/?edition=de'
[ "$(id -u)" = 0 ] || { echo "Run this as root (sudo)." >&2; exit 1; }
[ -f "$site" ] || { echo "Missing $site" >&2; exit 1; }

echo "== Checking that $url/a2racer4/ serves the German edition"
code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 "$url/a2racer4/editions/de/assets.json") || code=000
[ "$code" = 200 ] || { echo "   Not yet (editions/de/assets.json: $code). Deploy the merged port first." >&2; exit 1; }
echo "   yes"

if grep -qF "return 301 $target;" "$site"; then
  echo "== The redirect is already in the site"
else
  backup="$site.bak-$(date +%F-%H%M%S)-autobahnraser3-redirect"
  cp -a "$site" "$backup"
  echo "== Adding the redirect (backup: $backup)"
  python3 -I - "$site" "$target" <<'EOF'
import sys
path, target = sys.argv[1], sys.argv[2]
s = open(path).read()
old = ('    location = /autobahnraser3 {\n'
       '        return 301 /autobahnraser3/$is_args$args;\n'
       '    }\n')
assert s.count(old) == 1, 'the /autobahnraser3 block is not as expected'
new = ''.join(
    f'    location = {p} {{\n        return 301 {target};\n    }}\n\n'
    for p in ('/autobahnraser3', '/autobahnraser3/', '/autobahnraser3/index.html'))
s = s.replace('    # Autobahn Raser III.\n',
              '    # Autobahn Raser III: now the German edition of A2 Racer 4. The old files stay\n'
              '    # for tabs that are still open on them.\n')
s = s.replace(old, new.rstrip('\n') + '\n')
open(path, 'w').write(s)
EOF
  if nginx -t; then
    systemctl reload nginx
  else
    echo "nginx -t failed: restoring $backup" >&2
    cp -a "$backup" "$site"
    exit 1
  fi
fi

echo "== Checking"
# A reload lets the old workers finish first: ask again for up to 20 s.
for p in /autobahnraser3 /autobahnraser3/ /autobahnraser3/index.html; do
  for try in $(seq 1 20); do
    got=$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' --max-time 30 "$url$p")
    [ "$got" = "301 $url$target" ] && break
    sleep 1
  done
  echo "   $p -> $got"
  [ "$got" = "301 $url$target" ] || { echo "   unexpected answer" >&2; exit 1; }
done
code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 "$url/autobahnraser3/src/main.js")
echo "   /autobahnraser3/src/main.js -> $code (kept for open tabs)"
echo "== Done"
