#!/usr/bin/env python3
"""Add a photo to the site gallery.

    python3 tools/add_photo.py IMG_1234.jpg --caption "Poster session" \
        --place "Suzhou, China" --date "Nov 2025" --cat Conferences

What it does:
  * applies the camera's rotation, then drops ALL metadata (EXIF, GPS location, camera id),
    since the site is public;
  * writes a full-size copy (long edge <= 1800 px) to assets/gallery/ and a 640 px wide
    thumbnail to assets/gallery/thumbs/ (JPEG);
  * inserts the entry at the top of `gallery: [...]` in data.js (newest first).

Needs Pillow:  pip install pillow
"""
import argparse, re, sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow is required: pip install pillow")

ROOT = Path(__file__).resolve().parent.parent
GAL = ROOT / "assets" / "gallery"
THUMBS = GAL / "thumbs"
DATA = ROOT / "data.js"
FULL_EDGE, THUMB_W = 1800, 640


def js_str(s):
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("image", type=Path)
    ap.add_argument("--caption", default="")
    ap.add_argument("--alt", default="", help="alt text for screen readers (defaults to the caption)")
    ap.add_argument("--place", default="")
    ap.add_argument("--date", default="", help='free text, e.g. "Nov 2025"')
    ap.add_argument("--cat", default="", help='group label shown as a filter chip, e.g. "Conferences"')
    ap.add_argument("--name", default="", help="file name stem (default: from caption or original name)")
    a = ap.parse_args()

    if not a.image.is_file():
        sys.exit(f"not found: {a.image}")
    stem = re.sub(r"[^a-z0-9]+", "-", (a.name or a.caption or a.image.stem).lower()).strip("-")[:60] or "photo"
    fname = stem + ".jpg"
    if (GAL / fname).exists():
        n = 2
        while (GAL / f"{stem}-{n}.jpg").exists():
            n += 1
        fname = f"{stem}-{n}.jpg"

    GAL.mkdir(parents=True, exist_ok=True)
    THUMBS.mkdir(parents=True, exist_ok=True)
    with Image.open(a.image) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")  # rotate, then discard EXIF
        full = im.copy()
        full.thumbnail((FULL_EDGE, FULL_EDGE))
        full.save(GAL / fname, "JPEG", quality=85, optimize=True, progressive=True)
        th = im.copy()
        th.thumbnail((THUMB_W, THUMB_W * 3))
        th.save(THUMBS / fname, "JPEG", quality=80, optimize=True, progressive=True)
        w, h = th.size

    fields = [f"src: {js_str(fname)}"]
    for k in ("caption", "alt", "place", "date", "cat"):
        v = getattr(a, k)
        if v:
            fields.append(f"{k}: {js_str(v)}")
    fields += [f"w: {w}", f"h: {h}"]
    entry = "    { " + ", ".join(fields) + " },\n"

    text = DATA.read_text()
    m = re.search(r"^  gallery: \[\n", text, re.M)
    if not m:
        sys.exit("could not find `gallery: [` in data.js")
    DATA.write_text(text[: m.end()] + entry + text[m.end():])
    print(f"added {fname} ({w}x{h} thumb) -> {GAL.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
