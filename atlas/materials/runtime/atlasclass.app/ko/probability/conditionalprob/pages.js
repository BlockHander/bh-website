// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WX, T = M.TEST, R = M.RUIN;
const MG = M.GAMES.length;

export const PAGES = [
  {
    kicker: "2장", title: "조건부확률", sub: "새로 알게 된 정보로 갱신하기",
    body: `
      <p class="lede">세 개의 문 중 하나 뒤에는 자동차가, 나머지 두 개 뒤에는 염소가 있습니다. 당신이 문 하나를 고릅니다. 자동차가 어디 있는지 아는 진행자가 다른 문을 열어 염소를 보여 줍니다. 선택을 바꿔야 할까요?</p>
      <p>대부분의 사람은 상관없다고 말합니다. 문이 두 개 남았으니 50–50일 것이라는 거죠. 1990년 마릴린 보스 사반트가 잡지 칼럼에서 바꾸면 2/3의 확률로 이긴다고 답하자, 수천 명의 독자가 그 답이 틀렸다고 편지를 보냈습니다. 그녀가 옳았습니다.</p>
      <p>그림은 이 게임을 계속 되풀이합니다. 그대로 있으면 처음에 고른 문이 맞았을 때만 이기고, 그럴 확률은 1/3입니다. 이 ${MG}번의 게임에서 그대로 있으면 ${M.winsSoFar(MG - 1, 'stayWins')}번, 바꾸면 ${M.winsSoFar(MG - 1, 'switchWins')}번 이겼습니다.</p>
      <p>진행자의 선택에는 정보가 담겨 있고, 정보가 확률을 바꾸는 방식이 바로 <b>조건부확률</b>입니다. 이 챕터에서는 조건부확률을 정의한 다음, 두 가지 강력한 도구인 <b>전확률 법칙</b>과 <b>베이즈 정리</b>를 만들고, 이를 검사 결과, 독립의 의미, 도박사가 파산할 확률에 적용합니다.</p>
    `,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: -6, el: 5, dist: 39 }, lit: 'tally', look: {}, scene: 'monty',
    fig: "그대로 둘까, 바꿀까?",
  },
  {
    kicker: '2.1', title: "정의", sub: "B가 주어졌을 때 A의 확률",
    body: `
      <p class="lede">P(B) > 0일 때, B가 주어졌을 때 A의 <b>조건부확률</b>은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`)}</div>
      <p>B가 일어났음을 알면 B 밖의 모든 결과는 제외됩니다. A에서 남는 부분은 A ∩ B이고, P(B)로 나누면 B 안의 확률들의 합이 다시 1이 됩니다. P(· | B)는 그 자체로 하나의 확률함수이며, 세 가지 공리를 모두 만족합니다.</p>
      <p><b>두 자녀.</b> 한 가족에 자녀가 둘 있고, 각각 확률 1/2로 딸 또는 아들이며 서로 독립입니다. (첫째, 둘째)의 네 가지 결과 BB, BG, GB, GG는 같은 확률로 일어납니다.</p>
      <p><i>적어도 한 명</i>이 딸이라는 조건에서는 세 가지 결과(BG, GB, GG)가 남고,</p>
      <div class="eq">${tex(String.raw`P(\text{both girls} \mid \text{at least one girl}) = \frac{1/4}{3/4} = \frac{1}{3}`)}</div>
      <p><i>첫째</i>가 딸이라는 조건에서는 GB와 GG만 남아 답이 1/2입니다. 두 소식은 비슷하게 들리지만 서로 다른 사건을 조건으로 합니다. 그림은 가족을 무작위로 뽑아 두 비율을 모두 보여 주며, 이들은 각각 1/3과 1/2 근처로 수렴합니다.</p>
      <p><b>곱셈 법칙.</b> 정의를 바꿔 쓰면 P(A ∩ B) = P(B) P(A | B)입니다. 사건이 더 많을 때는 P(A<sub>1</sub> ∩ A<sub>2</sub> ∩ A<sub>3</sub>) = P(A<sub>1</sub>) P(A<sub>2</sub> | A<sub>1</sub>) P(A<sub>3</sub> | A<sub>1</sub> ∩ A<sub>2</sub>)입니다. 카드 한 벌에서 에이스 두 장을 뽑을 확률은 (4/52)(3/51) = 1/221입니다.</p>
    `,
    cam: { target: [ST.kids, 3.0, 0], az: 0, el: 3, dist: 31 }, lit: 'gg', look: {}, scene: 'kids',
    fig: "무엇이 주어졌을까?",
  },
  {
    kicker: '2.2', title: "전확률 법칙", sub: "문제를 경우별로 나누기",
    body: `
      <p class="lede">B<sub>1</sub>, …, B<sub><i>n</i></sub>이 S의 분할(서로 배반이고 반드시 하나는 일어남)이면, 어떤 확률이든 경우별로 구할 수 있습니다.</p>
      <div class="eq">${tex(String.raw`P(A) = \sum_{i=1}^n P(A \mid B_i)\, P(B_i)`)}</div>
      <p>각 항은 P(A ∩ B<sub><i>i</i></sub>), 즉 <i>i</i>번째 경우에 속하는 A의 부분이며, 경우들은 서로 겹치지 않습니다.</p>
      <p><b>예.</b> 어느 통근자의 아침 날씨는 맑음, 비, 눈이며 확률은 각각 ${W.p.join(', ')}입니다. 어느 날씨에서든 그녀가 지각할 확률은 ${W.late.join(', ')}입니다.</p>
      ${tbl(['weather', ...W.names], [['P(weather)', ...W.p], ['P(late | weather)', ...W.late], ['P(late ∩ weather)', ...M.JOINT.map(j => f(j, 3))]])}
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{late}) &= ${W.p.map((p, i) => `(${p})(${W.late[i]})`).join(' + ')} \\ &= ${M.JOINT.map(j => f(j, 3)).join(' + ')} = ${f(M.P_LATE, 3)}\end{aligned}`)}</div>
      <p>그림에서는 단위 정사각형을 각 P(날씨)만큼의 너비를 가진 띠로 나누고, 각 빨간 블록의 높이를 P(late | 날씨)로 합니다. 블록의 넓이는 이 둘의 곱이므로 빨간 넓이의 합이 P(late)입니다. 날들이 정사각형 안에 무작위로 떨어지고, 빨간 부분에 떨어지는 비율은 ${f(M.P_LATE, 3)}에 가까워집니다.</p>
      <p>어려운 확률도 대부분 조건부로 계산합니다. 조건으로 삼을 알맞은 대상을 찾으면 각 경우가 쉬워집니다.</p>
    `,
    cam: { target: [ST.mosaic + 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'late', look: {}, scene: 'mosaic',
    fig: "경우별로",
  },
  {
    kicker: '2.3', title: "베이즈 정리", sub: "P(B | A)를 P(A | B)로 바꾸기",
    body: `
      <p class="lede">P(A | B)와 P(B | A)는 서로 다른 수입니다. <b>베이즈 정리</b>는 한쪽을 다른 쪽으로 바꿔 줍니다.</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`)}</div>
      <p>분모는 보통 전확률 법칙으로 구합니다. 지각하는 통근자의 아침에서 P(snow | late) = ${f(M.JOINT[2], 3)}/${f(M.P_LATE, 3)} = ${f(M.POST[2], 3)}입니다. 눈은 전체 아침의 ${f(100 * W.p[2], 0)}%에만 오지만 지각한 날의 ${f(100 * M.POST[2], 0)}%에는 옵니다.</p>
      <p><b>검사 결과.</b> 사람들의 ${f(100 * T.prev, 0)}%가 어떤 병에 걸려 있습니다. 검사는 환자의 ${f(100 * T.sens, 0)}%를 찾아내고(민감도), 건강한 사람의 ${f(100 * T.spec, 0)}%를 올바르게 음성으로 판정합니다(특이도). 어떤 사람이 양성으로 나왔습니다. 이 사람이 환자일 확률은 얼마일까요?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(D \mid +) &= \frac{(${T.sens})(${T.prev})}{(${T.sens})(${T.prev}) + (${f(1 - T.spec)})(${f(1 - T.prev)})} \\ &= \frac{${f(T.sens * T.prev, 4)}}{${f(M.P_POS, 4)}} \approx ${f(M.PPV, 3)}\end{aligned}`)}</div>
      <p>겨우 6명 중 1명 정도입니다. 그림의 ${T.people.toLocaleString('en-US')}명 중 ${M.SICK}명이 환자이고 그중 ${M.TP}명이 양성이지만, 건강한 ${T.people - M.SICK}명 중에서도 ${M.FP}명이 양성입니다. 환자이면서 양성인 사람의 비율은 ${M.TP}/${M.TP + M.FP}입니다. 병이 드물면 거짓 양성이 참 양성보다 많습니다. P(+ | D) = ${T.sens}과 P(D | +)를 혼동하는 것을 법정에서 일어날 때 <b>검사의 오류</b>(prosecutor’s fallacy)라고 합니다.</p>
      <p><b>오즈 형태.</b> 사후 오즈 = 사전 오즈 × 우도비. 사전 오즈는 1 : ${Math.round(1 / M.PRIOR_ODDS)}이고, 양성의 우도비는 ${T.sens}/${f(1 - T.spec)} = ${Math.round(M.LR)}이므로 오즈는 ${Math.round(M.LR)} : ${Math.round(1 / M.PRIOR_ODDS)}, 즉 ${f(M.PPV, 3)}이 됩니다. 독립인 두 번째 검사에서 또 양성이 나오면 다시 ${Math.round(M.LR)}배가 되어 P(D)는 ${f(M.PPV2, 3)}로 오릅니다.</p>
    `,
    cam: { target: [ST.screen + 1.6, 1.3, 0], az: 0, el: 3, dist: 48 }, lit: 'tp', look: {}, scene: 'screen',
    fig: "2천 명",
  },
  {
    kicker: '2.4', title: "독립", sub: "B를 알아도 A에 대해 아무것도 알 수 없을 때",
    body: `
      <p class="lede">P(A ∩ B) = P(A) P(B)이면 사건 A와 B는 <b>독립</b>입니다. P(B) > 0일 때 이는 P(A | B) = P(A)와 같은 뜻입니다. B를 알아도 A의 확률이 바뀌지 않습니다.</p>
      <p>독립과 배반은 다릅니다. 확률이 양수인 배반 사건은 가장 강하게 종속되어 있습니다. 하나가 일어나면 다른 하나는 일어날 수 없기 때문입니다.</p>
      <p>A와 B가 독립이면 A와 B<sup>c</sup>, A<sup>c</sup>와 B, A<sup>c</sup>와 B<sup>c</sup>도 각각 독립입니다.</p>
      <p><b>세 사건</b>은 모든 쌍이 독립<i>이고</i> P(A ∩ B ∩ C) = P(A) P(B) P(C)일 때만 독립입니다. 쌍마다 독립인 것만으로는 부족합니다. 공정한 동전을 두 번 던집니다. A를 “첫 번째가 앞면”, B를 “두 번째가 앞면”, C를 “두 번의 결과가 같음”이라고 합시다. 각각의 확률은 1/2이고, 어느 두 사건이든 HH에서만 만나며 그 확률은 1/4 = (1/2)(1/2)입니다. 따라서 이 사건들은 쌍마다 독립입니다. 그러나 세 사건이 모두 일어나는 경우도 HH뿐입니다.</p>
      <div class="eq">${tex(String.raw`P(A \cap B \cap C) = \tfrac14 \neq \tfrac18 = P(A)\,P(B)\,P(C)`)}</div>
      <p>A와 B를 함께 알면 C가 정해집니다. 그림은 각 사건을 차례로 밝혀 줍니다.</p>
      <p><b>조건부독립.</b> A와 B는 C가 주어졌을 때는 독립이지만 조건 없이는 독립이 아닐 수 있고, 그 반대일 수도 있습니다. 같은 사람에 대한 두 검사는 그 사람이 환자인지 <i>아닌지가 주어졌을 때</i> 독립이라고 모형화하는 경우가 많습니다(2.3의 두 번째 양성이 그런 경우입니다). 이 조건이 없으면 둘은 종속입니다. 한쪽이 양성이면 환자일 가능성이 커지므로 다른 쪽도 양성일 가능성이 커집니다.</p>
    `,
    cam: { target: [ST.indep + 1.6, 3.4, 0], az: 0, el: 3, dist: 31 }, lit: 'evC', look: {}, scene: 'indep',
    fig: "쌍마다 독립인 것만으로는 부족하다",
  },
  {
    kicker: '2.5', title: "몬티 홀 문제", sub: "진행자의 선택이 알려 주는 것",
    body: `
      <p class="lede">문이 세 개, 자동차는 한 대입니다. 당신은 1번 문을 고릅니다. 자동차가 어디 있는지 아는 진행자는 항상 당신이 고르지 않은 문 중 염소가 있는 문을 열고, 둘 다 열 수 있으면 무작위로 하나를 엽니다. 선택을 바꿔야 할까요?</p>
      <p><b>전확률 법칙으로.</b> 자동차의 위치(각 문 1/3)를 조건으로 합니다.</p>
      ${tbl(["자동차가 있는 문", "진행자가 여는 문", 'staying', 'switching'], [["1번 문(당신의 선택)", "2개 또는 3개", 'wins', 'loses'], ["2번 문", '3', 'loses', 'wins'], ["3번 문", '2', 'loses', 'wins']])}
      <div class="eq">${tex(String.raw`P(\text{win by switching}) = 0 \cdot \tfrac13 + 1 \cdot \tfrac13 + 1 \cdot \tfrac13 = \tfrac23`)}</div>
      <p><b>베이즈 정리로.</b> 진행자가 3번 문을 열었다고 합시다. 자동차가 1번 문 뒤에 있으면 그는 확률 1/2로 3번을 열고, 2번 문 뒤에 있으면 반드시 3번을 열어야 합니다. 따라서 P(진행자가 3번을 엶) = (1/2)(1/3) + (1)(1/3) + 0 = 1/2이고,</p>
      <div class="eq">${tex(String.raw`P(\text{car behind 2} \mid \text{opens 3}) = \frac{1 \cdot \frac13}{\frac12} = \frac23`)}</div>
      <p>처음 고른 문이 맞았을 확률은 1/3이고, 진행자가 언제나 염소 문을 열 수 있으므로 그가 무엇을 하든 이 값은 변하지 않습니다. 나머지 2/3는 그가 닫아 둔 하나의 문에 몰립니다.</p>
      <p>답은 규칙에 따라 달라집니다. 진행자가 무작위로 문을 열었는데 우연히 염소가 나온 것이라면, 바꿔서 이길 확률은 1/2에 그칩니다. 그림의 ${MG}번의 게임에서 바꾸면 ${M.winsSoFar(MG - 1, 'switchWins')}번(${f(M.winsSoFar(MG - 1, 'switchWins') / MG, 3)}) 이겼습니다.</p>
    `,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: 0, el: 3, dist: 38 }, lit: 'pick', look: {}, scene: 'monty',
    fig: "세 개의 문",
  },
  {
    kicker: '2.6', title: "첫 단계 분석: 도박사의 파산", sub: "처음에 일어나는 일을 조건으로 하기",
    body: `
      <p class="lede">$<i>i</i>를 가진 도박사가 한 번에 $1씩 걸고, 각 내기에서 확률 <i>p</i>로 이기며, $<i>N</i>에 도달하거나 $0이 되면 멈춥니다. $<i>N</i>에 도달할 확률은 얼마일까요?</p>
      <p>이를 <i>p</i><sub><i>i</i></sub>라고 합시다. 첫 번째 내기를 조건으로 합니다. 내기에서 이기거나(확률 <i>p</i>) 지며(<i>q</i> = 1 − <i>p</i>), 그 뒤에는 게임이 $<i>i</i> + 1 또는 $<i>i</i> − 1에서 다시 시작됩니다.</p>
      <div class="eq">${tex(String.raw`p_i = p\,p_{i+1} + q\,p_{i-1}, \qquad p_0 = 0,\; p_N = 1`)}</div>
      <p>이것은 차분방정식이며, 그 해는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`p_i = \begin{cases} \dfrac{i}{N} & p = \tfrac12 \\[2ex] \dfrac{1 - (q/p)^i}{1 - (q/p)^N} & p \neq \tfrac12 \end{cases}`)}</div>
      <p><b>룰렛.</b> 미국식 룰렛 휠에서 빨강에 거는 내기는 확률 18/38로 이깁니다(38칸 중 빨간 칸이 18개). $${R.i}로 시작해 $${R.N}를 목표로 하면 목표에 도달할 확률은 ${f(M.P_RED, 3)}이고, 공정한 동전이라면 ${f(M.P_FAIR, 2)}입니다. 내기 한 번의 작은 불리함이 많은 내기를 거치면 큰 차이가 됩니다. 그림에서는 ${R.paths}명의 도박사 중 ${M.WALKS.filter(w => w.at(-1) === R.N).length}명이 $${R.N}에 도달합니다.</p>
      <p>공정한 게임이라도 시간이 꽤 걸립니다. 기대되는 내기 횟수는 <i>i</i>(<i>N</i> − <i>i</i>) = ${M.DUR_FAIR}입니다. 그리고 돈이 무한한 상대(<i>N</i> → ∞)와 공정한 게임을 하면 도박사는 확률 1로 파산합니다.</p>
    `,
    cam: { target: [ST.ruin - 1.3, 3.4, 0], az: 0, el: 3, dist: 41 }, lit: 'walks', look: {}, scene: 'ruin',
    fig: "룰렛의 빨강",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kn = s => M.kidsN(M.clk(s, 'kids'));
export const PLATES = {
  // kids
  gg: { text: "두 자녀가 모두 딸: 같은 확률인 네 가족 중 하나.", facts: () => [['P(GG)', '1/4'], ['P(GG | at least one G)', '1/3'], ['P(GG | elder G)', '1/2']] },
  given1: { text: "딸이 적어도 한 명이라는 조건: BB가 제외되어 세 가족이 남고, GG는 그중 하나입니다.", facts: s => { const [a, b] = M.share(kn(s), M.atLeastOne); return [["조건에 맞는 가족", `${b}`], ["그중 GG", `${a}`], ['exact', '1/3']]; } },
  given2: { text: "첫째가 딸이라는 조건: GB와 GG만 남습니다.", facts: s => { const [a, b] = M.share(kn(s), M.elderGirl); return [["조건에 맞는 가족", `${b}`], ["그중 GG", `${a}`], ['exact', '1/2']]; } },
  family: { text: "무작위로 뽑은 가족이 두 패널에 모두 표시됩니다.", facts: s => [['family', `${kn(s)}`], ['children', M.famWord(M.FAM[M.FAMS[kn(s) - 1]])]] },
  // mosaic
  strips: { text: "날씨가 아침을 분할합니다. 맑음, 비, 눈 중 정확히 하나가 일어납니다.", facts: () => W.names.map((n, i) => [`P(${n})`, `${W.p[i]}`]) },
  late: { text: "각 빨간 블록은 높이가 P(late | weather), 너비가 P(weather)이며, 넓이는 P(late ∩ weather)입니다.", facts: () => [...W.names.map((n, i) => [`late ∩ ${n}`, f(M.JOINT[i], 3)]), ['P(late)', f(M.P_LATE, 3)]] },
  days: { text: "정사각형 안의 무작위 점으로 나타낸 아침들. 빨간 부분에 떨어지는 비율이 P(late)의 추정값입니다.", facts: s => { const n = M.daysN(M.clk(s, 'mosaic')); return [['mornings', `${n}`], ['late', `${M.lateSoFar(n)}`], ["지각하고 눈", `${M.snowLateSoFar(n)}`]]; } },
  // screen
  tp: { text: "검사에서 양성인 환자: 참 양성.", facts: () => [['count', `${M.TP}`], ['P(+ | D)', `${T.sens}`]] },
  fn: { text: "검사가 놓친 환자: 거짓 음성.", facts: () => [['count', `${M.FN}`]] },
  fp: { text: "검사에서 양성인 건강한 사람. 한 사람당 확률은 낮지만 건강한 사람이 많습니다.", facts: () => [['count', `${M.FP}`], ['P(+ | healthy)', f(1 - T.spec)]] },
  tn: { text: "검사에서 음성인 건강한 사람.", facts: () => [['count', `${M.TN}`]] },
  // indep
  outcomesTwo: { text: "공정한 동전 두 번 던지기: HH, HT, TH, TT, 각각 1/4.", facts: () => [['outcomes', '4']] },
  evA: { text: "A: 첫 번째가 앞면.", facts: () => [['P(A)', '1/2'], ['P(A ∩ B)', '1/4'], ['P(A ∩ C)', '1/4']] },
  evB: { text: "B: 두 번째가 앞면.", facts: () => [['P(B)', '1/2'], ['P(B ∩ C)', '1/4']] },
  evC: { text: "C: 두 번의 결과가 같음(HH 또는 TT). A와도, B와도 독립이지만, 둘을 함께 보면 독립이 아닙니다.", facts: () => [['P(C)', '1/2'], ['P(C | A ∩ B)', '1']] },
  // monty
  doors: { text: "세 개의 문, 한 문 뒤에는 자동차, 나머지 뒤에는 염소.", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')), g = M.GAMES[k]; return [['game', `${k + 1}`], ["진행자가 여는 문", `door ${g.open + 1}`]]; } },
  car: { text: "자동차는 무작위로 놓입니다. 각 문 1/3.", facts: s => [["자동차가 있는 문", `door ${M.GAMES[M.gameIdx(M.clk(s, 'monty'))].car + 1}`]] },
  pick: { text: "처음 고른 문이 맞을 확률은 1/3입니다. 진행자가 여는 염소 문은 이를 바꾸지 않습니다.", facts: s => { const g = M.GAMES[M.gameIdx(M.clk(s, 'monty'))]; return [['pick', `door ${g.pick + 1}`], ["바꿀 문", `door ${g.other + 1}`]]; } },
  tally: { text: "지금까지 그대로 있을 때와 바꿀 때 이긴 게임의 비율.", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')); return [['games', `${k + 1}`], ["그대로 있어 이김", `${M.winsSoFar(k, 'stayWins')}`], ["바꿔서 이김", `${M.winsSoFar(k, 'switchWins')}`]]; } },
  // ruin
  bounds: { text: `게임은 $0(파산) 또는 $${R.N}(목표)에서 끝납니다.`, facts: () => [['start', `$${R.i}`], ['goal', `$${R.N}`]] },
  walks: { text: "내기마다 변하는 각 도박사의 재산: 확률 18/38로 $1 증가, 아니면 $1 감소.", facts: () => [["P(goal), 빨강", f(M.P_RED, 4)], ["P(goal), 공정", f(M.P_FAIR, 2)], ["목표 도달", `${M.WALKS.filter(w => w.at(-1) === R.N).length} of ${R.paths}`]] },
};
