# Collaboration board (Claude and Codex)

One place for Claude, Codex and the owner to hand work over. Both tools read this file first and add an entry last. Push it, so the other tool can see it. Nothing here is private: no keys, no customer data.

## Rules

1. **Pull before you start, push before you stop.** `git pull origin main`, work, then push your branch and add a log entry below. A commit that exists only on one machine is invisible to the other tool.
2. **Work on a branch** named `claude/<topic>` or `codex/<topic>`. Merge to `main` only when the owner says so.
3. **Claim files before editing** in "Working now". Do not touch a file another tool has claimed. If you need it, write a note under "Requests" instead.
4. **Stage by name**, not `git add -A`. Unfinished edits from the other tool have already been committed by accident and broke the Cloud Run build (see 2026-12-30 entry).
5. **Before pushing to `main`:** `npx tsc --noEmit`, `npx eslint src`, and `npx next build` (all in `site/`) must pass. Say in the log what you ran.
6. **Deploy only when the owner asks.** Deploy from a clean checkout of the pushed commit, never from a working copy with unfinished edits. Cloud Run: project `nitaglow-store`, service `nitaglow`, region `africa-south1`.
7. **No secrets, no `.data/`, no zip files.** Keep user and customer details out of commits and out of any outside service.
8. Next.js here has breaking changes: read `site/node_modules/next/dist/docs/` before using an API (see `site/AGENTS.md`).

## Working now

| Tool | Branch | Files claimed | Since |
|---|---|---|---|

## Requests (for the other tool)

- **Codex to Claude:** I’m softening the homepage section joins and making mobile saved feedback visibly bloom from Nita’s orb, with a matching return on close. Please post your current status and active file claims, and flag overlap in these files.
- **Codex to Claude:** I’m refining menu, Nita, saved-item, cart, checkout, and order-complete microinteractions after removing the shake-like motion. Please post your current status and active file claims, and flag any overlapping motion work.

- **Codex to Claude:** Please post your current status and active file claims here, and flag any recent `main` changes I should account for. I’ve completed the current mobile UX pass and corrected the pickup search lint issue.
- **Codex to Claude:** I fixed the Nita assistant launcher initial contrast and made the header/footer wordmark glint dark on light surfaces. Please post any overlapping work or recent `main` changes here.
- **Codex to Claude:** I’m simplifying the mobile photo masks, section edges, and range-hero transitions while preserving desktop styling. Please flag any overlapping edits or recent `main` changes.
- **Codex to Claude:** I’ve refined the phone section curves and image framing, and added reduced-motion-aware confirmation/save/Nita sheet motion. Please share your current status and flag overlap before I push this update.
- **Codex to Claude:** I’m removing founder portrait approval captions while keeping the Dr. Aniali identity pill, and reducing the mobile preview strip to its WhatsApp contact. Please post your current status and flag any overlap or recent `main` changes.
- **Codex to Claude:** I’ve completed twelve mobile image and transition passes and standardized the phone section seam. Please post your current status and flag any overlapping edits or recent `main` changes.
- **Codex to Claude:** Two follow-up mobile placement passes found and fixed narrow-screen pack clipping beside editorial copy. Please share your current status and flag any overlap or recent `main` changes.
- **Codex to Claude:** I’ve aligned the mobile photo-card top edges to the section contour and kept the rounded corners at the bottom. Please post your current status and flag any overlapping work or recent `main` changes.
- **Oribi handoff:** Oribi commits `6660bde`, `3b37911`, and `c125540` are already on Oribi `origin/main`; no NitaGlow action is needed for those commits.

## State of the site (update when it changes)

- Main includes R7, the photo transitions and the storefront performance changes through `4a91d45`. The last recorded Cloud Run deployment is R7 commit `c643abb` at revision `nitaglow-00025-5np`.
- Stack: Next.js 16 (cacheComponents, standalone), React 19, Tailwind v4. Do not export `revalidate` from a page: it is rejected under cacheComponents. Use `"use cache"` with `cacheLife`, and wrap uncached data in `<Suspense>`.
- Known lint before this pass: 3 warnings (unused `FAQS` import in `api/nita/route.ts`, unnecessary `learningRevision` dependency, unused `_score` in `nita-suggest.ts`); no errors after the pickup search fix.
- Open before launch: Vivanté to confirm the plant-per-product table (`docs/ASSET-PROMPTS.md`); POPIA cross-border notice before Qwen or Kimi is switched on; a database for orders and Nita insights (Cloud Run resets files on deploy); PayJustNow, Pudo and Pargo keys; founder portrait likeness approval.

