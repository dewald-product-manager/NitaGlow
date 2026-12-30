# Nita Glow: images that need adjusting

For: whoever makes the images (an upscaler, ChatGPT image generation, or a photographer).
Only images that still need work are listed. Everything else on the site is done.

Put finished files in a new folder in `Documents/Websites/Nitaglow/`, keep the file names below, and tell me. I'll optimise them and add them to the site.

---

## 1. Mirror photo and nine carousel portraits: a real upscale

**Files** (in `site/public/studio/human/`): `mirror-ritual.webp` (1672 × 941) and `hero-home-cleansers.webp`, `hero-home-precision.webp`, `hero-home-purify.webp`, `hero-home-radiance.webp`, `hero-home-resilience.webp`, `hero-home-sublime.webp`, `hero-home-tinted-spf.webp`, `hero-home-transform.webp`, `hero-home-intensive.webp` (625 × 625 each)

**Problem:** they look soft on large and sharp screens. The Round 4 versions were plain resizes of the same pixels, so they added no detail and weren't used.

**Fix:** a face-preserving AI upscaler (Topaz Photo AI, Magnific, Krea): mirror photo to 3200 px wide, portraits to 2500 px square. Face recovery on at low strength, natural skin texture, no sharpening halos. Don't generate new images: the faces must stay the same.

---

## 2. Product packshots (a request to Vivanté)

**Files:** the 42 photos in `site/public/images/products/` (1200 × 1200 px), and the stage cutouts in `site/public/studio/range-packs/` made from them.

**Problem:** only just sharp enough when zoomed on a product page. The pack heights on the range stage are estimates.

**Fix:** send Vivanté the request in `Documents/Websites/Nitaglow/NitaGlow-Round-4/NitaGlow-Round-4/MANUFACTURER-REQUEST.md`. Ask for:
- the original packshots at 2000 px or larger, white background, same angle and file names;
- each pack's real height in millimetres, so the range stage shows true relative sizes.

---

## 3. Optional: owner photo from the camera

The home hero now uses a 3840 px version made from a 2490 px master, and it looks sharp. If the original camera file exists, send it and I'll crop it to the same framing for even more detail.

---

## 4. Images to redo only if a check fails

The share image (`site/public/og/share.jpg`) and the delivery and returns parcels are AI images. Check them before launch and redo only what fails:

- **Share image labels:** compare the packs with the real products (label text, colour, cap, pump). If one is wrong, redo it with the real packshots attached.
- **Share image botanicals:** if the manufacturer confirms the pictured plants aren't ingredients, redo it with a neutral leaf or none.
- **Parcels:** the photos show a plum ribbon, flowers and tissue. If orders aren't packed this way, ask for a plain kraft box with a Nita Glow sticker instead.

The range heroes no longer use AI still lifes. They show the real catalogue packs, so they don't need a label check.
