"""Rebuild the checked-in storefront fonts after replacing the originals.

Run with Python and fonttools[woff]. The site build only needs the WOFF2 files.
"""

from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont


fonts = Path(__file__).resolve().parents[1] / "src" / "app" / "fonts"
output = fonts / "storefront"
output.mkdir(exist_ok=True)

# Latin-1 includes the accents used by Vivanté and the ingredient descriptions.
# Remaining characters can load the original fonts on demand.
characters = {*range(0x20, 0x100), *map(ord, "ŒœŠšŽžŸ–—‘’“”•… ‑−€™→←")}
for path in sorted(fonts.glob("*.woff2")):
    with TTFont(path, recalcTimestamp=False) as font:
        options = subset.Options()
        options.layout_features.append("tnum")
        subsetter = subset.Subsetter(options=options)
        subsetter.populate(unicodes=characters)
        subsetter.subset(font)
        font.save(output / path.name)
