// Differential equations kit: what every chapter of the subject draws on calculus's graph paper (../kit.js).
// Slope fields (short rods at the slope an equation gives), direction fields for systems (short rods with a head,
// pointing the way a point moves), dashed lines, paths that are rewritten every frame (a trajectory growing as time
// runs), a coil spring and a numerical integrator (RK4) for the curves no formula gives. A board here has its own
// x and y scales (sx, sy) and names its axes, so a chapter describes each board in one line.
import * as THREE from 'three';
import { graphBoard, setRod, V } from './kit.js';
import { part, liveTube } from './engine/parts.js';

export { V };

// graph paper. s: { at, x: [x0, x1], y: [y0, y1], sx, sy, grid: [dx, dy], ticks: [dx, dy], names: [x, y] }
export function board(parent, s) {
  const G = graphBoard(parent, { at: s.at, x: s.x, y: s.y, unit: [s.sx, s.sy], grid: s.grid, ticks: s.ticks || s.grid });
  return { ...G, sx: s.sx, sy: s.sy, tickLabels: () => G.tickLabels({ xName: s.names?.[0] ?? 'x', yName: s.names?.[1] ?? 'y', skipX: s.skipX ?? [], skipY: s.skipY ?? [] }) };
}
// the centre of each board in world space, for the cameras in pages.js
export const centers = S => Object.fromEntries(Object.entries(S).map(([k, s]) => [k, [s.at[0] + (s.x[0] + s.x[1]) / 2 * s.sx, s.at[1] + (s.y[0] + s.y[1]) / 2 * s.sy, 0]]));
export const range = (a, b, d) => Array.from({ length: Math.round((b - a) / d) + 1 }, (_, i) => +(a + i * d).toFixed(10));
export const gridPts = (xs, ys) => ys.flatMap(y => xs.map(x => [x, y]));

