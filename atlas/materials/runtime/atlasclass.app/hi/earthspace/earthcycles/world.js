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
    const cv = asm('density', root, { title: "द्रव जल का घनत्व", sub: "4 °C पर सबसे सघन, उससे ठंडा और गर्म दोनों हल्के" });
    curve(B, cv, T => y(M.rhoAt(T)), 0, 20, { pal: 'blue', r: 0.045, name: "घनत्व" });
    const pk = asm('peak', root, { title: "4 °C", sub: "सबसे सघन जल शीत में झील की तली में बैठ जाता है" });
    dot(pk, { r: 0.13, pal: 'red', name: "अधिकतम घनत्व" }).position.copy(B.P(4, y(M.rhoAt(4)), 0.08));
    const pm = mover(cv, ball, { pal: 'ink', tone: 'hi', name: "अभी" });
    ups.push(s => { const T = M.waterT(s.c); pm.position.copy(B.P(T, y(M.rhoAt(T)), 0.12)); pm.scale.setScalar(0.11); });
    labels.push(...[0, 4, 10, 20].map(T => mark(`${T}`, () => B.P(T, 0).add(V(0, -0.35, 0)), 'tick')), ...[0.998, 0.999, 1.0].map(r => mark(r.toFixed(3), () => B.P(0, y(r)).add(V(-0.55, 0, 0)), 'tick')),
      mark("तापमान (°C)", () => B.P(10, 0).add(V(0, -0.85, 0)), 'axis'), mark("घनत्व (g/cm³)", () => B.P(0, 2.2).add(V(1.0, 0.4, 0)), 'axis'), mark("4 °C", () => B.P(4, y(M.rhoAt(4))).add(V(0, 0.45, 0)), 'tick'));
    // a glass of water with an ice cube floating, about 92% below the surface
    const gx = x0 + 4.6, gl = asm('glass', root, { title: "बर्फ़ तैरती है", sub: `बर्फ़ जल से लगभग ${Math.round(100 * M.EXPAND)}% कम सघन है` });
    part(gl, cyl(1.3, 3.6, 40), { pal: 'blue', tone: 'lo', pos: [gx, -1.0, 0], name: "जल", mat: shadeMat('blue', { opacity: 0.35 }) });
    const ice = asm('ice', root, { title: "बर्फ़ का एक टुकड़ा", sub: `उसका ${Math.round(100 * M.SUNK_FRESH)}% सतह के नीचे` });
    const s = 1.2; part(ice, box(s, s, s), { pal: 'paper', tone: 'hi', pos: [gx, -1.0 + 1.8 - s * M.SUNK_FRESH + s / 2, 0], name: "बर्फ़", mat: shadeMat('paper', { opacity: 0.85 }) });
    labels.push(mark("जल-रेखा", () => V(gx + 1.9, 0.8, 0), 'tick'));
  }

  // ---------- 6.2 frost wedging ----------
  {
    const x0 = ST.frost, H = 4, D = 2.6;
    const rk = asm('rock', root, { title: "शैल का एक खंड", sub: "दरार के साथ टूटा, हर बार जमने पर थोड़ा और" });
    const L = mover(rk, slab([[-3, -H / 2], [0, -H / 2], [0, H / 2], [-3, H / 2]], D), { pal: 'dark', tone: 'mid', name: "चट्टान" });
    const Rr = mover(rk, slab([[0, -H / 2], [3, -H / 2], [3, H / 2], [0, H / 2]], D), { pal: 'dark', tone: 'mid', name: "चट्टान" });
    const wq = asm('wedge', root, { title: "दरार में जल", sub: "द्रव रिसता है, जमता है, फैलता है, पिघलता है" });
    const wat = mover(wq, box(1, 1, D - 0.1, 0.01), { pal: 'blue', tone: 'mid', name: "जल" });
    const ic = asm('icewedge', root, { title: "बर्फ़ की कील", sub: `जमते समय जल लगभग ${Math.round(100 * M.EXPAND)}% फैलता है` });
    const icem = mover(ic, box(1, 1, D - 0.1, 0.01), { pal: 'red', tone: 'hi', name: "बर्फ़" });
    const pa = [arrow(ic, 'red', { name: "धक्का" }), arrow(ic, 'red', { name: "धक्का" })];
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
    const ch = asm('channel', root, { title: "एक तीखी ढाल वाली धारा", sub: "तेज़ जल: वह हर आकार के कण ढो सकता है" });
    part(ch, slab([[-7, 2.4], [-2.5, 0.2], [-2.5, -0.4], [-7, 1.8]], D), { pal: 'base', tone: 'mid', pos: [x0, 0, 0], name: "धारा की तली" });
    tube(ch, [V(x0 - 7, 2.55, 0), V(x0 - 2.5, 0.35, 0)], { r: 0.06, pal: 'blue', tone: 'mid', name: "बहता जल" });
    const lk = asm('lake', root, { title: "एक झील", sub: "शांत जल: कण बैठ जाते हैं" });
    part(lk, box(9, 0.04, D, 0.01), { pal: 'blue', tone: 'lo', pos: [x0 + 2, 0.33, 0], name: "झील की सतह", mat: shadeMat('blue', { opacity: 0.35 }) });
    part(lk, slab([[-2.5, -0.4], [6.5, -0.9], [6.5, -1.2], [-2.5, -1.2]], D), { pal: 'base', tone: 'mid', pos: [x0, 0, 0], name: "झील की तली" });
    const sz = { gravel: 0.16, sand: 0.1, silt: 0.065, clay: 0.04 }, pal = { gravel: 'red', sand: 'dark', silt: 'base', clay: 'paper' };
    const gs = [];
    for (const g of Object.keys(sz)) {
      const grp = asm(g, root, { title: g[0].toUpperCase() + g.slice(1), sub: `${M.GRAINS.find(x => x[0] === g)[1]} mm: ${g === 'gravel' ? 'first' : g === 'clay' ? "अंत में, दूर" : 'between'} बैठता है` });
      for (let i = 0; i < M.STREAM.n / 4 + 2; i++) {
        const z = -1.2 + 2.4 * r(), xs = x0 - 2.5 + 9 * M.SETTLE[g] + 0.6 * (r() - 0.5);
        const p = path([V(x0 - 7, 2.55, z), V(x0 - 2.5, 0.35, z), V(xs, 0.2, z), V(xs, -0.4 - 0.5 * M.SETTLE[g] + 0.15 * r(), z)]);
        gs.push({ p, ph: r(), m: mover(grp, g === 'gravel' ? new THREE.DodecahedronGeometry(1) : ball, { pal: pal[g], tone: g === 'gravel' ? 'hi' : 'mid', name: g }), s: sz[g] });
        part(grp, ball, { pal: pal[g], tone: 'mid', pos: [xs + 0.3 * (r() - 0.5), -0.9 - 0.45 * M.SETTLE[g] + 0.08, z], name: `${g} निक्षेप` }).scale.setScalar(sz[g]);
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
      const g = asm(S.key, root, { title: S.name, sub: `${S.km3.toLocaleString('en-US')} km³: पृथ्वी के जल का ${(100 * M.share(S.km3)).toPrecision(S.km3 > 1e7 ? 3 : 2)}%` });
      const e = Math.max(cube(S.km3), 0.12), [x, y] = pos[S.key];
      part(g, box(e, e, e, 0.02), { pal: S.key === 'oceans' ? 'blue' : S.key === 'icecaps' ? 'paper' : S.key === 'air' ? 'board' : 'base', tone: 'mid', pos: [x, y, 0], name: S.name, ex: [0, 0, 1] });
      labels.push(mark(S.name.toLowerCase(), () => V(x, y - e / 2 - 0.35, e / 2), 'tick'));
    });
    const fl = asm('flows', root, { title: "जल के प्रवाह", sub: "वाष्पन, वर्षा और हिम, अपवाह" });
    const loop = [V(x0 + 3, 0.6, 0), V(x0 + 1.5, 3.2, 0), V(x0 - 2.5, 3.6, 0), V(x0 - 4.6, 2.6, 0), V(x0 - 3.2, 0.4, 0), V(x0 - 0.5, -0.4, 0), V(x0 + 1.4, -0.6, 0), V(x0 + 3, 0.6, 0)];
    tube(fl, loop.map(p => p.clone().setZ(0.9)), { r: 0.03, pal: 'blue', tone: 'lo', name: "जल का पथ" });
    const lp = path(loop), drops = [...Array(10)].map((_, i) => ({ ph: i / 10, m: mover(fl, ball, { pal: 'red', tone: 'hi', name: "जल" }) }));
    ups.push(s => drops.forEach(d => { lp.at(M.frac(s.c / M.CYCLE.run + d.ph), d.m.position); d.m.position.z = 0.95; d.m.scale.setScalar(0.12); }));
    labels.push(mark('evaporation', () => V(x0 + 3, 2.6, 0.9), 'mark'), mark("वर्षा और हिम", () => V(x0 - 4.6, 3.6, 0.9), 'mark'), mark('runoff', () => V(x0 + 1.4, -1.2, 0.9), 'mark'));
  }

  // ---------- 6.5 the ice–albedo feedback ----------
  {
    const x0 = ST.feedback, W = 8, D = 4;
    const oc = asm('ocean5', root, { title: "खुला महासागर", sub: `सूर्य-प्रकाश का केवल लगभग ${Math.round(100 * M.ALBEDO.ocean)}% परावर्तित करता है` });
    part(oc, box(W, 0.3, D), { pal: 'blue', tone: 'mid', pos: [x0 - 2, -0.15, 0], name: "महासागर" });
    const ic = asm('seaice', root, { title: "समुद्री बर्फ़", sub: `सूर्य-प्रकाश का लगभग ${Math.round(100 * M.ALBEDO.ice)}% परावर्तित करती है` });
    const sheet = mover(ic, box(1, 0.2, D - 0.05), { pal: 'paper', tone: 'mid', name: "समुद्री बर्फ़" });
    const sun = asm('sunin', root, { title: "सूर्य का प्रकाश", sub: `${M.SUN_EX} W/m² आता हुआ (काल्पनिक आर्कटिक ग्रीष्म)` });
    const rays = [...Array(5)].map(() => ({ inA: arrow(sun, 'dark', { name: "सूर्य का प्रकाश" }), outA: arrow(sun, 'dark', { name: "परावर्तित" }) }));
    const bar = asm('absorbed', root, { title: "अवशोषित ऊर्जा", sub: "अधिक खुला जल: अधिक अवशोषण, अधिक तापन, कम बर्फ़" });
    const bm = mover(bar, box(1, 1, 1), { pal: 'red', tone: 'mid', name: "अवशोषित ऊर्जा" });
    part(bar, box(1.6, 0.04, 1.2), { pal: 'ink', tone: 'hi', pos: [x0 + 4.4, -0.3, 0], name: "क्षारक" });
    ups.push(s => {
      const f = M.iceFrac(s.c), w = W * f;
      sheet.scale.set(w, 1, 1); sheet.position.set(x0 - 2 - W / 2 + w / 2, 0.1, 0);
      rays.forEach((R, i) => { const x = x0 - 2 - W / 2 + 0.8 + i * 1.6, onIce = x < x0 - 2 - W / 2 + w, a = onIce ? M.ALBEDO.ice : M.ALBEDO.ocean;
        setArrow(R.inA, V(x - 1.2, 3.4, 0), V(1.1, -3.1, 0)); setArrow(R.outA, V(x + 0.05, 0.4, 0), V(1.1, 3.1, 0).multiplyScalar(Math.max(0.12, a)), a > 0.1 ? 1 : 0.3); });
      const h = M.meanAbs(f) / 100; bm.scale.set(1.0, h, 0.8); bm.position.set(x0 + 4.4, -0.3 + h / 2, 0);
    });
    labels.push(mark('ice', () => V(x0 - 5.6, 0.7, D / 2), 'tick'), mark('ocean', () => V(x0 + 1.4, 0.4, D / 2), 'tick'), mark('absorbed', () => V(x0 + 4.4, -0.8, 0.7), 'tick'),
      mark("अधिक गर्म → कम बर्फ़ → गहरी सतह → अधिक गर्म", () => V(x0, -1.4, D / 2), 'board'));
  }

  return { labels, update(s) { ups.forEach(f => f(s)); } };
}
