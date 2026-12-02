// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, fee and balance comes from model.js (the EVM trace and the drain are run there).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const pct = (a, b) => `${((b / a - 1) * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "6단원", title: "스마트 컨트랙트", sub: "체인 위에 사는 프로그램",
    body: `
      <p class="lede">비트코인의 스크립트는 누가 코인을 쓸 수 있는지만 정한다. 이더리움(2015)에서는 누구나 <b>스마트 컨트랙트</b>를 배포할 수 있다. 자기 주소, 자기 잔액, 자기 저장소를 가진 프로그램이며, 모든 노드가 똑같은 방식으로 실행한다.</p>
      <p>컨트랙트는 혼자서는 아무것도 하지 않는다. 트랜잭션이 함수를 호출할 때 실행되고, 저장소가 그 결과를 다음 호출까지 보관한다. Solidity로 쓴 다음 컨트랙트는 호출자 수를 센다.</p>
      ${pre(["contract Counter {", "    uint256 public count;", "    function increment() public {", "        count = count + 1;", '    }', '}'], { r: [3] })}
      <p>모든 노드가 모든 호출을 실행해 똑같은 새 저장소 상태에 도달해야 한다. 그래서 컨트랙트는 스스로 시계를 읽거나 동전을 던지거나 웹 페이지를 가져올 수 없다. 체인 밖의 것은 트랜잭션으로 가져와야 한다.</p>
      <p>이 장에서는 컨트랙트를 실행하는 기계(6.1), 그 비용 지불(6.2), 대표적인 버그(6.3), 토큰(6.4), 기반 체인이 담을 수 있는 것보다 더 많은 일을 하는 두 가지 방법(6.5, 6.6)을 다룬다.</p>`,
    cam: { target: [ST.counter - 3, 1.6, 0], az: -6, el: 26, dist: 52 }, lit: 'storage', look: {}, scene: 'counter',
    fig: "increment() 호출 세 번",
  },
  {
    kicker: '6.1', title: "EVM", sub: "스택 기계, 모든 단계에 비용이 든다",
    body: `
      <p class="lede">컨트랙트는 <b>이더리움 가상 머신</b>(EVM)용 바이트코드로 컴파일된다. 256비트 워드를 쓰는 스택 기계이며, 비트코인 스크립트와 비슷하지만 반복문, 저장소, 다른 컨트랙트 호출이 있다.</p>
      <p>각 옵코드는 스택에서 입력을 꺼내(pop) 결과를 넣는다(push). 그림은 (2 + 3) × 4를 계산하는 프로그램을 실행한다.</p>
      ${tbl(['opcode', "실행 후 스택", "지금까지의 가스"], M.TRACE.map(r => [r.op, r.stack.join(', '), r.gas]))}
      <p>모든 옵코드에는 정해진 <b>가스</b> 비용이 있다. ${Object.entries(M.GAS).map(([k, v]) => `${k} ${v}`).join(', ')}. 저장소에 쓰는 데는 훨씬 더 많은 가스(수천)가 든다. 모든 노드가 그것을 영원히 보관해야 하기 때문이다.</p>
      <p>반복문이 허용되므로 프로그램이 끝나지 않을 수도 있다. 가스가 이 문제를 해결한다. 트랜잭션은 가스 한도를 정하고, 프로그램이 가스를 다 쓰면 중단되어 변경 사항이 취소되며, 사용한 가스는 그래도 지불해야 한다.</p>`,
    cam: { target: [ST.evm - 1, 2.4, 0], az: -4, el: 14, dist: 50 }, lit: 'stack', look: {}, scene: 'evm',
    fig: "바이트코드, 스택, 가스",
  },
  {
    kicker: '6.2', title: "가스 수수료", sub: "소각되는 기본 수수료",
    body: `
      <p class="lede">트랜잭션 수수료는 사용한 가스 × 가스당 가격이다. 이더 일반 전송은 가스 ${n0(M.TRANSFER_GAS)}를 쓴다. 런던 업그레이드(2021년 8월, EIP-1559) 이후 가격은 두 부분으로 이루어진다.</p>
      <div class="eq">${tex(String.raw`\text{fee} = \text{gas} \times (\text{base fee} + \text{tip})`)}</div>
      <p><b>기본 수수료</b>는 프로토콜이 정하며 <b>소각</b>된다. 누구에게도 지급되지 않고 파기된다. <b>팁</b>은 블록 제안자에게 간다. 각 블록에는 한도의 절반인 가스 목표가 있다. 블록이 목표보다 가득 차면 다음 블록의 기본 수수료가 오르고, 덜 차면 내리며, 변동은 최대 12.5%이다.</p>
      <div class="eq">${tex(String.raw`b_{n+1} = b_n\left(1 + \frac{1}{8}\cdot\frac{\text{used} - \text{target}}{\text{target}}\right)`)}</div>
      <p>그림에서 가득 찬 블록 네 개가 ${M.BASE0} gwei를 ${M.BASES[4].toFixed(2)} gwei로 올린다(매번 ×1.125). 빈 블록 두 개는 매번 12.5%씩 내린다. 가스 한도가 ${n0(M.LIMIT)}이면 한 블록에 일반 전송이 최대 ${n0(M.MAX_TRANSFERS)}건 들어가며, 초당 약 ${Math.round(M.MAX_TRANSFERS / M.BLOCK_S)}건이다.</p>`,
    cam: { target: [ST.fee - 2, 3.2, -1], az: -2, el: 6, dist: 50 }, lit: 'basefee', look: {}, scene: 'fee',
    fig: "수요를 따라가는 기본 수수료",
  },
  {
    kicker: '6.3', title: "재진입", sub: "이더리움을 갈라놓은 버그",
    body: `
      <p class="lede">이더를 보내는 컨트랙트는 제어권을 수신자에게 넘기고, 수신자는 이더를 받을 때 코드를 실행하는 다른 컨트랙트일 수 있다. 보내는 쪽이 자기 상태를 아직 다 갱신하지 않았다면, 그 코드가 다시 호출해 들어올 수 있다.</p>
      ${pre(["function withdraw() public {", "    uint256 amount = balance[msg.sender];", "    (bool ok, ) = msg.sender.call{value: amount}(\"\");", '    require(ok);', "    balance[msg.sender] = 0;", '}'], { r: [2], b: [4] })}
      <p>금고는 먼저 보내고(빨강) 나중에 잔액을 0으로 만든다(파랑). 공격자의 컨트랙트는 송금 도중에 withdraw()를 다시 호출한다. 잔액은 매번 ${M.DEPOSIT} ETH로 읽히고, 그림에서는 ${M.DRAIN.length}번 호출로 ${M.VAULT} ETH를 모두 가져간다.</p>
      <p>해결책은 밖으로 호출하기 전에 상태를 갱신하는 것이다(“확인, 효과, 상호작용”).</p>
      <p>${M.DAO.date}에 이 버그로 컨트랙트가 운영하던 크라우드펀딩 벤처 펀드 The DAO에서 약 ${M.DAO.eth} ETH가 빠져나갔다. ${M.DAO.fork}에 이더리움은 자금을 되돌리기 위해 하드 포크했다. 포크를 거부한 쪽은 원래 체인을 유지했고, 이것이 지금의 이더리움 클래식이다.</p>`,
    cam: { target: [ST.reenter - 1, 1.6, 0], az: -4, el: 22, dist: 48 }, lit: 'attacker', look: {}, scene: 'reenter',
    fig: "인출하고, 또 인출하고",
  },
  {
    kicker: '6.4', title: "토큰", sub: "컨트랙트 안의 장부",
    body: `
      <p class="lede"><b>토큰</b>은 체인의 코인이 아니다. 주소에서 금액으로 가는 표를 갖고 있다가 호출되면 그 표를 바꾸는 컨트랙트이다.</p>
      ${pre(["mapping(address => uint256) public balanceOf;", '', "function transfer(address to, uint256 amount) public {", "    require(balanceOf[msg.sender] >= amount);", "    balanceOf[msg.sender] -= amount;", "    balanceOf[to] += amount;", '}'], { r: [4, 5] })}
      <p><b>ERC-20</b> 표준(2015년 제안)은 transfer, balanceOf, approve 등의 이름을 정해 두어, 지갑과 거래소가 어떤 토큰이든 같은 방식으로 다룰 수 있게 한다. 그림에서는 ${M.SENDS.length}번의 전송으로 세 명의 보유자 사이에서 토큰이 움직이고, 총량은 ${M.SUPPLY}으로 유지된다.</p>
      <p><b>ERC-721</b> 토큰은 대체 불가능하다. 각각 고유한 id와 한 명의 소유자가 있으므로, 표는 소유자에서 금액으로 가는 대신 id에서 소유자로 간다.</p>
      <p>토큰은 표일 뿐이므로 컨트랙트를 쓴 사람이 규칙을 정한다. 어떤 것은 더 발행하거나 계정을 동결할 수 있다. 코드를 읽어야 토큰이 실제로 무엇인지 알 수 있다.</p>`,
    cam: { target: [ST.token - 1, 3.6, -1], az: -2, el: 6, dist: 48 }, lit: 'changed', look: {}, scene: 'token',
    fig: "한 컨트랙트 안의 잔액",
  },
  {
    kicker: '6.5', title: "롤업", sub: "다른 곳에서 실행하고, 여기서 정산한다",
    body: `
      <p class="lede">모든 노드가 모든 트랜잭션을 실행하므로 기반 체인은 느리고 공간이 부족하다. <b>롤업</b>은 별도의 체인에서 트랜잭션을 실행하고, 결과 상태에 대한 커밋먼트와 함께 압축한 배치로 기반 체인에 게시한다.</p>
      <p>데이터가 기반 체인에 있으므로 누구나 롤업의 상태를 다시 만들 수 있고, 사용자는 언제든 인출할 수 있다. 문제는 기반 체인이 배치의 새 상태가 옳다는 것을 어떻게 아느냐이다.</p>
      ${tbl(['', "옵티미스틱 롤업", "ZK 롤업"], [['assumes', "이의가 없으면 유효", 'nothing'], ['proof', "누군가 이의를 제기하면 사기 증명", "배치마다 유효성 증명"], ['withdrawal', `이의 제기 기간(약 ${M.CHALLENGE_DAYS}일)을 기다린다`, "증명이 검증되는 즉시"]])}
      <p>그림에서 롤업 트랜잭션 ${M.BATCH * M.BATCHES}개가 게시 ${M.BATCHES}건이 된다. 덴쿤 업그레이드(${M.BLOBS}, EIP-4844) 이후 롤업은 데이터를 더 저렴한 <b>블롭</b>으로 게시하며, 노드는 이를 약 18일 동안 보관한다.</p>`,
    cam: { target: [ST.rollup + 1.5, 0.8, 0.5], az: -4, el: 40, dist: 64 }, lit: 'batch', look: {}, scene: 'rollup',
    fig: "많은 트랜잭션, 하나의 배치",
  },
  {
    kicker: '6.6', title: "결제 채널", sub: "트랜잭션 두 개, 많은 결제",
    body: `
      <p class="lede">서로 자주 결제하는 두 당사자는 <b>채널</b>에 자금을 잠글 수 있다. 온체인 트랜잭션 하나로 코인을 컨트랙트(또는 2-of-2 멀티시그) 아래에 두면, 두 사람의 서명이 모두 있어야 쓸 수 있다.</p>
      <p>이후 각 결제는 그 자금의 새로운 분배일 뿐이며, 둘 다 서명하고 둘 다 보관하지만 브로드캐스트하지는 않는다. 그림에서 앨리스는 밥에게 ${M.PAY} ETH를 ${M.NPAY}번 보내고, 분배는 ${M.CHAN[0].join(' | ')}에서 ${M.CHAN[M.NPAY].join(' | ')}으로 바뀐다. 마지막 분배만 닫기 트랜잭션에서 게시된다.</p>
      <p>한쪽이 자기에게 유리한 옛 분배를 게시하면, 상대방에게는 더 새로운 서명본을 게시할 수 있는 기간이 있으며, 비트코인의 <b>라이트닝 네트워크</b>에서는 속인 쪽이 채널의 모든 것을 잃는다. 그래서 각자 체인을 지켜보거나 워치타워에 비용을 내고 맡겨야 한다.</p>
      <p>채널은 서로 이어져 네트워크가 된다. 앨리스는 캐럴과의 채널이 없어도 밥을 거쳐 캐럴에게 결제할 수 있다. 해시 잠금 결제는 경로 전체에서 정산되거나 전혀 정산되지 않는다.</p>`,
    cam: { target: [ST.channel - 1, 1, 1.5], az: -4, el: 30, dist: 56 }, lit: 'split', look: {}, scene: 'channel',
    fig: "채널 안의 결제",
  },
];

