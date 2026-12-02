// The figure: one scene per page, spread along +x. Color code: blue is water; dark grey is mercury; ink arrows are
// pressure forces and weights; red is the quantity the page is about (the pressure that is the same on every face,
// the depth, the gauge reading, the column that balances the atmosphere).
//   wedge      a wedge of still water, its slanted face turning: p the same on every face
//   element    a small cube of water going down a column: the bottom push beats the top by its weight
//   paradox    three vessels of different shapes on one channel: one level, one bottom pressure
//   scales     absolute, gauge and vacuum on one pressure scale (graph)
//   baro       a mercury barometer, and water's (drawn a tenth of its size)
//   manometer  a U-tube of mercury reading the pressure in a water pipe
//   inclined   an inclined-tube manometer reading a small pressure difference
//   atmos      pressure against altitude in the standard atmosphere (graph)
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod } from '../kit.js';
import { part, box, cyl, setArrow, shadeMat, xAxis } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { water, level, outline, tank, force, small, tube, column, dash, ground, stick, setStick, V } from '../fluid.js';
import * as M from './model.js';

export const SPOT = { wedge: 0, element: 10, paradox: 20, scales: 32, baro: 44, manometer: 54, inclined: 64, atmos: 76 };
const fmt = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const kPa = (p, n = 1) => `${fmt(p / 1000, n)} kPa`;
function board(root, { c, x, y, unit, grid, ticks = grid, names = {} }) {
  const [ux, uy] = unit, at = [c[0] - (x[0] + x[1]) / 2 * ux, c[1] - (y[0] + y[1]) / 2 * uy, 0];
  const S = graphBoard(root, { at, x, y, unit: [ux, uy], grid, ticks });
  return Object.assign(S, { labels: S.tickLabels(names) });
}
const blueMat = o => shadeMat('blue', { opacity: o });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  ground(root, -3, 84, 1.5);

  // ---------- opener: a wedge of still water ----------
  {
    const X = SPOT.wedge, DS = 1.6, D = 0.8;
    const g = asm('wedge', root, { title: "Una cuña de agua en reposo", sub: "redúcela a un punto: p es la misma en todas las caras" });
    const shape = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(1, 0), new THREE.Vector2(0, 1)]);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: D, bevelEnabled: false }).translate(0, 0, -D / 2);
    const w = new THREE.Mesh(geo, blueMat(0.3)); w.userData = { noEdge: true, part: "Cuña de agua" }; g.add(w);
    w.add(Object.assign(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: COLOR.blueMid })), { userData: { noEdge: true } }));
    const ax = force(g, 'ink', "p_x δz: sobre la cara vertical"), az = force(g, 'ink', "p_z δx: sobre la cara inferior"), as = force(g, 'red', "p_s δs: sobre la cara inclinada");
    let th = 0;
    mark('', () => V(X - 1.0, 0.6, 0), 'vec', () => `<i>p<sub>x</sub></i>`);
    mark('', () => V(X + 0.45, -0.55, 0), 'vec', () => `<i>p<sub>z</sub></i>`);
    mark('', () => V(X + DS * Math.cos(th) * 0.5 + 0.75 * Math.sin(th), DS * Math.sin(th) * 0.5 + 0.75 * Math.cos(th), 0), "vec red", () => `<i>p<sub>s</sub></i> · θ = ${fmt(th * 180 / Math.PI, 0)}°`);
    const L = 0.55;
    updates.push(s => {
      th = M.wedgeAngle(M.phase('wedge', s)); const dx = DS * Math.cos(th), dz = DS * Math.sin(th);
      w.scale.set(dx, dz, 1); w.position.set(X - dx / 3, 0.02, 0);
      const x0 = X - dx / 3;
      setArrow(ax, V(x0 - L - 0.02, dz / 2, 0), V(L, 0, 0)); setArrow(az, V(x0 + dx / 2, -L, 0), V(0, L, 0));
      const n = V(-Math.sin(th), -Math.cos(th), 0);   // inward normal of the slanted face
      setArrow(as, V(x0 + dx / 2, dz / 2 + 0.02, 0).addScaledVector(n, -L), n.clone().multiplyScalar(L));
    });
  }

  // ---------- 2.1 a small cube going down a column ----------
  {
    const X = SPOT.element, H = 5, k = 1.4;          // the 10 cm cube drawn 0.35 m; the column 5 m deep
    water(root, 1.6, H, 1.0, [X, H / 2, 0], { opacity: 0.12 });
    dash(root, X - 0.8, X + 0.8, H + 0.005, 0.5);
    for (let d = 0; d <= 5; d++) mark(`${d} m`, () => V(X - 1.05, H - d, 0.5), 'tick');
    const gc = asm('column', root, { title: "El agua de arriba", sub: "su peso es lo que sostiene la presión" });
    const above = water(gc, 0.35, 1, 0.35, [X, 0, 0], { opacity: 0.18 }); above.userData.home = null;
    const ge = asm('elem', root, { title: "Un cubo de agua", sub: "10 cm por lado, en equilibrio" });
    const cube = part(ge, box(0.35, 0.35, 0.35, 0.01), { tone: 'hi', name: "El cubo", mat: blueMat(0.55) }); cube.userData.home = null;
    const top = force(ge, 'ink', "Empuje desde arriba, p·A"), bot = force(ge, 'ink', "Empuje desde abajo, (p + dp)·A"), wt = force(ge, 'red', "Peso γ·V");
    let h = 1;
    mark('', () => V(X + 0.75, H - h + 0.55, 0), 'vec', () => `${fmt(M.elemForces(h).top, 1)} N`);
    mark('', () => V(X + 0.75, H - h - 0.55, 0), 'vec', () => `${fmt(M.elemForces(h).bot, 1)} N`);
    mark('', () => V(X - 0.75, H - h, 0.3), "vec red", () => `<i>W</i> = ${fmt(M.elemForces(h).W, 2)} N`);
    updates.push(s => {
      h = M.elemDepth(M.phase('element', s)); const y = H - h, F = M.elemForces(h), sc = 0.0028;
      cube.position.set(X, y, 0); above.position.set(X, y + 0.175 + (h - 0.175) / 2, 0); above.scale.y = Math.max(h - 0.175, 0.01);
      setArrow(top, V(X + 0.3, y + 0.18 + F.top * sc * k, 0), V(0, -F.top * sc * k, 0));
      setArrow(bot, V(X + 0.3, y - 0.18 - F.bot * sc * k, 0), V(0, F.bot * sc * k, 0));
      setArrow(wt, V(X - 0.3, y, 0), V(0, -F.W * 0.05, 0));
    });
  }

  // ---------- 2.2 three vessels, one level ----------
  {
    const X = SPOT.paradox, B = M.VESSELS.base, D = 0.5;
    const g = asm('vessels', root, { title: "Tres recipientes en un canal", sub: "la misma profundidad da la misma presión" });
    water(g, 3.6, B, D, [X, B / 2, 0], { opacity: 0.3 }); outline(g, new THREE.BoxGeometry(3.6, B, D), [X, B / 2, 0]);
    const xs = [X - 1.3, X, X + 1.25];
    tank(g, 0.9, 1.15, D, [xs[0], B], { name: "Tanque ancho" }); const l0 = level(g, 0.9, D, xs[0], B, 0, { opacity: 0.25 });
    tube(g, xs[1], B, B + 1.15, 0.06); const l1 = column(g, xs[1], 0.055, 0, { opacity: 0.4 });
    tank(g, 0.2, 0.45, D, [xs[2], B], { name: "Cuello estrecho" }); tank(g, 1.0, 0.7, D, [xs[2], B + 0.45], { name: "Parte superior ancha" });
    water(g, 0.2, 0.45, D, [xs[2], B + 0.225, 0], { opacity: 0.25 }); const l2 = level(g, 1.0, D, xs[2], B + 0.45, 0, { opacity: 0.25 });
    const arrows = xs.map(() => small(g, 'red', "Presión en el fondo", 2.4));
    let h = 0.8; const lev = dash(g, X - 1.9, X + 1.9, 0, 0.3); lev.userData.home = null;
    mark('', () => V(X, -0.25, 0.4), "vec red", () => `<i>p</i> = γ<i>h</i> = ${kPa(M.pBottom(h + B), 2)} en cada fondo`);
    mark('', () => V(X + 2.1, B + h / 2, 0), 'vec', () => `<i>h</i> = ${fmt(h + B, 2)} m`);
    updates.push(s => {
      h = M.vesselLevel(M.phase('paradox', s)); l0.set(h); l1.set(B, B + h); l2.set(h - 0.45); lev.position.y = B + h;
      xs.forEach((x, i) => setArrow(arrows[i], V(x, 0.42, 0.28), V(0, -0.38 * (h + B), 0)));
    });
  }

  // ---------- 2.3 absolute, gauge and vacuum ----------
  {
    const S = board(root, { c: [SPOT.scales, 1.9], x: [0, 4], y: [0, 200], unit: [1.2, 0.017], grid: [0, 20], ticks: [10, 50], names: { xName: '', yName: "p absoluta (kPa)" } });
    labels.push(...S.labels.filter(l => l.html !== '<i></i>'));
    const ga = asm('abs', root, { title: "Presión absoluta", sub: "medida desde un vacío perfecto, cero" });
    const atm = rod(ga, { r: 0.022, pal: 'blue', name: "Atmósfera local" }); setRod(atm, S.P(0, M.P_ATM / 1000, 0.04), S.P(4, M.P_ATM / 1000, 0.04));
    mark("atmósfera 101.3 kPa", () => S.P(3.3, M.P_ATM / 1000 + 9), "vec blue"); mark("cero absoluto: un vacío perfecto", () => S.P(2, 7), 'tick');
    const gg = asm('gauge', root, { title: "Manométrica y de vacío", sub: "medida desde la atmósfera" });
    for (const [x, p, name] of [[0.8, M.PT_A, 'A'], [3.2, M.PT_B, 'B']]) {
      const d = dot(gg, { pal: 'red', r: 0.09, name: `Punto ${name}` }); putAt(S, d, x, p / 1000);
      const r = rod(gg, { r: 0.03, pal: 'red', name: p > M.P_ATM ? "Presión manométrica" : "Vacío" }); setRod(r, S.P(x, M.P_ATM / 1000, 0.05), S.P(x, p / 1000, 0.05));
      const r0 = rod(ga, { r: 0.012, pal: 'ink', tone: 'mid', name: "Presión absoluta" }); setRod(r0, S.P(x + 0.15, 0, 0.05), S.P(x + 0.15, p / 1000, 0.05));
      mark(`${name}: ${kPa(p, 0)} abs`, () => S.P(x + 0.65, p / 1000 + 8), 'mark');
      mark(p > M.P_ATM ? `${kPa(M.gauge(p))} gauge` : `${kPa(-M.gauge(p))} vacuum`, () => S.P(x - 0.62, (p + M.P_ATM) / 2000), "vec red");
    }
    const m = dot(gg, { pal: 'ink', r: 0.08, name: "Una lectura" });
    updates.push(s => putAt(S, m, 2, M.scaleAt(M.phase('scales', s)) / 1000));
  }

  // ---------- 2.4 the barometer ----------
  {
    const X = SPOT.baro, xs = [X - 0.5, X + 0.6];
    const gh = asm('hgbaro', root, { title: "Barómetro de mercurio", sub: "la atmósfera sostiene 762 mm de mercurio" });
    tank(gh, 0.7, 0.14, 0.4, [xs[0], 0]); water(gh, 0.7, 0.1, 0.4, [xs[0], 0.05, 0], { pal: 'dark', opacity: 0.6, edge: COLOR.ink });
    tube(gh, xs[0], 0.03, 1.1, 0.04); part(gh, cyl(0.045, 0.02, 24), { tone: 'hi', pal: 'paper', pos: [xs[0], 1.1, 0], name: "Parte superior sellada" });
    const hg = column(gh, xs[0], 0.036, 0, { pal: 'dark', opacity: 0.85 });
    const gw = asm('wbaro', root, { title: "Barómetro de agua, dibujado a una décima", sub: "unos 10 m de agua: nadie construye uno" });
    const k = 0.1; tank(gw, 0.7, 0.14, 0.4, [xs[1], 0]); water(gw, 0.7, 0.1, 0.4, [xs[1], 0.05, 0], { opacity: 0.3 });
    tube(gw, xs[1], 0.03, 1.15, 0.04); part(gw, cyl(0.045, 0.02, 24), { tone: 'hi', pal: 'paper', pos: [xs[1], 1.15, 0], name: "Parte superior sellada" });
    const wc = column(gw, xs[1], 0.036);
    const pa = [-0.25, 0.25].map(() => force(root, 'ink', "Presión atmosférica", 0.6));
    let p = M.P_ATM;
    mark('', () => V(xs[0] - 0.55, 0.1 + M.baroHg(p) / 2, 0), "vec red", () => `${fmt(M.baroHg(p) * 1000, 0)} mm`);
    mark('', () => V(xs[1] + 0.55, 0.1 + M.baroW(p) * k / 2, 0), "vec blue", () => `${fmt(M.baroW(p), 2)} m`);
    mark('', () => V(X, 1.45, 0), 'vec', () => `<i>p</i><sub>atm</sub> = ${kPa(p)}`);
    mark('vacuum', () => V(xs[0] + 0.25, 1.0, 0), 'tick');
    updates.push(s => {
      p = M.weather(M.phase('baro', s)); hg.set(0.03, 0.1 + M.baroHg(p)); wc.set(0.03, 0.1 + M.baroW(p) * k);
      pa.forEach((a, i) => setArrow(a, V(xs[i] + (i ? 0.25 : -0.25), 0.55, 0), V(0, -0.4, 0)));
    });
  }

  // ---------- 2.5 the U-tube manometer ----------
  {
    const X = SPOT.manometer, yA = 1.35, y0 = 0.2, xl = X - 0.25, xr = X + 0.25, r = 0.04, yL0 = yA - M.MANO.H1;
    const gp = asm('pipeA', root, { title: "La tubería de agua en A", sub: "la presión que se mide" });
    const pg = new THREE.Mesh(xAxis(new THREE.CylinderGeometry(0.16, 0.16, 1.8, 32)), blueMat(0.25)); pg.userData = { noEdge: true, part: "Tubería de agua" }; pg.position.set(X - 0.95, yA + 0.12, 0); gp.add(pg);
    outline(gp, xAxis(new THREE.CylinderGeometry(0.16, 0.16, 1.8, 32)), [X - 0.95, yA + 0.12, 0]);
    const gu = asm('utube', root, { title: "El tubo en U", sub: "agua sobre mercurio, abierto a la derecha" });
    tube(gu, xl, y0, yA, r); tube(gu, xr, y0, 1.8, r);
    const bend = new THREE.Mesh(xAxis(new THREE.CylinderGeometry(r * 0.92, r * 0.92, xr - xl, 20)), shadeMat('dark', { opacity: 0.85 })); bend.position.set(X, y0, 0); bend.userData = { noEdge: true }; gu.add(bend);
    const hgL = column(gu, xl, r * 0.92, 0, { pal: 'dark', opacity: 0.85 }), hgR = column(gu, xr, r * 0.92, 0, { pal: 'dark', opacity: 0.85 }), wL = column(gu, xl, r * 0.92);
    const s1 = stick(gu, { r: 0.008, pal: 'blue', name: "h₁" }), s2 = stick(gu, { r: 0.008, pal: 'red', name: "h₂" });
    let x = 0, pA = 0;
    mark("<b>A</b>", () => V(X - 0.95, yA + 0.42, 0)); mark('open', () => V(xr, 1.92, 0), 'tick');
    mark('', () => V(xl - 0.3, (yA + yL0 - x) / 2, 0), "vec blue", () => `<i>h</i><sub>1</sub> ${fmt((M.MANO.H1 + x) * 100, 1)} cm`);
    mark('', () => V(xr + 0.32, yL0, 0), "vec red", () => `<i>h</i><sub>2</sub> ${fmt(2 * x * 100, 1)} cm`);
    mark('', () => V(X - 0.95, yA + 0.62, 0), 'vec', () => `<i>p<sub>A</sub></i> = ${kPa(pA)} manométrica`);
    dash(gu, xl - 0.1, xr + 0.15, yL0, 0.06, { color: COLOR.lo });
    updates.push(s => {
      pA = M.pAAt(M.phase('manometer', s)); x = M.manoX(pA);
      hgL.set(y0, yL0 - x); hgR.set(y0, yL0 + x); wL.set(yL0 - x, yA);
      setStick(s1, V(xl - 0.12, yL0 - x, 0), V(xl - 0.12, yA, 0)); setStick(s2, V(xr + 0.12, yL0 - x, 0), V(xr + 0.12, yL0 + x, 0));
    });
  }

  // ---------- 2.6 the inclined manometer ----------
  {
    const X = SPOT.inclined, th = M.INCL.theta * Math.PI / 180, k = 10, L = 1.6, y0 = 0.35, r = 0.03;   // readings drawn 10×
    const g = asm('incl', root, { title: "Un manómetro de tubo inclinado", sub: "inclina el tubo y la lectura se amplía" });
    tank(g, 0.4, 0.4, 0.4, [X - 1.0, 0.15]); water(g, 0.4, 0.2, 0.4, [X - 1.0, y0 - 0.1, 0], { opacity: 0.3 });
    const dir = V(Math.cos(th), Math.sin(th), 0), o = V(X - 0.8, y0, 0);
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 20, 1, true), shadeMat('paper', { opacity: 0.18 })); glass.userData = { noEdge: true };
    glass.position.copy(o).addScaledVector(dir, L / 2); glass.quaternion.setFromUnitVectors(V(0, 1, 0), dir); g.add(glass);
    const liq = part(g, cyl(r * 0.9, 1, 20), { tone: 'mid', name: "Agua en el tubo", mat: blueMat(0.5) }); liq.userData.home = null;
    // a tick every 10 mm of reading, numbered every 20
    for (let i = 0; i <= 10; i++) { const p = o.clone().addScaledVector(dir, i * 0.01 * k); mark(i % 2 ? '' : `${i * 10}`, () => p.clone().add(V(0, -0.1, 0.05)), 'tick'); }
    const dh = stick(g, { r: 0.01, pal: 'red', name: "Elevación vertical Δh" });
    let l = 0, dp = 0;
    mark('', () => o.clone().addScaledVector(dir, l * k).add(V(0.1, 0.25, 0)), "vec blue", () => `ℓ = ${fmt(l * 1000, 1)} mm`);
    mark('', () => o.clone().addScaledVector(dir, l * k).add(V(0.35, -0.08, 0)), "vec red", () => `Δ<i>h</i> = ${fmt(l * Math.sin(th) * 1000, 1)} mm`);
    mark('', () => V(X - 1.0, 0.95, 0), 'vec', () => `Δ<i>p</i> = ${fmt(dp, 0)} Pa`);
    mark("escala en mm, dibujada 10×", () => V(X + 0.2, 0.05, 0.3), 'tick');
    updates.push(s => {
      dp = M.inclDp(M.phase('inclined', s)); l = M.inclLength(dp);
      const end = o.clone().addScaledVector(dir, Math.max(l * k, 0.002));
      setStick(liq, o, end); setStick(dh, V(end.x + 0.08, y0, 0), V(end.x + 0.08, end.y, 0));
    });
  }

  // ---------- 2.7 the standard atmosphere ----------
  {
    const S = board(root, { c: [SPOT.atmos, 1.9], x: [0, 110], y: [0, 11], unit: [0.05, 0.3], grid: [10, 1], ticks: [20, 2], names: { xName: "p (kPa)", yName: "z (km)" } });
    labels.push(...S.labels);
    const gs = asm('std', root, { title: "La atmósfera estándar", sub: "la temperatura baja 6.5 K por km" });
    const pts = []; for (let i = 0; i <= 110; i++) pts.push([M.pStd(i * 100) / 1000, i / 10]);
    const c = new THREE.CatmullRomCurve3(pts.map(([p, z]) => S.P(p, z, 0.03)));
    part(gs, new THREE.TubeGeometry(c, 220, 0.035, 12), { pal: 'blue', tone: 'hi', name: "Atmósfera estándar" });
    const gi = asm('incomp', root, { title: "Si el aire no pudiera comprimirse", sub: "densidad constante: terminaría a 8.4 km" });
    const r1 = rod(gi, { r: 0.025, pal: 'dark', name: "Densidad constante" }); setRod(r1, S.P(M.P_ATM / 1000, 0, 0.03), S.P(0, M.ZTOP / 1000, 0.03));
    const ip = []; for (let i = 0; i <= 110; i++) ip.push(S.P(M.pIsoT(i * 100) / 1000, i / 10, 0.03));
    part(gi, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ip), 220, 0.02, 10), { pal: 'ink', tone: 'mid', name: "Temperatura constante, 15 °C" });
    mark('standard', () => S.P(M.pStd(6000) / 1000 + 9, 6), "vec blue"); mark("densidad constante", () => S.P(18, 8.6), 'tick'); mark("temperatura constante", () => S.P(M.pIsoT(9500) / 1000 + 20, 9.5), 'tick');
    const d = dot(gs, { pal: 'red', r: 0.09, name: "A esta altitud" });
    updates.push(s => { const z = M.altAt(M.phase('atmos', s)); putAt(S, d, M.pStd(z) / 1000, z / 1000); });
  }

  return { labels, update: s => { for (const f of updates) f(s); } };
}