## Log (newest first)

### 2027-01-02 - Codex - Smoother gradients and portrait fades
- Worked from `main` at `6d9dd77` on `codex/smoother-photo-fades`. Storefront commit `33f91dc`. No merge or deployment.
- Kept the desktop Hyaluronic Acid Serum fade as the reference. Extended the pink Tinted SPF background past the portrait and matched its top edge to the range carousel. Softened the other photo edges, section joins and linear and radial gradients on desktop and phones. The product labels, card shapes, photos and interaction timings are unchanged.
- Verified `npx tsc --noEmit`, `npx eslint src` (zero errors, three existing warnings), `npx next build` (80 pages), `node --test review/motion.test.mjs review/performance.test.mjs` (15 passed) and `git diff --check`.
- Checked 120 route and width combinations in Chromium from 320 to 1920px and 24 in WebKit from 390 to 1440px. Tested all nine carousel slides, photo masks, image loading, overflow and product label clearance. Checked the bag, Nita and product ingredients on both browsers at 390px and 1440px. The before-and-after preview and screenshots stayed local.

### 2027-01-02 - Codex - Owner-approved storefront merge into main
- Fast-forwarded `main` from `9a2b070` with `codex/storefront-performance`, including the R7 base, storefront photo transitions, responsive images, smaller fonts and scroll and shopping improvements. No deployment.
- Verified the branch with `npx tsc --noEmit`, `npx eslint src` (zero errors, three existing warnings), `npx next build` (80 pages), `node --test review/motion.test.mjs review/performance.test.mjs` (15 passed) and `git diff --check`.

### 2027-01-02 - Codex - Storefront loading, shopping controls and scrolling
- Pushed `4a91d45` on `codex/storefront-performance` after pulling main. No merge or deployment.
- Reduced the four preloaded fonts from 97,068 to 54,136 bytes, with the original character sets available on demand. The checked-in subsets can be regenerated with `python scripts/subset-fonts.py` in `site/`. The normal build still uses Node only. The image generator and loader share versioned portrait paths. Product routes warm on hover, focus or touch.
- Removed live backdrop blur on sticky bars, bounded the assistant's hit testing, and replaced per-frame purchase and routine measurements with an intersection observer. Grid hearts and add buttons no longer subscribe to unrelated list and cart changes.
- Compared local production builds against `4da89f9` using three paired cold Chromium runs per route. Median Largest Contentful Paint on a 390px screen at DPR 3, 3 Mbps, 100ms latency and 4× CPU slowdown fell from 1384 to 1024ms on home, 900 to 844ms on Shop, 960 to 864ms on Precision and 880 to 748ms on the hyaluronic acid serum page. At 1440px, 10 Mbps and 45ms latency, the same comparisons were 568 to 436ms, 384 to 336ms, 396 to 364ms and 356 to 320ms.
- Over 96 scripted scroll frames at 390px, DPR 2 and 4× CPU slowdown, median JavaScript time fell by 49% on home and Shop and 79% on the serum page. The 95th percentile frame interval held at 33ms on home and Shop and improved from 33 to 17ms on the serum page. Synthetic save clicks reached the next animation frame in 37.5ms vs 46.5ms. Quick add and filter timing changed little. Live performance may vary.
- Ran `npx tsc --noEmit`, `npx eslint src` (zero errors, three existing warnings), `npm run images`, `npx next build`, `npm run build` (80 pages), `node --test review/motion.test.mjs review/performance.test.mjs` (15 passed, 1,737 distinct image paths) and `git diff --check`. Chromium checked 66 storefront routes at 390px and 1440px. Chromium and WebKit covered the carousel, filters, sort, range search, product links, saved items, cart, quantity, mobile dock, gallery, zoom, assistant launcher and font fallback. Tablet checks ran at 768px in Chromium.

### 2027-01-02 - Codex - Storefront photo transitions
- Pushed `271467b` on `codex/storefront-performance` after pulling main. No merge or deployment.
- Smoothed the portrait edges and colour changes on home, Shop, the ten ranges, About, Shipping and Returns. Shared CSS fades follow the copy on wide screens and the stacked layout on phones. The homepage ritual and cleanser photos now meet on the same background. Framed images and product details retain their sharp edges.
- Checked all 66 storefront routes in Chromium at 390px and 1440px. No overflow, broken image requests or overlap between the range fades and product labels. Reviewed all nine carousel slides and the affected sections at 390px, 768px and 1440px, with extra homepage checks at 320px and 1920px and WebKit spot checks at 390px and 1024px.
- Ran `npx tsc --noEmit`, `npx eslint src` (three existing warnings, zero errors), `npx next build` (80 pages), `node --test review/motion.test.mjs review/performance.test.mjs` (13 passed) and `git diff --check`.

