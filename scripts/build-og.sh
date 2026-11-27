#!/usr/bin/env bash
# Renders the 1200x630 Open Graph / Twitter card image to public/og.png.
set -euo pipefail
cd "$(dirname "$0")/.."
chromium --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --screenshot="$PWD/public/og.png" \
  "file://$PWD/scripts/og/og.html" 2>/dev/null
file public/og.png
