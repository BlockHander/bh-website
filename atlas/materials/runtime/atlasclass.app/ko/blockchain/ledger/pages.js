// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every amount, hash and count comes from model.js; the genesis header is rebuilt and hashed there.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const U = M.UTXO, G = M.GENESIS;

export const PAGES = [
  {
    kicker: "3장", title: "트랜잭션과 블록", sub: "모두가 보관하는 장부",
    body: `
      <p class="lede">은행은 장부 하나를 보관하고 모두가 그것을 믿는다. 블록체인에는 은행이 없다. <b>모든 노드가 자기만의 전체 사본을 보관</b>하며, 그 내용에 서로 합의해야 한다.</p>
      <p>어려운 점은 <b>이중 지불</b>이다. 디지털 돈은 데이터일 뿐이고, 데이터는 복사할 수 있다. 앨리스가 같은 코인을 밥과 캐럴에게 모두 보내지 못하게 하는 것은 무엇일까? 장부 관리자가 하나라면 관리자가 두 번째 결제를 거부한다. 관리자가 없다면 모든 노드가 어느 결제가 먼저인지 합의해야 한다.</p>
      <p>답은 두 부분으로 이루어진다. 이 장은 그 첫 부분이다. 결제가 어떻게 기록되고(<b>트랜잭션</b>, 3.1–3.3), 어떻게 묶이는지(<b>블록</b>, 3.4–3.5), 아직 블록에 들어가지 않은 결제를 노드가 어떻게 보관하는지(3.6)를 다룬다. 4장과 5장이 둘째 부분이다. 어느 블록이 인정되는지 노드들이 어떻게 합의하는가이다.</p>
      <p>그림에서 결제는 한 노드를 떠나 피어 투 피어로 전달되어 ${M.NODES}개 노드 모두가 갖게 된다.</p>`,
    cam: { target: [ST.ledger, 0.8, 0], az: -4, el: 40, dist: 58 }, lit: 'payment', look: {}, scene: 'ledger',
    fig: "모든 노드로 전달되는 결제",
  },
  {
    kicker: '3.1', title: "미사용 출력", sub: "비트코인의 코인은 출력이다",
    body: `
      <p class="lede">비트코인에는 계정 잔액이 없다. 트랜잭션은 이전 트랜잭션의 출력을 <b>소비하고</b> <b>새 출력을 만든다</b>. 내가 가진 코인은 내 키에 잠겨 있는 <b>미사용 트랜잭션 출력</b>(UTXO)이다.</p>
      <p>출력은 지폐처럼 <b>통째로</b> 소비된다. 앨리스가 밥에게 ${M.coins(U.outs[0][1])}를 보내려면 ${U.ins.map(([, v]) => M.coins(v)).join(' and ')}짜리 출력들(합계 ${M.coins(M.IN_SUM)})을 소비하고, 밥을 위해 ${M.coins(U.outs[0][1])}짜리 출력을 만들고, 자신에게 돌아오는 ${M.coins(U.outs[1][1])}짜리 출력을 <b>거스름돈</b>으로 만든다.</p>
      ${pre([...U.ins.map(([w, v]) => `in    ${M.coins(v).padStart(6)}  ${w}`), ...U.outs.map(([w, v]) => `out   ${M.coins(v).padStart(6)}  ${w}`), `수수료   ${M.coins(M.FEE).padStart(6)}  입력 − 출력`], { r: [0, 1], b: [2, 3] })}
      <p>입력에서 출력을 뺀 값, 여기서는 ${M.coins(M.FEE)}가 트랜잭션을 포함해 주는 사람에게 가는 <b>수수료</b>이다. 금액은 정수 <b>사토시</b> 단위이다(코인 1개 = ${n0(M.SAT)}).</p>
      <p>노드는 트랜잭션을 미사용 출력의 집합과 대조한다. 각 입력이 그 안에 있어야 하고 소비하면 그 출력이 제거되므로, 두 번째 소비는 무효이다.</p>`,
    cam: { target: [ST.utxo, 1.2, 0.4], az: -4, el: 30, dist: 58 }, lit: 'tx', look: {}, scene: 'utxo',
    fig: "출력 두 개가 소비되고, 두 개가 만들어진다",
  },
  {
    kicker: '3.2', title: "잠금 스크립트", sub: "누가 출력을 쓸 수 있는가",
    body: `
      <p class="lede">각 출력에는 작은 프로그램인 <b>잠금 스크립트</b>가 붙어 있다. 쓰려면 쓰는 사람이 <b>잠금 해제 스크립트</b>를 내야 한다. 노드는 둘을 이어서 스택에서 실행하며, 실행이 TRUE로 끝나야만 출력을 쓸 수 있다.</p>
      <p>흔한 “공개 키 해시로 지불”(P2PKH) 잠금은 이렇게 말한다. <i>해시가 이 값이 되는 공개 키와, 그 키로 만든 유효한 서명을 보여라</i>.</p>
      ${pre(M.RUN_OK.trace.map(([op, st]) => `${op.padEnd(15)} [${st.join(', ')}]`), { b: [0, 1], r: [M.SCRIPT.length - 1] })}
      <p>OP_DUP는 키를 복사하고, OP_HASH160은 그것을 해시하며(SHA-256 다음 RIPEMD-160), OP_EQUALVERIFY는 잠금의 해시와 다르면 스크립트를 멈추고, OP_CHECKSIG는 서명을 확인해 TRUE를 남긴다.</p>
      <p>다른 키를 쓰면 해시가 달라 스크립트는 OP_EQUALVERIFY에서 멈춘다(여기서 실행한 결과: ${M.RUN_BAD.ok ? 'passes' : 'fails'}). 스크립트에는 반복문이 없으므로 모든 스크립트가 금방 끝난다.</p>`,
    cam: { target: [ST.script - 1.4, 2.6, -1], az: 0, el: 10, dist: 46 }, lit: 'stack', look: {}, scene: 'script',
    fig: "스택에서 실행되는 P2PKH 스크립트",
  },
  {
    kicker: '3.3', title: "계정과 논스", sub: "이더리움은 잔액을 보관한다",
    body: `
      <p class="lede">이더리움은 대신 <b>계정 모델</b>을 쓴다. 상태는 계정의 표이고, 각 계정에는 <b>잔액</b>과 <b>논스</b>(그 계정이 보낸 트랜잭션의 수)가 있다.</p>
      <p>트랜잭션은 “앨리스에서 밥에게 ${M.coins(M.ACCT.send)}를 옮긴다”라고 말하고, 앨리스의 논스(${M.ACCT.nonce})를 싣고, 서명된다. 앨리스의 잔액이 감당할 수 있고 논스가 그녀의 현재 논스와 같을 때만 유효하다. 그 뒤 앨리스는 ${M.coins(M.AFTER.alice)}와 논스 ${M.AFTER.nonce}을 갖고, 밥은 ${M.coins(M.AFTER.bob)}를 갖는다.</p>
      ${tbl(['', "UTXO(비트코인)", "계정(이더리움)"], [['state', "미사용 출력의 집합", "계정마다 잔액과 논스"], ["결제 하나", "출력을 통째로 소비하고 거스름돈을 만든다", "잔액을 빼고 더한다"], ["재전송을 막는다", "출력은 한 번만 쓸 수 있다", "각 논스는 한 번만 쓸 수 있다"]])}
      <p>논스가 <b>재전송 공격</b>을 막는다. 누구든 앨리스의 서명된 트랜잭션을 다시 브로드캐스트할 수 있지만, 그 논스는 이미 쓰였으므로 거부된다.</p>`,
    cam: { target: [ST.account, 1.4, 0], az: -4, el: 20, dist: 54 }, lit: 'acctx', look: {}, scene: 'account',
    fig: "전송 한 번, 그리고 거부된 재전송",
  },
  {
    kicker: '3.4', title: "블록 헤더", sub: "모든 것을 확정하는 80바이트",
    body: `
      <p class="lede"><b>블록</b>은 트랜잭션 묶음에 <b>헤더</b>를 더한 것이다. 비트코인의 헤더는 ${M.HEADER_BYTES}바이트이며 필드가 여섯 개이다.</p>
      ${tbl(['field', 'bytes', "담고 있는 것"], M.FIELDS.map(([f, b], i) => [f, b, ["규칙 버전", "이전 헤더의 해시", "트랜잭션들의 머클 루트", "1970년 이후 초", "목표값(4장)", "채굴자가 바꾸는 것"][i]]))}
      <p><b>머클 루트</b>를 통해 헤더의 해시는 모든 트랜잭션을 확정하고, 이전 해시를 통해 그 앞의 모든 역사를 확정한다.</p>
      <p>그림은 비트코인의 첫 헤더인 <b>제네시스 블록</b>(${M.GENESIS_DATE})을 다시 만들어 SHA-256으로 두 번 해시한다.</p>
      ${pre([M.GENESIS_HASH], { r: [0] })}
      <p>게시된 해시와의 비교: ${G.ok ? 'matches' : "일치하지 않는다"}. 해시는 제로인 16진수 자리 ${M.ZEROS}개로 시작한다(4장).</p>`,
    cam: { target: [ST.header, 1.6, -0.8], az: -4, el: 26, dist: 76 }, lit: 'header', look: {}, scene: 'header',
    fig: "제네시스 헤더, 필드별로",
  },
  {
    kicker: '3.5', title: "블록의 체인", sub: "결제 하나를 바꾸면 그 뒤의 모든 블록이 깨진다",
    body: `
      <p class="lede">각 헤더는 이전 헤더의 해시를 담는다. 이제 1장의 해시 포인터와 머클 트리가 결합한다. 트랜잭션은 블록의 머클 루트가, 루트는 헤더의 해시가, 그 해시는 다음 헤더가 보호한다.</p>
      <p>그림에서 누군가 블록 ${M.EDIT.b + 1}의 “${esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])}”을 “${esc(M.EDIT.to)}”로 바꾼다. 블록의 머클 루트가 바뀌므로 헤더 해시가 바뀌고, 그래서 블록 ${M.EDIT.b + 2}의 이전 블록 포인터가 더는 맞지 않는다. 그것을 고치면 블록 ${M.EDIT.b + 2}의 해시가 바뀌고, 이는 가장 새로운 블록까지 이어진다.</p>
      ${pre(M.HDR.map((h, i) => `블록 ${i + 1}  루트 ${h.root.slice(0, 8)} → ${M.HDR_T[i].root.slice(0, 8)}   해시 ${h.hash.slice(0, 8)} → ${M.HDR_T[i].hash.slice(0, 8)}`), { r: M.HDR.map((_, i) => i).filter(i => i >= M.EDIT.b) })}
      <p>그래서 <b>가장 최근 블록 해시</b>만 아는 노드도 전체 역사를 확인할 수 있다. 역사를 다시 쓰려면 이후의 모든 블록을 다시 만들어야 하고, 4장은 각 블록을 다시 만드는 데 큰 비용이 들게 만든다.</p>`,
    cam: { target: [ST.blocks, 0.6, 0], az: -4, el: 52, dist: 100 }, lit: 'edited', look: {}, scene: 'blocks',
    fig: "수정된 결제가 다음 포인터를 끊는다",
  },
  {
    kicker: '3.6', title: "멤풀과 이중 지불", sub: "블록을 기다리는 중",
    body: `
      <p class="lede">새 트랜잭션은 각 노드가 확인하고 <b>멤풀</b>에 보관한다. 멤풀은 아직 블록에 들어가지 않은 유효한 트랜잭션의 풀이다. 블록 공간은 한정되어 있으므로 채굴자는 <b>크기 단위당 수수료</b>를 가장 많이 내는 트랜잭션을 고른다.</p>
      <p>그림에서 블록에는 ${M.CAP} vB(가상 바이트)의 공간이 있다. 수수료율이 높은 것부터 가져오면 채굴자는 ${M.BLOCK.inBlock.length}을 넣을 수 있다. ${M.BLOCK.inBlock.map(t => t[0]).join(', ')}이며, 수수료로 ${n0(M.BLOCK.fees)} 사토시를 번다. 실제 비트코인 블록은 2017년 세그윗 업그레이드 이후 ${n0(M.MAX_WEIGHT)} 웨이트 유닛(약 백만 vB)으로 제한된다.</p>
      <p>${M.CONFLICT[0]}와 ${M.CONFLICT[1]}은 같은 출력을 소비한다. <b>이중 지불</b>이다. 각각은 따로는 유효하지만 체인에는 하나만 들어갈 수 있다. 채굴자는 수수료가 더 높은 ${M.WINNER}을 택하고, 블록이 받아들여지면 ${M.LOSER}은 무효가 되어 모든 멤풀에서 버려진다.</p>
      <p>그래서 상인은 아직 멤풀에 있는 결제를 믿어서는 안 된다. 결제자가 더 높은 수수료의 충돌 트랜잭션으로 경쟁시킬 수 있기 때문이다. 얼마나 깊어야 안전한지는 4장에서 다룬다.</p>`,
    cam: { target: [ST.mempool, 0.6, 0], az: -4, el: 50, dist: 62 }, lit: 'double', look: {}, scene: 'mempool',
    fig: "수수료율이 가장 높은 것들이 블록을 채운다",
  },
];

