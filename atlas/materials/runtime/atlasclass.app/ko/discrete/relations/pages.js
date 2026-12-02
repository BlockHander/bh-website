// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every set, map and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const set = xs => `{${xs.join(', ')}}`;
const yes = b => (b ? 'yes' : 'no');

export const PAGES = [
  {
    kicker: "3장", title: "집합, 함수, 관계", sub: "수학의 명사들",
    body: `
      <p class="lede"><b>집합</b>은 서로 다른 대상들의 모임이며, 그 대상을 <b>원소</b>라고 합니다. 수 체계, 그래프, 데이터베이스 표에 이르기까지 수학의 거의 모든 대상은 집합으로 만들어집니다.</p>
      <p>그림에서 <b>전체집합</b>은 <i>U</i> = ${set([1, 2, '…', 12])}입니다. 집합 <i>A</i>는 2의 배수, 집합 <i>B</i>는 3의 배수로 이루어집니다.</p>
      <div class="eq">${tex(`A = \\{${M.A.join(', ')}\\}, \\quad B = \\{${M.B.join(', ')}\\}`)}</div>
      <p>각 수는 자기 영역에 들어갑니다. ${M.INTER.join(' and ')}은 6의 배수이므로 둘 다에 속합니다. ${set(M.members(M.OPS[3][2]))} 네 개의 수는 어느 쪽에도 속하지 않습니다. 이런 그림이 <b>벤 다이어그램</b>입니다.</p>
      <p>기호: ${t("x \\in A")}는 <i>x</i>가 <i>A</i>의 원소라는 뜻이고, ${t("A \\subseteq B")}는 <i>A</i>의 모든 원소가 <i>B</i>에 속한다는 뜻이며, ${t('|A|')}은 원소의 개수입니다(여기서는 ${t(`|A| = ${M.A.length}`)}). ∅은 <b>공집합</b>입니다. 순서와 중복은 상관없습니다. {1, 2} = {2, 1, 1}.</p>
      <p>이 장에서는 집합의 연산(3.1), 함수(3.2), 무한집합의 크기(3.3), 그리고 관계를 다루며 동치관계(3.4)와 부분순서(3.5)를 포함합니다.</p>`,
    cam: cam('open'), lit: 'elements', look: {}, scene: 'open',
    fig: "2의 배수와 3의 배수",
  },
  {
    kicker: '3.1', title: "집합의 연산", sub: "합집합, 교집합, 차집합, 여집합",
    body: `
      <p class="lede">집합은 명제와 거의 같은 방식으로 결합합니다(1장). <i>또는</i>, <i>그리고</i>, <i>아니다</i>가 각각 합집합, 교집합, 여집합이 됩니다.</p>
      ${tbl(['operation', 'members', 'here'], [
        ["합집합 <i>A</i> ∪ <i>B</i>", "<i>A</i> 또는 <i>B</i>에 속함(둘 다도 포함)", set(M.UNION)],
        ["교집합 <i>A</i> ∩ <i>B</i>", "둘 다에 속함", set(M.INTER)],
        ["차집합 <i>A</i> − <i>B</i>", "<i>A</i>에는 속하고 <i>B</i>에는 속하지 않음", set(M.members(M.OPS[2][2]))],
        ["여집합 <i>A</i>ᶜ", "<i>U</i>에는 속하고 <i>A</i>에는 속하지 않음", set(M.U.filter(x => !M.inA(x)))],
      ])}
      <p><b>합집합의 원소 수 세기.</b> |<i>A</i>|와 |<i>B</i>|를 더하면 교집합을 두 번 세므로 한 번 뺍니다.</p>
      <div class="eq">${tex("|A \\cup B| = |A| + |B| - |A \\cap B|")}</div>
      <p>여기서는 ${M.A.length} + ${M.B.length} − ${M.INTER.length} = ${M.UNION.length}입니다. 이것이 <b>포함–배제의 원리</b>(4장)의 가장 간단한 경우입니다.</p>
      <p>드모르간의 법칙은 집합에서도 성립합니다. ${t("(A \\cup B)^c = A^c \\cap B^c")}. 그림에서 합집합의 여집합은 ${set(M.members(M.OPS[3][2]))}입니다. 짝수도 아니고 3의 배수도 아닌 수들입니다.</p>
      <p>두 가지 구성이 더 있습니다. <b>멱집합</b> 𝒫(<i>S</i>)는 <i>S</i>의 모든 부분집합의 집합이며, 원소가 <i>n</i>개인 집합은 부분집합이 ${t('2^n')}개입니다. 각 원소가 들어가거나 빠지기 때문입니다({<i>a</i>, <i>b</i>, <i>c</i>}라면 ${M.POW}). <b>데카르트 곱</b> ${t("A \\times B")}은 순서쌍 (<i>a</i>, <i>b</i>)의 집합이며 ${t("|A \\times B| = |A| \\cdot |B|")}입니다. 여기서는 ${M.A.length} · ${M.B.length} = ${M.A.length * M.B.length}개의 쌍입니다.</p>`,
    cam: cam('ops'), lit: 'result', look: {}, scene: 'ops',
    fig: "네 가지 연산",
  },
  {
    kicker: '3.2', title: "함수", sub: "일대일, 전사, 그리고 둘 다",
    body: `
      <p class="lede"><b>함수</b> ${t("f: X \\to Y")}는 <b>정의역</b> <i>X</i>의 각 원소에 <b>공역</b> <i>Y</i>의 원소를 정확히 하나씩 대응시킵니다. <i>X</i>의 모든 원소에서 화살표가 하나씩 나가고, <i>Y</i>의 원소에는 화살표가 몇 개든 들어올 수 있습니다.</p>
      <ul>
        <li><b>일대일</b>(단사): <i>X</i>의 서로 다른 두 원소가 같은 곳으로 가지 않습니다. ${t("f(a) = f(b) \\Rightarrow a = b")}.</li>
        <li><b>전사</b>: <i>Y</i>의 모든 원소가 대응됩니다. 대응된 값들의 집합이 <b>치역</b>입니다.</li>
        <li><b>일대일대응</b>(전단사)은 둘 다인 것으로, 완벽한 짝짓기입니다. 일대일대응만이 화살표를 거꾸로 돌리는 <b>역함수</b> ${t('f^{-1}')}를 가집니다.</li>
      </ul>
      ${tbl(['function', 'one-to-one', 'onto'], M.FUNCS.map(f => [f[0], yes(M.injective(f)), yes(M.surjective(f))]))}
      <p>그림은 네 가지를 차례로 보여 줍니다. 빨간색은 두 번 대응되거나(일대일이 아님) 한 번도 대응되지 않은(전사가 아님) 공역의 원소를 나타냅니다.</p>
      <p>유한집합에서는 개수만으로 많은 것이 정해집니다. 일대일함수는 ${t("|X| \\le |Y|")}가 필요하고, 전사함수는 ${t("|X| \\ge |Y|")}가 필요하며, 일대일대응은 ${t("|X| = |Y|")}가 필요합니다. 첫 번째 사실을 뒤집으면 비둘기집 원리(4장)입니다.</p>
      <p><b>합성</b> ${t("g \\circ f")}은 <i>f</i>를 먼저 적용하고 <i>g</i>를 나중에 적용합니다. ${t("(g \\circ f)(x) = g(f(x))")}.</p>`,
    cam: cam('funcs'), lit: 'arrows', look: {}, scene: 'funcs',
    fig: "네 개의 함수",
  },
  {
    kicker: '3.3', title: "기수와 무한", sub: "어떤 무한집합은 다른 것보다 더 크다",
    body: `
      <p class="lede">두 집합 사이에 일대일대응이 있으면 두 집합의 <b>기수</b>가 같다고 합니다. 유한집합에서는 원소의 수가 같다는 뜻일 뿐이지만, 무한집합에서는 놀라운 결과로 이어집니다.</p>
      <p>집합이 유한하거나 자연수 ℕ = {0, 1, 2, …}와 기수가 같으면 <b>가산</b>집합입니다. 원소를 첫 번째, 두 번째, 세 번째, … 로 나열할 수 있습니다.</p>
      <p>정수 ℤ는 두 배나 많아 보이지만 가산집합입니다. ${[0, 1, 2, 3, 4, 5, 6].map(M.toZ).map(x => (x < 0 ? `−${-x}` : x)).join(', ')}, … 로 나열하면 모든 정수가 정확히 한 번씩 나타나므로 ℕ → ℤ 일대일대응입니다. 양의 유리수도 가산입니다(분자와 분모의 합 순서로 분수를 나열합니다).</p>
      <p><b>칸토어의 대각선 논법</b>(1891)은 무한 이진수열이 가산이 <b>아님</b>을 보입니다. 목록에 그 모두가 들어 있다고 가정합시다. 대각선을 뒤집어 새로운 수열을 만듭니다. 그 <i>i</i>번째 숫자는 <i>i</i>번째 수열의 <i>i</i>번째 숫자와 반대입니다. 그림에서 대각선은 ${M.DIAG.join('')}…이고, 새 수열은 ${M.FLIP}…로 시작합니다.</p>
      <p>새 수열은 1번 수열과 숫자 1에서, 2번 수열과 숫자 2에서 다르고, 이렇게 계속되므로 목록의 어느 행에도 없습니다. 따라서 어떤 목록도 그 모두를 담을 수 없습니다.</p>
      <p>이진수열은 0과 1 사이의 실수(그 이진 전개)처럼 행동하므로 <b>실수는 비가산</b>입니다. ℕ보다 진정으로 더 큰 무한입니다.</p>`,
    cam: cam('diag'), lit: 'flipped', look: {}, scene: 'diag',
    fig: "뒤집은 대각선",
  },
  {
    kicker: '3.4', title: "관계와 동치", sub: "반사, 대칭, 추이",
    body: `
      <p class="lede">집합 <i>A</i> 위의 <b>관계</b> <i>R</i>은 ${t("A \\times A")}의 순서쌍들의 집합입니다. (<i>a</i>, <i>b</i>)가 그 안에 있을 때 ${t("a \\mathrel{R} b")}로 씁니다. “…보다 작다”, “…을 나눈다”, “…와 생일이 같다”는 관계입니다.</p>
      ${tbl(['property', 'meaning'], [
        ['reflexive', "모든 <i>a</i>에 대해 <i>a R a</i>"],
        ['symmetric', "<i>a R b</i>이면 <i>b R a</i>"],
        ['antisymmetric', "<i>a R b</i>이고 <i>b R a</i>이면 <i>a</i> = <i>b</i>"],
        ['transitive', "<i>a R b</i>이고 <i>b R c</i>이면 <i>a R c</i>"],
      ])}
      <p><b>동치관계</b>는 반사적, 대칭적, 추이적인 관계로, “어떤 점에서 같다”처럼 행동합니다. 그 <b>동치류</b>는 집합을 겹치지 않는 조각들로 나누며, 이를 <b>분할</b>이라고 합니다.</p>
      <p>그림에서 <i>a</i> − <i>b</i>가 ${M.MOD}의 배수일 때(두 수를 ${M.MOD}으로 나눈 나머지가 같을 때) <i>a</i> ~ <i>b</i>입니다. {0, …, 11}에서 확인하면 반사 ${yes(M.REFLEXIVE)}, 대칭 ${yes(M.SYMMETRIC)}, 추이 ${yes(M.TRANSITIVE)}입니다. ${M.MOD}개의 류는 다음과 같습니다.</p>
      ${tbl(['class', 'members'], M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]))}
      <p>모든 수는 정확히 한 류에 들어갑니다. 이 관계, 즉 mod <i>n</i> 합동이 5장의 토대입니다.</p>`,
    cam: cam('equiv'), lit: 'classes', look: {}, scene: 'equiv',
    fig: "mod 3의 류",
  },
  {
    kicker: '3.5', title: "부분순서", sub: "나누어떨어짐과 하세 다이어그램",
    body: `
      <p class="lede"><b>부분순서</b>는 반사적, <b>반대칭적</b>, 추이적인 관계입니다. 대상들에 순서를 주지만 반드시 모든 대상에 주는 것은 아닙니다.</p>
      <p>양의 정수에서 “나눈다”가 하나의 예입니다. <i>a</i> | <i>a</i>이고, <i>a</i> | <i>b</i>이고 <i>b</i> | <i>a</i>이면 <i>a</i> = <i>b</i>이며, <i>a</i> | <i>b</i>이고 <i>b</i> | <i>c</i>이면 <i>a</i> | <i>c</i>입니다.</p>
      <p><b>하세 다이어그램</b>은 부분순서를 간결하게 그립니다. 각 원소는 점이고, <i>a</i>가 <i>b</i>보다 아래에 있으면서 그 사이에 아무것도 없을 때 <i>a</i>에서 <i>b</i>로 위로 올라가는 변을 긋습니다. 고리(반사성)와 지름길(추이성)은 읽어 낼 수 있으므로 그리지 않습니다. 그림은 ${M.TOP}의 약수 ${set(M.DIVS)}를 보여 주며, 변은 ${M.COVERS.length}개입니다. ${M.COVERS.map(([a, b]) => `${a}–${b}`).join(', ')}.</p>
      <p>두 원소 중 하나가 다른 하나보다 아래에 있으면 두 원소는 <b>비교 가능</b>합니다. 여기서는 ${M.INCOMPARABLE.map(([a, b]) => `${a} and ${b}`).join(', ')}이 그렇지 않습니다. 어느 쪽도 상대를 나누지 않습니다. 이것이 순서를 <i>부분</i>순서로 만듭니다. <b>사슬</b>은 원소들이 둘씩 모두 비교 가능한 집합으로, 그림에서 올라가는 ${M.CHAINS[0].join(' | ')}와 ${M.CHAINS[1].join(' | ')} 같은 것입니다.</p>
      <p><b>전순서</b>는 모든 쌍을 비교 가능하게 하며, 정수에서의 ≤ 같은 것입니다. 부분순서는 선수 과목을 모형화합니다. 아래에 있는 모든 것이 끝나야 작업을 시작할 수 있고, <b>위상 정렬</b>은 그 모두를 지키는 순서로 원소를 나열합니다.</p>`,
    cam: cam('poset'), lit: 'chain', look: {}, scene: 'poset',
    fig: "12의 약수",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  openA: { text: `집합 A: U의 2의 배수.`, facts: () => [['A', set(M.A)], ['|A|', M.A.length]] },
  openB: { text: `집합 B: U의 3의 배수.`, facts: () => [['B', set(M.B)], ['|B|', M.B.length]] },
  elements: { text: "U의 열두 원소를 각자의 영역에 놓은 것: A에만, 둘 다, B에만, 또는 어느 쪽도 아님.", facts: () => [["둘 다에 속함", set(M.INTER)], ["어느 쪽에도 속하지 않음", set(M.members(M.OPS[3][2]))]] },
  opsA: { text: "집합 A: 2의 배수.", facts: () => [['|A|', M.A.length]] },
  opsB: { text: "집합 B: 3의 배수.", facts: () => [['|B|', M.B.length]] },
  result: { text: "보여 주는 연산의 원소들이 떠올라 밝게 켜집니다.", facts: s => { const o = M.OPS[M.opsAt(at(s, 'ops')).k]; return [[o[1], `${o[0]} = ${set(M.members(o[2]))}`], ['size', M.members(o[2]).length]]; } },
  domain: { text: "정의역: 모든 원소에서 화살표가 정확히 하나 나갑니다.", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][1].length]] },
  codomain: { text: "공역. 빨간색: 두 번 이상 또는 한 번도 대응되지 않음.", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][2].length]] },
  arrows: { text: "함수의 화살표.", facts: s => { const f = M.FUNCS[M.funcsAt(at(s, 'funcs')).k]; return [['kind', f[0]], ['one-to-one', yes(M.injective(f))], ['onto', yes(M.surjective(f))]]; } },
  list: { text: "모든 무한 이진수열의 목록이라고 가정한 것(처음 여섯 수열의 첫 여섯 숫자만 표시). 대각선이 빨갛게 켜져 있습니다.", facts: () => [['diagonal', M.DIAG.join('') + '…']] },
  flipped: { text: "모든 숫자를 뒤집은 대각선: i번째 수열과 i번째 숫자가 다르므로 목록에 없습니다.", facts: () => [["새 수열", M.FLIP + '…']] },
  classes: { text: `mod ${M.MOD} 합동의 동치류: 나머지가 0, 1, 2인 수들.`, facts: () => M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]) },
  numbers: { text: "0부터 11까지의 수를 각자의 류에 넣은 것.", facts: s => { const k = Math.min(M.equivAt(at(s, 'equiv')).k, M.EQ_SET.length - 1); return [['now', `${k} → [${k % M.MOD}]`]]; } },
  hasse: { text: `나누어떨어짐에 대한 ${M.TOP}의 약수의 하세 다이어그램: 변을 따라 올라가는 것은 “나눈다”를 뜻합니다.`, facts: () => [['elements', M.DIVS.length], ['edges', M.COVERS.length]] },
  chain: { text: "사슬: 어느 두 원소든 비교 가능한 원소들의 집합.", facts: s => [['chain', M.CHAINS[M.posetAt(at(s, 'poset')).c].join(' | ')]] },
};
