// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A tree is paper discs
// (its nodes, keys inside) joined by ink rods (parent to child), laid out by in-order rank and depth, so a search tree
// reads in sorted order left to right. A heap is drawn twice: as its tree, and as the array that stores it.
// Color code: red is the node the step is at (the search path, the node visited, inserted or sifting); blue the
// second quantity (what has been visited, the key found, the successor, the new minimum). Dark is a subtree passed over.
import { stager } from '../algo.js';
import * as M from './model.js';

export const ST = { cover: 0, terms: 40, trav: 80, insert: 120, del: 160, balance: 200, heap: 240, pq: 280 };
export const ORDER = Object.keys(ST);
const node = (id, t) => `節點 ${t.v}`, branch = () => "一條父子連結";
const tw = n => (n - 1) * M.DX;   // a tree's width for n keys

export function buildWorld(E) {
  const W = stager(E, ST, M);
  W.stage('cover', [ST.cover - tw(M.KEYS.length) / 2, 2.6], {
    tvTree: { title: "一棵二元搜尋樹", sub: "在每個節點,左子樹較小,右子樹較大" },
  }, { main: 'tvTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.SEARCH, c: 0, r: 6.0 }] });

  W.stage('terms', [ST.terms - tw(M.KEYS.length) / 2 - 1, 2.6], {
    tmTree: { title: "根、深度、高度、葉節點", sub: `${M.N_NODES} 個節點,高度 ${M.H}` },
  }, { main: 'tmTree', tileName: node, edgeName: branch });

  W.stage('trav', [ST.trav - tw(7) / 2, 3.0], {
    trTree: { title: "一棵二元樹", sub: "依序造訪:左、節點、右" },
    trOut: { title: "輸出", sub: "每個鍵在被造訪時" },
  }, { main: 'trTree', group: id => id[0] === 'o' ? 'trOut' : 'trTree', tileName: (id, t) => id[0] === 'o' ? `Visited: ${t.v}` : `節點 ${t.v}`, edgeName: branch,
    rows: [{ n: 7, c0: 0, r: M.OUT_ROW, asm: 'trOut', name: 'out', idx: false }], P: 1,
    code: [{ k: 'm', lines: M.INORDER, c: tw(7) + 1.4, r: 0 }] });

  W.stage('insert', [ST.insert - tw(M.INS_KEYS.length) / 2, 2.6], {
    inTree: { title: "建立一棵 BST", sub: `正在插入 ${M.INS_KEYS.join(', ')}` },
  }, { main: 'inTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.INSERT, c: 0, r: 6.0 }] });

  W.stage('del', [ST.del - tw(M.DEL_KEYS.length) / 2, 2.6], {
    dlTree: { title: "刪除有兩個子節點的節點", sub: `${M.DEL_K} 被它的後繼 ${M.DEL.succ} 取代` },
  }, { main: 'dlTree', tileName: node, edgeName: branch });

  W.stage('balance', [ST.balance - 3, 1.8], {
    blTree: { title: "一次旋轉", sub: "在 10 左旋:20 上升,10 成為它的左子節點" },
  }, { main: 'blTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.ROTATE, c: 3.4, r: 0 }] });

  W.stage('heap', [ST.heap - M.HW / 2, 3.8], {
    hpTree: { title: "一個最小堆積,畫成樹", sub: "完全:除了最後一層以外每層都填滿,並從左邊開始填" },
    hpArr: { title: "同一個堆積,畫成陣列", sub: "i 的子節點在 2i + 1 與 2i + 2" },
  }, { main: 'hpTree', group: id => id[0] === 'a' ? 'hpArr' : 'hpTree', tileName: (id, t) => id[0] === 'a' ? `陣列元素 ${t.v}` : `節點 ${t.v}`, edgeName: branch,
    rows: [{ n: 10, c0: 0, r: M.ARR_ROW, name: "堆積", asm: 'hpArr' }] });

  W.stage('pq', [ST.pq - M.HW / 2, 3.8], {
    pqTree: { title: "彈出最小值", sub: "最後一個元素移到根並下沉" },
    pqArr: { title: "陣列", sub: "pop 之後少一個" },
  }, { main: 'pqTree', group: id => id[0] === 'a' ? 'pqArr' : 'pqTree', tileName: (id, t) => id[0] === 'a' ? `陣列元素 ${t.v}` : `節點 ${t.v}`, edgeName: branch,
    rows: [{ n: 10, c0: 0, r: M.ARR_ROW, name: "堆積", asm: 'pqArr' }] });

  return W.done();
}
