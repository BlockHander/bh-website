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
    cvTab: { title: "एक डायनामिक प्रोग्रामिंग टेबल", sub: `${M.LX} और ${M.LY} की सबसे लंबी उभयनिष्ठ सबसीक्वेंस` },
  }, { main: 'cvTab', tileName: cellName });
  lcsHeads(cv);

  W.stage('power', [ST.power - 4, 2.6], {
    pwCalls: { title: "कॉल", sub: "हर एक पिछली से आधी" },
    pwVals: { title: "उत्तर", sub: "ऊपर लौटते हुए वर्ग किए गए" },
  }, { main: 'pwCalls', group: id => id[0] === 'r' ? 'pwVals' : 'pwCalls', tileName: (id, t) => id[0] === 'r' ? `लौटाया ${t.v}` : t.v, edgeName: () => "एक कॉल",
    code: [{ k: 'm', lines: M.POWER, c: -1.2, r: 7.0 }] });

  const gr = W.stage('greedy', [ST.greedy - 4.8, 4.0], {
    grIv: { title: "मीटिंग अनुरोध", sub: "एक कमरा, समाप्ति समय के क्रम में" },
  }, { main: 'grIv', tileName: (id, t) => `मीटिंग ${t.v}`, edgeName: () => "यहाँ से कमरा खाली", code: [{ k: 'm', lines: M.GREEDY, c: -0.6, r: M.IVS.length * M.IV_DY + 0.8 }] });
  gr.show(Array.from({ length: 9 }, (_, k) => ({ cls: 'val grey', html: String(2 * k), at: () => gr.W(2 * k * M.IV_SC, -1.2, 0.1) })));

  W.stage('coins', [ST.coins - 3, 1.0], {
    coBest: { title: "best[a]", sub: "a बनाने वाले सबसे कम सिक्के" },
    coGreedy: { title: "ग्रीडी छुट्टे", sub: "सबसे बड़ा सिक्का पहले" },
  }, { main: 'coBest', group: id => id[0] === 'g' ? 'coGreedy' : 'coBest', tileName: (id, t) => id[0] === 'b' ? `best[${id.slice(1)}] = ${t.v}` : `एक ${t.v} का सिक्का`,
    rows: [{ n: M.AMT + 1, c0: 0, r: 0, name: "best", asm: 'coBest' }], code: [{ k: 'm', lines: M.COIN_DP, c: -0.6, r: M.COIN_BOT + 1.6 }] });

  W.stage('fib', [ST.fib - 3.7, 2.8], {
    fbTree: { title: "fib(5) की कॉलें", sub: "हर डिस्क एक कॉल fib(k) है" },
  }, { main: 'fbTree', tileName: (id, t) => `एक कॉल fib(${t.v})`, edgeName: () => "कॉल" });

  const lc = W.stage('lcs', [ST.lcs - 3, 3.0], {
    lcTab: { title: "टेबल L", sub: "L[i][j]: पहले i अक्षरों और पहले j अक्षरों का उत्तर" },
  }, { main: 'lcTab', tileName: cellName, code: [{ k: 'm', lines: M.LCS, c: -0.6, r: M.LX.length + 1.4 }] });
  lcsHeads(lc);

  const ks = W.stage('knap', [ST.knap - 3.5, 2.0], {
    ksTab: { title: "टेबल K", sub: "K[i][c]: क्षमता c में पहली i वस्तुओं से सर्वोत्तम मूल्य" },
  }, { main: 'ksTab', tileName: id => `K[${id.slice(1).replace('_', '][')}]`, code: [{ k: 'm', lines: M.KNAP, c: -0.6, r: M.ITEMS.length + 1.6 }] });
  ks.show([...Array.from({ length: M.CAP + 1 }, (_, c) => ({ cls: 'val grey', html: String(c), at: () => ks.W(c, -0.85, 0.1) })),
    ...M.ITEMS.map(([n, w, v], k) => ({ cls: 'val grey', html: `${n}: ${w} kg, $${v}`, at: () => ks.W(-2.0, k + 1, 0.1) }))]);

  W.stage('pnp', [ST.pnp - 3.75, 1.4], {
    npGraph: { title: "एक 3-कलरिंग पहेली", sub: "हल करना कठिन, जाँचना तेज़" },
  }, { main: 'npGraph', tileName: (id, t) => `वर्टेक्स ${t.v}`, edgeName: () => "एक एज: इसके सिरे अलग होने चाहिए", code: [{ k: 'm', lines: M.VERIFY, c: -0.6, r: 4.6 }] });

  return W.done();
}
