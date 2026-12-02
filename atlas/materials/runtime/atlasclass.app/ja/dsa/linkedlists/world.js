// The figure: one scene per idea, spread along +x, the camera flying between them page by page. An array is a row of
// paper slots holding value tiles; a linked list is a row of node tiles, each with an ink arrow (its next pointer) to
// the one after, ending at a pale None. Stacks grow upward; a ring buffer is a row of slots its head and tail wrap around.
// Color code: red is the step's subject (the node being placed or removed, the element shifted, the pointer changed,
// the bracket read); blue the second quantity (head, prev, the stack's contents, the element just enqueued).
// Dark is what a walk has passed or what is being discarded. Every film loops on its run (model.js).
import { stager } from '../algo.js';
import * as M from './model.js';

export const ST = { cover: 0, array: 40, walk: 80, del: 120, stack: 160, ring: 200, choose: 240 };
export const ORDER = Object.keys(ST);
const nodeName = (id, t) => t.v === 'None' ? "None：リストの終わり" : `${t.v} を持つノード`;

export function buildWorld(E) {
  const W = stager(E, ST, M);

  W.stage('cover', [ST.cover - 5, 0.6], {
    cvList: { title: "単方向連結リスト", sub: "各ノードは値と、次へのポインタを持つ" },
    cvNew: { title: "新しいノード", sub: `${M.COVER_VALS[M.COVER_AFTER]} のあとに差し込まれた ${M.COVER_NEW}` },
  }, { main: 'cvList', group: id => id === 'new' ? 'cvNew' : 'cvList', tileName: nodeName, edgeName: () => "next ポインタ",
    code: [{ k: 'm', lines: M.SPLICE, c: 0, r: 3.6 }] });

  {
    const S = W.stage('array', [ST.array - 4, 1.0], {
      arBlock: { title: "配列", sub: `1つのブロック：容量 ${M.ARR_CAP}、サイズ ${M.ARR.length}` },
      arNew: { title: "挿入される値", sub: `${M.ARR_V}、添字 ${M.ARR_AT}` },
    }, { main: 'arBlock', group: id => id === 'x' ? 'arNew' : 'arBlock', rows: [{ n: M.ARR_CAP, c0: 0, r: 0, name: 'a', asm: 'arBlock' }],
      code: [{ k: 'm', lines: M.INSERT, c: -0.6, r: 3.0 }] });
    S.show(Array.from({ length: M.ARR_CAP }, (_, i) => ({ cls: 'tick', html: String(M.addr(i)), at: () => S.W(i + 0.3, -0.95, 0.1) })));
  }

  W.stage('walk', [ST.walk - 6, 0.6], {
    wkList: { title: "単方向連結リスト", sub: "head からしか届かず、next を1つずつたどる" },
    wkNew: { title: "先頭にプッシュされたノード", sub: "O(1)：head が動くだけで、ほかは動かない" },
  }, { main: 'wkList', group: id => id === 'p' ? 'wkNew' : 'wkList', tileName: nodeName, edgeName: () => "next ポインタ",
    code: [{ k: 'm', lines: M.FIND, c: 0, r: 2.6 }, { k: 'p', lines: M.PUSH_FRONT, c: 7.5, r: 2.6 }] });

  W.stage('del', [ST.del - 4, 0.6], {
    dlList: { title: "連結リストからの削除", sub: `${M.DEL_V} を持つノードは飛ばされる` },
  }, { main: 'dlList', tileName: nodeName, edgeName: () => "next ポインタ",
    code: [{ k: 'm', lines: M.REMOVE, c: 0, r: 2.8 }] });

  W.stage('stack', [ST.stack - 6, 1.6], {
    skStr: { title: "弦", sub: `"${M.BRACKETS}"、左から右へ読む` },
    skStack: { title: "煙突", sub: "後入れ先出し：開きかっこは、閉じかっこを待ってここにいる" },
  }, { main: 'skStr', group: id => id[0] === 'k' ? 'skStack' : 'skStr', ptrAsm: 'skStack', tileName: (id, t) => id[0] === 'k' ? `プッシュした ${t.v}` : `文字 ${t.v}`,
    rows: [{ n: M.BRACKETS.length, c0: 0, r: 0, name: 's', asm: 'skStr' }],
    code: [{ k: 'm', lines: M.MATCH, c: -0.6, r: 4.0 }] });

  W.stage('ring', [ST.ring - 3, 0.4], {
    rgBuf: { title: "リングバッファ", sub: `容量 ${M.RING_CAP}：スロットは回り込む` },
  }, { main: 'rgBuf', rows: [{ n: M.RING_CAP, c0: 0, r: 0, name: "data", asm: 'rgBuf' }],
    code: [{ k: 'm', lines: M.RING, c: -1.2, r: 3.2 }] });

  W.stage('choose', [ST.choose - 4.4, 1.6], {
    chArr: { title: "配列への先頭追加", sub: "すべての要素が右へずれる" },
    chList: { title: "連結リストへの先頭追加", sub: "新しいノード1つ、ポインタ1本" },
  }, { main: 'chArr', group: id => id[0] === 'l' || id[0] === 'e' ? 'chList' : 'chArr', edgeAsm: () => 'chList', tileName: (id, t) => id[0] === 'l' ? `${t.v} を持つノード` : `要素 ${t.v}`,
    rows: [{ n: M.PRE.length, c0: 0, r: 0, asm: 'chArr' }] });

  return W.done();
}
