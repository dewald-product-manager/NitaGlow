/**
 * One frame for everything that follows the scroll. Each scene used to keep its own animation frame, measuring and
 * then writing in turn, so one scene's write made the next one's measurement recalculate the whole page, several times
 * a frame. Here every scene measures first, and all the writes follow together: the page is laid out once per frame.
 *
 *   onFrame(paint)   run `paint` on the next frame (asking twice is the same as asking once)
 *   write(fn)        inside `paint`: change the page after every scene has measured
 *   offFrame(paint)  forget a pending `paint`
 */
type Scene = (now: number) => void;

let asked = new Set<Scene>();
let writes: Array<() => void> = [];
let raf = 0;
let measuring = false;

const run = (now: number) => {
  raf = 0;
  const scenes = asked;
  asked = new Set();
  measuring = true;
  /* one scene failing must not stop the others */
  scenes.forEach((s) => { try { s(now); } catch (e) { reportError(e); } });
  measuring = false;
  const list = writes;
  writes = [];
  list.forEach((w) => { try { w(); } catch (e) { reportError(e); } });
};

export function onFrame(scene: Scene) {
  asked.add(scene);
  if (!raf) raf = requestAnimationFrame(run);
}

export function offFrame(scene: Scene) { asked.delete(scene); }

export function write(fn: () => void) {
  if (measuring) writes.push(fn);
  else fn();
}
