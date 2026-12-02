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
    cvTab: { title: "동적 계획법 표", sub: `${M.LX}와(과) ${M.LY}의 최장 공통 부분 수열` },
  }, { main: 'cvTab', tileName: cellName });
  lcsHeads(cv);

  W.stage('power', [ST.power - 4, 2.6], {
    pwCalls: { title: "호출", sub: "각각 앞의 것의 절반 크기" },
    pwVals: { title: "답", sub: "돌아오는 길에 제곱" },
  }, { main: 'pwCalls', group: id => id[0] === 'r' ? 'pwVals' : 'pwCalls', tileName: (id, t) => id[0] === 'r' ? `${t.v} 반환` : t.v, edgeName: () => "호출",
    code: [{ k: 'm', lines: M.POWER, c: -1.2, r: 7.0 }] });

  const gr = W.stage('greedy', [ST.greedy - 4.8, 4.0], {
    grIv: { title: "회의 요청", sub: "회의실 하나, 종료 시각 순으로 정렬" },
  }, { main: 'grIv', tileName: (id, t) => `회의 ${t.v}`, edgeName: () => "여기부터 회의실이 빔", code: [{ k: 'm', lines: M.GREEDY, c: -0.6, r: M.IVS.length * M.IV_DY + 0.8 }] });
  gr.show(Array.from({ length: 9 }, (_, k) => ({ cls: 'val grey', html: String(2 * k), at: () => gr.W(2 * k * M.IV_SC, -1.2, 0.1) })));

  W.stage('coins', [ST.coins - 3, 1.0], {
    coBest: { title: "best[a]", sub: "a를 만드는 최소 동전 수" },
    coGreedy: { title: "탐욕적 거스름돈", sub: "가장 큰 동전부터" },
  }, { main: 'coBest', group: id => id[0] === 'g' ? 'coGreedy' : 'coBest', tileName: (id, t) => id[0] === 'b' ? `best[${id.slice(1)}] = ${t.v}` : `${t.v} 동전`,
    rows: [{ n: M.AMT + 1, c0: 0, r: 0, name: "best", asm: 'coBest' }], code: [{ k: 'm', lines: M.COIN_DP, c: -0.6, r: M.COIN_BOT + 1.6 }] });

  W.stage('fib', [ST.fib - 3.7, 2.8], {
    fbTree: { title: "fib(5)의 호출", sub: "각 원판은 호출 fib(k)" },
  }, { main: 'fbTree', tileName: (id, t) => `fib(${t.v}) 호출`, edgeName: () => "호출 수" });

  const lc = W.stage('lcs', [ST.lcs - 3, 3.0], {
    lcTab: { title: "표 L", sub: "L[i][j]: 처음 i글자와 처음 j글자에 대한 답" },
  }, { main: 'lcTab', tileName: cellName, code: [{ k: 'm', lines: M.LCS, c: -0.6, r: M.LX.length + 1.4 }] });
  lcsHeads(lc);

  const ks = W.stage('knap', [ST.knap - 3.5, 2.0], {
    ksTab: { title: "표 K", sub: "K[i][c]: 처음 i개의 물건으로 용량 c에서 얻는 최대 가치" },
  }, { main: 'ksTab', tileName: id => `K[${id.slice(1).replace('_', '][')}]`, code: [{ k: 'm', lines: M.KNAP, c: -0.6, r: M.ITEMS.length + 1.6 }] });
  ks.show([...Array.from({ length: M.CAP + 1 }, (_, c) => ({ cls: 'val grey', html: String(c), at: () => ks.W(c, -0.85, 0.1) })),
    ...M.ITEMS.map(([n, w, v], k) => ({ cls: 'val grey', html: `${n}: ${w} kg, $${v}`, at: () => ks.W(-2.0, k + 1, 0.1) }))]);

  W.stage('pnp', [ST.pnp - 3.75, 1.4], {
    npGraph: { title: "3-색칠 퍼즐", sub: "풀기는 어렵고, 확인은 빠름" },
  }, { main: 'npGraph', tileName: (id, t) => `정점 ${t.v}`, edgeName: () => "간선: 양 끝의 색이 달라야 함", code: [{ k: 'm', lines: M.VERIFY, c: -0.6, r: 4.6 }] });

  return W.done();
}
