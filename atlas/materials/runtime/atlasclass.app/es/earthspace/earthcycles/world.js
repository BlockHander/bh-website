// The figure: one scene per idea, spread along +x. Water's density against temperature beside an ice cube floating;
// a crack in rock prised wider by freezing water; a stream dropping its load in a lake, largest grains first; the
// reservoirs of the water cycle with water moving between them; and the ice–albedo feedback loop.
// Colour code: red for what the page is about (the density peak, the ice in the crack, the gravel, the flow being
// followed, the dark ocean's absorbed energy), blue for water.
import * as THREE from 'three';
import { graphBoard, curve, dot, rod, setRod } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { V, TAU, mark, mover, ends, slab, tube, path, prng } from '../es.js';
import * as M from './model.js';

export const ST = { water: 0, frost: 28, stream: 56, cycle: 84, feedback: 112 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const ball = new THREE.SphereGeometry(1, 20, 14);
  let frostNow = 0;

  // ---------- 6.1 water's density peaks at 4 °C; ice floats ----------
  {
    const x0 = ST.water, base = 0.9980;
    const B = graphBoard(root, { at: [x0 - 6.5, -2.8 - (base - base) * 0, 0], x: [0, 20], y: [0, 2.2], unit: [0.38, 2.5], grid: [2, 0.25], axes: false });
    const y = rho => (rho - base) * 1000;   // the board's y: (ρ − 0.998) × 1000
    const cv = asm('density', root, { title: "Densidad del agua líquida", sub: "más densa a 4 °C, más ligera tanto más fría como más cálida" });
    curve(B, cv, T => y(M.rhoAt(T)), 0, 20, { pal: 'blue', r: 0.045, name: "Densidad" });
    const pk = asm('peak', root, { title: "4 °C", sub: "el agua más densa se hunde hasta el fondo de un lago en invierno" });
    dot(pk, { r: 0.13, pal: 'red', name: "Densidad máxima" }).position.copy(B.P(4, y(M.rhoAt(4)), 0.08));
    const pm = mover(cv, ball, { pal: 'ink', tone: 'hi', name: "Ahora" });
    ups.push(s => { const T = M.waterT(s.c); pm.position.copy(B.P(T, y(M.rhoAt(T)), 0.12)); pm.scale.setScalar(0.11); });
    labels.push(...[0, 4, 10, 20].map(T => mark(`${T}`, () => B.P(T, 0).add(V(0, -0.35, 0)), 'tick')), ...[0.998, 0.999, 1.0].map(r => mark(r.toFixed(3), () => B.P(0, y(r)).add(V(-0.55, 0, 0)), 'tick')),
      mark("temperatura (°C)", () => B.P(10, 0).add(V(0, -0.85, 0)), 'axis'), mark("densidad (g/cm³)", () => B.P(0, 2.2).add(V(1.0, 0.4, 0)), 'axis'), mark("4 °C", () => B.P(4, y(M.rhoAt(4))).add(V(0, 0.45, 0)), 'tick'));
    // a glass of water with an ice cube floating, about 92% below the surface
    const gx = x0 + 4.6, gl = asm('glass', root, { title: "El hielo flota", sub: `el hielo es cerca de ${Math.round(100 * M.EXPAND)}% menos denso que el agua` });
    part(gl, cyl(1.3, 3.6, 40), { pal: 'blue', tone: 'lo', pos: [gx, -1.0, 0], name: "Agua", mat: shadeMat('blue', { opacity: 0.35 }) });
    const ice = asm('ice', root, { title: "Un cubo de hielo", sub: `${Math.round(100 * M.SUNK_FRESH)}% bajo la superficie` });
    const s = 1.2; part(ice, box(s, s, s), { pal: 'paper', tone: 'hi', pos: [gx, -1.0 + 1.8 - s * M.SUNK_FRESH + s / 2, 0], name: "Hielo", mat: shadeMat('paper', { opacity: 0.85 }) });
    labels.push(mark("línea de flotación", () => V(gx + 1.9, 0.8, 0), 'tick'));
  }

  // ---------- 6.2 frost wedging ----------
  {
    const x0 = ST.frost, H = 4, D = 2.6;
    const rk = asm('rock', root, { title: "Un bloque de roca", sub: "partido a lo largo de una grieta, un poco más con cada congelación" });
    const L = mover(rk, slab([[-3, -H / 2], [0, -H / 2], [0, H / 2], [-3, H / 2]], D), { pal: 'dark', tone: 'mid', name: "Roca" });
    const Rr = mover(rk, slab([[0, -H / 2], [3, -H / 2], [3, H / 2], [0, H / 2]], D), { pal: 'dark', tone: 'mid', name: "Roca" });
    const wq = asm('wedge', root, { title: "Agua en la grieta", sub: "el líquido se filtra, se congela, se expande y se descongela" });
    const wat = mover(wq, box(1, 1, D - 0.1, 0.01), { pal: 'blue', tone: 'mid', name: "Agua" });
    const ic = asm('icewedge', root, { title: "Cuña de hielo", sub: `el agua se expande cerca de ${Math.round(100 * M.EXPAND)}% al congelarse` });
    const icem = mover(ic, box(1, 1, D - 0.1, 0.01), { pal: 'red', tone: 'hi', name: "Hielo" });
    const pa = [arrow(ic, 'red', { name: "Empuje" }), arrow(ic, 'red', { name: "Empuje" })];
    ups.push(st => {
      const u = frostNow = M.frostU(st.c), w = M.widthAt(u), q = M.frac(u * M.FROST.cycles), f = ends(u, 0.04);
      const depth = 2.6 * M.smooth(q / 0.4);
      L.position.set(x0 - w / 2, 0, 0); Rr.position.set(x0 + w / 2, 0, 0);
      const liquid = q < 0.4 || q >= 0.7, h = q < 0.4 ? depth : 2.6;
      wat.visible = liquid && h > 0.02; wat.scale.set(w * 0.95, h, 1); wat.position.set(x0, H / 2 - h / 2, 0);
      icem.visible = !liquid; icem.scale.set(w * 0.98, 2.6, 1); icem.position.set(x0, H / 2 - 1.3, 0);
      const push = !liquid ? 1 : 0; setArrow(pa[0], V(x0 - w / 2 - 0.1, 0.7, D / 2 + 0.2), V(-1.2, 0, 0), push * f); setArrow(pa[1], V(x0 + w / 2 + 0.1, 0.7, D / 2 + 0.2), V(1.2, 0, 0), push * f);
    });
    labels.push({ cls: 'board', html: '', at: () => V(x0, H / 2 + 0.8, 0), text: () => M.phaseOf(frostNow) });
  }

  // ---------- 6.3 a stream dropping its load: gravel first, clay last ----------
  {
    const x0 = ST.stream, D = 3, r = prng(17);
    const ch = asm('channel', root, { title: "Un arroyo empinado", sub: "agua rápida: puede transportar granos de todos los tamaños" });
    part(ch, slab([[-7, 2.4], [-2.5, 0.2], [-2.5, -0.4], [-7, 1.8]], D), { pal: 'base', tone: 'mid', pos: [x0, 0, 0], name: "Lecho del arroyo" });
    tube(ch, [V(x0 - 7, 2.55, 0), V(x0 - 2.5, 0.35, 0)], { r: 0.06, pal: 'blue', tone: 'mid', name: "Agua que fluye" });
    const lk = asm('lake', root, { title: "Un lago", sub: "agua quieta: los granos se asientan" });
    part(lk, box(9, 0.04, D, 0.01), { pal: 'blue', tone: 'lo', pos: [x0 + 2, 0.33, 0], name: "Superficie del lago", mat: shadeMat('blue', { opacity: 0.35 }) });
    part(lk, slab([[-2.5, -0.4], [6.5, -0.9], [6.5, -1.2], [-2.5, -1.2]], D), { pal: 'base', tone: 'mid', pos: [x0, 0, 0], name: "Fondo del lago" });
    const sz = { gravel: 0.16, sand: 0.1, silt: 0.065, clay: 0.04 }, pal = { gravel: 'red', sand: 'dark', silt: 'base', clay: 'paper' };
    const gs = [];
    for (const g of Object.keys(sz)) {
      const grp = asm(g, root, { title: g[0].toUpperCase() + g.slice(1), sub: `${M.GRAINS.find(x => x[0] === g)[1]} mm: se asienta ${g === 'gravel' ? 'first' : g === 'clay' ? "al final, lejos" : 'between'}` });
      for (let i = 0; i < M.STREAM.n / 4 + 2; i++) {
        const z = -1.2 + 2.4 * r(), xs = x0 - 2.5 + 9 * M.SETTLE[g] + 0.6 * (r() - 0.5);
        const p = path([V(x0 - 7, 2.55, z), V(x0 - 2.5, 0.35, z), V(xs, 0.2, z), V(xs, -0.4 - 0.5 * M.SETTLE[g] + 0.15 * r(), z)]);
        gs.push({ p, ph: r(), m: mover(grp, g === 'gravel' ? new THREE.DodecahedronGeometry(1) : ball, { pal: pal[g], tone: g === 'gravel' ? 'hi' : 'mid', name: g }), s: sz[g] });
        part(grp, ball, { pal: pal[g], tone: 'mid', pos: [xs + 0.3 * (r() - 0.5), -0.9 - 0.45 * M.SETTLE[g] + 0.08, z], name: `depósito de ${g}` }).scale.setScalar(sz[g]);
      }
    }
    ups.push(s => { const u0 = s.c / M.STREAM.run; gs.forEach(G => { const u = M.frac(u0 + G.ph); G.p.at(u, G.m.position); G.m.scale.setScalar(G.s * ends(u, 0.05)); }); });
    labels.push(mark('stream', () => V(x0 - 5.2, 2.6, 0), 'board'), mark('lake', () => V(x0 + 2, 0.9, 0), 'board'),
      ...Object.keys(sz).map(g => mark(g, () => V(x0 - 2.5 + 9 * M.SETTLE[g], -1.6, D / 2), 'tick')));
  }

  // ---------- 6.4 the water cycle: reservoirs to scale by volume (cube roots), flows between them ----------
  {
    const x0 = ST.cycle, cube = km3 => Math.cbrt(km3) / Math.cbrt(M.STORES[0].km3) * 3.2;
    const pos = { oceans: [x0 + 3, -1.2], icecaps: [x0 - 5.2, 1.6], ground: [x0 - 2.4, -2.6], lakes: [x0 - 2.0, 0.2], soilw: [x0 - 4.0, -0.4], air: [x0 - 0.2, 3.4], rivers: [x0 - 0.4, -0.4] };
    M.STORES.forEach(S => {
      const g = asm(S.key, root, { title: S.name, sub: `${S.km3.toLocaleString('en-US')} km³: ${(100 * M.share(S.km3)).toPrecision(S.km3 > 1e7 ? 3 : 2)}% del agua de la Tierra` });
      const e = Math.max(cube(S.km3), 0.12), [x, y] = pos[S.key];
      part(g, box(e, e, e, 0.02), { pal: S.key === 'oceans' ? 'blue' : S.key === 'icecaps' ? 'paper' : S.key === 'air' ? 'board' : 'base', tone: 'mid', pos: [x, y, 0], name: S.name, ex: [0, 0, 1] });
      labels.push(mark(S.name.toLowerCase(), () => V(x, y - e / 2 - 0.35, e / 2), 'tick'));
    });
    const fl = asm('flows', root, { title: "Flujos de agua", sub: "evaporación, lluvia y nieve, escorrentía" });
    const loop = [V(x0 + 3, 0.6, 0), V(x0 + 1.5, 3.2, 0), V(x0 - 2.5, 3.6, 0), V(x0 - 4.6, 2.6, 0), V(x0 - 3.2, 0.4, 0), V(x0 - 0.5, -0.4, 0), V(x0 + 1.4, -0.6, 0), V(x0 + 3, 0.6, 0)];
    tube(fl, loop.map(p => p.clone().setZ(0.9)), { r: 0.03, pal: 'blue', tone: 'lo', name: "Trayectoria del agua" });
    const lp = path(loop), drops = [...Array(10)].map((_, i) => ({ ph: i / 10, m: mover(fl, ball, { pal: 'red', tone: 'hi', name: "Agua" }) }));
    ups.push(s => drops.forEach(d => { lp.at(M.frac(s.c / M.CYCLE.run + d.ph), d.m.position); d.m.position.z = 0.95; d.m.scale.setScalar(0.12); }));
    labels.push(mark('evaporation', () => V(x0 + 3, 2.6, 0.9), 'mark'), mark("lluvia y nieve", () => V(x0 - 4.6, 3.6, 0.9), 'mark'), mark('runoff', () => V(x0 + 1.4, -1.2, 0.9), 'mark'));
  }

  // ---------- 6.5 the ice–albedo feedback ----------
  {
    const x0 = ST.feedback, W = 8, D = 4;
    const oc = asm('ocean5', root, { title: "Océano abierto", sub: `refleja solo cerca de ${Math.round(100 * M.ALBEDO.ocean)}% de la luz solar` });
    part(oc, box(W, 0.3, D), { pal: 'blue', tone: 'mid', pos: [x0 - 2, -0.15, 0], name: "Océano" });
    const ic = asm('seaice', root, { title: "Hielo marino", sub: `refleja cerca de ${Math.round(100 * M.ALBEDO.ice)}% de la luz solar` });
    const sheet = mover(ic, box(1, 0.2, D - 0.05), { pal: 'paper', tone: 'mid', name: "Hielo marino" });
    const sun = asm('sunin', root, { title: "Luz solar", sub: `${M.SUN_EX} W/m² que llegan (verano ártico hipotético)` });
    const rays = [...Array(5)].map(() => ({ inA: arrow(sun, 'dark', { name: "Luz solar" }), outA: arrow(sun, 'dark', { name: "Reflejada" }) }));
    const bar = asm('absorbed', root, { title: "Energía absorbida", sub: "más agua abierta: más absorción, más calentamiento, menos hielo" });
    const bm = mover(bar, box(1, 1, 1), { pal: 'red', tone: 'mid', name: "Energía absorbida" });
    part(bar, box(1.6, 0.04, 1.2), { pal: 'ink', tone: 'hi', pos: [x0 + 4.4, -0.3, 0], name: "Base" });
    ups.push(s => {
      const f = M.iceFrac(s.c), w = W * f;
      sheet.scale.set(w, 1, 1); sheet.position.set(x0 - 2 - W / 2 + w / 2, 0.1, 0);
      rays.forEach((R, i) => { const x = x0 - 2 - W / 2 + 0.8 + i * 1.6, onIce = x < x0 - 2 - W / 2 + w, a = onIce ? M.ALBEDO.ice : M.ALBEDO.ocean;
        setArrow(R.inA, V(x - 1.2, 3.4, 0), V(1.1, -3.1, 0)); setArrow(R.outA, V(x + 0.05, 0.4, 0), V(1.1, 3.1, 0).multiplyScalar(Math.max(0.12, a)), a > 0.1 ? 1 : 0.3); });
      const h = M.meanAbs(f) / 100; bm.scale.set(1.0, h, 0.8); bm.position.set(x0 + 4.4, -0.3 + h / 2, 0);
    });
    labels.push(mark('ice', () => V(x0 - 5.6, 0.7, D / 2), 'tick'), mark('ocean', () => V(x0 + 1.4, 0.4, D / 2), 'tick'), mark('absorbed', () => V(x0 + 4.4, -0.8, 0.7), 'tick'),
      mark("más cálido → menos hielo → superficie más oscura → más cálido", () => V(x0, -1.4, D / 2), 'board'));
  }

  return { labels, update(s) { ups.forEach(f => f(s)); } };
}
