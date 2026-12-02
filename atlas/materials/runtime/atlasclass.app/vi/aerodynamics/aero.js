// Aerodynamics kit, the drawing half: airfoil and wing solids, air as dots carried along exact streamlines, and the
// small ink pieces the chapters share (a wire, a ring). Built over the engine's parts; the flows come from ./flow.js.
// Colour code across the book: red = the idea of the page (lift, suction, a shock, the force asked about);
// blue = the air's velocity and the dots that ride it; ink/grey = bodies, geometry and reference lines.
import * as THREE from 'three';
import { part, shadeMat, lines, V } from './engine/parts.js';
import { trace, along } from './flow.js';
import { COLOR } from './engine/colors.js';

export { V };

// an airfoil section as a solid: a 2-D outline [[x, y]…] (chord units), scaled by s, extruded across z by span,
// centred on z = 0, its outline's (0, 0) placed at `at`. rot: angle of attack (rad), nose up, about the point `pivot`.
export function airfoilSolid(parent, pts, { s = 1, span = 0.6, at = [0, 0, 0], rot = 0, pivot = [0.25, 0], pal = 'paper', tone = 'hi', name = "Cánh máy bay", opacity } = {}) {
  const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2((x - pivot[0]) * s, (y - pivot[1]) * s)));
  const geo = new THREE.ExtrudeGeometry(shape, { depth: span, bevelEnabled: false, curveSegments: 1 }).translate(0, 0, -span / 2);
  const m = part(parent, geo, { pal, tone, name, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
  m.position.set(at[0] + pivot[0] * s, at[1] + pivot[1] * s, at[2]); m.rotation.z = -rot;   // nose up: the leading edge (x = 0) rises
  return m;
}

// many small spheres, placed afresh each frame (begin, put… , end)
const M4 = new THREE.Matrix4();
export function dots(parent, n, { pal = 'blue', r = 0.03, name = "Không khí" } = {}) {
  const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 7), shadeMat(pal), n);
  m.userData.noEdge = true; m.frustumCulled = false; m.count = 0; m.name = name; parent.add(m);
  let k = 0;
  return { mesh: m, begin() { k = 0; }, put(x, y, z) { if (k < n) { M4.makeTranslation(x, y, z); m.setMatrixAt(k++, M4); } }, end() { m.count = k; m.instanceMatrix.needsUpdate = true; } };
}

// air on rails: particles released from seed points z0 (flow units) ride exact paths of the flow F. Each path is traced
// for T seconds of flow time; along it ride `per` particles evenly spaced in time, so the pattern repeats every T/per
// and a scene whose run is a multiple of T closes on itself. Drawn in the world at (x, y)·s + at, in the planes zs.
// red(i, k): true for the particles to draw in red (a timeline, a marked streamline).
export function airStream(parent, F, seeds, { T = 12, per = 24, s = 1, at = [0, 0, 0], zs = [0], window = [-Infinity, Infinity], r = 0.028, red, dt = 0.01 } = {}) {
  const paths = seeds.map(z0 => trace(F, z0, T, dt));
  const n = seeds.length * per * zs.length;
  const blue = dots(parent, n, { pal: 'blue', r }), hot = dots(parent, n, { pal: 'red', r: r * 1.25, name: "Không khí được đánh dấu" });
  // flow time τ (seconds): where every particle is
  return { paths, set(tau) {
    blue.begin(); hot.begin();
    paths.forEach((p, i) => { for (let k = 0; k < per; k++) {
      const t = ((tau + k * T / per) % T + T) % T, q = along(p, t);
      if (!q || q[0] < window[0] || q[0] > window[1]) continue;
      const D = red?.(i, k) ? hot : blue;
      for (const z of zs) D.put(at[0] + q[0] * s, at[1] + q[1] * s, at[2] + z);
    } });
    blue.end(); hot.end();
  } };
}

// a closed flat ring (a wavefront, a vortex core's section) of radius r, in the xy plane; set its size with scale
export function ring(parent, r = 1, color = COLOR.mid, n = 96) {
  const c = []; for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n; c.push(r * Math.cos(a), r * Math.sin(a), 0, r * Math.cos(b), r * Math.sin(b), 0); }
  return lines(parent, c, color);
}

// a flat polyline through world points (a streamline drawn once, a planform's outline)
export function polyline(parent, pts, color = COLOR.mid) {
  const c = []; for (let i = 0; i < pts.length - 1; i++) c.push(...pts[i].toArray(), ...pts[i + 1].toArray());
  return lines(parent, c, color);
}

// a small airplane, nose along +x, wings across z, built round its centre of gravity (a glyph for flight scenes)
export function plane(parent, { s = 1, pal = 'paper', name = "Máy bay" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const p = (geo, pos) => part(g, geo, { pal, tone: 'hi', name, pos });
  p(new THREE.CylinderGeometry(0.07 * s, 0.045 * s, 1.0 * s, 20).rotateZ(-Math.PI / 2), [0, 0, 0]);
  p(new THREE.SphereGeometry(0.07 * s, 16, 12), [0.5 * s, 0, 0]);
  p(new THREE.BoxGeometry(0.2 * s, 0.018 * s, 1.1 * s), [0.06 * s, 0.03 * s, 0]);
  p(new THREE.BoxGeometry(0.12 * s, 0.014 * s, 0.38 * s), [-0.45 * s, 0.02 * s, 0]);
  p(new THREE.BoxGeometry(0.14 * s, 0.17 * s, 0.014 * s), [-0.46 * s, 0.1 * s, 0]);
  return g;
}
