// Organic kit: molecules that move, curved arrows and reaction-energy paths, so every organic chemistry figure
// reads as one book. Atoms are the molecules kit's balls in its colors (C ink, O red, N blue, H paper, the rest grey);
// bonds are rods that follow the atoms, so a mechanism is a set of poses blended by the clock (bonds form by
// thickening from nothing and break by thinning away). Geometry comes from geom.js (RDKit, tools/organic-geom.py).
// Colour code across the subject: red for what moves (electrons, the arrow, the attacking atom, the lit group),
// blue for a second actor (a leaving group, a second molecule, a second curve).
import * as THREE from 'three';
import { part, shadeMat, liveTube, V } from './engine/parts.js';
import { ELEMENTS } from './molecules.js';
import { MOLS } from './geom.js';

export { MOLS, V };
const UP = V(0, 1, 0), Z = V(0, 0, 1), d = V(), s = V();
const balls = new Map();
const ballGeo = r => balls.get(r) ?? balls.set(r, new THREE.SphereGeometry(r, 28, 18)).get(r);
const stick = new THREE.CylinderGeometry(1, 1, 1, 12);
// halogens grey in this subject (the molecules kit draws F and Cl near-white, too close to H on a paper page)
const HAL = { F: 'dark', Cl: 'dark' };

// a molecule that can be posed: src is a geom.js key or { atoms: [[el, x, y, z]…], bonds: [[i, j, order]…] }.
// at: its centre; unit: world metres per ångström; scale: ball size (0.6 ball-and-stick); pals: { atomIndex: pal }.
// Returns { group, balls, P (rest positions, local), pose(Ps), order(k, w), paint(i, pal), at(i), show(i, w) }.
export function mol(parent, src, { at = [0, 0, 0], unit = 1, scale = 0.6, pals = {}, name = "Molekul", tone = 'mid', noH = false } = {}) {
  const M = typeof src === 'string' ? MOLS[src] : src;
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  const keep = M.atoms.map(a => !(noH && a[0] === 'H'));
  const P = M.atoms.map(([, x, y, z = 0]) => V(x * unit, y * unit, z * unit));
  const B = M.atoms.map(([el], i) => {
    const [pal, r] = ELEMENTS[el] ?? ELEMENTS.X;
    const m = part(g, ballGeo(+(r * scale).toFixed(3)), { pal: pals[i] ?? HAL[el] ?? pal, tone, name: typeof name === 'function' ? name(i, el) : name });
    m.position.copy(P[i]); m.userData.home = null; m.visible = keep[i]; m.userData.r = r * scale;
    return m;
  });
  // each bond: up to three rods; rod k shows when the bond's order passes k (fractional orders thin the last rod)
  const R = (M.bonds || []).filter(([i, j]) => keep[i] && keep[j]).map(([i, j, order = 1]) => ({
    i, j, w: order, rods: [0, 1, 2].map(() => { const m = part(g, stick, { pal: 'dark', tone: 'lo', name: typeof name === 'function' ? name(-1, 'bond') : name }); m.userData.home = null; return m; }),
  }));
  const r0 = 0.06 * Math.max(scale / 0.6, 0.8), gap = r0 * 2.6;
  const place = b => {
    const A = B[b.i].position, C = B[b.j].position;
    d.subVectors(C, A); const len = d.length(); d.normalize();
    s.crossVectors(d, Z); if (s.lengthSq() < 1e-6) s.set(1, 0, 0).cross(d); s.normalize();
    const n = Math.ceil(b.w - 1e-6), offs = n <= 1 ? [0] : n === 2 ? [-gap / 2, gap / 2] : [-gap, 0, gap];
    b.rods.forEach((m, k) => {
      const w = Math.min(Math.max(b.w - k, 0), 1);
      m.visible = k < n && w > 0.02 && len > 1e-3 && B[b.i].visible && B[b.j].visible;
      if (!m.visible) return;
      m.position.copy(A).addScaledVector(d, len / 2).addScaledVector(s, offs[k] ?? 0);
      m.quaternion.setFromUnitVectors(UP, d);
      m.scale.set(r0 * w, len, r0 * w);
    });
  };
  const self = {
    group: g, balls: B, P, bonds: R, src: M,
    // move every atom (local positions); bonds follow
    pose(Ps) { Ps.forEach((p, i) => B[i].position.copy(p)); R.forEach(place); },
    // a bond's order now (k: index into src.bonds order among drawn bonds, or [i, j]); 0 hides it
    order(k, w) { const b = Array.isArray(k) ? R.find(b => (b.i === k[0] && b.j === k[1]) || (b.i === k[1] && b.j === k[0])) : R[k]; if (b) { b.w = w; place(b); } },
    paint(i, pal) { B[i].material = shadeMat(pal); },
    show(i, w) { B[i].visible = keep[i] && w > 0.02; B[i].scale.setScalar(Math.max(w, 0.001)); R.forEach(place); },
    at(i, out = V()) { g.updateWorldMatrix(true, false); return g.localToWorld(out.copy(B[i].position)); },
  };
  R.forEach(place);
  return self;
}