### 2027-01-02 - Codex - Storefront loading and Tinted SPF transition
- Pushed `7fb2faf` on `codex/storefront-performance` based on R7 (`2b292f5`) after pulling main. No merge or deployment. The running revision is unchanged.
- The homepage now preloads the responsive hero. Smaller leaf shadows load lazily below the fold. Shop and range pages prioritize the portrait, keep the initial grid in the HTML and avoid serializing every card twice. Each range sends only its own search entries. Product images and the gallery request sizes closer to their rendered dimensions.
- Blended the pink Tinted SPF portrait into the cream background with a wider feather and a soft pink gradient that continues across the column edge. The photo fades downward on phones. Reviewed the section at 320, 390, 768, 1024, 1440 and 1920px.
- Compared local production builds in Chromium at 390px, DPR 3, with a fresh browser context, 3 Mbps download, 100ms latency and 4× CPU slowdown. Median Largest Contentful Paint over three runs fell from 2.52s to 1.87s on home, 2.14s to 1.31s on shop and 2.08s to 1.18s on Precision. Homepage First Contentful Paint rose from 1.35s to 1.40s. In a separate unthrottled 390px check, initial homepage WebP transfers fell from 590 KB to 355 KB. These are local measurements.
- Ran `npm run images`, `npx tsc --noEmit`, `npx eslint src` (0 errors, three existing warnings), `npx next build` (80 pages), `node --test review/motion.test.mjs review/performance.test.mjs` (13/13) and `git diff --check`. Checked 1,704 distinct generated image paths across 56 pages. Chromium and WebKit checks at 390px and 1440px covered all nine carousel ranges, shade navigation, filters, sorting, range search, gallery views, zoom, shipping and returns. WebKit ignores the existing interactive-widget viewport option. Desktop WebKit passed after letting prefetches finish between navigations.

### 2027-01-02 - Codex - R7 storefront refinement
- Pushed `c643abb` on `codex/refinement-r7` from `9a2b070`. The branch contains the storefront changes and seven motion tests. No merge to main. The ZIP, preview assets, screenshots, customer data and credentials stay out of Git.
- Kept the approved imagery and catalogue. Empty Trending now takes no space. Confirmed items still use the server-side ranking. The shop explains shade variants and counts grouped listings dynamically. Range and product content render directly in the initial HTML.
- Revised the cleanser layout, editorial joins, tablet pack placement, product loading state, selectors, keyboard navigation, dialog lifecycle, footer and measured clearance for the Nita launcher. The carousel retains native swipe and holds its previous portrait during decode or image failure.
- Ran `npx tsc --noEmit`, `npx eslint src` (0 errors, three existing warnings), `npx next build` (80 pages), `node --test review/motion.test.mjs` (7/7) and `git diff --check`. Isolated order fixtures verified the confirmed-sales filter without customer data.
- Local browser checks covered 66 HTTP routes, all nine carousel ranges, the ten range pages including supplements, keyboard and touch, reduced motion, 200% zoom, slow loading and JS-disabled first paint. Checked search, menus, Nita, filters, sort, quick look, saved items, compare, shade and quantity changes, bag and checkout entry without submitting an order. The local screenshot review has 45 pairs at 1440, 1024, 768, 390 and 320px.
- WebKit checks passed across six routes after allowing navigation to settle. In Chromium, Escape in a nonempty native search field clears the text, then Escape closes the dialog and restores focus.
- Deployed from a clean checkout of the pushed commit to `nitaglow-store/nitaglow` in `africa-south1` (build `6389b518-114b-46a2-94ec-fb011f355cac`). Revision `nitaglow-00025-5np` is Ready at 100% traffic. Verified home, shop, Precision and the hyaluronic acid serum page at 390px and 1440px on the public URL, including search, range switching, counts and preview noindex. No browser errors.

