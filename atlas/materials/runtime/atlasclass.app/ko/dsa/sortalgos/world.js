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
const el = (id, t) => `원소 ${t.v}`;

export function buildWorld(E) {
  const W = stager(E, ST, M);
  W.stage('cover', [ST.cover - 4, 0.8], {
    cvArr: { title: "피벗을 기준으로 분할하기", sub: `피벗 ${M.PART.at(-1)}: 작은 것은 왼쪽, 나머지는 오른쪽` },
  }, { main: 'cvArr', tileName: el, rows: [{ n: M.PART.length, c0: 0, r: 0, name: 'a', asm: 'cvArr' }], code: [{ k: 'm', lines: M.PARTITION, c: -0.6, r: 3.0 }] });

  W.stage('insertion', [ST.insertion - 2.5, 1.2], {
    isArr: { title: "삽입 정렬", sub: "각 키가 더 큰 것들을 지나 왼쪽으로 밀림" },
  }, { main: 'isArr', tileName: el, rows: [{ n: M.INS.length, c0: 0, r: 0, name: 'a', asm: 'isArr' }], code: [{ k: 'm', lines: M.INSERTION, c: -0.6, r: 2.0 }] });

  W.stage('merge', [ST.merge - 4.5, 2.2], {
    mgIn: { title: "정렬된 두 절반", sub: "왼쪽과 오른쪽, 각각 이미 정렬됨" },
    mgOut: { title: "병합 결과", sub: "매번 더 작은 앞쪽 원소" },
  }, { main: 'mgIn', tileName: el, rows: [{ n: 4, c0: 0, r: 0, name: 'left', asm: 'mgIn' }, { n: 4, c0: M.M_GAP, r: 0, name: 'right', asm: 'mgIn' }, { n: 8, c0: 0, r: M.M_OUT, name: 'out', asm: 'mgOut' }],
    code: [{ k: 'm', lines: M.MERGE, c: -0.6, r: M.M_OUT + 1.6 }] });

  W.stage('quick', [ST.quick - 3.5, 0.8], {
    qsArr: { title: "퀵 정렬", sub: "분할한 뒤, 양쪽을 같은 방식으로 정렬" },
  }, { main: 'qsArr', tileName: el, rows: [{ n: M.QS.length, c0: 0, r: 0, name: 'a', asm: 'qsArr' }], code: [{ k: 'm', lines: M.QUICK, c: -0.6, r: 3.0 }] });

  W.stage('worst', [ST.worst - 4.5, 0.4], {
    wsArr: { title: "정렬된 입력에서의 퀵 정렬", sub: "마지막 원소가 항상 가장 큼: 분할은 매번 n − 1과 0" },
  }, { main: 'wsArr', tileName: el, rows: [{ n: M.WORST_N, c0: 0, r: 0, name: 'a', asm: 'wsArr' }] });

  W.stage('heapsort', [ST.heapsort - M.HW / 2, 3.2], {
    hsTree: { title: "최대 힙", sub: "배열의 정렬되지 않은 부분을 트리로" },
    hsArr: { title: "배열", sub: "왼쪽은 힙, 오른쪽에서 정렬된 부분(파랑)이 커짐" },
  }, { main: 'hsTree', group: id => id[0] === 'a' ? 'hsArr' : 'hsTree', tileName: (id, t) => id[0] === 'a' ? `원소 ${t.v}` : `노드 ${t.v}`, edgeName: () => "부모–자식 연결",
    rows: [{ n: M.HS.length, c0: 0, r: M.ARR_ROW, name: 'a', asm: 'hsArr' }], code: [{ k: 'm', lines: M.HEAPSORT, c: -0.4, r: M.ARR_ROW + 1.6 }] });

  W.stage('bound', [ST.bound - 3.5, 2.6], {
    dtTree: { title: "결정 트리", sub: "a, b, c의 모든 비교 정렬을 예/아니요 질문으로" },
  }, { main: 'dtTree', tileName: (id, t) => id[0] === 'q' ? `${t.v} 비교` : `리프: 순서 ${t.v}`, edgeName: () => "결과" });

  W.stage('radix', [ST.radix - 4.5, 2.6], {
    rxArr: { title: "리스트", sub: "패스마다 모음" },
    rxBk: { title: "버킷 열 개", sub: "자릿수마다 하나, 0부터 9까지" },
  }, { main: 'rxArr', tileName: el, rows: [{ n: M.RADIX.length, c0: 0, r: 0, name: 'a', asm: 'rxArr', idx: false }, { n: 10, c0: 0, r: M.BUCKET_ROW - 1.0, asm: 'rxBk', name: "버킷" }] });

  W.stage('race', [ST.race - 5, 2.4], {
    rcBars: { title: `같은 값 ${M.RACE_N}개를 정렬하는 데 필요한 비교 횟수`, sub: "실행마다 막대 하나" },
  }, { main: 'rcBars', tileName: id => M.RACE.find(r => r.k === id).name }).show(M.RACE.map((R, k) => ({ cls: 'mark', html: R.name, at: () => V(ST.race - 5, 2.4 - k * M.RACE_DY + 0.62, 0.1) })));

  return W.done();
}
