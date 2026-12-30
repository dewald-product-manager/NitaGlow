# Nita Glow: image prompts for the next asset round

For: whoever makes the images (ChatGPT image generation, an upscaler, or a photographer).
Each prompt can be pasted as is. Attach the files listed under "Attach" with each prompt.

Brand palette:

| Name | Hex | Use |
|---|---|---|
| Plum (ink) | #39041F | Wordmark, monogram, text |
| Peach | #FBD4B7 | Glint, soft highlights |
| Porcelain | #FBF8F2 | Page background |
| Sand | #EFE3D1 | Warm surfaces |
| Linen | #F3E7D6 | Cards, icon circles |

Delivery format for all photographs: PNG or high-quality WebP, at least 2048 px on the long side, no text, no watermark.

---

## Where Round 3 is used on the site

| Round 3 asset | Where it is now | Status |
|---|---|---|
| Lowercase "nita glow" wordmark | Header, footer, checkout, search-result logo | Done |
| 10 range still lifes | Range page heroes and the home range carousel, with product name links underneath | Done. Needs the pre-launch checks below |
| Soft-focus protea | Shop page hero, behind the real product packs | Done |
| Other five soft-focus branches (aloe, eucalyptus, olive, buchu, rooibos) | Stored in `site/public/studio/botanical/soft/`, not placed yet | Kept for later. Nothing else needs a foreground branch now |
| Delivery parcel (desktop and mobile) | Delivery and tracking page hero | Done |
| Returns hands and parcel | Returns page hero | Done |
| Social share flat lay | Link preview for WhatsApp, Facebook and X, with the wordmark added on the left (`site/public/og/share.jpg`) | Done. Needs the label check below |
| Shop-all portrait | Shop page hero | Done. The subject was moved left inside the frame so the product packs don't cover her face. No new image is needed |

---

## 1. Home range carousel portraits (needed: these are the last low-resolution faces)

**Why:** the home page carousel shows a different portrait for each range from the one on the range page. These nine files are only 625 × 625 px. On a desktop screen they are shown about 650 px tall, so on a high-density screen they are stretched to roughly twice their real size and look soft. The range-page portraits are already 1440 px and look sharp.

**Files** (all in `site/public/studio/human/`):
`hero-home-cleansers.webp`, `hero-home-precision.webp`, `hero-home-purify.webp`, `hero-home-radiance.webp`, `hero-home-resilience.webp`, `hero-home-sublime.webp`, `hero-home-tinted-spf.webp`, `hero-home-transform.webp`, `hero-home-intensive.webp`

**Best option: a dedicated upscaler** (Topaz Photo AI, Magnific, Krea or similar), not a new generation. An upscaler keeps the same face. A new generation usually changes the person, and that would need a new likeness approval.

Upscaler settings: 4× to 2500 px square, face recovery on at a low strength, natural skin texture, no added sharpening halos. Export a high-quality WebP or PNG with the same file name.

**If you can only use ChatGPT image generation**, attach one file at a time and use:

```text
Re-render the attached studio beauty portrait at 2048 x 2048 px.
Keep the same woman, the same face, hair, pose, hands, expression, framing and crop, and the same backdrop colour. Do not change her features or her age.
Natural skin texture with visible pores, soft studio light exactly as in the reference, no plastic retouching, no added jewellery or props, no text.
The crown of the head and the shoulders must stay inside the frame as in the reference.
```

Check each result against the original side by side. If the face has changed, don't use it: send the original to an upscaler instead.

---

## 2. Optional: native high-resolution range still lifes

**Why:** the ten range still lifes were generated at 1536 × 1024 px. The "4K" files in the pack are resized copies, not extra detail. At their current size on the site (about half the screen width) 1536 px is enough. Only redo them if the heroes are later made larger, or if a scene fails the label check below.

Use the Round 3 still-life prompt again (same range, backdrop and botanical), and ask for 3:2 at the largest native size the generator offers. Attach the real catalogue packshot for every product shown.

---

## Pre-launch checks (not prompts, but they decide whether the images can go public)

These Round 3 images are AI interpretations, not studio photographs. Before they are published:

1. **Labels:** compare every bottle, jar and tube in the 10 range still lifes and in the share image with the physical product: label text, colour, cap and pump. Redo any scene where a label is wrong. The Vitality collagen tub's side print is not reproduced; don't rely on it for anything.
2. **Botanicals:** they are decoration, not ingredient claims. Aloe and camomile on Cleansers are confirmed. For every other range, get the ingredient list or written confirmation from the manufacturer. Where a pictured botanical suggests an ingredient the products don't contain, change the scene (use the Round 3 prompt again with a neutral leaf instead).
3. **Parcel scenes:** the delivery and returns photos show kraft boxes with a plum ribbon, olive, camomile and tissue paper. Either pack orders this way or ask for a plainer parcel, so the photo doesn't promise gift wrapping.
4. **Brand approval** of all hero imagery.

## What to send back

Put the finished files in a new folder next to the others (for example `Documents/Websites/Nitaglow/NitaGlow-Round-4/`) and tell me. I will optimise them and wire them in.
