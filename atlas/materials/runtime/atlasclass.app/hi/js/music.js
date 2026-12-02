// Music on a page: the notation glyphs (an SVG sprite that music/score.js's scores point at), their colours, and a small
// Web Audio synth that plays a score's notes. Any page that shows music imports this once (a chapter of AP Music Theory,
// the practice drawer, the exam). Buttons with data-play="C4q E4q G4h" play when clicked: the same tokens as score.js
// (voices joined by |||), at data-bpm, in data-timbre (piano, organ, flute, strings, clarinet, trumpet).
// ponytail: synthesized timbres (additive partials), not samples; enough to hear pitch, rhythm, quality and texture.
import { GLYPHS } from './smufl.js';

export { GLYPHS };
const DUR = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25 };
const SEMIS = [0, 2, 4, 5, 7, 9, 11], ACC = { bb: -2, b: -1, '': 0, n: 0, '#': 1, x: 2, '##': 2 };
const midiOf = n => { const m = /^([A-G])(bb|b|n|#|##|x)?(-?\d+)$/.exec(n); return 12 * (+m[3] + 1) + SEMIS['CDEFGAB'.indexOf(m[1])] + ACC[m[2] ?? '']; };

// ---------- the sprite and the colours ----------
if (typeof document !== 'undefined' && !document.getElementById('m-sprite')) {
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
  svg.id = 'm-sprite'; svg.setAttribute('aria-hidden', 'true'); svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  svg.innerHTML = `<defs>${Object.entries(GLYPHS).map(([k, g]) => `<path id="m-${k}" d="${g.d}"/>`).join('')}</defs>`;
  document.body.prepend(svg);
  const st = document.createElement('style');
  st.textContent = `svg.score { display: block; max-width: 100%; height: auto; margin: 10px 0; color: var(--strong); overflow: visible; }
    svg.score .r, svg.score use.r { fill: var(--red); color: var(--red); } svg.score path.r { stroke: var(--red); }
    svg.score .b, svg.score use.b { fill: var(--blue, #5b86d6); color: var(--blue, #5b86d6); } svg.score path.b { stroke: var(--blue, #5b86d6); }
    svg.score .sl { stroke: var(--mid); } svg.score .bl { stroke: currentColor; }
    svg.score text { fill: var(--strong); font-family: var(--serif); } svg.score text.tx { font-family: var(--sans); font-size: 1.5px; fill: var(--muted); }
    .scorebox { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; } .scorebox svg.score { margin: 10px 0; }
    button.listen { font: 500 13px var(--sans); color: var(--strong); background: var(--card, #fbfbfa); border: 1px solid var(--faint); border-radius: 999px; padding: 6px 14px 6px 30px; cursor: pointer; position: relative; margin: 6px 0; }
    button.listen::before { content: ''; position: absolute; left: 13px; top: 50%; translate: 0 -50%; border-left: 9px solid currentColor; border-block: 5.5px solid transparent; }
    button.listen.on::before { border: 0; width: 9px; height: 10px; background: currentColor; }
    button.listen:hover { border-color: var(--mid); } button.listen:focus-visible { outline: 2px solid var(--strong); outline-offset: 2px; }`;
  document.head.append(st);
}

// ---------- the synth ----------
let ctx = null, master = null;
const audio = () => {
  if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.22; master.connect(ctx.destination); }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
};
// each timbre: partial amplitudes, an attack, and whether the tone decays (struck, plucked) or holds (blown, bowed)
const TIMBRES = {
  piano: { p: [1, 0.55, 0.3, 0.18, 0.12, 0.07, 0.05, 0.03], a: 0.004, decay: 1.6 },
  organ: { p: [1, 0.8, 0.6, 0.5, 0, 0.35, 0, 0.3], a: 0.02, decay: 0 },
  flute: { p: [1, 0.18, 0.06, 0.02], a: 0.06, decay: 0 },
  clarinet: { p: [1, 0.02, 0.6, 0.02, 0.35, 0.02, 0.2, 0.01, 0.1], a: 0.03, decay: 0 },
  strings: { p: [1, 0.7, 0.5, 0.38, 0.3, 0.24, 0.19, 0.15, 0.12, 0.1], a: 0.12, decay: 0 },
  trumpet: { p: [0.7, 1, 0.9, 0.7, 0.5, 0.35, 0.25, 0.15], a: 0.03, decay: 0 },
};
const waves = {};
const wave = t => waves[t] ||= ctx.createPeriodicWave(new Float32Array([0, ...TIMBRES[t].p.map(() => 0)]), new Float32Array([0, ...TIMBRES[t].p]));
const DYN = { ppp: 0.25, pp: 0.35, p: 0.5, mp: 0.65, mf: 0.8, f: 1, ff: 1.2, fff: 1.4, sfz: 1.3, sf: 1.3, fp: 1 };
function tone(m, at, len, { timbre = 'piano', vel = 0.8 } = {}) {
  const T = TIMBRES[timbre] ?? TIMBRES.piano, o = ctx.createOscillator(), g = ctx.createGain();
  o.setPeriodicWave(wave(timbre)); o.frequency.value = 440 * 2 ** ((m - 69) / 12);
  const v = vel * 0.32, end = at + len;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + T.a);
  if (T.decay) g.gain.setTargetAtTime(0, at + T.a, T.decay / 4.5 * (1 - (m - 60) / 120));   // higher notes die sooner
  g.gain.setTargetAtTime(0, Math.max(end, at + T.a), 0.04);                                    // release
  o.connect(g).connect(master); o.start(at); o.stop(end + 0.4);
  return o;
}
// tokens → [{ m: [midi], t, d, vel }] (quarter notes); voices split on |||
export function events(src) {
  const out = [];
  for (const voice of src.split('|||')) {
    let t = 0, vel = DYN.mf;
    const toks = voice.trim().split(/\s+(?![^[]*\])/).filter(Boolean);
    toks.forEach((tok, i) => {
      if (tok === '|' || tok === '||') return;
      if (tok[0] === '{') { const d = tok.slice(1, -1); if (DYN[d]) vel = DYN[d]; return; }
      const m = /^(\[[^\]]+\]|r|[^whqes]+)([whqes])(\.)?(3)?(.*)$/.exec(tok);
      if (!m) return;
      const d = DUR[m[2]] * (m[3] ? 1.5 : 1) * (m[4] ? 2 / 3 : 1), marks = m[5];
      if (m[1] !== 'r') {
        const ns = m[1][0] === '[' ? m[1].slice(1, -1).trim().split(/\s+/) : [m[1]];
        const prev = out.at(-1);
        if (prev?.tie && prev.voice === voice && prev.t + prev.d === t) prev.d += d;   // a tie: hold the note on
        else out.push({ m: ns.map(midiOf), t, d: marks.includes("'") ? d * 0.45 : d, vel: vel * (marks.includes('>') || marks.includes('^') ? 1.3 : 1), voice });
        out.at(-1).tie = marks.includes('_');
        if (marks.includes('^')) t += d * 0.6;   // a fermata holds a little longer
      }
      t += d;
    });
  }
  return out;
}
let playing = null;
// play tokens now; returns the length in seconds. Calling again stops what was playing.
export function play(src, { bpm = 80, timbre = 'piano', onEnd } = {}) {
  audio(); stop();
  const spb = 60 / bpm, t0 = ctx.currentTime + 0.06, oscs = [];
  let len = 0;
  for (const e of events(src)) for (const m of e.m) { oscs.push(tone(m, t0 + e.t * spb, e.d * spb * 0.97, { timbre, vel: e.vel })); len = Math.max(len, (e.t + e.d) * spb); }
  const timer = setTimeout(() => { playing = null; onEnd?.(); }, (len + 0.3) * 1000);
  playing = { oscs, timer, onEnd };
  return len;
}
export function stop() {
  if (!playing) return;
  clearTimeout(playing.timer);
  for (const o of playing.oscs) try { o.stop(); } catch {}
  const f = playing.onEnd; playing = null; f?.();
}

// ---------- buttons ----------
if (typeof document !== 'undefined' && !window.__musicButtons) {
  window.__musicButtons = true;
  document.addEventListener('click', e => {
    const b = e.target.closest('button[data-play]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    if (b.classList.contains('on')) { stop(); return; }
    document.querySelectorAll('button.listen.on').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    play(b.dataset.play, { bpm: +b.dataset.bpm || 80, timbre: b.dataset.timbre, onEnd: () => b.classList.remove('on') });
  }, true);
}
