// Electric Circuits kit: schematic symbols drawn on a sheet of paper standing in the scene, as a circuits textbook draws
// them: wires, resistors (zigzags), independent sources (circles), dependent sources (diamonds), capacitors (two
// plates), inductors (coils), grounds, nodes, terminals and op amps, all as ink tubes on the board's plane. Charge moves
// as small red dots along a wire's path (conventional current, + charge); their phase comes from the chapter's clock.
// Every chapter of the subject draws with this over calculus's graph paper (../kit.js), so the figures read as one book.
// Points are board math units [x, y]; the board's unit must be the same in x and y (a schematic board, not a graph).
import * as THREE from 'three';
import { part, shadeMat, arrow, setArrow, V } from './engine/parts.js';
import { graphBoard } from './kit.js';

export { arrow, setArrow };

// a plain sheet for a schematic: graph paper with no grid or axes, centred at world c, math x: [x0, x1], y: [y0, y1]
export function sheet(parent, { c, x, y, unit = 0.8 }) {
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1] - (y[0] + y[1]) / 2 * unit, 0];
  return graphBoard(parent, { at, x, y, unit, grid: [0, 0], axes: false });
}

const M4 = new THREE.Matrix4();
const tubeOf = (pts, r) => {
  const path = new THREE.CurvePath();
  for (let i = 0; i + 1 < pts.length; i++) path.add(new THREE.LineCurve3(pts[i], pts[i + 1]));
  return new THREE.TubeGeometry(path, Math.max(pts.length * 6, 8), r, 8, false);
};
const smoothTube = (pts, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), pts.length * 3, r, 8, false);

