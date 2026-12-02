// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Membranes are bilayers of phospholipid heads; signals are red, a second actor (a relay, a G protein, a homolog) blue.
// Data (glucose, labour, DNA per cell, cyclin) is drawn on graph paper from the calculus kit.
import * as THREE from 'three';
import { graphBoard, liveCurve, curve, dot, putAt, rod, setRod, region, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat, liveTube, TONE } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { comm: 0, recv: 26, path: 52, change: 78, neg: 102, pos: 126, cycle: 152, mitosis: 178, reg: 202, cancer: 228 };
const TAU = Math.PI * 2;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const lerp = (a, b, u) => a + (b - a) * u;
const vl = (out, a, b, u) => out.copy(a).lerp(b, u);
// a mesh that isn't made by part(): pickable and lit like one
const tag = (m, name, tone = 'mid') => { Object.assign(m.userData, { part: name, tone: TONE[tone], baseTone: TONE[tone], home: null, ex: V() }); return m; };
const M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), S1 = V(1, 1, 1), tmp = V(), tmp2 = V();
// many copies of one small solid, placed by set(i, x, y, z, s)
function many(parent, geo, n, { pal = 'red', tone = 'mid', name } = {}) {
  const m = tag(new THREE.InstancedMesh(geo, shadeMat(pal), n), name, tone); m.frustumCulled = false; parent.add(m);
  m.put = (i, x, y, z, s = 1) => { M4.compose(tmp.set(x, y, z), Q0, S1.set(s, s, s)); m.setMatrixAt(i, M4); };
  m.done = () => { m.instanceMatrix.needsUpdate = true; };
  return m;
}
// ponytail: a rounded box per cell, not a soft body; good enough for a sheet of up to a few dozen cells
const unitBox = box(1, 1, 1, 0.3), ball = new THREE.SphereGeometry(1, 24, 16), smallBall = new THREE.SphereGeometry(1, 12, 8);
const capsule = new THREE.CapsuleGeometry(0.5, 1, 6, 12);       // radius 0.5, total length 2: scale (2r, L/2, 2r)

