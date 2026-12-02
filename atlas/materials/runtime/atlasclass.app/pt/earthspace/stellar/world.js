// The figure: one scene per idea, spread along +x. A cut through the Sun with four protons fusing beside it; light
// spreading through squares at one, two and three distances; the Sun's life on a timeline; the H-R diagram on graph
// paper; the shells of a massive star with three helium nuclei fusing into carbon.
// Colour code: red for what the page is about (the core, fusing nuclei, the star on its timeline, the probe star, the
// carbon made), blue for energy and light (photons, sunlight, energy released).
import * as THREE from 'three';
import { graphBoard, dot } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { V, TAU, mark, mover, ends, ring, tube, guide, path, prng } from '../es.js';
import * as M from './model.js';

export const ST = { core: 0, flux: 30, life: 58, hr: 86, nucleo: 114 };
const rand = prng(11);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const ball = new THREE.SphereGeometry(1, 24, 16);
  let fuseNow = 0;

  // ---------- 1.1 the Sun cut open, and four protons fusing ----------
  {
    const x0 = ST.core, R = 4, rc = R * M.SUN.coreR, rr = R * M.SUN.radR;
    const cz = asm('convect', root, { title: "Zona convectiva", sub: "o gás quente sobe, esfria na superfície e afunda de novo" });
    part(cz, ring(rr, R, 0.6), { pal: 'base', tone: 'mid', pos: [x0, 0, 0], name: "Zona convectiva", ex: [0, 0, -0.6] });
    const rz = asm('radiate', root, { title: "Zona radiativa", sub: "energia levada para fora pela luz, absorvida e reemitida" });
    part(rz, ring(rc, rr, 0.66), { pal: 'paper', tone: 'mid', pos: [x0, 0, 0], name: "Zona radiativa", ex: [0, 0, 0.2] });
    const co = asm('core', root, { title: "O núcleo", sub: `${M.SUN.core} milhões de K: hidrogênio se fundindo em hélio` });
    part(co, ring(0, rc, 0.74), { pal: 'red', tone: 'mid', pos: [x0, 0, 0], name: "Núcleo", ex: [0, 0, 1] });
    // convection cells: a ring of loops, a parcel riding each
    const cells = [...Array(M.CORE.cells)].map((_, i) => {
      const a = TAU * i / M.CORE.cells, cr = (R - rr) / 2 - 0.08, cx = x0 + (rr + R) / 2 * Math.cos(a), cy = (rr + R) / 2 * Math.sin(a);
      const pts = [...Array(24)].map((_, k) => V(cx + cr * Math.cos(TAU * k / 24), cy + cr * Math.sin(TAU * k / 24), 0.33));
      tube(cz, pts, { r: 0.025, pal: 'dark', tone: 'lo', name: "Célula de convecção", closed: true });
      return { m: mover(cz, ball, { pal: 'dark', tone: 'hi', name: "Gás subindo" }), cx, cy, cr, s: i % 2 ? 1 : -1, ph: i / M.CORE.cells };
    });
    // a photon's random walk from the core to the top of the radiative zone, then carried up and out
    const ph = asm('photon', root, { title: "O caminho de um fóton para fora", sub: "absorvido e reemitido incontáveis vezes pelo caminho" });
    const walk = [V(x0, 0, 0.4)];
    while (walk.at(-1).distanceTo(V(x0, 0, 0.4)) < rr - 0.2) {
      const p = walk.at(-1), a = TAU * rand(), out = V(p.x - x0, p.y, 0).normalize().multiplyScalar(0.12);
      walk.push(V(p.x + 0.42 * Math.cos(a) + out.x, p.y + 0.42 * Math.sin(a) + out.y, 0.4));
    }
    const last = walk.at(-1), dir = V(last.x - x0, last.y, 0).normalize();
    walk.push(last.clone().addScaledVector(dir, R - rr + 0.3), last.clone().addScaledVector(dir, R - rr + 3));
    const wp = path(walk), pm = mover(ph, ball, { pal: 'blue', tone: 'hi', name: "Fóton" });
    tube(ph, walk.slice(0, -2), { r: 0.012, pal: 'blue', tone: 'lo', name: "Caminhada aleatória" });
    ups.push(s => {
      const u = M.frac(s.c / M.CORE.run);
      cells.forEach(C => { const a = TAU * (C.s * u * 2 + C.ph); C.m.position.set(C.cx + C.cr * Math.cos(a), C.cy + C.cr * Math.sin(a), 0.38); C.m.scale.setScalar(0.11); });
      wp.at(u, pm.position); pm.scale.setScalar(0.13 * ends(u, 0.04));
    });
    // fusion inset: four protons → one helium nucleus + energy
    const fx = x0 + 9.5, fu = asm('fuse', root, { title: "Hidrogênio se fundindo em hélio", sub: `4 ¹H → ⁴He: ${M.DM_FRAC.toLocaleString('en-US', { style: 'percent', maximumFractionDigits: 2 })} da massa vira energia` });
    const corners = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b]) => V(fx + 2 * a, 2 * b, 0));
    const pr = corners.map(() => mover(fu, ball, { pal: 'red', tone: 'hi', name: "Próton (núcleo de hidrogênio)" }));
    const he = new THREE.Group(); fu.add(he);
    [[0.22, 0.22, 'red'], [-0.22, -0.22, 'red'], [-0.22, 0.22, 'dark'], [0.22, -0.22, 'dark']].forEach(([a, b, pal]) =>
      part(he, ball, { pal, tone: 'hi', pos: [a, b, (a * b > 0 ? 0.1 : -0.1)], name: pal === 'red' ? "Próton" : "Nêutron" }).scale.setScalar(0.3));
    he.userData.home = null;
    const en = [0, 1, 2, 3, 4, 5].map(() => arrow(fu, 'blue', { name: "Energia liberada" }));
    ups.push(s => {
      const u = fuseNow = M.fuseU(s.c), a = M.smooth(u / 0.45), b = M.smooth((u - 0.55) / 0.4);
      pr.forEach((m, i) => { m.visible = u < 0.5; m.position.copy(corners[i]).lerp(V(fx, 0, 0), a * 0.85); m.scale.setScalar(0.3 * ends(u, 0.06)); });
      he.visible = u >= 0.5; he.position.set(fx + 1.4 * b, -1.2 * b, 0); he.scale.setScalar(Math.min(1, (u - 0.5) / 0.05) * ends(u, 0.06));
      en.forEach((A, i) => { const t = TAU * (i + 0.5) / 6, d = V(Math.cos(t), Math.sin(t), 0); setArrow(A, V(fx, 0, 0).addScaledVector(d, 0.5 + 0.6 * b), d.multiplyScalar(0.3 + 1.2 * b), u > 0.5 ? ends(u, 0.06) : 0); });
    });
    labels.push(mark('core', () => V(x0, -0.35, 0.5), 'board'), mark("zona radiativa", () => V(x0 - 0.2, -2.2, 0.4), 'tick'),
      mark("zona convectiva", () => V(x0 - 3.1, -3.5, 0.4), 'tick'), mark('photosphere', () => V(x0 + 2.4, 3.8, 0.4), 'tick'),
      mark("4 prótons", () => V(fx, 2.7, 0), 'tick'), mark("<sup>4</sup>He", () => V(fx + 1.4, -2.1, 0), 'mark'),
      { cls: 'vec blue', html: '', at: () => V(fx + 2.3, 1.2, 0), text: () => (fuseNow > 0.55 ? `${M.E_MEV.toFixed(1)} MeV` : '') });
  }

  // ---------- 1.2 the inverse-square law: the same light through squares 1, 2 and 3 distances out ----------
  {
    const x0 = ST.flux, sx = x0 - 7, d = 3.2;
    const sun = asm('sunball', root, { title: "O Sol", sub: `${(M.SUN.L / 1e26).toFixed(2)} × 10²⁶ W, enviados em todas as direções` });
    part(sun, ball, { pal: 'paper', tone: 'mid', pos: [sx, 0, 0], name: "Sol" }).scale.setScalar(0.8);
    const sq = asm('squares', root, { title: "Quadrados a 1, 2 e 3 distâncias", sub: "a mesma luz espalhada por 1, 4 e 9 quadrados" });
    const side = k => 0.9 * k;
    [1, 2, 3].forEach(k => {
      const x = sx + d * k, s = side(k);
      part(sq, box(0.05, s, s, 0.01), { pal: 'blue', tone: 'mid', pos: [x, 0, 0], name: `Quadrado à distância ${k}`, mat: shadeMat('blue', { opacity: 0.22 }), ex: [0, 0, 0] });
      // the grid of unit squares on each
      for (let i = 1; i < k; i++) {
        part(sq, box(0.06, s, 0.02, 0.005), { pal: 'blue', tone: 'lo', pos: [x, 0, -s / 2 + i * s / k], name: "Linha da grade" });
        part(sq, box(0.06, 0.02, s, 0.005), { pal: 'blue', tone: 'lo', pos: [x, -s / 2 + i * s / k, 0], name: "Linha da grade" });
      }
      labels.push(mark(`${k}<i>d</i>`, () => V(x, -s / 2 - 0.55, 0), 'tick'), mark(`${k * k} square${k > 1 ? 's' : ''}`, () => V(x, s / 2 + 0.45, 0), 'tick'));
    });
    const far = side(3) / 2;
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => guide(sq).set(V(sx, 0, 0), V(sx + 3 * d, a * far, b * far)));
    // packets of light, one ray through the middle of each of the nine far cells
    const lt = asm('light', root, { title: "Luz saindo do Sol", sub: "cada pacote mantém sua energia; eles apenas se afastam uns dos outros" });
    const rays = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) rays.push(V(3 * d, (i - 1) * side(3) / 3, (j - 1) * side(3) / 3));
    const pk = rays.map((r, i) => ({ r, ph: (i * 0.37) % 1, m: mover(lt, ball, { pal: 'blue', tone: 'hi', name: "Luz" }) }));
    ups.push(s => { const u0 = s.c / M.FLUX.run; pk.forEach(P => { const u = M.frac(u0 + P.ph); P.m.position.set(sx, 0, 0).addScaledVector(P.r, u * 1.05); P.m.scale.setScalar(0.09 * ends(u, 0.06)); }); });
    labels.push(mark("Sol", () => V(sx, 1.3, 0), 'board'), mark("energia por m² ∝ 1/<i>d</i>²", () => V(x0 - 4, 2.6, 0), 'board'));
  }

  // ---------- 1.3 the Sun's life on a timeline ----------
  {
    const x0 = ST.life, X = t => x0 - 6 + 12 * t / M.LIFE.span, ty = -3;
    const tl = asm('timeline', root, { title: "A vida do Sol", sub: "cerca de 10 bilhões de anos na sequência principal" });
    part(tl, cyl(0.05, 12.2, 12).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'hi', pos: [x0, ty, 0], name: "Tempo, bilhões de anos" });
    const pals = { proto: 'base', main: 'paper', giant: 'red', dwarf: 'dark' };
    M.STAGES.forEach(S => part(asm(S.key, root, { title: S.name.split(':')[0][0].toUpperCase() + S.name.split(':')[0].slice(1), sub: S.name.split(': ')[1] ?? "uma nuvem de gás colapsando até que o núcleo esteja quente o bastante para fundir" }),
      box(Math.max(X(S.t1) - X(S.t0) - 0.04, 0.06), 0.35, 0.6), { pal: pals[S.key], tone: 'mid', pos: [(X(S.t0) + X(S.t1)) / 2, ty + 0.4, 0], name: S.name.split(':')[0] }));
    for (let t = 0; t <= 12; t += 2) labels.push(mark(`${t}`, () => V(X(t), ty - 0.45, 0), 'tick'));
    labels.push(mark("bilhões de anos", () => V(x0 - 4.5, ty - 1.0, 0), 'axis'));
    const now = asm('today', root, { title: "Hoje", sub: `${M.SUN.age} bilhões de anos desde o início` });
    part(now, box(0.05, 1.2, 0.05), { pal: 'ink', tone: 'hi', pos: [X(M.SUN.age), ty + 0.6, 0], name: "Hoje" });
    labels.push(mark('today', () => V(X(M.SUN.age), ty + 1.45, 0), 'tick'));
    const star = asm('star', root, { title: "O Sol, esquema", sub: "seu tamanho ao longo da vida (uma gigante vermelha é muito maior do que o desenhado)" });
    const sunM = mover(star, ball, { pal: 'paper', tone: 'mid', name: "Sol" }), giant = mover(star, ball, { pal: 'red', tone: 'hi', name: "Gigante vermelha", mat: shadeMat('red', { opacity: 0.75 }) });
    const dwarf = mover(star, ball, { pal: 'ink', tone: 'hi', name: "Anã branca" }), neb = mover(star, new THREE.TorusGeometry(1, 0.06, 8, 64), { pal: 'blue', tone: 'mid', name: "Nebulosa planetária" });
    const pin = mover(star, new THREE.ConeGeometry(0.22, 0.45, 20).rotateZ(Math.PI), { pal: 'red', tone: 'hi', name: "Agora" });
    ups.push(s => {
      const u = M.frac(s.c / M.LIFE.run), t = M.lifeT(s.c), r = M.lifeR(t), f = ends(u, 0.03), c = V(x0, 1.6, 0);
      [sunM, giant, dwarf].forEach(m => m.position.copy(c));
      sunM.visible = t < 10.02; sunM.scale.setScalar(r * f);
      giant.visible = t >= 10 && t < 11.25; giant.scale.setScalar(r * f);
      dwarf.visible = t >= 11; dwarf.scale.setScalar(Math.min(r, 0.25) * f);
      neb.visible = t >= 11; neb.position.copy(c); const k = M.smooth((t - 11) / 1.2); neb.scale.setScalar((0.6 + 2.6 * k) * f);
      pin.position.set(X(t), ty + 1.0, 0); pin.scale.setScalar(f);
    });
  }

  // ---------- 1.4 the H-R diagram ----------
  {
    const x0 = ST.hr, ux = 8.4, uy = 0.62, H = M.HR;
    const B = graphBoard(root, { at: [x0 - 5, -3.1 - H.lLo * uy, 0], x: [0, M.hrX(H.tCool)], y: [H.lLo, H.lHi], unit: [ux, uy], grid: [0.1, 1], axes: false });
    const P = (T, L, lift = 0.05) => B.P(M.hrX(T), Math.log10(L), lift);
    const ms = asm('mainseq', root, { title: "A sequência principal", sub: "estrelas fundindo hidrogênio em seus núcleos, organizadas por massa" });
    const pts = []; for (let k = 0; k <= 60; k++) { const m = 0.25 * (20 / 0.25) ** (k / 60); pts.push(P(M.msT(m), M.lum(m), 0.04)); }
    tube(ms, pts, { r: 0.09, pal: 'dark', tone: 'mid', name: "Sequência principal" });
    const st = asm('stars', root, { title: "Estrelas reais", sub: "temperatura e luminosidade, arredondadas de catálogos" });
    M.STARS.forEach(S => { const d = dot(st, { r: 0.13, pal: S.kind === 'main' ? 'ink' : 'dark', name: S.name }); d.position.copy(P(S.T, S.L, 0.08)); labels.push(mark(S.name, () => P(S.T, S.L).add(V(0.15, 0.32, 0)), 'tick')); });
    const pr = asm('probe', root, { title: "Uma estrela da sequência principal", sub: "mais massiva: mais quente, muito mais brilhante, de vida muito mais curta" });
    const pm = mover(pr, ball, { pal: 'red', tone: 'hi', name: "Estrela da massa indicada" });
    ups.push(s => { const m = M.hrM(s.c); pm.position.copy(P(M.msT(m), M.lum(m), 0.15)); pm.scale.setScalar(0.12 + 0.05 * Math.log10(m / H.mLo) * 2); });
    labels.push(...[40000, 20000, 10000, 5000, 2500].map(T => mark(T.toLocaleString('en-US'), () => P(T, 10 ** H.lLo).add(V(0, -0.35, 0)), 'tick')),
      ...[-4, -2, 0, 2, 4, 6].map(l => mark(l === 0 ? '1' : `10<sup>${l < 0 ? '−' : ''}${Math.abs(l)}</sup>`, () => P(H.tHot, 10 ** l).add(V(-0.45, 0, 0)), 'tick')),
      mark("temperatura da superfície (K): quente ← → fria", () => P(12000, 10 ** H.lLo).add(V(0, -0.95, 0)), 'axis'),
      mark("luminosidade (Sóis)", () => P(H.tHot, 10 ** H.lHi).add(V(0.4, 0.45, 0)), 'axis'),
      mark("sequência principal", () => P(14000, 400).add(V(-0.4, 0.2, 0)), 'board'), mark('supergiants', () => P(6000, 3e5), 'board'), mark("anãs brancas", () => P(15000, 1e-3), 'board'));
  }

  // ---------- 1.5 a massive star's shells, and three helium nuclei making carbon ----------
  {
    const x0 = ST.nucleo;
    M.SHELLS.forEach((S, i) => {
      const g = asm(S.key, root, { title: `camada de ${S.name[0].toUpperCase() + S.name.slice(1)}`, sub: `fundindo ${S.fuses}` });
      const inner = M.SHELLS[i + 1]?.r ?? 0;
      part(g, ring(inner, S.r, 0.5 + 0.08 * i), { pal: S.key === 'sFe' ? 'red' : i % 2 ? 'base' : 'paper', tone: 'mid', pos: [x0, 0, 0], name: `camada de ${S.name}`, ex: [0, 0, 0.3 * i] });
      labels.push(mark(S.el, () => V(x0 + (S.r + inner) / 2 * Math.cos(1.0), (S.r + inner) / 2 * Math.sin(1.0), 0.6 + 0.08 * i), S.key === 'sFe' ? 'board' : 'tick'));
    });
    const ax = x0 + 9.5, al = asm('alpha', root, { title: "O processo triplo-alfa", sub: `3 ⁴He → ¹²C: ${M.E3_MEV.toFixed(2)} MeV liberados` });
    const starts = [0, 1, 2].map(i => V(ax + 2.2 * Math.cos(TAU * i / 3 + Math.PI / 2), 2.2 * Math.sin(TAU * i / 3 + Math.PI / 2), 0));
    const hs = starts.map(() => mover(al, ball, { pal: 'dark', tone: 'hi', name: "Núcleo de hélio-4" }));
    const cn = mover(al, ball, { pal: 'red', tone: 'hi', name: "Núcleo de carbono-12" });
    const ea = [0, 1, 2].map(() => arrow(al, 'blue', { name: "Energia liberada" }));
    ups.push(s => {
      const u = M.alphaU(s.c), a = M.smooth(u / 0.45), b = M.smooth((u - 0.55) / 0.35);
      hs.forEach((m, i) => { m.visible = u < 0.5; m.position.copy(starts[i]).lerp(V(ax, 0, 0), 0.82 * a); m.scale.setScalar(0.38 * ends(u, 0.06)); });
      cn.visible = u >= 0.5; cn.position.set(ax, 0, 0); cn.scale.setScalar(0.6 * Math.min(1, (u - 0.5) / 0.05) * ends(u, 0.06));
      ea.forEach((A, i) => { const t = TAU * i / 3 - Math.PI / 2, d = V(Math.cos(t), Math.sin(t), 0); setArrow(A, V(ax, 0, 0).addScaledVector(d, 0.7), d.multiplyScalar(0.3 + 1.3 * b), u > 0.55 ? ends(u, 0.06) : 0); });
    });
    labels.push(mark("<sup>4</sup>He", () => starts[0].clone().add(V(0, 0.6, 0)), 'tick'), mark("<sup>12</sup>C", () => V(ax + 0.9, 0.7, 0), 'mark'),
      mark("uma estrela massiva perto do fim (fora de escala)", () => V(x0, -4.8, 0), 'board'));
  }

  return { labels, update(s) { ups.forEach(f => f(s)); } };
}
