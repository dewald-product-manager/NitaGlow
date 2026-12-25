"""Builds design-asset/, the Oribi brand range, with one command from the repository root:

    python tools/design-assets.py

  logo/              the wordmark and the leaf mark in black (the original), ink, tan and white: SVG, PDF, 2400 px PNG
  palette/           palette.png and palette.pdf: each brand colour with its hex, RGB and where it goes
  favicon/           the website's own icons, copied as they are
  stationery/        the business card (HTML, PDF with bleed, SVG sides with the text as outlines, a print file with
                     crop marks, ten up on A4), letterhead (HTML, PDF), invoice and quote (HTML, blank PDF), the email
                     signature file, and fonts/
  email-signatures/  index.html, every signature with a copy button and the steps for each mail app; img/
  preview/           flat PNGs for the studio portfolio
  README.md
It also puts the signature picture in the website's public folder (SIG_PUBLIC), which the next deploy publishes.

Needs Python 3.10+ with Pillow, pymupdf, fontTools (with brotli) and Playwright, and Microsoft Edge, which Playwright
drives as installed (nothing is downloaded). The fonts are the copies in design-asset/stationery/fonts/.

To start another client's range from this file, change the three blocks of constants below (the brand, the people
and details, the hosting). Everything after them reads those.
"""
import contextlib
import html
import os
import re
import shutil
import sys
from pathlib import Path

import pymupdf as fitz
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont, newTable
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / 'design-asset'

# ======================================================================================================================
# 1. The brand
# ======================================================================================================================
NAME = 'Oribi'                  # as the site writes it; no legal name is published, so none is printed
SLUG = 'oribi'                  # file names: oribi-logo-black.svg, business-card-oribi.pdf
SITE = 'https://www.oribi.com.na'
WEB = 'www.oribi.com.na'

# The final logo is the wordmark alone, as in the site header (identical to the studio's oribi-final.svg; the same
# letters as the supplied oribi-logo-2026-source.svg). The mark is the leaf: the site's favicon and app icon. Set
# MARK_SOURCE to None for a brand without a mark.
LOGO_SOURCE = ROOT / 'web/public/assets/brand/oribi-wordmark-2026.svg'
MARK_SOURCE = ROOT / 'web/public/assets/brand/oribi-favicon-2026.svg'
LOGO_PDF_WIDTH_MM = 100         # the logo PDFs are vector, so this only sets the size they open at
MARK_PDF_HEIGHT_MM = 40

# Colours, from web/styles/system.css (:root), checked against the live CSS. The logo is drawn in pure black
# (system.css: .logo .lg-a { fill: #000 }).
WHITE = '#FFFFFF'               # --c-ground
INK = '#0E0E0E'                 # --c-ink
CREAM = '#F4EDE1'               # --c-card
BEIGE = '#E6D9C2'               # --c-beige, "the accent, as a ground"
TAN = '#C4AB82'                 # --c-mark, "the accent, deep enough for a line, a dot or a bar"
BLACK = '#000000'               # the wordmark and the leaf as drawn
# The site sets text in ink at an opacity. Flattened onto white for print and email:
TEXT = '#434343'                # --c-text, ink at 78%
QUIET = '#656565'               # --c-quiet, ink at 64%
LINE = '#DDDDDD'                # --c-line, ink at 14%

PALETTE = [  # name, hex, the site's token, where it goes
    ('Ink', INK, '--c-ink', 'Words, lines and buttons. The one strong colour on every piece.'),
    ('White', WHITE, '--c-ground', 'The page: the website, the letterhead, the back of the card.'),
    ('Cream', CREAM, '--c-card', 'Cards and quiet panels.'),
    ('Beige', BEIGE, '--c-beige', 'The accent as a ground: bands, portraits, the front of the card.'),
    ('Tan', TAN, '--c-mark', 'The accent as a line, a dot or a bar. Too light for words.'),
]
SUPPORT = [  # name, hex, what it is
    ('Logo black', BLACK, 'the wordmark and the leaf'),
    ('Text', TEXT, 'ink at 78%, running text'),
    ('Quiet', QUIET, 'ink at 64%, small print'),
    ('Line', LINE, 'ink at 14%, hairlines'),
]
# The logo in the brand's colourways: file suffix, colour, when to use it. The supplied logo is black, so the black
# files are the original.
COLOURWAYS = [
    ('black', BLACK, 'The original, as supplied. On white, cream, beige and light photographs.'),
    ('ink', INK, 'The darkest brand colour, where the logo sits with ink text.'),
    ('tan', TAN, 'The accent. On ink and dark photographs, and as a guide colour for foil or blind embossing.'),
    ('white', WHITE, 'On ink, black and dark photographs.'),
]
GROUND = BEIGE                  # the front of the card and the portfolio pictures of the logo and mark

FONT = 'Inter'                  # every word of the stationery (the site's text face)
FONT_STACK = 'Inter, Arial, Helvetica, sans-serif'      # email: Inter where it is installed, then Arial
FONT_DIR = ASSETS / 'stationery/fonts'                  # woff2 copies and the licence; kept between runs
FONT_FILES = {400: 'Inter-Regular', 500: 'Inter-Medium', 600: 'Inter-SemiBold'}
FONT_LICENCE = 'OFL-Inter.txt'

# ======================================================================================================================
# 2. The people and the details, only as the client's own site publishes them
# ======================================================================================================================
COMPANY = {
    'line': 'Local production and processing that replaces imports',      # the site footer's own words
    'phone': '+264 831 666 301',                    # as the site writes it (app/supply/page.tsx, "Buyers and orders")
    'tel': '+264831666301',
    'email': 'accounts@oribi.com.na',               # the general inbox behind "Email the team" (web/lib/mail.ts)
    'office': ['Unit 4, Mandela Offices', 'Corner of Nelson Mandela and Simón Bolívar Street', 'Windhoek, Namibia'],
    'post': 'P.O. Box 90693, Klein Windhoek',
    'farm': 'Outside Okahandja, 70 kilometres north of Windhoek on the B1.',
    # the head office on two lines, for the email signature
    'office_email': ['Unit 4, Mandela Offices, Corner of Nelson Mandela', 'and Simón Bolívar Street, Windhoek, Namibia'],
}
# A card and a signature for each person the site names with a role, a phone and an email. web/components/Team.tsx
# names five people but publishes no phone or email for any of them, so Oribi has the company card only. An entry:
#   {'id': 'jane', 'name': 'Jane Doe', 'role': 'Director', 'phone': '081 000 0000', 'tel': '+264810000000',
#    'email': 'jane@oribi.com.na'}
PEOPLE = []
CURRENCY = 'N$'                 # invoices and quotes

# ======================================================================================================================
# 3. Hosting: where email programs load the signature picture from
# ======================================================================================================================
SIG_HOST = 'https://www.oribi.com.na/assets/brand/email'
SIG_PUBLIC = ROOT / 'web/public/assets/brand/email'    # the same folder in the site, published by the next deploy
SIG_HEADERS = ROOT / 'web/public/_headers'              # needs a cross-origin rule for that folder (checked, not edited)
SIG_RULE = '/assets/brand/email/*'
SIG_LOGO = f'{SLUG}-logo.png'
SIG_LOGO_SIZE = (96, 29)        # as it shows in the email, in CSS px; the PNG is twice this
SIG_LIVE = 'once the next build of the website is deployed'
FAVICONS = [ROOT / 'web/public/favicon.ico'] + [ROOT / 'web/public/assets/img' / f for f in (
    'favicon.svg', 'favicon.png', 'apple-touch-icon.png', 'app-icon-192.png', 'app-icon-512.png')]

# The studio machine runs one headless browser at a time (a shared lock). To use it, set BROWSER_LOCK_DIR to the folder
# that holds browser.py, or put that folder on PYTHONPATH. Anywhere else there is no lock.
_LOCK_DIR = os.environ.get('BROWSER_LOCK_DIR')
if _LOCK_DIR:
    sys.path.insert(0, _LOCK_DIR)
try:
    from browser import held
except ImportError:
    held = contextlib.nullcontext
finally:
    if _LOCK_DIR:
        sys.path.remove(_LOCK_DIR)

# ======================================================================================================================
# Machinery
# ======================================================================================================================
MM = 72 / 25.4                  # PDF points in a millimetre
TRIM_W, TRIM_H, BLEED, SAFE = 90, 50, 3, 5      # the South African card, its bleed and the margin inside the trim
CARD_W, CARD_H = TRIM_W + 2 * BLEED, TRIM_H + 2 * BLEED
OUT = ASSETS / 'stationery'
SIG_DIR = ASSETS / 'email-signatures'
PREVIEW = ASSETS / 'preview'


