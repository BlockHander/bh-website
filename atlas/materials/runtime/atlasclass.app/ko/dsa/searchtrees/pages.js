// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const tw = n => (n - 1) * M.DX;

export const PAGES = [
  {
    kicker: "4장", title: "트리와 힙", sub: "데이터를 순서대로 유지하는 계층 구조",
    body: `
      <p class="lede"><b>이진 탐색 트리</b>는 키를 순서대로 유지하여 탐색이 이진 탐색과 같아집니다. 각 노드에서 찾는 키는 여기 있거나, 더 작거나(왼쪽으로), 더 큽니다(오른쪽으로).</p>
      ${pre(M.SEARCH)}
      <p>그림에는 ${list(M.KEYS)}이(가) 들어 있습니다. ${M.FIND_K}을(를) 찾으면 ${M.FIND.path.join(', ')}과(와) 비교하며, 키 ${M.KEYS.length}개의 트리에서 비교는 ${M.FIND.path.length}회입니다. 탐색 비용은 트리의 크기가 아니라 루트에서 리프까지 경로 하나의 길이, 즉 트리의 <b>높이</b>입니다.</p>
      <p>해시 테이블과 달리 탐색 트리는 순서에 관한 질문에도 답합니다. 가장 작은 키, x 다음의 키, a와 b 사이의 모든 키입니다.</p>
      <p>이 장은 트리의 용어(4.1)와 순회(4.2), 이진 탐색 트리(4.3–4.4), 균형 유지(4.5), 그리고 다른 일을 위한 다른 트리인 우선순위 큐 뒤의 <b>힙</b>(4.6–4.7)을 다룹니다.</p>
    `,
    cam: cam([ST.cover, -1.9, 0], 29), lit: 'tvTree', look: { p: 0 }, scene: 'cover',
    fig: "이진 탐색 트리에서 탐색하기",
  },
  {
    kicker: '4.1', title: "나무", sub: "루트, 자식, 리프, 깊이, 높이",
    body: `
      <p class="lede"><b>트리</b>는 간선으로 이어진 <b>노드</b>의 집합으로, 맨 위에 <b>루트</b>라는 노드가 하나 있고 루트에서 각 노드까지 경로가 정확히 하나씩 있습니다. <b>이진 트리</b>에서는 모든 노드가 왼쪽과 오른쪽, 최대 두 개의 <b>자식</b>을 가집니다.</p>
      <p>자식이 없는 노드가 <b>리프</b>이며, 그림에서는 ${M.LEAVES.join(', ')}입니다. 노드의 <b>깊이</b>는 루트에서 그 노드까지의 간선 수이고(루트의 깊이는 0), 트리의 <b>높이</b>는 가장 큰 깊이로 여기서는 ${M.H}입니다. 노드와 그 자손들은 <b>서브트리</b>를 이룹니다.</p>
      <p>깊이 d에는 노드가 최대 2<sup>d</sup>개 있으므로, 높이가 h인 이진 트리의 노드는 최대 2<sup>h+1</sup> − 1개이고, 노드가 n개인 이진 트리의 높이는 적어도 ⌊log₂ n⌋입니다. 이 키 ${M.N_NODES}개에서 그 최솟값은 ${M.minHeight(M.N_NODES)}이고, 이 트리는 ${M.H}에 이릅니다. 반대 극단에서는 트리가 경로 하나, 높이 n − 1이 될 수도 있습니다.</p>
      <p>트리는 모든 계층 구조를 나타냅니다. 디스크의 폴더, 웹 페이지의 HTML, (2 + 3) × 4 같은 수식, 회사 조직도입니다. 코드에서 노드는 키와 자식 포인터 두 개를 가진 객체이며, 연결 리스트의 노드가 포인터 하나를 가지는 것과 같습니다.</p>
    `,
    cam: cam([ST.terms + 0.3, 0.4, 0], 34), lit: 'tmTree', look: { p: 1 }, scene: 'terms',
    fig: "깊이별로, 그다음 리프",
  },
  {
    kicker: '4.2', title: "순회", sub: "모든 노드를 한 번씩 방문하기",
    body: `
      <p class="lede"><b>순회</b>는 트리의 모든 노드를 한 번씩 방문합니다. 깊이 우선의 세 순서는 노드를 서브트리에 비해 언제 방문하느냐만 다릅니다.</p>
      <table class="data"><tr><th>순서</th><th>규칙</th><th>그림의 트리에서</th></tr>
        <tr><td>전위 순회</td><td>노드, 왼쪽, 오른쪽</td><td>${M.ORDERS.pre.join(' ')}</td></tr>
        <tr><td>중위 순회</td><td>왼쪽, 노드, 오른쪽</td><td>${M.ORDERS.in.join(' ')}</td></tr>
        <tr><td>후위 순회</td><td>왼쪽, 오른쪽, 노드</td><td>${M.ORDERS.post.join(' ')}</td></tr>
        <tr><td>레벨 순서 순회</td><td>깊이 0, 그다음 1, 그다음 2 …</td><td>${M.ORDERS.level.join(' ')}</td></tr></table>
      ${pre(M.INORDER)}
      <p>그림은 중위 순회를 실행합니다. 이진 탐색 트리에서는 키가 <b>정렬된 순서</b>로 나열됩니다. 노드의 왼쪽에 있는 것은 모두 더 작고 먼저 방문되기 때문입니다. 각 노드는 한 번 방문되고 각 호출은 두 재귀 호출 외에는 상수 작업만 하므로, 모든 순회는 <b>Θ(n)</b>입니다.</p>
      <p>전위 순회는 트리를 복사합니다(부모가 자식보다 먼저). 후위 순회는 트리를 삭제하거나 수식 트리를 계산합니다(자식이 부모보다 먼저). 레벨 순서 순회는 재귀 대신 큐를 쓰며, 트리에서의 너비 우선 탐색(6장)입니다.</p>
    `,
    cam: cam([ST.trav + 2.2, 0.6, 0], 36), lit: 'trOut', look: { p: 2 }, scene: 'trav',
    fig: "중위 순회, 노드 하나씩",
  },
  {
    kicker: '4.3', title: "이진 탐색 트리", sub: "O(h)에 탐색과 삽입",
    body: `
      <p class="lede"><b>이진 탐색 트리</b>(BST)는 모든 노드에 대해 왼쪽 서브트리의 모든 키가 더 작고 오른쪽 서브트리의 모든 키가 더 큰 이진 트리입니다. (같은 키는 정해진 한쪽으로 가거나 허용하지 않습니다.)</p>
      ${pre(M.INSERT)}
      <p>삽입은 탐색을 실행하고, 탐색이 트리를 벗어난 자리에 새 키를 리프로 놓습니다. 그림은 ${M.INS_KEYS.join(', ')}을(를) 그 순서로 삽입합니다. 마지막인 ${M.INS_KEYS.at(-1)}은(는) ${M.INS_PATHS.at(-1).slice(0, -1).join(', ')}과(와) 비교하고 ${M.INS_PATHS.at(-1).at(-2)}의 왼쪽 자식이 됩니다.</p>
      <p>탐색, 삽입, 최솟값(계속 왼쪽으로), 최댓값(계속 오른쪽으로), 후속자는 모두 경로 하나를 따라 내려가므로, 높이가 h인 트리에서 각각 <b>O(h)</b>입니다. 이 트리의 높이는 ${M.height(M.INS_TREE)}입니다.</p>
      <p>모양은 삽입 순서에 따라 달라집니다. 같은 키를 다른 순서로 삽입하면 다른 트리가 되고, 정렬된 순서로 삽입하면 경로 하나가 됩니다(4.5).</p>
    `,
    cam: cam([ST.insert, -1.9, 0], 29), lit: 'inTree', look: { p: 3 }, scene: 'insert',
    fig: "BST 만들기, 삽입 한 번씩",
  },
  {
    kicker: '4.4', title: "BST에서 삭제하기", sub: "세 가지 경우",
    body: `
      <p class="lede">키를 삭제해도 올바른 BST가 유지되어야 합니다. 노드의 자식 수에 따라 세 경우가 있습니다.</p>
      <p><b>자식이 없음</b>(리프): 제거합니다. <b>자식이 하나</b>: 그 자식이 부모 아래에서 노드의 자리를 차지합니다.</p>
      <p><b>자식이 둘</b>: 노드의 키를 <b>후속자</b>, 즉 오른쪽 서브트리에서 가장 작은 키로 바꿉니다. 이는 오른쪽으로 한 번 간 뒤 가능한 한 왼쪽으로 가서 찾습니다. 후속자는 왼쪽 자식이 없으므로, 원래 자리에서 제거하는 것은 쉬운 경우 중 하나입니다.</p>
      <p>그림은 ${list(M.DEL_KEYS)}에서 루트인 ${M.DEL_K}을(를) 삭제합니다. 그 후속자는 ${M.DEL.succ}입니다. ${M.DEL.succ}이(가) 루트로 올라가고, ${M.DEL.succ}의 오른쪽 자식이 ${M.DEL.succ}의 옛 자리인 ${M.DEL.succParent}의 왼쪽 자식이 됩니다. 중위 순회는 여전히 정렬된 순서를 줍니다. ${M.inorder(M.DEL.T).join(', ')}.</p>
      <p>선행자(왼쪽 서브트리에서 가장 큰 키)도 똑같이 쓸 수 있습니다. 모든 경우의 작업은 O(h)입니다. 노드를 찾는 경로 하나, 후속자를 찾는 경로 하나입니다.</p>
    `,
    cam: cam([ST.del, -0.8, 0], 27), lit: 'dlTree', look: { p: 4 }, scene: 'del',
    fig: "자식이 둘인 노드 삭제하기",
  },
  {
    kicker: '4.5', title: "균형 트리", sub: "높이를 로그로 유지하기",
    body: `
      <p class="lede">BST는 낮은 만큼만 빠릅니다. ${M.SORTED.join(', ')}을(를) 정렬된 순서로 삽입하면 모든 키가 오른쪽으로 가서 트리는 높이 ${M.height(M.CHAIN)}의 경로가 되고, 탐색은 연결 리스트처럼 Θ(n)입니다. 4, 2, 6, 1, 3, 5, 7의 순서로 삽입하면 같은 키로 높이가 ${M.height(M.BALANCED)}입니다.</p>
      <p><b>자가 균형</b> BST는 삽입과 삭제 때마다 모양을 고쳐 높이를 <b>O(log n)</b>으로 보장하므로 모든 연산이 최악의 경우에도 O(log n)입니다. 도구는 <b>회전</b>이며, 중위 순서를 유지하면서 부모–자식 한 쌍을 바꿉니다.</p>
      ${pre(M.ROTATE)}
      <p>그림은 ${M.ROT_KEYS.join(', ')}을(를) 삽입하여 경로를 만듭니다. 10에서의 왼쪽 회전 한 번이 20을 루트로 올리고 10과 30을 자식으로 만듭니다. 높이가 2에서 1로 줄고, 중위 순서는 여전히 10, 20, 30입니다.</p>
      <p><b>AVL 트리</b>는 모든 노드의 두 서브트리 높이 차를 1 이내로 유지하며, 높이는 최대 약 1.44 log₂(n + 2)입니다. <b>레드-블랙 트리</b>는 노드에 색을 칠해 루트에서 리프까지의 모든 경로가 다른 경로의 2배 이내가 되게 하며, 높이는 최대 2 log₂(n + 1)입니다. 키가 백만 개일 때 그 한계는 ${Math.floor(M.avlBound(1e6))}레벨과 ${Math.floor(M.rbBound(1e6))}레벨입니다. 자바의 TreeMap과 C++의 std::map은 레드-블랙 트리입니다. 노드마다 키가 많은 <b>B-트리</b>는 데이터베이스와 파일 시스템이 디스크에서 얕게 유지되게 합니다.</p>
    `,
    cam: cam([ST.balance + 0.6, 0.4, 0], 22), lit: 'blTree', look: { p: 5 }, scene: 'balance',
    fig: "왼쪽 회전이 균형을 회복함",
  },
  {
    kicker: '4.6', title: "이진 힙", sub: "배열에 저장된 완전 트리",
    body: `
      <p class="lede"><b>최소 힙</b>은 두 가지 성질을 가진 이진 트리입니다. <b>모양:</b> 완전 이진 트리로, 마지막 레벨을 제외한 모든 레벨이 가득 차고 마지막 레벨은 왼쪽부터 채워집니다. <b>순서:</b> 모든 부모는 자식보다 작거나 같으므로 최솟값이 루트에 있습니다. (최대 힙은 순서가 반대입니다.)</p>
      <p>완전하기 때문에 힙은 포인터 없이 평범한 배열에 담을 수 있습니다. 루트는 인덱스 0, 인덱스 i의 자식은 <b>2i + 1</b>과 <b>2i + 2</b>, 부모는 <b>(i − 1) // 2</b>에 있습니다. 그림은 힙 ${list(M.HEAP)}을(를) 두 방식으로 보여 줍니다.</p>
      ${pre(M.PUSH_CODE)}
      <p><b>푸시</b>하려면 새 값을 끝(맨 아래 레벨의 다음 빈자리)에 추가하고 <b>위로 올립니다</b>. 부모가 더 크면 부모와 교환합니다. ${M.HEAP_PUSH}을(를) 푸시하면 루트까지 모두 ${M.PUSHED.swaps.length}회 교환하여 ${list(M.PUSHED.a)}이(가) 됩니다.</p>
      <p>노드 n개의 완전 트리의 높이는 ⌊log₂ n⌋이므로 푸시는 <b>O(log n)</b>입니다. 힙은 정렬된 것이 아니라 각 경로를 따라서만 순서가 있습니다. 9는 12와 10 위에 있지만 다른 가지의 3과 4보다는 큽니다.</p>
    `,
    cam: cam([ST.heap, -0.2, 0], 26), lit: 'hpArr', look: { p: 6 }, scene: 'heap',
    fig: "힙에 푸시하기: 위로 올리기",
  },
  {
    kicker: '4.7', title: "우선순위 큐", sub: "최솟값 팝, 아래로 내리기",
    body: `
      <p class="lede"><b>우선순위 큐</b>는 우선순위가 있는 항목을 담고 가장 급한 것을 항상 먼저 내줍니다. 푸시하고, 최솟값을 팝합니다. 이진 힙은 둘 다 O(log n)에, 최솟값 확인은 O(1)에 합니다.</p>
      ${pre(M.POP_CODE)}
      <p><b>팝</b>하려면 루트를 꺼내고 마지막 원소를 그 자리로 옮긴 뒤 <b>아래로 내립니다</b>. 더 작은 자식이 그보다 작으면 그 자식과 교환합니다. ${list(M.PUSHED.a)}에서 팝은 ${M.POPPED.top}을(를) 반환하고, ${M.PUSHED.a.at(-1)}이(가) 루트로 가서 ${M.POPPED.swaps.length}레벨 내려가 ${list(M.POPPED.a)}이(가) 남습니다.</p>
      <p><b>힙 만들기.</b> 값 n개로 푸시를 n번 하여 힙을 만들면 O(n log n)이 들지만, 마지막 비리프 노드부터 루트까지 모든 비리프 노드를 아래로 내리면 <b>O(n)</b>밖에 들지 않습니다. 대부분의 노드는 바닥 근처에 있어 한두 레벨만 내려가기 때문입니다. ${list(M.HEAPIFY_IN)}은(는) 교환 ${M.HEAPIFIED.swaps}회로 ${list(M.HEAPIFIED.a)}이(가) 됩니다.</p>
      <p>우선순위 큐는 프로세스를 스케줄하고, 정렬된 파일을 병합하며, 다익스트라와 프림 알고리즘(6장)을 움직입니다. 파이썬의 heapq 모듈이 바로 이 배열 기반 최소 힙입니다. 원소를 차례로 모두 팝하면 정렬됩니다. 이것이 <b>힙 정렬</b>(5장)입니다.</p>
    `,
    cam: cam([ST.pq, -0.2, 0], 26), lit: 'pqTree', look: { p: 7 }, scene: 'pq',
    fig: "최솟값 팝: 아래로 내리기",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  tvTree: { text: `키 ${M.KEYS.length}개의 BST. 탐색은 루트에서 시작하는 경로 하나(빨강)를 따라갑니다.`, facts: () => [["탐색 대상", M.FIND_K], ['path', M.FIND.path.join(' → ')], ['height', M.H]] },
  tmTree: { text: "깊이별 노드(빨강), 그다음 자식이 없는 리프(파랑).", facts: () => [['nodes', M.N_NODES], ['height', M.H], ['leaves', M.LEAVES.length], ["가능한 가장 낮은 높이", M.minHeight(M.N_NODES)]] },
  trTree: { text: "중위: 노드의 왼쪽 전부, 그다음 노드, 그다음 오른쪽 전부.", facts: nowFacts('trav') },
  trOut: { text: "방문한 순서의 키: 트리가 BST이므로 정렬되어 있습니다.", facts: () => [['in-order', M.ORDERS.in.join(' ')], ['preorder', M.ORDERS.pre.join(' ')], ['postorder', M.ORDERS.post.join(' ')]] },
  inTree: { text: "새 키(파랑)는 탐색 경로(빨강)를 따라가서 트리를 벗어나는 자리에서 리프가 됩니다.", facts: nowFacts('insert') },
  dlTree: { text: `${M.DEL_K}은(는) 자식이 둘이므로 후속자 ${M.DEL.succ}이(가) 그 자리를 차지합니다.`, facts: nowFacts('del') },
  blTree: { text: "왼쪽 회전: 오른쪽 자식이 올라가고, 이전 루트가 그 왼쪽 자식이 되며, 중위 순서는 유지됩니다.", facts: nowFacts('balance') },
  hpTree: { text: "트리로 본 힙: 모든 부모 ≤ 자식. 새 키는 부모가 더 작아질 때까지 위로 올라갑니다.", facts: nowFacts('heap') },
  hpArr: { text: "레벨별로 나열한 배열로 본 같은 힙. i의 부모: (i − 1) // 2.", facts: () => [['before', list(M.HEAP)], ["푸시 후", list(M.PUSHED.a)]] },
  pqTree: { text: "팝: 루트가 나가고, 마지막 원소가 그 자리를 대신해 더 작은 자식들을 지나 아래로 내려갑니다.", facts: nowFacts('pq') },
  pqArr: { text: "팝 후의 배열.", facts: () => [['popped', M.POPPED.top], ['after', list(M.POPPED.a)]] },
};
