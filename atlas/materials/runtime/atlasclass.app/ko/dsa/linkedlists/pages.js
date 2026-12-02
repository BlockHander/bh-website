// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const arrow = a => a.join(' → ') + " → None";
const RING_DESC = M.RING_OPS.map(o => o === 'd' ? 'dequeue' : `enqueue ${o}`).join(', ');

export const PAGES = [
  {
    kicker: "2장", title: "리스트, 스택, 큐", sub: "배열, 연결 리스트, 그리고 두 가지 규율",
    body: `
      <p class="lede"><b>자료구조</b>는 어떤 연산이 싸도록 데이터를 메모리에 배치하는 방식입니다. 순서가 있는 나열의 기본 배치는 두 가지입니다. 하나의 연속된 블록인 <b>배열</b>과, 각각 다음을 가리키는 떨어진 노드들인 <b>연결 리스트</b>입니다.</p>
      <p>그림은 연결 리스트 ${arrow(M.COVER_VALS)}입니다. ${M.COVER_VALS[M.COVER_AFTER]} 뒤에 ${M.COVER_NEW}을(를) 삽입하려면 노드를 만들고, 그것이 ${M.COVER_VALS[M.COVER_AFTER]}의 다음 노드를 가리키게 한 뒤, ${M.COVER_VALS[M.COVER_AFTER]}이(가) 그 노드를 가리키게 합니다.</p>
      ${pre(M.SPLICE)}
      <p>리스트가 아무리 길어도 포인터 두 개만 바뀝니다. <b>O(1)</b>입니다. 두 대입의 순서가 중요합니다. 순서를 거꾸로 하면 prev.next가 이미 새 노드를 가리키므로 나머지 리스트를 잃게 됩니다.</p>
      <p>이 장은 두 배치를 비교한(2.1–2.3) 뒤, 그 위에 제한된 두 나열인 <b>스택</b>(2.4)과 <b>큐</b>(2.5)를 만들고, 고르는 법(2.6)으로 끝납니다.</p>
    `,
    cam: cam([ST.cover - 0.5, -0.9, 0], 30), lit: 'cvNew', look: { p: 0 }, scene: 'cover',
    fig: "연결 리스트에 노드 끼워 넣기",
  },
  {
    kicker: '2.1', title: "배열", sub: "하나의 블록: 인덱스 접근은 빠르고 삽입은 느림",
    body: `
      <p class="lede"><b>배열</b>은 원소를 메모리의 한 블록에 나란히 저장합니다. 원소 i는 주소 <b>base + i × size</b>에 있으므로 어떤 인덱스든 곱셈 한 번과 덧셈 한 번으로 닿습니다. <b>O(1) 임의 접근</b>입니다.</p>
      <p>그림에서 값은 하나당 ${M.ADDR.size}바이트이고 블록은 가상의 주소 ${M.ADDR.base}에서 시작하므로 a[${M.ARR_AT}]는 ${M.addr(M.ARR_AT)}에, a[${M.ARR.length - 1}]는 ${M.addr(M.ARR.length - 1)}에 있습니다. 연속되어 있어서 실제로도 배열은 빠릅니다. 이웃한 원소가 캐시 라인을 공유하기 때문입니다.</p>
      ${pre(M.INSERT)}
      <p>대가는 삽입입니다. ${M.ARR_V}을(를) 인덱스 ${M.ARR_AT}에 넣으려면, 그 자리부터 끝까지 모든 원소를 한 칸 오른쪽으로 옮겨야 하며, 덮어쓰지 않도록 마지막 것부터 옮깁니다. 여기서는 ${M.ARR_RUN.moves}번 이동하여 ${list(M.ARR_RUN.a)}이(가) 됩니다. 원소 n개에서 인덱스 i에 삽입하면 n − i개가 이동하므로, 앞쪽 근처에 삽입하거나 삭제하는 것은 <b>Θ(n)</b>입니다. 끝에 추가하는 것은 아무것도 옮기지 않습니다.</p>
      <p>블록이 가득 차면 <b>동적 배열</b>은 두 배 크기의 블록을 할당해 복사하며(1.7), 그래서 append가 상각 O(1)이 됩니다.</p>
    `,
    cam: cam([ST.array, 0, 0], 26), lit: 'arBlock', look: { p: 1 }, scene: 'array',
    fig: "배열에 삽입하면 나머지가 밀림",
  },
  {
    kicker: '2.2', title: "단일 연결 리스트", sub: "노드와 next 포인터",
    body: `
      <p class="lede"><b>단일 연결 리스트</b>는 <b>노드</b>의 사슬입니다. 각 노드는 값과 다음 노드를 가리키는 <b>next</b> 포인터를 가지며, 마지막 노드는 None을 가리킵니다. 리스트 자체는 첫 노드인 <b>head</b>를 가리키는 포인터일 뿐입니다.</p>
      ${pre(M.FIND)}
      <p>주소 계산은 없습니다. k번째 노드에 가는 유일한 방법은 head에서 포인터를 k번 따라가는 것입니다. ${arrow(M.LL)}에서 ${M.LL_FIND}을(를) 찾으면 노드 ${M.FIND_STEPS}개를 방문합니다. 위치로 접근하는 것과 탐색은 최악의 경우 <b>Θ(n)</b>입니다.</p>
      ${pre(M.PUSH_FRONT)}
      <p>연결 리스트가 잘하는 것은 모양을 바꾸는 일입니다. ${M.LL_PUSH}을(를) 맨 앞에 푸시하면 노드 하나를 만들고 head를 옮길 뿐이며, 아무것도 밀리지 않으므로 <b>O(1)</b>입니다. 이미 잡고 있는 노드 뒤에 삽입하는 것도 이 장의 첫 페이지처럼 O(1)입니다. 노드마다 포인터가 메모리를 차지하고, 메모리에 흩어진 노드는 배열의 블록보다 훑는 속도가 느립니다.</p>
    `,
    cam: cam([ST.walk + 1.0, -1.2, 0], 38), lit: 'wkList', look: { p: 2 }, scene: 'walk',
    fig: "연결 리스트를 따라가기, 그다음 앞에 푸시하기",
  },
  {
    kicker: '2.3', title: "삭제와 이중 연결 리스트", sub: "바뀌는 것은 앞쪽 노드",
    body: `
      <p class="lede">단일 연결 리스트에서 노드를 삭제하려면, 그 노드의 <b>앞</b> 노드의 <b>next</b> 포인터가 그 노드를 건너뛰도록 바꿉니다.</p>
      ${pre(M.REMOVE)}
      <p>${arrow(M.DEL)}에서 ${M.DEL_V}을(를) 제거합니다. prev는 prev.next가 ${M.DEL_V}을(를) 가리킬 때까지 걸어가고, 그다음 prev.next = prev.next.next를 실행합니다. 이제 제거된 노드를 가리키는 것이 없으므로 파이썬의 가비지 컬렉터가 회수합니다. head 삭제는 특별한 경우입니다. 새 head는 head.next입니다.</p>
      <p>두 가지 개선으로 특별한 경우 대부분이 사라집니다.</p>
      <p><b>이중 연결 리스트.</b> 각 노드에 <b>prev</b> 포인터도 있습니다. 노드를 알고 있으면 앞의 노드를 찾으러 걸어가지 않고도 O(1)에 스스로를 끊어 낼 수 있습니다. node.prev.next = node.next, node.next.prev = node.prev입니다. tail 포인터가 있으면 추가도 O(1)입니다. 파이썬의 collections.deque와 자바의 LinkedList는 이중 연결 리스트입니다.</p>
      <p><b>센티널.</b> 첫 실제 노드 앞(이중 연결 리스트에서는 마지막 뒤에도)에 더미 노드를 두면 모든 실제 노드가 양쪽에 이웃을 가지므로, 양 끝에서의 삽입과 삭제에 특별한 코드가 필요 없습니다.</p>
    `,
    cam: cam([ST.del + 0.2, -2.6, 0], 31), lit: 'dlList', look: { p: 3 }, scene: 'del',
    fig: "노드 연결 끊기",
  },
  {
    kicker: '2.4', title: "스택", sub: "후입선출",
    body: `
      <p class="lede"><b>스택</b>은 한쪽 끝, 즉 <b>top</b>에서만 변경을 허용합니다. <b>푸시</b>는 거기에 원소를 더하고 <b>팝</b>은 가장 최근에 푸시된 것을 제거합니다. 마지막에 들어온 것이 먼저 나갑니다(<b>LIFO</b>). 둘 다 동적 배열(끝에서 푸시와 팝)이나 연결 리스트(head에서)에서 O(1)입니다.</p>
      ${pre(M.MATCH)}
      <p>괄호 검사는 스택의 대표적인 일입니다. 여는 괄호는 짝이 맞는 닫는 괄호로, 가장 최근 것부터 닫혀야 합니다. ${C(`"${M.BRACKETS}"`)}에서는 여는 괄호마다 푸시하고 닫는 괄호마다 짝을 팝합니다. 스택은 ${M.BAL.maxDepth}보다 깊어지지 않고 비어서 끝나므로 균형이 맞습니다. ${C(`"${M.BRACKETS_BAD}"`)}은(는) 실패합니다. ${C('[')}이(가) top에 있는데 ${C(')')}이(가) 도착하기 때문입니다.</p>
      <p>스택은 모든 프로그램을 움직입니다. 함수를 호출할 때마다 지역 변수와 돌아갈 곳을 담은 <b>프레임</b>을 푸시하고, 반환하면 팝합니다. 이 <b>호출 스택</b> 때문에 재귀는 거꾸로 풀려 나옵니다. 되돌리기 기록과 깊이 우선 탐색(6장)도 스택입니다.</p>
    `,
    cam: cam([ST.stack - 0.8, -1.8, 0], 32), lit: 'skStack', look: { p: 4 }, scene: 'stack',
    fig: "괄호 짝을 맞추는 스택",
  },
  {
    kicker: '2.5', title: "큐", sub: "링 버퍼에서의 선입선출",
    body: `
      <p class="lede"><b>큐</b>는 뒤에 추가하고(<b>인큐</b>) 앞에서 제거합니다(<b>디큐</b>). 창구 앞의 줄처럼 먼저 들어온 것이 먼저 나갑니다(<b>FIFO</b>).</p>
      <p>평범한 배열에서 인덱스 0에서 디큐하면 모든 것을 왼쪽으로 밀어야 해서 Θ(n)입니다. <b>링 버퍼</b>(원형 배열)는 대신 <b>head</b> 인덱스와 크기를 두고, 인덱스가 %로 한 바퀴 돌게 합니다.</p>
      ${pre(M.RING)}
      <p>그림은 용량 ${M.RING_CAP}에서 ${RING_DESC}을(를) 실행합니다. 값은 들어온 순서대로 나가고, ${M.RING_RUN.out.join(', ')}, 6의 인큐는 슬롯 4와 5가 사용 중인 동안 슬롯 0으로 되돌아갑니다. 두 연산 모두 <b>O(1)</b>입니다. 버퍼가 가득 차면 동적 배열처럼 두 배로 늘릴 수 있습니다.</p>
      <p>head와 tail 포인터가 있는 연결 리스트도 O(1) 큐입니다. <b>덱</b>(양방향 큐)은 양쪽 끝에서 두 연산을 모두 허용합니다. 큐는 인쇄 작업과 네트워크 패킷의 순서를 정하고, 너비 우선 탐색(6장)을 움직입니다.</p>
    `,
    cam: cam([ST.ring + 0.2, -2.3, 0], 30), lit: 'rgBuf', look: { p: 5 }, scene: 'ring',
    fig: "링 버퍼 안의 큐",
  },
  {
    kicker: '2.6', title: "구조 고르기", sub: "연산이 결정한다",
    body: `
      <p class="lede"><b>추상 자료형</b>은 구조가 어떤 연산을 제공하는지(리스트, 스택, 큐)를 말하고, <b>자료구조</b>는 그 연산을 어떻게 수행하는지를 말합니다. 같은 ADT를 두 배치 중 어느 쪽 위에서든 만들 수 있으며, 비용이 다릅니다.</p>
      <table class="data"><tr><th>연산</th><th>동적 배열</th><th>연결 리스트</th></tr>
        <tr><td>i번째 원소 얻기</td><td>O(1)</td><td>O(i)</td></tr>
        <tr><td>값 탐색</td><td>O(n)</td><td>O(n)</td></tr>
        <tr><td>맨 앞에 삽입 또는 삭제</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>맨 뒤에 삽입 또는 삭제</td><td>상각 O(1)</td><td>tail이 있으면 O(1) (삭제는 이중 연결 필요)</td></tr>
        <tr><td>잡고 있는 노드 옆에 삽입 또는 삭제</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>원소당 메모리</td><td>값 (그리고 남는 용량)</td><td>값과 포인터 한두 개</td></tr></table>
      <p>그림은 각각에 1부터 ${M.PRE.length}까지를 앞에 추가합니다. 배열은 매번 원소를 0개, 1개, 2개, … 옮겨서 모두 ${M.preMoves(M.PRE.length)}번 옮깁니다(앞에 n번 추가하면 n(n − 1)/2번: 이차). 연결 리스트는 하나도 옮기지 않습니다.</p>
      <p>실제로는 표가 말하는 것보다 동적 배열이 이기는 일이 더 많습니다. 원소가 메모리에 모여 있고, 캐시가 이를 보상해 주기 때문입니다. 작업이 주로 알려진 위치에 끼워 넣는 것이라면 연결 리스트를 고릅니다.</p>
    `,
    cam: cam([ST.choose - 0.6, -0.4, 0], 28), lit: 'chList', look: { p: 6 }, scene: 'choose',
    fig: "앞에 추가하기: 배열과 연결 리스트",
  },
];
const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvList: { text: "단일 연결 리스트: 종이 노드마다 값이 있고, 화살표는 그 next 포인터입니다. head(파랑)가 첫 노드를 가리킵니다.", facts: nowFacts('cover') },
  cvNew: { text: `새 노드. 먼저 그 노드가 다음 노드를 가리키게 하고, 그다음 앞 노드가 그 노드를 가리키게 합니다.`, facts: () => [['before', M.COVER_VALS.join(', ')], ['after', M.COVER_AFTER_LIST.join(', ')], ["바뀐 포인터", 2]] },
  arBlock: { text: `배열: 하나의 블록이며 원소 i는 ${M.ADDR.base} + ${M.ADDR.size}·i에 있습니다. 삽입하면 뒤의 모든 원소가 오른쪽으로 밀립니다.`, facts: nowFacts('array') },
  arNew: { text: `${M.ARR_V}, 밀어서 구멍이 생기면 거기에 써 넣습니다.`, facts: () => [['moves', M.ARR_RUN.moves], ['result', list(M.ARR_RUN.a)]] },
  wkList: { text: "cur(빨강)이 head에서 next 포인터를 따라가며, 지나간 노드는 어두워집니다. 가운데로 가는 지름길은 없습니다.", facts: nowFacts('walk') },
  wkNew: { text: "push_front: 새 노드가 이전 head를 가리키고, head가 그 노드로 옮겨 갑니다.", facts: () => [['cost', 'O(1)']] },
  dlList: { text: `prev는 ${M.DEL_V}의 앞 노드에서 멈추고, 그 next 포인터가 그 노드를 건너뛰도록 옮겨집니다.`, facts: nowFacts('del') },
  skStr: { text: "문자열을 한 글자씩 읽습니다(빨강). 읽은 글자는 어두워집니다.", facts: nowFacts('stack') },
  skStack: { text: "짝을 찾지 못한 여는 괄호의 스택. 닫는 괄호는 top과 맞아야 하며, 아니면 문자열은 균형이 맞지 않습니다.", facts: () => [["최대 깊이", M.BAL.maxDepth], [`"${M.BRACKETS}"`, M.BAL.ok ? 'balanced' : "균형이 맞지 않음"], [`"${M.BRACKETS_BAD}"`, M.BAD.ok ? 'balanced' : "균형이 맞지 않음"]] },
  rgBuf: { text: "링 버퍼: head는 큐의 앞, tail은 다음 빈 슬롯이며, 둘 다 마지막 슬롯에서 0으로 되돌아갑니다.", facts: nowFacts('ring') },
  chArr: { text: "배열의 앞에 추가하면 매번 모든 원소가 오른쪽으로 밀립니다.", facts: () => [["앞에 5번 추가할 때의 이동 횟수", M.preMoves(M.PRE.length)]] },
  chList: { text: "연결 리스트의 앞에 추가하면 노드 하나와 포인터 하나가 더해지고, 아무것도 움직이지 않습니다.", facts: () => [['moves', 0]] },
};
