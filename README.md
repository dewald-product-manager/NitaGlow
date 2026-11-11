# Oribi website

Investor and partner website for Oribi, with the enquiry service behind it.

```
web/   Next.js site (React, TypeScript), exported as static files
api/   Java 21 service that receives partnerships and investment enquiries
```

## Website (`web/`)

Next.js App Router with React 19 and TypeScript. The site is exported to plain static files, so it runs on GitHub Pages now and on Cloudflare Pages later without a server.

```bash
cd web
cp .env.example .env.local     # adjust if needed
npm install
npm run dev                    # http://localhost:3000
npm run build                  # static site in web/out
npm run typecheck
```

Settings (build time, see `.env.example`):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | Sub-folder the site is served from. `/Oribi_Demo` for the GitHub Pages demo, empty on `www.oribi.com.na`. |
| `NEXT_PUBLIC_SITE_URL` | Public address, used for social previews. |
| `NEXT_PUBLIC_ENQUIRY_API` | Address of the enquiry API. While empty, the form opens a ready-written email to accounts@oribi.com.na instead. |

Layout of the code:

- `app/` one folder per page, plus the shared layout, page template and 404 page
- `components/` header, footer, partner wall, team, press list, distance card, enquiry form, closing call to action
- `lib/effects.ts` scroll, reveal and hover behaviour (no dependencies, re-runs on navigation)
- `lib/enquiry.ts` form validation and submission, with an email fallback to accounts@oribi.com.na
- `styles/globals.css` the full design system: tokens, type, section openers, buttons, components, motion, responsive rules
- `styles/cursor/` the Oribi leaf pointer, normal and hover states
- `styles/texture/` the fine grain and the soft abstract backdrops used on dark surfaces
- `public/assets/img/` photography, portraits and logos
- `public/assets/video/` the home page film, 720p and 1080p, in WebM and MP4
- `lib/articles.tsx` the Oribi articles shown on the Resources page

### The home page film

About 13 seconds, cut from the Oribi farm video as one smooth edit: four long shots (0:02 to 0:08 including the flight over the greenhouse roofs, 0:30 to 0:35, 1:04 to 1:07 and 1:42.5 to 1:46) joined by slow 1.2-second dissolves, with the last shot dissolving back into the first so the loop has no seam. The poster is the film's first frame, so the hand-over from still to film is invisible. Files: 1080p (about 3.9 MB) for large, sharp screens on a fast connection and 720p (about 2.1 MB) for everything else, each as MP4 and WebM. The last shot fades back into the first, so it loops without a jump. No sound. The site picks 1080p on wide screens and 720p elsewhere, and prefers MP4 (H.264), which almost every device decodes in hardware, so scrolling stays smooth. It plays only while the hero is on screen, and is skipped for visitors who ask for reduced motion or data saving, who see the still frame instead.

The soundtrack (`public/assets/audio/oribi-theme`, about 52 seconds, instrumental, WebM and M4A) is the supplied "Sun-Warmed Groove", smoothed and given a light modern layer (a soft, slowly opening synth pad that breathes with the beat, and a filtered synth arpeggio with a gentle echo; no piano-like plucks). It opens warm and close, drops into the full section at about 15 seconds, closes into a filtered breakdown, opens back up through the bar before the second drop at about 27 seconds, and fades out. Joins use equal-power crossfades and filter sweeps rather than hard cuts. It is mastered without saturation or added noise, with the peaks held 2 dB below full scale so it stays clean on small speakers. It plays once when someone lands on the home page or reloads it, never when they come back to home from another page of the site. Most browsers hold sound until the visitor's first tap or key press, so the hero shows a "Tap for sound" control until then; the same control turns it on and off.

### Charts

`components/Viz.tsx` holds the site's charts: a waffle (share of a hundred), ring (a single share), columns (a value then and now), step line (a share over time), segmented bar (a total split into parts) and range band. They are plain HTML and SVG rendered at build time, with no chart library. Each one builds once as it scrolls into view. The style follows publication practice: flat colour, direct labels instead of legends where possible, minimal gridlines, figures in tabular numerals and every figure sourced on the page.

### Namibian horizons

