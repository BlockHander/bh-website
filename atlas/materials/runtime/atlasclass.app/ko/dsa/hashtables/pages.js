// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const f2 = x => x.toFixed(2);
const chains = M.CH_TABLE.map((c, b) => c.length ? `${b}: ${c.join(' → ')}` : '').filter(Boolean).join('; ');
const costTable = `<table class="data"><tr><th>α</th>${M.COST.map(c => `<th>${c.name}</th>`).join('')}</tr>${M.COST_A.map(a => `<tr><td>${a}</td>${M.COST.map(c => `<td>${f2(c.f(a))}</td>`).join('')}</tr>`).join('')}</table>`;
const sumMod = M.ANAGRAMS[0].sum % M.STR_M;

export const PAGES = [
  {
    kicker: "3장", title: "해시 테이블", sub: "탐색하지 않고 키 찾기",
    body: `
      <p class="lede"><b>해시 테이블</b>은 키(맵에서는 키마다 값도 함께)를 <b>버킷 m개</b>로 이루어진 배열에 저장합니다. <b>해시 함수</b> h가 키를 버킷 인덱스로 바꾸므로, 키를 찾는다는 것은 h(key)를 계산해 한 곳만 들여다보는 것입니다. 삽입, 탐색, 삭제가 <b>기대 O(1)</b> 시간입니다.</p>
      <p>그림은 ${list(M.CH_KEYS)}을(를) 버킷 ${M.CH_M}개에 삽입하며, h(k) = k mod ${M.CH_M}입니다. 서로 다른 키가 같은 버킷에 들어갈 수 있으며 이를 <b>충돌</b>이라고 합니다. ${M.CH_KEYS[0]}, ${M.CH_TABLE[1][1]}, ${M.CH_TABLE[1][2]}은(는) 모두 나머지가 1입니다. 여기서는 각 버킷이 키의 연결 리스트인 <b>사슬</b>을 유지합니다. ${chains}.</p>
      <p>파이썬의 dict와 set, 자바의 HashMap과 HashSet이 해시 테이블입니다. 이 장은 해시 함수(3.1), 충돌을 처리하는 두 방법인 체이닝(3.2)과 개방 주소법(3.3–3.4), 크기 조정(3.5), 적재율이 결정하는 것(3.6), 그리고 충돌이 예상보다 일찍 일어나는 이유(3.7)를 다룹니다.</p>
    `,
    cam: cam([ST.cover + 0.2, 0.2, 0], 24), lit: 'hvTable', look: { p: 0 }, scene: 'cover',
    fig: "사슬 버킷에 해시된 키",
  },
  {
    kicker: '3.1', title: "해시 함수", sub: "어떤 키든 버킷 인덱스로",
    body: `
      <p class="lede"><b>해시 함수</b>는 모든 키를 0 … m − 1 범위의 인덱스에 대응시킵니다. <b>결정적</b>이어야 하고(같은 키는 항상 같은 인덱스) 빠르며 키를 버킷에 <b>고르게 퍼뜨려야</b> 합니다.</p>
      <p>정수에는 <b>나눗셈 방법</b> h(k) = k mod m이 m이 2의 거듭제곱에 가깝지 않은 소수일 때 잘 동작합니다. m이 2의 거듭제곱이면 k mod m은 k의 낮은 비트만 남기므로, 높은 비트만 다른 키들이 모두 충돌합니다.</p>
      <p>문자열은 먼저 수로 바뀝니다. <b>다항식 해시</b>는 문자를 31진법의 자릿수로 보고 호너의 방법으로 계산합니다.</p>
      ${pre(M.HASH)}
      <p>${C(`"${M.STR}"`)}에서는 h = ${M.SH.steps.map(s => s.h).join(', then ')}이고 ${M.SH.h} mod ${M.STR_M} = ${M.SH.bucket}입니다. 자바의 String.hashCode도 같은 밑 31을 씁니다(32비트 산술에서 값이 한 바퀴 돌아옵니다).</p>
      <p>대신 코드를 더하기만 하면 모든 애너그램이 같은 해시를 갖습니다. ${M.ANAGRAMS.map(a => C(`"${a.s}"`)).join(', ')}은(는) 모두 합이 ${M.ANAGRAMS[0].sum}이고 버킷 ${sumMod}입니다. 다항식은 위치마다 다른 가중치를 주어서 ${C('"cab"')}을(를) 버킷 ${M.ANAGRAMS[0].bucket}에, ${C('"abc"')}와(과) ${C('"bca"')}을(를) ${M.ANAGRAMS[1].bucket}에 보냅니다. 이 둘은 여전히 충돌합니다. 가능한 키가 버킷보다 많으면 어떤 충돌은 피할 수 없습니다.</p>
      <p><b>암호학적</b> 해시 함수(SHA-256)는 충돌을 일부러 찾는 것이 불가능해야 한다는 조건이 더 붙습니다. 해시 테이블에는 그것이 필요 없으므로 더 빠른 함수를 씁니다.</p>
    `,
    cam: cam([ST.string + 0.4, -1.4, 0], 31), lit: 'shH', look: { p: 1 }, scene: 'string',
    fig: "문자열을 한 글자씩 해시하기",
  },
  {
    kicker: '3.2', title: "분리 체이닝", sub: "버킷마다 리스트",
    body: `
      <p class="lede"><b>분리 체이닝</b>에서는 버킷 i가 h(key) = i인 모든 키의 리스트를 가집니다. 삽입은 그 리스트에 더하고, 탐색과 삭제는 그 리스트를 따라갑니다.</p>
      ${pre(M.SEARCH)}
      <p>${M.CH_PROBES[0].k}을(를) 찾으면 버킷 ${M.CH_PROBES[0].bucket}로 해시되고 키 ${M.CH_PROBES[0].probes}개를 비교합니다. 없는 ${M.CH_PROBES[1].k}을(를) 찾아도 버킷 ${M.CH_PROBES[1].bucket}에 도착하며, 확실히 하려면 사슬 전체인 키 ${M.CH_PROBES[1].probes}개를 훑어야 합니다.</p>
      <p><b>적재율</b>은 버킷당 키 수인 <b>α = n/m</b>입니다. 여기서는 ${M.CH_KEYS.length}/${M.CH_M} = ${f2(M.CH_KEYS.length / M.CH_M)}입니다. 해시 함수가 키를 균등하고 독립적으로 퍼뜨리면 사슬의 평균 길이가 α이므로 실패하는 탐색은 Θ(1 + α), 성공하는 탐색은 약 1 + α/2번의 비교가 듭니다. α를 상수로 제한하면 모든 연산이 <b>기대 O(1)</b>입니다.</p>
      <p>최악의 경우는 여전히 Θ(n)입니다. 모든 키가 한 버킷으로 해시되면 테이블은 연결 리스트가 됩니다. 체이닝은 α가 1을 넘어도 견디며, 그저 비례해서 느려질 뿐입니다.</p>
    `,
    cam: cam([ST.chain - 0.2, -0.8, 0], 31), lit: 'chTable', look: { p: 2 }, scene: 'chain',
    fig: "사슬 탐색: 성공, 그다음 실패",
  },
  {
    kicker: '3.3', title: "개방 주소법", sub: "선형 탐사와 군집",
    body: `
      <p class="lede"><b>개방 주소법</b>에서는 모든 키가 배열 자체에, 슬롯마다 하나씩 들어갑니다. 충돌하면 키는 정해진 순서로 다른 슬롯을 <b>탐사</b>하여 빈 슬롯을 찾습니다. 탐색도 같은 순서를 따라가다가 키를 찾거나 빈 슬롯을 만나면 멈춥니다.</p>
      ${pre(M.PROBE)}
      <p><b>선형 탐사</b>는 h(k), h(k) + 1, h(k) + 2, … (mod m)을 차례로 시도합니다. h(k) = k mod ${M.LP_M}로 ${list(M.LP_KEYS)}을(를) 삽입하면 ${M.LP.probes.map(p => `${p.k} → 슬롯 ${p.at}${p.probes > 1 ? ` (탐사 ${p.probes}회)` : ''}`).join(', ')}.</p>
      <p>키들이 끊기지 않은 한 구간을 이루었습니다. 42, 12, 32는 모두 슬롯 2로 해시되어 3과 4로 퍼졌고, 이어서 15와 25가 5로 해시되어 구간이 슬롯 ${M.LP_CLUSTER[1]}까지 커졌습니다. 이제 ${M.LP_CLUSTER[0]}부터 ${M.LP_CLUSTER[1]} 사이 어디로 해시되는 새 키든 슬롯 ${M.LP_CLUSTER[1] + 1}까지 탐사합니다. 최대 ${M.LP_CLUSTER[1] - M.LP_CLUSTER[0] + 2}회의 탐사입니다. 이렇게 점유된 구간인 <b>1차 군집</b>은 길수록 더 자주 걸리므로 커지고 합쳐지며, 긴 구간은 긴 탐사열을 뜻합니다.</p>
      <p><b>이차 탐사</b>(h + 1², h + 2², …)와 <b>이중 해싱</b>(h₁(k) + i·h₂(k))은 대신 건너뛰므로 군집이 깨집니다. 그래도 선형 탐사는 여전히 인기가 있습니다. 연속된 슬롯은 캐시에 유리하고, α를 낮게 유지하면 매우 빠릅니다. 개방 주소법에는 α &lt; 1이 필요합니다. 테이블은 슬롯보다 많은 키를 담을 수 없습니다.</p>
    `,
    cam: cam([ST.probe, -0.6, 0], 27), lit: 'lpTable', look: { p: 3 }, scene: 'probe',
    fig: "선형 탐사가 군집을 만듦",
  },
  {
    kicker: '3.4', title: "툼스톤으로 삭제하기", sub: "빈 슬롯이 탐색을 끝냄",
    body: `
      <p class="lede">개방 주소법 테이블에서 삭제할 때 슬롯을 그냥 비울 수는 없습니다. 빈 슬롯은 탐색에게 멈추라고 알려 주는 표시이기 때문입니다.</p>
      <p>3.3의 테이블에서 ${M.DEL_FIND}은(는) ${M.WITH_TOMB.seen.slice(0, -1).join(' and ')}을(를) 탐사한 뒤 슬롯 ${M.WITH_TOMB.at}에 놓였습니다. ${M.DEL_KEY}(슬롯 ${M.LP.T.indexOf(M.DEL_KEY)})을(를) 슬롯을 비우는 방식으로 삭제하면, ${M.DEL_FIND} 탐색은 슬롯 ${M.WITHOUT.seen[0]}을(를) 확인하고 슬롯 ${M.LP.T.indexOf(M.DEL_KEY)}이(가) 비어 있음을 발견하여 ${M.DEL_FIND}이(가) 없다고 잘못 보고합니다.</p>
      <p>대신 슬롯에 “삭제됨”을 뜻하는 표시인 <b>툼스톤</b>을 놓습니다. 탐색은 이를 점유된 것으로 보고 계속 탐사하며(${M.DEL_FIND}을(를) 탐사 ${M.WITH_TOMB.probes}회 만에 찾습니다), 삽입은 이를 재사용할 수 있습니다.</p>
      <p>툼스톤은 쌓여서 탐색을 길게 만들므로, 테이블은 이를 적재율에 포함해 세고 다시 만들 때 모두 지웁니다(3.5). 선형 탐사에서는 군집의 뒤쪽 키를 빈자리로 당겨 오는 방식으로 툼스톤 없이 삭제할 수도 있습니다. 체이닝은 사슬에서 삭제하는 것이 평범한 리스트 삭제이므로 이 문제가 없습니다.</p>
    `,
    cam: cam([ST.tomb - 0.3, -0.2, 0], 31), lit: 'tbTable', look: { p: 4 }, scene: 'tomb',
    fig: "툼스톤은 탐사 경로를 끊기지 않게 지킴",
  },
  {
    kicker: '3.5', title: "크기 조정", sub: "m을 키워서 α를 제한하기",
    body: `
      <p class="lede">기대 O(1) 비용은 α가 어떤 상수 아래에 있을 때만 성립합니다. 키가 추가되면 테이블은 <b>크기를 조정</b>합니다. 버킷을 약 두 배로 새로 할당하고 모든 키를 <b>재해시</b>합니다. h(k)가 m에 의존하기 때문입니다.</p>
      <p>그림은 ${list(M.RS_KEYS)}을(를) 버킷 ${M.RS_M}개에 삽입하며, α가 ${M.RS_MAX}을(를) 넘기 전에 크기를 조정합니다. 4번째 키를 넣으면 α = 4/${M.RS_M} = 1이 되므로 테이블이 먼저 ${M.RS.m}개로 두 배가 되고 기존 키가 옮겨 갑니다. ${M.RS_KEYS.slice(0, 3).map(k => `${k}이(가) 버킷 ${k % M.RS_M}에서 ${k % M.RS.m}(으)로`).join(', ')}.</p>
      <p>크기 조정은 Θ(n)이 들지만 두 배로 늘리므로 드물게 일어나며, 동적 배열(1.7)과 같은 논증으로 삽입당 <b>상각 O(1)</b>이 됩니다. 자바의 HashMap은 α = 0.75를 넘으면 두 배로 늘리고, CPython의 dict는 삼분의 이가 차면 크기를 조정합니다. 키를 많이 삭제하면 테이블이 줄어들기도 합니다.</p>
      <p>키가 옮겨 다니므로 해시 테이블에는 의미 있는 순서가 없습니다. 순회하면 버킷이 놓인 순서대로 키를 방문합니다. (파이썬의 dict는 별도의 배열로 삽입 순서를 유지합니다.)</p>
    `,
    cam: cam([ST.resize - 0.1, 0, 0], 28), lit: 'rsNew', look: { p: 5 }, scene: 'resize',
    fig: "두 배로 늘리고 재해시하기",
  },
  {
    kicker: '3.6', title: "얼마나 차면 너무 찬 것일까", sub: "α에 따른 기대 탐사 횟수",
    body: `
      <p class="lede">연산의 기대 비용은 n이 아니라 적재율 α에 달려 있습니다. 해시 함수가 균등하다고 가정하면 기대 탐사 횟수는 다음과 같습니다.</p>
      <table class="data"><tr><th></th><th>성공하는 탐색</th><th>실패하는 탐색, 삽입</th></tr>
        <tr><td>체이닝</td><td>1 + α/2</td><td>1 + α</td></tr>
        <tr><td>선형 탐사</td><td>½(1 + 1/(1 − α))</td><td>½(1 + 1/(1 − α)²)</td></tr></table>
      <p>(선형 탐사 공식은 1963년 크누스의 것입니다.) 몇 가지 적재율에서는 다음과 같습니다.</p>
      ${costTable}
      <p>체이닝은 완만하게, 선형적으로 나빠집니다. 선형 탐사는 적재율이 낮을 때는 훌륭하지만 α가 1에 가까워지면 무너집니다. α = ${M.COST_A[2]}에서 실패한 탐색은 평균 ${f2(M.COST[2].f(M.COST_A[2]))}회를 탐사합니다. 그래서 개방 주소법 테이블은 체이닝보다 낮은 α에서 크기를 조정합니다.</p>
    `,
    cam: cam([ST.cost + 0.4, 0.2, 0], 27), lit: 'cbBoard', look: { p: 6 }, scene: 'cost',
    fig: "적재율에 따른 탐사 횟수",
  },
  {
    kicker: '3.7', title: "충돌은 일찍 온다", sub: "생일 문제",
    body: `
      <p class="lede">키가 몇 개가 되면 두 키가 충돌할까요? 키 n개를 버킷 m개에 균등하게 해시할 때, 모두 다른 버킷에 들어갈 확률은 다음과 같습니다.</p>
      <p class="eq">P(no collision) = (m/m) · ((m − 1)/m) · … · ((m − n + 1)/m)</p>
      <p>m = ${M.BDAY_M}(1년의 생일 수)일 때, n = ${M.BDAY_HALF}에서 충돌이 일어날 확률이 일어나지 않을 확률보다 커집니다. 그 확률은 ${(100 * (1 - M.pNoCollision(M.BDAY_HALF))).toFixed(1)}%입니다. n = 50에서는 ${(100 * (1 - M.pNoCollision(50))).toFixed(1)}%입니다. 첫 충돌은 평균적으로 약 √(πm/2)개의 키 뒤에 오며, m = ${M.BDAY_M}에서는 ${M.meanFirst(M.BDAY_M).toFixed(1)}입니다.</p>
      <p>따라서 충돌은 해시 함수가 나쁘다는 신호가 아닙니다. 키가 √m개이면 충돌은 예상된 일입니다. 테이블은 처음부터 체이닝이나 탐사로 충돌을 처리해야 합니다.</p>
      <p>해시 테이블은 <b>집합</b>(x가 있는가?)과 <b>맵</b>(키 x 아래 저장된 값)의 기본 선택입니다. 단어 빈도 세기, 결과 캐싱, 중복 제거, ID로 레코드 찾기에 쓰입니다. 싸게 할 수 없는 것은 <b>순서</b>에 관한 모든 일입니다. 가장 작은 키, x 다음의 키, 범위 안의 모든 키 같은 것이며, 이는 4장의 탐색 트리가 할 일입니다.</p>
    `,
    cam: cam([ST.bday + 0.4, 0.2, 0], 22), lit: 'bdBoard', look: { p: 7 }, scene: 'bday',
    fig: "생일 문제",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  hvTable: { text: `버킷 ${M.CH_M}개. 키는 버킷 k mod ${M.CH_M}로 가고, 충돌하는 키는 그 버킷의 사슬을 함께 씁니다.`, facts: nowFacts('cover') },
  shChars: { text: "문자열의 문자들이며, 각각 그 코드로 바뀝니다.", facts: nowFacts('string') },
  shH: { text: "진행 중인 해시: 31을 곱하고 다음 코드를 더합니다. 마지막에 mod m이 버킷을 고릅니다.", facts: () => [['h', M.SH.h], ['bucket', M.SH.bucket]] },
  shTable: { text: `버킷 ${M.STR_M}개, 소수 개입니다.`, facts: () => [['m', M.STR_M]] },
  chTable: { text: "사슬 버킷. 탐색은 버킷을 계산한 뒤 그 사슬만 훑습니다.", facts: nowFacts('chain') },
  chQ: { text: "찾고 있는 키.", facts: () => M.CH_PROBES.map(q => [`${q.k}`, q.found ? `탐사 ${q.probes}회 후 찾음` : `탐사 ${q.probes}회 후 없음`]) },
  lpTable: { text: `슬롯 ${M.LP_M}개의 선형 탐사: 슬롯이 차 있는 키는 다음 슬롯을 시도합니다.`, facts: nowFacts('probe') },
  tbTable: { text: "삭제된 키의 슬롯에는 툼스톤이 있어서, 그 슬롯을 지나는 탐색은 계속 진행합니다.", facts: nowFacts('tomb') },
  tbQ: { text: `${M.DEL_FIND}: 홈 슬롯 ${M.DEL_FIND % M.LP_M}, 저장 위치 ${M.WITH_TOMB.at}.`, facts: () => [["툼스톤 있음", `찾음, 탐사 ${M.WITH_TOMB.probes}회`], ["슬롯을 비웠을 때", `탐사 ${M.WITHOUT.seen.length}회 후 잘못 없음으로 판정`]] },
  rsOld: { text: `m = ${M.RS_M}의 테이블. 키가 하나 더 들어오면 α가 ${M.RS_MAX}을(를) 넘습니다.`, facts: () => [['m', M.RS_M], ["최대 α", M.RS_MAX]] },
  rsNew: { text: `m = ${M.RS.m}의 테이블: 새 m으로 모든 키를 재해시했습니다.`, facts: nowFacts('resize') },
  cbBoard: { text: "α에 대한 함수로서 탐색당 기대 탐사 횟수. 파랑: 체이닝. 빨강: 선형 탐사. 굵은 선: 실패, 가는 선: 성공.", facts: s => { const a = M.costAlpha(s); return [['α', f2(a)], ...M.COST.map(C => [C.name, f2(C.f(a))])]; } },
  cbA: { text: "적재율: 슬롯당 키 수.", facts: s => [['α', f2(M.costAlpha(s))]] },
  bdBoard: { text: `버킷 ${M.BDAY_M}개에 키 n개를 넣었을 때 충돌이 한 번 이상 있을 확률. n = ${M.BDAY_HALF}에서 절반을 넘습니다.`, facts: () => [[`n = ${M.BDAY_HALF}`, (1 - M.pNoCollision(M.BDAY_HALF)).toFixed(3)], ["n = 50", (1 - M.pNoCollision(50)).toFixed(3)]] },
  bdN: { text: "지금까지 해시한 키의 수.", facts: s => { const n = Math.round(M.bdayN(s)); return [['n', n], ['P(collision)', (1 - M.pNoCollision(n)).toFixed(3)]]; } },
};
