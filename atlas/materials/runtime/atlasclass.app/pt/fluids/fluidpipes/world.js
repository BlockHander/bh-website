// The figure: one scene per page, spread along +x. Color code: blue is water and its velocity; red is the page's
// quantity (dye, the boundary layer, a friction factor, the energy grade line); ink is pipes, hulls and fittings.
//   reynolds  Reynolds' dye streak: clean, wavering, then mixed           pi        a pipe and the seven things Δp depends on
//   model     a ship and its 1:20 model, drawn the same size: same waves  entrance  profiles developing from the inlet
//   poiseuille laminar: a parabola, and a dye sheet stretched into one     turbulent the flatter turbulent profile, eddies
//   moody     the Moody chart                                             minor     a pipe between tanks: entrance, bends, valve, exit
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt } from '../kit.js';
import { part, box, cyl, setArrow } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { water, tank, small, dots, tube, column, ground, stick, setStick, pathPipe, inPipe, rng, V } from '../fluid.js';
import * as M from './model.js';
import { makePipe } from '../fluidflow/model.js';

export const SPOT = { reynolds: 0, pi: 12, model: 24, entrance: 36, poiseuille: 48, turbulent: 60, moody: 72, minor: 84 };
const fmt = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const SUP = { 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸' };
const straight = (x0, x1, y, r) => makePipe({ x0, x1, y: () => y, r: () => r, n: 40 });
function seg(parent, A, B, pal = 'red', name = "Linha de energia", r = 0.012) { const m = stick(parent, { r, pal, name }); m.userData.noEdge = true; setStick(m, V(...A), V(...B)); return m; }
// a velocity profile across a horizontal pipe at x: n arrows, u(rf) (rf from −1 to 1) times scale, and the curve through their tips
function profile(parent, x, y, R, n, pal, name) {
  const arrows = Array.from({ length: n }, () => small(parent, pal, name, 1.2)), tips = Array.from({ length: 2 * n }, () => { const m = stick(parent, { r: 0.007, pal, name: `${name} (sua forma)` }); m.userData.noEdge = true; return m; });
  return (u, k) => {
    const pts = [];
    arrows.forEach((a, i) => { const rf = -1 + 2 * (i + 0.5) / n, L = u(Math.abs(rf)) * k; setArrow(a, V(x, y + rf * R, 0), V(L, 0, 0)); a.visible = L > 0.01; });
    for (let i = 0; i <= 2 * n; i++) { const rf = -1 + 2 * i / (2 * n); pts.push(V(x + u(Math.abs(rf)) * k, y + rf * R, 0)); }
    tips.forEach((m, i) => setStick(m, pts[i], pts[i + 1]));
  };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  ground(root, -4, 92, 2);

  // ---------- opener: Reynolds' experiment ----------
  {
    const X = SPOT.reynolds, Y = 0.9, R = 0.2, x0 = X - 2.2, x1 = X + 2.4, L = x1 - x0;
    const gp = asm('glass', root, { title: "Um tubo de vidro", sub: "água de um tanque, com a velocidade ajustada por uma válvula na outra ponta" });
    tank(gp, 0.9, 1.5, 0.8, [x0 - 0.45, 0]); water(gp, 0.9, 1.35, 0.8, [x0 - 0.45, 0.675, 0], { opacity: 0.14 });
    pathPipe(gp, straight(x0, x1, Y, R), { name: "Tubo de vidro" });
    part(gp, cyl(0.01, 0.9, 8), { tone: 'hi', pal: 'dark', pos: [x0 - 0.2, Y + 0.45, 0], name: "Agulha de corante" });
    const gd = asm('dye', root, { title: "O filete de corante", sub: "uma fina linha de corante liberada na linha central" });
    const rnd = rng(43), pts = Array.from({ length: 520 }, () => { const a = 2 * Math.PI * rnd(), q = Math.sqrt(rnd()); return [rnd(), q * Math.cos(a), q * Math.sin(a), rnd()]; });
    const d = dots(gd, 520, 'red', 0.016, "Corante");
    let re = 2000;
    mark('', () => V(X, Y + R + 0.35, 0), "vec red", () => `Re = ${Math.round(re / 10) * 10}: ${M.regime(re)}`);
    updates.push(s => {
      const u = M.phase('reynolds', s); re = M.dyeRe(u); const m = M.mixing(re), w = R * 0.55 * Math.sin(Math.PI * Math.min(m * 1.6, 1)) * (1 - m * 0.7), c = s.c;
      d.begin(); for (const [o, py, pz, ph] of pts) {
        const k = M.frac(o + c * 0.12), x = k * L, grow = Math.min(1, 2.2 * k);
        const y = w * grow * Math.sin(9 * x - 5 * c + ph * 0.3) + R * 0.88 * py * (m ** 1.5) * grow, z = R * 0.88 * pz * (m ** 1.5) * grow + w * 0.3 * grow * Math.cos(7 * x - 4 * c);
        d.put(x0 + x, Y + Math.max(-R * 0.9, Math.min(R * 0.9, y)), Math.max(-R * 0.9, Math.min(R * 0.9, z)));
      } d.end();
    });
  }

  // ---------- 6.1 the variables of pipe flow ----------
  {
    const X = SPOT.pi, Y = 0.8, R = 0.22, x0 = X - 2.0, x1 = X + 2.0, P = straight(x0, x1, Y, R);
    const gp = asm('vars', root, { title: "O tubo", sub: "Δp depende de D, ℓ, ε, V, ρ e μ" });
    pathPipe(gp, P);
    const rnd = rng(47), pts = Array.from({ length: 160 }, () => [rnd() * P.vol, Math.sqrt(rnd()) * 0.85, rnd() * 2 * Math.PI]), d = dots(gp, 160, 'blue', 0.02);
    // the wall's roughness, drawn exaggerated: little bumps along the bottom
    for (let i = 0; i < 40; i++) part(gp, box(0.03, 0.02 + 0.03 * ((i * 7) % 5) / 5, 0.03, 0.002), { tone: 'mid', pal: 'dark', pos: [x0 + 0.1 + i * 0.1, Y - R + 0.015, 0.12], name: "Rugosidade ε (exagerada)" });
    const gt = asm('taps', root, { title: "Duas tomadas de pressão", sub: `separadas por ℓ: a queda Δp entre elas` });
    const xa = x0 + 0.5, xb = x1 - 0.5, ha = Y + 1.2, hb = Y + 0.6;
    tube(gt, xa, Y + R, Y + 1.5, 0.03); tube(gt, xb, Y + R, Y + 1.5, 0.03);
    column(gt, xa, 0.027).set(Y + R, ha); column(gt, xb, 0.027).set(Y + R, hb);
    mark("<i>D</i>", () => V(x0 - 0.2, Y, 0), 'vec'); mark("<i>ℓ</i>", () => V(X, Y + R + 0.12, 0), 'vec'); mark("<i>ε</i>", () => V(x0 + 1.2, Y - R - 0.15, 0.2), 'vec');
    mark("<i>V</i>, ρ, μ", () => V(X - 0.9, Y - 0.05, 0.3), "vec blue"); mark("Δ<i>p</i>", () => V(xb + 0.3, (ha + hb) / 2, 0), "vec red");
    updates.push(s => { const u = M.phase('pi', s); d.begin(); for (const [v0, rf, th] of pts) d.put(...inPipe(P, P.sOfVol((v0 + P.vol * u) % P.vol), rf, th)); d.end(); });
  }

  // ---------- 6.2 a ship and its model ----------
  {
    const X = SPOT.model, Ld = 2.4, lam = M.waveL(M.SHIP.V) / M.SHIP.L * Ld, A = 0.06;   // both hulls drawn 2.4 m long
    const hull = (g, z, name) => {
      const sh = new THREE.Shape(); sh.moveTo(-Ld / 2, 0.12); sh.lineTo(Ld / 2 - 0.35, 0.12); sh.lineTo(Ld / 2, 0.32); sh.lineTo(Ld / 2 + 0.05, 0.42); sh.lineTo(-Ld / 2, 0.42); sh.lineTo(-Ld / 2, 0.12);
      const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.36, bevelEnabled: false }).translate(0, 0, -0.18);
      part(g, geo, { tone: 'hi', pal: 'paper', pos: [X, 0.6, z], name });
      part(g, box(0.5, 0.18, 0.24, 0.01), { tone: 'mid', pal: 'paper', pos: [X - 0.4, 1.11, z], name: `${name}: superestrutura` });
    };
    const gs = asm('ship', root, { title: "O navio", sub: `${M.SHIP.L} m de comprimento a ${M.SHIP.V} m/s (desenhado na escala 1:${(M.SHIP.L / Ld).toFixed(0)})` });
    const gm = asm('shipmodel', root, { title: "O modelo 1:20", sub: `${fmt(M.modelL(), 0)} m de comprimento a ${fmt(M.modelVFr(), 2)} m/s (desenhado na escala 1:${(M.modelL() / Ld).toFixed(1)})` });
    hull(gs, -0.75, "Navio"); hull(gm, 0.75, "Modelo");
    const waves = (g, z, sp) => { const n = 90, d = dots(g, n, 'blue', 0.022, "Ondas"), dd = dots(g, 120, 'dark', 0.01, "Água");
      const rnd = rng(z > 0 ? 53 : 59), fl = Array.from({ length: 120 }, () => [rnd(), (rnd() - 0.5) * 0.8]);
      return c => { d.begin(); for (let i = 0; i < n; i++) { const x = -2.6 + 5.2 * i / n, k = x - Ld / 2, amp = k < 0.2 ? A * Math.min(1, (0.2 - k) / 1.5) : 0; d.put(X + x, 0.72 + amp * Math.cos(2 * Math.PI * k / lam), z + 0.24); } d.end();
        dd.begin(); for (const [o, dz] of fl) dd.put(X - 2.6 + 5.2 * M.frac(o - c * sp), 0.7, z + dz); dd.end(); }; };
    // the drawn water speed past each hull, drawn m/s: true speed ÷ drawing scale
    const ws = waves(gs, -0.75, M.SHIP.V / (M.SHIP.L / Ld) / 5.2), wm = waves(gm, 0.75, M.modelVFr() / (M.modelL() / Ld) / 5.2);
    mark(`navio: Fr = ${fmt(M.Fr(M.SHIP.V, M.SHIP.L), 3)}`, () => V(X - 0.6, 1.6, -0.75), 'vec');
    mark(`modelo: Fr = ${fmt(M.Fr(M.modelVFr(), M.modelL()), 3)}`, () => V(X + 0.6, 1.6, 0.75), 'vec');
    mark(`comprimento de onda = ${fmt(M.waveL(M.SHIP.V), 0)} m e ${fmt(M.waveL(M.modelVFr()), 1)} m`, () => V(X + 0.2, 0.2, 1.4), 'tick');
    updates.push(s => { const c = s.reduced ? 0.4 : s.c * 0.5; ws(c); wm(c); });
  }

  // ---------- 6.3 the entrance region ----------
  {
    const X = SPOT.entrance, Y = 0.9, R = 0.32, x0 = X - 2.4, Le = 3.4, x1 = X + 2.4, P = straight(x0, x1, Y, R);
    tank(root, 0.6, 1.8, 0.9, [x0 - 0.3, 0]); water(root, 0.6, 1.7, 0.9, [x0 - 0.3, 0.85, 0], { opacity: 0.14 });
    const gp = asm('epipe', root, { title: "O tubo ligado a um tanque", sub: `Re = ${M.ENT.Re}: o comprimento de entrada é ${M.entLam(M.ENT.Re)} D (desenhado mais curto)` });
    pathPipe(gp, P);
    const delta = x => Math.min(1, 0.06 + 0.94 * Math.sqrt(Math.max(0, x - x0) / Le));   // boundary-layer thickness / R (schematic)
    const uAt = (x, rf) => { const dl = delta(x), b = M.smooth(0.5, 1.0, dl), core = 1 / (1 - dl / 2 * 0.9); const flat = Math.min(1, (1 - rf) / dl) * core; return Math.min((1 - b) * flat + b * M.uLam(rf), 2); };
    const gb = asm('bl', root, { title: "As camadas limites", sub: "fluido lento junto à parede, crescendo até se encontrarem" });
    for (const sg of [1, -1]) for (let i = 0; i < 30; i++) { const xa = x0 + Le * i / 30, xb = x0 + Le * (i + 1) / 30; seg(gb, [xa, Y + sg * R * (1 - delta(xa)), 0], [xb, Y + sg * R * (1 - delta(xb)), 0], 'red', "Borda da camada limite", 0.008); }
    const gq = asm('profiles', root, { title: "Perfis de velocidade", sub: "plano na entrada, parabólico quando plenamente desenvolvido" });
    const pr = [x0 + 0.15, x0 + 0.9, x0 + 1.9, x0 + 3.4, x1 - 0.4].map(x => [x, profile(gq, x, Y, R * 0.98, 9, 'blue', "Perfil de velocidade")]);
    for (const [x, f] of pr) f(rf => uAt(x, rf), 0.22);
    const rnd = rng(61), pts = Array.from({ length: 200 }, () => [rnd(), (rnd() * 2 - 1) * 0.9, (rnd() - 0.5) * 0.3]), d = dots(gp, 200, 'blue', 0.016);
    mark("ℓ<sub>e</sub>", () => V(x0 + Le, Y - R - 0.25, 0), "vec red"); mark("plenamente desenvolvido", () => V(x1 - 0.4, Y + R + 0.22, 0), 'tick');
    updates.push(s => { const c = s.reduced ? 3 : s.c; d.begin(); for (const [o, rf, z] of pts) { let x = x0 + 4.8 * M.frac(o + c * 0.05); d.put(x, Y + rf * R, z); } d.end(); });
  }

  // ---------- 6.4 laminar: Poiseuille ----------
  {
    const X = SPOT.poiseuille, Y = 0.9, R = 0.3, x0 = X - 2.3, x1 = X + 2.3, P = straight(x0, x1, Y, R);
    const gp = asm('lpipe', root, { title: "Óleo num tubo", sub: `${M.POI.D * 100} cm de diâmetro, ${M.POI.L} m de comprimento: Re ≈ ${fmt(M.poiRe(), 0)}` });
    pathPipe(gp, P);
    const gq = asm('lprof', root, { title: "O perfil de velocidade", sub: "uma parábola: u = 2V(1 − r²/R²), zero na parede" });
    const pf = profile(gq, x0 + 0.5, Y, R * 0.98, 11, 'blue', "Perfil de velocidade");
    const gd = asm('sheet', root, { title: "Uma lâmina de corante", sub: "liberada plana, esticada em forma de paraboloide" });
    const rnd = rng(67), pts = Array.from({ length: 360 }, () => { const a = 2 * Math.PI * rnd(), q = Math.sqrt(rnd()) * 0.97; return [q, a]; }), d = dots(gd, 360, 'red', 0.018, "Corante");
    let Vm = M.POI.V;
    mark('', () => V(x0 + 1.3, Y + R + 0.3, 0), "vec blue", () => `<i>V</i> = ${fmt(Vm, 2)} m/s, <i>u</i><sub>max</sub> = ${fmt(2 * Vm, 2)} m/s`);
    updates.push(s => {
      const u = M.phase('poiseuille', s); Vm = M.poiVAt(u); pf(rf => M.uLam(rf), 0.5 * Vm / M.POI.V);
      const t = M.smooth(0.05, 0.9, u) * 2.2;
      d.begin(); for (const [q, a] of pts) d.put(x0 + 1.2 + M.uLam(q) * t * 0.85, Y + q * R * Math.cos(a), q * R * Math.sin(a)); d.end();
    });
  }

  // ---------- 6.5 turbulent ----------
  {
    const X = SPOT.turbulent, Y = 0.9, R = 0.3, x0 = X - 2.3, x1 = X + 2.3, P = straight(x0, x1, Y, R);
    const gp = asm('tpipe', root, { title: "Água num tubo de aço", sub: `${M.TURB.D * 100} cm a ${M.TURB.V} m/s: Re ≈ ${fmt(M.turbRe() / 1000, 0)} 000` });
    pathPipe(gp, P);
    const gq = asm('tprof', root, { title: "O perfil turbulento", sub: "a média no tempo: plano no meio, íngreme na parede" });
    profile(gq, x0 + 0.5, Y, R * 0.98, 11, 'blue', "Perfil turbulento")(rf => M.uTurb(rf), 0.5);
    const gl = asm('ghost', root, { title: "Uma parábola laminar, para comparação", sub: "a mesma velocidade média" });
    for (let i = 0; i < 24; i++) { const a = -1 + 2 * i / 24, b = -1 + 2 * (i + 1) / 24; seg(gl, [x0 + 0.5 + M.uLam(Math.abs(a)) * 0.5, Y + a * R * 0.98, -0.02], [x0 + 0.5 + M.uLam(Math.abs(b)) * 0.5, Y + b * R * 0.98, -0.02], 'dark', "Perfil laminar", 0.006); }
    const gd = asm('tdye', root, { title: "Uma lâmina de corante", sub: "levada quase plana e desfeita pelos vórtices" });
    const rnd = rng(71), pts = Array.from({ length: 360 }, () => { const a = 2 * Math.PI * rnd(), q = Math.sqrt(rnd()) * 0.97; return [q, a, rnd() * 6.28, rnd() * 6.28]; }), d = dots(gd, 360, 'red', 0.018, "Corante");
    updates.push(s => {
      const u = M.phase('turbulent', s), t = M.smooth(0.05, 0.9, u) * 2.2, c = s.c;
      d.begin(); for (const [q, a, p1, p2] of pts) { const j = 0.12 * t; d.put(x0 + 1.2 + M.uTurb(q) * t * 0.85 + j * Math.sin(3 * c + p1), Y + q * R * Math.cos(a) * (1 - 0.15 * t / 2.2) + j * 0.5 * Math.sin(2.3 * c + p2), q * R * Math.sin(a)); } d.end();
    });
  }

  // ---------- 6.6 the Moody chart ----------
  {
    const X = SPOT.moody, S = graphBoard(root, { at: [X - 2.6 - 3 * 1.04, 0.35, 0], x: [3, 8], y: [0, 8], unit: [1.04, 0.42], grid: [1, 1], ticks: [1, 1] });
    labels.push(...S.tickLabels({ xName: "Re", yName: 'f', xTicks: false, skipY: [0, 1, 2, 3, 4, 5, 6, 7, 8] }));
    for (let e = 3; e <= 8; e++) labels.push({ cls: 'tick', html: `10${SUP[e]}`, at: () => S.P(e, 0).add(V(0, -0.22, 0)) });
    for (const y of [2, 4, 6, 8]) labels.push({ cls: 'tick', html: (y / 100).toFixed(2), at: () => S.P(3, y).add(V(-0.25, 0, 0)) });
    const gc = asm('curves', root, { title: "Curvas do fator de atrito", sub: "uma para cada rugosidade relativa ε/D (Colebrook)" });
    const lg = Math.log10(2300);
    curve(S, gc, x => 100 * 64 / 10 ** x, 3, lg, { pal: 'ink', r: 0.025, name: "Laminar: f = 64/Re" });
    for (const rel of M.MOODY_RELS) {
      curve(S, gc, x => 100 * M.colebrook(10 ** x, rel), Math.log10(4000), 8, { pal: rel === 1e-3 ? 'red' : 'ink', tone: rel === 1e-3 ? 'hi' : 'mid', r: 0.02, name: rel ? `ε/D = ${rel}` : "Tubos lisos" });
      labels.push({ cls: 'tick', html: rel ? `${rel}` : 'smooth', at: () => S.P(8, 100 * M.colebrook(1e8, rel)).add(V(0.3, 0, 0)) });
    }
    const gp = asm('point', root, { title: "Um tubo", sub: "ε/D = 0.001, à medida que Re aumenta" });
    const p = dot(gp, { pal: 'red', r: 0.08, name: "O ponto de operação" }); p.userData.home = null;
    let re = 1e5;
    mark('', () => S.P(Math.log10(re), 100 * M.colebrook(re, 1e-3)).add(V(0.2, 0.3, 0.1)), "vec red", () => `<i>f</i> = ${fmt(M.colebrook(re, 1e-3), 4)}`);
    mark('laminar', () => S.P(3.15, 100 * 64 / 10 ** 3.15).add(V(0.35, 0.1, 0)), 'tick');
    updates.push(s => { re = M.moodyRe(M.phase('moody', s)); putAt(S, p, Math.log10(re), 100 * M.colebrook(re, 1e-3), 0.08); });
  }

  // ---------- 6.7 minor losses ----------
  {
    const X = SPOT.minor, mm = M.MINOR, k = 0.6, z1 = 2.3, vh = M.minorVh() * k, xa = X - 2.7, xb = X + 2.7, yA = 1.5, yB = 0.45;
    const total = M.minorTotal() * k, z2 = z1 - total;
    const gt = asm('tanks', root, { title: "Dois tanques", sub: `as superfícies a ${fmt(M.minorTotal(), 2)} m de distância: tudo isso se perde no caminho` });
    tank(gt, 0.9, z1 + 0.2, 0.8, [xa, 0]); water(gt, 0.9, z1, 0.8, [xa, z1 / 2, 0], { opacity: 0.14 });
    tank(gt, 0.9, z2 + 0.25, 0.8, [xb, 0]); water(gt, 0.9, z2, 0.8, [xb, z2 / 2, 0], { opacity: 0.14 });
    const xe1 = X - 1.1, xe2 = X + 0.1, xv = X + 1.1;
    const P = makePipe({ x0: xa + 0.45, x1: xb - 0.45, y: x => yA + (yB - yA) * M.smooth(xe1, xe2, x), r: () => 0.07 });
    const gp = asm('fittings', root, { title: "O tubo e suas conexões", sub: "uma entrada, duas curvas, uma válvula e uma saída" });
    pathPipe(gp, P); const rnd = rng(73), pts = Array.from({ length: 150 }, () => [rnd() * P.vol, Math.sqrt(rnd()) * 0.85, rnd() * 6.28]), d = dots(gp, 150, 'blue', 0.015);
    part(gp, box(0.16, 0.2, 0.2, 0.01), { tone: 'hi', pal: 'paper', pos: [xv, yB, 0], name: "Válvula gaveta" });
    part(gp, cyl(0.015, 0.25, 8), { tone: 'hi', pal: 'dark', pos: [xv, yB + 0.22, 0], name: "Haste da válvula" });
    part(gp, cyl(0.07, 0.015, 20), { tone: 'hi', pal: 'dark', pos: [xv, yB + 0.35, 0], name: "Volante" });
    // the EGL: drops of Kv²/2g at each fitting, a steady slope for friction between them
    const gl = asm('egl6', root, { title: "A linha de energia", sub: "degraus nas conexões, um declive ao longo do tubo" });
    const runL = (xb - 0.45) - (xa + 0.45), slope = M.minorMajor() * k / runL, at = [[xa + 0.45, 0.5], [xe1, 0.3], [xe2, 0.3], [xv, 0.15], [xb - 0.45, 1.0]];
    let e = z1, x = xa - 0.45; const zz = 0.45;
    seg(gl, [x, e, zz], [xa + 0.45, e, zz]); x = xa + 0.45;
    for (const [xf, K] of at) { const e1 = e - slope * (xf - x); seg(gl, [x, e, zz], [xf, e1, zz]); seg(gl, [xf, e1, zz], [xf + 0.001, e1 - K * vh, zz]); e = e1 - K * vh; x = xf; }
    seg(gl, [x, e, zz], [xb + 0.45, e, zz]);
    mark("entrada 0.5", () => V(xa + 0.45, z1 + 0.25, zz), 'tick'); mark("curvas 0.3", () => V((xe1 + xe2) / 2, z1 - 0.05, zz), 'tick');
    mark("válvula 0.15", () => V(xv, yB + 0.55, zz), 'tick'); mark("saída 1.0", () => V(xb - 0.45, z2 + 0.55, zz), 'tick');
    mark('EGL', () => V(xa - 0.6, z1 + 0.1, zz), "vec red");
    updates.push(s => { const u = M.phase('minor', s); d.begin(); for (const [v0, rf, th] of pts) d.put(...inPipe(P, P.sOfVol((v0 + P.vol * u) % P.vol), rf, th)); d.end(); });
  }

  return { labels, update: s => { for (const f of updates) f(s); } };
}
