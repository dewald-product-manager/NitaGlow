// Run after a production build with node --test review/performance.test.mjs.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

function markup(route) {
  const file = new URL(`../.next/server/app/${route}.html`, import.meta.url);
  return readFileSync(file, "utf8").replace(/<script\b[^>]*>.*?<\/script>/gs, "");
}

test("only the compact storefront fonts are preloaded", () => {
  const { headers } = JSON.parse(readFileSync(new URL("../.next/server/app/index.meta", import.meta.url)));
  const preloads = [...headers.link.matchAll(/<\/_next\/(static\/media\/[^>]+\.woff2)>/g)];
  const fonts = new URL("../src/app/fonts/storefront/", import.meta.url);
  const expected = readdirSync(fonts).filter(name => name.endsWith(".woff2"));
  assert.equal(preloads.length, expected.length);
  for (const [, path] of preloads) {
    const font = new URL(path, new URL("../.next/", import.meta.url));
    const name = expected.find(file => path.includes(file.replace(".woff2", ".")));
    assert.ok(name, path);
    assert.deepEqual(readFileSync(font), readFileSync(new URL(name, fonts)));
    assert.ok(statSync(font).size < statSync(new URL("../" + name, fonts)).size);
  }
});

test("every static storefront image candidate exists after prebuild", () => {
  const pages = fileURLToPath(new URL("../.next/server/app/", import.meta.url));
  const assets = new URL("../public/", import.meta.url);
  const images = new Set();
  for (const file of readdirSync(pages, { recursive: true })) {
    if (!file.endsWith(".html")) continue;
    const html = readFileSync(join(pages, file), "utf8");
    for (const [path] of html.matchAll(/_img\/[\w./-]+\.webp/g)) images.add(path);
  }
  assert.ok(images.size > 0);
  for (const path of images) assert.ok(existsSync(new URL(path, assets)), path);
});

for (const [route, hero] of [
  ["index", "owner-screen"],
  ["shop", "hero-all"],
  ["vivante-precision", "hero-precision"],
  ["product/precision-hyaluronic-acid-serum", "still-life/precision-hyaluronic-acid-serum"],
]) {
  test(`${route} preloads the same responsive image the first view uses`, () => {
    const html = markup(route);
    const preloads = (html.match(/<link\b[^>]*>/g) ?? []).filter(tag => tag.includes('as="image"'));
    assert.equal(preloads.length, 1);
    const image = html.match(/<img\b[^>]*>/g)?.find(tag => tag.includes(hero));
    assert.ok(image);
    assert.doesNotMatch(image, /loading="lazy"/);
    assert.match(preloads[0], /fetchPriority="high"/i);
    for (const attr of ["srcset", "sizes"]) {
      const value = image.match(new RegExp(` ${attr}="([^"]+)"`, "i"))?.[1];
      assert.ok(value);
      assert.equal(preloads[0].match(new RegExp(` image${attr}="([^"]+)"`, "i"))?.[1], value);
    }
  });
}

test("homepage leaf shadows wait until their sections approach the viewport", () => {
  const shadows = markup("index").match(/<img\b[^>]*leaf-light[^>]*>/g);
  assert.ok(shadows?.length);
  for (const image of shadows) assert.match(image, /loading="lazy"/);
});

test("shop and range cards are in the initial HTML with lazy product images", () => {
  for (const route of ["shop", "vivante-precision"]) {
    const html = markup(route);
    const grid = html.slice(html.indexOf('id="products"'));
    const scenes = grid.match(/<img\b[^>]*\/still-life\/[^>]*>/g);
    assert.ok(scenes?.length);
    for (const image of scenes) assert.match(image, /loading="lazy"/);
  }
});
