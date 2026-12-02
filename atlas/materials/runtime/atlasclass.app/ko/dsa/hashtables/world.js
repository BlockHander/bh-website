// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A hash table is a row
// of paper buckets with their indices; under chaining each bucket's chain hangs below it, node by node, joined by next
// arrows; under open addressing keys sit in the slots themselves. Costs and the birthday problem are on graph paper.
// Color code: red is the key being hashed, placed or probed (and the curve for linear probing); blue the second quantity
// (the key searched for, a key just placed, chaining's curves). Dark is a slot passed over or a tombstone.
import { stager } from '../algo.js';
import { graphBoard, curve, dot, rod, setRod, putAt, V } from '../kit.js';
import * as M from './model.js';

export const ST = { cover: 0, string: 40, chain: 80, probe: 120, tomb: 160, resize: 200, cost: 240, bday: 280 };
export const ORDER = Object.keys(ST);
const keyName = (id, t) => `키 ${t.v}`;

export function buildWorld(E) {
  const W = stager(E, ST, M);

  W.stage('cover', [ST.cover - 3, 2.4], {
    hvTable: { title: "체이닝을 쓰는 해시 테이블", sub: `버킷 ${M.CH_M}개, h(k) = k mod ${M.CH_M}` },
  }, { main: 'hvTable', tileName: keyName, edgeName: () => "사슬 연결 고리", rows: [{ n: M.CH_M, c0: 0, r: 0, name: "테이블", asm: 'hvTable' }] });

  W.stage('string', [ST.string - 4.6, 2.0], {
    shChars: { title: `문자열 "${M.STR}"`, sub: "각 문자가 하나의 수, 곧 그 코드" },
    shH: { title: "진행 중인 해시 h", sub: "h = 31·h + ord(ch), 그다음 mod m" },
    shTable: { title: "버킷", sub: `m = ${M.STR_M}` },
  }, { main: 'shChars', group: id => id === 'h' ? 'shH' : 'shChars', tileName: (id, t) => id === 'h' ? "해시 h" : `${t.v}번째 문자`,
    rows: [{ n: M.STR_M, c0: 0, r: M.SH_ROW, name: "테이블", asm: 'shTable' }],
    code: [{ k: 'm', lines: M.HASH, c: 0, r: M.SH_ROW + 1.6 }] });

  W.stage('chain', [ST.chain - 4.4, 2.4], {
    chTable: { title: "사슬 탐색", sub: "버킷으로 해시한 뒤 그 사슬을 훑기" },
    chQ: { title: "찾는 키", sub: M.CH_FIND.join(', then ') },
  }, { main: 'chTable', group: id => id === 'q' ? 'chQ' : 'chTable', tileName: keyName, edgeName: () => "사슬 연결 고리", rows: [{ n: M.CH_M, c0: 0, r: 0, name: "테이블", asm: 'chTable' }],
    code: [{ k: 'm', lines: M.SEARCH, c: -0.4, r: 5.6 }] });

  W.stage('probe', [ST.probe - 5, 1.0], {
    lpTable: { title: "개방 주소법, 선형 탐사", sub: `m = ${M.LP_M}: 충돌한 키는 다음 빈 슬롯을 차지` },
  }, { main: 'lpTable', tileName: keyName, rows: [{ n: M.LP_M, c0: 0, r: 0, name: "테이블", asm: 'lpTable' }],
    code: [{ k: 'm', lines: M.PROBE, c: 0, r: 2.6 }] });

  W.stage('tomb', [ST.tomb - 5.4, 0.6], {
    tbTable: { title: "개방 주소법에서의 삭제", sub: `${M.DEL_KEY}이(가) 툼스톤을 남김` },
    tbQ: { title: "찾는 키", sub: `${M.DEL_KEY}의 슬롯을 지나는 탐사 경로를 가진 ${M.DEL_FIND}` },
  }, { main: 'tbTable', group: id => id === 'q' ? 'tbQ' : 'tbTable', tileName: keyName, rows: [{ n: M.LP_M, c0: 0, r: 0, name: "테이블", asm: 'tbTable' }] });

  W.stage('resize', [ST.resize - 3.6, 3.2], {
    rsOld: { title: `m = ${M.RS_M}의 테이블`, sub: `α = ${M.RS_MAX}을(를) 넘으면 가득 참` },
    rsNew: { title: `m = ${M.RS.m}의 테이블`, sub: "모든 키를 재해시: k mod 4가 아니라 k mod 8" },
  }, { main: 'rsOld', tileName: keyName, rows: [{ n: M.RS_M, c0: 0, r: 0, name: "m = 4", asm: 'rsOld' }, { k: 'b', n: M.RS.m, c0: 0, r: M.RS_ROW2, name: "m = 8", asm: 'rsNew' }] });

  // ---------- 3.6 probes against α ----------
  {
    const S = W.scene('cost', {
      cbBoard: { title: "적재율 α에 따른 기대 탐사 횟수", sub: "체이닝(파랑)과 선형 탐사(빨강)" },
      cbA: { title: "적재율 α", sub: "키 n개 / 슬롯 m개" },
    });
    const B = graphBoard(S.ASM.cbBoard, { at: [ST.cost - 4.5, -4, 0], x: [0, 1], y: [0, 10], unit: [9, 0.8], grid: [0.1, 1], ticks: [0.25, 2] });
    const hue = { cu: 'blue', cs: 'blue', lu: 'red', ls: 'red' };
    M.COST.forEach(C => curve(B, S.ASM.cbBoard, C.f, 0, 0.98, { pal: hue[C.k], name: C.name, r: C.k[1] === 'u' ? 0.045 : 0.03 }));
    const dots = M.COST.map(C => { const d = dot(S.ASM.cbA, { r: 0.11, pal: hue[C.k], name: C.name }); d.userData.home = null; return d; });
    const line = rod(S.ASM.cbA, { r: 0.02, pal: 'dark', tone: 'lo', name: "현재의 α" });
    const tag = (C, a) => () => B.P(a, Math.min(C.f(a), 10)).add(V(0.25, 0.2, 0.1));
    S.show([...B.tickLabels({ xName: 'α', yName: 'probes' }), { cls: 'mark', html: "선형 탐사, 실패", at: () => B.P(0.82, 9.6).add(V(-3.4, 0, 0.1)) }, { cls: 'mark', html: "선형 탐사, 성공", at: tag(M.COST[3], 0.9) },
      { cls: 'mark', html: "체이닝, 실패", at: tag(M.COST[0], 0.98) }, { cls: 'mark', html: "체이닝, 성공", at: () => B.P(0.98, M.COST[1].f(0.98)).add(V(0.25, -0.3, 0.1)) }]);
    S.up(s => { const a = M.costAlpha(s); M.COST.forEach((C, i) => { const y = C.f(a); dots[i].visible = y <= 10; putAt(B, dots[i], a, Math.min(y, 10)); }); setRod(line, B.P(a, 0, 0.02), B.P(a, 10, 0.02)); });
  }

  // ---------- 3.7 the birthday problem ----------
  {
    const S = W.scene('bday', {
      bdBoard: { title: "충돌이 한 번 이상 있을 확률", sub: `키 n개를 버킷 ${M.BDAY_M}개에 해시` },
      bdN: { title: "키 n개", sub: "1부터 60까지 움직임" },
    });
    const B = graphBoard(S.ASM.bdBoard, { at: [ST.bday - 4.5, -3.5, 0], x: [0, 60], y: [0, 1], unit: [0.15, 7], grid: [5, 0.1], ticks: [10, 0.25] });
    curve(B, S.ASM.bdBoard, n => 1 - M.pNoCollision(Math.round(n)), 0, 60, { pal: 'red', name: 'P(collision)', n: 60, r: 0.045 });   // sampled at whole n
    const half = rod(S.ASM.bdBoard, { r: 0.02, pal: 'blue', tone: 'mid', name: "절반" }); setRod(half, B.P(0, 0.5, 0.02), B.P(60, 0.5, 0.02));
    const at23 = rod(S.ASM.bdBoard, { r: 0.02, pal: 'blue', tone: 'mid', name: `n = ${M.BDAY_HALF}` }); setRod(at23, B.P(M.BDAY_HALF, 0, 0.02), B.P(M.BDAY_HALF, 1, 0.02));
    const d = dot(S.ASM.bdN, { r: 0.13, pal: 'red', name: "이 n에서의 P(충돌)" }); d.userData.home = null;
    S.show([...B.tickLabels({ xName: 'n', yName: 'P' }), { cls: 'mark', html: `n = ${M.BDAY_HALF}`, at: () => B.P(M.BDAY_HALF, 1).add(V(0, 0.3, 0.1)) }]);
    S.up(s => { const n = Math.round(M.bdayN(s)); putAt(B, d, n, 1 - M.pNoCollision(n)); });
  }

  return W.done();
}
