// Optics kit: what every chapter of the subject draws light with, so the figures read as one book. Rays are ink tubes
// with an arrowhead on each leg; a ray's extension traced back is dashed; angles are thin arcs from the normal;
// objects and images are solid arrows standing on the axis; glass is a pale paper solid. Waves are live tubes on graph
// paper (calculus's kit, ../kit.js). Colour code across the subject: red is the incoming light and the object, blue the
// light that leaves and the image; grey is a ghost or a part of the light that is not the point.
import * as THREE from 'three';
import { rod, setRod, V } from './kit.js';
import { part, liveTube, shadeMat } from './engine/parts.js';

export { V };
const UP = V(0, 1, 0);
export const fmt = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);   // a true minus sign
export const mark = (html, at, cls = 'mark') => ({ cls, html, at });
export const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
export const glassMat = (opacity = 0.22) => { const m = shadeMat('paper', { opacity }); m.side = THREE.DoubleSide; return m; };

// a ray of up to `legs` straight legs through the points given each frame (fewer points hide the rest), an arrowhead
// at each leg's middle. Returns set(points).
export function ray(parent, name, { legs = 2, r = 0.035, pal = 'ink', tone = 'hi', mat } = {}) {
  const rods = Array.from({ length: legs }, () => { const m = rod(parent, { r, pal, tone, name }); if (mat) m.material = mat; m.userData.home = null; return m; });
  const heads = rods.map(() => { const m = part(parent, new THREE.ConeGeometry(r * 3.4, r * 10, 18), { pal, tone, name, mat }); m.userData.home = null; return m; });
  const d = V();
  return pts => rods.forEach((m, i) => {
    const a = pts[i], b = pts[i + 1], h = heads[i];
    if (!a || !b) { m.visible = h.visible = false; return; }
    m.visible = true; setRod(m, a, b);
    d.subVectors(b, a); h.visible = d.length() > 0.4;
    h.position.copy(a).addScaledVector(d, 0.5); h.quaternion.setFromUnitVectors(UP, d.normalize());
  });
}
// a dashed segment: set(A, B), or set(null) to hide
export function dashed(parent, name, n = 16, { r = 0.02, pal = 'dark', tone = 'lo' } = {}) {
  const bits = Array.from({ length: n }, () => { const m = rod(parent, { r, pal, tone, name }); m.userData.home = null; return m; }), a = V(), b = V();
  return (A, B) => bits.forEach((m, k) => {
    m.visible = !!A;
    if (A) setRod(m, a.copy(A).lerp(B, k / n), b.copy(A).lerp(B, (k + 0.55) / n));
  });
}
// an arc about centre o, radius r, from angle a0 to a1 (degrees, anticlockwise from +x): m.set(o, r, a0, a1)
export function arc(parent, pal, name, n = 24) {
  const geo = liveTube(n, 0.025, 8), m = part(parent, geo, { pal, tone: 'hi', name }), pts = Array.from({ length: n + 1 }, () => V());
  m.userData.home = null;
  m.set = (o, r, a0, a1) => {
    m.visible = Math.abs(a1 - a0) > 0.5;
    if (!m.visible) return;
    pts.forEach((p, i) => { const t = (a0 + (a1 - a0) * i / n) * Math.PI / 180; p.set(o.x + r * Math.cos(t), o.y + r * Math.sin(t), o.z); });
    geo.update(pts);
  };
  return m;
}
// a solid arrow standing on the axis (an object or its image): g.set(base, height) in world units, height < 0 hangs
// down; g.fade(opacity) pales a virtual image
export function standing(parent, pal, name, opacity = 1) {
  const mat = shadeMat(pal, { opacity }).clone();
  const g = new THREE.Group(); parent.add(g);
  const shaft = part(g, new THREE.CylinderGeometry(0.07, 0.07, 1, 18), { pal, tone: 'hi', name, mat });
  const tip = part(g, new THREE.ConeGeometry(0.2, 0.42, 24), { pal, tone: 'hi', name, mat });
  shaft.userData.home = tip.userData.home = null;
  g.set = (base, h) => {
    g.visible = Math.abs(h) > 0.05;
    if (!g.visible) return;
    const s = Math.sign(h), L = Math.abs(h), hl = Math.min(0.42, L * 0.5);
    shaft.scale.set(1, L - hl, 1); shaft.position.set(base.x, base.y + s * (L - hl) / 2, base.z);
    tip.scale.set(1, hl / 0.42, 1); tip.position.set(base.x, base.y + s * (L - hl / 2), base.z); tip.rotation.z = s > 0 ? 0 : Math.PI;
  };
  g.fade = o => { mat.uniforms.uOpacity.value = o; };
  return g;
}
// where a ray from P in direction d (board units) leaves the board B
export function clip(B, P, d) {
  let t = 1e9;
  if (d.x > 1e-9) t = Math.min(t, (B.x1 - P.x) / d.x); else if (d.x < -1e-9) t = Math.min(t, (B.x0 - P.x) / d.x);
  if (d.y > 1e-9) t = Math.min(t, (B.y1 - P.y) / d.y); else if (d.y < -1e-9) t = Math.min(t, (B.y0 - P.y) / d.y);
  return { x: P.x + d.x * t, y: P.y + d.y * t };
}
// a thin lens of revolution about the board's x axis at board x = x0: half-thickness t(r) for r from 0 to the rim ap
// (board units); convex (thick middle) or concave (thin middle)
export function lens(parent, B, x0, ap, { convex = true, name = "Ống kính", opacity = 0.3, thick = 1.5 } = {}) {
  const u = B.ux, t = r => convex ? 0.2 + thick * (1 - (r / ap) ** 2) : 0.25 + thick * (r / ap) ** 2, prof = [], n = 24;
  for (let i = 0; i <= n; i++) { const r = ap * i / n; prof.push(new THREE.Vector2(r * u, -t(r) * u)); }
  for (let i = n; i >= 0; i--) { const r = ap * i / n; prof.push(new THREE.Vector2(Math.max(r, 1e-3) * u, t(r) * u)); }
  const c = B.P(x0, 0);
  return part(parent, new THREE.LatheGeometry(prof, 48).rotateZ(-Math.PI / 2).translate(c.x, c.y, c.z), { tone: 'mid', name, mat: glassMat(opacity) });
}
// a wave drawn as a live tube on a board: set(fn, a, b) redraws y = fn(x) over [a, b] (board units) every frame
export function wave(B, parent, { n = 200, r = 0.03, pal = 'ink', tone = 'hi', name = "Sóng", lift = 0.04 } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone, name }), pts = Array.from({ length: n + 1 }, () => V());
  m.userData.home = null;
  m.set = (fn, a, b) => { pts.forEach((p, i) => { const x = a + (b - a) * i / n; p.copy(B.P(x, fn(x), lift)); }); geo.update(pts); };
  return m;
}
// a polyline through world points as a live tube (wavefront arcs, intensity traces): m.set(points), up to n + 1 of them
export function trace(parent, { n = 120, r = 0.03, pal = 'ink', tone = 'hi', name = "Vết vẽ" } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone, name }), pts = Array.from({ length: n + 1 }, () => V());
  m.userData.home = null;
  m.set = list => { pts.forEach((p, i) => p.copy(list[Math.min(i, list.length - 1)])); geo.update(pts); };
  return m;
}
// light moving along a path: n beads spaced evenly along a polyline (world points), shifted by u (0…1, one spacing
// per loop, so the loop closes): set(points, u)
export function beads(parent, n, { r = 0.08, pal = 'paper', tone = 'hi', name = "Ánh sáng" } = {}) {
  const list = Array.from({ length: n }, () => { const m = part(parent, new THREE.SphereGeometry(r, 14, 10), { pal, tone, name }); m.userData.home = null; return m; });
  return (pts, u) => {
    const lens = pts.slice(1).map((p, i) => p.distanceTo(pts[i])), L = lens.reduce((a, b) => a + b, 0);
    list.forEach((m, k) => {
      let d = ((k + u) / n) * L, i = 0;
      while (i < lens.length - 1 && d > lens[i]) { d -= lens[i]; i++; }
      m.visible = L > 0; if (L > 0) m.position.copy(pts[i]).lerp(pts[i + 1], Math.min(d / lens[i], 1));
    });
  };
}
