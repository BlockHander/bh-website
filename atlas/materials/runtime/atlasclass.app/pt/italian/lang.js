// The world-language kit, shared by AP Spanish and every world-language course after it (French, German, Italian,
// Chinese, Japanese): at runtime ../lang.js, copied into each course by tools/build.mjs as CSP gets CSA's cs.js. It holds
// no words of any language: a chapter passes its own words, and its labels carry them as HTML. It draws over
// literature's text.js (a passage as a leaf of paper, pawns, blocks, fading materials) and calculus's kit.js (rods);
// maps come from history/maps.js over world/geo.js (../maps.js). The shapes the units share:
//   tiles     a sentence as a row of paper tiles, one per word, each with two studs (gender, number) that light
//   reorder   the same tiles slid from one word order to another (German verb-second and verb-final, a split prefix)
//   timeline  a time strip (past, now, future) for tense and aspect: points, spans and a moving now
//   switches  a rail of levers, each a trigger that flips a clause from one mood to the other
//   board     a conjugation board: rows (persons) × columns (tenses, verbs or forms), each cell a raised tile
//   register  two pawns on a floor strip: the gap between them is the register (close: informal; far: formal)
//   stack     a paper stack: the sheets of an email, an essay or a presentation, lifting and fanning out
//   columns   two columns of blocks with ties between matching rows: a cultural comparison
// Colour code, the same in every language: red is the form the page tests (the agreeing ending, the trigger, the
// subjunctive, the formal register, the part of a task); blue is what it answers to (the noun it agrees with, the
// indicative, the other culture). A chapter's world.js says what red and blue mean on its pages.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from './engine/parts.js';
import { rod, setRod } from './kit.js';
import { smooth, ends, lerp, mark, live, slab, block, place, fader, setFade, pawn, leaf, swarm, pawns } from './text.js';

export { smooth, ends, lerp, mark, live, slab, block, place, fader, setFade, pawn, leaf, swarm, pawns, rod, setRod, V };
export const group = (parent, pos = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...pos); parent.add(g); return g; };
// a mesh's material by palette name (cached), for lighting a tile or a cell red or blue and back
const mats = {};
export const paint = (m, pal) => { m.material = mats[pal] ??= shadeMat(pal); };
export const show = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };

// ---------- tiles: a sentence, one tile per word, lying in the xz plane facing up (read from above, or from the front) ----------
// words: their lengths set the widths (a string, or a number of characters). Each tile has two studs on its front edge:
// stud 0 marks gender, stud 1 number; paint them to show agreement. Returns { group, tiles, at(i, y), x(i), w(i),
// paint(i, pal), stud(i, k, pal), lift(i, y), width }.
export function tiles(parent, words, { at = [0, 0, 0], unit = 0.24, pad = 0.5, gap = 0.22, h = 0.28, d = 1.1, pal = 'paper', name = i => `Palavra ${i + 1}`, studs = true } = {}) {
  const g = group(parent, at), ws = words.map(w => (typeof w === 'number' ? w : [...String(w)].length) * unit + pad);
  const width = ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1);
  let x = -width / 2;
  const T = ws.map((w, i) => {
    const t = group(g, [x + w / 2, 0, 0]); x += w + gap;
    const body = part(t, box(w, h, d, 0.05), { pal, tone: 'mid', name: name(i), pos: [0, h / 2, 0], ex: [0, 0.5, 0] });
    const st = studs ? [-1, 1].map(k => part(t, cyl(0.09, 0.08, 18), { pal: 'base', tone: 'lo', name: name(i), pos: [k * 0.2, h + 0.04, d / 2 - 0.2], ex: [0, 0.5, 0] })) : [];
    return { g: t, body, st, w };
  });
  return {
    group: g, tiles: T, width,
    x: i => g.position.x + T[i].g.position.x, w: i => T[i].w,
    at: (i, y = 0.6) => g.localToWorld(V(T[i].g.position.x, T[i].g.position.y + h + y, 0)),
    paint: (i, p) => paint(T[i].body, p),
    stud: (i, k, p) => T[i].st[k] && paint(T[i].st[k], p),
    lift: (i, y) => { T[i].g.position.y = y; },
    gap,
  };
}

// ---------- reorder: slide a tiles() row from one word order to another, u 0 → 1 ----------
// from, to: tile indices in reading order; a tile left out of an order is folded away there (a prefix still on its verb,
// a word that only one order has). Each order is packed gap-spaced and centred; a tile that moves arcs up over the
// others by `hop`, so the reader can follow it. Call it every frame (it sets x, y and scale); lift() after it adds to y.
export function reorder(T, from, to, u, { hop = 0.9, gap = T.gap } = {}) {
  const slots = order => { const w = order.reduce((a, i) => a + T.w(i), 0) + gap * (order.length - 1); let x = -w / 2; const X = {}; for (const i of order) { X[i] = x + T.w(i) / 2; x += T.w(i) + gap; } return X; };
  const A = slots(from), B = slots(to), s = smooth(0, 1, u);
  T.tiles.forEach((t, i) => {
    const a = A[i], b = B[i];
    if (a === undefined && b === undefined) { show(t.g, 0); return; }
    show(t.g, a === undefined ? s : b === undefined ? 1 - s : 1);
    t.g.position.x = a === undefined ? b : b === undefined ? a : lerp(a, b, s);
    t.g.position.y = a !== undefined && b !== undefined && Math.abs(a - b) > 1e-3 ? hop * Math.sin(Math.PI * s) : 0;
  });
}

