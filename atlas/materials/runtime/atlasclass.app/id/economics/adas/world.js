// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the kit for every AD–AS graph (price level up, real GDP across, LRAS standing at full employment);
// the multiplier's rounds of spending as bars, stacked into a column. Red is what the page is about: the curve that
// shifts, the gap it opens, the government's first round of spending, the parts of spending that answer the price
// level. Blue is the second thing: the equilibrium and its price level, the rounds of spending that follow, transfers.
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, setLineThrough, putAt, liveCurve, curve, V } from '../kit.js';
import { part, lines, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { open: 0, why: 30, mult: 64, sras: 104, lras: 134, shock: 166, adj: 196, fis: 226, stab: 258 };
const EC = M.E, U = [0.016, 0.12];                  // the AD–AS board: 600 $ bn across, 60 points of price level up

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const sg = v => (v > 1e-9 ? '+' : v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(0);
const board = (parent, ox, oy, x, y, unit, grid, ticks = grid) =>
  graphBoard(parent, { at: [ox - x[0] * unit[0], oy - y[0] * unit[1], 0], x, y, unit, grid, ticks });
// a thin dashed line between two world points, moved with .set(a, b)
function guide(parent, color = COLOR.mid) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.12, gapSize: 0.08 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (a, b) => { pos.set([a.x, a.y, a.z, b.x, b.y, b.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); return l; };
  return l;
}
// a block sized and placed every frame (a bar, a slab of spending, a gap)
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.visible = Math.abs(x1 - x0) > 1e-3 && Math.abs(y1 - y0) > 1e-3; m.scale.set(Math.max(Math.abs(x1 - x0), 1e-3), Math.max(Math.abs(y1 - y0), 1e-3), z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
const sub = n => `<sub>${n}</sub>`;
// where a line's label sits: at price level `p`, or at the board's right edge if it gets there first
const adAt = sA => { const x = Math.min(1265, EC.YF + (EC.P0 + sA - 76) / EC.b); return [x, M.adP(x, sA)]; };
const srAt = sS => { const x = Math.min(1265, EC.YF + (124 - EC.P0 - sS) / EC.d); return [x, M.srasP(x, sS)]; };

// an AD–AS graph with its lower-left corner at (ox, oy). k: this scene's assembly keys and titles; red: which curve
// moves ('ad' or 'sras'). Returns set(sA, sS) to pose it, and its labels.
function adasGraph(root, asm, ox, oy, k, red) {
  const B = board(root, ox, oy, M.X, M.Y, U, [50, 5], [100, 10]);
  const L = [...B.tickLabels({ xName: "PDB riil ($ miliar)", yName: "tingkat harga", skipX: [1000, 1300], skipY: [130] })];
  const lr = asm(k.lras[0], root, k.lras[1]);
  setRod(rod(lr, { r: 0.05, pal: 'ink', name: "LRAS" }), B.P(EC.YF, M.Y[0], 0.05), B.P(EC.YF, M.Y[1], 0.05));
  L.push(mark('LRAS', () => B.P(EC.YF, M.Y[1]).add(V(0, 0.32, 0)), 'vec'), mark(`<i>Y</i>${sub('F')} = ${EC.YF}`, () => B.P(EC.YF, M.Y[0]).add(V(0, -0.5, 0))));
  const ad = asm(k.ad[0], root, k.ad[1]), sr = asm(k.sras[0], root, k.sras[1]);
  const adR = rod(ad, { r: 0.045, pal: red === 'ad' ? 'red' : 'ink', name: "Permintaan agregat" });
  const srR = rod(sr, { r: 0.045, pal: red === 'sras' ? 'red' : 'ink', name: "Penawaran agregat jangka pendek" });
  // where the moving curve started, faint
  const ghost = red === 'both' ? null : rod(red === 'ad' ? ad : sr, { r: 0.022, pal: 'dark', tone: 'lo', name: red === 'ad' ? "AD sebelum pergeseran" : "SRAS sebelum pergeseran" });
  const ghostAD = red === 'both' ? rod(ad, { r: 0.022, pal: 'dark', tone: 'lo', name: "AD pada awal" }) : null;
  const ghostSR = red === 'both' ? rod(sr, { r: 0.022, pal: 'dark', tone: 'lo', name: "SRAS pada awal" }) : null;
  const e = asm(k.eq[0], root, k.eq[1]);
  const pt = dot(e, { r: 0.17, pal: 'blue', name: "Kesetimbangan" }); pt.userData.home = null;
  const gx = guide(e), gy = guide(e);
  const gap = block(e, 'red', "Kesenjangan output", { opacity: 0.75 });
  const pl = block(e, 'blue', "Perubahan tingkat harga", { opacity: 0.6 });
  let sA = 0, sS = 0, q = M.eq();
  const cls = w => red === w || red === 'both' && w === 'sras' ? "vec red" : 'vec';
  L.push(
    live(() => B.P(...adAt(sA)).add(V(0.25, 0.25, 0)), () => `AD${Math.abs(sA) > 1 ? sub(1) : ''}`, cls('ad')),
    live(() => B.P(...srAt(sS)).add(V(-0.5, 0.5, 0)), () => `SRAS${Math.abs(sS) > 1 ? sub(1) : ''}`, cls('sras')),
    live(() => B.P(q.y, q.p).add(V(0.25, 0.32, 0)), () => 'E', "vec blue"),
    live(() => Math.abs(q.gap) > 20 ? B.P((q.y + EC.YF) / 2, M.Y[0]).add(V(0, 0.95, 0.5)) : null, () => q.gap < 0 ? "kesenjangan resesi" : "kesenjangan inflasi", "vec red"),
    live(() => Math.abs(q.gap) > 20 ? B.P(q.y, M.Y[0]).add(V(0, -0.85, 0)) : null, () => `<i>Y</i>${sub(1)}`, "vec blue"),
    live(() => Math.abs(q.p - EC.P0) > 2 ? B.P(M.X[0], q.p).add(V(0.75, q.p > EC.P0 ? 0.3 : -0.3, 0)) : null, () => `PL${sub(1)}`, "vec blue"));
  if (ghost) L.push(live(() => {
    if (red === 'ad' ? Math.abs(sA) < 3 : Math.abs(sS) < 3) return null;
    return B.P(...(red === 'ad' ? adAt(0) : srAt(0))).add(V(0.25, 0.25, 0));
  }, () => `${red === 'ad' ? 'AD' : 'SRAS'}${sub(0)}`, "vec grey"));
  const set = (a, s) => {
    sA = a; sS = s; q = M.eq(a, s);
    setLineThrough(B, adR, EC.YF, M.adP(EC.YF, a), -EC.b, M.X[0], M.X[1], 0.06);
    setLineThrough(B, srR, EC.YF, M.srasP(EC.YF, s), EC.d, M.X[0], M.X[1], 0.06);
    if (ghost) {
      ghost.visible = true;
      if (red === 'ad') setLineThrough(B, ghost, EC.YF, EC.P0, -EC.b, M.X[0], M.X[1], 0.03); else setLineThrough(B, ghost, EC.YF, EC.P0, EC.d, M.X[0], M.X[1], 0.03);
    }
    if (ghostAD) { setLineThrough(B, ghostAD, EC.YF, EC.P0, -EC.b, M.X[0], M.X[1], 0.03); setLineThrough(B, ghostSR, EC.YF, EC.P0, EC.d, M.X[0], M.X[1], 0.03); }
    putAt(B, pt, q.y, q.p, 0.12);
    gx.set(B.P(q.y, q.p, 0.04), B.P(q.y, M.Y[0], 0.04)); gy.set(B.P(q.y, q.p, 0.04), B.P(M.X[0], q.p, 0.04));
    // the gap stands out of the paper along the real-GDP axis, from equilibrium output to full employment
    const a0 = B.P(Math.min(q.y, EC.YF), M.Y[0]), a1 = B.P(Math.max(q.y, EC.YF), M.Y[0]);
    place(gap, a0.x, a1.x, a0.y + 0.06, a0.y + 0.42, 0, 0.7); gap.visible &&= Math.abs(q.gap) > 2;
    // the price level's move from 100, on the price axis
    const b0 = B.P(M.X[0], Math.min(q.p, EC.P0)), b1 = B.P(M.X[0], Math.max(q.p, EC.P0));
    place(pl, b0.x + 0.06, b0.x + 0.36, b0.y, b1.y, 0, 0.5); pl.visible &&= Math.abs(q.p - EC.P0) > 0.2;
  };
  set(0, 0);
  return { B, labels: L, set, eqNow: () => q };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const A = (key, title, sub) => [key, { title, sub }];

  // ---------- the opener, 3.5 and 3.6: AD falls into a recession, recovers, rises into a boom ----------
  {
    const G = adasGraph(root, asm, ST.open - 4.8, -3.6, {
      lras: A('lras', "Penawaran agregat jangka panjang", `vertikal pada output kesempatan kerja penuh, ${EC.YF}`),
      ad: A('ad', "Permintaan agregat", "C + I + G + NX pada setiap tingkat harga; di sini bergeser"),
      sras: A('sras', "Penawaran agregat jangka pendek", "ke atas: upah dan sebagian harga bersifat kaku"),
      eq: A('gap', "Kesetimbangan dan kesenjangan output", "tempat AD bertemu SRAS; jaraknya dari LRAS"),
    }, 'ad');
    labels.push(...G.labels);
    ups.push(s => G.set(M.openA(M.clk(s, 'open')), 0));
  }

  // ---------- 3.1 why AD slopes down: the spending demanded at each price level ----------
  {
    const ox = ST.why - 4.8, oy = -1.6;
    const B = board(root, ox, oy, M.X, M.Y, [0.016, 0.085], [50, 5], [100, 10]);
    const ad = asm('adcurve', root, { title: "Permintaan agregat", sub: "PDB riil yang diminta pada setiap tingkat harga" });
    setLineThrough(B, rod(ad, { r: 0.045, pal: 'ink', name: "Permintaan agregat" }), EC.YF, EC.P0, -EC.b, M.X[0], M.X[1], 0.06);
    const mv = asm('slide', root, { title: "Pergerakan sepanjang AD", sub: "tingkat harga berubah; jumlah PDB riil yang diminta menyesuaikan" });
    const pt = dot(mv, { r: 0.17, pal: 'red', name: "Tingkat harga ini" }); pt.userData.home = null;
    const gx = guide(mv), gy = guide(mv);
    // the spending itself, laid along a real-GDP axis from 0: G fixed, C, I and NX answering the price level
    const sx = ST.why - 4.8, sy = -3.9, su = 0.008, H = 0.7, z = 0.5;
    const sp = asm('spend', root, { title: "PDB riil yang diminta", sub: "C + I + G + NX: tiga komponen yang merespons tingkat harga berwarna merah" });
    const PART = [['G', 'dark', 1, "pembelian pemerintah (tetap)"], ['C', 'red', 1, "konsumsi: efek kekayaan"], ['I', 'red', 0.55, "investasi: efek suku bunga"], ['NX', 'red', 0.3, "ekspor neto: efek nilai tukar"]];
    const segs = PART.map(([k, pal, o, n]) => block(sp, pal, n, { opacity: o }));
    lines(sp, [sx, sy - 0.12, 0, sx + 1200 * su, sy - 0.12, 0, ...[0, 400, 800, 1200].flatMap(v => [sx + v * su, sy - 0.12, 0, sx + v * su, sy - 0.22, 0])], COLOR.axis);
    let p = EC.P0, d = M.demand(p), cuts = [];
    labels.push(...B.tickLabels({ xName: "PDB riil ($ miliar)", yName: "tingkat harga", skipX: [1300], skipY: [130] }),
      mark('AD', () => B.P(1255, M.adP(1255)).add(V(0.25, 0.3, 0)), 'vec'),
      live(() => B.P(M.yOf(p), p).add(V(0.3, 0.3, 0)), () => `PL ${p.toFixed(0)}`, "vec red"),
      ...[0, 400, 800, 1200].map(v => ({ cls: 'tick', html: `${v}`, at: () => V(sx + v * su + 0.1, sy - 0.42, 0) })),
      mark("PDB riil yang diminta = C + I + G + NX", () => V(sx + 600 * su, sy - 0.95, 0)),
      ...PART.map(([k], i) => live(() => cuts[i] ? V((cuts[i][0] + cuts[i][1]) / 2, i === 3 ? sy - 0.4 : sy + H + 0.35, z) : null, () => i >= 2 ? k : `${k} ${d[k].toFixed(0)}`, i ? "vec red" : "vec grey")),
      live(() => V(sx + M.yOf(p) * su + 0.2, sy + H / 2, z), () => `${M.yOf(p).toFixed(0)}`, 'board'));
    ups.push(s => {
      p = M.whyP(M.clk(s, 'why')); d = M.demand(p);
      const y = M.yOf(p);
      putAt(B, pt, y, p, 0.12);
      gx.set(B.P(y, p, 0.04), B.P(y, M.Y[0], 0.04)); gy.set(B.P(y, p, 0.04), B.P(M.X[0], p, 0.04));
      let a = 0; cuts = [];
      PART.forEach(([k], i) => { const b = a + d[k]; place(segs[i], sx + a * su, sx + b * su - 0.02, sy, sy + H, 0, z); cuts.push([sx + a * su, sx + b * su]); a = b; });
    });
  }

  // ---------- 3.2 the multipliers: each round of spending is MPC times the last; the rounds stack up ----------
  {
    const ux = 0.42, uy = 0.07, top = 110, stackX = [15.3, 16.7];
    const ghostMat = shadeMat('dark', { opacity: 0.28 });
    // one board of rounds and its stack; first: the first round's size, total: where the stack ends
    const build = (ox, oy, key, title, subt, round, sum, first, total, lead) => {
      const B = board(root, ox, oy, [0, 17], [0, top], [ux, uy], [1, 10], [20, 20]);
      const g = asm(key, root, { title, sub: subt });
      const bars = [], fly = [];
      for (let k = 0; k < M.ROUNDS; k++) {
        bars.push(block(g, k ? 'blue' : 'red', k ? `Putaran ${k + 1}: belanja dari pendapatan putaran sebelumnya` : lead));
        fly.push(block(g, k ? 'blue' : 'red', k ? "Putaran yang ditambahkan ke total" : "Putaran pertama, dalam total", { opacity: 0.85 }));
      }
      const saved = first < M.DG ? part(g, unitBox, { pal: 'dark', name: "Ditabung, tidak pernah dibelanjakan", mat: ghostMat }) : null;
      if (saved) { saved.userData.home = null; }
      guide(g, COLOR.axis).set(B.P(14.6, total, 0.05), B.P(17, total, 0.05));
      let n = 0;
      labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "$ miliar", skipY: [top] }),
        mark("putaran pengeluaran →", () => B.P(7, 0).add(V(0, -0.4, 0))), mark('total', () => B.P(16, 0).add(V(0, -0.4, 0))),
        mark(`${total.toFixed(0)}`, () => B.P(17, total).add(V(0.15, 0.2, 0)), 'vec'),
        live(() => B.P(16, Math.max(sum(Math.floor(n)), 4)).add(V(-0.3, 0.35, 0.5)), () => n >= 1 ? `${sum(Math.min(Math.ceil(n - 0.4), M.ROUNDS)).toFixed(1)}` : '', "vec blue"),
        saved ? mark(`${first.toFixed(0)} dibelanjakan, ${(M.DG - first).toFixed(0)} ditabung`, () => B.P(2.6, M.DG).add(V(0, 0.45, 0)), "vec red") : mark(`${first.toFixed(0)}`, () => B.P(0.5, first).add(V(0, 0.32, 0)), "vec red"));
      ups.push(s => {
        const c = M.clk(s, 'mult'); n = M.multN(c); const fade = M.multFade(c);
        for (let k = 0; k < M.ROUNDS; k++) {
          const h = round(k) * fade, grow = M.smooth((n - k) / 0.35), go = M.smooth((n - k - 0.35) / 0.65);
          const a = B.P(k + 0.12, 0), b = B.P(k + 0.88, h * grow);
          place(bars[k], a.x, b.x, a.y, b.y, 0, 0.3); bars[k].visible &&= n > k;
          // its copy flies from the bar to the top of the stack
          const s0 = sum(k) * fade, p0 = B.P(stackX[0], s0), p1 = B.P(stackX[1], s0 + h);
          const lx0 = a.x + (p0.x - a.x) * go, lx1 = b.x + (p1.x - b.x) * go, ly0 = a.y + (p0.y - a.y) * go;
          place(fly[k], lx0, lx1, ly0, ly0 + h * uy, 0.32, 0.62 + 0.25 * (1 - go)); fly[k].visible &&= n > k + 0.35;
        }
        if (saved) { const a = B.P(0.12, first * fade), b = B.P(0.88, M.DG * fade); place(saved, a.x, b.x, a.y, b.y, 0, 0.3); saved.visible &&= n > 0.3; }
      });
      return B;
    };
    build(ST.mult - 11.2, -3.8, 'gspend', "Pengeluaran pemerintah naik 20", `ΔG = ${M.DG}: tumpukan berakhir di ${M.DY_G.toFixed(0)}`, M.roundG, M.sumG, M.DG, M.DY_G, "Putaran 1: pembelian pemerintah");
    build(ST.mult - 0.6, -3.8, 'taxcut', "Pajak dipotong 20", `ΔT = −${M.DT}: rumah tangga membelanjakan ${(M.MPC * M.DT).toFixed(0)} darinya; tumpukan berakhir di ${M.DY_T.toFixed(0)}`, M.roundT, M.sumT, M.MPC * M.DT, M.DY_T, "Putaran 1: yang dibelanjakan rumah tangga dari pemotongan pajak");
    // the balanced budget: G and taxes both up 20
    const B = board(root, ST.mult + 9.6, -3.8, [0, 3], [-100, 110], [0.75, 0.035], [0, 20], [0, 50]);
    const bb = asm('balanced', root, { title: "Anggaran berimbang", sub: `G dan pajak sama-sama naik ${M.DG}: PDB riil naik ${M.DY_BB.toFixed(0)}` });
    [[0, M.DY_G, 'red', "G naik 20: +100"], [1, -M.DY_T, 'blue', "pajak naik 20: −80"], [2, M.DY_BB, 'dark', "bersama-sama: +20"]].forEach(([i, v, pal, n]) => {
      const a = B.P(i + 0.15, 0), b = B.P(i + 0.85, v); const m = block(bb, pal, n, { opacity: 0.9 }); place(m, a.x, b.x, a.y, b.y, 0, 0.4); m.userData.home = m.position.clone();
    });
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "Δ PDB riil" }),
      mark('+G', () => B.P(0.5, M.DY_G).add(V(0, 0.3, 0)), "vec red"), mark('+T', () => B.P(1.5, -M.DY_T).add(V(0, -0.3, 0)), "vec blue"), mark('both', () => B.P(2.5, M.DY_BB).add(V(0, 0.3, 0)), 'vec'));
  }

  // ---------- 3.3 SRAS: the price level rises, the wage stays; firms produce more ----------
  {
    const ox = ST.sras - 7.4, oy = -3.6;
    const B = board(root, ox, oy, M.X, M.Y, U, [50, 5], [100, 10]);
    const sr = asm('srcurve', root, { title: "Penawaran agregat jangka pendek", sub: "PDB riil yang ditawarkan pada setiap tingkat harga, upah nominal tetap" });
    setLineThrough(B, rod(sr, { r: 0.045, pal: 'red', name: "Penawaran agregat jangka pendek" }), EC.YF, EC.P0, EC.d, M.X[0], M.X[1], 0.06);
    const lr = asm('srlras', root, { title: "Penawaran agregat jangka panjang", sub: "output kesempatan kerja penuh, sebagai acuan" });
    setRod(rod(lr, { r: 0.03, pal: 'dark', tone: 'lo', name: "LRAS" }), B.P(EC.YF, M.Y[0], 0.04), B.P(EC.YF, M.Y[1], 0.04));
    const mv = asm('srpoint', root, { title: "Pergerakan sepanjang SRAS", sub: "tingkat harga lebih tinggi, upah nominal sama: output lebih banyak" });
    const pt = dot(mv, { r: 0.17, pal: 'blue', name: "Tingkat harga ini" }); pt.userData.home = null;
    const gx = guide(mv), gy = guide(mv);
    // the two prices firms watch: what they sell for, and what they pay for labor
    const C = board(root, ST.sras + 3.6, oy, [0, 2], [0, 120], [1.7, 0.06], [0, 10], [0, 20]);
    const wc = asm('wages', root, { title: "Tingkat harga dan upah nominal", sub: "upah ditetapkan dalam kontrak pada jangka pendek" });
    const pc = block(wc, 'blue', "Tingkat harga"), wb = block(wc, 'dark', "Upah nominal");
    { const a = C.P(1.2, 0), b = C.P(1.8, M.W0); place(wb, a.x, b.x, a.y, b.y, 0, 0.5); }
    let p = EC.P0;
    labels.push(...B.tickLabels({ xName: "PDB riil ($ miliar)", yName: "tingkat harga", skipX: [1000, 1300], skipY: [130] }), ...C.tickLabels({ xTicks: false, xName: '', yName: 'index', skipY: [120] }),
      mark('SRAS', () => B.P(1240, M.srasP(1240)).add(V(-0.2, 0.55, 0)), "vec red"), mark('LRAS', () => B.P(EC.YF, M.Y[1]).add(V(0, 0.32, 0)), "vec grey"),
      mark(`<i>Y</i>${sub('F')} = ${EC.YF}`, () => B.P(EC.YF, M.Y[0]).add(V(0, -0.5, 0))),
      mark("tingkat harga", () => C.P(0.5, 0).add(V(0, -0.4, 0))), mark("upah nominal", () => C.P(1.5, 0).add(V(0, -0.4, 0))),
      live(() => C.P(0.5, p).add(V(0, 0.35, 0.3)), () => `${p.toFixed(1)}`, "vec blue"), mark(`${M.W0}`, () => C.P(1.5, M.W0).add(V(0, 0.35, 0.3)), 'vec'),
      live(() => C.P(1, 120).add(V(0, 0.45, 0)), () => `upah riil ${M.realW(p).toFixed(1)}`, 'board'),
      live(() => B.P(M.srY(p), p).add(V(-0.9, 0.35, 0)), () => `${M.srY(p).toFixed(0)}`, "vec blue"));
    ups.push(s => {
      p = M.srP(M.clk(s, 'sras')); const y = M.srY(p);
      putAt(B, pt, y, p, 0.12);
      gx.set(B.P(y, p, 0.04), B.P(y, M.Y[0], 0.04)); gy.set(B.P(y, p, 0.04), B.P(M.X[0], p, 0.04));
      const a = C.P(0.2, 0), b = C.P(0.8, p); place(pc, a.x, b.x, a.y, b.y, 0, 0.5);
    });
  }

  // ---------- 3.4 LRAS and the production possibilities curve: growth moves both ----------
  {
    const P = board(root, ST.lras - 8.6, -3.0, [0, 14], [0, 12], [0.45, 0.45], [1, 1], [2, 2]);
    const pp = asm('ppc', root, { title: "Kemungkinan produksi", sub: "setiap titik pada kurva memakai semua sumber daya sepenuhnya" });
    const ppc = (x, g = 0) => { const s = 1 + M.GROW * g, r = 1 - (x / (M.PPC.c * s)) ** 2; return r < 0 ? 0 : M.PPC.a * s * Math.sqrt(r); };
    curve(P, pp, x => ppc(x), 0, M.PPC.c, { r: 0.045, pal: 'ink', name: "Kurva kemungkinan produksi" });
    const on = dot(pp, { r: 0.16, pal: 'blue', name: "Kesempatan kerja penuh, pada kurva" }); on.userData.home = null;
    const gr = asm('growth', root, { title: "Pertumbuhan ekonomi", sub: `sumber daya lebih banyak atau teknologi lebih baik: output potensial naik ${(100 * M.GROW).toFixed(0)}%` });
    const ppc2 = liveCurve(P, gr, { r: 0.045, pal: 'red', name: "Kurva setelah pertumbuhan" });
    const B = board(root, ST.lras + 0.2, -3.6, [800, 1300], M.Y, U, [50, 5], [100, 10]);
    const lr = asm('lrcurve', root, { title: "Penawaran agregat jangka panjang", sub: "vertikal: dalam jangka panjang output tidak bergantung pada tingkat harga" });
    setRod(rod(lr, { r: 0.05, pal: 'ink', name: "LRAS" }), B.P(EC.YF, M.Y[0], 0.05), B.P(EC.YF, M.Y[1], 0.05));
    const lr2 = rod(gr, { r: 0.05, pal: 'red', name: "LRAS setelah pertumbuhan" });
    const pY = 6;                                   // the full-employment point on the PPC: capital goods
    let u = 0, show = 0;
    labels.push(...P.tickLabels({ xName: "barang konsumsi", yName: "barang modal", skipX: [14], skipY: [12] }), ...B.tickLabels({ xName: "PDB riil ($ miliar)", yName: "tingkat harga", skipX: [1000, 1300], skipY: [130] }),
      mark('LRAS', () => B.P(EC.YF, M.Y[1]).add(V(0, 0.32, 0)), 'vec'), mark(`<i>Y</i>${sub('F')}`, () => B.P(EC.YF, M.Y[0]).add(V(0, -0.5, 0))),
      live(() => show > 0.5 ? B.P(EC.YF + (M.YF2 - EC.YF) * u, M.Y[1]).add(V(0.15, 0.7, 0)) : null, () => `LRAS${sub(2)}`, "vec red"),
      mark('PPC', () => P.P(M.PPC.c * 0.72, ppc(M.PPC.c * 0.72)).add(V(-0.3, -0.35, 0)), 'vec'),
      live(() => show > 0.5 && u > 0.3 ? P.P(M.PPC.c * 0.9, ppc(M.PPC.c * 0.9, u)).add(V(0.35, 0.3, 0)) : null, () => `PPC${sub(2)}`, "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'lras'); u = M.lrU(c); show = M.lrShow(c);
      ppc2.set(x => ppc(x, u), 0, M.PPC.c * (1 + M.GROW * u)); ppc2.visible = show > 0.02;
      lr2.visible = show > 0.02;
      const x = EC.YF + (M.YF2 - EC.YF) * u;
      setRod(lr2, B.P(x, M.Y[0], 0.07), B.P(x, M.Y[0] + (M.Y[1] - M.Y[0]) * show, 0.07));
      // the economy's point rides out with the frontier
      const s1 = 1 + M.GROW * u * (show > 0.02 ? 1 : 0); putAt(P, on, M.PPC.c * s1 * Math.sqrt(1 - (pY / M.PPC.a) ** 2), pY * s1, 0.1);
    });
  }

  // ---------- 3.6 supply shocks: SRAS moves left (stagflation), back, right ----------
  {
    const G = adasGraph(root, asm, ST.shock - 4.8, -3.6, {
      lras: A('shlras', "Penawaran agregat jangka panjang", "output pada kesempatan kerja penuh"),
      ad: A('shad', "Permintaan agregat", "tidak berubah akibat guncangan penawaran"),
      sras: A('shsras', "Penawaran agregat jangka pendek", "digeser oleh harga input, produktivitas, ekspektasi, pajak bagi produsen"),
      eq: A('sheq', "Keseimbangan dan kesenjangan", "guncangan penawaran negatif: tingkat harga lebih tinggi, output lebih rendah"),
    }, 'sras');
    labels.push(...G.labels);
    ups.push(s => G.set(0, M.shockS(M.clk(s, 'shock'))));
  }

  // ---------- 3.7 long-run self-adjustment: wages fall and SRAS slides right; then the reverse ----------
  {
    const G = adasGraph(root, asm, ST.adj - 4.8, -3.6, {
      lras: A('adjlras', "Penawaran agregat jangka panjang", "tempat semua penyesuaian berakhir"),
      ad: A('adjad', "Permintaan agregat", "turun, lalu pulih kemudian"),
      sras: A('adjsras', "Penawaran agregat jangka pendek", "bergerak seiring upah nominal menyesuaikan dengan kesenjangan"),
      eq: A('adjeq', "Keseimbangan dan kesenjangan", "kesenjangan menutup dengan sendirinya, perlahan"),
    }, 'sras');
    // the shock that starts each half is AD's; mark it moving
    let st = '';
    labels.push(...G.labels, live(() => G.B.P(1012, 127), () => st, 'board'));
    ups.push(s => {
      const c = M.clk(s, 'adj'), u = M.frac(c, M.ADJ.run);
      G.set(M.adjA(c), M.adjS(c));
      st = u < 0.06 ? "keseimbangan jangka panjang" : u < 0.16 ? "AD turun" : u < 0.22 ? "kesenjangan resesi: pengangguran tinggi" : u < 0.4 ? "upah nominal turun: SRAS bergeser ke kanan" : u < 0.5 ? "kembali ke kesempatan kerja penuh, tingkat harga lebih rendah" : u < 0.6 ? "AD naik" : u < 0.66 ? "kesenjangan inflasi: tenaga kerja langka" : u < 0.84 ? "upah nominal naik: SRAS bergeser ke kiri" : "kembali ke kesempatan kerja penuh";
    });
  }

  // ---------- 3.8 fiscal policy: G closes the gap; a boom, and G cut ----------
  {
    const G = adasGraph(root, asm, ST.fis - 6.8, -3.6, {
      lras: A('fislras', "Penawaran agregat jangka panjang", "sasarannya: output pada kesempatan kerja penuh"),
      ad: A('fisad', "Permintaan agregat", "digerakkan oleh kebijakan: pengganda dikali ΔG"),
      sras: A('fissras', "Penawaran agregat jangka pendek", 'unchanged'),
      eq: A('fiseq', "Keseimbangan dan kesenjangan", "kesenjangan yang ingin ditutup oleh kebijakan"),
    }, 'ad');
    const C = board(root, ST.fis + 4.0, -3.6, [0, 1], [-40, 40], [1.1, 0.09], [0, 10], [0, 10]);
    const gc = asm('gcol', root, { title: "Kebijakannya: perubahan G", sub: `ΔG = ±${M.POLICY_G.toFixed(0)}, AD bergeser ${M.KS.toFixed(0)} × sejauh itu` });
    const col = block(gc, 'red', "Perubahan pengeluaran pemerintah");
    let g = 0, ph = '';
    labels.push(...G.labels, ...C.tickLabels({ xTicks: false, xName: '', yName: "ΔG ($ miliar)", skipY: [40] }), live(() => G.B.P(1012, 127), () => ph, 'board'),
      live(() => Math.abs(g) > 1 ? C.P(0.5, g).add(V(0, g > 0 ? 0.35 : -0.35, 0.4)) : null, () => `${sg(g)}`, "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'fis'); g = M.fisG(c); ph = M.fisPhase(c);
      G.set(M.fisA(c), 0);
      const a = C.P(0.2, 0), b = C.P(0.8, g); place(col, a.x, b.x, Math.min(a.y, b.y), Math.max(a.y, b.y), 0, 0.5);
    });
  }

  // ---------- 3.9 automatic stabilizers: taxes and transfers lean against the cycle ----------
  {
    const B = board(root, ST.stab - 9.4, -2.8, [0, 16], [920, 1080], [0.5, 0.032], [1, 20], [4, 40]);
    const cy = asm('cycle', root, { title: "PDB riil dari waktu ke waktu", sub: "abu-abu: tanpa penstabil; hitam: dengan penstabil" });
    curve(B, cy, t => EC.YF + M.gapAt(t, 1), 0, 16, { r: 0.025, pal: 'dark', tone: 'lo', name: "Tanpa stabilisator otomatis" });
    curve(B, cy, t => EC.YF + M.gapAt(t), 0, 16, { r: 0.045, pal: 'ink', name: "Dengan stabilisator otomatis" });
    guide(cy, COLOR.axis).set(B.P(0, EC.YF, 0.03), B.P(16, EC.YF, 0.03));
    const nw = asm('now', root, { title: "Perekonomian saat ini", sub: "kesenjangan outputnya menentukan pajak dan transfer" });
    const pt = dot(nw, { r: 0.16, pal: 'blue', name: "Sekarang" }); pt.userData.home = null;
    // the change in taxes collected and transfers paid, from their level at full employment
    const C = board(root, ST.stab + 0.6, -2.8, [0, 2], [-25, 25], [1.5, 0.1], [0, 5], [0, 10]);
    const st = asm('stabilizers', root, { title: "Pajak dan transfer", sub: "tanpa undang-undang baru: bergerak bersama pendapatan dengan sendirinya" });
    const tx = block(st, 'red', "Perubahan penerimaan pajak"), tr = block(st, 'blue', "Perubahan pembayaran transfer");
    let t = 0, gap = 0;
    const dT = () => M.taxes(gap) - M.taxes(0), dTR = () => M.transfers(gap) - M.transfers(0);
    labels.push(...B.tickLabels({ xName: 'years', yName: "PDB riil ($ miliar)", skipX: [16], skipY: [1080] }), ...C.tickLabels({ xTicks: false, xName: '', yName: "perubahan ($ miliar)" }),
      mark(`<i>Y</i>${sub('F')}`, () => B.P(16, EC.YF).add(V(0.35, 0, 0)), 'vec'),
      mark('taxes', () => C.P(0.5, -25).add(V(0, -0.4, 0)), "vec red"), mark('transfers', () => C.P(1.5, -25).add(V(0, -0.4, 0)), "vec blue"),
      live(() => B.P(t, EC.YF + gap).add(V(0, gap < 0 ? -0.45 : 0.45, 0)), () => gap > 5 ? 'boom' : gap < -5 ? 'recession' : '', "vec blue"),
      live(() => C.P(0.5, dT()).add(V(0, dT() > 0 ? 0.35 : -0.35, 0.4)), () => sg(dT()), "vec red"),
      live(() => C.P(1.5, dTR()).add(V(0, dTR() > 0 ? 0.35 : -0.35, 0.4)), () => sg(dTR()), "vec blue"));
    ups.push(s => {
      t = M.stabT(M.clk(s, 'stab')); gap = M.gapAt(t);
      putAt(B, pt, t, EC.YF + gap, 0.12);
      for (const [m, v, i] of [[tx, dT(), 0], [tr, dTR(), 1]]) { const a = C.P(i + 0.2, 0), b = C.P(i + 0.8, v); place(m, a.x, b.x, Math.min(a.y, b.y), Math.max(a.y, b.y), 0, 0.5); }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
