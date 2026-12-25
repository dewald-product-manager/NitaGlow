// Builds src/data/catalog.json from the WooCommerce Store API export in data-source/.
// Re-run with: npm run catalog
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const raw = JSON.parse(readFileSync(path.join(root, "data-source/woocommerce-products.json"), "utf8"));

const entities = { "&amp;": "&", "&#8211;": "–", "&#8217;": "’", "&#8216;": "‘", "&#8220;": "“", "&#8221;": "”", "&nbsp;": " ", "&#82;": "R", "&#038;": "&", "&#8230;": "…" };
const decode = (s) => s.replace(/&[#\w]+;/g, (m) => entities[m] ?? m).replace(/\u00a0/g, " ");
const strip = (s) => decode(s.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();

// Reduce WordPress/Divi markup to a small, predictable set of tags.
function clean(html) {
  let h = html
    .replace(/<(\/?)(\w+)[^>]*>/g, (_, slash, tag) => {
      tag = tag.toLowerCase();
      if (["p", "ul", "ol", "li", "strong", "em", "br", "h4"].includes(tag)) return `<${slash}${tag}>`;
      if (tag === "b") return `<${slash}strong>`;
      if (tag === "pre") return `<${slash}p>`;
      return ""; // span, div, etc.
    })
    .replace(/<br>\s*\n?/g, " ")
    .replace(/\n+/g, " ");
  h = decode(h)
    .replace(/<p>\s*<\/p>/g, "")
    .replace(/<strong>\s*<\/strong>/g, "")
    .replace(/\s+/g, " ")
    .replace(/>\s+</g, "><")
    .trim();
  // Text that sits outside any block element becomes its own paragraph.
  h = h.replace(/(^|<\/(?:p|ul|ol|h4)>)([^<]+)(?=<(?:p|ul|ol|h4)>|$)/g, (_, a, t) => (t.trim() ? `${a}<p>${t.trim()}</p>` : a));
  return h;
}

const SECTION_MAP = [
  [/^how to use|^directions/i, "howToUse"],
  [/^ingredients/i, "ingredients"],
  [/^benefits/i, "benefits"],
  [/^side effects/i, "sideEffects"],
  [/^stage \d/i, "_subhead"],
];

function parseDescription(html) {
  const parts = html.split(/(<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>)/i);
  const out = { overview: "", benefits: "", howToUse: "", ingredients: "", sideEffects: "", cautions: [] };
  let current = "overview";
  let first = true;
  for (const part of parts) {
    const hm = part.match(/^<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>$/i);
    if (hm) {
      const title = strip(hm[1]);
      if (first) { first = false; continue; } // product name heading
      const hit = SECTION_MAP.find(([re]) => re.test(title.replace(/\s+/g, " ")));
      if (!hit) { out.cautions.push(title.replace(/\.(?=\S)/g, ". ")); continue; }
      if (hit[1] === "_subhead") { out[current] += `<h4>${title}</h4>`; continue; }
      current = hit[1];
      continue;
    }
    const c = clean(part);
    if (c) out[current] += c;
  }
  // Pull bold "not suitable for…" style warnings out of body copy into cautions.
  for (const key of ["overview", "howToUse"]) {
    out[key] = out[key].replace(/<p><strong>([^<]*(?:not suitable|pregnan)[^<]*)<\/strong><\/p>/gi, (_, t) => {
      out.cautions.push(t.trim());
      return "";
    });
  }
  return out;
}

const RANGE_ORDER = ["vivante-precision", "vivante-cleansers", "vivante-sublime", "vivante-resilience", "vivante-transform", "vivante-radiance", "vivante-purify", "vivante-intensive", "vivante-tinted-spf", "supplements"];

const products = raw.map((p) => {
  const name = strip(p.name);
  const short = strip(p.short_description);
  const size = short.match(/(\d+\s?(?:ml|g)|\d+\s?Capsules)\s*$/i)?.[1]?.replace(/\s?(ml|g)$/i, "$1") ?? null;
  const highlight = short.match(/\(([^)]+)\)/)?.[1] ?? null;
  const src = p.images[0]?.src.replace(/^https:\/\/i\d\.wp\.com\//, "https://").split("?")[0] ?? "";
  const ext = path.extname(src).toLowerCase();
  const image = `/images/products/${p.slug}${ext}`;
  if (!existsSync(path.join(root, "public", image))) throw new Error(`Missing image ${image}`);
  const categories = p.categories.map((c) => c.slug);
  const range = RANGE_ORDER.find((r) => categories.includes(r) && r !== "vivante-cleansers") ?? categories[0];
  return {
    id: p.id,
    slug: p.slug,
    sku: p.sku,
    name,
    range,
    categories,
    size,
    highlight: highlight?.replace("Saliyclic", "Salicylic") ?? null,
    price: Number(p.prices.price), // cents, ZAR
    regularPrice: Number(p.prices.regular_price),
    inStock: p.is_in_stock,
    image,
    imageAlt: `Vivanté ${name.replace(/^Vivanté\s*/, "")}${size ? `, ${size}` : ""}`,
    sourceUrl: p.permalink,
    ...parseDescription(p.description),
  };
});

products.sort((a, b) => RANGE_ORDER.indexOf(a.range) - RANGE_ORDER.indexOf(b.range) || a.sku.localeCompare(b.sku));
writeFileSync(path.join(root, "src/data/catalog.json"), JSON.stringify(products, null, 2) + "\n");
const lite = products.map(({ id, slug, sku, name, range, size, price, inStock, image, imageAlt }) => ({ id, slug, sku, name, range, size, price, inStock, image, imageAlt }));
writeFileSync(path.join(root, "src/data/catalog-lite.json"), JSON.stringify(lite) + "\n");
console.log(`Wrote ${products.length} products`);
