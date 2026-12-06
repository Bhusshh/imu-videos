#!/usr/bin/env bash
# One-time setup in a fresh cloud workspace. Run from the repo root.
set -e
pip install --break-system-packages -q playwright soundfile numpy
python3 -m playwright install chromium >/dev/null 2>&1 || python3 -m playwright install --with-deps chromium
command -v ffmpeg >/dev/null || (apt-get update -qq && apt-get install -y -qq ffmpeg)
git config user.name "IndianMarketUncovered Bot"; git config user.email "bhushangamer50m@gmail.com"
echo "setup ok"
