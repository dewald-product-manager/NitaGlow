# Nita Glow: images that need adjusting

For: whoever makes the images (ChatGPT image generation, an upscaler, or a photographer).
Only images that still need work are listed. Everything else on the site is done.

Put finished files in a new folder in `Documents/Websites/Nitaglow/` (for example `NitaGlow-Round-6/`), keep the file names below, and tell me. I'll optimise them and add them to the site.

Brand palette: plum `#39041F` · peach `#FBD4B7` · porcelain `#FBF8F2` · sand `#EFE3D1` · linen `#F3E7D6`.

---

## 1. Ingredient photographs: delivered in Round 6 and on the site

All seven photos are live in "What's inside" panels: home (cleanser, SPF and serum features), the Purify, Precision, Tinted SPF, Radiance, Intensive, Sublime, Resilience and Transform range pages, every matching product page, and the Actives page. Captions quote each label from the product data, so a panel only appears where the label lists the plant. **Still needed: Vivanté's confirmation of the table below before launch.** The reference below stays for that check and for any reshoot.

### What the products actually contain

Checked against the published ingredient list of every product (copied from nitaglow.co.za into `site/src/data/catalog.json`, 30 December 2026). Only plant ingredients named on the label are listed.

| Product | Plant ingredients on the label |
|---|---|
| **Purify Refining Cleanse** | Aloe vera, chamomile flower (*Chamomilla recutita*), witch hazel (*Hamamelis virginiana*), tea tree leaf oil (*Melaleuca alternifolia*) |
| Vivanté Hydrating Cleanse | Jojoba oil, papaya extract, pineapple extract |
| Vivanté Foaming Cleanse | None |
| Precision Hyaluronic Acid Serum, Illuminating Serum | Orange oil, grapefruit, lemongrass |
| Precision Vitamin C 20% and 30% Serums, Vitamin C 20% Gel Cream | Jojoba seed oil, grapefruit |
| Precision Antioxidant Serum | Green tea extract, grapefruit |
| Precision Vitamin A 3% and 5% Serums | Jojoba seed oil |
| Purify Spot Treatment | Papaya fruit extract, pineapple fruit extract |
| Purify Oil Control Gel Cream, Resilience Rejuvenating Gel Cream, Radiance Night Cream, Transform Restoring Creams, Intensive Resurfacing Lotion | Jojoba oil |
| Sublime Hydrating Eye Cream, Resilience Sensitive Eye Gel Cream, Transform Eye Cream | Madonna lily flower (*Lilium candidum*) |
| Tinted SPF 50 (all shades) | Sunflower sprout extract (*Helianthus annuus*), tara pod extract |
| Vitality Gut Health | Turmeric (curcumin), ginger root, peppermint leaf, thyme, black pepper |
| Vitality Acne Control | Green tea extract |

**Not in any product:** protea, marula, rooibos, buchu, baobab, eucalyptus, camellia, olive, cucumber. The old range images used all of these, which is why they came out. Don't use them next to a product.

**Correction:** aloe and camomile are in the **Refining Cleanse** (Purify range), not in the Hydrating or Foaming Cleanse. The old Cleansers hero placed them beside the wrong two cleansers.

Before publishing, ask Vivanté to confirm this table (the request in `NitaGlow-Round-4/MANUFACTURER-REQUEST.md` covers it).

### The placement rule (applies to every image below)

Every ingredient image must answer:
- **What is it?** A named ingredient from the table.
- **Why is it there?** It sits next to the product whose label lists it, and the caption names both.
- **What holds it up?** It rests on a real surface: a table, plinth or tray, with a contact shadow. Never floating.
- **How large is it?** True to life next to the pack.
- **What lights it?** One soft window light from the upper right, shadows falling left, matching the range stage.
- **Does it cover anything?** Never the label, the product name, a link, a face or text.

Never: rotated cutouts, blur filters, plants cut off by the section edge, plants behind text, or one plant repeated on every range.

### How the sections work

