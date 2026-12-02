// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// An argument is a paper building on the ground of the prompt: the thesis is its roof, each claim a column, each
// column on a footing of evidence, and commentary the shaft that joins a footing to its claim. Colour code: red is
// what the page is about (the thesis, a hollow footing, the commentary, the band being read, the row being scored);
// blue the second thing (a counterargument's push, a tension, the wider significance, rows already scored).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { building: 0, prompt: 34, terms: 64, roofs: 94, sources: 124, footing: 156, plan: 186, column: 218, trim: 246, bands: 278, context: 316, essay: 350, score: 380 };

const TAU = 2 * Math.PI, { smooth } = M;
const T1 = V(), T2 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;

// a block moved and sized every frame
const unitBox = new THREE.BoxGeometry(1, 1, 1), unitCyl = new THREE.CylinderGeometry(1, 1, 1, 28);
function block(parent, pal, name, { opacity = 1, tone = 'mid', geo = unitBox, fade = false } = {}) {
  const m = part(parent, geo, { pal, tone, name, mat: fade ? fader(pal) : opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, opacity } = {}) =>
  part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
// a material that fades: its own clone, so fading one thing fades nothing else
function fader(pal, o = 1) { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; }
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
// a triangular gable, w wide and h high, d deep, its base on y = 0
function gableGeo(w, h, d) {
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
}
// a roof: a lintel and a gable, in its own group so it can be moved, tilted and faded as one; its base at the group's y = 0
function roof(parent, { w, d = 2.6, t = 0.55, h = 1.6, pal = 'red', name = 'The thesis', fade = false, ex = [0, 0, 0] }) {
  const g = new THREE.Group(); parent.add(g);
  const mats = fade ? [fader(pal), fader(pal)] : [undefined, undefined];
  part(g, box(w, t, d, 0.05), { pal, name, pos: [0, t / 2, 0], mat: mats[0], ex });
  part(g, gableGeo(w + 0.4, h, d), { pal, name, pos: [0, t, 0], mat: mats[1], ex });
  g.fade = o => { if (fade) g.children.forEach(m => { m.material.uniforms.uOpacity.value = o; }); g.visible = o > 0.01; };
  return g;
}
// a hollow footing: four thin walls, open at the top; each wall in a hinge group on its bottom outer edge, so it can
// splay outward when the footing cracks (hinge.rotation set by the caller)
function hollow(parent, x, z, w, h, pal, name, t = 0.12) {
  const hinges = [[0, w / 2, 'z', 1], [0, -w / 2, 'z', -1], [w / 2, 0, 'x', 1], [-w / 2, 0, 'x', -1]].map(([dx, dz, ax, s]) => {
    const g = new THREE.Group(); g.position.set(x + dx, 0, z + dz); parent.add(g);
    const along = ax === 'z' ? [w, h, t] : [t, h, w - 2 * t], inset = -s * t / 2;
    part(g, box(...along, 0.02), { pal, name, pos: ax === 'z' ? [0, h / 2, inset] : [inset, h / 2, 0] });
    g.userData.hinge = { ax, s }; return g;
  });
  hinges.crack = c => hinges.forEach(g => { const { ax, s } = g.userData.hinge; if (ax === 'z') g.rotation.x = s * 0.55 * c; else g.rotation.z = -s * 0.55 * c; });
  return hinges;
}
// a plain column on a footing, standing still: footing, shaft and capital, from y = 0
function column(foot, shaft, x, z, { fw = 1.6, fh = 0.6, r = 0.34, h = 3.2, cw = 1.1, hollowFoot = false, n = 1 } = {}) {
  if (foot) { if (hollowFoot) hollow(foot, x, z, fw, fh, 'paper', `Evidence for claim ${n}`); else slab(foot, fw, fh, fw, [x, fh / 2, z], { name: `Evidence for claim ${n}`, ex: [0, -0.3, 0.9] }); }
  part(shaft, cyl(r, h, 24), { name: `Claim ${n}`, pos: [x, fh + h / 2, z], ex: [0, 0, 0.9] });
  slab(shaft, cw, 0.3, cw, [x, fh + h + 0.15, z], { name: `Claim ${n}`, ex: [0, 0.2, 0.9] });
  return fh + h + 0.3;   // the capital's top
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener and the counterargument: the whole building; wind pushes, a buttress answers ----------
  {
    const X = ST.building, CX = [-4, 0, 4], P = 5.6;
    const gr = asm('ground', root, { title: 'The prompt', sub: 'the ground the argument is built on' });
    slab(gr, 19, 0.4, 7, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: 'The prompt’s subject' });
    // the building tips over its right edge, so it hangs from a pivot there
    const pivot = new THREE.Group(); pivot.position.set(X + P, 0, 0); root.add(pivot);
    const inner = new THREE.Group(); inner.position.set(-P, 0, 0); pivot.add(inner);
    const ev = asm('evidence', inner, { title: 'Evidence', sub: 'specific: names, dates, details, moments' });
    const cl = asm('claims', inner, { title: 'Claims', sub: 'one per body paragraph, each a reason the thesis holds' });
    CX.forEach((x, i) => {
      slab(ev, 1.9, 0.7, 1.9, [x, 0.35, 0], { name: `Evidence for claim ${i + 1}`, ex: [0, -0.4, 1.2] });
      part(cl, cyl(0.42, 4.2, 28), { name: `Claim ${i + 1}`, pos: [x, 2.8, 0], ex: [0, 0, 1.2] });
      slab(cl, 1.3, 0.35, 1.3, [x, 5.07, 0], { name: `Claim ${i + 1}`, ex: [0, 0.3, 1.2] });
    });
    const th = asm('thesis', inner, { title: 'The thesis', sub: 'a defensible position, held up by the claims' });
    roof(th, { w: 11, d: 2.8, t: 0.6, h: 1.9, ex: [0, 1.2, 0] }).position.set(0, 5.25, 0);
    const ca = asm('counter', root, { title: 'A counterargument', sub: 'the strongest case against the thesis' });
    const wind = [2.4, 4.2, 6.0].map(() => arrow(ca, 'blue', { r: 0.09, head: 0.55, headR: 0.26, name: 'A counterargument' }));
    const rb = asm('rebuttal', root, { title: 'The rebuttal', sub: 'concede what is true, then answer the rest' });
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(2.6, 0); sh.lineTo(2.6, 5.4); sh.closePath();
    const but = part(rb, new THREE.ExtrudeGeometry(sh, { depth: 1.8, bevelEnabled: false }).translate(-2.6, 0, -0.9), { name: 'The rebuttal', mat: fader('paper') }); but.userData.home = null;
    // arrow lengths from x = X − 12: to the building (L0), and to the buttress's face once it is in (L1)
    const L0 = [7.2, 7.2, 6.2], L1 = [4.9, 5.8, 6.2];
    let w = M.windU(0);
    labels.push(mark('thesis', () => V(X, 8.6, 0), 'vec red'),
      ...CX.map(x => mark('claim', () => V(X + x, 3.2, 1.4))), ...CX.map(x => mark('evidence', () => V(X + x, -0.8, 2.4), 'tick')),
      mark('the prompt', () => V(X + 9.2, -0.2, 3.6), 'tick'),
      live(() => w.blow > 0.3 ? V(X - 10.4, 7.6, 0) : null, () => 'counterargument', 'vec blue'),
      live(() => w.brace > 0.5 ? V(but.position.x - 1.6, 6.3, 0) : null, () => 'rebuttal', 'vec'));
    ups.push(s => {
      const u = M.U(s, 'building'); w = M.windU(u);
      pivot.rotation.z = -0.055 * w.lean;
      wind.forEach((a, i) => setArrow(a, V(X - 12, 2.4 + 1.8 * i, 0.3), V(w.blow * (lerp(L0[i], L1[i], w.brace) + 0.3 * Math.sin(TAU * (3 * u + i / 3))), 0, 0), w.blow));
      but.position.set(X - 5.5 - 7 * (1 - w.brace), 0, 0); setFade(but, w.brace);
    });
  }

  // ---------- 3.1 the prompt: an introduction that changes, one sentence that does not, and the subject in its slot ----------
  {
    const X = ST.prompt, n = M.PROMPTS.length;
    const sh = asm('sheet', root, { title: 'The prompt', sub: 'about a paragraph: an introduction, then one task sentence' });
    slab(sh, 14, 9.2, 0.25, [X, 4.6, -0.5], { pal: 'board', tone: 'lo', name: 'The prompt' });
    const it = asm('pintro', root, { title: 'The introduction', sub: 'a quotation, a concept, or background on an issue: it changes' });
    let seed = 1854; const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const LEN = M.PROMPTS.map(() => Array.from({ length: 5 }, (_, i) => i === 4 ? 3 + 4 * rand() : 8 + 4 * rand()));
    const bars = LEN[0].map(() => block(it, 'dark', 'The introduction'));
    const st = asm('stable', root, { title: 'The stable wording', sub: '“Write an essay that argues your position on …”, the same every year' });
    slab(st, 12.4, 0.9, 0.4, [X, 3.3, -0.1], { name: 'The stable wording' });
    const sl = asm('slot', root, { title: 'The specific subject', sub: 'the part in brackets: what your position is about' });
    slab(sl, 12.4, 1.0, 0.2, [X, 1.7, -0.3], { pal: 'base', tone: 'lo', name: 'The specific subject' });
    const tile = block(sl, 'red', 'The specific subject');
    let at = { k: 0, u: 0 };
    labels.push(mark(M.STABLE, () => V(X, 3.3, 0.4)), live(() => V(tile.position.x, 0.6, 0.3), () => M.PROMPTS[at.k].subject, 'vec red'),
      live(() => V(X - 6.2, 8.5, 0), () => `introduction: ${M.PROMPTS[at.k].kind}`, 'board'),
      mark('stable', () => V(X - 6.6, 3.3, 0), 'tick'), mark('subject', () => V(X - 6.6, 1.7, 0), 'tick'));
    ups.push(s => {
      at = M.turn(s, 'prompt', n);
      const u = at.u, g = smooth(0, 0.12, u), prev = LEN[(at.k + n - 1) % n], cur = LEN[at.k];
      bars.forEach((b, i) => { const L = lerp(prev[i], cur[i], g), y = 7.6 - 0.75 * i; place(b, X - 6.2, X - 6.2 + L, y - 0.13, y + 0.13, -0.36, -0.28); });
      const x = X + 16 * (1 - smooth(0.06, 0.3, u)) + 16 * smooth(0.86, 1, u);
      place(tile, x - 5.9, x + 5.9, 1.3, 2.1, -0.25, 0.15); tile.visible = u > 0.06 && u < 0.99;
    });
  }

  // ---------- 3.2 reading the prompt: the subject's key terms lift and open into the questions they raise ----------
  {
    const X = ST.terms, W = M.WORDS.map(t => 0.42 * t.length + 0.9), gap = 0.35, tot = W.reduce((a, b) => a + b) + gap * (W.length - 1);
    const xs = W.map((w, i) => X - tot / 2 + W.slice(0, i).reduce((a, b) => a + b + gap, 0) + w / 2);
    slab(root, tot + 3, 0.3, 4, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: 'The prompt' });
    const sj = asm('subject', root, { title: 'The subject', sub: 'the bracketed part of the prompt, word by word' });
    const tm = asm('terms', root, { title: 'Its key terms', sub: 'the words your position has to define' });
    const qs = asm('questions', root, { title: 'The questions they raise', sub: 'where a position, and its limits, come from' });
    const words = M.WORDS.map((t, i) => {
      const key = t in M.OPEN, m = key ? block(tm, 'red', `Key term: ${t}`) : slab(sj, W[i], 1, 1.2, [xs[i], 0.5, 0], { name: `The subject: ${t}` });
      const sub = key ? M.OPEN[t].map(q => ({ q, m: block(qs, 'paper', `A question: ${q}`) })) : [];
      return { t, i, key, m, sub };
    });
    let p = M.termsU(0);
    const yOf = () => lerp(0.5, 3.2, p.lift * (1 - p.shut));
    labels.push(...words.map(w => live(() => V(xs[w.i], w.key ? yOf() : 0.5, 0.75), () => w.t, w.key ? 'board' : 'mark')),
      ...words.filter(w => w.key).flatMap(w => w.sub.map((s, j) => live(() => p.open * (1 - p.shut) > 0.6 ? V(xs[w.i] + (j ? 1.5 : -1.5), 6.15, 0.55) : null, () => s.q, 'mark'))));
    ups.push(s => {
      p = M.termsU(M.U(s, 'terms'));
      const y = yOf(), o = p.open * (1 - p.shut);
      words.filter(w => w.key).forEach(w => {
        place(w.m, xs[w.i] - W[w.i] / 2, xs[w.i] + W[w.i] / 2, y - 0.5, y + 0.5, -0.6, 0.6);
        w.sub.forEach((s2, j) => { const x = lerp(xs[w.i], xs[w.i] + (j ? 1.5 : -1.5), o), yy = lerp(y, 6.1, o), sc = Math.max(o, 0.02);
          place(s2.m, x - 1.35 * sc, x + 1.35 * sc, yy - 0.42 * sc, yy + 0.42 * sc, -0.4, 0.4); s2.m.visible = o > 0.02; });
      });
    });
  }

  // ---------- 3.3 Row A: four candidate theses dropped on the columns; only a defensible position stays up ----------
  {
    const X = ST.roofs, CX = [-3, 0, 3];
    slab(root, 13, 0.3, 6.4, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: 'The prompt’s subject' });
    const cl = asm('claimsA', root, { title: 'Claims and evidence', sub: 'ready to carry a thesis, if there is one to carry' });
    let top = 0; CX.forEach((x, i) => { top = column(cl, cl, X + x, 0, { n: i + 1 }); });
    const cd = asm('candidate', root, { title: 'The thesis', sub: 'four tries at Row A; one earns the point' });
    const ghost = roof(cd, { w: 8, d: 2.4, h: 1.3, pal: 'paper', fade: true, name: 'A thesis that restates the prompt' });
    const halves = [-1, 1].map(() => roof(cd, { w: 3.8, d: 2.4, h: 1.0, pal: 'dark', name: 'A thesis that names both sides' }));
    const fact = block(cd, 'dark', 'An obvious fact');
    const pos = roof(cd, { w: 8, d: 2.4, h: 1.3, name: 'A defensible position' });
    let at = { k: 0, u: 0 };
    labels.push(live(() => V(X - 7.5, 9.8, 0), () => M.THESES[at.k].verdict, 'board'),
      ...CX.map(x => mark('claim', () => V(X + x, 2.2, 1.0))));
    ups.push(s => {
      at = M.turn(s, 'roofs', M.THESES.length);
      const u = at.u, d = smooth(0.04, 0.34, u), o = smooth(0, 0.05, u) * (1 - smooth(0.9, 1, u)), k = M.THESES[at.k].key;
      ghost.visible = halves[0].visible = halves[1].visible = fact.visible = pos.visible = false;
      if (k === 'restate') { ghost.position.set(X, lerp(10, top, d) - 5.2 * smooth(0.36, 0.7, u), 0); ghost.fade(0.45 * o * (1 - smooth(0.6, 0.8, u))); }
      if (k === 'both') {
        const a = smooth(0.42, 0.75, u);
        halves.forEach((h, j) => { const sg = j ? 1 : -1; h.visible = o > 0.01; h.position.set(X + sg * (2.1 + 4 * a), lerp(10, top, d) - top * a * a, 0); h.rotation.z = -sg * 0.9 * a; });
      }
      if (k === 'fact') { const y = lerp(9, 0.15, d); place(fact, X - 3, X + 3, y - 0.15, y + 0.15, 2.0, 3.4); fact.visible = o > 0.01; }
      if (k === 'pos') { pos.position.set(X, lerp(10, top, d) + 0.12 * Math.sin(Math.PI * smooth(0.34, 0.44, u)), 0); pos.fade(o); }
    });
  }

  // ---------- 3.4 evidence: five drawers, one opened at a time; each sends a block to the pile ----------
  {
    const X = ST.sources, n = M.SOURCES.length, DX = i => X - 9 + i * 2.7;
    const cab = asm('drawers', root, { title: 'Where evidence comes from', sub: 'reading, history, current events, observation, personal experience' });
    slab(root, 22, 0.3, 6, [X + 1, -0.15, 0], { pal: 'base', tone: 'lo', name: 'Your memory' });
    const dr = M.SOURCES.map((sc, i) => { slab(cab, 2.4, 1.6, 2.4, [DX(i), 0.8, 0], { name: `Drawer: ${sc.name}` }); return block(cab, 'board', `Drawer: ${sc.name}`); });
    const ev = asm('pile', root, { title: 'Your evidence', sub: 'specific, and gathered before you write' });
    slab(ev, 3.8, 0.25, 2.2, [X + 7.5, 0.12, 0], { pal: 'base', name: 'Your evidence' });
    const blocks = M.SOURCES.map(sc => block(ev, 'red', `Evidence: ${sc.name}`));
    const to = i => V(X + 7.5 + ((i % 3) - 1) * 1.1, 0.7 + Math.floor(i / 3) * 0.95, Math.floor(i / 3) * 0.3);
    let at = { k: 0, u: 0 };
    labels.push(...M.SOURCES.map((sc, i) => mark(sc.name, () => V(DX(i), i % 2 ? -1.05 : -0.55, 2.6), 'mark')),
      live(() => V(X - 10.2, 5.0, 0), () => `${M.SOURCES[at.k].name}: ${M.SOURCES[at.k].ex}`, 'board'));
    ups.push(s => {
      at = M.turn(s, 'sources', n);
      const u = at.u, end = 1 - smooth(0.9, 1, at.k === n - 1 ? u : 0);
      dr.forEach((m, i) => { const o = i === at.k ? smooth(0.02, 0.22, u) * (1 - smooth(0.8, 0.96, u)) : 0; place(m, DX(i) - 1.0, DX(i) + 1.0, 0.35, 1.35, 1.0 + 1.5 * o, 1.4 + 1.5 * o); });
      blocks.forEach((m, i) => {
        const g = i < at.k ? 1 : i === at.k ? smooth(0.24, 0.8, u) : 0, A = V(DX(i), 1.6, 2.6), B = to(i);
        T1.set(lerp(A.x, B.x, g), lerp(A.y, B.y, g) + 4 * g * (1 - g) * 3, lerp(A.z, B.z, g));
        const sz = 0.42 * end; place(m, T1.x - sz, T1.x + sz, T1.y - sz, T1.y + sz, T1.z - sz, T1.z + sz);
        m.visible = (i < at.k || (i === at.k && u > 0.2)) && end > 0.02;
      });
    });
  }

  // ---------- 3.5 specific beats general: the same load on a solid footing and on a hollow one, which cracks ----------
  {
    const X = ST.footing, XL = X - 3.6, XR = X + 3.6, FW = 1.8, FH = 0.7;
    slab(root, 14, 0.3, 6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: 'The prompt’s subject' });
    const so = asm('solid', root, { title: 'Specific evidence', sub: 'a name, a date, a detail: it holds' });
    slab(so, FW, FH, FW, [XL, FH / 2, 0], { name: 'Specific evidence', ex: [0, 0, 1.2] });
    const hw = asm('hollow', root, { title: 'General evidence', sub: '“many people”, “throughout history”: hollow, so it cracks' });
    const walls = hollow(hw, XR, 0, FW, FH, 'red', 'General evidence', 0.14);
    const cL = asm('claimL', root, { title: 'A claim', sub: 'on specific evidence' });
    const top = column(null, cL, XL, 0, { fh: FH, h: 3.4 });
    const colR = new THREE.Group(); colR.position.set(XR, 0, 0); root.add(colR);
    const cR = asm('claimR', colR, { title: 'The same claim', sub: 'on general evidence' });
    column(null, cR, 0, 0, { fh: FH, h: 3.4 });
    const ld = asm('load', root, { title: 'The reader’s doubt', sub: 'the weight every claim must carry' });
    const loadL = slab(ld, 1.9, 0.8, 1.6, [XL, 6, 0], { pal: 'dark', name: 'The reader’s doubt' }); loadL.userData.home = null;
    const loadR = slab(ld, 1.9, 0.8, 1.6, [0, 6, 0], { pal: 'dark', name: 'The reader’s doubt' }); loadR.userData.home = null; colR.add(loadR);
    let p = M.footU(0);
    labels.push(mark('specific', () => V(XL, -0.75, 2.2), 'vec'), mark('general', () => V(XR, -0.75, 2.2), 'vec red'),
      mark('the same claim', () => V(X, 3.0, 0)));
    ups.push(s => {
      p = M.footU(M.U(s, 'footing'));
      const d = p.load * (1 - p.back), c = p.crack * (1 - p.back), y = lerp(9.5, top + 0.4, d);
      loadL.position.set(XL, y, 0); loadL.visible = d > 0.02;
      loadR.position.set(0, y, 0); loadR.visible = d > 0.02;
      walls.crack(c); colR.position.y = -0.62 * c; colR.rotation.z = -0.1 * c;
    });
  }

  // ---------- 3.6 planning: forty minutes on a bar; the plan's parts appear in its first five ----------
  {
    const X = ST.plan, k = 16 / M.PLAN_MIN, x0 = X - 8, xm = m => x0 + k * m, Z = 3.4;
    slab(root, 22, 0.3, 9, [X + 1, -0.15, 0.6], { pal: 'base', tone: 'lo', name: 'The desk' });
    const tl = asm('clock', root, { title: 'About forty minutes', sub: `${M.EXAM.minutes} minutes for ${M.EXAM.essays} essays, ${M.EXAM.reading} of them for reading` });
    let m0 = 0; M.PLAN.forEach(p => { slab(tl, k * p.min - 0.06, 0.4, 0.9, [xm(m0 + p.min / 2), 0.2, Z], { pal: p.key === 'plan' ? 'red' : p.key === 'reread' ? 'blue' : 'paper', name: `${p.name}: ${p.min} minutes` }); m0 += p.min; });
    const cur = rod(tl, { r: 0.05, pal: 'ink', name: 'Now' });
    const pl = asm('plan', root, { title: 'The plan', sub: 'thesis, claims in order, one piece of evidence each' });
    slab(pl, 9, 6, 0.15, [X - 3.4, 3.8, -1.2], { pal: 'board', tone: 'lo', name: 'The plan' });
    const thesis = block(pl, 'red', 'Plan: the thesis'), stones = [0, 1, 2].map(i => block(pl, 'paper', `Plan: claim ${i + 1}`)), chips = [0, 1, 2].map(i => block(pl, 'blue', `Plan: evidence for claim ${i + 1}`));
    const links = [0, 1].map(() => rod(pl, { r: 0.05, pal: 'ink', name: 'The line of reasoning' }));
    const SX = i => X - 6.2 + i * 2.8;
    const es = asm('draft', root, { title: 'The essay', sub: 'written from the plan, paragraph by paragraph' });
    const sheets = M.PARTS.map(p => ({ p, m: block(es, 'paper', `Draft: ${p.name}`) }));
    const scan = block(es, 'blue', 'Rereading');
    let mins = 0;
    labels.push(...[0, 5, 35, 40].map(m => mark(`${m}`, () => V(xm(m), -0.55, Z + 0.6), 'tick')),
      ...M.PLAN.map((p, i) => mark(p.name, () => V(xm([2.5, 20, 37.5][i]), 0.95, Z + 0.6))),
      live(() => mins > 1.3 ? V(X - 3.4, 6.5, -0.9) : null, () => 'thesis', 'vec red'),
      live(() => mins > 2.2 ? V(X - 3.4, 3.75, -0.5) : null, () => 'claims, in order', 'mark'));
    ups.push(s => {
      const u = M.U(s, 'plan'), out = 1 - smooth(0.94, 1, u);
      mins = M.planMin(u) * (u < 0.97 ? 1 : 0);
      setRod(cur, V(xm(mins), 0, Z), V(xm(mins), 1.5, Z));
      const g = (a, b) => smooth(a, b, mins) * out;
      const t = g(1, 2); place(thesis, X - 6.6, X - 6.6 + 6.4 * t + 1e-3, 5.5, 6.0, -1.1, -0.85); thesis.visible = t > 0.01;
      stones.forEach((m, i) => { const a = g(2 + 0.6 * i, 2.6 + 0.6 * i); place(m, SX(i) - 0.8 * a, SX(i) + 0.8 * a, 4.0, 4.0 + 0.8 * a, -1.1, -0.75); m.visible = a > 0.01; });
      links.forEach((r, i) => { const a = g(2.6 + 0.6 * i, 3.2 + 0.6 * i); r.visible = a > 0.01; setRod(r, V(SX(i) + 0.8, 4.4, -0.9), V(lerp(SX(i) + 0.8, SX(i + 1) - 0.8, a) + 1e-3, 4.4, -0.9)); });
      chips.forEach((m, i) => { const a = g(4 + 0.3 * i, 4.4 + 0.3 * i); place(m, SX(i) - 0.5 * a, SX(i) + 0.5 * a, 2.6, 2.6 + 0.6 * a, -1.1, -0.8); m.visible = a > 0.01; });
      sheets.forEach(({ p, m }, i) => { const a = g(5 + 6 * i, 11 + 6 * i), x = X + 3.6 + i * 1.5; place(m, x - 0.6, x + 0.6, 0, 0.02 + p.h * a, -0.6, -0.4); m.visible = a > 0.01; });
      const r = g(35, 40); place(scan, X + 3.0 + 7.2 * r - 0.06, X + 3.0 + 7.2 * r + 0.06, 0, 4.6, -0.3, -0.2); scan.visible = r > 0.01 && r < 0.99;
    });
  }

  // ---------- 3.7 a body paragraph: evidence, a claim above it, and the commentary that joins them ----------
  {
    const X = ST.column, XC = X + 2.2, FW = 1.9, FH = 0.7, CH = 4.0;
    slab(root, 14, 0.3, 6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: 'The prompt’s subject' });
    const ev = asm('evid', root, { title: 'Specific evidence', sub: 'what the paragraph stands on' });
    const foot = block(ev, 'paper', 'Specific evidence', { fade: true });
    const cl = asm('claim', root, { title: 'The claim', sub: 'the paragraph’s first sentence: one reason the thesis holds' });
    const cap = block(cl, 'paper', 'The claim', { fade: true });
    const cm = asm('commentary', root, { title: 'Commentary', sub: 'how and why the evidence proves the claim' });
    const shaft = block(cm, 'red', 'Commentary', { geo: unitCyl, fade: true });
    const ld = asm('share', root, { title: 'Its share of the thesis', sub: 'what the paragraph carries' });
    const load = block(ld, 'dark', 'Its share of the thesis', { fade: true });
    const nc = asm('nocomment', root, { title: 'Evidence and a claim, unjoined', sub: 'a paragraph without commentary: nothing connects them' });
    slab(nc, FW, FH, FW, [X - 4, FH / 2, 0], { name: 'Evidence, alone' });
    slab(nc, 1.5, 0.4, 1.5, [X - 4, FH + CH + 0.2, 0], { name: 'A claim, floating', opacity: 0.55 });
    let p = M.colU(0);
    labels.push(live(() => p.cap > 0.5 ? V(XC + 1.4, FH + CH + 0.2, 0) : null, () => 'claim', 'board'),
      live(() => p.shaft > 0.3 ? V(XC + 2.4, FH + CH * 0.5, 0) : null, () => 'commentary', 'vec red'),
      live(() => p.foot > 0.5 ? V(XC, -0.8, 2.2) : null, () => 'specific evidence', 'mark'),
      mark('no commentary', () => V(X - 4, FH + CH * 0.5, 1.2), 'mark'));
    ups.push(s => {
      p = M.colU(M.U(s, 'column'));
      const o = 1 - p.out, fy = lerp(4, 0, p.foot);
      place(foot, XC - FW / 2, XC + FW / 2, fy, fy + FH, -FW / 2, FW / 2); setFade(foot, p.foot * o);
      place(cap, XC - 0.75, XC + 0.75, FH + CH, FH + CH + 0.4, -0.75, 0.75); setFade(cap, p.cap * o);
      const hgt = CH * p.shaft; shaft.scale.set(0.4, Math.max(hgt, 1e-3), 0.4); shaft.position.set(XC, FH + hgt / 2, 0); setFade(shaft, (p.shaft > 0.01 ? 1 : 0) * o);
      const ly = lerp(9.5, FH + CH + 0.4, p.load); place(load, XC - 1.2, XC + 1.2, ly, ly + 0.7, -1, 1); setFade(load, p.load * o);
    });
  }

  // ---------- 3.9 a qualified thesis: an absolute roof overhangs and sags; trimmed, it fits its columns ----------
  {
    const X = ST.trim, CX = [-3, 0, 3], HW = 3.8;
    slab(root, 16, 0.3, 6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: 'The prompt’s subject' });
    const cl = asm('claimsQ', root, { title: 'The claims', sub: 'what the evidence can actually support' });
    let top = 0; CX.forEach((x, i) => { top = column(cl, cl, X + x, 0, { n: i + 1 }); });
    const rf = asm('qthesis', root, { title: 'The thesis', sub: 'as wide as its claims can hold, no wider' });
    roof(rf, { w: 2 * HW, d: 2.4, h: 1.3 }).position.set(X, top, 0);
    const ov = asm('overhang', root, { title: 'The overreach', sub: '“always”, “everyone”, “never”: claims no evidence can hold up' });
    const hinges = [-1, 1].map(sg => { const g = new THREE.Group(); g.position.set(X + sg * HW, top + 0.275, 0); root.add(g); g.userData.sg = sg; return g; });
    const ends = hinges.map(g => { const m = block(ov, 'red', 'The overreach'); g.add(m); return m; });
    let p = M.trimU(0), u = 0;
    labels.push(live(() => p.wide > 0.5 ? V(X - HW - 2.4, top + 1.6, 0) : null, () => 'always', 'vec red'),
      live(() => p.wide > 0.5 ? V(X + HW + 2.4, top + 1.6, 0) : null, () => 'everyone', 'vec red'),
      live(() => u > 0.72 || u < 0.04 ? V(X, top + 2.4, 0) : null, () => 'for most students · when', 'vec red'));
    ups.push(s => {
      u = M.U(s, 'trim'); p = M.trimU(u);
      const w = 3.2 * p.wide;
      hinges.forEach((g, j) => { const sg = g.userData.sg; g.rotation.z = -sg * 0.28 * p.sag; place(ends[j], sg > 0 ? 0 : -w, sg > 0 ? w : 0, -0.275, 0.275, -1.2, 1.2); ends[j].visible = w > 0.02; });
    });
  }

  // ---------- 3.10 Row B: five buildings, bands 0 to 4; a red plate under the one being read ----------
  {
    const X = ST.bands, H = 2.4, bx = i => X + (i - 2) * 6.1;
    const mk = asm('marker', root, { title: 'The band being read', sub: 'Row B: evidence and commentary, 0 to 4 points' });
    const plate = block(mk, 'red', 'The band being read');
    M.BANDS.forEach((b, i) => {
      const g = asm(`band${i}`, root, { title: `Row B: ${b.pts} ${b.pts === 1 ? 'point' : 'points'}`, sub: `evidence ${b.evidence}; commentary ${b.commentary}` });
      const x0 = bx(i), FX = [-1.7, 0, 1.7];
      slab(g, 5.6, 0.3, 3, [x0, 0.15, 0], { pal: 'base', tone: 'lo', name: `Band ${b.pts}` });
      const tops = FX.map((fx, j) => {
        if (!b.foot) return 0.3;
        if (b.solid[j]) slab(g, 1.1, 0.5, 1.1, [x0 + fx, 0.55, 0], { name: 'Specific evidence', ex: [0, 0, 0.8] });
        else hollow(g, x0 + fx, 0, 1.1, 0.5, 'paper', 'General evidence').forEach(h => { h.position.y = 0.3; });
        const hh = H * b.shaft[j]; part(g, cyl(0.2, hh, 20), { name: b.shaft[j] < 1 ? 'Commentary, partial' : 'Commentary', pos: [x0 + fx, 0.8 + hh / 2, 0], ex: [0, 0, 0.8] });
        return 0.8 + hh;
      });
      // the roof rests on what holds it: level on the tallest if the middle reaches, else along the outer two
      const level = tops[1] >= (tops[0] + tops[2]) / 2, y = level ? Math.max(...tops) : (tops[0] + tops[2]) / 2, a = level ? 0 : Math.atan2(tops[2] - tops[0], 3.4);
      const r = roof(g, { w: 4.4, d: 1.6, t: 0.35, h: 0.9, pal: 'paper', name: b.pts ? 'The thesis' : 'The thesis, restated and unsupported', ex: [0, 0.8, 0] });
      r.position.set(x0 + (b.foot ? 0 : 0.2), y, b.foot ? 0 : 0.4); r.rotation.z = a;
      labels.push(mark(`${b.pts}`, () => V(x0, -0.85, 2.0), 'vec'));
    });
    let at = { k: 0, u: 0 };
    labels.push(mark('Row B', () => V(bx(0) - 3.4, -0.85, 2.0), 'tick'));
    ups.push(s => {
      at = M.turn(s, 'bands', M.BANDS.length);
      const from = bx((at.k + 4) % 5), x = at.k === 0 ? lerp(bx(4), bx(0), smooth(0, 0.15, at.u)) : lerp(from, bx(at.k), smooth(0, 0.15, at.u));
      place(plate, x - 2.9, x + 2.9, -0.06, 0.02, -1.6, 1.6);
    });
  }

  // ---------- 3.12 Row C: the argument on a ground that widens into its context, other positions around it ----------
  {
    const X = ST.context, CX = [-1.6, 0, 1.6];
    const cx = asm('context', root, { title: 'The broader context', sub: 'what the argument means beyond the prompt, and where it stops' });
    const disc = part(cx, cyl(1, 0.3, 64), { pal: 'base', tone: 'lo', name: 'The broader context' }); disc.userData.home = null;
    const yo = asm('yours', root, { title: 'Your argument', sub: 'the thesis on its claims' });
    let top = 0; CX.forEach((x, i) => { top = column(yo, yo, X + x, 0, { fw: 0.9, fh: 0.4, r: 0.2, h: 2.0, cw: 0.7, n: i + 1 }); });
    roof(yo, { w: 4.4, d: 1.6, t: 0.35, h: 0.9 }).position.set(X, top, 0);
    const ot = asm('others', root, { title: 'Other positions', sub: 'the ongoing conversation your argument enters' });
    const OA = [0.5, 1.4, 2.4, 3.3, 4.4, 5.4];
    const houses = OA.map((a, i) => { const m = slab(ot, 1.4, 1.6, 1.2, [0, 0, 0], { pal: i % 2 ? 'paper' : 'dark', name: 'Another position' }); m.userData.home = null; return { m, x: X + 7 * Math.cos(a), z: 3.4 * Math.sin(a) - 0.6 }; });
    const tn = asm('tension', root, { title: 'A tension, explored', sub: 'two things both true, pulling against each other' });
    const pulls = [-1, 1].map(() => arrow(tn, 'blue', { r: 0.08, head: 0.5, headR: 0.24, name: 'A tension' }));
    let p = M.ctxU(0);
    labels.push(live(() => p.grow > 0.5 ? V(X + 9.4, 0, 3.6) : null, () => 'the broader context', 'tick'),
      live(() => p.others > 0.5 ? V(X + 7 * Math.cos(OA[1]), 2.4, 3.4 * Math.sin(OA[1])) : null, () => 'other positions', 'mark'),
      live(() => p.pull > 0.5 ? V(X, top + 2.5, 0) : null, () => 'a tension, held', 'vec blue'),
      mark('your argument', () => V(X, -0.7, 2.2), 'mark'));
    ups.push(s => {
      p = M.ctxU(M.U(s, 'context'));
      const o = 1 - p.out, R = lerp(3.2, 10.5, p.grow * o);
      disc.scale.set(R, 1, R * 0.5); disc.position.set(X, -0.15, 0);
      houses.forEach(({ m, x, z }, i) => { const a = smooth(i * 0.08, 0.6 + i * 0.08, p.others) * o; m.position.set(x, 0.8 * a, z); m.scale.set(1, Math.max(a, 0.01), 1); m.visible = a > 0.02; });
      const t = p.pull * o, wob = 0.25 * Math.sin(TAU * 2 * M.U(s, 'context'));
      pulls.forEach((a, j) => { const sg = j ? 1 : -1; setArrow(a, V(X + sg * (5.2 + wob * sg), top + 0.6, 0.3), V(-sg * 2.2 * t, 0, 0), t); });
    });
  }

  // ---------- 3.13 introductions and conclusions: the essay as five standing sheets, linked; the end points outward ----------
  {
    const X = ST.essay, sx = i => X - 6 + i * 3;
    slab(root, 17, 0.3, 4, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: 'The essay' });
    const g = { intro: asm('intro', root, { title: 'The introduction', sub: 'orient the reader; state the thesis' }), body: asm('body', root, { title: 'The body paragraphs', sub: 'claim, evidence, commentary, three times' }), conclusion: asm('conclusion', root, { title: 'The conclusion', sub: 'the thesis again, and why it matters' }) };
    const ln = asm('links', root, { title: 'The line of reasoning', sub: 'each paragraph leading to the next' });
    const sheets = M.PARTS.map((p, i) => ({ p, i, m: block(g[p.key], 'paper', `The ${p.name}`), tab: block(g[p.key], p.key === 'body' ? 'dark' : 'red', p.key === 'intro' ? 'The thesis' : p.key === 'body' ? 'The claim' : 'The thesis, extended') }));
    const links = [0, 1, 2, 3].map(() => rod(ln, { r: 0.05, pal: 'ink', name: 'A transition' }));
    const out = arrow(g.conclusion, 'blue', { r: 0.08, head: 0.5, headR: 0.24, name: 'The wider significance' });
    let p = M.essayU(0);
    const topOf = (s, a) => 0.02 + s.p.h * a;
    labels.push(...M.PARTS.map((pt, i) => mark(pt.name, () => V(sx(i), -0.75, 2.0), 'mark')),
      live(() => p.rise > 0.3 && p.fade < 0.5 ? V(sx(0), 3.6, 0.3) : null, () => 'thesis', 'vec red'),
      live(() => p.out > 0.5 && p.fade < 0.5 ? V(sx(4) + 2.8, 5.6, 0.3) : null, () => 'so what?', 'vec blue'));
    ups.push(s => {
      p = M.essayU(M.U(s, 'essay'));
      const o = 1 - p.fade, ys = [];
      sheets.forEach(sh => {
        const a = smooth(sh.i * 0.16, sh.i * 0.16 + 0.2, p.rise) * o, x = sx(sh.i), y = topOf(sh, a);
        place(sh.m, x - 1.2, x + 1.2, 0, y, -0.15, 0.15); sh.m.visible = a > 0.01;
        const tw = sh.p.key === 'body' ? 1.2 : 1.8; place(sh.tab, x - tw / 2, x + tw / 2, y, y + 0.4 * a + 1e-3, -0.25, 0.25); sh.tab.visible = a > 0.5;
        ys.push(y + 0.4 * a);
      });
      links.forEach((r, i) => { const a = smooth(i * 0.2, i * 0.2 + 0.4, p.link) * o; r.visible = a > 0.01; setRod(r, V(sx(i) + 0.6, ys[i] - 0.2, 0.3), V(lerp(sx(i) + 0.6, sx(i + 1) - 0.6, a) + 1e-3, lerp(ys[i], ys[i + 1], a) - 0.2, 0.3)); });
      setArrow(out, V(sx(4) + 0.6, ys[4], 0.3), V(2.0 * p.out, 1.4 * p.out, 0), p.out * o);
    });
  }

  // ---------- 3.15 scoring the sample: one block per point, Row A, then B's four, then C ----------
  {
    const X = ST.score, RX = [-4.5, 0, 4.5], C = 1.1;
    slab(root, 14, 0.3, 4.4, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: 'The score' });
    const slots = [];
    M.ROWS.forEach((r, j) => {
      const g = asm(`row${r.key}`, root, { title: `Row ${r.key}: ${r.name}`, sub: `0–${r.max} ${r.max === 1 ? 'point' : 'points'}` });
      for (let i = 0; i < r.max; i++) {
        const y = 0.6 + i * (C + 0.12);
        slab(g, C + 0.1, C + 0.1, C + 0.1, [X + RX[j], y, -0.05], { pal: 'paper', tone: 'faint', name: `Row ${r.key}: a point available`, opacity: 0.25 });
        slots.push({ row: r.key, red: block(g, 'red', `Row ${r.key}: a point earned`), blue: block(g, 'blue', `Row ${r.key}: a point earned`), x: X + RX[j], y });
      }
    });
    let n = 0;
    labels.push(...M.ROWS.map((r, j) => mark(`${r.key} · ${r.name.toLowerCase()}`, () => V(X + RX[j], -0.75, 2.4), 'mark')),
      live(() => V(X - 6.4, 6.8, 0), () => `${n} of ${M.MAX}`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'score'); n = M.scoreN(u);
      const now = M.scoreRow(Math.max(n - 1, 0));
      slots.forEach((sl, i) => {
        const on = i < n, cur = sl.row === now;
        [sl.red, sl.blue].forEach(m => place(m, sl.x - C / 2, sl.x + C / 2, sl.y - C / 2, sl.y + C / 2, -C / 2, C / 2));
        sl.red.visible = on && cur; sl.blue.visible = on && !cur;
      });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
