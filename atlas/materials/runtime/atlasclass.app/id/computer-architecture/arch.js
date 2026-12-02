// Computer architecture kit: the shapes every chapter of the book reuses, as paper solids standing in the xy plane
// facing the camera (+z). Bits are cells in a row (a 1 is a raised, coloured cell, a 0 a flat paper one); logic gates
// are the standard schematic outlines (AND, OR, XOR, NOT, NAND, NOR) cut from card; wires are thin ink tubes that turn
// red while they carry a 1; units (an ALU, a register file, a memory) are labelled blocks. Values and names are HTML
// labels (the caller's), set in the mono of ../code.css as class val.
import * as THREE from 'three';
import { part, box, shadeMat, V } from './engine/parts.js';

export const tv = V();
// a thing update() moves or recolours: the explode springs leave it alone
export const mover = (g, geo, o) => { const m = part(g, geo, { tone: 'hi', ...o }); m.userData.home = null; return m; };
export const bitsOf = (x, n) => Array.from({ length: n }, (_, i) => (x >>> (n - 1 - i)) & 1);   // most significant first
export const bin = (x, n, gap = 4) => bitsOf(x, n).map((b, i) => (i && (n - i) % gap === 0 ? ' ' : '') + b).join('');
export const hex = (x, n = 2) => '0x' + (x >>> 0).toString(16).toUpperCase().padStart(n, '0');

// ---------- bits ----------
// a row of n cells centred on c, most significant bit on the left; set(bits, pal) lifts and colours the 1s.
// at(i) is the front-centre of cell i (for its label); x(i) its centre's x.
export function bitRow(parent, n, c, { w = 0.9, h = 0.9, d = 0.5, gap = 0.12, name = "Mata bor", pal1 = 'red', group = 0, ggap = 0.3 } = {}) {
  const step = w + gap, extra = i => group ? Math.floor(i / group) * ggap : 0, span = (n - 1) * step + (group ? Math.floor((n - 1) / group) * ggap : 0);
  const x = i => c.x - span / 2 + i * step + extra(i);
  const cells = Array.from({ length: n }, (_, i) => mover(parent, box(w, h, d, 0.06), { pal: 'paper', tone: 'mid', name: `${name} ${n - 1 - i}`, pos: [x(i), c.y, c.z] }));
  const row = {
    cells, x, n, w, h, d, c,
    at: (i, dz = 0) => V(x(i), c.y, c.z + d / 2 + 0.04 + dz),
    set(bits, pal = pal1, lift = 0.18) { cells.forEach((m, i) => { const on = !!bits[i]; m.material = shadeMat(on ? (typeof pal === 'function' ? pal(i) : pal) : 'paper'); m.position.set(x(i), c.y, c.z + (on ? lift : 0)); }); },
  };
  return row;
}