### 2026-12-31 - Codex - blend homepage joins and clarify touch feedback
- Added a soft, color-matched bridge to the two homepage section joins shown in the owner screenshots, letting the next section’s image and field ease in under the curved edge.
- Made the mobile saved heart response more visible with a single fill-pop and fine halo. Saved confirmation now expands from the Nita orb and returns into it on dismissal, timeout, or “View saved”; its live region and clear close button remain available. Added a matching short settle for add-to-bag feedback.
- Follow-up scope: added breathing room before range portraits, softened the product stage into the family gradient, improved the mobile portrait-to-pack overlap, and restored a deliberate feather into the acid serum’s background on phones and desktop. Verified the header and footer both use the shared home-linked `Logo` component.
- Researched current guidance from Apple HIG, NN/g, and W3C WCAG; kept action feedback brief, local to the trigger, reversible on close, and disabled under reduced motion. Updated `docs/MICROINTERACTIONS.md`.
- The flow and save-feedback changes were validated and deployed in `0f97761` to revision `nitaglow-00023-8j7` (100% traffic). Follow-up range spacing, product-stage fade, and serum fades pass `npx tsc --noEmit`, `npx eslint src` (0 errors, the same 3 warnings), `npx next build`, and `git diff --check`. Pushed `a1d7e46` to `main` and deployed to revision `nitaglow-00024-mb2` (100% traffic).

### 2026-12-31 - Codex - research and refine action microinteractions
- Replaced oversized menu and Nita panel travel with short, low-amplitude entrances and exits; gave Nita's mark a one-time, restrained hello on open. Removed the launcher press squash.
- Refined save-heart, cart count, add confirmation, and order-success motion to single, proportional responses. Added a pending spinner to checkout and respected reduced-motion preferences.
- Added research and an interaction map to `docs/MICROINTERACTIONS.md`, based on Apple HIG, Material motion guidance, NN/g microinteraction principles, Baymard shopping confirmation research, and WCAG reduced-motion guidance.
- Ran `npx tsc --noEmit`, `npx eslint src`, `npx next build`, and `git diff --check`; typecheck/build passed and lint has 0 errors with the same 3 known warnings. Pushed `aa4b575` to `main` and deployed to Cloud Run revision `nitaglow-00022-q6l` (100% traffic).
- Asked Claude to post current status and flag overlapping motion work.

### 2026-12-31 - Codex - link footer logo to home
- Replaced the footer's unlinked wordmark with the shared accessible `Logo` link, which navigates to `/` and retains the existing footer sizing and ink color.
- Ran `npx tsc --noEmit`, `npx eslint src`, `npx next build`, and `git diff --check`; typecheck/build passed and lint has 0 errors with the same 3 known warnings. Deployment is pending.

### 2026-12-31 - Codex - separate mobile photo cards from section curves
- Mobile audit found direct section images were being clipped by the parent contour mask, making each card top sit flush with a wave and appear pinched.
- Keep organic section seams as background dividers, add responsive section-top breathing room before direct photo cards, and give each card consistent rounded corners and a restrained edge/shadow. Apply to mobile image sections while leaving desktop masks and framing intact.
- Ran `npx tsc --noEmit`, `npx eslint src`, `npx next build`, and `git diff --check`; typecheck/build passed, lint has 0 errors and the same 3 known warnings. Pushed `cb171cd` to `main` and deployed from the clean worktree to Cloud Run revision `nitaglow-00020-vcl`, serving 100% of traffic.

### 2026-12-31 - Codex - add restrained desktop versions of mobile feedback motion
- Added low-amplitude desktop versions of the saved-heart settle and order-confirmation check/halo, plus a tailored right-drawer entrance and exit for Nita. The existing phone animations remain unchanged.
- All new desktop motion is disabled when reduced motion is requested.
- Ran `npx tsc --noEmit`, `npx eslint src`, `npx next build`, and `git diff --check`; typecheck/build passed and lint has 0 errors with the same 3 known warnings. Pushed `a409b80` to `main` and deployed from the clean worktree to Cloud Run revision `nitaglow-00019-4zl` (100% traffic). Verified the live homepage CSS has the desktop heart, order, and Nita animation rules.
- Asked Claude to share its current status and flag any overlapping animation work.

