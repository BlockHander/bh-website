// The figure for Harmony and voice leading IV (secondary function): one scene per idea along +x, the camera flying
// between them page by page. Notation is paper and ink (staff boards with ink lines and notes, Bravura clefs and
// accidentals), keyboards are paper and ink keys that press, and SATB voice leading is drawn as four voices moving
// through pitch (higher is higher) from chord to chord. Colour code: red is the applied chord and its temporary leading
// tone (the altered note that makes a chord sound like a tonic); blue is the chord it tonicizes, and the chordal seventh
// falling to it. Every loop divides its scene's run; opening a breakdown sounds it (staff.js sounds()).
import * as THREE from 'three';
import { part, box, cyl, liveTube, arrow, setArrow, lines, shadeMat, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { staff, note, ledgers, accidental, keyboard, sounds } from '../staff.js';
import * as M from './model.js';

const { T, smooth, rn, sh, tok, prog } = M;
export const ST = { open: 0, tonic: 40, ladder: 80, modul: 124, satb: 164, bass: 200, lt: 238, ltvl: 274, errors: 310 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp = (a, b, t) => a + (b - a) * t;
const paint = (g, pal) => g.traverse(o => { if (o.isMesh) o.material = shadeMat(pal); });
const DOT = new THREE.SphereGeometry(0.2, 20, 12);
// a rod from A to B, built once
function rod(parent, A, B, pal, name, r = 0.045) {
  const m = part(parent, cyl(r, 1, 10), { pal, tone: 'mid', name });
  m.position.copy(A).lerp(B, 0.5); m.scale.set(1, Math.max(A.distanceTo(B), 1e-3), 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize());
  return m;
}
// an arc from A to B, a tube rewritten in place
function arc(parent, pal, name) {
  const n = 32, geo = liveTube(n, 0.06, 8), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  return { m, set(A, B, h, u = 1) { m.visible = u > 0.01; if (!m.visible) return; for (let i = 0; i <= n; i++) { const t = u * i / n; pts[i].set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t)); } geo.update(pts); } };
}
// a stack of whole notes (a chord) on a staff at x, with its accidentals and ledger lines; pal per note
function chordOn(st, parent, x, notes, { s = st.s, pal = () => 'ink', name = '' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  notes.forEach(n => {
    const step = st.stepOf(n), p = pal(n), h = note(g, { value: 'w', s, pal: p, name: `${name}${T.show(n)}` }); h.position.copy(st.P(x, step, 0.1));
    const acc = T.parse(n).acc; if (acc) accidental(st, g, x - 0.35, step, acc, { pal: p, partName: `${T.show(n)}: alteración accidental` });
  });
  const steps = notes.map(n => st.stepOf(n));
  ledgers(st, g, x, Math.min(...steps)); ledgers(st, g, x, Math.max(...steps));
  return g;
}
// voices moving through pitch: one dot per note (x: the chord, y: its pitch), rods joining each voice's notes.
// colour(i, v) picks a note's palette; segments take their first note's colour where it resolves (lt, seventh)
function voices(parent, { X, Y = 0, dx = 3.6, ky = 0.2, base = 'G2', chords, colour = () => 'ink', seg = () => 'dark', names = M.VOICES }) {
  const pts = chords.map((c, i) => c.map(n => V(X + i * dx, Y + (T.midi(n) - T.midi(base)) * ky, 0)));
  const dots = chords.map((c, i) => c.map((n, v) => { const d = part(parent, DOT, { pal: colour(i, v), tone: 'hi', name: `${names[v]}: ${T.show(n)}`, pos: pts[i][v].toArray() }); d.userData.home = null; return d; }));
  const segs = [];
  for (let i = 1; i < chords.length; i++) for (let v = 0; v < chords[i].length; v++) { const p = seg(i - 1, v); if (p) segs.push(rod(parent, pts[i - 1][v], pts[i][v], p, `${names[v]} line`)); }
  // a faint line at each C, for reading the pitch
  const lo = Math.min(...chords.flat().map(T.midi)), hi = Math.max(...chords.flat().map(T.midi)), cs = [];
  for (let o = 1; o <= 6; o++) { const m = T.midi(`C${o}`); if (m >= lo - 3 && m <= hi + 3) cs.push(`C${o}`); }
  const x0 = X - 1.4, x1 = X + (chords.length - 1) * dx + 1.4;
  lines(parent, cs.flatMap(c => { const y = Y + (T.midi(c) - T.midi(base)) * ky; return [x0, y, -0.3, x1, y, -0.3]; }), COLOR.faint);
  const yLo = Y + (lo - T.midi(base)) * ky;
  return { pts, dots, segs, cs: cs.map(c => ({ c, at: V(x0 - 0.2, Y + (T.midi(c) - T.midi(base)) * ky, 0) })), yLo, x0, x1,
    now(k, g) { dots.forEach((c, i) => c.forEach(d => d.scale.setScalar(i === k ? 1 + 0.5 * g : 1))); } };
}
// the labels every voice graph carries: voice names, the C lines, numerals under each chord
function voiceLabels(vg, nums, { left = true } = {}) {
  return [...(left ? vg.pts[0].map((p, v) => mark(M.VOICES[v], () => V(vg.x0 - 0.1, p.y, 0), 'tick')) : []),
    ...vg.cs.map(c => mark(c.c, () => V(vg.x1 + 1.3, c.at.y, 0), 'tick')),
    ...nums.map((n, i) => mark(rn(n), () => V(vg.pts[i][0].x, vg.yLo - 1.0, 0)))];
}
// the arrow from a note to where it resolves, grown by g
function resolve(a, A, B, g) { const d = B.clone().sub(A), L = d.length(); setArrow(a, A.clone().add(d.clone().multiplyScalar(0.22 / L)), d.multiplyScalar(Math.max(0, (L - 0.5) / L) * g), g); }

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: I IV V65/V V I on a grand staff and a keyboard; the applied chord red, its target blue ----------
  {
    const X = ST.open, s = 0.6, L = 31, x0 = X - L * s / 2;
    const pA = asm('prog', root, { title: "Una frase en C mayor", sub: "I, IV, V⁶₅/V, V, I: el bajo sube F, F♯, G", sound: { play: prog(M.OPEN.satb), bpm: 66 } });
    const tr = staff(pA, { at: [x0, 2.0, 0], s, length: L, clef: 'treble', board: false });
    const bs = staff(pA, { at: [x0, -2.8, 0], s, length: L, clef: 'bass', board: false });
    part(pA, box(L * s + 1.0, 2.0 + 4 * s + 2.8 + 2.4, 0.06, 0.02), { pal: 'board', tone: 'faint', name: "Sistema de piano", pos: [x0 + L * s / 2, (2.0 + 4 * s - 2.8) / 2, -0.04] });
    part(pA, cyl(0.04, 2.0 + 4 * s + 2.8, 8), { pal: 'ink', tone: 'lo', name: "Sistema de piano", pos: [x0, (2.0 + 4 * s - 2.8) / 2, 0.02] });
    const aA = asm('applied', root, { title: "V⁶₅/V: una dominante aplicada", sub: "D F♯ A C, la séptima de dominante de G, aquí con F♯ en el bajo", sound: { play: prog(M.OPEN.satb.slice(2, 4), 'w'), bpm: 60 } });
    const tA = asm('target', root, { title: "V, tonicizado", sub: "G B D, oído por un momento como una tónica", sound: { play: tok(M.OPEN.satb[3], 'w'), bpm: 60 } });
    const kA = asm('kbo', root, { title: "El teclado", sub: "cada acorde mientras suena" });
    const kb = keyboard(kA, { at: [X - 7.4, -6.6, 2.6], from: 'C3', to: 'D5', w: 0.66 });
    const xs = M.OPEN.nums.map((_, i) => 6.4 + i * 5.4), palOf = i => i === 2 ? 'red' : i === 3 ? 'blue' : 'ink';
    const chords = M.OPEN.satb.map((c, i) => {
      const A = i === 2 ? aA : i === 3 ? tA : pA, g = new THREE.Group(); A.add(g);
      c.forEach((n, v) => chordOn(v < 2 ? tr : bs, g, xs[i], [n], { pal: () => palOf(i), name: `${M.VOICES[v]} ` }));
      return g;
    });
    const res = arc(aA, 'red', "Resuelve en V");
    let at = { k: 0, u: 0 };
    labels.push(mark('C:', () => bs.P(1.2, -6, 0)), ...M.OPEN.nums.map((n, i) => mark(rn(n), () => bs.P(xs[i], -6, 0))),
      live(() => at.k === 2 || at.k === 3 ? bs.NP(xs[2], 'F#3').add(V(0.4, -1.3, 0.4)) : null, () => `F♯: la sensible temporal`, "vec red"),
      live(() => at.k === 3 || at.k === 4 ? tr.NP(xs[3], 'B4').add(V(0.2, 2.6, 0.4)) : null, () => "G, tonicizado", "vec blue"));
    ups.push(s => {
      at = M.openAt(s); kb.release();
      chords.forEach((g, i) => { g.position.z = i === at.k ? 0.4 * ends(at.u, 0.15) : 0; });
      if (at.k < M.OPEN.nums.length) M.OPEN.satb[at.k].forEach(n => kb.press(n, ends(at.u, 0.1), at.k === 2 ? 'red' : at.k === 3 ? 'blue' : 'dark'));
      const g = at.k === 2 ? smooth(0.35, 0.9, at.u) : at.k === 3 || at.k === 4 ? 1 : at.k === 5 ? 1 - smooth(0, 0.6, at.u) : 0;
      res.set(tr.P(xs[2] + 0.6, 7.6, 0.2), tr.P(xs[3] - 0.6, 7.6, 0.2), 1.4, g);
    });
  }

  // ---------- 7.1 tonicization: C major's seven notes; for a moment F becomes F♯ and G the tonic ----------
  {
    const X = ST.tonic, w = 1.2;
    const kA = asm('kbt', root, { title: "El teclado", sub: "De C4 a C5: C mayor son las teclas blancas" });
    const kb = keyboard(kA, { at: [X - 4.2, 0, 0], from: 'C4', to: 'C5', w });
    const C7 = T.keyScale(M.KEY).slice(0, 7);
    const cA = asm('ckey', root, { title: "C mayor, la tonalidad principal", sub: "la tonalidad en la que la música empieza y termina", sound: { play: T.keyScale(M.KEY).map(n => n + 'q').join(' '), bpm: 120 } });
    const gA = asm('tmp', root, { title: "G, tonicizado", sub: "F♯, una nota cromática, hace que G suene como una tónica por un momento", sound: { play: prog(M.SATB72.satb.slice(0, 3)), bpm: 66 } });
    const disc = cyl(0.36, 0.2, 28).rotateX(Math.PI / 2);
    const toks = C7.map((n, i) => { const t = part(T.name(n) === M.TON_ALTER.from || T.name(n) === M.TON_LOCAL ? gA : cA, disc, { pal: 'ink', tone: 'mid', name: `${sh(n)}: grado ${i + 1} de C mayor` }); t.userData.home = null; return { t, n, i }; });
    const spot = (n, lift = 0) => kb.top(n).add(V(0, 1.5 + lift, -0.8));
    const F = toks.find(o => T.name(o.n) === M.TON_ALTER.from), G = toks.find(o => T.name(o.n) === M.TON_LOCAL);
    const Fs = T.note({ ...T.parse(F.n), acc: 1 });
    let at = { g: 0 };
    labels.push(...toks.map(o => live(() => spot(o.n).add(V(0, -2.4, 1.8)), () => o === F && at.g > 0.5 ? '♯4\u0302' : `${o.i + 1}\u0302`, 'mark')),
      mark("C mayor", () => V(X - 5.2, 3.6, 0), 'board'),
      live(() => at.g > 0.5 ? spot(G.n, 0.9).add(V(1.2, 1.6, 0)) : null, () => "G: una tónica temporal", "vec blue"),
      live(() => at.g > 0.5 ? spot(Fs, 0.6).add(V(-2.2, 1.2, 0)) : null, () => "F♯: su sensible", "vec red"),
      live(() => V(X - 5.2, 2.9, 0), () => at.g > 0.5 ? "aún en C, G tonicizado" : "tónica C", 'tick'));
    ups.push(s => {
      at = M.tonicAt(s); kb.release();
      for (const o of toks) o.t.position.copy(spot(o.n));
      F.t.position.copy(spot(F.n).lerp(spot(Fs, 0.6), at.g)); F.t.material = shadeMat(at.g > 0.5 ? 'red' : 'ink');
      G.t.position.copy(spot(G.n, 0.9 * at.g)); G.t.material = shadeMat(at.g > 0.5 ? 'blue' : 'ink'); G.t.scale.setScalar(1 + 0.3 * at.g);
      kb.press(Fs, at.g, 'red'); kb.press(G.n, at.g, 'blue');
    });
  }

  // ---------- 7.1 / 7.3 the diatonic triads, and above each target its applied chord (V7/x, or vii°7/x with look.lt) ----------
  let ladderLook = 0;
  {
    const X = ST.ladder, s = 0.55, L = 37, x0 = X - L * s / 2;
    const dA = asm('diatonic', root, { title: "Las tríadas diatónicas de C mayor", sub: "cualquier tríada mayor o menor puede tonicizarse; vii°, disminuida, no",
      sound: { play: M.DIATONIC.map(d => tok(d.notes, 'q')).join(' '), bpm: 80 } });
    const st = staff(dA, { at: [x0, -2.0, 0], s, length: L, clef: 'treble' });
    const xs = M.DIATONIC.map((_, i) => 4.8 + i * 4.8);
    const tri = M.DIATONIC.map((d, i) => chordOn(st, dA, xs[i], d.notes, { name: `${d.num}: ` }));
    // the card: a short staff carried over the current target, holding its applied chord
    const card = new THREE.Group(); root.add(card);
    const cst = staff(card, { at: [0, 2.8, 0.3], s, length: 10, clef: 'treble', name: "Acorde aplicado" });
    const cx = 7, cardAt = i => x0 + xs[M.DIATONIC.findIndex(d => d.num === M.LADDER[i].t)] * s - cx * s;
    const vA = asm('vx', root, { title: "V7/x: la dominante aplicada", sub: "el acorde de séptima de dominante del destino, una quinta por encima", sound: () => { const l = M.LADDER[M.ladderAt({ c: clk0, reduced: false }).k]; return { play: `${tok(l.domN, 'h')} ${tok(l.tgtN, 'h')}`, bpm: 60 }; } });
    const lA = asm('viix', root, { title: "vii°7/x: el acorde de sensible aplicado", sub: "un acorde de séptima disminuida sobre la sensible del destino", sound: () => { const l = M.LADDER[M.ladderAt({ c: clk0, reduced: false }).k]; return { play: `${tok(l.ltN, 'h')} ${tok(l.tgtN, 'h')}`, bpm: 60 }; } });
    const pal = n => M.chromatic(n) ? 'red' : 'ink';
    const doms = M.LADDER.map(l => chordOn(cst, vA, cx, l.domN, { pal, name: `${rn('V7/' + l.t)}: ` }));
    const lts = M.LADDER.map(l => chordOn(cst, lA, cx, l.ltN, { pal, name: `${rn('viio7/' + l.t)}: ` }));
    const down = arrow(vA, 'red', { name: "Resuelve en su destino", r: 0.05, head: 0.4, headR: 0.18 });
    let at = { k: 0, u: 0 }, clk0 = 0, cardX = cardAt(0);
    const cur = () => M.LADDER[at.k], num = () => (ladderLook > 0.5 ? 'viio7/' : 'V7/') + cur().t;
    labels.push(...M.DIATONIC.map((d, i) => mark(rn(d.num), () => st.P(xs[i], -5.5, 0))),
      mark("disminuida: nunca se tonicia", () => st.P(xs[6] - 2, -8.5, 0), 'mark'),
      live(() => V(cardX + cx * s, 2.8 + 4 * s + 2.0, 0.4), () => `${rn(num())} = ${M.spell(M.KEY, num())} → ${rn(cur().t)}`, "vec red"));
    ups.push(s => {
      clk0 = M.clk(s, 'ladder'); at = M.ladderAt(s);
      const prev = (at.k + M.LADDER.length - 1) % M.LADDER.length, m = smooth(0, 0.2, at.u);
      cardX = lerp(cardAt(prev), cardAt(at.k), m); card.position.x = cardX;
      const showLt = ladderLook > 0.5, seen = at.u > 0.18;
      doms.forEach((g, i) => { g.visible = !showLt && seen && i === at.k; g.position.x = cardX; });
      lts.forEach((g, i) => { g.visible = showLt && seen && i === at.k; g.position.x = cardX; });
      const ti = M.DIATONIC.findIndex(d => d.num === cur().t), on = smooth(0.4, 0.5, at.u) * (1 - smooth(0.95, 1, at.u));
      tri.forEach((g, i) => paint(g, i === ti && on > 0.5 ? 'blue' : i === 6 ? 'dark' : 'ink'));
      const A = cst.P(cx, -3, 0.4).add(V(cardX, 0, 0)), B = st.P(xs[ti], 11, 0.4), g = smooth(0.25, 0.45, at.u) * (1 - smooth(0.92, 1, at.u));
      setArrow(down, A, B.sub(A).multiplyScalar(g), g);
    });
  }

  // ---------- 7.1 tonicization against modulation: two rows of chords, a short red span and a long blue one ----------
  {
    const X = ST.modul, bw = 2.2, x0 = X - (M.MODUL_SLOTS - 1) * bw / 2;
    const rows = [['tonicrow', M.MODUL.tonic, 2.0, "Tonicización", "G durante dos acordes; la frase termina con una cadencia en C"], ['modrow', M.MODUL.modul, -2.6, "Modulación", "una nueva tonalidad, G, confirmada por una cadencia en G"]].map(([key, R, y, title, sub]) => {
      const nums = R.nums, voiced = R.nums.map((n, i) => M.voiced(R.keys[i], n)), local = R.keys.every(k => k === M.KEY);
      const a = asm(key, root, { title, sub, sound: { play: prog(voiced, 'q') + ' ' + tok(voiced[voiced.length - 1], 'h'), bpm: 84 } });
      const blocks = R.nums.map((_, i) => { const b = part(a, box(bw - 0.2, 1.2, 0.5, 0.06), { pal: 'paper', tone: 'mid', name: rn(nums[i]), pos: [x0 + i * bw, y, 0] }); b.userData.home = null; return b; });
      const span = R.span, pal = local ? 'red' : 'blue';
      const yb = y + 1.05, ax = x0 + span[0] * bw - bw / 2 + 0.15, bx = x0 + span[1] * bw + bw / 2 - 0.15;
      rod(a, V(ax, yb, 0), V(bx, yb, 0), pal, local ? "Un tramo tonicizado" : "La nueva tonalidad", 0.06);
      rod(a, V(ax, yb - 0.35, 0), V(ax, yb, 0), pal, "Intervalo", 0.06); rod(a, V(bx, yb - 0.35, 0), V(bx, yb, 0), pal, "Intervalo", 0.06);
      labels.push(...nums.map((n, i) => mark(rn(n), () => V(x0 + i * bw, y, 0.4))), mark('C:', () => V(x0 - bw / 2 - 0.4, y, 0), 'tick'),
        mark(local ? "G, por un momento" : "G mayor a partir de aquí", () => V((ax + bx) / 2, yb + 0.6, 0), `vec ${pal}`),
        mark(title.toLowerCase() + ': ' + sub, () => V(x0 - bw / 2, y - 1.3, 0), 'board'));
      return { blocks };
    });
    ups.push(s => {
      const at = M.modulAt(s);
      rows.forEach(r => r.blocks.forEach((b, i) => { const on = i === at.k; b.material = shadeMat(on ? 'dark' : 'paper'); b.position.z = on ? -0.18 * ends(at.u, 0.12) : 0; }));
    });
  }

  // ---------- 7.2 part writing V7/V → V: four voices; F♯ rises to G (red), the seventh C falls to B (blue) ----------
  const graph = ({ X, chords, nums, key = M.KEY, asmKey, title, sub, ltKey, sevKey, ky = 0.2, base = 'G2', dx = 3.6, runKey }) => {
    const roleAt = (i, v) => M.role(key, nums[i], chords[i][v]);
    // a note is coloured by its own role, or by the role of the note it resolves from
    const colour = (i, v) => roleAt(i, v) === 'lt' || (i && roleAt(i - 1, v) === 'lt') ? 'red' : roleAt(i, v) === 'seventh' || (i && roleAt(i - 1, v) === 'seventh') ? 'blue' : 'ink';
    const A = asm(asmKey, root, { title, sub, sound: { play: prog(chords), bpm: 66 } });
    const vg = voices(A, { X, chords, colour, ky, base, dx, seg: (i, v) => roleAt(i, v) ? null : 'dark' });
    const ar = [];
    chords.forEach((c, i) => c.forEach((n, v) => { const r = roleAt(i, v); if (r && i + 1 < chords.length) {
      const a = asm(r === 'lt' ? ltKey : sevKey, root, r === 'lt' ? { title: "La sensible temporal", sub: `${T.show(n, false)}, un semitono por debajo de la fundamental del destino: sube`, sound: { play: `${n}h ${chords[i + 1][v]}h`, bpm: 72 } }
        : { title: "La séptima del acorde", sub: `${T.show(n, false)}: baja por grados conjuntos`, sound: { play: `${n}h ${chords[i + 1][v]}h`, bpm: 72 } });
      ar.push({ a: arrow(a, r === 'lt' ? 'red' : 'blue', { name: r === 'lt' ? "Sube un semitono" : "Baja un grado", r: 0.06, head: 0.32, headR: 0.15 }), A: vg.pts[i][v], B: vg.pts[i + 1][v], i, r, n, to: chords[i + 1][v] });
    } }));
    labels.push(...voiceLabels(vg, nums), ...ar.map(o => mark(`${T.show(o.n, false)} → ${T.show(o.to, false)}`, () => o.A.clone().lerp(o.B, 0.5).add(V(0, o.r === 'lt' ? -0.7 : 0.7, 0.3)), `vec ${o.r === 'lt' ? 'red' : 'blue'}`)));
    const slots = chords.length + 1;
    ups.push(s => {
      const at = M.slot(s, runKey, slots);
      vg.now(at.k, ends(at.u, 0.15));
      for (const o of ar) resolve(o.a, o.A, o.B, at.k === o.i ? smooth(0.5, 0.95, at.u) : at.k === o.i + 1 || at.k === o.i + 2 ? 1 : at.k > o.i + 2 && at.k === slots - 1 ? 1 - smooth(0, 0.6, at.u) : 0);
    });
    return vg;
  };
  graph({ X: ST.satb - 5.4, chords: M.SATB72.satb, nums: M.SATB72.nums, asmKey: 'satb72', title: "I, V7/V, V, I a cuatro voces", sub: "V7/V resuelve como lo hace cualquier séptima de dominante", ltKey: 'lt72', sevKey: 'sev72', runKey: 'satb' });

  // ---------- 7.2 a soprano with ♯4̂ → 5̂, and the bass under it implying V/V → V ----------
  {
    const X = ST.bass - 7.5, chords = M.BASS72.sop.map((n, i) => [n, M.BASS72.bass[i]]), names = ['soprano', 'bass'];
    const sA = asm('twovoice', root, { title: "Soprano y bajo", sub: "una melodía y la línea de bajo que la armoniza", sound: { play: `${M.BASS72.sop.map(n => n + 'q').join(' ')} ||| ${M.BASS72.bass.map(n => n + 'q').join(' ')}`, bpm: 76 } });
    const fi = M.BASS72.sop.findIndex(n => M.chromatic(n));
    const vg = voices(sA, { X, chords, dx: 3, ky: 0.2, base: 'G2', names, colour: (i, v) => v === 0 && (i === fi || i === fi + 1) ? (i === fi ? 'red' : 'blue') : 'ink', seg: (i, v) => v === 0 && i === fi ? null : 'dark' });
    const kA = asm('sharp4', root, { title: '♯4̂ → 5̂', sub: `${T.show(M.BASS72.sop[fi], false)} que sube a ${T.show(M.BASS72.sop[fi + 1], false)}: la sensible de V`, sound: { play: `${tok([M.BASS72.bass[fi], M.BASS72.sop[fi]])} ${tok([M.BASS72.bass[fi + 1], M.BASS72.sop[fi + 1]])}`, bpm: 66 } });
    const a = arrow(kA, 'red', { name: "Sube a 5̂", r: 0.06, head: 0.32, headR: 0.15 });
    labels.push(...vg.pts[0].map((p, v) => mark(names[v], () => V(vg.x0 - 0.1, p.y, 0), 'tick')), ...vg.cs.map(c => mark(c.c, () => V(vg.x1 + 1.3, c.at.y, 0), 'tick')),
      ...M.BASS72.nums.map((n, i) => mark(rn(n), () => V(vg.pts[i][0].x, vg.yLo - 1.0, 0))),
      mark('♯4\u0302 → 5\u0302', () => vg.pts[fi][0].clone().lerp(vg.pts[fi + 1][0], 0.5).add(V(0, 0.9, 0.3)), "vec red"));
    ups.push(s => {
      const at = M.slot(s, 'bass', chords.length + 1);
      vg.now(at.k, ends(at.u, 0.15));
      resolve(a, vg.pts[fi][0], vg.pts[fi + 1][0], at.k === fi ? smooth(0.5, 0.95, at.u) : at.k > fi ? (at.k === chords.length ? 1 - smooth(0, 0.6, at.u) : 1) : 0);
    });
  }

  // ---------- 7.3 vii°7/V and viiø7/V: thirds stacked on F♯, on the keyboard and as blocks ----------
  {
    const X = ST.lt, w = 0.9;
    const kA = asm('kblt', root, { title: "El teclado", sub: "el acorde aplicado, luego V" });
    const kb = keyboard(kA, { at: [X - 9.5, -1.2, 0], from: 'C4', to: 'G5', w });
    const sA = asm('stack', root, { title: "Terceras menores apiladas", sub: "fundamental, tercera y quinta: una tríada disminuida sobre la sensible de G" });
    const oA = asm('dim7', root, { title: "vii°7/V", sub: `${M.LT.o7.names.map(n => T.show(n + '4', false)).join(' ')}: tres terceras menores (totalmente disminuido)`, sound: { play: `${tok(M.LT.o7.notes)} ${tok(T.roman(M.KEY, 'V').notes)}`, bpm: 60 } });
    const hA = asm('half7', root, { title: "viiø7/V", sub: `${M.LT.h7.names.map(n => T.show(n + '4', false)).join(' ')}: una tercera mayor arriba (semidisminuido)`, sound: { play: `${tok(M.LT.h7.notes)} ${tok(T.roman(M.KEY, 'V').notes)}`, bpm: 60 } });
    const k = 0.5, cx = X + 3.4, semis = [M.stackSemis(M.LT.o7.names), M.stackSemis(M.LT.h7.names)];
    let y = -1.4;
    const blk = (A, h, y0, pal, name) => part(A, box(1.8, h - 0.08, 0.6, 0.06), { pal, tone: 'mid', name, pos: [cx, y0 + h / 2, 0], ex: [0.6, 0, 0] });
    part(sA, box(1.8, 0.3, 0.6, 0.06), { pal: 'red', tone: 'mid', name: `Fundamental: ${T.show(M.LT.o7.notes[0], false)}`, pos: [cx, y - 0.15, 0] });
    blk(sA, semis[0][0] * k, y, 'paper', "Tercera menor"); y += semis[0][0] * k;
    blk(sA, semis[0][1] * k, y, 'paper', "Tercera menor"); y += semis[0][1] * k;
    const top = [blk(oA, semis[0][2] * k, y, 'paper', "Tercera menor: la séptima disminuida"), blk(hA, semis[1][2] * k, y, 'blue', "Tercera mayor: la séptima menor")];
    let at = { half: false, v: 0 };
    const names = () => (at.half ? M.LT.h7 : M.LT.o7).notes;
    labels.push(...[0, 1, 2].map(i => live(() => V(cx + 1.4, -1.4 + semis[at.half ? 1 : 0].slice(0, i).reduce((a, b) => a + b, 0) * k + semis[at.half ? 1 : 0][i] * k / 2, 0.3), () => semis[at.half ? 1 : 0][i] === 3 ? 'm3' : 'M3', 'board')),
      ...[0, 1, 2, 3].map(i => live(() => V(cx - 1.3, -1.4 + semis[at.half ? 1 : 0].slice(0, i).reduce((a, b) => a + b, 0) * k, 0.3), () => T.show(names()[i], false), 'tick')),
      live(() => V(cx - 2.5, 4.6, 0.3), () => at.half ? `${rn('viiø7/V')}: semidisminuido` : `${rn('viio7/V')}: totalmente disminuido`, "vec red"),
      live(() => at.v > 0.55 ? V(X - 3, 2.6, 0) : null, () => `→ V: ${T.roman(M.KEY, 'V').names.map(n => T.show(n + '4', false)).join(' ')}`, "vec blue"));
    ups.push(s => {
      at = M.ltAt(s); kb.release();
      top[0].visible = !at.half; top[1].visible = at.half;
      const a = ends(at.v, 0.06) * (1 - smooth(0.5, 0.56, at.v)), b = smooth(0.56, 0.62, at.v) * (1 - smooth(0.94, 1, at.v));
      names().forEach(n => kb.press(n, a, M.chromatic(n) ? 'red' : 'dark'));
      if (b > 0.02) T.roman(M.KEY, 'V').notes.forEach(n => kb.press(n, b, 'blue'));
    });
  }

  // ---------- 7.4 part writing vii°7/V → V ----------
  graph({ X: ST.ltvl - 5.4, chords: M.SATB74.satb, nums: M.SATB74.nums, asmKey: 'satb74', title: "IV, vii°7/V, V, I a cuatro voces", sub: "cada voz de vii°7/V se mueve por grados conjuntos", ltKey: 'lt74', sevKey: 'sev74', runKey: 'ltvl' });

  // ---------- 7.4 the same resolution, right and wrong ----------
  {
    const X = ST.errors, dx = 4;
    const panels = [['right', M.ERRORS.right, X - 9, "Correcto", "F♯ sube a G, E♭ baja a D"], ['wrong', M.ERRORS.wrong, X + 1, "Dos errores", "la séptima salta hacia arriba; la sensible baja"]].map(([key, chords, x, title, sub]) => {
      const roleAt = (i, v) => M.role(M.KEY, M.ERRORS.nums[i], chords[i][v]);
      const A = asm(key, root, { title, sub, sound: { play: prog(chords, 'w'), bpm: 60 } });
      const bad = key === 'wrong';
      const vg = voices(A, { X: x, chords, dx, colour: (i, v) => { const r = roleAt(0, v); return r === 'lt' ? 'red' : r === 'seventh' ? (bad ? 'red' : 'blue') : 'ink'; }, seg: (i, v) => roleAt(i, v) ? (bad ? 'red' : null) : 'dark' });
      const ar = [];
      if (!bad) chords[0].forEach((n, v) => { const r = roleAt(0, v); if (r) ar.push({ a: arrow(A, r === 'lt' ? 'red' : 'blue', { name: r === 'lt' ? "Sube un semitono" : "Baja un grado", r: 0.06, head: 0.32, headR: 0.15 }), A: vg.pts[0][v], B: vg.pts[1][v] }); });
      labels.push(...voiceLabels(vg, M.ERRORS.nums, { left: !bad }), mark(title.toLowerCase(), () => V(x + dx / 2, vg.yLo - 2.1, 0), 'board'));
      if (bad) chords[0].forEach((n, v) => { const r = roleAt(0, v); if (r) labels.push(mark(`✕ ${T.show(n, false)} → ${T.show(chords[1][v], false)}`, () => vg.pts[1][v].clone().add(V(0.5, r === 'lt' ? -0.6 : 0.6, 0.3)), 'board')); });
      return { vg, ar };
    });
    ups.push(s => {
      const at = M.slot(s, 'errors', 3);
      for (const p of panels) { p.vg.now(at.k, ends(at.u, 0.15)); for (const o of p.ar) resolve(o.a, o.A, o.B, at.k === 0 ? smooth(0.5, 0.95, at.u) : at.k === 1 ? 1 : 1 - smooth(0, 0.6, at.u)); }
    });
  }

  return {
    labels,
    update(s, look) { ladderLook = look?.lt ?? 0; for (const f of ups) f(s); sounds(E); },
  };
}
