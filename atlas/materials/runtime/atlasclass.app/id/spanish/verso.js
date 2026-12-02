// The Spanish literature kit, shared by every chapter of AP Spanish Literature and Culture (at runtime ../verso.js): the
// shapes verse and drama take in the figures. A line of verse is a row of syllable blocks (an octosílabo is eight, an
// endecasílabo eleven), its stressed syllables raised; a sonnet is fourteen bars in four stanzas (4 + 4 + 3 + 3) with its
// rhymes tied by arcs; a play is a paper stage. Prose passages are leaves from ../text.js; places are ../maps.js.
// Colour code as in every chapter: red what the page is about, blue the second thing; the rest paper.
import * as THREE from 'three';
import { part, box, liveTube, shadeMat, V } from './engine/parts.js';

const mats = {}, mat = pal => mats[pal] ??= shadeMat(pal);
const SYL = new THREE.BoxGeometry(1, 1, 1);

// A line of verse as n syllable blocks along +x from pos, each w wide; stress: the 1-based syllables that carry an accent
// (raised to 1.6× height). Returns { group, blocks, width, at(i) → the top of syllable i (0-based), mark(i, pal), show(k) → only
// the first k blocks visible (counting them out) }.
export function verso(parent, n, { pos = [0, 0, 0], w = 0.42, gap = 0.08, h = 0.3, stress = [], pal = 'paper', name = i => `Suku kata ${i + 1}` } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  const blocks = Array.from({ length: n }, (_, i) => {
    const hi = stress.includes(i + 1) ? 1.6 : 1, m = part(g, SYL, { pal, tone: stress.includes(i + 1) ? 'mid' : 'lo', name: typeof name === 'function' ? name(i) : name, pos: [i * (w + gap) + w / 2, h * hi / 2, 0] });
    m.scale.set(w, h * hi, w * 0.9); m.userData.hi = h * hi; return m;
  });
  return {
    group: g, blocks, width: n * (w + gap) - gap,
    at: i => g.localToWorld(V(blocks[i].position.x, blocks[i].userData.hi + 0.12, 0)),
    mark(i, p = 'red') { blocks[i].material = mat(p); },
    show(k) { blocks.forEach((b, i) => { b.visible = i < k; }); },
  };
}

// A poem standing as a leaf of bars grouped into stanzas: sizes like [4, 4, 3, 3] (a sonnet) or [4, 4, 4] (redondillas);
// lens: each line's length in characters (bars as long as the real lines). Facing +z like ../text.js leaf().
// Returns { group, bars, height, at(i) → the right end of line i, left(i) → its left end, mark(i, pal) }.
export function estrofas(parent, sizes, lens, { pos = [0, 0, 0], width = 5, gap = 0.34, stanzaGap = 0.3, pad = 0.45, name = "Puisinya", lineName = i => `Garis ${i + 1}` } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  const n = sizes.reduce((a, b) => a + b, 0), most = Math.max(...lens), h = n * gap + (sizes.length - 1) * stanzaGap + 2 * pad;
  part(g, box(width + 2 * pad, h, 0.12, 0.03), { pal: 'paper', tone: 'lo', name, pos: [0, h / 2, 0] });
  const ys = []; let y = h - pad, k = 0;
  sizes.forEach((s, j) => { for (let i = 0; i < s; i++, k++) { ys.push(y - gap / 2); y -= gap; } if (j < sizes.length - 1) y -= stanzaGap; });
  const bars = ys.map((yy, i) => {
    const L = width * (lens[i] ?? most) / most;
    const b = part(g, box(L, gap * 0.36, 0.06, 0.01), { pal: 'base', tone: 'lo', name: lineName(i), pos: [-width / 2 + L / 2, yy, 0.08] });
    b.userData.L = L; return b;
  });
  return {
    group: g, bars, height: h,
    at: i => g.localToWorld(V(bars[i].position.x + bars[i].userData.L / 2 + 0.18, bars[i].position.y, 0.1)),
    left: i => g.localToWorld(V(-width / 2 - 0.18, bars[i].position.y, 0.1)),
    mark(i, p = 'red') { bars[i].material = mat(p === 'paper' ? 'base' : p); },
  };
}

// An arc tying two points (two rhyming line ends, a cause and its echo), bulging out by `out` along dir; grown with set(u).
export function lazo(parent, { pal = 'red', tone = 'hi', r = 0.035, n = 40, name = "Rima" } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone, name }), q = Array.from({ length: n + 1 }, () => V());
  m.userData.home = null; m.visible = false;
  // A, B: world points; out: how far the arc bows (along dir, default +x); u: how much of it is drawn (0..1)
  m.set = (A, B, out = 0.6, u = 1, dir = V(1, 0, 0)) => {
    m.visible = u > 0.01; if (!m.visible) return;
    for (let i = 0; i <= n; i++) { const t = u * i / n; q[i].lerpVectors(A, B, t).addScaledVector(dir, out * 4 * t * (1 - t)); }
    geo.update(q);
  };
  return m;
}

// A stage, its front edge along +z: the boards (w × d), a back wall and two wings; the actors stand on y = top.
// Returns { group, top, front(x) → a point at the front edge }.
export function escenario(parent, { pos = [0, 0, 0], w = 10, d = 6, wall = 3.4, name = "Panggung" } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  const top = 0.5;
  part(g, box(w, top, d, 0.04), { pal: 'base', tone: 'lo', name, pos: [0, top / 2, 0] });
  part(g, box(w, wall, 0.14, 0.03), { pal: 'paper', tone: 'lo', name: "Dinding belakang", pos: [0, top + wall / 2, -d / 2 + 0.07] });
  for (const s of [-1, 1]) part(g, box(0.14, wall, d * 0.4, 0.03), { pal: 'paper', tone: 'lo', name: "Sebuah sayap", pos: [s * (w / 2 - 0.07), top + wall / 2, -d * 0.3] });
  return { group: g, top, front: x => g.localToWorld(V(x, top, d / 2)) };
}
