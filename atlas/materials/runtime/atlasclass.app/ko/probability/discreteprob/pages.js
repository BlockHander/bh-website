// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = M.KICKS, U = M.URN, NB = M.NB, G = M.GUESS;

export const PAGES = [
  {
    kicker: "3장", title: "이산확률변수", sub: "횟수, 그리고 그 기댓값",
    body: `
      <p class="lede">1898년 통계학자 라디슬라우스 폰 보르트키에비치는 프로이센 기병대에서 말의 발길질에 목숨을 잃은 병사들의 표를 발표했습니다. 이것은 희귀 사건의 법칙을 보여 주는 가장 유명한 사례가 되었습니다.</p>
      <p>10개 군단의 20년 동안에는 ${M.CY}개의 군단-연도가 있습니다. 그중 ${K.years[0]}개에서는 아무도 죽지 않았고, ${K.years[1]}개에서는 한 명, ${K.years[2]}개에서는 두 명, ${K.years[3]}개에서는 세 명, ${K.years[4]}개에서는 네 명이 죽었습니다. 사망자는 모두 ${M.TOTAL}명이고, 군단-연도당 ${f(M.LAMBDA)}명입니다.</p>
      <p>그림의 빨간 표시는 평균이 ${f(M.LAMBDA)}인 <b>푸아송 분포</b>가 예측하는 값입니다. 평균이라는 수 하나로 계산했는데도 파란 막대와 거의 정확히 일치합니다. ${M.EXPECT.map(e => f(e, 1)).join(', ')}와 ${K.years.join(', ')}입니다.</p>
      <p><b>확률변수</b>는 실험의 각 결과를 수로 바꿉니다. 한 군단-연도의 사망자 수가 그 예입니다. 이 챕터에서는 이산확률변수를 PMF와 CDF로 설명하고, 거듭 나타나는 이름 있는 분포(베르누이, 이항, 초기하, 기하, 음이항, 푸아송)를 만나며, 확률변수를 요약하는 두 수인 <b>기댓값</b>과 <b>분산</b>을 만듭니다.</p>
    `,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: -6, el: 5, dist: 46 }, lit: 'expected', look: {}, scene: 'poisson',
    fig: "말 발길질로 사망",
  },
  {
    kicker: '3.1', title: "확률변수, PMF, CDF", sub: "결과를 수로 바꾸기",
    body: `
      <p class="lede"><b>확률변수</b> X는 표본공간에서 실수로 가는 함수입니다. 가능한 값을 <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, …처럼 나열할 수 있으면 <b>이산</b>입니다.</p>
      <p>주사위 두 개를 던지고 X를 눈의 합이라고 합시다. 결과 (3, 5)는 X = 8이고, (2, 6), (4, 4), (5, 3), (6, 2)도 마찬가지입니다.</p>
      <p>X의 <b>확률질량함수</b>(PMF)는 <i>p</i>(<i>x</i>) = P(X = <i>x</i>)입니다. 음수가 되지 않고, 가능한 모든 값에 대해 더하면 1입니다. 두 주사위의 합에 대해, 같은 확률인 36가지 결과를 세면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`P(X = x) = \frac{6 - |x - 7|}{36}, \qquad x = 2, 3, \ldots, 12`)}</div>
      <p><b>누적분포함수</b>(CDF)는 F(<i>x</i>) = P(X ≤ <i>x</i>)입니다. 이산 X에서는 계단 모양입니다. 값 사이에서는 평평하고 각 값에서 <i>p</i>(<i>x</i>)만큼 뜁니다. 0에서 1까지 오르며 줄어들지 않습니다. F(4) = (1 + 2 + 3)/36 = ${f(M.P_SUM_LE4, 3)}입니다.</p>
      <p>빨간 점은 지금까지 각 합에 떨어진 던지기의 비율입니다. 던진 횟수가 쌓이면 막대에 가까워집니다. PMF는 확률변수의 값들이 오래 쌓여서 보이는 패턴입니다.</p>
      <p>두 확률변수는 같지 않아도 분포가 같을 수 있습니다. X가 첫 번째 주사위, Y가 두 번째 주사위이면 X와 Y의 PMF는 같지만, X = Y인 것은 1/6의 경우뿐입니다.</p>
    `,
    cam: { target: [ST.dice - 0.4, 3.0, 0], az: 0, el: 3, dist: 44 }, lit: 'pmf', look: {}, scene: 'dice',
    fig: "두 주사위의 합",
  },
  {
    kicker: '3.2', title: "베르누이와 이항", sub: "n번 시행에서 성공 횟수 세기",
    body: `
      <p class="lede"><b>베르누이</b> 확률변수는 확률 <i>p</i>로 1(성공)이고 그렇지 않으면 0입니다. 독립인 베르누이(<i>p</i>) 시행 <i>n</i>번을 더하면 성공 횟수는 <b>이항분포</b> X ~ Bin(<i>n</i>, <i>p</i>)를 따릅니다.</p>
      <p><i>k</i>번 성공하는 특정한 나열 하나의 확률은 <i>p</i><sup><i>k</i></sup>(1 − <i>p</i>)<sup><i>n</i>−<i>k</i></sup>이고, 그런 나열이 C(<i>n</i>, <i>k</i>)개 있습니다.</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad k = 0, 1, \ldots, n`)}</div>
      <p>그림은 <i>n</i> = ${M.BIN.n}로 두고 <i>p</i>를 ${M.BIN.pLo}에서 ${M.BIN.pHi}까지 움직입니다. <i>p</i>가 작으면 막대가 0 근처에 쌓이고 오른쪽으로 기울며, <i>p</i> = 1/2에서는 대칭이고, <i>p</i>가 크면 거울상이 됩니다. 빨간 쐐기는 평균 <i>np</i>입니다(3.6에서 증명).</p>
      <p><b>예: 찍기.</b> 시험에 4지선다 문제가 ${G.n}개 있습니다. 한 학생이 모두 찍으면 X ~ Bin(${G.n}, ${G.p})입니다. 가장 가능성이 높은 점수는 ${G.n * G.p}이고 P(X = 5) = ${f(M.GUESS_5, 3)}입니다. 통과하려면 ${G.pass}이 필요합니다.</p>
      <div class="eq">${tex(String.raw`P(X \ge ${G.pass}) = \sum_{k=${G.pass}}^{${G.n}} \binom{${G.n}}{k} (0.25)^k (0.75)^{${G.n}-k} \approx ${f(M.GUESS_PASS, 4)}`)}</div>
      <p>약 ${Math.round(1 / M.GUESS_PASS)}번에 1번입니다. X ~ Bin(<i>n</i>, <i>p</i>)이면 <i>n</i> − X ~ Bin(<i>n</i>, 1 − <i>p</i>)입니다. 실패를 대신 세면 됩니다. 그리고 독립인 Bin(<i>n</i>, <i>p</i>)와 Bin(<i>m</i>, <i>p</i>)의 합은 Bin(<i>n</i> + <i>m</i>, <i>p</i>)입니다.</p>
    `,
    cam: { target: [ST.binom - 0.1, 2.4, 0], az: 0, el: 3, dist: 33 }, lit: 'binbars', look: {}, scene: 'binom',
    fig: "스무 번의 시행, p를 움직이며",
  },
  {
    kicker: '3.3', title: "초기하분포", sub: "비복원추출",
    body: `
      <p class="lede">항아리에 흰색(여기서는 빨간색) 공 <i>w</i>개와 검은 공 <i>b</i>개가 있습니다. 비복원으로 <i>n</i>개를 뽑으며 모든 부분집합은 같은 확률입니다. 뽑힌 빨간 공의 수 X는 <b>초기하분포</b> X ~ HGeom(<i>w</i>, <i>b</i>, <i>n</i>)을 따릅니다.</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{\binom{w}{k}\binom{b}{n-k}}{\binom{w+b}{n}}`)}</div>
      <p>빨간 공에서 <i>k</i>개를, 검은 공에서 <i>n</i> − <i>k</i>개를 고르는 방법을 <i>n</i>개를 고르는 모든 방법으로 나눈 것입니다. 그림은 빨간 공 ${U.w}개와 검은 공 ${U.b}개에서 ${U.n}개를 거듭 뽑습니다.</p>
      <p>뽑기는 독립이 아닙니다. 빨간 공을 뽑을 때마다 다음 공이 빨갈 가능성이 줄어듭니다. 그래서 평균은 <i>n</i> · <i>w</i>/(<i>w</i> + <i>b</i>) = ${f(M.H_MU, 1)}로 이항분포와 같지만 X는 이항분포가 아닙니다. 비복원이면 흩어짐이 더 작습니다. 분산은 ${f(M.H_VAR, 3)}이고, Bin(${U.n}, 0.4)는 ${f(M.B_VAR, 3)}입니다.</p>
      ${tbl(["<i>k</i>", ...M.HKS], [['HGeom', ...M.HPMF.map(p => f(p, 3))], ["구간", ...M.BPMF.map(p => f(p, 3))]])}
      <p>항아리가 표본에 비해 크면 비복원추출은 복원추출과 거의 같고, 초기하분포는 이항분포에 가까워집니다. 그래서 수백만 명 중 1000명을 조사한 여론조사를 이항분포로 다룰 수 있습니다.</p>
      <p><b>에이스.</b> 5장짜리 포커 패에 든 에이스의 수는 HGeom(4, 48, 5)입니다. P(에이스 없음) = C(48, 5)/C(52, 5) = ${f(M.ACES[0], 4)}이므로 P(적어도 하나) = ${f(1 - M.ACES[0], 4)}입니다. 같은 공식으로 재포획 표본의 표지된 물고기 수나 검사한 묶음의 불량품 수를 셉니다.</p>
    `,
    cam: { target: [ST.hyper - 0.6, 3.0, 0], az: 0, el: 3, dist: 38 }, lit: 'hpmf', look: {}, scene: 'hyper',
    fig: "항아리에서 여섯 개",
  },
  {
    kicker: '3.4', title: "기하분포와 음이항분포", sub: "성공을 기다리기",
    body: `
      <p class="lede">독립인 베르누이(<i>p</i>) 시행을 계속합니다. <b>첫 성공 전의 실패 횟수</b>는 <b>기하분포</b> X ~ Geom(<i>p</i>)를 따릅니다. <i>k</i> = 0, 1, 2, …에 대해 P(X = <i>k</i>) = (1 − <i>p</i>)<sup><i>k</i></sup><i>p</i>입니다.</p>
      <p>어떤 책에서는 첫 성공까지의 시행을 성공한 시행까지 포함해서 셉니다. 이는 X + 1이며 평균이 1/<i>p</i>입니다. 공식을 쓰기 전에 정의를 확인하세요.</p>
      <p><i>r</i>번째 성공 전의 실패 횟수는 <b>음이항분포</b> X ~ NBin(<i>r</i>, <i>p</i>)를 따릅니다. 마지막 시행이 <i>r</i>번째 성공이어야 하고, 나머지 <i>r</i> − 1번의 성공은 처음 <i>k</i> + <i>r</i> − 1번의 시행 어디에 있어도 됩니다.</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{k + r - 1}{r - 1} p^r (1-p)^k`)}</div>
      <p>그림은 <i>r</i> = ${NB.r}, <i>p</i> = ${NB.p}를 보여 줍니다. 각 줄은 세 번째 성공까지의 시행을 펼치고 그 X의 값 위에 공을 하나 떨어뜨립니다.</p>
      <p>음이항분포는 독립인 기하분포 <i>r</i>개의 합입니다. 첫 성공 전의 실패, 두 번째 성공 전의 실패, 이런 식입니다. 각각의 평균은 (1 − <i>p</i>)/<i>p</i> = ${f(M.GEO_MU, 1)}이므로</p>
      <div class="eq">${tex(String.raw`E(X) = \frac{r(1-p)}{p} = \frac{${NB.r}(${f(1 - NB.p, 1)})}{${NB.p}} = ${f(M.NB_MU, 1)}`)}</div>
      <p><b>무기억성.</b> 기하분포에서는 P(X ≥ <i>j</i> + <i>k</i> | X ≥ <i>j</i>) = P(X ≥ <i>k</i>)입니다. <i>j</i>번 실패한 뒤에도 남은 대기 시간은 처음과 같은 분포를 따릅니다. 0, 1, 2, …에서 정의된 이산분포 중에서는 기하분포만 이 성질을 가집니다.</p>
    `,
    cam: { target: [ST.nbin - 0.2, 3.0, 0], az: 0, el: 3, dist: 35 }, lit: 'trials', look: {}, scene: 'nbin',
    fig: "세 번째 성공까지",
  },
  {
    kicker: '3.5', title: "푸아송 분포", sub: "많은 기회 속의 드문 사건",
    body: `
      <p class="lede">다음이 성립하면 X ~ Pois(λ)입니다.</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{e^{-\lambda} \lambda^k}{k!}, \qquad k = 0, 1, 2, \ldots`)}</div>
      <p>Σ λ<sup><i>k</i></sup>/<i>k</i>! = <i>e</i><sup>λ</sup>이므로 합이 1입니다. 푸아송 분포의 평균과 분산은 모두 λ입니다.</p>
      <p><b>푸아송 패러다임.</b> 어떤 사건이 일어날 기회가 많고, 각각은 일어날 가능성이 낮으며 서로 거의 독립이면, 일어나는 횟수는 λ를 기댓값으로 하는 푸아송 분포로 근사됩니다. 한 시간 동안 오는 이메일, 한 페이지의 오타, 말 발길질로 인한 사망이 그 예입니다.</p>
      <p>그림에서는 군단-연도당 사망자가 λ = ${M.TOTAL}/${M.CY} = ${f(M.LAMBDA)}명이고, 사망자 <i>k</i>명의 기대 횟수는 ${M.CY} × <i>e</i><sup>−0.61</sup>(0.61)<sup><i>k</i></sup>/<i>k</i>!입니다.</p>
      ${tbl(['deaths', ...K.deaths], [['corps-years', ...K.years], ["푸아송", ...M.EXPECT.map(e => f(e, 1))]])}
      <p>푸아송 분포인지 확인하는 방법: 자료의 분산 ${f(M.K_VAR, 3)}이 평균 ${f(M.LAMBDA)}에 가깝습니다.</p>
      <p><b>이항분포의 근사.</b> <i>n</i>이 크고 <i>p</i>가 작으면 Bin(<i>n</i>, <i>p</i>) ≈ Pois(<i>np</i>)입니다. <i>n</i> = ${M.APPROX.n}, <i>p</i> = ${M.APPROX.p}일 때 P(X = ${M.APPROX.k})는 정확한 값이 ${f(M.APPROX_BIN, 4)}이고 푸아송 근사로는 ${f(M.APPROX_POIS, 4)}입니다.</p>
      <p><b>다시 생일.</b> 23명에게는 C(23, 2) = 253쌍이 있고, 각 쌍이 일치할 확률은 1/365이므로 일치하는 쌍의 기댓값은 253/365 = ${f(M.BDAY_L, 3)}입니다. 쌍들은 완전히 독립은 아니지만 푸아송 근사로는 P(일치 없음) ≈ <i>e</i><sup>−${f(M.BDAY_L, 3)}</sup>이므로 P(일치) ≈ ${f(M.BDAY_APPROX, 3)}입니다. 1.4의 정확한 값은 ${f(M.BDAY_EXACT, 3)}입니다.</p>
    `,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: 0, el: 3, dist: 45 }, lit: 'data', look: {}, scene: 'poisson',
    fig: "작은 수의 법칙",
  },
  {
    kicker: '3.6', title: "기댓값과 선형성", sub: "평균, 그리고 합이 쉬운 이유",
    body: `
      <p class="lede">이산확률변수 X의 <b>기댓값</b>은 각 값에 그 확률을 가중하여 구한 값들의 평균입니다.</p>
      <div class="eq">${tex(String.raw`E(X) = \sum_x x\, P(X = x)`)}</div>
      <p>이것은 PMF의 균형점이며, X의 독립인 복사본을 많이 만들었을 때의 장기 평균입니다.</p>
      <p><b>선형성.</b> 임의의 확률변수 X, Y와 상수 <i>c</i>에 대해,</p>
      <div class="eq">${tex(String.raw`E(X + Y) = E(X) + E(Y), \qquad E(cX) = c\,E(X)`)}</div>
      <p>X와 Y가 종속이어도 성립하며, 기댓값에 대한 가장 유용한 사실입니다.</p>
      <p><b>지시확률변수.</b> 지시확률변수 I<sub>A</sub>는 A가 일어나면 1, 아니면 0이므로 E(I<sub>A</sub>) = P(A)입니다. 개수의 평균을 구하려면 그것을 지시확률변수의 합으로 쓰고 확률을 더하세요. 이항분포는 베르누이(<i>p</i>) 지시확률변수 <i>n</i>개의 합이므로 E(X) = <i>np</i>입니다. 초기하분포는 뽑을 때마다 하나씩 <i>n</i>개의 지시확률변수의 합이고 각각 확률 <i>w</i>/(<i>w</i> + <i>b</i>)로 빨간색이므로, 평균은 같습니다.</p>
      <p><b>모자 맡기기 문제.</b> ${M.HATS.n}명이 모자를 맡기고, 모자는 무작위 순서로 돌아옵니다. I<sub><i>j</i></sub>를 사람 <i>j</i>가 자기 모자를 받는 사건의 지시확률변수라고 하면 P(I<sub><i>j</i></sub> = 1) = 1/${M.HATS.n}입니다. 일치하는 수는 ${M.HATS.n}개의 지시확률변수의 합이므로</p>
      <div class="eq">${tex(String.raw`E(\text{matches}) = ${M.HATS.n} \cdot \tfrac{1}{${M.HATS.n}} = 1`)}</div>
      <p>사람 수가 몇이든 같습니다. 지시확률변수들은 종속이지만(9명이 일치하면 10번째도 일치해야 합니다) 선형성은 개의치 않습니다. 그림에서 ${M.HATS.rounds}라운드의 평균은 ${f(M.meanSoFar(M.HATS.rounds - 1), 3)}입니다.</p>
      <p>23명 중 서로 다른 생일의 수의 기댓값은 한 해의 각 날에 대한 지시확률변수로 구하면 365(1 − (364/365)<sup>23</sup>) = ${f(M.DISTINCT, 2)}입니다.</p>
    `,
    cam: { target: [ST.hats + 0.4, 2.6, 0], az: 0, el: 3, dist: 43 }, lit: 'hatsg', look: {}, scene: 'hats',
    fig: "돌려받은 모자",
  },
  {
    kicker: '3.7', title: "분산과 LOTUS", sub: "평균에서 평균적으로 얼마나 떨어져 있는가",
    body: `
      <p class="lede">X의 <b>분산</b>은 평균 μ = E(X)로부터의 제곱 거리의 기댓값입니다. 그 제곱근이 <b>표준편차</b>이며 X와 같은 단위를 가집니다.</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X) = E\big((X - \mu)^2\big) = E(X^2) - \mu^2`)}</div>
      <p><b>LOTUS</b>(무의식적 통계학자의 법칙)는 <i>g</i>(X)의 분포를 구하지 않고 E(<i>g</i>(X))를 구합니다. 각 <i>g</i>(<i>x</i>)에 P(X = <i>x</i>)를 가중하세요.</p>
      <div class="eq">${tex(String.raw`E\big(g(X)\big) = \sum_x g(x)\, P(X = x)`)}</div>
      <p><b>주사위 하나.</b> μ = 3.5이고 LOTUS에 따라 E(X<sup>2</sup>) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6입니다. 따라서 Var(X) = 91/6 − 3.5<sup>2</sup> = 35/12 ≈ ${f(M.D_VAR, 3)}이고 σ ≈ ${f(M.D_SD, 3)}입니다. 그림에서는 각 눈마다 넓이가 (<i>x</i> − 3.5)<sup>2</sup>인 정사각형이 있고, 분산은 그 넓이들의 평균입니다.</p>
      <p><b>규칙.</b> Var(<i>a</i>X + <i>b</i>) = <i>a</i><sup>2</sup> Var(X): 평행이동은 아무것도 바꾸지 않고, <i>a</i>배로 늘리면 거리가 |<i>a</i>|배가 됩니다. 기댓값과 달리 분산은 <b>독립</b>인 변수에 대해서만 더해집니다. Var(X + Y) = Var(X) + Var(Y). 두 주사위 합의 분산은 2 × 35/12 = 35/6 ≈ ${f(M.SUM_VAR, 3)}입니다.</p>
      ${tbl(['distribution', 'mean', 'variance'], [['Bern(<i>p</i>)', "<i>p</i>", "<i>p</i>(1 − <i>p</i>)"], ['Bin(<i>n</i>, <i>p</i>)', "<i>np</i>", "<i>np</i>(1 − <i>p</i>)"], ['Geom(<i>p</i>)', "(1 − <i>p</i>)/<i>p</i>", "(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['NBin(<i>r</i>, <i>p</i>)', "<i>r</i>(1 − <i>p</i>)/<i>p</i>", "<i>r</i>(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['Pois(λ)', 'λ', 'λ']])}
      <p>이항분포의 분산은 독립인 베르누이 분산 <i>n</i>개의 합입니다. 기하분포의 분산은 LOTUS와 미분한 등비급수에서 나옵니다.</p>
    `,
    cam: { target: [ST.spread - 0.6, 2.8, 0], az: 0, el: 3, dist: 40 }, lit: 'squares', look: {}, scene: 'spread',
    fig: "제곱 거리",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // dice
  pmf: { text: "두 주사위 합의 PMF: 36가지 결과 중 각 합이 되는 결과의 수를 36으로 나눈 값.", facts: () => [['P(X = 7)', f(M.P_SUM_7, 4)], ['P(X = 2)', f(1 / 36, 4)]] },
  rolls: { text: "지금까지 각 합이 나온 던지기의 비율.", facts: s => { const n = M.rollN(M.clk(s, 'dice')), fr = M.freqAt(n); return [['rolls', `${n}`], ["7의 비율", f(fr[5], 3)], ['P(X = 7)', f(M.P_SUM_7, 3)]]; } },
  cdf: { text: "CDF, F(x) = P(X ≤ x): 0에서 1까지 오르는 계단.", facts: () => [4, 7, 10].map(x => [`F(${x})`, f(M.CSUM[x - 2], 4)]) },
  // binom
  binbars: { text: "현재 p에서 n = 20인 이항분포의 PMF.", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['p', f(p, 3)], ['P(X = 10)', f(M.binomPdf(10, 20, p), 4)], ["평균 np", f(20 * p, 2)]]; } },
  binmean: { text: "Bin(n, p)의 평균은 np입니다.", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['np', f(20 * p, 2)], ["분산 np(1 − p)", f(20 * p * (1 - p), 3)]]; } },
  slider: { text: "p, 시행마다 성공할 확률.", facts: s => [['p', f(M.binP(M.clk(s, 'binom')), 3)]] },
  // hyper
  urn: { text: `빨간 공 ${U.w}개와 검은 공 ${U.b}개. 한 번 뽑을 때마다 하나가 빠지므로 뒤의 뽑기는 앞의 뽑기에 영향을 받습니다.`, facts: s => { const c = M.clk(s, 'hyper'), o = M.ORDERS[M.drawIdx(c)], st = Math.min(M.drawStep(c), U.n); return [['drawn', `${st} of ${U.n}`], ["지금까지 뽑은 빨간 공", `${M.redOf(o.slice(0, st))}`]]; } },
  hpmf: { text: "초기하분포의 PMF: 비복원으로 6개를 뽑았을 때 빨간 공이 k개일 확률.", facts: () => M.HPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  bpmf: { text: "평균이 같은 이항분포: 같은 뽑기를 복원으로 한 것. 더 넓게 흩어집니다.", facts: () => [['mean', f(M.H_MU, 2)], ["분산, 이항분포", f(M.B_VAR, 3)], ["분산, 초기하분포", f(M.H_VAR, 3)]] },
  // nbin
  nbars: { text: "음이항분포의 PMF: p = 0.4에서 3번째 성공 전의 실패 횟수.", facts: () => M.NPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  nmean: { text: "평균 r(1 − p)/p: (1 − p)/p인 기하분포의 대기 세 번.", facts: () => [['E(X)', f(M.NB_MU, 2)], ['Var(X)', f(M.NB_VAR, 2)]] },
  trials: { text: "세 번째 성공까지의 시행 한 번.", facts: s => { const g = M.nbAt(M.clk(s, 'nbin')), t = M.RUNS[g.i]; return [['run', `${g.i + 1}`], ["지금까지의 시행", `${g.open}`], ['X', g.done ? `${t.length - NB.r}` : '…']]; } },
  // poisson
  data: { text: "보르트키에비치의 자료: 사망자가 0, 1, 2, 3, 4명인 군단-연도를 하나씩 보여 줍니다.", facts: s => { const c = M.countsAt(M.kickN(M.clk(s, 'poisson'))); return K.deaths.map(k => [`${k} deaths`, `${c[k]}`]); } },
  expected: { text: "λ = 0.61인 푸아송 모형이 200 군단-연도에서 기대하는 값.", facts: () => K.deaths.map(k => [`${k} deaths`, f(M.EXPECT[k], 1)]) },
  grid: { text: "200 군단-연도, 타일 하나씩.", facts: s => { const n = M.kickN(M.clk(s, 'poisson')); return [['shown', `${n}`], ['deaths', `${M.YEARS.slice(0, n).reduce((a, b) => a + b, 0)}`]]; } },
  // hats
  people: { text: "각자 자기 모자를 기다리는 열 사람.", facts: () => [['people', `${M.HATS.n}`], ['P(person j matches)', '1/10']] },
  hatsg: { text: "무작위 순서로 돌려받은 모자. 빨간색: 주인에게 돌아옴.", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['round', `${k + 1}`], ['matches', `${M.matches(M.SHUF[k])}`]]; } },
  average: { text: "지금까지 라운드의 평균 일치 수. 기댓값은 1입니다.", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['rounds', `${k + 1}`], ['average', f(M.meanSoFar(k), 3)]]; } },
  // spread
  die: { text: "공정한 주사위 하나: 각 눈의 확률은 1/6.", facts: () => [['E(X)', '3.5'], ['E(X²)', '91/6']] },
  dmean: { text: "평균 3.5: 주사위가 보여 줄 수 없는 값입니다.", facts: () => [['μ', '3.5']] },
  dsd: { text: "평균의 양쪽으로 표준편차 하나만큼입니다.", facts: () => [['σ', f(M.D_SD, 4)], ['σ²', f(M.D_VAR, 4)]] },
  squares: { text: "각 눈마다 한 변이 |x − 3.5|인 정사각형. 각각 1/6씩 가중한 넓이의 평균이 분산입니다.", facts: s => { const k = M.faceAt(M.clk(s, 'spread')), x = M.DIE[k]; return [['face', `${x}`], ["(x − μ)²", f((x - 3.5) ** 2, 2)], ['Var(X)', f(M.D_VAR, 4)]]; } },
};
