// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A tree is paper discs
// (its nodes, keys inside) joined by ink rods (parent to child), laid out by in-order rank and depth, so a search tree
// reads in sorted order left to right. A heap is drawn twice: as its tree, and as the array that stores it.
// Color code: red is the node the step is at (the search path, the node visited, inserted or sifting); blue the
// second quantity (what has been visited, the key found, the successor, the new minimum). Dark is a subtree passed over.
import { stager } from '../algo.js';
import * as M from './model.js';

export const ST = { cover: 0, terms: 40, trav: 80, insert: 120, del: 160, balance: 200, heap: 240, pq: 280 };
export const ORDER = Object.keys(ST);
const node = (id, t) => `노드 ${t.v}`, branch = () => "부모–자식 연결";
const tw = n => (n - 1) * M.DX;   // a tree's width for n keys

export function buildWorld(E) {
  const W = stager(E, ST, M);
  W.stage('cover', [ST.cover - tw(M.KEYS.length) / 2, 2.6], {
    tvTree: { title: "이진 탐색 트리", sub: "모든 노드에서 왼쪽 서브트리는 더 작고 오른쪽 서브트리는 더 큼" },
  }, { main: 'tvTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.SEARCH, c: 0, r: 6.0 }] });

  W.stage('terms', [ST.terms - tw(M.KEYS.length) / 2 - 1, 2.6], {
    tmTree: { title: "루트, 깊이, 높이, 리프", sub: `노드 ${M.N_NODES}개, 높이 ${M.H}` },
  }, { main: 'tmTree', tileName: node, edgeName: branch });

  W.stage('trav', [ST.trav - tw(7) / 2, 3.0], {
    trTree: { title: "이진 트리", sub: "순서대로 방문: 왼쪽, 노드, 오른쪽" },
    trOut: { title: "출력", sub: "방문되는 대로의 각 키" },
  }, { main: 'trTree', group: id => id[0] === 'o' ? 'trOut' : 'trTree', tileName: (id, t) => id[0] === 'o' ? `Visited: ${t.v}` : `노드 ${t.v}`, edgeName: branch,
    rows: [{ n: 7, c0: 0, r: M.OUT_ROW, asm: 'trOut', name: 'out', idx: false }], P: 1,
    code: [{ k: 'm', lines: M.INORDER, c: tw(7) + 1.4, r: 0 }] });

  W.stage('insert', [ST.insert - tw(M.INS_KEYS.length) / 2, 2.6], {
    inTree: { title: "BST 만들기", sub: `${M.INS_KEYS.join(', ')} 삽입` },
  }, { main: 'inTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.INSERT, c: 0, r: 6.0 }] });

  W.stage('del', [ST.del - tw(M.DEL_KEYS.length) / 2, 2.6], {
    dlTree: { title: "자식이 둘인 노드 삭제하기", sub: `${M.DEL_K}이(가) 후속자 ${M.DEL.succ}(으)로 바뀜` },
  }, { main: 'dlTree', tileName: node, edgeName: branch });

  W.stage('balance', [ST.balance - 3, 1.8], {
    blTree: { title: "회전", sub: "10에서 왼쪽 회전: 20이 올라가고 10은 그 왼쪽 자식이 됨" },
  }, { main: 'blTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.ROTATE, c: 3.4, r: 0 }] });

  W.stage('heap', [ST.heap - M.HW / 2, 3.8], {
    hpTree: { title: "트리로 본 최소 힙", sub: "완전 트리: 마지막 레벨을 제외한 모든 레벨이 가득 차고 왼쪽부터 채워짐" },
    hpArr: { title: "배열로 본 같은 힙", sub: "i의 자식은 2i + 1과 2i + 2" },
  }, { main: 'hpTree', group: id => id[0] === 'a' ? 'hpArr' : 'hpTree', tileName: (id, t) => id[0] === 'a' ? `배열 원소 ${t.v}` : `노드 ${t.v}`, edgeName: branch,
    rows: [{ n: 10, c0: 0, r: M.ARR_ROW, name: "힙", asm: 'hpArr' }] });

  W.stage('pq', [ST.pq - M.HW / 2, 3.8], {
    pqTree: { title: "최솟값 팝", sub: "마지막 원소가 루트로 이동해 아래로 내려감" },
    pqArr: { title: "배열", sub: "팝 후에 하나 줄어듦" },
  }, { main: 'pqTree', group: id => id[0] === 'a' ? 'pqArr' : 'pqTree', tileName: (id, t) => id[0] === 'a' ? `배열 원소 ${t.v}` : `노드 ${t.v}`, edgeName: branch,
    rows: [{ n: 10, c0: 0, r: M.ARR_ROW, name: "힙", asm: 'pqArr' }] });

  return W.done();
}
