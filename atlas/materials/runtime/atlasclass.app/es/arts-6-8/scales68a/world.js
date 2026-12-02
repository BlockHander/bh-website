// The figure for scales, intervals and chords: one scene per idea along +x, the camera flying between them.
// Each scene is a paper treble staff above a keyboard (AP Music Theory's kit, ../staff.js); steps are arcs between
// keys; chords are notes stacked on the staff and blocks stacked in columns.
// Colour code: red is what the page is about (the note sounding, a half step, the interval's top note, the chord);
// blue the second thing (whole steps, the chord's other members). Every moving thing runs on loops that divide its
// scene's run; opening a breakdown plays it (staff.js sounds()).
import * as THREE from 'three';
import { staff, note, ledgers, accidental, keyboard, sounds } from '../staff.js';
import { V, mark, live, block, place, paint, ribbon, smooth, lerp } from '../arts.js';
import * as M from './model.js';

const { T } = M;
export const ST = { scale: 0, gmaj: 40, minor: 80, ivl: 120, triad: 160, prim: 200 };
const q = ns => ns.map(n => n + 'q').join(' ');

// a staff above a keyboard, centred on X
function pair(asm, root, X, key, { from = 'C4', to = 'C6', w = 0.8, length = 22 } = {}) {
  const sA = asm(`staff_${key}`, root, { title: "El pentagrama", sub: "clave de sol" });
  const st = staff(sA, { at: [X - length * 0.35, 3.0, -1.2], s: 0.7, length, clef: 'treble' });
  const kA = asm(`kb_${key}`, root, { title: "El teclado", sub: "cada tecla a un semitono de la siguiente" });
  const nk = T.parse(to).dia - T.parse(from).dia + 1;
  const kb = keyboard(kA, { at: [X - nk * w / 2, 0, 3.0], from, to, w });
  return { st, kb, sA, kA };
}
// an arc from key A to key B, lifted h at the middle
const arcPts = (A, B, h) => Array.from({ length: 9 }, (_, i) => { const t = i / 8; return V(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t)); });
// a scale climbing the staff and the keys, its steps arcing as they are taken
function climbScene(asm, root, X, key, sc, title, sub, labels, ups, opts) {
  const { st, kb } = pair(asm, root, X, key, opts);
  const A = asm(key, root, { title, sub, sound: { play: q(sc), bpm: 120 } });
  const xs = sc.map((_, i) => 4 + i * 2.2);
  const notes = sc.map((n, i) => { const g = note(A, { value: 'q', s: 0.7, name: T.show(n) }); g.position.copy(st.NP(xs[i], n, 0.08)); ledgers(st, A, xs[i], st.stepOf(n)); const p = T.parse(n); if (p.acc) accidental(st, A, xs[i], st.stepOf(n), p.acc, { pal: 'ink' }); return g; });
  const kinds = M.steps(sc), arcs = kinds.map((k, i) => { const r = ribbon(A, { n: 24, r: 0.06, pal: k === 'H' ? 'red' : 'blue', name: k === 'H' ? "Semitono" : "Tono" }); r.set(arcPts(kb.top(sc[i]), kb.top(sc[i + 1]), k === 'H' ? 0.9 : 1.5)); return r; });
  labels.push(...kinds.map((k, i) => live(() => { const a = kb.top(sc[i]), b = kb.top(sc[i + 1]); return arcs[i].m.visible ? a.clone().lerp(b, 0.5).add(V(0, k === 'H' ? 1.3 : 1.9, 0)) : null; }, () => k, k === 'H' ? "vec red" : "vec blue")));
  let c = { k: 0 };
  labels.push(live(() => notes[c.k].position.clone().add(V(0, -1.4, 0.3)), () => T.show(sc[c.k], false), "vec red"));
  ups.push(s => {
    c = M.climb(s, key, sc); kb.release();
    notes.forEach((g, i) => paint(g, i === c.k && !c.done ? 'red' : 'ink'));
    if (!c.done) kb.press(sc[c.k], smooth(0, 0.15, c.u) * (1 - smooth(0.75, 1, c.u)), 'red');
    arcs.forEach((a, i) => { a.m.visible = i < c.k || c.done; });
  });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: C major, whole and half steps arcing between keys ----------
  climbScene(asm, root, ST.scale, 'scale', M.C_MAJ, "La escala de C mayor", "W W H W W W H, todas teclas blancas", labels, ups, { from: 'C4', to: 'E5' });
  // ---------- 6.1 G major: the same pattern needs F♯ ----------
  climbScene(asm, root, ST.gmaj, 'gmaj', M.G_MAJ, "La escala de G mayor", "el mismo patrón desde G: su 7.ª nota es F♯", labels, ups, { from: 'E4', to: 'A5' });
  // ---------- 6.2 A natural minor ----------
  climbScene(asm, root, ST.minor, 'minor', M.A_MIN, "La escala de A menor natural", "W H W W H W W, todas teclas blancas", labels, ups, { from: 'F3', to: 'B4' });

  // ---------- 6.3 intervals: C held, the top note climbing; count the letters ----------
  {
    const X = ST.ivl, { st, kb } = pair(asm, root, X, 'ivl', { from: 'C4', to: 'E5', length: 16 });
    const bA = asm('bottom', root, { title: "La nota de abajo", sub: "C, sostenida" });
    const lo = note(bA, { value: 'w', s: 0.7, name: "C4" }); lo.position.copy(st.NP(8, M.IVL_FROM, 0.08)); ledgers(st, bA, 8, st.stepOf(M.IVL_FROM));
    const tA = asm('top', root, { title: "La nota de arriba", sub: "un paso más arriba cada vez", sound: { play: M.IVL_TO.map(n => `[${M.IVL_FROM} ${n}]h`).join(' '), bpm: 70 } });
    const hi = note(tA, { value: 'w', s: 0.7, pal: 'red', name: "La nota de arriba" });
    const r = ribbon(tA, { n: 24, r: 0.06, pal: 'red', name: "El intervalo" });
    let c = { k: 0 };
    labels.push(live(() => hi.position.clone().add(V(2.2, 0, 0.3)), () => { const i = M.ivlOf(M.IVL_FROM, M.IVL_TO[c.k]); return `una ${M.NUMBER[i.size]}: ${i.semis} semitonos`; }, "vec red"));
    ups.push(s => {
      c = M.ivlAt(s); const n = M.IVL_TO[c.k], on = smooth(0, 0.12, c.u) * (1 - smooth(0.9, 1, c.u));
      hi.position.copy(st.NP(8 + (c.k === 0 ? 1.3 : 0), n, 0.1));               // a 2nd is written beside, not on top
      kb.release(); kb.press(M.IVL_FROM, on, 'blue'); kb.press(n, on, 'red');
      r.set(arcPts(kb.top(M.IVL_FROM), kb.top(n), 1.2 + 0.25 * c.k));
    });
  }

  // ---------- 6.4 triads: root, third and fifth stacked; major and minor in turn ----------
  {
    const X = ST.triad, { st, kb } = pair(asm, root, X, 'triad', { from: 'F3', to: 'E5', length: 16 });
    const tA = asm('triads', root, { title: "Una tríada", sub: "tres notas apiladas en terceras: fundamental, tercera, quinta", sound: { play: M.TRIADS.map(t => `[${t.notes.join(' ')}]h`).join(' '), bpm: 90 } });
    const nts = [0, 1, 2].map(j => note(tA, { value: 'w', s: 0.7, pal: j === 0 ? 'red' : 'blue', name: ["Raíz", "Tercero", "Quinta"][j] }));
    const leds = M.TRIADS.map(t => { const ls = ledgers(st, tA, 8, st.stepOf(t.notes[0])); ls.forEach(m => { m.userData.home = null; }); return ls; });
    let c = { k: 0 };
    labels.push(live(() => st.NP(11, 'B5', 0.3), () => M.triadName(M.TRIADS[c.k]), "vec red"),
      ...['root', '3rd', '5th'].map((w, j) => live(() => nts[j].position.clone().add(V(-1.6, 0, 0.3)), () => w, 'tick')));
    ups.push(s => {
      c = M.triadAt(s); const t = M.TRIADS[c.k], on = smooth(0, 0.1, c.u) * (1 - smooth(0.9, 1, c.u));
      nts.forEach((g, j) => g.position.copy(st.NP(8, t.notes[j], 0.1)));
      leds.forEach((ls, i) => ls.forEach(m => { m.visible = i === c.k; }));
      kb.release(); t.notes.forEach((n, j) => kb.press(n, on, j === 0 ? 'red' : 'blue'));
    });
  }

  // ---------- 6.5 the primary chords: I, IV and V of C major, as stacked blocks, played I–IV–V–I ----------
  {
    const X = ST.prim;
    const kA = asm('kb_prim', root, { title: "El teclado", sub: "C4 a E5" });
    const kb = keyboard(kA, { at: [X - 5.6, 0, 3.0], from: 'C4', to: 'E5', w: 0.8 });
    const cA = asm('primary', root, { title: "Los acordes principales", sub: "I, IV y V: construidos sobre las notas 1.ª, 4.ª y 5.ª de la escala", sound: { play: M.PROG.map(i => `[${M.PRIMARY[i].notes.join(' ')}]h`).join(' '), bpm: 80 } });
    const cols = M.PRIMARY.map((ch, i) => ch.notes.map((n, j) => { const b = block(cA, j === 0 ? 'ink' : 'paper', `${ch.num}: ${T.show(n, false)}`); place(b, X - 5 + i * 4, X - 2.4 + i * 4, 2.6 + j * 1.3, 3.7 + j * 1.3, -0.6, 0.6); return b; }));
    let c = { k: 0 };
    labels.push(...M.PRIMARY.map((ch, i) => mark(`${ch.num}<br><i>${ch.notes.map(n => T.show(n, false)).join(' ')}</i>`, V(X - 4.6 + i * 4, 7.4, 0), 'board')));
    ups.push(s => {
      c = M.progAt(s); const i = M.PROG[c.k], on = smooth(0, 0.1, c.u) * (1 - smooth(0.9, 1, c.u));
      cols.forEach((col, ci) => col.forEach((b, j) => { paint(b, ci === i ? (j === 0 ? 'red' : 'blue') : j === 0 ? 'ink' : 'paper'); b.position.z = ci === i ? 0.6 * on : 0; }));
      kb.release(); M.PRIMARY[i].notes.forEach((n, j) => kb.press(n, on, j === 0 ? 'red' : 'blue'));
    });
  }

  return { labels, update: (s, look) => { for (const fn of ups) fn(s, look); sounds(E); } };
}
