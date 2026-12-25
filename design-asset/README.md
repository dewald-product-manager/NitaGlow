# Oribi design assets

The Oribi brand range: the logo, the colours, the favicons, the stationery and the email signatures, drawn from the
website's own wordmark, colours and type. Everything here is rebuilt from the repository root with one command:

```
python tools/design-assets.py
```

This folder sits outside `web/`, so the website never publishes it.

| Folder | What is in it | Use it for |
|---|---|---|
| `logo/` | The wordmark (`oribi-logo-*`) and the leaf mark (`oribi-mark-*`) in black, ink, tan and white. Each as SVG, PDF and a 2400 px PNG on transparent. | Anything that carries the brand. Send printers and signwriters the SVG or PDF. |
| `palette/` | `palette.pdf` and `palette.png`: each brand colour with its hex, RGB and where it goes. | Briefing printers, signwriters and other designers. |
| `favicon/` | The website's own icons, as it serves them: `favicon.ico` (16, 32 and 48 px), `favicon.svg`, `favicon.png` (96 px), `apple-touch-icon.png` (180 px), `app-icon-192.png` and `app-icon-512.png`. | Profile pictures and other platforms that ask for a square icon. |
| `stationery/` | The business card (`business-card-oribi.pdf`, page 1 the front and page 2 the back, with front and back SVGs), `business-cards-print.pdf` and `business-cards-a4.pdf`, the letterhead (`letterhead.html`, `letterhead.pdf`), the invoice and quote (`invoice.html`, `quote.html`, each with a blank PDF), the email signature (`email-signature-oribi.html`) and `fonts/`. | Printing, letters, quotes, invoices and email. |
| `email-signatures/` | `index.html`, a page that shows each signature with a copy button and the steps for each mail app, and `img/`, the signature picture. | Setting up the signature in Gmail, Outlook, Apple Mail and iPhone Mail. |
| `preview/` | Flat PNGs: `card-front.png` and `card-back.png` (1080 x 600, cut to the trim), `letterhead.png` (1240 x 1754), `signature.png`, `logo.png` and `mark.png` (2400 x 1350, on beige). | The studio's portfolio. |

## Logo

The final logo is the wordmark alone, as the website's header shows it. The supplied file is black, so the black
files are the original. The leaf is the mark: it is the website's favicon and app icon. Use it where the wordmark has no
room, such as a profile picture, an app icon or the small mark on the back of the card. Never set the leaf beside the
wordmark as a lockup.

- `oribi-logo-black` and `oribi-mark-black`: The original, as supplied. On white, cream, beige and light photographs.
- `oribi-logo-ink` and `oribi-mark-ink`: The darkest brand colour, where the logo sits with ink text.
- `oribi-logo-tan` and `oribi-mark-tan`: The accent. On ink and dark photographs, and as a guide colour for foil or blind embossing.
- `oribi-logo-white` and `oribi-mark-white`: On ink, black and dark photographs.

Keep clear space round the wordmark of at least the height of its letters on every side. Don't stretch, outline,
recolour or add effects to it.

## Colour

| Name | Hex | Use |
|---|---|---|
| Ink | `#0E0E0E` | Words, lines and buttons. The one strong colour on every piece. |
| White | `#FFFFFF` | The page: the website, the letterhead, the back of the card. |
| Cream | `#F4EDE1` | Cards and quiet panels. |
| Beige | `#E6D9C2` | The accent as a ground: bands, portraits, the front of the card. |
| Tan | `#C4AB82` | The accent as a line, a dot or a bar. Too light for words. |

Supporting tones, all of them ink at the opacities the website uses, flattened onto white for print and email:

| Name | Hex | Use |
|---|---|---|
| Logo black | `#000000` | The wordmark and the leaf. |
| Text | `#434343` | Ink at 78%, running text. |
| Quiet | `#656565` | Ink at 64%, small print. |
| Line | `#DDDDDD` | Ink at 14%, hairlines. |

Most of every page is white, and ink is the one strong colour. Tan is for a line, a dot, a bar or the small leaf, never
for words: it is too light to read as text.

## Type

