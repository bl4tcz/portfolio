#!/usr/bin/env bash
# Builds the ATS-safe one-page CVs (PDF + DOCX) from cv/*.html into public/.
# Requires: chromium, uv, qpdf, python3, poppler (pdfinfo), libreoffice (only to
# check that the DOCX also fits on one page).
set -euo pipefail
cd "$(dirname "$0")/.."

pages() { pdfinfo "$1" | awk '/^Pages:/ {print $2}'; }

build() {
  local src="$1" out="$2" tmp
  tmp="$(mktemp -d)"
  trap 'rm -rf "$tmp"' RETURN

  chromium --headless=new --disable-gpu --no-pdf-header-footer --export-tagged-pdf \
    --print-to-pdf="public/${out}.pdf" "file://$PWD/cv/${src}.html" 2>/dev/null
  python3 scripts/set-pdf-info.py "public/${out}.pdf" "cv/${src}.html"
  uv run --quiet --no-project --with python-docx==1.1.2 \
    python scripts/build-docx.py "cv/${src}.html" "public/${out}.docx"

  soffice --headless --convert-to pdf --outdir "$tmp" "public/${out}.docx" >/dev/null 2>&1
  local pdf_pages docx_pages
  pdf_pages="$(pages "public/${out}.pdf")"
  docx_pages="$(pages "$tmp/${out}.pdf")"
  if [ "$pdf_pages" != "1" ] || [ "$docx_pages" != "1" ]; then
    echo "ERROR: ${out} must be 1 page (pdf: ${pdf_pages}, docx: ${docx_pages})" >&2
    exit 1
  fi
  echo "ok: public/${out}.pdf + public/${out}.docx (1 page each)"
}

build en Bryant_Caballero
build es Bryant_Caballero_ES
