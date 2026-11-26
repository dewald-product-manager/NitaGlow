/**
 * The score for "What is next": a short piece generated live in the browser, so nothing is downloaded. It follows the
 * landscape. Over the dry pan it is wind, a low drone and a few sparse notes in D minor; as the water returns, rain,
 * warmer pads and a walking bass come in; at the oasis it opens to D major, with a marimba line, light percussion and
 * the full pad. `set(p)` moves it along that arc (0 = drought, 1 = abundance). Off until the visitor turns it on.
 */
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

const BPM = 84;
const EIGHTH = 60 / BPM / 2;
/* one chord per bar; each era has its own four-bar progression (MIDI notes, root first) */
const DRY = [[50, 57, 62, 65], [46, 53, 62, 65], [48, 55, 60, 64], [45, 52, 61, 64]];   // Dm  Bb  C  A
const RAIN = [[46, 53, 58, 62], [41, 53, 57, 60], [48, 55, 60, 64], [50, 57, 62, 65]];  // Bb  F  C  Dm
const LUSH = [[50, 57, 62, 66], [43, 55, 59, 62], [47, 54, 59, 62], [45, 57, 61, 64]];  // D  G  Bm  A

export class Score {
  private ctx: AudioContext | null = null;
  private out!: GainNode;
  private bus!: GainNode;
  private verb!: GainNode;
  private wind!: GainNode;
  private windF!: BiquadFilterNode;
  private rain!: GainNode;
  private padF!: BiquadFilterNode;
  private pad!: GainNode;
  private drone!: GainNode;
  private noise!: AudioBuffer;
  private timer = 0;
  private next = 0;
  private step = 0;
  private p = 0;
  private padVoices: OscillatorNode[] = [];
  on = false;

  private build() {
    const AC = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return false;
    const ctx = new AC();
    this.ctx = ctx;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.02; comp.release.value = 0.3;
    this.out = ctx.createGain(); this.out.gain.value = 0;
    this.out.connect(comp).connect(ctx.destination);
    this.bus = ctx.createGain(); this.bus.connect(this.out);
    /* a generated hall: decaying stereo noise as the impulse */
    const len = Math.floor(ctx.sampleRate * 3.2);
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    const conv = ctx.createConvolver(); conv.buffer = ir;
    this.verb = ctx.createGain(); this.verb.gain.value = 0.42;
    this.verb.connect(conv).connect(this.out);
    this.bus.connect(this.verb);

    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const nd = this.noise.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    const loopNoise = () => { const s = ctx.createBufferSource(); s.buffer = this.noise; s.loop = true; s.start(); return s; };

    /* wind over the pan: band-passed noise whose centre drifts */
    this.windF = ctx.createBiquadFilter(); this.windF.type = 'bandpass'; this.windF.frequency.value = 520; this.windF.Q.value = 0.9;
    this.wind = ctx.createGain(); this.wind.gain.value = 0;
    loopNoise().connect(this.windF).connect(this.wind).connect(this.bus);
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
    const lfoAmt = ctx.createGain(); lfoAmt.gain.value = 260;
    lfo.connect(lfoAmt).connect(this.windF.frequency); lfo.start();

    /* rain: high, soft hiss */
    const rf = ctx.createBiquadFilter(); rf.type = 'highpass'; rf.frequency.value = 2400;
    const rl = ctx.createBiquadFilter(); rl.type = 'lowpass'; rl.frequency.value = 9000;
    this.rain = ctx.createGain(); this.rain.gain.value = 0;
    loopNoise().connect(rf).connect(rl).connect(this.rain).connect(this.bus);

    /* a low drone on D and A */
    this.drone = ctx.createGain(); this.drone.gain.value = 0;
    const df = ctx.createBiquadFilter(); df.type = 'lowpass'; df.frequency.value = 380;
    this.drone.connect(df).connect(this.bus);
    [38, 45, 50].forEach((m, i) => { const o = ctx.createOscillator(); o.type = i ? 'triangle' : 'sine'; o.frequency.value = hz(m); o.detune.value = (i - 1) * 4; const g = ctx.createGain(); g.gain.value = i === 2 ? 0.35 : 0.6; o.connect(g).connect(this.drone); o.start(); });

    /* the pad: four detuned saw voices through a filter that opens as the land comes alive */
    this.padF = ctx.createBiquadFilter(); this.padF.type = 'lowpass'; this.padF.frequency.value = 500; this.padF.Q.value = 0.6;
    this.pad = ctx.createGain(); this.pad.gain.value = 0;
    this.padF.connect(this.pad).connect(this.bus);
    for (let v = 0; v < 8; v++) {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.detune.value = (v % 2 ? 7 : -7);
      const g = ctx.createGain(); g.gain.value = 0.045;
      o.connect(g).connect(this.padF); o.start();
      this.padVoices.push(o);
    }
    return true;
  }

  private chords() { return this.p < 0.36 ? DRY : this.p < 0.68 ? RAIN : LUSH; }