- **Inter** sets every word of the stationery. It is the website's text face, free under the SIL Open Font License 1.1.
  `stationery/fonts/` holds the Regular, Medium and SemiBold files the range uses (woff2, cut to the Latin letters),
  the same three as TrueType (`.ttf`, made by the generator so the PDFs carry them as real fonts), and the licence,
  `OFL-Inter.txt`. The full family is free from rsms.me/inter and Google Fonts.
- **Newsreader** sets the headings on the website. It loads from Google Fonts and is not in this repository, so the
  stationery does not use it. To use it in Word or on signs, install it from fonts.google.com/specimen/Newsreader
  (SIL Open Font License 1.1).
- The wordmark is drawn, not typed: always use the files in `logo/`.

## Business card

- **The card:** the company card only. The website names five people (`web/components/Team.tsx`) but publishes no
  phone number or email address for any of them, so there are no personal cards. To add one, add the person to
  `PEOPLE` in `tools/design-assets.py` once the website publishes their role, phone and email, and rebuild.
- **Front:** the wordmark alone, in black on beige. **Back:** white, with the name, the line from the website's
  footer, the phone number, email, website and head office, and the leaf small in tan in the top corner.
- **Size:** 90 x 50 mm trim with 3 mm bleed on every side, so each PDF page is 96 x 56 mm, with the trim and bleed set
  in the file. All text sits 5 mm or more inside the trim. Send the printer the PDF as it is.
- **Colour:** the PDF is in screen colour (RGB). Ask the printer to convert it to their CMYK profile and send a proof:
  beige and tan shift on different papers. An uncoated card of 350 gsm or more suits the beige front.
- The SVGs (`business-card-oribi-front.svg`, `-back.svg`) have the text as outlines, so they print without the fonts.
- **`business-cards-print.pdf`**, for a print shop: each side on its own page with crop marks and a label.
- **`business-cards-a4.pdf`**, to print yourself: ten fronts on page 1 and ten backs on page 2. Print at actual size
  (100%, not "Fit to page"), double-sided, turning over on the long edge, then cut on the marks.

## Letterhead, invoice and quote

- **`letterhead.pdf`** is the blank A4 sheet, to print on. **`letterhead.html`** is a letter you write in Chrome or
  Edge: click each grey hint, type over it, then press "Print or save as PDF". In the print window, set margins to None
  and turn Background graphics on. The small tan marks in the left margin show where to fold for a DL envelope and where
  to punch.
- **`invoice.html`** and **`quote.html`** work the same way, and add up the lines and the total (N$). They
  keep what you type in that browser until you press "New invoice" or "New quote". The blank PDFs are for printing and
  filling in by hand.
- The "Payment details" box is empty on purpose. Write the payment details in before sending, or type them into the
  box in the browser, where they stay in that browser only. Never save them into these files.
- The details printed are the ones the website publishes: the head office, the P.O. box, the farm, the phone number,
  the general email address and the website. The name is printed as "Oribi". No legal name is published, so none is
  printed.

## Email signatures

- Two of each: one with the wordmark as a picture and one in text only. Open `email-signatures/index.html`, press
  "Copy signature" and paste into your mail app. The page has the steps for Gmail, Outlook (new and classic), Apple Mail
  and iPhone Mail. `stationery/email-signature-oribi.html` holds the same two, to copy by hand.
- The picture loads from `https://www.oribi.com.na/assets/brand/email/oribi-logo.png`.
  The generator also puts it in `web/public/assets/brand/email/`, and `web/public/_headers` lets mail programs on other sites load that folder (`Cross-Origin-Resource-Policy: cross-origin`).
  It shows in emails once the next build of the website is deployed. Until then, use the text-only signature, which works at once.
- They are built the way mail programs need: tables with inline styles, no classes, no scripts and no web fonts (Inter
  where it is installed, then Arial), at most 560 px wide, and the picture at twice its size with its width, height and
  alt text set.

## Rebuilding

Run `python tools/design-assets.py` from the repository root. It needs Python with Pillow, pymupdf, fontTools and
Playwright, and Microsoft Edge (Playwright drives the installed Edge). The logo comes from `LOGO_SOURCE` and the mark
from `MARK_SOURCE` at the top of the script, and the colours, details and hosting are constants beside them, so a change
there reaches every file. The fonts are read from `stationery/fonts/`, so keep that folder.

Design work by Krafted.
