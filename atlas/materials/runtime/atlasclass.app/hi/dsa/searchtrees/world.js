// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A tree is paper discs
// (its nodes, keys inside) joined by ink rods (parent to child), laid out by in-order rank and depth, so a search tree
// reads in sorted order left to right. A heap is drawn twice: as its tree, and as the array that stores it.
// Color code: red is the node the step is at (the search path, the node visited, inserted or sifting); blue the
// second quantity (what has been visited, the key found, the successor, the new minimum). Dark is a subtree passed over.
import { stager } from '../algo.js';
import * as M from './model.js';

export const ST = { cover: 0, terms: 40, trav: 80, insert: 120, del: 160, balance: 200, heap: 240, pq: 280 };
export const ORDER = Object.keys(ST);
const node = (id, t) => `नोड ${t.v}`, branch = () => "एक पैरेंट–चाइल्ड कड़ी";
const tw = n => (n - 1) * M.DX;   // a tree's width for n keys

export function buildWorld(E) {
  const W = stager(E, ST, M);
  W.stage('cover', [ST.cover - tw(M.KEYS.length) / 2, 2.6], {
    tvTree: { title: "एक बाइनरी सर्च ट्री", sub: "हर नोड पर बायाँ उपट्री छोटा, दायाँ उपट्री बड़ा" },
  }, { main: 'tvTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.SEARCH, c: 0, r: 6.0 }] });

  W.stage('terms', [ST.terms - tw(M.KEYS.length) / 2 - 1, 2.6], {
    tmTree: { title: "रूट, गहराई, ऊँचाई, पत्तियाँ", sub: `${M.N_NODES} नोड, ऊँचाई ${M.H}` },
  }, { main: 'tmTree', tileName: node, edgeName: branch });

  W.stage('trav', [ST.trav - tw(7) / 2, 3.0], {
    trTree: { title: "एक बाइनरी ट्री", sub: "क्रम से देखा गया: बायाँ, नोड, दायाँ" },
    trOut: { title: "आउटपुट", sub: "हर कुंजी, देखे जाते समय" },
  }, { main: 'trTree', group: id => id[0] === 'o' ? 'trOut' : 'trTree', tileName: (id, t) => id[0] === 'o' ? `Visited: ${t.v}` : `नोड ${t.v}`, edgeName: branch,
    rows: [{ n: 7, c0: 0, r: M.OUT_ROW, asm: 'trOut', name: 'out', idx: false }], P: 1,
    code: [{ k: 'm', lines: M.INORDER, c: tw(7) + 1.4, r: 0 }] });

  W.stage('insert', [ST.insert - tw(M.INS_KEYS.length) / 2, 2.6], {
    inTree: { title: "BST बनाना", sub: `${M.INS_KEYS.join(', ')} डाला जा रहा है` },
  }, { main: 'inTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.INSERT, c: 0, r: 6.0 }] });

  W.stage('del', [ST.del - tw(M.DEL_KEYS.length) / 2, 2.6], {
    dlTree: { title: "दो चाइल्ड वाले नोड को डिलीट करना", sub: `${M.DEL_K} की जगह उसका उत्तराधिकारी ${M.DEL.succ} लेता है` },
  }, { main: 'dlTree', tileName: node, edgeName: branch });

  W.stage('balance', [ST.balance - 3, 1.8], {
    blTree: { title: "एक रोटेशन", sub: "10 पर लेफ़्ट रोटेट: 20 ऊपर उठता है, 10 उसका बायाँ चाइल्ड बन जाता है" },
  }, { main: 'blTree', tileName: node, edgeName: branch, code: [{ k: 'm', lines: M.ROTATE, c: 3.4, r: 0 }] });

  W.stage('heap', [ST.heap - M.HW / 2, 3.8], {
    hpTree: { title: "एक मिन-हीप, ट्री के रूप में", sub: "पूर्ण: आख़िरी के सिवा हर स्तर भरा, बाईं ओर से भरा हुआ" },
    hpArr: { title: "वही हीप, ऐरे के रूप में", sub: "i के चाइल्ड 2i + 1 और 2i + 2 पर" },
  }, { main: 'hpTree', group: id => id[0] === 'a' ? 'hpArr' : 'hpTree', tileName: (id, t) => id[0] === 'a' ? `ऐरे तत्व ${t.v}` : `नोड ${t.v}`, edgeName: branch,
    rows: [{ n: 10, c0: 0, r: M.ARR_ROW, name: "हीप", asm: 'hpArr' }] });

  W.stage('pq', [ST.pq - M.HW / 2, 3.8], {
    pqTree: { title: "न्यूनतम को पॉप करना", sub: "आख़िरी तत्व रूट पर आता है और नीचे सिफ़्ट होता है" },
    pqArr: { title: "ऐरे", sub: "पॉप के बाद एक छोटा" },
  }, { main: 'pqTree', group: id => id[0] === 'a' ? 'pqArr' : 'pqTree', tileName: (id, t) => id[0] === 'a' ? `ऐरे तत्व ${t.v}` : `नोड ${t.v}`, edgeName: branch,
    rows: [{ n: 10, c0: 0, r: M.ARR_ROW, name: "हीप", asm: 'pqArr' }] });

  return W.done();
}
