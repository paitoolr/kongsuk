#!/usr/bin/env bash
# Antigravity Remote Agent environment setup for paitoolr/kongsuk (Public Web Hub)
# Note: Runs at container startup before user environment variables / Network Secrets are injected.
set -euo pipefail

echo "[Kongsuk Public] Initializing Remote Agent environment..."

python3 --version
git --version

if command -v node >/dev/null 2>&1; then
  node --version
else
  echo "[Kongsuk Public] Note: node not preinstalled; Python validation tools are available."
fi

# Verify core JSON assets are readable and valid at startup
for jf in daily_news.json affiliate_catalog.json labor_welfare_kb.json kb_farmer.json kb_trader.json kb_dj90s.json kb_news.json; do
  if [ -f "$jf" ]; then
    python3 -m json.tool "$jf" >/dev/null
  fi
done

echo "[Kongsuk Public] Environment ready (0 external packages required)."
