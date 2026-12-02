// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Enzymes are extruded solids that close on their substrate; membranes are slabs of phospholipid heads with their
// protein complexes; small molecules are beads (carbon ink, oxygen red, hydrogen paper). Colour code throughout:
// red for the thing that matters (substrate, electrons, ATP made), blue for a second actor (H⁺, NADH, inhibitors).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, bars, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, shadeMat, TONE } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { open: 0, enzyme: 30, profile: 58, temp: 86, inhib: 116, couple: 146, light: 178, calvin: 210, krebs: 240, etc: 272, ferment: 304 };
const TAU = Math.PI * 2;
const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });

// a mesh not made by part(): pickable and lit like one
const tag = (m, name, tone = 'mid') => { Object.assign(m.userData, { part: name, tone: TONE[tone], baseTone: TONE[tone], home: null, ex: V() }); return m; };
const SPH = new Map();
const sph = r => SPH.get(r) ?? SPH.set(r, new THREE.SphereGeometry(r, 20, 14)).get(r);
const ball = (parent, r, pal, name, pos = [0, 0, 0], tone = 'mid') => { const m = part(parent, sph(r), { pal, tone, name, pos }); m.userData.home = null; return m; };
// a see-through skin (organelle envelopes): no ink edges, so what is inside reads through it
function shell(parent, geo, name, opacity = 0.32, pal = 'paper') {
  const mat = shadeMat(pal, { opacity }).clone(); mat.side = THREE.DoubleSide;
  const m = part(parent, geo, { pal, tone: 'lo', name, mat }); m.userData.noEdge = true; m.renderOrder = 2; return m;
}

// ---------- small molecules as tokens, flown between two points ----------
// kinds: atp (red), nadh (blue), co2 (C + 2 O), o2, h2o, glc (six carbons), c3 (three carbons)
function token(parent, kind, name) {
  const g = new THREE.Group(); parent.add(g);
  const b = (r, pal, p) => ball(g, r, pal, name, p, 'hi');
  if (kind === 'atp') b(0.16, 'red');
  else if (kind === 'nadh') b(0.16, 'blue');
  else if (kind === 'co2') { b(0.14, 'ink'); b(0.12, 'red', [-0.23, 0, 0]); b(0.12, 'red', [0.23, 0, 0]); }
  else if (kind === 'o2') { b(0.14, 'red', [-0.12, 0, 0]); b(0.14, 'red', [0.12, 0, 0]); }
  else if (kind === 'h2o') { b(0.14, 'red'); b(0.09, 'paper', [-0.15, -0.1, 0]); b(0.09, 'paper', [0.15, -0.1, 0]); }
  else if (kind === 'glc') for (let k = 0; k < 6; k++) b(0.12, 'ink', [0.27 * Math.cos(k * TAU / 6), 0.27 * Math.sin(k * TAU / 6), 0]);
  else if (kind === 'c3') for (let k = 0; k < 3; k++) b(0.13, 'ink', [(k - 1) * 0.27, 0, 0]);
  else if (kind === 'c3r') for (let k = 0; k < 3; k++) b(0.13, 'red', [(k - 1) * 0.27, 0, 0]);
  g.visible = false;
  return g;
}
// t in (0, 1): on the way from A to B, bowed by `bow` (world metres, along y) and popping in and out at the ends
function fly(g, A, B, t, bow = 0) {
  g.visible = t > 0 && t < 1;
  if (!g.visible) return;
  g.position.lerpVectors(A, B, t); g.position.y += bow * Math.sin(Math.PI * t);
  g.scale.setScalar(Math.min(1, t * 8, (1 - t) * 8));
}
// t of an event that runs from a to b in the loop fraction u (0 outside it, so the token hides)
const win = (u, a, b) => u <= a || u >= b ? 0 : (u - a) / (b - a);

// a polyline, walked by arc length: at(s, out), s in [0, 1]
function polyPath(pts) {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const tot = L[L.length - 1];
  return { pts, at(s, out) { const d = s * tot; let i = 1; while (i < L.length - 1 && L[i] < d) i++; return out.lerpVectors(pts[i - 1], pts[i], (d - L[i - 1]) / (L[i] - L[i - 1] || 1)); } };
}
function pathTube(parent, pts, name, pal = 'red') {
  const cp = new THREE.CurvePath(); for (let i = 1; i < pts.length; i++) cp.add(new THREE.LineCurve3(pts[i - 1], pts[i]));
  return part(parent, new THREE.TubeGeometry(cp, pts.length * 12, 0.03, 8), { pal, tone: 'lo', name });
}

// ---------- an enzyme: two lobes either side of the active site, hinged at the bottom so they can close ----------
// Drawn in enzyme units: radius 1.6, the pocket a wedge open at the top. fit > 0 closes the pocket (induced fit),
// fit < 0 splays it (an allosteric inhibitor bound). The substrate is a wedge that fits the pocket.
const ER = 1.6, XO = 0.58, YO = Math.sqrt(ER * ER - XO * XO), SW = 0.4, THETA = 0.028;
const EXT = { depth: 0.9, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.04, bevelSegments: 3, curveSegments: 40 };
const lobeGeo = side => {
  const s = new THREE.Shape();
  if (side < 0) { s.moveTo(0, 0.25); s.lineTo(-XO, 0.75); s.lineTo(-XO, YO); s.absarc(0, 0, ER, Math.atan2(YO, -XO), 1.5 * Math.PI, false); s.lineTo(0, 0.25); }
  else { s.moveTo(0, 0.25); s.lineTo(0, -ER); s.absarc(0, 0, ER, -0.5 * Math.PI, Math.atan2(YO, XO), false); s.lineTo(XO, 0.75); s.lineTo(0, 0.25); }
  return new THREE.ExtrudeGeometry(s, EXT).translate(0, ER, -0.45);
};
const halfGeo = side => {
  const s = new THREE.Shape(), k = side;
  s.moveTo(0, 0.36); s.lineTo(k * SW, 0.78); s.lineTo(k * SW, 1.95); s.lineTo(0, 1.95); s.lineTo(0, 0.36);
  return new THREE.ExtrudeGeometry(s, { ...EXT, depth: 0.6 }).translate(0, 0, -0.3);
};
let GEO = null;
const geos = () => GEO ??= {
  L: lobeGeo(-1), R: lobeGeo(1), sL: halfGeo(-1), sR: halfGeo(1),
  comp: (() => { const s = new THREE.Shape(); s.moveTo(-SW, 0.78); s.lineTo(0, 0.36); s.lineTo(SW, 0.78); s.lineTo(SW, 1.45); s.lineTo(-SW, 1.45); s.lineTo(-SW, 0.78);
    return new THREE.ExtrudeGeometry(s, { ...EXT, depth: 0.6 }).translate(0, 0, -0.3); })(),
};
// the enzyme into group `eg` (its asm), and the active-site lining into `sg` if given; returns set(fit)
function enzyme(eg, sg, pal = 'paper') {
  const G = geos(), mk = (geo, name) => { const p = new THREE.Group(); p.position.y = -ER; eg.add(p); part(p, geo, { pal, tone: 'mid', name }); return p; };
  const L = mk(G.L, "Enzima (proteína)"), R = mk(G.R, "Enzima (proteína)");
  let sL = null, sR = null;
  if (sg) {
    const lining = (p, pts) => { const q = new THREE.Group(); q.position.y = -ER; sg.add(q); for (const [x, y] of pts) ball(q, 0.1, 'ink', "Cadena lateral de un aminoácido", [x, y + ER, 0.5], 'hi'); return q; };
    sL = lining(L, [[-0.56, 1.25], [-0.56, 0.9], [-0.3, 0.5]]); sR = lining(R, [[0.56, 1.25], [0.56, 0.9], [0.3, 0.5]]);
  }
  return fit => { L.rotation.z = -fit * THETA; R.rotation.z = fit * THETA; if (sL) { sL.rotation.z = L.rotation.z; sR.rotation.z = R.rotation.z; } };
}
// a substrate wedge (two halves, so it can be cut into two products)
function substrate(parent, pal = 'red', name = "Sustrato") {
  const G = geos(), g = new THREE.Group(); parent.add(g);
  const a = part(g, G.sL, { pal, tone: 'hi', name }), b = part(g, G.sR, { pal, tone: 'hi', name });
  a.userData.home = b.userData.home = null;
  return { g, a, b };
}

