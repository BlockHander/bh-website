// The Latin kit, shared by every chapter of AP Latin (at runtime ../latin.js): the shapes Latin takes in the figures.
// A line of verse is a row of paper blocks, one per sounded syllable, a long syllable twice as wide as a short, so every
// foot (a dactyl, long-short-short, or a spondee, long-long) is the same width: the hexameter's even beat made solid.
// A sentence is a row of word tiles, each as wide as its word; words that agree are joined by an arch over the row.
// A place is a plate cut to its outline. Colour code, the same in every chapter: red is what the page is about (the
// long syllables, the noun and the adjective that agree, the verb that governs); blue the second thing (the shorts,
// a second pair, the clause it introduces); paper the rest. A world.js states what red and blue mean on its pages.
// Passages as leaves of paper come from AP Literature's kit (../text.js); maps from US history's (../maps.js over
// ../geo.js, world history's Mediterranean); the texts and the scansion from ./texts.js and ./meter.js.
import * as THREE from 'three';
import { part, box, shadeMat, V } from './engine/parts.js';

const unitBox = new THREE.BoxGeometry(1, 1, 1);

// A line of verse, scanned (meter.js scan(), with one fitting pattern): blocks along +x from `at`, standing on y = 0,
// unit: the width of a short syllable. Feet are separated by `gap`. Elided syllables (no time of their own) hang as thin
// ghost slabs over the join where they would have been. Returns { group, blocks, ghosts, x(i), foot(f) → [x0, x1],
// cut: the x of the caesura (or null), width, top(i) → the world point over syllable i }. pal(i, long) colours a block.
export function meterRow(parent, r, { at = [0, 0, 0], unit = 0.5, h = 0.5, d = 0.7, gap = 0.28, name = "El verso", pal = (i, long) => long ? 'red' : 'paper', ghost = 0.35 } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  const feet = r.feet, long = new Set(), xs = [], ws = [], blocks = [], ghosts = [], span = [];
  feet.forEach(f => f.forEach((i, j) => { if (f.length === 2 || j === 0) long.add(i); }));
  let x = 0;
  feet.forEach((f, fi) => {
    const x0 = x;
    f.forEach((i, j) => {
      const last = fi === 5 && j === 1, w = (long.has(i) && !last) || (last && f.length === 2) ? 2 * unit : unit;
      const m = part(g, box(w - 0.06, h, d, 0.04), { pal: pal(i, long.has(i)), tone: 'mid', name: `${r.syl[i].t || 'syllable'}: ${long.has(i) ? 'long' : 'short'}`, pos: [x + w / 2, h / 2, 0], ex: [0, 0.5 + 0.1 * j, 0] });
      xs[i] = x + w / 2; ws[i] = w; blocks[i] = m; x += w;
    });
    span.push([x0, x]); x += gap;
  });
  const width = x - gap;
  // elided syllables sit between the last sounded syllable of their word and the next
  for (const e of r.elided) {
    const before = r.syl.filter(s => s.w === e.w).pop() ?? r.syl.filter(s => s.w < e.w).pop(), next = r.syl.find(s => s.w > e.w);
    const gx = before && next ? (xs[before.i] + xs[next.i]) / 2 : before ? xs[before.i] : 0;
    const m = part(g, box(unit * 0.8, h * 0.5, d * 0.6, 0.03), { pal: 'paper', tone: 'lo', name: `«${e.t}»: elidido`, pos: [gx, h * 1.75, 0], mat: shadeMat('paper', { opacity: ghost }), ex: [0, 0.4, 0] });
    ghosts.push(m);
  }
  const cut = r.caesura ? xs[r.caesura.after] + ws[r.caesura.after] / 2 : null;   // the word end inside its foot
  return {
    group: g, blocks, ghosts, width, cut, long,
    x: i => xs[i], foot: f => span[f],
    top: (i, y = 0.3) => g.localToWorld(V(xs[i], h + y, 0)),
    at: (x, y = 0, z = 0) => g.localToWorld(V(x, y, z)),
  };
}

// a block moved and sized by update: place(m, x0, x1, y0, y1, z0, z1)
export function slabOf(parent, pal, name, { tone = 'mid', opacity } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}

// A sentence as word tiles in a row along +x from `at`, lying flat (y = 0) and facing up, each `cw` wide per letter
// (min `min`), with `gap` between. words: strings; pal(i) colours a tile. Returns { group, tiles, at(i) → the world
// point over tile i's centre, x(i), width }.
export function tileRow(parent, words, { at = [0, 0, 0], cw = 0.17, min = 0.7, h = 0.22, d = 0.9, gap = 0.18, pal = () => 'paper', name = w => `“${w}”`, ex = () => [0, 0.4, 0] } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  let x = 0; const xs = [], ws = [];
  const tiles = words.map((w, i) => {
    const W = Math.max(min, w.length * cw), m = part(g, box(W, h, d, 0.05), { pal: pal(i), tone: 'mid', name: name(w, i), pos: [x + W / 2, h / 2, 0], ex: ex(i) });
    xs[i] = x + W / 2; ws[i] = W; x += W + gap; return m;
  });
  return { group: g, tiles, width: x - gap, x: i => xs[i], w: i => ws[i], at: (i, y = 0.2) => g.localToWorld(V(xs[i], h + y, 0)) };
}

// an arch from A to B, rising h above the higher end: the bond between words that agree (or a verb and what it governs)
export function arch(parent, A, B, { h = 1, r = 0.045, pal = 'red', tone = 'hi', name = "Concordancia" } = {}) {
  const top = Math.max(A.y, B.y) + h, c = new THREE.CubicBezierCurve3(A.clone(), V(A.x, top, A.z), V(B.x, top, B.z), B.clone());
  const m = part(parent, new THREE.TubeGeometry(c, 40, r, 8), { pal, tone, name });
  m.curve = c; return m;
}

// A plate cut to an outline: pts [[x, z], …] in world units (counter-clockwise seen from above), extruded `depth` up
// from y; for a coast, an island, a wall's plan. Returns the mesh.
export function plate(parent, pts, { y = 0, depth = 0.3, pal = 'paper', tone = 'mid', name = "Tierra", ex } = {}) {
  const s = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
  const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 4 });
  geo.rotateX(-Math.PI / 2); geo.translate(0, y, 0);
  return part(parent, geo, { pal, tone, name, ex });
}

// A board of tiles in rows and columns, lying flat on y = 0 from `at` (row 0 at the back, column 0 on the left): an
// endings table (cases down, declensions across), a principal-parts chart, a drill. pal(r, c) colours a tile, name(r, c)
// names it. Returns { group, tiles: [[mesh]], at(r, c, y) → the world point over tile (r, c), x(c), z(r) }.
export function grid(parent, rows, cols, { at = [0, 0, 0], w = 1.6, d = 0.8, h = 0.16, gap = 0.14, pal = () => 'paper', name = (r, c) => `Fila ${r + 1}, columna ${c + 1}`, ex = () => [0, 0.35, 0] } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  const x = c => c * (w + gap) + w / 2, z = r => r * (d + gap) + d / 2;
  const tiles = Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => part(g, box(w, h, d, 0.04), { pal: pal(r, c), tone: 'mid', name: name(r, c), pos: [x(c), h / 2, z(r)], ex: ex(r, c) })));
  return { group: g, tiles, x, z, width: cols * (w + gap) - gap, depth: rows * (d + gap) - gap, at: (r, c, y = 0.2) => g.localToWorld(V(x(c), h + y, z(r))) };
}
