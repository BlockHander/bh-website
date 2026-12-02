// The figure: one scene per topic, spread along +x, the camera flying between them page by page. Cross-sections of
// the ground (a coal seam, an oil trap, a fracked well, a geothermal field) and the machines that turn a resource
// into electricity (a boiler and turbine, a reactor core, a dam, a solar cell, a fuel cell, a wind turbine).
// Colour code: red is what the page is about (the resource being used up, oil and gas moving, the fuel's heat,
// U-235, sunlight, steam, protons, heat lost); blue a second thing (water, electrons, the wind, regrowth, the
// developed countries' bars). Every moving thing runs on its scene's loop (model.js RUN) or a whole fraction of it.
import * as THREE from 'three';
import { part, box, cyl, xAxis, lines, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, putAt } from '../kit.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { stock: 0, use: 28, coal: 56, trap: 84, frack: 114, nuke: 146, bio: 176, solar: 204, hydro: 234, geo: 262, cell: 290, wind: 316, save: 346 };

const TAU = 2 * Math.PI, { smooth, frac } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// a fade at both ends of a run u ∈ [0, 1]
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// a mesh placed every frame (never by the explode springs)
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
const ball = new THREE.SphereGeometry(1, 16, 12);
// a path drawn as a faint tube with n beads riding it: set(j → [u, scale] | null)
function beads(g, pts, n, { pal = 'blue', r = 0.09, name = "Flujo", closed = false, tube = 'dark', tr = 0.03 } = {}) {
  const cv = new THREE.CatmullRomCurve3(pts.map(p => V(...p)), closed, 'centripetal');
  if (tube) part(g, new THREE.TubeGeometry(cv, 96, tr, 8, closed), { pal: tube, tone: 'lo', name });
  const ms = Array.from({ length: n }, () => mover(g, ball, { pal, tone: 'hi', name }));
  return { cv, ms, set: fn => ms.forEach((m, j) => { const v = fn(j); m.visible = !!v && v[1] > 0.01; if (!m.visible) return; m.position.copy(cv.getPointAt(Math.min(Math.max(v[0], 0), 1))); m.scale.setScalar(r * v[1]); }) };
}
// a steam turbine (rotor on a shaft, in a see-through casing) and its generator, axis along x; spin(angle)
function turbine(g, at, name = "Turbina") {
  const rot = new THREE.Group(); rot.position.set(...at); g.add(rot);
  part(rot, xAxis(cyl(0.08, 1.3, 12)), { pal: 'dark', name: "Eje" });
  for (let k = 0; k < 6; k++) for (const dx of [-0.35, 0, 0.35]) { const a = k * TAU / 6; part(rot, box(0.07, 0.7 - Math.abs(dx) * 0.4, 0.18), { pal: 'paper', name: `${name} aspas`, pos: [dx, 0.4 * Math.cos(a), 0.4 * Math.sin(a)], rot: [a, 0, 0] }); }
  part(g, xAxis(cyl(0.62, 1.3, 32)), { pal: 'paper', tone: 'faint', name: `Carcasa de ${name}`, pos: at, mat: shadeMat('paper', { opacity: 0.25 }) });
  part(g, xAxis(cyl(0.5, 0.9, 32)), { pal: 'base', name: "Generador", pos: [at[0] + 1.2, at[1], at[2]] });
  part(g, xAxis(cyl(0.08, 0.5, 12)), { pal: 'dark', name: "Eje", pos: [at[0] + 0.75, at[1], at[2]] });
  return a => { rot.rotation.x = a; };
}
// a horizontal band of rock between bottom(x) and top(x) for x in [a, b], depth d: a cross-section layer
function band(lo, hi, a, b, d, n = 48) {
  const sh = new THREE.Shape();
  for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; i ? sh.lineTo(x, hi(x)) : sh.moveTo(x, hi(x)); }
  for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; sh.lineTo(x, lo(x)); }
  return new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 4 }).translate(0, 0, -d / 2);
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  // each scene's update sees its own clock (its still, under reduced motion)
  const on = (key, f) => ups.push(s => f({ c: M.clk(s, key) }));

  // ---------- 6.1 a coal seam mined out, a woodlot cut as fast as it regrows, sunlight ----------
  {
    const x0 = ST.stock, S = M.STOCK;
    const gr = asm('ground1', root, { title: "El fondo", sub: "roca sobre una veta de carbón" });
    part(gr, box(15, 0.3, 3.2, 0.04), { pal: 'base', tone: 'lo', pos: [x0, -0.15, 0], name: "Suelo" });
    part(gr, box(4.6, 3.4, 3.2, 0.04), { pal: 'paper', tone: 'faint', pos: [x0 - 4.6, -2, 0], name: "Roca", mat: shadeMat('paper', { opacity: 0.35 }) });
    part(gr, cyl(0.3, 3.6, 20), { pal: 'dark', tone: 'lo', pos: [x0 - 2.6, -1.6, 0], name: "Pozo de la mina", mat: shadeMat('dark', { opacity: 0.35 }) });
    const cg = asm('seam', root, { title: "Una veta de carbón", sub: "no renovable: una cantidad fija, formada a lo largo de millones de años" });
    const blk = (k) => V(x0 - 6.1 + (k % 4) * 0.82, -3.3 + Math.floor(k / 4) * 0.7, 0);
    const cube = box(0.7, 0.6, 1.4, 0.05);
    const blocks = Array.from({ length: S.blocks }, (_, k) => mover(cg, cube, { pal: 'ink', tone: 'mid', name: "Carbón" }));
    const mg = asm('mined', root, { title: "Carbón que se extrae", sub: "se usa en décadas, y se acaba para siempre" });
    const lift = mover(mg, cube, { pal: 'red', tone: 'hi', name: "Carbón extraído" });
    const fg = asm('forest', root, { title: "Un bosquete", sub: "renovable si se corta a un ritmo no mayor que el de su rebrote" });
    const trees = Array.from({ length: S.trees }, (_, i) => {
      const t = new THREE.Group(); t.position.set(x0 - 1.7 + i * 0.7, 0, (i % 2 ? 0.5 : -0.5)); fg.add(t);
      part(t, cyl(0.07, 0.9, 10).translate(0, 0.45, 0), { pal: 'dark', name: "Tronco" });
      part(t, new THREE.ConeGeometry(0.38, 1.1, 18).translate(0, 1.35, 0), { pal: i % 2 ? 'blue' : 'paper', tone: 'mid', name: "Copa" });
      return t;
    });
    const sg = asm('sun1', root, { title: "Luz solar", sub: "inagotable: usarla no deja menos para mañana" });
    part(sg, new THREE.SphereGeometry(0.7, 32, 20), { pal: 'paper', tone: 'hi', pos: [x0 + 5.6, 4.2, 0], name: "Sol" });
    part(sg, box(2.2, 0.08, 1.4, 0.02), { pal: 'blue', tone: 'mid', pos: [x0 + 4.4, 0.55, 0], rot: [0, 0, 0.35], name: "Panel solar" });
    part(sg, cyl(0.05, 0.6, 8), { pal: 'dark', pos: [x0 + 4.4, 0.25, 0], name: "Soporte" });
    const rays = [0, 1, 2].map(() => arrow(sg, 'red', { r: 0.03, head: 0.2, headR: 0.08, name: "Luz solar" }));
    labels.push(mark("veta de carbón", () => V(x0 - 4.9, -4.2, 1.6)), mark('woodlot', () => V(x0, 2.6, 0)), mark('sunlight', () => V(x0 + 5.6, 5.2, 0)),
      mark('nonrenewable', () => V(x0 - 4.6, 1.2, 0), 'board'), mark('renewable', () => V(x0 + 1.9, 3.6, 0), 'board'));
    on('stock', s => {
      const u = M.U(s.c, 'stock'), m = S.mined * smooth(0.05, 0.85, u), j = Math.min(Math.floor(m + 1e-9), S.mined), f = m - j, back = smooth(0.9, 1, u);
      blocks.forEach((b, k) => { const gone = k >= S.blocks - j, next = k === S.blocks - j - 1 && j < S.mined; b.position.copy(blk(k)); b.visible = !gone || back > 0.01; b.scale.setScalar(gone ? back : 1); if (next && f > 0.02) b.visible = false; });
      const k = S.blocks - j - 1; lift.visible = j < S.mined && f > 0.02;
      if (lift.visible) { const p = blk(k), sh = V(x0 - 2.6, p.y, 0), top = V(x0 - 2.6, 1.0, 0); const a = smooth(0, 0.3, f), b = smooth(0.3, 0.9, f); lift.position.copy(p).lerp(sh, a).lerp(top, b); lift.scale.setScalar(1 - smooth(0.85, 1, f)); }
      trees.forEach((t, i) => { const v = M.treePhase(i, s.c); t.rotation.z = -M.treeFall(v) * Math.PI / 2; t.scale.setScalar(Math.max(M.treeSize(v), 0.001)); });
      rays.forEach((r, i) => { const w = frac(u * 4 + i / 3); setArrow(r, V(x0 + 5.3 - i * 0.25, 3.6 - i * 0.1, 0.3 - i * 0.3), V(-0.9 + i * 0.05, -2.4, 0).multiplyScalar(0.4 + 0.6 * ends(w, 0.3))); });
    });
  }

  // ---------- 6.2 energy use per person, 2000 and 2025; the world's mix in 2023 ----------
  {
    const x0 = ST.use;
    const B = graphBoard(root, { at: [x0 - 6.4, -3.6, 0], x: [0, 8], y: [0, 350], unit: [0.95, 0.019], grid: [0, 50], ticks: [10, 50], axes: true });
    const dg = asm('developed', root, { title: "Países desarrollados", sub: "Estados Unidos, Alemania: alto consumo por persona, en descenso" });
    const ng = asm('developing', root, { title: "Países en desarrollo", sub: "China, India: menor consumo por persona, en rápido aumento" });
    const bd = new THREE.BoxGeometry(1, 1, 1), bars = M.PERCAP.map(p => mover(p.dev ? dg : ng, bd, { pal: p.dev ? 'blue' : 'red', tone: 'mid', name: p.name }));
    const wg = asm('worldavg', root, { title: "Promedio mundial", sub: `${M.WORLD_GJ} GJ por persona (2023)` });
    const wl = []; for (let x = 0; x < 8; x += 0.4) wl.push(...B.P(x, M.WORLD_GJ, 0.02).toArray(), ...B.P(x + 0.2, M.WORLD_GJ, 0.02).toArray());
    lines(wg, wl, COLOR.axis);
    part(wg, xAxis(cyl(0.015, 8 * 0.95, 6)), { pal: 'dark', tone: 'faint', pos: B.P(4, M.WORLD_GJ, 0.02).toArray(), name: "Promedio mundial" });
    const mx = asm('mix', root, { title: "La energía del mundo, 2023", sub: `${M.MIX_TOTAL} EJ: cerca de ${Math.round(100 * M.FOSSIL_SHARE)}% de combustibles fósiles` });
    let y = -3.6; const H = 7.2 / M.MIX_TOTAL, cy = [];
    M.MIX.forEach((m, i) => {
      const h = m.ej * H; cy.push(y + h / 2);
      part(mx, box(1.3, h - 0.04, 1.3, 0.03), { pal: m.fossil ? ['ink', 'dark', 'base'][i] : 'paper', tone: m.fossil ? 'mid' : 'lo', pos: [x0 + 3.4, y + h / 2, 0], name: m.name });
      y += h;
    });
    // labels to the right of the column, pushed apart where slabs are thin, each with a leader to its slab
    const ly = []; cy.forEach((c, i) => ly.push(i ? Math.max(c, ly[i - 1] + 0.5) : c));
    const short = { renew: "Otras renovables", hydro: "Hidroeléctrica" }, lead = [];
    M.MIX.forEach((m, i) => {
      const txt = `${short[m.key] || m.name} ${Math.round(100 * m.ej / M.MIX_TOTAL)}%`;
      lead.push(x0 + 4.1, cy[i], 0.66, x0 + 4.65, ly[i], 0.66);
      labels.push(mark(txt, () => V(x0 + 4.8 + 0.13 * txt.length, ly[i], 0.66), 'tick'));   // a tick label hangs left of its point
    });
    lines(mx, lead, COLOR.axis);
    labels.push(...B.tickLabels({ xName: '', yName: '', xTicks: false }), mark("GJ por persona", () => B.P(0, 350).add(V(1.1, 0.75, 0)), 'axis'),
      ...M.PERCAP.map((p, i) => mark(p.name, () => B.P(1 + 2 * i, 0).add(V(0, -0.35, 0.3)), 'tick')),
      ...M.PERCAP.map((p, i) => live(() => B.P(1 + 2 * i, M.GJ(M.perCap(p, M.yearW(cur.c)))).add(V(0, 0.3, 0.3)), () => `${Math.round(M.GJ(M.perCap(p, M.yearW(cur.c))))}`, 'tick')),
      mark("promedio mundial", () => B.P(7.6, M.WORLD_GJ).add(V(0, 0.3, 0.2)), 'tick'),
      live(() => B.P(4, 350).add(V(0, 1.2, 0)), () => { const w = M.yearW(cur.c); return w < 0.01 ? `${M.YEARS[0]}` : w > 0.99 ? `${M.YEARS[1]}` : `${M.YEARS[0]} → ${M.YEARS[1]}`; }, 'board'),
      mark("mundo, 2023", () => V(x0 + 3.4, 4.0, 0), 'board'));
    const cur = { c: 0 };
    on('use', s => {
      cur.c = s.c; const w = M.yearW(s.c);
      bars.forEach((b, i) => { const v = M.GJ(M.perCap(M.PERCAP[i], w)); b.scale.set(1.2 * B.ux, v * B.uy, 0.6); b.position.copy(B.P(1 + 2 * i, v / 2, 0.3)); });
    });
  }

  // ---------- 6.3 from plant matter to anthracite: buried deeper, pressed thinner, richer in carbon ----------
  {
    const x0 = ST.coal, R = M.RANKS, TH = [1.1, 0.95, 0.8, 0.68, 0.58, 0.5], PAL = ['paper', 'base', 'dark', 'dark', 'ink', 'ink'];
    const ys = []; let y = 3.6;
    R.forEach((r, i) => {
      const g = asm(r.key, root, { title: r.name, sub: r.c ? `${r.c[0]}–${r.c[1]}% de carbono` : r.note });
      ys.push(y - TH[i] / 2);
      part(g, box(3.4, TH[i] - 0.05, 2.2, 0.03), { pal: PAL[i], tone: 'mid', pos: [x0 - 2.2, y - TH[i] / 2, 0], name: r.name });
      labels.push(mark(r.name, () => V(x0 - 5.0, ys[i], 0.8), 'tick'));
      y -= TH[i];
    });
    const hg = asm('burial', root, { title: "Calor y presión", sub: "mayor sepultamiento: más calor y más peso encima" });
    const heat = R.map(() => arrow(hg, 'red', { r: 0.035, head: 0.18, headR: 0.08, name: "Calor desde abajo" }));
    const pres = R.map(() => arrow(hg, 'dark', { r: 0.03, head: 0.16, headR: 0.07, name: "Presión de la roca de arriba" }));
    const ring = mover(hg, new THREE.TorusGeometry(1, 0.035, 8, 48).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "Esta capa" });
    // carbon content on graph paper: each coal's range as a floating bar
    const B = graphBoard(root, { at: [x0 + 1.2, -2.6, 0], x: [0, 6], y: [0, 100], unit: [0.75, 0.055], grid: [0, 25], ticks: [10, 25] });
    const cb = asm('carbon', root, { title: "Contenido de carbono", sub: "porcentaje en masa, tal como se extrae (EIA)" });
    R.forEach((r, i) => { if (!r.c) return; const [a, b] = r.c; part(cb, box(0.5, (b - a) * B.uy, 0.15, 0.02), { pal: 'red', tone: 'mid', pos: B.P(i + 0.5, (a + b) / 2, 0.08).toArray(), name: `${r.name}: ${a}–${b}% de carbono` }); });
    labels.push(...B.tickLabels({ xName: '', yName: "% de carbono", xTicks: false }), ...R.filter(r => r.c).map(r => mark({ lignite: 'lig.', sub: "sub.", bit: 'bit.', anth: 'anth.' }[r.key], () => B.P(R.indexOf(r) + 0.5, 0).add(V(0, -0.3, 0.2)), 'tick')));
    on('coal', s => {
      const u = M.U(s.c, 'coal'), k = Math.min(Math.floor(u * R.length), R.length - 1), f = u * R.length - k;
      const yy = k < R.length - 1 ? ys[k] + (ys[k + 1] - ys[k]) * smooth(0.75, 1, f) : ys[k];
      ring.position.set(x0 - 2.2, yy, 0); ring.scale.set(2.3, 1, 1.6).multiplyScalar(ends(u, 0.04) || 0.001);
      R.forEach((_, i) => { const d = 0.35 + i * 0.22, p = 0.5 + 0.5 * Math.sin(TAU * (u * 2 + i / 6)); setArrow(heat[i], V(x0 + 0.1, ys[i] - 0.3, 0), V(0, d * (0.6 + 0.4 * p), 0)); setArrow(pres[i], V(x0 - 4.5, ys[i] + 0.35 + d * 0.6, 0), V(0, -d * 0.6, 0)); });
    });
  }

  // ---------- 6.4 an anticline trap: oil and gas rise from the source rock and collect under the cap rock ----------
  {
    const x0 = ST.trap, A = 1.6, fold = x => A * Math.exp(-((x / 3) ** 2)), a = -6, b = 6, D = 2.6;
    const L = [['basement', "Roca del basamento", -4.4, -3.2, 'base', 'lo'], ['source', "Roca madre: lutita rica en materia orgánica", -3.2, -2.3, 'dark', 'mid'], ['reservoir', "Roca almacén: arenisca porosa", -2.3, -1.0, 'paper', 'mid'], ['cap', "Roca sello: lutita o sal", -1.0, -0.4, 'ink', 'mid']];
    const G = new THREE.Group(); G.position.x = x0; root.add(G);
    for (const [key, title, lo, hi, pal, tone] of L) part(asm(key, G, { title, sub: { basement: "aquí no se forma petróleo", source: "plancton sepultado, cocinado hasta formar petróleo y gas", reservoir: "el espacio de los poros contiene petróleo, gas y agua", cap: "impermeable: el sello" }[key] }), band(x => lo + fold(x), x => hi + fold(x), a, b, D), { pal, tone, name: title });
    part(asm('over', G, { title: "Roca suprayacente", sub: "capas más jóvenes por encima del pliegue" }), band(x => -0.4 + fold(x), () => 2.4, a, b, D), { pal: 'paper', tone: 'faint', name: "Roca suprayacente", mat: shadeMat('paper', { opacity: 0.4 }) });
    const OW = -0.3, GO = 0.2, top = x => -1.0 + fold(x), xa = 3 * Math.sqrt(-Math.log((OW + 1) / A)), xg = 3 * Math.sqrt(-Math.log((GO + 1) / A));
    const pool = asm('pool', G, { title: "La trampa", sub: "petróleo y gas retenidos en la cresta del pliegue" });
    part(pool, band(x => Math.max(OW, -2.3 + fold(x)), x => Math.min(top(x), GO), -xa, xa, D + 0.02), { pal: 'red', tone: 'hi', name: "Petróleo", mat: shadeMat('red', { opacity: 0.6 }) });
    part(pool, band(() => GO, top, -xg, xg, D + 0.02), { pal: 'blue', tone: 'hi', name: "Gas natural", mat: shadeMat('blue', { opacity: 0.5 }) });
    const wg = asm('well1', G, { title: "Un pozo", sub: "perforado en la cresta" });
    part(wg, cyl(0.07, 2.4 - 0.2, 10), { pal: 'dark', pos: [0, 1.3, 0], name: "Pozo" }); part(wg, box(0.5, 0.5, 0.5), { pal: 'dark', pos: [0, 2.65, 0], name: "Cabezal del pozo" });
    const mg = asm('migrate', G, { title: "Migración", sub: "el petróleo y el gas son más ligeros que el agua: suben" });
    const drops = Array.from({ length: M.TRAP.drops }, (_, i) => { const xs = (i % 2 ? 1 : -1) * (1.6 + (i * 0.37 % 1) * 3.6); return { xs, m: mover(mg, ball, { pal: 'red', tone: 'hi', name: "Gota de petróleo" }) }; });
    labels.push(...L.map(([k, , lo, hi]) => mark(k === 'source' ? "roca madre (lutita)" : k === 'reservoir' ? "roca almacén" : k === 'cap' ? "roca sello" : 'basement', () => V(x0 + 6.6 + 0.13 * (k === 'source' ? 19 : k === 'reservoir' ? 14 : k === 'cap' ? 8 : 8), (lo + hi) / 2 + fold(6), 1.3), 'tick')),
      mark("gas natural", () => V(x0 + 0.9, 0.45, 1.4)), mark('oil', () => V(x0 + 1.8, -0.05, 1.4)), mark('water', () => V(x0 + 3.2, -1.4, 1.4), 'tick'));
    const p = V();
    on('trap', s => drops.forEach((d, i) => {
      const u = M.dropU(i, s.c), xs = d.xs, sg = Math.sign(xs), up = smooth(0, 0.35, u), along = smooth(0.35, 0.9, u);
      const x = xs + (sg * 0.6 * (i % 3) / 2 - xs) * along * 0.92, yb = -2.7 + fold(xs), yr = -1.15 + fold(xs);
      p.set(x, yb + (yr - yb) * up, 0.6 - (i % 5) * 0.3);   // in G, which sits at x0 if (along > 0) p.y = Math.min(-1.15 + fold(x), GO + 0.25) - (i % 3) * 0.1;
      d.m.position.copy(p); d.m.scale.setScalar(0.08 * ends(u, 0.1));
    }));
  }

  // ---------- 6.5 hydraulic fracturing, and the gas burned in a steam power plant ----------
  {
    const x0 = ST.frack, W = 12.4, cx = x0 - 0.8, D = 2.4;
    const lay = (key, title, sub, y0, y1, pal, op) => part(asm(key, root, { title, sub }), box(W, y1 - y0, D, 0.02), { pal, tone: 'lo', pos: [cx, (y0 + y1) / 2, 0], name: title, mat: shadeMat(pal, { opacity: op }) });
    lay('soil5', "Suelo y roca suelta", "la capa superficial", 2.3, 3.0, 'paper', 0.5);
    lay('aquifer', "Un acuífero", "agua subterránea de la que los pozos extraen agua para beber", 1.2, 2.3, 'blue', 0.35);
    lay('rock5', "Roca", "miles de metros en la realidad", -2.3, 1.2, 'paper', 0.3);
    lay('shale', "Lutita", "gas atrapado en poros diminutos y desconectados", -3.6, -2.3, 'dark', 0.6);
    const wpts = [[-5, 3.4, 0], [-5, -1.6, 0], [-4.6, -2.7, 0], [-3.6, -3.0, 0], [3.4, -3.0, 0]].map(([x, y, z]) => [x0 + x, y, z]);
    const wg = asm('frackwell', root, { title: "El pozo", sub: "hacia abajo y luego de lado a lo largo de la lutita" });
    const fluid = beads(wg, wpts, 14, { pal: 'blue', r: 0.1, name: "Fluido de fracturación", tube: 'ink', tr: 0.09 });
    part(wg, box(0.6, 0.6, 0.6), { pal: 'dark', pos: [x0 - 5, 3.4, 0], name: "Cabezal del pozo" });
    const fg = asm('fractures', root, { title: "Fracturas", sub: "abiertas por fluido a alta presión y sostenidas con arena" });
    const cracks = [-2.6, -1.3, 0, 1.3, 2.6].map(x => mover(fg, box(0.05, 1, 1.6, 0.01), { pal: 'red', tone: 'hi', name: "Fractura" }));
    cracks.forEach((m, i) => m.position.set(x0 + [-2.6, -1.3, 0, 1.3, 2.6][i], -3.0, 0));
    const gg = asm('gasflow', root, { title: "Gas natural", sub: "metano, liberado por las fracturas hacia el pozo" });
    const gas = beads(gg, [...wpts].reverse().concat([[x0 - 5, 3.8, 0], [x0 + 1.9, 3.8, 0], [x0 + 2.2, 3.4, 0]]), 16, { pal: 'red', r: 0.09, name: "Gas natural", tube: false });
    part(gg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(x0 - 5, 3.7, 0), V(x0 - 4.8, 3.8, 0), V(x0 + 1.9, 3.8, 0), V(x0 + 2.2, 3.4, 0)]), 24, 0.06, 8), { pal: 'dark', tone: 'lo', name: "Gasoducto" });
    const rk = asm('risks', root, { title: "Los riesgos", sub: "contaminación del agua subterránea; COV liberados al aire" });
    const leak = Array.from({ length: 6 }, () => mover(rk, ball, { pal: 'red', tone: 'hi', name: "Gas y fluido que se fugan" }));
    part(rk, box(1.3, 0.12, 1.2, 0.02), { pal: 'ink', tone: 'mid', pos: [x0 - 3.2, 3.06, 0], name: "Fosa de retorno" });
    const voc = Array.from({ length: 6 }, () => mover(rk, ball, { pal: 'dark', tone: 'mid', name: "Compuestos orgánicos volátiles" }));
    // the plant: gas burns under a boiler; steam spins a turbine and generator, is condensed and pumped back
    const pg = asm('plant5', root, { title: "Una central termoeléctrica de vapor", sub: `calor → vapor → turbina → electricidad, con una eficiencia de cerca de ${Math.round(100 * M.PLANT_EFF)}%` });
    part(pg, box(1.2, 1.5, 1.2, 0.04), { pal: 'base', pos: [x0 + 2.4, 4.2, 0], name: "Caldera" });
    part(pg, cyl(0.18, 2.2, 16), { pal: 'dark', pos: [x0 + 1.95, 5.4, -0.3], name: "Chimenea" });
    const spin = turbine(pg, [x0 + 4.1, 4.6, 0], "Turbina");
    const steam = beads(pg, [[x0 + 2.6, 4.95, 0], [x0 + 3.0, 5.4, 0], [x0 + 3.5, 4.6, 0], [x0 + 4.6, 4.6, 0], [x0 + 4.4, 3.6, 0], [x0 + 3.1, 3.5, 0], [x0 + 2.6, 3.9, 0]], 10, { pal: 'blue', r: 0.08, name: "Vapor y agua", closed: true });
    const flames = Array.from({ length: 5 }, () => mover(pg, new THREE.ConeGeometry(0.1, 0.3, 10), { pal: 'red', tone: 'hi', name: "Gas en combustión" }));
    const smoke = Array.from({ length: 4 }, () => mover(pg, ball, { pal: 'dark', tone: 'lo', name: "CO₂ y vapor de agua" }));
    labels.push(mark('aquifer', () => V(x0 - 6.6, 1.75, 1.3), 'tick'), mark('shale', () => V(x0 - 6.6, -2.95, 1.3), 'tick'), mark('fractures', () => V(x0 + 1.3, -1.9, 1.0)),
      mark("fosa de retorno: COV", () => V(x0 - 3.2, 4.4, 0.4), 'tick'), mark('turbine', () => V(x0 + 4.1, 5.5, 0), 'tick'), mark('generator', () => V(x0 + 5.4, 5.3, 0), 'tick'), mark('boiler', () => V(x0 + 2.4, 3.2, 0.7), 'tick'));
    on('frack', s => {
      const u = M.U(s.c, 'frack'), ph = M.frackPhase(s.c);
      fluid.set(j => { const v = frac(u * 3 + j / 14); return ph.pump > 0.02 ? [v, ph.pump * ends(v, 0.05)] : null; });
      cracks.forEach((m, i) => { const h = ph.crack * (0.7 + 0.3 * ((i * 3) % 2)); m.scale.set(1, Math.max(h * 1.6, 0.001), 1); m.visible = h > 0.01; });
      gas.set(j => { const v = frac(u * 2 + j / 16); return ph.gas > 0.02 ? [v, ph.gas * ends(v, 0.04)] : null; });
      leak.forEach((m, j) => { const v = frac(u * 2 + j / 6); m.visible = ph.gas > 0.05; m.position.set(x0 - 5 + 0.2 + v * 1.6, 1.5 + 0.12 * j, 0.5 - 0.2 * j); m.scale.setScalar(0.07 * ph.gas * ends(v, 0.2)); });
      voc.forEach((m, j) => { const v = frac(u * 3 + j / 6); m.visible = ph.gas > 0.05; m.position.set(x0 - 3.6 + 0.15 * j, 3.2 + v * 1.0, 0.3 - 0.1 * j); m.scale.setScalar(0.07 * ph.gas * ends(v, 0.2)); });
      flames.forEach((m, j) => { const v = frac(u * 6 + j / 5); m.position.set(x0 + 2.0 + j * 0.2, 3.3 + 0.1 * v, 0); m.scale.set(1, (0.5 + v) * (0.2 + ph.gas), 1); });
      smoke.forEach((m, j) => { const v = frac(u * 3 + j / 4); m.position.set(x0 + 1.95, 6.5 + v * 1.0, -0.3); m.scale.setScalar(0.12 * ends(v, 0.2) * (0.3 + ph.gas)); });
      steam.set(j => [frac(u * 4 + j / 10), 1]); spin(TAU * 8 * u);
    });
  }

  // ---------- 6.6 a reactor core, the chain reaction, and the decay of cesium-137 ----------
  {
    const x0 = ST.nuke, cx = x0 - 4.2;
    const vg = asm('vessel', root, { title: "La vasija del reactor", sub: "el agua se lleva el calor y frena los neutrones" });
    part(vg, cyl(1.7, 4.6, 40), { pal: 'paper', tone: 'faint', pos: [cx, 0, 0], name: "Vasija del reactor", mat: shadeMat('paper', { opacity: 0.2 }) });
    part(vg, xAxis(cyl(0.18, 2.0, 14)), { pal: 'dark', tone: 'lo', pos: [cx + 2.6, 1.6, 0], name: "Agua caliente que sale, para hacer vapor" });
    part(vg, xAxis(cyl(0.18, 2.0, 14)), { pal: 'dark', tone: 'lo', pos: [cx + 2.6, -1.6, 0], name: "Agua fría que entra" });
    const fr = asm('fuel', root, { title: "Barras de combustible", sub: "pastillas de óxido de uranio, enriquecido en U-235" });
    for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) part(fr, cyl(0.13, 3.2, 14), { pal: 'red', tone: 'mid', pos: [cx + (i - 1) * 0.8, -0.3, (k - 1) * 0.8], name: "Barra de combustible" });
    const cr = asm('control', root, { title: "Barras de control", sub: "absorben neutrones: se bajan para frenar la reacción" });
    const rods = [[-0.4, -0.4], [0.4, 0.4], [-0.4, 0.4], [0.4, -0.4]].map(([x, z]) => mover(cr, cyl(0.09, 3.2, 12), { pal: 'ink', tone: 'hi', name: "Barra de control" }));
    const cool = beads(vg, [[cx - 1.25, -2.0, 0.9], [cx - 1.25, 2.0, 0.9]], 8, { pal: 'blue', r: 0.08, name: "Agua de enfriamiento", tube: false });
    // the chain reaction, magnified
    const fy = 2.8, fx = x0 - 0.6;
    const fg = asm('fission', root, { title: "Fisión", sub: `un neutrón divide un U-235: dos fragmentos, ${M.FISSION.neutrons} neutrones, cerca de ${M.FISSION.mev} MeV` });
    const u1 = mover(fg, ball, { pal: 'red', tone: 'hi', name: "Núcleo de U-235" }), u2 = mover(fg, ball, { pal: 'red', tone: 'mid', name: "Siguiente núcleo de U-235" });
    const frag = [0, 1].map(() => mover(fg, ball, { pal: 'dark', tone: 'mid', name: "Fragmento de fisión" }));
    const ng = asm('neutrons', root, { title: "Neutrones", sub: "cada fisión libera más: una reacción en cadena" });
    const nIn = mover(ng, ball, { pal: 'blue', tone: 'hi', name: "Neutrón" }), nOut = [0, 1, 2].map(() => mover(ng, ball, { pal: 'blue', tone: 'hi', name: "Neutrón" }));
    const absorb = mover(cr, box(0.16, 1.4, 0.16), { pal: 'ink', tone: 'mid', name: "Barra de control (absorbe un neutrón)" }); absorb.position.set(fx + 2.6, fy - 1.3, 0);
    // the decay of the waste
    const B = graphBoard(root, { at: [x0 - 0.4, -4.4, 0], x: [0, 150], y: [0, 100], unit: [0.042, 0.04], grid: [30, 25], ticks: [30, 25] });
    const dg = asm('decay', root, { title: "Decaimiento radiactivo", sub: `cesio-137: la mitad desaparece cada ${M.HALF.cs137} años` });
    curve(B, dg, t => 100 * M.remaining(t), 0, 150, { r: 0.018, pal: 'dark', tone: 'lo', name: "Curva de decaimiento" });
    const lc = liveCurve(B, dg, { pal: 'red', r: 0.04, name: "Cs-137 restante" }), hd = mover(dg, new THREE.SphereGeometry(0.1, 16, 12), { pal: 'red', tone: 'hi', name: "Ahora" });
    for (let k = 1; k <= 4; k++) putAt(B, dot(dg, { r: 0.06, pal: 'ink', name: `${k} ${k === 1 ? 'half-life' : 'half-lives'}` }), k * M.HALF.cs137, 100 / 2 ** k, 0.05);
    labels.push(...B.tickLabels({ xName: 'years', yName: '' }), mark("% restante", () => B.P(0, 100).add(V(0.7, 0.55, 0)), 'axis'), mark("núcleo del reactor", () => V(cx, -2.8, 1.8)), mark("barras de control", () => V(cx - 2.2, 1.8, 0), 'tick'), mark('U-235', () => V(fx + 3.9, fy - 0.7, 0.3), 'tick'), mark("reacción en cadena", () => V(fx + 1.4, fy + 1.5, 0), 'board'), mark("hacia la turbina", () => V(cx + 3.8 + 0.13 * 14, 1.6, 0), 'tick'));
    on('nuke', s => {
      const u = M.U(s.c, 'nuke'), ins = 1.1 + 1.0 * Math.cos(TAU * u);
      rods.forEach((m, i) => { const [x, z] = [[-0.4, -0.4], [0.4, 0.4], [-0.4, 0.4], [0.4, -0.4]][i]; m.position.set(cx + x, -0.3 + ins, z); });
      cool.set(j => [frac(u * 3 + j / 8), 1]);
      const t = M.decayT(s.c); lc.set(x => 100 * M.remaining(x), 0, Math.max(t, 0.5)); putAt(B, hd, t, 100 * M.remaining(t), 0.08);
      // fission, staged within each half loop
      const f = M.fissionU(s.c), a = smooth(0, 0.3, f), split = smooth(0.35, 0.8, f), U = V(fx + 1.4, fy, 0), fade = ends(f, 0.06);
      nIn.position.set(fx - 0.6 + 2.0 * a - 0.15 * (1 - a), fy, 0); nIn.scale.setScalar(0.09 * (f < 0.32 ? fade : 0)); nIn.visible = f < 0.32;
      u1.position.copy(U); u1.scale.set(0.38 * (1 + 0.25 * smooth(0.28, 0.35, f) * (1 - split)), 0.38, 0.38); u1.visible = split < 0.02; u1.scale.multiplyScalar(fade);
      frag.forEach((m, k) => { m.visible = split > 0.02; m.position.copy(U).add(V(k ? 0.9 : -0.6, k ? -0.8 : 0.9, 0).multiplyScalar(split)); m.scale.setScalar(0.27 * fade); });
      const dirs = [V(1.2, 0, 0), V(0.9, -0.95, 0), V(-0.4, -1.1, 0.3)];
      nOut.forEach((m, k) => { m.visible = split > 0.02; const to = k === 0 ? V(fx + 2.95, fy, 0) : k === 1 ? V(fx + 2.5, fy - 1.0, 0) : U.clone().add(dirs[2]); m.position.copy(U).lerp(to, split); m.scale.setScalar(0.09 * fade * (k === 1 ? 1 - smooth(0.9, 1, f) : 1)); });
      u2.position.set(fx + 3.4, fy, 0); u2.scale.setScalar(0.38 * (1 - 0.15 * smooth(0.85, 1, f)));
    });
  }

  // ---------- 6.7 corn ethanol: carbon round a loop, fossil energy fed in ----------
  {
    const x0 = ST.bio;
    const gg = asm('farm', root, { title: "Un campo de maíz", sub: "el maíz absorbe CO₂ mientras crece" });
    part(gg, box(13, 0.3, 3, 0.04), { pal: 'base', tone: 'lo', pos: [x0, -0.15, 0], name: "Suelo" });
    for (let i = 0; i < 6; i++) { const x = x0 - 3.6 + (i % 3) * 0.7, z = i < 3 ? -0.5 : 0.5; part(gg, cyl(0.05, 2.0, 8), { pal: 'dark', pos: [x, 1.0, z], name: "Tallo de maíz" }); part(gg, cyl(0.12, 0.5, 12), { pal: 'paper', pos: [x + 0.12, 1.3, z], rot: [0, 0, -0.4], name: "Mazorca de maíz" }); }
    const tg = asm('ethanol', root, { title: "Planta de etanol", sub: "fermenta el azúcar del maíz a etanol y luego lo destila" });
    part(tg, cyl(0.6, 1.6, 28), { pal: 'paper', pos: [x0 + 0.6, 0.8, 0], name: "Tanque de fermentación" }); part(tg, cyl(0.22, 2.6, 16), { pal: 'base', pos: [x0 - 0.2, 1.3, -0.5], name: "Columna de destilación" });
    const car = asm('car', root, { title: "Un auto que quema etanol", sub: "libera el CO₂ que el maíz absorbió" });
    part(car, box(1.8, 0.55, 0.9, 0.12), { pal: 'paper', pos: [x0 + 3.4, 0.55, 0], name: "Carrocería del auto" }); part(car, box(1.0, 0.45, 0.85, 0.1), { pal: 'paper', pos: [x0 + 3.3, 1.0, 0], name: "Cabina" });
    for (const dx of [-0.6, 0.6]) for (const dz of [-0.45, 0.45]) part(car, zAxisCyl(0.2), { pal: 'ink', pos: [x0 + 3.4 + dx, 0.22, dz], name: "Rueda" });
    const ag = asm('air7', root, { title: "La atmósfera", sub: "El CO₂ que sale del auto es CO₂ que el siguiente cultivo absorbe" });
    part(ag, box(10, 0.18, 2.4, 0.04), { pal: 'board', tone: 'lo', pos: [x0 + 0.2, 4.6, 0], name: "CO₂ atmosférico" });
    const cg = asm('cloop', root, { title: "El ciclo del carbono", sub: "quemar etanol no agrega carbono nuevo al aire" });
    const loop = beads(cg, [[-3.2, 4.4, 0.9], [-3.4, 2.2, 0.9], [-1.9, 1.2, 0.9], [0.1, 1.9, 0.9], [1.8, 0.9, 0.9], [3.0, 0.5, 0.9], [4.6, 0.6, 0.9], [4.9, 2.6, 0.9], [3.6, 4.4, 0.9], [0.2, 4.7, 0.9]].map(([x, y, z]) => [x0 + x, y, z]), M.BIO.tokens, { pal: 'ink', r: 0.12, name: "Carbono", closed: true });
    const fg = asm('fossil7', root, { title: "Energía fósil que entra", sub: "diésel para los tractores, gas para el fertilizante y para destilar" });
    part(fg, box(0.9, 0.9, 0.9, 0.06), { pal: 'ink', pos: [x0 - 5.6, 0.45, 0], name: "Combustible fósil" });
    const fin = beads(fg, [[x0 - 5.6, 1.0, 0.4], [x0 - 4.2, 2.6, 0.4], [x0 - 2.0, 2.8, 0.4], [x0 - 0.2, 2.7, 0.4]], 5, { pal: 'red', r: 0.1, name: "Energía fósil", tube: 'dark' });
    // energy return: bars on graph paper
    const B = graphBoard(root, { at: [x0 + 6.0, 0, 0], x: [0, 2], y: [0, 1.5], unit: [0.9, 2.4], grid: [0, 0.5], ticks: [5, 0.5] });
    const eb = asm('eroi', root, { title: "Retorno de energía", sub: `${M.EROI} unidades de salida por cada unidad de energía fósil de entrada (USDA, 2002)` });
    part(eb, box(0.6, 1 * B.uy, 0.2, 0.02), { pal: 'red', pos: B.P(0.5, 0.5, 0.1).toArray(), name: "Energía fósil que entra" });
    part(eb, box(0.6, M.EROI * B.uy, 0.2, 0.02), { pal: 'blue', pos: B.P(1.5, M.EROI / 2, 0.1).toArray(), name: "Energía en el etanol" });
    labels.push(...B.tickLabels({ xName: '', yName: '', xTicks: false }), mark('energy', () => B.P(0, 1.5).add(V(0.5, 0.5, 0)), 'axis'), mark('in', () => B.P(0.5, 0).add(V(0, -0.3, 0.2)), 'tick'), mark('out', () => B.P(1.5, 0).add(V(0, -0.3, 0.2)), 'tick'),
      mark("CO₂ en el aire", () => V(x0 + 0.2, 5.1, 0.9), 'board'), mark('photosynthesis', () => V(x0 - 4.5, 3.4, 1)), mark('combustion', () => V(x0 + 3.6, 3.3, 1)), mark("energía fósil de entrada", () => V(x0 - 5.6, -0.6, 0.6)));
    on('bio', s => { const u = M.U(s.c, 'bio'); loop.set(j => [M.bioU(j, s.c), 1]); fin.set(j => { const v = frac(u * 2 + j / 5); return [v, ends(v, 0.1)]; }); });
  }
  function zAxisCyl(r) { return cyl(r, 0.12, 20).rotateX(Math.PI / 2); }

  // ---------- 6.8 a photovoltaic cell, and a passive solar house through the seasons ----------
  {
    const x0 = ST.solar, px = x0 - 4.2;
    const pv = asm('pvcell', root, { title: "Una celda fotovoltaica", sub: `silicio en dos capas; cerca de ${Math.round(100 * M.PV.eff)}% de la luz se convierte en electricidad` });
    part(pv, box(3.2, 0.3, 2.2, 0.02), { pal: 'base', pos: [px, 0.45, 0], name: "silicio tipo n" });
    part(pv, box(3.2, 0.6, 2.2, 0.02), { pal: 'dark', pos: [px, 0, 0], name: "silicio tipo p" });
    part(pv, box(3.2, 0.08, 2.2, 0.02), { pal: 'ink', pos: [px, -0.34, 0], name: "Contacto posterior" });
    for (let k = 0; k < 5; k++) part(pv, box(0.06, 0.06, 2.2, 0.01), { pal: 'ink', pos: [px - 1.2 + k * 0.6, 0.63, 0], name: "Contacto frontal" });
    const lt = asm('photons', root, { title: "Luz solar", sub: "los fotones sueltan electrones en la unión" });
    const ph = Array.from({ length: 8 }, () => mover(lt, ball, { pal: 'red', tone: 'hi', name: "Fotón" }));
    const eg = asm('current', root, { title: "Corriente eléctrica", sub: "electrones impulsados por el circuito, a través de la lámpara" });
    const el = beads(eg, [[px + 1.4, 0.65, 1.15], [px + 1.6, 2.4, 1.15], [px + 0.2, 3.0, 1.15], [px - 1.6, 2.4, 1.15], [px - 1.7, -0.4, 1.15], [px, -0.4, 1.15], [px + 1.4, 0.2, 1.15]], 12, { pal: 'blue', r: 0.08, name: "Electrón", closed: true });
    part(eg, new THREE.SphereGeometry(0.3, 24, 16), { pal: 'glow', tone: 'hi', pos: [px + 0.2, 3.1, 1.15], name: "Lámpara" });
    // the passive house: south window, overhang; the sun at noon from winter to summer
    const hx = x0 + 3.4, fy = -0.6, wy = 1.0, wall = hx - 1.6;
    const hg = asm('house8', root, { title: "Una casa solar pasiva", sub: "vidrio orientado al sur, masa térmica, un alero" });
    part(hg, box(3.4, 0.3, 2.6, 0.03), { pal: 'ink', tone: 'mid', pos: [hx, fy - 0.15, 0], name: "Piso de masa térmica (concreto o piedra)" });
    part(hg, box(0.15, 1.0, 2.6, 0.02), { pal: 'paper', pos: [wall, fy + 0.5, 0], name: "Muro sur" });
    part(hg, box(0.15, 0.6, 2.6, 0.02), { pal: 'paper', pos: [wall, wy + 0.7, 0], name: "Muro sur" });
    part(hg, box(0.04, 1.2, 2.4, 0.01), { pal: 'blue', tone: 'lo', pos: [wall, wy - 0.2 + 0.2, 0], name: "Ventana sur", mat: shadeMat('blue', { opacity: 0.3 }) });
    part(hg, box(0.15, 2.6, 2.6, 0.02), { pal: 'paper', pos: [hx + 1.6, fy + 1.3, 0], name: "Muro norte" });
    const og = asm('overhang', root, { title: "El alero", sub: "bloquea el sol alto del verano y deja entrar el sol bajo del invierno" });
    part(og, box(3.4 + M.HOUSE.over, 0.15, 2.8, 0.02), { pal: 'base', pos: [hx - M.HOUSE.over / 2, wy + M.HOUSE.high, 0], name: "Techo y alero" });
    const sg = asm('sun8', root, { title: "El sol de mediodía", sub: `a ${M.LAT}° N: ${M.NOON.winter.toFixed(1)}° en invierno, ${M.NOON.summer.toFixed(1)}° en verano` });
    const sun = mover(sg, new THREE.SphereGeometry(0.45, 28, 18), { pal: 'paper', tone: 'hi', name: "Sol" });
    const ray = arrow(sg, 'red', { r: 0.035, head: 0.2, headR: 0.08, name: "Luz solar" }), spot = mover(sg, new THREE.CylinderGeometry(0.25, 0.25, 0.04, 20), { pal: 'red', tone: 'hi', name: "Piso soleado" });
    labels.push(mark("celda fotovoltaica", () => V(px, -1.0, 1.2), 'tick'), mark('n-type', () => V(px - 2.1, 0.45, 1.1), 'tick'), mark('p-type', () => V(px - 2.1, 0, 1.1), 'tick'),
      mark("ventana sur", () => V(wall - 0.3, wy - 0.9, 1.4), 'tick'), mark('overhang', () => V(hx - M.HOUSE.over - 0.2, wy + M.HOUSE.high + 0.35, 1.4), 'tick'),
      live(() => sun.position.clone().add(V(0, 0.75, 0)), () => { const e = M.sunElev(cur.c); return `${e.toFixed(0)}°`; }, 'tick'));
    const cur = { c: 0 }, W = V(wall, wy, 0.3);
    on('solar', s => {
      cur.c = s.c; const u = M.U(s.c, 'solar'), e = M.sunElev(s.c) * Math.PI / 180, d = V(Math.cos(e), -Math.sin(e), 0);
      sun.position.copy(W).addScaledVector(d, -5.2);
      const shaded = M.sunElev(s.c) > M.SHADE_ELEV;
      if (shaded) { const k = (W.y + M.HOUSE.high - sun.position.y) / d.y; setArrow(ray, sun.position, d.clone().multiplyScalar(k)); spot.visible = false; }
      else { const k = (fy + 0.02 - sun.position.y) / d.y, end = sun.position.clone().addScaledVector(d, k); end.x = Math.min(end.x, hx + 1.5); setArrow(ray, sun.position, end.clone().sub(sun.position)); spot.visible = true; spot.position.copy(end); }
      ph.forEach((m, j) => { const v = M.pvU(j, s.c); m.position.set(px - 1.4 + j * 0.38 - 0.8 * (1 - v), 0.3 + 2.4 * (1 - v), 0.6 - (j % 3) * 0.5); m.scale.setScalar(0.08 * ends(v, 0.15)); });
      el.set(j => [frac(u * 3 + j / 12), 1]);
    });
  }

  // ---------- 6.9 a dam: water falls through the penstock and spins the turbine ----------
  {
    const x0 = ST.hydro, D = 4, bed = -2.2;
    const dg = asm('dam', root, { title: "La presa", sub: "retiene un embalse y eleva el nivel del agua" });
    const sh = new THREE.Shape([[-1.0, bed], [1.0, bed], [0.3, 3.0], [-0.3, 3.0]].map(([x, y]) => new THREE.Vector2(x, y)));
    part(dg, new THREE.ExtrudeGeometry(sh, { depth: D, bevelEnabled: false }).translate(x0, 0, -D / 2), { pal: 'base', tone: 'mid', name: "Presa de concreto" });
    part(dg, box(14, 0.3, D, 0.03), { pal: 'paper', tone: 'lo', pos: [x0, bed - 0.15, 0], name: "Lecho del río" });
    const rg = asm('lake9', root, { title: "El embalse", sub: `agua retenida ${M.DAM.h} m por encima de las turbinas (la carga)` });
    part(rg, box(5.6, 2.6 - bed, D, 0.02), { pal: 'blue', tone: 'lo', pos: [x0 - 3.7, (2.6 + bed) / 2, 0], name: "Embalse", mat: shadeMat('blue', { opacity: 0.35 }) });
    part(rg, box(5.4, 0.5, D, 0.02), { pal: 'blue', tone: 'lo', pos: [x0 + 3.8, bed + 0.25, 0], name: "Río debajo de la presa", mat: shadeMat('blue', { opacity: 0.35 }) });
    const tg = asm('hturb', root, { title: "Turbina y generador", sub: "el agua que cae hace girar la turbina; el generador produce electricidad" });
    const runner = new THREE.Group(); runner.position.set(x0 + 1.6, bed + 0.6, 0); tg.add(runner);
    part(runner, cyl(0.45, 0.35, 28), { pal: 'dark', name: "Rodete de la turbina" });
    for (let k = 0; k < 8; k++) { const a = k * TAU / 8; part(runner, box(0.5, 0.3, 0.06), { pal: 'paper', pos: [0.5 * Math.cos(a), 0, 0.5 * Math.sin(a)], rot: [0, -a, 0.5], name: "Álabe de la turbina" }); }
    part(tg, cyl(0.07, 1.2, 10), { pal: 'dark', pos: [x0 + 1.6, bed + 1.3, 0], name: "Eje" });
    part(tg, cyl(0.6, 0.7, 32), { pal: 'paper', pos: [x0 + 1.6, bed + 2.2, 0], name: "Generador" });
    part(tg, box(1.8, 0.1, 1.8, 0.02), { pal: 'base', tone: 'lo', pos: [x0 + 1.6, bed + 2.9, 0], name: "Techo de la casa de máquinas" });
    const pg = asm('penstock', root, { title: "La tubería forzada", sub: "una tubería a través de la presa: la energía potencial se convierte en cinética" });
    const water = beads(pg, [[x0 - 1.5, 0.8, 0], [x0 - 0.6, 0.6, 0], [x0 + 0.6, bed + 0.9, 0], [x0 + 1.2, bed + 0.6, 0], [x0 + 2.0, bed + 0.5, 0], [x0 + 4.6, bed + 0.3, 0]], 14, { pal: 'blue', r: 0.11, name: "Agua", tube: 'dark', tr: 0.2 });
    labels.push(mark('reservoir', () => V(x0 - 3.7, 3.1, 0), 'board'), mark(`carga ${M.DAM.h} m`, () => V(x0 - 6.8, 0.2, 2.1), 'tick'), mark('penstock', () => V(x0 - 0.3, 1.0, 2.4), 'tick'), mark('generator', () => V(x0 + 2.7, bed + 2.4, 0.4), 'tick'), mark('turbine', () => V(x0 + 2.4, bed + 0.9, 2.4), 'tick'), mark('river', () => V(x0 + 5.4, bed + 0.8, 2.4), 'tick'));
    on('hydro', s => { const u = M.U(s.c, 'hydro'); water.set(j => { const v = M.waterU(j, s.c, 14); return [v, ends(v, 0.06)]; }); runner.rotation.y = TAU * 4 * u; });
  }

  // ---------- 6.10 geothermal: cold water down, steam up through hot rock, a turbine at the surface ----------
  {
    const x0 = ST.geo, D = 2.4, W = 12;
    const lay = (key, title, sub, y0, y1, pal, op, tone = 'lo') => part(asm(key, root, { title, sub }), box(W, y1 - y0, D, 0.02), { pal, tone, pos: [x0, (y0 + y1) / 2, 0], name: title, mat: shadeMat(pal, { opacity: op }) });
    lay('crust10', "Roca", "la corteza sobre la zona caliente", -2.2, 2.4, 'paper', 0.3);
    lay('hot', "Roca caliente", "calentada desde abajo por el magma", -4.0, -2.2, 'red', 0.45, 'mid');
    const wg = asm('geowells', root, { title: "Pozos de inyección y de producción", sub: "se bombea agua fría hacia abajo y sube vapor y agua caliente" });
    const path = [[1.6, 2.9, 0], [1.6, -2.6, 0], [1.0, -3.3, 0], [-1.0, -3.3, 0], [-1.6, -2.6, 0], [-1.6, 2.9, 0], [-1.2, 3.6, 0], [0.2, 3.6, 0], [1.2, 3.4, 0]].map(([x, y, z]) => [x0 + x, y, z]);
    const fl = beads(wg, path, 18, { pal: 'blue', r: 0.1, name: "Agua y vapor", closed: true, tube: 'ink', tr: 0.08 });
    const pg = asm('geoplant', root, { title: "La planta de energía", sub: "el vapor hace girar una turbina y luego se enfría y se reinyecta" });
    const spin = turbine(pg, [x0 - 0.6, 4.4, 0], "Turbina");
    part(pg, cyl(0.6, 1.6, 28, 0.45), { pal: 'paper', pos: [x0 + 3.2, 3.2, 0], name: "Torre de enfriamiento" });
    const hs = asm('h2s', root, { title: "Sulfuro de hidrógeno", sub: "H₂S del agua profunda: un gas tóxico con olor a huevo podrido" });
    const puffs = Array.from({ length: 5 }, () => mover(hs, ball, { pal: 'dark', tone: 'mid', name: "H₂S" }));
    const red = shadeMat('red'), blue = shadeMat('blue');
    labels.push(mark("roca caliente", () => V(x0 - 5.2, -3.1, 1.3), 'tick'), mark("pozo de inyección", () => V(x0 + 1.95 + 0.13 * 14, 0.5, 1.2), 'tick'), mark("pozo de producción", () => V(x0 - 1.9, 0.5, 1.2), 'tick'), mark('turbine', () => V(x0 - 0.6, 5.3, 0), 'tick'), mark("magma debajo", () => V(x0, -4.5, 1.3), 'tick'));
    on('geo', s => {
      const u = M.U(s.c, 'geo');
      fl.set(j => [M.geoU(j, s.c, 18), 1]);
      // water turns to steam in the hot rock and condenses again after the turbine: colour by place on the loop
      fl.ms.forEach((m, j) => { const v = M.geoU(j, s.c, 18); m.material = v > 0.3 && v < 0.85 ? red : blue; });
      spin(TAU * 6 * u);
      puffs.forEach((m, j) => { const v = frac(u * 2 + j / 5); m.position.set(x0 + 3.2 + 0.1 * j - 0.2, 4.1 + v * 1.4, 0); m.scale.setScalar(0.1 * ends(v, 0.2)); });
    });
  }

  // ---------- 6.11 the hydrogen fuel cell: 2 H₂ + O₂ → 2 H₂O, with electrons round the outside ----------
  {
    const x0 = ST.cell;
    const cg = asm('anode', root, { title: "Ánodo", sub: "el H₂ se divide en protones (H⁺) y electrones" });
    part(cg, box(0.4, 3, 2, 0.03), { pal: 'dark', pos: [x0 - 1.2, 0.5, 0], name: "Ánodo" });
    const kg = asm('cathode', root, { title: "Cátodo", sub: "el O₂, los protones y los electrones se combinan para formar agua" });
    part(kg, box(0.4, 3, 2, 0.03), { pal: 'dark', pos: [x0 + 1.2, 0.5, 0], name: "Cátodo" });
    const mg = asm('membrane', root, { title: "Membrana", sub: "deja pasar protones, no electrones" });
    part(mg, box(0.25, 3, 2, 0.02), { pal: 'paper', tone: 'lo', pos: [x0, 0.5, 0], name: "Membrana de intercambio de protones", mat: shadeMat('paper', { opacity: 0.45 }) });
    const wg = asm('circuit', root, { title: "El circuito externo", sub: `los electrones fluyen por el motor o la lámpara: cerca de ${M.CELL.volts} V por celda` });
    part(wg, new THREE.SphereGeometry(0.3, 24, 16), { pal: 'glow', tone: 'hi', pos: [x0, 3.4, 0], name: "Lámpara" });
    const H = (g, nm) => { const m = mover(g, new THREE.SphereGeometry(0.17, 18, 12), { pal: 'paper', tone: 'mid', name: nm }); return m; };
    const O = (g, nm) => mover(g, new THREE.SphereGeometry(0.26, 20, 14), { pal: 'dark', tone: 'mid', name: nm });
    const hg = asm('h2', root, { title: "Hidrógeno", sub: "el combustible: gas H₂" }), og = asm('o2', root, { title: "Oxígeno", sub: "del aire" });
    const hs = [0, 1, 2, 3].map(() => H(hg, "Átomo de hidrógeno")), os = [0, 1].map(() => O(og, "Átomo de oxígeno"));
    const pg = asm('protons', root, { title: "Protones", sub: "H⁺ que cruza la membrana" });
    const pr = [0, 1, 2, 3].map(() => mover(pg, new THREE.SphereGeometry(0.12, 16, 10), { pal: 'red', tone: 'hi', name: "Protón (H⁺)" }));
    const ew = beads(wg, [[x0 - 1.2, 2.0, 0], [x0 - 1.2, 3.4, 0], [x0 - 0.3, 3.4, 0], [x0 + 0.3, 3.4, 0], [x0 + 1.2, 3.4, 0], [x0 + 1.2, 2.0, 0]], 4, { pal: 'blue', r: 0.1, name: "Electrón", tube: 'ink', tr: 0.04 });
    const P = V(), Q = V();
    labels.push(mark("entra H₂", () => V(x0 - 3.6, 2.0, 0)), mark("entra O₂", () => V(x0 + 3.6, 2.0, 0)), mark("sale H₂O", () => V(x0 + 3.6, -1.4, 0)), mark('anode', () => V(x0 - 1.2, -1.3, 1.1), 'tick'), mark('membrane', () => V(x0, -1.3, 1.1), 'tick'), mark('cathode', () => V(x0 + 1.2, -1.3, 1.1), 'tick'), mark('e⁻', () => V(x0 - 0.8, 3.75, 0), 'tick'));
    on('cell', s => {
      const u = M.cellU(s.c), inn = smooth(0, 0.25, u), cross = smooth(0.28, 0.6, u), out = smooth(0.7, 1, u), f = ends(u, 0.04);
      // two H2 molecules arrive and split; their four protons cross; two O atoms (one O2) arrive and each takes two
      hs.forEach((m, k) => {
        const row = k < 2 ? 1.3 : 0.5, side = k % 2 ? 0.17 : -0.17;
        P.set(x0 - 3.6 + 2.2 * inn + side, row, 0);
        m.visible = u < 0.6 || u > 0.62; m.scale.setScalar(f);
        if (u >= 0.28 && u < 0.62) m.visible = false;
        if (u >= 0.62) { const w = k < 2 ? 0 : 1; Q.set(x0 + 1.75 + 2.0 * out, 0.4 - 0.9 * w - 0.9 * out, 0); P.copy(Q).add(V(k % 2 ? 0.22 : -0.22, -0.18, 0)); }
        m.position.copy(P);
      });
      pr.forEach((m, k) => { m.visible = u >= 0.28 && u < 0.62; const row = k < 2 ? 1.3 : 0.5; m.position.set(x0 - 1.4 + 2.9 * cross, row - 0.35 * cross + (k % 2 ? 0.15 : -0.15), 1.15); m.scale.setScalar(1); });
      os.forEach((m, k) => { m.scale.setScalar(f); const pair = k ? 0.2 : -0.2; if (u < 0.62) m.position.set(x0 + 3.6 - 2.0 * smooth(0, 0.5, u) + pair * (1 - smooth(0.5, 0.6, u)), 0.8 + (k ? -0.4 : 0.4) * smooth(0.5, 0.6, u), 0); else m.position.set(x0 + 1.75 + 2.0 * out, 0.4 - 0.9 * k - 0.9 * out, 0); });
      ew.set(j => { const v = cross * 1.36 - j * 0.12; return u >= 0.28 && u < 0.62 && v > 0 && v < 1 ? [v, 1] : null; });
    });
  }

  // ---------- 6.12 a wind turbine and its power curve ----------
  {
    const x0 = ST.wind, tx = x0 - 4.0, hub = V(tx, 3.0, 0);
    const tg = asm('tower', root, { title: "La torre", sub: "las torres más altas alcanzan un viento más rápido y constante" });
    part(tg, cyl(0.16, 6.4, 20, 0.28), { pal: 'paper', pos: [tx + 0.3, -0.2, 0], name: "Torre" });
    part(tg, box(4, 0.2, 3, 0.03), { pal: 'base', tone: 'lo', pos: [tx, -3.5, 0], name: "Suelo" });
    // the rotor's axis (and the wind) yawed toward the reader, so the blades are seen turning, not edge-on
    const yaw = new THREE.Group(); yaw.position.copy(hub); yaw.rotation.y = -0.9; root.add(yaw);
    const ax = V(1, 0, 0).applyAxisAngle(V(0, 1, 0), -0.9);
    const ng = asm('nacelle', yaw, { title: "La góndola", sub: "caja de engranes y generador: la rotación se convierte en electricidad" });
    part(ng, box(1.3, 0.55, 0.6, 0.1), { pal: 'paper', pos: [0.55, 0, 0], name: "Góndola" });
    part(ng, xAxis(cyl(0.18, 0.4, 16)), { pal: 'dark', pos: [0.5, 0, 0], name: "Caja de engranes", ex: [0, 0.8, 0] });
    part(ng, xAxis(cyl(0.2, 0.4, 16)), { pal: 'base', pos: [0.95, 0, 0], name: "Generador", ex: [0.6, 0.8, 0] });
    const rg = asm('rotor', yaw, { title: "El rotor", sub: "aspas movidas por la energía cinética del viento" });
    const rot = new THREE.Group(); rg.add(rot);
    part(rot, new THREE.SphereGeometry(0.2, 20, 14), { pal: 'paper', name: "Cubo" });
    for (let k = 0; k < 3; k++) { const a = k * TAU / 3; part(rot, box(0.06, 2.6, 0.22, 0.03).translate(0, 1.4, 0).rotateX(a), { pal: 'paper', name: "Aspa" }); }
    const wg = asm('wind12', root, { title: "El viento", sub: "aire en movimiento: su potencia crece con el cubo de su velocidad" });
    const gusts = Array.from({ length: 9 }, () => arrow(wg, 'blue', { r: 0.03, head: 0.18, headR: 0.07, name: "Viento" }));
    const B = graphBoard(root, { at: [x0 - 0.6, -3.0, 0], x: [0, 26], y: [0, 3.5], unit: [0.26, 1.4], grid: [2, 0.5], ticks: [4, 1] });
    const pc = asm('pcurve', root, { title: "La curva de potencia", sub: `arranque ${M.TURB.cutIn} m/s, nominal ${M.TURB.rated} m/s, corte ${M.TURB.cutOut} m/s` });
    curve(B, pc, M.power, 0, 24.99, { r: 0.035, pal: 'ink', n: 400, name: "Curva de potencia" });
    const pt = mover(pc, new THREE.SphereGeometry(0.11, 18, 12), { pal: 'red', tone: 'hi', name: "Ahora" });
    labels.push(...B.tickLabels({ xName: "velocidad del viento (m/s)", yName: "potencia (MW)" }), mark('cut-out', () => B.P(M.TURB.cutOut, 0.4).add(V(0, 0.2, 0)), 'tick'), mark('rated', () => B.P(M.TURB.rated, M.TURB.P).add(V(0, 0.3, 0)), 'tick'), mark('cut-in', () => B.P(M.TURB.cutIn, 0).add(V(0, 0.45, 0)), 'tick'));
    on('wind', s => {
      const v = M.windV(s.c), u = M.U(s.c, 'wind');
      rot.rotation.x = M.rotor(s.c); putAt(B, pt, v, M.power(v), 0.08);
      gusts.forEach((a, j) => { const w = frac(u * 8 + j / 9), y = 1.4 + (j % 3) * 1.1, z = ((j * 7) % 3 - 1) * 0.6; setArrow(a, hub.clone().addScaledVector(ax, -5.2 + 3.4 * w).add(V(0, y - 3.0, 0)).addScaledVector(V(-ax.z, 0, ax.x), z * 1.6), ax.clone().multiplyScalar(0.03 * v + 0.2), ends(w, 0.15)); a.scale.setScalar(ends(w, 0.15) || 0.001); });
    });
  }

  // ---------- 6.13 conservation: a house losing heat, a thermostat set back; two bulbs ----------
  {
    const x0 = ST.save, hx = x0 - 2.4;
    const hg = asm('house13', root, { title: "Una casa en invierno", sub: `${M.HEAT.out} °C afuera` });
    part(hg, box(4, 0.2, 3, 0.03), { pal: 'base', pos: [hx, -1.6, 0], name: "Piso" });
    for (const [w, h, d, x, y, z] of [[0.12, 2.6, 3, -2, -0.2, 0], [0.12, 2.6, 3, 2, -0.2, 0], [4, 2.6, 0.12, 0, -0.2, -1.5]]) part(hg, box(w, h, d, 0.02), { pal: 'paper', tone: 'lo', pos: [hx + x, y, z], name: "Pared", mat: shadeMat('paper', { opacity: 0.4 }) });
    part(hg, new THREE.ConeGeometry(3.0, 1.4, 4).rotateY(Math.PI / 4).scale(1, 1, 0.75), { pal: 'paper', tone: 'lo', pos: [hx, 1.8, 0], name: "Techo", mat: shadeMat('paper', { opacity: 0.5 }) });
    const fg = asm('furnace', root, { title: "El calentador", sub: "debe reponer el calor que se escapa" });
    part(fg, box(0.8, 0.9, 0.6, 0.06), { pal: 'red', tone: 'mid', pos: [hx - 1.0, -1.05, -0.8], name: "Caldera" });
    const tg = asm('thermostat', root, { title: "El termostato", sub: `${M.HEAT.day} °C de día, bajado a ${M.HEAT.night} °C durante ${M.HEAT.hours} h por la noche` });
    part(tg, box(0.4, 0.5, 0.1, 0.04), { pal: 'paper', tone: 'hi', pos: [hx + 0.6, 0.0, -1.42], name: "Termostato" });
    const lg = asm('heatloss', root, { title: "Pérdida de calor", sub: "por paredes, techo y ventanas: ∝ temperatura interior − temperatura exterior" });
    const out = [[V(-2, 0, 0.6), V(-1, 0, 0)], [V(-2, -0.9, -0.4), V(-1, 0, 0)], [V(2, 0, 0.6), V(1, 0, 0)], [V(2, -0.9, -0.4), V(1, 0, 0)], [V(-0.8, 2.2, 0), V(-0.5, 1, 0)], [V(0.8, 2.2, 0), V(0.5, 1, 0)], [V(0, -0.2, 1.5), V(0, 0, 1)]];
    const heat = out.map(() => arrow(lg, 'red', { r: 0.04, head: 0.2, headR: 0.09, name: "Calor perdido" }));
    const bx = x0 + 3.4;
    const bg = asm('bulbs', root, { title: "Dos focos, la misma luz", sub: `incandescente ${M.BULB.inc} W, LED ${M.BULB.led} W` });
    const inc = new THREE.Vector3(bx - 1.1, 0.6, 0), led = new THREE.Vector3(bx + 1.1, 0.6, 0);
    part(bg, new THREE.SphereGeometry(0.45, 28, 18), { pal: 'glow', tone: 'hi', pos: inc.toArray(), name: "Foco incandescente" }); part(bg, cyl(0.2, 0.4, 16), { pal: 'dark', pos: [inc.x, 0.0, 0], name: "Base" });
    part(bg, new THREE.SphereGeometry(0.45, 28, 18), { pal: 'glow', tone: 'hi', pos: led.toArray(), name: "Foco LED" }); part(bg, cyl(0.2, 0.4, 16), { pal: 'dark', pos: [led.x, 0.0, 0], name: "Base" });
    const bh = asm('bulbheat', root, { title: "Calor residual", sub: `cerca del ${Math.round(100 * M.INC_HEAT)}% de la energía de un foco incandescente` });
    const dirs = Array.from({ length: 8 }, (_, k) => V(Math.cos(k * TAU / 8 + 0.2), Math.sin(k * TAU / 8 + 0.2), 0.3));
    const hi = dirs.map(() => arrow(bh, 'red', { r: 0.03, head: 0.15, headR: 0.07, name: "Calor" })), hl = dirs.map(() => arrow(bh, 'red', { r: 0.03, head: 0.15, headR: 0.07, name: "Calor" }));
    labels.push(live(() => V(hx + 0.6, 0.55, -1.3), () => `${M.thermo(cur.c).toFixed(1)} °C`, 'tick'), mark(`${M.BULB.inc} W`, () => inc.clone().add(V(0, -1.0, 0.4)), 'tick'), mark(`${M.BULB.led} W`, () => led.clone().add(V(0, -1.0, 0.4)), 'tick'), mark(`exterior ${M.HEAT.out} °C`, () => V(hx, -2.3, 1.6), 'tick'));
    const cur = { c: 0 };
    on('save', s => {
      cur.c = s.c; const T = M.thermo(s.c), k = (T - M.HEAT.out) / (M.HEAT.day - M.HEAT.out), u = M.U(s.c, 'save');
      heat.forEach((a, j) => { const [p, d] = out[j]; setArrow(a, V(hx, 0, 0).add(p), d.clone().normalize().multiplyScalar(1.1 * k)); });
      dirs.forEach((d, j) => { const w = 0.85 + 0.15 * Math.sin(TAU * (u * 4 + j / 8)); setArrow(hi[j], inc.clone().addScaledVector(d, 0.5), d.clone().multiplyScalar(0.9 * w)); setArrow(hl[j], led.clone().addScaledVector(d, 0.5), d.clone().multiplyScalar(0.9 * w * (1 - M.INC_HEAT) * M.BULB.led / M.BULB.inc)); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