// ---------- gates ----------
// outlines in a 2 × 1.6 box centred on the origin, inputs on the left (x = −1), output on the right (x = +1)
function outline(kind) {
  const s = new THREE.Shape();
  if (kind === 'and' || kind === 'nand') { s.moveTo(-0.8, -0.8); s.lineTo(0, -0.8); s.absarc(0, 0, 0.8, -Math.PI / 2, Math.PI / 2, false); s.lineTo(-0.8, 0.8); s.lineTo(-0.8, -0.8); }
  else if (kind === 'not') { s.moveTo(-0.7, -0.7); s.lineTo(0.62, 0); s.lineTo(-0.7, 0.7); s.lineTo(-0.7, -0.7); }
  else { s.moveTo(-0.8, -0.8); s.quadraticCurveTo(0.35, -0.8, 0.85, 0); s.quadraticCurveTo(0.35, 0.8, -0.8, 0.8); s.quadraticCurveTo(-0.45, 0, -0.8, -0.8); }   // or, nor, xor
  return s;
}
const GEO = {};
const gateGeo = kind => GEO[kind] ??= new THREE.ExtrudeGeometry(outline(kind), { depth: 0.36, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2, curveSegments: 24 }).translate(0, 0, -0.18);
// a gate at pos, scale s: { g, in(i, n) input pin i of n, out() output pin }; NAND, NOR and NOT carry the bubble
export function gate(parent, kind, pos, { s = 1, name = kind.toUpperCase() + ' gate', pal = 'paper' } = {}) {
  const g = new THREE.Group(); g.position.copy(pos); g.scale.setScalar(s); parent.add(g);
  part(g, gateGeo(kind), { pal, tone: 'mid', name });
  if (kind === 'xor') {   // the second curve behind the OR outline
    const c = new THREE.QuadraticBezierCurve3(V(-1.0, -0.8, 0), V(-0.65, 0, 0), V(-1.0, 0.8, 0));
    part(g, new THREE.TubeGeometry(c, 20, 0.05, 6), { pal: 'ink', tone: 'mid', name });
  }
  const bub = ['nand', 'nor', 'not'].includes(kind);
  const tip = { and: 0.8, nand: 0.8, not: 0.62, or: 0.85, nor: 0.85, xor: 0.85 }[kind];
  if (bub) part(g, new THREE.TorusGeometry(0.12, 0.045, 8, 24), { pal: 'ink', tone: 'mid', name, pos: [tip + 0.13, 0, 0] });
  const ox = tip + (bub ? 0.26 : 0), ix = kind === 'not' ? -0.7 : kind === 'xor' ? -0.95 : -0.75;
  return {
    g, kind,
    in: (i, n = 2) => V(pos.x + ix * s, pos.y + (n === 1 ? 0 : (0.45 - 0.9 * i / (n - 1)) * s), pos.z),
    out: () => V(pos.x + ox * s, pos.y, pos.z),
  };
}
export const GATE = { and: (a, b) => a & b, or: (a, b) => a | b, xor: (a, b) => a ^ b, nand: (a, b) => 1 - (a & b), nor: (a, b) => 1 - (a | b), not: a => 1 - a };

// ---------- wires ----------
// a wire through the corner points pts: one rod per segment; set(on) turns it red while it carries a 1
const unitCyl = new THREE.CylinderGeometry(1, 1, 1, 8), UP = V(0, 1, 0);
export function wire(parent, pts, { r = 0.04, name = "Kawat", on = 'red', off = 'dark' } = {}) {
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], d = b.clone().sub(a), len = d.length();
    if (len < 1e-4) continue;
    const m = mover(parent, unitCyl, { pal: off, tone: 'mid', name });
    m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); m.scale.set(r, len, r);
    segs.push(m);
  }
  // the joints, so a corner reads as one bent wire
  const joints = pts.slice(1, -1).map(p => mover(parent, new THREE.SphereGeometry(r, 8, 6), { pal: off, tone: 'mid', name, pos: [p.x, p.y, p.z] }));
  let state = null;
  return { pts, set(v) { const k = v === true || v === 1 ? on : v === false || v === 0 ? off : v; if (k === state) return; state = k; for (const m of [...segs, ...joints]) m.material = shadeMat(k); } };
}
// the point the fraction u of the way along the polyline pts
export function along(out, pts, u) {
  const L = []; let tot = 0;
  for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); L.push(l); tot += l; }
  let s = Math.min(Math.max(u, 0), 1) * tot;
  for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) return out.lerpVectors(pts[i], pts[i + 1], L[i] ? Math.min(s / L[i], 1) : 0); s -= L[i]; }
  return out.copy(pts[0]);
}
// a right-angled path from a to b: across to x = mid (default half way), then up or down, then across
export const elbow = (a, b, mid = (a.x + b.x) / 2) => [a.clone(), V(mid, a.y, a.z), V(mid, b.y, b.z), b.clone()];

