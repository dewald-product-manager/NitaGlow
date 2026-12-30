// Pre-generates every responsive size of every image in /public as static WebP
// under /public/_img, so pages never wait for on-demand image encoding.
// src/lib/image-loader.ts points next/image at these files. Incremental: only
// missing or outdated sizes are written. Runs before every build (prebuild).
import sharp from "sharp";
import { readdir, stat, mkdir } from "node:fs/promises";
import { join, relative, dirname, extname } from "node:path";

export const WIDTHS = [128, 256, 384, 640, 828, 1080, 1440, 1920];
const PUBLIC = new URL("../public/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const OUT = join(PUBLIC, "_img");

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (p !== OUT) yield* walk(p);
    } else if (/\.(png|jpe?g|webp)$/i.test(e.name)) yield p;
  }
}

const jobs = [];
for await (const src of walk(PUBLIC)) {
  const rel = relative(PUBLIC, src).replace(/\\/g, "/");
  const base = rel.slice(0, -extname(rel).length);
  // Faces get a little more quality; everything else stays light.
  const quality = rel.startsWith("studio/human/") || rel.startsWith("studio/portraits/") ? 88 : rel.startsWith("studio/range-packs/") ? 86 : 76;
  const srcTime = (await stat(src)).mtimeMs;
  const checks = await Promise.all(WIDTHS.map(async (w) => {
    const out = join(OUT, `${base}-${w}.webp`);
    const fresh = await stat(out).then((s) => s.mtimeMs >= srcTime, () => false);
    return fresh ? null : { src, out, w, quality };
  }));
  for (const job of checks) if (job) jobs.push(job);
}

let done = 0;
let nextJob = 0;
const t0 = performance.now();
async function worker() {
  while (nextJob < jobs.length) {
    const j = jobs[nextJob++];
    await mkdir(dirname(j.out), { recursive: true });
    await sharp(j.src).resize({ width: j.w, withoutEnlargement: true }).webp({ quality: j.quality, alphaQuality: 90, effort: 4 }).toFile(j.out);
    if (++done % 250 === 0) console.log(`${done} written`);
  }
}
const total = jobs.length;
await Promise.all(Array.from({ length: 4 }, worker));
console.log(`images: ${total} sizes written in ${((performance.now() - t0) / 1000).toFixed(1)}s (others up to date)`);
