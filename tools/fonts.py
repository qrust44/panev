#!/usr/bin/env python3
"""Cuts Fraunces down to what Panev uses, so the first start downloads less (about 310 KB instead of 506 KB).

What stays: weights 300–700 (the app uses 300–700), optical size 9–72 (no text is bigger), the SOFT and WONK
axes, Latin-1 with punctuation and fractions, and the Central European letters (Czech, Slovak, Polish,
Hungarian, Turkish, đ). A letter outside these falls back to Georgia.

Needs fontTools (pip install fonttools brotli) and the full variable Fraunces files, e.g. from Fontsource:
  python3 tools/fonts.py SRC_DIR
where SRC_DIR holds fraunces-latin-full-normal.woff2, fraunces-latin-ext-full-normal.woff2 and the italic pair.
Writes fonts/fraunces-{latin,latin-ext}-{normal,italic}.woff2. Keep the unicode-range in app.css the same as here.
"""
import os, subprocess, sys, tempfile
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

LAT = "U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2013-2014,U+2018-201A,U+201C-201E,U+2020-2022,U+2026,U+2030,U+2039-203A,U+2044,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2150-215F"
EXT_CHARS = "ČčĎďĚěŇňŘřŠšŤťŮůŽžĹĺĽľŔŕĄąĆćĘęŁłŃńŚśŹźŻżŐőŰűĞğŞşİĐđ"
EXT = ",".join("U+%04X" % ord(c) for c in sorted(EXT_CHARS))

def main(src):
    out_dir = os.path.join(os.path.dirname(__file__), "..", "fonts")
    for style in ("normal", "italic"):
        for part, uni in (("latin", LAT), ("latin-ext", EXT)):
            f = TTFont(os.path.join(src, f"fraunces-{part}-full-{style}.woff2"))
            f = instancer.instantiateVariableFont(f, {"wght": (300, 700), "opsz": (9, 72)})
            with tempfile.NamedTemporaryFile(suffix=".ttf", delete=False) as tmp:
                f.save(tmp.name)
            out = os.path.join(out_dir, f"fraunces-{part}-{style}.woff2")
            subprocess.run(["pyftsubset", tmp.name, f"--unicodes={uni}", "--layout-features=*", "--flavor=woff2",
                            f"--output-file={out}", "--no-hinting", "--desubroutinize"], check=True)
            os.remove(tmp.name)
            print(out, os.path.getsize(out))
    print("latin-ext unicode-range:", EXT)

if __name__ == "__main__":
    if len(sys.argv) != 2: sys.exit(__doc__)
    main(sys.argv[1])
