// The figure: one scene per idea, spread along +x. Atoms are paper spheres from ../lattice.js, graphs are graph
// paper from ../kit.js. Colour code: red for what the page is about (the atom that jumps, the solute, the extra
// half-plane, the diffusing carbon, the curve now), blue for a second actor (the interstitial, the shear, a reference).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, lines, shadeMat, arrow, setArrow } from '../engine/parts.js';
import { atomBall, swarm } from '../lattice.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { vac: 0, vacT: 30, solutes: 60, edge: 90, bounds: 120, fick1: 150, fick2: 180, arr: 210 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const jig = (c, ph, k = 0.03) => k * Math.sin(9 * c + ph);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 2.5: a vacancy wandering (left), an interstitial hopping (right) ----------
  {
    const n = 7, sp = 1, r = 0.42, xL = ST.vac - 4.6, xR = ST.vac + 4.6;
    const site = (x0, i, j) => [x0 + (i - (n - 1) / 2) * sp, (j - (n - 1) / 2) * sp];
    // the vacancy's closed walk (site indices): each step, the neighbor at the next site jumps into it
    const PATH = [[3, 3], [4, 3], [4, 4], [3, 4], [2, 4], [2, 3], [2, 2], [3, 2]];
    const vg = asm('vacancy', root, { title: "Una vacancia", sub: "un sitio vacío de la red" });
    const hg = asm('jumper', root, { title: "El átomo que salta", sub: "un vecino se mueve a la vacancia; la vacancia se mueve en sentido contrario" });
    const host = swarm(vg, n * n, r, { name: "Átomo" }), jumper = atomBall(hg, r, [0, 0, 0], { pal: 'red', tone: 'hi', name: "Átomo que salta", free: true });
    const ig = asm('interstitial', root, { title: "Un átomo intersticial", sub: "un átomo pequeño comprimido entre los átomos del huésped" });
    const host2 = swarm(ig, n * n, r, { name: "Átomo del huésped" }), small = atomBall(ig, 0.16, [0, 0, 0], { pal: 'blue', tone: 'hi', name: "Átomo intersticial", free: true });
    const IPATH = [[2.5, 2.5], [3.5, 2.5], [3.5, 3.5], [2.5, 3.5]];
    labels.push(mark("difusión por vacancias", () => V(xL, 4.3, 0), 'board'), mark("difusión intersticial", () => V(xR, 4.3, 0), 'board'));
    let vk = 0;
    labels.push({ ...mark('vacancy', () => { const [x, y] = site(xL, ...PATH[vk]); return V(x, y - 0.75, 0.5); }) });
    ups.push(s => {
      const u = M.U(s, 'vac'), c = s.c, L = PATH.length, h = u * L, k = Math.floor(h) % L, w = M.ss(0.35, 0.75, h - Math.floor(h));
      const from = PATH[(k + 1) % L], to = PATH[k];
      vk = w > 0.5 ? (k + 1) % L : k;
      host.begin();
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        if ((i === from[0] && j === from[1]) || (i === to[0] && j === to[1])) continue;
        const [x, y] = site(xL, i, j); host.put(x + jig(c, i + 3 * j), y + jig(c, 2 * i + j + 1), 0);
      }
      host.end();
      const [ax, ay] = site(xL, ...from), [bx, by] = site(xL, ...to);
      jumper.position.set(ax + (bx - ax) * w, ay + (by - ay) * w, 0.12 * Math.sin(Math.PI * w));
      host2.begin();
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const [x, y] = site(xR, i, j); host2.put(x + jig(c, i * 5 + j), y + jig(c, i + 7 * j), 0); }
      host2.end();
      const h2 = u * IPATH.length * 2, k2 = Math.floor(h2) % IPATH.length, w2 = M.ss(0.4, 0.7, h2 - Math.floor(h2)), p = IPATH[k2], q = IPATH[(k2 + 1) % IPATH.length];
      const [px, py] = site(xR, ...p), [qx, qy] = site(xR, ...q);
      small.position.set(px + (qx - px) * w2, py + (qy - py) * w2, 0.25);
    });
  }

  // ---------- 2.1 the equilibrium fraction of vacant sites against temperature ----------
  {
    const B = graphBoard(root, { at: [ST.vacT - 5.5, 4.5, 0], x: [0, 1100], y: [-16, -2], unit: [0.01, 0.5], grid: [100, 1], ticks: [200, 2] });
    const cg = asm('vcurve', root, { title: "Vacancias contra temperatura", sub: "N_v/N = exp(−Q_v/kT), en escala logarítmica" });
    curve(B, cg, tc => Math.log10(M.vacFrac(M.VAC.Qv, tc + M.K0)), 0, 1100, { r: 0.04 });
    const xg = asm('cu1000', root, { title: "Cobre a 1000 °C", sub: `cerca de ${M.VAC_FR.toExponential(1).replace('e-', ' × 10⁻')} de los sitios vacíos` });
    putAt(B, dot(xg, { r: 0.12, pal: 'blue', name: "1000 °C" }), M.VAC.tC, Math.log10(M.VAC_FR));
    setRod(rod(xg, { r: 0.012, pal: 'blue', tone: 'mid', name: "1000 °C" }), B.P(M.VAC.tC, -16, 0.03), B.P(M.VAC.tC, Math.log10(M.VAC_FR), 0.03));
    const now = dot(cg, { r: 0.13, pal: 'red', name: "Esta temperatura" }); now.userData.home = null;
    setRod(rod(cg, { r: 0.012, pal: 'ink', tone: 'lo', name: "Punto de fusión" }), B.P(M.VAC.tm, -16, 0.03), B.P(M.VAC.tm, -2, 0.03));
    labels.push(...B.tickLabels({ xName: "<i>T</i> (°C)", yName: "log<sub>10</sub>(<i>N<sub>v</sub></i>/<i>N</i>)" }), mark("el cobre se funde", () => B.P(M.VAC.tm, -2.4).add(V(-0.2, 0.5, 0))));
    ups.push(s => { const tc = M.vacTC(M.U(s, 'vacT')); putAt(B, now, tc, Math.log10(M.vacFrac(M.VAC.Qv, tc + M.K0)), 0.1); });
  }

  // ---------- 2.2 solid solutions: substitutional (left), interstitial (right) ----------
  {
    const R = rng(22), n = 8, xL = ST.solutes - 4.8, xR = ST.solutes + 4.8;
    const sg = asm('subst', root, { title: "Una solución sólida sustitucional", sub: "átomos de níquel (rojos) en los sitios de la red del cobre" });
    const tg = asm('inter', root, { title: "Una solución sólida intersticial", sub: "átomos de carbono (rojos) entre átomos de hierro" });
    const host = swarm(sg, n * n, 0.46, { name: "Átomo de cobre" }), sol = swarm(sg, n * n, 0.45, { pal: 'red', tone: 'hi', name: "Átomo de níquel" });
    const host2 = swarm(tg, n * n, 0.46, { name: "Átomo de hierro" }), car = swarm(tg, 20, 0.15, { pal: 'red', tone: 'hi', name: "Átomo de carbono" });
    const isSol = Array.from({ length: n * n }, () => R() < 0.22), cs = Array.from({ length: 7 }, () => [Math.floor(R() * (n - 1)), Math.floor(R() * (n - 1))]);
    labels.push(mark('substitutional', () => V(xL, 5, 0), 'board'), mark('interstitial', () => V(xR, 5, 0), 'board'));
    ups.push(s => {
      const c = s.c, at = (x0, i, j) => [x0 + (i - (n - 1) / 2), j - (n - 1) / 2];
      host.begin(); sol.begin(); host2.begin(); car.begin();
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const [x, y] = at(xL, i, j), k = i * n + j; (isSol[k] ? sol : host).put(x + jig(c, k), y + jig(c, k + 2), 0);
        const [x2, y2] = at(xR, i, j); host2.put(x2 + jig(c, k + 5), y2 + jig(c, k + 9), 0);
      }
      cs.forEach(([i, j], k) => { const [x, y] = at(xR, i + 0.5, j + 0.5); car.put(x + jig(c, k, 0.06), y + jig(c, k + 4, 0.06), 0.2); });
      host.end(); sol.end(); host2.end(); car.end();
    });
  }

  // ---------- 2.3 an edge dislocation gliding through the crystal under a shear ----------
  {
    const { cols, rows, w } = M.EDGE, x0 = ST.edge, NUP = (cols + 3) * (rows / 2);
    const ag = asm('crystal', root, { title: "El cristal", sub: "planos de átomos, vistos de frente" });
    const dg = asm('halfplane', root, { title: "El semiplano extra", sub: "termina en la línea de dislocación, ⊥" });
    const flat = swarm(ag, cols * rows + NUP, 0.3, { name: "Átomo" }), extra = swarm(dg, rows, 0.3, { pal: 'red', tone: 'hi', name: "Átomo del semiplano extra" });
    const shg = asm('shear', root, { title: "El cortante", sub: "empuja la parte superior del cristal a la derecha y la inferior a la izquierda" });
    const top = arrow(shg, 'blue', { r: 0.06, head: 0.4, headR: 0.18, name: "Cortante en la cara superior" }), bot = arrow(shg, 'blue', { r: 0.06, head: 0.4, headR: 0.18, name: "Cortante en la cara inferior" });
    const half = cols / 2, yRow = j => (j < rows / 2 ? j - rows / 2 + 0.5 : j - rows / 2 + 0.5) * 0.92;
    lines(ag, [x0 - half - 0.6, 0, -0.4, x0 + half + 0.6, 0, -0.4], COLOR.lo);
    labels.push(mark("plano de deslizamiento", () => V(x0 + half + 1.6, 0, 0)));
    let xd = 0;
    labels.push(mark('⊥', () => (Math.abs(xd) < half ? V(x0 + xd, -0.1, 0.4) : null), "vec red"));
    ups.push(s => {
      xd = M.edgeX(M.U(s, 'edge'));
      flat.begin(); extra.begin();
      for (let j = 0; j < rows; j++) {
        const y = yRow(j), up = j >= rows / 2, wy = w + 0.35 * Math.abs(y);
        if (!up) { for (let i = 0; i < cols; i++) flat.put(x0 - half + 0.5 + i, y, 0); continue; }
        let best = null, bd = 9;
        const xs = [];
        for (let i = -1; i <= cols + 1; i++) {
          const xi = -half + 0.5 + i, sft = -0.5 * (1 + (2 / Math.PI) * Math.atan((xi - xd) / wy)), x = xi + sft;
          if (x < -half + 0.2 || x > half - 0.2) continue;
          xs.push(x); if (Math.abs(sft + 0.5) < bd) { bd = Math.abs(sft + 0.5); best = x; }
        }
        for (const x of xs) (Math.abs(xd) < half + 0.5 && x === best ? extra : flat).put(x0 + x, y, 0);
      }
      flat.end(); extra.end();
      const k = M.gb(M.U(s, 'edge'), 0.02, 0.1, 0.86, 0.94);
      setArrow(top, V(x0 - 2, rows / 2 * 0.92 + 0.6, 0), V(4 * k, 0, 0)); setArrow(bot, V(x0 + 2, -rows / 2 * 0.92 - 0.6, 0), V(-4 * k, 0, 0));
    });
  }

  // ---------- 2.4 a micrograph: grains etched so their boundaries show; one counted ----------
  {
    const R = rng(24), rad = 4.2, x0 = ST.bounds, step = 0.11;
    const seeds = Array.from({ length: 26 }, () => { const a = R() * Math.PI * 2, d = Math.sqrt(R()) * (rad + 0.6); return [d * Math.cos(a), d * Math.sin(a)]; });
    const owner = (x, y) => { let b = 0, bd = 1e9; seeds.forEach(([sx, sy], k) => { const d = (x - sx) ** 2 + (y - sy) ** 2; if (d < bd) { bd = d; b = k; } }); return b; };
    const mg = asm('micro', root, { title: "Una micrografía", sub: "pulida y atacada: los límites de grano se ven oscuros" });
    const bnd = [], lit = [];
    for (let x = -rad; x <= rad; x += step) for (let y = -rad; y <= rad; y += step) {
      if (x * x + y * y > rad * rad) continue;
      const o = owner(x, y);
      if (owner(x + step, y) !== o || owner(x, y + step) !== o) bnd.push([x, y]); else if (o === 5) lit.push([x, y]);
    }
    const bm = swarm(mg, bnd.length, 0.07, { pal: 'ink', tone: 'faint', name: "Límite de grano" });
    bm.begin(); for (const [x, y] of bnd) bm.put(x0 + x, y, 0); bm.end();
    part(mg, new THREE.CylinderGeometry(rad + 0.05, rad + 0.05, 0.05, 72).rotateX(Math.PI / 2), { pal: 'board', tone: 'lo', pos: [x0, 0, -0.08], name: "Superficie pulida" });
    const gg = asm('onegrain', root, { title: "Un grano", sub: "un monocristal, rodeado por todos lados por otros" });
    const gm = swarm(gg, lit.length, 0.07, { pal: 'red', tone: 'faint', name: "El grano marcado" });
    labels.push(mark("límite de grano", () => V(x0 + rad + 1.4, 1.2, 0)));
    ups.push(s => { const k = 0.4 + 0.6 * M.gb(M.U(s, 'bounds'), 0.1, 0.3, 0.7, 0.9); gm.begin(); for (const [x, y] of lit) gm.put(x0 + x, y, 0.01, k); gm.end(); });
  }

  // ---------- 2.6 steady-state diffusion through a plate, and its straight concentration profile ----------
  {
    const x0 = ST.fick1 - 4.5, Wd = 9, H = 4, u = Wd / 15;            // the plate is 15 mm thick, u world m per mm
    const pg = asm('plate', root, { title: "La placa de acero", sub: "el carbono entra por la izquierda y sale por la derecha" });
    const pm = part(pg, box(Wd, H, 1.2, 0.05), { pal: 'paper', tone: 'lo', pos: [x0 + Wd / 2, 1.2, 0], name: "Placa", mat: shadeMat('paper', { opacity: 0.35 }) });
    pm.renderOrder = 2;
    const cg = asm('carbon', root, { title: "Átomos de carbono que se difunden", sub: "apiñados a la izquierda, dispersos a la derecha" });
    const R = rng(26), N = 140, cm = swarm(cg, N, 0.07, { pal: 'red', tone: 'hi', name: "Átomo de carbono" });
    // concentration falls linearly from Cl at x = 0 to Cr at 15 mm; place atoms by the inverse of its cumulative share
    const Cl = 1.6, Cr = 0.4, inv = p => { const a = (Cr - Cl) / 2, b = Cl, c = -p * (Cl + Cr) / 2; return a === 0 ? -c / b : (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a); };
    const dots = Array.from({ length: N }, () => [R(), (R() - 0.5) * (H - 0.4), (R() - 0.5) * 1.0]);
    const B = graphBoard(root, { at: [x0, -4.6, 0], x: [0, 15], y: [0, 2], unit: [u, 1.4], grid: [1, 0.2], ticks: [5, 0.4] });
    const lg = asm('profile', root, { title: "El perfil de concentración", sub: "una línea recta: el gradiente dC/dx es el mismo en todas partes" });
    curve(B, lg, x => Cl + (Cr - Cl) * x / 15, 0, 15, { r: 0.04, pal: 'red' });
    for (let k = 0; k < 2; k++) putAt(B, dot(lg, { r: 0.1, name: "Medido" }), M.FICK1.x[k] * 1e3, M.FICK1.C[k]);
    const fa = asm('flux', root, { title: "El flujo J", sub: "carbono que cruza cada metro cuadrado cada segundo" });
    const fArr = arrow(fa, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "Flujo" });
    setArrow(fArr, V(x0 + Wd / 2 - 1.5, 1.2 + H / 2 + 0.7, 0), V(3, 0, 0));
    labels.push(...B.tickLabels({ xName: "<i>x</i> (mm)", yName: "<i>C</i> (kg/m<sup>3</sup>)" }), mark("<i>J</i>", () => V(x0 + Wd / 2, 1.2 + H / 2 + 1.25, 0), "vec blue"),
      mark("<i>C</i> alta", () => V(x0 - 0.9, 1.2, 0)), mark("<i>C</i> baja", () => V(x0 + Wd + 0.9, 1.2, 0)));
    ups.push(s => {
      const ph = M.U(s, 'fick1');
      cm.begin(); for (const [p, y, z] of dots) cm.put(x0 + inv(M.frac(p + ph)) * Wd, 1.2 + y, z); cm.end();
    });
  }

  // ---------- 2.7 carburizing: the concentration profile deepening with time ----------
  {
    const B = graphBoard(root, { at: [ST.fick2 - 5, -3, 0], x: [0, 2.5], y: [0, 1.4], unit: [4, 4.2], grid: [0.1, 0.1], ticks: [0.5, 0.2] });
    const pg = asm('carb', root, { title: "El perfil ahora", sub: 'C(x, t) = C_s − (C_s − C₀) erf(x / 2√(Dt))' });
    const lc = liveCurve(B, pg, { pal: 'red', r: 0.045, name: "Perfil de concentración" });
    const tg = asm('target', root, { title: "El objetivo", sub: `${M.CARB.Cx} % en peso de C a ${M.CARB.x * 1e3} mm` });
    putAt(B, dot(tg, { r: 0.12, pal: 'blue', name: "Objetivo" }), M.CARB.x * 1e3, M.CARB.Cx);
    curve(B, tg, x => M.conc(x * 1e-3, M.CARB_T), 0, 2.5, { r: 0.022, pal: 'blue', tone: 'mid', name: "Perfil cuando se alcanza la meta" });
    const now = dot(pg, { r: 0.1, pal: 'red', name: "C a 0.5 mm" }); now.userData.home = null;
    setRod(rod(tg, { r: 0.012, pal: 'ink', tone: 'lo', name: "Carbono inicial" }), B.P(0, M.CARB.C0, 0.03), B.P(2.5, M.CARB.C0, 0.03));
    let th = 0;
    labels.push(...B.tickLabels({ xName: "<i>x</i> (mm)", yName: "<i>C</i> (% en peso de C)" }), mark("<i>C</i><sub>0</sub>", () => B.P(2.5, M.CARB.C0).add(V(0.4, 0.15, 0))), mark("<i>C<sub>s</sub></i>", () => B.P(0, M.CARB.Cs).add(V(-0.5, 0.15, 0))),
      { ...mark('', () => B.P(1.6, 1.2)), text: () => `<i>t</i> = ${th.toFixed(1)} h` });
    ups.push(s => {
      const t = M.carbT(M.U(s, 'fick2')); th = t / 3600;
      lc.set(x => M.conc(x * 1e-3, t), 0, 2.5);
      putAt(B, now, M.CARB.x * 1e3, M.conc(M.CARB.x, t), 0.1);
    });
  }

  // ---------- 2.8 the Arrhenius plot: log D against 1/T, one line per species and host ----------
  {
    const B = graphBoard(root, { at: [ST.arr - 0.85 * 18, 14 * 0.75, 0], x: M.ARR.x, y: M.ARR.y, unit: [18, 0.75], grid: [0.05, 1], ticks: [0.1, 2] });
    const PAL = ['red', 'blue', 'ink', 'dark'];
    M.DIFF.forEach((d, k) => {
      const g = asm('d' + k, root, { title: `${d[0]} en ${d[1]}`, sub: `D₀ = ${d[2].toExponential(1)} m²/s, Q_d = ${(d[3] / 1000).toFixed(0)} kJ/mol` });
      curve(B, g, x => Math.log10(M.Dof(d, 1000 / x)), M.ARR.x[0], M.ARR.x[1], { r: 0.035, pal: PAL[k] });
      labels.push(mark(`${d[0]} in ${d[1].split(' ')[0]}`, () => B.P(0.62, Math.log10(M.Dof(d, 1000 / 0.62))).add(V(1.4, 0.3, 0))));
    });
    const now = dot(root, { r: 0.12, pal: 'red', name: "Esta temperatura" }); now.userData.home = null;
    let x = 0.8;
    labels.push(...B.tickLabels({ xName: "1000/<i>T</i> (K<sup>−1</sup>)", yName: "log<sub>10</sub> <i>D</i> (m<sup>2</sup>/s)" }),
      { ...mark('', () => B.P(x, Math.log10(M.Dof(M.C_GAMMA, 1000 / x))).add(V(0.4, 0.5, 0))), text: () => `${(1000 / x - M.K0).toFixed(0)} °C` });
    ups.push(s => { x = M.arrX(M.U(s, 'arr')); putAt(B, now, x, Math.log10(M.Dof(M.C_GAMMA, 1000 / x)), 0.1); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
