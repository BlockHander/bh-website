// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const fr = x => { const [p, q] = M.fraction(x); return q === 1 ? `${p}` : `${p < 0 ? '-' : ''}\\tfrac{${Math.abs(p)}}{${q}}`; };
const num = x => +x.toFixed(4);                                                   // 2.5, 0.1: no trailing zeros
const { a: SA } = M.SEC, PA = M.PAIR.at, C = M.COOL;

export const PAGES = [
  {
    kicker: "2장", title: "도함수", sub: "한 점에서의 기울기",
    body: `
      <p class="lede">도함수는 함수가 한 입력값에서 얼마나 빠르게 변하는지, 즉 그래프의 한 점에서의 기울기를 나타냅니다.</p>
      <p>위쪽 그래프는 <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>입니다. 빨간 직선은 곡선과 같은 가파르기로 접하는 <b>접선</b>입니다. 아래쪽 그래프는 모든 <i>x</i>에서 접선의 기울기를 그린 것입니다. 이것이 새로운 함수, 곧 <b>도함수</b> <i>f</i> ′(<i>x</i>) = <i>x</i>² − 1입니다.</p>
      <p><i>f</i>가 증가하는 곳에서 <i>f</i> ′는 양수이고, <i>f</i>가 감소하는 곳에서 <i>f</i> ′는 음수입니다. 극댓값과 극솟값인 <i>x</i> = ±1에서는 접선이 수평이고 <i>f</i> ′ = 0입니다.</p>
      <p>이 단원에서는 도함수를 극한으로 정의하고, 데이터로 추정하고, 도함수가 존재하지 않는 경우를 찾고, 극한 없이 도함수를 구하는 공식을 만듭니다.</p>`,
    cam: { target: [ST.pair + 0.3, -2.4, 0], az: 20, el: 9, dist: 32 }, lit: 'ftangent', look: {}, scene: 'pair',
    fig: "함수와 그 도함수",
  },
  {
    kicker: '2.1', title: "변화율", sub: "할선에서 접선으로",
    body: `
      <p class="lede">수레가 <i>t</i>초 후 <i>s</i>(<i>t</i>) = <i>t</i>² m 지점에 있습니다. <i>t</i> = ${SA} s일 때 속력은 얼마일까요?</p>
      <p>구간 [${SA}, ${SA} + <i>h</i>]에서의 <b>평균변화율</b>은 <i>P</i>와 <i>Q</i>를 지나는 <b>할선</b>의 기울기입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{s(${SA}+h) - s(${SA})}{h} &= \frac{(${SA}+h)^2 - ${M.s(SA)}}{h} \\ &= ${M.ds(SA)} + h\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>h</i> (s)</th>${M.SEC.hs.map(h => `<td>${num(h)}</td>`).join('')}</tr>
        <tr><th>평균 속도 (m/s)</th>${M.SEC.hs.map(h => `<td>${num(M.secSlope(h))}</td>`).join('')}</tr>
      </table>
      <p><i>h</i> → 0이면 <i>Q</i>가 <i>P</i>로 미끄러져 들어가 할선이 접선이 되고, 평균값은 ${M.ds(SA)}에 가까워집니다. <i>t</i> = ${SA}에서의 <b>순간변화율</b>은 ${M.ds(SA)} m/s이며, <i>P</i>에서 접선의 기울기입니다.</p>
      <p>변화율의 단위는 입력 단위당 출력 단위입니다. 여기서는 초당 미터입니다.</p>`,
    cam: { target: [ST.sec + 1, 2.25, 0], az: -10, el: 4, dist: 19.5 }, lit: 'secant', look: {}, scene: 'sec',
    fig: "할선이 접선이 된다",
  },
  {
    kicker: '2.2', title: "도함수", sub: "차분몫의 극한",
    body: `
      <p class="lede"><i>x</i> = <i>a</i>에서 <i>f</i>의 미분계수는 할선 기울기의 극한이며, 그 극한이 존재할 때 정의됩니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f'(a) &= \lim_{h\to0}\frac{f(a+h) - f(a)}{h} \\ &= \lim_{x\to a}\frac{f(x) - f(a)}{x - a}\end{aligned}`)}</div>
      <p>두 식은 <i>x</i> = <i>a</i> + <i>h</i>로 놓으면 같은 극한입니다. 극한이 존재하면 <i>f</i>는 <i>a</i>에서 <b>미분가능</b>하다고 합니다.</p>
      <p><i>a</i>를 변화시키면 <i>f</i> ′은 함수가 됩니다. <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>에서 식을 전개하고 <i>h</i>를 약분하면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{f(x+h) - f(x)}{h} \\ &= x^2 + xh + \tfrac13h^2 - 1 \;\to\; x^2 - 1\end{aligned}`)}</div>
      <p><i>f</i> ′(<i>x</i>), <i>y</i> ′, <i>dy</i>/<i>dx</i>, (<i>d</i>/<i>dx</i>) <i>f</i>(<i>x</i>)는 모두 같은 것을 나타냅니다. <i>x</i> = ${PA}에서 <i>f</i> ′(${PA}) = ${M.dg(PA)}이므로 그 점에서의 접선은 ${tex.inline(String.raw`y = ${fr(M.g(PA))} + ${M.dg(PA)}(x - ${PA})`)}입니다.</p>`,
    cam: { target: [ST.pair, -2.4, 0], az: -8, el: 3, dist: 30 }, lit: 'fderiv', look: {}, scene: 'pair',
    fig: "f′은 f의 기울기를 그린 것이다",
  },
  {
    kicker: '2.3', title: "도함수 추정하기", sub: "값의 표로부터",
    body: `
      <p class="lede">표만 있으면 도함수는 가장 가까운 두 측정값을 지나는 할선의 기울기로 추정할 수밖에 없습니다. 커피 한 잔이 식고 있습니다. <i>T</i> ′(${C.at})를 추정하려면 <i>t</i> = ${C.at} 양쪽의 측정값을 씁니다.</p>
      <table class="data">
        <tr><th><i>t</i> (분)</th>${M.TABLE.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        <tr><th><i>T</i>(<i>t</i>) (°C)</th>${M.TABLE.map(([, y]) => `<td>${y.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}T'(${C.at}) &\approx \frac{T(${C.hi}) - T(${C.lo})}{${C.hi} - ${C.lo}} \\ &= \frac{${M.Tread(C.hi).toFixed(1)} - ${M.Tread(C.lo).toFixed(1)}}{${C.hi - C.lo}} \\ &= ${t(M.ESTIMATE)}\ {}^\circ\text{C/min}\end{aligned}`)}</div>
      <p>문맥으로 해석하면, <i>t</i> = ${C.at}분에 온도는 분당 약 ${f(-M.ESTIMATE, 1)} °C의 속도로 내려가고 있습니다. 단위는 <i>T</i>의 단위를 <i>t</i>의 단위로 나눈 것입니다.</p>
      <p>파란색 <b>대칭 차분몫</b> [<i>T</i>(7 + <i>h</i>) − <i>T</i>(7 − <i>h</i>)]/2<i>h</i>는 h가 작아질수록 기울기가 ${f(M.dT(C.at))}인 참 접선에 가까워집니다.</p>`,
    cam: { target: [ST.cool + 3, 3.1, 0], az: -6, el: 3, dist: 23 }, lit: 'chord', look: {}, scene: 'cool',
    fig: "T′(7) 추정하기",
  },
  {
    kicker: '2.4', title: "미분가능성과 연속성", sub: "도함수가 존재하지 않는 곳",
    body: `
      <p class="lede"><i>f</i>가 <i>a</i>에서 미분가능하면 <i>f</i>는 <i>a</i>에서 연속입니다. 그 역은 성립하지 않습니다.</p>
      <p>도함수가 존재하려면 왼쪽(파랑)과 오른쪽(빨강)에서의 할선 기울기가 <b>같은 유한한</b> 값에 가까워져야 합니다. <i>x</i> = 0에서:</p>
      <table class="data">
        <tr><th></th><th>왼쪽</th><th>오른쪽</th></tr>
        <tr><td>꼭짓점, |<i>x</i>|</td><td>−1</td><td>1</td></tr>
        <tr><td>뾰족점, <i>x</i><sup>2/3</sup></td><td>−∞</td><td>+∞</td></tr>
        <tr><td>수직 접선, <i>x</i><sup>1/3</sup></td><td>+∞</td><td>+∞</td></tr>
        <tr><td>불연속</td><td>−∞</td><td>${f(M.rightSlope(M.FAILS[3].f, 1), 1)}</td></tr>
      </table>
      <p>처음 세 경우는 0에서 연속이지만 미분가능하지 않습니다. 불연속의 경우는 연속조차 아닙니다.</p>
      <p><b>이어 붙인 함수.</b> <i>g</i>(<i>x</i>) = <i>x</i>² (<i>x</i> ≤ ${M.PIECE.at}), 2<i>x</i> − 1 (<i>x</i> > ${M.PIECE.at}). 두 식 모두 <i>x</i> = ${M.PIECE.at}에서 ${M.PIECE.left(M.PIECE.at)}이므로 <i>g</i>는 연속입니다. 기울기 ${M.PIECE.dleft(M.PIECE.at)}와 ${M.PIECE.dright(M.PIECE.at)}도 같으므로 <i>g</i> ′(${M.PIECE.at}) = ${M.PIECE.dright(M.PIECE.at)}입니다. 먼저 연속인지 확인하세요. 연속이 아니면 기울기가 같아도 의미가 없습니다.</p>`,
    cam: { target: [ST.diff, 0.35, 0], az: -5, el: 3, dist: 25 }, lit: 'corner', look: {}, scene: 'diff',
    fig: "x = 0에서의 좌측 할선과 우측 할선",
  },
  {
    kicker: '2.5', title: "거듭제곱 법칙", sub: "지수를 앞으로 내리고, 지수를 1 줄인다",
    body: `
      <p class="lede">임의의 실수 <i>n</i>에 대해 ${tex.inline(String.raw`\dfrac{d}{dx}\,x^n = n\,x^{n-1}`)}입니다.</p>
      <p><b>왜 그런지, <i>n</i> = 3일 때.</b> 한 변이 <i>x</i>인 정육면체를 Δ<i>x</i>만큼 키웁니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{(x+\Delta x)^3 - x^3}{\Delta x} \\ &= 3x^2 + 3x\,\Delta x + (\Delta x)^2 \;\to\; 3x^2\end{aligned}`)}</div>
      <p>빨간 판 세 개가 3<i>x</i>²Δ<i>x</i>입니다. 파란 막대와 검은 모서리는 Δ<i>x</i>보다 더 빨리 0으로 사라집니다. <i>x</i> = ${M.CUBE.x}에서 부피는 한 변의 길이 1단위당 ${M.cubeSlope}세제곱단위씩 늘어납니다.</p>
      <p>먼저 제곱근과 역수를 거듭제곱으로 바꿉니다.</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><th>거듭제곱 꼴</th><th><i>f</i> ′(<i>x</i>)</th></tr>
        <tr><td><i>x</i><sup>5</sup></td><td><i>x</i><sup>5</sup></td><td>5<i>x</i><sup>4</sup></td></tr>
        <tr><td>1/<i>x</i><sup>2</sup></td><td><i>x</i><sup>−2</sup></td><td>−2<i>x</i><sup>−3</sup> = −2/<i>x</i><sup>3</sup></td></tr>
        <tr><td>√<i>x</i></td><td><i>x</i><sup>1/2</sup></td><td>½<i>x</i><sup>−1/2</sup> = 1/(2√<i>x</i>)</td></tr>
      </table>
      <p>지수는 상수여야 합니다. 2<sup><i>x</i></sup>은 거듭제곱함수가 아닙니다.</p>`,
    cam: { target: [ST.cube + 0.5, 0.5, 0.5], az: 36, el: 24, dist: 21 }, lit: 'slabs', look: {}, scene: 'cube',
    fig: "(x + Δx)³ 전개하여 살펴보기",
  },
  {
    kicker: '2.6', title: "합과 상수배", sub: "항별로 미분하기",
    body: `
      <p class="lede">도함수는 합, 차, 상수배에 그대로 적용되며, 상수 하나의 도함수는 0입니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}(c)' = 0 \qquad (c\,f)' = c\,f' \\ (f \pm g)' = f' \pm g'\end{gathered}`)}</div>
      <p>그림에서 <i>u</i> = <i>x</i>²/2 (파랑)의 기울기는 <i>x</i>이고 <i>v</i> = 3 − <i>x</i> (회색)의 기울기는 −1입니다. 모든 <i>x</i>에서 <i>u</i> + <i>v</i> (검정)의 기울기는 둘의 합인 <i>x</i> − 1입니다. 상수 3은 <i>v</i>를 기울이지 않고 위로 올릴 뿐입니다.</p>
      <p><b>예.</b> 항별로 미분합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f(x) &= 4x^3 - 5x^2 + 7x - 2 \\ f'(x) &= 12x^2 - 10x + 7\end{aligned}`)}</div>
      <p>따라서 <i>f</i> ′(${M.POLY.at}) = ${M.dpoly(M.POLY.at)}입니다. −2는 아무 영향도 주지 않습니다.</p>
      <p>먼저 나누면 (<i>x</i>² + 3)/<i>x</i> = <i>x</i> + 3<i>x</i><sup>−1</sup>이고, 도함수는 1 − 3/<i>x</i>²입니다.</p>`,
    cam: { target: [ST.sum + 1.25, 2.75, 0], az: -8, el: 3, dist: 25.5 }, lit: 'uv', look: {}, scene: 'sum',
    fig: "기울기는 더해진다",
  },
  {
    kicker: '2.7', title: "사인, 코사인, eˣ, ln x", sub: "꼭 알아야 할 네 가지 도함수",
    body: `
      <p class="lede"><i>x</i>는 라디안 단위입니다.</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>sin <i>x</i></td><td>cos <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>ln <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>cos <i>x</i></td><td>−sin <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>1/<i>x</i></td></tr>
      </table>
      <p><b>위.</b> 파란 점은 sin <i>x</i>의 기울기를 나타내며 cos <i>x</i>를 그립니다. <i>x</i> = 0에서 1, 극대점에서 0, ±π에서 −1입니다.</p>
      <p><b>아래.</b> <i>e</i><sup><i>x</i></sup>은 자기 자신이 도함수입니다. 기울기가 높이와 같습니다(점선). ln <i>x</i>는 <i>y</i> = <i>x</i>에 대한 대칭 곡선이므로 기울기는 서로 역수입니다. (<i>a</i>, <i>e</i><sup><i>a</i></sup>)에서는 <i>e</i><sup><i>a</i></sup>, (<i>e</i><sup><i>a</i></sup>, <i>a</i>)에서는 1/<i>e</i><sup><i>a</i></sup>입니다.</p>
      <p><b>예.</b> 2.6의 규칙을 사용하면:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\tfrac{d}{dx}\big(3\sin x - 2e^x + 5\ln x\big) \\ &= 3\cos x - 2e^x + \tfrac5x\end{aligned}`)}</div>
      <p><i>x</i> = ${M.MIX.at}에서: 3 cos 1 − 2<i>e</i> + 5 = ${f(M.MIX.df(M.MIX.at), 3)}.</p>`,
    cam: { target: [ST.trig + 0.4, -0.75, 0], az: -6, el: 3, dist: 34 }, lit: 'cos', look: {}, scene: 'trig',
    fig: "sin x, eˣ, ln x의 기울기",
  },
  {
    kicker: '2.8', title: "곱의 미분법", sub: "도함수의 곱이 아니다",
    body: `
      <div class="eq">${tex(String.raw`(f g)' = f'g + f g'`)}</div>
      <p class="lede"><i>f</i>·<i>g</i>를 변의 길이가 <i>f</i>와 <i>g</i>인 직사각형의 넓이라고 생각하세요.</p>
      <p><i>x</i>를 Δ<i>x</i>만큼 바꿉니다. 넓이는 빨간 띠 <i>f</i>·Δ<i>g</i>, 파란 띠 <i>g</i>·Δ<i>f</i>, 검은 모서리 Δ<i>f</i>·Δ<i>g</i>만큼 늘어납니다. Δ<i>x</i>로 나누고 0으로 보내면 띠들은 <i>f g</i> ′ + <i>g f</i> ′이 되고, 모서리는 사라집니다.</p>
      <p><b>표에서.</b> <i>f</i>(2) = ${M.PROD.f}, <i>f</i> ′(2) = ${M.PROD.df}, <i>g</i>(2) = ${M.PROD.g}, <i>g</i> ′(2) = ${M.PROD.dg}. <i>h</i> = <i>f g</i>일 때:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}h'(2) &= f'(2)g(2) + f(2)g'(2) \\ &= ${M.PROD.df}\cdot${M.PROD.g} + ${M.PROD.f}\cdot${M.PROD.dg} = ${M.PROD_RATE}\end{aligned}`)}</div>
      <p><i>f</i> ′(2)<i>g</i> ′(2) = ${M.PROD.df * M.PROD.dg}이 아닙니다. 그림이 그 모습입니다. 변의 길이는 ${M.PROD.f}과 ${M.PROD.g}이고, <i>x</i> 1단위당 ${M.PROD.df}와 ${M.PROD.dg}씩 늘어납니다.</p>
      <p><b>식에서.</b> (<i>x</i>²<i>e</i><sup><i>x</i></sup>)′ = 2<i>x</i> <i>e</i><sup><i>x</i></sup> + <i>x</i>²<i>e</i><sup><i>x</i></sup> = <i>x e</i><sup><i>x</i></sup>(<i>x</i> + 2).</p>`,
    cam: { target: [ST.prod + 2, 1.2, 0], az: -16, el: 24, dist: 16.5 }, lit: 'stripG', look: {}, scene: 'prod',
    fig: "넓이 f·g가 커지는 모습",
  },
  {
    kicker: '2.9', title: "몫의 미분법", sub: "분모 × 분자의 미분 − 분자 × 분모의 미분",
    body: `
      <div class="eq">${tex(String.raw`\left(\frac{f}{g}\right)' = \frac{f'g - f g'}{g^2}, \quad g \ne 0`)}</div>
      <p class="lede">순서가 중요합니다. 분자의 두 항을 서로 바꾸면 부호가 바뀝니다.</p>
      <p><b>예.</b> <i>q</i>(<i>x</i>) = (3<i>x</i> + 1)/(<i>x</i>² + 1): <i>f</i> = 3<i>x</i> + 1, <i>f</i> ′ = 3, <i>g</i> = <i>x</i>² + 1, <i>g</i> ′ = 2<i>x</i>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q'(x) &= \frac{3(x^2+1) - (3x+1)(2x)}{(x^2+1)^2} \\ &= \frac{-3x^2 - 2x + 3}{(x^2+1)^2}\end{aligned}`)}</div>
      <p><i>x</i> = ${M.QUOT.at}에서: <i>q</i> ′(1) = (3·2 − 4·2)/2² = ${tex.inline(fr(M.dq(M.QUOT.at)))}. 도함수끼리 나눈 3/(2·1) = 3/2은 부호까지 틀렸습니다.</p>
      <p>파란 곡선이 <i>q</i> ′입니다. 접선이 수평인 곳, 즉 꼭대기(<i>x</i> = ${f(M.QPEAK, 3)})와 바닥(<i>x</i> = ${f(M.QLOW, 3)})에서 0을 지납니다.</p>`,
    cam: { target: [ST.quot, 1, 0], az: -6, el: 3, dist: 24 }, lit: 'dquot', look: {}, scene: 'quot',
    fig: "q와 그 기울기 q′",
  },
  {
    kicker: '2.10', title: "탄젠트, 코탄젠트, 시컨트, 코시컨트", sub: "사인, 코사인과 몫의 미분법으로부터",
    body: `
      <p class="lede">각각을 사인과 코사인의 몫으로 쓰고 2.9를 이용하세요. tan <i>x</i> = sin <i>x</i>/cos <i>x</i>의 분자는 cos <i>x</i> · cos <i>x</i> − sin <i>x</i> · (−sin <i>x</i>)입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(\tan x)' &= \frac{\cos^2 x + \sin^2 x}{\cos^2 x} \\ &= \frac{1}{\cos^2 x} = \sec^2 x\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>tan <i>x</i></td><td>cot <i>x</i></td><td>sec <i>x</i></td><td>csc <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>sec² <i>x</i></td><td>−csc² <i>x</i></td><td>sec <i>x</i> tan <i>x</i></td><td>−csc <i>x</i> cot <i>x</i></td></tr>
      </table>
      <p>“co-”가 붙은 함수에는 마이너스 부호가 붙습니다.</p>
      <p>그림에서 tan <i>x</i>는 ±π/2의 점근선 사이에서 증가하며 기울기가 0인 곳이 없습니다. 기울기 sec² <i>x</i>(파란색)는 1보다 작아지지 않고, <i>x</i> = 0에서만 1입니다. <i>x</i> = π/4에서 기울기는 sec²(π/4) = ${f(M.sec2(Math.PI / 4), 0)}입니다.</p>
      <p><b>예.</b> <i>x</i> = π/3에서 (sec <i>x</i>)′ = sec(π/3) tan(π/3) = 2√3 ≈ ${f(Math.tan(Math.PI / 3) / Math.cos(Math.PI / 3), 3)}.</p>`,
    cam: { target: [ST.tan, 0.75, 0], az: -6, el: 3, dist: 25.5 }, lit: 'sec2', look: {}, scene: 'tan',
    fig: "tan x와 그 기울기 sec² x",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const F = (x, n = 3) => f(x, n);
const failFacts = k => s => {
  const h = M.diffH(s.c), fn = M.FAILS.find(x => x.key === k).f;
  return [['h', F(h)], ["좌측 할선의 기울기", F(M.leftSlope(fn, h), 2)], ["우측 할선의 기울기", F(M.rightSlope(fn, h), 2)]];
};
export const PLATES = {
  fcurve: { text: "f(x) = x³/3 − x는 증가하다가 x = −1에서 방향을 바꿔 감소하고, x = 1에서 다시 방향을 바꿔 증가합니다.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f(x)', F(M.g(x))]]; } },
  ftangent: { text: "접선은 곡선과 한 점에서 만나며 그 점에서 곡선과 같은 기울기를 가집니다. 접선의 기울기는 그 x에서의 도함수입니다.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ["기울기 f′(x) = x² − 1", F(M.dg(x))], ["따라서 f는", Math.abs(M.dg(x)) < 0.02 ? 'turning' : M.dg(x) > 0 ? 'increasing' : 'decreasing']]; } },
  fderiv: { text: "함수로서의 도함수: 각 x에서의 높이가 그 x에서 f의 기울기입니다. f가 방향을 바꾸는 x = ±1에서 0이고, f가 감소하는 그 사이에서는 음수입니다.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f′(x)', F(M.dg(x))]]; } },
  sgraph: { text: "수레의 위치 s(t) = t² 미터. 가파를수록 빠릅니다. P는 t = 1 s를 나타냅니다.", facts: () => [['P', '(1, 1)'], ['s′(t)', '2t'], ['s′(1)', "2 m/s"]] },
  secant: { text: "할선은 P와 h초 뒤의 Q를 잇습니다. 기울기는 그 구간의 평균 속도 2 + h입니다. h가 작아지면 할선은 접선으로 회전해 갑니다.", facts: s => { const h = M.secH(s.c); return [['h', `${F(h)} s`], ["Δs", `${F(M.s(1 + h) - M.s(1))} m`], ["기울기 Δs/h", `${F(M.secSlope(h))} m/s`]]; } },
  stangent: { text: "P에서의 접선: 할선의 극한입니다. 기울기 2 m/s는 t = 1 s 순간의 수레의 속도입니다.", facts: () => [['slope', "2.000 m/s"], ['line', "s = 1 + 2(t − 1)"]] },
  formula: { text: "표는 T = 22 + 68e^(−t/10)에서 얻었으며, 22 °C의 방을 향한 뉴턴의 냉각입니다. 표만 있으면 이 곡선은 알 수 없습니다.", facts: () => [["T′(7)의 정확한 값", `${F(M.dT(M.COOL.at))} °C/min`]] },
  data: { text: "다섯 개의 측정값. 그 사이는 측정되지 않았으므로 기울기는 추정할 수밖에 없습니다.", facts: () => M.TABLE.map(([x, y]) => [`T(${x})`, `${y.toFixed(1)} °C`]) },
  chord: { text: "7의 양쪽에서 가장 가까운 t = 5와 t = 9의 측정값을 잇는 할선. 그 기울기가 T′(7)의 추정값입니다.", facts: () => [['slope', `(${M.Tread(9).toFixed(1)} − ${M.Tread(5).toFixed(1)})/4`], ["T′(7) ≈", `${f(M.ESTIMATE)} °C/min`]] },
  symm: { text: "t = 7을 중심으로 7 − h에서 7 + h까지의 할선. h = 2일 때 표의 할선이 되고, h가 작아지면 접선이 됩니다.", facts: s => { const h = M.coolH(s.c); return [['h', `${F(h)} min`], ["[T(7+h) − T(7−h)]/2h", `${F(M.symDiff(M.T, M.COOL.at, h))} °C/min`], ['T′(7)', `${F(M.dT(M.COOL.at))} °C/min`]]; } },
  corner: { text: "y = |x|. 연속이지만 기울기는 왼쪽에서 −1, 오른쪽에서 1입니다. 할선이 일치하지 않으므로 0에서 도함수가 없습니다.", facts: failFacts('corner') },
  cusp: { text: "y = x^(2/3). 연속이며, 양쪽이 서로 반대 방향에서 수직으로 접근하고 기울기는 −∞와 +∞로 갑니다.", facts: failFacts('cusp') },
  vert: { text: "y = x^(1/3). 연속이며 양쪽 할선이 모두 수직이 됩니다. 접선은 있지만 기울기가 무한대이므로 f′(0)은 없습니다.", facts: failFacts('vert') },
  jump: { text: "도약: f(0) = 0이지만 0의 바로 왼쪽에서 그래프는 1 근처입니다. 연속이 아니므로 미분가능하지 않고, 왼쪽 할선은 한없이 커집니다.", facts: failFacts('jump') },
  cube: { text: "한 변이 x = 2인 정육면체: 부피 x³ = 8.", facts: () => [['x', '2'], ['x³', '8']] },
  slabs: { text: "x × x × Δx인 판 세 개: 합하면 3x²Δx로, 새 부피 중 Δx에 비례하는 부분입니다. Δx로 나누면 3x².", facts: s => { const dx = M.cubeDx(s.c); return [["Δx", F(dx)], ['3x²Δx', F(3 * 4 * dx)], ['ΔV/Δx', F(M.cubeRate(dx))], ['3x²', `${M.cubeSlope}`]]; } },
  rods: { text: "x × Δx × Δx인 막대 세 개. Δx로 나눠도 Δx가 남으므로 극한에서 사라집니다.", facts: s => { const dx = M.cubeDx(s.c); return [['3x(Δx)²', F(3 * 2 * dx * dx, 4)], ["÷ Δx", F(6 * dx, 4)]]; } },
  corner3: { text: "모서리의 정육면체, 모든 변이 Δx: (Δx)³. Δx로 나누면 (Δx)²이 되어 극한에서 사라집니다.", facts: s => { const dx = M.cubeDx(s.c); return [['(Δx)³', F(dx ** 3, 4)]]; } },
  u: { text: "u(x) = x²/2: 기울기 x.", facts: s => { const x = M.sumX(s.c); return [['x', F(x)], ['u′(x)', F(M.du(x))]]; } },
  v: { text: "v(x) = 3 − x: 어디서나 기울기가 −1인 직선. 3은 높이를 정할 뿐 기울기를 정하지 않습니다.", facts: () => [['v′(x)', '−1']] },
  uv: { text: "u + v = x²/2 − x + 3. 각 x에서 그 접선의 기울기는 나머지 두 기울기의 합입니다.", facts: s => { const x = M.sumX(s.c); return [['u′', F(M.du(x))], ['v′', F(M.dv(x))], ["(u + v)′", F(M.du(x) + M.dv(x))]]; } },
  sin: { text: "y = sin x의 접선. 기울기는 cos x입니다.", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["sin x", F(Math.sin(x))], ['slope', F(Math.cos(x))]]; } },
  cos: { text: "파란 점의 높이는 같은 x에서 sin x의 기울기입니다. 그 경로는 y = cos x입니다.", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["cos x", F(Math.cos(x))]]; } },
  exp: { text: "y = eˣ: 모든 점에서 기울기가 높이와 같습니다. 회색 수직선이 높이이고, 빨간 접선이 그 기울기를 가집니다.", facts: s => { const a = M.expA(s.c); return [['x', F(a)], ['eˣ', F(Math.exp(a))], ['slope', F(Math.exp(a))]]; } },
  ln: { text: "y = ln x는 y = eˣ을 y = x에 대해 대칭이동한 것이며, 이때 각 기울기 m은 1/m이 됩니다. 따라서 x에서 ln x의 기울기는 1/x입니다.", facts: s => { const a = M.expA(s.c), x = Math.exp(a); return [['x', F(x)], ["ln x", F(a)], ["기울기 1/x", F(1 / x)]]; } },
  area: { text: `변이 f(2) = ${M.PROD.f}, g(2) = ${M.PROD.g}인 직사각형: 넓이는 곱 f·g = ${M.PROD.f * M.PROD.g}입니다.`, facts: () => [['f·g', `${M.PROD.f * M.PROD.g}`]] },
  stripG: { text: "f는 그대로, g는 Δg = g′Δx만큼 증가: 띠 f·Δg. Δx당 f·g′.", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['f·Δg', F(M.PROD.f * M.PROD.dg * dx)], ['f·g′', `${M.PROD.f * M.PROD.dg}`]]; } },
  stripF: { text: "g는 그대로, f는 Δf = f′Δx만큼 증가: 띠 g·Δf. Δx당 g·f′.", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['g·Δf', F(M.PROD.g * M.PROD.df * dx)], ['g·f′', `${M.PROD.g * M.PROD.df}`]]; } },
  cornerFG: { text: "모서리 Δf·Δg = f′g′(Δx)². Δx로 나눠도 Δx가 남으므로 극한에서 사라집니다.", facts: s => { const dx = M.prodDx(s.c); return [['Δf·Δg', F(M.PROD.df * M.PROD.dg * dx * dx, 4)], ['ΔA/Δx', F(M.prodRate(dx))], ['limit', `${M.PROD_RATE}`]]; } },
  quot: { text: "q = (3x + 1)/(x² + 1)과 그 접선.", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q(x)', F(M.q(x))], ['q′(x)', F(M.dq(x))]]; } },
  dquot: { text: "몫의 미분법으로 구한 q′. q가 증가하는 곳에서 양수, 꼭대기와 바닥에서 0, 감소하는 곳에서 음수입니다.", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q′(x)', F(M.dq(x))]]; } },
  tan: { text: "y = tan x = sin x / cos x, cos x = 0인 곳에서는 정의되지 않습니다. 점근선 사이에서 항상 증가합니다.", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["tan x", F(Math.tan(x))], ['slope', F(M.sec2(x))]]; } },
  sec2: { text: "sec² x = 1/cos² x, tan x의 기울기. 1보다 작아지지 않습니다.", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["sec² x", F(M.sec2(x))]]; } },
};
