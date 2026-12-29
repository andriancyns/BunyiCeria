#!/usr/bin/env python3
"""Generate crisp, toddler-friendly BunyiCeria PWA PNG icons using only stdlib."""
import math
import os
import struct
import zlib

OUT_DIR = os.path.join(os.getcwd(), "public", "icons")
os.makedirs(OUT_DIR, exist_ok=True)


def clamp(v: float, lo: float = 0.0, hi: float = 1.0) -> float:
    return lo if v < lo else (hi if v > hi else v)


def lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * t


def blend(dst, src, alpha: float):
    a = clamp(alpha)
    return (
        dst[0] * (1 - a) + src[0] * a,
        dst[1] * (1 - a) + src[1] * a,
        dst[2] * (1 - a) + src[2] * a,
    )


def sd_rounded_rect(px: float, py: float, cx: float, cy: float, hw: float, hh: float, r: float) -> float:
    dx = abs(px - cx) - hw + r
    dy = abs(py - cy) - hh + r
    return math.hypot(max(dx, 0.0), max(dy, 0.0)) + min(max(dx, dy), 0.0) - r


def sd_circle(px: float, py: float, cx: float, cy: float, r: float) -> float:
    return math.hypot(px - cx, py - cy) - r


def sd_segment(px: float, py: float, ax: float, ay: float, bx: float, by: float) -> float:
    vx, vy = bx - ax, by - ay
    wx, wy = px - ax, py - ay
    c1 = vx * wx + vy * wy
    if c1 <= 0:
        return math.hypot(px - ax, py - ay)
    c2 = vx * vx + vy * vy
    if c2 <= c1:
        return math.hypot(px - bx, py - by)
    t = c1 / c2
    return math.hypot(px - (ax + t * vx), py - (ay + t * vy))


def render_icon(size: int, maskable: bool) -> bytes:
    bg_cream = (255, 247, 237)
    amber = (245, 158, 11)
    orange = (234, 88, 12)
    white = (255, 255, 255)
    ink = (30, 41, 59)
    sky = (56, 189, 248)
    yellow = (253, 224, 71)

    scale = 0.72 if maskable else 0.90
    raw = bytearray()
    aa = 1.2 / size

    for y in range(size):
        raw.append(0)  # filter byte: None
        ny = (y + 0.5) / size
        for x in range(size):
            nx = (x + 0.5) / size
            col = bg_cream

            # Full warm background gradient for maskable
            if maskable:
                t = clamp((ny + nx * 0.25) / 1.25)
                col = (lerp(255, 253, t), lerp(237, 200, t), lerp(213, 130, t))

            # Normalize coordinates centered at (0, 0) in [-0.5, 0.5]
            u = (nx - 0.5) / scale
            v = (ny - 0.5) / scale

            # Rounded badge container
            badge_d = sd_rounded_rect(u, v, 0.0, 0.0, 0.44, 0.44, 0.16)
            if not maskable:
                g = clamp(v + 0.5)
                badge_fill = (lerp(amber[0], orange[0], g * 0.6), lerp(amber[1], orange[1], g * 0.45), lerp(amber[2], orange[2], g * 0.3))
                col = blend(col, badge_fill, clamp(0.5 - badge_d / aa))
                # Soft outline
                outline_a = clamp(0.5 - (abs(badge_d) - 0.018) / aa)
                col = blend(col, ink, outline_a * 0.18)
            else:
                # Inner circle for maskable
                circ_d = sd_circle(u, v, 0.0, 0.0, 0.42)
                g = clamp(v + 0.5)
                badge_fill = (lerp(amber[0], orange[0], g * 0.5), lerp(amber[1], orange[1], g * 0.4), lerp(amber[2], orange[2], g * 0.3))
                col = blend(col, badge_fill, clamp(0.5 - circ_d / aa))

            # Cute speaker body (left rounded box)
            body_d = sd_rounded_rect(u, v, -0.14, 0.03, 0.10, 0.11, 0.04)
            col = blend(col, ink, clamp(0.5 - (body_d - 0.025) / aa))
            col = blend(col, white, clamp(0.5 - body_d / aa))

            # Speaker cone (triangle-ish polygon built with rounded distance)
            # Points: (-0.08, -0.05), (0.09, -0.18), (0.09, 0.24), (-0.08, 0.11)
            cone_d = max(
                -0.08 - u,
                u - 0.09,
                (-0.05 - 0.76 * (u + 0.08)) - v,
                v - (0.11 + 0.76 * (u + 0.08)),
            )
            col = blend(col, ink, clamp(0.5 - (cone_d - 0.025) / aa))
            col = blend(col, white, clamp(0.5 - cone_d / aa))

            # Sound waves (2 friendly arcs on right)
            dist_from_horn = math.hypot(u - 0.06, v - 0.03)
            if u > 0.12:
                arc1 = abs(dist_from_horn - 0.17) - 0.024
                arc2 = abs(dist_from_horn - 0.28) - 0.024
                # Limit vertical span
                if abs(v - 0.03) < 0.18:
                    col = blend(col, yellow, clamp(0.5 - arc1 / aa))
                if abs(v - 0.03) < 0.27:
                    col = blend(col, white, clamp(0.5 - arc2 / aa))

            # Playful top-left sparkle dot
            spark_d = sd_circle(u, v, -0.22, -0.23, 0.055)
            col = blend(col, yellow, clamp(0.5 - spark_d / aa))
            spark2_d = sd_circle(u, v, 0.24, -0.24, 0.04)
            col = blend(col, sky, clamp(0.5 - spark2_d / aa))

            raw.extend((int(clamp(col[0], 0, 255)), int(clamp(col[1], 0, 255)), int(clamp(col[2], 0, 255)), 255))

    return bytes(raw)


def write_png(path: str, size: int, maskable: bool = False):
    raw = render_icon(size, maskable)

    def chunk(ctype: bytes, data: bytes) -> bytes:
        crc = zlib.crc32(ctype + data) & 0xFFFFFFFF
        return struct.pack(">I", len(data)) + ctype + data + struct.pack(">I", crc)

    ihdr = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    idat = zlib.compress(raw, level=9)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", idat) + chunk(b"IEND", b"")
    with open(path, "wb") as f:
        f.write(png)


def main():
    targets = [
        ("icon-192.png", 192, False),
        ("icon-512.png", 512, False),
        ("icon-maskable-512.png", 512, True),
        ("apple-touch-icon-180.png", 180, False),
    ]
    for name, size, maskable in targets:
        out = os.path.join(OUT_DIR, name)
        write_png(out, size, maskable)
        print(f"[generate-icons] {name} ({size}x{size}, maskable={maskable}) -> {os.path.getsize(out)} bytes")


if __name__ == "__main__":
    main()