def fill(template, **extra):
    """Puts the brand constants into a CSS, HTML or JS template: {{INK}}, {{TAN}}, {{FONT}} and any extra key."""
    values = {'INK': INK, 'WHITE': WHITE, 'CREAM': CREAM, 'BEIGE': BEIGE, 'TAN': TAN, 'BLACK': BLACK, 'TEXT': TEXT,
              'QUIET': QUIET, 'LINE': LINE, 'GROUND': GROUND, 'FONT': FONT, 'NAME': NAME, 'CURRENCY': CURRENCY, **extra}
    return re.sub(r'\{\{([A-Z0-9_]+)\}\}', lambda m: str(values[m.group(1)]), template)


def rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))


def tel_link(text, number, colour=INK):
    return f'<a href="tel:{number}" style="color:{colour};text-decoration:none">{text}</a>'


# ---------- The logo and the mark ----------
def read_svg(path):
    s = path.read_text(encoding='utf8')
    if re.search(r'<(text|image)\b', s):
        raise SystemExit(f'{path} holds live text or a picture: use a clean vector source')
    return re.search(r'viewBox="([^"]+)"', s).group(1), re.findall(r'<path\b[^>]*?\sd="([^"]+)"', s)


LOGOS = {'logo': read_svg(LOGO_SOURCE), **({'mark': read_svg(MARK_SOURCE)} if MARK_SOURCE else {})}


def ratio(kind):
    vb = LOGOS[kind][0].split()
    return float(vb[2]) / float(vb[3])


def svg(kind, colour):
    """A clean SVG file: a viewBox, plain fills, no text and no pictures."""
    vb, ds = LOGOS[kind]
    w, h = vb.split()[2:]
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{vb}"><title>{NAME}</title>'
            + ''.join(f'<path fill="{colour}" d="{d}"/>' for d in ds) + '</svg>\n')


def inline(kind, colour, css='', cls='', label=True):
    """The logo or mark drawn inside an HTML page."""
    vb, ds = LOGOS[kind]
    a = f' role="img" aria-label="{NAME}"' if label else ' aria-hidden="true"'
    c = f' class="{cls}"' if cls else ''
    st = f' style="{css}"' if css else ''
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{c}{a}{st}>'
            + ''.join(f'<path fill="{colour}" d="{d}"/>' for d in ds) + '</svg>')


def svg_page(s):
    return fitz.open(stream=s.encode('utf8'), filetype='svg')


def svg_pdf(s, w_pt, h_pt):
    src = fitz.open('pdf', svg_page(s).convert_to_pdf())
    doc = fitz.open()
    page = doc.new_page(width=w_pt, height=h_pt)
    page.show_pdf_page(page.rect, src, 0)
    return doc.tobytes(garbage=4, deflate=True)


def svg_pixmap(s, width=None, height=None, alpha=True):
    page = svg_page(s)[0]
    z = width / page.rect.width if width else height / page.rect.height
    return page.get_pixmap(matrix=fitz.Matrix(z, z), alpha=alpha)


def build_logos():
    out = ASSETS / 'logo'
    out.mkdir(parents=True, exist_ok=True)
    for kind in LOGOS:
        r = ratio(kind)
        size = ((LOGO_PDF_WIDTH_MM, LOGO_PDF_WIDTH_MM / r) if kind == 'logo' else (MARK_PDF_HEIGHT_MM * r, MARK_PDF_HEIGHT_MM))
        for suffix, colour, _ in COLOURWAYS:
            stem = out / f'{SLUG}-{kind}-{suffix}'
            s = svg(kind, colour)
            stem.with_suffix('.svg').write_text(s, encoding='utf8')
            stem.with_suffix('.pdf').write_bytes(svg_pdf(s, size[0] * MM, size[1] * MM))
            (svg_pixmap(s, width=2400) if r >= 1 else svg_pixmap(s, height=2400)).save(stem.with_suffix('.png'))


def build_favicons():
    out = ASSETS / 'favicon'
    out.mkdir(parents=True, exist_ok=True)
    for f in FAVICONS:
        shutil.copy2(f, out / f.name)


# ---------- Fonts ----------
def cff_to_truetype(font):
    """Turns CFF (cubic) outlines into TrueType (quadratic) ones. Chrome writes a TrueType font into a PDF as a real,
    searchable font; CFF outlines go in as Type 3, which print shops' checks often flag."""
    order = font.getGlyphOrder()
    glyph_set = font.getGlyphSet()
    glyphs = {}
    for name in order:
        pen = TTGlyphPen(glyph_set)
        glyph_set[name].draw(Cu2QuPen(pen, 1.0, reverse_direction=True))
        glyphs[name] = pen.glyph()
    font['loca'] = newTable('loca')
    glyf = font['glyf'] = newTable('glyf')
    glyf.glyphOrder, glyf.glyphs = order, glyphs
    del font['CFF ']
    glyf.compile(font)
    for name, g in glyf.glyphs.items():
        if hasattr(g, 'xMin'):
            font['hmtx'][name] = (font['hmtx'][name][0], g.xMin)
    maxp = font['maxp'] = newTable('maxp')
    maxp.tableVersion = 0x00010000
    for k in ('maxZones', 'maxTwilightPoints', 'maxStorage', 'maxFunctionDefs', 'maxInstructionDefs',
              'maxStackElements', 'maxSizeOfInstructions', 'maxComponentElements'):
        setattr(maxp, k, 1 if k == 'maxZones' else 0)
    post = font['post']
    post.formatType, post.extraNames, post.mapping, post.glyphOrder = 2.0, [], {}, order
    font.sfntVersion = '\x00\x01\x00\x00'


def prepare_fonts():
    need = [f'{n}.woff2' for n in FONT_FILES.values()] + [FONT_LICENCE]
    missing = [f for f in need if not (FONT_DIR / f).exists()]
    if missing:
        raise SystemExit(f'Missing in {FONT_DIR}: {", ".join(missing)}')
    for n in FONT_FILES.values():
        font = TTFont(FONT_DIR / f'{n}.woff2')
        if 'CFF ' in font:
            cff_to_truetype(font)
        font.flavor = None
        font.save(FONT_DIR / f'{n}.ttf')


def faces(rel='fonts', ext='ttf'):
    fmt = 'truetype' if ext == 'ttf' else ext
    return '\n'.join(f"@font-face {{ font-family: {FONT}; src: url({rel}/{n}.{ext}) format('{fmt}'); font-weight: {w}; }}"
                     for w, n in FONT_FILES.items())


BASE = """* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: {{FONT}}, Arial, sans-serif; color: {{INK}}; }"""


# ---------- Who gets a card and a signature ----------
def holders():
    """The company first, then each person: one card and one signature each."""
    base = {'phone': COMPANY['phone'], 'tel': COMPANY['tel'], 'email': COMPANY['email'], 'address': COMPANY['office']}
    return [{**base, 'id': SLUG, 'name': NAME, 'role': COMPANY['line'], 'company': True, 'label': 'company card'}] + [
        {**base, **p, 'company': False, 'label': p['name']} for p in PEOPLE]


# ---------- Business cards: 90 x 50 mm trim, 3 mm bleed ----------
CARD_CSS = """{{FACES}}
{{BASE}}
@page { size: 96mm 56mm; margin: 0; }
.side { position: relative; width: 96mm; height: 56mm; overflow: hidden; break-after: page; }
.side:last-child { break-after: auto; }
/* Front: the wordmark alone, on beige, the way the site sets it on its beige bands. */
.front { background: {{GROUND}}; display: grid; place-items: center; }
.front svg { display: block; width: 31mm; height: auto; }
/* Back: white, the details left aligned, all of it 5 mm inside the trim (3 mm bleed + 5 mm from the page edge). */
.back { background: {{WHITE}}; }
.back .in { position: absolute; inset: 8mm; }
.back h1 { font-weight: 600; font-size: 10pt; line-height: 1.25; letter-spacing: -0.01em; }
.back .role { margin-top: .6mm; padding-right: 12mm; font-size: 6.5pt; line-height: 1.4; color: {{QUIET}}; }
.back .mark { position: absolute; top: .4mm; right: .4mm; height: 6.4mm; width: auto; }   /* the drop's curve reaches just past its box */
.back .details { position: absolute; left: 0; right: 0; bottom: 0; display: grid; grid-template-columns: 33mm 1fr;
  column-gap: 5mm; align-items: end; font-size: 6.8pt; line-height: 1.55; }
.back ul { list-style: none; }
.back .addr { color: {{TEXT}}; }
@media screen {
  body { background: #ECE9E4; padding: 12mm; display: grid; justify-content: center; gap: 8mm; }
  .side { box-shadow: 0 1px 2px rgb(0 0 0 / .08), 0 12px 30px -14px rgb(0 0 0 / .3); }
  .side::after { content: ''; position: absolute; inset: 3mm; outline: 1px dashed rgb(0 0 0 / .2); pointer-events: none; }
  .note { font: 13px/1.5 {{FONT}}, Arial, sans-serif; color: {{QUIET}}; max-width: 96mm; }
}
@media print { .note { display: none; } }"""


