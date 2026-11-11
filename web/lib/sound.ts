/**
 * Soundtrack player for "Desert Opportunity" (98 bpm, E major). The file starts on the song's first
 * downbeat: bars 0-14 (the build and the first full section) play once, then bars 14-30 loop for as
 * long as the sound is on. The last bar of the file is a crossfade back into bar 13, so the jump from
 * bar 30 to bar 14 lands exactly where the song would go. Web Audio loops it sample-accurately;
 * compressed files carry a few milliseconds of codec padding, which an <audio loop> element would play
 * as a gap, so the loop points are set explicitly. Falls back to a plain <audio loop> element.
 */
export const BPM = 98;
export const BAR = (4 * 60) / BPM;
export const LOOP_START = 14 * BAR;
export const LOOP_END = 30 * BAR;
const SPAN = LOOP_END - LOOP_START;
/** a position on the song's own timeline, folded into the loop once it has passed the end */
const fold = (t: number) => (t < LOOP_END ? Math.max(0, t) : LOOP_START + ((t - LOOP_START) % SPAN));

type Listener = () => void;

export class Soundtrack {
  private ctx: AudioContext | null = null;
  private gain: GainNode | null = null;
  private buffer: AudioBuffer | null = null;
  private loading: Promise<void> | null = null;
  private source: AudioBufferSourceNode | null = null;
  private t0 = 0;
  private el: HTMLAudioElement | null = null;
  private fadeTimer = 0;
  private listeners = new Set<Listener>();
  playing = false;

  constructor(private src: string) {
    const AC = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AC) {
      this.ctx = new AC();
      this.gain = this.ctx.createGain();
      this.gain.gain.value = 0;
      this.gain.connect(this.ctx.destination);
    } else {
      this.el = new Audio(src);
      this.el.loop = true;
      this.el.preload = 'auto';
      this.el.volume = 0;
    }
  }

  onChange(fn: Listener) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  private emit() {
    this.listeners.forEach((fn) => fn());
  }

  /** fetch and decode once; safe to call early, before any tap */
  load() {
    if (!this.ctx) return Promise.resolve();
    this.loading ??= fetch(this.src)
      .then((r) => r.arrayBuffer())
      .then((data) => new Promise<AudioBuffer>((ok, fail) => this.ctx!.decodeAudioData(data, ok, fail)))
      .then((b) => {
        this.buffer = b;
      });
    return this.loading;
  }

  /** position inside the loop, in seconds */
  get time() {
    if (this.el) return this.el.currentTime;
    if (!this.ctx || !this.playing) return 0;
    return fold(this.ctx.currentTime - this.t0);
  }

  /** start at `at()` seconds into the loop (read at the moment sound begins) and fade up;
      rejects when the browser holds sound */
  async start(at: () => number, volume = 0.6, fadeMs = 1400) {
    if (this.el) {
      const offset = at();
      this.el.currentTime = offset;
      await this.el.play();
      this.playing = true;
      this.emit();
      this.fade(volume, fadeMs);
      return;
    }
    const ctx = this.ctx!;
    /* resume() can stay pending, rather than fail, when the browser wants a tap first */
    await Promise.race([ctx.resume(), new Promise((r) => setTimeout(r, 350))]);
    if (ctx.state !== 'running') throw new Error('held');
    await this.load();
    this.halt();
    const s = ctx.createBufferSource();
    s.buffer = this.buffer;
    s.loop = true;
    s.loopStart = LOOP_START;
    s.loopEnd = Math.min(LOOP_END, this.buffer!.duration);
    s.connect(this.gain!);
    const when = ctx.currentTime + 0.03;
    const off = fold(at() + 0.03);
    s.start(when, off);
    this.t0 = when - off;
    this.source = s;
    this.playing = true;
    this.emit();
    this.fade(volume, fadeMs);
  }

  /** smooth volume change; `done` runs when it ends */
  fade(target: number, ms: number, done?: () => void) {
    window.clearTimeout(this.fadeTimer);
    if (this.el) {
      const el = this.el;
      const from = el.volume;
      const t = performance.now();
      const step = () => {
        const k = Math.min(1, (performance.now() - t) / ms);
        el.volume = from + (target - from) * k;
        if (k < 1) this.fadeTimer = window.setTimeout(step, 16);
        else done?.();
      };
      step();
      return;
    }
    const g = this.gain!.gain;
    const now = this.ctx!.currentTime;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(target, now + ms / 1000);
    if (done) this.fadeTimer = window.setTimeout(done, ms + 20);
  }

  private halt() {
    if (this.source) {
      try {
        this.source.stop();
      } catch {
        /* already stopped */
      }
      this.source.disconnect();
      this.source = null;
    }
  }

  /** fade out and stop */
  stop(ms = 500) {
    this.playing = false;
    this.emit();
    this.fade(0, ms, () => {
      if (this.el) this.el.pause();
      else this.halt();
    });
  }
}
