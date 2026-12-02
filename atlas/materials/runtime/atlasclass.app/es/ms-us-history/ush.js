// US History and Civics kit (middle school, grade 8): the small shapes every chapter draws with, so the figures read as
// one book. Maps are US history's paper relief (./maps.js over ./geo.js, copied in by tools/build.mjs: hexMap, pins,
// routes, ships, armies, pawns); the civics are paper solids standing on the page facing the reader (+z): documents
// with ruled lines, tablets (an amendment, an article), halls with columns (a branch of government), a balance (a
// compromise, an even Senate) and tallies (many small blocks, one per vote, state or signer). Colour code, the same
// in every chapter: red is what the page is about; blue the second party (the other side, the other section); dark a
// third; paper the rest. Chapters reach this file as ../ush.js and place what it returns; motion is theirs.
import * as THREE from 'three';
import { part, box, cyl, lines, shadeMat, TONE, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';
import { hexMap } from './maps.js';
import { MAPS } from './geo.js';
export { hexMap, inPoly, ship, army, pawn, crowd, house, timeline } from './maps.js';
export { V };

// a map (geo.js: na, east, atlantic) cropped to [lon0, lon1, lat0, lat1] and scaled so the crop is W wide, its centre
// at (X, Z). proj(key, crop, W, X, Z) is the same placement as a pure function, for pages.js cameras: (lon, lat) → [x, 0, z]
export function proj(key, crop, W, X = 0, Z = 0) {
  const m = MAPS[key], cs = Math.cos(m.ref * Math.PI / 180), k = W / ((crop[1] - crop[0]) * cs);
  const lo = (crop[0] + crop[1]) / 2, la = (crop[2] + crop[3]) / 2;
  return (lon, lat) => [X + (lon - lo) * cs * k, 0, Z - (lat - la) * k];
}
export function fitMap(parent, key, crop, W, X = 0, Z = 0, opts = {}) {
  const m = MAPS[key], cs = Math.cos(m.ref * Math.PI / 180), k = W / ((crop[1] - crop[0]) * cs);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2, lo = (crop[0] + crop[1]) / 2, la = (crop[2] + crop[3]) / 2;
  return hexMap(parent, key, { at: [X + (lonC - lo) * cs * k, 0, Z - (latC - la) * k], width: k * (m.lon[1] - m.lon[0]) * cs, crop, ...opts });
}

export const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
// a fade in and out at both ends of a run u ∈ [0, 1]
export const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// a gentle wander in [−1, 1] that closes on its loop (integer harmonics)
export const wob = (t, a, b, k1, k2) => 0.62 * Math.sin(TAU * k1 * t + a) + 0.38 * Math.sin(TAU * k2 * t + b);
// a seeded random number generator: the same scene every load
export const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
export const live = (at, text, cls = 'mark') => ({ cls, html: '', at: typeof at === 'function' ? at : () => at.clone(), text });
// a mesh placed every frame by the chapter (never by the explode springs)
export const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
// a material of its own that can fade
export const fadeMat = (pal, op = 1) => { const m = shadeMat(pal, { opacity: 0.999 }); m.uniforms.uOpacity.value = op; return m; };
// show a group at a scale (hidden when ~0)
export const grow = (o, s) => { o.visible = s > 1e-3; o.scale.setScalar(Math.max(s, 1e-3)); };
// every mesh under a group placed by the chapter
export const own = g => { g.traverse(m => { if (m.isMesh) m.userData.home = null; }); return g; };

// a document standing on the page: a sheet w × h (thin, facing +z) with `rows` ruled lines of text and an optional
// heading bar. Its foot is at its origin. Returns the group; .face(x, y) is a point on its front (x, y from the centre).
export function sheet(parent, { w = 2.4, h = 3.2, rows = 12, pal = 'board', name = "Documento", head = true, tone = 'mid', at = [0, 0, 0] } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  part(g, box(w, h, 0.05, 0.02), { pal, tone, name, pos: [0, h / 2, 0] });
  const z = 0.03, seg = [], top = h - (head ? 0.55 : 0.25), dy = (top - 0.3) / Math.max(rows, 1);
  for (let i = 0; i < rows; i++) { const y = top - i * dy, short = i % 5 === 4; seg.push(-w / 2 + 0.2, y, z, short ? 0 : w / 2 - 0.2, y, z); }
  lines(g, seg, COLOR.lo);
  if (head) part(g, box(w * 0.6, 0.12, 0.02, 0.01), { pal: 'ink', tone: 'mid', name, pos: [0, h - 0.3, z] });
  g.face = (x, y) => V(at[0] + x, at[1] + h / 2 + y, at[2] + z + 0.01);
  return g;
}
// a tablet: a rounded slab standing on y = 0 (an article, an amendment), its number set by the chapter as a label
export const tablet = (parent, { w = 1, h = 1.6, d = 0.2, pal = 'paper', name = "Tablilla", tone = 'mid', pos = [0, 0, 0] } = {}) =>
  part(parent, box(w, h, d, 0.06), { pal, tone, name, pos: [pos[0], pos[1] + h / 2, pos[2]] });

// a hall: steps, a row of columns, a lintel and a pediment, facing +z; w wide, d deep, columns h tall. Foot at origin.
export function hall(parent, { w = 3, d = 1.6, h = 1.6, cols = 6, pal = 'paper', roof = 'base', name = "Edificio", tone = 'mid', at = [0, 0, 0], dome = false } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  part(g, box(w + 0.4, 0.12, d + 0.4, 0.02), { pal: 'base', tone, name, pos: [0, 0.06, 0] });
  part(g, box(w + 0.2, 0.12, d + 0.2, 0.02), { pal: 'base', tone, name, pos: [0, 0.18, 0] });
  part(g, box(w - 0.3, h, d - 0.5, 0.02), { pal: 'board', tone: 'lo', name, pos: [0, 0.24 + h / 2, -0.15] });
  for (let i = 0; i < cols; i++) part(g, cyl(0.09, h, 18), { pal, tone, name, pos: [-w / 2 + 0.25 + (w - 0.5) * i / (cols - 1), 0.24 + h / 2, d / 2 - 0.15] });
  part(g, box(w + 0.1, 0.2, d + 0.1, 0.02), { pal, tone, name, pos: [0, 0.34 + h, 0], ex: [0, 0.3, 0] });
  const tri = new THREE.Shape([new THREE.Vector2(-w / 2 - 0.05, 0), new THREE.Vector2(w / 2 + 0.05, 0), new THREE.Vector2(0, w * 0.18)]);
  const rg = new THREE.ExtrudeGeometry(tri, { depth: d + 0.1, bevelEnabled: false }); rg.translate(0, 0.44 + h, -d / 2 - 0.05);
  part(g, rg, { pal: roof, tone, name, ex: [0, 0.5, 0] });
  if (dome) {
    part(g, cyl(w * 0.16, 0.3, 32), { pal, tone, name, pos: [0, 0.6 + h + w * 0.18, -0.1], ex: [0, 0.7, 0] });
    part(g, new THREE.SphereGeometry(w * 0.15, 32, 16, 0, TAU, 0, Math.PI / 2), { pal: roof, tone, name, pos: [0, 0.75 + h + w * 0.18, -0.1], ex: [0, 0.8, 0] });
  }
  g.top = () => V(at[0], at[1] + 0.6 + h + w * (dome ? 0.5 : 0.2), at[2]);
  return g;
}

// a balance: a post, a beam that tips, two pans that hang level. set(angle) tips it (radians, + lowers the right pan).
export function balance(parent, { span = 4, h = 2.4, name = "Balanza", at = [0, 0, 0], pan = 1.1 } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  part(g, cyl(0.6, 0.12, 32), { pal: 'base', tone: 'mid', name, pos: [0, 0.06, 0] });
  part(g, cyl(0.07, h, 16), { pal: 'dark', tone: 'mid', name, pos: [0, h / 2, 0] });
  const beam = new THREE.Group(); beam.position.set(0, h, 0); g.add(beam);
  part(beam, box(span, 0.1, 0.12, 0.03), { pal: 'dark', tone: 'mid', name });
  const pans = [-1, 1].map(s => {
    const p = new THREE.Group(); g.add(p);
    part(p, cyl(0.012, 1.0, 6), { pal: 'dark', tone: 'lo', name, pos: [0, -0.5, 0] });
    part(p, cyl(pan / 2, 0.08, 32, pan / 2 * 0.8), { pal: 'paper', tone: 'mid', name, pos: [0, -1.04, 0] });
    own(p); return { p, s };
  });
  const set = a => { beam.rotation.z = -a; for (const { p, s } of pans) p.position.set(s * span / 2 * Math.cos(a), h - s * span / 2 * Math.sin(a), 0); };
  beam.traverse(m => { if (m.isMesh) m.userData.home = null; });
  set(0);
  // the point on a pan's floor where the chapter stacks things: side −1 (left) or +1 (right)
  const panTop = side => pans[side < 0 ? 0 : 1].p.position.clone().add(V(at[0], at[1] - 1.0, at[2]));
  return { group: g, beam, set, panTop };
}

// many copies of one small solid (votes, signers, states, soldiers): put(x, y, z, s, q, sy) between begin() and end()
const M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), P3 = V(), S3 = V();
export function swarm(parent, geo, n, { pal = 'paper', tone = 'mid', name, opacity = 1 } = {}) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal, { opacity }), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, q = Q0, sy = s) => {
    if (k >= n || s < 1e-3 || sy < 1e-3) return;
    P3.set(x, y, z); S3.set(s, sy, s); M4.compose(P3, q, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// a tally: n blocks in rows of `per`, left to right then up, starting at the bottom-left `at`; show(k) shows the first k
// (a fractional k grows the next one in)
export function tally(parent, n, { at = [0, 0, 0], per = 10, s = 0.3, gap = 0.08, pal = 'red', name = "Cuenta", tone = 'mid' } = {}) {
  const sw = swarm(parent, box(s, s, s, 0.04), n, { pal, tone, name }), step = s + gap;
  const pos = i => V(at[0] + (i % per) * step + s / 2, at[1] + Math.floor(i / per) * step + s / 2, at[2]);
  sw.show = k => { sw.begin(); for (let i = 0; i < n && i < Math.ceil(k); i++) { const p = pos(i); sw.put(p.x, p.y, p.z, Math.min(1, k - i)); } sw.end(); };
  sw.pos = pos; sw.width = Math.min(n, per) * step - gap; sw.height = Math.ceil(n / per) * step - gap;
  sw.show(n);
  return sw;
}
// a strip of paper on the floor (a timeline's ground), w × d, at its centre
export const strip = (parent, w, d, at, name = "Papel") => part(parent, box(w, 0.06, d, 0.02), { pal: 'board', tone: 'faint', name, pos: [at[0], at[1] + 0.03, at[2]] });
// a bar standing on y = 0 at (x, z), set(h) each frame (a count, a share)
export function bar(parent, { w = 0.6, d = 0.6, pal = 'red', name = "Barra", tone = 'mid', x = 0, z = 0, y = 0 } = {}) {
  const m = mover(parent, new THREE.BoxGeometry(1, 1, 1), { pal, tone, name });
  m.set = h => { m.visible = h > 1e-3; m.scale.set(w, Math.max(h, 1e-3), d); m.position.set(x, y + h / 2, z); };
  m.set(0);
  return m;
}
// a flat arrow lying on the page or standing, from A to B (world points), drawn as a tube and a cone: setFlow(a, A, B, u)
// draws the first u of it (0: hidden)
const UP = V(0, 1, 0), D = V();
export function flow(parent, { pal = 'red', r = 0.06, name = 'Arrow', tone = 'hi' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const shaft = mover(g, cyl(r, 1, 12), { pal, tone, name }), head = mover(g, new THREE.ConeGeometry(r * 2.6, r * 6, 16), { pal, tone, name });
  g.set = (A, B, u = 1) => {
    g.visible = u > 0.01; if (!g.visible) return;
    D.subVectors(B, A); const L = D.length() * u, n = D.clone().normalize(), hl = r * 6;
    shaft.quaternion.setFromUnitVectors(UP, n); head.quaternion.copy(shaft.quaternion);
    shaft.scale.set(1, Math.max(L - hl, 1e-3), 1); shaft.position.copy(A).addScaledVector(n, Math.max(L - hl, 0) / 2);
    head.position.copy(A).addScaledVector(n, Math.max(L - hl / 2, hl / 2));
  };
  return g;
}
