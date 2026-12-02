// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A tree is paper discs
// (its nodes, keys inside) joined by ink rods (parent to child), laid out by in-order rank and depth, so a search tree
// reads in sorted order left to right. A heap is drawn twice: as its tree, and as the array that stores it.
// Color code: red is the node the step is at (the search path, the node visited, inserted or sifting); blue the
// second quantity (what has been visited, the key found, the successor, the new minimum). Dark is a subtree passed over.
import { stager } from '../algo.js';
import * as M from './model.js';

export const ST = { cover: 0, terms: 40, trav: 80, insert: 120, del: 160, balance: 200, heap: 240, pq: 280 };
export const ORDER = Object.keys(ST);
const node = (id, t) => `Nó ${t.v}`, branch = () => "Uma ligação pai–filho";
const tw = n => (n - 1) * M.DX;   // a tree's width for n keys

export function buildWorld(E) {
  const W = stager(E, ST, M);
  W.stage('cover', [ST.cover - tw(M.KEYS.length) / 2, 2.6], {
    tvTree: { title: "Uma árvore binária de busca", sub: "subárvore esquerda menor, subárvore direita maior, em todo nó" },
  }, { main: 'tvTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.SEARCH, c: 0, r: 6.0 }] });

  W.stage('terms', [ST.terms - tw(M.KEYS.length) / 2 - 1, 2.6], {
    tmTree: { title: "Raiz, profundidade, altura, folhas", sub: `${M.N_NODES} nós, altura ${M.H}` },
  }, { main: 'tmTree', tileName: node, edgeName: branch });

  W.stage('trav', [ST.trav - tw(7) / 2, 3.0], {
    trTree: { title: "Uma árvore binária", sub: "visitada em ordem: esquerda, nó, direita" },
    trOut: { title: "A saída", sub: "cada chave ao ser visitada" },
  }, { main: 'trTree', group: id => id[0] === 'o' ? 'trOut' : 'trTree', tileName: (id, t) => id[0] === 'o' ? `Visited: ${t.v}` : `Nó ${t.v}`, edgeName: branch,
    rows: [{ n: 7, c0: 0, r: M.OUT_ROW, asm: 'trOut', name: 'out', idx: false }], P: 1,
    code: [{ k: 'm', lines: M.INORDER, c: tw(7) + 1.4, r: 0 }] });

  W.stage('insert', [ST.insert - tw(M.INS_KEYS.length) / 2, 2.6], {
    inTree: { title: "Construindo uma ABB", sub: `inserindo ${M.INS_KEYS.join(', ')}` },
  }, { main: 'inTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.INSERT, c: 0, r: 6.0 }] });

  W.stage('del', [ST.del - tw(M.DEL_KEYS.length) / 2, 2.6], {
    dlTree: { title: "Excluindo um nó com dois filhos", sub: `${M.DEL_K} é substituído por seu sucessor, ${M.DEL.succ}` },
  }, { main: 'dlTree', tileName: node, edgeName: branch });

  W.stage('balance', [ST.balance - 3, 1.8], {
    blTree: { title: "Uma rotação", sub: "rotação à esquerda em 10: 20 sobe, 10 vira seu filho esquerdo" },
  }, { main: 'blTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.ROTATE, c: 3.4, r: 0 }] });

  W.stage('heap', [ST.heap - M.HW / 2, 3.8], {
    hpTree: { title: "Um min-heap, como árvore", sub: "completo: todo nível cheio, exceto o último, preenchido da esquerda" },
    hpArr: { title: "O mesmo heap, como vetor", sub: "filhos de i em 2i + 1 e 2i + 2" },
  }, { main: 'hpTree', group: id => id[0] === 'a' ? 'hpArr' : 'hpTree', tileName: (id, t) => id[0] === 'a' ? `Elemento ${t.v} do vetor` : `Nó ${t.v}`, edgeName: branch,
    rows: [{ n: 10, c0: 0, r: M.ARR_ROW, name: "heap", asm: 'hpArr' }] });

  W.stage('pq', [ST.pq - M.HW / 2, 3.8], {
    pqTree: { title: "Retirando o mínimo", sub: "o último elemento vai para a raiz e desce" },
    pqArr: { title: "O vetor", sub: "um elemento a menos após o pop" },
  }, { main: 'pqTree', group: id => id[0] === 'a' ? 'pqArr' : 'pqTree', tileName: (id, t) => id[0] === 'a' ? `Elemento ${t.v} do vetor` : `Nó ${t.v}`, edgeName: branch,
    rows: [{ n: 10, c0: 0, r: M.ARR_ROW, name: "heap", asm: 'pqArr' }] });

  return W.done();
}
