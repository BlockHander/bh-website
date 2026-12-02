// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// The first cells and the viruses as paper solids. Colour code: red is nucleic acid (RNA, DNA, genes: the information
// that is copied) and the oldest thing on a page; blue is what is new or added: water, a copied strand, a new variant.
// Membranes, capsids and rock are paper and grey.
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, dot, putAt } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, earth: 26, mu: 52, rna: 78, proto: 104, luca: 130, strom: 156, vstruct: 182, vdiv: 208, lytic: 234, lyso: 260, vorig: 286, drift: 312 };

const TAU = 2 * Math.PI;
const { frac, smooth } = M;
let seed = 777;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), UP = V(0, 1, 0), QI = new THREE.Quaternion(), QT = new THREE.Quaternion();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });

// many copies of one small solid: put(x, y, z, s, q) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 6 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, q = QI) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, q, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const fadeMat = (pal, op = 1) => { const m = shadeMat(pal, { opacity: 0.999 }); m.uniforms.uOpacity.value = op; return m; };
const loose = g => { g.traverse(o => { if (o.userData) o.userData.home = null; }); return g; };
const sc = (m, s) => m.scale.setScalar(Math.max(s, 1e-3));
function path(pts) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const T = L[L.length - 1];
  return (u, out = V()) => {
    const d = M.clamp01(u) * T; let i = 0;
    while (i < pts.length - 2 && L[i + 1] < d) i++;
    return out.copy(pts[i]).lerp(pts[i + 1], (d - L[i]) / (L[i + 1] - L[i] || 1));
  };
}
const tube = (parent, pts, r, pal, name, op = 1, tone = 'mid', closed = false) =>
  part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed), 96, r, 10, closed), { pal, tone, name, mat: op < 1 ? fadeMat(pal, op) : undefined });
