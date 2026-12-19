# Oribi website

Investor and partner website for Oribi, with the enquiry service behind it.

```
web/   Next.js site (React, TypeScript), exported as static files
api/   Java 21 service that receives partnerships and investment enquiries
```

## Website (`web/`)

Next.js App Router with React 19 and TypeScript. The site is exported to plain static files, so it runs on Cloudflare without a server.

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
| `NEXT_PUBLIC_BASE_PATH` | Sub-folder the site is served from. Leave empty: the site is served from the root of `www.oribi.com.na`. |
| `NEXT_PUBLIC_SITE_URL` | Public address, used for social previews. |
| `NEXT_PUBLIC_ENQUIRY_API` | Address of the enquiry API. While empty, the form opens a ready-written email to accounts@oribi.com.na instead. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public Cloudflare Turnstile site key. Leave empty to omit the challenge widget. |

Cloudflare serves the security headers in `public/_headers`. Its Content Security Policy permits the production enquiry API at `https://api.oribi.com.na`; if `NEXT_PUBLIC_ENQUIRY_API` points to another host, update `connect-src` in that file to match. The policy blocks inline event-handler attributes and base URL changes, but allows inline script elements because the static Next.js export uses them for hydration. It is not a complete defence against script injection.

The generated `robots.txt` and `sitemap.xml` support indexing at the configured site URL. Search engines and AI answer/search agents can index and cite public pages, while known model-training crawlers are asked not to crawl them. Robots directives are advisory. For stronger enforcement, use Cloudflare AI Crawl Control for the `oribi.com.na` zone: block the training crawlers you want to exclude, allow search/answer crawlers, and enable robots.txt enforcement. Edge rules can block identified crawlers, not every bot or copied page. Since this site is public, its rendered pages and downloaded assets remain visible and copyable to visitors; do not put confidential information in them.

After deployment, the domain owner can submit `/sitemap.xml` through verified Google Search Console and Bing Webmaster Tools accounts. Generating the sitemap does not submit it automatically or guarantee indexing or rankings. Keep the route list in `app/sitemap.ts` in sync when adding or removing pages.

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

About 15 seconds (six bars of the soundtrack), cut on the music's bar grid from continuous takes only: the farm from the air, a walk through the greenhouse, lettuce close up, planting the raft beds, and the fish water. Every dissolve is two beats long and centred on a bar line, and the file starts and ends half-way through the same dissolve, so it loops without a seam. When the sound is on, the music starts in step with the film's bar phase and a gentle playback-rate nudge keeps them locked. The hero's wallpaper is the aerial photograph of the farm: it shows straight away, the film fades in over it only once it is actually moving, fades back to it if the film stalls, and the photograph simply stays if the film cannot load. 1080p for large, sharp screens on a fast connection, 720p otherwise, each as MP4 and WebM.

The soundtrack (`public/assets/audio/oribi-theme`, WebM and M4A) is "Desert Opportunity", an instrumental at 98 bpm in E major. The file starts on the song's first downbeat and stops at bar 30, before the song's own fade-out. Bars 0-14 (the build and the first full section) play once; bars 14-30 then loop for as long as the sound is on, each round with its lift, build and biggest section. The file's last bar is a crossfade from bar 29 into bar 13 (both on the same chord leading home), so the jump from bar 30 back to bar 14 lands exactly where the song would go. It is played through Web Audio, which loops it sample-accurately with explicit loop points (an ordinary audio element would play the codecs' few milliseconds of padding as a gap); browsers without Web Audio fall back to a looping audio element. The master is denser and more energetic than the original (parallel compression, a little presence and high-end width, a cleaner low-mid), loudness-normalised to about -16 LUFS. The film is cut on a 97.5 bpm grid; while the music plays, it runs at the song's tempo (about 0.5% faster, invisible) and a gentle playback-rate nudge keeps each film bar starting with a bar of the music. It is mastered for small speakers: no sub-bass rumble, a soft knee instead of hard peaks, and true peaks about 2.5 dB below full scale. It starts when someone lands on the home page or reloads it, never when they come back to home from another page of the site. Most browsers hold sound until the visitor's first tap or key press, so the hero shows a "Tap for sound" control until then; the same control turns it on and off.

### Charts

`components/Viz.tsx` holds the site's charts: a waffle (share of a hundred), ring (a single share), columns (a value then and now), step line (a share over time), segmented bar (a total split into parts) and range band. They are plain HTML and SVG rendered at build time, with no chart library. Each one builds once as it scrolls into view. The style follows publication practice: flat colour, direct labels instead of legends where possible, minimal gridlines, figures in tabular numerals and every figure sourced on the page.

### Namibian horizons

Every page ends on a Namibian landscape between the "Next" link and the footer (`components/NextUp.tsx`, chosen by the next page). The photographs' skies are cut away, so the land stands in the "Next" section's own sky, warming to a pale desert haze at the horizon; the sides dissolve into that sky and the ground fades into the footer's navy. Photos supplied by Oribi, cropped to a wide band, lightly graded and exported at 2,560 and 1,280 px.

### Phones

Below 860 px the site works like an app: a bottom bar with Home, The farm, Briefing, Produce and Menu; the menu opens as a sheet from the bottom; card groups become swipe rails; the gallery swipes natively. `public/manifest.webmanifest` lets visitors add the site to their home screen.

### Publishing

