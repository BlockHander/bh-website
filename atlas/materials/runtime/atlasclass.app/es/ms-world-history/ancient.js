// World History 6–7 kit: the small helpers and shapes every chapter of the book draws with, so the figures read as one
// book. Places are world history's hex maps (../maps.js over ../geo.js, copied in by tools/build.mjs from history/):
// land as paper tiles, a state or a spread as tiles raised in a hue, rivers and routes as tubes, cities as pins.
// Monuments are paper solids (stepped tiers, column halls, domes, walls), people are pawns (no drawn likenesses), and
// time is a strip of paper with BCE years to the left of CE ones. Everything that moves is placed by the chapter's
// update from one clock. Chapters reach this file as ../ancient.js (the build copies the subject directory whole).
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from './engine/parts.js';
import { MAPS } from './geo.js';
export { hexMap, pawn, crowd, house, ship, army, inPoly } from './maps.js';
export { MAPS, V };

export const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a fade in and out at both ends of a run u ∈ [0, 1]
export const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// a gentle wander in [−1, 1]: two sines with integer harmonics of the loop, so it closes on itself
export const wob = (t, a, b, k1, k2) => 0.62 * Math.sin(TAU * k1 * t + a) + 0.38 * Math.sin(TAU * k2 * t + b);
// a seeded random number generator: the same scene every load
export const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const mark = (html, at, cls = 'mark') => ({ cls, html, at });
// a mesh placed every frame by the chapter (never by the explode springs)
export const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
// show at a scale, hidden at zero
export const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
// a group whose parts the update moves (so the explode springs leave them alone)
export const homeless = g => { g.traverse(o => { if (o.userData) o.userData.home = null; }); return g; };
// a material of its own that can fade
export const fadeMat = (pal, op = 1) => { const m = shadeMat(pal, { opacity: 0.999 }); m.uniforms.uOpacity.value = op; return m; };

// a year as the book writes it: negative years are BCE (there is no year 0: 1 BCE is followed by 1 CE)
// (a comma only from 10,000 up: 3100 BCE, but 10,000 BCE)
export const num = y => { const a = Math.abs(Math.round(y)); return a < 10000 ? `${a}` : a.toLocaleString('en-US'); };
export const yr = (y, c = false) => `${c ? 'c. ' : ''}${num(y)} ${y < 0 ? 'BCE' : 'CE'}`;

// a map cropped to `crop` [lon0, lon1, lat0, lat1], the crop `w` units wide and centred at x = X, z = 0: hexMap's options
export function placed(key, X, w, crop) {
  const m = MAPS[key], cosR = Math.cos(m.ref * Math.PI / 180), k = w / ((crop[1] - crop[0]) * cosR);
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2;
  return { at: [X - ((crop[0] + crop[1]) / 2 - lonC) * cosR * k, 0, ((crop[2] + crop[3]) / 2 - latC) * k], width: k * (m.lon[1] - m.lon[0]) * cosR, crop, graticule: 10 };
}
// the world point [x, y, z] over (lon, lat) on a map placed as above (the same projection as hexMap's): for the pages' cameras
export function camAt(key, X, w, crop, lon, lat, y = 0) {
  const m = MAPS[key], o = placed(key, X, w, crop), cosR = Math.cos(m.ref * Math.PI / 180), k = o.width / ((m.lon[1] - m.lon[0]) * cosR);
  return [+(o.at[0] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k).toFixed(2), y, +(o.at[2] - (lat - (m.lat[0] + m.lat[1]) / 2) * k).toFixed(2)];
}

// ---------- monuments, as paper solids standing on y = 0 ----------

