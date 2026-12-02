#!/usr/bin/env bash
# Regenerates the public resume PDFs from the HTML sources with headless Chrome.
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$DIR/.." && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"

render() {
  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
    --print-to-pdf="$2" "file://$DIR/$1" 2>/dev/null
  python3 "$DIR/set-metadata.py" "$DIR/$1" "$2"
  echo "wrote $2"
}

render resume-en.html "$ROOT/public/Richard-Rodas-Resume.pdf"
render resume-es.html "$ROOT/public/Richard-Rodas-CV-ES.pdf"
