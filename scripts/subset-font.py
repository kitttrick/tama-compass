"""Trim UnifontEX down to the characters the app shows, as "Tama Pixel".

The full font is 2 MB; this keeps ~115 characters in ~10 KB. Re-run it if
the app starts showing a character that isn't in CHARS (it would fall back to
the system font). Needs fonttools + brotli:

    python3 -m venv /tmp/fontenv && /tmp/fontenv/bin/pip install fonttools brotli
    /tmp/fontenv/bin/python scripts/subset-font.py

Licence: UnifontEX is under the SIL Open Font License 1.1 with the Reserved
Font Name "UnifontExMono", so the trimmed (modified) copy is renamed. The
copyright and licence records are kept inside the font, and the licence text
is written next to it as OFL.txt.
"""
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

SRC = Path('node_modules/@fontsource/unifontex/files/unifontex-latin-400-normal.woff2')
OUT_DIR = Path('src/assets/fonts')

# Printable ASCII, plus every other character the app shows (from a scan of
# src/) and a few spare punctuation marks.
CHARS = list(range(0x20, 0x7F)) + [
    0x00A9, 0x00B7, 0x00D7, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2026, 0x2192,
    0x2600, 0x2601, 0x2726, 0x2728, 0xFE0F, 0x1F300, 0x1F343, 0x1F359, 0x1F512,
]

font = TTFont(SRC)
opts = subset.Options()
opts.flavor = 'woff2'
opts.name_IDs = ['*']  # keep the copyright and licence records
opts.name_languages = ['*']
opts.drop_tables += ['BASE']  # corrupt in the source font; only used for mixed-script baselines
subsetter = subset.Subsetter(opts)
subsetter.populate(unicodes=CHARS)
subsetter.subset(font)

for record in font['name'].names:
    if record.nameID in (1, 3, 4, 16):
        record.string = 'Tama Pixel'
    elif record.nameID == 6:
        record.string = 'TamaPixel'
    elif record.nameID in (17, 22):
        record.string = 'Regular'

OUT_DIR.mkdir(parents=True, exist_ok=True)
font.save(OUT_DIR / 'tama-pixel.woff2')

licence = font['name'].getDebugName(13)
(OUT_DIR / 'OFL.txt').write_text(
    'Tama Pixel is a subset of UnifontEX (Reserved Font Name "UnifontExMono"),\n'
    'renamed as the OFL requires for modified versions.\n\n' + licence + '\n'
)
missing = [hex(c) for c in CHARS if c not in font.getBestCmap()]
print(f'Wrote {OUT_DIR / "tama-pixel.woff2"}; characters not in the source font: {missing or "none"}')
