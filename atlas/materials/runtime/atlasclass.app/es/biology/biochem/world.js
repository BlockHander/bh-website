// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Molecules from ../molecules.js (oxygen red, hydrogen paper, carbon ink, nitrogen blue); graph paper from ../kit.js.
// Red marks the thing the page is about, blue a second actor. Every scene loops on the one clock, state.c.
import * as THREE from 'three';
import { graphBoard, liveCurve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat, liveTube, TONE } from '../engine/parts.js';
import { atom, bond, ELEMENTS } from '../molecules.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { water: 0, cap: 26, heat: 52, elem: 80, poly: 106, carb: 132, fat: 158, bilayer: 184, strand: 210, helix: 232, peptide: 256, fold: 282 };
// numbers the figure works out as it moves (main.js's readout shows them)
export const LIVE = { hb: 0, lin: 1, br: 1, ends: 1 };
const TAU = 2 * Math.PI, D2R = Math.PI / 180;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const BASE_PAL = { A: 'red', T: 'blue', U: 'blue', G: 'dark', C: 'base' };
const R_PAL = { N: 'dark', P: 'blue', C: 'red' };

// a mesh not made by part(): pickable and lit like one
const tag = (m, name, tone = 'mid') => { Object.assign(m.userData, { part: name, tone: TONE[tone], baseTone: TONE[tone], home: null, ex: V() }); return m; };
// a part the update moves (never the explode springs)
const free = m => { m.userData.home = null; return m; };
const ball = (parent, r, pal, name, tone = 'mid') => free(part(parent, new THREE.SphereGeometry(r, 20, 14), { pal, tone, name }));