  /* a struck note: a sine with a bright partial that dies quickly, for the marimba and the sparse drought notes */
  private pluck(t: number, m: number, vel: number, bright = 1) {
    const ctx = this.ctx!;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0008, t + 1.6);
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = hz(m);
    const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = hz(m) * 4.01;
    const g2 = ctx.createGain(); g2.gain.setValueAtTime(vel * 0.35 * bright, t); g2.gain.exponentialRampToValueAtTime(0.0005, t + 0.18);
    o.connect(g).connect(this.bus); o2.connect(g2).connect(this.bus);
    o.start(t); o2.start(t); o.stop(t + 1.7); o2.stop(t + 0.25);
  }
  private bass(t: number, m: number, vel: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = hz(m);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + EIGHTH * 3.6);
    o.connect(f).connect(g).connect(this.bus); o.start(t); o.stop(t + EIGHTH * 4);
  }
  private kick(t: number, vel: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.22);
    const g = ctx.createGain(); g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    o.connect(g).connect(this.out); o.start(t); o.stop(t + 0.34);
  }
  private shaker(t: number, vel: number) {
    const ctx = this.ctx!;
    const s = ctx.createBufferSource(); s.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 6500;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    s.connect(f).connect(g).connect(this.bus); s.start(t, Math.random()); s.stop(t + 0.1);
  }
  private drop(t: number, vel: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(); const f0 = 1400 + Math.random() * 1600;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * 1.9, t + 0.05);
    const g = ctx.createGain(); g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.07);
    o.connect(g).connect(this.bus); o.start(t); o.stop(t + 0.08);
  }

  /** the layer levels follow the landscape; called on every change of p */
  private shape(at: number) {
    const p = this.p;
    const ramp = (prm: AudioParam, v: number) => { prm.cancelScheduledValues(at); prm.setTargetAtTime(v, at, 0.6); };
    ramp(this.wind.gain, 0.16 * (1 - smooth(0.25, 0.55, p)) + 0.03);
    ramp(this.rain.gain, 0.05 * smooth(0.22, 0.38, p) * (1 - smooth(0.62, 0.8, p)));
    ramp(this.drone.gain, 0.16 * (1 - smooth(0.7, 1, p) * 0.5));
    ramp(this.pad.gain, 0.05 + 0.2 * smooth(0.2, 0.75, p));
    ramp(this.padF.frequency, 420 + 2200 * smooth(0.15, 0.95, p));
    ramp(this.verb.gain, 0.5 - 0.16 * smooth(0.5, 1, p));
  }

  private tick = () => {
    const ctx = this.ctx!;
    while (this.next < ctx.currentTime + 0.15) {
      const t = this.next, s = this.step, p = this.p;
      const bar = Math.floor(s / 8) % 4, beat = s % 8;
      const ch = this.chords()[bar];
      if (beat === 0) {
        /* move the pad to the new chord: the eight voices take its four notes, an octave apart in pairs */
        this.padVoices.forEach((o, v) => o.frequency.setTargetAtTime(hz(ch[v % 4] + (v >= 4 ? 12 : 0)), t, 0.25));
      }
      const scale = [...ch.slice(1), ...ch.slice(1).map((m) => m + 12)];
      /* drought: a lonely note every so often; abundance: a running marimba line */
      const busy = 0.08 + 0.72 * smooth(0.55, 0.95, p);
      if (Math.random() < busy || (p < 0.3 && beat === 0 && Math.random() < 0.45)) {
        const m = scale[(s * 3 + (Math.random() < 0.3 ? 2 : 0)) % scale.length] + (p > 0.7 ? 12 : 0);
        this.pluck(t, m, 0.05 + 0.06 * smooth(0.4, 1, p), 0.6 + p);
      }
      if (p > 0.4 && (beat === 0 || (p > 0.75 && beat === 5))) this.bass(t, ch[0] - 12, 0.1 + 0.12 * smooth(0.4, 0.9, p));
      if (p > 0.72) {
        const k = smooth(0.72, 0.95, p);
        if (beat === 0 || beat === 4) this.kick(t, 0.22 * k);
        if (beat % 2 === 1) this.shaker(t, 0.025 * k);
      }
      const wet = smooth(0.22, 0.4, p) * (1 - smooth(0.6, 0.78, p));
      if (wet > 0 && Math.random() < wet * 0.9) this.drop(t + Math.random() * EIGHTH, 0.02 * wet);
      this.next += EIGHTH;
      this.step++;
    }
  };

  set(p: number) {
    const q = clamp(p, 0, 1);
    if (Math.abs(q - this.p) < 0.004) return;
    this.p = q;
    if (this.on && this.ctx) this.shape(this.ctx.currentTime);
  }

  async start() {
    if (!this.ctx && !this.build()) return false;
    const ctx = this.ctx!;
    await Promise.race([ctx.resume(), new Promise((r) => setTimeout(r, 400))]);
    if (ctx.state !== 'running') return false;
    this.on = true;
    this.next = ctx.currentTime + 0.1;
    this.shape(ctx.currentTime);
    this.out.gain.cancelScheduledValues(ctx.currentTime);
    this.out.gain.setTargetAtTime(0.7, ctx.currentTime, 0.8);
    window.clearInterval(this.timer);
    this.timer = window.setInterval(this.tick, 40);
    return true;
  }

  stop() {
    if (!this.ctx) return;
    this.on = false;
    const ctx = this.ctx;
    this.out.gain.cancelScheduledValues(ctx.currentTime);
    this.out.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
    window.setTimeout(() => { if (!this.on) { window.clearInterval(this.timer); ctx.suspend().catch(() => undefined); } }, 1400);
  }

  destroy() {
    window.clearInterval(this.timer);
    this.on = false;
    this.ctx?.close().catch(() => undefined);
    this.ctx = null;
  }
}
