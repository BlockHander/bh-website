// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Calls, intervals and
// table cells are paper tiles; a call tree is discs joined by rods; the coloring puzzle is a graph.
// Color code: red is what the step is about (the call returning, the interval or cell being decided, the edge being
// checked); blue the second quantity (the values it reads, the chosen intervals, the answer). Dark is what is ruled out
// (an overlapping interval, a repeated call). On 7.7 the three colors of the puzzle are red, blue and dark.
import { stager } from '../algo.js';
import * as M from './model.js';

export const ST = { cover: 0, power: 40, greedy: 80, coins: 120, fib: 160, lcs: 200, knap: 240, pnp: 280 };
export const ORDER = Object.keys(ST);
const cellName = id => `L[${id.slice(1).replace('_', '][')}]`;

// the letters along an LCS table's top and left
function lcsHeads(S) {
  S.show([...[...M.LY].map((ch, j) => ({ cls: 'val grey', html: ch, at: () => S.W(j + 1, -0.85, 0.1) })),
    ...[...M.LX].map((ch, i) => ({ cls: 'val grey', html: ch, at: () => S.W(-0.9, i + 1, 0.1) }))]);
}

export function buildWorld(E) {
  const W = stager(E, ST, M);
  const cv = W.stage('cover', [ST.cover - 3, 3.5], {
    cvTab: { title: "Jadual pengaturcaraan dinamik", sub: `subjujukan sepunya terpanjang bagi ${M.LX} dan ${M.LY}` },
  }, { main: 'cvTab', tileName: cellName });
  lcsHeads(cv);

  W.stage('power', [ST.power - 4, 2.6], {
    pwCalls: { title: "Panggilan", sub: "setiap satu separuh saiz yang sebelumnya" },
    pwVals: { title: "Jawapan", sub: "dikuasaduakan semasa naik semula" },
  }, { main: 'pwCalls', group: id => id[0] === 'r' ? 'pwVals' : 'pwCalls', tileName: (id, t) => id[0] === 'r' ? `Memulangkan ${t.v}` : t.v, edgeName: () => "Satu panggilan",
    code: [{ k: 'm', lines: M.POWER, c: -1.2, r: 7.0 }] });

  const gr = W.stage('greedy', [ST.greedy - 4.8, 4.0], {
    grIv: { title: "Permintaan mesyuarat", sub: "satu bilik, diisih mengikut masa tamat" },
  }, { main: 'grIv', tileName: (id, t) => `Mesyuarat ${t.v}`, edgeName: () => "Bilik bebas dari sini", code: [{ k: 'm', lines: M.GREEDY, c: -0.6, r: M.IVS.length * M.IV_DY + 0.8 }] });
  gr.show(Array.from({ length: 9 }, (_, k) => ({ cls: 'val grey', html: String(2 * k), at: () => gr.W(2 * k * M.IV_SC, -1.2, 0.1) })));

  W.stage('coins', [ST.coins - 3, 1.0], {
    coBest: { title: "best[a]", sub: "syiling paling sedikit yang membentuk a" },
    coGreedy: { title: "Pertukaran tamak", sub: "syiling terbesar dahulu" },
  }, { main: 'coBest', group: id => id[0] === 'g' ? 'coGreedy' : 'coBest', tileName: (id, t) => id[0] === 'b' ? `best[${id.slice(1)}] = ${t.v}` : `Syiling ${t.v}`,
    rows: [{ n: M.AMT + 1, c0: 0, r: 0, name: "terbaik", asm: 'coBest' }], code: [{ k: 'm', lines: M.COIN_DP, c: -0.6, r: M.COIN_BOT + 1.6 }] });

  W.stage('fib', [ST.fib - 3.7, 2.8], {
    fbTree: { title: "Panggilan bagi fib(5)", sub: "setiap cakera ialah satu panggilan fib(k)" },
  }, { main: 'fbTree', tileName: (id, t) => `Satu panggilan fib(${t.v})`, edgeName: () => "Panggilan" });

  const lc = W.stage('lcs', [ST.lcs - 3, 3.0], {
    lcTab: { title: "Jadual L", sub: "L[i][j]: jawapan untuk i huruf pertama dan j huruf pertama" },
  }, { main: 'lcTab', tileName: cellName, code: [{ k: 'm', lines: M.LCS, c: -0.6, r: M.LX.length + 1.4 }] });
  lcsHeads(lc);

  const ks = W.stage('knap', [ST.knap - 3.5, 2.0], {
    ksTab: { title: "Jadual K", sub: "K[i][c]: nilai terbaik daripada i item pertama dalam kapasiti c" },
  }, { main: 'ksTab', tileName: id => `K[${id.slice(1).replace('_', '][')}]`, code: [{ k: 'm', lines: M.KNAP, c: -0.6, r: M.ITEMS.length + 1.6 }] });
  ks.show([...Array.from({ length: M.CAP + 1 }, (_, c) => ({ cls: 'val grey', html: String(c), at: () => ks.W(c, -0.85, 0.1) })),
    ...M.ITEMS.map(([n, w, v], k) => ({ cls: 'val grey', html: `${n}: ${w} kg, $${v}`, at: () => ks.W(-2.0, k + 1, 0.1) }))]);

  W.stage('pnp', [ST.pnp - 3.75, 1.4], {
    npGraph: { title: "Teka-teki pewarnaan-3", sub: "sukar diselesaikan, cepat disemak" },
  }, { main: 'npGraph', tileName: (id, t) => `Bucu ${t.v}`, edgeName: () => "Satu tepi: hujung-hujungnya mesti berbeza", code: [{ k: 'm', lines: M.VERIFY, c: -0.6, r: 4.6 }] });

  return W.done();
}
