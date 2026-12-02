// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A shelf taking dead,
// live and dynamic loads; five members under the five forces; a hanger rod stretching beside its stress–strain line;
// working stress against strength; a frame, a shell and a mass; a square racking beside a braced one; a two-rafter
// truss; three beams of one area; a tripod stool. Colour code: red is what the page is about (the live load, the
// force on a member, the rod's stress, the margin of safety, the load on a structure, the bracing member, compression,
// the I-section, the stool's loaded legs); blue the second thing (dead load, reactions, tension, working stress).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { graphBoard, curve, dot, rod, setRod, bars } from '../kit.js';
import { V, smooth, mark, live, slab, stick, setStick, fader, fade, cut } from '../dt.js';
import * as M from './model.js';

export const ST = { loads: 0, forces: 40, stress: 80, fos: 120, kinds: 160, triang: 200, truss: 240, beams: 280, choose: 320 };
const TAU = 2 * Math.PI;
// the shape of a simply supported beam's bend under a central load, 1 at the middle (s: distance from the nearer end)
const bendShape = (x, L) => { const s = Math.min(x, L - x); return (3 * L * L * s - 4 * s ** 3) / L ** 3; };
// a beam of n segments along x that bends: place(x0, y, dmax) lays them on the bend curve
const bendable = (parent, geo, n, Lw, opts) => {
  const segs = Array.from({ length: n }, () => { const m = part(parent, geo, opts); m.userData.home = null; return m; });
  return (x0, y, dmax) => segs.forEach((m, j) => { const xm = (j + 0.5) / n * Lw, d = -dmax * bendShape(xm, Lw), d2 = -dmax * bendShape(xm + 0.01, Lw); m.position.set(x0 + xm, y + d, 0); m.rotation.z = Math.atan((d2 - d) / 0.01); });
};

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };
  const home = m => { m.userData.home = null; return m; };

  // ---------- A3.2 loads: a shelf carrying its own weight, books, and a box dropped on it ----------
  {
    const x0 = ST.loads, S = M.SHELF, Lw = 12, xa = x0 - Lw / 2, y = 3.4, k = 0.9 / (S.Wd + S.Wl + S.Wb);
    const sg = asm('shelf', root, { title: "El estante", sub: `${S.L} m de tabla, ${S.m} kg: su propio peso es una carga muerta` });
    const place = bendable(sg, box(Lw / 16 * 1.03, 0.35, 2.6, 0.02), 16, Lw, { pal: 'base', tone: 'mid', name: "Tabla del estante" });
    const bg = asm('brackets', root, { title: "Los tramos", sub: "empujan el estante hacia arriba con las reacciones" });
    for (const s of [-1, 1]) slab(bg, 0.6, y - 0.2, 2.2, [x0 + s * (Lw / 2 - 0.4), (y - 0.2) / 2, 0], { pal: 'dark', tone: 'mid', name: "Soporte" });
    slab(bg, Lw + 6, 0.1, 5, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "Piso" });
    const dg = asm('deadload', root, { title: "Carga muerta", sub: "el peso propio de la estructura: siempre está ahí, nunca cambia" });
    const dead = Array.from({ length: 7 }, () => arrow(dg, 'blue', { r: 0.04, head: 0.22, headR: 0.1, name: "Carga muerta" }));
    const lg = asm('books', root, { title: "Carga viva", sub: `libros, ${S.books} kg: una carga que va y viene` });
    const books = Array.from({ length: 6 }, (_, i) => home(part(lg, box(0.55, 2.0 - (i % 3) * 0.25, 1.7, 0.04), { pal: i % 2 ? 'paper' : 'dark', tone: 'mid', name: "Libro" })));
    const larr = arrow(lg, 'red', { r: 0.08, head: 0.4, headR: 0.2, name: "Carga viva" });
    const xg = asm('dropbox', root, { title: "Una carga dinámica", sub: `una caja de ${S.box} kg que se deja caer: una carga aplicada de golpe golpea hasta el doble de fuerte` });
    const bx = home(part(xg, box(1.6, 1.2, 1.6, 0.06), { pal: 'paper', tone: 'hi', name: "Caja" }));
    const rg = asm('reactions', root, { title: "Reacciones", sub: "las ménsulas responden con la carga total que hay entre ellas" });
    const reac = [-1, 1].map(() => arrow(rg, 'blue', { r: 0.07, head: 0.35, headR: 0.17, name: "Reacción" }));
    const load = u => { const a = M.shelfAt(u); return { ...a, F: S.Wd + S.Wl * a.books + S.Wb * a.ring }; };
    labels.push(mark("carga muerta", () => V(xa + 1.2, y + 1.3, 0), "vec blue"), live(() => V(x0 + 2.4, y + 4.6, 0), () => { const a = load(M.U(now, 'loads')); return a.ring > 0.02 ? `${M.r0(S.Wl * a.books + S.Wb * a.ring)} N vivos` : a.books > 0.02 ? `${M.r0(S.Wl * a.books)} N vivos` : ''; }, "vec red"),
      live(() => V(x0 - Lw / 2 + 0.4, -0.7, 1.5), () => `${M.r0(load(M.U(now, 'loads')).F / 2)} N`, "vec blue"), live(() => V(x0 + Lw / 2 - 0.4, -0.7, 1.5), () => `${M.r0(load(M.U(now, 'loads')).F / 2)} N`, "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'loads'), a = load(u), dmax = k * a.F, top = y + 0.18 - dmax;
      place(xa, y, dmax);
      dead.forEach((m, i) => { const x = (i + 0.5) / 7 * Lw; setArrow(m, V(xa + x, y + 0.95 - dmax * bendShape(x, Lw), 0.9), V(0, -0.7, 0)); });
      books.forEach((m, i) => { const h = m.geometry.parameters.height; m.visible = a.books > 0.01; m.position.set(x0 - 1.6 + i * 0.6, top + h / 2 + 4 * (1 - a.books), 0); });
      bx.visible = u > 0.26 && a.box > 0.01; bx.position.set(x0 + 0.8, top + 2.0 + 0.6 + 4.5 * (1 - a.drop) ** 2, 0); bx.scale.setScalar(Math.max(a.box, 0.01));
      const live = S.Wl * a.books + S.Wb * a.ring;
      setArrow(larr, V(x0 + 0.2, top + 4.2 + 2.4 * live / (S.Wl + 2 * S.Wb), 0), V(0, -0.4 - 2.4 * live / (S.Wl + 2 * S.Wb), 0), live > 2 ? 1 : 0);
      reac.forEach((m, i) => setArrow(m, V(x0 + (i ? 1 : -1) * (Lw / 2 - 0.4), -1.4 - 1.6 * a.F / 2 / S.R, 1.4), V(0, 0.4 + 1.6 * a.F / 2 / S.R, 0)));
    });
  }

  // ---------- A3.2 the five forces, each on its own member ----------
  {
    const x0 = ST.forces, xs = M.FORCES.map((_, i) => x0 + (i - 2) * 4.6), A = (g, n) => arrow(g, 'red', { r: 0.06, head: 0.32, headR: 0.15, name: n });
    const gs = M.FORCES.map(([n, sub, ex]) => asm(n, root, { title: n[0].toUpperCase() + n.slice(1), sub: `${sub}: ${ex}` }));
    const ten = home(part(gs[0], box(1, 4, 1, 0.05), { pal: 'paper', tone: 'mid', name: "Elemento en tensión" })), ta = [A(gs[0], "Atracción"), A(gs[0], "Atracción")];
    const com = home(part(gs[1], box(1, 4, 1, 0.05), { pal: 'paper', tone: 'mid', name: "Elemento en compresión" })), ca = [A(gs[1], "Empuje"), A(gs[1], "Empuje")];
    const lay = Array.from({ length: 8 }, (_, i) => home(part(gs[2], box(1.8, 0.48, 1.4, 0.02), { pal: i % 2 ? 'base' : 'paper', tone: 'mid', name: "Capa" })));
    const sa = [A(gs[2], "Fuerza cortante"), A(gs[2], "Fuerza cortante")];
    const discs = Array.from({ length: 10 }, () => { const d = new THREE.Group(); gs[3].add(d); part(d, cyl(0.7, 0.4, 32), { pal: 'paper', tone: 'mid', name: "Eje" }); part(d, box(0.14, 0.42, 0.14, 0.02), { pal: 'red', tone: 'hi', name: "Franja pintada", pos: [0, 0, 0.66] }); return d; });
    const bar = home(part(gs[3], cyl(0.09, 2.6, 12).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Manija" })), qa = [A(gs[3], "Torsión"), A(gs[3], "Torsión")];
    const place = bendable(gs[4], box(4.2 / 10 * 1.03, 0.6, 1, 0.02), 10, 4.2, { pal: 'paper', tone: 'mid', name: "Viga" }), ba = A(gs[4], "Carga");
    for (const s of [0, 1]) part(gs[4], cyl(0.3, 0.4, 3).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "Apoyo", pos: [xs[4] - 2.1 + s * 4.2, 0.85, 0] });
    slab(gs[0], 30, 0.1, 4, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "Piso" });
    labels.push(...M.FORCES.map(([n], i) => mark(n, () => V(xs[i], -0.9, 1), 'mark')), mark('compression', () => V(xs[4], 3.1, 0), 'tick'), mark('tension', () => V(xs[4], 0.3, 1), 'tick'));
    ups.push(s => {
      const w = M.sweep(M.U(s, 'forces'), 0, 1);
      ten.scale.set(1 - 0.1 * w, 1 + 0.25 * w, 1 - 0.1 * w); ten.position.set(xs[0], 3.2, 0);
      const th = 2 * ten.scale.y; setArrow(ta[0], V(xs[0], 3.2 + th + 0.1, 0), V(0, 0.4 + 1.0 * w, 0)); setArrow(ta[1], V(xs[0], 3.2 - th - 0.1, 0), V(0, -0.4 - 1.0 * w, 0));
      com.scale.set(1 + 0.1 * w, 1 - 0.2 * w, 1 + 0.1 * w); com.position.set(xs[1], 3.2, 0);
      const ch = 2 * com.scale.y; setArrow(ca[0], V(xs[1], 3.2 + ch + 0.5 + 1.0 * w, 0), V(0, -0.4 - 1.0 * w, 0)); setArrow(ca[1], V(xs[1], 3.2 - ch - 0.5 - 1.0 * w, 0), V(0, 0.4 + 1.0 * w, 0));
      lay.forEach((m, i) => m.position.set(xs[2] + (i - 3.5) * 0.12 * w, 0.24 + i * 0.5, 0));
      setArrow(sa[0], V(xs[2] - 1.6 + 0.42 * w, 3.75, 0), V(0.5 + 1.0 * w, 0, 0)); setArrow(sa[1], V(xs[2] + 1.6 - 0.42 * w, 0.25, 0), V(-0.5 - 1.0 * w, 0, 0));
      discs.forEach((d, i) => { d.position.set(xs[3], 0.2 + i * 0.41, 0); d.rotation.y = i * 0.1 * w; });
      bar.position.set(xs[3], 4.3, 0); bar.rotation.y = 9 * 0.1 * w;
      const c = Math.cos(bar.rotation.y), sn = Math.sin(bar.rotation.y);
      setArrow(qa[0], V(xs[3] + 1.3 * c, 4.3, -1.3 * sn), V(-sn, 0, -c).multiplyScalar(0.5 + w)); setArrow(qa[1], V(xs[3] - 1.3 * c, 4.3, 1.3 * sn), V(sn, 0, c).multiplyScalar(0.5 + w));
      place(xs[4] - 2.1, 1.5, 0.5 * w); setArrow(ba, V(xs[4], 3.4 - 0.5 * w + 1.2 * w, 0), V(0, -0.5 - 1.2 * w, 0));
    });
  }

  // ---------- A3.2 stress and strain: a hanger rod stretching under its load, and its σ–ε line ----------
  {
    const x0 = ST.stress, R = M.ROD, xr = x0 - 7, yt = 8.4, Lr = 6.5, mag = 200;
    const B = graphBoard(root, { at: [x0 - 2.5, 0, 0], x: [0, 4.4], y: [0, 300], unit: [2, 0.026], grid: [0.5, 50], ticks: [1, 100] });
    const rg = asm('rod', root, { title: "La varilla colgante", sub: `aluminio, ${R.d} mm de diámetro, ${R.L / 1000} m de largo: estiramiento dibujado ${mag}× mayor` });
    const rodm = stick(rg, V(xr, yt, 0), V(xr, yt - Lr, 0), 0.14, { pal: 'paper', tone: 'mid', name: "Varilla" }); rodm.userData.home = null;
    const hot = stick(rg, V(xr, yt, 0), V(xr, yt - Lr, 0), 0.145, { pal: 'red', tone: 'hi', name: "Esfuerzo en la varilla", mat: fader('red', 0) }); hot.userData.home = null;
    const sg = asm('beamtop', root, { title: "El respaldo", sub: "una viga de la que cuelga la varilla" });
    slab(sg, 4, 0.6, 2, [xr, yt + 0.3, 0], { pal: 'dark', tone: 'mid', name: "Viga de soporte" });
    const wg = asm('weight', root, { title: "La carga", sub: `hasta ${R.F} N` });
    const wt = home(part(wg, box(1.6, 1.2, 1.6, 0.06), { pal: 'dark', tone: 'mid', name: "Carga" })), wa = arrow(wg, 'blue', { r: 0.07, head: 0.35, headR: 0.17, name: 'F' });
    const lg = asm('ssline', root, { title: "Esfuerzo frente a deformación", sub: `una recta de pendiente E = ${R.E} GPa mientras la varilla es elástica` });
    curve(B, lg, e => R.E * e, 0, R.sy / R.E, { pal: 'ink', tone: 'hi', r: 0.05, name: "σ = Eε" });
    const yl = rod(lg, { r: 0.03, pal: 'red', name: "Esfuerzo de fluencia" }); setRod(yl, B.P(0, R.sy, 0.03), B.P(4.4, R.sy, 0.03));
    const pt = home(dot(lg, { r: 0.16, pal: 'blue', name: "La varilla ahora" }));
    const F = u => R.F * M.sweep(u, 0, 1);
    labels.push(...B.tickLabels({ xName: "deformación ε (×10<sup>−3</sup>)", yName: "esfuerzo σ (MPa)" }), mark(`fluencia ${R.sy} MPa`, () => B.P(3.3, R.sy).add(V(0, 0.4, 0)), "vec red"),
      live(() => V(xr + 1.9, yt - Lr - 2.4, 0), () => `${M.r0(F(M.U(now, 'stress')))} N`, "vec blue"),
      live(() => { const f = F(M.U(now, 'stress')), sg2 = f / R.A; return B.P(sg2 / R.E, sg2).add(V(1.4, -0.2, 0.2)); }, () => { const sg2 = F(M.U(now, 'stress')) / R.A; return `σ = ${M.f(sg2, 1)} MPa`; }, "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'stress'), f = F(u), sg2 = f / R.A, dL = sg2 / (R.E * 1000) * Lr * mag, yb = yt - Lr - dL;
      setStick(rodm, V(xr, yt, 0), V(xr, yb, 0)); setStick(hot, V(xr, yt, 0), V(xr, yb, 0)); fade(hot, 0.85 * f / R.F);
      wt.position.set(xr, yb - 0.6, 0); setArrow(wa, V(xr, yb - 1.25, 0), V(0, -0.2 - 1.4 * f / R.F, 0));
      pt.position.copy(B.P(sg2 / R.E, sg2, 0.08));
    });
  }

  // ---------- A3.2 factor of safety: working stress against yield, for a 6 mm and an 8 mm rod ----------
  {
    const x0 = ST.fos, R = M.ROD, Fo = M.FOS, ds = [R.d, Fo.d2], sg = [R.sigma, Fo.s2];
    const B = graphBoard(root, { at: [x0 - 2.5, 0, 0], x: [0.4, 2.6], y: [0, 300], unit: [3.2, 0.024], grid: [0, 50], ticks: [1, 50] });
    const wg = asm('working', root, { title: "Esfuerzo de trabajo", sub: `σ = F/A bajo la carga de ${R.F} N` });
    const wb = ds.map(d => bars(B, wg, 1, { pal: 'blue', opacity: 0.95, depth: 0.08, name: `varilla de ${d} mm: esfuerzo de trabajo` }));
    const mg = asm('margin', root, { title: "El margen de seguridad", sub: "desde el esfuerzo de trabajo hasta el límite de fluencia: FS = fluencia ÷ esfuerzo de trabajo" });
    const mb = ds.map(d => home(part(mg, new THREE.BoxGeometry(1, 1, 1), { pal: 'red', tone: 'mid', name: `varilla de ${d} mm: margen`, mat: fader('red', 0.35) })));
    const yg = asm('yieldline', root, { title: "Esfuerzo de fluencia", sub: `${R.sy} MPa: más allá de esto la varilla queda estirada de forma permanente` });
    setRod(rod(yg, { r: 0.05, pal: 'red', name: "Esfuerzo de fluencia" }), B.P(0.4, R.sy, 0.1), B.P(2.6, R.sy, 0.1));
    const ng = asm('need', root, { title: `FS ${Fo.need}`, sub: `el mayor esfuerzo de trabajo permitido es ${R.sy} ÷ ${Fo.need} = ${M.f(R.sy / Fo.need, 1)} MPa` });
    setRod(rod(ng, { r: 0.035, pal: 'ink', name: `Permitido para FS ${Fo.need}` }), B.P(0.4, R.sy / Fo.need, 0.12), B.P(2.6, R.sy / Fo.need, 0.12));
    const sec = asm('sections', root, { title: "Las dos varillas, vistas de frente", sub: `${R.d} mm y ${Fo.d2} mm de diámetro (dibujadas a 6× la escala de la gráfica)` });
    ds.forEach((d, i) => part(sec, cyl(d * 0.06, 0.3, 40).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: `sección de la varilla de ${d} mm`, pos: [x0 - 6.4, 5.6 - i * 2.6, 0] }));
    const g = u => smooth(0.05, 0.3, u) * (1 - smooth(0.9, 0.98, u)), m2 = u => smooth(0.35, 0.55, u) * (1 - smooth(0.9, 0.98, u));
    labels.push(...B.tickLabels({ xName: '', yName: "esfuerzo (MPa)", xTicks: false }), ...ds.map((d, i) => mark(`${d} mm`, () => B.P(i + 1, 0).add(V(0, -0.4, 0)), 'mark')),
      ...ds.map((d, i) => mark(`${d} mm`, () => V(x0 - 6.4 + 1.1, 5.6 - i * 2.6, 0), 'tick')),
      mark(`fluencia ${R.sy} MPa`, () => B.P(2.6, R.sy).add(V(1.2, 0, 0)), "vec red"), mark(`límite de FS ${Fo.need}`, () => B.P(2.6, R.sy / Fo.need).add(V(1.3, 0, 0)), 'tick'),
      ...ds.map((d, i) => live(() => (g(M.U(now, 'fos')) > 0.95 ? B.P(i + 1, sg[i]).add(V(0, 0.35, 0.2)) : null), () => `${M.f(sg[i], 1)} MPa`, "vec blue")),
      ...ds.map((d, i) => live(() => (m2(M.U(now, 'fos')) > 0.9 ? B.P(i + 1, R.sy).add(V(0, 0.4, 0.2)) : null), () => `FoS ${M.f(R.sy / sg[i], 2)}`, "vec red")));
    ups.push(s => {
      const u = M.U(s, 'fos');
      wb.forEach((b, i) => b.set([[i + 0.7, i + 1.3, sg[i] * g(u)]]));
      mb.forEach((b, i) => { const h = (R.sy - sg[i]) * m2(u), p = B.P(i + 1, sg[i] + h / 2, 0.05); b.visible = h > 0.5; b.position.copy(p); b.scale.set(0.56 * B.ux, Math.max(h * B.uy, 0.001), 0.06); });
    });
  }

  // ---------- B3.2 a frame, a shell and a mass, each pressed in turn ----------
  {
    const x0 = ST.kinds, xs = [x0 - 7.5, x0, x0 + 7.5], gs = M.KINDS.map(([n, sub, ex]) => asm(n, root, { title: `Estructura ${n[0].toUpperCase() + n.slice(1)}`, sub: `${sub}: ${ex}` }));
    // a frame: a tapering tower of rods, braced on every face
    const c = (s, y) => [[-s, -s], [s, -s], [s, s], [-s, s]].map(([a, b]) => V(xs[0] + a, y, b));
    const lv = [c(1.6, 0), c(1.15, 2), c(0.75, 3.8), c(0.4, 5.4)];
    for (let l = 0; l < 3; l++) for (let i = 0; i < 4; i++) { stick(gs[0], lv[l][i], lv[l + 1][i], 0.07, { pal: 'dark', tone: 'mid', name: "Pata" }); stick(gs[0], lv[l][i], lv[l + 1][(i + 1) % 4], 0.04, { pal: 'paper', tone: 'mid', name: "Riostra" }); }
    for (let l = 1; l < 4; l++) for (let i = 0; i < 4; i++) stick(gs[0], lv[l][i], lv[l][(i + 1) % 4], 0.05, { pal: 'paper', tone: 'mid', name: "Anillo" });
    // a shell: a thin dome
    part(gs[1], new THREE.SphereGeometry(2.8, 48, 20, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Cúpula", pos: [xs[1], 0, 0] });
    part(gs[1], new THREE.TorusGeometry(2.8, 0.06, 8, 64).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Borde de la cúpula", pos: [xs[1], 0, 0] });
    // a mass: a wall of blocks, laid in a bond
    for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - (r % 2); i++) slab(gs[2], 1.3, 0.75, 2, [xs[2] + (i - 1.5 + (r % 2) * 0.5) * 1.34, 0.38 + r * 0.77, 0], { pal: r % 2 ? 'base' : 'paper', tone: 'mid', name: "Bloque" });
    slab(gs[2], 27, 0.1, 6, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "Suelo" });
    const lg = asm('kload', root, { title: "Una carga", sub: "se presiona sobre cada estructura por turno" });
    const la = arrow(lg, 'red', { r: 0.08, head: 0.4, headR: 0.2, name: "Carga" }), tops = [5.4, 2.8, 3.1];
    labels.push(...M.KINDS.map(([n], i) => mark(n, () => V(xs[i], -0.9, 2), 'mark')));
    ups.push(s => { const { k, u } = M.cycle(s, 'kinds', 3), w = smooth(0.1, 0.4, u) * (1 - smooth(0.75, 0.95, u)); setArrow(la, V(xs[k], tops[k] + 0.2 + 2.2 * w + 0.4, 0), V(0, -0.4 - 2.2 * w, 0), w > 0.02 ? 1 : 0); });
  }

  // ---------- A3.2 triangulation: a pin-jointed square racks; with one diagonal it cannot ----------
  {
    const x0 = ST.triang, a = 4.2, bases = [x0 - 5.2, x0 + 2.2], y0 = 0.5;
    const sq = asm('square', root, { title: "Un armazón cuadrado", sub: "cuatro miembros, uniones articuladas: un mecanismo, se desploma bajo una carga lateral" });
    const br = asm('braced', root, { title: "Un armazón triangulado", sub: "el mismo cuadrado con una diagonal: dos triángulos, y un triángulo no puede cambiar de forma" });
    const dg = asm('diagonal', root, { title: "La riostra diagonal", sub: "aquí soporta la carga lateral en compresión" });
    const mk = (g, nm) => ({ l: stick(g, V(), V(0, 1, 0), 0.12, { pal: 'paper', tone: 'mid', name: `${nm}: poste izquierdo` }), r: stick(g, V(), V(0, 1, 0), 0.12, { pal: 'paper', tone: 'mid', name: `${nm}: poste derecho` }), t: stick(g, V(), V(0, 1, 0), 0.12, { pal: 'paper', tone: 'mid', name: `${nm}: travesaño superior` }), b: stick(g, V(), V(0, 1, 0), 0.12, { pal: 'paper', tone: 'mid', name: `${nm}: travesaño inferior` }), pins: Array.from({ length: 4 }, () => home(part(g, new THREE.SphereGeometry(0.22, 20, 12), { pal: 'ink', tone: 'mid', name: "Unión articulada" }))) });
    const fr = [mk(sq, "Cuadrado"), mk(br, "Arriostrado")];
    for (const f of fr) for (const k of ['l', 'r', 't', 'b']) f[k].userData.home = null;
    const diag = stick(dg, V(), V(0, 1, 0), 0.13, { pal: 'red', tone: 'hi', name: "Riostra diagonal" }); diag.userData.home = null;
    for (const xb of bases) { slab(sq, a + 2, 0.4, 2, [xb + a / 2, 0.2, 0], { pal: 'dark', tone: 'mid', name: "Viga de base" }); }
    const pg = asm('push', root, { title: "Una carga lateral", sub: "el mismo empuje sobre cada armazón" });
    const pa = [arrow(pg, 'blue', { r: 0.07, head: 0.35, headR: 0.17, name: "Carga lateral" }), arrow(pg, 'blue', { r: 0.07, head: 0.35, headR: 0.17, name: "Carga lateral" })];
    labels.push(mark('racks', () => V(bases[0] + a / 2, -0.7, 1), 'mark'), mark('rigid', () => V(bases[1] + a / 2, -0.7, 1), 'mark'),
      live(() => V(bases[0] + a / 2, a + 2.2, 0), () => `${M.r0(M.RACK * M.sweep(M.U(now, 'triang'), 0, 1))}°`, "vec blue"));
    ups.push(s => {
      const w = M.sweep(M.U(s, 'triang'), 0, 1);
      fr.forEach((f, i) => {
        const ang = (i ? 0 : M.RACK * w) * Math.PI / 180, xb = bases[i], A = V(xb, y0 + 0.4, 0), Bp = V(xb + a, y0 + 0.4, 0), D = A.clone().add(V(Math.sin(ang) * a, Math.cos(ang) * a, 0)), C = Bp.clone().add(V(Math.sin(ang) * a, Math.cos(ang) * a, 0));
        setStick(f.l, A, D); setStick(f.r, Bp, C); setStick(f.t, D, C); setStick(f.b, A, Bp);
        [A, Bp, C, D].forEach((p, j) => f.pins[j].position.copy(p));
        if (i) setStick(diag, A, C);
        setArrow(pa[i], D.clone().add(V(-0.4 - 1.8 * w, 0, 0)), V(0.2 + 1.8 * w - 0.05, 0, 0));
      });
    });
  }

  // ---------- A3.2 a simple truss: two rafters in compression, a tie in tension, a load at the apex ----------
  {
    const x0 = ST.truss, Tr = M.TRUSS, k = 2.5, y0 = 1.2, A = V(x0 - Tr.L / 2 * k, y0, 0), Bp = V(x0 + Tr.L / 2 * k, y0, 0), C = V(x0, y0 + Tr.h * k, 0);
    const rg = asm('rafters', root, { title: "Los cabios", sub: `en compresión: ${M.f(Tr.Fr, 1)} kN cada uno con la carga completa` });
    stick(rg, A, C, 0.16, { pal: 'red', tone: 'hi', name: "Cabio (compresión)" }); stick(rg, Bp, C, 0.16, { pal: 'red', tone: 'hi', name: "Cabio (compresión)" });
    const tg = asm('tie', root, { title: "El vínculo", sub: `en tensión: ${M.f(Tr.Ft, 1)} kN con la carga completa; impide que los cabios se abran` });
    stick(tg, A, Bp, 0.12, { pal: 'blue', tone: 'hi', name: "Tirante (tensión)" });
    const sg = asm('supports', root, { title: "Los apoyos", sub: `un pasador y un rodillo; cada uno empuja hacia arriba con la mitad de la carga, ${M.f(Tr.R, 1)} kN` });
    part(sg, cyl(0.55, 0.8, 3).rotateX(Math.PI / 2).rotateZ(Math.PI), { pal: 'ink', tone: 'mid', name: "Apoyo fijo", pos: [A.x, y0 - 0.55, 0] });
    part(sg, cyl(0.55, 0.8, 3).rotateX(Math.PI / 2).rotateZ(Math.PI), { pal: 'ink', tone: 'mid', name: "Apoyo de rodillo", pos: [Bp.x, y0 - 0.55, 0] });
    for (const dx of [-0.35, 0.35]) part(sg, cyl(0.14, 0.8, 16).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Rodillo", pos: [Bp.x + dx, y0 - 1.1, 0] });
    for (const p of [A, Bp, C]) part(sg, new THREE.SphereGeometry(0.24, 20, 12), { pal: 'ink', tone: 'mid', name: "Unión articulada", pos: p.toArray() });
    slab(sg, 16, 0.1, 4, [x0, y0 - 1.3, 0], { pal: 'base', tone: 'lo', name: "Suelo" });
    const lg = asm('apexload', root, { title: "La carga", sub: `${Tr.P} kN en el vértice` });
    const pa = arrow(lg, 'ink', { r: 0.08, head: 0.4, headR: 0.2, name: "Carga P" }), ra = [arrow(sg, 'blue', { r: 0.07, head: 0.35, headR: 0.17, name: "Reacción" }), arrow(sg, 'blue', { r: 0.07, head: 0.35, headR: 0.17, name: "Reacción" })];
    // the member forces as arrows at each end: into the joint for compression (the member pushes), away for tension
    const fa = Array.from({ length: 6 }, (_, i) => arrow(i < 4 ? rg : tg, i < 4 ? 'red' : 'blue', { r: 0.06, head: 0.3, headR: 0.14, name: i < 4 ? "Fuerza en el cabio" : "Fuerza en el tirante" }));
    const ends = [[A, C], [C, A], [Bp, C], [C, Bp], [A, Bp], [Bp, A]];
    const P = u => Tr.P * M.sweep(u, 0, 1);
    labels.push(live(() => V(x0, C.y + 2.9, 0), () => `P = ${M.f(P(M.U(now, 'truss')), 1)} kN`, 'mark'),
      live(() => A.clone().lerp(C, 0.5).add(V(-1.6, 0.4, 0)), () => `${M.f(P(M.U(now, 'truss')) / Tr.P * Tr.Fr, 1)} kN C`, "vec red"), live(() => Bp.clone().lerp(C, 0.5).add(V(1.6, 0.4, 0)), () => `${M.f(P(M.U(now, 'truss')) / Tr.P * Tr.Fr, 1)} kN C`, "vec red"),
      live(() => V(x0, y0 - 0.6, 1), () => `${M.f(P(M.U(now, 'truss')) / Tr.P * Tr.Ft, 1)} kN T`, "vec blue"), mark('θ', () => A.clone().add(V(1.6, 0.4, 0)), 'tick'));
    ups.push(s => {
      const w = M.sweep(M.U(s, 'truss'), 0, 1);
      setArrow(pa, V(x0, C.y + 0.4 + 2.2 * w, 0), V(0, -0.15 - 2.2 * w, 0), w > 0.03 ? 1 : 0);
      ra.forEach((m, i) => setArrow(m, V(i ? Bp.x : A.x, y0 - 1.25 - (0.4 + 1.1 * w), 1), V(0, 0.4 + 1.1 * w, 0), w > 0.03 ? 1 : 0));
      ends.forEach(([J, O], i) => { const d = O.clone().sub(J).normalize(), L = (0.25 + 1.0 * w), comp = i < 4, s0 = J.clone().addScaledVector(d, 0.5 + (comp ? L : 0)); setArrow(fa[i], s0.add(V(0, 0, 0.3)), d.multiplyScalar(comp ? -L : L), w > 0.03 ? 1 : 0); });
    });
  }

  // ---------- B3.2 beams: the same area as a flat plank, a plank on edge and an I-section; one load, three bends ----------
  {
    const x0 = ST.beams, Lw = 10, xa = x0 - Lw / 2 - 2, kp = 0.03, ys = [6, 3.2, 0.6], vis = 0.09, n = 14;
    const rect = (b, h) => [[-b / 2, -h / 2], [b / 2, -h / 2], [b / 2, h / 2], [-b / 2, h / 2]].map(([p, q]) => [p * kp, q * kp]);
    const Ish = s => { const { B: Bw, D, tf, tw } = s, h = D / 2, w = Bw / 2, t = tw / 2; return [[-w, -h], [w, -h], [w, -h + tf], [t, -h + tf], [t, h - tf], [w, h - tf], [w, h], [-w, h], [-w, h - tf], [-t, h - tf], [-t, -h + tf], [-w, -h + tf]].map(([p, q]) => [p * kp, q * kp]); };
    const sg = asm('bsupports', root, { title: "Apoya", sub: `${M.BEAM.L} mm de separación bajo cada viga` });
    const lg = asm('bload', root, { title: "La misma carga", sub: `${M.BEAM.F} N en el centro de cada viga` });
    const beams = M.SECTIONS.map((S, i) => {
      const g = asm(S.k, root, { title: S.n[0].toUpperCase() + S.n.slice(1), sub: `${S.area} mm² de sección; I = ${S.I.toLocaleString('en-US')} mm⁴` });
      const poly = S.k === 'ibeam' ? Ish(S) : rect(S.b, S.h), geo = cut(poly, Lw / n * 1.02, 0.005).rotateY(Math.PI / 2);
      const place = bendable(g, geo, n, Lw, { pal: S.k === 'ibeam' ? 'red' : 'paper', tone: 'mid', name: S.n });
      const hh = (S.h ?? S.D) * kp / 2;
      for (const x of [xa, xa + Lw]) part(sg, cyl(0.3, 0.45, 3).rotateX(Math.PI / 2).rotateZ(Math.PI), { pal: 'ink', tone: 'mid', name: "Apoyo", pos: [x, ys[i] - hh - 0.3, 0] });
      return { S, place, hh, y: ys[i], a: arrow(lg, 'blue', { r: 0.05, head: 0.3, headR: 0.14, name: "Carga" }) };
    });
    labels.push(...beams.map(b => live(() => V(xa + Lw + 2.6, b.y, 0), () => `δ = ${M.f(b.S.d * M.sweep(M.U(now, 'beams'), 0, 1), 2)} mm`, b.S.k === 'ibeam' ? "vec red" : 'mark')),
      ...beams.map(b => mark(b.S.n, () => V(xa + 1.6, b.y + b.hh + 0.55, 0), 'tick')));
    ups.push(s => {
      const w = M.sweep(M.U(s, 'beams'), 0, 1);
      for (const b of beams) { const d = vis * b.S.d * w; b.place(xa, b.y, d); setArrow(b.a, V(xa + Lw / 2, b.y + b.hh - d + 0.25 + 0.9 * w + 0.2, 0.2), V(0, -0.2 - 0.9 * w, 0)); }
    });
  }

  // ---------- B3.2 choosing: a tripod stool of aluminum tubes and a textile seat; someone sits down hard ----------
  {
    const x0 = ST.choose, St = M.STOOL, hs = 4.5, rs = 1.6, rf = rs + hs * Math.tan(St.ang * Math.PI / 180), k = 1.3 / St.W;
    const ang = i => i * TAU / 3 + Math.PI / 6, top = i => V(x0 + rs * Math.cos(ang(i)), hs, rs * Math.sin(ang(i))), foot = i => V(x0 + rf * Math.cos(ang(i)), 0, rf * Math.sin(ang(i)));
    const lg = asm('legs', root, { title: "Tres patas", sub: `tubo de aluminio, ${St.D} mm × ${St.t} mm de pared, a ${St.ang}° de la vertical: en compresión` });
    const legs = [0, 1, 2].map(i => ({ m: stick(lg, foot(i), top(i), 0.1, { pal: 'paper', tone: 'mid', name: "Pata" }), o: stick(lg, foot(i), top(i), 0.105, { pal: 'red', tone: 'hi', name: "Pata (cargada)", mat: fader('red', 0) }) }));
    const seat = asm('seat', root, { title: "Un asiento de tela", sub: "un triángulo de tela en tensión entre las partes superiores de las patas" });
    const tri = [0, 1, 2].map(i => [rs * 1.05 * Math.cos(ang(i)), rs * 1.05 * Math.sin(ang(i))]);
    part(seat, cut(tri, 0.06, 0.01).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Asiento", pos: [x0, hs + 0.05, 0] });
    const pg = asm('sitter', root, { title: "La persona sentada", sub: `${St.m} kg; sentarse con fuerza duplica la fuerza por un instante` });
    const body = home(part(pg, box(2.2, 2.4, 1.6, 0.4), { pal: 'base', tone: 'mid', name: "Persona sentada (un peso)" }));
    const la = arrow(pg, 'blue', { r: 0.08, head: 0.4, headR: 0.2, name: "Carga" });
    slab(lg, 10, 0.1, 8, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "Suelo" });
    const F = u => St.W * M.sitAt(u);
    labels.push(live(() => V(x0 + 3.4, hs + 3.2, 0), () => `${M.r0(F(M.U(now, 'choose')))} N`, "vec blue"),
      live(() => foot(0).add(V(1.2, 0.6, 0)), () => `${M.r0(F(M.U(now, 'choose')) / St.legs / Math.cos(St.ang * Math.PI / 180))} N por pata`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'choose'), f = F(u), d = M.seatAt(u);
      body.position.set(x0, hs + 0.1 + 1.2 + 4 * (1 - d), 0); body.visible = d > 0.01; body.scale.setScalar(Math.max(Math.min(d * 3, 1), 0.01));
      setArrow(la, V(x0, hs + 2.6 + 4 * (1 - d) + 0.3 + k * f, 0.9), V(0, -0.3 - k * f, 0), f > 5 ? 1 : 0);
      legs.forEach(l => fade(l.o, 0.9 * Math.min(f / St.Wd, 1)));
    });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