Every page ends on a Namibian landscape between the "Next" link and the footer (`components/NextUp.tsx`, chosen by the next page). The photographs' skies are cut away, so the land stands in the "Next" section's own sky, warming to a pale desert haze at the horizon; the sides dissolve into that sky and the ground fades into the footer's navy. Photos supplied by Oribi, cropped to a wide band, lightly graded and exported at 2,560 and 1,280 px.

### Phones

Below 860 px the site works like an app: a bottom bar with Home, The farm, Briefing, Produce and Menu; the menu opens as a sheet from the bottom; card groups become swipe rails; the gallery swipes natively. `public/manifest.webmanifest` lets visitors add the site to their home screen.

### Publishing the demo

GitHub Pages serves `dewald-product-manager/Oribi_Demo`, branch `main`, folder `/ (root)`. Build with the demo sub-folder and copy the output to that repository:

```bash
cd web
NEXT_PUBLIC_BASE_PATH=/Oribi_Demo npm run build
# copy everything in web/out (including .nojekyll) to the root of Oribi_Demo and push to main
```

For `www.oribi.com.na` on Cloudflare Pages: build command `npm run build`, root directory `web`, output directory `out`, and leave `NEXT_PUBLIC_BASE_PATH` empty.

## Enquiry service (`api/`)

A small Java 21 service with no third-party runtime dependencies (JDK HTTP server and client only), so there is little to patch and it starts in milliseconds.

- `POST /api/enquiries` validates the enquiry, applies a per-connection rate limit, saves it to `enquiries.jsonl`, emails it to accounts@oribi.com.na and, if set, forwards it to a webhook
- `GET /health` returns `{"status":"ok"}`
- Cross-origin requests are accepted only from `ALLOWED_ORIGINS`
- A hidden form field filters out most automated submissions

```bash
cd api
mvn package                         # runs the tests, builds target/oribi-api.jar
ALLOWED_ORIGINS=http://localhost:3000 java -jar target/oribi-api.jar
# or
docker build -t oribi-api . && docker run -p 8080:8080 -e ALLOWED_ORIGINS=https://www.oribi.com.na -v oribi-data:/data oribi-api
```

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `8080` | Listening port |
| `ALLOWED_ORIGINS` | `http://localhost:3000` | Comma-separated site addresses allowed to post enquiries |
| `DATA_DIR` | `data` | Folder for `enquiries.jsonl` |
| `SMTP_HOST` | (off) | Mail server for enquiry emails. Email is off until this is set |
| `SMTP_PORT` | `587` | `465` with `ssl`, `25` with `none` |
| `SMTP_SECURITY` | `starttls` | `starttls`, `ssl` or `none` |
| `SMTP_USER`, `SMTP_PASSWORD` | (none) | Mailbox login, if the server needs one |
| `MAIL_FROM` | `SMTP_USER` | Sender address on enquiry emails |
| `MAIL_TO` | `accounts@oribi.com.na` | Inbox that receives every enquiry. Replies go straight to the visitor |
| `NOTIFY_WEBHOOK_URL` | (off) | Optional webhook that also receives each enquiry, for example Slack, Teams or a Make scenario |
| `NOTIFY_WEBHOOK_TOKEN` | (none) | Sent as a bearer token to the webhook |
| `TRUST_PROXY` | `false` | Read the visitor address from `CF-Connecting-IP` or `X-Forwarded-For` when behind a proxy |
| `RATE_LIMIT_REQUESTS` | `5` | Enquiries allowed per connection per window |
| `RATE_LIMIT_WINDOW_MINUTES` | `10` | Length of the rate-limit window |

Every enquiry is written to the file before it is emailed or sent to the webhook, so nothing is lost if either is down. Failed emails are retried three times.

## Before launch

- Office telephone number
- Mailbox login for the enquiry service (`SMTP_*`), so enquiries arrive at accounts@oribi.com.na
- Consent from the team member in the cos lettuce photo before it is used
- Each principal's approval of their title and biography
- Private-label and Market Share Promotion wording on the Supply page
- Final brand green
- Host the enquiry service and set `NEXT_PUBLIC_ENQUIRY_API`
- Confirm the press list dates and the HortiDaily retailer report
