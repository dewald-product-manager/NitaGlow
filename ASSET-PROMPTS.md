# Nita Glow: images that need adjusting

For: whoever makes the images (an upscaler, ChatGPT image generation, or a photographer).
Only images that still need work are listed. Everything else on the site is done.

Put finished files in `Documents/Websites/Nitaglow/NitaGlow-Round-4/`, keep the file names below, and tell me. I'll optimise them and add them to the site.

---

## 1. Home page hero: owner photo (highest priority)

**File:** `site/public/studio/portraits/owner-screen.webp` (1760 × 763 px)

**Problem:** it fills the full screen width on desktop, so it looks soft. It's the first thing people see.

**Fix:** upscale 2× to **3840 px wide**, same crop. Use an upscaler (Topaz Photo AI, Magnific, Krea), not a new generation: the owner is a real person and her face must not change. Upscaler settings: face recovery on at low strength, natural skin texture, no sharpening halos.

**Better:** send the original full-resolution camera photo and I'll crop it. Keep the subject in the right half and the left 45% plain, because the headline sits there.

---

## 2. Home page "Your daily ritual": mirror photo

**File:** `site/public/studio/human/mirror-ritual.webp` (1672 × 941 px)

**Problem:** full screen width on desktop, so it looks soft.

**Fix:** upscale 2× to **3200 px wide**, same crop, same settings as above.

---

## 3. Home range carousel: nine portraits

**Files** (in `site/public/studio/human/`): `hero-home-cleansers.webp`, `hero-home-precision.webp`, `hero-home-purify.webp`, `hero-home-radiance.webp`, `hero-home-resilience.webp`, `hero-home-sublime.webp`, `hero-home-tinted-spf.webp`, `hero-home-transform.webp`, `hero-home-intensive.webp` (each 625 × 625 px)

**Problem:** shown about 650 px tall on desktop, so they look soft on sharp screens.

**Fix:** upscale 4× to **2500 px square** with an upscaler, same settings as above.

**Only if no upscaler is available,** attach one portrait at a time in ChatGPT:

```text
Re-render the attached studio beauty portrait at 2048 x 2048 px.
Keep the same woman, the same face, hair, pose, hands, expression, framing and crop, and the same backdrop colour. Do not change her features or her age.
Natural skin texture with visible pores, soft studio light exactly as in the reference, no plastic retouching, no added jewellery or props, no text.
The crown of the head and the shoulders must stay inside the frame as in the reference.
```

Compare each result with the original. If the face has changed, don't use it.

---

## 4. Product packshots (a request to Vivanté)

**Files:** the 42 photos in `site/public/images/products/` (1200 × 1200 px)

**Problem:** only just sharp enough when zoomed on a product page.

**Fix:** ask Vivanté for the original packshots at 2000 px or larger, with the same white background and angle and the same file names.

---

## 5. Images to redo only if a check fails

The 10 range still lifes, the share image (`site/public/og/share.jpg`) and the delivery and returns parcels are AI images. Check them before launch and redo only what fails:

- **Labels:** compare every pack with the real product (label text, colour, cap, pump). Redo a scene with a wrong label using the Round 3 still-life prompt, and attach the real packshot.
- **Botanicals:** aloe and camomile (Cleansers) are confirmed. For each other range, if the manufacturer confirms the product doesn't contain the pictured plant, redo the scene with a neutral green leaf.
- **Parcels:** the photos show a plum ribbon, flowers and tissue. If orders aren't packed this way, ask for a plain kraft box with a Nita Glow sticker instead.
