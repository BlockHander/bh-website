// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, live } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -5e-10 ? '−' : '') + Math.abs(x).toFixed(n);
const ti = s => tex.inline(s), td = s => `<div class="eq">${tex(s)}</div>`;
const al = (...rows) => td(String.raw`\begin{aligned}${rows.join(String.raw`\\`)}\end{aligned}`);   // a working, one step per line
const R = String.raw;
const sums = Object.fromEntries(M.KINDS.map(k => [k, M.sum(k, M.N2)]));
const legs = M.TABLE.t.slice(1).map((t, i) => (t - M.TABLE.t[i]) * (M.TABLE.r[i] + M.TABLE.r[i + 1]) / 2);

export const PAGES = [
  {
    kicker: "6단원", title: "적분", sub: "조각을 더하기",
    body: `
      <p class="lede">도함수는 변하는 양을 그 변화율로 뜯어 봅니다. 적분은 그것을 다시 합칩니다. 변화율 × 폭을 조각마다 더해 전체 양을 구합니다.</p>
      <p>그림은 ${ti("x = 0")}부터 ${ti('4')}까지 ${ti(R`y = 1 + \tfrac{x^2}{4}`)} 아래에 직사각형을 세웁니다. 각 직사각형은 높이 × 폭이며, 모두 합치면 영역을 거의 채웁니다. ${M.N0}개일 때 합은 ${f(M.sum('right', M.N0), 3)}, ${M.NS.at(-1)}개일 때는 ${f(M.sum('right', M.NS.at(-1)), 3)}이고, 극한에서는 정확히 넓이인 ${ti(R`\tfrac{28}{3}`)} ≈ ${f(M.EXACT, 3)}이 됩니다.</p>
      <p>이 단원에서는 변화율 그래프 아래의 넓이가 무엇을 뜻하는지, 합으로 그 넓이를 어림하는 방법, 그 합의 극한으로서의 정적분, 넓이를 부정적분으로 바꿔 주는 미적분학의 기본 정리, 그리고 부정적분을 구하는 방법(기본 공식, 치환과 대수적 변형, BC에서는 부분적분, 부분분수, 이상적분)을 배웁니다.</p>
    `,
    cam: { target: [ST.riemann + 0.3, 0.2, 0], az: -34, el: 16, dist: 25 }, lit: 'slabsR', look: { open: 1 }, scene: 'open',
    fig: "넓이를 채우는 직사각형",
  },
  {
    kicker: '6.1', title: "변화량의 누적", sub: "비율 × 시간을 더한 것",
    body: `
      <p class="lede">변화율이 일정하면 변화량은 변화율 × 시간이며, 이는 변화율 그래프 아래 직사각형의 넓이입니다. 변화율이 변해도 변화량은 여전히 그래프 아래의 넓이입니다.</p>
      <p>입자가 직선을 따라 ${ti(R`0 \le t \le 5`)} 동안 속도 ${ti(R`v(t) = t(4 - t)`)} m/s로 움직입니다. 한 축은 m/s, 다른 축은 s이므로 넓이의 단위는 미터입니다.</p>
      <table class="data">
        <tr><th>구간</th><th>넓이</th><th>의미</th></tr>
        <tr><td>0초에서 4초, 위쪽</td><td>${ti(R`\tfrac{32}{3}`)} ≈ ${f(M.FWD1)}</td><td>앞으로 ${f(M.FWD1)} m</td></tr>
        <tr><td>4초에서 5초, 아래쪽</td><td>${ti(R`\tfrac{7}{3}`)} ≈ ${f(M.BACK1)}</td><td>뒤로 ${f(M.BACK1)} m</td></tr>
      </table>
      <p>축 아래의 넓이는 음의 변화량으로 셉니다. <b>변위</b>는 ${f(M.FWD1)} − ${f(M.BACK1)} = ${f(M.DISP1)} m이고, <b>이동 거리</b>는 둘 다 양수로 더하여 ${f(M.FWD1)} + ${f(M.BACK1)} = ${f(M.DIST1)} m입니다.</p>
      <p>수직선 위의 빨간 점은 지금까지의 부호 있는 넓이를 항상 가리킵니다. 그래프가 축 위에 있는 동안은 앞으로 가다가, ${ti("t = 4")}에서 ${ti('v')}의 부호가 바뀌면 되돌아옵니다.</p>`,
    cam: { target: [ST.flow + 0.5, -1.3, 0], az: -4, el: 4, dist: 33 }, lit: 'track', look: {}, scene: 'flow',
    fig: "속도, 그리고 그것이 쌓여 만드는 이동 거리",
  },
  {
    kicker: '6.2', title: "리만 합", sub: "직사각형과 사다리꼴",
    body: `
      <p class="lede">넓이를 어림하려면 ${ti("[a, b]")}을(를) 여러 조각으로 나누고, 각 조각 위에 직사각형이나 사다리꼴을 얹어 넓이를 더합니다.</p>
      <p>${ti('[0, 4]')}에서 ${ti(R`f(x) = 1 + \tfrac{x^2}{4}`)} 아래, 너비 1인 조각 ${M.N2}개 (정확한 넓이 ${f(M.EXACT, 3)}):</p>
      <table class="data">
        <tr><th>합</th><th>각 조각의 높이</th><th>값</th><th></th></tr>
        <tr><td>왼쪽</td><td>왼쪽 끝에서 ${ti('f')}</td><td>${f(sums.left)}</td><td>과소</td></tr>
        <tr><td>오른쪽</td><td>오른쪽 끝에서 ${ti('f')}</td><td>${f(sums.right)}</td><td>과대</td></tr>
        <tr><td>중점</td><td>가운데에서 ${ti('f')}</td><td>${f(sums.midpoint)}</td><td>과소</td></tr>
        <tr><td>사다리꼴</td><td>양 끝의 평균</td><td>${f(sums.trapezoid)}</td><td>과대</td></tr>
      </table>
      <p>${ti('f')}은(는) <b>증가</b>하므로 왼쪽 합은 실제보다 작고 오른쪽 합은 큽니다. 또 <b>아래로 볼록</b>하므로 사다리꼴은 곡선 위에 놓이고 중점 합은 너무 작습니다. (감소하거나 위로 볼록이면 반대입니다.)</p>
      <p>표의 간격이 다를 수도 있습니다. 각각의 간격을 그대로 사용하세요. 물이 ${ti('R(t)')} L/min으로 들어옵니다:</p>
      <table class="data"><tr><th>${ti('t')} (min)</th>${M.TABLE.t.map(t => `<td>${t}</td>`).join('')}</tr><tr><th>${ti('R(t)')}</th>${M.TABLE.r.map(r => `<td>${r}</td>`).join('')}</tr></table>
      <p>너비 ${M.TABLE.t.slice(1).map((t, i) => t - M.TABLE.t[i]).join(', ')}인 사다리꼴: ${legs.join(' + ')} = ${f(M.tableSum('trapezoid'), 1)} 리터.</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: -6, el: 4, dist: 22 }, lit: 'slabsR', look: { cyc: 1 }, scene: 'cycle',
    fig: "좌합, 우합, 중점합, 사다리꼴 공식",
  },
  {
    kicker: '6.3', title: "정적분", sub: "합의 극한",
    body: `
      <p class="lede">조각이 더 많고 얇을수록 어림이 정확해집니다. 정적분은 조각이 한없이 얇아질 때 합이 다가가는 값입니다.</p>
      <p>${ti(R`\Delta x = \tfrac{b-a}{n}`)}, ${ti(R`x_i = a + i\,\Delta x`)}일 때 시그마 기호로 나타낸 오른쪽 합:</p>
      ${td(R`\int_a^b f(x)\,dx = \lim_{n\to\infty} \sum_{i=1}^{n} f(x_i)\,\Delta x`)}
      <p>연속인 ${ti('f')}에서는 극한이 존재하며, 왼쪽 합, 오른쪽 합, 중점 합 모두 그 값에 도달합니다. ${ti('[0, 4]')}에서 ${ti(R`1 + \tfrac{x^2}{4}`)} 아래:</p>
      <table class="data"><tr><th>${ti('n')}</th>${[4, 16, 64].map(n => `<td>${n}</td>`).join('')}<td>→ ∞</td></tr>
        <tr><th>오른쪽 합</th>${[4, 16, 64].map(n => `<td>${f(M.sum('right', n), 3)}</td>`).join('')}<td>${f(M.EXACT, 3)}</td></tr></table>
      <p>각 부분을 맞춰 보며 극한을 거꾸로 읽어 보세요:</p>
      ${td(R`\lim_{n\to\infty} \sum_{i=1}^{n} \Big(1 + \frac14\Big(\frac{4i}{n}\Big)^2\Big)\frac{4}{n}`)}
      <p>${ti(R`\Delta x = \tfrac4n`)}은(는) ${ti("b - a = 4")}을(를), ${ti(R`x_i = \tfrac{4i}{n}`)}은(는) ${ti("a = 0")}을(를) 뜻하므로 ${ti(R`\int_0^4 \big(1 + \tfrac{x^2}{4}\big)\,dx`)}입니다. 대신 ${ti("a = 1")}에서 시작하면 ${ti(R`x_i = 1 + \tfrac{4i}{n}`)}이고, 같은 합은 ${ti(R`\int_1^5 \big(1 + \tfrac{(x-1)^2}{4}\big)\,dx`)}입니다.</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: 8, el: 6, dist: 22 }, lit: 'slabsR', look: {}, scene: 'refine',
    fig: "조각을 두 배로 늘리기",
  },
  {
    kicker: '6.4', title: "누적 함수", sub: "미적분의 기본 정리, 1부",
    body: `
      <p class="lede">위끝을 움직이면 적분이 함수가 됩니다. 지금까지 쌓인 넓이입니다.</p>
      <p>위쪽 그래프는 ${ti('f')}입니다. ${ti('[-2, 2]')}에서 반지름 2인 반원이고, 이어서 ${ti('(4, -2)')}와(과) ${ti('(6, 0)')}까지 선분이 이어집니다. 그 아래는 ${ti(R`g(x) = \int_{-2}^{x} f(t)\,dt`)}입니다.</p>
      <p>${ti('h')}만큼 더 나아가면 넓이는 약 ${ti(R`f(x)\,h`)}만큼 늘어납니다. ${ti('g')}은(는) ${ti('f(x)')}의 비율로 증가합니다. 이것이 <b>미적분의 기본 정리</b>입니다:</p>
      ${td(R`\frac{d}{dx}\int_a^x f(t)\,dt = f(x)`)}
      <p>따라서 ${ti(R`g(2) = 2\pi`)}(원판의 절반)이고 ${ti(R`g'(1) = f(1) = \sqrt3`)}입니다. ${ti('g')}에 대한 파란 접선의 기울기는 ${ti('f(x)')}입니다.</p>
      <p>위끝이 함수 ${ti('u(x)')}이면 연쇄 법칙에 의해 인수 ${ti(R`u'(x)`)}이(가) 붙습니다. ${ti(R`h(x) = \int_{-2}^{x^2} f(t)\,dt`)}의 경우:</p>
      ${al(R`h'(x) &= f(x^2)\cdot 2x`, R`h'(1) &= 2f(1) = 2\sqrt3 \approx ${f(M.H1, 3)}`)}`,
    cam: { target: [ST.acc, 0.35, 0], az: -4, el: 3, dist: 35 }, lit: 'tangentG', look: {}, scene: 'acc',
    fig: "지금까지의 넓이와 그 기울기",
  },
  {
    kicker: '6.5', title: "누적 함수 읽기", sub: "f가 g에 대해 알려 주는 것",
    body: `
      <p class="lede">${ti(R`g' = f`)}이므로 ${ti('f')}의 그래프는 ${ti('g')}의 기울기를 나타내는 그래프이며, 도함수 단원에서 배운 모든 것을 여기서 읽어 낼 수 있습니다.</p>
      <table class="data">
        <tr><th>${ti('f')}의 그래프가</th><th>${ti('g')}은(는)</th></tr>
        <tr><td>축 위에 있다</td><td>증가한다</td></tr>
        <tr><td>+에서 −로 넘어간다</td><td>극댓값을 갖는다</td></tr>
        <tr><td>증가한다 (${ti(R`g'' = f' > 0`)})</td><td>아래로 볼록하다</td></tr>
        <tr><td>방향이 바뀐다 (${ti('f')}의 최댓값 또는 최솟값)</td><td>변곡점에 있다</td></tr>
      </table>
      <p>여기서 ${ti('g')}은(는) ${ti('(-2, 2)')}에서 증가하고 ${ti('(2, 6)')}에서 감소하며, 최댓값은 ${ti(R`g(2) = 2\pi \approx ${f(2 * Math.PI)}`)}입니다. 절대 최솟값은 양 끝 ${ti("g(-2) = 0")}과(와) ${ti(R`g(6) = 2\pi - 4 \approx ${f(M.gS(6))}`)}을(를) 비교합니다. 그 값은 0이고 ${ti("x = -2")}에서 나타납니다.</p>
      <p>${ti('f')}은(는) ${ti('(-2, 0)')}와(과) ${ti('(4, 6)')}에서 증가하며, ${ti('g')}에서는 아래로 볼록하고, ${ti('(0, 4)')}에서는 감소하며 위로 볼록합니다. ${ti("x = 0")}와(과) ${ti('4')}에서 ${ti('f')}이(가) 방향을 바꾸는 점이 ${ti('g')}의 변곡점입니다.</p>`,
    cam: { target: [ST.acc, 0.35, 0], az: 5, el: 3, dist: 35 }, lit: 'features', look: { feat: 1 }, scene: 'acc',
    fig: "최댓값과 굽은 곳",
  },
  {
    kicker: '6.6', title: "정적분의 성질", sub: "나누기, 뒤집기, 상수배",
    body: `
      <p class="lede">정적분은 부호 있는 넓이처럼 더해지고, 상수배가 되고, 방향을 바꾸면 부호가 바뀝니다.</p>
      <table class="data">
        <tr><td>${ti(R`\int_a^a f = 0`)}</td><td>너비가 없으면 넓이도 없다</td></tr>
        <tr><td>${ti(R`\int_b^a f = -\int_a^b f`)}</td><td>적분 구간을 뒤집으면 부호가 바뀐다</td></tr>
        <tr><td>${ti(R`\int_a^c f + \int_c^b f = \int_a^b f`)}</td><td>이웃한 조각은 더한다</td></tr>
        <tr><td>${ti(R`\int_a^b (kf \pm g) = k\!\int_a^b f \pm \int_a^b g`)}</td><td>상수와 합은 밖으로 나온다</td></tr>
      </table>
      <p>이 분할은 모든 ${ti('c')}에 대해 성립합니다. 그림에서 ${ti('c')}이(가) 움직여도 빨간 조각과 파란 조각의 합은 항상 같습니다.</p>
      <p>이 ${ti('f')}에서 반원은 ${ti(R`\int_{-2}^{2} f = 2\pi`)}, 아래의 삼각형은 ${ti(R`\int_{2}^{6} f = -\tfrac12(4)(2) = -4`)}이므로 ${ti(R`\int_{-2}^{6} f = 2\pi - 4 \approx ${f(M.intS(-2, 6))}`)}이고 ${ti(R`\int_{6}^{2} f = 4`)}입니다. 상수배와 합을 적용하면:</p>
      ${al(R`\int_{-2}^{6} (3f + 1)\,dx &= 3(2\pi - 4) + 8`, R`&= 6\pi - 4 \approx ${f(M.SCALED)}`)}
      <p>상수 1의 적분은 1이 아니라 구간의 너비 8입니다.</p>`,
    cam: { target: [ST.prop + 0.1, -1, 0], az: -3, el: 3, dist: 25 }, lit: 'splitC', look: {}, scene: 'prop',
    fig: "임의의 c에서 나누기",
  },
  {
    kicker: '6.7', title: "미적분의 기본 정리, 2부", sub: "부정적분으로 구하는 넓이",
    body: `
      <p class="lede">넓이를 정확히 구할 때 합의 극한은 필요 없습니다. 어떤 부정적분이든 쓸 수 있습니다. ${ti(R`F' = f`)}이고 ${ti('f')}이(가) ${ti("[a, b]")}에서 연속이면,</p>
      ${td(R`\int_a^b f(x)\,dx = F(b) - F(a)`)}
      <p>이유: ${ti(R`G(x) = \int_a^x f`)}은(는) (1부에 의한) 하나의 부정적분이며 ${ti("G(a) = 0")}입니다. 다른 부정적분은 ${ti("G + C")}이고, ${ti('C')}은(는) 차에서 상쇄됩니다.</p>
      ${al(R`\int_1^2 x^2\,dx &= \Big[\frac{x^3}{3}\Big]_1^2`, R`&= \frac83 - \frac13 = \frac73 \approx ${f(M.FTC7, 3)}`)}
      <p>그림에서 ${ti('x^2')} 아래의 빨간 넓이는 ${ti("x = 1")}에서부터 커지고, 오른쪽의 빨간 증가량 ${ti('F(b) - F(a)')}도 함께 커집니다. 곡선 ${ti(R`\tfrac{x^3}{3} + C`)}은(는) ${ti('C')}이(가) 바뀌면 위아래로 움직이지만, 증가량은 변하지 않습니다.</p>
      <p>반대로 읽으면 <b>순변화량 정리</b>, ${ti(R`F(b) = F(a) + \int_a^b F'(x)\,dx`)}입니다. ${ti(`F(1) = ${M.T7.F1}`)}이고 ${ti(R`F'(x) = x^2`)}이면 ${ti(R`F(2) = ${M.T7.F1} + \tfrac73 = \tfrac{22}{3}`)}입니다.</p>`,
    cam: { target: [ST.ftc - 0.4, 0.3, 0], az: -3, el: 3, dist: 25 }, lit: 'rise', look: {}, scene: 'ftc',
    fig: "넓이는 증가량이다",
  },
  {
    kicker: '6.8', title: "부정적분", sub: "도함수를 되돌리기",
    body: `
      <p class="lede">${ti(R`\int f(x)\,dx = F(x) + C`)}은(는) ${ti(R`F' = f`)}을(를) 뜻합니다. ${ti("+ C")}이(가) 중요합니다. ${ti('F')}을(를) 위아래로 옮긴 것은 모두 도함수가 같기 때문입니다.</p>
      <table class="data">
        <tr><td>${ti(R`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C,\ n \ne -1`)}</td><td>${ti(R`\int \frac1x\,dx = \ln|x| + C`)}</td></tr>
        <tr><td>${ti(R`\int e^x\,dx = e^x + C`)}</td><td>${ti(R`\int a^x\,dx = \frac{a^x}{\ln a} + C`)}</td></tr>
        <tr><td>${ti(R`\int \cos x\,dx = \sin x + C`)}</td><td>${ti(R`\int \sin x\,dx = -\cos x + C`)}</td></tr>
        <tr><td>${ti(R`\int \sec^2 x\,dx = \tan x + C`)}</td><td>${ti(R`\int \sec x\tan x\,dx = \sec x + C`)}</td></tr>
        <tr><td>${ti(R`\int \frac{dx}{1+x^2} = \arctan x + C`)}</td><td>${ti(R`\int \frac{dx}{\sqrt{1-x^2}} = \arcsin x + C`)}</td></tr>
      </table>
      <p>합과 상수배는 항별로 적분합니다:</p>
      ${td(R`\int (x^2 - 1)\,dx = \frac{x^3}{3} - x + C`)}
      <p>그림에는 그 곡선족의 다섯 곡선이 그려져 있습니다. 모든 ${ti('x')}에서 접선은 평행하며 기울기는 모두 ${ti("x^2 - 1")}입니다. 높이만 다릅니다. 조건 하나가 더 있으면 곡선 하나가 정해집니다. ${ti(`F(0) = ${M.C8}`)}이(가) ${ti(`C = ${M.C8}`)}이면 빨간 곡선입니다.</p>`,
    cam: { target: [ST.family + 0.2, 0, 0], az: 3, el: 3, dist: 25 }, lit: 'family', look: {}, scene: 'family',
    fig: "하나의 기울기, 여러 높이",
  },
  {
    kicker: '6.9', title: "치환적분", sub: "연쇄 법칙을 거꾸로",
    body: `
      <p class="lede">연쇄 법칙에 따르면 ${ti(R`\frac{d}{dx}F(g(x)) = f(g(x))\,g'(x)`)}입니다. 따라서 피적분함수가 이런 꼴이면 ${ti("u = g(x)")}, ${ti(R`du = g'(x)\,dx`)}로 놓습니다:</p>
      ${td(R`\int f(g(x))\,g'(x)\,dx = \int f(u)\,du`)}
      <p>적분 구간도 ${ti('x')}의 값에서 ${ti('u')}의 값으로 바꿉니다. ${ti("u = x^2")}일 때:</p>
      ${al(R`&\int_0^{\sqrt{\pi/2}} 2x\cos(x^2)\,dx`, R`&= \int_0^{\pi/2} \cos u\,du`, R`&= \sin\tfrac\pi2 - \sin 0 = 1`)}
      <p>이유: ${ti('x')}에서 너비 ${ti('dx')}인 띠는 ${ti("u = x^2")}에서 너비 ${ti(R`du = 2x\,dx`)}로 늘어난 띠가 됩니다. 인수 ${ti('2x')}이(가) 바로 그 늘어난 비율이므로 파란 띠들의 넓이가 같고 빨간 넓이도 함께 채워집니다.</p>
      <p>빠진 상수는 보충할 수 있지만, ${ti(R`\int x\cos(x^2)\,dx = \tfrac12\sin(x^2) + C`)}. 빠진 ${ti('x')}은(는) 보충할 수 없습니다.</p>`,
    cam: { target: [ST.sub + 0.25, -0.1, 0], az: -3, el: 3, dist: 25 }, lit: 'strips', look: {}, scene: 'sub',
    fig: "x와 u로 나타낸 같은 넓이",
  },
  {
    kicker: '6.10', title: "나눗셈과 완전제곱식", sub: "고쳐 쓴 다음 적분하기",
    body: `
      <p class="lede">어떤 유리함수는 그대로는 어느 공식에도 맞지 않습니다. 먼저 약간의 대수 계산으로 맞는 꼴로 바꿉니다. <b>다항식의 나눗셈</b>은 분자의 차수가 분모의 차수 이상일 때 씁니다:</p>
      ${td(R`\frac{x^2+2x+2}{x+1} = (x + 1) + \frac{1}{x+1}`)}
      ${al(R`&\int_0^2 \frac{x^2+2x+2}{x+1}\,dx`, R`&= \Big[\frac{x^2}{2} + x + \ln|x+1|\Big]_0^2`, R`&= 4 + \ln 3 \approx ${f(M.DIV10, 3)}`)}
      <p>위 그림에서 ${ti("x + 1")} 위의 빨간 층이 떨어져 나옵니다. 그것은 ${ti(R`\tfrac{1}{x+1}`)}뿐입니다.</p>
      <p><b>완전제곱식 만들기</b>는 분모가 실근이 없는 이차식일 때 쓰며, 그다음 ${ti(R`\int \frac{du}{u^2 + a^2} = \frac1a\arctan\frac ua`)}:</p>
      ${al(R`\int_{-1}^{1} \frac{4\,dx}{(x+1)^2 + 4} &= \Big[2\arctan\frac{x+1}{2}\Big]_{-1}^{1}`, R`&= 2\cdot\frac\pi4 = \frac\pi2`)}
      <p>아래 그림: ${ti(R`\tfrac{4}{x^2+4}`)}이(가) 왼쪽으로 1만큼 이동하여 ${ti(R`\tfrac{4}{x^2+2x+5}`)}이(가) 됩니다. 완전제곱식 만들기는 평행이동입니다.</p>`,
    cam: { target: [ST.div + 0.6, 0.55, 0], az: -3, el: 3, dist: 28 }, lit: 'quotient', look: {}, scene: 'div',
    fig: "몫과 나머지, 그리고 평행이동",
  },
  {
    kicker: "6.11 · BC", title: "부분적분", sub: "곱의 미분법을 거꾸로",
    body: `
      <p class="lede">곱의 미분법 ${ti(R`(uv)' = u'v + uv'`)}을(를) 적분하여 정리하면</p>
      ${td(R`\int u\,dv = uv - \int v\,du`)}
      <p>${ti('u')}은(는) 미분하면 간단해지게, ${ti('dv')}은(는) 적분하기 쉽게 고릅니다. ${ti(R`\int_0^1 xe^x\,dx`)}에서는 ${ti("u = x")}, ${ti(R`dv = e^x dx`)}로 놓으면 ${ti("du = dx")}, ${ti(R`v = e^x`)}이고:</p>
      ${al(R`\int_0^1 x e^x\,dx &= \big[x e^x\big]_0^1 - \int_0^1 e^x\,dx`, R`&= e - (e - 1) = 1`)}
      <p>그림은 ${ti(R`(u, v) = (x, e^x)`)}을(를) 나타냅니다. 곡선은 직사각형 ${ti('uv')}을(를) 아래쪽 ${ti(R`\int v\,du`)}(빨강)와 옆쪽 ${ti(R`\int u\,dv`)}(파랑)으로 나눕니다. ${ti("x = 1")}에서 ${ti("(e - 1) + 1 = e")}입니다.</p>
      <p>같은 선택이 ${ti(R`\int x\cos x\,dx = x\sin x + \cos x + C`)}에도 통합니다. ${ti(R`\int \ln x\,dx`)}에서는 ${ti(R`u = \ln x`)}, ${ti("dv = dx")}로 놓습니다.</p>`,
    cam: { target: [ST.parts + 0.15, 0.1, 0], az: -3, el: 3, dist: 22 }, lit: 'rectP', look: {}, scene: 'parts',
    fig: "곡선으로 나뉜 uv",
  },
  {
    kicker: "6.12 · BC", title: "부분분수", sub: "나눈 다음 로그 취하기",
    body: `
      <p class="lede">분모가 서로 다른 일차식의 곱으로 인수분해되면, 함수는 간단한 분수들로 나뉘고 각각은 로그로 적분됩니다.</p>
      ${al(R`\frac{3}{x(x+3)} &= \frac{A}{x} + \frac{B}{x+3}`, R`3 &= A(x+3) + Bx`)}
      <p>항 하나를 없애도록 ${ti('x')}을(를) 고릅니다. ${ti("x = 0")}이면 ${ti("3 = 3A")}이므로 ${ti("A = 1")}이고, ${ti("x = -3")}이면 ${ti("3 = -3B")}이므로 ${ti("B = -1")}입니다.</p>
      ${al(R`&\int_1^3 \Big(\frac1x - \frac{1}{x+3}\Big)dx`, R`&= \Big[\ln\frac{x}{x+3}\Big]_1^3 = \ln\frac12 - \ln\frac14`, R`&= \ln 2 \approx ${f(M.PF12, 3)}`)}
      <p>그림에서 빨간 ${ti(R`\tfrac1x`)}와(과) 파란 ${ti(R`-\tfrac{1}{x+3}`)}은(는) 높이마다 더해져 검은 곡선이 됩니다. 빨간 막대는 올라가고, 파란 막대는 내려와서 곡선 위에서 끝납니다. 회색 넓이는 ${ti(R`\ln 2`)}입니다. (분자의 차수가 분모의 차수보다 작지 않으면 먼저 나눕니다.)</p>`,
    cam: { target: [ST.pf + 0.35, 0.3, 0], az: -3, el: 3, dist: 22 }, lit: 'pieceA', look: {}, scene: 'pf',
    fig: "두 개의 간단한 조각, 하나의 곡선",
  },
  {
    kicker: "6.13 · BC", title: "이상적분", sub: "끝없는 영역인데 넓이는 유한할까?",
    body: `
      <p class="lede">무한 구간에서의 적분이나 발산하는 함수의 적분은 극한으로 정의합니다. 극한이 존재하면 적분이 <b>수렴</b>한다고 하고, 존재하지 않으면 <b>발산</b>한다고 합니다.</p>
      ${al(R`\int_1^\infty \frac{dx}{x^2} &= \lim_{b\to\infty}\Big(1 - \frac1b\Big) = 1`, R`\int_1^\infty \frac{dx}{x} &= \lim_{b\to\infty} \ln b = \infty`)}
      <p>두 곡선은 비슷해 보이지만, 아래 그림에서 지금까지의 빨간 넓이는 1에서 더 이상 늘지 않는 반면 파란 넓이는 계속 커집니다. ${ti(`b = ${M.B13}`)}에서 둘은 ${f(M.area2(M.B13), 3)}와 ${f(M.area1(M.B13), 3)}이고, ${ti(R`\ln b`)}는 천천히 커질 뿐 어떤 한계도 넘어섭니다. 일반적으로 ${ti(R`\int_1^\infty x^{-p}\,dx`)}는 ${ti("p > 1")}일 때에만 수렴합니다.</p>
      <p>함수가 끝점에서 유계가 아닐 때는 그 점에서 극한을 취합니다.</p>
      ${td(R`\int_0^1 \frac{dx}{\sqrt x} = \lim_{a\to 0^+}\big(2 - 2\sqrt a\big) = 2`)}`,
    cam: { target: [ST.improper + 0.3, -0.45, 0], az: -3, el: 3, dist: 27 }, lit: 'tally', look: {}, scene: 'improper',
    fig: "한 넓이는 수렴하고, 다른 하나는 수렴하지 않는다",
  },
  {
    kicker: '6.14', title: "적분 방법 고르기", sub: "먼저 피적분함수를 살펴보세요",
    body: `
      <p class="lede">적분하기 전에 피적분함수의 꼴을 살펴보세요. 대개 어떤 방법을 쓸지 알려 줍니다.</p>
      <table class="data">
        <tr><th>피적분함수</th><th>방법</th><th>부정적분</th><th>${ti(R`\int_0^3`)}</th></tr>
        ${M.PICK.map(p => `<tr><td>${ti(p.tex)}</td><td>${p.how}</td><td>${ti(p.anti)}</td><td>${f(p.val, 3)}</td></tr>`).join('')}
      </table>
      <p>다음 순서로 확인하세요. 기본 공식(필요하면 전개한 뒤), 함수와 그 안쪽 함수의 도함수의 곱, 분자의 차수 ≥ 분모의 차수인 유리함수, 실근이 없는 이차식 분모, BC에서는 서로 다른 종류의 함수의 곱이나 서로 다른 일차식 인수를 갖는 분모입니다.</p>
      <p>비슷해 보이는 경우를 주의하세요. ${ti(R`\frac{2x}{x^2+1}`)}는 치환적분(로그)이지만, ${ti(R`\frac{1}{x^2+1}`)}는 아크탄젠트입니다.</p>`,
    cam: { target: [ST.pick + 0.2, 0.4, 0], az: -3, el: 3, dist: 22 }, lit: 'integrand', look: {}, scene: 'pick',
    fig: "여섯 가지 피적분함수, 여섯 가지 방법",
  },
];

const f3 = x => f(x, 3);
export const PLATES = {
  // opener, 6.2, 6.3
  curveR: { text: "적분하는 함수 f(x) = 1 + x²/4, 구간 [0, 4]. 이 구간에서 증가하고 아래로 볼록하여, 어느 합이 과대 추정되는지 결정합니다. 그 아래 정확한 넓이는 28/3입니다.", facts: () => [['f(0), f(4)', '1, 5'], ['antiderivative', "x + x³/12"], ["정확한 넓이", f3(M.EXACT)]] },
  slabsR: { text: "각 직사각형은 합의 한 항으로, 높이와 너비 Δx의 곱입니다. 높이는 구간의 왼쪽 끝, 오른쪽 끝 또는 가운데에서 정하고, 사다리꼴은 양 끝을 모두 씁니다. 구간을 더 잘게 나눌수록 오차는 줄어듭니다.", facts: s => {
    const k = live.cyc ? M.kindAt(s.c) : 'right', n = live.cyc ? M.N2 : live.open ? M.N0 : M.nAt(s.c), v = M.sum(k, n);
    return [['kind', k], ['n', `${n}`], ["Δx", f3(4 / n)], ['sum', f3(v)], ['exact', f3(M.EXACT)], ['error', f3(v - M.EXACT)]]; } },
  // 6.1
  rate: { text: "속도 v(t) = t(4 − t) m/s. 축 위에서는 입자가 앞으로, 아래에서는 뒤로 움직입니다. 축 아래의 넓이를 음수로 셀 때 그 아래 넓이가 변위입니다.", facts: () => [["0–4초의 넓이", `+${f3(M.FWD1)} m`], ["4–5초의 넓이", `−${f3(M.BACK1)} m`], ['displacement', `${f3(M.DISP1)} m`], ['distance', `${f3(M.DIST1)} m`]] },
  now: { text: "넓이를 쓸어 온 순간입니다. 여기서의 변화율은 넓이, 즉 위치가 변하는 빠르기입니다.", facts: s => { const t = M.flowT(s.c); return [['t', `${f(t)} s`], ['v(t)', `${f(M.v1(t))} m/s`], ["지금까지의 넓이", `${f3(M.X1(t))} m`]]; } },
  track: { text: "입자의 위치: 0부터 지금까지의 부호 있는 넓이입니다. v > 0인 동안 앞으로 가다가 t = 4에서 멈추고 되돌아옵니다.", facts: s => { const t = M.flowT(s.c), x = M.X1(t), d = t <= 4 ? x : M.FWD1 + (M.FWD1 - x); return [['t', `${f(t)} s`], ['position', `${f3(x)} m`], ["지금까지 이동한 거리", `${f3(d)} m`]]; } },
  // 6.4–6.5
  fGraph: { text: "f: 원점이 중심이고 반지름이 2인 반원, 그다음 (2, 0)에서 (4, −2)까지의 선분, 다시 (6, 0)까지 올라가는 선분. 축 위의 넓이는 g에 더해지고, 아래의 넓이는 빼집니다.", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['f(x)', f3(M.fS(x))], ["위쪽 넓이", '2π'], ["아래쪽 넓이", '4']]; } },
  gGraph: { text: "g(x) = ∫ f(t) dt (−2부터 x까지), 지금까지의 부호 있는 넓이입니다. 회색은 전체 그래프, 빨간색은 지금까지 쓸어 온 부분입니다.", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['g(x)', f3(M.gS(x))], ['g(−2), g(2), g(6)', `0, ${f3(2 * Math.PI)}, ${f3(M.gS(6))}`]]; } },
  tangentG: { text: "x에서 g의 접선입니다. 기울기는 f(x)이고, 위 그래프에서 바로 읽을 수 있습니다. 미적분의 기본정리 d/dx ∫ f(t) dt = f(x)입니다.", facts: s => { const x = M.accX(s.c), h = 1e-4; return [['x', f(x)], ["g의 기울기 (수치)", f3((M.gS(x + h) - M.gS(x - h)) / (2 * h))], ['f(x)', f3(M.fS(x))]]; } },
  features: { text: "g는 f가 양수에서 음수로 바뀌는 곳(x = 2)에서 최댓값을 갖고, f가 꺾이는 곳(x = 0은 f의 최고점, x = 4는 f의 최저점)에서 변곡점을 갖습니다.", facts: () => [['max', `g(2) = 2π ≈ ${f3(2 * Math.PI)}`], ['inflection', `g(0) = π ≈ ${f3(Math.PI)}`], ['inflection', `g(4) = 2π − 2 ≈ ${f3(M.gS(4))}`], ["절대 최솟값", "g(−2) = 0"]] },
  // 6.6
  fProp: { text: "같은 f: 반원, 그다음 축 아래의 삼각형.", facts: () => [["−2에서 2까지의 ∫", `2π ≈ ${f3(2 * Math.PI)}`], ["2에서 6까지의 ∫", '−4'], ["−2에서 6까지의 ∫", `2π − 4 ≈ ${f3(M.intS(-2, 6))}`]] },
  splitC: { text: "[−2, 6]을 c에서 나눕니다. −2부터 c까지의 적분(빨강)과 c부터 6까지의 적분(파랑)을 더하면 c가 어디에 있든 전체와 같습니다.", facts: s => { const c = M.propC(s.c), l = M.intS(-2, c), r = M.intS(c, 6); return [['c', f(c)], ["−2에서 c까지의 ∫", f3(l)], ["c에서 6까지의 ∫", f3(r)], ['sum', f3(l + r)]]; } },
  // 6.7
  fFtc: { text: "f(x) = x². 빨간 넓이는 a = 1부터 b까지입니다.", facts: s => { const b = M.ftcB(s.c); return [['b', f(b)], ["넓이 (심프슨)", f3(M.simpson(M.f7, 1, Math.max(b, 1)))]]; } },
  FFtc: { text: "F(x) = x³/3 + C. 어떤 C든 x²의 부정적분이 되며, 그림은 C를 계속 바꿉니다.", facts: s => [["현재의 C", f(M.ftcC(s.c))], ['F′(x)', 'x²']] },
  rise: { text: "x = a에서 x = b까지 F의 증가량입니다. f 아래의 넓이와 같고, 양 끝을 똑같이 올리는 C는 상쇄됩니다.", facts: s => { const b = M.ftcB(s.c), C = M.ftcC(s.c); return [['F(a)', f3(M.F7(1) + C)], ['F(b)', f3(M.F7(b) + C)], ['F(b) − F(a)', f3(M.F7(b) - M.F7(1))], ["b = 2일 때", `7/3 ≈ ${f3(M.FTC7)}`]]; } },
  // 6.8
  family: { text: "x² − 1의 부정적분은 상수만큼 다릅니다. 각각 x³/3 − x를 위아래로 옮긴 것입니다. 어떤 x에서든 접선은 서로 평행합니다.", facts: s => { const x = M.famX(s.c); return [['x', f(x)], ["각각의 기울기", f3(M.f8(x))], ["표시된 C", '−2, −1, 0, 1, 2']] } },
  picked: { text: "초기 조건이 하나를 정합니다. F(0) = 1이면 0 − 0 + C = 1이므로 F(x) = x³/3 − x + 1입니다.", facts: s => { const x = M.famX(s.c); return [['F(x)', "x³/3 − x + 1"], ['F(0)', '1'], [`F(${f(x)})`, f3(M.F8(x) + 1)]]; } },
  // 6.9
  xSide: { text: "x로 쓴 원래의 적분: 0부터 √(π/2)까지 2x cos(x²).", facts: s => { const x = M.subX(s.c); return [['x', f3(x)], ["지금까지의 넓이", f3(M.simpson(M.h9, 0, x))]]; } },
  uSide: { text: "u = x² 치환 후: 0부터 π/2까지 cos u. 지금까지의 넓이는 sin u입니다.", facts: s => { const x = M.subX(s.c); return [["u = x²", f3(x * x)], ["지금까지의 넓이, sin u", f3(Math.sin(x * x))]]; } },
  strips: { text: "x에서 너비 dx인 띠가 u에서는 어디에 놓이는지 보세요. x²에서 너비는 (x + dx)² − x² ≈ 2x dx입니다. 더 높고 좁아지거나 더 낮고 넓어지지만 넓이는 같습니다.", facts: s => { const x = M.subX(s.c), x2 = Math.min(x + M.DX9, M.XB9); return [["x에서의 폭", f3(x2 - x)], ["u에서의 폭", f3(x2 * x2 - x * x)], ["x에서의 넓이", f3(M.simpson(M.h9, x, x2, 40))], ["u에서의 넓이", f3(Math.sin(x2 * x2) - Math.sin(x * x))]]; } },
  // 6.10
  quotient: { text: "긴 나눗셈: (x² + 2x + 2) ÷ (x + 1) = x + 1, 나머지 1. 파란 직선은 몫 x + 1이고, 빨간 층은 1/(x + 1)입니다.", facts: () => [["∫₀² (x + 1)", '4'], ["∫₀² 1/(x + 1)", `ln 3 ≈ ${f3(Math.log(3))}`], ['total', f3(M.DIV10)]] },
  square: { text: "x² + 2x + 5 = (x + 1)² + 4이므로 이 곡선은 4/(u² + 4)를 왼쪽으로 1만큼 옮긴 것이고, 적분하면 아크탄젠트가 됩니다.", facts: s => [["현재의 평행이동", f(M.shift10(s.c))], ["−1에서 1까지의 ∫", `π/2 ≈ ${f3(M.SQV10)}`]] },
  // 6.11
  curveP: { text: "x가 0에서 1까지 변할 때 (u, v) = (x, eˣ)이 그리는 곡선입니다.", facts: s => { const x = M.partsS(s.c); return [['x', f3(x)], ['u', f3(x)], ['v', f3(Math.exp(x))]]; } },
  rectP: { text: "꼭짓점이 (u, v)인 직사각형의 넓이는 uv입니다. 곡선은 이를 ∫ v du(빨강, 곡선 아래)와 ∫ u dv(파랑, 곡선 옆)로 나눕니다. 부분적분을 그림으로 본 것입니다.", facts: s => { const x = M.partsS(s.c); return [['uv', f3(x * Math.exp(x))], ["∫ v du", f3(M.vdu(x))], ["∫ u dv", f3(M.udv(x))], ['sum', f3(M.vdu(x) + M.udv(x))]]; } },
  // 6.12
  fPf: { text: "피적분함수 3/(x(x + 3))는 두 조각의 합입니다. 1부터 3까지의 회색 넓이는 ln 2입니다.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['f(x)', f3(M.f12(x))], ["1에서 3까지의 ∫", `ln 2 ≈ ${f3(M.PF12)}`]]; } },
  pieceA: { text: "1/x: 3 = A(x + 3) + Bx에 x = 0을 넣어 구한 A = 1인 조각 A/x입니다.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['1/x', f3(M.pA12(x))], ["1에서 3까지의 ∫", `ln 3 ≈ ${f3(Math.log(3))}`]]; } },
  pieceB: { text: "−1/(x + 3): x = −3을 넣어 구한 B = −1인 조각 B/(x + 3)입니다.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ["−1/(x + 3)", f3(M.pB12(x))], ["1에서 3까지의 ∫", `−ln (6/4) ≈ ${f3(-Math.log(1.5))}`]]; } },
  // 6.13
  inv1: { text: "y = 1/x. 1부터 b까지의 넓이는 ln b로 한없이 커집니다. ∫ (1부터 ∞까지)는 발산합니다.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area1(b))], ["b → ∞일 때", '∞']]; } },
  inv2: { text: "y = 1/x². 1부터 b까지의 넓이는 1 − 1/b로 1을 넘지 않습니다. ∫ (1부터 ∞까지)는 1로 수렴합니다.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area2(b))], ["b → ∞일 때", '1']]; } },
  tally: { text: "b에 대한 함수로 본 두 넓이입니다. 1 − 1/b는 빨간 선 1에 다가가고, ln b는 계속 올라갑니다.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ["1 − 1/b", f3(M.area2(b))], ["ln b", f3(M.area1(b))], ["b = 1000일 때", `${f3(M.area2(1000))}, ${f3(M.area1(1000))}`]]; } },
  // 6.14
  integrand: { text: "피적분함수가 하나씩 차례로 다음 함수로 변합니다. 색칠한 넓이는 0부터 3까지의 적분입니다.", facts: s => { const p = M.PICK[M.pickAt(s.c).i]; return [['method', p.how], ["0에서 3까지의 ∫", f3(p.val)]]; } },
};
