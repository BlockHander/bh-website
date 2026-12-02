// The figure: one scene per idea, spread along +x, the camera flying between them page by page. An array is a row of
// paper slots holding value tiles, and every sort moves the tiles; heapsort also draws its heap as a tree of discs;
// the lower bound is a decision tree; the comparison race is a bar per sort.
// Color code: red is what the step is about (the pivot, the key being inserted, the element merged, the comparison
// made); blue the second quantity (the part known smaller than the pivot, the sorted part, the output). Dark is the
// part known not smaller than the pivot, or a run that loses the race.
import { stager } from '../algo.js';
import { V } from '../kit.js';
import * as M from './model.js';

export const ST = { cover: 0, insertion: 40, merge: 80, quick: 120, worst: 160, heapsort: 200, bound: 240, radix: 280, race: 320 };
export const ORDER = Object.keys(ST);
const el = (id, t) => `元素 ${t.v}`;

export function buildWorld(E) {
  const W = stager(E, ST, M);
  W.stage('cover', [ST.cover - 4, 0.8], {
    cvArr: { title: "圍繞樞紐做分割", sub: `樞紐 ${M.PART.at(-1)}:較小的在左,其餘在右` },
  }, { main: 'cvArr', tileName: el, rows: [{ n: M.PART.length, c0: 0, r: 0, name: 'a', asm: 'cvArr' }], code: [{ k: 'm', lines: M.PARTITION, c: -0.6, r: 3.0 }] });

  W.stage('insertion', [ST.insertion - 2.5, 1.2], {
    isArr: { title: "插入排序", sub: "每個鍵都向左移,越過比它大的鍵" },
  }, { main: 'isArr', tileName: el, rows: [{ n: M.INS.length, c0: 0, r: 0, name: 'a', asm: 'isArr' }], code: [{ k: 'm', lines: M.INSERTION, c: -0.6, r: 2.0 }] });

  W.stage('merge', [ST.merge - 4.5, 2.2], {
    mgIn: { title: "兩個已排序的半部", sub: "左與右,各自都已排序" },
    mgOut: { title: "合併後的輸出", sub: "每次都取最前面較小的元素" },
  }, { main: 'mgIn', tileName: el, rows: [{ n: 4, c0: 0, r: 0, name: 'left', asm: 'mgIn' }, { n: 4, c0: M.M_GAP, r: 0, name: 'right', asm: 'mgIn' }, { n: 8, c0: 0, r: M.M_OUT, name: 'out', asm: 'mgOut' }],
    code: [{ k: 'm', lines: M.MERGE, c: -0.6, r: M.M_OUT + 1.6 }] });

  W.stage('quick', [ST.quick - 3.5, 0.8], {
    qsArr: { title: "快速排序", sub: "分割,然後以同樣方式排序每一側" },
  }, { main: 'qsArr', tileName: el, rows: [{ n: M.QS.length, c0: 0, r: 0, name: 'a', asm: 'qsArr' }], code: [{ k: 'm', lines: M.QUICK, c: -0.6, r: 3.0 }] });

  W.stage('worst', [ST.worst - 4.5, 0.4], {
    wsArr: { title: "在已排序輸入上的快速排序", sub: "最後一個元素總是最大的:每次切分都是 n − 1 與 0" },
  }, { main: 'wsArr', tileName: el, rows: [{ n: M.WORST_N, c0: 0, r: 0, name: 'a', asm: 'wsArr' }] });

  W.stage('heapsort', [ST.heapsort - M.HW / 2, 3.2], {
    hsTree: { title: "最大堆積", sub: "陣列中尚未排序的部分,畫成樹" },
    hsArr: { title: "陣列", sub: "左邊是堆積,已排序的部分(藍色)從右邊增長" },
  }, { main: 'hsTree', group: id => id[0] === 'a' ? 'hsArr' : 'hsTree', tileName: (id, t) => id[0] === 'a' ? `元素 ${t.v}` : `節點 ${t.v}`, edgeName: () => "一條父子連結",
    rows: [{ n: M.HS.length, c0: 0, r: M.ARR_ROW, name: 'a', asm: 'hsArr' }], code: [{ k: 'm', lines: M.HEAPSORT, c: -0.4, r: M.ARR_ROW + 1.6 }] });

  W.stage('bound', [ST.bound - 3.5, 2.6], {
    dtTree: { title: "一棵決策樹", sub: "a、b、c 的每個比較式排序,表示成是/否的問題" },
  }, { main: 'dtTree', tileName: (id, t) => id[0] === 'q' ? `比較 ${t.v}` : `葉節點:順序 ${t.v}`, edgeName: () => "一種結果" });

  W.stage('radix', [ST.radix - 4.5, 2.6], {
    rxArr: { title: "串列", sub: "每一趟之後收集" },
    rxBk: { title: "十個桶", sub: "每個位數一個,0 到 9" },
  }, { main: 'rxArr', tileName: el, rows: [{ n: M.RADIX.length, c0: 0, r: 0, name: 'a', asm: 'rxArr', idx: false }, { n: 10, c0: 0, r: M.BUCKET_ROW - 1.0, asm: 'rxBk', name: "桶" }] });

  W.stage('race', [ST.race - 5, 2.4], {
    rcBars: { title: `排序同樣 ${M.RACE_N} 個值所需的比較次數`, sub: "每次執行一根長條" },
  }, { main: 'rcBars', tileName: id => M.RACE.find(r => r.k === id).name }).show(M.RACE.map((R, k) => ({ cls: 'mark', html: R.name, at: () => V(ST.race - 5, 2.4 - k * M.RACE_DY + 0.62, 0.1) })));

  return W.done();
}
