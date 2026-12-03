// Screen cut of the supplied Oribi logo: same drawing, details sized to survive at 40px.
// usage: node scripts/build-logo.js <sharp module path> public/assets/brand/oribi-logo-source.svg public/assets/brand
// Simple by default: solid head and ears, eyes and nose. Options: GAP (cut around head and ears, 10), CUTW (feature weight, 2),
// HOLLOWS=1 (inner ears), CHIN=1 (the chin inside the O), FEATURES=16,17,13,23,19,20,8 (adds tuft, brows, face line).
const fs = require('fs'), sharp = require(process.argv[2]);
const src = fs.readFileSync(process.argv[3], 'utf8'), OUT = process.argv[4];
const P = [...src.matchAll(/<path d="([^"]+)" fill="(\w+)"/g)].map((m) => m[1]);
const G = +(process.env.GAP || 10);
const ink = (i) => `<path d="${P[i]}" fill="white"/>`;
const cut = (i) => `<path d="${P[i]}" fill="black" stroke="black" stroke-width="${+(process.env.CUTW || 2)}" stroke-linejoin="round"/>`;
const halo = (i) => `<path d="${P[i]}" fill="black" stroke="black" stroke-width="${G}" stroke-linejoin="round"/>`;
const body = [
  ...(process.env.CHIN !== '1' ? [0, 1, 2, 3, 4] : [0, 1, 2, 3, 4, 5]).map(ink),            // R I B I, the O, the chin inside the O
  halo(7), ink(7),                             // head, cut clear of the O and chin
  halo(9), ink(9), halo(11), ink(11),          // ears, cut clear of the head
  ...(process.env.HOLLOWS !== '1' ? [] : [10, 12]).map(cut),                 // ear hollows
  ...(process.env.FEATURES || '16,17,13').split(',').map(Number).map(cut),   // eyes and nose (add 23,19,20,8 for tuft, brows, face line)
].join('\n');
const doc = (fg, px, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 298 139" width="${298 * px}" height="${139 * px}">
<defs><mask id="ink" maskUnits="userSpaceOnUse" x="0" y="0" width="298" height="139"><rect width="298" height="139" fill="black"/>
${body}
</mask></defs>${bg ? `<rect width="298" height="139" fill="${bg}"/>` : ''}
<rect width="298" height="139" fill="${fg}" mask="url(#ink)"/>
</svg>
`;
(async () => {
  const rows = [];
  for (const [t, fg, bg] of [['black', '#000', '#fff'], ['white', '#fff', '#0a0a0a']]) {
    fs.writeFileSync(`${OUT}/oribi-logo-${t}.svg`, doc(fg, 1));
    await sharp(Buffer.from(doc(fg, 8))).png().toFile(`${OUT}/oribi-logo-${t}.png`);
    for (const h of [40, 56, 240]) rows.push(await sharp(Buffer.from(doc(fg, 8, bg))).resize({ height: h }).png().toBuffer());
  }
  if (!process.env.PREVIEW) return; // PREVIEW=1 also writes a size check sheet, preview.png
  let y = 0; const comp = [];
  for (const r of rows) { const m = await sharp(r).metadata(); comp.push({ input: r, left: 10, top: y }); y += m.height + 10; }
  await sharp({ create: { width: 540, height: y, channels: 3, background: '#d0f' } }).composite(comp).png().toFile(`${OUT}/preview.png`);
})();
