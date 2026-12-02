// The figure for Harmony and voice leading I: one scene per idea along +x. Most scenes are a grand staff on which four
// voices (soprano and alto on the treble staff, tenor and bass on the bass staff) move from chord to chord: a moving
// note per voice glides to its next pitch and leaves its whole note behind, and a rod joins each voice's notes, so the
// lines are seen moving together. Colour code: red is what the page is about (the error ../theory.js flags, the chordal
// seventh, the voice or chord in question, the moving notes); blue the second thing (the leading tone, the outer voices
// at a cadence, the spacing between voices). The others: chord members as bins that voices drop into (doubling), and
// tonic, predominant and dominant as three boards a chord token hops across (function). Opening a breakdown sounds it.
import * as THREE from 'three';
import { part, box, cyl, liveTube, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { staff, note, keySig, glyph, glyphW, sounds } from '../staff.js';
import * as M from './model.js';

const { T, smooth } = M;
export const ST = { phrase: 0, motion: 42, cp: 84, ranges: 128, doubling: 166, errorsA: 206, errorsB: 242, function: 280, cadA: 318, cadB: 354, seventh: 392, invA: 432, invB: 472 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;
const UP = V(0, 1, 0);
const ACC = { '-1': 'accidentalFlat', 0: 'accidentalNatural', 1: 'accidentalSharp' };
const mats = {};
const matOf = (pal, o = 1) => o >= 1 ? shadeMat(pal) : (mats[pal + o] ||= shadeMat(pal, { opacity: o }));
// recolour a note (every mesh in its group), only when the colour changes
const paint = (g, pal) => { if (g.userData.pal === pal) return; g.userData.pal = pal; g.traverse(o => { if (o.isMesh) o.material = shadeMat(pal); }); };
// a rod from A to B (unit cylinder along y, scaled)
const ROD = cyl(1, 1, 10);
function rod(parent, pal, name, r = 0.045, tone = 'hi') { const m = part(parent, ROD, { pal, tone, name }); m.userData.home = null; m.userData.r = r; return m; }
function setRod(m, A, B) {
  const d = B.clone().sub(A), L = d.length();
  m.visible = L > 0.02; if (!m.visible) return;
  m.position.copy(A).addScaledVector(d, 0.5); m.scale.set(m.userData.r, L, m.userData.r); m.quaternion.setFromUnitVectors(UP, d.normalize());
}
// an arc from A to B, a tube rewritten in place
function arc(parent, pal, name) {
  const n = 32, geo = liveTube(n, 0.06, 8), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  // it bows sideways off the straight line: upward for a hop across, rightward for a hop straight down or up
  return { m, set(A, B, h, u = 1) { m.visible = u > 0.01; if (!m.visible) return; let px = -(B.y - A.y), py = B.x - A.x; const l = Math.hypot(px, py) || 1; px /= l; py /= l;
    if (Math.abs(py) < 0.3) { if (px < 0) { px = -px; py = -py; } } else if (py < 0) { px = -px; py = -py; }
    for (let i = 0; i <= n; i++) { const t = u * i / n, b = h * 4 * t * (1 - t); pts[i].set(lerp(A.x, B.x, t) + px * b, lerp(A.y, B.y, t) + py * b, lerp(A.z, B.z, t)); } geo.update(pts); } };
}

// ---------- the chorale kit: a grand staff whose voices move from chord to chord ----------
// cols chord columns; voices 'SATB' or 'SB'; keys: every key its examples use (a signature for each, one shown);
// parents(v): the assembly each voice's notes go in. set(example) places every note (once per example); frame(u, paint)
// runs the example: the moving notes travel between u = a and b, then everything holds, then clears for the next one.
function chorale(staffParent, { X, Y = 0, s = 0.6, cols, voices = 'SATB', keys = ['C'], gx = 7, name = "Sistema de piano", parents = () => staffParent, a = 0.06, b = 0.62 }) {
  const lead = 8, len = lead + gx * (cols - 1) + 5, x0 = X - len * s / 2, GAP = 5.4;
  const tr = staff(staffParent, { at: [x0, Y + GAP, 0], s, length: len, clef: 'treble', name });
  const bs = staff(staffParent, { at: [x0, Y, 0], s, length: len, clef: 'bass', name });
  part(staffParent, cyl(0.045, GAP + 4 * s, 8), { pal: 'ink', tone: 'lo', name, pos: [x0, Y + (GAP + 4 * s) / 2, 0.02] });
  const sigs = Object.fromEntries(keys.map(k => { const g = new THREE.Group(); staffParent.add(g); keySig(tr, g, 3.4, k, { partName: `${T.keyName(k)} signature` }); keySig(bs, g, 3.4, k, { partName: `${T.keyName(k)} signature` }); g.visible = false; return [k, g]; }));
  const VS = voices.split(''), stOf = v => 'SA'.includes(v) ? tr : bs, colX = c => lead + c * gx;
  const LED = cyl(0.022, 1.9 * s, 8).rotateZ(Math.PI / 2);
  const slots = VS.map((v, vi) => Array.from({ length: cols }, () => {
    const par = parents(v), g = note(par, { value: 'w', s, name: M.VOICE_NAMES[v] });
    const led = [0, 1, 2].map(() => { const m = part(par, LED, { pal: 'ink', tone: 'lo', name: "Línea adicional" }); m.userData.home = null; return m; });
    const acc = Object.fromEntries([-1, 0, 1].map(a => { const gn = ACC[a], m = glyph(par, gn, { s, partName: M.VOICE_NAMES[v] }); m.userData.home = null; m.userData.w = glyphW(gn); return [a, m]; }));
    return { g, led, acc, pos: V(), on: false };
  }));
  const rods = VS.map(v => Array.from({ length: cols - 1 }, () => rod(parents(v), 'ink', `${M.VOICE_NAMES[v]} line`)));
  const trav = VS.map(v => { const g = note(parents(v), { value: 'w', s, pal: 'dark', name: `${M.VOICE_NAMES[v]} (en movimiento)` }); g.userData.pal = 'dark'; return g; });
  let cur = null, n = cols;
  const kit = {
    tr, bs, s, colX, VS, slots, rods,
    x: c => x0 + colX(c) * s, top: Y + GAP + 4 * s, bottom: Y, width: len * s, x0,
    pos: (vi, c) => slots[vi][c].pos,
    set(e) {
      if (cur === e) return; cur = e; n = e.chords.length;
      for (const k in sigs) sigs[k].visible = k === e.key;
      const sig = T.signature(e.key);
      VS.forEach((v, vi) => slots[vi].forEach((sl, c) => {
        const nt = e.chords[c]?.[vi]; sl.on = !!nt;
        if (!nt) { sl.led.forEach(m => { m.userData.want = false; }); Object.values(sl.acc).forEach(m => { m.userData.want = false; }); return; }
        const st = stOf(v), step = st.stepOf(nt), p = T.parse(nt);
        // a second or unison with the other voice on this staff: the lower voice's note steps right
        const mate = VS.findIndex((w, wi) => wi !== vi && stOf(w) === st), other = mate >= 0 ? e.chords[c][mate] : null;
        const lower = other && (T.parse(other).dia > p.dia || (T.parse(other).dia === p.dia && vi > mate));
        const dx = other && lower && Math.abs(T.parse(other).dia - p.dia) <= 1 ? 1.35 : 0;
        sl.pos.copy(st.P(colX(c) + dx, step, 0.1));
        sl.led.forEach((m, i) => { const l = step < 0 ? -2 - 2 * i : 10 + 2 * i; m.userData.want = step < 0 ? l >= step : l <= step; m.position.copy(st.P(colX(c) + dx, l, 0.03)); });
        const want = (s => s ? (s.endsWith('#') ? 1 : -1) : 0)(sig.find(x => x[0] === p.letter));
        Object.entries(sl.acc).forEach(([a, m]) => { m.userData.want = +a === p.acc && p.acc !== want; m.position.copy(st.P(colX(c) + dx - m.userData.w - 0.8, step, 0.05)); });
      }));
    },
    // u: 0 → 1 through the example; pal(vi, c) a note's colour, rodPal(vi, j) the line from column j to j + 1
    frame(u, pal = () => 'ink', rodPal = () => 'ink') {
      const { g, k, t, reached } = M.progressAt(u, n, a, b), on = u > 0.02 && u < 0.97;
      VS.forEach((v, vi) => {
        slots[vi].forEach((sl, c) => { const vis = on && sl.on && c <= reached; sl.g.visible = vis; if (vis) { sl.g.position.copy(sl.pos); paint(sl.g, pal(vi, c)); }
          sl.led.forEach(m => { m.visible = vis && m.userData.want; }); Object.values(sl.acc).forEach(m => { m.visible = vis && m.userData.want; }); });
        rods[vi].forEach((r, j) => {
          const A = slots[vi][j].pos, B = slots[vi][j + 1]?.pos, amt = !on || j >= n - 1 ? 0 : j < k || g >= n - 1 ? 1 : j === k ? t : 0;
          if (amt <= 0.01 || !slots[vi][j + 1]?.on) { r.visible = false; return; }
          setRod(r, A.clone().setZ(0.05), A.clone().lerp(B, amt).setZ(0.05)); const p = rodPal(vi, j); if (r.userData.pal !== p) { r.userData.pal = p; r.material = shadeMat(p); }
        });
        const mv = on && n > 1 && g < n - 1 && t > 0.01 && t < 0.99;
        trav[vi].visible = mv && slots[vi][k + 1]?.on;
        if (trav[vi].visible) trav[vi].position.copy(slots[vi][k].pos).lerp(slots[vi][k + 1].pos, t).setZ(0.16);
      });
      return { reached, on, moving: on && n > 1 && g < n - 1 };
    },
  };
  return kit;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const rnLabels = (kit, getEx, n, X) => { for (let c = 0; c < n; c++) labels.push(live(() => getEx().chords[c] ? V(kit.x(c) + 0.3, kit.bottom - 1.7, 0.2) : null, () => M.rnHTML(getEx().nums[c] ?? ''), 'tick')); };
  const sound = getEx => ({ get play() { return M.satbTokens(getEx().chords).join(' ||| '); }, bpm: 60 });

  // ---------- opener: a four-voice phrase, I–IV–V–I in D major ----------
  {
    const X = ST.phrase, e = M.PHRASE;
    const A = asm('chorale', root, { title: "Una frase a cuatro voces", sub: `I–IV–V–I en ${e.keyName}: tónica, predominante, dominante, tónica`, sound: sound(() => e) });
    const kit = chorale(A, { X, cols: 4, keys: [e.key], gx: 7.5 }); kit.set(e);
    let at = { reached: 0 };
    rnLabels(kit, () => e, 4);
    e.fns.forEach((f, c) => { labels.push(live(() => c !== at.reached ? V(kit.x(c) + 0.3, kit.bottom - 2.9, 0.2) : null, () => f, 'tick'), live(() => c === at.reached ? V(kit.x(c) + 0.3, kit.bottom - 2.9, 0.2) : null, () => f, "vec red")); });
    labels.push(mark(e.keyName, () => V(kit.x0 + 1.2, kit.top + 1.4, 0), 'board'),
      live(() => at.reached === 3 && !at.moving ? V((kit.x(2) + kit.x(3)) / 2 + 0.3, kit.top + 1.6, 0.2) : null, () => `${e.cad.name} cadence`, "vec red"));
    ups.push(s => { const u = M.U(s, 'phrase'); at = kit.frame(u, () => 'ink', vi => vi === 0 ? 'blue' : 'ink'); });
  }

  // ---------- 4.1 the four motions: soprano and bass ----------
  {
    const X = ST.motion;
    const A = asm('motion', root, { title: "Dos voces en movimiento", sub: "paralelo, directo, oblicuo, contrario", sound: sound(() => cur.ex) });
    const kit = chorale(A, { X, cols: 2, voices: 'SB', keys: ['C'], gx: 7 });
    const arS = arrow(A, 'red', { name: "Soprano: dirección", r: 0.07, head: 0.45, headR: 0.22 }), arB = arrow(A, 'blue', { name: "Bajo: dirección", r: 0.07, head: 0.45, headR: 0.22 });
    let cur = M.pick({ c: 0 }, 'motion', M.MOTIONS), at = { reached: 0 };
    labels.push(live(() => at.reached ? V(X + 0.6, kit.top + 1.5, 0.2) : null, () => `${cur.ex.name} motion`, "vec red"),
      ...[0, 1].map(c => live(() => c <= at.reached ? V(kit.x(c) + 0.3, (kit.bottom + kit.top) / 2 - 0.4, 0.2) : null, () => `${cur.ex.ivs[c].gen}`, 'tick')),
      mark('interval', () => V(kit.x(0) - 2.6, (kit.bottom + kit.top) / 2 - 0.4, 0.2), 'tick'));
    ups.push(s => {
      cur = M.pick(s, 'motion', M.MOTIONS); kit.set(cur.ex); at = kit.frame(cur.u);
      const mid = (kit.x(0) + kit.x(1)) / 2 + 0.3, show = at.reached >= 1 && cur.u < 0.97;
      [[arS, 0], [arB, 1]].forEach(([ar, vi]) => {
        const d = T.midi(cur.ex.chords[1][vi]) - T.midi(cur.ex.chords[0][vi]), p = kit.pos(vi, 1);
        setArrow(ar, V(mid + 1.1, p.y - Math.sign(d) * 0.9, 0.3), V(0, Math.sign(d) * 1.8, 0), show && d ? 1 : 0);
      });
    });
  }

  // ---------- 4.1 soprano–bass counterpoint in G major ----------
  {
    const X = ST.cp, e = { key: M.CP_KEY, chords: M.CP.chords, nums: M.CP.nums };
    const sA = asm('cpsop', root, { title: "La soprano", sub: "la melodía: sobre todo grados conjuntos", sound: { play: M.CP.s.map(n => n + 'q').join(' '), bpm: 72 } });
    const bA = asm('cpbass', root, { title: "La línea de bajo", sub: "más saltos que la soprano; implica la armonía", sound: { play: M.CP.b.map(n => n + 'q').join(' '), bpm: 72 } });
    const kit = chorale(sA, { X, cols: 8, voices: 'SB', keys: [M.CP_KEY], gx: 5, parents: v => v === 'S' ? sA : bA, a: 0.04, b: 0.8 }); kit.set(e);
    const iv = rod(sA, 'red', "Intervalo armónico", 0.06);
    let at = { reached: 0 };
    rnLabels(kit, () => e, 8);
    M.CP.ivs.forEach((v, c) => { const y = (kit.bottom + kit.top) / 2 - 0.4;
      labels.push(live(() => at.on && c < at.reached ? V(kit.x(c) + 0.3, y, 0.25) : null, () => `${v.gen}`, 'tick'), live(() => at.on && c === at.reached ? V(kit.x(c) + 0.3, y, 0.25) : null, () => `${v.gen}`, "vec red")); });
    labels.push(mark("intervalo sobre el bajo", () => V(kit.x0 + kit.width + 2.6, (kit.bottom + kit.top) / 2 - 0.4, 0.2), 'tick'), mark(T.keyName(M.CP_KEY), () => V(kit.x0 + 1.2, kit.top + 1.4, 0), 'board'));
    ups.push(s => {
      const u = M.U(s, 'cp'); at = kit.frame(u, (vi, c) => c === at.reached ? 'red' : 'ink', vi => vi ? 'blue' : 'ink');
      const c = at.reached; iv.visible = at.on && !at.moving;
      if (iv.visible) setRod(iv, kit.pos(1, c).clone().setZ(0.04).add(V(0, 0.4, 0)), kit.pos(0, c).clone().setZ(0.04).add(V(0, -0.4, 0)));
    });
  }

  // ---------- 4.2 SATB: each voice's range; close and open position ----------
  {
    const X = ST.ranges;
    const vA = asm('voicing', root, { title: "Posición cerrada y abierta", sub: "el mismo acorde de C mayor, dispuesto de dos maneras", sound: { play: M.satbTokens(M.SPACING.map(e => e.chords[0])).join(' ||| '), bpm: 50 } });
    const rA = asm('ranges', root, { title: "Los cuatro registros", sub: "soprano, alto, tenor, bajo: dónde canta cada voz", sound: { play: 'SATB'.split('').map(v => M.RANGES[v].map(n => n + 'q').join(' ')).join(' '), bpm: 80 } });
    const both = { key: 'C', chords: M.SPACING.map(e => e.chords[0]), nums: ['I', 'I'] };
    const kit = chorale(vA, { X: X - 3, cols: 2, keys: ['C'], gx: 9 }); kit.set(both);
    // range bars to the right: each from its voice's lowest to highest note, on that voice's staff
    const bars = 'SATB'.split('').map((v, vi) => {
      const st = 'SA'.includes(v) ? kit.tr : kit.bs, [lo, hi] = M.RANGES[v].map(n => st.NP(0, n, 0)), x = kit.x0 + kit.width + 1.4 + vi * 1.5;
      const m = part(rA, box(0.9, hi.y - lo.y + 0.5, 0.4, 0.12), { pal: 'paper', tone: 'mid', name: `Registro de ${M.VOICE_NAMES[v]}: ${M.RANGES[v].map(n => T.show(n)).join('–')}`, pos: [x, (lo.y + hi.y) / 2, 0.1] }); m.userData.home = null;
      return { m, v, x, lo, hi };
    });
    const gaps = [0, 1].map(c => [0, 1].map(() => rod(vA, 'blue', "Espaciado: dentro de una octava", 0.05)));
    let k = 0;
    labels.push(...bars.map(b => mark(b.v, () => V(b.x, b.hi.y + 0.75, 0.3), 'tick')), ...bars.map(b => live(() => V(b.x, b.lo.y - 0.7, 0.3), () => T.show(M.RANGES[b.v][0]), 'tick')),
      ...M.SPACING.map((e, c) => mark(e.name, () => V(kit.x(c) + 0.3, kit.bottom - 1.7, 0.2), 'tick')),
      ...[0, 1].flatMap(c => [0, 1].map(j => live(() => V(kit.x(c) + 2.2, (kit.pos(j, c).y + kit.pos(j + 1, c).y) / 2, 0.2), () => T.interval(M.SPACING[c].chords[0][j + 1], M.SPACING[c].chords[0][j]).name, "vec blue"))),
      live(() => V(bars[k].x, bars[k].hi.y + 1.6, 0.3), () => `${M.VOICE_NAMES[bars[k].v]}`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'ranges'); k = Math.floor(u * 4); kit.frame(0.8, (vi, c) => vi === k ? 'red' : 'ink');
      bars.forEach((b, i) => { b.m.material = shadeMat(i === k ? 'red' : 'paper'); });
      gaps.forEach((g, c) => g.forEach((r, j) => setRod(r, kit.pos(j + 1, c).clone().add(V(1.7, 0, -0.05)), kit.pos(j, c).clone().add(V(1.7, 0, -0.05)))));
    });
  }

  // ---------- 4.2 doubling: four voices dropping into the chord's members ----------
  {
    const X = ST.doubling;
    const cA = asm('dchord', root, { title: "La cuerda", sub: "cuatro voces, tres o cuatro miembros del acorde", sound: { get play() { return M.satbTokens(cur.ex.chords, 'w').join(' ||| '); }, bpm: 60 } });
    const bA = asm('members', root, { title: "Duplicación", sub: "qué miembro comparten dos voces", sound: { get play() { return M.satbTokens(cur.ex.chords, 'w').join(' ||| '); }, bpm: 60 } });
    const kit = chorale(cA, { X: X - 5.2, cols: 1, keys: ['C'], gx: 7 });
    const BW = 2.2, bx = i => X + 1.4 + i * (BW + 0.35), by = -0.2;
    const bins = M.MEMBERS.map((m, i) => { const p = part(bA, box(BW, 0.35, 1.4, 0.06), { pal: 'board', tone: 'lo', name: `Casilla de ${m}`, pos: [bx(i), by, 0] }); p.userData.home = null;
      [-1, 1].forEach(sx => part(bA, box(0.12, 4.2, 1.4, 0.03), { pal: 'board', tone: 'faint', name: `Casilla de ${m}`, pos: [bx(i) + sx * (BW / 2 - 0.06), by + 2.1, 0] }).userData.home = null); return p; });
    const toks = 'SATB'.split('').map(v => { const p = part(bA, box(BW - 0.5, 0.85, 0.9, 0.12), { pal: 'paper', tone: 'mid', name: M.VOICE_NAMES[v] }); p.userData.home = null; return { p, v }; });
    let cur = M.pick({ c: 0 }, 'doubling', M.DOUBLING);
    const tokAt = (vi, u) => { const e = cur.ex, m = e.members[vi], h = e.members.slice(0, vi).filter(x => x === m).length, d = smooth(0.08 + 0.08 * vi, 0.16 + 0.08 * vi, u);
      return V(bx(m), lerp(7.8, by + 0.65 + h * 0.95, d), 0.1); };
    labels.push(...M.MEMBERS.map((m, i) => mark(m, () => V(bx(i), by - 0.8, 0.3), 'tick')),
      ...toks.map((t, vi) => live(() => cur.u > 0.04 && cur.u < 0.97 ? toks[vi].p.position.clone().add(V(0, 0, 0.5)) : null, () => t.v, 'mark')),
      live(() => V(X + 4.2, 6.6, 0.3), () => cur.ex.name, "vec red"),
      live(() => V(kit.x(0) + 0.3, kit.bottom - 1.7, 0.2), () => M.rnHTML(cur.ex.nums[0]), 'tick'));
    ups.push(s => {
      cur = M.pick(s, 'doubling', M.DOUBLING); kit.set(cur.ex);
      const e = cur.ex, palOf = vi => M.tendency(e, e.chords[0][vi]) ? 'blue' : e.count[e.members[vi]] > 1 ? 'red' : 'paper';
      kit.frame(cur.u, vi => palOf(vi) === 'paper' ? 'ink' : palOf(vi));
      toks.forEach((t, vi) => { t.p.visible = cur.u > 0.04 && cur.u < 0.97; t.p.position.copy(tokAt(vi, cur.u)); const p = palOf(vi); if (t.p.userData.pal !== p) { t.p.userData.pal = p; t.p.material = shadeMat(p); } });
    });
  }

  // ---------- 4.2 the errors: two chords, the pair of voices at fault flagged red ----------
  const errorScene = (X, list, runKey, key, title, sub) => {
    const A = asm(key, root, { title, sub, sound: sound(() => cur.ex) });
    const kit = chorale(A, { X, cols: 2, keys: ['C'], gx: 8 });
    const pole = part(A, cyl(0.035, 1.6, 8), { pal: 'ink', tone: 'mid', name: "Bandera" }), flag = part(A, box(0.9, 0.55, 0.08, 0.02), { pal: 'red', tone: 'hi', name: "Bandera" });
    pole.userData.home = flag.userData.home = null;
    const VI = 'SATB';
    let cur = M.pick({ c: 0 }, runKey, list), at = { reached: 0 }, fp = V();
    rnLabels(kit, () => cur.ex, 2);
    labels.push(live(() => at.on && at.reached ? fp.clone().add(V(0.9, 1.25, 0.2)) : null, () => cur.ex.errors.length ? cur.ex.errors.map(M.errText).join('<br>') : "sin quintas ni octavas paralelas", "vec red"),
      live(() => V(X, kit.bottom - 3.0, 0.2), () => cur.ex.name, 'board'));
    ups.push(s => {
      cur = M.pick(s, runKey, list); kit.set(cur.ex);
      const err = cur.ex.errors[0], pair = err?.voices ? err.voices.split('').map(v => VI.indexOf(v)) : [];
      const chordErr = err && (err.kind === 'crossing' || err.kind === 'spacing');
      at = kit.frame(cur.u, (vi, c) => pair.includes(vi) && (chordErr ? c === 1 : c <= 1 && at.reached >= 1) ? 'red' : 'ink', (vi, j) => !err ? 'blue' : pair.includes(vi) && !chordErr ? 'red' : 'ink');
      const show = at.reached >= 1 && cur.u < 0.97 && !!err;
      pole.visible = flag.visible = show;
      if (show) { const p0 = kit.pos(pair[0], 0), p1 = kit.pos(pair[0], 1), m = chordErr ? p1.clone() : p0.clone().lerp(p1, 0.5); fp.copy(m).add(V(0, 1.2, 0.2)); pole.position.copy(fp).add(V(0, -0.3, 0)); flag.position.copy(fp).add(V(0.45, 0.2, 0)); }
      else fp.copy(V(X + 1.5, kit.top + 0.4, 0.2));
    });
  };
  errorScene(ST.errorsA, M.ERRORS_A, 'errorsA', 'errA', "Quintas y octavas paralelas y contrarias", "el mismo intervalo perfecto dos veces entre las mismas dos voces");
  errorScene(ST.errorsB, M.ERRORS_B, 'errorsB', 'errB', "Más errores de conducción de voces", "quintas y octavas ocultas, superposición, cruce, espaciado");

  // ---------- 4.3 function: tonic, predominant, dominant ----------
  {
    const X = ST.function, BX = { T: X - 7.2, PD: X, D: X + 7.2 }, BW = 5.6;
    const boards = Object.fromEntries(['T', 'PD', 'D'].map(f => {
      const a = asm(`fn${f}`, root, { title: M.FN_NAMES[f][0].toUpperCase() + M.FN_NAMES[f].slice(1), sub: M.FN_TILES[f].map(n => M.rnHTML(n).replace(/<[^>]+>/g, '')).join(', '),
        sound: { play: M.FN_TILES[f].map(n => `[${T.roman(M.FN_KEY, n).notes.map(x => T.transpose(x, '-P8')).join(' ')}]h`).join(' '), bpm: 60 } });
      part(a, box(BW, 7.4, 0.3, 0.1), { pal: 'board', tone: 'lo', name: `Función de ${M.FN_NAMES[f]}`, pos: [BX[f], 0.2, -0.3] });
      const tiles = M.FN_TILES[f].map((n, i) => { const p = part(a, box(3.4, 1.4, 0.5, 0.1), { pal: 'paper', tone: 'mid', name: `Acorde de ${n}`, pos: [BX[f], 2.2 - i * 2.2, 0] }); p.userData.home = null; return { p, n }; });
      return [f, { a, tiles }];
    }));
    const pA = asm('fnpath', root, { title: "Una frase a través de las funciones", sub: M.FN_PATH.map(n => M.rnHTML(n).replace(/<[^>]+>/g, '')).join(' – '),
      sound: { play: M.FN_PATH.map(n => `[${T.roman(M.FN_KEY, n).notes.map(x => T.transpose(x, '-P8')).join(' ')}]h`).join(' '), bpm: 66 } });
    const tok = part(pA, cyl(0.55, 0.5, 32), { pal: 'red', tone: 'hi', name: "El acorde ahora" }); tok.rotation.x = Math.PI / 2; tok.userData.home = null;
    const tileOf = n => Object.values(boards).flatMap(b => b.tiles).find(t => t.n === n), at = n => tileOf(n).p.position.clone().add(V(0, 0, 0.6));
    const hops = M.FN_PATH.slice(1).map(() => arc(pA, 'blue', "Progresión"));
    let f = { k: 0, u: 0 };
    labels.push(...Object.entries(boards).map(([k]) => mark(`${M.FN_NAMES[k]} (${k})`, () => V(BX[k], 4.6, 0), 'board')),
      ...Object.values(boards).flatMap(b => b.tiles.map(t => mark(M.rnHTML(t.n), () => t.p.position.clone().add(V(0, -0.15, 0.4)), 'board'))),
      live(() => V(X, -5.2, 0.3), () => M.FN_PATH.map((n, i) => i === f.k && !f.rest ? `<b>${M.rnHTML(n)}</b>` : M.rnHTML(n)).join(' – '), "vec red"));
    ups.push(s => {
      f = M.fnAt(s); const hop = smooth(0.55, 0.95, f.u);
      const from = at(M.FN_PATH[f.k]), to = f.k + 1 < M.FN_PATH.length && !f.rest ? at(M.FN_PATH[f.k + 1]) : from;
      tok.visible = !f.rest; tok.position.copy(from).lerp(to, hop).add(V(0, 1.6 * Math.sin(Math.PI * hop) * (from.distanceTo(to) > 0.1 ? 1 : 0), 0));
      hops.forEach((h, i) => h.set(at(M.FN_PATH[i]), at(M.FN_PATH[i + 1]), 1.6, f.rest ? 1 : i < f.k ? 1 : i === f.k ? hop : 0));
      Object.values(boards).forEach(b => b.tiles.forEach(t => { const on = !f.rest && t.n === M.FN_PATH[f.k]; const p = on ? 'red' : 'paper'; if (t.p.userData.pal !== p) { t.p.userData.pal = p; t.p.material = shadeMat(p); } }));
    });
  }

  // ---------- 4.3 cadences: two chords, the final one red, the outer voices blue ----------
  const cadScene = (X, list, runKey, key, title, sub) => {
    const A = asm(key, root, { title, sub, sound: sound(() => cur.ex) });
    const kit = chorale(A, { X, cols: 2, keys: [...new Set(list.map(e => e.key))], gx: 8 });
    let cur = M.pick({ c: 0 }, runKey, list), at = { reached: 0 };
    rnLabels(kit, () => cur.ex, 2);
    labels.push(live(() => at.reached && cur.u < 0.97 ? V(X + 0.6, kit.top + 1.7, 0.2) : null, () => `${cur.ex.cad.name} cadence${cur.ex.cad.picardy ? ", tercera de Picardía" : ''}`, "vec red"),
      live(() => at.reached && cur.u < 0.97 ? kit.pos(0, 1).clone().add(V(1.6, 0.2, 0.2)) : null, () => `${tex1(cur.ex.sopDeg)}`, "vec blue"),
      live(() => V(X, kit.bottom - 3.0, 0.2), () => `${cur.ex.keyName} · ${cur.ex.cad.conclusive ? 'conclusive' : 'inconclusive'}`, 'tick'));
    ups.push(s => { cur = M.pick(s, runKey, list); kit.set(cur.ex); at = kit.frame(cur.u, (vi, c) => c === 1 ? 'red' : 'ink', vi => vi === 0 || vi === 3 ? 'blue' : 'ink'); });
  };
  const tex1 = d => `${d}\u0302`;
  cadScene(ST.cadA, M.CAD_A, 'cadA', 'cadA', "Cadencias auténticas", "De V a I: perfecta o imperfecta");
  cadScene(ST.cadB, M.CAD_B, 'cadB', 'cadB', "Semicadencia, cadencia plagal y cadencia rota", "termina en V; IV a I; V a vi");

  // ---------- 4.4 and 4.5 seventh chords: the seventh red (down a step), the leading tone blue (up to the tonic) ----------
  const sevScene = (X, list, runKey, key, title, sub) => {
    const A = asm(key, root, { title, sub, sound: sound(() => cur.ex) });
    const kit = chorale(A, { X, cols: 3, keys: [...new Set(list.map(e => e.key))], gx: 7.5 });
    let cur = M.pick({ c: 0 }, runKey, list), at = { reached: 0 };
    const role = (vi, c) => { const t = cur.ex.tend.find(x => x.v === vi && (x.at === c || x.at + 1 === c)); return t ? (t.kind === 'seventh' ? 'red' : 'blue') : 'ink'; };
    rnLabels(kit, () => cur.ex, 3);
    labels.push(live(() => V(X, kit.top + 2.4, 0.2), () => cur.ex.name ?? `${cur.ex.nums.map(M.rnHTML).join(' – ')} in ${cur.ex.keyName}`, 'board'),
      // the seventh's resolution (red) and the leading tone's (blue), beside the line each takes
      ...['seventh', 'leading tone'].map(kind => live(() => { const t = cur.ex.tend.find(x => x.kind === kind); return t && at.reached > t.at && cur.u < 0.97 ? kit.pos(t.v, t.at).clone().lerp(kit.pos(t.v, t.at + 1), 0.5).add(V(0, kind === 'seventh' ? 0.8 : -0.8, 0.3)) : null; },
        () => { const t = cur.ex.tend.find(x => x.kind === kind); return t ? `${kind === 'seventh' ? 'seventh' : 'leading tone'} ${t.step < 0 ? '↓' : '↑'}` : ''; }, kind === 'seventh' ? "vec red" : "vec blue")));
    ups.push(s => { cur = M.pick(s, runKey, list); kit.set(cur.ex); at = kit.frame(cur.u, role, (vi, j) => { const t = cur.ex.tend.find(x => x.v === vi && x.at === j); return t ? (t.kind === 'seventh' ? 'red' : 'blue') : 'ink'; }); });
  };
  sevScene(ST.seventh, M.SEVENTH, 'seventh', 'v7', "El acorde de séptima de dominante", "V7 a I: la séptima desciende, la sensible asciende");
  sevScene(ST.invA, M.INV_A, 'invA', 'inv', "Séptimas de dominante invertidas", "V65, V43, V42: el bajo se mueve por grados conjuntos");
  sevScene(ST.invB, M.INV_B, 'invB', 'ltsev', "Séptimas de sensible", "vii°7 y viiø7: una dominante sin su fundamental");

  return {
    labels,
    update(s) { for (const f of ups) f(s); sounds(E); },
  };
}
