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
const el = (id, t) => `Phần tử ${t.v}`;

export function buildWorld(E) {
  const W = stager(E, ST, M);
  W.stage('cover', [ST.cover - 4, 0.8], {
    cvArr: { title: "Phân hoạch quanh một pivot", sub: `pivot ${M.PART.at(-1)}: nhỏ hơn bên trái, phần còn lại bên phải` },
  }, { main: 'cvArr', tileName: el, rows: [{ n: M.PART.length, c0: 0, r: 0, name: 'a', asm: 'cvArr' }], code: [{ k: 'm', lines: M.PARTITION, c: -0.6, r: 3.0 }] });

  W.stage('insertion', [ST.insertion - 2.5, 1.2], {
    isArr: { title: "Sắp xếp chèn", sub: "mỗi khóa dịch sang trái qua các khóa lớn hơn" },
  }, { main: 'isArr', tileName: el, rows: [{ n: M.INS.length, c0: 0, r: 0, name: 'a', asm: 'isArr' }], code: [{ k: 'm', lines: M.INSERTION, c: -0.6, r: 2.0 }] });

  W.stage('merge', [ST.merge - 4.5, 2.2], {
    mgIn: { title: "Hai nửa đã sắp xếp", sub: "trái và phải, mỗi bên đã được sắp xếp" },
    mgOut: { title: "Đầu ra đã trộn", sub: "phần tử đầu nhỏ hơn, mỗi lần" },
  }, { main: 'mgIn', tileName: el, rows: [{ n: 4, c0: 0, r: 0, name: 'left', asm: 'mgIn' }, { n: 4, c0: M.M_GAP, r: 0, name: 'right', asm: 'mgIn' }, { n: 8, c0: 0, r: M.M_OUT, name: 'out', asm: 'mgOut' }],
    code: [{ k: 'm', lines: M.MERGE, c: -0.6, r: M.M_OUT + 1.6 }] });

  W.stage('quick', [ST.quick - 3.5, 0.8], {
    qsArr: { title: "Quicksort", sub: "phân hoạch, rồi sắp xếp mỗi bên theo cùng cách" },
  }, { main: 'qsArr', tileName: el, rows: [{ n: M.QS.length, c0: 0, r: 0, name: 'a', asm: 'qsArr' }], code: [{ k: 'm', lines: M.QUICK, c: -0.6, r: 3.0 }] });

  W.stage('worst', [ST.worst - 4.5, 0.4], {
    wsArr: { title: "Quicksort trên đầu vào đã sắp xếp", sub: "phần tử cuối luôn là lớn nhất: mỗi lần chia là n − 1 và 0" },
  }, { main: 'wsArr', tileName: el, rows: [{ n: M.WORST_N, c0: 0, r: 0, name: 'a', asm: 'wsArr' }] });

  W.stage('heapsort', [ST.heapsort - M.HW / 2, 3.2], {
    hsTree: { title: "Đống tối đa", sub: "phần chưa sắp xếp của mảng, như một cây" },
    hsArr: { title: "Mảng", sub: "đống ở bên trái, phần đã sắp xếp (xanh) lớn dần từ bên phải" },
  }, { main: 'hsTree', group: id => id[0] === 'a' ? 'hsArr' : 'hsTree', tileName: (id, t) => id[0] === 'a' ? `Phần tử ${t.v}` : `Nút ${t.v}`, edgeName: () => "Một liên kết cha–con",
    rows: [{ n: M.HS.length, c0: 0, r: M.ARR_ROW, name: 'a', asm: 'hsArr' }], code: [{ k: 'm', lines: M.HEAPSORT, c: -0.4, r: M.ARR_ROW + 1.6 }] });

  W.stage('bound', [ST.bound - 3.5, 2.6], {
    dtTree: { title: "Một cây quyết định", sub: "mọi sắp xếp so sánh của a, b, c, dưới dạng các câu hỏi có/không" },
  }, { main: 'dtTree', tileName: (id, t) => id[0] === 'q' ? `So sánh ${t.v}` : `Lá: thứ tự ${t.v}`, edgeName: () => "Một kết quả" });

  W.stage('radix', [ST.radix - 4.5, 2.6], {
    rxArr: { title: "Danh sách", sub: "được gom sau mỗi lượt" },
    rxBk: { title: "Mười ngăn", sub: "mỗi chữ số một ngăn, từ 0 đến 9" },
  }, { main: 'rxArr', tileName: el, rows: [{ n: M.RADIX.length, c0: 0, r: 0, name: 'a', asm: 'rxArr', idx: false }, { n: 10, c0: 0, r: M.BUCKET_ROW - 1.0, asm: 'rxBk', name: "các ngăn" }] });

  W.stage('race', [ST.race - 5, 2.4], {
    rcBars: { title: `Số lần so sánh để sắp xếp cùng ${M.RACE_N} giá trị`, sub: "mỗi lần chạy một thanh" },
  }, { main: 'rcBars', tileName: id => M.RACE.find(r => r.k === id).name }).show(M.RACE.map((R, k) => ({ cls: 'mark', html: R.name, at: () => V(ST.race - 5, 2.4 - k * M.RACE_DY + 0.62, 0.1) })));

  return W.done();
}