function seg(parent, a, b, r, pal, name, tone = 'mid') {
  const d = V().subVectors(b, a), m = part(parent, cyl(r, d.length(), 10), { pal, tone, name });
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); m.userData.home = m.position.clone();
  return m;
}
// the distinct vertices of an icosphere: the capsomere positions of an icosahedral capsid
function icoVerts(detail) {
  const p = new THREE.IcosahedronGeometry(1, detail).attributes.position, seen = new Map();
  for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)).normalize(); seen.set(v.toArray().map(x => x.toFixed(3)).join(), v); }
  return [...seen.values()];
}
// a coil of nucleic acid packed in a ball of radius r
const coil = (r, turns = 5, n = 160) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), a = TAU * turns * t, b = Math.PI * t; return V(r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a)); });
// a phage: head on a tail; the tail tip is at the group's origin, the head up +y
function phage(parent, s = 1, name = "Fago") {
  const g = new THREE.Group(); parent.add(g);
  const h = part(g, new THREE.IcosahedronGeometry(0.32 * s, 0), { pal: 'paper', tone: 'hi', name: `${name} cabeza (cápside)`, pos: [0, 1.0 * s, 0] }); h.scale.y = 1.3;
  part(g, cyl(0.07 * s, 0.62 * s, 10), { pal: 'dark', tone: 'mid', name: `${name} cola`, pos: [0, 0.38 * s, 0] });
  part(g, cyl(0.16 * s, 0.05 * s, 6), { pal: 'dark', tone: 'hi', name: `${name} placa basal`, pos: [0, 0.06 * s, 0] });
  for (let k = 0; k < 6; k++) { const a = TAU * k / 6; seg(g, V(0.12 * s * Math.cos(a), 0.06 * s, 0.12 * s * Math.sin(a)), V(0.42 * s * Math.cos(a), -0.28 * s, 0.42 * s * Math.sin(a)), 0.018 * s, 'ink', `${name} fibra de la cola`); }
  return loose(g);
}
// a bacterium lying along x, translucent, with a group for its contents
function cellX(parent, r, len, name, op = 0.45) {
  const g = new THREE.Group(); parent.add(g);
  const m = part(g, new THREE.CapsuleGeometry(r, len, 10, 32), { pal: 'paper', tone: 'mid', name, mat: fadeMat('paper', op), rot: [0, 0, Math.PI / 2] });
  g.userData.mat = m.material;
  return loose(g);
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];

  // ---------- opener: a protocell with RNA inside grows and divides ----------
  {
    const X = ST.open, r0 = 1.6, r1 = r0 * M.GROW, C = V(X, 0, 0);
    const pg = asm('protocell', root, { title: "Una protocélula", sub: "una membrana autoensamblada alrededor de moléculas que se copian a sí mismas" });
    const shell = r => { const g = new THREE.Group(); pg.add(g); part(g, new THREE.SphereGeometry(r, 48, 28), { pal: 'paper', tone: 'mid', name: "Membrana (capa externa)", mat: fadeMat('paper', 0.35) }); part(g, new THREE.SphereGeometry(r * 0.94, 48, 28), { pal: 'base', tone: 'lo', name: "Membrana (capa interna)", mat: fadeMat('base', 0.3) }); return loose(g); };
    const parent = shell(r0), kids = [shell(r0), shell(r0)];
    const rg = asm('rna', root, { title: "ARN", sub: "información que se puede copiar y que puede catalizar reacciones" });
    const offs = [V(0.5, 0.4, 0.2), V(-0.1, -0.55, 0.3), V(0.45, -0.25, -0.4), V(-0.55, 0.35, 0.1), V(-0.35, -0.2, -0.45)];
    const strands = offs.map((o, k) => { const pts = Array.from({ length: 20 }, (_, i) => V(0.4 * (i / 19 - 0.5), 0.09 * Math.sin(i * 1.3 + k), 0.05 * Math.cos(i)));
      const m = tube(rg, pts, 0.035, 'red', "Cadena de ARN", 1, 'hi'); m.userData.home = null; m.rotation.z = k; return { m, o, side: k < 3 ? 1 : 0 }; });
    labels.push(mark('protocell', () => V(X - 1.2, r1 + 0.6, 0)), mark('RNA', () => V(X + 1.0, 0.95, 0.4)));
    ups.push(s => {
      const u = frac(s.c / M.OPEN.run), grow = smooth(0, 0.42, u), split = smooth(0.47, 0.7, u), home = smooth(0.74, 0.98, u), gone = smooth(0.72, 0.86, u);
      parent.position.copy(C); sc(parent, (1 + (M.GROW - 1) * grow) * (1 - smooth(0.44, 0.48, u)));
      const on = smooth(0.43, 0.47, u), cx = [X - 0.95 * r0 * split - 1.2 * home, X + 0.95 * r0 * split * (1 - home)];
      kids[0].position.set(cx[0], 0, 0); sc(kids[0], on * (1 - gone));
      kids[1].position.set(cx[1], 0, 0); sc(kids[1], on * (u < 0.999 ? 1 : 0));
      for (const t of strands) {
        const cxs = u < 0.45 ? X : cx[t.side], k = u < 0.45 ? (1 + (M.GROW - 1) * grow) : 1;
        let s1 = 1;
        if (t.side === 0) s1 = u < 0.72 ? 1 : (1 - gone) + smooth(0.86, 1, u);
        const cX = t.side === 0 && u > 0.86 ? cx[1] : cxs;
        t.m.position.set(cX + t.o.x * k, t.o.y * k, t.o.z * k); sc(t.m, s1);
      }
    });
  }

  // ---------- A2.1 the early Earth: 4.54 billion years squeezed into one day ----------
  {
    const X = ST.earth, C = V(X, 0, 0), R = 2.6;
    const dg = asm('dial', root, { title: "La historia de la Tierra en un solo día", sub: `${M.EARTH} mil millones de años, de medianoche a medianoche` });
    part(dg, new THREE.TorusGeometry(R, 0.06, 10, 96), { pal: 'ink', tone: 'mid', name: "Carátula del reloj", pos: C.toArray() });
    part(dg, cyl(R, 0.04, 96), { pal: 'board', tone: 'lo', name: "Carátula del reloj", pos: [X, 0, -0.1], rot: [Math.PI / 2, 0, 0] });
    const ang = h => Math.PI / 2 - TAU * h / 24, onDial = (h, r = R) => V(X + r * Math.cos(ang(h)), r * Math.sin(ang(h)), 0);
    for (let h = 0; h < 24; h++) { const a = onDial(h, R - 0.12), b = onDial(h, R - (h % 6 ? 0.3 : 0.5)); seg(dg, a, b, h % 6 ? 0.02 : 0.04, 'ink', "Marca de la hora", 'lo'); }
    const eg = asm('events', root, { title: "Eventos", sub: "cada uno en su momento del reloj" });
    const lg = asm('life', root, { title: "Las primeras señales de vida", sub: "dentro del primer cuarto del día" });
    M.EVENTS.forEach(([n, t], k) => part(k === 2 || k === 3 ? lg : eg, new THREE.SphereGeometry(k === 2 || k === 3 ? 0.17 : 0.13, 16, 12), { pal: k === 2 || k === 3 ? 'red' : 'ink', tone: 'hi', name: `${n}: ${M.hhmm(M.clockOf(t))}`, pos: onDial(M.clockOf(t)).toArray() }));
    const hg = asm('hand', root, { title: "Ahora", sub: "la manecilla recorre desde la formación de la Tierra hasta hoy" });
    const hand = part(hg, cyl(0.045, R - 0.4, 10), { pal: 'blue', tone: 'hi', name: "Manecilla del reloj" }); hand.userData.home = null;
    part(hg, new THREE.SphereGeometry(0.13, 14, 10), { pal: 'blue', tone: 'hi', name: "Pivote", pos: C.toArray() });
    labels.push(mark("medianoche: se forma la Tierra", () => onDial(0, R + 0.45)), mark('06:00', () => onDial(6, R + 0.55)), mark('12:00', () => onDial(12, R + 0.45)), mark('18:00', () => onDial(18, R + 0.6)),
      mark(`primera vida ~${M.hhmm(M.clockOf(3.7))}`, () => onDial(M.clockOf(3.7), R + 1.2).add(V(0.4, 0.15, 0))), mark(`oxygen ${M.hhmm(M.clockOf(2.4))}`, () => onDial(M.clockOf(2.4), R + 0.85).add(V(0.3, 0, 0))),
      mark(`eukaryotes ${M.hhmm(M.clockOf(1.8))}`, () => onDial(M.clockOf(1.8), R + 1.0)), mark(`animals ${M.hhmm(M.clockOf(0.6))}`, () => onDial(M.clockOf(0.6), R + 0.95).add(V(-0.3, 0, 0))));
    ups.push(s => { const h = M.clockOf(M.ageAt(s.c)), a = ang(h); hand.position.set(X + (R - 0.4) / 2 * Math.cos(a), (R - 0.4) / 2 * Math.sin(a), 0.08); hand.rotation.set(0, 0, a - Math.PI / 2); });
  }

  // ---------- A2.1 Miller and Urey: water boils, gases pass sparks, products collect ----------
  {
    const X = ST.mu, BF = V(X - 2.6, -1.4, 0), GF = V(X + 0.4, 1.5, 0);
    const bg = asm('boil', root, { title: "Agua en ebullición", sub: "el \"océano\", calentado para producir vapor" });
    part(bg, new THREE.SphereGeometry(0.95, 36, 22), { pal: 'paper', tone: 'mid', name: "Matraz", mat: fadeMat('paper', 0.35), pos: BF.toArray() });
    part(bg, new THREE.SphereGeometry(0.9, 36, 22, 0, TAU, Math.PI / 2, Math.PI / 2), { pal: 'blue', tone: 'mid', name: "Agua", mat: fadeMat('blue', 0.55), pos: BF.toArray() });
    part(bg, cyl(0.6, 0.35, 24), { pal: 'dark', tone: 'mid', name: "Calentador", pos: [BF.x, BF.y - 1.2, 0] });
    const gg = asm('sparkflask', root, { title: "La \"atmósfera\"", sub: M.MU.gases.join(', ') + "; sin oxígeno" });
    part(gg, new THREE.SphereGeometry(1.15, 36, 22), { pal: 'paper', tone: 'mid', name: "Matraz de gases", mat: fadeMat('paper', 0.35), pos: GF.toArray() });
    seg(gg, V(GF.x - 0.6, GF.y + 1.4, 0), V(GF.x - 0.15, GF.y, 0), 0.04, 'ink', "Electrodo"); seg(gg, V(GF.x + 0.6, GF.y + 1.4, 0), V(GF.x + 0.15, GF.y, 0), 0.04, 'ink', "Electrodo");
    const sp = asm('spark', root, { title: "Sparks", sub: "en lugar de los relámpagos: energía para impulsar las reacciones" });
    const spark = tube(sp, [V(GF.x - 0.15, GF.y, 0), V(GF.x - 0.05, GF.y + 0.08, 0), V(GF.x + 0.03, GF.y - 0.07, 0), V(GF.x + 0.15, GF.y, 0)], 0.03, 'red', "Chispa", 1, 'hi'); spark.userData.home = null;
    const loop = [V(BF.x, BF.y + 0.9, 0), V(BF.x, GF.y, 0), V(GF.x - 1.15, GF.y, 0), V(GF.x + 0.9, GF.y - 0.75, 0), V(X + 1.9, 0.2, 0), V(X + 1.9, -1.8, 0), V(X + 1.6, -2.4, 0), V(X + 0.4, -2.2, 0), V(BF.x + 0.9, BF.y - 0.2, 0)];
    const tg = asm('tubes', root, { title: "Tubo de vidrio", sub: "un circuito cerrado: nada entra ni sale" });
    tube(tg, [loop[0], loop[1], V(BF.x + 0.3, GF.y + 0.1, 0), loop[2]], 0.08, 'paper', "Tubo de vidrio", 0.5);
    tube(tg, [loop[3], V(X + 1.7, 0.6, 0), loop[4], loop[5]], 0.08, 'paper', "Tubo de vidrio", 0.5);
    tube(tg, [loop[6], loop[7], loop[8]], 0.08, 'paper', "Tubo de vidrio", 0.5);
    const cg = asm('condenser', root, { title: "Condensador", sub: "el agua fría enfría el vapor hasta hacerlo llover" });
    part(cg, cyl(0.3, 1.9, 24), { pal: 'blue', tone: 'lo', name: "Condensador (camisa de agua fría)", mat: fadeMat('blue', 0.3), pos: [X + 1.9, -0.75, 0] });
    const pr = asm('trap', root, { title: "Productos", sub: "aquí se acumulan aminoácidos y otras moléculas orgánicas" });
    part(pr, new THREE.SphereGeometry(0.42, 24, 16), { pal: 'paper', tone: 'mid', name: "Trampa", mat: fadeMat('paper', 0.4), pos: [X + 1.6, -2.4, 0] });
    const prod = swarm(pr, new THREE.SphereGeometry(0.06, 8, 6), 24, { pal: 'red', tone: 'hi', name: "Moléculas orgánicas", o: [X + 1.6, -2.4, 0], r: 1 });
    const pth = path(loop), fg = asm('flow', root, { title: "Circulación", sub: "el vapor sube, pasa junto a las chispas, se condensa y regresa" });
    const gas = swarm(fg, new THREE.SphereGeometry(0.07, 8, 6), 18, { pal: 'blue', tone: 'hi', name: "Vapor de agua y gases", o: [X, 0, 0] });
    const org = swarm(fg, new THREE.SphereGeometry(0.07, 8, 6), 18, { pal: 'red', tone: 'hi', name: "Nuevas moléculas orgánicas", o: [X, 0, 0] });
    let L = 0; const Ls = [0]; for (let i = 1; i < loop.length; i++) { L += loop[i].distanceTo(loop[i - 1]); Ls.push(L); }
    const atSpark = Ls[3] / L;
    const pp = Array.from({ length: 24 }, () => V((rand() - 0.5) * 0.5, -0.15 - rand() * 0.18, (rand() - 0.5) * 0.5));
    labels.push(mark("agua (océano)", () => BF.clone().add(V(-1.6, -0.3, 0))), mark('heat', () => V(BF.x + 1.0, BF.y - 1.25, 0)), mark("gases (atmósfera)", () => GF.clone().add(V(0, 1.75, 0))),
      mark("chispas (relámpagos)", () => GF.clone().add(V(1.95, 0.3, 0))), mark('condenser', () => V(X + 2.9, -0.6, 0)), mark('products', () => V(X + 2.5, -2.8, 0)));
    ups.push(s => {
      const u = frac(s.c / M.MU.run), fl = frac(s.c * M.MU.spark);
      spark.visible = fl < 0.35; spark.rotation.x = fl * 6;
      gas.begin(); org.begin();
      for (let k = 0; k < 18; k++) { const w = frac(s.c / 4 + k / 18); pth(w, T1); (w < atSpark ? gas : org).put(T1.x, T1.y, T1.z, ends(w, 0.03)); }
      gas.end(); org.end();
      const n = Math.floor(24 * smooth(0.02, 0.9, u) * (1 - smooth(0.95, 1, u)) + 1e-9);
      prod.begin(); for (let i = 0; i < n; i++) prod.put(X + 1.6 + pp[i].x, -2.4 + pp[i].y, pp[i].z); prod.end();
    });
  }

  // ---------- A2.1 the RNA world: a template strand is copied ----------
  {
    const X = ST.rna, n = M.RNA.seq.length, dx = 0.55, x0 = X - (n - 1) * dx / 2, y0 = -0.9, H = 0.9;
    const pur = b => b === 'A' || b === 'G', len = b => (pur(b) ? 0.52 : 0.38);
    const tg = asm('template', root, { title: "Cadena molde", sub: "ARN: una secuencia de cuatro bases sobre un esqueleto de azúcar y fosfato" });
    seg(tg, V(x0 - 0.3, y0, 0), V(x0 + (n - 1) * dx + 0.3, y0, 0), 0.06, 'ink', "Esqueleto");
    [...M.RNA.seq].forEach((b, i) => part(tg, box(0.2, len(b), 0.16), { pal: 'red', tone: pur(b) ? 'hi' : 'mid', name: `Base ${b}`, pos: [x0 + i * dx, y0 + len(b) / 2, 0] }));
    const ng = asm('newstrand', root, { title: "La copia", sub: "cada base se aparea con su pareja: A con U, G con C" });
    const nts = [...M.COPY].map((b, i) => {
      const g = new THREE.Group(); ng.add(g);
      part(g, box(0.2, len(b), 0.16), { pal: 'blue', tone: pur(b) ? 'hi' : 'mid', name: `Base ${b}`, pos: [0, -len(b) / 2, 0] });
      part(g, new THREE.SphereGeometry(0.07, 10, 8), { pal: 'ink', tone: 'mid', name: "Azúcar-fosfato", pos: [0, 0.02, 0] });
      const dock = V(x0 + i * dx, y0 + H, 0), from = V(x0 + i * dx + 1.5 * Math.sin(i * 2.1), y0 + H + 2.3 + 0.4 * Math.cos(i), 0.6 * Math.sin(i));
      return { g: loose(g), dock, from };
    });
    const bb = part(ng, cyl(0.06, 1, 10), { pal: 'ink', tone: 'mid', name: "Esqueleto nuevo", rot: [0, 0, Math.PI / 2] }); bb.userData.home = null;
    const rz = asm('ribozyme', root, { title: "Una ribozima", sub: "un ARN que cataliza: aquí, la copia" });
    const rzg = new THREE.Group(); rz.add(rzg);
    tube(rzg, [V(-0.35, -0.2, 0.4), V(-0.4, 0.4, 0.45), V(0, 0.7, 0.5), V(0.4, 0.4, 0.45), V(0.3, -0.1, 0.4), V(0, 0.2, 0.55), V(-0.2, 0, 0.5)], 0.07, 'dark', "Ribozima (ARN plegado)", 1, 'hi'); loose(rzg);
    let k0 = 0;
    labels.push(...[...M.RNA.seq].map((b, i) => mark(b, () => V(x0 + i * dx, y0 - 0.35, 0), 'tick')),
      ...[...M.COPY].map((b, i) => mark(b, () => (i < k0 ? V(x0 + i * dx, y0 + H + 0.35, 0) : null), 'tick')),
      mark('template', () => V(x0 - 0.9, y0 + 0.2, 0)), mark('copy', () => (k0 > 0 ? V(x0 - 0.75, y0 + H, 0) : null)), mark('ribozyme', () => rzg.position.clone().add(V(0, 1.15, 0))));
    ups.push(s => {
      const u = frac(s.c / M.RNA.run), slot = u * (n + 4), fade = 1 - smooth(n + 2.6, n + 3.4, slot);
      k0 = M.copied(s.c);
      nts.forEach((t, i) => { const w = smooth(i - 0.9, i, slot); t.g.position.copy(t.from).lerp(t.dock, w); t.g.rotation.z = (1 - w) * 2 * Math.sin(i); sc(t.g, smooth(i - 1.6, i - 1.2, slot) * fade); });
      const k = Math.min(slot, n), wbb = Math.max((k - 1) * dx, 0);
      bb.visible = wbb > 0.01 && fade > 0.01; bb.scale.set(1, wbb + 1e-3, 1); bb.position.set(x0 + wbb / 2, y0 + H + 0.02, 0);
      rzg.position.set(x0 + Math.min(slot, n - 0.2) * dx, y0 + H + 0.15, 0); sc(rzg, smooth(0, 0.6, slot) * fade + smooth(n + 3.6, n + 4, slot));
    });
  }

  // ---------- A2.1 protocells: a micelle and a vesicle of fatty acids, in cross-section ----------
  {
    const X = ST.proto, MC = V(X - 3.6, 0.2, 0), VC = V(X + 1.0, 0, 0), R = 1.9, D = 0.42;
    const head = new THREE.SphereGeometry(0.09, 10, 8), tail = cyl(0.025, 0.3, 6);
    const qOut = (a, out) => QT.setFromUnitVectors(UP, V(Math.cos(a), Math.sin(a), 0).multiplyScalar(out ? 1 : -1)).clone();
    const mi = asm('micelle', root, { title: "Una micela", sub: "una bola de ácidos grasos: cabezas hacia afuera, colas hacia adentro" });
    const mh = swarm(mi, head, 20, { pal: 'red', tone: 'hi', name: "Cabeza hidrofílica", o: MC.toArray(), r: 2 }), mt = swarm(mi, tail, 20, { pal: 'ink', tone: 'mid', name: "Cola hidrofóbica", o: MC.toArray(), r: 2 });
    mh.begin(); mt.begin(); for (let k = 0; k < 20; k++) { const a = TAU * k / 20; mh.put(MC.x + 0.62 * Math.cos(a), MC.y + 0.62 * Math.sin(a), 0); mt.put(MC.x + 0.38 * Math.cos(a), MC.y + 0.38 * Math.sin(a), 0, 1, qOut(a, true)); } mh.end(); mt.end();
    const bl = asm('bilayer', root, { title: "Una vesícula", sub: "una bicapa: dos capas, con las colas enfrentadas" });
    const N = 44, vh = swarm(bl, head, 2 * N, { pal: 'red', tone: 'hi', name: "Cabeza hidrofílica", o: VC.toArray(), r: 3 }), vt = swarm(bl, tail, 2 * N, { pal: 'ink', tone: 'mid', name: "Cola hidrofóbica", o: VC.toArray(), r: 3 });
    const ff = asm('freefa', root, { title: "Ácidos grasos libres", sub: "entran y salen de la membrana todo el tiempo" });
    const fh = swarm(ff, head, 4, { pal: 'red', tone: 'hi', name: "Ácido graso libre", o: VC.toArray(), r: 5 }), ft = swarm(ff, tail, 4, { pal: 'ink', tone: 'mid', name: "Ácido graso libre", o: VC.toArray(), r: 5 });
    const ig = asm('inside', root, { title: "Interior", sub: "el ARN se mantiene junto; los nucleótidos pequeños pueden entrar" });
    const strand = tube(ig, Array.from({ length: 16 }, (_, i) => V(VC.x - 0.6 + 1.2 * i / 15, 0.12 * Math.sin(i * 1.1), 0.05)), 0.04, 'red', 'RNA', 1, 'hi'); strand.userData.home = null;
    const nuc = swarm(ig, new THREE.SphereGeometry(0.07, 8, 6), 6, { pal: 'blue', tone: 'hi', name: "Nucleótido", o: VC.toArray(), r: 4 });
    const slots = [0.3, 1.9, 3.5, 5.0];                                     // where the free ones enter or leave the outer layer
    labels.push(mark('micelle', () => MC.clone().add(V(0, 1.2, 0))), mark('vesicle', () => VC.clone().add(V(-1.3, R + 0.75, 0))), mark("cabezas (hidrofílicas)", () => VC.clone().add(V(2.2, 1.4, 0))),
      mark("colas (hidrofóbicas)", () => VC.clone().add(V(1.35, -1.05, 0))), mark('RNA', () => VC.clone().add(V(0, 0.45, 0))), mark('water', () => V(X - 1.3, -2.2, 0)));
    ups.push(s => {
      const u = frac(s.c / M.PROTO.run);
      vh.begin(); vt.begin(); fh.begin(); ft.begin(); nuc.begin();
      for (let k = 0; k < N; k++) {
        const a = TAU * k / N + 0.02 * Math.sin(TAU * (u + k / 7));
        let ro = R + D / 2 + 0.12, s1 = 1;
        const j = slots.findIndex(sl => Math.abs(((a - sl + Math.PI) % TAU + TAU) % TAU - Math.PI) < 0.08);
        if (j >= 0) { const w = frac(u + j / 4), out = j % 2 ? smooth(0.15, 0.45, w) * (1 - smooth(0.55, 0.85, w)) : 0; ro += 1.4 * out; s1 = 1; }
        vh.put(VC.x + ro * Math.cos(a), VC.y + ro * Math.sin(a), 0, s1); vt.put(VC.x + (ro - 0.24) * Math.cos(a), VC.y + (ro - 0.24) * Math.sin(a), 0, s1, qOut(a, true));
        const ri = R - D / 2 - 0.12;
        vh.put(VC.x + ri * Math.cos(a), VC.y + ri * Math.sin(a), 0); vt.put(VC.x + (ri + 0.24) * Math.cos(a), VC.y + (ri + 0.24) * Math.sin(a), 0, 1, qOut(a, false));
      }
      for (let i = 0; i < 4; i++) { const w = frac(u * 2 + i / 4), a = TAU * (0.1 + i * 0.23), r = R + 2.6 - 2.2 * w * (1 - w) * 4 * 0.5; fh.put(VC.x + r * Math.cos(a + w), VC.y + r * Math.sin(a + w), 0.3, ends(w, 0.2)); ft.put(VC.x + (r + 0.24) * Math.cos(a + w), VC.y + (r + 0.24) * Math.sin(a + w), 0.3, ends(w, 0.2), qOut(a + w, false)); }
      for (let i = 0; i < 6; i++) { const w = frac(u * 2 + i / 6), a = TAU * i / 6 + 0.5, r = R + 1.3 - 2.4 * w; nuc.put(VC.x + r * Math.cos(a), VC.y + r * Math.sin(a), 0.15, ends(w, 0.15)); }
      vh.end(); vt.end(); fh.end(); ft.end(); nuc.end();
      strand.rotation.z = 0.3 * Math.sin(TAU * u);
    });
  }

  // ---------- A2.1 LUCA: the tree of life grows from one ancestor ----------
  {
    const X = ST.luca, root0 = V(X, -2.7, 0), fork = V(X, -1.5, 0), af = V(X + 1.3, -0.1, 0);
    const lg = asm('luca', root, { title: "LUCA", sub: "el último ancestro común universal de toda la vida actual" });
    part(lg, new THREE.SphereGeometry(0.22, 18, 12), { pal: 'red', tone: 'hi', name: "LUCA", pos: root0.toArray() });
    const lines = [];
    const branch = (g, pts, name, t0, t1, r = 0.07) => { const n = 30, geo = liveTube(n, r, 6), m = part(g, geo, { pal: 'ink', tone: 'mid', name }); m.frustumCulled = false; m.userData.home = null; lines.push({ m, geo, p: path(pts), n, t0, t1, pts: Array.from({ length: n + 1 }, () => V()) }); };
    branch(lg, [root0, fork], "Tallo", 0.0, 0.12, 0.09);
    const bg = asm('bacteria', root, { title: "Bacterias", sub: "uno de los dos dominios de procariontes" });
    branch(bg, [fork, V(X - 1.4, -0.2, 0), V(X - 2.6, 1.9, 0)], "Bacterias", 0.12, 0.45);
    [[-2.6, 1.9, -3.3, 2.6], [-2.6, 1.9, -2.5, 2.7], [-1.9, 0.6, -1.4, 1.6]].forEach(([a, b, c, d], k) => branch(bg, [V(X + a, b, 0), V(X + c, d, 0)], "Bacterias", 0.45 + 0.04 * k, 0.6));
    const ag = asm('archaea', root, { title: "Arqueas", sub: "procariontes; los eucariontes se ramifican a partir de ellos" });
    branch(ag, [fork, af, V(X + 0.8, 2.0, 0)], "Arqueas", 0.12, 0.45);
    [[0.8, 2.0, 0.4, 2.7], [0.8, 2.0, 1.1, 2.7]].forEach(([a, b, c, d], k) => branch(ag, [V(X + a, b, 0), V(X + c, d, 0)], "Arqueas", 0.45 + 0.04 * k, 0.6));
    const eg = asm('eukarya', root, { title: "Eucariontes", sub: "células con núcleo: protistas, hongos, plantas, animales" });
    branch(eg, [V(X + 1.05, 0.7, 0), V(X + 2.0, 1.2, 0), V(X + 2.9, 2.0, 0)], "Eucariontes", 0.35, 0.6);
    [[2.9, 2.0, 2.5, 2.7], [2.9, 2.0, 3.3, 2.7], [2.0, 1.2, 1.9, 2.0]].forEach(([a, b, c, d], k) => branch(eg, [V(X + a, b, 0), V(X + c, d, 0)], "Eucariontes", 0.6 + 0.04 * k, 0.75));
    labels.push(mark('LUCA', () => root0.clone().add(V(0.8, -0.1, 0))), mark("Bacterias", () => V(X - 2.9, 3.1, 0)), mark("Arqueas", () => V(X + 0.75, 3.1, 0)), mark("Eucariontes", () => V(X + 2.9, 3.1, 0)),
      mark('now', () => V(X + 4.2, 2.7, 0)), mark("hace ~4 mil millones de años", () => V(X + 2.3, -2.7, 0)));
    ups.push(s => {
      const u = frac(s.c / M.TREE.run), fade = 1 - smooth(0.9, 0.99, u);
      for (const L of lines) {
        const g = smooth(L.t0, L.t1, u) * fade; L.m.visible = g > 0.01; if (!L.m.visible) continue;
        for (let i = 0; i <= L.n; i++) L.p(g * i / L.n, L.pts[i]); L.geo.update(L.pts);
      }
    });
  }

  // ---------- A2.1 evidence: a stromatolite grows layer by layer ----------
  {
    const X = ST.strom, top = 0.9, h = 0.32, L = M.STROM.layers;
    const rk = asm('rock', root, { title: "Roca y sedimento", sub: "capas más antiguas, ahora convertidas en piedra" });
    part(rk, box(9, 2.4, 3), { pal: 'base', tone: 'lo', name: "Sedimento", pos: [X, top - L * h - 1.15 + 0.15, 0] });
    const lg = asm('layers', root, { title: "Capas", sub: "cada una atrapó sedimento y luego se convirtió en piedra" });
    const geo = new THREE.SphereGeometry(2.4, 40, 10, 0, TAU, 0, Math.PI * 0.42);
    const lay = Array.from({ length: L + 1 }, (_, k) => { const ms = ['base', 'dark'].map(p => { const m = part(lg, geo, { pal: p, tone: 'mid', name: "Capa de sedimento atrapado" }); m.userData.home = null; return m; }); return ms; });
    const mt = asm('mat', root, { title: "Tapete microbiano", sub: "cianobacterias: hacen fotosíntesis y atrapan y aglutinan sedimento" });
    const mat = part(mt, geo, { pal: 'red', tone: 'mid', name: "Tapete de cianobacterias" }); mat.userData.home = null;
    const sd = asm('sediment', root, { title: "Sedimento", sub: "granos que se depositan sobre el tapete pegajoso" });
    const grains = swarm(sd, new THREE.SphereGeometry(0.05, 6, 5), 30, { pal: 'dark', tone: 'hi', name: "Grano de sedimento", o: [X, top, 0] });
    const gx = Array.from({ length: 30 }, () => [(rand() - 0.5) * 3.6, (rand() - 0.5) * 1.6, rand()]);
    const dome = (m, y, s = 1) => { m.position.set(X, y - 2.4 * 0.35, 0); m.scale.set(1, 0.35 * s, 0.6); };
    labels.push(mark("tapete de cianobacterias", () => V(X + 2.4, top + 0.75, 0)), mark('layers', () => V(X - 3.4, top - 1.2, 0)), mark('sediment', () => V(X - 2.4, top + 1.7, 0)), mark('rock', () => V(X + 3.6, top - L * h - 0.4, 0)));
    ups.push(s => {
      const u = frac(s.c / M.STROM.run), n = Math.floor(s.c / M.STROM.run);
      lay.forEach((pair, k) => { const y = top - (k + u) * h, on = k === 0 ? smooth(0, 0.3, u) : 1; const p = (k + n) % 2; pair.forEach((m, j) => { m.visible = j === p; dome(m, y, on); }); });
      dome(mat, top + 0.06);
      grains.begin(); for (const [x, z, o] of gx) { const w = frac(u * 2 + o); grains.put(X + x * (1 - 0.3 * w), top + 1.7 - 1.65 * w + 0.4 * (1 - Math.abs(x) / 2) * 0, z * 0.6, ends(w, 0.1)); } grains.end();
    });
  }

  // ---------- A2.3 virus structure: a naked capsid and an enveloped virus, cut away ----------
  {
    const X = ST.vstruct, A = V(X - 2.4, 0.2, 0), B = V(X + 2.3, 0.2, 0), vs = icoVerts(2);
    const cg = asm('capsid', root, { title: "Cápside", sub: "una cubierta de proteína formada por muchos capsómeros idénticos" });
    const capA = new THREE.Group(), capB = new THREE.Group(); cg.add(capA, capB);
    for (const v of vs) { if (v.z > 0.25) continue; part(capA, new THREE.SphereGeometry(0.17, 10, 8), { pal: 'paper', tone: 'hi', name: "Capsómero", pos: v.clone().multiplyScalar(1.3).toArray() }); if (v.z < 0.35) part(capB, new THREE.SphereGeometry(0.1, 8, 6), { pal: 'paper', tone: 'hi', name: "Capsómero", pos: v.clone().multiplyScalar(0.95).toArray() }); }
    capA.position.copy(A); capB.position.copy(B); loose(capA); loose(capB);
    const gg = asm('genome', root, { title: "Genoma", sub: "ADN o ARN: unos pocos genes, hasta unos cientos" });
    const gA = tube(gg, coil(0.85, 6), 0.045, 'red', "Ácido nucleico (ADN o ARN)", 1, 'hi'), gB = tube(gg, coil(0.6, 5), 0.04, 'red', "Ácido nucleico (ADN o ARN)", 1, 'hi');
    gA.position.copy(A); gB.position.copy(B); gA.userData.home = null; gB.userData.home = null;
    const eg = asm('envelope', root, { title: "Envolvente", sub: "un fragmento de la membrana de la célula huésped, tomado al salir el virus" });
    const env = part(eg, new THREE.SphereGeometry(1.55, 48, 28, 0, TAU, 0, Math.PI), { pal: 'base', tone: 'mid', name: "Envoltura (bicapa de lípidos)", mat: fadeMat('base', 0.4), pos: B.toArray() });
    const kg = asm('spikes', root, { title: "Proteínas de espiga", sub: "glicoproteínas que se unen a las células huésped: los antígenos" });
    const spikes = new THREE.Group(); kg.add(spikes); spikes.position.copy(B);
    for (const v of icoVerts(1)) { if (v.z > 0.4) continue; seg(spikes, v.clone().multiplyScalar(1.5), v.clone().multiplyScalar(1.9), 0.04, 'blue', "Proteína de espiga", 'hi'); part(spikes, new THREE.SphereGeometry(0.09, 8, 6), { pal: 'blue', tone: 'hi', name: "Proteína de espiga", pos: v.clone().multiplyScalar(1.95).toArray() }); }
    loose(spikes);
    const sb = asm('scalebar', root, { title: "Balanza", sub: "la mayoría de los virus miden de 20 a 300 nm" });
    seg(sb, V(X - 3.5, -2.3, 0), V(X - 1.3, -2.3, 0), 0.03, 'ink', "Barra de escala: 100 nm");
    labels.push(mark('capsid', () => A.clone().add(V(-1.4, 1.5, 0))), mark("ADN o ARN", () => A.clone().add(V(0.3, -1.75, 0))), mark('envelope', () => B.clone().add(V(-1.6, -1.6, 0))),
      mark("proteínas de espiga", () => B.clone().add(V(1.2, 2.1, 0))), mark("100 nm", () => V(X - 2.4, -2.65, 0)), mark("sin envoltura", () => A.clone().add(V(0, 2.0, 0))), mark('enveloped', () => B.clone().add(V(0, 2.6, 0))));
    ups.push(s => { const a = 0.35 * Math.sin(TAU * s.c / M.VIR.run); for (const o of [capA, gA]) o.rotation.y = a; for (const o of [capB, gB, env, spikes]) o.rotation.y = -a; });
  }

  // ---------- A2.3 diversity: a helical rod, an icosahedron with fibers, a phage ----------
  {
    const X = ST.vdiv;
    const tm = asm('tmv', root, { title: "Virus del mosaico del tabaco", sub: "una varilla helicoidal de capsómeros alrededor de ARN monocatenario" });
    const tg = new THREE.Group(); tm.add(tg); tg.position.set(X - 3.4, 0, 0);
    for (let i = 0; i < 150; i++) { const a = TAU * i / 16, y = -1.8 + 3.6 * i / 150; part(tg, box(0.12, 0.1, 0.24), { pal: 'paper', tone: 'hi', name: "Capsómero", pos: [0.32 * Math.cos(a), y, 0.32 * Math.sin(a)], rot: [0, -a, 0] }); }
    tube(tg, Array.from({ length: 200 }, (_, i) => { const a = TAU * i / 16 * 0.75, y = -1.8 + 3.6 * i / 199; return V(0.18 * Math.cos(a), y, 0.18 * Math.sin(a)); }), 0.03, 'red', "ARN (monocatenario)", 1, 'hi');
    loose(tg);
    const ad = asm('adeno', root, { title: "Adenovirus", sub: "una cápside icosaédrica con fibras; ADN bicatenario" });
    const agp = new THREE.Group(); ad.add(agp); agp.position.set(X, 0, 0);
    part(agp, new THREE.IcosahedronGeometry(0.95, 0), { pal: 'paper', tone: 'mid', name: "Cápside icosaédrica" });
    const ico = new THREE.IcosahedronGeometry(1, 0).attributes.position, seen = new Set();
    for (let i = 0; i < ico.count; i++) { const v = V(ico.getX(i), ico.getY(i), ico.getZ(i)).normalize(), key = v.toArray().map(x => x.toFixed(2)).join(); if (seen.has(key)) continue; seen.add(key); seg(agp, v.clone().multiplyScalar(0.95), v.clone().multiplyScalar(1.55), 0.025, 'ink', "Fibra"); part(agp, new THREE.SphereGeometry(0.08, 8, 6), { pal: 'ink', tone: 'hi', name: "Botón de la fibra", pos: v.clone().multiplyScalar(1.6).toArray() }); }
    loose(agp);
    const tf = asm('t4', root, { title: "fago T4", sub: "una cabeza y una cola: infecta a E. coli" });
    const ph = phage(tf, 2.2, 'T4'); ph.position.set(X + 3.4, -1.3, 0);
    labels.push(mark("helicoidal (VMT)", () => V(X - 3.4, 2.4, 0)), mark("icosaédrico (adenovirus)", () => V(X, 2.1, 0)), mark("cabeza y cola (fago T4)", () => V(X + 3.4, 2.4, 0)),
      mark('RNA', () => V(X - 2.6, -2.1, 0)), mark('fibers', () => V(X + 1.5, -1.3, 0)));
    ups.push(s => { const a = TAU * frac(s.c / M.VIR.run); tg.rotation.y = a; agp.rotation.y = -a; agp.rotation.x = 0.2; ph.rotation.y = a; });
  }

  // ---------- A2.3 the lytic cycle ----------
  {
    const X = ST.lytic, C = V(X, -0.4, 0), CR = 1.2, CL = 2.6;
    const hg = asm('host', root, { title: "Bacteria huésped", sub: "su propia maquinaria se dedica a fabricar fagos" });
    const cell = cellX(hg, CR, CL, "Bacteria"); cell.position.copy(C);
    const chrom = tube(hg, Array.from({ length: 40 }, (_, i) => V(1.2 * Math.sin(i * 0.9) * (i / 40), -0.3 + 0.35 * Math.cos(i * 1.3), 0.25 * Math.sin(i * 0.7))), 0.035, 'ink', "Cromosoma del huésped (degradado)"); chrom.position.copy(C); chrom.userData.home = null;
    const pg = asm('phage', root, { title: "El fago", sub: "inyecta su ADN; su cubierta vacía se queda afuera" });
    const ph = phage(pg, 1.0); const P0 = V(C.x + 0.2, C.y + CR + 2.4, 0), P1 = V(C.x + 0.2, C.y + CR + 0.25, 0);
    const dg = asm('phagedna', root, { title: "ADN del fago", sub: "copiado muchas veces por la célula huésped" });
    const n = 24, geo = liveTube(n, 0.04, 6), inj = part(dg, geo, { pal: 'red', tone: 'hi', name: "ADN del fago" }); inj.frustumCulled = false; inj.userData.home = null;
    const pts = Array.from({ length: n + 1 }, () => V()), injP = path([P1.clone().add(V(0, -0.05, 0)), V(C.x + 0.2, C.y + 0.4, 0.1), V(C.x - 0.4, C.y + 0.1, 0.1), V(C.x - 0.1, C.y - 0.3, 0.1)]);
    const copies = swarm(dg, new THREE.TorusGeometry(0.14, 0.035, 6, 16), M.LYTIC.shown, { pal: 'red', tone: 'hi', name: "Copias del ADN del fago", o: C.toArray() });
    const ng = asm('newphages', root, { title: "Nuevos fagos", sub: `salen unos ${M.LYTIC.burst} de cada célula` });
    const kids = Array.from({ length: M.LYTIC.shown }, (_, k) => { const g = phage(ng, 0.5, "Nuevo fago"); const a = TAU * k / M.LYTIC.shown; return { g, home: V(C.x + (k % 4 - 1.5) * 0.65, C.y + (k < 4 ? 0.35 : -0.45), 0.2), out: V(C.x + 3.4 * Math.cos(a), C.y + 2.4 * Math.sin(a), 0.6), a }; });
    labels.push(mark('bacterium', () => C.clone().add(V(-2.2, -1.5, 0))), mark('phage', () => P0.clone().add(V(-0.9, 0.6, 0))), mark("ADN del fago", () => C.clone().add(V(1.2, 0.85, 0.4))), mark("nuevos fagos", () => C.clone().add(V(2.0, -1.55, 0))));
    ups.push(s => {
      const u = frac(s.c / M.LYTIC.run), lyse = smooth(0.78, 0.86, u), back = smooth(0.94, 1, u);
      ph.position.copy(P0).lerp(P1, smooth(0.02, 0.15, u)); ph.position.x += 1.5 * smooth(0.8, 0.92, u); sc(ph, smooth(0, 0.04, u) * (1 - smooth(0.8, 0.9, u)) + back * 0);
      cell.userData.mat.uniforms.uOpacity.value = 0.45 * (1 - lyse) + 0.45 * back; sc(cell, 1 + 0.15 * lyse * (1 - back));
      sc(chrom, (1 - smooth(0.3, 0.45, u)) + back);
      const gi = smooth(0.15, 0.3, u) * (1 - smooth(0.4, 0.5, u)); inj.visible = gi > 0.01; if (inj.visible) { for (let i = 0; i <= n; i++) injP(gi * i / n, pts[i]); geo.update(pts); }
      copies.begin(); const cp = smooth(0.32, 0.5, u) * (1 - smooth(0.6, 0.7, u));
      for (let k = 0; k < M.LYTIC.shown; k++) copies.put(kids[k].home.x, kids[k].home.y + 0.3, kids[k].home.z, cp * smooth(0.32 + k * 0.02, 0.36 + k * 0.02, u), QT.setFromAxisAngle(V(1, 0, 0), k));
      copies.end();
      for (const [k, q] of kids.entries()) { q.g.position.copy(q.home).lerp(q.out, smooth(0.8, 0.95, u)); q.g.rotation.z = -q.a * smooth(0.8, 0.95, u); sc(q.g, smooth(0.55 + 0.02 * k, 0.66 + 0.02 * k, u) * (1 - smooth(0.92, 0.98, u))); }
    });
  }

  // ---------- A2.3 the lysogenic cycle ----------
  {
    const X = ST.lyso, C = V(X, -0.3, 0), CR = 0.95, CL = 1.7;
    const lc = asm('lcell', root, { title: "Bacteria huésped", sub: "vive y se divide con normalidad" });
    const mk = () => { const g = cellX(lc, CR, CL, "Bacteria"); const ring = part(g, new THREE.TorusGeometry(0.55, 0.04, 8, 48), { pal: 'ink', tone: 'mid', name: "Cromosoma del huésped" }); ring.scale.y = 0.7; return loose(g); };
    const cells = [mk(), mk()];
    const pp = asm('prophage', root, { title: "Profago", sub: "ADN del fago insertado en el cromosoma del huésped, copiado junto con él" });
    const arcs = cells.map(() => { const a = part(pp, new THREE.TorusGeometry(0.55, 0.075, 8, 24, 1.0), { pal: 'red', tone: 'hi', name: "Profago (ADN del fago en el cromosoma)" }); a.userData.home = null; return a; });
    const lp = asm('lphage', root, { title: "El fago", sub: "el mismo tipo de fago puede seguir cualquiera de los dos ciclos" });
    const ph = phage(lp, 0.9); const P0 = V(C.x - 0.4, C.y + CR + 2.2, 0), P1 = V(C.x - 0.4, C.y + CR + 0.2, 0);
    const n = 20, geo = liveTube(n, 0.04, 6), inj = part(lp, geo, { pal: 'red', tone: 'hi', name: "ADN del fago" }); inj.frustumCulled = false; inj.userData.home = null;
    const pts = Array.from({ length: n + 1 }, () => V()), injP = path([P1.clone(), V(C.x - 0.4, C.y + 0.45, 0.1), V(C.x + 0.1, C.y + 0.38, 0.1)]);
    labels.push(mark("cromosoma del huésped", () => C.clone().add(V(-2.4, -1.4, 0))), mark('prophage', () => (arcs[0].scale.x > 0.5 ? cells[0].position.clone().add(V(0.6, 0.85, 0.3)) : null)), mark('phage', () => P0.clone().add(V(-0.9, 0.5, 0))));
    ups.push(s => {
      const u = frac(s.c / M.LYSO.run), split = smooth(0.45, 0.78, u), home = smooth(0.86, 0.99, u), gone = smooth(0.84, 0.95, u);
      ph.position.copy(P0).lerp(P1, smooth(0.0, 0.1, u)); ph.position.y += 1.6 * smooth(0.22, 0.32, u); sc(ph, smooth(0, 0.03, u) * (1 - smooth(0.24, 0.32, u)));
      const gi = smooth(0.08, 0.18, u) * (1 - smooth(0.22, 0.34, u)); inj.visible = gi > 0.01; if (inj.visible) { for (let i = 0; i <= n; i++) injP(gi * i / n, pts[i]); geo.update(pts); }
      const arcOn = smooth(0.24, 0.36, u) * (1 - smooth(0.88, 0.98, u));
      cells[0].position.set(C.x - 1.55 * split * (1 - home), C.y, 0); cells[1].position.set(C.x + 1.55 * split, C.y, 0);
      sc(cells[0], 1); sc(cells[1], smooth(0.44, 0.48, u) * (1 - gone));
      cells.forEach((g, k) => { g.scale.x *= 1 + 0.3 * smooth(0.38, 0.47, u) * (1 - smooth(0.47, 0.55, u)); const a = arcs[k], m = arcOn * g.scale.y; a.position.copy(g.position).add(V(0, 0, 0.02)); a.scale.set(Math.max(m, 1e-3), Math.max(0.7 * m, 1e-3), Math.max(m, 1e-3)); a.rotation.z = 0.3; });
    });
  }

  // ---------- A2.3 origins of viruses: escape, reduction, virus-first ----------
  {
    const X = ST.vorig, A = V(X - 3.6, 0, 0), B = V(X + 0.2, 0, 0), Cc = V(X + 3.8, 0, 0);
    const es = asm('escape', root, { title: "Escape (progresivo)", sub: "genes que salieron de una célula y adquirieron una cubierta" });
    part(es, new THREE.SphereGeometry(1.2, 36, 22), { pal: 'paper', tone: 'mid', name: "Célula", mat: fadeMat('paper', 0.4), pos: [A.x, A.y - 0.4, 0] });
    const gene = part(es, new THREE.TorusGeometry(0.22, 0.05, 8, 24), { pal: 'red', tone: 'hi', name: "Genes (un fragmento de ADN o ARN)" }); gene.userData.home = null;
    const coat = part(es, new THREE.IcosahedronGeometry(0.42, 0), { pal: 'paper', tone: 'hi', name: "Cubierta de proteína", mat: fadeMat('paper', 0.6) }); coat.userData.home = null;
    const gv = asm('giant', root, { title: "Un virus gigante (regresivo)", sub: `mimivirus: unos ${M.MIMI.nm} nm, ~${M.MIMI.genes} genes` });
    const gvg = new THREE.Group(); gv.add(gvg); gvg.position.copy(B);
    part(gvg, new THREE.IcosahedronGeometry(0.75, 1), { pal: 'paper', tone: 'mid', name: "Cápside de virus gigante" });
    for (const v of icoVerts(1)) seg(gvg, v.clone().multiplyScalar(0.72), v.clone().multiplyScalar(0.95), 0.02, 'dark', "Fibra de superficie");
    loose(gvg);
    const sb = asm('smallbact', root, { title: "Una bacteria pequeña", sub: "Mycoplasma: unos 300 nm, más pequeño que el virus" });
    part(sb, new THREE.SphereGeometry(0.3, 20, 14), { pal: 'dark', tone: 'mid', name: "Célula de Mycoplasma", pos: [B.x + 1.25, B.y - 0.45, 0] });
    const rf = asm('rnafirst', root, { title: "Virus primero", sub: "ARN que se copian solos, anteriores a las células" });
    const hp = (sx, sy) => { const m = tube(rf, [V(-0.45, -0.6, 0), V(-0.15, 0.3, 0), V(0, 0.55, 0.1), V(0.15, 0.3, 0), V(0.45, -0.6, 0)], 0.06, 'red', "ARN que se copia solo", 1, 'hi'); m.position.set(Cc.x + sx, Cc.y + sy, 0); m.userData.home = m.position.clone(); return m; };
    const h1 = hp(-0.6, 0), h2 = hp(0.6, 0); h2.userData.home = null;
    labels.push(mark('escape', () => A.clone().add(V(0, 1.85, 0))), mark('reduction', () => B.clone().add(V(0, 1.85, 0))), mark('virus-first', () => Cc.clone().add(V(0, 1.85, 0))),
      mark("virus gigante", () => B.clone().add(V(-0.6, -1.25, 0))), mark('bacterium', () => B.clone().add(V(1.55, -1.0, 0))), mark('cell', () => A.clone().add(V(-1.4, -1.6, 0))));
    ups.push(s => {
      const u = frac(s.c / M.ORIG.run), out = smooth(0.1, 0.5, u);
      gene.position.set(A.x + 0.2 * out, A.y - 0.4 + 1.9 * out, 0); gene.rotation.x = TAU * u; sc(gene, smooth(0, 0.06, u) * (1 - smooth(0.9, 0.98, u)));
      coat.position.copy(gene.position); sc(coat, smooth(0.5, 0.65, u) * (1 - smooth(0.9, 0.98, u))); coat.rotation.y = TAU * u;
      gvg.rotation.y = TAU * u;
      sc(h2, smooth(0.2, 0.6, u) * (1 - smooth(0.88, 0.98, u)));
    });
  }

  // ---------- A2.3 rapid evolution: a new antigen variant spreads through a virus population ----------
  {
    const X = ST.drift, N = M.DRIFT.n, cols = 8;
    const og = asm('oldvar', root, { title: "Variante antigua", sub: "sus antígenos son reconocidos por las células de memoria de las personas" });
    const nv = asm('newvar', root, { title: "Variante nueva", sub: "unas pocas mutaciones en sus proteínas de superficie: los anticuerpos no lo detectan" });
    const geo = new THREE.IcosahedronGeometry(0.2, 1);
    const old = swarm(og, geo, N, { pal: 'red', tone: 'mid', name: "Virus, antígeno antiguo", o: [X - 2.6, 0, 0] }), nw = swarm(nv, geo, N, { pal: 'blue', tone: 'hi', name: "Virus, antígeno nuevo", o: [X - 2.6, 0, 0] });
    const order = Array.from({ length: N }, (_, i) => i).sort(() => rand() - 0.5), rank = []; order.forEach((i, r) => { rank[i] = r; });
    const at = i => V(X - 4.6 + (i % cols) * 0.58, 1.6 - Math.floor(i / cols) * 0.58, 0);
    const B = graphBoard(root, { at: [X + 0.4, -2.1, 0], x: [0, M.DRIFT.gens], y: [0, 1], unit: [0.36, 3.6], grid: [2, 0.25], ticks: [4, 0.5] });
    const sg = asm('sharecurve', root, { title: "Proporción de la variante nueva", sub: "por generación (ilustrativo)" });
    curve(B, sg, M.share, 0, M.DRIFT.gens, { r: 0.035, pal: 'blue', n: 200 });
    const d = dot(sg, { pal: 'blue', r: 0.11, name: "Ahora" }); d.userData.home = null;
    labels.push(...B.tickLabels({ xName: 'generation', yName: 'share' }), mark("antígeno antiguo", () => V(X - 4.0, 2.3, 0)), mark("antígeno nuevo", () => V(X - 1.9, 2.3, 0)));
    ups.push(s => {
      const g = M.driftGen(s.c), u = g / M.DRIFT.gens, k = Math.round(M.share(g) * N), e = ends(u, 0.04);
      old.begin(); nw.begin();
      for (let i = 0; i < N; i++) { const p = at(i), w = 0.04 * Math.sin(TAU * (u * 4 + i / 7)); (rank[i] < k ? nw : old).put(p.x, p.y + w, 0, e); }
      old.end(); nw.end();
      putAt(B, d, g, M.share(g), 0.12); sc(d, e);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