// the drawing kit for board B. lift: how far in front of the paper the ink stands; r: a wire's radius (world metres)
export function schem(B, { lift = 0.05, r = 0.028 } = {}) {
  const u = B.ux;
  const W = ([x, y], z = lift) => B.P(x, y, z);
  // the frame of an element from a to b: its centre, unit direction and the left-hand normal, in math units
  const frame = (a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), d = [dx / L, dy / L];
    return { L, d, n: [-d[1], d[0]], c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] };
  };
  const at = (f, s, t = 0) => [f.c[0] + f.d[0] * s + f.n[0] * t, f.c[1] + f.d[1] * s + f.n[1] * t];   // s along, t across
  const ink = (g, pts, { name = "Alambre", pal = 'ink', tone = 'mid', rr = r } = {}) => part(g, tubeOf(pts.map(p => W(p)), rr), { pal, tone, name });
  // the two leads from the ends of a to b up to a body of length len centred between them
  const leads = (g, a, b, f, len, o) => { ink(g, [a, at(f, -len / 2)], o); ink(g, [at(f, len / 2), b], o); };

  const K = {
    W, frame, at,
    // a wire through a list of points
    wire: (g, pts, o = {}) => ink(g, pts, { name: "Alambre", ...o }),
    // a + at p and a − at m, upright on the page whatever the element's direction (h: half a stroke)
    signs(g, p, m, h, { name = "Polaridad", pal = 'ink', tone = 'hi' } = {}) {
      ink(g, [[p[0] - h, p[1]], [p[0] + h, p[1]]], { name, pal, tone, rr: r * 0.9 });
      ink(g, [[p[0], p[1] - h], [p[0], p[1] + h]], { name, pal, tone, rr: r * 0.9 });
      ink(g, [[m[0] - h, m[1]], [m[0] + h, m[1]]], { name, pal, tone, rr: r * 0.9 });
    },
    // a resistor: a zigzag of six peaks between leads
    R(g, a, b, { name = "Resistor", pal = 'ink', tone = 'hi', len = 1.0, amp = 0.17 } = {}) {
      const f = frame(a, b), n = 6, pts = [at(f, -len / 2)];
      for (let i = 0; i < n; i++) pts.push(at(f, -len / 2 + len * (i + 0.5) / n, i % 2 ? -amp : amp));
      pts.push(at(f, len / 2));
      leads(g, a, b, f, len, { name });
      return part(g, tubeOf(pts.map(p => W(p)), r * 1.05), { pal, tone, name });
    },
    // an independent voltage source: a circle with + toward b and − toward a. dc: draw a battery (long and short plates)
    vs(g, a, b, { name = "Fuente de voltaje", pal = 'ink', tone = 'hi', rad = 0.36, ac = false } = {}) {
      const f = frame(a, b); leads(g, a, b, f, 2 * rad, { name });
      const o = new THREE.Group(); g.add(o);
      const ring = part(o, new THREE.TorusGeometry(rad * u, r * 1.1, 10, 48), { pal, tone, name }); ring.position.copy(W(f.c));
      if (ac) {   // a sine wave inside instead of + and −
        const pts = Array.from({ length: 25 }, (_, i) => { const s = -0.55 + 1.1 * i / 24; return at(f, 0.18 * Math.sin(Math.PI * (s / 0.55 + 1)), s * rad); });
        part(o, smoothTube(pts.map(p => W(p)), r * 0.75), { pal, tone, name });
      } else {
        K.signs(o, at(f, rad * 0.5), at(f, -rad * 0.5), rad * 0.3, { name, pal, tone });
      }
      return o;
    },
    // an independent current source: a circle with an arrow inside pointing toward b
    is(g, a, b, { name = "Fuente de corriente", pal = 'ink', tone = 'hi', rad = 0.36 } = {}) {
      const f = frame(a, b); leads(g, a, b, f, 2 * rad, { name });
      const o = new THREE.Group(); g.add(o);
      part(o, new THREE.TorusGeometry(rad * u, r * 1.1, 10, 48), { pal, tone, name }).position.copy(W(f.c));
      K.headed(o, at(f, -rad * 0.6), at(f, rad * 0.62), { name, pal, tone });
      return o;
    },
    // a dependent source: a diamond, with + and − (kind 'v') or an arrow toward b (kind 'i')
    dep(g, a, b, { name = "Fuente dependiente", kind = 'v', pal = 'ink', tone = 'hi', rad = 0.4 } = {}) {
      const f = frame(a, b); leads(g, a, b, f, 2 * rad, { name });
      const o = new THREE.Group(); g.add(o);
      ink(o, [at(f, -rad), at(f, 0, rad), at(f, rad), at(f, 0, -rad), at(f, -rad)], { name, pal, tone, rr: r * 1.05 });
      if (kind === 'i') K.headed(o, at(f, -rad * 0.55), at(f, rad * 0.58), { name, pal, tone });
      else {
        K.signs(o, at(f, rad * 0.45), at(f, -rad * 0.45), rad * 0.24, { name, pal, tone });
      }
      return o;
    },
    // a capacitor: two parallel plates across the line from a to b
    C(g, a, b, { name = "Capacitor", pal = 'ink', tone = 'hi', gap = 0.18, w = 0.6 } = {}) {
      const f = frame(a, b); leads(g, a, b, f, gap, { name });
      const o = new THREE.Group(); g.add(o);
      for (const s of [-gap / 2, gap / 2]) ink(o, [at(f, s, -w / 2), at(f, s, w / 2)], { name, pal, tone, rr: r * 1.6 });
      return o;
    },
    // an inductor: four loops on the left-hand side of a → b
    L(g, a, b, { name = "Inductor", pal = 'ink', tone = 'hi', len = 1.0, turns = 4 } = {}) {
      const f = frame(a, b); leads(g, a, b, f, len, { name });
      const pts = [], k = len / turns / 2;
      for (let i = 0; i < turns; i++) for (let j = 0; j <= 12; j++) { const th = Math.PI * (1 - j / 12); pts.push(at(f, -len / 2 + (2 * i + 1) * k + k * Math.cos(th), k * 1.2 * Math.sin(th))); }
      return part(g, smoothTube(pts.map(p => W(p)), r * 1.05), { pal, tone, name });
    },
    // a switch: a blade from a hinged at a, closed (on b's line) or open (tilted up by 30°)
    sw(g, a, b, { name = "Interruptor", pal = 'ink', tone = 'hi', len = 0.8 } = {}) {
      const f = frame(a, b); leads(g, a, b, f, len, { name });
      const o = new THREE.Group(); g.add(o);
      const hinge = at(f, -len / 2), blade = part(o, new THREE.CylinderGeometry(r, r, 1, 8), { pal, tone, name }); blade.userData.home = null;
      for (const s of [-len / 2, len / 2]) part(o, new THREE.SphereGeometry(r * 2.2, 14, 10), { pal: 'paper', tone, name }).position.copy(W(at(f, s)));
      const UP = V(0, 1, 0);
      o.set = open => {   // open: 0 closed → 1 open
        const th = open * Math.PI / 6, tip = [hinge[0] + len * (f.d[0] * Math.cos(th) + f.n[0] * Math.sin(th)), hinge[1] + len * (f.d[1] * Math.cos(th) + f.n[1] * Math.sin(th))];
        const A = W(hinge), Bw = W(tip), dd = Bw.clone().sub(A);
        blade.position.copy(A).addScaledVector(dd, 0.5); blade.scale.set(1, dd.length(), 1); blade.quaternion.setFromUnitVectors(UP, dd.normalize());
      };
      o.set(0);
      return o;
    },
    // a ground: a short lead down from p and three shrinking bars
    gnd(g, p, { name = "Tierra (nodo de referencia)", pal = 'ink', tone = 'mid' } = {}) {
      const o = new THREE.Group(); g.add(o);
      ink(o, [p, [p[0], p[1] - 0.25]], { name, pal, tone });
      [0.5, 0.32, 0.14].forEach((w, i) => ink(o, [[p[0] - w / 2, p[1] - 0.25 - i * 0.1], [p[0] + w / 2, p[1] - 0.25 - i * 0.1]], { name, pal, tone, rr: r * 1.1 }));
      return o;
    },
    // a node: a solid dot where wires join
    node: (g, p, { name = "Nodo", pal = 'ink', tone = 'hi', rad = 0.075 } = {}) => {
      const m = part(g, new THREE.SphereGeometry(rad * u, 16, 12), { pal, tone, name }); m.position.copy(W(p)); return m;
    },
    // a terminal: an open circle where a load connects
    term(g, p, { name = "Terminal", pal = 'ink', tone = 'hi', rad = 0.09 } = {}) {
      const o = new THREE.Group(); g.add(o);
      part(o, new THREE.TorusGeometry(rad * u, r * 0.9, 10, 28), { pal, tone, name }).position.copy(W(p));
      part(o, new THREE.CircleGeometry(rad * u * 0.9, 20), { pal: 'paper', tone: 'faint', name }).position.copy(W(p, lift - 0.01));
      return o;
    },
    // a short straight arrow with a head, drawn in the paper's plane (current arrows inside sources, reference arrows)
    headed(g, a, b, { name = 'Arrow', pal = 'ink', tone = 'hi', rr = r * 0.9 } = {}) {
      const A = W(a), Bw = W(b), d = Bw.clone().sub(A), len = d.length(), hl = Math.min(0.16 * u / 0.8, len * 0.45);
      const o = new THREE.Group(); g.add(o);
      const sh = part(o, new THREE.CylinderGeometry(rr, rr, len - hl, 8), { pal, tone, name });
      const tip = part(o, new THREE.ConeGeometry(rr * 3, hl, 16), { pal, tone, name });
      const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize());
      sh.quaternion.copy(q); tip.quaternion.copy(q);
      sh.position.copy(A).addScaledVector(d, (len - hl) / 2 / len); tip.position.copy(A).addScaledVector(d, (len - hl / 2) / len);
      return o;
    },
    // a loop arrow: an arc of about 300° round centre c (a mesh current, a KVL walk), clockwise unless cw is false
    loop(g, c, rad, { name = "Espira", pal = 'blue', tone = 'hi', cw = true } = {}) {
      const o = new THREE.Group(); g.add(o);
      const a0 = cw ? 2.2 : 0.95, a1 = cw ? 2.2 - 5.0 : 0.95 + 5.0, pts = Array.from({ length: 40 }, (_, i) => { const a = a0 + (a1 - a0) * i / 39; return [c[0] + rad * Math.cos(a), c[1] + rad * Math.sin(a)]; });
      part(o, smoothTube(pts.map(p => W(p)), r * 0.9), { pal, tone, name });
      const e = pts[39], q = pts[37], A = W(q), Bw = W(e), d = Bw.clone().sub(A).normalize();
      const tip = part(o, new THREE.ConeGeometry(r * 3.2, 0.18 * u / 0.8, 16), { pal, tone, name });
      tip.position.copy(Bw); tip.quaternion.setFromUnitVectors(V(0, 1, 0), d);
      return o;
    },
    // a closed outline through points (a supernode's or supermesh's boundary), thin and red by default
    outline(g, pts, { name = "Frontera", pal = 'red', tone = 'mid' } = {}) { return ink(g, [...pts, pts[0]], { name, pal, tone, rr: r * 0.55 }); },
    // a circuit drawn as columns standing on a ground wire, joined along the top: cols [{ x, kind, label, down, pal, name }],
    // tops [{ x0, x1, kind, label, pal, name }] (kind: R, V, I, F (a dependent current source), E (dependent voltage), C, L, W).
    // Verticals run bottom → top (a source's + or arrow up) unless down. Returns label anchors for the caller.
    ladder(g, cols, tops, { yt = 1.6, yb = -1.6, nodes = [] } = {}) {
      const draw = (kind, a, b, o) => kind === 'R' ? K.R(g, a, b, o) : kind === 'V' ? K.vs(g, a, b, o) : kind === 'I' ? K.is(g, a, b, o) : kind === 'F' ? K.dep(g, a, b, { ...o, kind: 'i' }) : kind === 'E' ? K.dep(g, a, b, o) : kind === 'C' ? K.C(g, a, b, o) : kind === 'L' ? K.L(g, a, b, o) : K.wire(g, [a, b], o);
      const xs = cols.map(c => c.x); K.wire(g, [[Math.min(...xs), yb], [Math.max(...xs), yb]]);
      for (const c of cols) { const a = [c.x, yb], b = [c.x, yt]; draw(c.kind, c.down ? b : a, c.down ? a : b, { pal: c.pal ?? 'ink', ...(c.name ? { name: c.name } : {}) }); }
      for (const t of tops) draw(t.kind, [t.x0, yt], [t.x1, yt], { pal: t.pal ?? 'ink', ...(t.name ? { name: t.name } : {}) });
      for (const p of nodes) K.node(g, p);
    },
    // an op amp: a triangle centred at p pointing right (w wide, h tall); − input on top unless flip. Returns its pins.
    opamp(g, p, { name = "Amplificador operacional", pal = 'ink', tone = 'hi', w = 1.5, h = 1.6, flip = false } = {}) {
      const [x, y] = p, o = new THREE.Group(); g.add(o);
      ink(o, [[x - w / 2, y + h / 2], [x + w / 2, y], [x - w / 2, y - h / 2], [x - w / 2, y + h / 2]], { name, pal, tone, rr: r * 1.1 });
      const top = [x - w / 2, y + h / 4], bot = [x - w / 2, y - h / 4], s = 0.12;
      const inv = flip ? bot : top, non = flip ? top : bot;
      ink(o, [[inv[0] + 0.12, inv[1]], [inv[0] + 0.12 + 2 * s, inv[1]]], { name, pal, tone, rr: r * 0.8 });
      ink(o, [[non[0] + 0.12, non[1]], [non[0] + 0.12 + 2 * s, non[1]]], { name, pal, tone, rr: r * 0.8 });
      ink(o, [[non[0] + 0.12 + s, non[1] - s], [non[0] + 0.12 + s, non[1] + s]], { name, pal, tone, rr: r * 0.8 });
      return Object.assign(o, { inv, non, out: [x + w / 2, y] });
    },
    // charge carriers: n red dots spread evenly along a closed or open path (math points); set(phase) slides them,
    // phase in [0, 1) moving each dot one spacing, so a loop that adds whole spacings per run closes on itself
    flow(g, path, { n = 12, pal = 'red', rad = 0.055, closed = true } = {}) {
      const pts = closed ? [...path, path[0]] : path, seg = [], cum = [0];
      for (let i = 0; i + 1 < pts.length; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(l); cum.push(cum[i] + l); }
      const total = cum[cum.length - 1];
      const m = new THREE.InstancedMesh(new THREE.SphereGeometry(rad * u, 12, 8), shadeMat(pal), n);
      m.userData.noEdge = true; m.frustumCulled = false; g.add(m);
      const pos = s => { s = ((s % total) + total) % total; let i = 0; while (i < seg.length - 1 && s > cum[i + 1]) i++; const t = (s - cum[i]) / (seg[i] || 1); return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]; };
      m.set = (phase, on = true) => {
        m.visible = on; if (!on) return;
        for (let k = 0; k < n; k++) { const s = (k + phase) * total / n, q = W(pos(s), lift + 0.02); M4.makeTranslation(q.x, q.y, q.z); m.setMatrixAt(k, M4); }
        m.instanceMatrix.needsUpdate = true;
      };
      m.set(0);
      return m;
    },
  };
  return K;
}