// tiers stacked and shrinking: a ziggurat, a step pyramid, a stupa's terraces. n tiers from w0 wide to w1, each h tall.
// Returns the group and its tiers (to raise them one by one: tiers[i].scale.y).
export function tiers(parent, { n = 3, w0 = 2, w1 = 0.8, d0, d1, h = 0.4, pal = 'paper', tone = 'mid', name = "Nivel" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const list = [];
  for (let i = 0; i < n; i++) {
    const u = n > 1 ? i / (n - 1) : 0, w = w0 + (w1 - w0) * u, d = (d0 ?? w0) + ((d1 ?? w1) - (d0 ?? w0)) * u;
    const m = part(g, box(w, h, d, 0.02), { pal, tone, name, pos: [0, h * i + h / 2, 0] });
    list.push(m);
  }
  return { group: g, tiers: list, top: h * n };
}
// a true pyramid: four smooth faces to a point, w square at the base, h tall
export function pyramid(parent, { w = 2, h = 1.3, pal = 'paper', tone = 'mid', name = "Pirámide", pos = [0, 0, 0] } = {}) {
  const geo = new THREE.ConeGeometry(w / Math.SQRT2, h, 4, 1); geo.rotateY(Math.PI / 4); geo.translate(0, h / 2, 0);
  return part(parent, geo, { pal, tone, name, pos });
}
// a hall of columns on a stepped base under a gabled roof: a Greek or Roman temple (cols across the front, rows deep)
export function temple(parent, { w = 2.4, d = 1.5, h = 1.1, cols = 6, rows = 4, pal = 'paper', tone = 'mid', name = "Templo", roof = true } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(w + 0.3, 0.08, d + 0.3, 0.01), { pal: 'base', tone, name, pos: [0, 0.04, 0] });
  part(g, box(w + 0.15, 0.08, d + 0.15, 0.01), { pal: 'base', tone, name, pos: [0, 0.12, 0] });
  const r = Math.min(w / cols, d / rows) * 0.22, ch = h - 0.3;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    if (j > 0 && j < rows - 1 && i > 0 && i < cols - 1) continue;   // a ring of columns round the hall
    part(g, cyl(r, ch, 14, r * 0.85), { pal, tone, name, pos: [-w / 2 + w * (i + 0.5) / cols, 0.16 + ch / 2, -d / 2 + d * (j + 0.5) / rows] });
  }
  part(g, box(w * 0.55, ch * 0.9, d * 0.6, 0.01), { pal: 'base', tone: 'lo', name, pos: [0, 0.16 + ch * 0.45, 0] });
  part(g, box(w + 0.1, 0.1, d + 0.1, 0.01), { pal, tone, name, pos: [0, 0.16 + ch + 0.05, 0] });
  if (roof) {
    const tri = new THREE.Shape([new THREE.Vector2(-w / 2 - 0.05, 0), new THREE.Vector2(w / 2 + 0.05, 0), new THREE.Vector2(0, w * 0.16)]);
    const rg = new THREE.ExtrudeGeometry(tri, { depth: d + 0.1, bevelEnabled: false }); rg.translate(0, 0.16 + ch + 0.1, -d / 2 - 0.05);
    part(g, rg, { pal, tone, name, ex: [0, 0.4, 0] });
  }
  return g;
}
// a dome on a drum: a mosque's, a stupa's, the Pantheon's (r the dome's radius, drum h tall)
export function dome(parent, { r = 0.6, h = 0.4, pal = 'paper', tone = 'mid', name = "Cúpula", pos = [0, 0, 0] } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  part(g, cyl(r, h, 32), { pal, tone, name, pos: [0, h / 2, 0] });
  part(g, new THREE.SphereGeometry(r, 32, 14, 0, TAU, 0, Math.PI / 2), { pal, tone, name, pos: [0, h, 0], ex: [0, 0.4, 0] });
  return g;
}
// a straight wall from a to b ([x, z]), with merlons along its top: a city wall, the Great Wall, Hadrian's Wall
export function wall(parent, a, b, { h = 0.35, t = 0.14, pal = 'paper', tone = 'mid', name = "Pared", merlons = true } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ang = Math.atan2(-dz, dx);
  g.position.set((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2); g.rotation.y = ang;
  part(g, box(L, h, t, 0.01), { pal, tone, name, pos: [0, h / 2, 0] });
  if (merlons) for (let x = -L / 2 + 0.08; x < L / 2 - 0.04; x += 0.16) part(g, box(0.08, 0.07, t, 0.005), { pal, tone, name, pos: [x, h + 0.035, 0] });
  return g;
}
// a flat-roofed block (a mud-brick house, a granary, a shop), w × d footprint, h high
export const block = (parent, { w = 0.5, d = 0.5, h = 0.3, pal = 'paper', tone = 'mid', name = "Cámara de Representantes", pos = [0, 0, 0], ex = [0, 0.3, 0] } = {}) =>
  part(parent, box(w, h, d, 0.015), { pal, tone, name, pos: [pos[0], pos[1] + h / 2, pos[2]], ex });

// ---------- time: a strip of paper along x, BCE to the left of CE ----------
// years are signed (−3100 is 3100 BCE); X(y) → the world point on the strip; span(a, b) a bar over [a, b]; ticks every
// `step` years, labelled every `label` years with yr(). ponytail: the strip has a year 0 that history doesn't; a one-year
// error drawn at this scale is invisible, and no page counts years across it.
export function strip(parent, { at = [0, 0, 0], from, to, width = 16, step = 500, label = 1000, name = "Línea de tiempo" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const u = width / (to - from), X = (y, lift = 0) => V(at[0] + (y - (from + to) / 2) * u, at[1] + 0.06 + lift, at[2]);
  part(g, box(width + 0.4, 0.06, 0.5, 0.02), { pal: 'board', tone: 'faint', name, pos: [at[0], at[1] + 0.03, at[2]] });
  for (let y = Math.ceil(from / step) * step; y <= to; y += step) part(g, box(0.02, 0.03, y % label ? 0.14 : 0.26, 0.004), { pal: 'dark', tone: 'faint', name, pos: [X(y).x, at[1] + 0.07, at[2] - 0.1] });
  const tickLabels = (fmt = y => y === 0 ? "a. C. | d. C." : yr(y)) => { const out = []; for (let y = Math.ceil(from / label) * label; y <= to; y += label) out.push({ cls: 'tick', html: fmt(y), at: () => X(y).add(V(0, 0, 0.5)) }); return out; };
  const span = (a, b, { pal = 'red', name: sn = "Intervalo", row = 0, h = 0.1, tone = 'mid', parent: p = g } = {}) =>
    part(p, box(Math.max((b - a) * u, 0.06), h, 0.16, 0.02), { pal, tone, name: sn, pos: [(X(a).x + X(b).x) / 2, at[1] + 0.06 + h / 2, at[2] - 0.05 + row * 0.2] });
  return { group: g, X, u, span, tickLabels };
}
