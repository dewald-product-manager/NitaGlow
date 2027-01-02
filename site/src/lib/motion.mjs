/** Horizontal only. LTR storefront; if RTL is added, adapt scrollLeft semantics. */
export function horizontalTarget({ left, width, scrollLeft, viewportLeft, viewportWidth, scrollWidth, inset = 12 }) {
  if (![left, width, scrollLeft, viewportLeft, viewportWidth, scrollWidth, inset].every(Number.isFinite)) return 0;
  const max = Math.max(0, scrollWidth - viewportWidth);
  const pad = Math.max(0, Math.min(inset, viewportWidth / 4));
  let next = scrollLeft;
  if (width > viewportWidth - 2 * pad || left < viewportLeft + pad) next += left - viewportLeft - pad;
  else if (left + width > viewportLeft + viewportWidth - pad) next += left + width - viewportLeft - viewportWidth + pad;
  return Math.max(0, Math.min(max, next));
}
export function scrollRangeTo(container, target, options = {}) {
  if (!container || !target || !container.contains(target)) return;
  const r = target.getBoundingClientRect(),
    c = container.getBoundingClientRect();
  const left = horizontalTarget({
    left: r.left,
    width: r.width,
    scrollLeft: container.scrollLeft,
    viewportLeft: c.left + container.clientLeft,
    viewportWidth: container.clientWidth,
    scrollWidth: container.scrollWidth,
  });
  if (Math.abs(left - container.scrollLeft) < 1) return;
  const reduced =
    options.reduced ?? (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  if (typeof container.scrollTo === "function") container.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
  else container.scrollLeft = left;
}
/** Best-effort motion; the base DOM must ALWAYS be visible, including no-JS and startup.
 * Only add data-ng-reveal to decorative wrappers without their own transforms or transitions.
 * Do not mark the header, hero, headings containing key copy, links, controls, or checkout. */
export function attachSoftEntrances(root = document) {
  if (typeof window === "undefined" || !("IntersectionObserver" in window) || !window.matchMedia) return () => {};
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (mql.matches) return () => {};
  const pending = new Set(),
    active = new Map(),
    seen = new WeakSet();
  const cancel = (el) => {
    const a = active.get(el);
    if (a) {
      a.cancel();
      active.delete(el);
    }
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        observer.unobserve(el);
        pending.delete(el);
        seen.add(el);
        if (mql.matches || typeof el.animate !== "function" || el.contains(document.activeElement)) continue;
        const style = window.getComputedStyle(el);
        if (style.transform !== "none" || Number(style.opacity) < 0.95) continue;
        const a = el.animate(
          [
            { transform: "translateY(7px)", opacity: 0.92 },
            { transform: "none", opacity: 1 },
          ],
          { duration: 420, easing: "cubic-bezier(.22,.75,.24,1)", fill: "none" },
        );
        active.set(el, a);
        a.onfinish = () => active.delete(el);
        a.oncancel = () => active.delete(el);
      }
    },
    { threshold: 0, rootMargin: "0px 0px -4% 0px" },
  );
  const collect = () => {
    for (const el of root.querySelectorAll("[data-ng-reveal]")) {
      if (seen.has(el) || pending.has(el)) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        seen.add(el);
        continue;
      }
      pending.add(el);
      observer.observe(el);
    }
  };
  const onFocus = (e) => {
    for (const el of active.keys()) if (el.contains(e.target)) cancel(el);
  };
  const onPreference = () => {
    if (mql.matches) {
      for (const el of active.keys()) cancel(el);
      for (const el of pending) {
        observer.unobserve(el);
        seen.add(el);
      }
      pending.clear();
    }
  };
  root.addEventListener("focusin", onFocus);
  mql.addEventListener?.("change", onPreference);
  collect();
  return () => {
    observer.disconnect();
    for (const el of active.keys()) cancel(el);
    pending.clear();
    root.removeEventListener("focusin", onFocus);
    mql.removeEventListener?.("change", onPreference);
  };
}
