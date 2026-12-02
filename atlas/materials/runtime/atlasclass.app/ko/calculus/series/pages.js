// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole unit is AP Calculus BC only.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const T = s => tex(s), ti = s => tex.inline(s);
let HARM10 = 1; for (let s = 1; s <= 10; s += 1 / ++HARM10);   // the first n with Hₙ > 10

export const PAGES = [
  {
    kicker: "10장", title: "무한급수", sub: "끝없이 더하고, 값에 도달하기",
    body: `
      <p class="lede">무한급수는 무한히 많은 수를 더한 것입니다. 그래도 합이 유한할 수 있습니다. 누적 합이 한 수에 가까워지면, 그 수가 급수의 합입니다.</p>
      <p>탑은 ${M.GA}, 2, 4/3, 8/9, …의 판을 쌓은 것으로, 각 판은 바로 아래 판의 3분의 2 높이입니다. 마지막 판은 없지만, 탑은 ${M.GSUM}에 이르지 못하면서 ${M.GSUM}에는 얼마든지 가까워집니다.</p>
      <p>이 단원에서는 무한한 합이 언제 존재하는지(수렴 판정법들), 부분합이 그 합에서 얼마나 떨어져 있을 수 있는지(오차 한계)를 다룹니다. 그다음 생각을 뒤집어, e<sup><i>x</i></sup>나 sin <i>x</i> 같은 함수를 끝없이 이어지는 다항식인 멱급수로 나타냅니다.</p>
      <p>이 단원 전체가 AP Calculus BC에만 해당합니다.</p>`,
    cam: { target: [-0.2, 2.45, 0], az: 24, el: 12, dist: 25 }, lit: 'tower', look: { full: 1 }, scene: 'tower',
    fig: "항들의 탑과 그 아래의 합",
  },
  {
    kicker: '10.1', title: "수렴급수와 발산급수", sub: "합은 극한이다",
    body: `
      <p class="lede"><i>n</i>번째 <b>부분합</b> <i>S<sub>n</sub></i> = <i>a</i><sub>1</sub> + <i>a</i><sub>2</sub> + ⋯ + <i>a<sub>n</sub></i>은 보통의 유한한 합입니다. ${ti(String.raw`\lim_{n\to\infty} S_n = S`)}이면 급수 ${ti(String.raw`\sum a_n`)}는 <i>S</i>로 <b>수렴</b>한다고 합니다. 부분합이 유한한 극한을 갖지 않으면 <b>발산</b>합니다.</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n(n+1)}`)}를 봅시다. 각 항은 ${ti(String.raw`\frac1n - \frac1{n+1}`)}으로 나뉘므로 모든 부분합의 가운데 부분이 서로 소거됩니다.</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_n &= \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \cdots \\ &\quad + \left(\tfrac1n - \tfrac1{n+1}\right) \\ &= 1 - \frac{1}{n+1} \end{aligned}`)}</div>
      <p>따라서 <i>S</i><sub>4</sub> = ${f(M.teleS(4))}, <i>S</i><sub>99</sub> = ${f(M.teleS(99))}이고, <i>S<sub>n</sub></i> → ${M.TELE_SUM}입니다. 이 급수는 ${M.TELE_SUM}로 수렴합니다.</p>
      <p>${ti(String.raw`\sum_{n=0}^{\infty} (-1)^n`)}의 부분합은 1, 0, 1, 0, …으로 한 값에 가까워지지 않으므로 발산합니다. 부분합이 한없이 커지는 ${ti(String.raw`\sum n`)}도 발산합니다.</p>`,
    cam: { target: [SC.tele, 2.1, 0], az: -8, el: 6, dist: 25 }, lit: 'teleSums', look: {}, scene: 'tele',
    fig: "1로 올라가는 부분합",
  },
  {
    kicker: '10.2', title: "등비급수", sub: "매번 같은 공비",
    body: `
      <p class="lede"><b>등비급수</b>는 각 항에 같은 공비 <i>r</i>을 곱해 다음 항을 얻습니다: <i>a</i> + <i>ar</i> + <i>ar</i>² + ⋯. |<i>r</i>| &lt; 1일 때에만 수렴하며, 이때</p>
      <div class="eq">${T(String.raw`\sum_{n=0}^{\infty} a r^n = \frac{a}{1-r}, \qquad |r| < 1`)}</div>
      <p>이유는 다음과 같습니다. ${ti(String.raw`S_N = a\,\frac{1-r^N}{1-r}`)}이고, <i>r<sup>N</sup></i> → 0이 되는 것은 |<i>r</i>| &lt; 1일 때뿐입니다. |<i>r</i>| ≥ 1이면 항이 0으로 줄어들지 않아 급수가 발산합니다.</p>
      <p>탑은 ${ti(String.raw`\sum_{n=0}^{\infty} 3\left(\tfrac23\right)^n`)}입니다. <i>a</i> = ${M.GA}, <i>r</i> = 2/3이므로 합은 ${ti(String.raw`\frac{3}{1 - 2/3} = ${M.GSUM}`)}입니다.</p>
      <table class="data">
        <tr><th><i>N</i>개 판</th><td>1</td><td>2</td><td>3</td><td>5</td><td>10</td></tr>
        <tr><th><i>S<sub>N</sub></i></th>${[1, 2, 3, 5, 10].map(N => `<td>${f(M.geoS(N))}</td>`).join('')}</tr>
      </table>
      <p><i>a</i>는 항상 <b>첫째</b> 항입니다. ${ti(String.raw`\sum_{n=1}^{\infty} 3\left(\tfrac23\right)^n`)}은 2에서 시작하므로 합은 ${ti(String.raw`\frac{2}{1-2/3} = ${M.GSUM1}`)}입니다.</p>`,
    cam: { target: [-0.4, 2.45, 0], az: -6, el: 5, dist: 24 }, lit: 'ceiling', look: {}, scene: 'tower',
    fig: "Σ 3(2/3)ⁿ = 9",
  },
  {
    kicker: '10.3', title: "n번째 항 판정법", sub: "줄어들지 않는 항",
    body: `
      <p class="lede">급수의 항이 0에 가까워지지 않으면 급수는 발산합니다. ${ti(String.raw`\lim_{n\to\infty} a_n \ne 0`)}이거나 극한이 존재하지 않으면 ${ti(String.raw`\sum a_n`)}은 발산합니다.</p>
      <p>이유는 다음과 같습니다. 부분합이 <i>S</i>로 수렴한다면 ${ti(String.raw`a_n = S_n - S_{n-1} \to S - S = 0`)}입니다.</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{2n+1}`)}을 봅시다. 항이 ${ti(String.raw`\lim \frac{n}{2n+1} = \frac12 \ne 0`)}에 가까워지므로 발산합니다. 그림에서 새 항은 매번 거의 ½씩 더해지고(파란 막대가 일정한 높이를 유지합니다), 부분합은 곧은 경사를 따라 올라갑니다. <i>S</i><sub>16</sub> = ${f(M.sum(M.nth, 16))}이고 상한이 없습니다.</p>
      <p>이 판정법은 <b>발산</b>만 증명할 수 있습니다. <i>a<sub>n</sub></i> → 0이면 아무것도 알 수 없습니다. 1/<i>n</i> → 0이지만 ${ti(String.raw`\sum \frac1n`)}은 발산하고(10.5), 1/<i>n</i>² → 0이고 ${ti(String.raw`\sum \frac1{n^2}`)}은 수렴합니다. 빠른 확인으로 먼저 쓰고, 그다음 다른 판정법을 사용하세요.</p>`,
    cam: { target: [SC.nth, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'nthTerms', look: {}, scene: 'nth',
    fig: "½에 가까워지며 일정해지는 항",
  },
  {
    kicker: '10.4', title: "적분 판정법", sub: "급수와 넓이",
    body: `
      <p class="lede"><i>f</i>가 <i>x</i> ≥ 1에서 양수이고 연속이며 감소하고 <i>a<sub>n</sub></i> = <i>f</i>(<i>n</i>)이면, ${ti(String.raw`\sum_{n=1}^{\infty} a_n`)}과 ${ti(String.raw`\int_1^{\infty} f(x)\,dx`)}은 함께 수렴하거나 함께 발산합니다.</p>
      <p>항 <i>n</i>을 [<i>n</i> − 1, <i>n</i>] 위의 너비 1인 막대로 그립니다. <i>f</i>가 감소하므로 2, 3, 4, … 번째 막대는 1부터 시작하는 곡선 아래에 들어가고, 그래서 유한한 넓이가 이 막대들을 모두 담습니다. 반대로 넓이가 무한이면 막대들을 담고도 남습니다.</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty}\frac{1}{n^2+1}`)}를 봅시다. [1, ∞)에서 <i>f</i>(<i>x</i>) = 1/(<i>x</i>² + 1)은 양수이고 연속이며 감소하고,</p>
      <div class="eq">${T(String.raw`\begin{aligned} \int_1^{\infty}\frac{dx}{x^2+1} &= \lim_{b\to\infty}\Big[\arctan x\Big]_1^b \\ &= \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4} \end{aligned}`)}</div>
      <p>적분값이 유한하므로 급수는 수렴합니다. 적분값이 합은 <b>아닙니다</b>. 막대들은 합을 ${ti(String.raw`\frac{\pi}{4}`)}와 ${ti(String.raw`\frac12 + \frac{\pi}{4}`)} 사이로만 한정합니다. 즉 ${f(M.IT_LO, 3)} &lt; <i>S</i> &lt; ${f(M.IT_HI, 3)}입니다. (실제로 <i>S</i> ≈ ${f(M.IT_SUM, 3)}입니다.)</p>`,
    cam: { target: [SC.integral, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'itBars', look: {}, scene: 'integral',
    fig: "y = 1/(x² + 1) 아래의 막대",
  },
  {
    kicker: '10.5', title: "조화급수와 p-급수", sub: "p > 1일 때 수렴",
    body: `
      <p class="lede"><b><i>p</i>-급수</b> ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n^p}`)}는 <i>p</i> &gt; 1이면 수렴하고 <i>p</i> ≤ 1이면 발산합니다.</p>
      <p>적분 판정법에서 따라 나옵니다. ${ti(String.raw`\int_1^{\infty} x^{-p}\,dx`)}이 유한한 것은 <i>p</i> &gt; 1일 때뿐입니다.</p>
      <p><b>조화급수</b>는 <i>p</i> = 1인 경우입니다. ${ti(String.raw`\sum \frac1n = 1 + \frac12 + \frac13 + \cdots`)}은 항이 0으로 가지만 발산합니다. 부분합(빨강)은 ln <i>n</i>처럼 매우 느리게 커져서 <i>H</i><sub>40</sub> = ${f(M.harmS(40))}이고 10을 넘으려면 ${HARM10.toLocaleString('en-US')}개의 항이 필요합니다. 하지만 멈추지 않고 계속 커집니다.</p>
      <p><i>p</i> = 2는 수렴합니다(파랑). <i>S</i><sub>40</sub> = ${f(M.baselS(40), 3)}이고 합은 ${ti(String.raw`\frac{\pi^2}{6}`)} = ${f(M.ZETA2, 3)}입니다.</p>
      <table class="data">
        <tr><th>급수</th><th><i>p</i></th><th></th></tr>
        <tr><td>${ti(String.raw`\sum 1/\sqrt n`)}</td><td>1/2</td><td>발산</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n^{1.01}`)}</td><td>1.01</td><td>수렴</td></tr>
        <tr><td>${ti(String.raw`\sum 1/(n\sqrt n)`)}</td><td>3/2</td><td>수렴</td></tr>
      </table>`,
    cam: { target: [SC.pser, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'harm', look: {}, scene: 'pser',
    fig: "p = 1과 p = 2, 마흔 개의 항",
  },
  {
    kicker: '10.6', title: "비교 판정법", sub: "알고 있는 급수와 비교하기",
    body: `      <p class="lede"><b>직접 비교판정법.</b> 0 ≤ <i>a<sub>n</sub></i> ≤ <i>b<sub>n</sub></i>일 때, ${ti(String.raw`\sum b_n`)}이(가) 수렴하면 ${ti(String.raw`\sum a_n`)}도 수렴하고, ${ti(String.raw`\sum a_n`)}이(가) 발산하면 ${ti(String.raw`\sum b_n`)}도 발산합니다.</p>
      <p>${ti(String.raw`\frac{1}{n^2+3} < \frac{1}{n^2}`)}이고, ${ti(String.raw`\sum \frac{1}{n^2}`)}은(는) 수렴하므로(<i>p</i>급수), ${ti(String.raw`\sum \frac{1}{n^2+3}`)}도 수렴합니다. 모든 빨간 막대가 파란 막대 안에 들어갑니다.</p>
      <p><b>극한 비교판정법.</b> <i>a<sub>n</sub></i>, <i>b<sub>n</sub></i> &gt; 0이고 ${ti(String.raw`\lim \frac{a_n}{b_n} = L`)}이며 0 &lt; <i>L</i> &lt; ∞이면, 두 급수는 함께 수렴하거나 함께 발산합니다.</p>
      <p>${ti(String.raw`\frac{1}{2^n - 1}`)}은(는) ${ti(String.raw`\frac1{2^n}`)}보다 <b>크므로</b>, 수렴하는 ${ti(String.raw`\sum \frac{1}{2^n}`)}과의 직접 비교로는 아무것도 증명할 수 없습니다. 하지만</p>
      <div class="eq">${T(String.raw`\lim_{n\to\infty} \frac{1/(2^n-1)}{1/2^n} = \lim_{n\to\infty} \frac{2^n}{2^n - 1} = 1`)}</div>
      <p>은(는) 양수이고 유한하므로 ${ti(String.raw`\sum \frac{1}{2^n-1}`)}도 수렴합니다. 항의 지배적인 부분과 비교하세요. 등비급수나 <i>p</i>급수가 됩니다.</p>`,
    cam: { target: [SC.cmp, 2.1, 0], az: -10, el: 7, dist: 24 }, lit: 'cmpA', look: {}, scene: 'cmp',
    fig: "1/(n² + 3)은 1/n² 안에 들어감",
  },
  {
    kicker: '10.7', title: "교대급수 판정법", sub: "부호가 번갈아 바뀌는 급수",
    body: `      <p class="lede"><i>b<sub>n</sub></i> &gt; 0인 교대급수 ${ti(String.raw`\sum (-1)^{n+1} b_n`)}은(는) <i>b<sub>n</sub></i>이 감소하고 ${ti(String.raw`\lim_{n\to\infty} b_n = 0`)}이면 수렴합니다.</p>
      <p>각 걸음은 직전과 반대 방향이고 더 짧으므로, 부분합은 점점 좁아지는 폭으로 한 수 주위를 오르내리며 그 수에 가까워집니다.</p>
      <p>교대조화급수 1 − ½ + ⅓ − ¼ + ⋯를 봅시다. 여기서 <i>b<sub>n</sub></i> = 1/<i>n</i>은 0으로 감소하므로 수렴합니다. (합은 ln(1 + <i>x</i>)의 급수로부터 ln 2 ≈ ${f(M.LN2, 4)}입니다.)</p>
      <table class="data">
        <tr><th><i>n</i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th><i>S<sub>n</sub></i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${f(M.altS(n), 3)}</td>`).join('')}</tr>
      </table>
      <p>세 조건을 모두 확인하세요. 부호가 교대로 바뀜, 크기가 감소함(어떤 <i>n</i>부터이면 충분), 극한이 0임. <i>b<sub>n</sub></i>이 0으로 가지 않으면 이 판정법을 쓰지 마세요. 제<i>n</i>항 판정법에 따라 급수는 발산합니다.</p>`,
    cam: { target: [SC.alt, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'altSums', look: {}, scene: 'alt',
    fig: "지그재그로 ln 2에 다가가기",
  },
  {
    kicker: '10.8', title: "비율 판정법", sub: "각 항을 앞의 항과 비교하기",
    body: `      <p class="lede">${ti(String.raw`L = \lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|`)}라고 하자. <i>L</i> &lt; 1이면 급수는 (절대)수렴하고, <i>L</i> &gt; 1이거나 <i>L</i> = ∞이면 발산하며, <i>L</i> = 1이면 판정할 수 없습니다.</p>
      <p><i>L</i> &lt; 1이면 항은 결국 공비가 1보다 작은 등비급수 이상으로 빠르게 줄어듭니다.</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{3^n}`)}을(를) 봅시다.</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{n+1}{3^{n+1}}\cdot\frac{3^n}{n} = \frac{n+1}{3n} \to \frac13`)}</div>
      <p><i>L</i> = ⅓ &lt; 1이므로 급수는 수렴합니다(합은 ${f(M.RAT_SUM)}). 빨간 점은 비율 ${f(M.ratQ(1), 3)}, ${f(M.ratQ(2), 3)}, ${f(M.ratQ(3), 3)}, …이며, 1에 있는 회색 선보다 훨씬 아래인 ⅓에 가까워집니다.</p>
      <p>비율판정법은 <i>n</i>!이나 3<sup><i>n</i></sup> 같은 팩토리얼과 거듭제곱에 적합합니다. <i>p</i>급수에는 통하지 않습니다. ${ti(String.raw`\sum\frac1n`)}과 ${ti(String.raw`\sum\frac1{n^2}`)}은 모두 <i>L</i> = 1이지만, 하나는 발산하고 다른 하나는 수렴합니다.</p>`,
    cam: { target: [SC.ratio, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'ratQ', look: {}, scene: 'ratio',
    fig: "비가 ⅓에 가까워짐",
  },
  {
    kicker: '10.9', title: "절대수렴과 조건수렴", sub: "부호를 두었을 때와 없앴을 때",
    body: `      <p class="lede">${ti(String.raw`\sum |a_n|`)}이(가) 수렴하면 ${ti(String.raw`\sum a_n`)}은(는) <b>절대수렴</b>합니다. 절대수렴하면 수렴합니다. 수렴하지만 ${ti(String.raw`\sum |a_n|`)}은(는) 발산하는 급수는 <b>조건수렴</b>합니다.</p>
      <p>교대조화급수는 수렴하지만(교대급수 판정법), 각 항의 크기는 발산하는 조화급수를 이룹니다. 따라서 조건수렴합니다.</p>
      <table class="data">
        <tr><th>30항 이후</th><th></th></tr>
        <tr><td>${ti(String.raw`\sum (-1)^{n+1}/n`)} (파랑)</td><td>${f(M.altS(30), 3)} → ln 2</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n`)} (빨강)</td><td>${f(M.harmS(30), 3)} → ∞</td></tr>
      </table>
      <p>${ti(String.raw`\sum 1/n^2`)}이(가) 수렴하므로 ${ti(String.raw`\sum (-1)^{n+1}/n^2`)}은(는) 절대수렴합니다.</p>
      <p>그러므로 먼저 ${ti(String.raw`\sum |a_n|`)}을(를) 판정하세요. 수렴하면 절대수렴입니다. 아니면 부호가 있는 급수를 판정하고, 그것이 수렴하면 조건수렴입니다.</p>`,
    cam: { target: [SC.abs, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'condSums', look: {}, scene: 'abs',
    fig: "부호가 있을 때와 없을 때",
  },
  {
    kicker: '10.10', title: "교대급수의 오차 한계", sub: "오차는 다음 항보다 크지 않다",
    body: `      <p class="lede">교대급수가 교대급수 판정법의 조건을 만족하면, <i>n</i>항에서 멈췄을 때의 오차는 많아야 처음 빠진 항의 크기입니다.</p>
      <div class="eq">${T(String.raw`|S - S_n| \le b_{n+1}`)}</div>
      <p>합은 항상 이웃한 두 부분합 <i>S<sub>n</sub></i>과 <i>S</i><sub><i>n</i>+1</sub> 사이(파란 띠)에 있으며, 둘의 차는 정확히 <i>b</i><sub><i>n</i>+1</sub>입니다.</p>
      <p>1 − ½ + ⅓ − ¼ + ⋯의 경우:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_4 &= 1 - \tfrac12 + \tfrac13 - \tfrac14 = \tfrac{7}{12} \\ |S - S_4| &\le b_5 = \tfrac15 \end{aligned}`)}</div>
      <p><i>S</i><sub>4</sub> ≈ ${f(M.ERR_S, 4)}이고, 실제 오차는 ln 2 − 7/12 = ${f(M.ERR_TRUE, 4)}으로 ${f(M.ERR_BOUND, 1)} 이내입니다. 다음 항 +⅕는 양수이므로 <i>S</i><sub>4</sub>는 실제 값보다 작습니다.</p>
      <p>오차를 ${M.ERR_TOL} 이내로 하려면 ${ti(String.raw`\frac{1}{n+1} \le ${M.ERR_TOL}`)}이어야 하므로 <i>n</i> = ${M.ERR_NEED}항이 필요합니다.</p>`,
    cam: { target: [SC.alt, 2.2, 0], az: -6, el: 5, dist: 24 }, lit: 'altBand', look: { err: 1 }, scene: 'alt',
    fig: "S는 S₄와 S₅ 사이에 있다",
  },
  {
    kicker: '10.11', title: "테일러 다항식", sub: "한 점에서 도함수를 일치시키기",
    body: `      <p class="lede"><i>x</i> = <i>a</i>에서 <i>f</i>의 <i>n</i>차 테일러 다항식은 <i>a</i>에서 <i>f</i>와 그 1계부터 <i>n</i>계까지의 도함수 값이 같습니다.</p>
      <div class="eq">${T(String.raw`P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k`)}</div>
      <p>즉 ${ti(String.raw`f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots`)}입니다. (<i>x</i> − <i>a</i>)<sup><i>k</i></sup>의 계수는 <i>k</i>계 도함수를 <i>k</i>!로 나눈 값입니다. <i>a</i> = 0에서는 매클로린 다항식이라고도 합니다.</p>
      <p>0에서 <i>f</i>(<i>x</i>) = e<sup><i>x</i></sup>을 봅시다. 모든 도함수가 e<sup><i>x</i></sup>이므로 모든 <i>f</i><sup>(<i>k</i>)</sup>(0) = 1입니다.</p>
      <div class="eq">${T(String.raw`P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}`)}</div>
      <p><i>x</i> = 1에서 <i>P</i><sub>3</sub>(1) = 8/3 ≈ ${f(M.TP, 4)}이고, e ≈ ${f(M.TE, 4)}입니다. 그림에서 차수가 오를 때마다(빨강) e<sup><i>x</i></sup>에 0 주변의 더 넓은 구간에서 가까워지고, 0에서 멀수록 가장 어긋납니다.</p>`,
    cam: { target: [SC.taylor, 2.5, 0], az: -8, el: 6, dist: 25 }, lit: 'taylorP', look: {}, scene: 'taylor',
    fig: "eˣ의 테일러 다항식",
  },
  {
    kicker: '10.12', title: "라그랑주 오차 한계", sub: "Pₙ이 얼마나 벗어날 수 있는가",
    body: `      <p class="lede"><i>a</i>와 <i>x</i> 사이의 모든 <i>z</i>에 대해 |<i>f</i><sup>(<i>n</i>+1)</sup>(<i>z</i>)| ≤ <i>M</i>이면</p>
      <div class="eq">${T(String.raw`|f(x) - P_n(x)| \le \frac{M\,|x-a|^{n+1}}{(n+1)!}`)}</div>
      <p>e에 대한 <i>P</i><sub>3</sub>(1) = 8/3의 오차를 평가해 봅시다. 4계 도함수는 e<sup><i>z</i></sup>이고 [0, 1]에서 e &lt; ${M.LAG_M} 이하이므로 <i>M</i> = ${M.LAG_M}으로 잡습니다.</p>
      <div class="eq">${T(String.raw`|e - P_3(1)| \le \frac{${M.LAG_M}\cdot 1^4}{4!} = ${f(M.LAG_B, 3)}`)}</div>
      <p>실제 오차 e − 8/3 = ${f(M.TE - M.TP, 4)}은(는) 이 한계보다 작습니다. 그림은 [0, 1]에서 둘을 확대해 보여 줍니다. 실제 오차 e<sup><i>x</i></sup> − <i>P</i><sub>3</sub>(<i>x</i>)(빨강)는 내내 ${M.LAG_M}<i>x</i>⁴/4!(파랑) 아래에 있습니다.</p>
      <p>(<i>n</i> + 1)계 도함수와 (<i>n</i> + 1)!을 쓰세요. <i>n</i>계가 아닙니다. <i>M</i>은 <i>a</i>에서 <i>x</i>까지의 구간 전체에서 성립해야 합니다.</p>`,
    cam: { target: [SC.lagrange, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'lagErr', look: {}, scene: 'lagrange',
    fig: "한계 아래에 있는 오차",
  },
  {
    kicker: '10.13', title: "수렴 반지름과 수렴 구간", sub: "거듭제곱급수가 수렴하는 범위",
    body: `
      <p class="lede">멱급수 ${ti(String.raw`\sum c_n (x-a)^n`)}는 |<i>x</i> − <i>a</i>| &lt; <i>R</i>에서 수렴하고, <b>수렴 반지름</b>이라 부르며, |<i>x</i> − <i>a</i>| &gt; <i>R</i>에서는 발산합니다. 양 끝점은 각각 따로 확인해야 합니다.</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty} \frac{(x-2)^n}{n\cdot 3^n}`)}을 봅시다. 비율 판정법은 다음과 같습니다.</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-2|}{3}\cdot\frac{n}{n+1} \to \frac{|x-2|}{3}`)}</div>
      <p>이 값은 |<i>x</i> − 2| &lt; 3일 때 1보다 작으므로 <i>R</i> = ${M.IR}이고, 급수는 (${M.IA}, ${M.IB})에서 수렴합니다. 이제 끝점을 확인합니다.</p>
      <table class="data">
        <tr><td><i>x</i> = ${M.IB}</td><td>${ti(String.raw`\sum \frac{1}{n}`)}, 조화급수</td><td>발산</td></tr>
        <tr><td><i>x</i> = ${M.IA}</td><td>${ti(String.raw`\sum \frac{(-1)^n}{n}`)}, 교대급수</td><td>수렴</td></tr>
      </table>
      <p>수렴 구간은 [${M.IA}, ${M.IB})입니다. 그 안에서는 부분합이 합에 가까이 안착하고, 밖에서는 멀리 달아납니다.</p>`,
    cam: { target: [SC.interval, 0.55, 0], az: -8, el: 6, dist: 22 }, lit: 'intInterval', look: {}, scene: 'interval',
    fig: "[−1, 5)에서 수렴",
  },
  {
    kicker: '10.14', title: "테일러 급수와 매클로린 급수", sub: "끝나지 않는 다항식",
    body: `      <p class="lede"><i>a</i>에서 <i>f</i>의 <b>테일러 급수</b>는 모든 항을 남깁니다. ${ti(String.raw`\sum \frac{f^{(n)}(a)}{n!}(x-a)^n`)}. 0에서는 <b>매클로린 급수</b>입니다.</p>
      <p>sin <i>x</i>의 0에서의 도함수 값은 0, 1, 0, −1을 반복하므로 홀수 차수만 남습니다.</p>
      <div class="eq">${T(String.raw`\begin{aligned} \sin x &= x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots \\ &= \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!} \end{aligned}`)}</div>
      <p>모든 <i>x</i>에서 수렴합니다. 두 항으로 sin ${M.SIN_X} ≈ ${f(M.SIN_P2, 6)}이고, 실제 값은 ${f(Math.sin(M.SIN_X), 6)}입니다.</p>
      <table class="data">
        <tr><td>e<sup><i>x</i></sup></td><td>${ti(String.raw`1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots`)}</td><td>모든 <i>x</i></td></tr>
        <tr><td>cos <i>x</i></td><td>${ti(String.raw`1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots`)}</td><td>모든 <i>x</i></td></tr>
        <tr><td>${ti(String.raw`\frac{1}{1-x}`)}</td><td>${ti(String.raw`1 + x + x^2 + x^3 + \cdots`)}</td><td>|<i>x</i>| &lt; 1</td></tr>
      </table>`,
    cam: { target: [SC.maclaurin, 0.1, 0], az: -6, el: 5, dist: 25 }, lit: 'sinP', look: {}, scene: 'maclaurin',
    fig: "sin x의 매클로린 급수",
  },
  {
    kicker: '10.15', title: "함수를 거듭제곱급수로 나타내기", sub: "기존 급수에서 새 급수 만들기",
    body: `      <p class="lede">알려진 급수로 새 급수를 만듭니다. 대입하거나, <i>x</i>의 거듭제곱을 곱하거나, 항별로 미분 또는 적분합니다. 반지름은 그대로이고, 끝점은 달라질 수 있습니다.</p>
      <p>${ti(String.raw`\frac{1}{1-u} = \sum u^n`)}에서 <i>u</i> = −<i>x</i>²으로 두면:</p>
      <div class="eq">${T(String.raw`\frac{1}{1+x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n}, \quad |x| < 1`)}</div>
      <p>0부터 적분합니다(arctan 0 = 0이므로 상수는 0).</p>
      <div class="eq">${T(String.raw`\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{2n+1}`)}</div>
      <p><i>x</i> = ½에서 세 항으로 ½ − 1/24 + 1/160 = ${f(M.AT_P3, 4)}입니다(arctan ½ = ${f(M.AT_TRUE, 4)}). ${ti(String.raw`\frac1{1-x}`)}을(를) 미분하면 ${ti(String.raw`\frac{1}{(1-x)^2} = \sum_{n=1}^{\infty} n x^{n-1}`)}이(가) 됩니다.</p>`,
    cam: { target: [SC.atan, 0.2, 0], az: -8, el: 6, dist: 18 }, lit: 'atanP', look: {}, scene: 'atan',
    fig: "등비급수로 구하는 arctan x",
  },
];

// ---------- breakdowns: what each thing is, and its live numbers ----------
const n = (s, k) => k === 'tower' && s.full ? M.STEP.tower.max : M.count(s, k).n;
export const PLATES = {
  tower: { text: `각 판은 Σ 3(2/3)ⁿ의 한 항이며, 아래 판의 높이의 3분의 2입니다. 판 N개를 쌓았을 때의 높이가 부분합 S_N입니다.`,
    facts: s => { const N = n(s, 'tower'); return [['slabs', `${N}`], ["가장 최근 조각", f(M.geo(N - 1), 3)], ["높이 S_N", f(M.geoS(N), 3)], ["채울 남은 부분", f(M.GSUM - M.geoS(N), 3)]]; } },
  ceiling: { text: `부분합의 극한: a/(1 − r) = 3/(1 − 2/3) = 9. 각 판은 남은 간격의 3분의 1을 채우므로, 간격은 매번 2/3로 줄어들 뿐 완전히 닫히지는 않습니다.`,
    facts: s => [['a', `${M.GA}`], ['r', '2/3'], ['sum', `${M.GSUM}`], ["현재 간격", f(M.GSUM - M.geoS(n(s, 'tower')), 3)]] },
  towerSums: { text: `같은 부분합을 그래프로 그린 것으로, n에 대한 S_n입니다. 매 단계가 직전의 3분의 2씩 늘어 오르다가 9에서 평평해집니다.`,
    facts: s => { const N = n(s, 'tower'); return [['n', `${N}`], ['S_n', f(M.geoS(N), 4)]]; } },
  teleTerms: { text: `항 1/(n(n + 1)) = 1/n − 1/(n + 1): 1/2, 1/6, 1/12, … 합이 유한할 만큼 빠르게 0으로 줄어듭니다.`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['a_n', f(M.tele(N), 4)]]; } },
  teleSums: { text: `S_n = 1 − 1/(n + 1): 모든 부분합에서 중간 항이 소거됩니다. n → ∞일 때 1에 가까워지므로 급수는 1로 수렴합니다.`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['S_n', f(M.teleS(N), 4)], ["1 − S_n", f(1 - M.teleS(N), 4)]]; } },
  nthTerms: { text: `n/(2n + 1) → 1/2이고 0이 아닙니다. 항이 0으로 가지 않는 급수는 수렴할 수 없습니다. 제n항 판정법입니다.`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['a_n', f(M.nth(N), 4)], ['limit', '1/2 ≠ 0']]; } },
  nthSums: { text: `각 부분합은 직전보다 거의 1/2씩 커지므로 한없이 올라갑니다. 급수는 발산합니다.`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['S_n', f(M.sum(M.nth, N), 3)]]; } },
  itCurve: { text: `y = 1/(x² + 1) 아래에서 1부터 b까지의 넓이는 arctan b − π/4이고, b → ∞일 때 π/2 − π/4 = π/4에 가까워집니다. 넓이가 유한하므로 급수는 수렴합니다.`,
    facts: s => { const { n: N, f: fr } = M.count(s, 'integral'), b = Math.min(1 + (N - 1 + fr) * 9 / M.STEP.integral.max, 10); return [['b', f(b)], ["1에서 b까지의 넓이", f(M.itArea(b), 4)], ["1에서 ∞까지의 넓이", `π/4 = ${f(M.IT_INT, 4)}`]]; } },
  itBars: { text: `막대 n은 [n − 1, n] 위에 서 있고 높이는 1/(n² + 1)입니다. 회색 첫 막대는 1/2이고, 파란 막대 2, 3, 4, …는 1부터 곡선 아래에 모두 들어가므로 합은 1/2 + π/4보다 작습니다.`,
    facts: s => { const N = Math.min(n(s, 'integral') + 1, 10); return [["막대 1부터 " + N, f(M.sum(M.itf, N), 4)], ["∞까지의 합", f(M.IT_SUM, 4)], ['bound', `< ${f(M.IT_HI, 4)}`]]; } },
  harm: { text: `조화급수 1 + 1/2 + 1/3 + ⋯ (p = 1). 부분합은 ln n + 0.577(희미한 곡선)을 따라 느리지만 끝없이 커집니다.`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['H_n', f(M.harmS(N), 3)], ["ln n + 0.577", f(Math.log(N) + M.EULER, 3)]]; } },
  basel: { text: `1 + 1/4 + 1/9 + ⋯ (p = 2). 부분합은 π²/6에서 평평해집니다.`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['S_n', f(M.baselS(N), 4)], ['π²/6', f(M.ZETA2, 4)]]; } },
  cmpB: { text: `bₙ = 1/n²: p = 2인 p급수이므로 수렴합니다. 이보다 작은 양수 항의 급수도 수렴합니다.`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['b_n', f(M.cmpB(N), 4)]]; } },
  cmpA: { text: `aₙ = 1/(n² + 3)은 항상 1/n²보다 작습니다. 막대가 파란 막대 안에 들어가므로 합은 π²/6보다 작고, 따라서 수렴합니다.`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['a_n', f(M.cmpA(N), 4)], ["a_n / b_n", f(M.cmpA(N) / M.cmpB(N), 3)]]; } },
  altSums: { text: `각 단계는 다음 항입니다. 1/2만큼 내려가고, 1/3만큼 올라가고, 1/4만큼 내려가고, … 항은 갈수록 짧아지고 0으로 줄어들기 때문에, 지그재그는 ln 2에 가까워집니다.`,
    facts: s => { const N = s.err ? M.ERR_N + 1 : n(s, 'alt'); return [['n', `${N}`], ['S_n', f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  altBand: { text: `S₄ = 7/12와 S₅ = 47/60은 b₅ = 1/5만큼 떨어져 있고, 합 ln 2는 그 사이에 있습니다. 따라서 S₄의 오차는 최대 1/5입니다.`,
    facts: () => [['S₄', f(M.ERR_S, 4)], ['S₅', f(M.altS(M.ERR_N + 1), 4)], ["한계 b₅", f(M.ERR_BOUND, 4)], ["실제 오차", f(M.ERR_TRUE, 4)]] },
  ratTerms: { text: `aₙ = n/3ⁿ: 1/3, 2/9, 3/27, … 분자의 n은 3의 거듭제곱에 곧 압도됩니다.`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_n', f(M.rat(N), 4)]]; } },
  ratQ: { text: `각 점은 한 항과 그 앞 항의 비 (n + 1)/(3n)입니다. 이 값은 1/3에 가까워지고, 1의 선 아래에 있으므로 급수는 수렴합니다.`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_{n+1}/a_n', f(M.ratQ(N), 4)], ["극한 L", '1/3 < 1']]; } },
  absSums: { text: `부호를 없애면 교대 조화급수는 조화급수가 되고, 조화급수는 발산합니다. 따라서 이 수렴은 절대 수렴이 아닙니다.`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ |a_n|", f(M.harmS(N), 3)]]; } },
  condSums: { text: `부호를 살리면 이 급수는 교대급수 판정법에 따라 (ln 2로) 수렴합니다. 수렴하지만 절대 수렴은 아닙니다. 즉 조건 수렴입니다.`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ a_n", f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  expCurve: { text: `y = eˣ. 모든 도함수가 eˣ이므로 0에서 모두 1이고, 테일러 계수는 1/k!입니다.`,
    facts: () => [['f(0)', '1'], ['f⁽ᵏ⁾(0)', '1'], ['e¹', f(M.TE, 4)]] },
  taylorP: { text: `0 주변에서 eˣ의 테일러 다항식입니다. 차수가 하나 오를 때마다 xᵏ/k! 항이 더해지고 0에서 도함수 하나가 더 일치하므로, 더 넓은 구간에서 잘 맞습니다.`,
    facts: s => { const d = n(s, 'taylor') - 1; return [['degree', `${d}`], ['P(1)', f(M.expP(d, 1), 4)], ["e − P(1)", f(M.TE - M.expP(d, 1), 4)]]; } },
  lagBand: { text: `[0, 1]에서 P₃의 라그랑주 오차 한계: M·x⁴/4!, M = 3. 이 구간에서 4계 도함수 eˣ가 최대 e < 3이기 때문입니다. 실제 오차는 이 값을 넘을 수 없습니다.`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["한계 3x⁴/24", f(M.lagBound(x), 4)], ["x = 1에서", f(M.LAG_B, 4)]]; } },
  lagErr: { text: `확대한 실제 오차 eˣ − P₃(x)입니다. 0에서 시작해 0 근처에서는 x⁴/24처럼 커지고, x = 1에서는 e − 8/3로 한계보다 훨씬 작습니다.`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["eˣ − P₃(x)", f(M.lagErr(x), 4)], ['bound', f(M.lagBound(x), 4)]]; } },
  intF: { text: `구간 안에서 급수의 합은 −ln(1 − (x − 2)/3) = ln(3/(5 − x))입니다. −1의 왼쪽에 있는 흐린 부분은 급수가 더 이상 따라가지 못하는 함수입니다.`,
    facts: () => [["x = −1일 때", f(M.intF(-1), 4)], ["x = 2일 때", '0'], ["x = 5일 때", 'undefined']] },
  intSums: { text: `N개 항의 부분합입니다. (−1, 5) 안에서는 항을 더할수록 합에 가까워지고, 바깥에서는 |x − 2|/3 > 1이라 항이 커져서 점점 더 크게 흔들립니다.`,
    facts: s => { const N = n(s, 'interval'); return [['N', `${N}`], ["x = 4일 때", f(M.intP(N, 4), 4)], ["x = 4일 때의 합", f(M.intF(4), 4)], ["x = 6일 때", f(M.intP(N, 6), 1)]]; } },
  intInterval: { text: `비율 판정법으로 구한 중심 2, 반지름 3입니다. 끝점 −1은 교대 조화급수(수렴, 채운 점), 끝점 5는 조화급수(발산, 빈 점)가 됩니다.`,
    facts: () => [['centre', `${M.IC}`], ['radius', `${M.IR}`], ['interval', `[${M.IA}, ${M.IB})`]] },
  sinCurve: { text: `y = sin x. 도함수는 sin, cos, −sin, −cos 순으로 반복되므로 0에서의 값은 0, 1, 0, −1이 계속 되풀이됩니다.`,
    facts: () => [["sin 0", '0'], ["0에서의 도함수", '0, 1, 0, −1, …']] },
  sinP: { text: `sin x의 매클로린 다항식으로, 홀수 차수 항만 있고 부호가 교대로 바뀝니다. 항이 하나 늘 때마다 근사가 넓어지고, 전체 급수는 모든 x에서 sin x와 같습니다.`,
    facts: s => { const k = n(s, 'maclaurin'); return [['terms', `${k}`], ['degree', `${2 * k - 1}`], ['P(3)', f(M.sinP(k, 3), 4)], ["sin 3", f(Math.sin(3), 4)]]; } },
  atanGeo: { text: `1 − x² + x⁴ − ⋯: 공비가 −x²인 등비급수입니다. |x| < 1일 때만 1/(1 + x²)과 같고, 바깥에서는 항이 커집니다.`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["x = 0.5일 때", f(M.geoP(k, 0.5), 4)], ['1/(1 + 0.25)', f(0.8, 4)]]; } },
  atanP: { text: `x − x³/3 + x⁵/5 − ⋯, 즉 등비급수를 0에서부터 항별로 적분한 것입니다. −1 ≤ x ≤ 1에서 arctan x와 같습니다. 적분하면 두 끝점이 모두 포함됩니다.`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["x = 0.5일 때", f(M.atanP(k, 0.5), 4)], ["arctan 0.5", f(M.AT_TRUE, 4)]]; } },
};
