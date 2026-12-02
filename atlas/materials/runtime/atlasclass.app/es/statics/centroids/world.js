// The figure: six scenes along +x. An L-shaped plate hung from one hole and then another, its two plumb lines crossing
// at its centroid; a triangle swept by a thin strip; a T-section taken apart into two rectangles; a plank turned from
// flat to on edge about a fixed axis; the T-section's two parts and their distances from its centroid axis; a square
// bar reshaped into an I-beam of the same area.
// Colour code: ink = the bodies; red = the centroid (and the strip being summed); blue = the axis a second moment is about.
import * as THREE from 'three';
import { part, box, lines, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { joint, dimLine } from '../statics.js';
import * as M from './model.js';

export const STATIONS = { cg: 0, integrate: 14, composite: 28, inertia: 42, parallel: 56, ibeam: 70 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const label = (cls, html, at) => labels.push({ cls, html, at });
  const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
  const slab = (shape, depth, opts) => { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2); return g; };
  const dot = (parent, pal = 'red', r = 0.07, name = "Centroide") => part(parent, new THREE.SphereGeometry(r, 18, 14), { pal, tone: 'hi', name });
  const axisLine = (x0, x1, y, z = 0.3) => lines(root, [x0, y, z, x1, y, z], COLOR.blueMid);

  // ---------- opener: an L-plate hung from two holes ----------
  const X0 = STATIONS.cg, PIN = V(X0, 3.7, 0.12), PS = 3, LP = M.LP;
  const g0 = asm('cg', root, { title: "Encuentra el punto de equilibrio colgando la placa", sub: "las plomadas se cruzan en el centroide" });
  part(root, box(1.6, 0.12, 0.6, 0.02), { pal: 'base', tone: 'lo', pos: [X0, 4.05, 0], name: "Viga" });
  part(root, new THREE.CylinderGeometry(0.035, 0.035, 0.4, 10), { pal: 'dark', tone: 'mid', pos: [X0, 3.85, 0.1], name: "Soporte" });
  joint(g0, PIN, { r: 0.05, name: "Clavija" });
  const pivot = new THREE.Group(); pivot.position.copy(PIN); g0.add(pivot); pivot.userData.home = null;
  const plate = new THREE.Group(); pivot.add(plate);
  { const a = LP.a * PS, t = LP.t * PS, sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(a, 0); sh.lineTo(a, t); sh.lineTo(t, t); sh.lineTo(t, a); sh.lineTo(0, a); sh.closePath();
    for (const [k, [hx, hy]] of Object.entries(LP.holes)) { const h = new THREE.Path(); h.absarc(hx * PS, hy * PS, 0.07, 0, Math.PI * 2, true); sh.holes.push(h); }
    part(plate, slab(sh, 0.08), { tone: 'hi', name: `Placa en L · brazos de ${LP.a} m` }); }
  const G0 = V(LP.x * PS, LP.y * PS, 0.08);
  const plumb = (h) => { const [hx, hy] = LP.holes[h], A = V(hx * PS, hy * PS, 0.08), d = G0.clone().sub(A).normalize(); const B = A.clone().addScaledVector(d, 3.4); return lines(plate, [A.x, A.y, A.z, B.x, B.y, B.z], COLOR.ink); };
  const lA = plumb('A'), lB = plumb('B');
  const gd = dot(plate, 'red', 0.07, "Centroide G"); gd.position.copy(G0);
  const bobLine = lines(root, [PIN.x, PIN.y, 0.2, PIN.x, 0.45, 0.2], COLOR.lo);
  part(root, new THREE.ConeGeometry(0.08, 0.2, 16).rotateX(Math.PI), { pal: 'dark', tone: 'mid', pos: [PIN.x, 0.35, 0.2], name: "Plomada" });
  label('mark', 'G', () => gd.visible ? gd.getWorldPosition(V()).add(V(0.15, 0.15, 0)) : null);
  for (const h of ['A', 'B']) label('mark', h, () => plate.localToWorld(V(LP.holes[h][0] * PS + 0.18, LP.holes[h][1] * PS + 0.12, 0.1)));

  // ---------- 8.1 a triangle, strip by strip ----------
  const X1 = STATIONS.integrate, TR = M.TRI, B1 = V(X1, 0.4, 0);
  const g1 = asm('integrate', root, { title: "Un triángulo, franja por franja", sub: "ȳ = ∫ y dA / ∫ dA = h/3" });
  { const sh = new THREE.Shape(); sh.moveTo(-TR.b / 2, 0); sh.lineTo(TR.b / 2, 0); sh.lineTo(0, TR.h); sh.closePath();
    const tri = part(g1, slab(sh, 0.16), { tone: 'mid', name: `Triángulo · b = h = ${TR.b} m` }); tri.position.copy(B1); }
  const strip = part(g1, new THREE.BoxGeometry(1, 0.07, 0.2), { pal: 'red', tone: 'hi', name: "Franja dA" }); strip.userData.home = null;
  const yLine = lines(root, [0, 0, 0, 0, 0, 0], COLOR.axis); yLine.geometry.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(6), 3));
  const cen1 = axisLine(B1.x - 2, B1.x + 2, B1.y + TR.y, 0.12), d1 = dot(g1, 'red', 0.08); d1.position.set(B1.x, B1.y + TR.y, 0.12);
  label('tick', "<i>y</i>", () => V(B1.x - TR.b / 2 - 0.45, B1.y + strip.position.y / 2 - B1.y / 2, 0.1));
  label("vec red", "d<i>A</i>", () => strip.position.clone().add(V(strip.scale.x / 2 + 0.2, 0, 0.1)));
  label('mark', "<i>h</i>/3", () => cen1.visible ? V(B1.x + 2.15, B1.y + TR.y, 0.1) : null);

  // ---------- 8.2 a T-section from two rectangles ----------
  const X2 = STATIONS.composite, TS = M.TS, KS = 0.022, B2 = V(X2, 0.5, 0);
  const g2 = asm('composite', root, { title: "Una sección en T, en dos piezas", sub: "ȳ = Σ ỹA / ΣA" });
  const tParts = TS.parts.map(p => { const m = part(g2, box(p.w * KS, p.h * KS, 0.5, 0.02), { tone: 'hi', name: `${p.name === 'web' ? "Web" : "Brida"} · ${p.w} × ${p.h} mm` }); m.userData.home = null; const c = dot(g2, 'ink', 0.055, `${p.name} centroid`); return { p, m, c }; });
  const cen2 = axisLine(B2.x - 1.6, B2.x + 1.6, B2.y + TS.y * KS, 0.3), d2 = dot(g2, 'red', 0.075, "Centroide de la T"); d2.position.set(B2.x, B2.y + TS.y * KS, 0.3);
  label('tick', `ỹ = ${TS.parts[0].y} mm`, () => tParts[0].c.position.clone().add(V(0.3, 0.15, 0)));
  label('tick', `ỹ = ${TS.parts[1].y} mm`, () => tParts[1].c.position.clone().add(V(0.25, 0.15, 0)));
  label('mark', `ȳ = ${TS.y} mm`, () => cen2.visible ? V(B2.x + 1.7, B2.y + TS.y * KS, 0.3) : null);
  lines(root, [B2.x - 2.4, B2.y, 0.3, B2.x + 2.4, B2.y, 0.3], COLOR.lo);

  // ---------- 8.3 a plank, flat and on edge ----------
  const X3 = STATIONS.inertia, PK = M.PLK, K3 = 0.014, C3 = V(X3, 2.0, 0);
  const g3 = asm('inertia', root, { title: "El mismo tablón, de dos maneras", sub: "I = ∫ y² dA respecto al eje" });
  const plank = part(g3, box(PK.b * K3, PK.h * K3, 0.6, 0.02), { tone: 'hi', pos: C3.toArray(), name: `Tablón · ${PK.b} × ${PK.h} mm` }); plank.userData.home = null;
  axisLine(C3.x - 2.2, C3.x + 2.2, C3.y, 0.35);
  label('tick', 'axis', () => V(C3.x + 2.3, C3.y, 0.35));

  // ---------- 8.4 the T again, part by part about its own centroid axis ----------
  const X4 = STATIONS.parallel, B4 = V(X4 - 0.3, 0.5, 0), yC = B4.y + TS.y * KS;
  const g4 = asm('parallel', root, { title: "Cambio de eje", sub: "I = Ī + A d²" });
  const p4 = TS.parts.map(p => {
    const at = V(B4.x, B4.y + p.y * KS, 0);
    part(g4, box(p.w * KS, p.h * KS, 0.5, 0.02), { tone: 'hi', pos: at.toArray(), name: `${p.name === 'web' ? "Web" : "Brida"} · Ī = ${f(p.I / 1e6, 3)} × 10⁶ mm⁴` });
    const glow = part(g4, box(p.w * KS + 0.02, p.h * KS + 0.02, 0.52, 0.02), { pal: 'red', tone: 'lo', pos: at.toArray(), name: `${p.name}, resaltado` }); glow.userData.home = null;
    const own = lines(root, [B4.x - 1.5, at.y, 0.3, B4.x + 1.5, at.y, 0.3], COLOR.mid);
    const dim = dimLine(root, V(B4.x + 1.5, at.y, 0.3), V(B4.x + 1.5, yC, 0.3), V(0.35, 0, 0));
    return { p, glow, own, dim, at };
  });
  axisLine(B4.x - 1.7, B4.x + 1.7, yC, 0.3);
  label('tick', "eje centroidal", () => V(B4.x - 2.9, yC, 0.3));
  for (const q of p4) label('tick', `<i>d</i> = ${f(Math.abs(q.p.d), 0)} mm`, () => q.glow.visible ? V(B4.x + 2.05, (q.at.y + yC) / 2, 0.3) : null);

  // ---------- 8.5 a square bar becomes an I-beam ----------
  const X5 = STATIONS.ibeam, K5 = 0.014, C5 = V(X5, 2.0, 0);
  const g5 = asm('ibeam', root, { title: "El mismo acero, alejado del eje", sub: "una viga I frente a una barra cuadrada" });
  const unit = () => { const m = part(g5, new THREE.BoxGeometry(1, 1, 0.6), { tone: 'hi', name: `Sección · ${M.IB.A} mm²` }); m.userData.home = null; return m; };
  const web = unit(), top = unit(), bot = unit();
  axisLine(C5.x - 1.8, C5.x + 1.8, C5.y, 0.35);
  label('tick', 'axis', () => V(C5.x + 1.9, C5.y, 0.35));

  // ---------- per frame ----------
  function update(s) {
    // hung from A, then from B: each time the centroid swings below the pin, and a line is scribed through it
    { const h = M.hangAt(M.T(s, 'cg'));
      pivot.rotation.z = h.angle; plate.position.set(-h.hole[0] * PS, -h.hole[1] * PS, 0);
      lA.visible = h.lineA; lB.visible = h.lineB; gd.visible = h.lineB; bobLine.visible = true; }

    // a strip sweeps up the triangle; then its weighted average lands at h/3
    { const p = M.triAt(M.T(s, 'integrate')), y = Math.min(p.y, TR.h - 0.04), w = M.triWidth(y);
      strip.position.set(B1.x, B1.y + y, 0.1); strip.scale.x = Math.max(w, 0.01); strip.visible = p.y < TR.h - 0.02;
      const a = yLine.geometry.attributes.position; a.array.set([B1.x - TR.b / 2 - 0.25, B1.y, 0.1, B1.x - TR.b / 2 - 0.25, B1.y + y, 0.1]); a.needsUpdate = true; yLine.visible = strip.visible;
      cen1.visible = d1.visible = p.done > 0.5; }

    // the T comes apart into its two rectangles and goes back together
    { const k = M.compAt(M.T(s, 'composite'));
      tParts.forEach(({ p, m, c }, i) => { const at = V(B2.x + (i ? 1 : -1) * 1.0 * k, B2.y + p.y * KS + (i ? 0.5 * k : 0), 0); m.position.copy(at); c.position.copy(at).setZ(0.3); });
      cen2.visible = d2.visible = k < 0.05; }

    // the plank turns from flat to on edge: I about the fixed axis grows sixteenfold
    plank.rotation.z = M.plankAt(M.T(s, 'inertia'));

    // light the web, then the flange: each one's own axis and its distance d from the T's
    { const p = M.parAt(M.T(s, 'parallel'));
      p4.forEach(q => { const on = p[q.p.name] > 0.5; q.glow.visible = q.own.visible = q.dim.visible = on; }); }

    // the square reshapes, area fixed, into the I-beam
    { const m = M.morph(M.ibAt(M.T(s, 'ibeam')));
      web.scale.set(m.tw * K5, m.hw * K5, 1); web.position.copy(C5);
      for (const [b, sgn] of [[top, 1], [bot, -1]]) { b.scale.set(m.bf * K5, m.tf * K5, 1); b.position.set(C5.x, C5.y + sgn * (m.hw + m.tf) / 2 * K5, 0); } }
  }

  return { update, labels };
}