// ---------- organelles, for the opener ----------
function chloroplast(parent, at) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  const geo = new THREE.SphereGeometry(1, 48, 24); geo.scale(3, 1.45, 1.45);
  shell(g, geo, "Envoltura: dos membranas");
  const disc = cyl(0.42, 0.11, 28);
  [[-1.75, -0.15], [-0.6, 0.25], [0.6, -0.2], [1.75, 0.2]].forEach(([x, y]) => {
    for (let k = 0; k < 5; k++) part(g, disc, { pal: 'base', tone: 'mid', name: "Grana: una pila de tilacoides", pos: [x, y + (k - 2) * 0.16, 0] });
  });
  [[-1.175, 0.05], [0, 0.02], [1.175, 0]].forEach(([x, y]) => part(g, box(0.75, 0.05, 0.45, 0.02), { pal: 'base', tone: 'lo', name: "Tilacoide que une las pilas", pos: [x, y, 0] }));
  return g;
}
function mitochondrion(parent, at) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  const geo = new THREE.CapsuleGeometry(1.25, 3.0, 12, 36); geo.rotateZ(Math.PI / 2);
  shell(g, geo, "Membrana externa");
  const inner = new THREE.CapsuleGeometry(1.05, 2.8, 12, 36); inner.rotateZ(Math.PI / 2);
  shell(g, inner, "Membrana interna", 0.22, 'base');
  for (let k = 0; k < 7; k++) {
    const x = -2.0 + k * 0.66, top = k % 2 === 0, r = 1.05 * Math.sqrt(Math.max(0, 1 - (Math.max(0, Math.abs(x) - 1.4) / 1.05) ** 2));
    const h = Math.max(0.3, r * 1.25);
    part(g, box(0.1, h, 1.2, 0.04), { pal: 'base', tone: 'mid', name: "Cresta: un pliegue de la membrana interna", pos: [x, top ? r - h / 2 : -r + h / 2, 0] });
  }
  return g;
}

