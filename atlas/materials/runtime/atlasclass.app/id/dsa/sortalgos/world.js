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
const el = (id, t) => `Elemen ${t.v}`;

export function buildWorld(E) {
  const W = stager(E, ST, M);
  W.stage('cover', [ST.cover - 4, 0.8], {
    cvArr: { title: "Mempartisi di sekitar sebuah pivot", sub: `pivot ${M.PART.at(-1)}: yang lebih kecil di kiri, sisanya di kanan` },
  }, { main: 'cvArr', tileName: el, rows: [{ n: M.PART.length, c0: 0, r: 0, name: 'a', asm: 'cvArr' }], code: [{ k: 'm', lines: M.PARTITION, c: -0.6, r: 3.0 }] });

  W.stage('insertion', [ST.insertion - 2.5, 1.2], {
    isArr: { title: "Insertion sort", sub: "setiap key bergeser ke kiri melewati yang lebih besar" },
  }, { main: 'isArr', tileName: el, rows: [{ n: M.INS.length, c0: 0, r: 0, name: 'a', asm: 'isArr' }], code: [{ k: 'm', lines: M.INSERTION, c: -0.6, r: 2.0 }] });

  W.stage('merge', [ST.merge - 4.5, 2.2], {
    mgIn: { title: "Dua bagian terurut", sub: "kiri dan kanan, masing-masing sudah terurut" },
    mgOut: { title: "Keluaran gabungan", sub: "elemen terdepan yang lebih kecil, setiap kali" },
  }, { main: 'mgIn', tileName: el, rows: [{ n: 4, c0: 0, r: 0, name: 'left', asm: 'mgIn' }, { n: 4, c0: M.M_GAP, r: 0, name: 'right', asm: 'mgIn' }, { n: 8, c0: 0, r: M.M_OUT, name: 'out', asm: 'mgOut' }],
    code: [{ k: 'm', lines: M.MERGE, c: -0.6, r: M.M_OUT + 1.6 }] });

  W.stage('quick', [ST.quick - 3.5, 0.8], {
    qsArr: { title: "Quicksort", sub: "partisi, lalu urutkan setiap sisi dengan cara yang sama" },
  }, { main: 'qsArr', tileName: el, rows: [{ n: M.QS.length, c0: 0, r: 0, name: 'a', asm: 'qsArr' }], code: [{ k: 'm', lines: M.QUICK, c: -0.6, r: 3.0 }] });

  W.stage('worst', [ST.worst - 4.5, 0.4], {
    wsArr: { title: "Quicksort pada masukan terurut", sub: "elemen terakhir selalu yang terbesar: setiap pembagian adalah n − 1 dan 0" },
  }, { main: 'wsArr', tileName: el, rows: [{ n: M.WORST_N, c0: 0, r: 0, name: 'a', asm: 'wsArr' }] });

  W.stage('heapsort', [ST.heapsort - M.HW / 2, 3.2], {
    hsTree: { title: "Max-heap", sub: "bagian larik yang belum terurut, sebagai pohon" },
    hsArr: { title: "Larik", sub: "heap di kiri, bagian terurut (biru) tumbuh dari kanan" },
  }, { main: 'hsTree', group: id => id[0] === 'a' ? 'hsArr' : 'hsTree', tileName: (id, t) => id[0] === 'a' ? `Elemen ${t.v}` : `Node ${t.v}`, edgeName: () => "Sebuah tautan induk–anak",
    rows: [{ n: M.HS.length, c0: 0, r: M.ARR_ROW, name: 'a', asm: 'hsArr' }], code: [{ k: 'm', lines: M.HEAPSORT, c: -0.4, r: M.ARR_ROW + 1.6 }] });

  W.stage('bound', [ST.bound - 3.5, 2.6], {
    dtTree: { title: "Sebuah pohon keputusan", sub: "setiap pengurutan berbasis perbandingan atas a, b, c, sebagai pertanyaan ya/tidak" },
  }, { main: 'dtTree', tileName: (id, t) => id[0] === 'q' ? `Bandingkan ${t.v}` : `Daun: urutan ${t.v}`, edgeName: () => "Sebuah hasil" });

  W.stage('radix', [ST.radix - 4.5, 2.6], {
    rxArr: { title: "Daftar", sub: "dikumpulkan setelah setiap lintasan" },
    rxBk: { title: "Sepuluh bucket", sub: "satu per digit, 0 sampai 9" },
  }, { main: 'rxArr', tileName: el, rows: [{ n: M.RADIX.length, c0: 0, r: 0, name: 'a', asm: 'rxArr', idx: false }, { n: 10, c0: 0, r: M.BUCKET_ROW - 1.0, asm: 'rxBk', name: "bucket" }] });

  W.stage('race', [ST.race - 5, 2.4], {
    rcBars: { title: `Perbandingan untuk mengurutkan ${M.RACE_N} nilai yang sama`, sub: "satu batang per pengurutan" },
  }, { main: 'rcBars', tileName: id => M.RACE.find(r => r.k === id).name }).show(M.RACE.map((R, k) => ({ cls: 'mark', html: R.name, at: () => V(ST.race - 5, 2.4 - k * M.RACE_DY + 0.62, 0.1) })));

  return W.done();
}
