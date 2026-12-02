// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Bones, skin and joints as paper solids (../body.js). Colour code: red is what the page is about (the part of the bone,
// the layer of skin, the burned region, the axial skeleton, the osteoclast and the calcium it frees); blue the second
// thing (sweat, the central canal's vessel, new bone and the osteoblasts that lay it, the appendicular skeleton,
// synovial fluid). Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, tube, fader, fade, cut, arcPoly, swarm, along, person, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { longbone: 0, skin: 40, burns: 76, osteon: 108, remodel: 140, skeleton: 176, joints: 212 };

const TAU = 2 * Math.PI, T1 = V();
let seed = 206;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
// light one group of a list red, put the others back
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
const open = (r, h, seg = 48) => new THREE.CylinderGeometry(r, r, h, seg, 1, true);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red'), BLUE = shadeMat('blue');

  // ---------- opener: a long bone, its parts lit one at a time ----------
  {
    const X = ST.longbone, Y = 3, L = 9, R = 1.05, xa = X - L / 2, xb = X + L / 2, rot = [0, 0, Math.PI / 2];
    const by = {}; const g = k => by[k] || (by[k] = asm(k, root, { title: M.BONE.find(b => b.key === k).name, sub: M.BONE.find(b => b.key === k).does }));
    const shell = part(g('diaphysis'), cyl(R, L, 48), { name: "Hueso compacto", pos: [X, Y, 0], rot, mat: fader('paper', 0.32) });
    part(g('cavity'), cyl(0.62, L - 0.4, 32), { pal: 'base', name: "Médula amarilla", pos: [X, Y, 0], rot });
    for (const s of [-1, 1]) {
      const ex = X + s * (L / 2 + 1.1);
      ball(g('epiphysis'), 1.75, [ex, Y, 0], { name: s < 0 ? "Epífisis proximal" : "Epífisis distal", s: [0.85, 1, 1] });
      part(g('plate'), cyl(1.28, 0.14, 40), { pal: 'blue', name: "Cartílago epifisario", pos: [X + s * (L / 2 - 0.05), Y, 0], rot });
      ball(g('cartilage'), 1.0, [ex + s * 0.95, Y, 0], { pal: 'board', name: "Cartílago articular", s: [0.55, 1.15, 1.15] });
    }
    part(g('periosteum'), open(R + 0.06, L - 0.3), { name: "Periostio", pos: [X, Y, 0], rot, mat: fader('paper', 0.25) });
    const light = lighter(M.BONE.map(b => meshes(by[b.key])), RED);
    let k = 0;
    const AT = { diaphysis: V(X, Y + 1.6, 0), epiphysis: V(xa - 1.1, Y + 2.3, 0), plate: V(xb, Y - 2.2, 0), cavity: V(X + 1.5, Y, 1.4), cartilage: V(xb + 2.6, Y + 1.8, 0), periosteum: V(X - 2, Y - 1.6, 0) };
    labels.push(live(() => AT[M.BONE[k].key], () => M.BONE[k].name.toLowerCase(), "vec red"), live(() => V(X, Y + 4.2, 0), () => M.BONE[k].does, 'board'));
    ups.push(s => { k = M.cycle(s, 'longbone', M.BONE.length).k; light(k); shell.material.uniforms.uOpacity.value = 0.32; });
  }

  // ---------- the skin's layers, keratinocytes rising through the epidermis ----------
  {
    const X = ST.skin, W = 9, D = 4, y0 = 0, yH = 2.2, yD = 5, yTop = 6.2;
    const lg = {};
    M.LAYERS.forEach(l => { lg[l.key] = asm(l.key, root, { title: l.name, sub: l.is }); });
    const hypo = slab(lg.hypodermis, W, yH - y0, D, [X, (y0 + yH) / 2, 0], { name: "Hipodermis", mat: fader('paper', 0.55) });
    for (let i = 0; i < 14; i++) ball(lg.hypodermis, 0.42, [X - 4 + 8 * rand(), 0.5 + 1.3 * rand(), -1.6 + 3.2 * rand()], { pal: 'base', name: "Célula grasa (adipocito)" });
    const derm = slab(lg.dermis, W, yD - yH, D, [X, (yH + yD) / 2, 0], { name: "Dermis", mat: fader('paper', 0.4) });
    const strata = M.STRATA.slice().reverse().map((st, i) => { const h = (yTop - yD) / 5; return slab(lg.epidermis, W, h * 0.94, D, [X, yD + h * (i + 0.5), 0], { name: st.name, pal: i === 0 ? 'base' : 'paper', r: 0.02 }); });
    // a hair, a sweat gland and its duct, a vessel loop, a touch receptor
    const ap = asm('appendages', root, { title: "Pelo, glándulas, vasos, nervios", sub: "todos con su raíz en la dermis" });
    stick(ap, V(X - 2.6, 1.5, 0.4), V(X - 3.4, yTop + 2.0, 0.4), 0.08, { pal: 'dark', name: "Cabello" });
    ball(ap, 0.35, [X - 2.6, 1.5, 0.4], { name: "Bulbo del folículo piloso" });
    stick(ap, V(X - 2.62, 1.7, 0.4), V(X - 3.1, yTop, 0.4), 0.22, { name: "Folículo piloso", mat: fader('paper', 0.5) });
    stick(ap, V(X - 2.4, 3.6, 0.4), V(X - 1.6, 3.2, 0.4), 0.12, { pal: 'base', name: "Músculo erector del pelo" });
    const sw = asm('sweat', root, { title: "Glándula sudorípara", sub: "ecrina: agua y sales hacia la superficie, enfría al evaporarse" });
    tube(sw, Array.from({ length: 30 }, (_, i) => V(X + 2.2 + 0.4 * Math.cos(i * 1.1), 2.4 + 0.02 * i, 0.3 + 0.4 * Math.sin(i * 1.1))), 0.13, { pal: 'blue', name: "Ovillo de la glándula sudorípara" });
    const duct = [V(X + 2.2, 3.0, 0.3), V(X + 2.0, 4.6, 0.3), V(X + 2.3, yTop, 0.3)];
    tube(sw, duct, 0.07, { pal: 'blue', name: "Conducto sudoríparo" });
    tube(ap, [V(X - 4.4, 3.8, -1), V(X - 1, 4.3, -1), V(X + 1, 3.9, -1), V(X + 4.4, 4.2, -1)], 0.14, { name: "Vaso sanguíneo" });
    ball(ap, 0.3, [X + 0.6, 4.4, 0.8], { name: "Receptor del tacto", s: [1.4, 0.9, 1] });
    // keratinocytes: born in the basale, pushed up, flattened, shed
    const ker = swarm(lg.epidermis, new THREE.BoxGeometry(0.42, 0.22, 0.42), 9, { pal: 'paper', tone: 'mid', name: "Queratinocito", o: [X, yD, 0], r: 6 });
    const drop = swarm(sw, TOKEN, 4, { pal: 'blue', tone: 'hi', name: "Sudor", o: [X + 2, 4, 0], r: 5 });
    const light = lighter(M.LAYERS.map(l => l.key === 'epidermis' ? strata : l.key === 'dermis' ? [derm] : [hypo]), RED);
    let k = 0;
    labels.push(...M.LAYERS.map((l, i) => mark(l.name, () => V(X + W / 2 + 1.4, [5.6, 3.6, 1.1][i], 0))),
      mark('hair', () => V(X - 3.5, yTop + 2.3, 0.4), 'tick'), mark("glándula sudorípara", () => V(X + 3.1, 2.2, 0.6), "vec blue"), mark('vessel', () => V(X - 4.0, 4.3, -1), 'tick'), mark('fat', () => V(X - 3.6, 0.3, 1.8), 'tick'));
    ups.push(s => {
      const c = M.cycle(s, 'skin', 3); k = c.k; light(k);
      ker.begin(); const t = M.clk(s, 'skin');
      for (let j = 0; j < 9; j++) { const f = frac(t / 8 + j / 9), y = yD + 0.1 + (yTop - yD) * f, sq = 1 - 0.6 * smooth(0.5, 0.95, f); ker.put(X - 3.6 + 0.9 * j, y, -0.6 + 0.4 * (j % 3), (1 - smooth(0.92, 1, f)) * 1, sq, 1); }
      ker.end();
      drop.begin(); for (let j = 0; j < 4; j++) { const f = frac(t / 4 + j / 4); along(duct, f, T1); drop.put(T1.x, T1.y, T1.z + 0.05, ends(f, 0.1)); } drop.end();
    });
  }

  // ---------- burns: the rule of nines ----------
  {
    const X = ST.burns;
    const g = asm('body9', root, { title: "La superficie del cuerpo", sub: "la regla de los nueves: 9% o múltiplos de 9% por región (adulto)" });
    const P = person(g, { pos: [X, 0, 0] });
    const pt = P.parts;
    const front = slab(g, 2.2, 3.7, 0.08, [X, 5.5, 0.62], { name: "Frente del tronco", pal: 'paper', r: 0.04 });
    const back = slab(g, 2.2, 3.7, 0.08, [X, 5.5, -0.62], { name: "Espalda del tronco", pal: 'paper', r: 0.04 });
    const REG = { head: [pt.head, pt.neck], armR: [pt['arm-1'], pt['fore-1'], pt['hand-1']], armL: [pt.arm1, pt.fore1, pt.hand1], front: [front], back: [back],
      legR: [pt['thigh-1'], pt['leg-1'], pt['foot-1']], legL: [pt.thigh1, pt.leg1, pt.foot1], perineum: [] };
    const bu = asm('burned', root, { title: "Las regiones quemadas", sub: "un caso hipotético, sumado con la regla de los nueves" });
    const mats = Object.fromEntries(Object.entries(REG).map(([k, l]) => [k, l.map(m => m.material)]));
    const AT = { head: V(X, 9.4, 0), armR: V(X - 2.6, 5.6, 0), armL: V(X + 2.6, 5.6, 0), front: V(X, 5.6, 1.3), back: V(X + 0.4, 6.6, -1.3), legR: V(X - 1.5, 1.6, 0), legL: V(X + 1.5, 1.6, 0), perineum: V(X, 3.4, 1) };
    let n = 0;
    labels.push(...M.NINES.filter(r => r.key !== 'perineum' && r.key !== 'back').map(r => live(() => AT[r.key], () => `${r.pc}%`, () => '')),
      live(() => V(X, 10.0, 0), () => `quemado: ${M.CASE.slice(0, n).map(k => M.NINES.find(r => r.key === k).name.toLowerCase()).join(' + ') || "ninguna aún"} = ${M.casePc(n)}%`, 'board'));
    labels.forEach((l, i) => { if (typeof l.cls === 'function') l.cls = 'tick'; });
    labels.push(mark('right', () => V(X - 2.6, 0.6, 0), 'tick'), mark('left', () => V(X + 2.6, 0.6, 0), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'burns'); n = Math.min(Math.floor(smooth(0.05, 0.75, u) * M.CASE.length + 1e-9) + (u > 0.75 ? 0 : 0), M.CASE.length); if (u > 0.92) n = 0;
      for (const k in REG) REG[k].forEach((m, j) => { m.material = M.CASE.slice(0, n).includes(k) ? RED : mats[k][j]; });
    });
  }

  // ---------- an osteon, cut open: rings of lamellae round a central canal ----------
  {
    const X = ST.osteon, H = 6, rot = [-Math.PI / 2, 0, 0];
    const os = asm('osteon', root, { title: "Una osteona (sistema de Havers)", sub: "la unidad estructural del hueso compacto" });
    const rings = [];
    for (let i = 0; i < M.LAMELLAE; i++) {
      const r0 = 0.55 + 0.62 * i, r1 = r0 + 0.5;
      rings.push(part(os, cut(arcPoly(r0, r1, -0.3 * Math.PI, 1.3 * Math.PI, 48), H, 0.03), { pal: i % 2 ? 'base' : 'paper', name: "Laminilla", pos: [X, H / 2, 0], rot, ex: [0, 0, 0.25 * i] }));
    }
    const cc = asm('canal', root, { title: "Conducto central", sub: "lleva vasos sanguíneos y nervios a lo largo de la osteona" });
    part(cc, cyl(0.38, H + 0.6, 24), { pal: 'blue', name: "Vaso sanguíneo en el conducto central", pos: [X, H / 2, 0] });
    const oc = asm('osteocyte', root, { title: "Osteocitos", sub: "en lagunas entre las laminillas, unidos por canalículos" });
    for (let i = 0; i < M.LAMELLAE - 1; i++) for (let j = 0; j < 7; j++) {
      const a = -0.2 * Math.PI + j * 0.2 * Math.PI + 0.06 * i, r = 1.12 + 0.62 * i, y = 0.8 + (H - 1.6) * ((j * 3 + i) % 5) / 4;
      ball(oc, 0.13, [X + r * Math.cos(a), y, -r * Math.sin(a)], { pal: 'dark', name: "Osteocito en su laguna", s: [1.6, 0.8, 1] });
      stick(oc, V(X + (r - 0.25) * Math.cos(a), y, -(r - 0.25) * Math.sin(a)), V(X + (r - 0.62) * Math.cos(a), y, -(r - 0.62) * Math.sin(a)), 0.025, { pal: 'dark', name: "Canalículo" });
    }
    const bl = asm('flow', root, { title: "Sangre en el conducto", sub: "los nutrientes llegan a los osteocitos por los canalículos" });
    const toks = swarm(bl, TOKEN, 4, { pal: 'red', tone: 'hi', name: "Célula sanguínea", o: [X, 3, 0], r: 6 });
    labels.push(mark("conducto central", () => V(X, H + 0.9, 0), "vec blue"), mark('lamellae', () => V(X + 3.6, H, 0.6)), mark('osteocyte', () => V(X - 1.4, 0.5, 1.6), 'tick'));
    ups.push(s => { const t = M.clk(s, 'osteon'); toks.begin(); for (let j = 0; j < 4; j++) { const f = frac(t / 3 + j / 4); toks.put(X, -0.2 + (H + 0.4) * f, 0, 1.5 * ends(f, 0.1)); } toks.end(); });
  }

  // ---------- remodeling: an osteoclast digs a pit; osteoblasts refill it ----------
  {
    const X = ST.remodel, N = 22, w = 0.5, x0 = X - (N - 1) * w / 2, depth = i => Math.max(0, 1 - ((i - 11) / 5.5) ** 2);
    const bs = asm('surface', root, { title: "Superficie del hueso", sub: "hueso viejo (papel) y hueso nuevo (azul)" });
    slab(bs, N * w, 1.5, 3, [X, -0.75, 0], { name: "Hueso", pal: 'paper' });
    const old = [], neu = [];
    for (let i = 0; i < N; i++) {
      const o = part(bs, box(w * 0.98, 1, 3, 0.02), { name: "Hueso", pos: [x0 + i * w, 0.5, 0] }); o.userData.home = null; old.push(o);
      const b = part(bs, box(w * 0.98, 1, 3, 0.02), { pal: 'blue', name: "Hueso nuevo", mat: BLUE }); b.userData.home = null; neu.push(b);
    }
    const cl = asm('osteoclast', root, { title: "Osteoclasto", sub: "disuelve el hueso con ácido y enzimas; libera calcio" });
    const clast = ball(cl, 1.0, [X, 2, 0], { pal: 'red', tone: 'hi', name: "Osteoclasto", s: [1.6, 0.8, 1.1] }); clast.userData.home = null;
    const ob = asm('osteoblast', root, { title: "Osteoblastos", sub: "depositan matriz nueva (osteoide), que se calcifica" });
    const blasts = swarm(ob, new THREE.SphereGeometry(0.32, 16, 12), 6, { pal: 'blue', tone: 'hi', name: "Osteoblasto", o: [X, 1, 0], r: 6 });
    const ca = asm('calcium', root, { title: "Iones de calcio", sub: "se libera a la sangre cuando el hueso se reabsorbe" });
    const ions = swarm(ca, TOKEN, 6, { pal: 'red', tone: 'hi', name: "Ion calcio", o: [X, 4, 0], r: 6 });
    tube(ca, [V(X - 6, 5.2, -0.5), V(X + 6, 5.2, -0.5)], 0.35, { name: "Vaso sanguíneo", mat: fader('paper', 0.4) });
    let u = 0;
    labels.push(live(() => V(X, 7.2, 0), () => M.remStep(u), 'board'), mark('blood', () => V(X + 6.8, 5.2, -0.5), 'tick'), mark('bone', () => V(X - 6.4, -0.6, 1.6), 'tick'));
    ups.push(s => {
      u = M.U(s, 'remodel'); const r = M.remU(u), cyc = 1 - smooth(0.95, 1, u);
      for (let i = 0; i < N; i++) {
        const d = depth(i) * r.dig * cyc, f = Math.min(depth(i) * r.fill, d + depth(i) * r.fill) * cyc, h = 1 - d;
        old[i].scale.y = Math.max(h, 0.01); old[i].position.set(x0 + i * w, h / 2, 0);
        const nh = Math.min(depth(i) * r.fill, d) ; neu[i].visible = r.fill > 0.01 && nh > 0.01 && u < 0.95; neu[i].scale.y = Math.max(nh, 0.01); neu[i].position.set(x0 + i * w, h + nh / 2, 0);
      }
      clast.position.set(X + lerp(-0.5, 0.5, smooth(0.05, 0.4, u)) + 6 * smooth(0.42, 0.5, u), 1.4 - 0.6 * r.dig * (1 - smooth(0.42, 0.5, u)), 0); clast.visible = u < 0.5;
      blasts.begin(); if (u > 0.48 && u < 0.97) for (let j = 0; j < 6; j++) { const x = X - 1.6 + 0.64 * j, i = Math.round((x - x0) / w), top = 1 - depth(i) * r.dig + Math.min(depth(i) * r.fill, depth(i) * r.dig); blasts.put(x, top + 0.3, 0.6 * (j % 2 ? 1 : -1), ends((u - 0.48) / 0.49, 0.1)); } blasts.end();
      ions.begin(); if (u > 0.05 && u < 0.5) for (let j = 0; j < 6; j++) { const f = frac(M.clk(s, 'remodel') / 2 + j / 6); ions.put(X - 1 + 0.4 * j, lerp(1.2, 5.2, f), 0.8, ends(f, 0.15) * ends((u - 0.05) / 0.45, 0.1)); } ions.end();
    });
  }

  // ---------- the skeleton: axial (red) and appendicular (blue) ----------
  {
    const X = ST.skeleton, ax = asm('axial', root, { title: "Esqueleto axial", sub: `${M.BONES.axial} huesos: cráneo, columna vertebral, caja torácica` }), ap = asm('appendicular', root, { title: "Esqueleto apendicular", sub: `${M.BONES.appendicular} huesos: extremidades y los cinturones que las unen` });
    const A = { pal: 'paper' };
    ball(ax, 0.75, [X, 8.3, 0], { ...A, name: "Cráneo", s: [0.9, 1.05, 1] });
    ball(ax, 0.45, [X, 7.65, 0.25], { ...A, name: "Mandíbula", s: [0.9, 0.5, 0.9] });
    for (let i = 0; i < 24; i++) part(ax, cyl(0.17, 0.13, 16), { ...A, name: "Vértebra", pos: [X, 7.3 - 0.155 * i, -0.3] });
    part(ax, cut(arcPoly(0.1, 0.2, 0, Math.PI, 12), 0.6, 0.05), { ...A, name: "Sacro", pos: [X, 3.55, -0.3], rot: [Math.PI / 2, 0, 0] });
    for (let i = 0; i < 12; i++) { const y = 6.95 - 0.22 * i, rr = 0.6 + 0.5 * Math.sin(Math.PI * (i + 2) / 15);
      for (const sgn of [-1, 1]) tube(ax, [V(X, y, -0.3), V(X + sgn * rr, y - 0.05, -0.1), V(X + sgn * rr * 0.95, y - 0.2, 0.4), V(X + sgn * (i < 10 ? 0.12 : rr * 0.6), y - 0.4, i < 10 ? 0.55 : 0.4)], 0.04, { ...A, name: "Costilla", seg: 24 }); }
    slab(ax, 0.26, 1.7, 0.1, [X, 6.3, 0.58], { ...A, name: "Esternón" });
    for (const sgn of [-1, 1]) {
      stick(ap, V(X + sgn * 0.2, 7.1, 0.3), V(X + sgn * 1.3, 7.15, 0.1), 0.06, { ...A, name: "Clavícula" });
      stick(ap, V(X + sgn * 1.3, 7.0, 0), V(X + sgn * 1.55, 5.4, 0), 0.08, { ...A, name: "Húmero" });
      stick(ap, V(X + sgn * 1.55, 5.35, 0.05), V(X + sgn * 1.75, 3.9, 0.1), 0.05, { ...A, name: "Radio" });
      stick(ap, V(X + sgn * 1.5, 5.35, -0.05), V(X + sgn * 1.68, 3.9, -0.05), 0.05, { ...A, name: "Cúbito" });
      ball(ap, 0.22, [X + sgn * 1.82, 3.55, 0.05], { ...A, name: "Huesos de la mano", s: [0.7, 1.4, 0.4] });
      ball(ap, 0.55, [X + sgn * 0.55, 4.0, -0.1], { ...A, name: "Hueso coxal", s: [0.8, 0.75, 0.4] });
      stick(ap, V(X + sgn * 0.7, 3.8, 0), V(X + sgn * 0.62, 2.0, 0), 0.1, { ...A, name: "Fémur" });
      ball(ap, 0.12, [X + sgn * 0.62, 1.95, 0.2], { ...A, name: "Rótula" });
      stick(ap, V(X + sgn * 0.6, 1.9, 0.05), V(X + sgn * 0.64, 0.3, 0.05), 0.07, { ...A, name: "Tibia" });
      stick(ap, V(X + sgn * 0.78, 1.85, -0.05), V(X + sgn * 0.8, 0.35, -0.05), 0.04, { ...A, name: "Peroné" });
      ball(ap, 0.25, [X + sgn * 0.68, 0.14, 0.25], { ...A, name: "Huesos del pie", s: [0.8, 0.45, 1.5] });
    }
    const axM = meshes(ax), apM = meshes(ap);
    let k = 0;
    labels.push(live(() => V(X - 3.2, 6.5, 0), () => `axial: ${M.BONES.axial}`, "vec red"), live(() => V(X + 3.3, 3.2, 0), () => `appendicular: ${M.BONES.appendicular}`, "vec blue"),
      mark(`${M.BONES.total} huesos en total`, () => V(X, 9.8, 0), 'board'));
    ups.push(s => { k = M.cycle(s, 'skeleton', 2).k; axM.forEach(m => { m.material = k === 0 ? RED : shadeMat('paper'); }); apM.forEach(m => { m.material = k === 1 ? BLUE : shadeMat('paper'); }); });
  }

  // ---------- a synovial joint (a hinge, like the knee) flexing ----------
  {
    const X = ST.joints, K = V(X, 4, 0);
    const fe = asm('femurJ', root, { title: "Hueso superior", sub: "el fémur, que termina en sus cóndilos" });
    stick(fe, V(X, 9, 0), V(X, 4.9, 0), 0.6, { r2: 0.7, name: "Fémur" }); ball(fe, 1.0, [X, 4.6, 0], { name: "Cóndilos femorales", s: [1.1, 0.8, 1] });
    const cart = asm('cartilageJ', root, { title: "Cartílago articular", sub: "cartílago hialino liso sobre cada extremo del hueso" });
    ball(cart, 1.02, [X, 4.5, 0], { pal: 'board', name: "Cartílago articular", s: [1.1, 0.72, 1] });
    const cap = asm('capsule', root, { title: "Cápsula articular", sub: "fibrosa por fuera; la membrana sinovial por dentro produce el líquido" });
    part(cap, open(1.6, 2.4), { name: "Cápsula articular", pos: [X, 4, 0], mat: fader('paper', 0.25) });
    const sf = asm('fluid', root, { title: "Líquido sinovial", sub: "lubrica y nutre el cartílago" });
    ball(sf, 1.25, [X, 4.0, 0], { pal: 'blue', name: "Líquido sinovial", s: [1.1, 0.35, 1], mat: fader('blue', 0.45) });
    const tb = asm('tibiaJ', root, { title: "Hueso inferior", sub: "la tibia: gira sobre la bisagra" });
    const low = new THREE.Group(); low.position.copy(K); tb.add(low);
    part(low, box(2.0, 0.5, 1.8, 0.2), { name: "Meseta tibial", pos: [0, -0.55, 0] }); slab(low, 2.0, 0.12, 1.8, [0, -0.25, 0], { pal: 'board', name: "Cartílago articular" });
    stick(low, V(0, -0.8, 0), V(0, -5, 0), 0.55, { r2: 0.42, name: "Tibia" });
    const lg = asm('ligament', root, { title: "Ligamentos", sub: "tejido conectivo denso que une hueso con hueso" });
    for (const sgn of [-1, 1]) stick(lg, V(X + sgn * 1.15, 5.2, 0), V(X + sgn * 1.15, 3.0, 0), 0.08, { pal: 'dark', name: "Ligamento colateral" });
    let a = 0;
    labels.push(mark('femur', () => V(X + 1.2, 7.5, 0), 'tick'), mark('tibia', () => V(X + 1.0, 1.0, 0), 'tick'), mark("líquido sinovial", () => V(X - 2.8, 4.0, 0.8), "vec blue"), mark('capsule', () => V(X + 2.6, 4.9, 0), 'tick'),
      live(() => V(X, 10.0, 0), () => `articulación en bisagra: flexión ${Math.round(a)}°`, 'board'));
    ups.push(s => { a = M.flexAt(M.U(s, 'joints')); low.rotation.x = -a * Math.PI / 180; });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
