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
    cvTab: { title: "一张动态规划表", sub: `${M.LX} 和 ${M.LY} 的最长公共子序列` },
  }, { main: 'cvTab', tileName: cellName });
  lcsHeads(cv);

  W.stage('power', [ST.power - 4, 2.6], {
    pwCalls: { title: "这些调用", sub: "每一个的规模都是上一个的一半" },
    pwVals: { title: "这些答案", sub: "返回时逐层平方" },
  }, { main: 'pwCalls', group: id => id[0] === 'r' ? 'pwVals' : 'pwCalls', tileName: (id, t) => id[0] === 'r' ? `返回 ${t.v}` : t.v, edgeName: () => "一次调用",
    code: [{ k: 'm', lines: M.POWER, c: -1.2, r: 7.0 }] });

  const gr = W.stage('greedy', [ST.greedy - 4.8, 4.0], {
    grIv: { title: "会议申请", sub: "一间会议室，按结束时间排序" },
  }, { main: 'grIv', tileName: (id, t) => `会议 ${t.v}`, edgeName: () => "会议室从这里起空闲", code: [{ k: 'm', lines: M.GREEDY, c: -0.6, r: M.IVS.length * M.IV_DY + 0.8 }] });
  gr.show(Array.from({ length: 9 }, (_, k) => ({ cls: 'val grey', html: String(2 * k), at: () => gr.W(2 * k * M.IV_SC, -1.2, 0.1) })));

  W.stage('coins', [ST.coins - 3, 1.0], {
    coBest: { title: "best[a]", sub: "凑出 a 所需的最少硬币数" },
    coGreedy: { title: "贪心找零", sub: "先取最大的硬币" },
  }, { main: 'coBest', group: id => id[0] === 'g' ? 'coGreedy' : 'coBest', tileName: (id, t) => id[0] === 'b' ? `best[${id.slice(1)}] = ${t.v}` : `一枚 ${t.v} 的硬币`,
    rows: [{ n: M.AMT + 1, c0: 0, r: 0, name: "best", asm: 'coBest' }], code: [{ k: 'm', lines: M.COIN_DP, c: -0.6, r: M.COIN_BOT + 1.6 }] });

  W.stage('fib', [ST.fib - 3.7, 2.8], {
    fbTree: { title: "fib(5) 的调用", sub: "每个圆盘是一次调用 fib(k)" },
  }, { main: 'fbTree', tileName: (id, t) => `一次调用 fib(${t.v})`, edgeName: () => "调用" });

  const lc = W.stage('lcs', [ST.lcs - 3, 3.0], {
    lcTab: { title: "表 L", sub: "L[i][j]：前 i 个字母与前 j 个字母的答案" },
  }, { main: 'lcTab', tileName: cellName, code: [{ k: 'm', lines: M.LCS, c: -0.6, r: M.LX.length + 1.4 }] });
  lcsHeads(lc);

  const ks = W.stage('knap', [ST.knap - 3.5, 2.0], {
    ksTab: { title: "表 K", sub: "K[i][c]：前 i 件物品在容量 c 下的最大价值" },
  }, { main: 'ksTab', tileName: id => `K[${id.slice(1).replace('_', '][')}]`, code: [{ k: 'm', lines: M.KNAP, c: -0.6, r: M.ITEMS.length + 1.6 }] });
  ks.show([...Array.from({ length: M.CAP + 1 }, (_, c) => ({ cls: 'val grey', html: String(c), at: () => ks.W(c, -0.85, 0.1) })),
    ...M.ITEMS.map(([n, w, v], k) => ({ cls: 'val grey', html: `${n}：${w} kg，$${v}`, at: () => ks.W(-2.0, k + 1, 0.1) }))]);

  W.stage('pnp', [ST.pnp - 3.75, 1.4], {
    npGraph: { title: "一道 3-着色谜题", sub: "求解难，检验快" },
  }, { main: 'npGraph', tileName: (id, t) => `顶点 ${t.v}`, edgeName: () => "一条边：它的两端必须不同", code: [{ k: 'm', lines: M.VERIFY, c: -0.6, r: 4.6 }] });

  return W.done();
}
