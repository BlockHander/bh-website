// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Lists are rows of
// paper slots holding value tiles; recursion trees are paper discs joined by ink rods; growth is drawn on graph paper.
// Color code: red is the step being counted (the element compared, the pair counted, the level being added, the
// curve of the function analyzed); blue the second quantity (the other pointer, the answer found, the bound c·g(n)).
// Dark is what a search has ruled out. Every film loops on its run (model.js), so nothing jumps.
import { stager } from '../algo.js';
import { graphBoard, curve, dot, rod, setRod, putAt, V } from '../kit.js';
import * as M from './model.js';

export const ST = { cover: 0, count: 40, growth: 80, bigo: 120, cases: 160, recur: 200, master: 240, amort: 280 };
export const ORDER = Object.keys(ST);
const fmt = (x, n = 0) => (+x.toFixed(n)).toLocaleString('en-US');

export function buildWorld(E) {
  const W = stager(E, ST, M);

  // ---------- opener: linear against binary search ----------
  W.stage('cover', [ST.cover - 7, 1.6], {
    cLin: { title: "Carian linear", sub: "satu unsur pada satu masa, dari hadapan" },
    cBin: { title: "Carian binari", sub: "bahagian tengah bagi yang tinggal, membahagikannya dua" },
  }, { main: 'cLin', group: id => id[0] === 'b' ? 'cBin' : 'cLin', ptrAsm: 'cBin',
    rows: [{ n: M.COVER_A.length, c0: 0, r: 0, asm: 'cLin' }, { n: M.COVER_A.length, c0: 0, r: M.ROW2, asm: 'cBin' }] });

  // ---------- 1.1 every pair, once ----------
  W.stage('count', [ST.count - 4.4, 3.4], {
    ctList: { title: "Senarai a", sub: `n = ${M.PAIRS_N} unsur` },
    ctPairs: { title: "Pasangan yang dikira", sub: "satu jubin bagi setiap (i, j) dengan i < j" },
  }, { main: 'ctList', group: id => id[0] === 'p' ? 'ctPairs' : 'ctList', tileName: id => id[0] === 'p' ? `Pasangan (${id.slice(1).replace('_', ', ')})` : "Elemen",
    rows: [{ n: M.PAIRS_N, c0: 0, r: 0, name: 'a', asm: 'ctList' }],
    code: [{ k: 'm', lines: M.PAIRS, c: M.PAIRS_N + 1.2, r: 1.8 }] });

  // ---------- 1.2 growth rates ----------
  {
    const S = W.scene('growth', {
      gBoard: { title: "Langkah berbanding saiz input", sub: "lima kadar pertumbuhan yang lazim" },
      gN: { title: "Saiz input n", sub: "bergerak dari 1 hingga 20" },
    });
    const g = S.ASM.gBoard, B = graphBoard(g, { at: [ST.growth - 4.5, -4.5, 0], x: M.GROWTH_X, y: M.GROWTH_Y, unit: [0.45, 0.075], grid: [2, 20], ticks: [4, 20] });
    const hue = { log: 'dark', lin: 'ink', nlog: 'blue', sq: 'red', exp: 'red' };
    M.GROWTH.forEach(G => curve(B, g, G.f, G.k === 'log' ? 1 : 0, 20, { pal: hue[G.k], name: G.name, r: 0.04 }));
    const dots = M.GROWTH.map(G => dot(S.ASM.gN, { r: 0.12, pal: hue[G.k], name: `${G.name} pada n ini` }));
    dots.forEach(d => d.userData.home = null);
    const line = rod(S.ASM.gN, { r: 0.02, pal: 'dark', tone: 'lo', name: "n semasa" });
    let n = 10;
    // each curve's name where it leaves the board (or at its right end)
    const tagAt = G => { let x = 20; while (G.f(x) > M.GROWTH_Y[1]) x -= 0.05; return B.P(x, G.f(x)).add(V(0.25, 0.25, 0.1)); };
    S.show([...B.tickLabels({ xName: 'n', yName: 'steps' }), ...M.GROWTH.map(G => ({ cls: 'mark', html: G.name, at: () => tagAt(G) }))]);
    S.up(s => {
      n = M.growthN(s);
      M.GROWTH.forEach((G, i) => { const y = G.f(n); dots[i].visible = y <= M.GROWTH_Y[1]; putAt(B, dots[i], n, Math.min(y, M.GROWTH_Y[1])); });
      setRod(line, B.P(n, 0, 0.02), B.P(n, M.GROWTH_Y[1], 0.02));
    });
  }

  // ---------- 1.3 Big-O, Ω, Θ ----------
  {
    const S = W.scene('bigo', {
      bF: { title: "f(n) = 3n² + 5n + 2", sub: "fungsi yang dianalisis" },
      bHi: { title: `${M.BIG.hi}n²: batas atas`, sub: `di atas f bermula dari n₀ = ${M.BIG_N0}: f ialah O(n²)` },
      bLo: { title: `${M.BIG.lo}n²: batas bawah`, sub: "di bawah f untuk setiap n ≥ 1: f ialah Ω(n²)" },
      bN0: { title: "n₀", sub: "dari sini ke atas, batas itu benar" },
    });
    const B = graphBoard(S.ASM.bF, { at: [ST.bigo - 4.5, -4.2, 0], x: M.BIG_X, y: M.BIG_Y, unit: [0.9, 0.02], grid: [1, 50], ticks: [1, 100] });
    curve(B, S.ASM.bF, M.bigF, 0, 10, { pal: 'red', name: 'f(n)', r: 0.05 });
    curve(B, S.ASM.bHi, n => M.BIG.hi * n * n, 0, 10, { pal: 'blue', name: `${M.BIG.hi}n²`, r: 0.04 });
    curve(B, S.ASM.bLo, n => M.BIG.lo * n * n, 0, 10, { pal: 'dark', name: `${M.BIG.lo}n²`, r: 0.04 });
    const n0 = rod(S.ASM.bN0, { r: 0.025, pal: 'ink', tone: 'mid', name: "n₀" }); setRod(n0, B.P(M.BIG_N0, 0, 0.03), B.P(M.BIG_N0, M.BIG_Y[1], 0.03));
    const dF = dot(S.ASM.bF, { r: 0.13, pal: 'red', name: 'f(n)' }), dH = dot(S.ASM.bHi, { r: 0.11, pal: 'blue', name: `${M.BIG.hi}n²` });
    dF.userData.home = dH.userData.home = null;
    const top = n => Math.min(M.BIG_Y[1] - 8, M.BIG.hi * n * n);
    S.show([...B.tickLabels({ xName: 'n', yName: 'steps' }),
      { cls: 'mark', html: 'f(n)', at: () => B.P(9.0, M.bigF(9.0) - 20).add(V(0.5, -0.3, 0.1)) },
      { cls: 'mark', html: `${M.BIG.hi}n²`, at: () => B.P(9.9, M.BIG_Y[1] - 6, 0.1).add(V(0.3, 0, 0)) },
      { cls: 'mark', html: `${M.BIG.lo}n²`, at: () => B.P(10, 300, 0.1).add(V(0.3, 0, 0)) },
      { cls: 'mark', html: `n₀ = ${M.BIG_N0}`, at: () => B.P(M.BIG_N0, M.BIG_Y[1], 0.1).add(V(0, 0.3, 0)) }]);
    S.up(s => { const n = M.bigN(s); putAt(B, dF, n, Math.min(M.bigF(n), M.BIG_Y[1])); putAt(B, dH, n, top(n)); dH.visible = M.BIG.hi * n * n <= M.BIG_Y[1]; dF.visible = M.bigF(n) <= M.BIG_Y[1]; });
  }

  // ---------- 1.4 best, worst, average ----------
  W.stage('cases', [ST.cases - 4.6, 1.6], {
    csList: { title: "Senarai a", sub: "dicari dari hadapan" },
    csT: { title: "Sasaran", sub: "pertama, terakhir, kemudian tiada" },
  }, { main: 'csList', group: id => id === 't' ? 'csT' : 'csList', rows: [{ n: M.CASE_A.length, c0: 0, r: 0, name: 'a', asm: 'csList' }],
    code: [{ k: 'm', lines: M.LINEAR, c: -1.0, r: 2.4 }] });

  // ---------- 1.5 the recursion tree ----------
  W.stage('recur', [ST.recur - 5.6, 3.0], {
    rcTree: { title: "Pokok rekursi", sub: "isihan gabung pada n = 8: setiap nod ialah satu panggilan, saiznya di dalam" },
  }, { main: 'rcTree', tileName: (id, t) => t.v > 1 ? `Satu panggilan pada ${t.v} unsur` : "Satu panggilan pada 1 unsur", edgeName: () => "Satu panggilan rekursif" });

  // ---------- 1.6 the master theorem ----------
  {
    const S = W.stage('master', [ST.master - M.MASTER_GAP, 2.2], {
      msLeaf: { title: M.MASTER[0].src, sub: `a = 4 > b^d = 2: ${M.MASTER[0].ans}` },
      msEven: { title: M.MASTER[1].src, sub: `a = 2 = b^d = 2: ${M.MASTER[1].ans}` },
      msRoot: { title: M.MASTER[2].src, sub: `a = 2 < b^d = 4: ${M.MASTER[2].ans}` },
    }, { main: 'msLeaf', group: id => id.startsWith('even') ? 'msEven' : id.startsWith('root') ? 'msRoot' : 'msLeaf', tileName: id => `Aras ${id.slice(-1)}: kerjanya` });
    S.show(M.MASTER.map((R, g) => ({ cls: 'board', html: R.src, at: () => S.W(g * M.MASTER_GAP - 1.8, -1.3, 0.1) })));
  }

  // ---------- 1.7 amortized: the doubling array ----------
  W.stage('amort', [ST.amort - 6.6, 1.2], {
    amArr: { title: "Tatasusunan dinamik", sub: "kapasiti berganda dua apabila penuh" },
  }, { main: 'amArr', rows: [{ k: 's', n: 16, c0: 0, r: 0, name: "data", asm: 'amArr' }],
    code: [{ k: 'm', lines: M.APPEND, c: 0, r: 3.6 }] });

  return W.done();
}
export { fmt };
