// The figure: a sculpture studio, one scene per element, spread along +x, the camera flying between them page by page.
// Every work is a generic, invented paper form on a plinth or a floor slab; nothing reproduces a real artwork.
// Colour code: red is the element the page is about (the form in the round, the wire, the fold, the volume, the solid
// mass, the void, the layer being placed, the actual texture and its stylus, the red cube, the inner form, the vane,
// the element now shown); blue the second thing (the viewer, the implied line, the slotted plane, the frame, the light,
// the ice). Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, lines, arrow, setArrow, liveTube, shadeMat, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { rod, setRod, dot } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { round: 0, line: 30, plane: 60, form: 90, mass: 120, space: 150, layer: 180, texture: 210, value: 240, opacity: 270, time: 300, sampler: 330 };

const TAU = 2 * Math.PI, { smooth } = M;
const T1 = V(), T2 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block moved and sized every frame
function block(parent, pal, name, { opacity = 1, tone = 'mid', mat } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: mat || (opacity < 1 ? shadeMat(pal, { opacity }) : undefined) });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => {
  m.visible = x1 - x0 > 1e-3 && y1 - y0 > 1e-3 && z1 - z0 > 1e-3;
  m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
};
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, opacity } = {}) =>
  part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
// a person as a pawn (body and head), in a group moved as one
function pawn(parent, pal, name, s = 1) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.2 * s, 1.1 * s, 18, 0.34 * s), { pal, tone: 'mid', name, pos: [0, 0.55 * s, 0] });
  part(g, new THREE.SphereGeometry(0.28 * s, 18, 12), { pal, tone: 'mid', name, pos: [0, 1.4 * s, 0] });
  return g;
}
// the twelve edges of a box [x0,x1]×[y0,y1]×[z0,z1] as rods
function frameRods(parent, [x0, x1], [y0, y1], [z0, z1], { r = 0.04, pal = 'ink', name }) {
  const c = [];
  for (const y of [y0, y1]) for (const z of [z0, z1]) c.push([V(x0, y, z), V(x1, y, z)]);
  for (const x of [x0, x1]) for (const z of [z0, z1]) c.push([V(x, y0, z), V(x, y1, z)]);
  for (const x of [x0, x1]) for (const y of [y0, y1]) c.push([V(x, y, z0), V(x, y, z1)]);
  return c.map(([a, b]) => { const m = rod(parent, { r, pal, tone: 'mid', name }); setRod(m, a, b); return m; });
}
// a sample along a polyline of precomputed points, t in 0..1
const along = (P, t, out) => { const f = Math.min(Math.max(t, 0), 1) * (P.length - 1), i = Math.min(Math.floor(f), P.length - 2); return out.lerpVectors(P[i], P[i + 1], f - i); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a relief seen from the front; a form in the round, walked all the way round ----------
  {
    const X = ST.round, FX = X + 4.5;
    const gal = asm('gallery', root, { title: "El piso", sub: "dónde se para y camina el espectador" });
    slab(gal, 20, 0.3, 11, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El piso" });
    const rl = asm('relief', root, { title: "Un relieve", sub: "formas que sobresalen de un plano de fondo" });
    slab(rl, 7, 5, 0.4, [X - 5, 2.5, -3.4], { name: "El plano de fondo", ex: [0, 0, -0.8] });
    part(rl, new THREE.CylinderGeometry(0.8, 0.8, 3.2, 40, 1, false, -Math.PI / 2, Math.PI), { name: "Altorrelieve: una forma medio salida del plano", pos: [X - 6.8, 2.4, -3.2], ex: [0, 0, 1] });
    part(rl, new THREE.SphereGeometry(0.75, 32, 16, -Math.PI / 2, Math.PI), { name: "Altorrelieve: una media esfera", pos: [X - 4.6, 3.6, -3.2], ex: [0, 0, 1] });
    slab(rl, 1.8, 0.9, 0.16, [X - 3.6, 1.4, -3.12], { name: "Bajorrelieve: una figura apenas elevada", ex: [0, 0, 0.7] });
    slab(rl, 0.9, 1.6, 0.16, [X - 4.7, 1.6, -3.12], { name: "Bajorrelieve: una figura apenas elevada", ex: [0, 0, 0.7] });
    const ir = asm('inround', root, { title: "Una forma de bulto redondo", sub: "exenta: tiene reverso, lados y parte superior" });
    slab(ir, 2.4, 2.6, 2.4, [FX, 1.3, 0], { pal: 'base', name: "El pedestal" });
    slab(ir, 1.3, 0.5, 1.3, [FX, 2.85, 0], { name: "La base de la forma", ex: [0, 0.3, 0] });
    part(ir, new THREE.TorusGeometry(0.85, 0.3, 20, 56), { pal: 'red', name: "Una forma de bulto redondo: un anillo", pos: [FX, 4.25, 0], rot: [0, Math.PI / 2, 0], ex: [0, 1, 0] });
    part(ir, new THREE.SphereGeometry(0.34, 24, 16), { pal: 'red', name: "Una forma de bulto redondo: una esfera", pos: [FX + 0.7, 3.44, 0.2], ex: [0.6, 0.6, 0] });
    const vw = asm('viewer', root, { title: "El observador", sub: "que tiene que moverse para ver una obra 3D" });
    const walker = pawn(vw, 'blue', "Un espectador que camina alrededor", 1.3), pacer = pawn(vw, 'dark', "Un espectador frente al relieve", 1.3);
    const gaze = arrow(vw, 'blue', { r: 0.05, head: 0.4, headR: 0.16, name: "Hacia dónde mira el espectador" });
    let az = 0;
    labels.push(mark('relief', () => V(X - 8.3, 5.6, -3.4), 'board'), mark("en bulto redondo", () => V(FX - 1.4, 6.0, 0), 'board'),
      live(() => walker.position.clone().add(V(0, 2.5, 0)), () => `${Math.round(az)}°`, "vec blue"));
    ups.push(s => {
      const c = M.clk(s, 'round'); az = M.viewAz(M.U(s, 'round'));
      const a = az * Math.PI / 180;
      walker.position.set(FX + 3.6 * Math.sin(a), 0, 3.6 * Math.cos(a)); walker.rotation.y = a;
      pacer.position.set(M.sweep(c, X - 6.6, X - 3.4, M.RUN.round / 2), 0, 1.6);
      T1.copy(walker.position).add(V(0, 1.8, 0)); T2.set(FX, 3.9, 0).sub(T1);
      setArrow(gaze, T1, T2.multiplyScalar(0.6));
    });
  }

  // ---------- point and line: a wire drawing itself through space; beads the eye joins into a line ----------
  {
    const X = ST.line, TOP = 0.6;
    const wr = asm('wire', root, { title: "Una línea real", sub: "un alambre: una línea que podrías levantar" });
    slab(wr, 7, TOP, 3.6, [X, TOP / 2, 0], { pal: 'base', name: "El pedestal" });
    const path = new THREE.CatmullRomCurve3([[-2.6, 0, 0.4], [-2.0, 1.6, -0.6], [-0.8, 2.8, 0.6], [0.2, 1.4, 0.9], [0.4, 3.2, -0.5], [1.6, 3.8, 0.2], [2.4, 2.2, 0.8], [2.6, 0.8, -0.2], [2.0, 0, -0.6]].map(([x, y, z]) => V(X + x, TOP + y, z)), false, 'centripetal');
    const P = path.getSpacedPoints(400), N = 160, geo = liveTube(N, 0.06, 8), pts = Array.from({ length: N + 1 }, () => V());
    const wire = part(wr, geo, { pal: 'red', tone: 'hi', name: "El alambre" }); wire.userData.home = null;
    const pt = asm('points', root, { title: "Puntos", sub: "donde una línea empieza, termina o gira" });
    const tail = dot(pt, { r: 0.14, pal: 'red', name: "Un punto: donde empieza la línea" }), head = dot(pt, { r: 0.14, pal: 'red', name: "Un punto: la punta de la línea" });
    tail.userData.home = head.userData.home = null;
    const bd = asm('beads', root, { title: "Una línea implícita", sub: "cuentas separadas que el ojo une en una sola línea" });
    const B = Array.from({ length: M.LINE.beads }, (_, i) => { const t = i / (M.LINE.beads - 1); return V(X - 2.8 + 5.6 * t, TOP + 0.4 + 1.6 * t, 1.25 + 0.25 * Math.sin(Math.PI * t)); });
    B.forEach(b => { const r = rod(bd, { r: 0.025, pal: 'dark', name: "Una clavija" }); setRod(r, V(b.x, TOP, b.z), b); part(bd, new THREE.SphereGeometry(0.15, 20, 14), { pal: 'blue', name: "Una cuenta", pos: b.toArray(), ex: [0, 0.4, 0.4] }); });
    const seg = []; for (let i = 0; i < B.length - 1; i++) { T1.lerpVectors(B[i], B[i + 1], 0.25); T2.lerpVectors(B[i], B[i + 1], 0.75); seg.push(...T1.toArray(), ...T2.toArray()); }
    const dash = lines(bd, seg, COLOR.lo);
    let lu = M.lineU(0);
    labels.push(mark("línea real", () => V(X - 1.2, TOP + 4.4, 0), "vec red"), mark("línea implícita", () => B[M.LINE.beads - 1].clone().add(V(0.4, 0.5, 0)), "vec blue"),
      live(() => lu.head - lu.tail > 0.01 ? tail.position.clone().add(V(-0.3, 0.4, 0)) : null, () => 'point', 'tick'));
    ups.push(s => {
      lu = M.lineU(M.U(s, 'line'));
      const on = lu.head - lu.tail > 0.004;
      wire.visible = tail.visible = head.visible = on;
      if (on) { for (let i = 0; i <= N; i++) along(P, lerp(lu.tail, lu.head, i / N), pts[i]); geo.update(pts); tail.position.copy(pts[0]); head.position.copy(pts[N]); }
      const u = M.U(s, 'line'); dash.visible = u > 0.3 && u < 0.96;
    });
  }

  // ---------- plane and shape: a plane bent, a plane folded, two planes slotted together ----------
  {
    const X = ST.plane, TOP = 0.6, TH = 0.06;
    const bt = asm('bent', root, { title: "Un plano doblado", sub: "una lámina plana curvada: ahora puede sostenerse" });
    slab(bt, 10, TOP, 3.8, [X, TOP / 2, 0], { pal: 'base', name: "El pedestal" });
    const arc = new THREE.Shape(); arc.absarc(0, 0, 1.4, -0.4 * Math.PI, 0.4 * Math.PI, false); arc.absarc(0, 0, 1.4 - TH, 0.4 * Math.PI, -0.4 * Math.PI, true);
    const ag = new THREE.ExtrudeGeometry(arc, { depth: 2.2, bevelEnabled: false, curveSegments: 40 }); ag.rotateX(-Math.PI / 2);
    part(bt, ag, { name: "Un plano doblado", pos: [X - 4.6, TOP, 0], ex: [0, 0.6, 0] });
    const fd = asm('fold', root, { title: "Un plano plegado", sub: "una marca convierte una lámina plana en un ángulo" });
    slab(fd, 2, TH, 2.2, [X - 1.0, TOP + TH / 2, 0], { pal: 'red', name: "La mitad fija" });
    const hinge = new THREE.Group(); hinge.position.set(X, TOP + TH / 2, 0); fd.add(hinge);
    slab(hinge, 2, TH, 2.2, [1.0, 0, 0], { pal: 'red', name: "La mitad plegada" });
    const crease = rod(fd, { r: 0.03, pal: 'ink', name: "La marca del pliegue" }); setRod(crease, V(X, TOP + TH, -1.1), V(X, TOP + TH, 1.1));
    const sl = asm('slot', root, { title: "Planos ranurados", sub: "cada uno cortado hasta la mitad, para que se deslicen uno en otro" });
    const SX = X + 3.8, W = 2.2, G = 0.1, q = (W - G) / 2;
    slab(sl, TH, W / 2, W, [SX, TOP + W / 4, 0], { name: "Plano A, debajo de su ranura" });
    for (const d of [-1, 1]) slab(sl, TH, W / 2, q, [SX, TOP + 3 * W / 4, d * (G + q) / 2], { name: "Plano A, junto a su ranura" });
    const drop = new THREE.Group(); sl.add(drop);
    slab(drop, W, W / 2, TH, [SX, TOP + 3 * W / 4, 0], { pal: 'blue', name: "Plano B, encima de su ranura" });
    for (const d of [-1, 1]) slab(drop, q, W / 2, TH, [SX + d * (G + q) / 2, TOP + W / 4, 0], { pal: 'blue', name: "Plano B, junto a su ranura" });
    let deg = 0;
    labels.push(mark('bent', () => V(X - 4.6, TOP + 3.0, 0), 'board'), mark('folded', () => V(X - 0.6, TOP + 3.0, 0), 'board'), mark('slotted', () => V(SX - 0.4, TOP + 5.6, 0), 'board'),
      live(() => V(X + 0.4, TOP + 0.5, 1.4), () => `${Math.round(deg)}°`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'plane'); deg = M.foldDeg(u);
      hinge.rotation.z = deg * Math.PI / 180;
      drop.position.y = 2.8 * (1 - M.slotU(u));
    });
  }

  // ---------- form and volume: closed geometric, closed organic and open, each turning; the volume fills the open one ----------
  {
    const X = ST.form, TOP = 1.6, K = 1.6 / M.FORM.side;
    const cl = asm('closed', root, { title: "Formas cerradas", sub: "superficies exteriores sólidas: geométricas y orgánicas" });
    const op = asm('frame', root, { title: "Una forma abierta", sub: "solo aristas: el espacio la atraviesa" });
    const vo = asm('volume', root, { title: "Volumen", sub: "el espacio que encierra una forma" });
    const tt = [-4, 0, 4].map((d, i) => {
      slab(i < 2 ? cl : op, 2.2, TOP, 2.2, [X + d, TOP / 2, 0], { pal: 'base', name: "Un pedestal" });
      const g = new THREE.Group(); g.position.set(X + d, TOP, 0); (i < 2 ? cl : op).add(g); return g;
    });
    slab(tt[0], 1.6, 1.6, 1.6, [0, 0.8, 0], { name: "Una forma geométrica cerrada: un cubo", ex: [0, 0.6, 0] });
    const pg = new THREE.SphereGeometry(1, 48, 32), pa = pg.attributes.position;
    for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i), f = 1 + 0.13 * Math.sin(3 * x + 1) * Math.cos(2 * y) + 0.07 * Math.sin(4 * z + 2 * x); pa.setXYZ(i, x * f * 0.95, y * f * 0.72, z * f * 0.8); }
    pg.computeVertexNormals();
    part(tt[1], pg, { name: "Una forma orgánica cerrada", pos: [0, 0.78, 0], ex: [0, 0.6, 0] });
    frameRods(tt[2], [-0.8, 0.8], [0, 1.6], [-0.8, 0.8], { name: "Una forma abierta: doce aristas" });
    const vg = new THREE.Group(); vg.position.set(X + 4, TOP, 0); vo.add(vg); tt.push(vg);
    const ghost = block(vg, 'red', "El volumen encerrado", { opacity: 0.4 });
    let fill = 0;
    labels.push(mark("cerrada · geométrica", () => V(X - 5.2, -0.5, 1.6), 'mark'), mark("cerrada · orgánica", () => V(X - 1.1, -0.5, 1.6), 'mark'), mark('open', () => V(X + 3.6, -0.5, 1.6), 'mark'),
      live(() => V(X + 4, TOP + 2.4, 0), () => `${Math.round(M.FORM_VOL * fill).toLocaleString('en-US')} cm³`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'form'); fill = M.formFill(u);
      tt.forEach(g => { g.rotation.y = TAU * u; });
      const h = M.FORM.side * K * fill; place(ghost, -0.76, 0.76, 0.02, 0.02 + h * 0.975, -0.76, 0.76);
    });
  }

  // ---------- mass: the same block solid and as a frame, cut through from the front ----------
  {
    const X = ST.mass, TOP = 0.6, S = M.FRAME.s, T = M.FRAME.t, K = 2.8 / S;
    const pl = asm('section', root, { title: "El corte", sub: "lo que hay dentro de cada bloque a esta profundidad" });
    slab(pl, 9, TOP, 4, [X, TOP / 2, 0], { pal: 'base', name: "El pedestal" });
    const so = asm('solid', root, { title: "Un bloque sólido", sub: "toda masa: material de lado a lado" });
    const fr = asm('lattice', root, { title: "Un marco", sub: "el mismo tamaño exterior, casi sin masa" });
    // each piece is a box in cm, [x0,x1, y0,y1, z0,z1] with z measured from the front face, drawn from the cut back
    const solid = { m: block(so, 'red', "El bloque sólido"), b: [0, S, 0, S, 0, S], ox: X - 3.6 };
    const bars = [];
    const add = b => bars.push({ m: block(fr, 'blue', "Una barra de 2 cm"), b, ox: X + 0.8 });
    for (const [y0, y1] of [[0, T], [S - T, S]]) for (const [z0, z1] of [[0, T], [S - T, S]]) add([0, S, y0, y1, z0, z1]);
    for (const [x0, x1] of [[0, T], [S - T, S]]) for (const [z0, z1] of [[0, T], [S - T, S]]) add([x0, x1, T, S - T, z0, z1]);
    for (const [x0, x1] of [[0, T], [S - T, S]]) for (const [y0, y1] of [[0, T], [S - T, S]]) add([x0, x1, y0, y1, T, S - T]);
    for (const ox of [X - 3.6, X + 0.8]) frameRods(pl, [ox, ox + S * K], [TOP, TOP + S * K], [-1.4, -1.4 + S * K], { r: 0.012, pal: 'dark', name: "El contorno del bloque" });
    let z = 0;
    labels.push(mark('solid', () => V(X - 2.2, TOP + 3.5, -1.4), 'board'), mark('frame', () => V(X + 2.2, TOP + 3.5, -1.4), 'board'),
      live(() => V(X - 0.8, TOP + 0.3, 2.2), () => `corte a ${Math.round(z)} cm`, 'tick'));
    ups.push(s => {
      z = M.cutZ(M.clk(s, 'mass'));
      for (const p of [solid, ...bars]) {
        const [x0, x1, y0, y1, z0, z1] = p.b, a = Math.max(z0, z);
        // depth runs back from the front face at world z = −1.4 + S·K
        place(p.m, p.ox + x0 * K, p.ox + x1 * K, TOP + y0 * K, TOP + y1 * K, -1.4 + (S - z1) * K, -1.4 + (S - a) * K);
      }
    });
  }

  // ---------- occupied and unoccupied space: a square void opens through a block, and closes ----------
  {
    const X = ST.space, TOP = 0.6, K = 4 / M.SPACE.side, D = M.SPACE.depth * K, Wb = M.SPACE.side * K;
    const oc = asm('occupied', root, { title: "Espacio ocupado", sub: "donde está el material" });
    slab(oc, 7, TOP, 3.4, [X, TOP / 2, 0], { pal: 'base', name: "El pedestal" });
    const [top, bot, lf, rt] = ["arriba", "abajo", "la izquierda", "la derecha"].map(n => block(oc, 'paper', `El bloque: ${n} de la abertura`));
    const un = asm('unoccupied', root, { title: "Espacio desocupado", sub: "el vacío: espacio que la forma incorpora" });
    const vd = block(un, 'red', "El vacío", { opacity: 0.35 });
    let w = 0;
    labels.push(mark('occupied', () => V(X - Wb / 2 - 0.3, TOP + Wb + 0.4, 0), 'board'),
      live(() => w > 1 ? V(X + 0.2, TOP + Wb / 2, D / 2 + 0.6) : null, () => 'unoccupied', "vec red"));
    ups.push(s => {
      w = M.voidW(M.U(s, 'space'));
      const h = w * K, x0 = X - Wb / 2, x1 = X + Wb / 2, y0 = TOP, y1 = TOP + Wb, m = (Wb - h) / 2, z0 = -D / 2, z1 = D / 2;
      place(bot, x0, x1, y0, y0 + m, z0, z1); place(top, x0, x1, y1 - m, y1, z0, z1);
      place(lf, x0, x0 + m, y0 + m, y1 - m, z0, z1); place(rt, x1 - m, x1, y0 + m, y1 - m, z0, z1);
      place(vd, X - h / 2 + 0.01, X + h / 2 - 0.01, y0 + m + 0.01, y1 - m - 0.01, z0 + 0.01, z1 - 0.01);
    });
  }

  // ---------- layer: twelve boards drop one at a time into a dome ----------
  {
    const X = ST.layer, TOP = 0.6, KR = 1.6 / M.LAYER.r0, TH = 0.3;
    const ly = asm('layers', root, { title: "Capas", sub: `${M.LAYER.n} tablas, de ${M.LAYER.th} mm cada una, apiladas` });
    slab(ly, 6, TOP, 4.4, [X, TOP / 2, 0], { pal: 'base', name: "El pedestal" });
    const disc = cyl(1, TH * 0.94, 48), red = shadeMat('red'), paper = shadeMat('paper');
    const L = M.LAYER_R.map((r, i) => { const m = part(ly, disc, { name: `Capa ${i + 1}: radio de ${r} cm` }); m.userData.home = null; return { m, r: r * KR, i }; });
    let u = 0;
    labels.push(live(() => V(X + 2.4, TOP + M.layersDown(u) * TH + 0.2, 0), () => `${M.layersDown(u)} of ${M.LAYER.n}`, "vec red"));
    ups.push(s => {
      u = M.U(s, 'layer');
      const o = 1 - M.layerOut(u);
      L.forEach(({ m, r, i }) => {
        const g = M.layerG(u, i);
        m.visible = g > 0.001 && o > 0.01;
        m.position.set(X + 0.25 * Math.sin(i * 0.5), TOP + (TH * (i + 0.5) + 3.5 * (1 - g) ** 2) * o, 0);
        m.scale.set(r * o, o, r * 0.78 * o);
        m.material = g < 1 ? red : paper;
      });
    });
  }

  // ---------- texture: a stylus rides real ridges, then glides over the same ridges painted on ----------
  {
    const X = ST.texture, TOP = 0.6, H = 0.4, KT = 3.6 / M.TEX_W, SY = TOP + H;
    const pl = asm('stylus', root, { title: "El estilete", sub: "una yema de dedo: solo puede sentir la textura real" });
    slab(pl, 9, TOP, 3.4, [X, TOP / 2, 0], { pal: 'base', name: "El pedestal" });
    const ac = asm('actual', root, { title: "Textura real", sub: "la superficie sube y baja de verdad" });
    slab(ac, 3.6, H, 2.4, [X - 1.8, TOP + H / 2, 0], { name: "La placa texturizada" });
    const rg = () => { const g = cyl(M.TEX.r * KT, 2.36, 24); g.rotateX(Math.PI / 2); return g; };
    for (let i = 0; i < M.TEX.ridges; i++) part(ac, rg(), { pal: 'red', name: `Una cresta de ${M.TEX.r} mm`, pos: [X - 3.6 + (2 * i + 1) * M.TEX.r * KT, SY, 0], ex: [0, 0.4, 0] });
    const im = asm('implied', root, { title: "Textura implícita", sub: "las mismas crestas solo pintadas: lisas al tacto" });
    slab(im, 3.6, H, 2.4, [X + 1.8, TOP + H / 2, 0], { name: "La placa lisa" });
    const seg = [];
    for (let i = 0; i < M.TEX.ridges; i++) for (const f of [0.15, 0.5, 0.85]) { const x = X + (2 * i + 2 * f) * M.TEX.r * KT; seg.push(x, SY + 0.004, -1.15, x, SY + 0.004, 1.15); }
    lines(im, seg, COLOR.mid);
    const tip = dot(pl, { r: 0.12, pal: 'red', name: "La punta del estilete" }); tip.userData.home = null;
    const N = 200, geo = liveTube(N, 0.025, 6), pts = Array.from({ length: N + 1 }, () => V());
    const trace = part(pl, geo, { pal: 'ink', tone: 'hi', name: `La altura sentida, dibujada ${M.TEX.trace}× más alta` }); trace.userData.home = null;
    const wx = p => X - 3.6 + p * KT, TY = TOP + 2.6;
    let p = 0;
    labels.push(mark('actual', () => V(X - 2.4, TOP - 0.4, 1.8), "vec red"), mark('implied', () => V(X + 1.4, TOP - 0.4, 1.8), 'mark'),
      mark(`altura sentida (×${M.TEX.trace})`, () => V(X - 3.6, TY + 1.7, -1.2), 'board'));
    ups.push(s => {
      p = M.stylusX(M.clk(s, 'texture'));
      tip.position.set(wx(p), SY + M.texH(p) * KT + 0.12, 0);
      trace.visible = p > 0.5;
      if (trace.visible) { for (let i = 0; i <= N; i++) { const q = p * i / N; pts[i].set(wx(q), TY + M.texH(q) * KT * M.TEX.trace, -1.2); } geo.update(pts); }
    });
  }

  // ---------- color and value: a white and a red cube turn under a fixed light ----------
  {
    const X = ST.value, TOP = 0.6;
    const pl = asm('scale', root, { title: "Una escala de valor", sub: "de claro a oscuro, en cuatro pasos" });
    slab(pl, 9, TOP, 4, [X, TOP / 2, 0], { pal: 'base', name: "El pedestal" });
    ['paper', 'base', 'dark', 'ink'].forEach((pal, i) => slab(pl, 0.7, 0.5, 0.7, [X - 1.2 + 0.8 * i, TOP + 0.25, -1.5], { pal, name: `Paso de valor ${i + 1}`, ex: [0, 0.4, 0] }));
    const cubes = [['white', 'paper', -2.4], ['red', 'red', 2.4]].map(([key, pal, d]) => {
      const a = asm(key === 'red' ? 'redCube' : 'whiteCube', root,   // literal keys: a `${key}Cube` template is translated as text
        key === 'red' ? { title: "Un cubo rojo", sub: "un color local; muchos valores" } : { title: "Un cubo blanco", sub: "solo valor: de claro a oscuro" });
      const g = new THREE.Group(); g.position.set(X + d, TOP + 0.9, 0.4); a.add(g);
      slab(g, 1.8, 1.8, 1.8, [0, 0, 0], { pal, name: `Un cubo ${key}` });
      return g;
    });
    const lt = asm('light', root, { title: "La luz", sub: "fija, desde el frente a la izquierda" });
    const L = V(M.LIGHT[0], 0, M.LIGHT[1]).normalize(), ar = arrow(lt, 'blue', { r: 0.07, head: 0.5, headR: 0.2, name: "La dirección de la luz" });
    setArrow(ar, V(X, TOP + 1.6, 0.4).addScaledVector(L, 6.5), L.clone().multiplyScalar(-3.4));
    let a = 0;
    const faceAt = g => { const r = a * Math.PI / 180; return g.position.clone().add(V(0.98 * Math.sin(r), 0, 0.98 * Math.cos(r))); };
    labels.push(...cubes.map((g, i) => live(() => Math.cos(a * Math.PI / 180) > 0.15 ? faceAt(g) : null, () => 'A', i ? "vec red" : "vec grey")),
      mark('light', () => V(X, TOP + 1.6, 0.4).addScaledVector(L, 6.9), "vec blue"));
    ups.push(s => { a = M.faceAz(M.clk(s, 'value')); cubes.forEach(g => { g.rotation.y = a * Math.PI / 180; }); });
  }

  // ---------- opacity and transparency: a box's walls fade from opaque to nearly clear ----------
  {
    const X = ST.opacity, TOP = 0.6, W = 3, Hh = 2.6, TH = 0.06;
    const inn = asm('inner', root, { title: "La forma interior", sub: "oculta, vislumbrada y luego vista" });
    slab(inn, 6, TOP, 4.4, [X, TOP / 2, 0], { pal: 'base', name: "El pedestal" });
    part(inn, cyl(0.45, 0.6, 32), { pal: 'red', name: "La forma interior: un tambor", pos: [X, TOP + 0.3, 0] });
    part(inn, new THREE.SphereGeometry(0.62, 32, 20), { pal: 'red', name: "La forma interior: una esfera", pos: [X, TOP + 1.2, 0] });
    const wl = asm('walls', root, { title: "Las paredes", sub: "un solo material, con su opacidad cambiando" });
    const mat = fader('paper');
    [[W, Hh, TH, 0, Hh / 2, W / 2], [W, Hh, TH, 0, Hh / 2, -W / 2], [TH, Hh, W, W / 2, Hh / 2, 0], [TH, Hh, W, -W / 2, Hh / 2, 0], [W + TH, TH, W + TH, 0, Hh, 0]].forEach(([w, h, d, x, y, z], i) =>
      part(wl, box(w, h, d, 0.02), { name: i === 4 ? "La tapa" : "Una pared", pos: [X + x, TOP + y, z], ex: i === 4 ? [0, 1.4, 0] : [x * 0.5, 0, z * 0.5], mat }));
    let o = 1;
    labels.push(live(() => V(X + W / 2 + 0.4, TOP + Hh + 0.3, 0), () => `${Math.round(100 * o)}% opaca`, 'board'));
    ups.push(s => { o = M.wallOpacity(M.clk(s, 'opacity')); mat.uniforms.uOpacity.value = o; });
  }

  // ---------- time: a vane that turns (kinetic), a block of ice that melts (ephemeral) ----------
  {
    const X = ST.time;
    const fl = asm('ice', root, { title: "Una obra efímera", sub: "un bloque de hielo: hecho para durar solo un tiempo" });
    slab(fl, 11, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El piso" });
    const kn = asm('vane', root, { title: "Una obra cinética", sub: `un aspa: una vuelta cada ${M.TIME.vane} s` });
    slab(kn, 2, 2.4, 2, [X - 2.8, 1.2, 0], { pal: 'base', name: "El pedestal" });
    const pv = rod(kn, { r: 0.04, pal: 'ink', name: "El pivote" }); setRod(pv, V(X - 2.8, 2.4, 0), V(X - 2.8, 4.5, 0));
    const vane = new THREE.Group(); vane.position.set(X - 2.8, 4.3, 0); kn.add(vane);
    for (let k = 0; k < 3; k++) {
      const arm = new THREE.Group(); arm.rotation.y = TAU * k / 3; vane.add(arm);
      slab(arm, 1.7, 0.08, 0.12, [0.85, 0, 0], { pal: 'dark', name: "Un brazo" });
      slab(arm, 0.06, 0.7, 0.8, [1.7, -0.1, 0], { pal: 'red', name: "Una pala" });
    }
    slab(fl, 2.4, 1.2, 2.4, [X + 2.8, 0.6, 0], { pal: 'base', name: "El pedestal" });
    slab(fl, 2.6, 0.08, 2.6, [X + 2.8, 1.24, 0], { name: "La charola" });
    const ice = block(fl, 'blue', "El hielo", { opacity: 0.8 });
    const pud = part(fl, cyl(1, 0.02, 48), { pal: 'blue', name: "Agua de deshielo", mat: shadeMat('blue', { opacity: 0.45 }) }); pud.userData.home = null;
    let left = 1;
    labels.push(mark('kinetic', () => V(X - 4.3, 5.4, 0), 'board'), mark('ephemeral', () => V(X + 1.6, 3.6, 0), 'board'),
      live(() => V(X + 4.3, 1.9, 1.2), () => `queda ${Math.round(100 * left)}%`, "vec blue"));
    ups.push(s => {
      const c = M.clk(s, 'time'); left = M.iceLeft(M.U(s, 'time'));
      vane.rotation.y = TAU * c / M.TIME.vane;
      const sx = left ** 0.25, sy = left / (sx * sx), e = 1.6;
      place(ice, X + 2.8 - e * sx / 2, X + 2.8 + e * sx / 2, 1.28, 1.28 + e * sy, -e * sx / 2, e * sx / 2);
      const r = 1.25 * Math.sqrt(1 - left) + 0.001; pud.scale.set(r, 1, r); pud.position.set(X + 2.8, 1.29, 0); pud.visible = r > 0.02;
    });
  }

  // ---------- summary: the fifteen elements as small works; each in turn steps up on a red plinth ----------
  {
    const X = ST.sampler, PH = 0.5;
    const el = asm('elements', root, { title: "Los quince elementos", sub: "EK 2.D.2, en el orden del CED" });
    const red = shadeMat('red'), base = shadeMat('base');
    const g0 = i => { const g = new THREE.Group(); el.add(g); g.userData.at = V(X + ((i % 5) - 2) * 3.3, PH, (Math.floor(i / 5) - 1) * 3.4); g.position.copy(g.userData.at); return g; };
    const P = M.ELEMENTS.map((e, i) => {
      const at = V(X + ((i % 5) - 2) * 3.3, 0, (Math.floor(i / 5) - 1) * 3.4);
      const pl = part(el, box(1.8, PH, 1.8, 0.04), { pal: 'base', name: `El pedestal: ${e}`, pos: [at.x, PH / 2, at.z] });
      return { pl, g: g0(i) };
    });
    const n = name => `Un elemento: ${name}`;
    const [pt, ln, sh, plane, layer, form, vol, mass, space, tex, col, val, opa, tra, tim] = P.map(p => p.g);
    dot(pt, { r: 0.18, pal: 'paper', name: n('point') }).position.set(0, 0.5, 0);
    part(ln, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-0.6, 0.05, 0.3), V(-0.2, 1.0, -0.2), V(0.3, 0.4, 0.2), V(0.6, 1.2, -0.3)]), 48, 0.05, 8), { name: n('line') });
    slab(sh, 1.1, 0.05, 1.1, [0, 0.03, 0], { name: n('shape') });
    slab(plane, 1.1, 1.1, 0.05, [0, 0.55, 0], { name: n('plane') });
    [1.1, 0.9, 0.7, 0.5].forEach((w, k) => slab(layer, w, 0.14, w, [0, 0.07 + 0.15 * k, 0], { name: n('layer') }));
    slab(form, 0.9, 0.9, 0.9, [0, 0.45, 0], { name: n('form') });
    frameRods(vol, [-0.45, 0.45], [0, 0.9], [-0.45, 0.45], { r: 0.025, pal: 'dark', name: n('volume') });
    slab(vol, 0.86, 0.86, 0.86, [0, 0.45, 0], { name: n('volume'), opacity: 0.35 });
    slab(mass, 1.2, 1.0, 1.2, [0, 0.5, 0], { pal: 'dark', name: n('mass') });
    part(space, new THREE.TorusGeometry(0.45, 0.17, 16, 40), { name: n("espacio ocupado/desocupado"), pos: [0, 0.62, 0] });
    slab(tex, 1.1, 0.3, 1.0, [0, 0.15, 0], { name: n('texture') });
    for (let k = 0; k < 4; k++) { const gg = cyl(0.13, 1.0, 16); gg.rotateX(Math.PI / 2); part(tex, gg, { name: n('texture'), pos: [-0.39 + 0.26 * k, 0.3, 0] }); }
    slab(col, 0.9, 0.9, 0.9, [0, 0.45, 0], { pal: 'blue', name: n('color') });
    ['paper', 'base', 'dark', 'ink'].forEach((pal, k) => slab(val, 0.26, 0.3 + 0.2 * k, 0.6, [-0.42 + 0.28 * k, (0.3 + 0.2 * k) / 2, 0], { pal, name: n('value') }));
    dot(opa, { r: 0.18, pal: 'dark', name: n('opacity') }).position.set(0, 0.5, -0.35);
    slab(opa, 1.0, 1.0, 0.08, [0, 0.5, 0.15], { name: n('opacity') });
    dot(tra, { r: 0.18, pal: 'dark', name: n('transparency') }).position.set(0, 0.5, -0.35);
    slab(tra, 1.0, 1.0, 0.08, [0, 0.5, 0.15], { pal: 'blue', name: n('transparency'), opacity: 0.3 });
    const spin = new THREE.Group(); tim.add(spin);
    const pr = rod(tim, { r: 0.03, pal: 'ink', name: n('time') }); setRod(pr, V(0, 0, 0), V(0, 1.0, 0));
    for (let k = 0; k < 3; k++) { const a = new THREE.Group(); a.rotation.y = TAU * k / 3; spin.add(a); slab(a, 0.7, 0.04, 0.06, [0.35, 0.9, 0], { pal: 'dark', name: n('time') }); slab(a, 0.04, 0.3, 0.3, [0.7, 0.85, 0], { name: n('time') }); }
    let k = 0;
    labels.push(...M.ELEMENTS.map((e, i) => mark(e.replace('/', '/<br>'), () => V(X + ((i % 5) - 2) * 3.3 + 0.9, 0, (Math.floor(i / 5) - 1) * 3.4 + 1.1), 'tick')),
      live(() => V(X - 2.4, 2.6, -4.4), () => `${k + 1} de ${M.ELEMENTS.length}: ${M.ELEMENTS[k]}`, 'board'));
    ups.push(s => {
      const c = M.clk(s, 'sampler'); k = M.sampleAt(s);
      const w = M.frac(c / M.SAMPLE_T), lift = smooth(0, 0.2, w) * (1 - smooth(0.8, 1, w));
      P.forEach(({ pl, g }, i) => { pl.material = i === k ? red : base; g.position.y = g.userData.at.y + (i === k ? 0.4 * lift : 0); });
      spin.rotation.y = TAU * c / 6;
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
