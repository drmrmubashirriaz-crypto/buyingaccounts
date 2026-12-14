#!/usr/bin/env python3
"""Stamp partials/header.html and partials/footer.html into every site page.

Edit the partials, then run:
  python3 tools/sync-chrome.py

Markers in each HTML file:
  <!-- SITE_HEADER_START --> ... <!-- SITE_HEADER_END -->
  <!-- SITE_FOOTER_START --> ... <!-- SITE_FOOTER_END -->
"""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PARTIALS = ROOT / "partials"
PAGES = [
    ROOT / "index.html",
    ROOT / "buy-instagram-accounts.html",
    ROOT / "buy-linkedin-accounts.html",
]


def indent_block(text: str, spaces: int) -> str:
    pad = " " * spaces
    lines = text.strip("\n").splitlines()
    return "\n".join(pad + line if line.strip() else line for line in lines)


def stamp(page: Path, header: str, footer: str) -> None:
    raw = page.read_text()
    # Guide pages use .page with 6-space indent; home uses .site with 6-space too
    h = indent_block(header, 6)
    f = indent_block(footer, 6)

    if "<!-- SITE_HEADER_START -->" not in raw:
        raise SystemExit(f"Missing header markers in {page.name}")
    if "<!-- SITE_FOOTER_START -->" not in raw:
        raise SystemExit(f"Missing footer markers in {page.name}")

    raw = re.sub(
        r"<!-- SITE_HEADER_START -->.*?<!-- SITE_HEADER_END -->",
        f"<!-- SITE_HEADER_START -->\n{h}\n      <!-- SITE_HEADER_END -->",
        raw,
        count=1,
        flags=re.S,
    )
    raw = re.sub(
        r"<!-- SITE_FOOTER_START -->.*?<!-- SITE_FOOTER_END -->",
        f"<!-- SITE_FOOTER_START -->\n{f}\n      <!-- SITE_FOOTER_END -->",
        raw,
        count=1,
        flags=re.S,
    )
    page.write_text(raw)
    print(f"synced {page.name}")


def main() -> None:
    header = (PARTIALS / "header.html").read_text()
    footer = (PARTIALS / "footer.html").read_text()
    for page in PAGES:
        if not page.exists():
            raise SystemExit(f"Missing page {page}")
        stamp(page, header, footer)


if __name__ == "__main__":
    main()
