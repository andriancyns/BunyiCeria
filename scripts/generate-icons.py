#!/usr/bin/env python3
"""Render crisp BunyiCeria PWA PNG icons from the master logo SVGs via rsvg-convert."""
import os
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = os.getcwd()
ICONS_DIR = os.path.join(ROOT, "public", "icons")
MASTER_ANY = os.path.join(ICONS_DIR, "bunyiceria-logo.svg")
MASTER_MASKABLE = os.path.join(ICONS_DIR, "bunyiceria-maskable.svg")


def render_svg(svg_path: str, out_path: str, size: int) -> None:
    subprocess.run(
        [
            "rsvg-convert",
            "-w",
            str(size),
            "-h",
            str(size),
            "-o",
            out_path,
            svg_path,
        ],
        check=True,
    )
    print(
        f"[generate-icons] {os.path.basename(out_path)} ({size}x{size}) -> {os.path.getsize(out_path)} bytes"
    )


def build_apple_touch_svg() -> str:
    """Full-bleed opaque version of the maskable SVG with a slightly larger mascot for iOS."""
    with open(MASTER_MASKABLE, "r", encoding="utf-8") as f:
        svg = f.read()
    # Increase safe-zone scale from 0.76 to 0.88 for iOS home screen icons
    updated, count = re.subn(
        r'translate\(120, 122\) scale\(0\.76\)',
        'translate(120, 122) scale(0.88)',
        svg,
        count=1,
    )
    if count != 1:
        raise RuntimeError("Could not adjust mascot scale for apple-touch-icon")
    return updated


def main() -> None:
    if not shutil.which("rsvg-convert"):
        print(
            "[generate-icons] Error: 'rsvg-convert' not found. Install librsvg (e.g. brew install librsvg).",
            file=sys.stderr,
        )
        sys.exit(1)

    for path in (MASTER_ANY, MASTER_MASKABLE):
        if not os.path.exists(path):
            print(f"[generate-icons] Missing master SVG: {path}", file=sys.stderr)
            sys.exit(1)

    os.makedirs(ICONS_DIR, exist_ok=True)

    render_svg(MASTER_ANY, os.path.join(ICONS_DIR, "icon-192.png"), 192)
    render_svg(MASTER_ANY, os.path.join(ICONS_DIR, "icon-512.png"), 512)
    render_svg(MASTER_MASKABLE, os.path.join(ICONS_DIR, "icon-maskable-512.png"), 512)

    apple_svg = build_apple_touch_svg()
    with tempfile.NamedTemporaryFile("w", suffix=".svg", delete=False, encoding="utf-8") as tmp:
        tmp.write(apple_svg)
        tmp_path = tmp.name
    try:
        render_svg(tmp_path, os.path.join(ICONS_DIR, "apple-touch-icon-180.png"), 180)
    finally:
        os.unlink(tmp_path)


if __name__ == "__main__":
    main()
