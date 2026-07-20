"""
Rajbhog responsive image pipeline.

Takes the full-size source photos and emits width-graded WebP + JPEG
derivatives so phones download ~30KB per card instead of ~800KB.

Usage:  python assets/images/build-images.py
Sources live in assets/images/src/ ; output lands in assets/images/.
"""
import os
import shutil
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "src")
OUT = HERE

# Category images used by product cards + the wide hero banner.
CATEGORIES = ["sweets", "hamper", "namkeen", "chaat", "cookies", "drinks"]
CARD_WIDTHS = [200, 400, 800]
HERO_WIDTHS = [640, 1024, 1600]

WEBP_Q = 74
JPEG_Q = 76


def emit(img, base, widths):
    """Write WebP + JPEG derivatives at each width. Never upscales."""
    made = []
    for w in widths:
        if w > img.width:
            continue
        h = round(img.height * w / img.width)
        r = img.resize((w, h), Image.LANCZOS)
        wp = os.path.join(OUT, f"{base}-{w}.webp")
        jp = os.path.join(OUT, f"{base}-{w}.jpg")
        r.save(wp, "WEBP", quality=WEBP_Q, method=6)
        r.save(jp, "JPEG", quality=JPEG_Q, optimize=True, progressive=True)
        made.append((w, os.path.getsize(wp), os.path.getsize(jp)))
    return made


def load(name):
    """Load a source image, tolerating the mislabeled .png extensions."""
    for ext in (".jpg", ".jpeg", ".png", ".webp"):
        p = os.path.join(SRC, name + ext)
        if os.path.exists(p):
            return Image.open(p).convert("RGB")
    raise FileNotFoundError(f"no source for {name} in {SRC}")


def main():
    total_before = total_after = 0

    for cat in CATEGORIES:
        img = load(cat)
        made = emit(img, cat, CARD_WIDTHS)
        src_size = os.path.getsize(
            [os.path.join(SRC, f) for f in os.listdir(SRC) if f.startswith(cat + ".")][0]
        )
        total_before += src_size
        total_after += sum(m[1] for m in made)
        sizes = " ".join(f"{w}w:{wp//1024}KB" for w, wp, _ in made)
        print(f"{cat:9} {img.width}x{img.height} {src_size//1024:>5}KB -> {sizes}")

    hero = load("hero")
    made = emit(hero, "hero", HERO_WIDTHS)
    hsrc = os.path.getsize(
        [os.path.join(SRC, f) for f in os.listdir(SRC) if f.startswith("hero.")][0]
    )
    total_before += hsrc
    total_after += sum(m[1] for m in made)
    print(f"{'hero':9} {hero.width}x{hero.height} {hsrc//1024:>5}KB -> "
          + " ".join(f"{w}w:{wp//1024}KB" for w, wp, _ in made))

    print(f"\nsource total : {total_before/1024/1024:.1f}MB")
    print(f"webp total   : {total_after/1024:.0f}KB")


if __name__ == "__main__":
    main()