// ---------- units ----------
// a labelled block (an ALU, a register file, a memory, a pipeline register): its name is the caller's label
export const unit = (g, c, [w, h, d = 0.6], name, { pal = 'paper', tone = 'mid' } = {}) => part(g, box(w, h, d, 0.08), { pal, tone, name, pos: [c.x, c.y, c.z] });
// the ALU's outline: a trapezoid with the notch on its input side, pointing right
export function aluShape(g, c, { s = 1, name = 'ALU', pal = 'paper' } = {}) {
  const sh = new THREE.Shape();
  sh.moveTo(-0.7, -1.6); sh.lineTo(0.7, -0.8); sh.lineTo(0.7, 0.8); sh.lineTo(-0.7, 1.6); sh.lineTo(-0.7, 0.35); sh.lineTo(-0.35, 0); sh.lineTo(-0.7, -0.35); sh.lineTo(-0.7, -1.6);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 }).translate(0, 0, -0.25);
  const m = part(g, geo, { pal, tone: 'mid', name, pos: [c.x, c.y, c.z] }); m.scale.setScalar(s);
  return { m, a: V(c.x - 0.7 * s, c.y + 0.9 * s, c.z), b: V(c.x - 0.7 * s, c.y - 0.9 * s, c.z), out: V(c.x + 0.7 * s, c.y, c.z) };
}
// a small token that travels along a wire (a value, an instruction): a rounded block
export const token = (g, name, [w, h, d] = [0.5, 0.36, 0.3], pal = 'red') => mover(g, box(w, h, d, 0.05), { pal, name });

// ---------- a small circuit ----------
// inputs: { id: Vector3 } (each a pad on the left); gates: [{ id, kind, at: Vector3, ins: [src | [src, midX]], s }];
// outs: { id: [src, Vector3] } (a pad on the right). set(vals) evaluates every gate in order, lights the pads and turns
// each wire red while it carries a 1, and returns every node's value. pin(id) is a node's output point.
export function circuit(parent, inputs, gates, outs = {}, { name = "Rangkaian", s = 1 } = {}) {
  const pads = {}, pinAt = {}, G = {}, wires = [];
  for (const [id, p] of Object.entries(inputs)) { pads[id] = mover(parent, box(0.5, 0.5, 0.4, 0.06), { pal: 'paper', tone: 'mid', name: `Masukan ${id}`, pos: [p.x, p.y, p.z] }); pinAt[id] = V(p.x + 0.25, p.y, p.z); }
  for (const d of gates) { G[d.id] = gate(parent, d.kind, d.at, { s: d.s ?? s, name: d.name ?? `Gerbang ${d.kind.toUpperCase()}` }); pinAt[d.id] = G[d.id].out(); }
  for (const d of gates) d.ins.forEach((src, i) => { const [id, mid] = Array.isArray(src) ? src : [src]; const b = G[d.id].in(i, d.ins.length); wires.push([id, wire(parent, elbow(pinAt[id], b, mid), { name: `Kabel dari ${id}` })]); });
  for (const [id, [src, p, mid]] of Object.entries(outs)) { pads[id] = mover(parent, box(0.5, 0.5, 0.4, 0.06), { pal: 'paper', tone: 'mid', name: `Keluaran ${id}`, pos: [p.x, p.y, p.z] }); wires.push([src, wire(parent, elbow(pinAt[src], V(p.x - 0.25, p.y, p.z), mid), { name: `Keluaran ${id}` })]); }
  return {
    G, pads, pin: id => pinAt[id],
    set(vals, { lit = null } = {}) {
      const v = { ...vals };
      for (const d of gates) v[d.id] = GATE[d.kind](...d.ins.map(src => v[Array.isArray(src) ? src[0] : src]));
      for (const [id, [src]] of Object.entries(outs)) v[id] = v[src];
      for (const [id, w] of wires) w.set(lit ? (lit.has(id) ? 'red' : v[id] ? 'blue' : 'dark') : v[id] ? 'red' : 'dark');
      for (const [id, m] of Object.entries(pads)) m.material = shadeMat(v[id] ? 'red' : 'paper');
      return v;
    },
  };
}
