// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const big = n => n >= 1e6 ? `10<sup>${Math.round(Math.log10(n))}</sup>` : n.toLocaleString('en-US');
const growthTable = `<table class="data"><tr><th>증가율</th>${M.TABLE_N.map(n => `<th>n = ${big(n)}</th>`).join('')}</tr>${M.GROWTH.map(G => `<tr><td>${G.big}</td>${M.TABLE_N.map(n => `<td>${M.dur(M.secs(G.f, n))}</td>`).join('')}</tr>`).join('')}</table>`;
const R = M.MASTER;

export const PAGES = [
  {
    kicker: "1장", title: "알고리즘 분석", sub: "단계를 세고, 그것이 어떻게 늘어나는지 보기",
    body: `
      <p class="lede"><b>알고리즘</b>은 문제를 해결하는 정확한 단계들의 유한한 나열입니다. 같은 문제를 푸는 두 알고리즘의 비용은 크게 다를 수 있으며, <b>분석</b>은 코드를 실행하기 전에 그 비용을 예측합니다.</p>
      <p>그림은 정렬된 숫자 ${M.COVER_A.length}개 목록에서 ${M.COVER_T}을(를) 두 번 찾습니다. <b>선형 탐색</b>(위)은 앞에서부터 원소를 하나씩 확인하며 비교 ${M.COVER_LIN.cmp}번이 필요합니다. <b>이진 탐색</b>(아래)은 남은 부분의 가운데를 확인하고, 목표가 있을 수 없는 쪽 절반을 버립니다. 비교는 ${M.COVER_BIN.cmp}번입니다.</p>
      <p>목록이 커질수록 차이는 벌어집니다. 최악의 경우 선형 탐색은 비교 n번, 이진 탐색은 ⌊log₂ n⌋ + 1번이 필요합니다.</p>
      <table class="data"><tr><th>n</th><th>선형</th><th>이진</th></tr>${M.SIZES.map(n => `<tr><td>${big(n)}</td><td>${M.worstLinear(n).toLocaleString('en-US')}</td><td>${M.worstBinary(n)}</td></tr>`).join('')}</table>
      <p>이 장은 그 비교를 위한 언어입니다. 단계 세기(1.1), 증가율(1.2), 빅오, Ω, Θ(1.3), 최선, 최악, 평균의 경우(1.4), 재귀 알고리즘의 점화식(1.5–1.6), 상각 비용(1.7)을 다룹니다. 책 전체의 코드는 파이썬입니다.</p>
    `,
    cam: cam([ST.cover, -0.4, 0], 42), lit: 'cBin', look: { p: 0 }, scene: 'cover',
    fig: "선형 탐색과 이진 탐색 비교",
  },
  {
    kicker: '1.1', title: "단계 세기", sub: "비용 모델과 T(n)",
    body: `
      <p class="lede">알고리즘을 분석하려면 <b>기본 단계</b>(산술 연산, 비교, 대입, 리스트 인덱싱)의 수를 <b>입력 크기 n</b>의 함수로 셉니다. 각 기본 단계는 같은 상수 시간이 든다고 봅니다. 이 함수가 실행 시간 <b>T(n)</b>입니다.</p>
      ${pre(M.PAIRS, i => i === 5 ? "세는 단계" : '')}
      <p>안쪽 반복문은 i = 0일 때 n − 1번, i = 1일 때 n − 2번, 이렇게 0번까지 내려가므로, 세는 단계는 다음 횟수만큼 실행됩니다.</p>
      <p class="eq">(n − 1) + (n − 2) + … + 1 + 0 = n(n − 1)/2</p>
      <p>그림의 원소 ${M.PAIRS_N}개에서는 ${M.PAIRS_COUNT}번입니다. i &lt; j인 모든 쌍 (i, j)마다 타일 하나가 있어, n × n 정사각형의 절반인 삼각형을 채웁니다.</p>
      <p>정확한 횟수는 무엇을 한 단계로 세느냐에 따라 달라지지만, 어떻게 정하든 n²/2에 더 느리게 늘어나는 항들이 더해진 꼴이 됩니다. 단계를 어떻게 정하든, 어떤 기계에서든 남는 것은 증가의 <b>모양</b>이고, 여기서는 이차입니다. 안에서 상수 작업을 하며 n번 도는 반복문은 <b>선형</b>이고, n에 대한 중첩 반복문 두 개는 <b>이차</b>이며, 범위를 매번 절반으로 줄이는 반복문은 약 log₂ n번 돕니다.</p>
    `,
    cam: cam([ST.count + 2.1, 0.1, 0], 38), lit: 'ctPairs', look: { p: 1 }, scene: 'count',
    fig: "모든 쌍을 한 번씩: n(n − 1)/2",
  },
  {
    kicker: '1.2', title: "증가율", sub: "log n, n, n log n, n², 2ⁿ",
    body: `
      <p class="lede">큰 입력에서는 가장 빨리 커지는 항이 실행 시간을 결정합니다. 흔한 증가율을 느린 것부터 나열하면 <b>상수</b> 1, <b>로그</b> log n, <b>선형</b> n, <b>선형 로그</b> n log n, <b>이차</b> n², <b>삼차</b> n³, <b>지수</b> 2ⁿ, <b>팩토리얼</b> n!입니다.</p>
      <p>그림에서 n은 1부터 20까지 움직입니다. n = 20에서 log₂ n은 ${M.GROWTH[0].f(20).toFixed(1)}, n log₂ n은 ${Math.round(M.GROWTH[2].f(20))}, n²은 ${M.GROWTH[3].f(20)}이고, 2ⁿ은 이미 종이를 벗어났습니다. 그 값은 ${M.GROWTH[4].f(20).toLocaleString('en-US')}입니다.</p>
      <p>초당 10억 단계를 처리한다면 각각에 필요한 시간은 다음과 같습니다.</p>
      ${growthTable}
      <p>더 빠른 컴퓨터는 모든 행에 같은 상수를 곱할 뿐입니다. 알고리즘을 더 좋은 행으로 옮기지는 못하며, 그것은 더 좋은 알고리즘만 할 수 있습니다. 그래서 분석은 상수 배를 버리고 증가율만 남깁니다.</p>
    `,
    cam: cam([ST.growth + 0.3, 0.2, 0], 28), lit: 'gBoard', look: { p: 2 }, scene: 'growth',
    fig: "한 장에 그린 다섯 가지 증가율",
  },
  {
    kicker: '1.3', title: "빅오, Ω, Θ", sub: "어떤 n₀부터 성립하는 한계",
    body: `
      <p class="lede"><b>점근 표기</b>는 상수 배와 작은 입력을 무시하고 증가율을 나타냅니다.</p>
      <p>모든 n ≥ n₀에 대해 f(n) ≤ c·g(n)인 양의 상수 c와 n₀가 있으면 <b>f(n)은 O(g(n))</b>입니다(상한).</p>
      <p>모든 n ≥ n₀에 대해 f(n) ≥ c·g(n)인 양의 상수 c와 n₀가 있으면 <b>f(n)은 Ω(g(n))</b>입니다(하한).</p>
      <p>O(g(n))이면서 Ω(g(n))이면 <b>f(n)은 Θ(g(n))</b>입니다(좁은 한계).</p>
      <p>그림은 f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c}이 Θ(n²)임을 증명합니다. <b>상한:</b> c = ${M.BIG.hi}으로 잡습니다. ${M.BIG.hi}n² ≥ ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c}은 n² − ${M.BIG.b}n − ${M.BIG.c} ≥ 0과 같고, n = ${M.BIG_N0}부터 성립합니다(n = ${M.BIG_N0 - 1}에서 f는 ${M.bigF(M.BIG_N0 - 1)}이고 ${M.BIG.hi}n²은 ${M.BIG.hi * (M.BIG_N0 - 1) ** 2}뿐이지만, n = ${M.BIG_N0}에서 f는 ${M.bigF(M.BIG_N0)}이고 ${M.BIG.hi}n²은 ${M.BIG.hi * M.BIG_N0 ** 2}입니다). <b>하한:</b> c = ${M.BIG.lo}로 잡습니다. 모든 n ≥ 1에서 ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} ≥ ${M.BIG.lo}n²입니다.</p>
      <p>같은 단계로 d차 다항식은 모두 Θ(n<sup>d</sup>)임을 보일 수 있습니다. 정의에서 따라 나오는 규칙은 다음과 같습니다. 상수 배는 버립니다(5n²은 Θ(n²)). 합에서는 가장 빨리 커지는 항이 이깁니다(n² + n log n은 Θ(n²)). 로그의 밑은 중요하지 않습니다(log₂ n과 log₁₀ n은 상수 배 log₂ 10만큼만 다릅니다).</p>
      <p>빅오는 상한일 뿐입니다. n은 O(n²)이기도 하며, 참이지만 느슨합니다. 한계가 꼭 맞을 때는 Θ가 그렇게 말해 줍니다.</p>
    `,
    cam: cam([ST.bigo + 0.3, 0.2, 0], 27), lit: 'bHi', look: { p: 3 }, scene: 'bigo',
    fig: "3n²과 4n² 사이에 놓인 f(n)",
  },
  {
    kicker: '1.4', title: "최선, 최악, 평균의 경우", sub: "입력 크기는 같고, 입력은 다름",
    body: `
      <p class="lede">크기가 같은 입력도 비용이 다를 수 있습니다. <b>최악의 경우</b>는 크기 n인 모든 입력 중 단계 수가 가장 많은 경우, <b>최선의 경우</b>는 가장 적은 경우, <b>평균의 경우</b>는 가정한 입력 분포에서의 기댓값입니다.</p>
      ${pre(M.LINEAR)}
      <p>그림의 값 ${M.CASE_A.length}개에 대한 선형 탐색입니다. 첫 원소인 ${M.CASES[0].t}을(를) 찾으면 비교 ${M.CASES[0].cmp}번입니다(최선의 경우, Θ(1)). 마지막 원소인 ${M.CASES[1].t}을(를) 찾으면 ${M.CASES[1].cmp}번이고, 없는 ${M.CASES[2].t}을(를) 찾을 때도 ${M.CASES[2].cmp}번입니다(최악의 경우, Θ(n)).</p>
      <p>목표가 있고 n개의 위치에 있을 확률이 같다면 비교 횟수의 기댓값은 (1 + 2 + … + n)/n = (n + 1)/2이며, 여기서는 ${M.AVG_HIT}입니다. 평균의 경우는 Θ(n)으로, 최악의 절반일 뿐입니다.</p>
      <p>보통 보장으로 삼는 것은 최악의 경우입니다. 모든 입력의 상한이 되고, 어떤 입력이 들어올지 가정할 필요가 없으며, 많은 알고리즘에서는 흔한 경우이기도 합니다.</p>
    `,
    cam: cam([ST.cases - 0.4, -0.4, 0], 29), lit: 'csList', look: { p: 4 }, scene: 'cases',
    fig: "선형 탐색: 최선, 최악, 없는 경우",
  },
  {
    kicker: '1.5', title: "점화식", sub: "재귀 알고리즘의 비용",
    body: `
      <p class="lede">재귀 알고리즘의 실행 시간은 <b>점화식</b>으로 나타납니다. 더 작은 입력에 대한 T로 T(n)을 정의한 것입니다.</p>
      ${pre(M.MERGE)}
      <p>병합 정렬은 절반에 대해 재귀 호출을 두 번 하고 약 n단계로 병합하므로,</p>
      <p class="eq">T(n) = 2T(n/2) + n,   T(1) = 1</p>
      <p><b>재귀 트리</b>는 모든 호출을 입력 크기가 적힌 노드로 그립니다. 레벨 0은 ${M.REC_N}에 대한 호출 하나, 레벨 1은 ${M.REC_N / 2}에 대한 호출 둘이며, 레벨 ℓ에는 n/2<sup>ℓ</sup>에 대한 호출이 2<sup>ℓ</sup>개 있습니다. 따라서 모든 레벨의 작업량은 2<sup>ℓ</sup> · n/2<sup>ℓ</sup> = n이고, 절반으로 줄여 크기 1에 닿기까지 log₂ n개의 레벨이 필요하므로 레벨은 모두 log₂ n + 1개입니다.</p>
      <p>n = ${M.REC_N}에서는 ${M.REC_LEVELS}개 레벨 × ${M.REC_N} = ${M.REC_TOTAL}이며, 점화식으로 계산한 T(${M.REC_N})과 같습니다. 일반적으로 T(n) = n(log₂ n + 1)이고, 이는 <b>Θ(n log n)</b>입니다.</p>
      <p>트리에서 읽어 낸 추측은 <b>귀납법</b>(치환법)으로 증명할 수 있습니다. 더 작은 입력에서 그 한계가 성립한다고 가정하고, 점화식이 그 한계를 유지함을 보입니다.</p>
    `,
    cam: cam([ST.recur + 0.6, 0, 0], 33), lit: 'rcTree', look: { p: 5 }, scene: 'recur',
    fig: "병합 정렬의 재귀 트리, 레벨별로",
  },
  {
    kicker: '1.6', title: "마스터 정리", sub: 'T(n) = aT(n/b) + f(n)',
    body: `
      <p class="lede">많은 분할 정복 알고리즘은 문제를 크기 <b>n/b</b>인 부분 문제 <b>a</b>개로 나누고, 나누고 합치는 데 <b>Θ(n<sup>d</sup>)</b>의 작업을 합니다. <b>마스터 정리</b>는 재귀 트리에서 작업이 어디에 몰려 있는지 따져서 이 점화식을 풉니다.</p>
      <p>레벨 ℓ에는 크기 n/b<sup>ℓ</sup>인 부분 문제가 a<sup>ℓ</sup>개 있으므로 작업량은 a<sup>ℓ</sup>(n/b<sup>ℓ</sup>)<sup>d</sup> = n<sup>d</sup>(a/b<sup>d</sup>)<sup>ℓ</sup>입니다. 공비가 a/b<sup>d</sup>인 등비수열입니다.</p>
      <table class="data"><tr><th>경우</th><th>레벨별 작업량</th><th>T(n)</th></tr>
        <tr><td>a &lt; b<sup>d</sup></td><td>줄어듦: 루트가 좌우함</td><td>Θ(n<sup>d</sup>)</td></tr>
        <tr><td>a = b<sup>d</sup></td><td>모든 레벨이 같음</td><td>Θ(n<sup>d</sup> log n)</td></tr>
        <tr><td>a &gt; b<sup>d</sup></td><td>늘어남: 리프가 좌우함</td><td>Θ(n<sup>log_b a</sup>)</td></tr></table>
      <p>그림은 n = ${M.MASTER_N}일 때 레벨마다의 작업량을 그립니다. 점화식마다 각자의 눈금을 씁니다. ${R.map(r => `${r.src} does ${r.levels.join(', ')}`).join('; ')}.</p>
      <p>이진 탐색 T(n) = T(n/2) + 1은 a = 1 = 2⁰이므로 Θ(log n)입니다. 카라추바 곱셈 T(n) = 3T(n/2) + n은 3 &gt; 2이므로 Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>)입니다.</p>
      <p>이 정리는 크기가 같은 부분 문제를 전제로 합니다. T(n) = T(n − 1) + n(삽입 정렬의 최악의 경우)은 나눗셈이 아니라 뺄셈으로 줄어듭니다. 풀어 쓰면 n + (n − 1) + … + 1 = Θ(n²)입니다.</p>
    `,
    cam: cam([ST.master, 0.3, 0], 40), lit: 'msEven', look: { p: 6 }, scene: 'master',
    fig: "레벨별 작업량, 점화식 세 가지",
  },
  {
    kicker: '1.7', title: "상각 분석", sub: "연산열 전체의 평균 비용",
    body: `
      <p class="lede">어떤 연산은 대개 싸고 가끔 비쌉니다. <b>상각 분석</b>은 연산 n개로 이루어진 어떤 연산열이든 그 총비용의 한계를 구하고 n으로 나눕니다. 평균의 경우와 달리 입력에 대해 아무것도 가정하지 않으며, 연산열 전체에 대한 최악의 경우의 보장입니다.</p>
      ${pre(M.APPEND)}
      <p><b>동적 배열</b>(파이썬의 리스트, 자바의 ArrayList)은 원소를 고정된 크기의 블록에 담습니다. 블록이 가득 차면 append는 <b>두 배</b> 크기의 블록을 새로 할당하고 모든 원소를 복사합니다. 그 append 한 번의 비용은 Θ(n)입니다.</p>
      <p>그림은 용량 1에서 시작해 1부터 ${M.AM_N}까지 추가합니다. 크기 조정 때 복사한 원소는 ${M.AM.steps.filter(s => s.copy).map(s => s.copy).join(' + ')} = ${M.AM.copies}개이고, 쓰기 ${M.AM_N}번을 더하면 총비용은 ${M.AM.cost}, append당 약 ${(M.AM.cost / M.AM_N).toFixed(1)}입니다.</p>
      <p><b>총합법:</b> n번 추가하는 동안 복사는 2ᵏ &lt; n인 1 + 2 + 4 + … + 2ᵏ이고, 합은 2n보다 작습니다. 쓰기 n번을 더하면 총합은 3n 미만이므로, 각 append는 <b>상각 O(1)</b>입니다.</p>
      <p>두 배 대신 일정한 양만큼(예를 들어 한 번에 10칸) 늘리면 n번 추가하는 동안 약 n²/20개를 복사하므로 상각 Θ(n)입니다. 두 배로 늘리는 것이 상수로 만들어 줍니다.</p>
    `,
    cam: cam([ST.amort + 0.9, -2.4, 0], 44), lit: 'amArr', look: { p: 7 }, scene: 'amort',
    fig: "가득 차면 두 배가 되는 동적 배열",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cLin: { text: "선형 탐색은 목표를 찾을 때까지 앞에서부터 원소를 하나씩 확인합니다. 비교는 최대 n번입니다.", facts: () => [["비교 횟수: " + M.COVER_T, M.COVER_LIN.cmp], ["최악의 경우", `${M.COVER_A.length}`]] },
  cBin: { text: "이진 탐색에는 정렬된 목록이 필요합니다. 가운데와 비교할 때마다 남은 부분의 절반이 제외됩니다(어둡게 표시).", facts: () => [["비교 횟수: " + M.COVER_T, M.COVER_BIN.cmp], ["확인한 가운데 원소", M.COVER_BIN.mids.join(', ')], ["최악의 경우", M.worstBinary(M.COVER_A.length)]] },
  ctList: { text: "목록: i(빨강)는 쌍의 첫 원소, j(파랑)는 그 뒤의 모든 원소를 고릅니다.", facts: nowFacts('count') },
  ctPairs: { text: "센 쌍마다 타일 하나입니다. 행 i에는 j > i인 쌍 (i, j)가 있으며, n × n의 절반인 삼각형이 됩니다.", facts: () => [['n', M.PAIRS_N], ['pairs', M.PAIRS_COUNT], ['n²/2', M.PAIRS_N ** 2 / 2]] },
  gBoard: { text: "다섯 가지 증가율에 대한 입력 크기별 단계 수입니다. 상수 배는 곡선을 위아래로 옮길 뿐, n이 클 때 어느 것이 이기는지는 바꾸지 못합니다.", facts: s => { const n = M.growthN(s); return M.GROWTH.map(G => [G.name, (+G.f(n).toFixed(1)).toLocaleString('en-US')]); } },
  gN: { text: "현재 입력 크기와 그때 각 함수의 값.", facts: s => [['n', M.growthN(s).toFixed(1)]] },
  bF: { text: `f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c}: Θ(n²).`, facts: s => { const n = M.bigN(s); return [['n', n.toFixed(1)], ['f(n)', M.bigF(n).toFixed(0)]]; } },
  bHi: { text: `c = ${M.BIG.hi}, g(n) = n²일 때의 c·g(n)입니다. n₀ = ${M.BIG_N0}부터 f 위에 머무르며, 이것이 O(n²)이 요구하는 조건입니다.`, facts: () => [[`f(${M.BIG_N0 - 1})`, M.bigF(M.BIG_N0 - 1)], [`${M.BIG.hi}·${M.BIG_N0 - 1}²`, M.BIG.hi * (M.BIG_N0 - 1) ** 2], [`f(${M.BIG_N0})`, M.bigF(M.BIG_N0)], [`${M.BIG.hi}·${M.BIG_N0}²`, M.BIG.hi * M.BIG_N0 ** 2]] },
  bLo: { text: `c = ${M.BIG.lo}일 때의 c·g(n)은 모든 n ≥ 1에서 f 아래에 있으므로 f는 Ω(n²)입니다. 둘을 합치면 Θ(n²)입니다.`, facts: () => [['c', M.BIG.lo], ['n₀', 1]] },
  bN0: { text: "n₀: 한계는 여기서부터만 성립하면 됩니다. 작은 입력은 세지 않습니다.", facts: () => [['n₀', M.BIG_N0]] },
  csList: { text: "값 여섯 개에 대한 선형 탐색입니다. 비교 횟수는 n만이 아니라 목표가 어디 있는지에 달려 있습니다.", facts: nowFacts('cases') },
  csT: { text: "목표 셋: 첫 원소(최선의 경우), 마지막 원소, 그리고 없는 값(둘 다 최악의 경우).", facts: () => M.CASES.map(c => [`${c.t}`, c.cmp > 1 ? `${c.cmp} comparisons` : "비교 1회"]) },
  rcTree: { text: "n = 8에 대한 병합 정렬의 모든 호출과 그 입력 크기입니다. 각 레벨의 작업량은 모두 n이고, 레벨은 log₂ n + 1개입니다.", facts: () => [['levels', M.REC_LEVELS], ["레벨별 작업량", M.REC_N], ['total', M.REC_TOTAL]] },
  msLeaf: { text: `${R[0].src}: 각 레벨은 위 레벨의 두 배만큼 일하므로, 리프의 ${MAX(R[0])}이(가) 나머지를 압도합니다.`, facts: () => [["레벨별", R[0].levels.join(', ')], ['total', R[0].total], ['solution', R[0].ans]] },
  msEven: { text: `${R[1].src}: 모든 레벨이 log n + 1개 레벨에 걸쳐 같은 작업량 n을 합니다.`, facts: () => [["레벨별", R[1].levels.join(', ')], ['total', R[1].total], ['solution', R[1].ans]] },
  msRoot: { text: `${R[2].src}: 각 레벨은 위 레벨의 절반만큼 일하므로, 루트의 n²이 좌우합니다.`, facts: () => [["레벨별", R[2].levels.join(', ')], ['total', R[2].total], ['solution', R[2].ans]] },
  amArr: { text: "동적 배열: 가득 차면 두 배로 늘리고 복사합니다. 드물게 비싼 append는 많은 싼 append가 대신 치릅니다.", facts: nowFacts('amort') },
};
function MAX(r) { return Math.max(...r.levels); }
