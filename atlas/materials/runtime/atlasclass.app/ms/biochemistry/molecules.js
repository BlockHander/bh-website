// Molecules kit: atoms as balls and bonds as sticks, in the book's palette, so every chemistry and biology figure
// reads as one book. The palette is the engine's (paper, base, dark, ink, red, blue): carbon ink, oxygen red,
// nitrogen blue, hydrogen paper, everything else grey (dark) unless a chapter says otherwise. Biology reaches this
// file as ../molecules.js too (tools/build.mjs copies it).
import * as THREE from 'three';
import { part, V } from './engine/parts.js';

// element → [palette, ball radius in world metres] (radii roughly by covalent size, H smallest)
export const ELEMENTS = {
  H: ['paper', 0.22], C: ['ink', 0.34], N: ['blue', 0.33], O: ['red', 0.32], F: ['base', 0.3], Cl: ['base', 0.42],
  S: ['dark', 0.42], P: ['dark', 0.42], Na: ['base', 0.5], K: ['base', 0.58], Mg: ['dark', 0.46], Ca: ['dark', 0.52],
  Fe: ['dark', 0.44], Zn: ['dark', 0.42], Cu: ['dark', 0.42], Ag: ['dark', 0.46], Br: ['dark', 0.46], I: ['dark', 0.52],
  Li: ['base', 0.44], B: ['dark', 0.34], Xe: ['dark', 0.56], Be: ['dark', 0.38], He: ['paper', 0.2], Ne: ['paper', 0.26], Ar: ['base', 0.34], X: ['dark', 0.32],
};
const sphere = new Map();
const ballGeo = r => sphere.get(r) ?? sphere.set(r, new THREE.SphereGeometry(r, 28, 18)).get(r);

// one atom at pos; scale shrinks or grows the ball (0.5 for a stick model); pal/tone override the element's
export function atom(parent, el, pos = [0, 0, 0], { scale = 1, pal, tone = 'mid', name = el } = {}) {
  const [p, r] = ELEMENTS[el] ?? ELEMENTS.X;
  return part(parent, ballGeo(+(r * scale).toFixed(3)), { pal: pal ?? p, tone, name, pos });
}

// a bond between two world points: order 1, 2 or 3 sticks side by side (a double bond's two sticks lie in the plane
// that holds `side`, default world z); dashed: a hydrogen bond or partial bond, drawn as beads
const UP = V(0, 1, 0), d = V(), s = V();
export function bond(parent, a, b, { order = 1, r = 0.06, pal = 'dark', tone = 'lo', dashed = false, side = V(0, 0, 1), name = "Ikatan" } = {}) {
  const A = Array.isArray(a) ? V(...a) : a, B = Array.isArray(b) ? V(...b) : b;
  d.subVectors(B, A); const len = d.length(), dir = d.clone().normalize();
  s.copy(side).cross(dir); if (s.lengthSq() < 1e-6) s.set(1, 0, 0).cross(dir); s.normalize();
  const g = new THREE.Group(); parent.add(g);
  const gap = r * 2.4, offs = order === 1 ? [0] : order === 2 ? [-gap / 2, gap / 2] : [-gap, 0, gap];
  for (const o of offs) {
    if (dashed) {
      const n = Math.max(2, Math.round(len / (r * 4)));
      for (let k = 0; k <= n; k++) part(g, ballGeo(+(r * 0.8).toFixed(3)), { pal, tone, name, pos: A.clone().addScaledVector(dir, len * k / n).addScaledVector(s, o).toArray() });
      continue;
    }
    const m = part(g, new THREE.CylinderGeometry(r, r, len, 12), { pal, tone, name });
    m.position.copy(A).addScaledVector(dir, len / 2).addScaledVector(s, o);
    m.quaternion.setFromUnitVectors(UP, dir);
    m.userData.home = m.position.clone();
  }
  return g;
}

// a whole molecule: atoms [[el, x, y, z], …] and bonds [[i, j, order?], …], positions in ångström-like units scaled
// by `unit` world metres; returns { group, at: i → world position of atom i }. stick: smaller balls.
export function molecule(parent, { atoms, bonds = [], at = [0, 0, 0], unit = 1, stick = false, pal, tone, name = "Molekul", bondPal = 'dark' }) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  const P = atoms.map(([, x, y, z = 0]) => V(x * unit, y * unit, z * unit));
  atoms.forEach(([el], i) => atom(g, el, P[i].toArray(), { scale: stick ? 0.55 : 1, pal, tone, name }));
  for (const [i, j, order = 1] of bonds) bond(g, P[i], P[j], { order, pal: bondPal, name, r: stick ? 0.07 : 0.06 });
  return { group: g, at: i => g.localToWorld(P[i].clone()) };
}

// VSEPR directions for n electron domains around a centre (unit vectors): 2 linear, 3 trigonal planar,
// 4 tetrahedral, 5 trigonal bipyramidal (first two axial), 6 octahedral
export function domains(n) {
  const t = Math.sqrt(1 / 3);
  return {
    2: [[1, 0, 0], [-1, 0, 0]],
    3: [0, 1, 2].map(k => [Math.cos(Math.PI / 2 + k * 2 * Math.PI / 3), Math.sin(Math.PI / 2 + k * 2 * Math.PI / 3), 0]),
    4: [[t, t, t], [-t, -t, t], [-t, t, -t], [t, -t, -t]],
    5: [[0, 1, 0], [0, -1, 0], ...[0, 1, 2].map(k => [Math.cos(k * 2 * Math.PI / 3), 0, Math.sin(k * 2 * Math.PI / 3)])],
    6: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]],
  }[n].map(v => V(...v));
}

// a lone pair: a soft lobe pointing along dir from the centre (VSEPR figures)
export function lonePair(parent, centre, dir, { len = 0.75, pal = 'blue', opacity = 0.35, name = "Pasangan elektron tunggal" } = {}) {
  const geo = new THREE.SphereGeometry(0.22, 20, 14); geo.scale(1, 1.7, 1);
  const m = part(parent, geo, { pal, tone: 'faint', name });
  m.material = m.material.clone(); m.material.transparent = true; m.material.uniforms.uOpacity.value = opacity; m.material.depthWrite = false;
  const c = Array.isArray(centre) ? V(...centre) : centre, u = dir.clone().normalize();
  m.position.copy(c).addScaledVector(u, len * 0.6); m.quaternion.setFromUnitVectors(UP, u); m.userData.home = m.position.clone();
  return m;
}