// one water molecule as its own group, O at the origin, the H–O–H angle opening downward; unit: world metres per Å
const halfA = M.WATER.HOH / 2 * D2R;
const H_LOCAL = [V(Math.sin(halfA), -Math.cos(halfA), 0), V(-Math.sin(halfA), -Math.cos(halfA), 0)];
function waterMol(parent, unit, { scale = 0.8, name = "Agua" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const h = H_LOCAL.map(v => v.clone().multiplyScalar(M.WATER.OH * unit));
  atom(g, 'O', [0, 0, 0], { scale, name: "Oxígeno" }); h.forEach(p => atom(g, 'H', p.toArray(), { scale, name: "Hidrógeno" }));
  h.forEach(p => bond(g, V(), p, { r: 0.05 * scale / 0.8, name: "Enlace covalente O–H" }));
  g.userData.h = h;
  return g;
}

// points along a tube (static), for strands and chains
const tube = (parent, pts, r, pal, name, tone = 'mid') => part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), pts.length * 6, r, 10), { pal, tone, name });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 1.1 water molecules tumbling; hydrogen bonds form and break ----------
  {
    const U = 0.6, S = M.WATER.OO * U, P = M.WATER.period, X = ST.water;
    const others = asm('waters', root, { title: "Agua líquida", sub: "moléculas en movimiento, nunca quietas" });
    const focus = asm('water', root, { title: "Una molécula de agua", sub: "polar: δ− en el oxígeno, δ+ en cada hidrógeno" });
    const hbg = asm('hbonds', root, { title: "Puentes de hidrógeno", sub: "del hidrógeno δ+ de una molécula al oxígeno δ− de la siguiente" });
    const mols = [];
    let k = 0;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++, k++) {
      const isF = i === 1 && j === 2;
      const g = waterMol(isF ? focus : others, U, { scale: isF ? 0.95 : 0.8 });
      const r = n => Math.sin(k * 12.9898 + n * 78.233) * 43758.5453 % 1;    // fixed pseudo-random phases
      mols.push({ g, base: V(X + (j - 1.5) * S, (i - 1.5) * S * 0.92, ((i + j) % 2 ? 0.45 : -0.45) + 0.3 * r(1)),
        ph: [r(2), r(3), r(4), r(5), r(6), r(7)].map(v => v * TAU), sp: [1 + (k % 3), 1 + ((k + 1) % 2), ((k % 2) ? 1 : -1) * (1 + (k % 2))],
        euler: new THREE.Euler(), O: V(), H: [V(), V()] });
    }
    const pool = Array.from({ length: 40 }, () => rod(hbg, { r: 0.035, pal: 'blue', name: "Puente de hidrógeno" }));
    const cut = M.WATER.hbMax * U, d1 = V(), d2 = V();
    const F = mols[6];
    labels.push(
      mark('δ−', () => F.O.clone().add(V(0, 0.42, 0.3)), "vec red"),
      mark('δ+', () => F.H[0].clone().add(V(0.2, -0.25, 0.3)), "vec blue"),
      mark('δ+', () => F.H[1].clone().add(V(-0.2, -0.25, 0.3)), "vec blue"));
    ups.push(({ c }) => {
      const w = TAU * c / P;
      for (const m of mols) {
        const [a, b, e, f, g2, h] = m.ph;
        m.g.position.set(m.base.x + 0.3 * Math.sin(w + a), m.base.y + 0.3 * Math.sin(2 * w + b), m.base.z + 0.25 * Math.sin(w + e));
        m.euler.set(f + m.sp[0] * w, g2 + m.sp[1] * w, h + m.sp[2] * w);
        m.g.quaternion.setFromEuler(m.euler);
        m.O.copy(m.g.position);
        m.g.userData.h.forEach((p, n) => m.H[n].copy(p).applyQuaternion(m.g.quaternion).add(m.g.position));
      }
      let n = 0;
      for (const a of mols) for (const hp of a.H) for (const b of mols) {
        if (a === b || n >= pool.length) continue;
        d1.subVectors(b.O, hp); const d = d1.length();
        if (d > cut) continue;
        d2.subVectors(hp, a.O);
        if (d1.dot(d2) < 0.55 * d * d2.length()) continue;      // roughly in line: O–H ··· O
        setRod(pool[n++], hp, b.O);
      }
      LIVE.hb = n;
      for (let i = n; i < pool.length; i++) pool[i].visible = false;
    });
  }

  // ---------- 1.1 cohesion and adhesion: water climbs narrow glass tubes ----------
  {
    const X = ST.cap, Y0 = -2.35, K = 0.085, VR = [0.42, 0.26, 0.15], XS = [-2.2, 0, 2.2];
    const dish = asm('dish', root, { title: "Un plato con agua", sub: "el depósito donde se apoyan los tubos" });
    part(dish, cyl(3.6, 0.5, 48), { pal: 'paper', pos: [X, -2.7, 0], name: "Plato" });
    part(dish, cyl(3.45, 0.32, 48), { pal: 'blue', tone: 'lo', pos: [X, -2.5, 0], name: "Agua", mat: shadeMat('blue', { opacity: 0.55 }) });
    const glass = asm('tubes', root, { title: "Tubos de vidrio", sub: "vidrio polar: el agua se adhiere a él" });
    const colG = asm('columns', root, { title: "Columnas de agua", sub: "jalada hacia arriba por la adhesión, unida por la cohesión" });
    const glassMat = shadeMat('paper', { opacity: 0.32 });
    const cols = M.CAP.radii.map((r, i) => {
      part(glass, cyl(VR[i], 6.2, 32), { pos: [X + XS[i], 0.55, 0], name: `Tubo, radio ${r} mm`, mat: glassMat, tone: 'lo' });
      const m = free(part(colG, cyl(VR[i] * 0.86, 1, 32), { pal: 'blue', tone: 'hi', name: "Columna de agua" }));
      const R = VR[i] * 0.86, d = R * 0.5, lm = shadeMat('blue').clone(); lm.side = THREE.DoubleSide;
      const men = free(part(colG, new THREE.LatheGeometry([0, 0.35, 0.65, 0.88, 1].map(f => new THREE.Vector2(Math.max(f * R, 0.001), -d * (1 - f * f))), 24), { tone: 'hi', name: "Menisco", mat: lm }));
      return { m, men, d, h: M.capHeight(r), x: X + XS[i] };
    });
    let rise = 1;
    labels.push(
      ...M.CAP.radii.map((r, i) => mark(`<i>r</i> = ${r} mm`, () => V(X + XS[i], 4.1, 0))),
      ...cols.map(C => live(() => V(C.x + 0.55 + (C.x > X ? -1.05 : 0), Y0 + C.h * K * rise + 0.25, 0), () => `${(C.h * rise).toFixed(1)} mm`)));
    ups.push(({ c }) => {
      rise = M.capRise(c);
      for (const C of cols) {
        const h = Math.max(C.h * K * rise, 0.02);
        const hc = Math.max(h - C.d, 0.01);
        C.m.scale.set(1, hc, 1); C.m.position.set(C.x, Y0 + hc / 2, 0);
        C.men.position.set(C.x, Y0 + hc + C.d, 0);      // a concave surface: water drawn up the glass at the edge
      }
    });
  }

  // ---------- 1.1 holding heat: temperature against time, water and ethanol on equal heaters ----------
  {
    const X = ST.heat;
    const B = graphBoard(root, { at: [X - 5.2, -5.6, 0], x: [0, 120], y: [20, 50], unit: [0.05, 0.15], grid: [10, 5], ticks: [30, 10] });
    const wg = asm('heatWater', root, { title: "Agua", sub: `calor específico ${M.HEAT.cWater} J/(g·°C)` });
    const eg = asm('heatEthanol', root, { title: "Etanol", sub: `calor específico ${M.HEAT.cEthanol} J/(g·°C)` });
    const wc = liveCurve(B, wg, { pal: 'red', r: 0.04, name: "Temperatura del agua" }), ec = liveCurve(B, eg, { pal: 'dark', r: 0.035, name: "Temperatura del etanol" });
    const wd = dot(wg, { pal: 'red', r: 0.1, name: "Agua ahora" }), ed = dot(eg, { pal: 'dark', r: 0.1, name: "Etanol ahora" });
    const glassMat = shadeMat('paper', { opacity: 0.3 });
    const thermo = [];
    [[wg, 'red', 'blue', M.HEAT.cWater, X + 2.4], [eg, 'dark', 'base', M.HEAT.cEthanol, X + 4.4]].forEach(([g, tp, lp, cp, x]) => {
      part(g, box(1.2, 0.35, 1.2, 0.05), { pal: 'dark', pos: [x, -2.25, 0], name: "Calentador, 50 W" });
      part(g, cyl(0.6, 1.7, 40), { pos: [x, -1.2, 0], mat: glassMat, tone: 'lo', name: "Vaso de precipitados" });
      part(g, cyl(0.54, 1.1, 40), { pal: lp, pos: [x, -1.48, 0], name: "100 g de líquido", mat: shadeMat(lp, { opacity: 0.7 }) });
      part(g, cyl(0.07, 3.2, 12), { pos: [x + 0.25, -0.1, 0.2], mat: glassMat, tone: 'lo', name: "Termómetro" });
      part(g, new THREE.SphereGeometry(0.12, 16, 12), { pal: tp, pos: [x + 0.25, -1.65, 0.2], name: "Bulbo del termómetro" });
      thermo.push({ col: free(part(g, cyl(0.045, 1, 10), { pal: tp, tone: 'hi', name: "Columna del termómetro" })), x: x + 0.25, cp });
    });
    let t = 0;
    const Tw = tt => M.temp(M.HEAT.cWater, tt), Te = tt => M.temp(M.HEAT.cEthanol, tt);
    labels.push(...B.tickLabels({ xName: "<i>t</i> (s)", yName: "<i>T</i> (°C)" }),
      mark('water', () => V(X + 2.4, -2.75, 0.7)), mark('ethanol', () => V(X + 4.4, -2.75, 0.7)),
      live(() => B.P(t, Tw(t)).add(V(0.45, -0.25, 0)), () => `${Tw(t).toFixed(1)} °C`),
      live(() => B.P(t, Te(t)).add(V(-0.5, 0.3, 0)), () => `${Te(t).toFixed(1)} °C`));
    ups.push(({ c }) => {
      t = M.heatTime(c);
      const tt = Math.max(t, 0.6);
      wc.set(Tw, 0, tt); ec.set(Te, 0, tt);
      putAt(B, wd, t, Tw(t), 0.08); putAt(B, ed, t, Te(t), 0.08);
      for (const th of thermo) { const h = 0.2 + (M.temp(th.cp, t) - 15) * 0.075; th.col.scale.set(1, h, 1); th.col.position.set(th.x, -1.6 + h / 2, 0.2); }
    });
  }

  // ---------- 1.2 the elements of life: atoms from the environment, built into each class ----------
  {
    const X = ST.elem, C0 = V(X, 1.3, 0);
    const tg = asm('tiles', root, { title: "Seis elementos", sub: "C, H, O, N, P, S: la mayor parte de la masa de toda macromolécula" });
    const bg = asm('build', root, { title: "Una macromolécula, ensamblándose", sub: "solo los elementos que usa su clase" });
    const tiles = M.ELEMS.map((el, i) => {
      const g = new THREE.Group(); tg.add(g); g.position.set(X + (i - 2.5) * 1.6, -2.2, 0);
      part(g, box(1.3, 1.3, 0.3, 0.06), { pal: 'board', tone: 'lo', name: `mosaico ${el}` });
      atom(g, el, [0, 0.12, 0.38], { scale: 1.15, name: el });
      return g;
    });
    // up to two atoms of each element fly to the cluster; slots spread over a small sphere (Fibonacci points)
    const slots = Array.from({ length: 12 }, (_, i) => { const y = 1 - 2 * (i + 0.5) / 12, r = Math.sqrt(1 - y * y), a = i * 2.39996; return V(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(1.4).add(C0); });
    const flyers = M.ELEMS.map(el => [0, 1].map(() => {
      const [pal, r] = ELEMENTS[el];
      return ball(bg, r * 1.25, pal, el);
    }));
    let k = 0;
    labels.push(...M.ELEMS.map((el, i) => mark(el, () => tiles[i].position.clone().add(V(-0.42, 0.42, 0.25)), 'board')),
      ...M.ELEMS.map((el, i) => mark(M.SOURCES[el], () => tiles[i].position.clone().add(V(0, -0.95, 0)))),
      live(() => V(X - 0.9, 3.5, 0), () => M.CLASSES[k].name, 'board'));
    const from = V();
    ups.push(({ c }) => {
      k = M.elemClass(c);
      const u = M.frac(c / M.ELEM_PERIOD), cls = M.CLASSES[k];
      tiles.forEach((g, i) => { g.position.y = -2.2 + (cls.els.includes(M.ELEMS[i]) ? 0.3 * M.smooth(u * 6) * (1 - M.smooth((u - 0.9) * 10)) : 0); });
      let s = 0;
      M.ELEMS.forEach((el, i) => flyers[i].forEach((b, j) => {
        const on = cls.els.includes(el) && !(j === 1 && (el === 'P' || el === 'S' || el === 'N'));   // one of the rarer three, two of C, H, O
        b.visible = on;
        if (!on) return;
        const slot = slots[s++ % slots.length];
        from.copy(tiles[i].position).add(V(0, 0.12, 0.38));
        const f = M.smooth((u - 0.05 - j * 0.08) / 0.45);
        b.position.lerpVectors(from, slot, f);
        b.position.z += Math.sin(f * Math.PI) * 1.2;
        b.scale.setScalar(1 - M.smooth((u - 0.88) / 0.12));
      }));
    });
  }

  // ---------- 1.3 dehydration synthesis (water out) and hydrolysis (water in): the same film run both ways ----------
  {
    const X = ST.poly, N = M.POLY.n, SP = 1.5, Y = 0.2, U = 0.5;
    const slot = i => V(X + (i - (N - 1) / 2) * SP, Y, 0);
    const start = i => V(X + (i - (N - 1) / 2) * SP + 0.9, -2.5, 0.4);
    const mg = asm('monomers', root, { title: "Monómeros", sub: "subunidades unidas por enlaces covalentes en un polímero" });
    const rg = asm('released', root, { title: "Agua", sub: "una molécula sale por cada enlace formado y una entra por cada enlace roto" });
    const kg = asm('links', root, { title: "Enlaces covalentes", sub: "entre monómeros: se forman por deshidratación y se rompen por hidrólisis" });
    const hex = cyl(0.55, 0.45, 6).rotateX(Math.PI / 2);
    const mons = Array.from({ length: N }, (_, i) => {
      const g = new THREE.Group(); mg.add(g);
      part(g, hex, { pal: 'paper', tone: 'mid', name: "Monómero" });
      atom(g, 'O', [-0.82, 0, 0], { scale: 0.62, name: "Oxígeno (se queda: se convierte en el puente)" });
      if (i === 0) atom(g, 'H', [-1.12, 0.2, 0], { scale: 0.62, name: "Hidrógeno" });
      if (i === N - 1) { atom(g, 'O', [0.82, 0, 0], { scale: 0.62, name: "Hidroxilo" }); atom(g, 'H', [1.12, -0.2, 0], { scale: 0.62, name: "Hidroxilo" }); }
      return g;
    });
    // joint j (1 … N−1): the OH leaving monomer j − 1 and the H leaving monomer j become one water
    const H_W = H_LOCAL.map(v => v.clone().multiplyScalar(M.WATER.OH * U * 1.3));
    const joints = Array.from({ length: N - 1 }, (_, n) => {
      const j = n + 1;
      return { j, O: atom(rg, 'O', [0, 0, 0], { scale: 0.62, name: "Agua" }), Ha: atom(rg, 'H', [0, 0, 0], { scale: 0.62, name: "Agua" }), Hb: atom(rg, 'H', [0, 0, 0], { scale: 0.62, name: "Agua" }),
        link: free(rod(kg, { r: 0.07, pal: 'red', name: "Enlace covalente" })), fl: V(X + (j - N / 2) * SP, 2.35, 0) };
    });
    joints.forEach(J => { for (const a of [J.O, J.Ha, J.Hb]) free(a); });
    const pos = Array.from({ length: N }, () => V()), a = V(), b = V();
    let T = 0, building = true;
    labels.push(live(() => V(X - 4.4, 3.3, 0), () => building ? "síntesis por deshidratación: sale agua →" : "← hidrólisis: entra agua", 'board'),
      mark("H<sub>2</sub>O", () => T > 2 ? V(X + 4.5, 2.35, 0) : null));
    ups.push(({ c }) => {
      T = M.polyT(c); building = M.polyBuilding(c);
      for (let i = 0; i < N; i++) {
        const s = i === 0 ? 2 : T - M.POLY.step * (i - 1);
        pos[i].lerpVectors(start(i), slot(i), M.smooth(s));
        mons[i].position.copy(pos[i]);
      }
      for (const J of joints) {
        const s = T - M.POLY.step * (J.j - 1);         // 0–1: monomer j arrives; 1–2: the water leaves
        // attached: OH on the right of j − 1, H on the left of j, riding with their monomers
        a.copy(pos[J.j - 1]).add(V(0.82, 0, 0)); b.copy(pos[J.j]).add(V(-1.12, 0.2, 0));
        const f = M.smooth(s - 1);
        J.O.position.lerpVectors(a, J.fl, f);
        J.Ha.position.lerpVectors(a.clone().add(V(0.3, -0.2, 0)), J.fl.clone().add(H_W[0]), f);
        J.Hb.position.lerpVectors(b, J.fl.clone().add(H_W[1]), f);
        J.link.visible = s >= 1;
        if (s >= 1) setRod(J.link, pos[J.j - 1].clone().add(V(0.5, 0, 0)), pos[J.j].clone().add(V(-0.72, 0, 0)));
      }
    });
  }

  // ---------- 1.4 carbohydrates: a linear chain grows at one end, a branched one at every end ----------
  {
    const X = ST.carb, SP = 0.72;
    const lg = asm('linear', root, { title: "Un polisacárido lineal", sub: "una cadena, un extremo en crecimiento" });
    const bg = asm('branched', root, { title: "Un polisacárido ramificado", sub: "muchos extremos, que se construyen y se degradan a la vez" });
    const hex = cyl(0.3, 0.22, 6).rotateX(Math.PI / 2);
    const mk = (g, p, depth, parent) => ({ m: free(part(g, hex, { pal: 'paper', tone: 'mid', name: "Monosacárido" })), p, depth, parent, kids: 0,
      l: parent ? free(rod(g, { r: 0.05, pal: 'dark', name: "Enlace covalente" })) : null });
    const lin = Array.from({ length: M.CARB.linear }, (_, i) => mk(lg, V(X - 3.6 + i * SP, 2.3, 0), i, null));
    lin.forEach((n, i) => { if (i) { n.parent = lin[i - 1]; n.l = free(rod(lg, { r: 0.05, pal: 'dark', name: "Enlace covalente" })); } });
    const tree = [];
    const arm = (from, deg, count) => { let p = from; const dir = V(Math.cos(deg * D2R), Math.sin(deg * D2R), 0).multiplyScalar(SP); for (let k = 0; k < count; k++) { const n = mk(bg, p.p.clone().add(dir), p.depth + 1, p); p.kids++; tree.push(n); p = n; } return tree.filter(t => t.parent && t.depth > from.depth).length; };
    const r0 = mk(bg, V(X - 3.6, -1.0, 0), 0, null); tree.push(r0);
    arm(r0, 0, 10);
    const main = tree.slice();
    arm(main[2], 60, 4); const upA = tree.slice(-4);
    arm(main[5], -60, 3);
    arm(main[7], 60, 3);
    arm(upA[1], 120, 2);
    let gen = 0;
    labels.push(mark("lineal: un extremo", () => V(X - 3.9, 3.05, 0), 'board'), mark("ramificado: muchos extremos", () => V(X - 3.9, -3.2, 0), 'board'));
    ups.push(({ c }) => {
      gen = M.carbGen(c);
      const fade = 1 - M.smooth((c % M.CARB.period - M.CARB.period + 0.8) / 0.8);
      let L = 0, Bn = 0, ends = 0;
      for (const set of [lin, tree]) for (const n of set) {
        const s = M.clamp01((gen + 1 - n.depth) * 2.5) * fade;
        n.m.visible = s > 0.01; n.m.position.copy(n.p); n.m.scale.setScalar(Math.max(s, 0.01));
        if (n.l) { n.l.visible = n.m.visible; if (n.l.visible) setRod(n.l, n.parent.p, n.p); }
        if (n.m.visible && fade > 0.99) { if (set === lin) L++; else Bn++; }
      }
      for (const n of tree) if (n.m.visible && !tree.some(k => k.parent === n && k.m.visible)) ends++;
      Object.assign(LIVE, { lin: L, br: Bn, ends });
    });
  }

  // ---------- 1.5 fatty acids: straight saturated tails pack; kinked unsaturated ones can't ----------
  {
    const X = ST.fat, STEP = 0.25, ZZ = 0.1, NC = 18;
    const tailPts = kinked => {
      const pts = []; let p = V(0, 0, 0), dir = V(0, -1, 0);
      for (let k = 0; k < NC; k++) {
        if (kinked && k === 9) dir.applyAxisAngle(V(0, 0, 1), M.KINK * D2R);
        const perp = V(-dir.y, dir.x, 0).multiplyScalar(k % 2 ? ZZ : -ZZ);
        pts.push(p.clone().add(perp)); p = p.clone().addScaledVector(dir, STEP);
      }
      return pts;
    };
    const geo = kinked => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tailPts(kinked), false, 'catmullrom', 0.1), 120, 0.065, 8);
    const gS = geo(false), gU = geo(true), uPts = tailPts(true);
    const sg = asm('saturated', root, { title: "Ácidos grasos saturados", sub: "solo enlaces simples C–C: rectas, empaquetadas, sólidas" });
    const ug = asm('unsaturated', root, { title: "Ácidos grasos insaturados", sub: "un doble enlace C=C dobla cada cadena" });
    const dbg = asm('double', root, { title: "Los dobles enlaces", sub: "C=C cis: una curva fija en la cadena" });
    const mol = (g, kinked, x, i) => {
      const h = new THREE.Group(); g.add(h); h.position.set(x, 2.2, (i % 2) * 0.35 - 0.17);
      part(h, kinked ? gU : gS, { pal: 'ink', tone: 'mid', name: "Cola de hidrocarburo" });
      atom(h, 'O', [0, 0.28, 0], { scale: 0.9, pal: 'base', name: "Cabeza carboxilo (polar)" });
      if (kinked) { const d = rod(dbg, { r: 0.05, pal: 'red', name: "Doble enlace C=C" }); h.userData.db = d; }
      return { h, x, ph: i * 1.7, kinked };
    };
    const tails = [...Array.from({ length: 6 }, (_, i) => mol(sg, false, X - 4.1 + i * 0.5, i)), ...Array.from({ length: 6 }, (_, i) => mol(ug, true, X + 0.7 + i * 0.95, i))];
    const a = V(), b = V(), off = V();
    labels.push(mark('saturated', () => V(X - 3.1, 3.2, 0), 'board'), mark('unsaturated', () => V(X + 2.2, 3.2, 0), 'board'));
    ups.push(({ c }) => {
      const w = TAU * c / 12;
      for (const T of tails) {
        const amp = T.kinked ? 0.13 : 0.035;
        T.h.rotation.z = amp * Math.sin(w * 2 + T.ph); T.h.position.x = T.x + amp * 0.8 * Math.sin(w * 3 + T.ph * 1.3);
        T.h.position.y = 2.2 + (T.kinked ? 0.08 : 0.02) * Math.sin(w * 4 + T.ph);
        if (T.kinked) {
          T.h.updateMatrixWorld();
          a.copy(uPts[8]); b.copy(uPts[9]); off.subVectors(b, a).set(-(b.y - a.y), b.x - a.x, 0).normalize().multiplyScalar(0.13);
          setRod(T.h.userData.db, T.h.localToWorld(a.add(off)), T.h.localToWorld(b.add(off)));
        }
      }
    });
  }

  // ---------- 1.5 the phospholipid bilayer, with cholesterol and water either side ----------
  {
    const X = ST.bilayer, N = 12, SP = 0.62, L = 1.45;
    const hg = asm('heads', root, { title: "Cabezas de los fosfolípidos", sub: "con fosfato, polares: miran hacia el agua" });
    const tg = asm('tails', root, { title: "Colas de ácidos grasos", sub: "no polares: se esconden del agua, dentro de la bicapa" });
    const cg = asm('chol', root, { title: "Colesterol", sub: "un esteroide entre las colas: estabiliza la membrana" });
    const wg = asm('bwater', root, { title: "Agua", sub: "dentro y fuera de la célula" });
    const straight = new THREE.TubeGeometry(new THREE.LineCurve3(V(0, 0, 0), V(0, -L, 0)), 4, 0.055, 8);
    const kinked = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0, 0), V(0, -0.65, 0), V(0.28, -1.2, 0), V(0.35, -L + 0.05, 0)]), 16, 0.055, 8);
    const headGeo = new THREE.SphereGeometry(0.27, 20, 14);
    const lips = [];
    for (const side of [1, -1]) for (let i = 0; i < N; i++) {
      const head = part(hg, headGeo, { pal: 'base', tone: 'mid', name: "Cabeza polar" });
      const t1 = part(tg, straight, { pal: 'dark', tone: 'mid', name: "Cola saturada" }), t2 = part(tg, kinked, { pal: 'dark', tone: 'mid', name: "Cola insaturada" });
      lips.push({ head: free(head), t: [free(t1), free(t2)], x: X + (i - (N - 1) / 2) * SP, side, ph: i * 2.1 + (side > 0 ? 0 : 1) });
    }
    const chols = [-2.5, -0.6, 1.3, 3.1].map((x, i) => {
      const side = i % 2 ? -1 : 1, g = new THREE.Group(); cg.add(g);
      part(g, box(0.18, 0.95, 0.32, 0.04), { pal: 'blue', tone: 'mid', name: "Anillos de esteroide" });
      atom(g, 'O', [0, side * 0.55, 0], { scale: 0.55, name: "Hidroxilo" });
      return { g, x: X + x + 0.31, side, ph: i * 1.3 };
    });
    const waters = Array.from({ length: 14 }, (_, i) => ({ g: waterMol(wg, 0.45, { scale: 0.6 }), side: i % 2 ? 1 : -1, x: X - 3.6 + (i >> 1) * 1.15, ph: i * 2.3 }));
    labels.push(mark("agua (afuera)", () => V(X - 4.6, 3.35, 0)), mark("agua (adentro)", () => V(X - 4.6, -3.35, 0)),
      mark("interior hidrofóbico", () => V(X + 4.4, 0, 0)));
    const q = new THREE.Quaternion(), zAx = V(0, 0, 1), base = V();
    ups.push(({ c }) => {
      const w = TAU * c / 12;
      for (const l of lips) {
        const dy = 0.06 * Math.sin(w * 2 + l.ph), dx = 0.05 * Math.sin(w * 3 + l.ph * 1.7), rz = 0.07 * Math.sin(w * 2 + l.ph * 0.6);
        base.set(l.x + dx, l.side * 1.75 + dy, 0);
        l.head.position.copy(base);
        q.setFromAxisAngle(zAx, rz + (l.side > 0 ? 0 : Math.PI));
        l.t.forEach((t, k) => { t.position.copy(base).add(V((k ? 0.11 : -0.11), -0.2 * l.side, 0).applyAxisAngle(zAx, rz)); t.quaternion.copy(q); });
      }
      for (const ch of chols) { ch.g.position.set(ch.x + 0.04 * Math.sin(w * 2 + ch.ph), ch.side * 0.92 + 0.05 * Math.sin(w * 3 + ch.ph), 0.05); ch.g.rotation.z = 0.06 * Math.sin(w + ch.ph); }
      for (const W of waters) {
        W.g.position.set(W.x + 0.3 * Math.sin(w + W.ph), W.side * (2.75 + 0.25 * Math.sin(w * 2 + W.ph)), 0.3 * Math.sin(w + W.ph * 2));
        W.g.rotation.set(W.ph + w, W.ph * 2 + 2 * w, W.ph - w);
      }
    });
  }

  // ---------- 1.6 a strand grows at its 3′ end, nucleotide by nucleotide ----------
  {
    const X0 = ST.strand - 1.2, SPY = 0.8, Y0 = -3.2, NS = M.STRAND.show - 1, NP = NS + 2;
    const yAt = p => Y0 + p * SPY;
    const pg = asm('phosphates', root, { title: "Fosfatos", sub: "une el carbono 3′ de un azúcar con el 5′ del siguiente" });
    const sgp = asm('sugars', root, { title: "Azúcares", sub: "desoxirribosa: cinco carbonos, un extremo 5′ y uno 3′" });
    const bgp = asm('bases', root, { title: "Bases nitrogenadas", sub: "A, T, G, C: la secuencia es la información" });
    const ig = asm('incoming', root, { title: "El siguiente nucleótido", sub: "se añade al hidroxilo 3′ libre, nunca al extremo 5′" });
    const pent = cyl(0.32, 0.22, 5).rotateX(Math.PI / 2), slab = box(1.2, 0.26, 0.42, 0.05), phos = new THREE.SphereGeometry(0.18, 18, 12);
    const nuc = (gs, name) => ({ ph: free(part(gs[0], phos, { pal: 'dark', name: `Fosfato${name}` })), su: free(part(gs[1], pent, { pal: 'paper', name: `Azúcar${name}` })),
      ba: free(part(gs[2], slab, { pal: 'red', name: `Base${name}` })), ln: free(rod(gs[0], { r: 0.05, pal: 'dark', name: `Enlace fosfodiéster${name}` })) });
    const pool = Array.from({ length: NP }, () => nuc([pg, sgp, bgp], ''));
    const inc = nuc([ig, ig, ig], ", entrante");
    const baseOf = n => M.STRAND.seq[((n % 8) + 8) % 8];
    const put = (N, x, y, sc, b) => {
      N.ph.position.set(x, y - 0.45, 0); N.su.position.set(x, y, 0); N.ba.position.set(x + 0.95, y, 0);
      for (const o of [N.ph, N.su, N.ba]) o.scale.setScalar(sc);
      N.ba.material = shadeMat(BASE_PAL[b]);
    };
    let m = 0, u = 0, s = 0, ia = 0;
    const show = Array.from({ length: NP }, () => ({ n: 0, on: false, y: 0 }));
    labels.push(...show.map(S => live(() => S.on ? V(X0 + 0.95, S.y, 0.35) : null, () => baseOf(S.n), 'vec')),
      live(() => u < 0.45 ? V(X0 + 2.2 * (1 - ia) + 0.95, yAt(NS + 1) + 0.9 * (1 - ia), 0.35) : null, () => baseOf(m + 1), 'vec'),
      mark("Extremo 5′", () => V(X0 - 1.0, Y0 - 0.25, 0)),
      live(() => V(X0 - 1.0, yAt(NS + (u > 0.45 ? 1 : 0) - s) - 0.0, 0), () => "Extremo 3′ (OH)"));
    ups.push(({ c }) => {
      m = M.strandCycle(c); u = M.frac(c / M.STRAND.step);
      s = u < 0.55 ? 0 : M.smooth((u - 0.55) / 0.45);
      for (let n = m - NS; n <= m + 1; n++) {
        const N = pool[((n % NP) + NP) % NP], S = show[((n % NP) + NP) % NP];
        const p = n - m + NS - s, on = n <= m || u >= 0.45;
        S.n = n; S.on = on && p > -0.5; S.y = yAt(p);
        for (const o of [N.ph, N.su, N.ba, N.ln]) o.visible = on;
        if (!on) continue;
        put(N, X0, yAt(p), M.clamp01(p + 1), baseOf(n));
        N.ln.visible = p > 0.05;
        if (N.ln.visible) setRod(N.ln, V(X0, yAt(p) - 0.2, 0), V(X0, yAt(p - 1) + 0.2, 0));
      }
      ia = M.smooth(u / 0.45);
      const a = ia, flying = u < 0.45;
      for (const o of [inc.ph, inc.su, inc.ba]) o.visible = flying;
      inc.ln.visible = false;
      if (flying) put(inc, X0 + 2.2 * (1 - a), yAt(NS + 1) + 0.9 * (1 - a), 1, baseOf(m + 1));
    });
  }

  // ---------- 1.6 the double helix, turning: antiparallel strands, paired bases ----------
  {
    const X = ST.helix, R = 1.4, RISE = 0.48, seq = M.HELIX.seq, N = seq.length, OFF = 150 * D2R;
    const g = new THREE.Group(); g.position.set(X, 0, 0); root.add(g);
    const s1 = asm('strand1', g, { title: "Cadena 1", sub: "va de 5′ a 3′ hacia arriba" });
    const s2 = asm('strand2', g, { title: "Cadena 2", sub: "va de 5′ a 3′ hacia abajo: antiparalela" });
    const pg = asm('pairs', g, { title: "Pares de bases", sub: "A–T con dos puentes de hidrógeno, G–C con tres" });
    const at = (i, k) => { const th = i * TAU / M.HELIX.perTurn + (k ? OFF : 0); return V(R * Math.cos(th), (i - (N - 1) / 2) * RISE, R * Math.sin(th)); };
    const path = k => Array.from({ length: 2 * N + 3 }, (_, j) => at((j - 1.5) / 2, k));
    tube(s1, path(0), 0.11, 'paper', "Esqueleto de azúcar y fosfato");
    tube(s2, path(1), 0.11, 'base', "Esqueleto de azúcar y fosfato");
    const phos = new THREE.SphereGeometry(0.17, 16, 12), hb = new THREE.SphereGeometry(0.05, 10, 8), stick = new THREE.CylinderGeometry(0.11, 0.11, 1, 12);
    const UP = V(0, 1, 0);
    for (let i = 0; i < N; i++) {
      const b1 = seq[i], b2 = M.PAIR[b1], A = at(i, 0), B = at(i, 1), mid = A.clone().lerp(B, 0.5), dir = B.clone().sub(A).normalize();
      part(s1, phos, { pal: 'dark', pos: A.toArray(), name: "Fosfato" }); part(s2, phos, { pal: 'dark', pos: B.toArray(), name: "Fosfato" });
      for (const [P, b, sgn] of [[A, b1, 1], [B, b2, -1]]) {
        const e = mid.clone().addScaledVector(dir, -sgn * 0.13), m = part(pg, stick, { pal: BASE_PAL[b], name: { A: "Adenina", T: "Timina", G: "Guanina", C: "Citosina" }[b] });
        m.position.copy(P).lerp(e, 0.5); m.scale.y = P.distanceTo(e); m.quaternion.setFromUnitVectors(UP, dir); m.userData.home = m.position.clone();
      }
      const n = M.HBONDS[b1];
      for (let k = 0; k < n; k++) part(pg, hb, { pal: 'paper', tone: 'lo', name: "Puente de hidrógeno", pos: mid.clone().add(V(0, (k - (n - 1) / 2) * 0.11, 0)).toArray() });
    }
    const cone = new THREE.ConeGeometry(0.2, 0.45, 18);
    const ends = [];
    for (const k of [0, 1]) {
      const a = at(k ? -0.75 : N + 0.25, k), b = at(k ? -0.25 : N - 0.25, k), m = part(k ? s2 : s1, cone, { pal: k ? 'base' : 'paper', name: "Extremo 3′" });
      m.position.copy(a); m.quaternion.setFromUnitVectors(UP, a.clone().sub(b).normalize());
      ends.push([at(k ? N + 0.25 : -0.75, k), '5′'], [a, '3′']);
    }
    const tmp = ends.map(() => V());
    labels.push(...ends.map(([p, h], i) => mark(h, () => tmp[i].copy(p).add(V(0, p.y > 0 ? 0.45 : -0.45, 0)).applyMatrix4(g.matrixWorld), 'vec')));
    ups.push(({ c }) => { g.rotation.y = TAU * c / M.HELIX.period; g.updateMatrixWorld(); });
  }

  // ---------- 1.7 amino acids join by peptide bonds at the C-terminus, water out each time ----------
  {
    const X0 = ST.peptide - 4.2, SPX = 1.05, NS = M.PEPTIDE.show - 1, NP = NS + 2, cls = M.PEPTIDE.classes;
    const xAt = p => X0 + p * SPX;
    const kg = asm('backbone', root, { title: "El esqueleto", sub: "N–C–C repetido: grupo amino, carbono central, carboxilo" });
    const rgp = asm('rgroups', root, { title: "Grupos R", sub: "cadenas laterales: no polares (gris), polares (azul), con carga (rojo)" });
    const wg = asm('pwater', root, { title: "Agua", sub: "se libera cada vez que se forma un enlace peptídico" });
    const ig = asm('incomingAA', root, { title: "El siguiente aminoácido", sub: "unido al extremo carboxilo de la cadena" });
    const sm = new THREE.SphereGeometry(0.1, 14, 10), ca = new THREE.SphereGeometry(0.17, 18, 12), rg = new THREE.SphereGeometry(0.27, 20, 14);
    const res = (gk, gr, name) => ({ N: free(part(gk, sm, { pal: 'blue', name: `Nitrógeno del grupo amino${name}` })), CA: free(part(gk, ca, { pal: 'ink', name: `Carbono central${name}` })),
      C: free(part(gk, sm, { pal: 'ink', name: `Carbono del carboxilo${name}` })), O: free(part(gk, sm, { pal: 'red', name: `Oxígeno del carbonilo${name}` })),
      R: free(part(gr, rg, { pal: 'dark', name: `Grupo R${name}` })), b: [0, 1, 2].map(() => free(rod(gk, { r: 0.045, pal: 'dark', name: `Enlace del esqueleto${name}` }))),
      rs: free(rod(gr, { r: 0.045, pal: 'dark', name: `Enlace de la cadena lateral${name}` })), pep: free(rod(gk, { r: 0.06, pal: 'red', name: `Enlace peptídico${name}` })) });
    const pool = Array.from({ length: NP }, () => res(kg, rgp, ''));
    const inc = res(ig, ig, ", entrante");
    const wat = waterMol(wg, 0.5, { scale: 0.6 });
    const clsOf = n => cls[((n % cls.length) + cls.length) % cls.length];
    const all = R => [R.N, R.CA, R.C, R.O, R.R, ...R.b, R.rs, R.pep];
    const put = (R, x, y, n, sc) => {
      const up = n % 2 ? -1 : 1, Pn = V(x - 0.38, y - 0.12 * up, 0), Pa = V(x, y + 0.08 * up, 0), Pc = V(x + 0.38, y - 0.12 * up, 0), Po = V(x + 0.42, y - 0.48 * up, 0), Pr = V(x, y + 0.85 * up, 0);
      R.N.position.copy(Pn); R.CA.position.copy(Pa); R.C.position.copy(Pc); R.O.position.copy(Po); R.R.position.copy(Pr);
      for (const o of [R.N, R.CA, R.C, R.O, R.R]) o.scale.setScalar(Math.max(sc, 0.01));
      setRod(R.b[0], Pn, Pa); setRod(R.b[1], Pa, Pc); setRod(R.b[2], Pc, Po); setRod(R.rs, Pa, Pr);
      R.R.material = shadeMat(R_PAL[clsOf(n)]);
      R._n = Pn; R._c = Pc;
    };
    let m = 0, u = 0, s = 0;
    labels.push(mark('N-terminus', () => V(X0 - 0.9, -0.9, 0)), live(() => V(xAt(NS + (u > 0.45 ? 1 : 0) - s) + 0.75, -0.9, 0), () => 'C-terminus'),
      mark("no polar · polar · con carga", () => V(X0 - 0.6, -2.4, 0), 'board'));
    const ax = V();
    ups.push(({ c }) => {
      m = M.peptideCycle(c); u = M.frac(c / M.PEPTIDE.step);
      s = u < 0.55 ? 0 : M.smooth((u - 0.55) / 0.45);
      for (const R of pool) for (const o of all(R)) o.visible = false;
      let prev = null;
      for (let n = m - NS; n <= m + 1; n++) {
        const R = pool[((n % NP) + NP) % NP], p = n - m + NS - s, on = n <= m || u >= 0.45;
        if (!on) continue;
        for (const o of all(R)) o.visible = true;
        put(R, xAt(p), 0, n, M.clamp01(p + 1));
        R.pep.visible = !!prev && p > 0.05;
        if (R.pep.visible) setRod(R.pep, prev._c, R._n);
        if (p <= 0.05) for (const o of [...R.b, R.rs]) o.visible = p > -0.6;
        prev = R;
      }
      const flying = u < 0.45, a = M.smooth(u / 0.45);
      for (const o of all(inc)) o.visible = flying;
      if (flying) { put(inc, xAt(NS + 1) + 1.8 * (1 - a), 1.6 * (1 - a), m + 1, 1); inc.pep.visible = false; }
      // the water leaves from the new bond and fades as it rises
      const wv = u >= 0.45 ? M.clamp01((u - 0.45) / 0.55) : 0;
      wat.visible = u >= 0.45;
      ax.set(xAt(NS + 1 - s) - 0.52, 0.35 + 2.0 * wv, 0.3); wat.position.copy(ax); wat.scale.setScalar(Math.max(1 - wv * wv, 0.01)); wat.rotation.set(wv * 4, wv * 6, 0);
    });
  }

  // ---------- 1.7 one chain folds: primary → secondary → tertiary → quaternary, then denatures ----------
  {
    const X = ST.fold, N = M.FOLD.n, HEL = 11;
    const ag = asm('chainA', root, { title: "Un polipéptido", sub: "su secuencia decide cómo se pliega" });
    const bg = asm('chainB', root, { title: "Un segundo polipéptido", sub: "dos cadenas juntas: estructura cuaternaria" });
    const hg = asm('hbonds2', root, { title: "Puentes de hidrógeno del esqueleto", sub: "mantienen la hélice α y la lámina β plegada" });
    const dg = asm('disulfide', root, { title: "Un puente disulfuro", sub: "un enlace covalente S–S entre los grupos R de dos cisteínas" });
    const helix = (i, x0, dirx, y) => V(x0 + dirx * i * 0.22, y + 0.42 * Math.cos(i * 100 * D2R), 0.42 * Math.sin(i * 100 * D2R));
    const sheet = i => i < 19 ? V((i - 14) * 0.6, 0.4, 0.12 * ((i % 2) ? 1 : -1)) : V(2.4 - (i - 19) * 0.6, -0.4, 0.12 * ((i % 2) ? 1 : -1));
    const K0 = Array.from({ length: N }, (_, i) => V((i - (N - 1) / 2) * 0.42, 0.12 * (i % 2 ? 1 : -1), 0));
    const loop = (a, b, i, bump) => { const t = (i - 10) / 4; return a.clone().lerp(b, t).add(bump.clone().multiplyScalar(Math.sin(t * Math.PI))); };
    const K1 = Array.from({ length: N }, (_, i) => i < HEL ? helix(i, -3.6, 1, 0.6) : i >= 14 ? sheet(i) : null);
    for (let i = HEL; i < 14; i++) K1[i] = loop(K1[10], K1[14], i, V(0, 0.5, 0));
    const K2 = Array.from({ length: N }, (_, i) => i < HEL ? helix(i, 2.4, -1, 1.25) : i >= 14 ? sheet(i) : null);
    for (let i = HEL; i < 14; i++) K2[i] = loop(K2[10], K2[14], i, V(-0.7, 0, 0));
    const shiftX = (K, dx, dy = 0) => K.forEach(p => p.add(V(dx, dy, 0)));
    shiftX(K1, 0.6); shiftX(K2, -0.9);
    const K3 = K2.map(p => p.clone().add(V(0, 0.7, 0)));
    const KB = K2.map(p => V(p.x, -p.y - 0.7, -p.z));                 // the partner chain: the same fold, turned over
    const KS = [K0, K1, K2, K3];
    // the cysteines: the closest helix–sheet pair once folded
    let cys = [0, 14], best = Infinity;
    for (let i = 0; i < HEL; i++) for (let j = 14; j < N; j++) { const d = K2[i].distanceTo(K2[j]); if (d < best) { best = d; cys = [i, j]; } }
    const rCls = 'NNPCNNPNCNPNPCNPNNPNCNPN';
    const rg = new THREE.SphereGeometry(0.16, 16, 12);
    const chain = (g, name) => {
      const balls = Array.from({ length: N }, (_, i) => free(part(g, rg, { pal: cys.includes(i) ? 'paper' : R_PAL[rCls[i]], name: cys.includes(i) ? "Cisteína" : `Aminoácido ${i + 1}` })));
      const NT = 4 * (N - 1), geo = liveTube(NT, 0.06, 8);
      const tubeM = tag(new THREE.Mesh(geo, shadeMat('paper')), `${name} backbone`); g.add(tubeM); tubeM.frustumCulled = false;
      const pts = Array.from({ length: NT + 1 }, () => V()), cur = new THREE.CatmullRomCurve3(balls.map(b => b.position), false, 'centripetal');
      return { balls, set: () => { for (let k = 0; k <= NT; k++) cur.getPoint(k / NT, pts[k]); geo.update(pts); } };
    };
    const A = chain(ag, "Cadena"), B = chain(bg, "Cadena compañera");
    const pairs = [...Array.from({ length: 7 }, (_, i) => [i, i + 4]), ...Array.from({ length: 5 }, (_, k) => [14 + k, 23 - k])];
    const hbs = pairs.map(() => rod(hg, { r: 0.03, pal: 'blue', name: "Puente de hidrógeno" }));
    const ss = rod(dg, { r: 0.06, pal: 'red', name: "Enlace S–S" });
    let stage = 0, from = 0, to = 0, u = 0;
    labels.push(live(() => V(X - 2.2, 3.1, 0), () => from === to ? `${M.FOLD.names[from]} structure` : to === 0 ? "desnaturalización: desplegamiento" : `plegamiento: ${M.FOLD.names[from]} → ${M.FOLD.names[to]}`, 'board'));
    const off = V();
    ups.push(({ c }) => {
      [from, to, u] = M.foldAt(c); stage = M.foldStage(c);
      for (let i = 0; i < N; i++) A.balls[i].position.lerpVectors(KS[from][i], KS[to][i], u).add(V(X, 0, 0));
      A.set();
      // the partner flies in for quaternary structure, and away as the protein unfolds
      const inB = from === 3 && to === 3 ? 1 : to === 3 ? u : from === 3 ? 1 - u : 0;
      B.balls.forEach((b, i) => { b.visible = inB > 0.01; off.set(X, -4 * (1 - inB), 0); b.position.copy(KB[i]).add(off); });
      B.set(); B.balls[0].parent.children.forEach(o => { if (o.isMesh) o.visible = inB > 0.01; });
      pairs.forEach(([i, j], k) => { const d = A.balls[i].position.distanceTo(A.balls[j].position); hbs[k].visible = d < 1.0; if (d < 1.0) setRod(hbs[k], A.balls[i].position, A.balls[j].position); });
      const dss = A.balls[cys[0]].position.distanceTo(A.balls[cys[1]].position);
      ss.visible = dss < best + 0.15; if (ss.visible) setRod(ss, A.balls[cys[0]].position, A.balls[cys[1]].position);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