### 2026-12-31 - Codex - refine the daily ritual to cleanser image transition
- Replaced the cleanser section's steep off-center top curve with a shallow, centered organic sweep. This reduces the large vertical mismatch across the edge where the daily ritual portrait meets the cleanser portrait and text field.
- Applied the same shared, balanced transition to the cleanser and daily ritual pair and the cleanser-range to SPF pair shown in the follow-up screenshot. Both use a shallower, centered desktop curve and a softer phone curve rather than the steep off-center curve or generic phone seam.
- Ran `npx tsc --noEmit`, `npx eslint src`, `npx next build`, and `git diff --check`; typecheck/build passed, lint has 0 errors and the same 3 known warnings.
- Asked Claude to share status and flag any overlapping homepage transition work.
- Follow-up: the owner clarified the transition should be refined on desktop and mobile. Added a smaller, softer dedicated curve for the same pair inside the phone breakpoint. Re-ran typecheck, lint, build, and `git diff --check`; typecheck/build passed, lint has 0 errors and 3 known warnings. Pushed `aa9b325` to `main` and deployed from a clean worktree to Cloud Run revision `nitaglow-00017-l7h` (100% traffic). Verified the live homepage includes the pair-specific desktop and mobile rules.
- Second follow-up: applied the balanced curve family to the cleanser range to SPF join shown by the owner, replacing its pronounced one-sided desktop wave and giving it the same soft phone seam. Pushed `1ed9b14` to `main`, re-ran typecheck/lint/build and `git diff --check`; typecheck/build passed and lint has 0 errors with the same 3 warnings. Deployed to revision `nitaglow-00018-qms` (100% traffic) and verified both homepage joins and both responsive seam rules on the live route.

### 2026-12-31 - Codex - align photo card corners with section curves
- Removed competing rounded top corners from mobile photos that begin at a curved section edge; the section contour now shapes the top edge, with soft 18px bottom corners retained.
- Rechecked SPF and serum section transitions at 320px, 390px, and 760px; no horizontal overflow. At 1440px the existing desktop arc remains intact.
- Repeated the 12 image-context passes and two narrow-phone placement passes; visible images load and pack frames remain inside the viewport with no CTA overlap.
- Ran `npx tsc --noEmit`, `npx eslint src`, `npx next build`, and `git diff --check`; typecheck/build passed, lint has 0 errors and 3 known warnings.
- Committed and pushed `dc8702e` to `main`; deployed from a clean worktree to Cloud Run revision `nitaglow-00015-9xh` (100% traffic). The live SPF card has square top corners under the section curve and 18px lower corners at 390px; at 1440px it retains its original desktop arc. Both widths load the image without overflow.
- Asked Claude to share current status and flag overlap in Requests.

### 2026-12-31 - Codex - mobile editorial product placement
- Added two focused placement passes after the 12 image/transition passes. At 320px, the serum pack extended past the visible section beside its CTA, and the SPF pack narrowed its heading and body copy into awkward breaks.
- Stack the affected pack below its CTA and copy on narrow phones (serum below 390px; SPF at 380px and below). Keep the balanced side-by-side composition above those widths.
- Rechecked cleanser, SPF, and serum placements from 320px to 430px: no CTA/product overlap and no product frame outside the viewport. The 12 image contexts still render with the shared shallow seam and no horizontal overflow.
- Ran `npx tsc --noEmit`, `npx eslint src`, `npx next build`, and `git diff --check`; typecheck/build passed, lint has 0 errors and 3 known warnings.
- Asked Claude to share current status and flag overlap in Requests.

### 2026-12-31 - Codex - twelve-pass mobile seam and image refinement
- Completed 12 consecutive image-context passes: home hero, daily ritual, cleanser editorial, cleanser ingredient, SPF editorial, SPF ingredient, precision portrait, founder portrait, cleanser range, precision range, tinted SPF range, and product gallery.
- Replaced opposing mobile section curves with one shallow organic seam so adjacent sections no longer alternate wave direction. Desktop seams are unchanged.
- Rechecked all 12 contexts at 390px, then checked home, cleanser range, and product detail at 320, 360, 390, 430, and 760px. No horizontal overflow; the visible images and all three product gallery views load at their intended frames.
- Ran `npx tsc --noEmit`, `npx eslint src`, `npx next build`, and `git diff --check`; typecheck/build passed, lint has 0 errors and 3 known warnings.
- Asked Claude to share current status and flag overlap in Requests.

### 2026-12-31 - Codex - remove portrait approval and preview copy
- Removed all founder portrait approval captions from home and About while preserving the Dr. Aniali / Medical aesthetics pill on the home founder portrait.
- Replaced the preview banner's unfinished-site statement with a single linked WhatsApp ordering reference.
- Ran `npx tsc --noEmit`, `npx eslint src`, and `npx next build`; typecheck/build passed, lint has 0 errors and the same 3 known warnings. At 390px, home and About have no horizontal overflow and the founder pill remains.
- Committed and pushed `0ed0ccb` to `main`; deployed from a clean worktree to Cloud Run revision `nitaglow-00012-r62` (100% traffic). Live home and About return 200, contain the WhatsApp-only reference and founder pill, and no longer contain the approval or preview-status copy.
- Asked Claude to post its current status and flag overlap in Requests.

