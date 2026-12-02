// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Rays are ink tubes with an arrowhead on each leg; where a ray only seems to come from a point, its extension is
// dashed. Mirrors and lenses are paper solids standing on graph paper ruled in cm. Colour code: red is the object
// (and the angle of incidence), blue is the image (and the angle the light leaves at); a virtual image is a pale blue.
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, V } from '../kit.js';
import { part, box, lines, liveTube, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { refl: 0, plane: 32, concave: 64, convex: 96, snell: 128, tir: 160, conv: 192, div: 224 };
export const UNIT = 0.25;            // world metres per cm on the boards

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const glassMat = (opacity = 0.22) => { const m = shadeMat('paper', { opacity }); m.side = THREE.DoubleSide; return m; };
const fmt = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const UP = V(0, 1, 0);

// a ray of up to `legs` straight legs through the points given each frame, each leg with an arrowhead at its middle
function ray(parent, name, { legs = 2, r = 0.035, pal = 'ink', tone = 'hi', mat } = {}) {
  const rods = Array.from({ length: legs }, () => { const m = rod(parent, { r, pal, tone, name }); if (mat) m.material = mat; return m; });
  const heads = rods.map(() => { const m = part(parent, new THREE.ConeGeometry(r * 3.4, r * 10, 18), { pal, tone, name, mat }); m.userData.home = null; return m; });
  const d = V();
  return pts => rods.forEach((m, i) => {
    const a = pts[i], b = pts[i + 1], h = heads[i];
    if (!a || !b) { m.visible = h.visible = false; return; }
    setRod(m, a, b);
    d.subVectors(b, a); h.visible = d.length() > 0.4;
    h.position.copy(a).addScaledVector(d, 0.5); h.quaternion.setFromUnitVectors(UP, d.normalize());
  });
}
// a dashed segment, set(A, B) or set(null) to hide
function dashed(parent, name, n = 16, { r = 0.02, pal = 'dark', tone = 'lo' } = {}) {
  const bits = Array.from({ length: n }, () => rod(parent, { r, pal, tone, name })), a = V(), b = V();
  return (A, B) => bits.forEach((m, k) => {
    m.visible = !!A;
    if (A) setRod(m, a.copy(A).lerp(B, k / n), b.copy(A).lerp(B, (k + 0.55) / n));
  });
}
// an arc of radius r about centre o, from angle a0 to a1 (degrees, anticlockwise from +x), as a thin live tube
function arc(parent, pal, name, n = 24) {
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
// a solid arrow standing on the axis (the object or its image): set(base, height) in world units; height < 0 hangs down
function standing(parent, pal, name, opacity = 1) {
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
// the end of a ray from P (cm) in direction d (cm), where it leaves the board
function clip(B, P, d) {
  let t = 1e9;
  if (d.x > 1e-9) t = Math.min(t, (B.x1 - P.x) / d.x); else if (d.x < -1e-9) t = Math.min(t, (B.x0 - P.x) / d.x);
  if (d.y > 1e-9) t = Math.min(t, (B.y1 - P.y) / d.y); else if (d.y < -1e-9) t = Math.min(t, (B.y0 - P.y) / d.y);
  return { x: P.x + d.x * t, y: P.y + d.y * t };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  let cur = 0;             // the clock, for live labels
  ups.push(s => { cur = s.c; });
  const tmp = V(), tmp2 = V();
  // graph paper in cm for a ray diagram, with the principal axis and ticks every 10 cm
  const rayBoard = (X, [x0, x1], y = M.BOARD_Y) => {
    const B = graphBoard(root, { at: [X, 0, 0], x: [x0, x1], y: [-y, y], unit: UNIT, grid: [5, 5], axes: false });
    lines(root, [...B.P(x0, 0, 0.01).toArray(), ...B.P(x1, 0, 0.01).toArray()], COLOR.axis);
    for (let x = Math.ceil(x0 / 10) * 10; x <= x1; x += 10) if (x) labels.push({ cls: 'tick', html: fmt(x, 0), at: () => B.P(x, -y).add(V(0.15, -0.3, 0)) });
    labels.push(mark('cm', () => B.P(x1, -y).add(V(0.5, -0.3, 0))));
    return B;
  };

  // ---------- 13.1 reflection: a smooth mirror and a rough surface under the same parallel beam ----------
  {
    const X = ST.refl, xs = X - 4.2, xd = X + 4.2, nR = 4, gap = 0.95;
    const sm = asm('smooth', root, { title: "Una superficie lisa", sub: "reflexión especular: los rayos paralelos siguen paralelos" });
    part(sm, box(6.4, 0.5, 2.0, 0.04), { pal: 'base', tone: 'mid', name: "Espejo", pos: [xs, -0.25, 0] });
    const rg = asm('rough', root, { title: "Una superficie rugosa", sub: "reflexión difusa: cada rayo cumple la ley, con su propia normal" });
    part(rg, box(6.4, 0.4, 2.0, 0.04), { pal: 'base', tone: 'mid', name: "Superficie rugosa", pos: [xd, -0.36, 0] });
    // facets of the rough surface: tilts in degrees (+ leans the normal right); rays land on the four in the middle,
    // whose tilts keep 2·tilt + θ under 90° so every reflected ray leaves upward
    const tilt = [-16, 10, -22, 8, -12, 4, -6];
    const fac = tilt.map((a, i) => {
      const x = xd + (i - 3) * gap, m = part(rg, box(gap * 1.02, 0.14, 1.9, 0.02), { pal: 'paper', tone: 'mid', name: "Faceta", pos: [x, -0.1, 0], rot: [0, 0, -a * Math.PI / 180] });
      return { x, a, n: V(Math.sin(a * Math.PI / 180), Math.cos(a * Math.PI / 180), 0), m };
    });
    const sr = asm('specRays', root, { title: "Rayos en el espejo", sub: "una sola normal para todos: salen juntos" });
    const dr = asm('diffRays', root, { title: "Rayos en la superficie rugosa", sub: "una normal distinta en cada faceta: se dispersan" });
    const spec = Array.from({ length: nR }, () => ray(sr, "Rayo"));
    const diff = Array.from({ length: nR }, () => ray(dr, "Rayo"));
    const ng = asm('reflNormal', root, { title: "La normal", sub: "la línea perpendicular a la superficie; los ángulos se miden desde ella" });
    const nl = dashed(ng, "Normal", 14, { pal: 'ink', tone: 'mid' });
    const ai = arc(ng, 'red', "Ángulo de incidencia"), ar = arc(ng, 'blue', "Ángulo de reflexión");
    const hit = i => V(xs + (i - (nR - 1) / 2) * gap, 0, 0);
    const mid = V(xs + 0.5 * gap, 0, 0);     // the ray whose angles are drawn (the third of four)
    let th = 0;
    nl(V(mid.x, 0, 0.05), V(mid.x, 3.6, 0.05));
    labels.push(mark('specular', () => V(xs - 3.0, 4.6, 0), 'board'), mark('diffuse', () => V(xd - 3.0, 4.6, 0), 'board'),
      live(() => V(mid.x - 2.3 * Math.sin(th / 2 * Math.PI / 180) - 0.5, 2.3 * Math.cos(th / 2 * Math.PI / 180), 0), () => `<i>θ</i><sub>i</sub> ${th.toFixed(0)}°`, "vec red"),
      live(() => V(mid.x + 2.3 * Math.sin(th / 2 * Math.PI / 180) + 0.5, 2.3 * Math.cos(th / 2 * Math.PI / 180), 0), () => `<i>θ</i><sub>r</sub> ${th.toFixed(0)}°`, "vec blue"),
      mark('normal', () => V(mid.x + 0.6, 3.9, 0)));
    ups.push(s => {
      th = M.reflTheta(s.c);
      const t = th * Math.PI / 180, din = V(Math.sin(t), -Math.cos(t), 0);
      spec.forEach((set, i) => { const h = hit(i); set([h.clone().addScaledVector(din, -4.6), h, h.clone().add(V(Math.sin(t), Math.cos(t), 0).multiplyScalar(4.6))]); });
      diff.forEach((set, i) => {
        const F = fac[i + 2], h = V(F.x, -0.1, 0).addScaledVector(F.n, 0.07), out = din.clone().addScaledVector(F.n, -2 * din.dot(F.n));
        set([h.clone().addScaledVector(din, -4.6), h, h.clone().addScaledVector(out, 4.0)]);
      });
      ai.set(mid, 1.4, 90, 90 + th); ar.set(mid, 1.4, 90 - th, 90);
    });
  }

  // ---------- 13.2 a plane mirror: the image as far behind as the object is in front ----------
  {
    const X = ST.plane, P = M.PLANE, B = rayBoard(X, P.x);
    const mg = asm('plMirror', root, { title: "Un espejo plano", sub: "plano: f es infinita, s_i = −s_o" });
    part(mg, box(0.16, 2 * 11 * UNIT, 1.6, 0.03), { pal: 'base', tone: 'mid', name: "Espejo plano", pos: [X + 0.08, 0, 0] });
    const og = asm('plObject', root, { title: "El objeto", sub: "una flecha roja de 6 cm de alto, que se desliza por el eje" });
    const ob = standing(og, 'red', "Object");
    const ig = asm('plImage', root, { title: "La imagen", sub: "virtual, derecha, del mismo tamaño, tan atrás" });
    const im = standing(ig, 'blue', "Imagen", 0.5);
    const rg = asm('plRays', root, { title: "Rayos desde la punta", sub: "cada uno se refleja con θ_r = θ_i; trazados hacia atrás, se encuentran detrás del espejo" });
    const ys = [-8, 1, 9];
    const rs = ys.map(() => ray(rg, "Rayo")), ds = ys.map(() => dashed(rg, "Prolongación detrás del espejo"));
    const so = rod(og, { r: 0.04, pal: 'red', tone: 'mid', name: "Distancia al objeto" }), si = rod(ig, { r: 0.04, pal: 'blue', tone: 'mid', name: "Distancia a la imagen" });
    let s0 = 0;
    labels.push(live(() => B.P(-s0 / 2, -10.6), () => `<i>s</i><sub>o</sub> = ${fmt(s0)} cm`),
      live(() => B.P(s0 / 2, -10.6), () => `<i>s</i><sub>i</sub> = ${fmt(-s0)} cm`),
      live(() => B.P(-s0, P.h + 1.6), () => 'object'), live(() => B.P(s0, P.h + 1.6), () => "imagen virtual"));
    ups.push(s => {
      s0 = M.planeSo(s.c);
      ob.set(B.P(-s0, 0, 0.05), P.h * UNIT); im.set(B.P(s0, 0, 0.05), P.h * UNIT);
      setRod(so, B.P(-s0, -11.4, 0.05), B.P(0, -11.4, 0.05)); setRod(si, B.P(0, -11.4, 0.05), B.P(s0, -11.4, 0.05));
      ys.forEach((y, i) => {
        const d = { x: s0, y: y - P.h }, out = clip(B, { x: 0, y }, { x: -d.x, y: d.y });
        rs[i]([B.P(-s0, P.h, 0.06), B.P(0, y, 0.06), B.P(out.x, out.y, 0.06)]);
        ds[i](B.P(0, y, 0.04), B.P(s0, P.h, 0.04));
      });
    });
  }

  // ---------- 13.2 and 13.4: a spherical mirror or a thin lens, the object sliding through every case ----------
  const PRE = { concave: 'cv', convex: 'cx', conv: 'cl', div: 'dl' };
  const OPTIC = {
    concave: ["Espejo cóncavo", "convergente: R = 20 cm, f = R/2 = +10 cm"], convex: ["Espejo convexo", "divergente: R = 20 cm, f = −10 cm"],
    conv: ["Lente convergente", "más gruesa en el centro: f = +10 cm"], div: ["Lente divergente", "más delgada en el centro: f = −10 cm"],
  };
  const RAYS = {
    mirror: [["Rayo paralelo", "entra paralelo al eje, sale por F (o como si viniera de F)"], ["Rayo focal", "entra por F (o hacia F), sale paralelo al eje"], ["Rayo del vértice", "hacia el centro del espejo, sale con el mismo ángulo al otro lado del eje"]],
    lens: [["Rayo paralelo", "entra paralelo al eje, sale por el F lejano (o como si viniera del F cercano)"], ["Rayo focal", "entra por el F cercano (o hacia el F lejano), sale paralelo"], ["Rayo central", "por el centro de la lente, sigue derecho"]],
  };
  for (const kind of ['concave', 'convex', 'conv', 'div']) {
    const X = ST[kind], O = M.optic[kind], B = rayBoard(X, O.x), p = PRE[kind], mirror = kind === 'concave' || kind === 'convex';
    const R = M.R_MIRROR, sg = kind === 'concave' ? -1 : 1;
    // the reflecting surface (cm): x = xs(y), curving toward the object for a concave mirror, away for a convex one
    const xs = y => mirror ? sg * (R - Math.sqrt(R * R - y * y)) : 0;
    const og = asm(`${p}Optic`, root, { title: OPTIC[kind][0], sub: OPTIC[kind][1] });
    if (mirror) {
      const sh = new THREE.Shape(), n = 40, th = 0.7;
      for (let i = 0; i <= n; i++) { const y = -O.ap + 2 * O.ap * i / n; sh[i ? 'lineTo' : 'moveTo'](xs(y) * UNIT, y * UNIT); }
      for (let i = n; i >= 0; i--) { const y = -O.ap + 2 * O.ap * i / n; sh.lineTo((xs(y) + th) * UNIT, y * UNIT); }
      const geo = new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false, curveSegments: 1 }).translate(X, 0, -0.8);
      part(og, geo, { pal: 'base', tone: 'mid', name: OPTIC[kind][0] });
    } else {
      // a lens of revolution about the axis: half-thickness t(r) in cm, r from the axis out to the rim
      const conv = kind === 'conv', t = r => conv ? 0.25 + 1.55 * (1 - (r / O.ap) ** 2) : 0.3 + 1.5 * (r / O.ap) ** 2, prof = [], n = 24;
      for (let i = 0; i <= n; i++) { const r = O.ap * i / n; prof.push(new THREE.Vector2(r * UNIT, -t(r) * UNIT)); }
      for (let i = n; i >= 0; i--) { const r = O.ap * i / n; prof.push(new THREE.Vector2(Math.max(r, 1e-3) * UNIT, t(r) * UNIT)); }
      const geo = new THREE.LatheGeometry(prof, 48).rotateZ(-Math.PI / 2).translate(X, 0, 0);
      part(og, geo, { tone: 'mid', name: OPTIC[kind][0], mat: glassMat(0.3) });
    }
    // the focal points, and a mirror's centre of curvature (C = 2F)
    const fx = -O.f;                                  // on the object side for a concave mirror or a converging lens
    const pts = mirror ? [['F', fx], ['C', 2 * fx]] : [['F', -O.f], ['F', O.f]];
    for (const [nm, x] of pts) if (x >= O.x[0] && x <= O.x[1]) { const m = dot(og, { r: 0.08, pal: 'ink', name: nm === 'F' ? "Foco" : "Centro de curvatura" }); m.position.copy(B.P(x, 0, 0.06)); labels.push(mark(`<i>${nm}</i>`, () => B.P(x, 1.6))); }
    const obg = asm(`${p}Object`, root, { title: "El objeto", sub: `una flecha roja de ${O.h} cm de alto, que se desliza por el eje` });
    const ob = standing(obg, 'red', "Object");
    const ig = asm(`${p}Image`, root, { title: "La imagen", sub: "donde se encuentran los rayos de la punta, o parecen encontrarse" });
    const im = standing(ig, 'blue', "Imagen");
    const rk = mirror ? RAYS.mirror : RAYS.lens;
    const rays = rk.map(([title, sub], i) => { const g = asm(`${p}Ray${i + 1}`, root, { title, sub }); return { set: ray(g, title), back: dashed(g, `${title}, trazado hacia atrás`, 22), g }; });
    let so = 0, si = 0;
    const Ix = () => mirror ? -si : si, hi = () => -O.h * si / so, onBoard = () => Number.isFinite(si) && Ix() > O.x[0] && Ix() < O.x[1] && Math.abs(hi()) < M.BOARD_Y;
    labels.push(live(() => B.P(-so, O.h + 1.8), () => 'object'),
      live(() => onBoard() ? B.P(Ix(), hi() + Math.sign(hi()) * 1.9) : null, () => si > 0 ? "imagen real" : "imagen virtual"));
    const H = { x: 0, y: 0 };
    // where the line through (ax, ay) and (bx, by) meets the optic's surface
    const meet = (ax, ay, bx, by) => { let y = ay + (0 - ax) * (by - ay) / (bx - ax); for (let k = 0; k < 4; k++) y = ay + (xs(y) - ax) * (by - ay) / (bx - ax); return { x: xs(y), y }; };
    ups.push(s => {
      so = M.soOf(kind, s.c); si = M.imageAt(O.f, so);
      const sic = Number.isFinite(si) ? Math.max(Math.min(si, 1e5), -1e5) : 1e5, I = { x: mirror ? -sic : sic, y: -O.h * sic / so }, real = sic > 0;
      ob.set(B.P(-so, 0, 0.05), O.h * UNIT);
      im.visible = onBoard(); if (im.visible) { im.set(B.P(Ix(), 0, 0.05), hi() * UNIT); im.fade(real ? 1 : 0.5); }
      const hits = [{ x: xs(O.h), y: O.h }, Math.abs(fx + so) > 0.3 ? meet(-so, O.h, fx, 0) : null, { x: 0, y: 0 }];
      rays.forEach(({ set, back }, i) => {
        const h = hits[i];
        if (!h || Math.abs(h.y) > O.ap) { set([]); back(null); return; }
        H.x = h.x; H.y = h.y;
        const d = real ? { x: I.x - H.x, y: I.y - H.y } : { x: H.x - I.x, y: H.y - I.y }, L = Math.hypot(d.x, d.y);
        const e = clip(B, H, { x: d.x / L, y: d.y / L });
        set([B.P(-so, O.h, 0.06), B.P(H.x, H.y, 0.06), B.P(e.x, e.y, 0.06)]);
        if (!real && onBoard()) back(B.P(H.x, H.y, 0.04), B.P(I.x, I.y, 0.04)); else back(null);
      });
    });
  }

  // ---------- 13.3 refraction: air into glass, the beam bending toward the normal and slowing ----------
  {
    const X = ST.snell, S = M.SNELL, L1 = 4.6;
    const gg = asm('glass', root, { title: "Vidrio", sub: `n = ${S.n2.toFixed(2)}: la luz viaja en él a c/n` });
    part(gg, box(12, 4.6, 2.2, 0.04), { tone: 'mid', name: "Bloque de vidrio", mat: glassMat(0.28), pos: [X, -2.3, 0] });
    const ng = asm('snNormal', root, { title: "La normal", sub: "perpendicular a la superficie en el punto donde la cruza el rayo" });
    dashed(ng, "Normal", 20, { pal: 'ink', tone: 'mid' })(V(X, 4.0, 1.15), V(X, -4.4, 1.15));
    const a1 = arc(ng, 'red', "Ángulo de incidencia θ₁"), a2 = arc(ng, 'blue', "Ángulo de refracción θ₂");
    const ig = asm('snIn', root, { title: "El rayo incidente", sub: "en el aire, a θ₁ de la normal" });
    const inc = ray(ig, "Rayo incidente", { legs: 1 });
    const rg = asm('snOut', root, { title: "El rayo refractado", sub: "en el vidrio, doblado hacia la normal" });
    const ref = ray(rg, "Rayo refractado", { legs: 1 });
    const bg = asm('snBack', root, { title: "El rayo reflejado", sub: "siempre se refleja algo de luz, con θ_r = θ₁" });
    const back = ray(bg, "Rayo reflejado en parte", { legs: 1, pal: 'dark', tone: 'lo', r: 0.022 });
    // beads of light, one every PULSE.run/n s: they keep their spacing in time, so they crowd together where light is slower
    const NB = 32, dtB = M.PULSE.run / NB, vAir = 2.3;
    const beads = Array.from({ length: NB }, () => { const m = part(ig, new THREE.SphereGeometry(0.1, 16, 12), { pal: 'paper', tone: 'hi', name: "Luz que viaja a lo largo del rayo" }); m.userData.home = null; return m; });
    let th = 0, th2 = 0;
    const o = V(X, 0, 1.15);
    labels.push(mark(`aire &nbsp;<i>n</i> = ${S.n1.toFixed(2)}`, () => V(X + 3.6, 0.45, 0)), mark(`vidrio &nbsp;<i>n</i> = ${S.n2.toFixed(2)}`, () => V(X + 3.6, -0.55, 0)),
      live(() => V(X - 1.0, 2.4, 1.2), () => `<i>θ</i><sub>1</sub> ${th.toFixed(0)}°`, "vec red"),
      live(() => V(X + 1.0, -2.4, 1.2), () => `<i>θ</i><sub>2</sub> ${th2.toFixed(0)}°`, "vec blue"));
    ups.push(s => {
      th = M.snellTheta(s.c); th2 = M.snellOut(S.n1, S.n2, th);
      const t = th * Math.PI / 180, t2 = th2 * Math.PI / 180, din = V(Math.sin(t), -Math.cos(t), 0), dout = V(Math.sin(t2), -Math.cos(t2), 0);
      const L2 = Math.min(4.3, 4.45 / Math.cos(t2)), A = o.clone().addScaledVector(din, -L1);
      inc([A, o]); ref([o, o.clone().addScaledVector(dout, L2)]); back([o, o.clone().add(V(Math.sin(t), Math.cos(t), 0).multiplyScalar(3.0))]);
      a1.set(o, 1.5, 90, 90 + th); a2.set(o, 1.5, -90, -90 + th2);
      beads.forEach((m, k) => {
        const age = M.phase(s.c - k * dtB, M.PULSE.run), d = age * vAir;
        m.visible = d < L1 + L2 * S.n2 / S.n1;
        if (d < L1) m.position.copy(A).addScaledVector(din, d);
        else m.position.copy(o).addScaledVector(dout, (d - L1) * S.n1 / S.n2);
      });
    });
  }

  // ---------- 13.3 total internal reflection: glass to air past the critical angle ----------
  {
    const X = ST.tir, Rb = 3.6, o = V(X, 0, 1.25);
    const bg = asm('block', root, { title: "Un semicilindro de vidrio", sub: `n = ${M.N_GLASS.toFixed(2)}: el rayo entra siguiendo un radio, así que no se dobla ahí` });
    part(bg, new THREE.CylinderGeometry(Rb, Rb, 2.5, 64, 1, false, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2).translate(X, 0, 0), { tone: 'mid', name: "Semicilindro de vidrio", mat: glassMat(0.28) });
    part(bg, box(2 * Rb, 0.02, 2.5, 0.005), { tone: 'lo', name: "Cara plana", mat: glassMat(0.2), pos: [X, 0, 0] });
    const ng = asm('tirNormal', root, { title: "La normal", sub: "en la cara plana, donde la luz intenta salir" });
    dashed(ng, "Normal", 20, { pal: 'ink', tone: 'mid' })(V(X, 3.8, 1.25), V(X, -3.8, 1.25));
    const a1 = arc(ng, 'red', "Ángulo de incidencia θ₁"), a2 = arc(ng, 'blue', "Ángulo de refracción θ₂");
    const cg = asm('critical', root, { title: "El ángulo crítico", sub: `sin θc = n₂/n₁ = ${(M.N_AIR / M.N_GLASS).toFixed(3)}: θc = ${M.CRIT.toFixed(1)}°` });
    const t0 = M.CRIT * Math.PI / 180;
    dashed(cg, "Ángulo crítico", 12, { pal: 'red', tone: 'lo' })(o, o.clone().add(V(-Math.sin(t0), -Math.cos(t0), 0).multiplyScalar(Rb)));
    const ig = asm('tirIn', root, { title: "El rayo en el vidrio", sub: "rumbo a la cara plana con θ₁" });
    const inc = ray(ig, "Rayo en el vidrio", { legs: 1 });
    const outMat = shadeMat('ink', { opacity: 0.99 }).clone(), backMat = shadeMat('ink', { opacity: 0.99 }).clone();
    const og = asm('tirOut', root, { title: "El rayo refractado", sub: "hacia el aire, doblado alejándose de la normal; se apaga cuando θ₁ se acerca a θc" });
    const out = ray(og, "Rayo refractado", { legs: 1, mat: outMat });
    const kg = asm('tirBack', root, { title: "El rayo reflejado", sub: "débil por debajo de θc; pasado este, toda la luz" });
    const back = ray(kg, "Rayo reflejado", { legs: 1, mat: backMat });
    let th = 0;
    labels.push(mark(`aire &nbsp;<i>n</i> = ${M.N_AIR.toFixed(2)}`, () => V(X - 5.2, 0.55, 0)), mark(`vidrio &nbsp;<i>n</i> = ${M.N_GLASS.toFixed(2)}`, () => V(X - 5.2, -0.6, 0)),
      live(() => V(X - 1.1, -2.2, 1.3), () => `<i>θ</i><sub>1</sub> ${th.toFixed(0)}°`, "vec red"),
      live(() => th < M.CRIT ? V(X + 1.2, 2.3, 1.3) : null, () => `<i>θ</i><sub>2</sub> ${M.snellOut(M.N_GLASS, M.N_AIR, th).toFixed(0)}°`, "vec blue"),
      mark(`<i>θ</i><sub>c</sub>`, () => o.clone().add(V(-Math.sin(t0), -Math.cos(t0), 0).multiplyScalar(Rb + 0.35)), "vec red"),
      live(() => th >= M.CRIT ? V(X + 2.6, 1.0, 0) : null, () => "totalmente reflejado", 'board'));
    ups.push(s => {
      th = M.tirTheta(s.c);
      const t = th * Math.PI / 180, din = V(Math.sin(t), Math.cos(t), 0), th2 = M.snellOut(M.N_GLASS, M.N_AIR, th);
      inc([o.clone().addScaledVector(din, -(Rb + 2.2)), o]);
      back([o, o.clone().add(V(Math.sin(t), -Math.cos(t), 0).multiplyScalar(Rb + 2.2))]);
      const w = M.smooth(M.CRIT - 9, M.CRIT, th);          // 0 well below θc … 1 at it
      backMat.uniforms.uOpacity.value = 0.3 + 0.7 * w;
      a1.set(o, 1.5, -90 - th, -90);
      if (Number.isFinite(th2)) {
        const t2 = th2 * Math.PI / 180;
        outMat.uniforms.uOpacity.value = 1 - 0.85 * w;
        out([o, o.clone().add(V(Math.sin(t2), Math.cos(t2), 0).multiplyScalar(3.6))]); a2.set(o, 1.5, 90 - th2, 90);
      } else { out([]); a2.visible = false; }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