// a strip of plasma membrane, w wide (x) and d deep (z), centred at (cx, y): two layers of phospholipid heads
// round a band of tails. Returns the y of its outer and inner faces.
function bilayer(parent, cx, y, w, d, name = "Bicapa de fosfolípidos") {
  const sp = 0.3, nx = Math.round(w / sp), nz = Math.round(d / sp);
  const heads = many(parent, smallBall, nx * nz * 2, { pal: 'paper', tone: 'lo', name });
  let k = 0;
  for (const yy of [y + 0.3, y - 0.3]) for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++)
    heads.put(k++, cx - w / 2 + (i + 0.5) * sp, yy, -d / 2 + (j + 0.5) * sp, 0.14);
  heads.done();
  part(parent, new THREE.BoxGeometry(w, 0.42, d), { pal: 'base', tone: 'faint', name, pos: [cx, y, 0] });
  return { out: y + 0.45, in: y - 0.45 };
}
// a seven-helix receptor through the membrane at (x, y): set(b) bends it as a ligand binds (b from 0 to 1)
function gpcr(parent, x, y, name = "Receptor") {
  const g = new THREE.Group(); g.position.set(x, y, 0); parent.add(g);
  const helix = cyl(0.15, 1.5, 16);
  const hs = Array.from({ length: 7 }, (_, i) => {
    const a = i / 7 * TAU, m = part(g, helix, { pal: 'paper', tone: 'hi', name, pos: [0.36 * Math.cos(a), 0, 0.36 * Math.sin(a)] });
    m.userData.home = null; return { m, a };
  });
  g.set = b => { for (const { m, a } of hs) { m.rotation.set(0.28 * b * Math.sin(a), 0, 0.28 * b * Math.cos(a)); m.position.y = -0.12 * b * Math.cos(a); } };
  return g;
}
// a thin dashed upright on a board (checkpoints, a meal)
function dashUp(B, parent, x, y0, y1, color = COLOR.mid) {
  const seg = [], n = 18;
  for (let k = 0; k < n; k++) { const a = lerp(y0, y1, k / n), b = lerp(y0, y1, (k + 0.5) / n); seg.push(...B.P(x, a, 0.01).toArray(), ...B.P(x, b, 0.01).toArray()); }
  return lines(parent, seg, color);
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const red = shadeMat('red'), paper = shadeMat('paper'), blue = shadeMat('blue');

  // ---------- 4.1 three distances ----------
  {
    const X = ST.comm, flat = (g, x, y, w, h, name, pal = 'paper') => part(g, unitBox, { pal, tone: 'mid', name, pos: [x, y, 0] }).scale.set(w, h, 0.6);
    // direct contact: two cells joined by gap junctions; small molecules pass straight through
    const cg = asm('contact', root, { title: "Contacto directo", sub: "uniones comunicantes (plasmodesmos en las plantas) o proteínas de superficie en contacto" });
    const cx = X - 4.6, cy = 3.0;
    flat(cg, cx - 1.25, cy, 2.3, 1.9, "Célula"); flat(cg, cx + 1.25, cy, 2.3, 1.9, "Célula vecina");
    for (const y of [-0.5, 0, 0.5]) part(cg, cyl(0.1, 0.5, 14).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'hi', name: "Unión comunicante", pos: [cx, cy + y, 0.12] });
    const cm = many(cg, smallBall, 9, { name: "Iones y moléculas pequeñas" });
    // signalling by touch: matching surface molecules where two cells (an immune cell and its target) meet
    const sg = asm('touch', root, { title: "Contacto en la superficie", sub: "una proteína de membrana de una célula se une a un receptor de la otra" });
    flat(sg, cx - 1.25, cy - 2.4, 2.3, 1.6, "Célula presentadora de antígeno"); flat(sg, cx + 1.25, cy - 2.4, 2.3, 1.6, "Linfocito T colaborador", 'base');
    for (const y of [cy - 2.75, cy - 2.05]) { part(sg, box(0.22, 0.26, 0.3, 0.05), { pal: 'red', tone: 'hi', name: "Proteína de superficie", pos: [cx - 0.08, y, 0.1] }); part(sg, box(0.22, 0.26, 0.3, 0.05), { pal: 'blue', tone: 'hi', name: "Receptor", pos: [cx + 0.14, y, 0.1] }); }
    // local: a cell secretes a signal that diffuses to its neighbours
    const lg = asm('local', root, { title: "Señalización local", sub: "se secreta, se difunde y actúa sobre células cercanas (paracrina; la sinapsis es el caso más cercano)" });
    const lx = X + 3.9, ly = 1.9, src = part(lg, ball, { pal: 'paper', tone: 'mid', name: "Célula secretora", pos: [lx, ly, 0] }); src.scale.set(0.9, 0.9, 0.45);
    const NB = [[-2.4, 0.4], [2.4, -0.3], [0.3, 2.3], [-0.4, -2.3]];
    for (const [dx, dy] of NB) {
      const m = part(lg, ball, { pal: 'paper', tone: 'mid', name: "Célula blanco", pos: [lx + dx, ly + dy, 0] }); m.scale.set(0.7, 0.7, 0.4);
      const u = V(-dx, -dy, 0).normalize();
      part(lg, smallBall, { pal: 'blue', tone: 'hi', name: "Receptor", pos: [lx + dx + u.x * 0.66, ly + dy + u.y * 0.66, 0.15] }).scale.setScalar(0.11);
    }
    const LN = 20, lm = many(lg, smallBall, LN, { name: "Regulador local" });
    const ldir = Array.from({ length: LN }, (_, k) => k * 2.399963);       // golden-angle spread of directions
    // long-distance: a gland cell secretes a hormone into the blood; only a cell with its receptor responds
    const eg = asm('endocrine', root, { title: "Señalización a larga distancia", sub: "una hormona transportada por la sangre (endocrina)" });
    const ex = X, ey = -4.6, wall = new THREE.BoxGeometry(5.6, 0.12, 0.7);
    part(eg, wall, { pal: 'base', tone: 'mid', name: "Pared del vaso sanguíneo", pos: [ex, ey + 0.55, 0] }); part(eg, wall, { pal: 'base', tone: 'mid', name: "Pared del vaso sanguíneo", pos: [ex, ey - 0.55, 0] });
    const gl = part(eg, ball, { pal: 'paper', tone: 'mid', name: "Célula glandular", pos: [ex - 1.9, ey + 1.75, 0] }); gl.scale.set(0.8, 0.65, 0.4);
    const tc = part(eg, ball, { pal: 'paper', tone: 'mid', name: "Célula blanco (tiene el receptor)", pos: [ex + 1.9, ey - 1.75, 0] }); tc.scale.set(0.8, 0.65, 0.4);
    const nc = part(eg, ball, { pal: 'base', tone: 'lo', name: "Célula no blanco (sin receptor)", pos: [ex - 0.6, ey - 1.75, 0] }); nc.scale.set(0.8, 0.65, 0.4);
    part(eg, smallBall, { pal: 'blue', tone: 'hi', name: "Receptor", pos: [ex + 1.9, ey - 1.12, 0.12] }).scale.setScalar(0.12);
    const HN = 6, hm = many(eg, smallBall, HN, { name: "Hormona" });
    // a hormone's path: out of the gland, down into the vessel, carried right, out to the target
    const hp = [V(ex - 1.9, ey + 1.3, 0.2), V(ex - 1.9, ey + 0.1, 0.2), V(ex + 1.9, ey - 0.1, 0.2), V(ex + 1.9, ey - 1.0, 0.2)], hl = [1.2, 3.8, 0.9], hsum = 5.9;
    const along = (u, out) => { let d = u * hsum; for (let i = 0; i < 3; i++) { if (d <= hl[i] || i === 2) return out.copy(hp[i]).lerp(hp[i + 1], Math.min(d / hl[i], 1)); d -= hl[i]; } return out; };
    labels.push(mark("Contacto directo", () => V(cx - 2.4, cy + 1.6, 0), 'board'), mark("Local", () => V(lx - 0.5, ly + 3.5, 0), 'board'), mark('Long-distance', () => V(ex - 3.2, ey + 2.9, 0), 'board'),
      mark("uniones comunicantes", () => V(cx, cy + 1.25, 0.3)), mark("por contacto", () => V(cx, cy - 3.6, 0.3)), mark('blood', () => V(ex + 2.35, ey, 0.4)), mark('target', () => V(ex + 1.9, ey - 2.7, 0)), mark("sin receptor", () => V(ex - 0.6, ey - 2.7, 0)));
    ups.push(s => {
      const t = M.local(s, M.COMM);
      for (let k = 0; k < 9; k++) {                                     // through the three channels, staggered
        const u = ((t / M.COMM.run + k / 9) % 1), y = [-0.5, 0, 0.5][k % 3];
        cm.put(k, lerp(cx - 1.9, cx + 1.9, u), cy + y + 0.08 * Math.sin(u * 9 + k), 0.42, 0.09);
      }
      cm.done();
      for (let k = 0; k < LN; k++) {                                    // spreading as √(time): diffusion
        const age = ((t / M.COMM.run + k / LN) % 1), r = 0.95 + 1.6 * Math.sqrt(age), a = ldir[k];
        lm.put(k, lx + r * Math.cos(a), ly + r * Math.sin(a), 0.4, 0.085 * (1 - 0.6 * age));
      }
      lm.done();
      for (let k = 0; k < HN; k++) { along((t / M.COMM.run + k / HN) % 1, tmp2); hm.put(k, tmp2.x, tmp2.y, tmp2.z, 0.1); }
      hm.done();
    });
  }

  // ---------- 4.2 reception: a membrane receptor and an intracellular one ----------
  {
    const X = ST.recv, my = 1.6, mem = bilayer(asm('membrane', root, { title: "Membrana plasmática", sub: "una bicapa de fosfolípidos: las señales solubles en agua no pueden atravesarla" }), X, my, 11, 2.4);
    const rg = asm('receptor', root, { title: "Receptor de membrana", sub: "se une a un ligando soluble en agua por fuera; cambia de forma por dentro" });
    const R = gpcr(rg, X - 2.6, my);
    const lg = asm('ligand', root, { title: "Ligando", sub: "la molécula señal; encaja en el sitio de unión de un receptor" });
    const lig = part(lg, ball, { pal: 'red', tone: 'hi', name: "Ligando" }); lig.scale.setScalar(0.32); lig.userData.home = null;
    const relay = part(rg, box(0.8, 0.5, 0.6, 0.15), { pal: 'blue', tone: 'hi', name: "Proteína de relevo (comienza la transducción)" }); relay.userData.home = null;
    // a steroid crosses the bilayer and binds a receptor in the cytoplasm; the pair binds DNA as a transcription factor
    const sg = asm('steroid', root, { title: "Hormona esteroide", sub: "pequeña y no polar: se difunde a través de la bicapa" });
    const ster = new THREE.Group(); sg.add(ster);
    for (const [dx, dy] of [[-0.22, 0], [0, 0.13], [0.22, 0], [0.44, 0.13]]) part(ster, new THREE.CylinderGeometry(0.15, 0.15, 0.16, 6).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "Esteroide", pos: [dx - 0.11, dy, 0] });
    const ig = asm('intracellular', root, { title: "Receptor intracelular", sub: "en el citoplasma o en el núcleo; con su hormona, un factor de transcripción" });
    const ir = part(ig, box(1.0, 0.55, 0.7, 0.18), { pal: 'blue', tone: 'hi', name: "Receptor intracelular" }); ir.userData.home = null;
    const dg = asm('dna', root, { title: "ADN", sub: "un gen que el complejo hormona–receptor activa" });
    for (const ph of [0, Math.PI]) {
      const pts = Array.from({ length: 80 }, (_, i) => { const u = i / 79, a = u * 5 * TAU + ph; return V(X + 0.6 + u * 4.2, -2.9 + 0.22 * Math.cos(a), 0.22 * Math.sin(a)); });
      part(dg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 200, 0.05, 8), { pal: 'ink', tone: 'mid', name: "ADN" });
    }
    const mrna = part(dg, cyl(0.04, 1, 8).rotateZ(Math.PI / 2), { pal: 'red', tone: 'mid', name: "ARNm en formación" }); mrna.userData.home = null;
    const rHome = V(X + 2.6, -0.4, 0.3), rDNA = V(X + 2.4, -2.45, 0.3), sTop = V(X + 2.6, 4.2, 0.3), sIn = V(X + 2.6, -0.02, 0.3);
    labels.push(mark("fuera de la célula", () => V(X - 5.2, my + 1.6, 0), 'board'), mark('cytoplasm', () => V(X - 5.2, my - 1.4, 0), 'board'),
      mark('ligand', () => lig.position.clone().add(V(-0.75, 0.15, 0))), mark('steroid', () => ster.position.clone().add(V(0.95, 0.05, 0))),
      mark('relay', () => relay.visible ? relay.position.clone().add(V(-1.0, 0, 0)) : null), mark('DNA', () => V(X + 5.4, -2.9, 0)));
    ups.push(s => {
      const t = M.local(s, M.RECV), b = M.recvBound(t);
      R.set(b);
      lig.position.set(X - 2.6 + 0.6 * (1 - b) * (t > 5 ? -1 : 1), my + 1.05 + 2.6 * (1 - b), 0);
      relay.position.set(X - 2.6 + 0.2, mem.in - 0.35 - 0.9 * (1 - b), 0.1); relay.material = b > 0.6 ? blue : paper;
      // the steroid: down through the membrane, into its receptor, together to the DNA; then degraded and replaced
      const cross = M.smooth(t, 0.2, 2.6), toDNA = M.smooth(t, 3.4, 5.2), back = M.smooth(t, 7.3, 8.6);
      vl(ster.position, sTop, sIn, cross);
      vl(ir.position, rHome, rDNA, toDNA * (1 - back));
      if (cross >= 1) ster.position.copy(ir.position).add(V(0, 0.4, 0));
      ster.scale.setScalar(Math.max(1 - M.smooth(t, 7.3, 8.2), 1e-3) * M.smooth(t, -0.01, 0.2));
      const tx = M.smooth(t, 5.2, 7.0) * (1 - M.smooth(t, 7.3, 8.3));
      mrna.visible = tx > 0.02; mrna.scale.set(1, Math.max(tx * 2.4, 1e-3), 1); mrna.position.set(X + 2.9 + tx * 1.2, -2.35, 0.35);
      ir.material = toDNA > 0.5 && back < 0.5 ? blue : paper;
    });
  }

  // ---------- 4.3 the cascade ----------
  const tierPos = [];
  {
    const X = ST.path, my = 2.6, P = M.PATH;
    bilayer(asm('pmem', root, { title: "Membrana plasmática", sub: "el receptor, la proteína G y la adenilil ciclasa están en ella o sobre ella" }), X - 0.5, my, 12, 3);
    const rg = asm('gpcr', root, { title: "Receptor acoplado a proteína G", sub: "siete pasos por la membrana" });
    const R = gpcr(rg, X - 4, my);
    const lg = asm('epi', root, { title: "Ligando", sub: "epinefrina, el primer mensajero" });
    const lig = part(lg, ball, { pal: 'red', tone: 'hi', name: "Epinefrina" }); lig.scale.setScalar(0.3); lig.userData.home = null;
    const gg = asm('gprotein', root, { title: "Proteína G", sub: "se activa cuando cambia GDP por GTP" });
    const ga = part(gg, ball, { pal: 'blue', tone: 'hi', name: "Subunidad α de la proteína G" }); ga.scale.set(0.34, 0.3, 0.3); ga.userData.home = null;
    const gbg = part(gg, ball, { pal: 'paper', tone: 'mid', name: "Subunidades β y γ", pos: [X - 3.1, my - 0.75, 0] }); gbg.scale.set(0.3, 0.26, 0.3);
    const ag = asm('ac', root, { title: "Adenilil ciclasa", sub: "una enzima: ATP → AMPc" });
    const AC = V(X - 1.4, my, 0);
    for (const dz of [-0.2, 0.2]) part(ag, cyl(0.22, 1.5, 18), { pal: 'paper', tone: 'hi', name: "Adenilil ciclasa", pos: [AC.x, my, dz] });
    const acCat = part(ag, box(0.9, 0.45, 0.8, 0.15), { pal: 'paper', tone: 'hi', name: "Dominio catalítico", pos: [AC.x, my - 0.95, 0] });
    const cg = asm('camp', root, { title: "AMPc", sub: "el segundo mensajero: numerosos, pequeños, que se difunden" });
    const CN = 30, cm = many(cg, smallBall, CN, { name: "AMPc" });
    const cdir = Array.from({ length: CN }, (_, k) => [k * 2.399963, 0.12 + 0.88 * Math.sqrt((k * 0.618) % 1)]);
    // the kinase tree: 1 → 3 → 9 kinases → 27 target enzymes
    const keys = [['k1', "Proteína cinasa A", "la primera cinasa, liberada por el AMPc"], ['k2', "Cinasas, segundo nivel", "cada una fosforilada, y por tanto activada, por la de arriba"], ['k3', "Cinasas, tercer nivel", "cada una fosforila a varias de la siguiente"], ['targets', "Enzimas blanco", "glucógeno fosforilasa: glucógeno → glucosa"]];
    const TY = [0.55, -0.85, -2.25, -3.6], SP = [0, 2.4, 0.8, 0.267], cx0 = X + 1.4;
    const tiers = M.TIER_N.map((n, k) => {
      const g = asm(keys[k][0], root, { title: keys[k][1], sub: keys[k][2] });
      const geo = k < 3 ? box([0.7, 0.55, 0.42][k], [0.48, 0.4, 0.32][k], 0.4, 0.1) : new THREE.SphereGeometry(0.11, 14, 10);
      const items = Array.from({ length: n }, (_, i) => {
        const p = V(cx0 + (i - (n - 1) / 2) * SP[k], TY[k], 0), m = part(g, geo, { pal: 'paper', tone: k < 3 ? 'hi' : 'mid', name: keys[k][1], pos: p.toArray() });
        const ph = k < 3 ? part(g, smallBall, { pal: 'ink', tone: 'hi', name: "Fosfato", pos: [p.x + [0.36, 0.28, 0.22][k], p.y + 0.2, 0.15] }) : null;
        if (ph) { ph.userData.home = null; ph.scale.setScalar(0.001); }
        return { m, ph, p };
      });
      tierPos.push(items.map(it => it.p));
      return { g, items };
    });
    const seg = [];
    for (let k = 1; k < 4; k++) tierPos[k].forEach((p, i) => { const q = tierPos[k - 1][Math.floor(i / M.PATH.branch)]; seg.push(q.x, q.y - 0.2, -0.05, p.x, p.y + 0.18, -0.05); });
    lines(root, seg, COLOR.lo);
    const GH = V(X - 3.4, my - 0.75, 0), GA = V(AC.x - 0.55, my - 0.8, 0);
    labels.push(mark('outside', () => V(X - 6.6, my + 1.3, 0), 'board'), mark('cytoplasm', () => V(X - 6.6, my - 1.2, 0), 'board'),
      mark('receptor', () => V(X - 5.1, my + 1.2, 0.4)), mark("Proteína G", () => ga.position.clone().add(V(-0.9, -0.5, 0))), mark("adenilil ciclasa", () => V(AC.x + 0.1, my + 1.35, 0.3)),
      mark('cAMP', () => V(AC.x - 0.4, my - 2.1, 0.3)), mark('kinase', () => V(cx0 + 1.1, TY[0], 0)), mark('×3', () => V(cx0 + 3.5, TY[1], 0)), mark('×9', () => V(cx0 + 4.4, TY[2], 0)), mark('×27', () => V(cx0 + 4.4, TY[3], 0)));
    ups.push(s => {
      const t = M.local(s, M.PATH), on = M.pathOn(t), b = M.smooth(t, ...P.bind) * on;
      R.set(b);
      lig.position.set(X - 4, my + 1.1 + 2.4 * (1 - b), 0);
      const gm = M.smooth(t, ...P.gprot) * on;
      vl(ga.position, GH, GA, gm); ga.material = gm > 0.5 ? blue : paper;
      acCat.material = gm > 0.9 ? red : paper;
      const ca = M.campOn(t);
      for (let k = 0; k < CN; k++) {
        const [a, r] = cdir[k], rr = r * 1.4 * ca, life = M.smooth(t, P.camp[0] + 0.03 * k, P.camp[0] + 0.03 * k + 0.4) * on;
        cm.put(k, AC.x + 0.2 + rr * Math.cos(a) * 1.3, my - 1.5 + rr * Math.sin(a) * 0.45, 0.25 + 0.15 * Math.sin(a * 3), 0.08 * life + 1e-4);
      }
      cm.done();
      tiers.forEach(({ items }, k) => {
        items.forEach(({ m, ph }, i) => {
          const lag = Math.min(i / items.length, 1) * 0.25;                              // a ripple across the tier
          const v = M.smooth(t, P.tiers[k][0] + lag, P.tiers[k][1]) * on;
          m.material = v > 0.5 ? red : paper;
          if (ph) ph.scale.setScalar(Math.max(v, 0.001) * 0.1);
        });
      });
    });
  }

  // ---------- 4.3 changed pathways: normal, blocked, stuck on ----------
  {
    const X = ST.change, cols = [-5.2, 0, 5.2], my = 2.4;
    M.CASES.forEach((C, i) => {
      const x = X + cols[i];
      const g = asm(C.key, root, { title: { normal: "Vía normal", blocked: "Receptor bloqueado", stuck: "Relevo siempre activo" }[C.key], sub: { normal: "activa mientras el ligando está unido, inactiva cuando se va", blocked: "un antagonista (un fármaco o toxina) ocupa el sitio de unión", stuck: "una mutación mantiene activo el relevo sin señal" }[C.key] });
      bilayer(g, x, my, 3.6, 1.8, "Membrana");
      const R = gpcr(g, x, my);
      const lig = part(g, ball, { pal: 'red', tone: 'hi', name: "Ligando" }); lig.scale.setScalar(0.28); lig.userData.home = null;
      const anta = C.key === 'blocked' ? part(g, box(0.62, 0.36, 0.5, 0.12), { pal: 'blue', tone: 'hi', name: "Antagonista en el sitio de unión", pos: [x, my + 1.0, 0] }) : null;
      const relay = part(g, box(0.9, 0.55, 0.6, 0.15), { pal: 'paper', tone: 'hi', name: C.key === 'stuck' ? "Proteína de relevo mutante" : "Proteína de relevo", pos: [x, my - 1.35, 0] });
      const B = graphBoard(g, { at: [x - 1.6, -3.2, 0], x: [0, 8], y: [0, 1.2], unit: [0.4, 2.2], grid: [1, 0.2], ticks: [2, 0.5] });
      const resp = Array.from({ length: 401 }, (_, k) => M.response(C.relay, k * M.CHANGE.run / 400));
      const rf = t => resp[Math.min(Math.round(t / M.CHANGE.run * 400), 400)];
      const rc = liveCurve(B, g, { pal: C.key === 'stuck' ? 'red' : C.key === 'blocked' ? 'blue' : 'ink', r: 0.035, name: "Respuesta" });
      const lc = liveCurve(B, g, { pal: 'dark', r: 0.015, name: "Ligando presente" });
      labels.push(mark(C.name, () => V(x - 1.7, my + 2.5, 0), 'board'), ...(i === 0 ? [mark('response', () => B.P(0, 1.2).add(V(0.85, 0.2, 0)), 'axis'), mark('time', () => B.P(8, 0).add(V(0.4, -0.25, 0)), 'axis')] : []));
      ups.push(s => {
        const t = M.local(s, M.CHANGE), L = M.ligandIn(t), b = C.key === 'blocked' ? 0 : L;
        R.set(b);
        lig.position.set(x - 0.15, my + 0.95 + 2.4 * (1 - L) + (C.key === 'blocked' ? 0.55 * L : 0), 0.15);
        relay.material = C.relay(t) > 0.5 ? (C.key === 'normal' ? blue : C.key === 'stuck' ? red : paper) : paper;
        rc.set(rf, 0, Math.max(t, 0.05)); lc.set(u => M.ligandIn(u) * 1.1, 0, Math.max(t, 0.05));
        if (anta) anta.position.y = my + 1.0;
      });
    });
  }

  // ---------- 4.4 negative feedback: glucose after a meal ----------
  {
    const X = ST.neg;
    const B = graphBoard(root, { at: [X - 4.5, -3.6 - 60 * 0.04, 0], x: [0, 180], y: [60, 240], unit: [0.05, 0.04], grid: [15, 10], ticks: [30, 20] });
    const ng = asm('range', root, { title: "Intervalo normal", sub: `${M.GLU.lo}–${M.GLU.hi} mg/dL, con un valor de referencia de unos ${M.GLU.set}` });
    const band = region(B, ng, { pal: 'dark', opacity: 0.12, name: "Intervalo normal" }); band.set(() => M.GLU.lo, () => M.GLU.hi, 0, 180);
    tag(band, "Intervalo normal", 'faint');
    lines(ng, [...B.P(0, M.GLU.set, 0.012).toArray(), ...B.P(180, M.GLU.set, 0.012).toArray()], COLOR.mid);
    const gg = asm('glucose', root, { title: "Glucosa en sangre", sub: "sube después de la comida y vuelve al valor de referencia" });
    const gc = liveCurve(B, gg, { pal: 'red', r: 0.05, name: "Glucosa" }), gd = dot(gg, { pal: 'red', r: 0.13, name: "Ahora" });
    const ig = asm('insulin', root, { title: "Insulina", sub: "liberada por el páncreas cuando sube la glucosa; se grafica en el eje derecho" });
    const ic = liveCurve(B, ig, { pal: 'blue', r: 0.035, name: "Insulina" }), id = dot(ig, { pal: 'blue', r: 0.1, name: "Ahora" });
    const dg = asm('diabetes', root, { title: "Sin insulina", sub: "diabetes tipo 1: el circuito está roto" });
    const dc = liveCurve(B, dg, { pal: 'dark', r: 0.025, name: "Glucosa, sin insulina" });
    const insY = I => 60 + I;                                   // insulin plotted 1 µU/mL per mg/dL, from 60
    const right = [];
    for (let I = 0; I <= 100; I += 20) right.push({ cls: 'tick', html: `${I}`, at: () => B.P(180, insY(I)).add(V(0.45, 0, 0)) });
    labels.push(...B.tickLabels({ xName: "t (min)", yName: "glucosa (mg/dL)" }).filter(L => L.cls !== 'axis'), ...right,
      mark("<i>t</i> (min)", () => B.P(180, 60).add(V(0.3, -0.5, 0)), 'axis'), mark("glucosa (mg/dL)", () => B.P(0, 240).add(V(1.6, 0.35, 0)), 'axis'), mark("insulina (µU/mL)", () => B.P(180, 160).add(V(0.6, 0.35, 0)), 'axis'),
      mark('meal', () => B.P(0, 60).add(V(0.2, -0.55, 0))), mark("punto de referencia", () => B.P(150, M.GLU.set + 4)), mark("sin insulina", () => B.P(150, M.diabetic(150) + 7)));
    ups.push(s => {
      const t = Math.max(M.gluT(s), 0.5);
      gc.set(M.glucose, 0, t); ic.set(u => insY(M.insulin(u)), 0, t); dc.set(M.diabetic, 0, t);
      putAt(B, gd, t, M.glucose(t), 0.08); putAt(B, id, t, insY(M.insulin(t)), 0.08);
    });
  }

  // ---------- 4.4 positive feedback: labour ----------
  {
    const X = ST.pos, C = V(X + 1.9, 4.8, 0), Rr = 1.9;
    const lg = asm('loop', root, { title: "El bucle", sub: "estiramiento → oxitocina → contracción → más estiramiento" });
    part(lg, new THREE.TorusGeometry(Rr, 0.05, 10, 96), { pal: 'dark', tone: 'mid', name: "Circuito de retroalimentación", pos: C.toArray() });
    const NODES = [["estiramiento del cuello uterino", 90], ["se libera oxitocina", -30], ["el útero se contrae", 210]];
    for (const [, a] of NODES) { const r = a * Math.PI / 180; part(lg, ball, { pal: 'paper', tone: 'hi', name: "Paso", pos: [C.x + Rr * Math.cos(r), C.y + Rr * Math.sin(r), 0] }).scale.setScalar(0.32); }
    const bead = part(lg, ball, { pal: 'red', tone: 'hi', name: "La señal, que crece en cada vuelta" }); bead.userData.home = null;
    const B = graphBoard(root, { at: [X - 2.6, -2.4, 0], x: [0, 9], y: [0, 3.5], unit: [1.0, 1.3], grid: [0.5, 0.5], ticks: [10, 10] });
    const cg = asm('contractions', root, { title: "Contracciones", sub: "cada una más fuerte que la anterior" });
    const cc = liveCurve(B, cg, { pal: 'red', r: 0.045, n: 240, name: "Fuerza de la contracción" });
    const og = asm('oxytocin', root, { title: "Oxitocina", sub: "una hormona de la hipófisis posterior" });
    const oc = liveCurve(B, og, { pal: 'blue', r: 0.035, name: "Nivel de oxitocina" });
    labels.push(...NODES.map(([h, a]) => mark(h, () => { const r = a * Math.PI / 180; return V(C.x + (Rr + 0.95) * Math.cos(r), C.y + (Rr + 0.55) * Math.sin(r), 0); })),
      mark('time', () => B.P(9, 0).add(V(0.4, -0.3, 0)), 'axis'), mark('strength', () => B.P(0, 3.5).add(V(0.9, 0.3, 0)), 'axis'),
      mark("el parto: el circuito se detiene", () => B.P(M.POS.n * M.POS.per * 0.9, 3.25)), mark('oxytocin', () => B.P(1.2, M.oxy(1.2) + 0.35)));
    ups.push(s => {
      const t = M.posT(s), birth = M.POS.n * M.POS.per;
      cc.set(M.contraction, 0, Math.min(Math.max(t, 0.05), 9)); oc.set(M.oxy, 0, Math.min(Math.max(t, 0.05), 9));
      const lap = t < birth ? (t / M.POS.per) % 1 : 0, a = Math.PI / 2 - lap * TAU, k = Math.min(Math.floor(t / M.POS.per), M.POS.n - 1);
      bead.visible = t < birth;
      bead.position.set(C.x + Rr * Math.cos(a), C.y + Rr * Math.sin(a), 0.1); bead.scale.setScalar(0.14 * M.POS.gain ** (k / 1.6));
    });
  }

  // ---------- 4.5 the cell cycle: a wheel and DNA per cell ----------
  {
    const X = ST.cycle, W = V(X, 3.2, 0), Rw = 2.2;
    const angle = h => Math.PI / 2 - h / M.CYCLE_H * TAU;          // clockwise from the top
    M.PHASES.forEach((p, i) => {
      const g = asm(p.key, root, { title: `${p.plain} phase`.replace('M phase', 'M phase (mitosis)'), sub: p.what });
      const a0 = angle(M.START[i] + p.h), arc = p.h / M.CYCLE_H * TAU - 0.05;
      const m = part(g, new THREE.TorusGeometry(Rw, 0.32, 14, 96, arc), { pal: { g1: 'paper', s: 'red', g2: 'paper', m: 'blue' }[p.key], tone: 'hi', name: p.plain, pos: W.toArray() });
      m.rotation.z = a0 + 0.025; m.scale.z = 0.6;
    });
    const zg = asm('g0', root, { title: "G0", sub: "un estado de reposo fuera del ciclo; la mayoría de tus células están aquí" });
    const za = angle(M.START[1] * 0.45), Z = V(W.x + (Rw + 1.6) * Math.cos(za), W.y + (Rw + 1.6) * Math.sin(za), 0);
    part(zg, new THREE.TorusGeometry(0.6, 0.2, 12, 48), { pal: 'base', tone: 'mid', name: "G0", pos: Z.toArray() }).scale.z = 0.6;
    const hand = asm('hand', root, { title: "Ahora", sub: "en qué punto de su ciclo está una célula" });
    const hr = rod(hand, { r: 0.05, pal: 'ink', name: "Manecilla" }), hd = dot(hand, { pal: 'ink', r: 0.2, name: "Esta célula" });
    const B = graphBoard(root, { at: [X - 4.8, -4.4, 0], x: [0, 48], y: [0, 4.5], unit: [0.2, 0.7], grid: [4, 0.5], ticks: [12, 1] });
    const dg = asm('dnaC', root, { title: "ADN por célula", sub: "2C → 4C en S; se reparte a la mitad entre las dos células hijas al final de M" });
    const dc = liveCurve(B, dg, { pal: 'red', r: 0.045, n: 400, name: "Contenido de ADN" }), dd = dot(dg, { pal: 'red', r: 0.13, name: "Ahora" });
    for (const c of [0, 1]) for (let i = 1; i < 4; i++) dashUp(B, root, c * M.CYCLE_H + M.START[i], 0, 4.5, COLOR.lo);
    dashUp(B, root, M.CYCLE_H, 0, 4.5, COLOR.mid);
    labels.push(...B.tickLabels({ xName: 'hours', yName: "ADN por célula (C)" }),
      ...M.PHASES.map((p, i) => mark(p.name, () => { const a = angle(M.START[i] + p.h / 2); return V(W.x + (Rw + 0.85) * Math.cos(a), W.y + (Rw + 0.7) * Math.sin(a), 0); })),
      mark("G<sub>0</sub>", () => Z.clone().add(V(0, 0, 0.4))), mark(`${M.CYCLE_H} h`, () => W.clone().add(V(0, -0.9, 0))),
      ...[0, 1].flatMap(c => M.PHASES.map((p, i) => ({ cls: 'tick', html: p.name, at: () => B.P(c * M.CYCLE_H + M.START[i] + p.h / 2, 4.75).add(V(0.12, 0, 0)) }))).filter(L => !/M$|^M/.test(L.html)));
    ups.push(s => {
      const h = M.cycleH(s), a = angle(h);
      setRod(hr, W.clone().setZ(0.3), V(W.x + (Rw - 0.4) * Math.cos(a), W.y + (Rw - 0.4) * Math.sin(a), 0.3));
      hd.position.set(W.x + Rw * Math.cos(a), W.y + Rw * Math.sin(a), 0.45);
      dc.set(M.dnaC, 0, Math.max(h, 0.1)); putAt(B, dd, h, M.dnaC(h), 0.08);
    });
  }

  // ---------- 4.5 mitosis: 2n = 4, two homologous pairs ----------
  {
    const X = ST.mitosis, b = 3.1, Z = 0.3;
    const mg = asm('cellm', root, { title: "La célula", sub: "su membrana se estrecha hasta dividirse en dos en la citocinesis" });
    const NT = 160, one = liveTube(NT, 0.06, 8), two = [liveTube(NT, 0.06, 8), liveTube(NT, 0.06, 8)];
    const oneM = tag(part(mg, one, { pal: 'ink', tone: 'mid', name: "Membrana plasmática" }), "Membrana plasmática"), twoM = two.map(g => tag(part(mg, g, { pal: 'ink', tone: 'mid', name: "Membrana plasmática" }), "Membrana plasmática"));
    const pts = Array.from({ length: NT + 1 }, () => V());
    // a Cassini oval: one closed curve while a < b, two loops past a = b (the cell, then its two daughters)
    const cassini = a => {
      if (a < b) {
        for (let i = 0; i <= NT; i++) { const th = i / NT * TAU, c2 = Math.cos(2 * th), s2 = Math.sin(2 * th), r = Math.sqrt(a * a * c2 + Math.sqrt(Math.max(b ** 4 - a ** 4 * s2 * s2, 0))); pts[i].set(X + r * Math.cos(th) * 1.0, r * Math.sin(th), 0); }
        one.update(pts); oneM.visible = true; twoM.forEach(m => { m.visible = false; });
        return;
      }
      const tm = 0.5 * Math.asin(Math.min(b * b / (a * a), 1)) - 1e-4, H = NT / 2;
      for (const side of [0, 1]) {
        for (let i = 0; i <= NT; i++) {
          const up = i <= H, u = up ? i / H : (i - H) / H, th = up ? lerp(-tm, tm, u) : lerp(tm, -tm, u);
          const c2 = Math.cos(2 * th), s2 = Math.sin(2 * th), q = Math.sqrt(Math.max(b ** 4 - a ** 4 * s2 * s2, 0)), r = Math.sqrt(Math.max(a * a * c2 + (up ? q : -q), 0));
          pts[i].set(X + (side ? -1 : 1) * r * Math.cos(th), r * Math.sin(th), 0);
        }
        two[side].update(pts);
      }
      oneM.visible = false; twoM.forEach(m => { m.visible = true; });
    };
    const A_END = 1.16 * b, dCentre = a => a < b ? a * 0.8 : 0.5 * (Math.sqrt(a * a + b * b) + Math.sqrt(Math.max(a * a - b * b, 0)));
    // chromosomes: [length, homolog colour, metaphase y]; each has two sister chromatids
    const CH = [[1.5, 'red', -1.85], [0.9, 'red', -0.55], [0.9, 'blue', 0.45], [1.5, 'blue', 1.75]];
    const cg = asm('chromosomes', root, { title: "Cromosomas", sub: "dos pares homólogos (2n = 4): rojo de un progenitor, azul del otro" });
    const rnd = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const chroms = CH.map(([L, pal, my], i) => ({
      L, my, loose: V(-0.75 + 1.5 * rnd(i), -0.8 + 1.6 * rnd(i + 9), 0), ang: rnd(i + 4) * Math.PI,
      sis: [0, 1].map(j => { const m = part(cg, capsule, { pal, tone: 'hi', name: `Cromátida hermana (${pal === 'red' ? 'maternal' : 'paternal'})` }); m.userData.home = null; return m; }),
      dl: [0, 1].map(j => V(-0.35 + rnd(i * 3 + j) * 0.7, -0.45 + rnd(i * 5 + j + 2) * 0.9, 0)), dang: [0, 1].map(j => rnd(i * 7 + j) * Math.PI),
    }));
    const sg = asm('spindle', root, { title: "Huso", sub: "microtúbulos de los dos centrosomas; se unen en cada centrómero y separan las cromátidas hermanas" });
    const fibres = chroms.flatMap(() => [0, 1].map(() => rod(sg, { r: 0.022, pal: 'dark', name: "Microtúbulo del huso" })));
    const poles = [0, 1].map(() => { const m = dot(sg, { pal: 'ink', r: 0.17, name: "Centrosoma" }); m.userData.home = null; return m; });
    const ng = asm('envelope', root, { title: "Envoltura nuclear", sub: "se deshace al empezar la mitosis y se vuelve a formar alrededor de cada núcleo nuevo" });
    const NB = 22, env = [0, 1, 2].map(() => many(ng, smallBall, NB, { pal: 'base', tone: 'mid', name: "Envoltura nuclear" }));
    const ring = (m, cx, r, s, spread = 1) => { for (let k = 0; k < NB; k++) { const a = k / NB * TAU; m.put(k, cx + r * spread * Math.cos(a), r * spread * Math.sin(a), 0.1, s); } m.done(); };
    const pl = asm('plate', root, { title: "Placa metafásica", sub: "el plano a medio camino entre los polos donde se alinean los cromosomas" });
    const plate = part(pl, new THREE.BoxGeometry(0.02, 5.2, 0.02), { pal: 'dark', tone: 'lo', name: "Placa metafásica", pos: [X, 0, Z - 0.2] }); plate.userData.home = null;
    let stage = 0;
    labels.push(mark('', () => V(X - 1.1, b + 0.75, 0), 'board'));
    labels[labels.length - 1].text = () => M.MIT.stages[stage][0];
    const p = V(), q = V();
    ups.push(s => {
      const t = M.mitT(s), co = M.condense(t), al = M.align(t), se = M.separate(t), cl = M.cleave(t);
      stage = Math.max(M.stageAt(t), 0);
      const a = cl * A_END; cassini(a);
      const dc = dCentre(Math.max(a, 0.001)) * (a > 0 ? 1 : 0);             // daughter-cell centres, ±dc
      // poles: together by the nucleus, apart in prophase, riding out with the daughters
      const pa = M.smooth(t, 2.0, 4.0), px = lerp(0.3, 2.65, pa) + 1.1 * cl, py = lerp(1.6, 0, pa);
      poles.forEach((m, j) => { m.visible = t < 13.4; m.position.set(X + (j ? 1 : -1) * px, py, Z); });
      chroms.forEach((c, i) => c.sis.forEach((m, j) => {
        const sgn = j ? 1 : -1, ex = sgn * 0.15;
        // G2: loose; aligned on the plate; pulled to the poles; loose again in each daughter
        p.set(c.loose.x + ex * 0.5, c.loose.y, 0).lerp(q.set(ex, c.my, 0), al);
        if (se > 0) p.lerp(q.set(sgn * 2.1, c.my * 0.55, 0), se);
        if (cl > 0) { const dx = sgn * Math.max(dc, 2.1); p.lerp(q.set(dx + c.dl[j].x, c.dl[j].y, 0), M.smooth(t, 11.0, 13.6)); }
        const ang = lerp(c.ang, 0, Math.max(al, 0)) + (t > 11 ? c.dang[j] * M.smooth(t, 11.0, 13.6) : 0);
        const L = c.L * lerp(0.8, 1, co) * (1 - 0.12 * se * (1 - cl)), r = lerp(0.035, 0.14, co);
        m.position.set(X + p.x, p.y, Z + 0.05 * j); m.rotation.set(0, 0, ang); m.scale.set(2 * r, L / 2, 2 * r);
        const f = fibres[i * 2 + j], on = M.smooth(t, 3.6, 5.0) * (1 - M.smooth(t, 10.8, 11.6));
        f.visible = on > 0.05;
        if (f.visible) setRod(f, poles[j].position, tmp.set(X + p.x - sgn * r * 0.6, p.y, Z));
        if (f.visible) f.scale.y *= on;
      }));
      ring(env[0], X, 1.55, 0.09 * (1 - M.smooth(t, 2.6, 4.2)), 1 + 0.4 * M.smooth(t, 2.6, 4.2));
      const re = M.smooth(t, 11.8, 13.4), dxx = Math.max(dc, 2.1);
      ring(env[1], X - dxx, 1.05, 0.08 * re + 1e-4); ring(env[2], X + dxx, 1.05, 0.08 * re + 1e-4);
      plate.visible = al > 0.6 && se < 0.4;
    });
  }

  // ---------- 4.6 cyclins and CDKs ----------
  {
    const X = ST.reg;
    const B = graphBoard(root, { at: [X - 4.8, -4.2, 0], x: [0, 48], y: [0, 1.2], unit: [0.2, 4.2], grid: [4, 0.1], ticks: [12, 0.5] });
    const cg = asm('cyclin', root, { title: "Ciclina", sub: "se produce durante la interfase y se destruye durante la mitosis" });
    const cc = liveCurve(B, cg, { pal: 'red', r: 0.045, n: 400, name: "Concentración de ciclina" }), cd = dot(cg, { pal: 'red', r: 0.13, name: "Ahora" });
    const kg = asm('cdk', root, { title: "CDK", sub: "cinasa dependiente de ciclina: siempre presente, activa solo con ciclina" });
    curve(B, kg, () => M.REG.cdk, 0, 48, { pal: 'dark', r: 0.022, name: "Concentración de CDK" });
    const mg = asm('mpf', root, { title: "Actividad de ciclina–CDK", sub: "MPF: se activa al superar un umbral y lleva a la célula a la mitosis" });
    const mc = liveCurve(B, mg, { pal: 'blue', r: 0.04, n: 400, name: "Actividad de MPF" });
    const chk = asm('checkpoints', root, { title: "Puntos de control", sub: "G1, G2 y M: el ciclo espera aquí hasta que se cumplen las condiciones" });
    for (const c of [0, 1]) for (const k of M.CHECKS) dashUp(B, chk, c * M.CYCLE_H + k.at, 0, 1.2, COLOR.ink);
    for (const c of [0, 1]) for (const k of M.CHECKS) { const m = part(chk, new THREE.OctahedronGeometry(0.14), { pal: 'ink', tone: 'hi', name: k.name.replace(/<\/?sub>/g, ''), pos: B.P(c * M.CYCLE_H + k.at, 1.2, 0.08).toArray() }); m.userData.home = null; }
    // the complex itself, beside the graph: cyclin docks on CDK as it builds; active, the pair phosphorylates a target
    const C0 = V(X - 0.6, 3.4, 0);
    const cdk = part(kg, box(1.3, 0.9, 0.9, 0.2), { pal: 'paper', tone: 'hi', name: "CDK", pos: C0.toArray() });
    const cyc = part(cg, ball, { pal: 'red', tone: 'hi', name: "Ciclina" }); cyc.userData.home = null;
    const tgt = part(mg, box(0.8, 0.6, 0.6, 0.15), { pal: 'paper', tone: 'mid', name: "Proteína blanco", pos: [C0.x + 1.55, C0.y - 1.0, 0] });
    const tph = part(mg, smallBall, { pal: 'ink', tone: 'hi', name: "Fosfato", pos: [C0.x + 2.05, C0.y - 0.65, 0.2] }); tph.userData.home = null;
    labels.push(...B.tickLabels({ xName: 'hours', yName: 'level' }),
      ...[0, 1].flatMap(c => M.CHECKS.map((k, i) => mark(k.name.replace(' checkpoint', ''), () => B.P(c * M.CYCLE_H + k.at, 1.2).add(V([-0.35, -0.25, 0.3][i], 0.42, 0))))),
      mark('cyclin', () => B.P(17, M.cyclin(17) + 0.12)), mark('CDK', () => B.P(5, M.REG.cdk + 0.08)), mark('MPF', () => B.P(23.5, 1.05).add(V(-0.75, 0, 0))),
      mark('CDK', () => C0.clone().add(V(0, -0.85, 0.5))), mark('cyclin', () => cyc.position.clone().add(V(0.0, 0.62, 0))), mark('target', () => V(C0.x + 1.55, C0.y - 1.65, 0.4)));
    ups.push(s => {
      const h = M.regH(s), c = M.cyclin(h), a = M.mpf(h);
      cc.set(M.cyclin, 0, Math.max(h, 0.1)); mc.set(M.mpf, 0, Math.max(h, 0.1)); putAt(B, cd, h, c, 0.08);
      cyc.scale.setScalar(0.15 + 0.38 * c);
      cyc.position.set(C0.x - 0.15, C0.y + 0.55 + 0.35 * c + 1.4 * (1 - Math.min(c / M.MPF_T, 1)), 0);
      cdk.material = a > 0.3 ? blue : paper; tgt.material = a > 0.3 ? red : paper;
      tph.scale.setScalar(0.1 * a + 1e-3);
    });
  }

  // ---------- 4.6 cancer and apoptosis: a sheet of cells ----------
  {
    const X = ST.cancer, T = M.TIS, sp = 1.12, cell = V(1.0, 0.55, 1.0);
    const at = (i, j) => V(X + (i - (T.cols - 1) / 2) * sp, 0, (j - (T.rows - 1) / 2) * sp);
    const tg = asm('tissue', root, { title: "Tejido normal", sub: "una capa: la inhibición por contacto y el anclaje detienen la división" });
    const MUT = [3, 2], APO = [1, 1];
    for (let i = 0; i < T.cols; i++) for (let j = 0; j < T.rows; j++) {
      if ((i === MUT[0] && j === MUT[1]) || (i === APO[0] && j === APO[1])) continue;
      part(tg, unitBox, { pal: 'paper', tone: 'mid', name: "Célula normal", pos: at(i, j).toArray() }).scale.copy(cell);
    }
    part(tg, new THREE.BoxGeometry(T.cols * sp + 0.6, 0.06, T.rows * sp + 0.6), { pal: 'base', tone: 'faint', name: "Membrana basal", pos: [X, -0.32, 0] });
    // the clone: 16 positions, the mutant cell then a mound piled on its neighbours
    const kg = asm('clone', root, { title: "Un tumor", sub: "una célula cuyos puntos de control fallan se divide sin límite y se acumula" });
    const base = at(...MUT), spots = [base.clone()];
    for (const [di, dj] of [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, -1], [1, -1]]) spots.push(base.clone().add(V(di * sp * 0.8, 0.56, dj * sp * 0.8)));
    for (const [di, dj] of [[0.5, 0.5], [-0.5, 0.5], [0.5, -0.5], [-0.5, -0.5]]) spots.push(base.clone().add(V(di * sp * 0.8, 1.12, dj * sp * 0.8)));
    spots.push(base.clone().add(V(0.25, 1.68, 0.1)), base.clone().add(V(-0.3, 1.68, -0.1)), base.clone().add(V(0, 2.2, 0)));
    const clone = spots.map((p, k) => { const m = part(kg, unitBox, { pal: 'red', tone: 'hi', name: k ? "Célula hija" : "Célula mutante" }); m.userData.home = null; return m; });
    const parentOf = k => k - 2 ** Math.floor(Math.log2(k));
    const ag = asm('apoptosis', root, { title: "Apoptosis", sub: "muerte celular programada: la célula se encoge y se rompe en fragmentos ordenados" });
    const A0 = at(...APO), dying = part(ag, unitBox, { pal: 'blue', tone: 'hi', name: "Una célula dañada" }); dying.userData.home = null;
    const BN = 7, blebs = many(ag, smallBall, BN, { pal: 'blue', tone: 'hi', name: "Cuerpo apoptótico" });
    labels.push(mark('tumour', () => base.clone().add(V(0, 3.1, 0))), mark('apoptosis', () => A0.clone().add(V(0, 1.6, 0))), mark("una capa de células normales", () => at(6, 4).add(V(-0.6, -0.5, 1.2))));
    ups.push(s => {
      const t = M.cloneT(s), n = M.cloneSize(t), A = M.APOP;
      clone.forEach((m, k) => {
        m.visible = k < n;
        if (!m.visible) return;
        const born = k ? Math.floor(Math.log2(k)) * T.per + T.per : 0, u = k ? M.smooth(t, born, born + 0.9) : 1;
        vl(m.position, spots[parentOf(k)] || spots[0], spots[k], u);
        m.scale.copy(cell).multiplyScalar(0.6 + 0.4 * u);
      });
      const sh = M.smooth(t, ...A.shrink), bl = M.smooth(t, ...A.bleb), gone = M.smooth(t, ...A.gone), back = M.smooth(t, 12.4, 13.8);
      dying.visible = bl < 0.95 || back > 0;
      dying.position.copy(A0);
      dying.scale.copy(cell).multiplyScalar(back > 0 ? back : (1 - 0.45 * sh) * (1 - bl));
      for (let k = 0; k < BN; k++) {
        const a = k / BN * TAU, r = 0.25 + 0.45 * bl;
        blebs.put(k, A0.x + r * Math.cos(a), 0.1 + 0.25 * bl * (k % 2), A0.z + r * Math.sin(a), bl > 0 && back === 0 ? 0.16 * Math.min(bl * 2, 1) * (1 - gone) + 1e-4 : 1e-4);
      }
      blebs.done();
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
