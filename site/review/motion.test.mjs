import test from "node:test";
import assert from "node:assert/strict";
import { horizontalTarget, scrollRangeTo } from "../src/lib/motion.mjs";
const base = { scrollLeft: 100, viewportLeft: 20, viewportWidth: 320, scrollWidth: 1000, inset: 12 };
test("visible tab stays in place", () => assert.equal(horizontalTarget({ ...base, left: 80, width: 100 }), 100));
test("tab past right moves horizontally", () =>
  assert.equal(horizontalTarget({ ...base, left: 300, width: 100 }), 172));
test("tab to left moves horizontally", () => assert.equal(horizontalTarget({ ...base, left: 10, width: 100 }), 78));
test("target clamps at bounds", () => {
  assert.equal(horizontalTarget({ ...base, left: -500, width: 100 }), 0);
  assert.equal(horizontalTarget({ ...base, left: 1500, width: 100 }), 680);
});
test("oversized tab aligns leading edge", () => assert.equal(horizontalTarget({ ...base, left: 70, width: 500 }), 138));
test("invalid numerical input is safe", () => assert.equal(horizontalTarget({ ...base, left: NaN, width: 100 }), 0));
test("scroll API never sets vertical offset", () => {
  let opts;
  const target = { getBoundingClientRect: () => ({ left: 300, width: 100 }) };
  const container = {
    contains: () => true,
    getBoundingClientRect: () => ({ left: 20 }),
    scrollLeft: 100,
    clientLeft: 0,
    clientWidth: 320,
    scrollWidth: 1000,
    scrollTo: (o) => (opts = o),
  };
  scrollRangeTo(container, target, { reduced: true });
  assert.deepEqual(opts, { left: 172, behavior: "auto" });
});