export const PLATES = {
  contract: { text: "컨트랙트: 주소에 있는 코드로, 호출될 때마다 모든 노드가 실행한다.", facts: () => [['functions', 'increment()']] },
  storage: { text: "컨트랙트의 저장소: 호출 사이에 체인에 보관되는 숫자 하나.", facts: s => [['count', M.counterAt(at(s, 'counter')).count]] },
  callers: { text: "각각 increment()를 호출하는 세 개의 트랜잭션.", facts: () => M.CALLS.map(c => [c, 'increment()']) },
  call: { text: "진행 중인 호출: count = count + 1.", facts: () => [['function', 'increment()']] },
  program: { text: "바이트코드, 한 단계에 옵코드 하나.", facts: () => M.PROG.map(([op, a], i) => [`step ${i + 1}`, a === undefined ? op : `${op} ${a}`]) },
  stack: { text: "스택: 맨 위 워드는 빨간색.", facts: s => { const r = M.TRACE[M.evmAt(at(s, 'evm')).k]; return [['after', r.op], ['stack', r.stack.join(', ')]]; } },
  gas: { text: "지금까지 사용한 가스: 옵코드마다 정해진 비용이 있다.", facts: s => [['gas', M.TRACE[M.evmAt(at(s, 'evm')).k].gas], ["프로그램 전체", M.GAS_TOTAL]] },
  basefee: { text: "각 블록의 기본 수수료(가스당 gwei). 소각된다.", facts: () => M.BASES.slice(0, 6).map((b, i) => [`block ${i + 1}`, b.toFixed(2)]) },
  fullness: { text: "각 블록이 사용한 가스의 한도 대비 비율. 목표는 50%.", facts: () => M.FULL.slice(0, 6).map((f, i) => [`block ${i + 1}`, `${Math.round(f * 100)}%`]) },
  vault: { text: "금고: 잔액을 0으로 만들기 전에 먼저 보낸다.", facts: s => { const k = M.reenterAt(at(s, 'reenter')).k; return [['left', `${k ? M.DRAIN[k - 1] : M.VAULT} ETH`]]; } },
  attacker: { text: "공격자의 컨트랙트: 이더를 받으면 withdraw()를 다시 호출한다.", facts: s => [['taken', `${M.reenterAt(at(s, 'reenter')).k * M.DEPOSIT} ETH`], ['deposited', `${M.DEPOSIT} ETH`]] },
  coins: { text: "금고의 이더: 코인 하나는 공격자의 예치금이고 나머지는 다른 사람들의 것이다.", facts: () => [['total', `${M.VAULT} ETH`]] },
  loop: { text: "withdraw → 송금 → 수신 → withdraw, 잔액이 0이 되기도 전에.", facts: () => [["비우는 데 필요한 호출", M.DRAIN.length]] },
  balances: { text: "balanceOf: 보유자와 금액을 담은 토큰의 표.", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return M.HOLDERS.map(([h], i) => [h, M.BALS[k][i]]); } },
  changed: { text: "마지막 전송으로 바뀐 두 잔액.", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return k ? [['from', M.HOLDERS[M.SENDS[k - 1][0]][0]], ['to', M.HOLDERS[M.SENDS[k - 1][1]][0]], ['amount', M.SENDS[k - 1][2]]] : [['transfers', 0]]; } },
  l2: { text: "롤업: 트랜잭션이 실행되는 별도의 체인.", facts: () => [["배치 크기", M.BATCH]] },
  txs: { text: "다음 배치를 기다리는 롤업 트랜잭션.", facts: s => [["지금까지", Math.floor(M.rollupAt(at(s, 'rollup')).n)]] },
  l1: { text: "각 배치의 데이터와 상태 커밋먼트를 담는 기반 체인.", facts: () => [["2024년부터의 데이터", 'blobs']] },
  batch: { text: "배치: 많은 롤업 트랜잭션을 기반 체인 게시 한 건으로.", facts: s => [['posted', Math.floor(M.rollupAt(at(s, 'rollup')).n / M.BATCH)]] },
  parties: { text: "앨리스와 밥: 둘 다 새 분배마다 서명한다.", facts: () => [['locked', `${M.CH.alice + M.CH.bob} ETH`]] },
  split: { text: "채널의 자금, 앨리스(파랑)와 밥(빨강)이 나눠 가진다.", facts: s => { const k = M.channelAt(at(s, 'channel')).k; return [["Alice", M.CHAN[k][0]], ["추", M.CHAN[k][1]], ['payments', k]]; } },
  onchain: { text: "체인이 보는 단 두 개의 트랜잭션: 열기와 닫기.", facts: () => [["온체인", 2], ['payments', M.NPAY]] },
};
