// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const [m7, m5] = M.ODD;

export const PAGES = [
  {
    kicker: "2장", title: "증명과 귀납법", sub: "예를 확인하는 것만으로는 부족한 이유",
    body: `
      <p class="lede">1772년 레온하르트 오일러는 ${t("n^2 + n + 41")}이 <i>n</i> = 0, 1, 2, 3, …에서 소수를 준다는 것을 알아챘습니다. 그림은 각 값을 막대로 그리며, 소수인 동안은 파란색입니다.</p>
      <p>이 값은 <i>n</i> = 0부터 ${M.FIRST_FAIL - 1}까지 40개의 값에서 연속으로 소수입니다. 그러다 <i>n</i> = ${M.FIRST_FAIL}에서 ${M.FAIL_VAL} = ${M.FAIL_ROOT} × ${M.FAIL_ROOT}가 됩니다. (그전에 실패할 수밖에 없었습니다. <i>n</i> = 40에서 식은 40 · 41 + 41 = 41 · 41입니다.)</p>
      <p>마흔 개의 예가 맞는다고 해서 “언제나 소수”라는 주장이 참이 되지는 않았습니다. <b>증명</b>은 어떤 명제가 모든 경우에 성립함을 보이는 논증으로, 정의, 공리, 이미 증명한 명제로 만들며 각 단계는 추론 규칙(1장)에 따라 이어집니다.</p>
      <p>이 장은 증명 방법의 도구 모음입니다. 직접증명(2.1), 대우와 귀류법에 의한 증명(2.2), 수학적 귀납법(2.3)과 강한 귀납법(2.4), 그리고 귀납법이 잘못될 수 있는 경우(2.5)를 다룹니다.</p>`,
    cam: cam('open'), lit: 'bars', look: {}, scene: 'open',
    fig: "소수, 소수, 소수 … 소수 아님",
  },
  {
    kicker: '2.1', title: "직접증명", sub: "가정에서 한 단계씩 결론까지",
    body: `
      <p class="lede"><i>p</i> → <i>q</i>를 직접 증명하려면 <i>p</i>를 가정하고, 정의와 알려진 사실을 써서 <i>q</i>에 이릅니다.</p>
      <p>증명을 끌고 가는 것은 정의입니다. 정수 <i>n</i>은 어떤 정수 <i>k</i>에 대해 ${t("n = 2k")}이면 <b>짝수</b>이고, ${t("n = 2k + 1")}이면 <b>홀수</b>입니다.</p>
      <p><b>주장.</b> 두 홀수의 합은 짝수이다.</p>
      <p><b>증명.</b> 두 홀수를 ${t("2a + 1")}와 ${t("2b + 1")}이라 하고, <i>a</i>와 <i>b</i>는 정수입니다. 그러면</p>
      <div class="eq">${tex(String.raw`(2a + 1) + (2b + 1) = 2a + 2b + 2 = 2(a + b + 1).`)}</div>
      <p>이고 ${t("a + b + 1")}는 정수이므로 합은 짝수입니다. ∎</p>
      <p>그림은 ${m7}과 ${m5}의 경우를 그립니다. 각 홀수는 단위 쌍들과 남은 하나(빨강)입니다. 합치면 남은 두 개가 하나의 쌍이 됩니다. ${m7} + ${m5} = ${M.SUM} = 2 · ${M.SUM / 2}. 그림은 한 경우일 뿐이고, 대수는 모든 <i>a</i>와 <i>b</i>를 한꺼번에 다룹니다.</p>
      <p>이름에 주의하세요. 서로 <i>다른</i> 두 문자 <i>a</i>와 <i>b</i>를 썼습니다. 두 홀수를 모두 ${t("2k + 1")}로 쓰면 둘이 같다고 암묵적으로 가정하는 것이 되어, ${t("n + n")}이 짝수임만 증명하게 됩니다.</p>`,
    cam: cam('direct'), lit: 'odds', look: {}, scene: 'direct',
    fig: "홀수 더하기 홀수",
  },
  {
    kicker: '2.2', title: "대우와 귀류법", sub: "명제의 다른 얼굴로 증명하기",
    body: `
      <p class="lede">직접증명이 막힐 때 도움이 되는 간접적인 방법이 두 가지 있습니다.</p>
      <p><b>대우에 의한 증명.</b> <i>p</i> → <i>q</i> ≡ ¬<i>q</i> → ¬<i>p</i>(1.2)이므로 대신 뒤의 것을 증명합니다. <b>주장:</b> ${t('n^2')}이 짝수이면 <i>n</i>은 짝수이다. <b>증명:</b> <i>n</i>이 홀수라고 합시다. ${t("n = 2k + 1")}. 그러면 ${t("n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1")}은 홀수입니다. 즉 홀수 <i>n</i>은 홀수 ${t('n^2')}을 주며, 이것이 대우입니다. ∎</p>
      <p><b>귀류법.</b> 명제가 거짓이라고 가정하고 불가능한 결과를 이끌어 냅니다. <b>주장:</b> ${t(String.raw`\sqrt{2}`)}는 무리수이다. <b>증명:</b> 기약분수로 ${t(String.raw`\sqrt{2} = a/b`)}라고 합시다. 그러면 ${t("a^2 = 2b^2")}이므로 ${t('a^2')}가 짝수이고, 따라서 <i>a</i>는 짝수입니다(방금 증명한 주장). ${t("a = 2c")}. 그러면 ${t("4c^2 = 2b^2")}이므로 ${t("b^2 = 2c^2")}이고 <i>b</i>도 짝수입니다. 둘 다 짝수라는 것은 기약분수라는 가정에 모순입니다. ∎</p>
      <p><b>소수가 무한히 많다는 유클리드의 증명</b>(《원론》 9권, 명제 20)은 또 하나의 고전입니다. 소수가 ${t("p_1, \\dots, p_k")}뿐이라고 합시다. ${t("N = p_1 p_2 \\cdots p_k + 1")}라고 놓습니다. <i>N</i>을 ${t('p_i')} 중 어느 것으로 나누어도 나머지가 1이므로, 그중 어느 것도 <i>N</i>을 나누지 않습니다. 그러나 <i>N</i> &gt; 1에는 어떤 소인수가 있고, 그것은 목록에 없습니다. 모순입니다.</p>
      ${tbl(["사용한 소수", "<i>N</i>", "<i>N</i>의 인수"], M.EUCLID.map(([k, N, f]) => [M.PRIMES.slice(0, k).join(', '), N, f.join(' × ')]))}
      <p>주의하세요. <i>N</i> 자신이 소수일 필요는 없습니다. 처음 ${M.NOT_PRIME_K}개의 소수에서 ${M.EUCLID[M.NOT_PRIME_K - 1][1]} = ${M.EUCLID[M.NOT_PRIME_K - 1][2].join(' × ')}입니다. 이 증명에서는 <i>N</i>의 소인수가 새로운 소수이기만 하면 됩니다.</p>`,
    cam: cam('contra'), lit: 'newPrime', look: {}, scene: 'contra',
    fig: "유클리드의 소수들",
  },
  {
    kicker: '2.3', title: "수학적 귀납법", sub: "첫 번째 도미노, 그리고 모든 도미노가 다음 도미노를 쓰러뜨린다",
    body: `
      <p class="lede">모든 정수 <i>n</i> ≥ 1에 대해 명제 <i>P</i>(<i>n</i>)을 증명하려면 <b>귀납법</b>으로 두 가지를 증명합니다.</p>
      <ul>
        <li><b>기초 단계:</b> <i>P</i>(1)이 참이다.</li>
        <li><b>귀납 단계:</b> 모든 <i>k</i> ≥ 1에 대해 <i>P</i>(<i>k</i>)가 참이면(<b>귀납 가정</b>) <i>P</i>(<i>k</i> + 1)도 참이다.</li>
      </ul>
      <p>그러면 <i>P</i>(1)에서 <i>P</i>(2)가, 그것에서 <i>P</i>(3)이 나오며 이렇게 계속됩니다. 늘어선 도미노와 같습니다.</p>
      <p><b>주장.</b> 모든 <i>n</i> ≥ 1에 대해 ${t(String.raw`1 + 2 + \cdots + n = \dfrac{n(n+1)}{2}`)}.</p>
      <p><b>기초.</b> ${t(String.raw`1 = \tfrac{1 \cdot 2}{2}`)}.</p>
      <p><b>귀납 단계.</b> ${t(String.raw`1 + \cdots + k = \tfrac{k(k+1)}{2}`)}라고 가정합니다. 양변에 ${t("k + 1")}을 더하면</p>
      <div class="eq">${tex(String.raw`1 + \cdots + k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2},`)}</div>
      <p>이고, 이것은 ${t("k + 1")}의 공식입니다. ∎</p>
      <p>그림은 공식이 참인 이유를 보여 줍니다. 합은 <i>n</i>개의 열로 이루어진 계단입니다. 거꾸로 뒤집은 두 번째 계단이 위에 꼭 맞아 <i>n</i> × (<i>n</i> + 1) 직사각형이 되므로, 합의 두 배는 ${t('n(n+1)')}입니다. <i>n</i> = ${M.NMAX}일 때: 1 + 2 + … + ${M.NMAX} = ${M.NMAX} · ${M.NMAX + 1} / 2 = ${M.tri(M.NMAX)}. 어린 가우스는 이런 방법으로 1 + … + 100 = ${M.tri(100)}을 구했다고 전해집니다.</p>`,
    cam: cam('induct'), lit: 'copy', look: {}, scene: 'induct',
    fig: "두 배로 만든 계단",
  },
  {
    kicker: '2.4', title: "강한 귀납법", sub: "바로 앞의 경우만이 아니라 앞의 모든 경우에 기대기",
    body: `
      <p class="lede"><b>강한 귀납법</b>의 귀납 단계에서는 <i>P</i>(<i>k</i>)만이 아니라 <i>k</i>까지의 <i>모든</i> <i>j</i>에 대해 <i>P</i>(<i>j</i>)를 가정할 수 있습니다. 보통의 귀납법과 같은 명제를 증명하지만, 어떤 증명은 더 앞의 경우까지 거슬러 올라가야 합니다.</p>
      <p><b>주장.</b> ${M.FROM}센트 이상의 모든 우편 요금은 ${M.STAMPS[0]}센트 우표와 ${M.STAMPS[1]}센트 우표로 만들 수 있다.</p>
      <p><b>기초.</b> 네 가지 경우, ${M.BASES.join(', ')}:</p>
      ${tbl(['cents', 'stamps'], M.BASES.map(n => [n, M.make(n).join(' + ')]))}
      <p><b>귀납 단계.</b> <i>k</i> ≥ ${M.BASES.at(-1)}라 하고, ${M.FROM}부터 <i>k</i>까지의 모든 금액을 만들 수 있다고 가정합니다. 그러면 ${t("k + 1 - 4 = k - 3")}은 ${M.FROM} 이상 <i>k</i> 이하이므로 만들 수 있고, 4센트 우표를 하나 더하면 ${t("k + 1")}이 됩니다. ∎</p>
      <p>이 단계는 네 가지 경우 앞까지 거슬러 올라가므로 기초가 네 개 필요합니다. 그림에서 ${M.FROM + 4}부터의 각 행은 그 위 네 번째 행에 빨간 4센트 우표를 더한 것입니다.</p>
      <p>이 경계는 정확합니다. ${M.LAST_GAP}센트는 만들 수 없습니다(${M.NO_WAY.slice(0, -1).join(', ')}도 마찬가지입니다). 강한 귀납법은 2 이상의 모든 정수가 소수의 곱이라는 것을 증명할 때도 쓰입니다. <i>k</i> + 1은 소수이거나 더 작은 두 수의 곱이며, 각각은 가정으로 다루어집니다.</p>`,
    cam: cam('strong'), lit: 'stampRows', look: {}, scene: 'strong',
    fig: "4센트와 5센트 우표로 만드는 우편 요금",
  },
  {
    kicker: '2.5', title: "귀납법이 잘못될 때", sub: "모든 말은 같은 색일까?",
    body: `
      <p class="lede">귀납법 증명은 가장 약한 단계만큼만 훌륭합니다. 조지 폴리아의 유명한 거짓 증명은 한 단계가 <i>k</i>의 어떤 값에서 조용히 실패할 수 있음을 보여 줍니다.</p>
      <p><b>“주장.”</b> <i>n</i>마리의 말로 이루어진 어떤 무리에서도 모든 말은 같은 색이다.</p>
      <p><b>“기초.”</b> 말 한 마리는 자기 자신과 같은 색이다. 참이다.</p>
      <p><b>“단계.”</b> <i>k</i> + 1마리의 말을 잡는다. 앞의 <i>k</i>마리는 가정에 따라 한 색이고, 뒤의 <i>k</i>마리도 그렇다. 두 무리가 겹치므로 <i>k</i> + 1마리가 모두 한 색이다.</p>
      <p>결함은 이렇습니다. 두 무리가 공유하는 말은 ${t("k - 1")}마리입니다. <i>k</i> + 1 = ${M.HMAX}일 때는 ${M.overlap(M.HMAX)}마리를 공유하지만, <i>k</i> + 1 = 2일 때는 공유하는 말이 <b>없습니다</b>. 첫 번째 말과 두 번째 말은 서로 다른 무리이고, 두 말의 색을 이어 주는 것이 없습니다. 1에서 2로 가는 단계가 실패하므로 그 뒤의 도미노는 하나도 쓰러지지 않습니다.</p>
      <p>교훈: 귀납 단계는 출발점부터의 <b>모든</b> <i>k</i>에 대해 성립해야 합니다. 단계의 가장 작은 경우는 손으로 직접 확인하세요.</p>
      <p><b>반례</b>는 명제가 거짓임을 보이는 또 다른 방법입니다. 오일러의 다항식에서 <i>n</i> = ${M.FIRST_FAIL}처럼, 명제가 실패하는 경우 하나를 찾는 것입니다.</p>`,
    cam: cam('horses'), lit: 'overlap', look: {}, scene: 'horses',
    fig: "1에서 2로 가는 단계",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  bars: { text: "n = 0부터 40까지의 n² + n + 41. 파랑: 소수. 빨간 막대는 처음으로 소수가 아닌 값입니다.", facts: s => { const k = M.openAt(at(s, 'open')).k; return [['n', k], ['value', M.euler(k)], ['prime', M.isPrime(M.euler(k)) ? 'yes' : 'no']]; } },
  odds: { text: `두 홀수 ${m7} = 2·${M.halves(m7)} + 1과 ${m5} = 2·${M.halves(m5)} + 1을 단위 하나가 남는 쌍으로 나타낸 것. 남은 둘이 서로 짝을 이룹니다.`, facts: () => [['sum', M.SUM], ['pairs', M.SUM / 2]] },
  primes: { text: "모든 소수라고 가정한 소수 목록.", facts: s => [["사용한 소수", M.contraAt(at(s, 'contra')).k]] },
  euclidN: { text: "N = 목록에 있는 소수들의 곱 더하기 1. 목록의 각 소수로 나눈 나머지가 1이므로 어느 것도 N을 나누지 않습니다.", facts: s => [['N', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][1]]] },
  newPrime: { text: "N의 소인수. 목록에 있을 수 없으므로 목록은 모든 소수가 아니었습니다.", facts: s => [['factors', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][2].join(' × ')]] },
  stairs: { text: "합 1 + 2 + … + n을 n개의 열로 이루어진 계단으로 나타낸 것.", facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['n', n], ['sum', M.triSum(n)]]; } },
  copy: { text: "뒤집은 같은 계단. 첫 번째와 합쳐 n × (n + 1) 직사각형을 채우므로 합의 두 배는 n(n + 1)입니다.", facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['rectangle', `${n} × ${n + 1} = ${n * (n + 1)}`]]; } },
  stampRows: { text: `${M.FROM}센트부터 ${M.SROWS.at(-1)}센트까지의 우편 요금. 처음 네 행이 기초이고, 그 뒤의 각 행은 그 위 네 번째 행에 4센트 우표를 더한 것입니다.`, facts: () => [['bases', M.BASES.join(', ')], ["만들 수 없는 가장 큰 금액", `${M.LAST_GAP}¢`]] },
  horses: { text: "n + 1마리의 말을 한 줄로, 앞의 n마리와 뒤의 n마리로 나눈 것.", facts: s => [['horses', M.horsesAt(at(s, 'horses')).n1]] },
  overlap: { text: "n마리씩의 두 무리. 이 논증에는 두 무리에 모두 속한 말이 필요하지만, 말이 2마리이면 그런 말이 없습니다.", facts: s => { const n1 = M.horsesAt(at(s, 'horses')).n1; return [['shared', M.overlap(n1)]]; } },
};