const rodGeo = new Map(), coneGeo = new Map();
const cylOf = r => { if (!rodGeo.has(r)) rodGeo.set(r, new THREE.CylinderGeometry(r, r, 1, 20)); return rodGeo.get(r); };
// a slope field: one short rod per point, centred on it, at the slope f(x, y) gives there (on the board's own scales).
// Returns the rods, so a chapter can sketch them in one at a time.
export function slopeField(B, parent, f, pts, { len = 0.4, r = 0.018, pal = 'dark', tone = 'lo', name = "Segmento de pendiente", lift = 0.05 } = {}) {
  return pts.map(([x, y]) => {
    const m = part(parent, cylOf(r), { pal, tone, name }); m.userData.home = null;
    const s = f(x, y), d = (Number.isFinite(s) ? V(B.sx, s * B.sy, 0) : V(0, 1, 0)).normalize().multiplyScalar(len / 2), c = B.P(x, y, lift);
    setRod(m, c.clone().sub(d), c.clone().add(d));
    return m;
  });
}
// a direction field for x′ = F(x, y): at each point a short rod with a small cone at its head, the way a point there
// moves. Equal lengths: the field shows direction, the motion shows speed. Points where F vanishes get nothing.
export function dirField(B, parent, F, pts, { len = 0.36, r = 0.014, pal = 'dark', tone = 'lo', name = "Dirección", lift = 0.05 } = {}) {
  const head = len * 0.32;
  if (!coneGeo.has(head)) coneGeo.set(head, new THREE.ConeGeometry(head * 0.42, head, 14));
  for (const [x, y] of pts) {
    const [u, v] = F(x, y), d = V(u * B.sx, v * B.sy, 0);
    if (d.length() < 1e-9) continue;
    d.normalize();
    const c = B.P(x, y, lift), a = c.clone().addScaledVector(d, -len / 2), b = c.clone().addScaledVector(d, len / 2 - head * 0.6);
    const m = part(parent, cylOf(r), { pal, tone, name }); m.userData.home = null; setRod(m, a, b);
    const t = part(parent, coneGeo.get(head), { pal, tone, name }); t.userData.home = null;
    t.position.copy(c).addScaledVector(d, len / 2 - head / 2); t.quaternion.setFromUnitVectors(V(0, 1, 0), d);
  }
}
// a dashed straight line between math points, as short rods
export function dashes(B, parent, [xa, ya], [xb, yb], { n = 16, r = 0.014, pal = 'dark', tone = 'lo', name = "Recta", lift = 0.03 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  for (let i = 0; i < n; i++) {
    const u0 = i / n, u1 = (i + 0.55) / n, m = part(g, cylOf(r), { pal, tone, name }); m.userData.home = null;
    setRod(m, B.P(xa + (xb - xa) * u0, ya + (yb - ya) * u0, lift), B.P(xa + (xb - xa) * u1, ya + (yb - ya) * u1, lift));
  }
  return g;
}
// a path through math points that changes every frame (a trajectory growing, a solution redrawn for a new constant):
// set(points) resamples the list to the tube's n + 1 points; fewer than 2 points hides it. Off-board points are clamped.
export function livePath(B, parent, { n = 200, r = 0.035, pal = 'red', tone = 'hi', name = "Camino", lift = 0.04 } = {}) {
  const geo = liveTube(n, r, 14), m = part(parent, geo, { pal, tone, name });
  m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V()), cl = (v, a, b) => Math.min(Math.max(v, a), b);
  m.set = list => {
    m.visible = list.length > 1;
    if (!m.visible) return;
    for (let i = 0; i <= n; i++) {
      const u = i / n * (list.length - 1), k = Math.min(Math.floor(u), list.length - 2), w = u - k, [xa, ya] = list[k], [xb, yb] = list[k + 1];
      pts[i].copy(B.P(cl(xa + (xb - xa) * w, B.x0, B.x1), cl(ya + (yb - ya) * w, B.y0, B.y1), lift));
    }
    geo.update(pts);
  };
  return m;
}
// the points of y = fn(x) on [a, b] in the longest unbroken run that stays on the board (for livePath: a curve that
// leaves the board is cut there, not clamped to its edge)
export function runOf(B, fn, a, b, n = 200) {
  let best = [], cur = [];
  for (let i = 0; i <= n; i++) {
    const x = a + (b - a) * i / n, y = fn(x);
    if (Number.isFinite(y) && B.inside(x, y)) cur.push([x, y]); else { if (cur.length > best.length) best = cur; cur = []; }
  }
  return cur.length > best.length ? cur : best;
}
// a fixed path through math points (an integrated trajectory), broken where it leaves the board
export function path(B, parent, list, { r = 0.03, pal = 'ink', tone = 'hi', name = "Camino", lift = 0.03 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  let run = [];
  const flush = () => { if (run.length > 1) part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(run, false, 'centripetal'), Math.max(run.length * 2, 8), r, 12), { pal, tone, name }); run = []; };
  // straight between the given points: each stretch is filled in with points a few hundredths apart, so the spline
  // through them keeps the corners (a pulse stays square)
  const pts = [];
  list.forEach(([x, y], i) => {
    if (i > 0) { const [xa, ya] = list[i - 1], n = Math.min(60, Math.ceil(B.P(xa, ya).distanceTo(B.P(x, y)) / 0.04)); for (let k = 1; k < n; k++) pts.push([xa + (x - xa) * k / n, ya + (y - ya) * k / n]); }
    pts.push([x, y]);
  });
  for (const [x, y] of pts) if (Number.isFinite(x) && Number.isFinite(y) && B.inside(x, y)) run.push(B.P(x, y, lift)); else flush();
  flush();
  return g;
}

// a coil spring between two world points, reshaped in place when its length changes: set(a, b)
const UP = V(0, 1, 0);
export function coil(parent, { coils = 12, R = 0.16, wire = 0.025, name = "Resorte", pal = 'dark' } = {}) {
  const n = coils * 16, geo = liveTube(n + 4, wire, 8), m = part(parent, geo, { tone: 'hi', pal, name });
  m.userData.home = null;
  let last = -1;
  m.set = (a, b) => {
    const len = a.distanceTo(b);
    if (Math.abs(len - last) > 1e-4) {
      last = len;
      const lead = Math.min(0.12, len * 0.1), body = len - 2 * lead, pts = [V(0, 0, 0), V(0, lead / 2, 0)];
      for (let i = 0; i <= n; i++) { const u = i / n, ang = u * coils * Math.PI * 2; pts.push(V(R * Math.sin(ang), lead + u * body, R * Math.cos(ang))); }
      pts.push(V(0, len - lead / 2, 0), V(0, len, 0));
      geo.update(pts);
    }
    m.position.copy(a);
    m.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize());
  };
  return m;
}

// the longest run of math points that stays on the board (a trajectory is drawn only while it is on the paper)
export function clipRun(B, list) {
  let best = [], cur = [];
  for (const [x, y] of list) { if (Number.isFinite(x) && Number.isFinite(y) && B.inside(x, y)) cur.push([x, y]); else { if (cur.length > best.length) best = cur; cur = []; } }
  return cur.length > best.length ? cur : best;
}

export { rk4, at, orbit, eig2, linF } from './ode.js';