// ---------- timeline: a paper strip along x from `from` to `to` (in any unit: days, steps), now at 0 ----------
// Returns { group, X(t), P(t, y), point(parent, t, opts) → a post with a round head, span(parent, opts) → a bar placed per
// frame by set(t0, t1) }. The now tick is a taller post (now: false for a strip with no present, e.g. hours of a day).
export function timeline(parent, { at = [0, 0, 0], from = -1, to = 1, width = 16, name = "A linha do tempo", now = true } = {}) {
  const g = group(parent, at), X = t => (t - (from + to) / 2) / (to - from) * width;
  slab(g, width + 1, 0.16, 1.4, [0, 0.08, 0], { pal: 'base', tone: 'lo', name });
  if (now) part(g, box(0.1, 0.9, 0.1, 0.02), { pal: 'ink', tone: 'mid', name: "Agora", pos: [X(0), 0.45, 0.5] });
  return {
    group: g, X, P: (t, y = 0.3) => g.localToWorld(V(X(t), y, 0)),
    // h: the post's height, taller to stand clear of stacked spans
    point(p, t, { pal = 'red', name: n = "Um acontecimento", h = 0.6 } = {}) {
      const q = group(p, [at[0] + X(t), at[1], at[2]]);
      part(q, cyl(0.04, h, 10), { pal: 'dark', tone: 'mid', name: n, pos: [0, 0.16 + h / 2, 0] });
      part(q, new THREE.SphereGeometry(0.2, 18, 12), { pal, tone: 'hi', name: n, pos: [0, 0.22 + h, 0] });
      return q;
    },
    span(p, { pal = 'blue', name: n = "Um intervalo de tempo", y = 0.24, d = 0.7 } = {}) {
      const m = block(p, pal, n); m.set = (t0, t1) => { place(m, at[0] + X(t0), at[0] + X(t1), at[1] + y - 0.1, at[1] + y + 0.1, at[2] - d / 2, at[2] + d / 2); m.visible = t1 - t0 > 1e-3; }; return m;
    },
  };
}

// ---------- switches: a rail of n levers; set(i, u) throws lever i from off (u = 0, tilted back) to on (u = 1) ----------
// Each lever is its own group (name it with names(i)); a lit lever is painted red by the chapter.
export function switches(parent, n, { at = [0, 0, 0], gap = 2.2, names = i => `Switch ${i + 1}`, pal = 'paper' } = {}) {
  const g = group(parent, at), w = gap * n;
  slab(g, w, 0.3, 1.2, [0, 0.15, 0], { pal: 'base', tone: 'lo', name: "O trilho" });
  const L = Array.from({ length: n }, (_, i) => {
    const piv = group(g, [-w / 2 + gap * (i + 0.5), 0.3, 0]);
    part(piv, cyl(0.07, 1.1, 14), { pal: 'dark', tone: 'mid', name: names(i), pos: [0, 0.55, 0] });
    const knob = part(piv, new THREE.SphereGeometry(0.22, 18, 12), { pal, tone: 'hi', name: names(i), pos: [0, 1.15, 0] });
    return { piv, knob };
  });
  return {
    group: g, levers: L,
    set: (i, u) => { L[i].piv.rotation.z = lerp(0.5, -0.5, u); },
    paint: (i, p) => paint(L[i].knob, p),
    at: (i, y = 1.7) => g.localToWorld(V(-w / 2 + gap * (i + 0.5), y, 0)),
  };
}

// ---------- board: a conjugation board, rows × cols cells on a base, lying in the xz plane (row 0 at the back) ----------
// Returns { group, cell(r, c), at(r, c, y), paint(r, c, pal), raise(r, c, y), head(c, y) → above a column, row(r) → left of a row }.
export function board(parent, rows, cols, { at = [0, 0, 0], cw = 2.4, ch = 1.0, gap = 0.14, pal = 'paper', name = (r, c) => `Forma ${r + 1}.${c + 1}` } = {}) {
  const g = group(parent, at), W = cols * (cw + gap) + gap, D = rows * (ch + gap) + gap;
  slab(g, W + 0.4, 0.16, D + 0.4, [0, 0.08, 0], { pal: 'base', tone: 'lo', name: "O tabuleiro" });
  const cx = c => -W / 2 + gap + (c + 0.5) * (cw + gap) - gap / 2, cz = r => -D / 2 + gap + (r + 0.5) * (ch + gap) - gap / 2;
  const C = Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => {
    const m = part(g, box(cw, 0.22, ch, 0.04), { pal, tone: 'mid', name: name(r, c), pos: [cx(c), 0.27, cz(r)], ex: [0, 0.4, 0] });
    m.userData.home = null; return m;
  }));
  return {
    group: g, cell: (r, c) => C[r][c],
    at: (r, c, y = 0.5) => g.localToWorld(V(cx(c), C[r][c].position.y + y, cz(r))),
    paint: (r, c, p) => paint(C[r][c], p),
    raise: (r, c, y) => { C[r][c].position.y = 0.27 + y; },
    head: (c, y = 0.4) => g.localToWorld(V(cx(c), y, -D / 2 - 0.5)),
    row: r => g.localToWorld(V(-W / 2 - 0.4, 0.4, cz(r))),
  };
}

