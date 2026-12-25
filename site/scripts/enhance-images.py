"""Enhance product photography for the storefront.

Reads the untouched originals in assets/originals/products and writes
consistent, retouched 2000x2000 JPGs to public/images/products:

- composites transparent PNGs onto pure white
- trims the background so every product is framed the same way
- centres each product with a consistent margin (height-led, like a studio set)
- gently lifts whites, adds a touch of contrast and clarity

Run:  python scripts/enhance-images.py
"""

from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "originals" / "products"
OUT = ROOT / "public" / "images" / "products"
SIZE = 2000
FILL_H = 0.80  # product height as a share of the canvas
FILL_W = 0.74  # cap for wide products (tubs, jars)


def to_rgb(im: Image.Image) -> Image.Image:
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
        bg.alpha_composite(im)
        return bg.convert("RGB")
    return im.convert("RGB")


def content_box(im: Image.Image, threshold: int = 238) -> tuple[int, int, int, int]:
    """Bounding box of everything noticeably darker than the white backdrop."""
    gray = ImageOps.grayscale(im).filter(ImageFilter.MedianFilter(5))
    mask = gray.point(lambda v: 255 if v < threshold else 0)
    box = mask.getbbox()
    return box or (0, 0, im.width, im.height)


def lift_whites(im: Image.Image) -> Image.Image:
    """Push the near-white studio backdrop to pure white without clipping the product."""
    def curve(v: int) -> int:
        if v >= 246:
            return 255
        if v >= 225:
            return int(225 + (v - 225) * (30 / 21))
        return v
    return im.point([curve(i) for i in range(256)] * 3)


def enhance(path: Path) -> None:
    im = to_rgb(Image.open(path))
    x0, y0, x1, y1 = content_box(im)
    pad = int(max(x1 - x0, y1 - y0) * 0.01)
    crop = im.crop((max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad)))

    scale = min(SIZE * FILL_H / crop.height, SIZE * FILL_W / crop.width)
    crop = crop.resize((round(crop.width * scale), round(crop.height * scale)), Image.LANCZOS)

    canvas = Image.new("RGB", (SIZE, SIZE), (255, 255, 255))
    # Sit products slightly below centre, as if on a surface.
    x = (SIZE - crop.width) // 2
    y = round((SIZE - crop.height) * 0.56)
    canvas.paste(crop, (x, y))

    canvas = lift_whites(canvas)
    canvas = ImageEnhance.Contrast(canvas).enhance(1.04)
    canvas = ImageEnhance.Color(canvas).enhance(1.03)
    canvas = canvas.filter(ImageFilter.UnsharpMask(radius=2.2, percent=55, threshold=3))

    # Guarantee a seamless pure-white edge so tiles never show a seam.
    edge = Image.new("L", canvas.size, 0)
    inner = Image.new("L", (SIZE - 40, SIZE - 40), 255)
    edge.paste(inner, (20, 20))
    edge = edge.filter(ImageFilter.GaussianBlur(12))
    canvas = Image.composite(canvas, Image.new("RGB", canvas.size, (255, 255, 255)), edge)

    out = OUT / f"{path.stem}.jpg"
    canvas.save(out, "JPEG", quality=90, optimize=True, progressive=True, subsampling=0)
    print(f"{path.name:48s} -> {out.name} ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for p in sorted(SRC.iterdir()):
        if p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp"):
            enhance(p)
