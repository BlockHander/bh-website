// The figure: one scene per idea, spread along +x. Most scenes replay a program as Python ran it (../py.js): its lines
// at the left with the line that ran lit red, the frame of names, and the console. Two draw the control flow itself:
// the if / elif / else ladder that each score falls down until a condition is true, and range's hops along the integers.
// Color code: red is what the line just changed, the rung that is true and the grade it gives, the numbers range
// produces; blue what was just printed, the hops, and the start of a range.
import * as THREE from 'three';
import { part, box, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { memory, pyLabels, mover, grow } from '../py.js';
import * as M from './model.js';

export const ST = { digits: 0, bools: 30, ladder: 60, doubling: 90, ranges: 120, accum: 150, nested: 180, jump: 210 };

const mark = (cls, html, at) => ({ cls, html, at });
const live = (cls, at, text) => ({ cls, html: '', at, text });
const minus = s => String(s).replace(/^-/, '−');
const tv = V(), ta = V(), tb = V();
const arcGeo = (a, b, h, r = 0.03) => new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, V((a.x + b.x) / 2, a.y + h * 2, a.z), b), 24, r, 6);
const arcPt = (out, a, b, t, h) => out.lerpVectors(a, b, t).add(tv.set(0, Math.sin(Math.PI * t) * h, 0));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const red = shadeMat('red'), blue = shadeMat('blue'), paper = shadeMat('paper'), base = shadeMat('base');
  const mem = (key, o = {}) => memory(E, root, labels, ups, { key, X: ST[key], trace: M.T[key], U: s => M.U(s, key), shown: M.shown,
    code: [-5, 3.6], frames: [-0.6, 3.7], heap: [2.7, 3.7], console: [-5, -0.6, 5.6, 2.4], ...o });

  mem('digits', { console: [-5, 0.2, 4.2, 1.3] });
  mem('bools', { console: [-5, 0.6, 6.4, 2.9] });

  // ---------- 2.2 the ladder: a score falls past each false condition and stops at the first true one ----------
  {
    const X = ST.ladder, DX = X + 1.3, GX = X + 3.9, ys = [2.7, 1.15, -0.4, -1.95];
    let at = M.ladderAt(0);
    // the listing, its first line showing the score this pass grades; the test being made is lit, then the block that runs
    const TEST = [1, 3, 5, 7], BLOCK = [2, 4, 6, 8];
    labels.push(...pyLabels(M.T.grade.code, [X - 5, 3.6], { hide: i => i === 0, now: () => at.show > 0.5 ? (at.out > 0.5 ? BLOCK[at.r] : at.drop > 0 ? TEST[Math.min(Math.floor(at.drop), at.r)] : -1) : -1 }),
      live('code', () => V(X - 5, 3.6, 0.05), () => `score = <span class="r">${at.s}</span>`));
    const g = asm('rungs', root, { title: "As condições", sub: "testadas em ordem, de cima para baixo" });
    const rungs = ys.map((y, i) => i < M.CUTS.length
      ? part(g, box(0.95, 0.95, 0.3, 0.05), { pal: 'paper', name: `score >= ${M.CUTS[i][0]}`, pos: [DX, y, 0], rot: [0, 0, Math.PI / 4] })
      : part(g, box(1.2, 0.6, 0.3, 0.05), { pal: 'base', name: "else: nenhuma delas foi verdadeira", pos: [DX, y, 0] }));
    const rm = rungs.map(() => null);
    labels.push(...ys.map((y, i) => mark('code', i < M.CUTS.length ? `score >= ${M.CUTS[i][0]}` : 'else', () => V(DX - 2.75, y, 0))));
    const lg = asm('links', root, { title: "Os caminhos", sub: "não: passa ao próximo teste; sim: o seu bloco, e depois a saída" });
    for (let i = 0; i < ys.length - 1; i++) setArrow(arrow(lg, 'ink', { r: 0.025, head: 0.18, headR: 0.09, name: "não" }), V(DX, ys[i] - 0.72, 0), V(0, ys[i + 1] - ys[i] + 1.1, 0));
    ys.forEach((y, i) => setArrow(arrow(lg, 'ink', { r: 0.025, head: 0.18, headR: 0.09, name: "sim" }), V(DX + 0.72, y, 0), V(GX - DX - 1.3, 0, 0)));
    labels.push(...ys.slice(0, -1).map(y => mark('mark', 'no', () => V(DX + 0.32, y - 0.95, 0))), ...ys.slice(0, -1).map(y => mark('mark', 'yes', () => V(DX + 1.25, y + 0.25, 0))));
    const og = asm('grades', root, { title: "Os blocos", sub: "exatamente um deles é executado" });
    const outs = ys.map((y, i) => part(og, box(0.95, 0.7, 0.3, 0.05), { pal: 'paper', name: `grade = "${i < M.CUTS.length ? M.CUTS[i][1] : M.OTHER}"`, pos: [GX, y, 0] }));
    const om = outs.map(() => paper);
    labels.push(...ys.map((y, i) => mark('val', `"${i < M.CUTS.length ? M.CUTS[i][1] : M.OTHER}"`, () => V(GX, y, 0.2))));
    const tk = mover(asm('score', root, { title: "A nota", sub: "descendo até a primeira condição verdadeira" }), box(0.9, 0.55, 0.3, 0.05), { pal: 'red', tone: 'hi', name: "A nota sendo avaliada" });
    labels.push(live('val', () => tk.visible ? V(tk.position.x, tk.position.y, 0.6) : null, () => `<span style="color:var(--paper)">${at.s}</span>`),
      live("val em vermelho", () => at.show > 0.5 && at.out > 0.5 ? V(GX + 1.5, ys[at.r], 0) : null, () => `→ ${at.g}`));
    ups.push(s => {
      at = M.ladderAt(M.U(s, 'ladder'));
      const { drop, r, out, show } = at, k = Math.min(Math.floor(drop), r), f = drop - k;
      tk.visible = show > 0.5 && drop > 0.001;
      // from above the top rung down to each, then right into the grade
      const y0 = k === 0 ? ys[0] + 1.3 : ys[k - 1], y1 = ys[k];
      if (out > 0) tk.position.set(DX + (GX - DX) * out, ys[r], 0.5);
      else tk.position.set(DX, k === r && f > 0.98 ? ys[r] : y0 + (y1 - y0) * M.ss(0, 1, drop >= r ? 1 : f), 0.5);
      rungs.forEach((m, i) => { const w = show > 0.5 && i === r && drop >= r ? red : paper; if (w !== rm[i]) m.material = rm[i] = i === ys.length - 1 && w === paper ? base : w; });
      outs.forEach((m, i) => { const w = show > 0.5 && i === r && out > 0.5 ? red : paper; if (w !== om[i]) m.material = om[i] = w; });
    });
  }

  mem('doubling', { console: [-5, 0.6, 4.2, 1.3] });

  // ---------- 2.4 range: hops from start by step, stopping before stop ----------
  {
    const X = ST.ranges, TW = 0.68, Y = -1.2, N = 13, tx = v => X - (N - 1) * TW / 2 + 0.4 + v * TW;
    let at = M.rangeAt(0);
    labels.push(...pyLabels(M.T.ranges.code, [X - 5, 3.6], { now: () => at.show > 0.5 ? at.i : -1 }));
    const g = asm('ints', root, { title: "Os inteiros de 0 a 12", sub: "ao longo dos quais range conta" });
    const tiles = Array.from({ length: N }, (_, v) => part(g, box(0.6, 0.6, 0.3, 0.05), { pal: 'paper', name: `${v}`, pos: [tx(v), Y, 0] }));
    const tm = tiles.map(() => paper);
    labels.push(...tiles.map((_, v) => mark('val', String(v), () => V(tx(v), Y, 0.2))));
    const hg = asm('steps', root, { title: "Os degraus", sub: "start, start + step, …" });
    const hops = M.RANGES.map(R => R.vals.slice(1).map((v, i) => { const m = part(hg, arcGeo(V(tx(R.vals[i]), Y + 0.32, 0), V(tx(v), Y + 0.32, 0), 0.45), { pal: 'blue', tone: 'hi', name: `step ${R.step}` }); m.userData.home = null; return m; }));
    const stopG = asm('stop', root, { title: "stop", sub: "nunca incluído" });
    const ring = mover(stopG, new THREE.TorusGeometry(0.42, 0.04, 8, 32), { pal: 'red', tone: 'hi', name: "O valor de stop" });
    const strike = mover(stopG, box(0.9, 0.06, 0.06, 0.02), { pal: 'red', tone: 'hi', name: "Não incluído", rot: [0, 0, -0.7] });
    labels.push(live("val em vermelho", () => at.show > 0.5 && at.hops > 0.3 ? V(X + 0.4, 1.0, 0) : null, () => `list(${at.R.call}) → [${at.R.vals.slice(0, Math.ceil(at.hops)).join(', ')}${at.hops >= at.R.vals.length - 0.01 ? ']' : ', …'}`),
      live('mark', () => at.show > 0.5 ? V(tx(at.R.start), Y + 1.3, 0) : null, () => 'start'),
      live('mark', () => at.show > 0.5 && at.stop > 0.5 ? V(tx(at.R.stop), Y - 0.85, 0) : null, () => "stop: não incluído"));
    ups.push(s => {
      at = M.rangeAt(M.U(s, 'ranges'));
      const { i, R, hops: h, stop, show } = at;
      hops.forEach((hs, j) => hs.forEach((m, k) => { m.visible = j === i && show > 0.5 && h >= k + 2; }));
      tiles.forEach((t, v) => { const n = R.vals.indexOf(v), w = show > 0.5 && n >= 0 && h >= n + 1 ? red : show > 0.5 && v === R.start ? blue : paper; if (w !== tm[v]) t.material = tm[v] = w; t.position.y = Y + (w === red ? 0.12 : 0); });
      ring.position.set(tx(R.stop), Y, 0.2); grow(ring, show > 0.5 ? stop : 0);
      strike.position.set(tx(R.stop), Y, 0.3); grow(strike, show > 0.5 ? stop : 0);
    });
  }

  mem('accum', { console: [-5, 0.3, 4.2, 1.3] });
  mem('nested', { console: [-5, 0.8, 4.2, 2.3] });
  mem('jump', { console: [-5, -0.4, 4.2, 1.3] });

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
