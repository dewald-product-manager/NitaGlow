# Nita Glow: image prompts for the next asset round

For: whoever generates the images (ChatGPT image generation or similar).
Every prompt below can be pasted as-is. Attach the reference files named under "Attach" with each prompt.

Brand palette, for reference in every prompt:

| Name | Hex | Use |
|---|---|---|
| Plum (ink) | #39041F | Wordmark, monogram, text |
| Peach | #FBD4B7 | Monogram dot, soft highlights |
| Porcelain | #FBF8F2 | Page background |
| Sand | #EFE3D1 | Warm surfaces |
| Linen | #F3E7D6 | Cards, icon circles |

Delivery format for all photographs: PNG or high-quality WebP, at least 2048 px on the long side, no text, no watermark, no logos except where the prompt asks for them.

---

## 1. Logo: marry the n monogram and the wordmark

**Attach:** the current wordmark (`site/public/studio/brand/wordmark.png`) and the approved monogram (`nita-signature-monogram-native.png`).

**Why:** the wordmark is a high-contrast serif with a four-point star inside the G. The n monogram is a soft brush shape with a peach dot. They currently read as two different brands.

**Prompt (recommended direction):**

```text
Refine a two-part logo system for "Nita Glow", a premium South African cosmeceutical skincare store, so the monogram and the wordmark clearly belong together.

Reference 1 is the wordmark: "Nita Glow" in a high-contrast modern serif with thin hairlines and vertical stress, deep plum #39041F, with a small four-point star glint inside the counter of the G.
Reference 2 is the monogram: a soft lowercase "n" in deep plum with a small peach #FBD4B7 dot at its upper right.

Redraw the monogram "n" so it is unmistakably cut from the same typeface as the wordmark: the same stroke contrast (thick verticals, hairline joins), the same hairline serif at the foot of the left stem, and the same gentle curve on the shoulder as the "n" in the wordmark, but slightly softer and more personal than the text letter. Keep its friendly, open feel.
Replace the plain peach dot with the four-point star glint from the G, drawn in peach #FBD4B7 and placed where the dot was, so the star becomes the shared signature device of both marks.
In the wordmark, keep every letter as it is and keep the star inside the G, but make that star the identical shape to the one on the monogram (it may stay plum).

Deliver on a plain white background, flat vector style, crisp edges, no gradients, no shadows, no mockups:
1. Horizontal lockup: monogram to the left of the wordmark, monogram cap-height matched to the wordmark's x-height plus ascender, generous clear space.
2. Stacked lockup: monogram centred above the wordmark.
3. Monogram alone, centred in a square.
4. Monogram alone, reversed: ivory #FBF8F2 on plum #39041F, in a circle (app icon and chat button).
5. A 16 px and 32 px preview of the monogram to prove it still reads small.
```

**Alternative direction (if you prefer keeping the brush n):**

```text
Keep the monogram's soft brush "n" exactly as it is, including the peach dot. Adjust the wordmark "Nita Glow" instead: keep the serif letterforms but replace the four-point star inside the G with a small round peach #FBD4B7 dot of the same proportion as the monogram's dot, and soften the wordmark's terminals slightly so the two share the same warmth. Deliver the same five files as above, flat vector style on white.
```

After generating: send me the transparent PNGs (or SVG if you can export it). I will rebuild the favicon, the Nita button and the header from them.

---

## 2. Range still-life photographs (the real fix for botanicals)

**Why:** cut-out botanicals placed next to cut-out bottles never share light, scale or shadows, so they look pasted on. A single photograph of the actual product with its botanical, shot together, solves it. These replace the products and botanicals in each range hero strip.

**Attach:** the clean product photo for each product named (from `site/public/studio/catalogue/` or `site/public/images/products/`). Ask the generator to keep the bottle and label exactly as in the reference.

**Template prompt** (fill in the bracketed parts from the table):

```text
Premium editorial skincare still life for the Vivanté [RANGE] range.
Use the attached product photographs exactly as reference: keep each bottle's shape, colour, cap and label identical, do not redraw or invent text on the labels.
Arrange [PRODUCTS] standing on a smooth curved plinth in [BACKDROP NAME] [HEX], seamless backdrop in the same colour, softly graded lighter towards the top right.
Add [BOTANICAL] laid naturally on the plinth, partly behind and partly in front of the bottles, at true life scale relative to the bottles (a 30 ml dropper bottle is about 11 cm tall).
Soft diffused daylight from the upper left, one gentle shadow direction for everything, subtle contact shadows where bottles and botanicals touch the plinth, a few fine water droplets on the leaves only.
Calm, minimal, high-end, lots of clean space above the products. Photorealistic, 3:2 landscape, 4096 x 2731 px, no text, no props other than those listed.
```