def card_html(c):
    lines = ''.join(f'<li>{x}</li>' for x in (c['phone'], c['email'], WEB))
    mark = inline('mark', TAN, cls='mark', label=False) if 'mark' in LOGOS else ''
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{c['name']}, business card</title>
<style>{fill(CARD_CSS, FACES=faces(), BASE=fill(BASE))}</style></head><body>
<p class="note">Business card, 90 x 50 mm with 3 mm bleed. The dashed line is the trim. Print from the PDF.</p>
<div class="side front">{inline('logo', BLACK)}</div>
<div class="side back"><div class="in">
  <h1>{c['name']}</h1>
  <p class="role">{c['role']}</p>
  {mark}
  <div class="details"><ul>{lines}</ul><p class="addr">{'<br>'.join(c['address'])}</p></div>
</div></div>
</body></html>"""


# ---------- A4: letterhead, invoice and quote ----------
A4_CSS = """{{FACES}}
{{BASE}}
@page { size: A4; margin: 0; }
body { background: #ECE9E4; }
.page { position: relative; width: 210mm; height: 297mm; margin: 10mm auto; padding: 18mm 20mm 0; background: {{WHITE}};
  overflow: hidden; box-shadow: 0 2px 18px rgb(0 0 0 / .12); }
.head svg { display: block; width: 30mm; height: auto; }
.lbl { font-size: 6.5pt; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; font-feature-settings: 'case' 1;
  color: {{QUIET}}; margin-bottom: 1.8mm; line-height: 1.3; }
.foot { position: absolute; left: 20mm; right: 20mm; bottom: 12mm; padding-top: 4mm; border-top: .25mm solid {{TAN}};
  display: grid; grid-template-columns: 1.45fr 1fr 1fr; column-gap: 8mm; font-size: 7pt; line-height: 1.55; color: {{QUIET}}; }
.foot h4 { font-size: 6.2pt; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; font-feature-settings: 'case' 1;
  color: {{INK}}; margin-bottom: 1.2mm; }
[contenteditable] { outline: none; }
[contenteditable]:empty::before { content: attr(data-hint); color: #B5B5B5; }
[contenteditable]:focus { box-shadow: 0 0 0 1.4mm rgb(196 171 130 / .2); border-radius: .4mm; }
.tools { position: fixed; top: 14px; right: 14px; display: flex; gap: 8px; z-index: 9; }
.tools button { font: 500 14px/1 {{FONT}}, Arial, sans-serif; padding: 11px 18px; border-radius: 999px; border: 1px solid {{INK}};
  background: {{INK}}; color: #fff; cursor: pointer; }
.tools button.ghost { background: #fff; color: {{INK}}; }
.tools button:focus-visible { outline: 2px solid {{TAN}}; outline-offset: 2px; }
@media print {
  body { background: none; }
  .page { margin: 0; box-shadow: none; }
  .tools, .no-print { display: none !important; }
  [contenteditable]:empty::before { content: none; }
  [contenteditable]:focus { box-shadow: none; }
}"""


def footer():
    return f"""<footer class="foot">
  <div><h4>Head office</h4><p>{'<br>'.join(COMPANY['office'])}<br>{COMPANY['post']}</p></div>
  <div><h4>The farm</h4><p>{COMPANY['farm']}</p></div>
  <div><h4>Contact</h4><p>{COMPANY['phone']}<br>{COMPANY['email']}<br>{WEB}</p></div>
</footer>"""


def letterhead(blank=False):
    body = '' if blank else """<div class="letter">
    <div class="meta"><div><p class="lbl">To</p><p contenteditable class="to" data-hint="Name, company and address"></p></div>
      <div><p class="lbl">Date</p><p contenteditable data-hint="Date"></p></div></div>
    <p contenteditable class="subj" data-hint="Subject"></p>
    <div contenteditable class="text" data-hint="Dear ... Type your letter here."></div>
    <div class="close"><p>Kind regards</p><p contenteditable class="who" data-hint="Your name"></p>
      <p contenteditable class="role" data-hint="Your role"></p></div>
  </div>"""
    tools = '' if blank else '<div class="tools"><button type="button" onclick="print()">Print or save as PDF</button></div>'
    css = fill(A4_CSS, FACES=faces(), BASE=fill(BASE)) + fill("""
.marks i { position: absolute; left: 7mm; width: 3.5mm; height: .25mm; background: {{TAN}}; }
.marks i.punch { width: 5.5mm; }
.letter { padding-top: 24mm; font-size: 10pt; line-height: 1.6; }
.letter .meta { display: grid; grid-template-columns: 1fr 48mm; column-gap: 10mm; }
.letter .to { white-space: pre-line; min-height: 22mm; }
.letter .subj { margin-top: 12mm; font-size: 13pt; font-weight: 500; letter-spacing: -0.01em; line-height: 1.35; }
.letter .text { margin-top: 6mm; white-space: pre-line; min-height: 50mm; max-height: 118mm; overflow: hidden; }
.letter .close { margin-top: 8mm; }
.letter .who { margin-top: 12mm; font-weight: 500; }
.letter .role { font-size: 9pt; color: {{QUIET}}; }""")
    marks = '<div class="marks" aria-hidden="true"><i style="top:105mm"></i><i class="punch" style="top:148.5mm"></i><i style="top:210mm"></i></div>'
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{NAME}, letterhead</title>
<style>{css}</style></head><body>{tools}
<div class="page">{marks}<header class="head">{inline('logo', BLACK)}</header>{body}{footer()}</div>
</body></html>"""


DOCS = {
    'invoice': {'title': 'Invoice', 'to': 'Invoice to', 'key': f'{SLUG}-invoice',
                'meta': [('Invoice no.', 'no', 'Number'), ('Date', 'date', 'Date'), ('Due date', 'due', 'Date'),
                         ('Your ref.', 'ref', 'Order number')],
                'notes': 'Anything the client should know about this invoice'},
    'quote': {'title': 'Quote', 'to': 'Quote for', 'key': f'{SLUG}-quote',
              'meta': [('Quote no.', 'no', 'Number'), ('Date', 'date', 'Date'), ('Valid until', 'valid', 'Date'),
                       ('Your ref.', 'ref', 'Enquiry')],
              'notes': 'What the price includes, lead times and delivery'},
}

DOC_CSS = """
.top { display: flex; justify-content: space-between; align-items: flex-start; }
.top h1 { font-weight: 400; font-size: 26pt; line-height: 1; letter-spacing: -0.025em; }
.parties { display: grid; grid-template-columns: 1fr 1fr 52mm; column-gap: 8mm; margin-top: 16mm; font-size: 8.6pt; line-height: 1.55; }
.parties .co { font-weight: 600; }
.parties .att { white-space: pre-line; min-height: 18mm; color: {{TEXT}}; }
.parties .from { color: {{TEXT}}; }
.parties .from p + p { margin-top: 1.6mm; }
.meta { display: grid; grid-template-columns: 22mm 1fr; row-gap: .4mm; align-self: start; align-content: start; }
.meta dt { color: {{QUIET}}; }
.meta dd { text-align: right; font-weight: 500; min-height: 1.55em; }
table { width: 100%; margin-top: 12mm; border-collapse: collapse; table-layout: fixed; font-size: 9pt; line-height: 1.5; }
th { text-align: left; font-weight: 500; font-size: 6.5pt; letter-spacing: .12em; text-transform: uppercase;
  font-feature-settings: 'case' 1; color: {{QUIET}}; padding: 0 0 2mm; border-bottom: .3mm solid {{INK}}; }
td { padding: 2mm 0; border-bottom: .2mm solid {{LINE}}; vertical-align: top; }
col.n { width: 10mm; } col.q { width: 16mm; } col.p { width: 28mm; } col.a { width: 30mm; }
tbody { counter-reset: line; } tbody tr { counter-increment: line; }
td.n::before { content: counter(line); color: {{QUIET}}; }
.r { text-align: right; }
td.n, td.r { font-feature-settings: 'tnum' 1; }  /* tabular figures in number cells only: in Inter they widen the hyphen too */
td.desc { padding-right: 5mm; }
td input { width: 100%; border: 0; padding: 0; font: inherit; color: inherit; background: none; text-align: right; }
td input:focus { outline: 1px dashed {{TAN}}; }
td input::placeholder { color: #B5B5B5; opacity: 1; }
.qv, .pv { display: none; }
td.a { position: relative; }
td .x { position: absolute; right: -7mm; top: 1.6mm; border: 0; background: none; color: #A8A8A8; cursor: pointer; font-size: 12pt; line-height: 1; }
.add { margin-top: 3mm; font: 500 9pt {{FONT}}, Arial, sans-serif; color: {{INK}}; background: none; border: 1px dashed {{TAN}};
  padding: 1.6mm 3.2mm; border-radius: 999px; cursor: pointer; }
.sum { display: flex; justify-content: flex-end; margin-top: 4mm; }
.total { display: flex; justify-content: space-between; gap: 10mm; min-width: 74mm; padding-top: 2.4mm; border-top: .3mm solid {{INK}};
  font-size: 12pt; font-weight: 500; letter-spacing: -0.01em; font-feature-settings: 'tnum' 1; }
.bottom { display: grid; grid-template-columns: 1fr 82mm; column-gap: 10mm; margin-top: 14mm; font-size: 8.6pt; line-height: 1.55; }
.notes { white-space: pre-line; color: {{TEXT}}; min-height: 12mm; }
.pay { border: .25mm solid {{TAN}}; border-radius: 2mm; min-height: 30mm; padding: 3.2mm 4mm; white-space: pre-line; }
.end { position: absolute; left: 20mm; right: 20mm; bottom: 12mm; padding-top: 3.2mm; border-top: .25mm solid {{TAN}};
  display: flex; justify-content: space-between; font-size: 7pt; color: {{QUIET}}; }
@media print { td input { display: none; } .qv, .pv { display: inline; } }"""

DOC_JS = """
const $ = (s) => document.querySelector(s), rows = $('#rows'), KEY = '{{KEY}}';
const money = (v) => '{{CURRENCY}} ' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function save() {
  const d = { lines: [...rows.children].map((r) => [r.querySelector('.desc').innerText, r.querySelector('.q').value, r.querySelector('.p').value]) };
  document.querySelectorAll('[data-k]').forEach((e) => { d[e.dataset.k] = e.innerText; });
  localStorage.setItem(KEY, JSON.stringify(d));
}
const filled = (r) => r.querySelector('.desc').innerText.trim() || r.querySelector('.q').value || r.querySelector('.p').value;
function total() {
  let sum = 0;
  for (const r of rows.children) {
    const q = r.querySelector('.q').value, p = r.querySelector('.p').value, a = (+q || 0) * (+p || 0);
    sum += a;
    r.querySelector('.qv').textContent = q;
    r.querySelector('.pv').textContent = p ? money(+p) : '';
    r.querySelector('.amt').textContent = a ? money(a) : '';
  }
  $('#tot').textContent = money(sum);
  // A blank page prints its empty lines, as a form. Once a line is filled in, the empty ones stay off the paper.
  const any = [...rows.children].some(filled);
  for (const r of rows.children) r.classList.toggle('no-print', Boolean(any && !filled(r)));
  save();
}
function line(desc = '', q = '', p = '') {
  const tr = document.createElement('tr');
  tr.innerHTML = '<td class="n"></td><td class="desc" contenteditable data-hint="Description"></td>'
    + '<td class="r"><input class="q" type="number" min="0" step="any" placeholder="0" aria-label="Quantity"><span class="qv"></span></td>'
    + '<td class="r"><input class="p" type="number" min="0" step="0.01" placeholder="0.00" aria-label="Unit price"><span class="pv"></span></td>'
    + '<td class="r a"><span class="amt"></span><button type="button" class="x no-print" aria-label="Remove this line">&times;</button></td>';
  tr.querySelector('.desc').innerText = desc; tr.querySelector('.q').value = q; tr.querySelector('.p').value = p;
  tr.querySelector('.x').onclick = () => { tr.remove(); total(); };
  rows.append(tr);
}
const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
if (saved && saved.lines && saved.lines.length) {
  saved.lines.forEach((l) => line(...l));
  document.querySelectorAll('[data-k]').forEach((e) => { if (saved[e.dataset.k] != null) e.innerText = saved[e.dataset.k]; });
} else for (let i = 0; i < 6; i++) line();
$('#add').onclick = () => { line(); total(); };
$('#new').onclick = () => { if (confirm('Start a new {{WHAT}}? This clears the one on the screen.')) { localStorage.removeItem(KEY); location.reload(); } };
document.addEventListener('input', total);
total();"""


def document(kind):
    d = DOCS[kind]
    meta = ''.join(f'<dt>{t}</dt><dd contenteditable data-k="{k}" data-hint="{h}"></dd>' for t, k, h in d['meta'])
    office = '<br>'.join(COMPANY['office'])
    css = fill(A4_CSS, FACES=faces(), BASE=fill(BASE)) + fill(DOC_CSS)
    js = fill(DOC_JS, KEY=d['key'], WHAT=kind)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{NAME}, {kind}</title>
<style>{css}</style></head><body>
<div class="tools"><button type="button" class="ghost" id="new">New {kind}</button><button type="button" onclick="print()">Print or save as PDF</button></div>
<div class="page">
  <div class="top"><header class="head">{inline('logo', BLACK)}</header><h1>{d['title']}</h1></div>
  <div class="parties">
    <div><p class="lbl">{d['to']}</p><p class="co" contenteditable data-k="co" data-hint="Company or name"></p>
      <p class="att" contenteditable data-k="att" data-hint="Contact person, address and email"></p></div>
    <div class="from"><p class="lbl">From</p><p class="co" style="color:{INK}">{NAME}</p><p>{office}<br>{COMPANY['post']}</p>
      <p>{COMPANY['phone']}<br>{COMPANY['email']}<br>{WEB}</p></div>
    <dl class="meta">{meta}</dl>
  </div>
  <table><colgroup><col class="n"><col><col class="q"><col class="p"><col class="a"></colgroup>
    <thead><tr><th>No.</th><th>Description</th><th class="r">Qty</th><th class="r">Unit price</th><th class="r">Amount</th></tr></thead>
    <tbody id="rows"></tbody></table>
  <button type="button" class="add no-print" id="add">Add a line</button>
  <div class="sum"><div class="total"><span>Total</span><span id="tot">{CURRENCY} 0.00</span></div></div>
  <div class="bottom">
    <div><p class="lbl">Notes</p><div class="notes" contenteditable data-k="notes" data-hint="{d['notes']}"></div></div>
    <div><p class="lbl">Payment details</p><div class="pay" contenteditable data-k="pay" data-hint="Add the payment details before you send it"></div></div>
  </div>
  <div class="end"><span>{NAME}</span><span>{WEB}</span></div>
</div>
<script>{js}</script>
</body></html>"""


# ---------- Email signatures: nested tables, inline styles, no classes, no scripts, no web fonts ----------
def signatures(c, src):
    """Two signatures for one card holder: (with the logo picture, text only). src is the picture's address."""
    f = f'font-family:{FONT_STACK}'
    t = 'cellpadding="0" cellspacing="0" border="0" role="presentation"'
    tbl = 'border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt'
    txt = f'{f};font-size:12px;line-height:18px;mso-line-height-rule:exactly;color:{INK}'

    def a(href, text):
        return f'<a href="{href}" style="color:{INK};text-decoration:none"><span style="color:{INK};text-decoration:none">{text}</span></a>'

    lines = [a(f"tel:{c['tel']}", c['phone']),
             a(f"mailto:{c['email']}", c['email']) + '&nbsp;&nbsp;&nbsp;&nbsp;' + a(SITE, WEB),
             *[f'<span style="color:{QUIET}">{x}</span>' for x in COMPANY['office_email']]]
    rows = ''.join(f'<tr><td style="{txt};padding:0">{x}</td></tr>' for x in lines)
    head = '' if c['company'] else (
        f'<tr><td style="{f};font-size:14px;line-height:20px;mso-line-height-rule:exactly;font-weight:bold;color:{INK};padding:0">{c["name"]}</td></tr>'
        f'<tr><td style="{txt};color:{QUIET};padding:0 0 6px 0">{c["role"]}, {NAME}</td></tr>')
    w, h = SIG_LOGO_SIZE
    with_logo = f"""<table {t} style="{tbl}">
<tr><td valign="top" style="padding:3px 18px 0 0;vertical-align:top"><a href="{SITE}" style="text-decoration:none"><img src="{src}" width="{w}" height="{h}" alt="{NAME}" border="0" style="display:block;border:0;outline:none;text-decoration:none;width:{w}px;height:{h}px;{f};font-size:16px;font-weight:bold;color:{INK}"></a></td>
<td valign="top" style="padding:0 0 0 18px;vertical-align:top;border-left:1px solid {TAN}"><table {t} style="{tbl}">{head}{rows}</table></td></tr>
</table>"""
    sub = '' if c['company'] else f'<tr><td style="{txt};color:{QUIET};padding:0 0 4px 0">{c["role"]}, {NAME}</td></tr>'
    text_only = f"""<table {t} style="{tbl}">
<tr><td style="{f};font-size:17px;line-height:22px;mso-line-height-rule:exactly;font-weight:bold;color:{INK};padding:0 0 7px 0;border-bottom:1px solid {TAN}">{c['name']}</td></tr>
<tr><td style="padding:8px 0 0 0"><table {t} style="{tbl}">{sub}{rows}</table></td></tr>
</table>"""
    return with_logo, text_only


def plain(c):
    """The plain-text signature that goes on the clipboard beside the HTML one: name first, then the details."""
    head = [c['name']] if c['company'] else [c['name'], f"{c['role']}, {NAME}"]
    return '\n'.join(head + [c['phone'], c['email'], WEB, *COMPANY['office_email']])


def signature_file(c):
    """stationery/email-signature-<id>.html: the two signatures on a plain page, ready to select and copy."""
    logo, text = signatures(c, f'{SIG_HOST}/{SIG_LOGO}')
    p = 'font:14px/1.5 Arial,Helvetica,sans-serif;color:#555;margin:0 0 12px 0;max-width:560px'
    box = 'background:#ffffff;padding:24px 28px;display:inline-block;border-radius:6px'
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<title>Email signature, {c['name']}</title></head>
<body style="margin:0;padding:32px;background:#f1efeb">
<p style="{p}">The easy way: open <b>email-signatures/index.html</b> and use its copy buttons. By hand: select everything in a white box, copy, and paste it into your mail app's signature settings.</p>
<p style="{p};margin-top:24px"><b>With the logo.</b> The picture loads from {WEB}, {SIG_LIVE}.</p>
<div style="{box}">
<!-- Signature with the logo: start -->
{logo}
<!-- Signature with the logo: end -->
</div>
<p style="{p};margin-top:32px"><b>Text only.</b> Works at once, with no picture.</p>
<div style="{box}">
<!-- Signature in text only: start -->
{text}
<!-- Signature in text only: end -->
</div>
</body></html>"""


APPS = [
    ('Gmail', 'On a computer, open Gmail, click the cog, then See all settings. On the General tab, scroll to Signature and '
     'click Create new. Name it, then paste into the box. Under Signature defaults, choose it for new emails and for '
     'replies. Scroll to the bottom and click Save changes.'),
    ('Outlook (new) and Outlook on the web', 'Click the cog for Settings, then Account, then Signatures. Click New signature, '
     'name it and paste into the box. Under Default signatures, choose it for new messages and for replies and forwards, '
     'then click Save.'),
    ('Outlook (classic) for Windows', 'Click File, then Options, then Mail, then Signatures. Click New, name it, and paste '
     'into the box under Edit signature. Under Choose default signature, pick it for new messages and for replies and '
     'forwards, then click OK.'),
    ('Apple Mail on a Mac', 'In Mail, open Mail, then Settings, then Signatures. Choose your account, click the plus '
     'button and name the signature. Untick "Always match my default message font", then click in the box on the right '
     'and paste. Close the window: Mail saves it by itself.'),
    ('iPhone Mail', 'Send the signature to yourself first: on a computer, copy it, paste it into a new email to your own '
     'address and send it. On the iPhone, open that email, touch and hold the signature, drag the handles over all of it '
     'and tap Copy. Then open Settings, then Apps, then Mail, then Signature (on iOS 17 and older: Settings, then Mail, '
     'then Signature), clear the box and paste. If the layout changes, shake the iPhone straight away and tap Undo '
     'Change Attributes.'),
]

PAGE_CSS = """{{FACES}}
* { box-sizing: border-box; }
body { margin: 0; font: 400 16px/1.6 {{FONT}}, Arial, sans-serif; color: {{INK}}; background: {{WHITE}}; }
main { max-width: 48rem; margin: 0 auto; padding: 4rem 1.25rem 5rem; }
h1 { margin: 0; font-weight: 400; font-size: clamp(2.2rem, 6vw, 3.25rem); line-height: 1.05; letter-spacing: -0.03em; }
.lead { margin: 1rem 0 0; max-width: 36rem; color: {{TEXT}}; }
.who { margin-top: 3.5rem; padding-top: 2rem; border-top: 1px solid {{TAN}}; }
h2 { margin: 0 0 1.25rem; font-weight: 500; font-size: 1.6rem; letter-spacing: -0.02em; }
h3 { margin: 2rem 0 .3rem; font-size: .8rem; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; color: {{QUIET}}; }
.why { margin: 0 0 .9rem; font-size: .95rem; color: {{TEXT}}; }
.sig { border-radius: 16px; overflow: hidden; background: {{CREAM}}; }
.mail { margin: 10px 10px 0; padding: 1.75rem; background: #fff; border-radius: 10px; overflow-x: auto; }
.mail > table { width: max-content; }  /* on a phone the box scrolls sideways instead of squeezing the signature */
@media (max-width: 34rem) { main { padding-top: 2.75rem; } .mail { padding: 1.1rem; } }
.acts { display: flex; flex-wrap: wrap; gap: .5rem; padding: .9rem 1.1rem; }
button { font: 500 .95rem/1 {{FONT}}, Arial, sans-serif; min-height: 2.75rem; padding: 0 1.3rem; border-radius: 999px;
  border: 1px solid {{INK}}; background: {{INK}}; color: #fff; cursor: pointer; transition: background .2s, color .2s, transform .12s; }
button:hover { background: #2b2b2b; }
button:active { transform: scale(.97); }
button.ghost { background: transparent; color: {{INK}}; }
button.ghost:hover { background: #fff; }
button:focus-visible { outline: 2px solid {{TAN}}; outline-offset: 2px; }
button.done, button.done:hover { background: {{INK}}; color: #fff; }
.how { margin-top: 3.5rem; padding-top: 2rem; border-top: 1px solid {{TAN}}; }
.how > p { color: {{TEXT}}; margin: .5rem 0 1.25rem; }
details { border-bottom: 1px solid {{LINE}}; }
summary { cursor: pointer; padding: .95rem 0; font-weight: 500; }
details p { margin: 0 0 1.1rem; color: {{TEXT}}; }
.note { margin-top: 2rem; font-size: .9rem; color: {{QUIET}}; }
#status { position: fixed; left: 50%; bottom: 1.5rem; translate: -50% 1rem; opacity: 0; padding: .7rem 1.15rem; border-radius: 999px;
  background: {{INK}}; color: #fff; font-size: .95rem; transition: opacity .2s, translate .2s; pointer-events: none; }
#status.on { opacity: 1; translate: -50% 0; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }"""

PAGE_JS = """
const status = document.getElementById('status');
let timer;
function say(msg) { status.textContent = msg; status.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => status.classList.remove('on'), 2400); }
function mark(b) { const was = b.textContent; b.textContent = 'Copied'; b.classList.add('done'); setTimeout(() => { b.textContent = was; b.classList.remove('done'); }, 1800); }
// The fallback: select the signature on the page and copy it. The copy event puts the email version on the clipboard
// (its picture links to the website, where the page shows a local copy). Without html, only the plain text goes.
function selectCopy(view, html, text) {
  const put = (e) => { if (html) e.clipboardData.setData('text/html', html); e.clipboardData.setData('text/plain', text); e.preventDefault(); };
  const sel = getSelection(), range = document.createRange();
  range.selectNodeContents(view); sel.removeAllRanges(); sel.addRange(range);
  document.addEventListener('copy', put, { once: true });
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  document.removeEventListener('copy', put);
  sel.removeAllRanges();
  return ok;
}
document.addEventListener('click', async (e) => {
  const b = e.target.closest('button[data-copy], button[data-code]'); if (!b) return;
  const id = b.dataset.copy || b.dataset.code;
  const html = document.getElementById(id + '-mail').innerHTML.trim();
  const view = document.getElementById(id + '-view');
  const text = view.dataset.plain || view.innerText.trim();
  let ok = false;
  try {
    if (b.dataset.code) await navigator.clipboard.writeText(html);
    else await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([text], { type: 'text/plain' }) })]);
    ok = true;
  } catch (err) {
    ok = b.dataset.code ? selectCopy(view, null, html) : selectCopy(view, html, text);
  }
  if (!ok) { say('Copy did not work here. Open the file in Chrome or Edge, or select the signature and press Ctrl+C.'); return; }
  mark(b); say(b.dataset.code ? 'HTML code copied' : 'Copied. Now paste it into your signature settings.');
});"""


def copy_page():
    """email-signatures/index.html: every signature as it will look, with a copy button under each. No outside
    requests: the page shows a local copy of the picture, and copies the email version, which links to the website."""
    sections = ''
    for c in holders():
        view_logo, view_text = signatures(c, f'img/{SIG_LOGO}')
        mail_logo, mail_text = signatures(c, f'{SIG_HOST}/{SIG_LOGO}')
        blocks = ''
        for k, title, why, view, mail in (
                ('logo', 'With the logo', f'The logo is a picture on {WEB}. It shows {SIG_LIVE}; until then, use the text-only one.', view_logo, mail_logo),
                ('text', 'Text only', 'No picture, so it works everywhere at once.', view_text, mail_text)):
            i = f"{c['id']}-{k}"
            blocks += f"""
  <h3>{title}</h3><p class="why">{why}</p>
  <div class="sig"><div class="mail" id="{i}-view" data-plain="{html.escape(plain(c))}">{view}</div>
    <template id="{i}-mail">{mail}</template>
    <div class="acts"><button type="button" data-copy="{i}">Copy signature</button><button type="button" class="ghost" data-code="{i}">Copy HTML code</button></div></div>"""
        sections += f'\n<section class="who" aria-labelledby="{c["id"]}"><h2 id="{c["id"]}">{c["name"]}</h2>{blocks}\n</section>'
    steps = ''.join(f'<details><summary>{n}</summary><p>{s}</p></details>' for n, s in APPS)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Email signatures, {NAME}</title>
<link rel="icon" href="data:,">
<style>{fill(PAGE_CSS, FACES=faces('fonts', 'woff2'))}</style></head><body><main>
<h1>Email signatures</h1>
<p class="lead">Press a copy button, then paste into the signature settings of your mail app. The steps for each app are at the bottom of the page. Add your own name above the signature if you like.</p>
{sections}
<section class="how" aria-labelledby="how">
  <h2 id="how">Where to paste it</h2>
  <p>Paste with Ctrl+V, or Cmd+V on a Mac. Use "Copy signature"; "Copy HTML code" is for apps that ask for code.</p>
  {steps}
  <p class="note">Some mail apps hide pictures until the reader allows them. The details in the signature are text, so they always show.</p>
</section>
</main>
<p id="status" role="status" aria-live="polite"></p>
<script>{PAGE_JS}</script>
</body></html>"""


# ---------- The palette sheet ----------
def palette_html():
    css = fill("""{{FACES}}
{{BASE}}
@page { size: 297mm 210mm; margin: 0; }
body { width: 297mm; height: 210mm; padding: 16mm 18mm; background: {{WHITE}}; position: relative; font-size: 8.4pt; line-height: 1.5; }
header { display: flex; justify-content: space-between; align-items: flex-end; padding-bottom: 6mm; margin-bottom: 10mm; border-bottom: .3mm solid {{TAN}}; }
header svg { display: block; width: 34mm; height: auto; }
h1 { font-weight: 400; font-size: 20pt; line-height: 1; letter-spacing: -0.025em; }
ul { list-style: none; }
.main { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6mm; }
.main b { display: block; height: 62mm; border-radius: 3mm; margin-bottom: 4.2mm; }
h3 { font-weight: 600; font-size: 12pt; line-height: 1.2; letter-spacing: -0.01em; margin-bottom: 1.4mm; }
code { display: block; font: 500 7.6pt/1.55 {{FONT}}, Arial, sans-serif; color: {{QUIET}}; }
.main p { margin-top: 2.2mm; color: {{TEXT}}; }
.support { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6mm; margin-top: 9mm; padding-top: 5mm;
  border-top: .2mm solid {{LINE}}; color: {{TEXT}}; }
.support li { display: grid; grid-template-columns: 6.5mm 1fr; align-items: start; }
.support li:first-child { display: block; color: {{QUIET}}; }
.support i { width: 4.2mm; height: 4.2mm; border-radius: 50%; margin-top: .3mm; box-shadow: inset 0 0 0 .25mm rgb(0 0 0 / .12); }
.support b { display: block; font-weight: 500; color: {{INK}}; }
.rules { position: absolute; left: 18mm; right: 18mm; bottom: 14mm; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8mm; color: {{TEXT}}; }
.rules h4 { font-size: 6.6pt; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; font-feature-settings: 'case' 1; color: {{INK}}; margin-bottom: 1.2mm; }
""", FACES=faces('../stationery/fonts'), BASE=fill(BASE))
    plates = ''.join(
        f'<li><b style="background:{h}{f";box-shadow:inset 0 0 0 .3mm {LINE}" if h == WHITE else ""}"></b><h3>{n}</h3>'
        f'<code>{h}</code><code>RGB {" ".join(map(str, rgb(h)))}</code><code>Site: {tok}</code><p>{use}</p></li>'
        for n, h, tok, use in PALETTE)
    support = '<li>Supporting tones</li>' + ''.join(
        f'<li><i style="background:{h}"></i><div><b>{n}</b><code>{h}</code>{note[0].upper() + note[1:]}.</div></li>'
        for n, h, note in SUPPORT)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{NAME}, colour</title><style>{css}</style></head><body>
<header>{inline('logo', BLACK)}<h1>Colour</h1></header>
<ul class="main">{plates}</ul>
<ul class="support">{support}</ul>
<div class="rules">
  <div><h4>Mostly white</h4><p>White carries most of every page. Cream and beige are for cards and bands, never for whole pages of text.</p></div>
  <div><h4>One strong colour</h4><p>Ink for words, lines and buttons. The logo is pure black, or white on ink.</p></div>
  <div><h4>Tan is a line</h4><p>Use tan for a rule, a dot, a bar or the small leaf. It is too light for words.</p></div>
</div></body></html>"""


# ---------- Rendering: Edge for HTML, then PyMuPDF for exact pages, outlines and print sheets ----------
def render(cards):
    """HTML to PDF and pictures in Edge. Chrome rounds a PDF page to its own units (96 x 56 mm comes out 95.93 x
    56.13 mm), so each PDF is printed a little larger and cut to the exact size afterwards (exact())."""
    from playwright.sync_api import sync_playwright
    tmp = {}
    with held():
        with sync_playwright() as pw:
            browser = pw.chromium.launch(channel='msedge')
            page = browser.new_page(viewport={'width': 1300, 'height': 1000})

            def load(path):
                page.goto(path.as_uri())
                page.evaluate('document.fonts.ready')
                page.wait_for_timeout(150)

            def pdf(src, dst, big):
                load(src)
                page.add_style_tag(content=f'@page {{ size: {big}; margin: 0; }}')
                page.emulate_media(media='print')
                page.pdf(path=str(dst), print_background=True, prefer_css_page_size=True)
                page.emulate_media(media='screen')

            for c in cards:
                tmp[f'card-{c["id"]}'] = OUT / f'_card-{c["id"]}.pdf'
                pdf(OUT / f'business-card-{c["id"]}.html', tmp[f'card-{c["id"]}'], f'{CARD_W + 4}mm {CARD_H + 4}mm')
            OUT.joinpath('_letterhead-blank.html').write_text(letterhead(blank=True), encoding='utf8')
            tmp['letterhead'] = OUT / '_letterhead.pdf'
            pdf(OUT / '_letterhead-blank.html', tmp['letterhead'], '212mm 299mm')
            for kind in DOCS:
                page.goto((OUT / f'{kind}.html').as_uri())
                page.evaluate('localStorage.clear()')
                tmp[kind] = OUT / f'_{kind}.pdf'
                pdf(OUT / f'{kind}.html', tmp[kind], '212mm 299mm')

            sheet = browser.new_page(viewport={'width': 1123, 'height': 794}, device_scale_factor=2)
            sheet_file = ASSETS / 'palette/_palette.html'
            sheet_file.write_text(palette_html(), encoding='utf8')
            sheet.goto(sheet_file.as_uri())
            sheet.evaluate('document.fonts.ready')
            sheet.wait_for_timeout(200)
            sheet.screenshot(path=str(ASSETS / 'palette/palette.png'))
            sheet.add_style_tag(content='@page { size: 299mm 212mm; margin: 0; }')
            sheet.emulate_media(media='print')
            tmp['palette'] = ASSETS / 'palette/_palette.pdf'
            sheet.pdf(path=str(tmp['palette']), print_background=True, prefer_css_page_size=True)

            # The main signature as it shows in an email, at twice the size, for the portfolio
            sig = browser.new_page(viewport={'width': 800, 'height': 400}, device_scale_factor=2)
            html_sig = SIG_DIR / '_preview.html'
            view = signatures(holders()[0], f'img/{SIG_LOGO}')[0]
            html_sig.write_text(f'<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;padding:40px;background:#fff">'
                                f'<div id="s" style="display:inline-block">{view}</div></body></html>', encoding='utf8')
            sig.goto(html_sig.as_uri())
            sig.wait_for_timeout(200)
            tmp['signature'] = PREVIEW / '_signature.png'
            sig.locator('#s').screenshot(path=str(tmp['signature']))
            browser.close()
    for f in (OUT / '_letterhead-blank.html', ASSETS / 'palette/_palette.html', SIG_DIR / '_preview.html'):
        f.unlink()
    return tmp


def exact(src, dst, w_mm, h_mm, trim=None):
    """Copies each page of a Chrome PDF onto a page of exactly w x h mm (top left aligned). With trim, the trim box
    sits that many mm inside the edge and the bleed box is the whole page."""
    s = fitz.open(src)
    doc = fitz.open()
    for i in range(s.page_count):
        p = doc.new_page(width=w_mm * MM, height=h_mm * MM)
        p.show_pdf_page(p.rect, s, i, clip=fitz.Rect(0, 0, w_mm * MM, h_mm * MM))
        if trim:
            p.set_bleedbox(p.rect)
            p.set_trimbox(fitz.Rect(trim * MM, trim * MM, (w_mm - trim) * MM, (h_mm - trim) * MM))
    doc.save(dst, garbage=4, deflate=True)
    doc.close()
    s.close()
    Path(src).unlink()


def card_svgs(c):
    doc = fitz.open(OUT / f'business-card-{c["id"]}.pdf')
    for page, side in zip(doc, ('front', 'back')):
        s = page.get_svg_image(text_as_path=True)
        s = re.sub(r'width="[^"]+" height="[^"]+"', f'width="{CARD_W}mm" height="{CARD_H}mm"', s, count=1)
        (OUT / f'business-card-{c["id"]}-{side}.svg').write_text(s, encoding='utf8')
    doc.close()


def print_sheets(cards):
    """business-cards-print.pdf: each side on its own page with crop marks and a label, trim and bleed boxes set.
    business-cards-a4.pdf: per card, ten fronts on one A4 page and ten backs on the next, butted together with bleed
    round the outside and cut marks in the margin."""
    pt = MM
    font = str(FONT_DIR / f'{FONT_FILES[400]}.ttf')
    box = lambda x0, y0, x1, y1: fitz.Rect(x0 * pt, y0 * pt, x1 * pt, y1 * pt)

    def cut(page, x0, y0, x1, y1):
        page.draw_line(fitz.Point(x0 * pt, y0 * pt), fitz.Point(x1 * pt, y1 * pt), color=(0, 0, 0), width=.25)

    def label(page, x, y, text):
        page.insert_text(fitz.Point(x * pt, y * pt), text, fontsize=5.5, fontname='inter', fontfile=font, color=(.35, .35, .35))

    src = {c['id']: fitz.open(OUT / f'business-card-{c["id"]}.pdf') for c in cards}
    M, OFF, LEN = 10, 3.5, 5
    doc = fitz.open()
    for c in cards:
        for i, side in enumerate(('front', 'back')):
            p = doc.new_page(width=(TRIM_W + 2 * M) * pt, height=(TRIM_H + 2 * M) * pt)
            p.show_pdf_page(box(M - BLEED, M - BLEED, M + TRIM_W + BLEED, M + TRIM_H + BLEED), src[c['id']], i)
            for x, dx in ((M, -1), (M + TRIM_W, 1)):
                for y, dy in ((M, -1), (M + TRIM_H, 1)):
                    cut(p, x + dx * OFF, y, x + dx * (OFF + LEN), y)
                    cut(p, x, y + dy * OFF, x, y + dy * (OFF + LEN))
            label(p, M + 2, M + TRIM_H + BLEED + 4.6, f'{NAME} business card, {c["label"]}, {side}. Trim 90 x 50 mm, bleed 3 mm.')
            p.set_bleedbox(box(M - BLEED, M - BLEED, M + TRIM_W + BLEED, M + TRIM_H + BLEED))
            p.set_trimbox(box(M, M, M + TRIM_W, M + TRIM_H))
    doc.subset_fonts()
    doc.save(OUT / 'business-cards-print.pdf', garbage=4, deflate=True)
    doc.close()

    cols, rows = 2, 5
    gx, gy = (210 - cols * TRIM_W) / 2, (297 - rows * TRIM_H) / 2
    doc = fitz.open()
    for c in cards:
        for i, side in enumerate(('fronts', 'backs')):
            p = doc.new_page(width=210 * pt, height=297 * pt)
            for r in range(rows):
                for k in range(cols):
                    l, t = (BLEED if k == 0 else 0), (BLEED if r == 0 else 0)
                    rt, bt = (BLEED if k == cols - 1 else 0), (BLEED if r == rows - 1 else 0)
                    x, y = gx + k * TRIM_W, gy + r * TRIM_H
                    p.show_pdf_page(box(x - l, y - t, x + TRIM_W + rt, y + TRIM_H + bt), src[c['id']], i,
                                    clip=box(BLEED - l, BLEED - t, BLEED + TRIM_W + rt, BLEED + TRIM_H + bt))
            for k in range(cols + 1):
                x = gx + k * TRIM_W
                cut(p, x, gy - BLEED - 1.5, x, gy - BLEED - 6.5)
                cut(p, x, gy + rows * TRIM_H + BLEED + 1.5, x, gy + rows * TRIM_H + BLEED + 6.5)
            for k in range(rows + 1):
                y = gy + k * TRIM_H
                cut(p, gx - BLEED - 1.5, y, gx - BLEED - 6.5, y)
                cut(p, gx + cols * TRIM_W + BLEED + 1.5, y, gx + cols * TRIM_W + BLEED + 6.5, y)
            label(p, gx, 297 - 10, f'{NAME} business cards, {c["label"]}: ten {side}. Print at actual size (100%) on card of 350 gsm or more.')
            label(p, gx, 297 - 7, 'Print both pages double-sided, turning over on the long edge, then cut on the marks. Each card is 90 x 50 mm.')
    doc.subset_fonts()
    doc.save(OUT / 'business-cards-a4.pdf', garbage=4, deflate=True)
    doc.close()
    for d in src.values():
        d.close()


# ---------- Pictures for the portfolio ----------
def previews(cards, signature_png):
    PREVIEW.mkdir(parents=True, exist_ok=True)
    doc = fitz.open(OUT / f'business-card-{cards[0]["id"]}.pdf')
    z = (CARD_W * 12) / doc[0].rect.width          # 12 px a millimetre: the 90 x 50 mm trim is 1080 x 600
    cut = BLEED * 12
    for page, side in zip(doc, ('front', 'back')):
        pix = page.get_pixmap(matrix=fitz.Matrix(z, z), alpha=False)
        im = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
        im.crop((cut, cut, cut + TRIM_W * 12, cut + TRIM_H * 12)).save(PREVIEW / f'card-{side}.png')
    doc.close()
    doc = fitz.open(OUT / 'letterhead.pdf')
    r = doc[0].rect
    doc[0].get_pixmap(matrix=fitz.Matrix(1240 / r.width, 1754 / r.height), alpha=False).save(PREVIEW / 'letterhead.png')
    doc.close()
    shot = Image.open(signature_png).convert('RGB')
    canvas = Image.new('RGB', (shot.width + 96, shot.height + 96), '#ffffff')
    canvas.paste(shot, (48, 48))
    canvas.save(PREVIEW / 'signature.png')
    Path(signature_png).unlink()
    for kind, size in (('logo', {'width': 1100}), ('mark', {'height': 620})):
        if kind not in LOGOS:
            continue
        pix = svg_pixmap(svg(kind, BLACK), **size)
        art = Image.frombytes('RGBA', (pix.width, pix.height), pix.samples)
        canvas = Image.new('RGBA', (2400, 1350), GROUND)
        canvas.alpha_composite(art, ((2400 - art.width) // 2, (1350 - art.height) // 2))
        canvas.convert('RGB').save(PREVIEW / f'{kind}.png')


def signature_picture():
    """The wordmark for the signature, at twice the size it shows at, on white (so it stays visible in dark mode)."""
    w, h = SIG_LOGO_SIZE[0] * 2, SIG_LOGO_SIZE[1] * 2
    pix = svg_pixmap(svg('logo', BLACK), width=w)
    art = Image.frombytes('RGBA', (pix.width, pix.height), pix.samples)
    canvas = Image.new('RGBA', (w, h), '#ffffff')
    canvas.alpha_composite(art, (0, (h - art.height) // 2))
    for folder in (SIG_DIR / 'img', SIG_PUBLIC):
        folder.mkdir(parents=True, exist_ok=True)
        canvas.convert('RGB').save(folder / SIG_LOGO, optimize=True)


# ---------- README ----------
def readme(cards):
    colours = ''.join(f'| {n} | `{h}` | {use} |\n' for n, h, _, use in PALETTE)
    tones = ''.join(f'| {n} | `{h}` | {note[0].upper() + note[1:]}. |\n' for n, h, note in SUPPORT)
    ways = ''.join(f'- `{SLUG}-logo-{s}` and `{SLUG}-mark-{s}`: {use}\n' for s, _, use in COLOURWAYS)
    card_files = ', '.join(f'`business-card-{c["id"]}.pdf`' for c in cards)
    headers_ok = SIG_HEADERS.exists() and SIG_RULE in SIG_HEADERS.read_text(encoding='utf8')
    public = SIG_PUBLIC.relative_to(ROOT).as_posix()
    headers = SIG_HEADERS.relative_to(ROOT).as_posix()
    rule = ('lets mail programs on other sites load that folder (`Cross-Origin-Resource-Policy: cross-origin`)' if headers_ok
            else 'still needs a rule that lets mail programs on other sites load that folder')
    return f"""# {NAME} design assets

The {NAME} brand range: the logo, the colours, the favicons, the stationery and the email signatures, drawn from the
website's own wordmark, colours and type. Everything here is rebuilt from the repository root with one command:

```
python tools/design-assets.py
```

This folder sits outside `web/`, so the website never publishes it.

| Folder | What is in it | Use it for |
|---|---|---|
| `logo/` | The wordmark (`{SLUG}-logo-*`) and the leaf mark (`{SLUG}-mark-*`) in black, ink, tan and white. Each as SVG, PDF and a 2400 px PNG on transparent. | Anything that carries the brand. Send printers and signwriters the SVG or PDF. |
| `palette/` | `palette.pdf` and `palette.png`: each brand colour with its hex, RGB and where it goes. | Briefing printers, signwriters and other designers. |
| `favicon/` | The website's own icons, as it serves them: `favicon.ico` (16, 32 and 48 px), `favicon.svg`, `favicon.png` (96 px), `apple-touch-icon.png` (180 px), `app-icon-192.png` and `app-icon-512.png`. | Profile pictures and other platforms that ask for a square icon. |
| `stationery/` | The business card ({card_files}, page 1 the front and page 2 the back, with front and back SVGs), `business-cards-print.pdf` and `business-cards-a4.pdf`, the letterhead (`letterhead.html`, `letterhead.pdf`), the invoice and quote (`invoice.html`, `quote.html`, each with a blank PDF), the email signature (`email-signature-{SLUG}.html`) and `fonts/`. | Printing, letters, quotes, invoices and email. |
| `email-signatures/` | `index.html`, a page that shows each signature with a copy button and the steps for each mail app, and `img/`, the signature picture. | Setting up the signature in Gmail, Outlook, Apple Mail and iPhone Mail. |
| `preview/` | Flat PNGs: `card-front.png` and `card-back.png` (1080 x 600, cut to the trim), `letterhead.png` (1240 x 1754), `signature.png`, `logo.png` and `mark.png` (2400 x 1350, on beige). | The studio's portfolio. |

## Logo

The final logo is the wordmark alone, as the website's header shows it. The supplied file is black, so the black
files are the original. The leaf is the mark: it is the website's favicon and app icon. Use it where the wordmark has no
room, such as a profile picture, an app icon or the small mark on the back of the card. Never set the leaf beside the
wordmark as a lockup.

{ways}
Keep clear space round the wordmark of at least the height of its letters on every side. Don't stretch, outline,
recolour or add effects to it.

## Colour

| Name | Hex | Use |
|---|---|---|
{colours}
Supporting tones, all of them ink at the opacities the website uses, flattened onto white for print and email:

| Name | Hex | Use |
|---|---|---|
{tones}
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
- The SVGs (`business-card-{SLUG}-front.svg`, `-back.svg`) have the text as outlines, so they print without the fonts.
- **`business-cards-print.pdf`**, for a print shop: each side on its own page with crop marks and a label.
- **`business-cards-a4.pdf`**, to print yourself: ten fronts on page 1 and ten backs on page 2. Print at actual size
  (100%, not "Fit to page"), double-sided, turning over on the long edge, then cut on the marks.

## Letterhead, invoice and quote

- **`letterhead.pdf`** is the blank A4 sheet, to print on. **`letterhead.html`** is a letter you write in Chrome or
  Edge: click each grey hint, type over it, then press "Print or save as PDF". In the print window, set margins to None
  and turn Background graphics on. The small tan marks in the left margin show where to fold for a DL envelope and where
  to punch.
- **`invoice.html`** and **`quote.html`** work the same way, and add up the lines and the total ({CURRENCY}). They
  keep what you type in that browser until you press "New invoice" or "New quote". The blank PDFs are for printing and
  filling in by hand.
- The "Payment details" box is empty on purpose. Write the payment details in before sending, or type them into the
  box in the browser, where they stay in that browser only. Never save them into these files.
- The details printed are the ones the website publishes: the head office, the P.O. box, the farm, the phone number,
  the general email address and the website. The name is printed as "{NAME}". No legal name is published, so none is
  printed.

## Email signatures

- Two of each: one with the wordmark as a picture and one in text only. Open `email-signatures/index.html`, press
  "Copy signature" and paste into your mail app. The page has the steps for Gmail, Outlook (new and classic), Apple Mail
  and iPhone Mail. `stationery/email-signature-{SLUG}.html` holds the same two, to copy by hand.
- The picture loads from `{SIG_HOST}/{SIG_LOGO}`.
  The generator also puts it in `{public}/`, and `{headers}` {rule}.
  It shows in emails {SIG_LIVE}. Until then, use the text-only signature, which works at once.
- They are built the way mail programs need: tables with inline styles, no classes, no scripts and no web fonts (Inter
  where it is installed, then Arial), at most 560 px wide, and the picture at twice its size with its width, height and
  alt text set.

## Rebuilding

Run `python tools/design-assets.py` from the repository root. It needs Python with Pillow, pymupdf, fontTools and
Playwright, and Microsoft Edge (Playwright drives the installed Edge). The logo comes from `LOGO_SOURCE` and the mark
from `MARK_SOURCE` at the top of the script, and the colours, details and hosting are constants beside them, so a change
there reaches every file. The fonts are read from `stationery/fonts/`, so keep that folder.

Design work by Krafted.
"""


# ---------- Checks ----------
def check(cards):
    """Fails loudly on what must never ship: text that is not outlined in a card SVG, text closer than 5 mm to the
    trim, banking words or punctuation the house style rules out."""
    problems = []
    for c in cards:
        for side in ('front', 'back'):
            s = (OUT / f'business-card-{c["id"]}-{side}.svg').read_text(encoding='utf8')
            if re.search(r'<(text|image)\b', s):
                problems.append(f'business-card-{c["id"]}-{side}.svg holds live text or a picture')
        doc = fitz.open(OUT / f'business-card-{c["id"]}.pdf')
        tol = 0.1                       # mm: span boxes use the font's ascender, a hair above the letters themselves
        safe = fitz.Rect((BLEED + SAFE - tol) * MM, (BLEED + SAFE - tol) * MM,
                         (CARD_W - BLEED - SAFE + tol) * MM, (CARD_H - BLEED - SAFE + tol) * MM)
        for page in doc:
            for b in page.get_text('dict')['blocks']:
                for ln in b.get('lines', []):
                    for sp in ln['spans']:
                        if sp['text'].strip() and not safe.contains(fitz.Rect(sp['bbox'])):
                            problems.append(f'card {c["id"]}: "{sp["text"]}" is closer than {SAFE} mm to the trim')
        doc.close()
    # V[A]T: the sales-tax abbreviation the brief rules out, written so that the word itself appears nowhere.
    rules = ((r'\bV[A]T\b', re.I, 'the sales-tax abbreviation'), ('\u2014', 0, 'an em dash'), ('\u00b7', 0, 'a middle dot'),
             (r'\b(account (no|number)|branch code|swift|iban)\b', re.I, 'a banking detail'))
    for p in (p for p in ASSETS.rglob('*') if p.suffix in ('.html', '.md')):
        s = p.read_text(encoding='utf8')
        for pattern, flags, what in rules:
            if re.search(pattern, s, flags):
                problems.append(f'{p.relative_to(ASSETS)} holds {what}')
    readme_text = (ASSETS / 'README.md').read_text(encoding='utf8')
    if '!' in readme_text or not readme_text.rstrip().endswith('Design work by Krafted.'):
        problems.append('README.md: an exclamation mark, or the last line is not the credit')
    if not (SIG_HEADERS.exists() and SIG_RULE in SIG_HEADERS.read_text(encoding='utf8')):
        print(f'note: {SIG_HEADERS} has no rule for {SIG_RULE}: mail programs may not load the signature picture')
    if problems:
        raise SystemExit('Checks failed:\n  ' + '\n  '.join(problems))


def main():
    cards = holders()
    for d in (ASSETS, OUT, SIG_DIR / 'img', SIG_DIR / 'fonts', ASSETS / 'palette', PREVIEW):
        d.mkdir(parents=True, exist_ok=True)
    prepare_fonts()
    build_logos()
    build_favicons()
    signature_picture()
    for n in FONT_FILES.values():
        shutil.copy2(FONT_DIR / f'{n}.woff2', SIG_DIR / 'fonts' / f'{n}.woff2')
    files = {f'business-card-{c["id"]}.html': card_html(c) for c in cards}
    files |= {f'email-signature-{c["id"]}.html': signature_file(c) for c in cards}
    files |= {'letterhead.html': letterhead(), **{f'{k}.html': document(k) for k in DOCS}}
    for name, text in files.items():
        (OUT / name).write_text(text, encoding='utf8')
    (SIG_DIR / 'index.html').write_text(copy_page(), encoding='utf8')

    tmp = render(cards)
    for c in cards:
        exact(tmp[f'card-{c["id"]}'], OUT / f'business-card-{c["id"]}.pdf', CARD_W, CARD_H, trim=BLEED)
        card_svgs(c)
    exact(tmp['letterhead'], OUT / 'letterhead.pdf', 210, 297)
    for kind in DOCS:
        exact(tmp[kind], OUT / f'{kind}-blank.pdf', 210, 297)
    exact(tmp['palette'], ASSETS / 'palette/palette.pdf', 297, 210)
    print_sheets(cards)
    previews(cards, tmp['signature'])
    (ASSETS / 'README.md').write_text(readme(cards), encoding='utf8')
    check(cards)
    print(f'design-asset/ written ({sum(1 for p in ASSETS.rglob("*") if p.is_file())} files)')


if __name__ == '__main__':
    main()
