import gsap from 'gsap';
import { CONFIG } from '../config';

/* Built-in fallback: a gentle music-box lullaby in D major (D – A – Bm – G), composed live with
   the Web Audio API — soft pad, harp-like arpeggio, a bell melody and a warm reverb.
   Only used when CONFIG.music is empty. */
const MusicBox = (() => {
  let ctx, master, dry, rev, timer = null, playing = false, nextBar = 0, bar = 0, stopT = null;
  const beat = 60 / 66, barLen = beat * 4;
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const CH = [[50, 57, 62, 66], [45, 52, 57, 61], [47, 54, 59, 62], [43, 50, 55, 59]];
  const M1 = [[[78, 2], [76, 1], [74, 1]], [[76, 3], [73, 1]], [[74, 2], [71, 1], [74, 1]], [[74, 2], [71, 2]]];
  const M2 = [[[81, 1.5], [78, 0.5], [81, 1], [83, 1]], [[81, 2], [76, 2]], [[78, 1], [76, 1], [74, 1], [78, 1]], [[76, 3], [0, 1]]];
  const M3 = [[[74, 1], [78, 1], [81, 2]], [[76, 2], [73, 2]], [[78, 2], [74, 2]], [[71, 3], [0, 1]]];
  const FORM = [null, M1, M2, M1, M3, null, M2, M1];
  function impulse(sec) {
    const r = ctx.sampleRate, len = Math.floor(r * sec), b = ctx.createBuffer(2, len, r);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8); }
    return b;
  }
  function init() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3;
    master.connect(comp); comp.connect(ctx.destination);
    dry = ctx.createGain(); dry.gain.value = 0.75; dry.connect(master);
    rev = ctx.createConvolver(); rev.buffer = impulse(3.8);
    const wet = ctx.createGain(); wet.gain.value = 0.5; rev.connect(wet); wet.connect(master);
  }
  const route = n => { n.connect(dry); n.connect(rev); };
  function bell(m, t, vel, dur) {
    const f = mtof(m), g = ctx.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    [[1, 1], [2, 0.22], [3.01, 0.06]].forEach(([k, a]) => {
      const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'sine'; o.frequency.value = f * k; og.gain.value = a;
      o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 0.05);
    });
    route(g);
  }
  function pad(m, t, len) {
    const g = ctx.createGain(), lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.018, t + 1.3); g.gain.setTargetAtTime(0, t + len, 0.7);
    [-6, 6].forEach(dt => { const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = mtof(m); o.detune.value = dt; o.connect(lp); o.start(t); o.stop(t + len + 4); });
    lp.connect(g); route(g);
  }
  function bass(m, t, len) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = mtof(m - 12);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.075, t + 0.08); g.gain.exponentialRampToValueAtTime(0.001, t + len * 1.1);
    o.connect(g); g.connect(dry); o.start(t); o.stop(t + len * 1.2);
  }
  function scheduleBar(b, t) {
    const ch = CH[b % 4], phrase = FORM[Math.floor(b / 4) % FORM.length];
    ch.forEach(m => pad(m, t, barLen));
    bass(ch[0], t, barLen);
    [0, 1, 2, 3, 2, 1, 2, 3].forEach((k, i) => {
      const h = (Math.random() - 0.5) * 0.018;
      bell(ch[k] + 12, t + (i * beat) / 2 + h, (i === 0 ? 0.05 : 0.034) * (0.85 + Math.random() * 0.3), 1.9);
    });
    if (phrase) {
      let pos = 0;
      phrase[b % 4].forEach(([m, d]) => { if (m && d) bell(m, t + pos * beat, 0.095, Math.max(2.2, d * beat * 1.7)); pos += d; });
    }
  }
  function tick() { while (nextBar < ctx.currentTime + 0.7) { scheduleBar(bar++, nextBar); nextBar += barLen; } }
  return {
    start() {
      if (!ctx) init();
      clearTimeout(stopT); ctx.resume();
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now); master.gain.setValueAtTime(master.gain.value, now); master.gain.linearRampToValueAtTime(0.6, now + 3);
      if (playing) return; playing = true;
      nextBar = Math.max(nextBar, now + 0.15); tick(); timer = setInterval(tick, 200);
    },
    stop() {
      if (!ctx || !playing) return; playing = false;
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now); master.gain.setValueAtTime(master.gain.value, now); master.gain.linearRampToValueAtTime(0, now + 1.2);
      stopT = setTimeout(() => { clearInterval(timer); ctx.suspend(); nextBar = 0; }, 1300);
    },
  };
})();

/* Background music controller. `onChange(on)` reports the on/off state to the UI. */
export function createMusic(onChange) {
  const audio = CONFIG.music ? new Audio() : null;
  if (audio) { audio.loop = true; audio.preload = 'none'; audio.src = CONFIG.music; }
  let on = false, resumeOnShow = false;
  const ui = v => { on = v; onChange(v); };

  function set(v) {
    if (audio) {
      gsap.killTweensOf(audio);
      if (v) { audio.volume = 0; audio.play().catch(() => ui(false)); gsap.to(audio, { volume: 0.7, duration: 3 }); }
      else gsap.to(audio, { volume: 0, duration: 1, onComplete: () => audio.pause() });
    } else if (v) MusicBox.start();
    else MusicBox.stop();
    ui(v);
  }
  // pause while the tab/app is in the background, resume on return
  const onVis = () => {
    if (document.hidden && on) { resumeOnShow = true; set(false); }
    else if (!document.hidden && resumeOnShow) { resumeOnShow = false; set(true); }
  };
  document.addEventListener('visibilitychange', onVis);

  return {
    set,
    toggle: () => set(!on),
    // start buffering only after the page itself has loaded, so it never slows the first view
    preload: () => { if (audio && audio.paused && !on) { audio.preload = 'auto'; audio.load(); } },
    dispose() {
      document.removeEventListener('visibilitychange', onVis);
      if (audio) audio.pause(); else MusicBox.stop();
    },
  };
}