// ---------- a membrane with its electron transport chain and ATP synthase ----------
// hi: +1 if the high-[H⁺] side is above the membrane, −1 if below. Complexes span the membrane; electrons walk
// `paths`; protons are pumped by the complexes marked `pump` from the low side to the high side and come back
// through ATP synthase, whose rotor turns as they do. ATP is made on the low side.
function membraneScene(root, asm, labels, ups, cfg) {
  const { at, hi, width, complexes, syn } = cfg, low = -hi, depth = 3.6, cz = 0.5;
  const O = V(...at), P = (x, y, z = 0) => V(O.x + x, O.y + y, O.z + z);
  // the bilayer: a core slab and two sheets of heads
  const mg = asm(cfg.memb.key, root, cfg.memb);
  part(mg, box(width, 0.8, depth, 0.05), { pal: 'base', tone: 'lo', name: "Colas de ácidos grasos", pos: P(0, 0).toArray() });
  const holes = [...complexes.map(c => [c.x, c.w / 2 + 0.15, (c.d ?? 1.6) / 2 + 0.15]), [syn.x, 0.8, 0.8], [syn.x + 0.85, 0.35, 0.45]];
  const heads = [];
  for (let x = -width / 2 + 0.16; x < width / 2; x += 0.32) for (let z = -depth / 2 + 0.16; z < depth / 2; z += 0.32)
    if (!holes.some(([hx, hw, hd]) => Math.abs(x - hx) < hw && Math.abs(z - cz) < hd)) heads.push(x, z);
  const n = heads.length / 2, im = tag(new THREE.InstancedMesh(sph(0.15), shadeMat('paper'), n * 2), "Cabezas de los fosfolípidos", 'lo');
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < n; i++) for (const s of [0, 1]) im.setMatrixAt(i * 2 + s, m4.makeTranslation(O.x + heads[2 * i], O.y + (s ? 0.47 : -0.47), O.z + heads[2 * i + 1]));
  mg.add(im);
  // the complexes
  for (const c of complexes) {
    const g = asm(c.key, root, { title: c.title, sub: c.sub });
    part(g, box(c.w, c.h, c.d ?? 1.6, 0.22), { pal: c.pal ?? 'paper', tone: 'mid', name: c.title, pos: P(c.x, c.y ?? 0, cz).toArray() });
    if (c.antenna) for (const s of [-1, 1]) part(g, box(0.55, 1.0, 1.3, 0.15), { pal: 'base', tone: 'mid', name: "Antena: pigmentos que transmiten la energía de la luz", pos: P(c.x + s * (c.w / 2 + 0.28), 0, cz).toArray() });
  }
  // ATP synthase: the rotor (c-ring and central stalk) turns inside the stator (head, a-subunit, side stalk)
  const sg = asm(syn.key, root, { title: "ATP sintasa", sub: syn.sub });
  const rotor = new THREE.Group(); rotor.position.copy(P(syn.x, 0, cz)); sg.add(rotor);
  const cGeo = cyl(syn.c > 10 ? 0.09 : 0.13, 1.05, 12), rr = 0.5;
  for (let k = 0; k < syn.c; k++) part(rotor, cGeo, { pal: 'paper', tone: 'mid', name: `Rotor: un anillo de ${syn.c} subunidades c`, pos: [rr * Math.cos(k * TAU / syn.c), 0, rr * Math.sin(k * TAU / syn.c)] });
  part(rotor, cyl(0.11, 1.9, 16), { pal: 'ink', tone: 'mid', name: "Tallo central (gira con el rotor)", pos: [0, low * 0.95, 0] });
  part(rotor, box(0.38, 0.22, 0.22, 0.05), { pal: 'ink', tone: 'mid', name: "Tallo central (gira con el rotor)", pos: [0.17, low * 1.35, 0] });
  const headC = P(syn.x, low * 2.15, cz);
  for (let k = 0; k < 6; k++) ball(sg, 0.36, k % 2 ? 'base' : 'paper', "Cabeza: donde ADP + Pᵢ → ATP", [headC.x + 0.42 * Math.cos(k * TAU / 6), headC.y, headC.z + 0.42 * Math.sin(k * TAU / 6)], 'mid');
  part(sg, box(0.4, 1.15, 0.6, 0.1), { pal: 'dark', tone: 'mid', name: "Subunidad a: el canal por el que pasan los H⁺", pos: P(syn.x + 0.85, 0, cz).toArray() });
  part(sg, cyl(0.07, 1.9, 10), { pal: 'dark', tone: 'mid', name: "Tallo lateral (mantiene fija la cabeza)", pos: P(syn.x + 0.95, low * 1.25, cz).toArray() });
  const atpTok = [0, 1].map(() => token(sg, 'atp', "ATP, producido"));
  const atpA = P(syn.x - 0.5, low * 2.2, cz + 0.4), atpB = P(syn.x - 1.6, low * 3.6, cz + 0.6);
  // electrons
  const eg = asm(cfg.eKey.key, root, cfg.eKey);
  const paths = cfg.paths.map(p => { const pts = p.pts.map(([x, y]) => P(x, y, cz + 0.95)); pathTube(eg, pts, "La ruta de los electrones"); return { path: polyPath(pts), n: p.n, run: p.run ?? M.MEMB.run, e: Array.from({ length: p.n }, () => ball(eg, 0.15, 'red', "Electrón", [0, 0, 0], 'hi')) }; });
  // protons, an instanced swarm
  const hg = asm(cfg.hKey.key, root, cfg.hKey);
  const N = M.MEMB.protons, H = tag(new THREE.InstancedMesh(sph(0.12), shadeMat('blue'), N), "H⁺ (un protón)", 'hi');
  H.frustumCulled = false; hg.add(H);
  const pumps = complexes.filter(c => c.pump);
  const q = V();
  ups.push(s => {
    const c = s.c, ang = M.synAngle(c);
    rotor.rotation.y = ang;
    fly(atpTok[0], atpA, atpB, M.loop(c, 1.6)); fly(atpTok[1], atpA, atpB, M.loop(c + 0.8, 1.6));
    for (const p of paths) p.e.forEach((m, k) => {
      const t = M.loop(c / p.run + k / p.n, 1);
      p.path.at(t, m.position); m.scale.setScalar(Math.min(1, t * 12, (1 - t) * 12));
    });
    for (let i = 0; i < N; i++) {
      const pu = pumps[i % pumps.length], L = M.MEMB.run * (0.8 + 0.4 * rnd(i)), u = M.loop(c / L + rnd(i, 1), 1);
      const zi = -1.4 + 2.8 * rnd(i, 2), yl = 1.0 + 1.6 * rnd(i, 3), yh = 1.0 + 1.9 * rnd(i, 4);
      if (u < 0.12) { const t = u / 0.12; q.set(syn.x + (pu.x - syn.x) * t, low * (0.75 + yl * Math.sin(Math.PI * t)), cz + (zi - cz) * Math.sin(Math.PI * t)); }
      else if (u < 0.22) { const t = (u - 0.12) / 0.1; q.set(pu.x + 0.2 * Math.sin(i), low * 0.75 + (hi - low) * 0.75 * t, cz); }
      else if (u < 0.86) { const t = (u - 0.22) / 0.64; q.set(pu.x + (syn.x - pu.x) * t + 0.6 * Math.sin(TAU * t * 2 + i), hi * (0.75 + yh * Math.sin(Math.PI * t)), cz + (zi - cz) * Math.sin(Math.PI * t) + 0.3 * Math.sin(TAU * t * 3 + i)); }
      else { const t = (u - 0.86) / 0.14, a = ang + i; q.set(syn.x + rr * Math.cos(a), hi * 0.75 + (low - hi) * 0.75 * t, cz - rr * Math.sin(a)); }
      H.setMatrixAt(i, m4.makeTranslation(O.x + q.x, O.y + q.y, O.z + q.z));
    }
    H.instanceMatrix.needsUpdate = true;
  });
  labels.push(
    mark(cfg.hiName, () => P(-3.4, hi * 3.6)), mark(cfg.lowName, () => P(-3.4, low * 3.6)),
    ...complexes.map(c => mark(c.short ?? c.title, () => P(c.x, c.labelY ?? hi * ((c.h) / 2 + 0.45), cz + 0.8))),
    mark("ATP sintasa", () => P(syn.x, hi * 1.25, cz + 0.8)), mark('ATP', () => P(syn.x - 1.9, low * 3.2, cz + 0.6)));
  return { P, cz, low };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- the opener: a chloroplast makes sugar and O₂; a mitochondrion burns them back to CO₂ and H₂O ----------
  {
    const X = ST.open;
    chloroplast(asm('chloroplast', root, { title: "Cloroplasto", sub: "fotosíntesis: energía luminosa convertida en azúcar" }), [X - 4.4, 0, 0]);
    mitochondrion(asm('mitochondrion', root, { title: "Mitocondria", sub: "respiración celular: azúcar convertido en ATP" }), [X + 4.4, 0, 0]);
    const sun = asm('sun', root, { title: "Luz", sub: "la energía que entra al sistema" });
    const rays = [0, 1, 2].map(() => arrow(sun, 'dark', { r: 0.045, head: 0.3, headR: 0.14, name: "Luz" }));
    const fg = asm('fuel', root, { title: "Glucosa y O₂", sub: "producido por la fotosíntesis, usado por la respiración" });
    const xg = asm('exhaust', root, { title: "CO₂ y H₂O", sub: "producido por la respiración, usado por la fotosíntesis" });
    const ag = asm('atpOpen', root, { title: "ATP", sub: "la energía que gasta la célula" });
    const nB = M.OPEN.beads;
    const fuel = Array.from({ length: nB }, (_, k) => token(fg, k % 2 ? 'o2' : 'glc', k % 2 ? 'O₂' : "Glucosa"));
    const back = Array.from({ length: nB }, (_, k) => token(xg, k % 2 ? 'h2o' : 'co2', k % 2 ? 'H₂O' : 'CO₂'));
    const atps = Array.from({ length: 6 }, () => token(ag, 'atp', 'ATP'));
    const heat = V(X + 4.4, 1.3, 0.3);
    const A1 = V(X - 3.4, 1.2, 0.3), B1 = V(X + 3.0, 1.2, 0.3), A2 = V(X + 3.0, -1.2, 0.3), B2 = V(X - 3.4, -1.2, 0.3);
    const atpEnds = atps.map((_, k) => V(X + 4.4 + 2.2 * Math.cos(0.5 + k * 0.42), 1.3 + 1.6 * Math.sin(0.5 + k * 0.42) + 0.6, 0.4));
    labels.push(mark('chloroplast', () => V(X - 4.4, -2.1, 0)), mark('mitochondrion', () => V(X + 4.4, -2.1, 0)),
      mark("glucosa + O₂", () => V(X - 0.2, 3.5, 0)), mark("CO₂ + H₂O", () => V(X - 0.2, -3.5, 0)),
      mark('light', () => V(X - 7.2, 4.5, 0)), mark('ATP', () => V(X + 6.3, 3.6, 0)));
    ups.push(s => {
      const c = s.c, run = M.OPEN.run;
      rays.forEach((a, k) => { const x0 = X - 8 + k * 1.5, pulse = 0.85 + 0.15 * Math.sin(TAU * (c / 2 + k / 3)); setArrow(a, V(x0, 4.0, 0), V(2.4, -2.2, 0).multiplyScalar(pulse)); });
      fuel.forEach((g, k) => fly(g, A1, B1, M.loop(c / run + k / nB, 1), 1.6));
      back.forEach((g, k) => fly(g, A2, B2, M.loop(c / run + k / nB + 0.05, 1), -1.6));
      atps.forEach((g, k) => fly(g, heat, atpEnds[k], M.loop(c / 3 + k / 6, 1)));
    });
  }

  // ---------- 3.1 an enzyme binds its substrate, closes on it, and lets two products go ----------
  {
    const box0 = new THREE.Group(); box0.position.set(ST.enzyme, -1.4, 0); box0.scale.setScalar(1.55); root.add(box0);
    const eg = asm('enzyme', box0, { title: "La enzima", sub: "una proteína plegada; no cambia con la reacción" });
    const sg = asm('site', box0, { title: "El sitio activo", sub: "una cavidad revestida de cadenas laterales que encajan con un solo sustrato" });
    const setFit = enzyme(eg, sg);
    const subg = asm('substrate', box0, { title: "Sustrato → productos", sub: "la molécula sobre la que actúa la enzima, cortada en dos" });
    const S = substrate(subg);
    const wg = asm('wrong', box0, { title: "Una molécula de forma incorrecta", sub: "no encaja en el sitio activo, así que no pasa nada" });
    const W = part(wg, box(0.85, 0.85, 0.6, 0.12), { pal: 'blue', tone: 'hi', name: "Forma incorrecta" }); W.userData.home = null;
    let stage = '';
    labels.push(mark('enzyme', () => V(ST.enzyme - 2.1, -4.0, 0)), mark("sitio activo", () => V(ST.enzyme + 1.75, 0.55, 0.9)),
      { ...mark('', () => V(ST.enzyme - 2.2, 4.2, 0), 'board'), text: () => stage });
    ups.push(s => {
      const u = M.enzU(s.c), E0 = M.ENZ;
      stage = M.enzStage(u);
      setFit(M.step(u, E0.bind - 0.04, E0.fit) * (1 - M.step(u, E0.cut + 0.02, E0.cut + 0.1)));
      const k = 1 - M.step(u, 0.02, E0.bind), d = M.step(u, E0.cut, E0.gone), sc = Math.min(M.step(u, 0, 0.05), 1 - M.step(u, E0.gone - 0.05, E0.gone));
      S.g.scale.setScalar(Math.max(sc, 1e-3));
      S.g.position.set(2.6 * k, 2.4 * k, 0); S.g.rotation.z = 1.6 * k;
      S.a.position.set(-1.8 * d, 1.7 * d, 0); S.a.rotation.z = 0.9 * d;
      S.b.position.set(1.6 * d, 2.1 * d, 0); S.b.rotation.z = -1.1 * d;
      const w = M.loop(s.c + 3.2, E0.run), ww = Math.sin(Math.PI * Math.min(w / 0.8, 1));
      W.visible = w < 0.8;
      W.position.set(-3.0 + 2.0 * ww, 3.5 - 1.2 * ww, 0); W.rotation.set(0.4 * w, 0, 2.5 * w);
      W.scale.setScalar(Math.max(Math.min(1, w * 12, (0.8 - w) * 12), 1e-3));
    });
  }

  // ---------- 3.1 catalysis: the energy profile, with and without the enzyme ----------
  {
    const B = graphBoard(root, { at: [ST.profile - 5, -1.2, 0], x: [0, 1], y: [-40, 100], unit: [10, 0.06], grid: [0.1, 10], ticks: [1, 20] });
    const ug = asm('uncat', root, { title: "Sin la enzima", sub: `energía de activación ${M.PROFILE.Ea} kJ/mol` });
    curve(B, ug, M.Gun, 0, 1, { r: 0.045, name: "Ruta no catalizada" });
    const cg = asm('cat', root, { title: "Con la enzima", sub: `energía de activación ${M.PROFILE.EaCat} kJ/mol` });
    curve(B, cg, M.Gcat, 0, 1, { r: 0.045, pal: 'red', name: "Ruta catalizada" });
    const dg = asm('dG', root, { title: "ΔG de la reacción", sub: `${M.PROFILE.dG} kJ/mol en ambos casos: la enzima no lo cambia` });
    const dA = arrow(dg, 'blue', { r: 0.04, head: 0.3, headR: 0.13, name: "ΔG" }); setArrow(dA, B.P(0.93, 0, 0.1), V(0, M.PROFILE.dG * B.uy, 0));
    const eA = arrow(ug, 'ink', { r: 0.03, head: 0.26, headR: 0.11, name: "Energía de activación, sin catalizar" }); setArrow(eA, B.P(0.4, 0, 0.12), V(0, M.PROFILE.Ea * B.uy, 0));
    const cA = arrow(cg, 'red', { r: 0.03, head: 0.26, headR: 0.11, name: "Energía de activación, catalizada" }); setArrow(cA, B.P(0.6, 0, 0.12), V(0, M.PROFILE.EaCat * B.uy, 0));
    lines(root, [...B.P(0, 0, 0.02).toArray(), ...B.P(1, 0, 0.02).toArray(), ...B.P(0.35, M.PROFILE.Ea, 0.02).toArray(), ...B.P(0.65, M.PROFILE.Ea, 0.02).toArray(), ...B.P(0.35, M.PROFILE.EaCat, 0.02).toArray(), ...B.P(0.65, M.PROFILE.EaCat, 0.02).toArray()], COLOR.mid);
    const bu = dot(ug, { r: 0.17, pal: 'ink', name: "Moléculas, sin catalizar" }), bc = dot(cg, { r: 0.17, pal: 'red', name: "Moléculas, catalizadas" });
    labels.push(...B.tickLabels({ xTicks: false, xName: "avance de la reacción", yName: "<i>G</i> (kJ/mol)" }).filter(L => L.cls !== 'axis' || !L.html.includes('reaction')),
      mark("avance de la reacción", () => B.P(0.5, -40).add(V(0, -0.4, 0)), 'axis'),
      mark('reactants', () => B.P(0.1, 0).add(V(0, 0.6, 0))), mark('products', () => B.P(0.86, M.PROFILE.dG).add(V(0, -0.45, 0))),
      mark(`<i>E</i><sub>a</sub> ${M.PROFILE.Ea}`, () => B.P(0.4, M.PROFILE.Ea * 0.55).add(V(-0.95, 0, 0))),
      mark(`<i>E</i><sub>a</sub> ${M.PROFILE.EaCat}`, () => B.P(0.6, M.PROFILE.EaCat * 0.5).add(V(1.0, 0, 0))),
      mark(`Δ<i>G</i> ${M.PROFILE.dG}`, () => B.P(0.93, M.PROFILE.dG / 2).add(V(0.95, 0, 0))));
    ups.push(s => {
      const u = M.profX(s.c);
      const xc = M.step(u, 0.12, 0.85), xu = 0.08 + 0.3 * Math.sin(TAU * u) ** 2;
      bc.position.copy(B.P(xc, M.Gcat(xc), 0.06)).add(V(0, 0.2, 0)); bc.scale.setScalar(Math.max(Math.min(1, u * 14, (1 - u) * 14), 1e-3));
      bu.position.copy(B.P(xu, M.Gun(xu), 0.06)).add(V(0, 0.2, 0));
    });
  }

  // ---------- 3.2 temperature and pH ----------
  {
    const X = ST.temp;
    const TB = graphBoard(root, { at: [X - 5, 0.9, 0], x: [0, 60], y: [0, 1.1], unit: [0.13, 3.4], grid: [5, 0.25], ticks: [10, 0.5] });
    const tg = asm('tempCurve', root, { title: "Velocidad frente a temperatura", sub: `aumenta unas ${M.TEMP.q10}× por cada 10 °C, alcanza su máximo cerca de ${Math.round(M.T_OPT)} °C y luego la enzima se desnaturaliza` });
    const tc = liveCurve(TB, tg, { r: 0.045, pal: 'red', name: "Velocidad" }), td = dot(tg, { r: 0.13, pal: 'red', name: "Ahora" });
    const dz = new THREE.Group(); dz.position.set(X + 5.4, 2.3, 0); dz.scale.setScalar(0.85); root.add(dz);
    const deng = asm('denature', dz, { title: "La enzima, calentada", sub: "después del óptimo su forma se deshace y se pierde el sitio activo" });
    const setDen = enzyme(deng, null);
    const PB = graphBoard(root, { at: [X - 5, -4.6, 0], x: [0, 12], y: [0, 1.1], unit: [0.65, 3.4], grid: [1, 0.25], ticks: [2, 0.5] });
    const pg = asm('pepsin', root, { title: "Pepsina", sub: `proteasa del estómago: pH óptimo ${M.PH.pepsin}` });
    curve(PB, pg, x => M.ratePH(x, M.PH.pepsin), 0, 12, { r: 0.04, name: "Pepsina" }); const pd = dot(pg, { r: 0.12, name: "Ahora" });
    const yg = asm('trypsin', root, { title: "Tripsina", sub: `proteasa del intestino delgado: pH óptimo ${M.PH.trypsin}` });
    curve(PB, yg, x => M.ratePH(x, M.PH.trypsin), 0, 12, { r: 0.04, pal: 'blue', name: "Tripsina" }); const yd = dot(yg, { r: 0.12, pal: 'blue', name: "Ahora" });
    const pl = rod(root, { r: 0.012, pal: 'dark', name: "pH actual" });
    labels.push(...TB.tickLabels({ xName: "<i>T</i> (°C)", yName: 'rate' }), ...PB.tickLabels({ xName: 'pH', yName: 'rate' }),
      mark(`óptimo ${Math.round(M.T_OPT)} °C`, () => TB.P(M.T_OPT, 1).add(V(-0.3, 0.45, 0))), mark('denatured', () => TB.P(52, 0.2).add(V(0.2, 0.3, 0))),
      mark('pepsin', () => PB.P(M.PH.pepsin, 1).add(V(0, 0.4, 0))), mark('trypsin', () => PB.P(M.PH.trypsin, 1).add(V(0, 0.4, 0))));
    ups.push(s => {
      const T = M.tempT(s.c);
      tc.set(M.rateT, 0, Math.max(T, 0.05)); putAt(TB, td, T, M.rateT(T), 0.08);
      const den = M.step(T, M.TEMP.Tm - 3, M.TEMP.Tm + 7), jig = 0.012 * (0.3 + T / 60) * Math.sin(s.c * 23);
      setDen(-9 * den + jig * 20); dz.rotation.z = jig;
      const p = M.phX(s.c);
      putAt(PB, pd, p, M.ratePH(p, M.PH.pepsin), 0.08); putAt(PB, yd, p, M.ratePH(p, M.PH.trypsin), 0.08);
      setRod(pl, PB.P(p, 0, 0.03), PB.P(p, 1.1, 0.03));
    });
  }

  // ---------- 3.2 substrate concentration and inhibitors ----------
  {
    const X = ST.inhib;
    const B = graphBoard(root, { at: [X - 8, -2.8, 0], x: [0, 20], y: [0, 11], unit: [0.36, 0.5], grid: [2, 1], ticks: [5, 5] });
    const ng = asm('mmNone', root, { title: "Sin inhibidor", sub: `se estabiliza en V<sub>max</sub> = ${M.MM.Vmax} μmol/min` });
    curve(B, ng, M.vNone, 0, 20, { r: 0.04, name: "Sin inhibidor" }); const nd = dot(ng, { r: 0.12, name: "Ahora" });
    const cg = asm('mmComp', root, { title: "Inhibidor competitivo", sub: "más lenta con [S] baja; aun así llega suficiente sustrato al mismo máximo" });
    curve(B, cg, M.vComp, 0, 20, { r: 0.04, pal: 'blue', name: "Competitivo" }); const cd = dot(cg, { r: 0.12, pal: 'blue', name: "Ahora" });
    const og = asm('mmNon', root, { title: "Inhibidor no competitivo", sub: `un máximo menor, ${M.MM.VmaxNon} μmol/min, con cualquier [S]` });
    curve(B, og, M.vNon, 0, 20, { r: 0.04, pal: 'red', name: "No competitivo" }); const od = dot(og, { r: 0.12, pal: 'red', name: "Ahora" });
    const dash = [];
    for (const v of [M.MM.Vmax, M.MM.VmaxNon]) for (let x = 0; x < 20; x += 0.8) dash.push(...B.P(x, v, 0.01).toArray(), ...B.P(Math.min(x + 0.4, 20), v, 0.01).toArray());
    lines(root, dash, COLOR.mid);
    const sl = rod(root, { r: 0.012, pal: 'dark', name: "[S] actual" });
    // the two inhibited enzymes
    const mk = (y, key, meta) => { const g0 = new THREE.Group(); g0.position.set(X + 3.6, y, 0); g0.scale.setScalar(0.8); root.add(g0); const g = asm(key, g0, meta); return { g0, g, set: enzyme(g, null) }; };
    const C = mk(1.4, 'compEnz', { title: "Un inhibidor competitivo", sub: "con la forma del sustrato, se coloca en el sitio activo y lo bloquea" });
    const ci = part(C.g, geos().comp, { pal: 'blue', tone: 'hi', name: "Inhibidor competitivo" }); const cb = ball(C.g, 0.36, 'blue', "Inhibidor competitivo", [0, 1.8, 0], 'hi');
    ci.userData.home = null;
    const cS = substrate(C.g);
    const Nn = mk(-3.7, 'nonEnz', { title: "Un inhibidor no competitivo", sub: "se une en otro lugar (un sitio alostérico) y cambia la forma del sitio activo" });
    const ni = ball(Nn.g, 0.42, 'blue', "Inhibidor no competitivo", [0, 0, 0], 'hi');
    const nS = substrate(Nn.g);
    const site = V(1.62 * Math.cos(-0.75), 1.62 * Math.sin(-0.75), 0).multiplyScalar(1.15), far = V(3.2, -2.2, 0);
    labels.push(...B.tickLabels({ xName: "[S] (mM)", yName: 'rate' }),
      mark("sin inhibidor", () => B.P(15, M.vNone(15)).add(V(0, 0.4, 0))), mark('competitive', () => B.P(15, M.vComp(15)).add(V(0.5, -0.35, 0))),
      mark('noncompetitive', () => B.P(15, M.vNon(15)).add(V(0, -0.4, 0))),
      mark('competitive', () => V(X + 3.6, -0.5, 0)), mark('noncompetitive', () => V(X + 3.6, -5.6, 0)));
    ups.push(s => {
      const S0 = M.inhS(s.c);
      putAt(B, nd, S0, M.vNone(S0), 0.08); putAt(B, cd, S0, M.vComp(S0), 0.08); putAt(B, od, S0, M.vNon(S0), 0.08);
      setRod(sl, B.P(S0, 0, 0.03), B.P(S0, 11, 0.03));
      const u = M.loop(s.c, M.INH.run);
      // competitive: the inhibitor holds the site; the substrate bumps it and leaves; then the inhibitor lets go and the substrate gets in
      const ib = 1 - M.step(u, 0.0, 0.12) + M.step(u, 0.58, 0.72);           // 0 when bound, 1 when far
      ci.position.set(-2.6 * ib, 2.4 * ib, 0); cb.position.set(-2.6 * ib, 1.8 + 2.4 * ib, 0);
      ci.visible = cb.visible = ib < 0.98;
      const bump = Math.sin(Math.PI * M.step(u, 0.22, 0.52)), into = M.step(u, 0.7, 0.8) * (1 - M.step(u, 0.9, 0.99));
      const ks = 1 - Math.max(bump * 0.55, into);
      cS.g.position.set(2.6 * ks, 2.4 * ks, 0); cS.g.rotation.z = 1.4 * ks; cS.g.scale.setScalar(Math.max(Math.min(1, u * 14, (1 - u) * 14), 1e-3));
      C.set(into > 0.9 ? 1 : 0);
      // noncompetitive: the inhibitor binds the far side; the site splays; the substrate cannot dock
      const nb = M.step(u, 0.05, 0.18) * (1 - M.step(u, 0.8, 0.92));
      ni.position.lerpVectors(far, site, nb); ni.visible = nb > 0.02;
      Nn.set(-7 * nb);
      const nk = 1 - 0.5 * Math.sin(Math.PI * M.step(u, 0.3, 0.62));
      nS.g.position.set(2.6 * nk, 2.4 * nk, 0); nS.g.rotation.z = 1.4 * nk; nS.g.scale.setScalar(Math.max(Math.min(1, u * 14, (1 - u) * 14), 1e-3));
    });
  }

  // ---------- 3.3 coupling: ATP's phosphate makes glutamine synthesis go ----------
  {
    const X = ST.couple, A0 = V(X - 7.2, 1.3, 0);
    const ag = asm('atp', root, { title: "ATP", sub: "adenina, ribosa y tres fosfatos; el último se cede con facilidad" });
    part(ag, box(0.95, 0.75, 0.5, 0.08), { pal: 'base', tone: 'mid', name: "Adenina", pos: A0.toArray() });
    const rib = part(ag, cyl(0.45, 0.5, 5), { pal: 'paper', tone: 'mid', name: "Ribosa (un azúcar)", pos: [A0.x + 1.15, A0.y, 0] }); rib.rotation.x = Math.PI / 2;
    const Ppos = [2.15, 2.85, 3.55].map(dx => V(A0.x + dx, A0.y, 0));
    Ppos.slice(0, 2).forEach(p => ball(ag, 0.3, 'dark', "Fosfato", p.toArray()));
    const p3 = ball(ag, 0.3, 'red', "El fosfato terminal", Ppos[2].toArray(), 'hi');
    const bondsAt = [[0.5, 0.7], [1.6, 1.85], [2.45, 2.55], [3.15, 3.25]];
    for (const [a, b] of bondsAt) { const r0 = rod(ag, { r: 0.06, pal: 'dark', name: "Enlace" }); setRod(r0, V(A0.x + a - 0.1, A0.y, 0), V(A0.x + b + 0.1, A0.y, 0)); }
    const gg = asm('glu', root, { title: "Glutamato → glutamina", sub: `ΔG = +${M.COUPLE.glu} kJ/mol por sí sola: no ocurre` });
    const glu = new THREE.Group(); gg.add(glu);
    for (let k = 0; k < 5; k++) ball(glu, 0.22, 'ink', "Glutamato (esqueleto de carbono)", [k * 0.42, 0, 0]);
    const nh3 = new THREE.Group(); gg.add(nh3);
    ball(nh3, 0.27, 'blue', 'NH₃'); [0, 1, 2].forEach(k => ball(nh3, 0.12, 'paper', 'NH₃', [0.3 * Math.cos(k * TAU / 3 + 0.5), 0.3 * Math.sin(k * TAU / 3 + 0.5), 0.12]));
    const Gstart = V(X - 1.2, -2.6, 0), Gbind = V(X - 3.0, -0.2, 0), Gend = V(X - 1.0, -3.0, 0);
    const head = V(-0.42, 0.36, 0), Nstart = V(X - 0.2, 1.2, 0), Pfree = V(X - 0.8, 2.6, 0);
    // the bar chart of ΔG
    const BB = graphBoard(root, { at: [X + 2.4, 0.4, 0], x: [0, 3], y: [-35, 20], unit: [1.45, 0.12], grid: [0.5, 5], ticks: [1, 10] });
    const bG = asm('barGlu', root, { title: "Glutamato + NH₃ → glutamina", sub: `ΔG = +${M.COUPLE.glu} kJ/mol (endergónica)` });
    const bA = asm('barAtp', root, { title: "ATP → ADP + Pᵢ", sub: `ΔG = ${M.COUPLE.atp} kJ/mol (exergónica)` });
    const bN = asm('barNet', root, { title: "Las dos, acopladas", sub: `ΔG = ${M.COUPLE_NET.toFixed(1)} kJ/mol: el par ocurre` });
    const barG = bars(BB, bG, 1, { pal: 'blue', tone: 'mid', opacity: 1 }), barA = bars(BB, bA, 1, { pal: 'red', tone: 'mid', opacity: 1 }), barN = bars(BB, bN, 1, { pal: 'ink', tone: 'mid', opacity: 1 });
    let stage = '', adp = false;
    labels.push(...BB.tickLabels({ xTicks: false, xName: ' ', yName: "Δ<i>G</i> (kJ/mol)" }),
      mark(`+${M.COUPLE.glu}`, () => BB.P(0.5, M.COUPLE.glu).add(V(0, 0.3, 0))), mark(`${M.COUPLE.atp}`, () => BB.P(1.5, M.COUPLE.atp).add(V(0, -0.3, 0))),
      mark(`${M.COUPLE_NET.toFixed(1)}`, () => BB.P(2.5, M.COUPLE_NET).add(V(0, -0.3, 0))),
      mark("Glu → Gln", () => BB.P(0.5, 0).add(V(0, -0.35, 0))), mark("ATP → ADP", () => BB.P(1.5, 0).add(V(0, 0.35, 0))), mark('coupled', () => BB.P(2.5, 0).add(V(0, 0.35, 0))),
      { ...mark('', () => V(A0.x + 1.6, A0.y + 0.85, 0)), text: () => adp ? 'ADP' : 'ATP' },
      mark('glutamate', () => V(X - 2.4, -1.25, 0)), mark('NH₃', () => V(X - 0.2, 1.75, 0)),
      { ...mark('', () => V(X - 4.4, 3.6, 0), 'board'), text: () => stage });
    ups.push(s => {
      const u = M.coupleU(s.c), pop = Math.max(Math.min(1, u * 14, (1 - u) * 14), 1e-3);
      stage = M.coupleStage(u);
      const g1 = M.step(u, 0.0, 0.2), g2 = M.step(u, 0.78, 0.98);
      glu.position.lerpVectors(Gstart, Gbind, g1).lerp(Gend, g2); glu.scale.setScalar(pop);
      const pt = M.step(u, 0.24, 0.45), pf = M.step(u, 0.55, 0.75);
      const onGlu = V().copy(glu.position).add(head);
      p3.position.lerpVectors(Ppos[2], onGlu, pt); if (pf > 0) p3.position.lerp(Pfree, pf);
      p3.scale.setScalar(u < 0.75 ? 1 : Math.max(1 - M.step(u, 0.85, 0.95), 1e-3) + M.step(u, 0.96, 1));
      if (u > 0.97) p3.position.copy(Ppos[2]);
      adp = u > 0.35 && u < 0.97;
      const nt = M.step(u, 0.5, 0.7);
      nh3.position.lerpVectors(Nstart, onGlu, nt); nh3.scale.setScalar(Math.max(Math.min(1, u * 14, (1 - u) * 14), 1e-3));
      const hA = M.step(u, 0.25, 0.45) * (1 - M.step(u, 0.93, 1)), hN = M.step(u, 0.55, 0.75) * (1 - M.step(u, 0.93, 1));
      barG.set([[0.2, 0.8, M.COUPLE.glu * Math.max(pop, 0.02)]]); barA.set([[1.2, 1.8, M.COUPLE.atp * hA]]); barN.set([[2.2, 2.8, M.COUPLE_NET * hN]]);
    });
  }

  // ---------- 3.4 the light reactions: the thylakoid membrane ----------
  {
    const X = ST.light;
    const T = membraneScene(root, asm, labels, ups, {
      at: [X, 0, 0], hi: -1, width: 15, hiName: "espacio tilacoidal (lumen): H⁺ alto", lowName: "estroma: H⁺ bajo",
      memb: { key: 'membT', title: "Membrana tilacoidal", sub: "una bicapa de fosfolípidos dentro del cloroplasto" },
      complexes: [
        { key: 'psii', title: "Fotosistema II", short: "PS II", sub: "la luz excita su clorofila; separa el agua para reponer los electrones", x: -5.4, w: 2.0, h: 2.6, pump: true, antenna: true },
        { key: 'cyt', title: "Complejo citocromo", short: 'cytochrome', sub: "usa la energía de los electrones para bombear H⁺ al lumen", x: -1.9, w: 1.5, h: 2.3, pump: true },
        { key: 'psi', title: "Fotosistema I", short: "PS I", sub: "la luz vuelve a excitar los electrones", x: 1.5, w: 2.0, h: 2.6, antenna: true },
        { key: 'ndpr', title: "NADP⁺ reductasa", short: "NADP⁺ reductasa", sub: "pasa los electrones al NADP⁺: NADPH", x: 4.3, w: 1.2, h: 0.9, y: 0.85, d: 1.2, labelY: 1.75 },
      ],
      syn: { key: 'synthT', sub: "los H⁺ que salen del lumen lo hacen girar; cada vuelta produce 3 ATP", x: 6.1, c: 14 },
      eKey: { key: 'eT', title: "Electrones", sub: "del agua, pasando por el PS II, la cadena y el PS I, hasta el NADP⁺" },
      hKey: { key: 'hT', title: "Protones (H⁺)", sub: `acumulados en el lumen: pH ≈ ${M.PH_THY.lumen} allí, ≈ ${M.PH_THY.stroma} en el estroma` },
      paths: [{ n: 6, pts: [[-5.8, -2.0], [-5.6, -0.5], [-5.2, 0.55], [-3.6, 0.1], [-2.2, 0.15], [-1.8, -0.45], [-0.9, -1.25], [1.1, -1.2], [1.3, -0.5], [1.7, 0.55], [2.9, 1.25], [4.0, 1.0]] }],
    });
    const lg = asm('photons', root, { title: "Luz", sub: "absorbida por la clorofila en los dos fotosistemas" });
    const rays = [-5.4, 1.5].flatMap(x => [0, 1].map(k => ({ x: x - 0.4 + k * 0.6, a: arrow(lg, 'dark', { r: 0.04, head: 0.26, headR: 0.12, name: "Luz" }) })));
    const wg = asm('waterT', root, { title: "Agua dividida", sub: "2 H₂O → 4 H⁺ + 4 e⁻ + O₂: se libera el O₂" });
    const o2 = token(wg, 'o2', 'O₂'), h2o = token(wg, 'h2o', 'H₂O');
    const ng = asm('nadphT', root, { title: "NADPH", sub: "lleva los electrones al ciclo de Calvin" });
    const nadph = token(ng, 'nadh', 'NADPH');
    const W0 = T.P(-7.0, -3.4, T.cz + 0.6), W1 = T.P(-5.8, -2.0, T.cz + 0.9), O1 = T.P(-4.4, -3.6, T.cz + 0.6), N0 = T.P(4.3, 1.4, T.cz + 0.6), N1 = T.P(4.9, 3.6, T.cz + 0.6);
    labels.push(mark('light', () => T.P(-7.0, 4.3)), mark('H₂O', () => T.P(-7.4, -3.0, T.cz + 0.6)), mark('O₂', () => T.P(-4.0, -3.9, T.cz + 0.6)), mark('NADPH', () => T.P(5.0, 4.0, T.cz + 0.6)));
    ups.push(s => {
      const c = s.c;
      rays.forEach(({ x, a }, k) => { const p = 0.85 + 0.15 * Math.sin(TAU * (c / 1.5 + k / 4)); setArrow(a, T.P(x - 1.2, 4.0, T.cz + 0.6), V(1.0, -2.6, 0).multiplyScalar(p)); });
      const u = M.loop(c, 4);
      fly(h2o, W0, W1, win(u, 0, 0.4)); fly(o2, W1, O1, win(u, 0.45, 0.95));
      fly(nadph, N0, N1, M.loop(c + 1, 2.5));
    });
  }

  // ---------- 3.4 the Calvin cycle ----------
  {
    const X = ST.calvin, C0 = V(X, 0.2, 0), R = 3.0;
    const cg = asm('cycle', root, { title: "El ciclo de Calvin", sub: "en el estroma: el CO₂ se fija, se reduce a azúcar y se regenera el aceptor" });
    const ring = new THREE.TorusGeometry(R, 0.05, 10, 120);
    part(cg, ring, { pal: 'dark', tone: 'lo', name: "El ciclo", pos: C0.toArray() });
    const nT = 6, toks = Array.from({ length: nT }, () => { const g = new THREE.Group(); cg.add(g); return { g, b: Array.from({ length: 5 }, () => ball(g, 0.17, 'ink', "Esqueleto de carbono", [0, 0, 0], 'hi')) }; });
    const rg = asm('rubisco', root, { title: "Rubisco", sub: "la enzima que fija el CO₂ a un aceptor de 5 carbonos" });
    part(rg, box(1.3, 0.9, 0.9, 0.2), { pal: 'paper', tone: 'mid', name: "Rubisco", pos: [C0.x, C0.y + R, 0.1] });
    const co = asm('co2in', root, { title: "Entrada de CO₂", sub: `${M.CALVIN.co2} por G3P producido` });
    const co2s = [0, 1, 2].map(() => token(co, 'co2', 'CO₂'));
    const eg = asm('energyIn', root, { title: "Entrada de ATP y NADPH", sub: `${M.CALVIN_ATP} ATP y ${M.CALVIN.nadph} NADPH por G3P, de las reacciones luminosas` });
    const ens = Array.from({ length: 9 }, (_, k) => token(eg, k % 3 === 2 ? 'atp' : k % 3 ? 'nadh' : 'atp', k % 3 === 1 ? 'NADPH' : 'ATP'));
    const gg = asm('g3p', root, { title: "Salida de G3P", sub: "un azúcar de 3 carbonos por cada 3 CO₂; dos forman una glucosa" });
    const g3 = token(gg, 'c3r', 'G3P');
    const onRing = (d, out, rr = R) => out.set(C0.x + rr * Math.sin(TAU * d), C0.y + rr * Math.cos(TAU * d), 0);   // d: clockwise from the top
    const coA = V(X - 4.8, 5.2, 0), coB = V(X - 0.3, C0.y + R, 0.3);
    const enA = V(X + 6.2, 2.4, 0), enB = onRing(0.25, V(), R + 0.1), rgA = V(X - 6.2, -2.4, 0), rgB = onRing(0.75, V(), R + 0.1);
    const gA = onRing(0.5, V(), R), gB = V(X + 1.5, -5.6, 0);
    const pent = [0, 1, 2, 3, 4].map(k => V(0.32 * Math.cos(k * TAU / 5 + 0.3), 0.32 * Math.sin(k * TAU / 5 + 0.3), 0));
    labels.push(mark('CO₂', () => V(X - 4.8, 5.7, 0)), mark('rubisco', () => V(X + 1.35, C0.y + R + 0.6, 0)),
      mark('reduction', () => onRing(0.25, V(), R + 1.2)), mark("ATP, NADPH", () => V(X + 6.2, 2.9, 0)),
      mark('regeneration', () => onRing(0.75, V(), R + 1.5)), mark('ATP', () => V(X - 6.2, -1.9, 0)),
      mark("G3P → azúcar", () => V(X + 1.5, -6.1, 0)), mark('3-carbon', () => onRing(0.38, V(), R - 1.0)), mark('5-carbon', () => onRing(0.86, V(), R - 1.0)));
    const t = V();
    ups.push(s => {
      const u = M.calvinU(s.c);
      toks.forEach((T, k) => {
        const d = M.loop(u + k / nT, 1); onRing(d, T.g.position);
        const five = d > 0.5 || d < 0.04;
        T.b.forEach((b, i) => { b.visible = five || i < 3; if (five) b.position.copy(pent[i]); else { t.set(Math.cos(TAU * d), -Math.sin(TAU * d), 0); b.position.copy(t).multiplyScalar((i - 1) * 0.34); } });
      });
      co2s.forEach((g, k) => fly(g, coA, coB, M.loop(u * 3 + k / 3, 1) < 0.7 ? M.loop(u * 3 + k / 3, 1) / 0.7 : 0, 0.5));
      ens.forEach((g, k) => { const v = M.loop(u * 3 + k / 9, 1); if (k % 3 === 2) fly(g, rgA, rgB, v, -0.4); else fly(g, enA, enB, v, 0.4); });
      fly(g3, gA, gB, win(u, 0.1, 0.6));
    });
  }

  // ---------- 3.5 glycolysis, pyruvate oxidation and the Krebs cycle ----------
  {
    const X = ST.krebs, S = M.RSTAGE;
    const mg = asm('membK', root, { title: "Las dos membranas de la mitocondria", sub: "el piruvato es transportado hacia la matriz" });
    for (const x of [-0.25, 0.35]) part(mg, box(0.22, 8.5, 2.4, 0.08), { pal: 'base', tone: 'lo', name: x < 0 ? "Membrana externa" : "Membrana interna", pos: [X + x, 0, -0.4] });
    const gg = asm('glycolysis', root, { title: "Glucólisis", sub: `en el citosol: glucosa → 2 piruvato, neto ${M.RESP.glycolysis.atpOut - M.RESP.glycolysis.atpIn} ATP y ${M.RESP.glycolysis.nadh} NADH` });
    const gb = Array.from({ length: 6 }, () => ball(gg, 0.2, 'ink', "Carbono", [0, 0, 0], 'hi'));
    const inv = [0, 1].map(() => token(gg, 'atp', "ATP invertido")), pay = [0, 1, 2, 3].map(() => token(gg, 'atp', "ATP producido")), gN = [0, 1].map(() => token(gg, 'nadh', 'NADH'));
    const og = asm('oxid', root, { title: "Oxidación del piruvato", sub: "cada piruvato pierde un CO₂ y se convierte en acetil-CoA, produciendo NADH" });
    const oC = [0, 1].map(() => token(og, 'co2', 'CO₂')), oN = [0, 1].map(() => token(og, 'nadh', 'NADH'));
    const kg = asm('krebs', root, { title: "El ciclo de Krebs", sub: "en la matriz: el grupo acetilo se oxida a 2 CO₂; da dos vueltas por glucosa" });
    const K0 = V(X + 4.4, 0.3, 0), KR = 2.3;
    part(kg, new THREE.TorusGeometry(KR, 0.05, 10, 100), { pal: 'dark', tone: 'lo', name: "El ciclo", pos: K0.toArray() });
    const kb = Array.from({ length: 6 }, () => ball(kg, 0.18, 'ink', "Carbono", [0, 0, 0], 'hi'));
    const kC = [0, 1].map(() => token(kg, 'co2', 'CO₂')), kN = [0, 1, 2].map(() => token(kg, 'nadh', 'NADH')), kF = token(kg, 'nadh', 'FADH₂'), kA = token(kg, 'atp', 'ATP');
    const G0 = V(X - 5.6, 0.3, 0), hex = k => V(0.45 * Math.cos(k * TAU / 6), 0.45 * Math.sin(k * TAU / 6), 0);
    const ringAt = (d, rr = KR) => V(K0.x + rr * Math.sin(TAU * d), K0.y + rr * Math.cos(TAU * d), 0);
    const P1 = [V(X - 1.8, 1.4, 0), V(X + 1.4, 1.4, 0)], P2 = [V(X - 1.8, -0.9, 0), V(X + 1.4, -0.9, 0)];
    const top = ringAt(0), wait = V(X + 1.6, -2.6, 0);
    const up = (p, dx, dy) => V(p.x + dx, p.y + dy, 0.3);
    labels.push(mark('glycolysis', () => V(X - 5.6, -2.0, 0)), mark('cytosol', () => V(X - 5.6, 4.2, 0)), mark('matrix', () => V(X + 4.4, 4.2, 0)),
      mark("Ciclo de Krebs", () => K0.clone().add(V(0, -0.3, 0))), mark("oxidación del piruvato", () => V(X + 1.5, 2.3, 0)),
      mark('glucose', () => V(X - 5.6, 1.2, 0)), mark("segunda acetil-CoA: la siguiente vuelta", () => V(X + 1.6, -3.2, 0)));
    const tmp = V();
    ups.push(s => {
      const u = M.respU(s.c);
      const pop = Math.max(Math.min(1, u * 20, (1 - u) * 20), 1e-3);
      // glucose: a ring of six, split into two rows of three that cross into the matrix
      const sp = M.step(u, S.invest, S.split), mv = M.step(u, S.split, S.enter);
      gb.forEach((b, i) => {
        const row = i < 3 ? P1 : P2, j = i % 3;
        tmp.lerpVectors(row[0], row[1], mv).add(V((j - 1) * 0.42, 0, 0));
        b.position.lerpVectors(G0.clone().add(hex(i)), tmp, sp);
        b.scale.setScalar(pop);
        b.visible = !(j === 2 && u > S.oxid);                       // the third carbon leaves as CO₂
        if (i < 3 && u > S.krebs) b.visible = false;                 // the first acetyl has joined the cycle
        if (i >= 3 && u > S.oxid) { b.position.lerp(V(wait.x + (j - 0.5) * 0.42, wait.y, 0), M.step(u, S.oxid, S.krebs)); }
      });
      inv.forEach((g, k) => fly(g, V(G0.x - 2.4, G0.y + 2.4 - k * 0.6, 0.3), G0, win(u, 0.01 + k * 0.03, S.invest)));
      pay.forEach((g, k) => fly(g, G0, up(G0, -2.2 + k * 0.5, -2.8), win(u, S.split + k * 0.02, S.payoff + 0.05)));
      gN.forEach((g, k) => fly(g, G0, up(G0, 1.4 + k * 0.5, -2.6), win(u, S.split + 0.03, S.payoff + 0.06)));
      [P1, P2].forEach((row, k) => { fly(oC[k], up(row[1], 0.42, 0), up(row[1], 1.4, k ? -1.4 : 1.8), win(u, S.enter, S.oxid + 0.06)); fly(oN[k], up(row[1], 0, 0), up(row[1], 0.4, k ? -1.6 : 2.6), win(u, S.enter + 0.03, S.krebs)); });
      // the cycle: four carbons wait at the top; two join; the six go round, two leave as CO₂, four come back
      const kt = M.step(u, S.krebs, S.end), d = kt;
      const nC = u < S.krebs ? 4 : 6 - (d > 0.25 ? 1 : 0) - (d > 0.5 ? 1 : 0);
      const ctr = u < S.krebs ? top : ringAt(d);
      kb.forEach((b, i) => {
        b.visible = i < nC; b.scale.setScalar(pop);
        b.position.copy(ctr).add(V(0.36 * Math.cos(i * TAU / nC + 1), 0.36 * Math.sin(i * TAU / nC + 1), 0.15));
      });
      if (u > S.oxid && u < S.krebs) { const a = M.step(u, S.oxid, S.krebs); for (let i = 0; i < 2; i++) { const b = gb[i]; b.position.lerp(top, a); } }
      const ev = (f, a) => win(kt, a, a + 0.18);
      [0.25, 0.5].forEach((a, k) => fly(kC[k], ringAt(a), ringAt(a, KR + 2.0), ev(kt, a)));
      [0.2, 0.45, 0.85].forEach((a, k) => fly(kN[k], ringAt(a), ringAt(a + 0.04, KR - 1.5), ev(kt, a)));
      fly(kF, ringAt(0.62), ringAt(0.66, KR - 1.5), ev(kt, 0.62)); fly(kA, ringAt(0.72), ringAt(0.72, KR + 1.6), ev(kt, 0.72));
    });
  }

  // ---------- 3.5 the electron transport chain: the inner mitochondrial membrane ----------
  {
    const X = ST.etc;
    const T = membraneScene(root, asm, labels, ups, {
      at: [X, 0, 0], hi: 1, width: 15, hiName: "espacio intermembranal: H⁺ alto", lowName: "matriz: H⁺ bajo",
      memb: { key: 'membM', title: "Membrana mitocondrial interna", sub: "está plegada en crestas, que le dan una gran superficie" },
      complexes: [
        { key: 'cI', title: "Complejo I", short: 'I', sub: "toma electrones del NADH y bombea H⁺", x: -5.6, w: 1.8, h: 2.6, pump: true },
        { key: 'cII', title: "Complejo II", short: 'II', sub: "toma electrones del FADH₂; no bombea ninguno", x: -3.3, w: 1.1, h: 1.3, y: -0.45, labelY: -1.6 },
        { key: 'cIII', title: "Complejo III", short: 'III', sub: "bombea H⁺", x: -0.9, w: 1.6, h: 2.4, pump: true },
        { key: 'cIV', title: "Complejo IV", short: 'IV', sub: "entrega los electrones al O₂, el aceptor final, y bombea H⁺", x: 2.3, w: 1.6, h: 2.4, pump: true },
      ],
      syn: { key: 'synthM', sub: "los H⁺ que regresan a la matriz la hacen girar; cada giro produce 3 ATP", x: 5.9, c: 8 },
      eKey: { key: 'eM', title: "Electrones", sub: "del NADH y el FADH₂, por la cadena hasta el O₂" },
      hKey: { key: 'hM', title: "Protones (H⁺)", sub: "bombeados al espacio intermembranal; regresan solo por la ATP sintasa" },
      paths: [
        { n: 5, pts: [[-6.0, -2.2], [-5.8, -0.5], [-5.3, 0.1], [-3.6, 0.05], [-1.2, 0.1], [-0.8, 0.6], [0.3, 1.3], [1.9, 1.2], [2.2, 0.3], [2.4, -0.6], [2.8, -1.9]] },
        { n: 2, run: M.MEMB.run * 0.7, pts: [[-3.5, -2.0], [-3.3, -0.6], [-2.7, 0.0], [-1.2, 0.1]] },
      ],
    });
    const og = asm('oxygen', root, { title: "Oxígeno, el aceptor final de electrones", sub: "O₂ + 4 e⁻ + 4 H⁺ → 2 H₂O" });
    const o2 = token(og, 'o2', 'O₂'), h2o = token(og, 'h2o', 'H₂O');
    const ng = asm('nadhM', root, { title: "NADH y FADH₂", sub: "de la glucólisis y el ciclo de Krebs: traen los electrones" });
    const nadh = token(ng, 'nadh', 'NADH'), fadh = token(ng, 'nadh', 'FADH₂');
    const OA = T.P(4.2, -3.6, T.cz + 0.6), OB = T.P(2.8, -1.9, T.cz + 0.9), OC = T.P(1.4, -3.9, T.cz + 0.6);
    const NA = T.P(-7.2, -3.6, T.cz + 0.6), NB = T.P(-6.0, -2.2, T.cz + 0.9), FA = T.P(-4.2, -3.8, T.cz + 0.6), FB = T.P(-3.5, -2.0, T.cz + 0.9);
    const mt = mitochondrion(asm('mitoM', root, { title: "Dónde estamos", sub: "un trozo de una cresta, la membrana interna plegada" }), [X - 5.0, 4.4, -2]);
    mt.scale.setScalar(0.5);
    labels.push(mark('O₂', () => T.P(4.6, -3.3, T.cz + 0.6)), mark('H₂O', () => T.P(1.0, -4.3, T.cz + 0.6)), mark('NADH', () => T.P(-7.4, -3.2, T.cz + 0.6)), mark('FADH₂', () => T.P(-4.2, -4.3, T.cz + 0.6)));
    ups.push(s => {
      const u = M.loop(s.c, 4);
      fly(o2, OA, OB, win(u, 0.0, 0.45)); fly(h2o, OB, OC, win(u, 0.5, 0.95));
      fly(nadh, NA, NB, M.loop(s.c / 1.6, 1)); fly(fadh, FA, FB, M.loop(s.c / (M.MEMB.run * 0.35), 1));
    });
  }

  // ---------- 3.5 fermentation: without O₂, NAD⁺ is regenerated by dumping electrons on pyruvate ----------
  {
    const X = ST.ferment;
    const gg = asm('fermGly', root, { title: "Glucólisis", sub: `glucosa → 2 piruvato: ${M.FERM.atp} ATP; necesita NAD⁺ para continuar` });
    part(gg, box(2.2, 1.7, 1.4, 0.25), { pal: 'paper', tone: 'mid', name: "Glucólisis", pos: [X - 5, 0.2, 0] });
    const fg = asm('fermStation', root, { title: "Fermentación", sub: "el piruvato toma los electrones del NADH: lactato (músculo) o etanol + CO₂ (levadura)" });
    part(fg, box(2.2, 1.7, 1.4, 0.25), { pal: 'paper', tone: 'mid', name: "Fermentación", pos: [X + 1.0, 0.2, 0] });
    const lg = asm('nadLoop', root, { title: "El transportador de NAD⁺", sub: "NAD⁺ → NADH en la glucólisis, NADH → NAD⁺ en la fermentación, una y otra vez" });
    const nTk = M.FERM.tokens, tk = Array.from({ length: nTk }, () => ({ full: ball(lg, 0.2, 'blue', "NADH (cargado)", [0, 0, 0], 'hi'), empty: ball(lg, 0.2, 'paper', "NAD⁺ (vacío)", [0, 0, 0], 'hi') }));
    const L0 = V(X - 2, 0.2, 0.2), La = 3.0, Lb = 1.8;
    const track = []; for (let k = 0; k <= 96; k++) track.push(V(L0.x + La * Math.cos(k * TAU / 96), L0.y + Lb * Math.sin(k * TAU / 96), 0.2));
    part(lg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(track, true), 160, 0.035, 8, true), { pal: 'dark', tone: 'lo', name: "El bucle" });
    const glc = token(gg, 'glc', "Glucosa"), atp = [0, 1].map(() => token(gg, 'atp', 'ATP'));
    const pyr = [0, 1].map(() => token(gg, 'c3', "Piruvato")), lac = [0, 1].map(() => token(fg, 'c3r', "Lactato"));
    const yb = asm('yieldBars', root, { title: "ATP por glucosa", sub: `fermentación ${M.FERM.atp}; respiración aeróbica unos ${M.ATP_TOTAL}` });
    const BB = graphBoard(root, { at: [X + 4.4, -3.2, 0], x: [0, 2], y: [0, 34], unit: [1.3, 0.19], grid: [0.5, 4], ticks: [1, 8] });
    const bf = bars(BB, yb, 2, { pal: 'red', tone: 'mid', opacity: 1, name: "ATP por glucosa" }); bf.set([[0.2, 0.8, M.FERM.atp], [1.2, 1.8, M.ATP_TOTAL]]);
    const GA = V(X - 7.6, 3.0, 0.4), GB = V(X - 5, 0.2, 0.8), AB = [V(X - 6.4, 3.6, 0.4), V(X - 5.4, 3.8, 0.4)];
    const PA = V(X - 3.6, 0.2, 0.3), PB = V(X - 0.4, 0.2, 0.3), LA = V(X + 2.4, 0.2, 0.3), LB = V(X + 2.4, -2.9, 0.4);
    labels.push(...BB.tickLabels({ xTicks: false, xName: ' ', yName: 'ATP' }),
      mark('fermentation', () => BB.P(0.5, M.FERM.atp).add(V(0, 0.35, 0))), mark("con O₂", () => BB.P(1.5, M.ATP_TOTAL).add(V(0, 0.35, 0))),
      mark('glycolysis', () => V(X - 5, -1.1, 0.8)), mark('fermentation', () => V(X + 1.0, -1.1, 0.8)),
      mark('NADH', () => V(L0.x, L0.y + Lb + 0.45, 0.2)), mark('NAD⁺', () => V(L0.x, L0.y - Lb - 0.45, 0.2)),
      mark('glucose', () => V(X - 7.6, 3.5, 0.4)), mark('lactate', () => V(X + 2.4, -3.5, 0.4)), mark('pyruvate', () => V(X - 2, 0.75, 0.3)));
    ups.push(s => {
      const u = M.fermU(s.c);
      tk.forEach((T, k) => {
        const a = TAU * (k / nTk - u), x = Math.cos(a), y = Math.sin(a);   // clockwise: along the top from glycolysis to fermentation
        for (const m of [T.full, T.empty]) m.position.set(L0.x + La * x, L0.y + Lb * y, 0.2);
        T.full.visible = y > 0; T.empty.visible = y <= 0;
      });
      fly(glc, GA, GB, win(u, 0.0, 0.3));
      atp.forEach((g, k) => fly(g, GB, AB[k], win(u, 0.3 + k * 0.05, 0.6 + k * 0.05)));
      pyr.forEach((g, k) => fly(g, PA, PB, win(u, 0.3 + k * 0.25, 0.6 + k * 0.25)));
      lac.forEach((g, k) => fly(g, LA, LB, win(u, 0.6 + k * 0.2, 0.85 + k * 0.15)));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
