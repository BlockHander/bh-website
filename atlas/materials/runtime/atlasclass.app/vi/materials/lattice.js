// Materials kit: atoms in crystals. Hard-sphere atoms, the unit cells they sit in (simple cubic, BCC, FCC), their
// cell edges, and blocks of cells, so every materials figure draws a crystal the same way. Atoms are paper unless a
// chapter says otherwise; a cell's edges are ink lines (lines(), no edge pass). Positions are fractional cell
// coordinates (0..1) scaled by the cell edge a in world metres. Each chapter reaches this file as ../lattice.js.
import * as THREE from 'three';
import { part, lines, V } from './engine/parts.js';
import { COLOR } from './engine/colors.js';

export { V };
const balls = new Map();
const ballGeo = r => balls.get(r) ?? balls.set(r, new THREE.SphereGeometry(r, 28, 18)).get(r);
// one atom; free: placed by update every frame, so the explode springs leave it alone
export function atomBall(parent, r, pos = [0, 0, 0], { pal = 'paper', tone = 'mid', name = "Nguyên tử", free = false, ex } = {}) {
  const m = part(parent, ballGeo(+r.toFixed(3)), { pal, tone, name, pos, ex });
  if (free) m.userData.home = null;
  return m;
}

// the sites of each cubic cell, as [x, y, z, share]: share is the fraction of that atom inside the cell
const CORNERS = [0, 1].flatMap(x => [0, 1].flatMap(y => [0, 1].map(z => [x, y, z, 1 / 8])));
const FACES = [[0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5]].map(p => [...p, 1 / 2]);
export const SITES = { sc: CORNERS, bcc: [...CORNERS, [0.5, 0.5, 0.5, 1]], fcc: [...CORNERS, ...FACES] };
export const perCell = k => SITES[k].reduce((s, p) => s + p[3], 0);

// the twelve edges of a cube of side a whose corner (0,0,0) sits at o (world)
export function cellEdges(parent, o, a, color = COLOR.axis) {
  const s = [], [x, y, z] = o.toArray ? o.toArray() : o;
  for (const [i, j] of [[0, 0], [0, 1], [1, 0], [1, 1]]) {
    s.push(x, y + i * a, z + j * a, x + a, y + i * a, z + j * a);
    s.push(x + i * a, y, z + j * a, x + i * a, y + a, z + j * a);
    s.push(x + i * a, y + j * a, z, x + i * a, y + j * a, z + a);
  }
  return lines(parent, s, color);
}

// a whole unit cell: its edges and an atom on every site. r: the atom's radius (a hard-sphere cell has r = R);
// centred on c (world). Returns { group, atoms: [[mesh, site]], at: (x,y,z) → world }
export function unitCell(parent, kind, c, a, r, { pal = 'paper', centerPal, tone = 'mid', name = "Nguyên tử", edges = true } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const o = V(c[0] - a / 2, c[1] - a / 2, c[2] - a / 2), at = (x, y, z) => V(o.x + x * a, o.y + y * a, o.z + z * a);
  if (edges) cellEdges(g, o, a);
  const atoms = SITES[kind].map(s => [atomBall(g, r, at(s[0], s[1], s[2]).toArray(), { pal: s[3] === 1 && centerPal ? centerPal : pal, tone, name }), s]);
  return { group: g, atoms, at };
}

// a block of nx × ny × nz cells' atoms (shared sites once), centred on c; every atom an instance of one mesh
export function crystalBlock(parent, kind, c, a, r, [nx, ny, nz], { pal = 'paper', tone = 'lo', name = "Tinh thể" } = {}) {
  const pts = new Map();
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k = 0; k < nz; k++) for (const [x, y, z] of SITES[kind]) {
    const p = [i + x, j + y, k + z], key = p.join(',');
    if (!pts.has(key)) pts.set(key, p);
  }
  const list = [...pts.values()], mesh = part(parent, ballGeo(+r.toFixed(3)), { pal, tone, name });
  const inst = new THREE.InstancedMesh(mesh.geometry, mesh.material, list.length);
  inst.userData = mesh.userData; parent.remove(mesh); parent.add(inst);
  const m4 = new THREE.Matrix4();
  list.forEach((p, n) => inst.setMatrixAt(n, m4.makeTranslation(c[0] + (p[0] - nx / 2) * a, c[1] + (p[1] - ny / 2) * a, c[2] + (p[2] - nz / 2) * a)));
  inst.instanceMatrix.needsUpdate = true; inst.frustumCulled = false;
  return inst;
}

// many atoms placed every frame (a gliding dislocation, diffusing carbon): one instanced mesh of up to n spheres.
// m.begin(); m.put(x, y, z, scale?) …; m.end(). Unused instances are left out (count), so it can shrink and grow.
const M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), Q0 = new THREE.Quaternion();
export function swarm(parent, n, r, { pal = 'paper', tone = 'lo', name = "Nguyên tử" } = {}) {
  const proto = part(parent, ballGeo(+r.toFixed(3)), { pal, tone, name });
  const m = new THREE.InstancedMesh(proto.geometry, proto.material, n);
  m.userData = { ...proto.userData, home: null }; parent.remove(proto); parent.add(m);
  m.frustumCulled = false; m.count = 0;
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => { if (k >= n || s < 1e-3) return; P3.set(x, y, z); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; m.visible = k > 0; };
  return m;
}
