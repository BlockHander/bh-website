// The figure: one scene per idea, spread along +x. Three replay a program as Python ran it (../py.js). The search and
// sort scenes replay what their programs printed: a binary search halving its range, and the bars of a list moving
// pass by pass as each sort moved them. The growth scene draws step counts against n on graph paper.
// Color code: red is what the step just changed (the probe, the bars that moved, the fastest-growing curve); blue the
// part a sort has finished (or just merged), and n log n.
import * as THREE from 'three';
import { part, box, shadeMat, V } from '../engine/parts.js';
import { graphBoard, curve, dot } from '../kit.js';
import { memory, pyLabels } from '../py.js';
import * as M from './model.js';

export const ST = { linear: 0, binary: 30, selection: 60, insertion: 90, merge: 120, grow: 150, pairs: 180, practice: 210 };
const mark = (cls, html, at) => ({ cls, html, at });
const live = (cls, at, text) => ({ cls, html: '', at, text });
// the line of a program that prints (the figure lights it on each step)
const printLine = t => t.code.findIndex(l => l.trim().startsWith('print('));

export function buildWorld(E) {
  const { asm } = E;
  const root = new THREE.Group(); E.scene.add(root);
  const labels = [], ups = [];
  const red = shadeMat('red'), blue = shadeMat('blue'), paper = shadeMat('paper'), base = shadeMat('base');
  const LAYOUT = { practice: { frames: [-0.2, 3.8], heap: [0.3, 1.2] } };
  for (const key of M.MEM) memory(E, root, labels, ups, { key, X: ST[key], trace: M.T[key], U: s => M.U(s, key), shown: M.shown,
    code: [-5.2, 3.6], frames: [-0.9, 3.8], heap: [2.0, 3.8], console: [-5.2, -0.6, 4.6, 2.0], ...LAYOUT[key] });

  // ---------- 7.1 binary search: the range [lo, hi] shrinks by half at each probe of mid ----------
  {
    const X = ST.binary, N = M.NUMS, TW = 0.9, Y = -2.9, tx = i => X - (N.length - 1) * TW / 2 + 0.4 + i * TW;
    let at = M.binAt(0);
    labels.push(...pyLabels(M.T.binary.code, [X - 5.2, 4.4], { now: () => 4 }));
    const g = asm('sorted', root, { title: "nums", sub: `senarai terisih berisi ${N.length} item` });
    const tiles = N.map((v, i) => part(g, box(0.82, 0.7, 0.35, 0.05), { pal: 'paper', name: `nums[${i}]: ${v}`, pos: [tx(i), Y, 0] }));
    const tm = tiles.map(() => paper);
    labels.push(...N.map((v, i) => mark('val', String(v), () => V(tiles[i].position.x, tiles[i].position.y, 0.25))),
      ...N.map((_, i) => mark('val grey', String(i), () => V(tx(i), Y - 0.62, 0))),
      live('val blue', () => V(tx(at.P.lo), Y + 0.95, 0), () => 'lo'), live('val blue', () => V(tx(at.P.hi), Y + 0.95, 0), () => 'hi'),
      live("val merah", () => V(tx(at.P.mid), Y + 1.35, 0), () => 'mid'),
      live("val merah", () => V(X + 2.6, Y + 3.0, 0), () => `nums[${at.P.mid}] = ${at.P.v}: ${at.P.v === M.TARGET ? `menemui ${M.TARGET} pada indeks ${at.P.mid}` : at.P.v < M.TARGET ? `kurang daripada ${M.TARGET}, jadi lo = ${at.P.mid + 1}` : `lebih daripada ${M.TARGET}, jadi hi = ${at.P.mid - 1}`}`),
      mark('val', `target ${M.TARGET}`, () => V(X + 2.6, Y + 3.6, 0)));
    ups.push(s => {
      at = M.binAt(M.U(s, 'binary'));
      const { P, p } = at;
      tiles.forEach((t, i) => {
        const inside = i >= P.lo && i <= P.hi, w = i === P.mid && p > 0.5 ? red : inside ? paper : base;
        if (w !== tm[i]) t.material = tm[i] = w;
        t.position.y = Y + (i === P.mid ? 0.3 * p : 0) - (inside ? 0 : 0.15);
      });
    });
  }

  // ---------- 7.2–7.4 sorts: one bar per value, its height the value; bars slide to where each pass put them ----------
  for (const key of M.SORTED) {
    const X = ST[key], states = M.SORTS[key], n = states[0].xs.length, BW = 0.62, Y = -3.0, H = 0.5;
    const bx = i => X + 0.4 + i * (BW + 0.12);
    let at = M.seqAt(0, states.length);
    const t = M.T[key];
    labels.push(...pyLabels(t.code, [X - 5.4, 4.4], { now: () => printLine(t) }));
    const g = asm(`Bar ${key}`, root, { title: "Senarai", sub: "setiap bar ialah satu item; ketinggiannya ialah nilai" });
    const vals = [...states[0].xs].sort((a, b) => a - b);
    const bars = vals.map(v => part(g, box(BW, v * H, 0.35, 0.04), { pal: 'paper', name: `nilai ${v}`, pos: [0, Y + v * H / 2, 0] }));
    const bm = bars.map(() => paper);
    const pos = (k, v) => states[k].xs.indexOf(v);
    labels.push(...vals.map((v, j) => live('val', () => V(bars[j].position.x, Y + v * H + 0.25, 0), () => String(v))),
      ...Array.from({ length: n }, (_, i) => mark('val grey', String(i), () => V(bx(i), Y - 0.35, 0))),
      live('val', () => V(bx(0) + 2.6, Y + 5.3, 0), () => at.k === 0 ? 'before' : key === 'merge' ? `gabungan ${at.k}: xs[${states[at.k].done[0]}:${states[at.k].done[1]}] terisih` : `selepas pusingan ${at.k}`));
    ups.push(s => {
      at = M.seqAt(M.U(s, key), states.length);
      const { k, p } = at, S = states[k];
      vals.forEach((v, j) => {
        const a = pos(Math.max(0, k - 1), v), b = pos(k, v), moved = k > 0 && a !== b;
        bars[j].position.x = bx(a + (b - a) * p);
        const inDone = S.done && b >= S.done[0] && b < S.done[1];
        const w = moved ? red : inDone ? blue : paper;
        if (w !== bm[j]) bars[j].material = bm[j] = w;
      });
    });
  }

  // ---------- 7.5 growth: steps against n for log n, n, n log n and n² ----------
  {
    const X = ST.grow, B = graphBoard(root, { at: [X - 4.2, -2.6, -0.4], x: [0, 10], y: [0, 40], unit: [0.8, 0.15], grid: [1, 5], ticks: [2, 10], axes: true });
    const g = asm('curves', root, { title: "Langkah berbanding n", sub: "bagaimana kerja bertambah dengan input" });
    M.CURVES.forEach(C => curve(B, g, C.f, 0.5, 10, { pal: C.pal, name: `${C.name}: ${C.what}` }));
    const dg = asm('n', root, { title: "Satu n", sub: "langkah yang diambil oleh setiap satu pada saiz ini" });
    const dots = M.CURVES.map(C => dot(dg, { pal: C.pal, name: `${C.name} pada n ini` }));
    let at = M.growAt(0);
    labels.push(...B.tickLabels({ xName: 'n', yName: 'steps' }),
      ...M.CURVES.map(C => mark(C.pal === 'ink' ? 'val' : `val ${C.pal}`, C.name, () => { const xe = Math.min(10, [10, 10, 10, Math.sqrt(40)][M.CURVES.indexOf(C)]); return B.P(xe, Math.min(40, C.f(xe)), 0).add(V(0.5, 0.15, 0)); })),
      live('val', () => B.P(at.n, 0).add(V(0, -0.6, 0)), () => `n = ${at.n.toFixed(1)}`));
    ups.push(s => {
      at = M.growAt(M.U(s, 'grow'));
      M.CURVES.forEach((C, i) => { const y = C.f(at.n); dots[i].visible = y <= 40; dots[i].position.copy(B.P(at.n, Math.min(40, y), 0.06)); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
