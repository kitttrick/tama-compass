"""Builds the home screen icon: Kuromametchi in front of a pixel lightning bolt.

Writes public/apple-touch-icon.png (180x180, what iOS uses for "Add to Home
Screen") and public/favicon.png (32x32, the browser tab). Standard library
only. macOS's sips turns the WebP sprite into a PNG first:

    sips -s format png public/tamas/kuromametchi.webp --out /tmp/kuromametchi.png
    python3 scripts/make-icon.py /tmp/kuromametchi.png

The art is drawn on a 90x90 grid, then every pixel is doubled (or shrunk by
picking pixels) so the edges stay crisp. The background is solid because iOS
fills see-through areas with black.
"""
import struct
import sys
import zlib

GRID = 90
BG = (0xFF, 0xD0, 0xE0)  # --land: pastel pink
BOLT = (0xFF, 0xD8, 0x4A)
OUTLINE = (0x3B, 0x2A, 0x4D)  # --ink
SHADOW = (0xF2, 0xA9, 0xC4)  # a darker pink for the hard shadow

# Lightning bolt corners on the 90x90 grid, clockwise.
BOLT_SHAPE = [(50, 8), (76, 8), (62, 34), (78, 34), (40, 84), (50, 48), (34, 48)]


def read_png(path):
    data = open(path, 'rb').read()
    width, height, depth, colour = struct.unpack('>IIBB', data[16:26])
    assert (depth, colour) == (8, 6), 'expects 8-bit RGBA'
    raw, pos = b'', 8
    while pos < len(data):
        length, kind = struct.unpack('>I4s', data[pos:pos + 8])
        if kind == b'IDAT':
            raw += data[pos + 8:pos + 8 + length]
        pos += 12 + length
    raw = zlib.decompress(raw)
    stride, rows, prev = width * 4, [], bytearray(width * 4)
    for y in range(height):
        f, line = raw[y * (stride + 1)], bytearray(raw[y * (stride + 1) + 1:(y + 1) * (stride + 1)])
        for i in range(stride):
            a = line[i - 4] if i >= 4 else 0
            b = prev[i]
            c = prev[i - 4] if i >= 4 else 0
            if f == 1: line[i] = (line[i] + a) & 255
            elif f == 2: line[i] = (line[i] + b) & 255
            elif f == 3: line[i] = (line[i] + (a + b) // 2) & 255
            elif f == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                line[i] = (line[i] + (a if pa <= pb and pa <= pc else b if pb <= pc else c)) & 255
        rows.append([tuple(line[x * 4:x * 4 + 4]) for x in range(width)])
        prev = line
    return rows


def write_png(path, pixels):
    size = len(pixels)
    raw = b''.join(b'\0' + bytes(v for px in row for v in px) for row in pixels)
    def chunk(kind, body):
        return struct.pack('>I', len(body)) + kind + body + struct.pack('>I', zlib.crc32(kind + body))
    open(path, 'wb').write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0))
                           + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b''))


def inside(x, y, shape):
    """Even-odd test: is the centre of grid pixel (x, y) inside the polygon?"""
    px, py, hit = x + 0.5, y + 0.5, False
    for (x1, y1), (x2, y2) in zip(shape, shape[1:] + shape[:1]):
        if (y1 > py) != (y2 > py) and px < x1 + (py - y1) * (x2 - x1) / (y2 - y1):
            hit = not hit
    return hit


def main(sprite_path):
    grid = [[BG] * GRID for _ in range(GRID)]
    fill = {(x, y) for y in range(GRID) for x in range(GRID) if inside(x, y, BOLT_SHAPE)}
    ring = {(x + dx, y + dy) for x, y in fill for dx in (-1, 0, 1) for dy in (-1, 0, 1)} - fill
    for x, y in ring | fill:  # hard offset shadow, 2px down-right, like the app's panels
        if 0 <= x + 2 < GRID and 0 <= y + 2 < GRID:
            grid[y + 2][x + 2] = SHADOW
    for x, y in ring:
        if 0 <= x < GRID and 0 <= y < GRID:
            grid[y][x] = OUTLINE
    for x, y in fill:
        grid[y][x] = BOLT

    sprite = read_png(sprite_path)
    h, w = len(sprite), len(sprite[0])
    left, top = 12, GRID - h - 6  # bottom-left, so the bolt shows on the right
    for y in range(h):
        for x in range(w):
            r, g, b, a = sprite[y][x]
            if a >= 128:
                grid[top + y][left + x] = (r, g, b)

    write_png('public/apple-touch-icon.png', [[grid[y // 2][x // 2] for x in range(180)] for y in range(180)])
    step = GRID / 32
    write_png('public/favicon.png', [[grid[int(y * step)][int(x * step)] for x in range(32)] for y in range(32)])


if __name__ == '__main__':
    main(sys.argv[1])