export const PLATES = {
  nodes: { text: "모든 풀 노드는 체인 전체를 보관하고 모든 블록과 트랜잭션을 직접 확인한다.", facts: () => [['nodes', M.NODES]] },
  payment: { text: "결제 하나가 모든 노드가 가질 때까지 노드에서 노드로 전달된다.", facts: s => [['spread', `${Math.round(100 * M.ledgerAt(at(s, 'ledger')).spread)}%`]] },
  inputs: { text: "앨리스가 가진 미사용 출력들, 각각 통째로 소비된다.", facts: () => U.ins.map(([w, v], i) => [`input ${i + 1}`, M.coins(v)]) },
  tx: { text: "트랜잭션: 소비하는 출력에 대한 참조, 앨리스의 서명, 그리고 새 출력.", facts: () => [['in', M.coins(M.IN_SUM)], ['out', M.coins(M.OUT_SUM)], ['fee', M.coins(M.FEE)]] },
  outputs: { text: "새 출력: 밥에게 가는 결제, 그리고 앨리스에게 돌아오는 거스름돈.", facts: () => U.outs.map(([w, v]) => [esc(w), M.coins(v)]) },
  fee: { text: "수수료: 입력에서 출력을 뺀 값, 트랜잭션을 포함한 채굴자가 가져간다.", facts: () => [['fee', `${M.coins(M.FEE)}(${n0(M.FEE)} 사토시)`]] },
  code: { text: "잠금 해제 스크립트(파랑: 서명과 공개 키) 뒤에 잠금 스크립트가 이어진다.", facts: () => [['items', M.SCRIPT.length]] },
  stack: { text: "스택. 맨 위에 TRUE가 남은 채 끝나면 스크립트가 성공한다.", facts: s => { const k = M.scriptAt(at(s, 'script')).step; return [['step', `${k} of ${M.SCRIPT.length}`], ['op', k ? esc(M.SCRIPT[k - 1]) : '—']]; } },
  accounts: { text: "계정 두 개, 각각 잔액과 논스를 가진다.", facts: s => { const a = M.accountAt(at(s, 'account')).applied; return [["Alice", `${M.coins(a ? M.AFTER.alice : M.ACCT.alice)}, 논스 ${a ? M.AFTER.nonce : M.ACCT.nonce}`], ["추", M.coins(a ? M.AFTER.bob : M.ACCT.bob)]]; } },
  acctx: { text: "보낸 사람의 논스를 실은, 서명된 전송.", facts: () => [['amount', M.coins(M.ACCT.send)], ['nonce', M.ACCT.nonce]] },
  replay: { text: "같은 서명된 트랜잭션을 다른 누군가가 다시 보냈다. 논스가 이미 쓰였으므로 거부된다.", facts: () => [['nonce', `${M.ACCT.nonce}(이미 사용됨)`]] },
  header: { text: "비트코인의 블록 헤더: 필드 여섯 개, 80바이트.", facts: () => M.FIELDS.map(([f, b]) => [f, `${b} bytes`]) },
  hdrhash: { text: "블록의 해시: 80바이트의 헤더에 SHA-256을 두 번 적용한 값.", facts: () => [["제네시스 해시", `${M.GENESIS_HASH.slice(0, 16)}…`], ["게시된 값과 일치", G.ok ? 'yes' : 'no']] },
  chain: { text: "블록 네 개. 각 헤더는 이전 헤더의 해시와 자기 트랜잭션들의 머클 루트를 담는다.", facts: () => [["최신 해시", M.HDR.at(-1).hash.slice(0, 16)]] },
  prevs: { text: "이전 블록 해시: 체인을 이루는 해시 포인터.", facts: () => M.HDR.slice(1).map((h, i) => [`block ${i + 2}`, h.prev.slice(0, 12)]) },
  edited: { text: "트랜잭션 하나를 나중에 바꿨다. 그 블록의 루트와 해시가 바뀌고 다음 포인터가 끊어진다.", facts: () => [['was', esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])], ['now', esc(M.EDIT.to)]] },
  pool: { text: "멤풀: 포함되기를 기다리는 유효한 트랜잭션들, 각각 vB당 사토시로 나타낸 수수료율을 낸다.", facts: () => [['waiting', M.POOL.length]] },
  newblock: { text: `다음 블록: 더 들어갈 수 없을 때까지 수수료율 순으로 채워진다.`, facts: () => [['space', `${M.CAP} vB 중 ${M.BLOCK.size}`], ['fees', `${n0(M.BLOCK.fees)} sat`]] },
  double: { text: "같은 출력을 소비하는 두 트랜잭션. 채굴자는 수수료가 높은 쪽을 택하고, 다른 쪽은 무효가 된다.", facts: () => [['kept', M.WINNER], ['dropped', M.LOSER]] },
};
