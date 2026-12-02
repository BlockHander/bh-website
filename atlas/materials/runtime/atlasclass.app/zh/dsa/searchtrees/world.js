// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A tree is paper discs
// (its nodes, keys inside) joined by ink rods (parent to child), laid out by in-order rank and depth, so a search tree
// reads in sorted order left to right. A heap is drawn twice: as its tree, and as the array that stores it.
// Color code: red is the node the step is at (the search path, the node visited, inserted or sifting); blue the
// second quantity (what has been visited, the key found, the successor, the new minimum). Dark is a subtree passed over.
import { stager } from '../algo.js';
import * as M from './model.js';

export const ST = { cover: 0, terms: 40, trav: 80, insert: 120, del: 160, balance: 200, heap: 240, pq: 280 };
export const ORDER = Object.keys(ST);
const node = (id, t) => `节点 ${t.v}`, branch = () => "一条父子链接";
const tw = n => (n - 1) * M.DX;   // a tree's width for n keys

export function buildWorld(E) {
  const W = stager(E, ST, M);
  W.stage('cover', [ST.cover - tw(M.KEYS.length) / 2, 2.6], {
    tvTree: { title: "一棵二叉搜索树", sub: "在每个结点上，左子树更小，右子树更大" },
  }, { main: 'tvTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.SEARCH, c: 0, r: 6.0 }] });

  W.stage('terms', [ST.terms - tw(M.KEYS.length) / 2 - 1, 2.6], {
    tmTree: { title: "根、深度、高度、叶子", sub: `${M.N_NODES} 个结点，高度 ${M.H}` },
  }, { main: 'tmTree', tileName: node, edgeName: branch });

  W.stage('trav', [ST.trav - tw(7) / 2, 3.0], {
    trTree: { title: "一棵二叉树", sub: "按中序访问：左，结点，右" },
    trOut: { title: "输出", sub: "每个键在被访问时" },
  }, { main: 'trTree', group: id => id[0] === 'o' ? 'trOut' : 'trTree', tileName: (id, t) => id[0] === 'o' ? `Visited: ${t.v}` : `节点 ${t.v}`, edgeName: branch,
    rows: [{ n: 7, c0: 0, r: M.OUT_ROW, asm: 'trOut', name: 'out', idx: false }], P: 1,
    code: [{ k: 'm', lines: M.INORDER, c: tw(7) + 1.4, r: 0 }] });

  W.stage('insert', [ST.insert - tw(M.INS_KEYS.length) / 2, 2.6], {
    inTree: { title: "构建一棵 BST", sub: `插入 ${M.INS_KEYS.join(', ')}` },
  }, { main: 'inTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.INSERT, c: 0, r: 6.0 }] });

  W.stage('del', [ST.del - tw(M.DEL_KEYS.length) / 2, 2.6], {
    dlTree: { title: "删除一个有两个孩子的结点", sub: `${M.DEL_K} 被它的后继 ${M.DEL.succ} 替换` },
  }, { main: 'dlTree', tileName: node, edgeName: branch });

  W.stage('balance', [ST.balance - 3, 1.8], {
    blTree: { title: "一次旋转", sub: "在 10 处左旋：20 上升，10 成为它的左孩子" },
  }, { main: 'blTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.ROTATE, c: 3.4, r: 0 }] });

  W.stage('heap', [ST.heap - M.HW / 2, 3.8], {
    hpTree: { title: "一个最小堆，画成树", sub: "完全：除最后一层外每层都是满的，从左往右填" },
    hpArr: { title: "同一个堆，画成数组", sub: "i 的孩子在 2i + 1 和 2i + 2" },
  }, { main: 'hpTree', group: id => id[0] === 'a' ? 'hpArr' : 'hpTree', tileName: (id, t) => id[0] === 'a' ? `数组元素 ${t.v}` : `节点 ${t.v}`, edgeName: branch,
    rows: [{ n: 10, c0: 0, r: M.ARR_ROW, name: "堆", asm: 'hpArr' }] });

  W.stage('pq', [ST.pq - M.HW / 2, 3.8], {
    pqTree: { title: "弹出最小值", sub: "最后一个元素移到根，然后下沉" },
    pqArr: { title: "数组", sub: "弹出之后短了一个" },
  }, { main: 'pqTree', group: id => id[0] === 'a' ? 'pqArr' : 'pqTree', tileName: (id, t) => id[0] === 'a' ? `数组元素 ${t.v}` : `节点 ${t.v}`, edgeName: branch,
    rows: [{ n: 10, c0: 0, r: M.ARR_ROW, name: "堆", asm: 'pqArr' }] });

  return W.done();
}
