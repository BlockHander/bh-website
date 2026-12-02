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
const nodeName = (id, t) => t.v === 'None' ? "None: ujung senarai" : `Simpul yang menyimpan ${t.v}`;

export function buildWorld(E) {
  const W = stager(E, ST, M);

  W.stage('cover', [ST.cover - 5, 0.6], {
    cvList: { title: "Sebuah senarai berantai tunggal", sub: "setiap simpul menyimpan sebuah nilai dan penunjuk ke simpul berikutnya" },
    cvNew: { title: "Simpul baru", sub: `${M.COVER_NEW}, disisipkan setelah ${M.COVER_VALS[M.COVER_AFTER]}` },
  }, { main: 'cvList', group: id => id === 'new' ? 'cvNew' : 'cvList', tileName: nodeName, edgeName: () => "Sebuah penunjuk next",
    code: [{ k: 'm', lines: M.SPLICE, c: 0, r: 3.6 }] });

  {
    const S = W.stage('array', [ST.array - 4, 1.0], {
      arBlock: { title: "Sebuah larik", sub: `satu blok: kapasitas ${M.ARR_CAP}, ukuran ${M.ARR.length}` },
      arNew: { title: "Nilai yang disisipkan", sub: `${M.ARR_V}, pada indeks ${M.ARR_AT}` },
    }, { main: 'arBlock', group: id => id === 'x' ? 'arNew' : 'arBlock', rows: [{ n: M.ARR_CAP, c0: 0, r: 0, name: 'a', asm: 'arBlock' }],
      code: [{ k: 'm', lines: M.INSERT, c: -0.6, r: 3.0 }] });
    S.show(Array.from({ length: M.ARR_CAP }, (_, i) => ({ cls: 'tick', html: String(M.addr(i)), at: () => S.W(i + 0.3, -0.95, 0.1) })));
  }

  W.stage('walk', [ST.walk - 6, 0.6], {
    wkList: { title: "Sebuah senarai berantai tunggal", sub: "hanya dicapai lewat head, satu next demi satu next" },
    wkNew: { title: "Sebuah simpul yang didorong ke depan", sub: "O(1): head berpindah, tidak ada yang lain" },
  }, { main: 'wkList', group: id => id === 'p' ? 'wkNew' : 'wkList', tileName: nodeName, edgeName: () => "Sebuah penunjuk next",
    code: [{ k: 'm', lines: M.FIND, c: 0, r: 2.6 }, { k: 'p', lines: M.PUSH_FRONT, c: 7.5, r: 2.6 }] });

  W.stage('del', [ST.del - 4, 0.6], {
    dlList: { title: "Menghapus dari senarai berantai", sub: `simpul yang menyimpan ${M.DEL_V} dilewati` },
  }, { main: 'dlList', tileName: nodeName, edgeName: () => "Sebuah penunjuk next",
    code: [{ k: 'm', lines: M.REMOVE, c: 0, r: 2.8 }] });

  W.stage('stack', [ST.stack - 6, 1.6], {
    skStr: { title: "Tali", sub: `"${M.BRACKETS}", dibaca dari kiri ke kanan` },
    skStack: { title: "Cerobong", sub: "masuk terakhir, keluar pertama: tanda buka menunggu di sini untuk tanda tutupnya" },
  }, { main: 'skStr', group: id => id[0] === 'k' ? 'skStack' : 'skStr', ptrAsm: 'skStack', tileName: (id, t) => id[0] === 'k' ? `${t.v} di-push` : `Karakter ${t.v}`,
    rows: [{ n: M.BRACKETS.length, c0: 0, r: 0, name: 's', asm: 'skStr' }],
    code: [{ k: 'm', lines: M.MATCH, c: -0.6, r: 4.0 }] });

  W.stage('ring', [ST.ring - 3, 0.4], {
    rgBuf: { title: "Sebuah ring buffer", sub: `kapasitas ${M.RING_CAP}: slot berputar kembali` },
  }, { main: 'rgBuf', rows: [{ n: M.RING_CAP, c0: 0, r: 0, name: "data", asm: 'rgBuf' }],
    code: [{ k: 'm', lines: M.RING, c: -1.2, r: 3.2 }] });

  W.stage('choose', [ST.choose - 4.4, 1.6], {
    chArr: { title: "Menyisipkan di depan larik", sub: "setiap elemen bergeser ke kanan" },
    chList: { title: "Menyisipkan di depan senarai berantai", sub: "satu simpul baru, satu penunjuk" },
  }, { main: 'chArr', group: id => id[0] === 'l' || id[0] === 'e' ? 'chList' : 'chArr', edgeAsm: () => 'chList', tileName: (id, t) => id[0] === 'l' ? `Simpul yang menyimpan ${t.v}` : `Elemen ${t.v}`,
    rows: [{ n: M.PRE.length, c0: 0, r: 0, asm: 'chArr' }] });

  return W.done();
}