// ---------- register: two people on a floor strip; set(gap) stands them gap apart (close: informal, far: formal) ----------
export function register(parent, { at = [0, 0, 0], length = 10, a = "Alto-falante", b = "Ouvinte", pa = 'blue', pb = 'paper' } = {}) {
  const g = group(parent, at);
  slab(g, length, 0.12, 1.6, [0, 0.06, 0], { pal: 'base', tone: 'lo', name: "A distância entre eles" });
  const A = pawn(g, { pal: pa, name: a, s: 1.8, pos: [-1, 0.12, 0] }), B = pawn(g, { pal: pb, name: b, s: 1.8, pos: [1, 0.12, 0] });
  A.userData.home = null; B.userData.home = null;
  const span = block(g, 'red', "A diferença: o registro");
  return {
    group: g, A, B,
    set(gap, shown = 1) { A.position.x = -gap / 2; B.position.x = gap / 2; place(span, -gap / 2 + 0.35, gap / 2 - 0.35, 0.12, 0.2, -0.15, 0.15); span.visible = shown > 0.5 && gap > 0.8; },
    at: (k, y = 1.6) => g.localToWorld(V(k ? B.position.x : A.position.x, y, 0)),
  };
}

// ---------- stack: a paper stack of n sheets (an email's parts, an essay's paragraphs, a presentation's sections) ----------
// set(k, u): sheet k lifts and slides out to the right by u (0: in the stack); paint(k, pal); at(k) → its front edge.
export function stack(parent, n, { at = [0, 0, 0], w = 4.2, d = 5.6, t = 0.12, gap = 0.06, names = k => `Folha ${k + 1}`, pal = 'paper', out = 5 } = {}) {
  const g = group(parent, at);
  const S = Array.from({ length: n }, (_, k) => {
    const m = part(g, box(w, t, d, 0.02), { pal, tone: 'mid', name: names(k), pos: [0, (n - 1 - k) * (t + gap) + t / 2, 0], ex: [0, 0.3, 0] });
    m.userData.home = null; m.base = m.position.y; return m;
  });
  return {
    group: g, sheets: S,
    // lifted first, then slid out, so it clears the sheets above it
    set: (k, u) => { const m = S[k]; m.position.set(out * smooth(0.3, 1, u), m.base + 0.7 * smooth(0, 0.3, u), 0); },
    paint: (k, p) => paint(S[k], p),
    at: (k, dy = 0.3) => g.localToWorld(V(S[k].position.x + w / 2 + 0.3, S[k].position.y + dy, S[k].position.z)),
  };
}

// ---------- columns: two columns of n blocks (left: one culture or source, right: the other), ties between rows ----------
// tie(i, u) grows row i's tie from left to right (0: none); paint(side, i, pal); at(side, i) → beside a block.
export function columns(parent, n, { at = [0, 0, 0], apart = 7, w = 3.4, h = 0.9, d = 1.4, gap = 0.3, names = (s, i) => `${s ? "Certa" : "Esquerda"} ${i + 1}`, pals = ['blue', 'paper'] } = {}) {
  const g = group(parent, at), y = i => (n - 1 - i) * (h + gap) + h / 2 + 0.2;
  slab(g, apart + w + 1.2, 0.2, d + 1, [0, 0.1, 0], { pal: 'base', tone: 'lo', name: "A comparação" });
  const B = [0, 1].map(s => Array.from({ length: n }, (_, i) => part(g, box(w, h, d, 0.05), { pal: pals[s], tone: 'mid', name: names(s, i), pos: [(s ? 1 : -1) * apart / 2, y(i), 0], ex: [(s ? 1 : -1) * 0.6, 0, 0] })));
  const T = Array.from({ length: n }, (_, i) => rod(g, { r: 0.06, pal: 'red', name: `Laço ${i + 1}` }));
  const A = V(), Bp = V();
  return {
    group: g,
    tie(i, u) {
      T[i].visible = u > 0.01; if (!T[i].visible) return;
      A.set(-apart / 2 + w / 2, y(i), 0); Bp.set(lerp(-apart / 2 + w / 2 + 0.01, apart / 2 - w / 2, u), y(i), 0); setRod(T[i], A, Bp);
    },
    paint: (s, i, p) => paint(B[s][i], p),
    at: (s, i, dx = 0) => g.localToWorld(V((s ? 1 : -1) * (apart / 2 + w / 2 + 0.3) + dx, y(i), 0)),
    top: (s, dy = 0.8) => g.localToWorld(V((s ? 1 : -1) * apart / 2, y(0) + dy, 0)),
  };
}