Each ingredient photo goes into a small **"What's inside"** section, separate from the shopping stage:

```text
Desktop                                         Phone
┌──────────────────────┬──────────────────────┐ ┌──────────────────────┐
│                      │ What's inside        │ │  [ingredient photo]  │
│  [ingredient photo,  │ Aloe vera and        │ │                      │
│   3:2, on its own    │ chamomile, with      │ ├──────────────────────┤
│   surface]           │ witch hazel and tea  │ │ What's inside        │
│                      │ tree leaf oil.       │ │ Aloe vera and ...    │
│                      │ In: Refining Cleanse │ │ In: Refining Cleanse │
└──────────────────────┴──────────────────────┘ └──────────────────────┘
```

- The photo shows ingredients only, **no product packs**. The site places the real pack photo itself, so labels are always correct.
- The caption is live text: the ingredient names exactly as on the label, and a link to the product.
- Width: about 40% on desktop, full width on phones, rounded corners like the product cards.
- These sections never overlap the hero, the product stage or a portrait.

### Where each one goes, and its prompt

All photos: 3:2, at least 2400 × 1600 px, no text, no logos, no product packaging, no hands. Soft window light from the upper right, shadows falling left. Shallow depth of field, everything in focus at the front edge.

**1a. Refining Cleanse: aloe and chamomile** → home "Find your cleanser" feature, the Purify range page, and the Refining Cleanse product page. Use this file name: `ingredient-refining-cleanse.webp`. The Round 5 photo `ingredient-aloe.webp` (in `Nita-Glow-Visual-Update/.../editorial/`) already fits: it shows one cut aloe leaf with two chamomile flowers on a surface. Use it as is, or render this version, which adds the other two label ingredients:

```text
Editorial still life on a pale sage stone surface (#DCE6DD) against a soft ivory wall (#FBF8F2).
One fresh cut aloe vera leaf lying flat, its cut end showing clear gel. Beside it, three small
chamomile flowers with white petals and yellow centres, a short sprig of witch hazel leaves, and
a few slender tea tree leaves. True-to-life scale, everything resting on the surface with soft
contact shadows. Calm, airy, clinical-botanical mood. Leave the right third of the frame empty.
```

**1b. Hyaluronic Acid Serum: citrus and lemongrass** → home "Hyaluronic Acid Serum" feature and the Precision range page. File: `ingredient-precision-citrus.webp`.

```text
Editorial still life on a pale lavender-grey stone surface (#E3E1EF) against an ivory wall.
Half a pink grapefruit cut face up, one orange segment, and two stalks of fresh lemongrass laid
diagonally. True-to-life scale, resting on the surface with soft contact shadows. A few tiny
drops of water on the stone, nothing else. Fresh, clean mood. Leave the right third empty.
```

**1c. Tinted SPF: sunflower sprouts** → home "Your shade. Daily SPF" feature and the Tinted SPF range page. File: `ingredient-spf-sunflower.webp`.

```text
Editorial still life on a warm coral-sand surface (#F2D6CB) against an ivory wall. A small low
dish of fresh sunflower sprouts (green shoots with seed husks), a few loose sprouts on the
surface. True-to-life scale, soft contact shadows. Warm daylight mood. No flowers, no sunflower
heads. Leave the right third empty.
```

**1d. Eye creams: Madonna lily** → the "Eye care" section of the shop page, and the three eye cream product pages. File: `ingredient-eye-lily.webp`.

```text
Editorial still life on a pale mauve stone surface (#E8DFEA) against an ivory wall. One white
Madonna lily (Lilium candidum) stem with two open flowers and one bud, lying on the surface.
True-to-life scale, soft contact shadow. Quiet, gentle mood. Leave the right third empty.
```

**1e. Fruit enzymes: papaya and pineapple** → Hydrating Cleanse and Spot Treatment product pages, and the Actives page. File: `ingredient-fruit-enzymes.webp`.

