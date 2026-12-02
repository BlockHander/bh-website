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
function beads(g, pts, n, { pal = 'blue', r = 0.09, name = "流動", closed = false, tube = 'dark', tr = 0.03 } = {}) {
  const cv = new THREE.CatmullRomCurve3(pts.map(p => V(...p)), closed, 'centripetal');
  if (tube) part(g, new THREE.TubeGeometry(cv, 96, tr, 8, closed), { pal: tube, tone: 'lo', name });
  const ms = Array.from({ length: n }, () => mover(g, ball, { pal, tone: 'hi', name }));
  return { cv, ms, set: fn => ms.forEach((m, j) => { const v = fn(j); m.visible = !!v && v[1] > 0.01; if (!m.visible) return; m.position.copy(cv.getPointAt(Math.min(Math.max(v[0], 0), 1))); m.scale.setScalar(r * v[1]); }) };
}
// a steam turbine (rotor on a shaft, in a see-through casing) and its generator, axis along x; spin(angle)
function turbine(g, at, name = "渦輪機") {
  const rot = new THREE.Group(); rot.position.set(...at); g.add(rot);
  part(rot, xAxis(cyl(0.08, 1.3, 12)), { pal: 'dark', name: "傳動軸" });
  for (let k = 0; k < 6; k++) for (const dx of [-0.35, 0, 0.35]) { const a = k * TAU / 6; part(rot, box(0.07, 0.7 - Math.abs(dx) * 0.4, 0.18), { pal: 'paper', name: `${name} 片葉片`, pos: [dx, 0.4 * Math.cos(a), 0.4 * Math.sin(a)], rot: [a, 0, 0] }); }
  part(g, xAxis(cyl(0.62, 1.3, 32)), { pal: 'paper', tone: 'faint', name: `${name} 外殼`, pos: at, mat: shadeMat('paper', { opacity: 0.25 }) });
  part(g, xAxis(cyl(0.5, 0.9, 32)), { pal: 'base', name: "發電機", pos: [at[0] + 1.2, at[1], at[2]] });
  part(g, xAxis(cyl(0.08, 0.5, 12)), { pal: 'dark', name: "傳動軸", pos: [at[0] + 0.75, at[1], at[2]] });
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
    const gr = asm('ground1', root, { title: "背景", sub: "煤層上方的岩石" });
    part(gr, box(15, 0.3, 3.2, 0.04), { pal: 'base', tone: 'lo', pos: [x0, -0.15, 0], name: "地面" });
    part(gr, box(4.6, 3.4, 3.2, 0.04), { pal: 'paper', tone: 'faint', pos: [x0 - 4.6, -2, 0], name: "岩石", mat: shadeMat('paper', { opacity: 0.35 }) });
    part(gr, cyl(0.3, 3.6, 20), { pal: 'dark', tone: 'lo', pos: [x0 - 2.6, -1.6, 0], name: "礦坑豎井", mat: shadeMat('dark', { opacity: 0.35 }) });
    const cg = asm('seam', root, { title: "一層煤", sub: "不可再生:數量固定,歷經數百萬年形成" });
    const blk = (k) => V(x0 - 6.1 + (k % 4) * 0.82, -3.3 + Math.floor(k / 4) * 0.7, 0);
    const cube = box(0.7, 0.6, 1.4, 0.05);
    const blocks = Array.from({ length: S.blocks }, (_, k) => mover(cg, cube, { pal: 'ink', tone: 'mid', name: "煤" }));
    const mg = asm('mined', root, { title: "正在開採的煤", sub: "數十年內用盡,一去不復返" });
    const lift = mover(mg, cube, { pal: 'red', tone: 'hi', name: "開採出的煤" });
    const fg = asm('forest', root, { title: "一片林地", sub: "只要砍伐速度不超過再生速度,就是可再生的" });
    const trees = Array.from({ length: S.trees }, (_, i) => {
      const t = new THREE.Group(); t.position.set(x0 - 1.7 + i * 0.7, 0, (i % 2 ? 0.5 : -0.5)); fg.add(t);
      part(t, cyl(0.07, 0.9, 10).translate(0, 0.45, 0), { pal: 'dark', name: "樹幹" });
      part(t, new THREE.ConeGeometry(0.38, 1.1, 18).translate(0, 1.35, 0), { pal: i % 2 ? 'blue' : 'paper', tone: 'mid', name: "樹冠" });
      return t;
    });
    const sg = asm('sun1', root, { title: "陽光", sub: "用不盡:使用它不會讓明天留下的變少" });
    part(sg, new THREE.SphereGeometry(0.7, 32, 20), { pal: 'paper', tone: 'hi', pos: [x0 + 5.6, 4.2, 0], name: "太陽" });
    part(sg, box(2.2, 0.08, 1.4, 0.02), { pal: 'blue', tone: 'mid', pos: [x0 + 4.4, 0.55, 0], rot: [0, 0, 0.35], name: "太陽能板" });
    part(sg, cyl(0.05, 0.6, 8), { pal: 'dark', pos: [x0 + 4.4, 0.25, 0], name: "支架" });
    const rays = [0, 1, 2].map(() => arrow(sg, 'red', { r: 0.03, head: 0.2, headR: 0.08, name: "陽光" }));
    labels.push(mark("煤層", () => V(x0 - 4.9, -4.2, 1.6)), mark('woodlot', () => V(x0, 2.6, 0)), mark('sunlight', () => V(x0 + 5.6, 5.2, 0)),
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
    const dg = asm('developed', root, { title: "已開發國家", sub: "美國、德國:人均用量高,且在下降" });
    const ng = asm('developing', root, { title: "開發中國家", sub: "中國、印度:人均用量較低,且快速上升" });
    const bd = new THREE.BoxGeometry(1, 1, 1), bars = M.PERCAP.map(p => mover(p.dev ? dg : ng, bd, { pal: p.dev ? 'blue' : 'red', tone: 'mid', name: p.name }));
    const wg = asm('worldavg', root, { title: "世界平均", sub: `每人 ${M.WORLD_GJ} GJ(2023 年)` });
    const wl = []; for (let x = 0; x < 8; x += 0.4) wl.push(...B.P(x, M.WORLD_GJ, 0.02).toArray(), ...B.P(x + 0.2, M.WORLD_GJ, 0.02).toArray());
    lines(wg, wl, COLOR.axis);
    part(wg, xAxis(cyl(0.015, 8 * 0.95, 6)), { pal: 'dark', tone: 'faint', pos: B.P(4, M.WORLD_GJ, 0.02).toArray(), name: "世界平均" });
    const mx = asm('mix', root, { title: "全世界的能源,2023 年", sub: `${M.MIX_TOTAL} EJ:其中約 ${Math.round(100 * M.FOSSIL_SHARE)}% 為化石燃料` });
    let y = -3.6; const H = 7.2 / M.MIX_TOTAL, cy = [];
    M.MIX.forEach((m, i) => {
      const h = m.ej * H; cy.push(y + h / 2);
      part(mx, box(1.3, h - 0.04, 1.3, 0.03), { pal: m.fossil ? ['ink', 'dark', 'base'][i] : 'paper', tone: m.fossil ? 'mid' : 'lo', pos: [x0 + 3.4, y + h / 2, 0], name: m.name });
      y += h;
    });
    // labels to the right of the column, pushed apart where slabs are thin, each with a leader to its slab
    const ly = []; cy.forEach((c, i) => ly.push(i ? Math.max(c, ly[i - 1] + 0.5) : c));
    const short = { renew: "其他再生能源", hydro: "水力發電" }, lead = [];
    M.MIX.forEach((m, i) => {
      const txt = `${short[m.key] || m.name} ${Math.round(100 * m.ej / M.MIX_TOTAL)}%`;
      lead.push(x0 + 4.1, cy[i], 0.66, x0 + 4.65, ly[i], 0.66);
      labels.push(mark(txt, () => V(x0 + 4.8 + 0.13 * txt.length, ly[i], 0.66), 'tick'));   // a tick label hangs left of its point
    });
    lines(mx, lead, COLOR.axis);
    labels.push(...B.tickLabels({ xName: '', yName: '', xTicks: false }), mark("每人 GJ", () => B.P(0, 350).add(V(1.1, 0.75, 0)), 'axis'),
      ...M.PERCAP.map((p, i) => mark(p.name, () => B.P(1 + 2 * i, 0).add(V(0, -0.35, 0.3)), 'tick')),
      ...M.PERCAP.map((p, i) => live(() => B.P(1 + 2 * i, M.GJ(M.perCap(p, M.yearW(cur.c)))).add(V(0, 0.3, 0.3)), () => `${Math.round(M.GJ(M.perCap(p, M.yearW(cur.c))))}`, 'tick')),
      mark("世界平均", () => B.P(7.6, M.WORLD_GJ).add(V(0, 0.3, 0.2)), 'tick'),
      live(() => B.P(4, 350).add(V(0, 1.2, 0)), () => { const w = M.yearW(cur.c); return w < 0.01 ? `${M.YEARS[0]}` : w > 0.99 ? `${M.YEARS[1]}` : `${M.YEARS[0]} → ${M.YEARS[1]}`; }, 'board'),
      mark("全世界,2023 年", () => V(x0 + 3.4, 4.0, 0), 'board'));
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
      const g = asm(r.key, root, { title: r.name, sub: r.c ? `碳含量 ${r.c[0]}–${r.c[1]}%` : r.note });
      ys.push(y - TH[i] / 2);
      part(g, box(3.4, TH[i] - 0.05, 2.2, 0.03), { pal: PAL[i], tone: 'mid', pos: [x0 - 2.2, y - TH[i] / 2, 0], name: r.name });
      labels.push(mark(r.name, () => V(x0 - 5.0, ys[i], 0.8), 'tick'));
      y -= TH[i];
    });
    const hg = asm('burial', root, { title: "熱與壓力", sub: "埋得越深:越熱,上方的重量越大" });
    const heat = R.map(() => arrow(hg, 'red', { r: 0.035, head: 0.18, headR: 0.08, name: "來自下方的熱" }));
    const pres = R.map(() => arrow(hg, 'dark', { r: 0.03, head: 0.16, headR: 0.07, name: "上方岩石的壓力" }));
    const ring = mover(hg, new THREE.TorusGeometry(1, 0.035, 8, 48).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "這一層" });
    // carbon content on graph paper: each coal's range as a floating bar
    const B = graphBoard(root, { at: [x0 + 1.2, -2.6, 0], x: [0, 6], y: [0, 100], unit: [0.75, 0.055], grid: [0, 25], ticks: [10, 25] });
    const cb = asm('carbon', root, { title: "碳含量", sub: "質量百分比,開採時的數值(EIA)" });
    R.forEach((r, i) => { if (!r.c) return; const [a, b] = r.c; part(cb, box(0.5, (b - a) * B.uy, 0.15, 0.02), { pal: 'red', tone: 'mid', pos: B.P(i + 0.5, (a + b) / 2, 0.08).toArray(), name: `${r.name}:碳含量 ${a}–${b}%` }); });
    labels.push(...B.tickLabels({ xName: '', yName: "% 碳", xTicks: false }), ...R.filter(r => r.c).map(r => mark({ lignite: 'lig.', sub: "次煙煤", bit: 'bit.', anth: 'anth.' }[r.key], () => B.P(R.indexOf(r) + 0.5, 0).add(V(0, -0.3, 0.2)), 'tick')));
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
    const L = [['basement', "基盤岩", -4.4, -3.2, 'base', 'lo'], ['source', "生油岩:富含有機質的頁岩", -3.2, -2.3, 'dark', 'mid'], ['reservoir', "儲集岩:多孔的砂岩", -2.3, -1.0, 'paper', 'mid'], ['cap', "蓋層岩:頁岩或鹽岩", -1.0, -0.4, 'ink', 'mid']];
    const G = new THREE.Group(); G.position.x = x0; root.add(G);
    for (const [key, title, lo, hi, pal, tone] of L) part(asm(key, G, { title, sub: { basement: "這裡不會生成石油", source: "被掩埋的浮游生物,經加熱轉變為石油和天然氣", reservoir: "孔隙空間裡存有石油、天然氣和水", cap: "不透水:是封蓋層" }[key] }), band(x => lo + fold(x), x => hi + fold(x), a, b, D), { pal, tone, name: title });
    part(asm('over', G, { title: "上覆岩層", sub: "褶皺上方較年輕的岩層" }), band(x => -0.4 + fold(x), () => 2.4, a, b, D), { pal: 'paper', tone: 'faint', name: "上覆岩層", mat: shadeMat('paper', { opacity: 0.4 }) });
    const OW = -0.3, GO = 0.2, top = x => -1.0 + fold(x), xa = 3 * Math.sqrt(-Math.log((OW + 1) / A)), xg = 3 * Math.sqrt(-Math.log((GO + 1) / A));
    const pool = asm('pool', G, { title: "收集阱", sub: "石油和天然氣被困在褶皺的頂部" });
    part(pool, band(x => Math.max(OW, -2.3 + fold(x)), x => Math.min(top(x), GO), -xa, xa, D + 0.02), { pal: 'red', tone: 'hi', name: "石油", mat: shadeMat('red', { opacity: 0.6 }) });
    part(pool, band(() => GO, top, -xg, xg, D + 0.02), { pal: 'blue', tone: 'hi', name: "天然氣", mat: shadeMat('blue', { opacity: 0.5 }) });
    const wg = asm('well1', G, { title: "一口井", sub: "鑽入褶皺頂部" });
    part(wg, cyl(0.07, 2.4 - 0.2, 10), { pal: 'dark', pos: [0, 1.3, 0], name: "水井" }); part(wg, box(0.5, 0.5, 0.5), { pal: 'dark', pos: [0, 2.65, 0], name: "井口" });
    const mg = asm('migrate', G, { title: "遷移", sub: "石油和天然氣比水輕:它們會上升" });
    const drops = Array.from({ length: M.TRAP.drops }, (_, i) => { const xs = (i % 2 ? 1 : -1) * (1.6 + (i * 0.37 % 1) * 3.6); return { xs, m: mover(mg, ball, { pal: 'red', tone: 'hi', name: "油滴" }) }; });
    labels.push(...L.map(([k, , lo, hi]) => mark(k === 'source' ? "生油岩(頁岩)" : k === 'reservoir' ? "儲集岩" : k === 'cap' ? "蓋層岩" : 'basement', () => V(x0 + 6.6 + 0.13 * (k === 'source' ? 19 : k === 'reservoir' ? 14 : k === 'cap' ? 8 : 8), (lo + hi) / 2 + fold(6), 1.3), 'tick')),
      mark("天然氣", () => V(x0 + 0.9, 0.45, 1.4)), mark('oil', () => V(x0 + 1.8, -0.05, 1.4)), mark('water', () => V(x0 + 3.2, -1.4, 1.4), 'tick'));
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
    lay('soil5', "土壤和鬆散岩石", "表層", 2.3, 3.0, 'paper', 0.5);
    lay('aquifer', "一個含水層", "水井抽取來作為飲用水的地下水", 1.2, 2.3, 'blue', 0.35);
    lay('rock5', "岩石", "實際上有數千公尺", -2.3, 1.2, 'paper', 0.3);
    lay('shale', "頁岩", "天然氣被困在微小而互不相連的孔隙中", -3.6, -2.3, 'dark', 0.6);
    const wpts = [[-5, 3.4, 0], [-5, -1.6, 0], [-4.6, -2.7, 0], [-3.6, -3.0, 0], [3.4, -3.0, 0]].map(([x, y, z]) => [x0 + x, y, z]);
    const wg = asm('frackwell', root, { title: "水井", sub: "先向下,然後沿著頁岩橫向延伸" });
    const fluid = beads(wg, wpts, 14, { pal: 'blue', r: 0.1, name: "壓裂液", tube: 'ink', tr: 0.09 });
    part(wg, box(0.6, 0.6, 0.6), { pal: 'dark', pos: [x0 - 5, 3.4, 0], name: "井口" });
    const fg = asm('fractures', root, { title: "裂縫", sub: "被高壓流體撐開,並由砂粒支撐" });
    const cracks = [-2.6, -1.3, 0, 1.3, 2.6].map(x => mover(fg, box(0.05, 1, 1.6, 0.01), { pal: 'red', tone: 'hi', name: "裂縫" }));
    cracks.forEach((m, i) => m.position.set(x0 + [-2.6, -1.3, 0, 1.3, 2.6][i], -3.0, 0));
    const gg = asm('gasflow', root, { title: "天然氣", sub: "甲烷,經由裂縫釋放到井中" });
    const gas = beads(gg, [...wpts].reverse().concat([[x0 - 5, 3.8, 0], [x0 + 1.9, 3.8, 0], [x0 + 2.2, 3.4, 0]]), 16, { pal: 'red', r: 0.09, name: "天然氣", tube: false });
    part(gg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(x0 - 5, 3.7, 0), V(x0 - 4.8, 3.8, 0), V(x0 + 1.9, 3.8, 0), V(x0 + 2.2, 3.4, 0)]), 24, 0.06, 8), { pal: 'dark', tone: 'lo', name: "天然氣管線" });
    const rk = asm('risks', root, { title: "風險", sub: "地下水污染;揮發性有機化合物釋入空氣" });
    const leak = Array.from({ length: 6 }, () => mover(rk, ball, { pal: 'red', tone: 'hi', name: "洩漏的氣體和流體" }));
    part(rk, box(1.3, 0.12, 1.2, 0.02), { pal: 'ink', tone: 'mid', pos: [x0 - 3.2, 3.06, 0], name: "回流池" });
    const voc = Array.from({ length: 6 }, () => mover(rk, ball, { pal: 'dark', tone: 'mid', name: "揮發性有機化合物" }));
    // the plant: gas burns under a boiler; steam spins a turbine and generator, is condensed and pumped back
    const pg = asm('plant5', root, { title: "一座蒸汽發電廠", sub: `熱 → 蒸汽 → 渦輪機 → 電,效率約 ${Math.round(100 * M.PLANT_EFF)}%` });
    part(pg, box(1.2, 1.5, 1.2, 0.04), { pal: 'base', pos: [x0 + 2.4, 4.2, 0], name: "鍋爐" });
    part(pg, cyl(0.18, 2.2, 16), { pal: 'dark', pos: [x0 + 1.95, 5.4, -0.3], name: "煙囪" });
    const spin = turbine(pg, [x0 + 4.1, 4.6, 0], "渦輪機");
    const steam = beads(pg, [[x0 + 2.6, 4.95, 0], [x0 + 3.0, 5.4, 0], [x0 + 3.5, 4.6, 0], [x0 + 4.6, 4.6, 0], [x0 + 4.4, 3.6, 0], [x0 + 3.1, 3.5, 0], [x0 + 2.6, 3.9, 0]], 10, { pal: 'blue', r: 0.08, name: "蒸汽和水", closed: true });
    const flames = Array.from({ length: 5 }, () => mover(pg, new THREE.ConeGeometry(0.1, 0.3, 10), { pal: 'red', tone: 'hi', name: "燃燒天然氣" }));
    const smoke = Array.from({ length: 4 }, () => mover(pg, ball, { pal: 'dark', tone: 'lo', name: "CO₂ 和水蒸氣" }));
    labels.push(mark('aquifer', () => V(x0 - 6.6, 1.75, 1.3), 'tick'), mark('shale', () => V(x0 - 6.6, -2.95, 1.3), 'tick'), mark('fractures', () => V(x0 + 1.3, -1.9, 1.0)),
      mark("回流池:VOCs", () => V(x0 - 3.2, 4.4, 0.4), 'tick'), mark('turbine', () => V(x0 + 4.1, 5.5, 0), 'tick'), mark('generator', () => V(x0 + 5.4, 5.3, 0), 'tick'), mark('boiler', () => V(x0 + 2.4, 3.2, 0.7), 'tick'));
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
    const vg = asm('vessel', root, { title: "反應爐壓力槽", sub: "水帶走熱量,並使中子減速" });
    part(vg, cyl(1.7, 4.6, 40), { pal: 'paper', tone: 'faint', pos: [cx, 0, 0], name: "反應爐壓力槽", mat: shadeMat('paper', { opacity: 0.2 }) });
    part(vg, xAxis(cyl(0.18, 2.0, 14)), { pal: 'dark', tone: 'lo', pos: [cx + 2.6, 1.6, 0], name: "熱水流出,用來產生蒸汽" });
    part(vg, xAxis(cyl(0.18, 2.0, 14)), { pal: 'dark', tone: 'lo', pos: [cx + 2.6, -1.6, 0], name: "冷水流入" });
    const fr = asm('fuel', root, { title: "燃料棒", sub: "氧化鈾丸,富含 U-235" });
    for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) part(fr, cyl(0.13, 3.2, 14), { pal: 'red', tone: 'mid', pos: [cx + (i - 1) * 0.8, -0.3, (k - 1) * 0.8], name: "燃料棒" });
    const cr = asm('control', root, { title: "控制棒", sub: "吸收中子:放下以減緩反應" });
    const rods = [[-0.4, -0.4], [0.4, 0.4], [-0.4, 0.4], [0.4, -0.4]].map(([x, z]) => mover(cr, cyl(0.09, 3.2, 12), { pal: 'ink', tone: 'hi', name: "控制棒" }));
    const cool = beads(vg, [[cx - 1.25, -2.0, 0.9], [cx - 1.25, 2.0, 0.9]], 8, { pal: 'blue', r: 0.08, name: "冷卻水", tube: false });
    // the chain reaction, magnified
    const fy = 2.8, fx = x0 - 0.6;
    const fg = asm('fission', root, { title: "核分裂", sub: `一個中子使 U-235 分裂:兩個碎片、${M.FISSION.neutrons} 個中子,約 ${M.FISSION.mev} MeV` });
    const u1 = mover(fg, ball, { pal: 'red', tone: 'hi', name: "U-235 原子核" }), u2 = mover(fg, ball, { pal: 'red', tone: 'mid', name: "下一個 U-235 原子核" });
    const frag = [0, 1].map(() => mover(fg, ball, { pal: 'dark', tone: 'mid', name: "分裂碎片" }));
    const ng = asm('neutrons', root, { title: "中子", sub: "每次分裂釋出更多中子:形成連鎖反應" });
    const nIn = mover(ng, ball, { pal: 'blue', tone: 'hi', name: "中子" }), nOut = [0, 1, 2].map(() => mover(ng, ball, { pal: 'blue', tone: 'hi', name: "中子" }));
    const absorb = mover(cr, box(0.16, 1.4, 0.16), { pal: 'ink', tone: 'mid', name: "控制棒（吸收中子）" }); absorb.position.set(fx + 2.6, fy - 1.3, 0);
    // the decay of the waste
    const B = graphBoard(root, { at: [x0 - 0.4, -4.4, 0], x: [0, 150], y: [0, 100], unit: [0.042, 0.04], grid: [30, 25], ticks: [30, 25] });
    const dg = asm('decay', root, { title: "放射性衰變", sub: `銫-137：每 ${M.HALF.cs137} 年有一半消失` });
    curve(B, dg, t => 100 * M.remaining(t), 0, 150, { r: 0.018, pal: 'dark', tone: 'lo', name: "衰變曲線" });
    const lc = liveCurve(B, dg, { pal: 'red', r: 0.04, name: "剩餘的 Cs-137" }), hd = mover(dg, new THREE.SphereGeometry(0.1, 16, 12), { pal: 'red', tone: 'hi', name: "現在" });
    for (let k = 1; k <= 4; k++) putAt(B, dot(dg, { r: 0.06, pal: 'ink', name: `${k} ${k === 1 ? 'half-life' : 'half-lives'}` }), k * M.HALF.cs137, 100 / 2 ** k, 0.05);
    labels.push(...B.tickLabels({ xName: 'years', yName: '' }), mark("剩餘 %", () => B.P(0, 100).add(V(0.7, 0.55, 0)), 'axis'), mark("反應爐爐心", () => V(cx, -2.8, 1.8)), mark("控制棒", () => V(cx - 2.2, 1.8, 0), 'tick'), mark('U-235', () => V(fx + 3.9, fy - 0.7, 0.3), 'tick'), mark("連鎖反應", () => V(fx + 1.4, fy + 1.5, 0), 'board'), mark("通往渦輪機", () => V(cx + 3.8 + 0.13 * 14, 1.6, 0), 'tick'));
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
    const gg = asm('farm', root, { title: "一片玉米田", sub: "玉米在生長時吸收 CO₂" });
    part(gg, box(13, 0.3, 3, 0.04), { pal: 'base', tone: 'lo', pos: [x0, -0.15, 0], name: "地面" });
    for (let i = 0; i < 6; i++) { const x = x0 - 3.6 + (i % 3) * 0.7, z = i < 3 ? -0.5 : 0.5; part(gg, cyl(0.05, 2.0, 8), { pal: 'dark', pos: [x, 1.0, z], name: "玉米莖" }); part(gg, cyl(0.12, 0.5, 12), { pal: 'paper', pos: [x + 0.12, 1.3, z], rot: [0, 0, -0.4], name: "玉米穗" }); }
    const tg = asm('ethanol', root, { title: "乙醇工廠", sub: "把玉米糖發酵成乙醇，再蒸餾" });
    part(tg, cyl(0.6, 1.6, 28), { pal: 'paper', pos: [x0 + 0.6, 0.8, 0], name: "發酵槽" }); part(tg, cyl(0.22, 2.6, 16), { pal: 'base', pos: [x0 - 0.2, 1.3, -0.5], name: "蒸餾塔" });
    const car = asm('car', root, { title: "一輛燃燒乙醇的汽車", sub: "釋放玉米吸收的 CO₂" });
    part(car, box(1.8, 0.55, 0.9, 0.12), { pal: 'paper', pos: [x0 + 3.4, 0.55, 0], name: "車身" }); part(car, box(1.0, 0.45, 0.85, 0.1), { pal: 'paper', pos: [x0 + 3.3, 1.0, 0], name: "車廂" });
    for (const dx of [-0.6, 0.6]) for (const dz of [-0.45, 0.45]) part(car, zAxisCyl(0.2), { pal: 'ink', pos: [x0 + 3.4 + dx, 0.22, dz], name: "車輪" });
    const ag = asm('air7', root, { title: "大氣", sub: "汽車排出的 CO₂，就是下一季作物吸收的 CO₂" });
    part(ag, box(10, 0.18, 2.4, 0.04), { pal: 'board', tone: 'lo', pos: [x0 + 0.2, 4.6, 0], name: "大氣中的 CO₂" });
    const cg = asm('cloop', root, { title: "碳循環", sub: "燃燒乙醇不會向空氣中增加新的碳" });
    const loop = beads(cg, [[-3.2, 4.4, 0.9], [-3.4, 2.2, 0.9], [-1.9, 1.2, 0.9], [0.1, 1.9, 0.9], [1.8, 0.9, 0.9], [3.0, 0.5, 0.9], [4.6, 0.6, 0.9], [4.9, 2.6, 0.9], [3.6, 4.4, 0.9], [0.2, 4.7, 0.9]].map(([x, y, z]) => [x0 + x, y, z]), M.BIO.tokens, { pal: 'ink', r: 0.12, name: "碳", closed: true });
    const fg = asm('fossil7', root, { title: "投入的化石能源", sub: "拖拉機用的柴油，以及肥料和蒸餾用的天然氣" });
    part(fg, box(0.9, 0.9, 0.9, 0.06), { pal: 'ink', pos: [x0 - 5.6, 0.45, 0], name: "化石燃料" });
    const fin = beads(fg, [[x0 - 5.6, 1.0, 0.4], [x0 - 4.2, 2.6, 0.4], [x0 - 2.0, 2.8, 0.4], [x0 - 0.2, 2.7, 0.4]], 5, { pal: 'red', r: 0.1, name: "化石能源", tube: 'dark' });
    // energy return: bars on graph paper
    const B = graphBoard(root, { at: [x0 + 6.0, 0, 0], x: [0, 2], y: [0, 1.5], unit: [0.9, 2.4], grid: [0, 0.5], ticks: [5, 0.5] });
    const eb = asm('eroi', root, { title: "能源回報", sub: `每投入一單位化石能源，產出 ${M.EROI} 單位（USDA，2002）` });
    part(eb, box(0.6, 1 * B.uy, 0.2, 0.02), { pal: 'red', pos: B.P(0.5, 0.5, 0.1).toArray(), name: "投入的化石能源" });
    part(eb, box(0.6, M.EROI * B.uy, 0.2, 0.02), { pal: 'blue', pos: B.P(1.5, M.EROI / 2, 0.1).toArray(), name: "乙醇中的能量" });
    labels.push(...B.tickLabels({ xName: '', yName: '', xTicks: false }), mark('energy', () => B.P(0, 1.5).add(V(0.5, 0.5, 0)), 'axis'), mark('in', () => B.P(0.5, 0).add(V(0, -0.3, 0.2)), 'tick'), mark('out', () => B.P(1.5, 0).add(V(0, -0.3, 0.2)), 'tick'),
      mark("空氣中的二氧化碳", () => V(x0 + 0.2, 5.1, 0.9), 'board'), mark('photosynthesis', () => V(x0 - 4.5, 3.4, 1)), mark('combustion', () => V(x0 + 3.6, 3.3, 1)), mark("投入的化石能源", () => V(x0 - 5.6, -0.6, 0.6)));
    on('bio', s => { const u = M.U(s.c, 'bio'); loop.set(j => [M.bioU(j, s.c), 1]); fin.set(j => { const v = frac(u * 2 + j / 5); return [v, ends(v, 0.1)]; }); });
  }
  function zAxisCyl(r) { return cyl(r, 0.12, 20).rotateX(Math.PI / 2); }

  // ---------- 6.8 a photovoltaic cell, and a passive solar house through the seasons ----------
  {
    const x0 = ST.solar, px = x0 - 4.2;
    const pv = asm('pvcell', root, { title: "光伏電池", sub: `兩層矽；約 ${Math.round(100 * M.PV.eff)}% 的光變成電` });
    part(pv, box(3.2, 0.3, 2.2, 0.02), { pal: 'base', pos: [px, 0.45, 0], name: "n 型矽" });
    part(pv, box(3.2, 0.6, 2.2, 0.02), { pal: 'dark', pos: [px, 0, 0], name: "p 型矽" });
    part(pv, box(3.2, 0.08, 2.2, 0.02), { pal: 'ink', pos: [px, -0.34, 0], name: "背接觸" });
    for (let k = 0; k < 5; k++) part(pv, box(0.06, 0.06, 2.2, 0.01), { pal: 'ink', pos: [px - 1.2 + k * 0.6, 0.63, 0], name: "正接觸" });
    const lt = asm('photons', root, { title: "陽光", sub: "光子在接面處把電子撞出" });
    const ph = Array.from({ length: 8 }, () => mover(lt, ball, { pal: 'red', tone: 'hi', name: "光子" }));
    const eg = asm('current', root, { title: "電流", sub: "電子被推動繞著電路流動，通過燈泡" });
    const el = beads(eg, [[px + 1.4, 0.65, 1.15], [px + 1.6, 2.4, 1.15], [px + 0.2, 3.0, 1.15], [px - 1.6, 2.4, 1.15], [px - 1.7, -0.4, 1.15], [px, -0.4, 1.15], [px + 1.4, 0.2, 1.15]], 12, { pal: 'blue', r: 0.08, name: "電子", closed: true });
    part(eg, new THREE.SphereGeometry(0.3, 24, 16), { pal: 'glow', tone: 'hi', pos: [px + 0.2, 3.1, 1.15], name: "光源" });
    // the passive house: south window, overhang; the sun at noon from winter to summer
    const hx = x0 + 3.4, fy = -0.6, wy = 1.0, wall = hx - 1.6;
    const hg = asm('house8', root, { title: "被動式太陽能住宅", sub: "朝南的玻璃、蓄熱體、挑簷" });
    part(hg, box(3.4, 0.3, 2.6, 0.03), { pal: 'ink', tone: 'mid', pos: [hx, fy - 0.15, 0], name: "蓄熱地板（混凝土或石材）" });
    part(hg, box(0.15, 1.0, 2.6, 0.02), { pal: 'paper', pos: [wall, fy + 0.5, 0], name: "南牆" });
    part(hg, box(0.15, 0.6, 2.6, 0.02), { pal: 'paper', pos: [wall, wy + 0.7, 0], name: "南牆" });
    part(hg, box(0.04, 1.2, 2.4, 0.01), { pal: 'blue', tone: 'lo', pos: [wall, wy - 0.2 + 0.2, 0], name: "南窗", mat: shadeMat('blue', { opacity: 0.3 }) });
    part(hg, box(0.15, 2.6, 2.6, 0.02), { pal: 'paper', pos: [hx + 1.6, fy + 1.3, 0], name: "北牆" });
    const og = asm('overhang', root, { title: "挑簷", sub: "擋住夏季高處的太陽，讓冬季低處的太陽照進來" });
    part(og, box(3.4 + M.HOUSE.over, 0.15, 2.8, 0.02), { pal: 'base', pos: [hx - M.HOUSE.over / 2, wy + M.HOUSE.high, 0], name: "屋頂與挑簷" });
    const sg = asm('sun8', root, { title: "正午的太陽", sub: `在北緯 ${M.LAT}°：冬季 ${M.NOON.winter.toFixed(1)}°，夏季 ${M.NOON.summer.toFixed(1)}°` });
    const sun = mover(sg, new THREE.SphereGeometry(0.45, 28, 18), { pal: 'paper', tone: 'hi', name: "太陽" });
    const ray = arrow(sg, 'red', { r: 0.035, head: 0.2, headR: 0.08, name: "陽光" }), spot = mover(sg, new THREE.CylinderGeometry(0.25, 0.25, 0.04, 20), { pal: 'red', tone: 'hi', name: "被陽光照到的地板" });
    labels.push(mark("光伏電池", () => V(px, -1.0, 1.2), 'tick'), mark('n-type', () => V(px - 2.1, 0.45, 1.1), 'tick'), mark('p-type', () => V(px - 2.1, 0, 1.1), 'tick'),
      mark("南窗", () => V(wall - 0.3, wy - 0.9, 1.4), 'tick'), mark('overhang', () => V(hx - M.HOUSE.over - 0.2, wy + M.HOUSE.high + 0.35, 1.4), 'tick'),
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
    const dg = asm('dam', root, { title: "水壩", sub: "攔住水庫，抬高水位" });
    const sh = new THREE.Shape([[-1.0, bed], [1.0, bed], [0.3, 3.0], [-0.3, 3.0]].map(([x, y]) => new THREE.Vector2(x, y)));
    part(dg, new THREE.ExtrudeGeometry(sh, { depth: D, bevelEnabled: false }).translate(x0, 0, -D / 2), { pal: 'base', tone: 'mid', name: "混凝土壩" });
    part(dg, box(14, 0.3, D, 0.03), { pal: 'paper', tone: 'lo', pos: [x0, bed - 0.15, 0], name: "河床" });
    const rg = asm('lake9', root, { title: "水庫", sub: `水位於渦輪機上方 ${M.DAM.h} m 處（水頭）` });
    part(rg, box(5.6, 2.6 - bed, D, 0.02), { pal: 'blue', tone: 'lo', pos: [x0 - 3.7, (2.6 + bed) / 2, 0], name: "水庫", mat: shadeMat('blue', { opacity: 0.35 }) });
    part(rg, box(5.4, 0.5, D, 0.02), { pal: 'blue', tone: 'lo', pos: [x0 + 3.8, bed + 0.25, 0], name: "壩下游的河流", mat: shadeMat('blue', { opacity: 0.35 }) });
    const tg = asm('hturb', root, { title: "渦輪機與發電機", sub: "落下的水推動渦輪機旋轉；發電機產生電" });
    const runner = new THREE.Group(); runner.position.set(x0 + 1.6, bed + 0.6, 0); tg.add(runner);
    part(runner, cyl(0.45, 0.35, 28), { pal: 'dark', name: "渦輪轉輪" });
    for (let k = 0; k < 8; k++) { const a = k * TAU / 8; part(runner, box(0.5, 0.3, 0.06), { pal: 'paper', pos: [0.5 * Math.cos(a), 0, 0.5 * Math.sin(a)], rot: [0, -a, 0.5], name: "渦輪葉片" }); }
    part(tg, cyl(0.07, 1.2, 10), { pal: 'dark', pos: [x0 + 1.6, bed + 1.3, 0], name: "傳動軸" });
    part(tg, cyl(0.6, 0.7, 32), { pal: 'paper', pos: [x0 + 1.6, bed + 2.2, 0], name: "發電機" });
    part(tg, box(1.8, 0.1, 1.8, 0.02), { pal: 'base', tone: 'lo', pos: [x0 + 1.6, bed + 2.9, 0], name: "機房屋頂" });
    const pg = asm('penstock', root, { title: "壓力水管", sub: "穿過壩體的管道：位能轉變成動能" });
    const water = beads(pg, [[x0 - 1.5, 0.8, 0], [x0 - 0.6, 0.6, 0], [x0 + 0.6, bed + 0.9, 0], [x0 + 1.2, bed + 0.6, 0], [x0 + 2.0, bed + 0.5, 0], [x0 + 4.6, bed + 0.3, 0]], 14, { pal: 'blue', r: 0.11, name: "水", tube: 'dark', tr: 0.2 });
    labels.push(mark('reservoir', () => V(x0 - 3.7, 3.1, 0), 'board'), mark(`水頭 ${M.DAM.h} m`, () => V(x0 - 6.8, 0.2, 2.1), 'tick'), mark('penstock', () => V(x0 - 0.3, 1.0, 2.4), 'tick'), mark('generator', () => V(x0 + 2.7, bed + 2.4, 0.4), 'tick'), mark('turbine', () => V(x0 + 2.4, bed + 0.9, 2.4), 'tick'), mark('river', () => V(x0 + 5.4, bed + 0.8, 2.4), 'tick'));
    on('hydro', s => { const u = M.U(s.c, 'hydro'); water.set(j => { const v = M.waterU(j, s.c, 14); return [v, ends(v, 0.06)]; }); runner.rotation.y = TAU * 4 * u; });
  }

  // ---------- 6.10 geothermal: cold water down, steam up through hot rock, a turbine at the surface ----------
  {
    const x0 = ST.geo, D = 2.4, W = 12;
    const lay = (key, title, sub, y0, y1, pal, op, tone = 'lo') => part(asm(key, root, { title, sub }), box(W, y1 - y0, D, 0.02), { pal, tone, pos: [x0, (y0 + y1) / 2, 0], name: title, mat: shadeMat(pal, { opacity: op }) });
    lay('crust10', "岩石", "熱區上方的地殼", -2.2, 2.4, 'paper', 0.3);
    lay('hot', "熱岩", "被下方的岩漿加熱", -4.0, -2.2, 'red', 0.45, 'mid');
    const wg = asm('geowells', root, { title: "注入井與生產井", sub: "冷水被泵入地下，蒸汽與熱水被帶上來" });
    const path = [[1.6, 2.9, 0], [1.6, -2.6, 0], [1.0, -3.3, 0], [-1.0, -3.3, 0], [-1.6, -2.6, 0], [-1.6, 2.9, 0], [-1.2, 3.6, 0], [0.2, 3.6, 0], [1.2, 3.4, 0]].map(([x, y, z]) => [x0 + x, y, z]);
    const fl = beads(wg, path, 18, { pal: 'blue', r: 0.1, name: "水與蒸汽", closed: true, tube: 'ink', tr: 0.08 });
    const pg = asm('geoplant', root, { title: "發電廠", sub: "蒸汽推動渦輪機，然後被冷卻並重新注入" });
    const spin = turbine(pg, [x0 - 0.6, 4.4, 0], "渦輪機");
    part(pg, cyl(0.6, 1.6, 28, 0.45), { pal: 'paper', pos: [x0 + 3.2, 3.2, 0], name: "冷卻塔" });
    const hs = asm('h2s', root, { title: "硫化氫", sub: "來自深層水的 H₂S：一種有毒、帶臭蛋味的氣體" });
    const puffs = Array.from({ length: 5 }, () => mover(hs, ball, { pal: 'dark', tone: 'mid', name: "H₂S" }));
    const red = shadeMat('red'), blue = shadeMat('blue');
    labels.push(mark("熱岩", () => V(x0 - 5.2, -3.1, 1.3), 'tick'), mark("注入井", () => V(x0 + 1.95 + 0.13 * 14, 0.5, 1.2), 'tick'), mark("生產井", () => V(x0 - 1.9, 0.5, 1.2), 'tick'), mark('turbine', () => V(x0 - 0.6, 5.3, 0), 'tick'), mark("下方的岩漿", () => V(x0, -4.5, 1.3), 'tick'));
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
    const cg = asm('anode', root, { title: "陽極", sub: "H₂ 分解成質子（H⁺）和電子" });
    part(cg, box(0.4, 3, 2, 0.03), { pal: 'dark', pos: [x0 - 1.2, 0.5, 0], name: "陽極" });
    const kg = asm('cathode', root, { title: "陰極", sub: "O₂、質子與電子結合成水" });
    part(kg, box(0.4, 3, 2, 0.03), { pal: 'dark', pos: [x0 + 1.2, 0.5, 0], name: "陰極" });
    const mg = asm('membrane', root, { title: "細胞膜", sub: "讓質子通過，電子不能通過" });
    part(mg, box(0.25, 3, 2, 0.02), { pal: 'paper', tone: 'lo', pos: [x0, 0.5, 0], name: "質子交換膜", mat: shadeMat('paper', { opacity: 0.45 }) });
    const wg = asm('circuit', root, { title: "外部電路", sub: `電子流過馬達或燈泡：每個電池約 ${M.CELL.volts} V` });
    part(wg, new THREE.SphereGeometry(0.3, 24, 16), { pal: 'glow', tone: 'hi', pos: [x0, 3.4, 0], name: "光源" });
    const H = (g, nm) => { const m = mover(g, new THREE.SphereGeometry(0.17, 18, 12), { pal: 'paper', tone: 'mid', name: nm }); return m; };
    const O = (g, nm) => mover(g, new THREE.SphereGeometry(0.26, 20, 14), { pal: 'dark', tone: 'mid', name: nm });
    const hg = asm('h2', root, { title: "氫", sub: "燃料：H₂ 氣體" }), og = asm('o2', root, { title: "氧", sub: "來自空氣" });
    const hs = [0, 1, 2, 3].map(() => H(hg, "氫原子")), os = [0, 1].map(() => O(og, "氧原子"));
    const pg = asm('protons', root, { title: "質子", sub: "H⁺ 穿過膜" });
    const pr = [0, 1, 2, 3].map(() => mover(pg, new THREE.SphereGeometry(0.12, 16, 10), { pal: 'red', tone: 'hi', name: "質子（H⁺）" }));
    const ew = beads(wg, [[x0 - 1.2, 2.0, 0], [x0 - 1.2, 3.4, 0], [x0 - 0.3, 3.4, 0], [x0 + 0.3, 3.4, 0], [x0 + 1.2, 3.4, 0], [x0 + 1.2, 2.0, 0]], 4, { pal: 'blue', r: 0.1, name: "電子", tube: 'ink', tr: 0.04 });
    const P = V(), Q = V();
    labels.push(mark("H₂ 進入", () => V(x0 - 3.6, 2.0, 0)), mark("O₂ 進入", () => V(x0 + 3.6, 2.0, 0)), mark("H₂O 離開", () => V(x0 + 3.6, -1.4, 0)), mark('anode', () => V(x0 - 1.2, -1.3, 1.1), 'tick'), mark('membrane', () => V(x0, -1.3, 1.1), 'tick'), mark('cathode', () => V(x0 + 1.2, -1.3, 1.1), 'tick'), mark('e⁻', () => V(x0 - 0.8, 3.75, 0), 'tick'));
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
    const tg = asm('tower', root, { title: "塔", sub: "越高的塔，風越快、越穩定" });
    part(tg, cyl(0.16, 6.4, 20, 0.28), { pal: 'paper', pos: [tx + 0.3, -0.2, 0], name: "塔" });
    part(tg, box(4, 0.2, 3, 0.03), { pal: 'base', tone: 'lo', pos: [tx, -3.5, 0], name: "地面" });
    // the rotor's axis (and the wind) yawed toward the reader, so the blades are seen turning, not edge-on
    const yaw = new THREE.Group(); yaw.position.copy(hub); yaw.rotation.y = -0.9; root.add(yaw);
    const ax = V(1, 0, 0).applyAxisAngle(V(0, 1, 0), -0.9);
    const ng = asm('nacelle', yaw, { title: "機艙", sub: "齒輪箱與發電機：旋轉轉變成電" });
    part(ng, box(1.3, 0.55, 0.6, 0.1), { pal: 'paper', pos: [0.55, 0, 0], name: "機艙" });
    part(ng, xAxis(cyl(0.18, 0.4, 16)), { pal: 'dark', pos: [0.5, 0, 0], name: "齒輪箱", ex: [0, 0.8, 0] });
    part(ng, xAxis(cyl(0.2, 0.4, 16)), { pal: 'base', pos: [0.95, 0, 0], name: "發電機", ex: [0.6, 0.8, 0] });
    const rg = asm('rotor', yaw, { title: "轉子", sub: "葉片被風的動能轉動" });
    const rot = new THREE.Group(); rg.add(rot);
    part(rot, new THREE.SphereGeometry(0.2, 20, 14), { pal: 'paper', name: "輪轂" });
    for (let k = 0; k < 3; k++) { const a = k * TAU / 3; part(rot, box(0.06, 2.6, 0.22, 0.03).translate(0, 1.4, 0).rotateX(a), { pal: 'paper', name: "葉片" }); }
    const wg = asm('wind12', root, { title: "風", sub: "流動的空氣：它的功率隨風速的三次方增加" });
    const gusts = Array.from({ length: 9 }, () => arrow(wg, 'blue', { r: 0.03, head: 0.18, headR: 0.07, name: "風" }));
    const B = graphBoard(root, { at: [x0 - 0.6, -3.0, 0], x: [0, 26], y: [0, 3.5], unit: [0.26, 1.4], grid: [2, 0.5], ticks: [4, 1] });
    const pc = asm('pcurve', root, { title: "功率曲線", sub: `切入風速 ${M.TURB.cutIn} m/s,額定風速 ${M.TURB.rated} m/s,切出風速 ${M.TURB.cutOut} m/s` });
    curve(B, pc, M.power, 0, 24.99, { r: 0.035, pal: 'ink', n: 400, name: "功率曲線" });
    const pt = mover(pc, new THREE.SphereGeometry(0.11, 18, 12), { pal: 'red', tone: 'hi', name: "現在" });
    labels.push(...B.tickLabels({ xName: "風速(m/s)", yName: "功率(MW)" }), mark('cut-out', () => B.P(M.TURB.cutOut, 0.4).add(V(0, 0.2, 0)), 'tick'), mark('rated', () => B.P(M.TURB.rated, M.TURB.P).add(V(0, 0.3, 0)), 'tick'), mark('cut-in', () => B.P(M.TURB.cutIn, 0).add(V(0, 0.45, 0)), 'tick'));
    on('wind', s => {
      const v = M.windV(s.c), u = M.U(s.c, 'wind');
      rot.rotation.x = M.rotor(s.c); putAt(B, pt, v, M.power(v), 0.08);
      gusts.forEach((a, j) => { const w = frac(u * 8 + j / 9), y = 1.4 + (j % 3) * 1.1, z = ((j * 7) % 3 - 1) * 0.6; setArrow(a, hub.clone().addScaledVector(ax, -5.2 + 3.4 * w).add(V(0, y - 3.0, 0)).addScaledVector(V(-ax.z, 0, ax.x), z * 1.6), ax.clone().multiplyScalar(0.03 * v + 0.2), ends(w, 0.15)); a.scale.setScalar(ends(w, 0.15) || 0.001); });
    });
  }

  // ---------- 6.13 conservation: a house losing heat, a thermostat set back; two bulbs ----------
  {
    const x0 = ST.save, hx = x0 - 2.4;
    const hg = asm('house13', root, { title: "冬季的一棟房屋", sub: `室外 ${M.HEAT.out} °C` });
    part(hg, box(4, 0.2, 3, 0.03), { pal: 'base', pos: [hx, -1.6, 0], name: "地板" });
    for (const [w, h, d, x, y, z] of [[0.12, 2.6, 3, -2, -0.2, 0], [0.12, 2.6, 3, 2, -0.2, 0], [4, 2.6, 0.12, 0, -0.2, -1.5]]) part(hg, box(w, h, d, 0.02), { pal: 'paper', tone: 'lo', pos: [hx + x, y, z], name: "牆", mat: shadeMat('paper', { opacity: 0.4 }) });
    part(hg, new THREE.ConeGeometry(3.0, 1.4, 4).rotateY(Math.PI / 4).scale(1, 1, 0.75), { pal: 'paper', tone: 'lo', pos: [hx, 1.8, 0], name: "屋頂", mat: shadeMat('paper', { opacity: 0.5 }) });
    const fg = asm('furnace', root, { title: "暖氣機", sub: "必須補充漏失的熱量" });
    part(fg, box(0.8, 0.9, 0.6, 0.06), { pal: 'red', tone: 'mid', pos: [hx - 1.0, -1.05, -0.8], name: "暖爐" });
    const tg = asm('thermostat', root, { title: "恆溫器", sub: `白天 ${M.HEAT.day} °C,夜間調降為 ${M.HEAT.night} °C,持續 ${M.HEAT.hours} h` });
    part(tg, box(0.4, 0.5, 0.1, 0.04), { pal: 'paper', tone: 'hi', pos: [hx + 0.6, 0.0, -1.42], name: "恆溫器" });
    const lg = asm('heatloss', root, { title: "熱損失", sub: "經由牆壁、屋頂與窗戶:∝ 室內 − 室外溫度" });
    const out = [[V(-2, 0, 0.6), V(-1, 0, 0)], [V(-2, -0.9, -0.4), V(-1, 0, 0)], [V(2, 0, 0.6), V(1, 0, 0)], [V(2, -0.9, -0.4), V(1, 0, 0)], [V(-0.8, 2.2, 0), V(-0.5, 1, 0)], [V(0.8, 2.2, 0), V(0.5, 1, 0)], [V(0, -0.2, 1.5), V(0, 0, 1)]];
    const heat = out.map(() => arrow(lg, 'red', { r: 0.04, head: 0.2, headR: 0.09, name: "散失的熱" }));
    const bx = x0 + 3.4;
    const bg = asm('bulbs', root, { title: "兩顆燈泡,相同的光", sub: `白熾燈 ${M.BULB.inc} W,LED ${M.BULB.led} W` });
    const inc = new THREE.Vector3(bx - 1.1, 0.6, 0), led = new THREE.Vector3(bx + 1.1, 0.6, 0);
    part(bg, new THREE.SphereGeometry(0.45, 28, 18), { pal: 'glow', tone: 'hi', pos: inc.toArray(), name: "白熾燈泡" }); part(bg, cyl(0.2, 0.4, 16), { pal: 'dark', pos: [inc.x, 0.0, 0], name: "鹼基" });
    part(bg, new THREE.SphereGeometry(0.45, 28, 18), { pal: 'glow', tone: 'hi', pos: led.toArray(), name: "LED 燈泡" }); part(bg, cyl(0.2, 0.4, 16), { pal: 'dark', pos: [led.x, 0.0, 0], name: "鹼基" });
    const bh = asm('bulbheat', root, { title: "廢熱", sub: `約占白熾燈泡能量的 ${Math.round(100 * M.INC_HEAT)}%` });
    const dirs = Array.from({ length: 8 }, (_, k) => V(Math.cos(k * TAU / 8 + 0.2), Math.sin(k * TAU / 8 + 0.2), 0.3));
    const hi = dirs.map(() => arrow(bh, 'red', { r: 0.03, head: 0.15, headR: 0.07, name: "熱" })), hl = dirs.map(() => arrow(bh, 'red', { r: 0.03, head: 0.15, headR: 0.07, name: "熱" }));
    labels.push(live(() => V(hx + 0.6, 0.55, -1.3), () => `${M.thermo(cur.c).toFixed(1)} °C`, 'tick'), mark(`${M.BULB.inc} W`, () => inc.clone().add(V(0, -1.0, 0.4)), 'tick'), mark(`${M.BULB.led} W`, () => led.clone().add(V(0, -1.0, 0.4)), 'tick'), mark(`室外 ${M.HEAT.out} °C`, () => V(hx, -2.3, 1.6), 'tick'));
    const cur = { c: 0 };
    on('save', s => {
      cur.c = s.c; const T = M.thermo(s.c), k = (T - M.HEAT.out) / (M.HEAT.day - M.HEAT.out), u = M.U(s.c, 'save');
      heat.forEach((a, j) => { const [p, d] = out[j]; setArrow(a, V(hx, 0, 0).add(p), d.clone().normalize().multiplyScalar(1.1 * k)); });
      dirs.forEach((d, j) => { const w = 0.85 + 0.15 * Math.sin(TAU * (u * 4 + j / 8)); setArrow(hi[j], inc.clone().addScaledVector(d, 0.5), d.clone().multiplyScalar(0.9 * w)); setArrow(hl[j], led.clone().addScaledVector(d, 0.5), d.clone().multiplyScalar(0.9 * w * (1 - M.INC_HEAT) * M.BULB.led / M.BULB.inc)); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