// blend two pose lists (local positions) at u, into out
export function blend(A, Bp, u, out = A.map(() => V())) { A.forEach((a, i) => out[i].lerpVectors(a, Bp[i], u)); return out; }

// a curved arrow: the movement of an electron pair, from a lone pair or bond (A) to an atom or bond (B), bowed
// sideways by `bend` (world metres; negative bows the other way). set(A, B, bend, u) draws the first u of it.
export function curly(parent, { pal = 'red', r = 0.04, name = "Anak panah melengkung" } = {}) {
  const N = 40, geo = liveTube(N, r, 8), mat = shadeMat(pal).clone(); mat.depthTest = false; mat.transparent = true;
  const g = new THREE.Group(); parent.add(g);
  const tube = part(g, geo, { pal, tone: 'hi', name, mat }), head = part(g, new THREE.ConeGeometry(r * 3, r * 7, 20), { pal, tone: 'hi', name, mat });
  tube.renderOrder = head.renderOrder = 12; tube.userData.home = head.userData.home = null; tube.frustumCulled = false;
  const pts = Array.from({ length: N + 1 }, () => V()), C = V(), n = V(), q = V(), t = V();
  const at = (A, Bp, k, out) => { const a = 1 - k; return out.set(0, 0, 0).addScaledVector(A, a * a).addScaledVector(C, 2 * a * k).addScaledVector(Bp, k * k); };
  g.set = (A, Bp, bend = 0.6, u = 1) => {
    g.visible = u > 0.02;
    if (!g.visible) return;
    n.subVectors(Bp, A); const L = n.length(); n.set(-n.y, n.x, 0).normalize();
    C.lerpVectors(A, Bp, 0.5).addScaledVector(n, bend * 2).z += 0.4;
    const end = Math.max(u - (r * 7) / Math.max(L, 0.1) * 0.5, 0.01);
    for (let k = 0; k <= N; k++) at(A, Bp, end * k / N, pts[k]);
    geo.update(pts);
    at(A, Bp, end, q); at(A, Bp, Math.min(u, 1), t);
    head.position.lerpVectors(q, t, 0.5); head.quaternion.setFromUnitVectors(UP, t.clone().sub(q).normalize());
  };
  return g;
}

// a reaction-energy profile through extrema [[x, E], …] (reactants, transition states, intermediates, products),
// smooth with a flat top or bottom at each: a cosine between neighbors. Returns E(x).
export function energyPath(pts) {
  return x => {
    if (x <= pts[0][0]) return pts[0][1];
    for (let k = 1; k < pts.length; k++) if (x <= pts[k][0]) {
      const [x0, e0] = pts[k - 1], [x1, e1] = pts[k], u = (x - x0) / (x1 - x0);
      return e0 + (e1 - e0) * (1 - Math.cos(Math.PI * u)) / 2;
    }
    return pts[pts.length - 1][1];
  };
}

// a translucent body (a charge cloud, a p-orbital lobe, an electron pair), with no ink edge
export function cloud(parent, { pal = 'red', opacity = 0.25, r = 0.5, name = "Ketumpatan elektron", stretch = [1, 1, 1] } = {}) {
  const mat = shadeMat(pal, { opacity }).clone(); mat.depthWrite = false;
  const geo = new THREE.SphereGeometry(r, 24, 16); geo.scale(...stretch);
  const m = part(parent, geo, { pal, tone: 'faint', name, mat }); m.userData.noEdge = true; m.userData.home = null;
  return m;
}
// a p-orbital: two lobes along dir from a centre (π bonds, carbocations, aromatic rings)
export function pOrbital(parent, at, dir = Z, { pal = 'blue', opacity = 0.22, len = 0.55, name = "orbital p" } = {}) {
  const g = new THREE.Group(); g.position.copy(at); parent.add(g);
  for (const sg of [1, -1]) { const m = cloud(g, { pal, opacity, r: 0.22, stretch: [1, 1.9, 1], name }); m.position.copy(dir).multiplyScalar(sg * len); m.quaternion.setFromUnitVectors(UP, dir); }
  return g;
}