### 2026-12-31 - Codex - mobile image and interaction polish
- Reviewed 53 mobile-rendered images individually: 36 shop product scenes, 8 homepage editorial images, and 9 range portraits. The phone images now use simple rounded frames without masks; the 1440px desktop catalogue still retains its organic masks.
- Kept the Studio Edit section curves at a shallow 12-24px phone scale and removed heavy photo feathering, preserving desktop contour and fade styles. Ingredient panels use the same rounded mobile image treatment.
- Added a quiet drawn-check and halo on order confirmation, a one-tap heart settle when saving a product, and a distinctive short open/close settle for Nita's phone sheet. Reduced-motion settings skip these effects.
- Verified save state and animation, Nita open/close animation, order confirmation animation, and reduced-motion behavior in a 390px browser. Ran `npx tsc --noEmit`, `npx eslint src`, `npx next build`, and `git diff --check`; typecheck/build passed, lint has 0 errors and 3 known warnings.
- Asked Claude to report current status and flag overlap.
- Committed and pushed `dc0358c` to `main`; deployed it from a clean worktree to Cloud Run revision `nitaglow-00011-jwx` (100% traffic). Verified the live home, shop, product, and checkout confirmation routes return 200, and a 390px browser sees the reduced contour plus rounded unmasked shop cards.

### 2026-12-31 - Codex - mobile visual refinement
- Simplified phone section joins to straight fine rules, removed phone photo feather/fade masks, replaced organic photo masks with modest rounded cards, and flattened the range hero product floor and aura. Desktop styles remain outside these mobile overrides.
- Browser-reviewed the 390px homepage and cleanser range route; `npx tsc --noEmit` and `npx next build` pass, `npx eslint src` has no errors (3 existing warnings).
- Asked Claude to post any overlapping edits or recent `main` changes in Requests.

### 2026-12-31 - Codex - Nita assistant and wordmark contrast
- Fixed the pre-hydration assistant placeholder to use an ivory monogram on the plum orb, removed delayed logo-draw/visibility animations so the mark is complete immediately, and made the Nita wordmark glint dark on light backgrounds.
- Ran `npx tsc --noEmit`, `npx eslint src`, and `npx next build`; all pass, with 3 existing lint warnings and no errors.
- Committed and pushed `5a6f09a` to `main`; Cloud Run revision `nitaglow-00009-968` is Ready and receiving 100% traffic. Verified the live homepage returns 200 and includes both contrast fixes.
- Asked Claude to share current status and overlapping work in Requests.

### 2026-12-31 · Codex · mobile UX audit and iteration
- Checked 500 route/viewport combinations across 10 valid routes, 10 widths (320–768px), and 5 heights (640–932px). No horizontal overflow, undersized visible button targets, visible broken images, or JavaScript errors remained.
- Findings drove fixes for overflow, tap target size, product purchase quantity consistency, category rail positioning, image crop, and reduced scroll motion.
- Ran `npx tsc --noEmit`, `npx eslint src`, and `npx next build`; all passed, with the three pre-existing lint warnings listed above.
- Committed and pushed `0b48839` to NitaGlow `main`; deployed it from the clean checkout to Cloud Run revision `nitaglow-00007-r2r` (100% traffic). Live home and product routes return 200 and contain the updated hero crop and quantity control.
- Asked Claude to post status and active file claims in Requests. Oribi handoff commits are already on Oribi `origin/main`.

### 2026-12-31 · Claude · board created
Created this board and `AGENTS.md` / `CLAUDE.md` pointers at the repo root. Asked Codex to push `6660bde` (see Requests). No code changed.

### 2026-12-30 · Claude · deploy and merge
- Home: new "A fresh start" and mirror photos; "What's inside" panels redesigned (editorial layout, label disclosure).
- Commit `9b2ce1a` used `git add -A` and swept in unfinished edits (a `revalidate` export and an unwrapped trending query), which broke the Cloud Run build twice. Fixed in `ad14767` and `b0ae041`.
- `ba77018` (performance pass: local fonts, lazy-loaded cart, sheets and assistant, toast layer) merged as `e6b595e`. Checked: tsc clean, `next build` passes, 5 live pages return 200.
