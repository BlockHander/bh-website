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
const nodeName = (id, t) => t.v === 'None' ? "None: 리스트의 끝" : `${t.v}을(를) 가진 노드`;

export function buildWorld(E) {
  const W = stager(E, ST, M);

  W.stage('cover', [ST.cover - 5, 0.6], {
    cvList: { title: "단일 연결 리스트", sub: "각 노드는 값과 다음 노드를 가리키는 포인터를 가짐" },
    cvNew: { title: "새 노드", sub: `${M.COVER_VALS[M.COVER_AFTER]} 뒤에 ${M.COVER_NEW}을(를) 끼워 넣음` },
  }, { main: 'cvList', group: id => id === 'new' ? 'cvNew' : 'cvList', tileName: nodeName, edgeName: () => "next 포인터",
    code: [{ k: 'm', lines: M.SPLICE, c: 0, r: 3.6 }] });

  {
    const S = W.stage('array', [ST.array - 4, 1.0], {
      arBlock: { title: "배열", sub: `하나의 블록: 용량 ${M.ARR_CAP}, 크기 ${M.ARR.length}` },
      arNew: { title: "삽입된 값", sub: `${M.ARR_V}, 인덱스 ${M.ARR_AT}에` },
    }, { main: 'arBlock', group: id => id === 'x' ? 'arNew' : 'arBlock', rows: [{ n: M.ARR_CAP, c0: 0, r: 0, name: 'a', asm: 'arBlock' }],
      code: [{ k: 'm', lines: M.INSERT, c: -0.6, r: 3.0 }] });
    S.show(Array.from({ length: M.ARR_CAP }, (_, i) => ({ cls: 'tick', html: String(M.addr(i)), at: () => S.W(i + 0.3, -0.95, 0.1) })));
  }

  W.stage('walk', [ST.walk - 6, 0.6], {
    wkList: { title: "단일 연결 리스트", sub: "head를 통해서만, next를 하나씩 따라 도달" },
    wkNew: { title: "맨 앞에 푸시된 노드", sub: "O(1): head만 움직이고 나머지는 그대로" },
  }, { main: 'wkList', group: id => id === 'p' ? 'wkNew' : 'wkList', tileName: nodeName, edgeName: () => "next 포인터",
    code: [{ k: 'm', lines: M.FIND, c: 0, r: 2.6 }, { k: 'p', lines: M.PUSH_FRONT, c: 7.5, r: 2.6 }] });

  W.stage('del', [ST.del - 4, 0.6], {
    dlList: { title: "연결 리스트에서 제거하기", sub: `${M.DEL_V}을(를) 가진 노드는 건너뜀` },
  }, { main: 'dlList', tileName: nodeName, edgeName: () => "next 포인터",
    code: [{ k: 'm', lines: M.REMOVE, c: 0, r: 2.8 }] });

  W.stage('stack', [ST.stack - 6, 1.6], {
    skStr: { title: "줄", sub: `"${M.BRACKETS}", 왼쪽에서 오른쪽으로 읽음` },
    skStack: { title: "굴뚝", sub: "후입선출: 여는 괄호는 짝이 올 때까지 여기서 기다림" },
  }, { main: 'skStr', group: id => id[0] === 'k' ? 'skStack' : 'skStr', ptrAsm: 'skStack', tileName: (id, t) => id[0] === 'k' ? `${t.v} 푸시됨` : `${t.v}번째 문자`,
    rows: [{ n: M.BRACKETS.length, c0: 0, r: 0, name: 's', asm: 'skStr' }],
    code: [{ k: 'm', lines: M.MATCH, c: -0.6, r: 4.0 }] });

  W.stage('ring', [ST.ring - 3, 0.4], {
    rgBuf: { title: "링 버퍼", sub: `용량 ${M.RING_CAP}: 슬롯이 한 바퀴 돎` },
  }, { main: 'rgBuf', rows: [{ n: M.RING_CAP, c0: 0, r: 0, name: "데이터", asm: 'rgBuf' }],
    code: [{ k: 'm', lines: M.RING, c: -1.2, r: 3.2 }] });

  W.stage('choose', [ST.choose - 4.4, 1.6], {
    chArr: { title: "배열의 앞에 추가하기", sub: "모든 원소가 오른쪽으로 밀림" },
    chList: { title: "연결 리스트의 앞에 추가하기", sub: "새 노드 하나, 포인터 하나" },
  }, { main: 'chArr', group: id => id[0] === 'l' || id[0] === 'e' ? 'chList' : 'chArr', edgeAsm: () => 'chList', tileName: (id, t) => id[0] === 'l' ? `${t.v}을(를) 가진 노드` : `원소 ${t.v}`,
    rows: [{ n: M.PRE.length, c0: 0, r: 0, asm: 'chArr' }] });

  return W.done();
}
