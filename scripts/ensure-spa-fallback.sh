#!/usr/bin/env bash
# Ensure nginx serves index.html for Vue history routes (/guide, /docs, /about-us, …).
set -euo pipefail

SITE_ROOT="${1:-/www/wwwroot/bbhyperliquid.cam}"
DOMAIN="${2:-bbhyperliquid.cam}"

conf=""
for candidate in \
  "/www/server/panel/vhost/nginx/${DOMAIN}.conf" \
  "/www/server/panel/vhost/nginx/html_${DOMAIN}.conf" \
  "/etc/nginx/conf.d/${DOMAIN}.conf" \
  "/etc/nginx/sites-enabled/${DOMAIN}" \
  "/etc/nginx/sites-available/${DOMAIN}"
do
  if [[ -f "$candidate" ]]; then
    conf="$candidate"
    break
  fi
done

if [[ -z "$conf" ]]; then
  conf="$(grep -Rsl --include='*.conf' "$DOMAIN" /www/server/panel/vhost/nginx /etc/nginx 2>/dev/null | head -n1 || true)"
fi

if [[ -z "$conf" || ! -f "$conf" ]]; then
  echo "nginx site config for ${DOMAIN} not found" >&2
  exit 1
fi

echo "patching ${conf}"

if grep -qE 'try_files\s+\$uri\s+\$uri/\s+/index\.html' "$conf"; then
  echo "SPA try_files already present"
else
  python3 - "$conf" "$SITE_ROOT" <<'PY'
import pathlib, re, sys
path = pathlib.Path(sys.argv[1])
root = sys.argv[2].rstrip('/')
text = path.read_text(encoding='utf-8')
block = f"""
    location / {{
        root {root};
        try_files $uri $uri/ /index.html;
    }}
"""
# Prefer replacing an existing bare `location / { ... }`
pattern = re.compile(r'location\s+/\s*\{[^{}]*\}', re.S)
if pattern.search(text):
    text = pattern.sub(block.strip(), text, count=1)
else:
    # Insert before the last closing brace of the first server block
    idx = text.find('server')
    end = text.rfind('}')
    if idx < 0 or end < 0:
        raise SystemExit('could not locate server block to patch')
    text = text[:end] + block + '\n' + text[end:]
path.write_text(text, encoding='utf-8')
print('inserted SPA try_files')
PY
fi

if command -v nginx >/dev/null 2>&1; then
  nginx -t
  if command -v systemctl >/dev/null 2>&1; then
    systemctl reload nginx || nginx -s reload
  else
    nginx -s reload
  fi
  echo "nginx reloaded"
else
  echo "nginx binary not found; config patched, reload manually" >&2
fi