| Range | Products to show | Backdrop | Botanical |
|---|---|---|---|
| Cleansers | Hydrating Cleanse, Foaming Cleanse | Sea-glass #BDE0DE | One cut aloe leaf and two camomile flowers (matches the Aloe & Chamomile cleanser) |
| Precision | Vitamin C 20% Serum, Hyaluronic Acid Serum, Vitamin C 20% Gel Cream | Lavender #A9A4CE | A halved orange and a eucalyptus sprig |
| Purify | Refining Cleanse, Oil Control Gel Cream, Regulating Spot Treatment | Sage #ACB59D | Fresh green leaves and a cucumber slice |
| Radiance | Illuminating Night Cream | Apricot #E4A05D | A single protea bud and a halved marula fruit |
| Resilience | Rejuvenating Gel Cream, Sensitive Eye Gel Cream | Blush #D3A4A6 | Camomile flowers and a eucalyptus sprig |
| Sublime | Moisture Restoring Cream, Intensive Hydrating Cream, Hydrating Eye Cream | Mauve #997495 | A white lily-like blossom and one glossy leaf |
| Tinted SPF | Pearl, Honey and Tawny Tinted SPF | Coral #E58E76 | A camellia flower, a sunflower sprout and one swatch of tinted cream |
| Transform | Restoring Cream Stage 1, Stage 2, Anti-Ageing Eye Cream | Stone #97969B | A buchu sprig and a baobab pod |
| Intensive | Resurfacing Lotion | Terracotta #A15F5F | A rooibos sprig and a pink grapefruit wedge |
| Vitality | Vitality C, Collagen, Calm | Sand #CCA98E | A rooibos sprig and a baobab pod |

**Important:** the botanicals are mood only. Before launch, confirm none of them implies an ingredient a product doesn't contain (camomile and aloe on Cleansers are confirmed).

---

## 3. Soft-focus foreground branches (for the range heroes, until the still lifes exist)

**Why:** the heroes currently borrow a cut-out leaf and blur it in code. A purpose-shot, out-of-focus branch looks natural.

```text
A single [aloe leaf | eucalyptus branch | olive branch | buchu sprig | rooibos sprig | protea stem with leaves] photographed very close to the lens, heavily out of focus (shallow depth of field, f/1.4 look), entering the frame from the right edge and curving upwards, soft daylight, natural colour.
Isolated on a fully transparent background with clean soft edges, no shadow on the background.
Portrait format 2:3, 2048 x 3072 px, photorealistic, no text.
```

Make one of each botanical in the brackets.

---

## 4. Delivery page hero (optional photographic version)

**Why:** the page uses a drawn parcel illustration. A photograph of a real Nita Glow parcel builds more trust.

```text
A premium kraft-paper shipping box, slightly open, tied with a thin deep plum #39041F ribbon, a small sprig of olive leaves and a single camomile flower tucked under the ribbon, ivory tissue paper inside with the top of a skincare pump bottle just visible.
Standing on a warm sand #EFE3D1 surface against a seamless porcelain #FBF8F2 wall, soft leaf shadows falling across the wall from the upper right, late-morning daylight.
Composition: the parcel sits in the right third, clear calm space on the left for a headline and a form.
Photorealistic, 3:2 landscape, 4096 x 2731 px, no text, no logos, no courier branding.
```

Mobile crop of the same scene:

```text
Same parcel scene as above, recomposed for a phone: parcel centred in the lower half, soft leaf shadows above it, 4:5 portrait, 2048 x 2560 px, no text.
```

---

## 5. Returns page hero (optional)

```text
Close-up of two hands with natural nails gently placing a small skincare bottle back into a kraft-paper box lined with ivory tissue paper, a folded note card beside it (blank, no writing), calm and reassuring mood.
Warm sand #EFE3D1 surface, porcelain #FBF8F2 background, soft daylight from the left, shallow depth of field.
Composition: hands and box in the right half, clean space on the left for a headline.
Photorealistic, 3:2 landscape, 4096 x 2731 px, no text, no logos.
```

---

## 6. Social share image (for links shared on WhatsApp, Facebook, etc.)

```text
Editorial flat-lay for a skincare store share card: three premium skincare bottles (attach product photos: Vitamin C 20% Serum, Hyaluronic Acid Serum, Moisture Restoring Cream; keep labels exactly as in the references) arranged on a warm sand #EFE3D1 surface with a protea bud and a few olive leaves, soft daylight, soft shadows.
Leave the left 45% calm and empty for the brand name to be added later.
1200 x 630 px and a 2400 x 1260 px version, photorealistic, no text.
```

---

## 7. Shop-all hero portrait (replaces the low-res `hero-all.webp`)

**Why:** the Shop page portrait is the only hero not in the range-portrait pack. The original is 625 px; it has been upscaled as a stopgap, but a native image will be noticeably sharper.

**Attach:** the current `site/public/studio/human/hero-all.webp` (for pose and crop) and one range portrait from the pack (for lighting and grade).

```text
Square studio beauty portrait, 2048 x 2048, same series as the attached Nita Glow range portraits.
A woman in her early 30s in clean side profile facing right, hair slicked back, bare glowing skin, small stud earring, relaxed closed lips.
Background: warm porcelain ivory #F6F0E6 fading to soft cream at the edges, no props, no text.
Soft large window light from the right, gentle shadow on the left, natural skin texture with visible pores, no retouched plastic look.
Head and shoulders, the face in the right half of the frame with generous space on the left, crown of the head fully in frame.
Photographic, 85 mm lens look, sharp focus on the eye and ear, high resolution, no grain.
```

Save as `hero-all.png` and send it with the others below.

## What to send back

Put the finished files in a new folder next to the others (for example `Documents/Websites/Nitaglow/NitaGlow-Round-3/`) and tell me. I will crop, optimise and wire them in.
