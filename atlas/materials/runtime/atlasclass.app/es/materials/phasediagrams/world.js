// The figure: one scene per idea, spread along +x. Phase diagrams are graph paper from ../kit.js with their lines as
// ink tubes; beside each, a disc shows the alloy's microstructure at the temperature of the moving point. Colour
// code: red for what the page is about (the alloy being cooled, the region or phase being read, the new phase),
// blue for a second actor (the tie line's ends, the second phase's lamellae, a cooling path).
import * as THREE from 'three';
import { graphBoard, curve, region, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { swarm } from '../lattice.js';
import * as M from './model.js';

export const ST = { sugar: 0, cuni: 30, pbsn: 60, fec: 90, pearlite: 120, ttt: 150 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const TAU = Math.PI * 2;
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// a polyline of [x, y] graph points as straight ink rods
function poly(B, parent, pts, { r = 0.035, pal = 'ink', tone = 'hi', name = "Frontera de fase" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  for (let i = 1; i < pts.length; i++) setRod(rod(g, { r, pal, tone, name }), B.P(...pts[i - 1], 0.03), B.P(...pts[i], 0.03));
  return g;
}
// a smooth line through x = fx(t), y = t (for lines that are functions of temperature)
function sideways(B, parent, fx, t0, t1, opts = {}) {
  const pts = []; for (let i = 0; i <= 60; i++) { const t = t0 + (t1 - t0) * i / 60; pts.push([fx(t), t]); }
  return poly(B, parent, pts, opts);
}
// a microstructure disc: grains of a primary phase (flat discs that grow), and in the rest lamellae of a two-phase
// mixture (eutectic or pearlite), drawn as dark stripes
function microDisc(parent, cx, cy, rad, { seed = 3, n = 9, rMax = 0.8, primName = "Fase primaria", lamName = "Láminas" } = {}) {
  const R = rng(seed);
  part(parent, new THREE.CylinderGeometry(rad + 0.06, rad + 0.06, 0.05, 72).rotateX(Math.PI / 2), { pal: 'board', tone: 'lo', pos: [cx, cy, -0.06], name: "Superficie pulida" });
  const nuc = []; let tries = 0;
  const pMax = rad * Math.sqrt(1 / n);
  while (nuc.length < n && tries++ < 6000) { const a = R() * TAU, d = Math.sqrt(R()) * (rad - pMax - 0.05); const p = [d * Math.cos(a), d * Math.sin(a)]; if (nuc.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > pMax * 1.25)) nuc.push(p); }
  const prims = nuc.map(([x, y]) => { const m = part(parent, new THREE.CylinderGeometry(1, 1, 0.08, 40).rotateX(Math.PI / 2), { pal: 'red', tone: 'mid', name: primName }); m.position.set(cx + x, cy + y, 0); m.userData.home = null; return m; });
  const full = part(parent, new THREE.CylinderGeometry(rad, rad, 0.06, 72).rotateX(Math.PI / 2), { pal: 'red', tone: 'mid', pos: [cx, cy, 0], name: primName }); full.userData.home = null;
  const step = 0.05, tiles = [];
  for (let x = -rad; x <= rad; x += step) for (let y = -rad; y <= rad; y += step) if (x * x + y * y <= (rad - 0.04) ** 2) tiles.push([x, y]);
  const lam = swarm(parent, tiles.length, step * 0.6, { pal: 'ink', tone: 'mid', name: lamName });
  let pr = 0;
  return {
    nuc,
    set(primFrac, lamOn, liquid = false) {   // primFrac: area fraction of primary grains; lamOn: draw the mixture
      pr = Math.min(rad * Math.sqrt(clampFrac(primFrac) / n), pMax);   // n discs of radius pr cover primFrac of the disc
      const all = primFrac > 0.999 && !lamOn; full.visible = all;
      prims.forEach(m => { m.visible = pr > 0.02 && !all; m.scale.set(Math.max(pr, 0.01), Math.max(pr, 0.01), 1); });
      lam.begin();
      if (lamOn) for (const [x, y] of tiles) {
        if (nuc.some(([a, b]) => (x - a) ** 2 + (y - b) ** 2 < pr * pr)) continue;
        const ang = 0.9 * Math.floor((x + 3) * 0.6) + 0.5 * Math.floor((y + 3) * 0.7);   // colonies at different angles
        if (Math.sin(16 * (x * Math.cos(ang) + y * Math.sin(ang))) > 0.5) lam.put(cx + x, cy + y, 0.02);
      }
      lam.end();
      return liquid;
    },
  };
}
const clampFrac = x => Math.min(Math.max(x, 0), 1);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 5.1 sugar in water: the solubility limit rises with temperature ----------
  {
    const x0 = ST.sugar, y0 = 60, uy = 0.2;
    const B = graphBoard(root, { at: [x0 - 3, -3 - y0 * uy, 0], x: [0, 100], y: [y0, 90], unit: [0.08, uy], grid: [10, 5], ticks: [20, 10] });
    const lg = asm('limit', root, { title: "El límite de solubilidad", sub: `sacarosa en agua: ${M.SUGAR20.toFixed(1)} % en masa a 20 °C, más si está caliente` });
    curve(B, lg, M.sugarLimit, 0, 100, { r: 0.045, pal: 'red' });
    const og = asm('onephase', root, { title: "Una fase: jarabe", sub: "por debajo del límite, todo el azúcar se disuelve" });
    region(B, og, { pal: 'blue', opacity: 0.12, name: "Solo jarabe" }).set(() => y0, M.sugarLimit, 0, 100);
    const tg = asm('twophase', root, { title: "Dos fases: jarabe + azúcar sólido", sub: "por encima del límite, el azúcar de más queda sólido" });
    region(B, tg, { pal: 'red', opacity: 0.12, name: "Jarabe y azúcar sólido" }).set(M.sugarLimit, () => 90, 0, 100);
    const pg = asm('mixture', root, { title: "Una mezcla de 72 % en masa de azúcar", sub: "enfriándose de 80 °C a 20 °C" });
    const now = dot(pg, { r: 0.13, pal: 'ink', name: "Esta mezcla" }); now.userData.home = null;
    // the beaker, with crystals settling when the mixture is past the limit
    const bx = x0 - 6.4, by = -1.6;
    part(pg, cyl(1.3, 2.8, 48), { pal: 'paper', tone: 'lo', pos: [bx, by + 1.4, 0], name: "Vaso de precipitados", mat: shadeMat('paper', { opacity: 0.35 }) });
    const syrup = part(pg, cyl(1.22, 1, 48), { pal: 'blue', tone: 'lo', name: "Jarabe", mat: shadeMat('blue', { opacity: 0.35 }) }); syrup.userData.home = null;
    const R = rng(7), cr = swarm(tg, 90, 0.11, { pal: 'red', tone: 'hi', name: "Azúcar sólido" });
    const cps = Array.from({ length: 90 }, () => { const a = R() * TAU, d = Math.sqrt(R()) * 1.05; return [bx + d * Math.cos(a), by + 0.1 + R() * 0.25, d * Math.sin(a)]; });
    let tc = 80, w0 = 72;
    labels.push(...B.tickLabels({ xName: "<i>T</i> (°C)", yName: "% en masa de azúcar" }), mark('syrup', () => B.P(70, 66)), mark("jarabe + azúcar", () => B.P(22, 84)),
      { ...mark('', () => B.P(tc, w0).add(V(0.9, 0.35, 0))), text: () => `${tc.toFixed(0)} °C` });
    ups.push(s => {
      tc = M.sweep(M.U(s, 'sugar'), 80, 20); putAt(B, now, tc, w0, 0.1);
      const extra = Math.max(0, (w0 - M.sugarLimit(tc)) / (100 - M.sugarLimit(tc)));   // mass fraction of the mixture that is solid
      syrup.scale.set(1, 2.1, 1); syrup.position.set(bx, by + 0.05 + 1.05, 0);
      const k = Math.round(90 * Math.min(1, extra / 0.12)); cr.begin(); for (let i = 0; i < k; i++) cr.put(...cps[i]); cr.end();
    });
  }

  // ---------- 5.2–5.3 copper–nickel: an isomorphous diagram, a cooling alloy and its tie line ----------
  {
    const x0 = ST.cuni, t0 = 1000, uy = 0.012;
    const B = graphBoard(root, { at: [x0 - 6.5, -3 - t0 * uy, 0], x: [0, 100], y: [t0, 1500], unit: [0.09, uy], grid: [10, 50], ticks: [20, 100] });
    const lg = asm('lines', root, { title: "Liquidus y solidus", sub: "por encima del liquidus todo líquido; por debajo del solidus todo sólido" });
    curve(B, lg, M.liquidus, 0, 100, { r: 0.04 }); curve(B, lg, M.solidus, 0, 100, { r: 0.04 });
    const rg = asm('alphaL', root, { title: "La región α + L", sub: "sólido y líquido juntos, entre las dos líneas" });
    region(B, rg, { pal: 'red', opacity: 0.16, name: 'α + L' }).set(M.solidus, M.liquidus, 0, 100);
    const ag = asm('alloy', root, { title: `Una aleación de ${M.CUNI.c0} % en masa de Ni`, sub: "enfriándose lentamente desde el fundido" });
    setRod(rod(ag, { r: 0.015, pal: 'ink', tone: 'lo', name: "Su composición" }), B.P(M.CUNI.c0, t0, 0.02), B.P(M.CUNI.c0, 1500, 0.02));
    const now = dot(ag, { r: 0.14, pal: 'red', name: "La aleación ahora" }); now.userData.home = null;
    const tg = asm('tie', root, { title: "La línea de unión", sub: "sus extremos dan las composiciones del líquido y del sólido" });
    const tie = rod(tg, { r: 0.03, pal: 'blue', name: "Línea de unión" }), eL = dot(tg, { r: 0.1, pal: 'blue', name: "Composición del líquido C_L" }), eA = dot(tg, { r: 0.1, pal: 'blue', name: "Composición del sólido C_α" });
    [tie, eL, eA].forEach(m => { m.userData.home = null; });
    const mg = asm('micro', root, { title: "La microestructura", sub: "granos de α (rojo) que crecen en el líquido" });
    const D = microDisc(mg, x0 + 6.3, 0.2, 2.2, { seed: 11, n: 12, primName: "Grano de α" });
    const liq = part(mg, new THREE.CylinderGeometry(2.2, 2.2, 0.04, 72).rotateX(Math.PI / 2), { pal: 'blue', tone: 'lo', pos: [x0 + 6.3, 0.2, -0.02], name: "Líquido", mat: shadeMat('blue', { opacity: 0.3 }) });
    let st = M.cuniState(1350), t = 1350;
    labels.push(...B.tickLabels({ xName: "% en masa de Ni", yName: "<i>T</i> (°C)" }), mark('L', () => B.P(20, 1400)), mark('α', () => B.P(80, 1150)), mark('α + L', () => B.P(58, 1325).add(V(0.5, 0, 0))),
      mark('liquid', () => (st.wA < 0.999 ? V(x0 + 6.3, 2.9, 0) : null), 'board'),
      { ...mark('', () => V(x0 + 6.3, -2.55, 0), 'board'), text: () => (st.phase === 'α + L' ? `${(st.wA * 100).toFixed(0)}% α` : st.phase === 'L' ? "todo líquido" : "toda α") },
      { ...mark('', () => (st.cL != null && st.cA != null ? B.P(st.cL, t).add(V(-0.6, 0.35, 0)) : null), "marca azul"), text: () => `<i>C</i><sub>L</sub> ${st.cL?.toFixed(1)}` },
      { ...mark('', () => (st.cL != null && st.cA != null ? B.P(st.cA, t).add(V(0.7, -0.35, 0)) : null), "marca azul"), text: () => `<i>C</i><sub>α</sub> ${st.cA?.toFixed(1)}` });
    ups.push(s => {
      t = M.cuniT(M.U(s, 'cuni')); st = M.cuniState(t); putAt(B, now, M.CUNI.c0, t, 0.1);
      const two = st.phase === 'α + L'; tie.visible = eL.visible = eA.visible = two;
      if (two) { setRod(tie, B.P(st.cL, t, 0.06), B.P(st.cA, t, 0.06)); putAt(B, eL, st.cL, t, 0.08); putAt(B, eA, st.cA, t, 0.08); }
      D.set(st.wA, false); liq.visible = st.wA < 0.999;
    });
  }

  // ---------- 5.4–5.5 lead–tin: a eutectic diagram, the 40 wt% Sn alloy, primary α and eutectic ----------
  {
    const x0 = ST.pbsn, uy = 0.017, P = M.PBSN;
    const B = graphBoard(root, { at: [x0 - 6.5, -3, 0], x: [0, 100], y: [0, 350], unit: [0.09, uy], grid: [10, 50], ticks: [20, 100] });
    const lg = asm('pbsnlines', root, { title: "El diagrama de fases Pb–Sn", sub: "líneas de liquidus, solidus y solvus, y la isoterma eutéctica" });
    curve(B, lg, M.liqA, 0, P.cE, { r: 0.04 }); curve(B, lg, M.liqB, P.cE, 100, { r: 0.04 });
    curve(B, lg, M.solA, 0, P.aMax, { r: 0.035 }); curve(B, lg, M.solB, P.bMax, 100, { r: 0.035 });
    sideways(B, lg, M.solvusA, 0, P.tE, { r: 0.035 }); sideways(B, lg, M.solvusB, 0, P.tE, { r: 0.035 });
    const eg = asm('eutectic', root, { title: "El punto eutéctico", sub: `${P.cE} % en masa de Sn, ${P.tE} °C: L → α + β` });
    setRod(rod(eg, { r: 0.04, pal: 'red', name: "Isoterma eutéctica" }), B.P(P.aMax, P.tE, 0.03), B.P(P.bMax, P.tE, 0.03));
    putAt(B, dot(eg, { r: 0.13, pal: 'red', name: "Punto eutéctico" }), P.cE, P.tE);
    const ag = asm('alloy40', root, { title: `Una aleación de ${M.PBSN_EX.c0} % en masa de Sn`, sub: "hipoeutéctica: menos estaño que el eutéctico" });
    setRod(rod(ag, { r: 0.015, pal: 'ink', tone: 'lo', name: "Su composición" }), B.P(M.PBSN_EX.c0, 0, 0.02), B.P(M.PBSN_EX.c0, 350, 0.02));
    const now = dot(ag, { r: 0.14, pal: 'blue', name: "La aleación ahora" }); now.userData.home = null;
    const mg = asm('pbsnmicro', root, { title: "La microestructura", sub: "α primaria (rojo) en el eutéctico, capas de α y β" });
    const D = microDisc(mg, x0 + 6.3, 0.2, 2.2, { seed: 5, n: 10, primName: "α primaria", lamName: "Lámina β del eutéctico" });
    const liq = part(mg, new THREE.CylinderGeometry(2.2, 2.2, 0.04, 72).rotateX(Math.PI / 2), { pal: 'blue', tone: 'lo', pos: [x0 + 6.3, 0.2, -0.02], name: "Líquido", mat: shadeMat('blue', { opacity: 0.3 }) });
    let st = M.pbsnState(300), t = 300;
    labels.push(...B.tickLabels({ xName: "% en masa de Sn", yName: "<i>T</i> (°C)" }), mark('L', () => B.P(55, 280)), mark('α', () => B.P(5, 120)), mark('β', () => B.P(97, 120).add(V(0.25, 0, 0))),
      mark('α + L', () => B.P(18, 240)), mark("β + L", () => B.P(85, 205)), mark("α + β", () => B.P(55, 90)),
      { ...mark('', () => V(x0 + 6.3, -2.55, 0), 'board'), text: () => st.stage },
      mark("183 °C", () => B.P(100, P.tE).add(V(0.7, 0, 0))));
    ups.push(s => {
      t = M.pbsnT(M.U(s, 'pbsn')); st = M.pbsnState(t); putAt(B, now, M.PBSN_EX.c0, t, 0.1);
      D.set(st.prim, t < P.tE); liq.visible = t >= P.tE;
    });
  }

  // ---------- 5.6–5.8 the iron–iron carbide diagram, a 0.40 wt% C steel and its microstructure ----------
  {
    const x0 = ST.fec, t0 = 400, uy = 0.005, F = M.FEC;
    const B = graphBoard(root, { at: [x0 - 7.2, -3 - t0 * uy, 0], x: [0, 6.7], y: [t0, 1600], unit: [1.3, uy], grid: [0.5, 100], ticks: [1, 200] });
    const lg = asm('feclines', root, { title: "El diagrama hierro–carburo de hierro", sub: "hasta 6.70 % en masa de C, la composición del Fe₃C" });
    for (const [k, pts] of Object.entries(M.FEC_LINES)) if (k !== 'eutectoid') poly(B, lg, pts, { r: k === 'fe3c' ? 0.05 : 0.035 });
    const eg = asm('eutectoid', root, { title: "El eutectoide", sub: `${F.cEd} % en masa de C, ${F.tEd} °C: γ → α + Fe₃C (perlita)` });
    poly(B, eg, M.FEC_LINES.eutectoid, { r: 0.04, pal: 'red' });
    putAt(B, dot(eg, { r: 0.13, pal: 'red', name: "Punto eutectoide" }), F.cEd, F.tEd);
    const gg = asm('austenite', root, { title: "Austenita, γ", sub: `hierro FCC: admite hasta ${F.gMax} % en masa de C` });
    region(B, gg, { pal: 'blue', opacity: 0.14, name: 'γ' }).set(c => Math.max(M.a3At(Math.min(c, F.cEd)), c <= F.cEd ? 0 : F.tEd + (F.tEt - F.tEd) * (c - F.cEd) / (F.gMax - F.cEd)), c => F.tmFe + (F.tEt - F.tmFe) * c / F.gMax, 0, F.gMax);
    const ag = asm('steel', root, { title: `Un acero de ${M.FEC_C0} % en masa de C`, sub: "hipoeutectoide: menos carbono que el eutectoide" });
    setRod(rod(ag, { r: 0.015, pal: 'ink', tone: 'lo', name: "Su composición" }), B.P(M.FEC_C0, t0, 0.02), B.P(M.FEC_C0, 1600, 0.02));
    const now = dot(ag, { r: 0.13, pal: 'red', name: "El acero ahora" }); now.userData.home = null;
    const mg = asm('fecmicro', root, { title: "La microestructura", sub: "ferrita proeutectoide (rojo), luego perlita" });
    const D = microDisc(mg, x0 + 6.2, 0.2, 2.2, { seed: 9, n: 12, primName: "Ferrita proeutectoide", lamName: "Capa de Fe₃C de la perlita" });
    let st = M.fecState(950), t = 950;
    labels.push(...B.tickLabels({ xName: "% en masa de C", yName: "<i>T</i> (°C)" }), mark('γ', () => B.P(1.0, 1000)), mark("α + Fe<sub>3</sub>C", () => B.P(3.5, 560)), mark("γ + Fe<sub>3</sub>C", () => B.P(3.7, 950)),
      mark('L', () => B.P(4.5, 1450)), mark("γ + L", () => B.P(2.6, 1300)), mark("α + γ", () => B.P(0.22, 790).add(V(-0.1, 0, 0))), mark("Fe<sub>3</sub>C", () => B.P(6.7, 1300).add(V(-0.2, 0.1, 0))),
      mark("727 °C", () => B.P(6.7, F.tEd).add(V(0.75, 0, 0))), mark("1147 °C", () => B.P(6.7, F.tEt).add(V(0.8, 0, 0))),
      { ...mark('', () => V(x0 + 6.2, -2.55, 0), 'board'), text: () => st.stage });
    ups.push(s => {
      t = M.fecT(M.U(s, 'fec')); st = M.fecState(t); putAt(B, now, M.FEC_C0, t, 0.1);
      D.set(st.pro, t < F.tEd);
    });
  }

  // ---------- 5.7 pearlite: a colony of ferrite and cementite plates growing into austenite ----------
  {
    const x0 = ST.pearlite, L = 6, H = 3.6, Dp = 2.4, per = 0.45, tC = per / 9, n = Math.floor(H / per);
    const gg = asm('gamma', root, { title: "Austenita, γ", sub: `${M.FEC.cEd} % en masa de C, justo por debajo de 727 °C: inestable` });
    const gam = part(gg, box(1, H, Dp, 0.03), { pal: 'blue', tone: 'lo', name: "Austenita", mat: shadeMat('blue', { opacity: 0.25 }) }); gam.userData.home = null;
    const fg = asm('ferrite', root, { title: "Placas de ferrita, α", sub: "casi nada de carbono: 0.022 % en masa como máximo" });
    const cg = asm('cementite', root, { title: "Placas de cementita, Fe₃C", sub: "6.70 % en masa de C; cerca de un octavo del grosor de la ferrita" });
    const plates = [];
    for (let i = 0; i < n; i++) {
      const y = -H / 2 + i * per;
      const a = part(fg, box(1, per - tC, Dp, 0.01), { pal: 'paper', tone: 'mid', name: "Ferrita" }), c = part(cg, box(1, tC, Dp, 0.005), { pal: 'red', tone: 'hi', name: "Cementita" });
      a.userData.home = c.userData.home = null; plates.push([c, y + tC / 2], [a, y + tC + (per - tC) / 2]);
    }
    const dg = asm('carbon', root, { title: "Carbono que se difunde", sub: "saltos cortos en el frente de crecimiento, de la ferrita a la cementita" });
    const R = rng(21), cm = swarm(dg, 120, 0.05, { pal: 'ink', tone: 'hi', name: "Átomo de carbono" });
    const cps = Array.from({ length: 120 }, () => [Math.floor(R() * n), R(), R() - 0.5, R()]);
    let front = 0;
    labels.push(mark('pearlite', () => V(x0 - L / 2 + 0.8, H / 2 + 0.6, 0), 'board'), mark('austenite', () => V(x0 + L / 2 - 0.9, H / 2 + 0.6, 0), 'board'), mark('growth', () => V(x0 - L / 2 + front + 0.6, -H / 2 - 0.55, 0)));
    ups.push(s => {
      const u = M.U(s, 'pearlite'), k = M.pearlAt(u); front = Math.max(0.02, L * k);
      plates.forEach(([m, y]) => { m.scale.x = front; m.position.set(x0 - L / 2 + front / 2, y, 0); });
      gam.scale.x = Math.max(0.02, L - front); gam.position.set(x0 - L / 2 + front + (L - front) / 2, 0, 0);
      cm.begin();
      if (k > 0.02 && k < 0.98) for (const [i, ph, z, w] of cps) {
        const p = M.frac(ph + s.c * 0.7), y0 = -H / 2 + i * per;
        cm.put(x0 - L / 2 + front + 0.12 + 0.05 * Math.sin(9 * w), y0 + (per - tC) / 2 * (1 - p) + (per - tC) * p * 0.9, z * Dp * 0.9);
      }
      cm.end();
    });
  }

  // ---------- 5.9 isothermal transformation: C-curves, a quench and a hold ----------
  {
    const x0 = ST.ttt, uy = 0.0075, TT = M.TTT;
    const B = graphBoard(root, { at: [x0 - 4.2 + 1.4, -3, 0], x: [-1, 5], y: [0, 800], unit: [1.4, uy], grid: [1, 100], ticks: [1, 200] });
    const sg = asm('start', root, { title: "La transformación empieza", sub: "la curva en C: más rápida en la nariz (hipotética)" });
    sideways(B, sg, M.tttStart, M.TTT_S[0], M.TTT_S[1], { r: 0.04, pal: 'red' });
    const fg = asm('finish', root, { title: "La transformación termina", sub: "100% perlita (por encima de la nariz) o bainita (por debajo)" });
    sideways(B, fg, M.tttFinish, M.TTT_F[0], M.TTT_F[1], { r: 0.035 });
    const mg = asm('ms', root, { title: "Inicio de la martensita, M_s", sub: `${TT.ms} °C aquí: por debajo de ella, la austenita se cizalla en martensita` });
    setRod(rod(mg, { r: 0.035, pal: 'blue', name: "M_s" }), B.P(-1, TT.ms, 0.03), B.P(5, TT.ms, 0.03));
    setRod(rod(mg, { r: 0.02, pal: 'blue', tone: 'lo', name: "M_f (90%)" }), B.P(-1, TT.mf, 0.03), B.P(5, TT.mf, 0.03));
    const eg = asm('te', root, { title: "La temperatura eutectoide", sub: "727 °C: por encima de ella la austenita es estable" });
    setRod(rod(eg, { r: 0.015, pal: 'ink', tone: 'lo', name: "727 °C" }), B.P(-1, TT.tE, 0.02), B.P(5, TT.tE, 0.02));
    const qg = asm('quench', root, { title: "Un temple", sub: "enfriada más allá de la nariz antes de que la perlita pueda empezar: martensita" });
    poly(B, qg, M.QUENCH, { r: 0.025, pal: 'blue', tone: 'mid', name: "Trayectoria del temple" });
    const qd = dot(qg, { r: 0.12, pal: 'blue', name: "Acero templado" }); qd.userData.home = null;
    const hg = asm('hold', root, { title: "Una espera a 650 °C", sub: "mantenido hasta cruzar ambas curvas: perlita gruesa" });
    const HP = [[-1, 760], [-0.6, M.HOLD.t], [4.3, M.HOLD.t]];
    poly(B, hg, HP, { r: 0.025, pal: 'red', tone: 'mid', name: "Trayectoria isotérmica" });
    const hd = dot(hg, { r: 0.12, pal: 'red', name: "Acero mantenido" }); hd.userData.home = null;
    const along = (pts, k) => { const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], (p[1] - pts[i][1]) / 150)), tot = segs.reduce((a, b) => a + b, 0); let d = k * tot; for (let i = 0; i < segs.length; i++) { if (d <= segs[i] || i === segs.length - 1) { const f = Math.min(1, d / segs[i]); return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; } d -= segs[i]; } };
    labels.push(...B.tickLabels({ xName: "log<sub>10</sub> <i>t</i> (s)", yName: "<i>T</i> (°C)" }), mark("austenita (estable)", () => B.P(2, 770)), mark('pearlite', () => B.P(3.8, 600)), mark('bainite', () => B.P(3.8, 360)),
      mark("<i>M</i><sub>s</sub>", () => B.P(5, TT.ms).add(V(0.45, 0, 0)), "marca azul"), mark('martensite', () => B.P(1.6, 160)));
    ups.push(s => {
      const a = M.tttAt(M.U(s, 'ttt'));
      putAt(B, qd, ...along(M.QUENCH, a.q), 0.1); putAt(B, hd, ...along(HP, a.h), 0.1);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