```text
Editorial still life on a pale sand surface (#EFE3D1) against an ivory wall. A slice of ripe
papaya with seeds and a small wedge of pineapple, resting on the surface with soft contact
shadows. True-to-life scale. Bright, fresh mood. Leave the right third empty.
```

**1f. Jojoba** → the Actives page and range pages where jojoba is the only plant ingredient. File: `ingredient-jojoba.webp`.

```text
Editorial still life on a warm linen-coloured surface (#F3E7D6) against an ivory wall. A small
pile of jojoba seeds (smooth brown oval seeds) and a short jojoba branch with grey-green leaves.
One small clear glass dish with a little golden oil. True-to-life scale, soft contact shadows.
Leave the right third empty.
```

**1g. Optional, Vitality Gut Health** → the Gut Health product page only. File: `ingredient-gut-health.webp`. No health claims in the caption, only "Contains turmeric, ginger, peppermint, thyme and black pepper".

```text
Editorial still life on a warm sand surface (#EFE3D1) against an ivory wall. A piece of fresh
ginger root, a piece of turmeric root cut to show its orange centre, a sprig of peppermint, a
sprig of thyme and a few black peppercorns. True-to-life scale, soft contact shadows. Leave the
right third empty.
```

**Brand decoration away from products (optional).** If you want a South African plant as pure brand mood, use one protea only in the footer or on the "Our story" page, never near a product, and never with a caption that suggests an ingredient.

---

## 2. Mirror photo and nine carousel portraits: delivered in Round 6 (neural upscale, faces unchanged). A Topaz or Krea pass, or the camera originals, would still add more detail

**Files** (in `site/public/studio/human/`): `mirror-ritual.webp` (1672 × 941) and `hero-home-cleansers.webp`, `hero-home-precision.webp`, `hero-home-purify.webp`, `hero-home-radiance.webp`, `hero-home-resilience.webp`, `hero-home-sublime.webp`, `hero-home-tinted-spf.webp`, `hero-home-transform.webp`, `hero-home-intensive.webp` (625 × 625 each)

**Problem:** they look soft on large and sharp screens. The Round 4 versions were plain resizes of the same pixels, so they added no detail and weren't used.

**Fix:** a face-preserving AI upscaler (Topaz Photo AI, Magnific, Krea): mirror photo to 3200 px wide, portraits to 2500 px square. Face recovery on at low strength, natural skin texture, no sharpening halos. Don't generate new images: the faces must stay the same.

---

## 3. Product packshots (a request to Vivanté)

**Files:** the 42 photos in `site/public/images/products/` (1200 × 1200 px), and the stage cutouts in `site/public/studio/range-packs/` made from them.

**Problem:** only just sharp enough when zoomed on a product page. The pack heights on the range stage are estimates.

**Fix:** send Vivanté the request in `Documents/Websites/Nitaglow/NitaGlow-Round-4/NitaGlow-Round-4/MANUFACTURER-REQUEST.md`. Ask for:
- the original packshots at 2000 px or larger, white background, same angle and file names;
- each pack's real height in millimetres, so the range stage shows true relative sizes;
- confirmation of the ingredient table in section 1.

---

## 4. Optional: owner photo from the camera

The home hero now uses a 3840 px version made from a 2490 px master, and it looks sharp. If the original camera file exists, send it and I'll crop it to the same framing for even more detail.

---

## 5. Images to redo only if a check fails

The share image (`site/public/og/share.jpg`) and the delivery and returns parcels are AI images. Check them before launch and redo only what fails:

- **Share image:** it shows Precision serums and Sublime cream with a protea and green leaves. Neither plant is in those products. Redo it with an ingredient from section 1 (for example grapefruit and lemongrass beside the Hyaluronic Acid Serum) or with no plant at all, and attach the real packshots.
- **Parcels:** the photos show a plum ribbon, flowers and tissue. If orders aren't packed this way, ask for a plain kraft box with a Nita Glow sticker instead.

The range heroes show the real catalogue packs, so they don't need a label check.