// a cyclohexane ring flip: the pose (in src's ångström) of the other chair. ring: the six ring atom indices. Each ring
// carbon moves to the other side of the mean plane; its axial substituent swings out equatorial and its equatorial
// one turns axial (each carried with whatever hangs from it, rotated rigidly). Returns { pose, axial: Set of indices
// axial at the start }.
export function chairFlip(src, ring) {
  const X = src.atoms.map(([, x, y, z]) => V(x, y, z)), c = ring.reduce((p, i) => p.add(X[i]), V()).multiplyScalar(1 / 6);
  const n = V(); for (let k = 0; k < 6; k++) n.add(V().crossVectors(V().subVectors(X[ring[k]], c), V().subVectors(X[ring[(k + 1) % 6]], c)));
  n.normalize();
  const nb = i => src.bonds.filter(([p, q]) => p === i || q === i).map(([p, q]) => p === i ? q : p);
  const inRing = new Set(ring), out = X.map(p => p.clone()), axial = new Set();
  const subtree = x => { const seen = new Set([x]), st = [x]; while (st.length) for (const y of nb(st.pop())) if (!inRing.has(y) && !seen.has(y)) { seen.add(y); st.push(y); } return [...seen]; };
  const mirror = b => b.clone().addScaledVector(n, -2 * b.dot(n));
  for (const r of ring) {
    const C = X[r], h = V().subVectors(C, c).dot(n), C2 = C.clone().addScaledVector(n, -2 * h);
    out[r].copy(C2);
    const subs = nb(r).filter(y => !inRing.has(y)).map(y => ({ y, b: V().subVectors(X[y], C) }));
    if (subs.length !== 2) continue;
    const [ax, eq] = Math.abs(subs[0].b.clone().normalize().dot(n)) > Math.abs(subs[1].b.clone().normalize().dot(n)) ? subs : [subs[1], subs[0]];
    axial.add(ax.y);
    for (const [from, to] of [[ax, mirror(eq.b)], [eq, mirror(ax.b)]]) {
      const q = new THREE.Quaternion().setFromUnitVectors(from.b.clone().normalize(), to.clone().normalize());
      for (const a of subtree(from.y)) out[a].copy(V().subVectors(X[a], C).applyQuaternion(q).add(C2));
    }
  }
  return { pose: out, axial, normal: n, centre: c };
}

// a molecule's atoms re-posed (ångström), for laying out the states of a mechanism by hand: atom o at `at`, the o→x
// bond along dir, atom y on the `up` side of that line. Returns one vector per atom.
export function frame(src, [o, x, y], at = [0, 0, 0], dir = [1, 0, 0], up = [0, 1, 0]) {
  const M = typeof src === 'string' ? MOLS[src] : src, P = M.atoms.map(([, a, b, c]) => V(a, b, c)), O = P[o].clone();
  const ex = V().subVectors(P[x], O).normalize(), ey = V().subVectors(P[y], O); ey.addScaledVector(ex, -ey.dot(ex)).normalize();
  const ez = V().crossVectors(ex, ey);
  const tx = V(...dir).normalize(), ty = V(...up); ty.addScaledVector(tx, -ty.dot(tx)).normalize();
  const tz = V().crossVectors(tx, ty);
  return P.map(p => { const q = V().subVectors(p, O); return V(...at).addScaledVector(tx, q.dot(ex)).addScaledVector(ty, q.dot(ey)).addScaledVector(tz, q.dot(ez)); });
}

// three tetrahedral substituents on an atom at C whose fourth bond points along -d (d: unit vector away from the parent):
// at turns 0, 120 and 240° about d starting from the reference direction ref. len in ångström.
export function tet(C, d, ref = V(0, 0, 1), len = 1.09) {
  const a = d.clone().normalize(), e1 = ref.clone().addScaledVector(a, -ref.dot(a)).normalize(), e2 = V().crossVectors(a, e1);
  return [0, 1, 2].map(k => { const f = 2 * Math.PI * k / 3; return C.clone().addScaledVector(a, len / 3).addScaledVector(e1, len * 0.9428 * Math.cos(f)).addScaledVector(e2, len * 0.9428 * Math.sin(f)); });
}

// a mechanism: one set of atoms in several states (poses in ångström), bonds with an order per state ([i, j, [o0, o1…]];
// 0 is no bond). set(u), u from 0 to states − 1, blends the neighboring states, so bonds form and break as they thicken
// and thin. use(poses, bonds) swaps in another path through the same atoms (attack from the other face).
export function mech(parent, { els, poses, bonds }, opts = {}) {
  const m = mol(parent, { atoms: els.map((el, i) => [el, ...poses[0][i].toArray()]), bonds: bonds.map(([i, j, o]) => [i, j, Math.max(...o)]) }, opts);
  const unit = opts.unit ?? 1, buf = els.map(() => V());
  let PS = poses, BS = bonds;
  m.use = (p, b = BS) => { PS = p; BS = b; };
  m.set = u => {
    const k = Math.max(0, Math.min(Math.floor(u), PS.length - 2)), f = Math.min(Math.max(u - k, 0), 1);
    els.forEach((_, i) => buf[i].lerpVectors(PS[k][i], PS[k + 1][i], f).multiplyScalar(unit));
    m.pose(buf); BS.forEach(([i, j, o]) => m.order([i, j], o[k] + (o[k + 1] - o[k]) * f));
  };
  m.set(0);
  return m;
}