`www.oribi.com.na` is hosted on Cloudflare as a Worker named `oribi-demo` (the name was kept so the domains stayed attached) that serves the exported files. Cloudflare builds it from this repository's `main` branch with these settings: root directory `web`, build command `npm run build`, deploy command `npx wrangler deploy`, and `NEXT_PUBLIC_BASE_PATH` left empty. `web/wrangler.jsonc` tells the deploy step to publish the `out` folder and use `404.html` for unknown addresses. Pushing to `main` publishes the site; nothing else is needed. To check a build locally:

```bash
cd web
npm install
npm run build    # writes the finished site to web/out
```

## Enquiry service (`api/`)

A small Java 21 service with no third-party runtime dependencies (JDK HTTP server and client only), so there is little to patch and it starts in milliseconds.

- `POST /api/enquiries` validates the enquiry, applies in-memory per-client, per-email and global rate limits, saves it to `enquiries.jsonl`, emails it to accounts@oribi.com.na and, if set, forwards it to a webhook
- `GET /health` returns `{"status":"ok"}`
- Cross-origin requests are accepted only from `ALLOWED_ORIGINS`
- JSON responses are non-cacheable and API responses include browser security headers
- A hidden form field filters out most automated submissions
- Limits apply per connection, per email address (3 an hour) and across all visitors, so a botnet cannot flood the inbox
- Slow-connection and connection-count limits protect the server from slowloris-style attacks; invisible and bidirectional-override characters are stripped from submitted text
- `NOTIFY_WEBHOOK_URL` must use HTTPS (localhost excepted)
- Optional Cloudflare Turnstile verification rejects missing, invalid, expired or wrong-host/action tokens before storing an enquiry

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
| `MAIL_TO` | `accounts@oribi.com.na` | Inbox that receives general enquiries (investors, partners, press, visits). Replies go straight to the visitor |
| `MAIL_SALES_TO` | `clifford.steyn@oribi.com.na` | Inbox that receives buyer and off-taker enquiries |
| `NOTIFY_WEBHOOK_URL` | (off) | Optional HTTPS webhook that also receives each enquiry; HTTP is allowed only for localhost or 127.0.0.1 |
| `NOTIFY_WEBHOOK_TOKEN` | (none) | Sent as a bearer token to the webhook |
| `TRUST_PROXY` | `false` | Read the visitor address from `CF-Connecting-IP` or `X-Forwarded-For` only when the origin is restricted to a trusted proxy that overwrites these headers |
| `RATE_LIMIT_REQUESTS` | `5` | Enquiries allowed per connection per window |
| `RATE_LIMIT_WINDOW_MINUTES` | `10` | Length of the rate-limit window |
| `GLOBAL_RATE_LIMIT_REQUESTS` | `100` | Maximum accepted enquiries per process per global window |
| `GLOBAL_RATE_LIMIT_WINDOW_MINUTES` | `60` | Length of the global rate-limit window |
| `GLOBAL_RATE_LIMIT_REQUESTS` | `100` | Enquiries accepted across all visitors per global window; counted only after the challenge passes, so junk traffic cannot use it up |
| `GLOBAL_RATE_LIMIT_WINDOW_MINUTES` | `60` | Length of the global window |
| `TURNSTILE_SECRET_KEY` | (off) | Server-side Cloudflare Turnstile secret; set alongside the website's `NEXT_PUBLIC_TURNSTILE_SITE_KEY` |

When Turnstile is enabled, the API fails closed if Cloudflare's verification service is unavailable. The per-client and per-email in-memory limiters allow at most 10,000 keys each and temporarily reject new keys when full; expired entries are pruned every five minutes. The per-email limit is three enquiries per hour. All limits are per process, reset on restart and can deny legitimate requests if exhausted.

For production, enable Cloudflare managed WAF and bot protections and configure an edge rate limit for `POST /api/enquiries`. Use the real Turnstile site and secret keys together and restrict the API origin to the trusted proxy; otherwise clients can bypass edge controls or spoof forwarded IP headers. Leave `TRUST_PROXY=false` unless that restriction is in place. Run the container with `--read-only --cap-drop=ALL --security-opt no-new-privileges --tmpfs /tmp` and only `/data` writable. Vulnerability reports go to the address in `/.well-known/security.txt`. Use STARTTLS or SSL with a certificate valid for `SMTP_HOST`; do not send SMTP credentials over `SMTP_SECURITY=none`. Protect the enquiry data directory and backups with restricted access and appropriate retention. Monitor WAF events, API errors and limiter saturation, and test that legitimate users and crawlers can still reach the site.

The current email-app fallback does not send submissions through the API, so API rate limiting and Turnstile cannot protect it. The public email inbox itself needs provider-side spam filtering. These settings require action in the hosting and mail-provider accounts; they are not enabled by committing this repository. No single control stops all distributed abuse.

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


## Images

Images are WebP, lightly denoised and capped at 1920 px (1200 px for the `-900` card versions, 1600 px for textures), which keeps every page at roughly 2 to 3.5 MB of images instead of 6 to 8 MB. Only the social-sharing image (`aerial-oblique-900.jpg`) stays JPEG. The Produce "lines" backdrop (`produce-greens`) is a colour-matched blend of eight leaf and herb photographs; the header texture (`styles/texture/liquid.webp`) is a strip of the supplied blue liquid pattern, blended softly into the brand blue.

## IndexNow (Bing and other search engines)

The IndexNow key file (`web/public/8fc76d0b1ca043c8bd2806846aa232e8.txt`) is served from the site root. The key is public by design.
After new or changed pages are live, submit every page in the live sitemap:

```
node web/scripts/indexnow.mjs
```

Check that they were received in Bing Webmaster Tools, under IndexNow.
