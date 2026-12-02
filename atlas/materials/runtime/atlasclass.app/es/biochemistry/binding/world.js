// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from ../kit.js; atoms from ../molecules.js. Colour code: red is oxygen and hemoglobin (the bound ligand,
// the S-shaped curve, the oxygen delivered); blue is the comparison (myoglobin, fetal hemoglobin).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, cyl, shadeMat } from '../engine/parts.js';
import { atom, bond } from '../molecules.js';
import * as M from './model.js';

export const ST = { kd: 0, curves: 28, tr: 56, hill: 84, bohr: 112 };
const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const free = m => { m.userData.home = null; return m; };
// an O₂ molecule as its own group, the bond along x
function o2(parent, name = 'O₂') {
  const g = new THREE.Group(); parent.add(g);
  atom(g, 'O', [-0.28, 0, 0], { scale: 0.75, name }); atom(g, 'O', [0.28, 0, 0], { scale: 0.75, name }); bond(g, V(-0.28, 0, 0), V(0.28, 0, 0), { order: 2, name });
  return g;
}
const O2_AXES = { xName: "<i>p</i>O<sub>2</sub> (torr)", yName: "<i>θ</i>, fracción de sitios ocupados" };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 2.1 one binding site: θ = [L]/([L] + Kd) ----------
  {
    const X = ST.kd, K = M.KD.Kd;
    const B = graphBoard(root, { at: [X - 7, -3, 0], x: [0, M.KD.max], y: [0, 1], unit: [0.35, 6], grid: [2, 0.1], ticks: [4, 0.5] });
    const cv = asm('hyper', root, { title: "La curva de unión", sub: "una hipérbola: θ = [L] / ([L] + Kd)" });
    curve(B, cv, L => M.theta(L, K), 0, M.KD.max, { pal: 'ink', r: 0.045, name: "Fracción unida" });
    const now = dot(cv, { pal: 'red', r: 0.13, name: "Ahora" });
    const kd = asm('kd', root, { title: "La constante de disociación, Kd", sub: "la concentración de ligando a la cual se llena la mitad de los sitios" });
    setRod(rod(kd, { pal: 'blue', r: 0.022, name: "A la mitad" }), B.P(0, 0.5, 0.03), B.P(K, 0.5, 0.03));
    setRod(rod(kd, { pal: 'blue', r: 0.022, name: "Kd" }), B.P(K, 0, 0.03), B.P(K, 0.5, 0.03));
    // ten proteins, each with one site; a red ligand sits in as many as θ says
    const pr = asm('proteins', root, { title: "Diez copias de la proteína", sub: "un sitio de unión cada una" });
    const lig = asm('ligand', root, { title: "El ligando", sub: "unido y libre, en equilibrio" });
    const sites = Array.from({ length: 10 }, (_, i) => {
      const p = V(X + 1.8 + (i % 2) * 1.7, 2.6 - Math.floor(i / 2) * 1.35, 0);
      part(pr, new THREE.SphereGeometry(0.52, 22, 16), { pal: 'paper', pos: p.toArray(), name: "Proteína" });
      const l = free(part(lig, new THREE.SphereGeometry(0.2, 16, 12), { pal: 'red', tone: 'hi', name: "Ligando unido" }));
      return { p, l };
    });
    let L = 0, th = 0;
    labels.push(...B.tickLabels({ xName: "[L] (µM)", yName: "<i>θ</i>" }), mark(`<i>K</i><sub>d</sub> = ${K} µM`, () => B.P(K + 0.6, 0.08), "vec blue"),
      live(() => B.P(L, M.theta(L, K)).add(V(0.3, 0.4, 0)), () => `${Math.round(th * 100)}%`));
    ups.push(({ c }) => {
      L = M.kdL(c); th = M.theta(L, K); putAt(B, now, L, th, 0.1);
      const n = Math.round(th * 10);
      sites.forEach((s, i) => { const on = i < n; s.l.visible = true; s.l.position.copy(s.p).add(on ? V(0.42, 0.25, 0.25) : V(0.95, 0.5 + 0.12 * Math.sin(TAU * c / 3 + i), 0.4)); s.l.scale.setScalar(on ? 1 : 0.8); });
    });
  }

  // ---------- 2.2 myoglobin against hemoglobin, lungs to tissues ----------
  {
    const X = ST.curves, O = M.O2;
    const B = graphBoard(root, { at: [X - 4, -3, 0], x: [0, O.max], y: [0, 1], unit: [0.08, 6], grid: [10, 0.1], ticks: [20, 0.5] });
    const mb = asm('mb', root, { title: "Mioglobina", sub: `una cadena, un hemo: una hipérbola, P50 ${O.mbP50} torr` });
    const hb = asm('hb', root, { title: "Hemoglobina", sub: `cuatro cadenas, cuatro hemos: una curva en forma de S, P50 ${O.hbP50} torr` });
    curve(B, mb, M.thMb, 0, O.max, { pal: 'blue', r: 0.045, name: "Mioglobina" });
    curve(B, hb, p => M.thHb(p), 0, O.max, { pal: 'red', r: 0.05, name: "Hemoglobina" });
    const dm = dot(mb, { pal: 'blue', r: 0.12, name: "Mioglobina ahora" }), dh = dot(hb, { pal: 'red', r: 0.12, name: "Hemoglobina ahora" });
    const sites = asm('sites', root, { title: "Pulmones y tejidos", sub: `${O.lungs} torr y ${O.tissue} torr` });
    [O.tissue, O.lungs].forEach(p => setRod(rod(sites, { pal: 'dark', r: 0.02, name: p === O.lungs ? "Pulmones" : "Tejido en reposo" }), B.P(p, 0, 0.02), B.P(p, 1, 0.02)));
    const dl = asm('delivered', root, { title: "Oxígeno entregado", sub: "la caída de θ entre los pulmones y los tejidos" });
    const span = rod(dl, { pal: 'red', r: 0.07, name: "La entrega de la hemoglobina" }); setRod(span, B.P(O.tissue, M.thHb(O.tissue), 0.08), B.P(O.tissue, M.thHb(O.lungs), 0.08));
    setRod(rod(dl, { pal: 'red', r: 0.02, name: "Nivel en los pulmones" }), B.P(O.tissue, M.thHb(O.lungs), 0.06), B.P(O.lungs, M.thHb(O.lungs), 0.06));
    let p = 0;
    labels.push(...B.tickLabels(O2_AXES), mark('lungs', () => B.P(O.lungs, 1.08)), mark('tissues', () => B.P(O.tissue, 1.08)),
      mark('myoglobin', () => B.P(10, 0.97), "vec blue"), mark('hemoglobin', () => B.P(48, 0.62), "vec red"),
      mark(`${Math.round(M.unload(M.thHb) * 100)}% entregado`, () => B.P(O.tissue + 14, (M.thHb(O.tissue) + M.thHb(O.lungs)) / 2), "vec red"),
      live(() => B.P(p, 0).add(V(0, -0.75, 0)), () => `${Math.round(p)} torr`));
    ups.push(({ c }) => { p = M.pNow(c); putAt(B, dm, p, M.thMb(p), 0.12); putAt(B, dh, p, M.thHb(p), 0.12); });
  }

  // ---------- 2.3 hemoglobin: four subunits, oxygen arriving one by one, T sliding to R ----------
  {
    const X = ST.tr;
    const names = [['α₁', 'dark'], ['β₁', 'paper'], ['β₂', 'paper'], ['α₂', 'dark']];
    // two αβ dimers; the top one turns against the bottom one as O₂ binds (T → R)
    const top = asm('dimer1', root, { title: "El dímero α₁β₁", sub: `α: ${M.HB.alpha} residuos, β: ${M.HB.beta}; un hemo en cada cadena` });
    const bot = asm('dimer2', root, { title: "El dímero α₂β₂", sub: "la otra mitad; T → R gira un dímero respecto al otro" });
    const ox = asm('oxygen', root, { title: "O₂", sub: "cuatro, uno por hemo" });
    top.position.set(X, 1.15, 0); bot.position.set(X, -1.15, 0);
    const pos = [V(-1.25, 0, 0), V(1.25, 0, 0), V(-1.25, 0, 0), V(1.25, 0, 0)];
    const hemeAt = [];
    names.forEach(([n, pal], i) => {
      const g = i < 2 ? top : bot, s = new THREE.Group(); g.add(s); s.position.copy(pos[i]);
      part(s, new THREE.SphereGeometry(1.15, 32, 22), { pal, name: `Cadena ${n}` });
      const hp = [pos[i].x > 0 ? 0.55 : -0.55, i < 2 ? 0.55 : -0.55, 0.85];
      part(s, cyl(0.42, 0.12, 24), { pal: 'red', tone: 'hi', pos: hp, rot: [Math.PI / 2, 0, 0], name: "Hemo (Fe²⁺ en un anillo de porfirina)" });
      hemeAt.push({ s, local: V(hp[0], hp[1], 1.05) });
      labels.push(mark(n, () => s.localToWorld(V(0, 0, 1.3)), 'board'));
    });
    const mols = hemeAt.map(() => free(o2(ox)));
    const from = [V(-5, 4, 2), V(5, 4, 2), V(-5, -4, 2), V(5, -4, 2)], w = V();
    let r = 0;
    labels.push(live(() => V(X, 3.9, 0), () => r < 0.5 ? "Estado T (tenso): baja afinidad" : "Estado R (relajado): alta afinidad", 'board'),
      live(() => V(X, -3.9, 0), () => `O₂ unido ${LIVE.bound} de 4`));
    ups.push(({ c }) => {
      r = M.rState(c); LIVE.bound = M.bound(c);
      top.rotation.z = -0.26 * r; top.position.x = X + 0.25 * r; top.updateMatrixWorld(true); bot.updateMatrixWorld(true);
      const t = c % M.TR.run;
      mols.forEach((m, i) => {
        const inn = M.smooth(M.TR.at[i] - 1.4, M.TR.at[i], t), out = M.smooth(M.TR.off[i], M.TR.off[i] + 1.2, t);
        hemeAt[i].s.localToWorld(w.copy(hemeAt[i].local));
        const f = inn * (1 - out), away = from[i].clone().add(V(X, 0, 0));
        m.position.lerpVectors(away, w, f); m.visible = inn > 0.01 && out < 0.99; m.rotation.z = TAU * f * 0.5;
      });
    });
  }

  // ---------- 2.4 the Hill plot ----------
  {
    const X = ST.hill, O = M.O2;
    const B = graphBoard(root, { at: [X - 3.5, 0, 0], x: [0, 2.5], y: [-3, 3], unit: [2.8, 1], grid: [0.5, 1], ticks: [0.5, 1] });
    const mb = asm('hillMb', root, { title: "Mioglobina", sub: "pendiente 1: sin cooperatividad" });
    const hb = asm('hillHb', root, { title: "Hemoglobina", sub: `pendiente nH = ${O.n}: cooperatividad positiva` });
    curve(B, mb, x => M.hillY(M.thMb(10 ** x)), 0, 2.5, { pal: 'blue', r: 0.045, name: "Mioglobina" });
    curve(B, hb, x => M.hillY(M.thHb(10 ** x)), 0, 2.5, { pal: 'red', r: 0.05, name: "Hemoglobina" });
    const d = dot(hb, { pal: 'red', r: 0.12, name: "Hemoglobina ahora" });
    let x = 0;
    labels.push(...B.tickLabels({ xName: "log <i>p</i>O<sub>2</sub>", yName: "log [<i>θ</i>/(1 − <i>θ</i>)]" }),
      mark("pendiente 1", () => B.P(0.25, 1.1), "vec blue"), mark(`slope ${O.n}`, () => B.P(1.62, 1.6), "vec red"),
      mark(`log P<sub>50</sub> = ${Math.log10(O.hbP50).toFixed(2)}`, () => B.P(Math.log10(O.hbP50) + 0.15, -0.35)),
      live(() => B.P(x, M.hillY(M.thHb(10 ** x))).add(V(0.5, -0.2, 0)), () => `${Math.round(10 ** x)} torr`));
    ups.push(({ c }) => { x = M.sweep(c, 0.6, 2.0, 12); putAt(B, d, x, M.hillY(M.thHb(10 ** x)), 0.1); });
  }

  // ---------- 2.5 the Bohr effect: the curve slides right as pH falls; fetal hemoglobin sits left ----------
  {
    const X = ST.bohr, O = M.O2;
    const B = graphBoard(root, { at: [X - 4, -3, 0], x: [0, O.max], y: [0, 1], unit: [0.08, 6], grid: [10, 0.1], ticks: [20, 0.5] });
    const base = asm('ph74', root, { title: "Hemoglobina a pH 7.4", sub: `P50 ${O.hbP50} torr` });
    curve(B, base, p => M.thHb(p), 0, O.max, { pal: 'dark', r: 0.035, name: "pH 7.4" });
    const sh = asm('shifted', root, { title: "Hemoglobina al bajar el pH", sub: "el H⁺ y el CO₂ del tejido en actividad reducen su afinidad" });
    const lc = liveCurve(B, sh, { pal: 'red', r: 0.05, name: "pH más bajo" });
    const fe = asm('fetal', root, { title: "Hemoglobina fetal", sub: `une débilmente el BPG: P50 de unos ${M.FETAL} torr` });
    curve(B, fe, p => M.thHb(p, M.FETAL), 0, O.max, { pal: 'blue', r: 0.04, name: "Hemoglobina fetal" });
    const tis = asm('tissueLine', root, { title: "Tejido en reposo", sub: `${O.tissue} torr` });
    setRod(rod(tis, { pal: 'dark', r: 0.02, name: "Tejido" }), B.P(O.tissue, 0, 0.02), B.P(O.tissue, 1, 0.02));
    const d = dot(sh, { pal: 'red', r: 0.12, name: "En el tejido" });
    let pH = M.BOHR.pH0;
    labels.push(...B.tickLabels(O2_AXES), mark('fetal', () => B.P(9, 0.72), "vec blue"), mark("pH 7.4", () => B.P(38, 0.88)),
      live(() => B.P(55, 0.5), () => `pH ${pH.toFixed(2)}: P<sub>50</sub> ${M.p50pH(pH).toFixed(1)} torr`, "vec red"),
      mark('tissues', () => B.P(O.tissue, 1.08)));
    ups.push(({ c }) => {
      pH = M.pHNow(c); const P = M.p50pH(pH);
      lc.set(p => M.thHb(p, P), 0, O.max); putAt(B, d, O.tissue, M.thHb(O.tissue, P), 0.12);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
export const LIVE = { bound: 0 };
