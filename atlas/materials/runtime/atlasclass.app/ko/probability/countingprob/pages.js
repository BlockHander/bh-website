// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const n0 = x => x.toLocaleString('en-US');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const H = M.HALF, P = M.PERM, S = M.STARS;

export const PAGES = [
  {
    kicker: "1장", title: "표본공간과 경우의 수", sub: "경우의 수 세기로 보는 확률",
    body: `
      <p class="lede">방 안에 몇 명이 있어야 그중 두 사람의 생일이 같을 가능성이 그렇지 않을 가능성보다 커질까요? 나눠 가질 날이 365일이나 있는데도 답은 겨우 ${H}명입니다.</p>
      <p>그림의 곡선은 방의 크기 1부터 ${M.BDAY.max}까지 모두에 대해 정확히 계산한 그 확률입니다. 곡선은 <i>n</i> = ${H}(${f(M.pMatch(H), 4)})에서 1/2를 넘고, <i>n</i> = ${M.N99}에서 0.99를 넘습니다. 고리는 한 해이고, 공들은 각자의 생일에 놓인 ${H}명이 있는 방입니다.</p>
      <p>직관이 틀리는 이유는 문제가 어느 한 사람에 관한 것이 아니기 때문입니다. ${H}명이면 ${M.PAIRS(H)}쌍이 생기고, 각 쌍이 일치할 기회입니다.</p>
      <p>이 챕터는 확률을 밑바닥부터 쌓아 갑니다. <b>표본공간</b>과 세 가지 공리에서 시작합니다. 결과가 모두 같은 확률로 일어나면 확률은 경우의 수 세기가 되므로, 나머지는 잘 세는 방법을 다룹니다. 곱의 법칙, 순열과 조합, 포함-배제의 원리, 별과 막대입니다.</p>
      <p>이 과목은 미적분 1년을 배운 수학, 통계학, 공학, 컴퓨터 과학, 경제학 전공 학생들이 듣는 대학 첫 확률 강의의 핵심입니다.</p>
    `,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: -6, el: 5, dist: 46 }, lit: 'room', look: {}, scene: 'birthday',
    fig: "두 사람, 하나의 생일",
  },
  {
    kicker: '1.1', title: "표본공간과 공리", sub: "세 가지 규칙으로 보는 확률",
    body: `
      <p class="lede">실험의 <b>표본공간</b> S는 가능한 모든 결과의 집합입니다. <b>사건</b>은 S의 부분집합입니다. 확률함수 P는 각 사건에 하나의 수를 대응시킵니다.</p>
      <p>동전을 세 번 던집니다. S에는 HHH부터 TTT까지 2 × 2 × 2 = 8개의 결과가 있습니다. 사건 A “앞면이 적어도 두 번”은 부분집합 {HHH, HHT, HTH, THH}입니다. 사건 B “첫 번째가 앞면”은 {HHH, HHT, HTH, HTT}입니다.</p>
      <p>사건은 집합이므로 집합의 언어가 곧 사건의 언어입니다. A ∪ B(“A 또는 B”)는 적어도 하나가 일어나면 일어나고, A ∩ B(“A 그리고 B”)는 둘 다 일어나면 일어나며, A<sup>c</sup>는 A가 일어나지 않으면 일어납니다.</p>
      <p><b>공리.</b> 1933년 안드레이 콜모고로프는 확률의 모든 것이 세 가지 규칙에서 나온다는 것을 보였습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&1.\ \ P(A) \ge 0 \text{ for every event } A \\ &2.\ \ P(S) = 1 \\ &3.\ \ P(A_1 \cup A_2 \cup \cdots) = P(A_1) + P(A_2) + \cdots \\ &\qquad \text{if } A_1, A_2, \ldots \text{ are disjoint}\end{aligned}`)}</div>
      <p>나머지는 모두 여기서 따라 나옵니다. A와 A<sup>c</sup>는 서로 배반이고 S를 채우므로 P(A<sup>c</sup>) = 1 − P(A)입니다. A ⊆ B이면 P(A) ≤ P(B)입니다. A ∪ B를 서로 배반인 조각으로 나누면 <b>덧셈 법칙</b>이 나옵니다.</p>
      <div class="eq">${tex(String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B) = \tfrac{${M.NA}}{8} + \tfrac{${M.NB}}{8} - \tfrac{${M.NAB}}{8} = \tfrac{${M.NAorB}}{8}`)}</div>
      <p>겹치는 부분 HHH, HHT, HTH는 P(A)에서 한 번, P(B)에서 또 한 번 세어지므로 한 번 빼 줍니다. 그림에서는 여덟 가지 결과가 각자의 영역에 놓이며, 그중 ${M.NAorB}개가 A 또는 B에 속합니다.</p>
    `,
    cam: { target: [ST.coins + 0.2, 3.3, 0], az: 0, el: 3, dist: 37 }, lit: 'eventA', look: {}, scene: 'coins',
    fig: "여덟 가지 결과",
  },
  {
    kicker: '1.2', title: "단순 정의와 곱의 법칙", sub: "모든 결과가 같은 확률일 때",
    body: `
      <p class="lede">S가 유한하고 모든 결과가 같은 확률로 일어나면, 사건의 확률은 그 사건에 속하는 결과의 비율입니다.</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{|A|}{|S|} = \frac{\text{outcomes in } A}{\text{outcomes in } S}`)}</div>
      <p>이것이 <b>단순 정의</b>입니다. 확률은 이렇게 시작되었습니다. 1654년 블레즈 파스칼과 피에르 드 페르마는 같은 확률의 결과를 세어 도박사들의 문제를 풀었습니다. 이 정의에는 대칭성이 필요하므로, 치우친 동전이나 “내일 비가 올까”처럼 결과가 같은 확률이 아닌 경우에는 쓸 수 없습니다.</p>
      <p><b>곱의 법칙.</b> 실험이 여러 단계로 이루어지고, 1단계에 <i>n</i><sub>1</sub>개의 결과가 있고, 그 각각에 대해 2단계에 <i>n</i><sub>2</sub>개가 있는 식이면, 전체 실험에는 <i>n</i><sub>1</sub><i>n</i><sub>2</sub>⋯개의 결과가 있습니다.</p>
      <p>셔츠 ${M.OUTFIT.stages[0]}벌, 바지 ${M.OUTFIT.stages[1]}벌, 신발 ${M.OUTFIT.stages[2]}켤레에서 옷차림을 고르는 것은 잎이 ${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES}개인 나무이고, 잎 하나가 옷차림 하나입니다. 뿌리에서 시작하는 각 경로가 하나의 옷차림이며, 빨간 선은 모든 경로를 차례로 지납니다.</p>
      <p>단계들이 독립일 필요는 없습니다. 각 단계의 선택지의 <i>수</i>만 앞 단계의 선택에 따라 달라지지 않으면 됩니다. 1.1의 동전 세 번 던지기는 잎이 2 × 2 × 2 = 8개인 나무입니다.</p>
      <p><b>복원추출.</b> <i>n</i>개의 물건에서 <i>k</i>번 복원추출하며 순서를 구별하면 <i>n</i><sup><i>k</i></sup>개의 결과가 나옵니다. 4자리 PIN은 10<sup>4</sup> = ${n0(1e4)}가지이므로, 한 번 찍어서 맞힐 확률은 1/${n0(1e4)}입니다.</p>
    `,
    cam: { target: [ST.tree - 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'path', look: {}, scene: 'tree',
    fig: "스물네 벌의 옷차림",
  },
  {
    kicker: '1.3', title: "순열과 조합", sub: "순서가 중요하거나, 중요하지 않거나",
    body: `
      <p class="lede">서로 다른 <i>n</i>개에서 <i>k</i>개를 <b>비복원</b>으로 고르면, 순서를 구별한 나열은 <i>n</i>(<i>n</i> − 1)⋯(<i>n</i> − <i>k</i> + 1)개이고, 순서를 구별하지 않은 집합은 C(<i>n</i>, <i>k</i>)개입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\binom{n}{k} &= \frac{n(n-1)\cdots(n-k+1)}{k!} \\ &= \frac{n!}{k!\,(n-k)!}\end{aligned}`)}</div>
      <p><i>k</i>개로 이루어진 집합은 어느 것이든 <i>k</i>!가지 방법으로 순서를 매길 수 있으므로, 순서를 구별한 수를 <i>k</i>!로 나누면 각 집합이 한 번씩 세어집니다. ${P.n}명 중에서 회장, 부회장, 회계를 뽑는 방법은 ${P.n} × ${P.n - 1} × ${P.n - 2} = ${M.P_NK}가지이고, 순서가 중요하지 않은 ${P.k}명의 위원회를 뽑는 방법은 ${M.P_NK}/${P.k}! = ${M.C_NK}가지입니다.</p>
      ${tbl(['', "순서가 중요함", "순서가 중요하지 않음"], [["복원", "<i>n</i><sup><i>k</i></sup>", 'C(<i>n</i> + <i>k</i> − 1, <i>k</i>) (1.6)'], ["비복원", "<i>n</i>!/(<i>n</i> − <i>k</i>)!", 'C(<i>n</i>, <i>k</i>)']])}
      <p><b>파스칼의 삼각형.</b> <i>n</i>번째 행에는 C(<i>n</i>, 0)부터 C(<i>n</i>, <i>n</i>)까지가 있고, 각 수는 위의 두 수를 더한 값입니다. <b>이야기 증명</b>이 그 이유를 말해 줍니다. 8명 중 <i>k</i>명을 뽑을 때, 8번 사람이 뽑히거나(나머지 7명 중 <i>k</i> − 1명을 더 뽑음) 뽑히지 않습니다(7명 중 <i>k</i>명을 모두 뽑음). 따라서 C(8, <i>k</i>) = C(7, <i>k</i> − 1) + C(7, <i>k</i>)입니다. 8번째 행의 합은 8명의 부분집합 개수인 2<sup>8</sup> = ${2 ** 8}입니다.</p>
      <p><b>예: 풀하우스.</b> 포커 패는 52장 중 5장이며, C(52, 5) = ${n0(M.HANDS)}가지 패가 모두 같은 확률입니다. 풀하우스는 한 숫자 세 장과 다른 숫자 두 장입니다. 세 장의 숫자를 고르고(13), 그 숫자의 4가지 무늬 중 세 장을 고르고(C(4, 3) = 4), 한 쌍의 숫자를 고르고(12가지 남음), 그 두 무늬를 고릅니다(C(4, 2) = 6).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{full house}) &= \frac{13 \cdot 4 \cdot 12 \cdot 6}{${n0(M.HANDS).replace(/,/g, '{,}')}} \\ &= \frac{${n0(M.FULL).replace(/,/g, '{,}')}}{${n0(M.HANDS).replace(/,/g, '{,}')}} \approx ${f(M.P_FULL, 5)}\end{aligned}`)}</div>
    `,
    cam: { target: [ST.pascal + 0.4, 3.9, 0], az: 0, el: 3, dist: 33 }, lit: 'pascalRule', look: {}, scene: 'pascal',
    fig: "파스칼의 삼각형",
  },
  {
    kicker: '1.4', title: "생일 문제", sub: "여사건과 곱",
    body: `
      <p class="lede">방에 <i>n</i>명이 있을 때 적어도 두 명의 생일이 같을 확률은 얼마일까요? 365일이 모두 같은 확률의 생일이라고 하고 2월 29일은 무시합니다.</p>
      <p>“적어도 한 쌍이 일치”에는 경우가 많습니다. 그 여사건 “모두 다름”은 경우가 하나뿐이므로 그것을 셉니다. 첫 번째 사람은 365일 중 아무 날이나 될 수 있고, 두 번째 사람은 나머지 364일 중 하나, 이런 식으로 이어집니다(곱의 법칙).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{no match}) \\ &\quad = \frac{365 \cdot 364 \cdots (365 - n + 1)}{365^n}\end{aligned}`)}</div>
      <p>따라서 P(적어도 한 쌍 일치) = 1 − P(일치 없음)입니다. <i>n</i> = ${H}이면 ${f(M.pMatch(H), 4)}로 1/2를 조금 넘습니다. <i>n</i> = 30이면 ${f(M.pMatch(30), 3)}이고, <i>n</i> = 50이면 ${f(M.pMatch(50), 3)}입니다. 366명이면 비둘기집 원리에 따라 일치가 확실합니다.</p>
      ${tbl(["<i>n</i>", 10, 20, H, 30, 40, 50, M.N99], [['P(match)', ...[10, 20, H, 30, 40, 50, M.N99].map(n => f(M.pMatch(n), 3))]])}
      <p><b>왜 이렇게 적을까?</b> 중요한 것은 쌍의 수이고, C(<i>n</i>, 2)는 <i>n</i><sup>2</sup>처럼 늘어납니다. ${H}명이면 C(${H}, 2) = ${M.PAIRS(H)}쌍이 되고, 각 쌍이 일치할 확률은 1/365입니다.</p>
      <p><b>시뮬레이션으로 확인.</b> ${H}명이 있는 방을 무작위로 ${n0(M.SIMB.rooms)}개 만들었더니 ${M.SIM_HITS}개에서 생일이 같았습니다. 비율은 ${f(M.SIM_HITS / M.SIMB.rooms, 3)}로 정확한 값 ${f(M.pMatch(H), 3)}에 가깝습니다.</p>
      <p>실제 생일은 완전히 균등하지는 않습니다(한 해 중 어떤 때는 출생이 더 많습니다). 그럴수록 일치는 더 쉽게 일어납니다. 균등분포가 일치 확률을 가장 작게 만듭니다.</p>
    `,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: 0, el: 3, dist: 45 }, lit: 'half', look: {}, scene: 'birthday',
    fig: "23명이면 반반을 넘는다",
  },
  {
    kicker: '1.5', title: "포함-배제의 원리와 일치 문제", sub: "더하고, 겹침을 빼고, 다시 더하기",
    body: `
      <p class="lede">두 사건에 대해 P(A ∪ B) = P(A) + P(B) − P(A ∩ B)입니다. <i>n</i>개의 사건에서는 <b>포함-배제의 원리</b>가 더하기와 빼기를 번갈아 합니다. 하나씩을 더하고, 쌍을 빼고, 세 개씩을 더하는 식입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P\Big(\bigcup_{i=1}^n A_i\Big) &= \sum_i P(A_i) - \sum_{i<j} P(A_i \cap A_j) \\ &\quad + \sum_{i<j<k} P(A_i \cap A_j \cap A_k) - \cdots\end{aligned}`)}</div>
      <p><b>일치 문제</b>(피에르 드 몽모르, 1708). 편지 <i>n</i>장을 주소가 적힌 봉투 <i>n</i>개에 무작위로 넣습니다. 적어도 한 장이 자기 봉투에 들어갈 확률은 얼마일까요?</p>
      <p>A<sub><i>i</i></sub>를 “편지 <i>i</i>가 봉투 <i>i</i>에 들어감”이라고 합시다. P(A<sub><i>i</i></sub>) = 1/<i>n</i>입니다. 특정한 편지 <i>k</i>장이 모두 일치할 확률은 (<i>n</i> − <i>k</i>)!/<i>n</i>!이고 그 편지를 고르는 방법이 C(<i>n</i>, <i>k</i>)가지이므로, <i>k</i>번째 합은 C(<i>n</i>, <i>k</i>)(<i>n</i> − <i>k</i>)!/<i>n</i>! = 1/<i>k</i>!입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{at least one match}) \\ &\quad = 1 - \frac{1}{2!} + \frac{1}{3!} - \cdots + \frac{(-1)^{n+1}}{n!} \\ &\quad \longrightarrow 1 - \frac{1}{e} \approx ${f(M.LIMIT, 4)}\end{aligned}`)}</div>
      <p>이 급수는 1 − <i>e</i><sup>−1</sup>의 테일러 급수입니다. 빠르게 수렴해서 <i>n</i> = 7이면 이미 극한과 소수점 아래 4자리까지 같으므로, 편지가 7장이든 7백만 장이든 확률은 약 ${f(100 * M.LIMIT, 0)}%입니다.</p>
      <p>편지가 ${M.MATCH.n}장이면 확률은 ${f(M.pAnyMatch(M.MATCH.n), 4)}입니다. ${M.MATCH.n}! = 720가지 순서 중 ${n0(M.DERANGE(M.MATCH.n))}가지에서 일치가 없습니다. 그림에서는 섞기 ${M.MATCH.perms}번 중 ${M.anySoFar(M.MATCH.perms - 1)}번에서 적어도 하나가 일치했습니다.</p>
    `,
    cam: { target: [ST.match - 0.5, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'limit', look: {}, scene: 'match',
    fig: "봉투 속의 편지",
  },
  {
    kicker: '1.6', title: "별과 막대", sub: "순서를 구별하지 않는 복원추출",
    body: `
      <p class="lede">똑같은 공 <i>k</i>개를 서로 구별되는 상자 <i>n</i>개에 넣는 방법은 몇 가지일까요? 답은 추출 표의 네 번째 항목 C(<i>n</i> + <i>k</i> − 1, <i>k</i>)입니다.</p>
      <p><b>코드.</b> 각 방법을 별(공) ${S.k}개와 막대(상자 ${S.n}개 사이의 칸막이) ${S.n - 1}개의 한 줄로 씁니다. ★★|★★★||★★는 2, 3, 0, 2를 뜻합니다. 별 ${S.k}개와 막대 ${S.n - 1}개로 된 줄은 하나하나가 정확히 하나의 방법이므로 줄을 세면 됩니다. 어느 ${S.n - 1}곳에 막대를 둘지, ${S.n + S.k - 1}곳 중에서 고르는 것입니다.</p>
      <div class="eq">${tex(String.raw`\binom{n + k - 1}{n - 1} = \binom{${S.n + S.k - 1}}{${S.n - 1}} = ${M.WAYS}`)}</div>
      <p>모든 상자에 공이 적어도 하나씩 있어야 하면, 먼저 각 상자에 하나씩 넣고 나머지 ${S.k - S.n}개를 자유롭게 놓습니다. C(${S.k - S.n} + ${S.n - 1}, ${S.n - 1}) = C(${S.k - 1}, ${S.n - 1}) = ${M.WAYS_POS}가지입니다.</p>
      <p><b>확률에 대한 경고.</b> 공을 무작위로 던져 넣는다면 이 ${M.WAYS}가지는 같은 확률이 <i>아닙니다</i>. ${S.k}개가 모두 상자 1에 들어가는 방법은 하나이지만, 2, 2, 2, 1은 공을 구별하면 7!/(2! 2! 2! 1!) = ${M.fact(7) / 8}가지로 일어날 수 있습니다. 단순 정의는 같은 확률의 결과가 필요하므로 공에 이름을 붙여 세어야 합니다. 이 방식으로 세어지는 구별되지 않는 입자를 물리학자들은 보손이라고 합니다(보스-아인슈타인 통계).</p>
      <p>별과 막대는 음이 아닌 정수 해의 개수도 셉니다. 모든 <i>x</i><sub><i>i</i></sub> ≥ 0인 <i>x</i><sub>1</sub> + ⋯ + <i>x</i><sub>${S.n}</sub> = ${S.k}의 해는 ${M.WAYS}개입니다.</p>
    `,
    cam: { target: [ST.stars, 0.9, 0], az: 0, el: 3, dist: 35 }, lit: 'code', look: {}, scene: 'stars',
    fig: "공 일곱 개, 상자 네 개",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // coins
  outcomes: { text: "공정한 동전 세 번 던지기: 8가지 결과, 각각 확률 1/8. 검은색은 앞면, 흰색은 뒷면.", facts: () => [['outcomes', '8'], ['each', f(1 / 8, 3)]] },
  eventA: { text: "A, 앞면이 적어도 두 번: 색칠한 행과 빨간 원판. P(A) = 4/8.", facts: () => [['|A|', `${M.NA}`], ['P(A)', f(M.NA / 8, 3)], ['P(A ∪ B)', f(M.NAorB / 8, 3)]] },
  eventB: { text: "B, 첫 번째가 앞면: 파란 원판. A와는 HHH, HHT, HTH에서 겹칩니다.", facts: () => [['|B|', `${M.NB}`], ["|A ∩ B|", `${M.NAB}`], ['P(A ∩ B)', f(M.NAB / 8, 3)]] },
  toss: { text: "동전 세 개를 한 번 던지면 8가지 결과 중 하나가 무작위로 나옵니다. 많이 던지면 절반이 A에 들어갑니다.", facts: s => { const k = M.tossIdx(M.clk(s, 'coins')); return [['toss', `${k + 1}`], ['outcome', M.word(M.OUT[M.TOSSES[k]])], ["지금까지 A에 속한 횟수", `${M.hitsA(k)} of ${k + 1}`]]; } },
  // tree
  branches: { text: "각 단계가 경로의 수를 곱합니다: 3, 그다음 12, 그다음 24.", facts: () => [['shirts', '3'], ["× 바지", '4'], ["× 신발", '2'], ['outfits', `${M.LEAVES}`]] },
  path: { text: "옷차림 하나는 뿌리에서 잎까지의 경로 하나입니다.", facts: s => { const j = M.leafIdx(M.clk(s, 'tree')), [a, b, c] = M.pathOf(j); return [['outfit', `${j + 1} of ${M.LEAVES}`], ['shirt', `${a + 1}`], ['pants', `${b + 1}`], ['shoes', `${c + 1}`]]; } },
  // pascal
  triangle: { text: "파스칼의 삼각형 n번째 행은 n개에서 k개를 고르는 방법의 수 C(n, k)를 나열합니다.", facts: () => [["보이는 행", "0에서 8까지"], ['C(7, 3)', `${M.choose(7, 3)}`]] },
  row8: { text: "8번째 행: 8명에서 0, 1, …, 8명을 고르는 방법의 수. 모두 합하면 모든 부분집합을 셉니다.", facts: () => [...[0, 1, 2, 3, 4].map(k => [`C(8, ${k})`, `${M.choose(8, k)}`]), ['sum', `${2 ** 8}`]] },
  pascalRule: { text: "각 항은 위의 두 항의 합입니다. 8번 사람은 뽑힌 집단에 들어가거나 들어가지 않습니다.", facts: s => { const k = M.pascalK(M.clk(s, 'pascal')); return [[`C(8, ${k})`, `${M.choose(8, k)}`], [`C(7, ${k - 1})`, `${M.choose(7, k - 1)}`], [`C(7, ${k})`, `${M.choose(7, k)}`]]; } },
  // birthday
  curve: { text: "n명 중 적어도 두 명의 생일이 같을 확률, n은 1부터 60까지.", facts: s => { const n = M.bdayN(M.clk(s, 'birthday')); return [['n', `${n}`], ['P(match)', f(M.pMatch(n), 4)], ['pairs', `${M.PAIRS(n)}`]]; } },
  half: { text: `n = ${H}에서 확률이 처음으로 1/2를 넘습니다.`, facts: () => [[`P(match), n = ${H - 1}`, f(M.pMatch(H - 1), 4)], [`P(match), n = ${H}`, f(M.pMatch(H), 4)]] },
  year: { text: "365일로 이루어진 한 해의 고리, 각 달의 시작에 눈금 표시.", facts: () => [['days', '365'], ['P(a given day)', f(1 / 365, 5)]] },
  room: { text: `무작위로 뽑은 ${H}명이 각자의 생일에 놓인 방.`, facts: s => { const k = M.roomN(M.clk(s, 'birthday')); return [["지금까지의 사람 수", `${k}`], ['pairs', `${M.PAIRS(k)}`]]; } },
  shared: { text: "같은 날 태어난 두 사람. 이 방에서는 서로 다른 이틀에 그런 일이 있었습니다.", facts: () => [["생일이 같은 날", `${new Set(M.SHARED).size}`]] },
  // match
  pn: { text: "편지 n장일 때 적어도 하나가 일치할 확률, 포함-배제의 원리로 구함.", facts: () => [1, 2, 3, 4, 5, 6].map(n => [`n = ${n}`, f(M.pAnyMatch(n), 4)]) },
  limit: { text: "n이 커질수록 확률은 1 − 1/e에 가까워집니다.", facts: () => [["1 − 1/e", f(M.LIMIT, 6)], ["n = 7", f(M.pAnyMatch(7), 6)]] },
  envelopes: { text: "1부터 6까지 주소가 적힌 봉투 여섯 개.", facts: () => [['orders', '720'], ["일치 없음", `${M.DERANGE(6)}`]] },
  letters: { text: "편지 여섯 장을 봉투에 섞어 넣음. 자기 봉투에 들어간 편지는 빨갛게 변합니다.", facts: s => { const k = M.permIdx(M.clk(s, 'match')); return [['shuffle', `${k + 1}`], ['matches', `${M.matchesOf(M.PERMS[k])}`], ["지금까지 적어도 하나", `${M.anySoFar(k)} of ${k + 1}`]]; } },
  // stars
  boxes: { text: "서로 구별되는 상자 네 개.", facts: () => [['boxes', `${S.n}`]] },
  balls: { text: "구별되지 않는 공 일곱 개: 각 상자의 개수만 중요합니다.", facts: s => { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return w.map((c, i) => [`box ${i + 1}`, `${c}`]); } },
  code: { text: "각 방법은 별 7개와 막대 3개의 한 줄입니다. 10곳 중 막대가 놓일 3곳을 고르면 방법이 정해집니다.", facts: () => [['places', `${S.n + S.k - 1}`], ['C(10, 3)', `${M.WAYS}`], ["빈 상자 없음", `${M.WAYS_POS}`]] },
};
