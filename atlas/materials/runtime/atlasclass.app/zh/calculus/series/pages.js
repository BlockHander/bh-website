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
    kicker: "第 10 章", title: "无穷级数", sub: "无穷相加,最终抵达",
    body: `
      <p class="lede">无穷级数是把无穷多个数相加。它仍可能有有限的和:当逐步累加的结果稳定在某个数上时,这个数就是级数的和。</p>
      <p>塔身堆叠的板块依次为 ${M.GA}、2、4/3、8/9、……,每一块的高度都是下面一块的三分之二。没有最后一块,但塔高永远达不到 ${M.GSUM},却可以任意接近 ${M.GSUM}。</p>
      <p>本章先问无穷和何时存在(一组收敛判别法),再问部分和与它相差多远(误差界),然后把思路反过来:把 e<sup><i>x</i></sup> 和 sin <i>x</i> 这样的函数写成幂级数,即永不终止的多项式。</p>
      <p>整个单元仅属于 AP Calculus BC。</p>`,
    cam: { target: [-0.2, 2.45, 0], az: 24, el: 12, dist: 25 }, lit: 'tower', look: { full: 1 }, scene: 'tower',
    fig: "一座项之塔,位于其和之下",
  },
  {
    kicker: '10.1', title: "收敛级数与发散级数", sub: "和就是一个极限",
    body: `
      <p class="lede">第 <i>n</i> 个<b>部分和</b> <i>S<sub>n</sub></i> = <i>a</i><sub>1</sub> + <i>a</i><sub>2</sub> + ⋯ + <i>a<sub>n</sub></i> 是一个普通的有限和。若 ${ti(String.raw`\lim_{n\to\infty} S_n = S`)},则级数 ${ti(String.raw`\sum a_n`)} <b>收敛</b>于 <i>S</i>;若部分和没有有限的极限,则它<b>发散</b>。</p>
      <p>以 ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n(n+1)}`)} 为例。每一项都可拆成 ${ti(String.raw`\frac1n - \frac1{n+1}`)},所以每个部分和的中间部分都相互抵消:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_n &= \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \cdots \\ &\quad + \left(\tfrac1n - \tfrac1{n+1}\right) \\ &= 1 - \frac{1}{n+1} \end{aligned}`)}</div>
      <p>于是 <i>S</i><sub>4</sub> = ${f(M.teleS(4))},<i>S</i><sub>99</sub> = ${f(M.teleS(99))},且 <i>S<sub>n</sub></i> → ${M.TELE_SUM}:该级数收敛于 ${M.TELE_SUM}。</p>
      <p>${ti(String.raw`\sum_{n=0}^{\infty} (-1)^n`)} 的部分和为 1, 0, 1, 0, ……,始终不会稳定:它发散。${ti(String.raw`\sum n`)} 也发散,它的部分和无限增大。</p>`,
    cam: { target: [SC.tele, 2.1, 0], az: -8, el: 6, dist: 25 }, lit: 'teleSums', look: {}, scene: 'tele',
    fig: "部分和趋近于 1",
  },
  {
    kicker: '10.2', title: "等比级数", sub: "每次公比相同",
    body: `
      <p class="lede"><b>等比级数</b>从每一项到下一项都乘以同一个公比 <i>r</i>:<i>a</i> + <i>ar</i> + <i>ar</i>² + ⋯。它收敛当且仅当 |<i>r</i>| &lt; 1,此时</p>
      <div class="eq">${T(String.raw`\sum_{n=0}^{\infty} a r^n = \frac{a}{1-r}, \qquad |r| < 1`)}</div>
      <p>原因:${ti(String.raw`S_N = a\,\frac{1-r^N}{1-r}`)},而 <i>r<sup>N</sup></i> → 0 仅当 |<i>r</i>| &lt; 1。当 |<i>r</i>| ≥ 1 时,各项不会缩小到 0,级数发散。</p>
      <p>这座塔是 ${ti(String.raw`\sum_{n=0}^{\infty} 3\left(\tfrac23\right)^n`)}:<i>a</i> = ${M.GA},<i>r</i> = 2/3,所以和为 ${ti(String.raw`\frac{3}{1 - 2/3} = ${M.GSUM}`)}。</p>
      <table class="data">
        <tr><th><i>N</i> 块</th><td>1</td><td>2</td><td>3</td><td>5</td><td>10</td></tr>
        <tr><th><i>S<sub>N</sub></i></th>${[1, 2, 3, 5, 10].map(N => `<td>${f(M.geoS(N))}</td>`).join('')}</tr>
      </table>
      <p><i>a</i> 始终是<b>第一项</b>。${ti(String.raw`\sum_{n=1}^{\infty} 3\left(\tfrac23\right)^n`)} 从 2 开始,所以它的和为 ${ti(String.raw`\frac{2}{1-2/3} = ${M.GSUM1}`)}。</p>`,
    cam: { target: [-0.4, 2.45, 0], az: -6, el: 5, dist: 24 }, lit: 'ceiling', look: {}, scene: 'tower',
    fig: "Σ 3(2/3)ⁿ = 9",
  },
  {
    kicker: '10.3', title: "第 n 项检验", sub: "不收缩的项",
    body: `
      <p class="lede">如果级数的各项不趋近于 0,级数就发散:若 ${ti(String.raw`\lim_{n\to\infty} a_n \ne 0`)} 或极限不存在,则 ${ti(String.raw`\sum a_n`)} 发散。</p>
      <p>原因:若部分和收敛于 <i>S</i>,则 ${ti(String.raw`a_n = S_n - S_{n-1} \to S - S = 0`)}。</p>
      <p>以 ${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{2n+1}`)} 为例。它的各项趋向 ${ti(String.raw`\lim \frac{n}{2n+1} = \frac12 \ne 0`)},所以发散。在图中,每新增一项几乎都加上 ½(蓝色柱趋于平齐),部分和沿一条直线斜坡上升:<i>S</i><sub>16</sub> = ${f(M.sum(M.nth, 16))},没有上限。</p>
      <p>这个判别法只能证明<b>发散</b>。若 <i>a<sub>n</sub></i> → 0,它什么也说明不了:1/<i>n</i> → 0,但 ${ti(String.raw`\sum \frac1n`)} 发散(10.5),而 1/<i>n</i>² → 0,${ti(String.raw`\sum \frac1{n^2}`)} 收敛。先用它做快速检查,再选用其他判别法。</p>`,
    cam: { target: [SC.nth, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'nthTerms', look: {}, scene: 'nth',
    fig: "趋于 ½ 的项",
  },
  {
    kicker: '10.4', title: "积分判别法", sub: "一个级数与一块面积",
    body: `
      <p class="lede">若 <i>f</i> 在 <i>x</i> ≥ 1 时为正、连续且递减,且 <i>a<sub>n</sub></i> = <i>f</i>(<i>n</i>),则 ${ti(String.raw`\sum_{n=1}^{\infty} a_n`)} 与 ${ti(String.raw`\int_1^{\infty} f(x)\,dx`)} 同时收敛或同时发散。</p>
      <p>把第 <i>n</i> 项画成区间 [<i>n</i> − 1, <i>n</i>] 上宽为 1 的柱。因为 <i>f</i> 递减,从 1 起第 2、3、4、…… 个柱都在曲线之下,所以有限的面积能容纳它们;而无限的面积对它们来说就太大了。</p>
      <p>以 ${ti(String.raw`\sum_{n=1}^{\infty}\frac{1}{n^2+1}`)} 为例。在 [1, ∞) 上,<i>f</i>(<i>x</i>) = 1/(<i>x</i>² + 1) 为正、连续且递减,并且</p>
      <div class="eq">${T(String.raw`\begin{aligned} \int_1^{\infty}\frac{dx}{x^2+1} &= \lim_{b\to\infty}\Big[\arctan x\Big]_1^b \\ &= \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4} \end{aligned}`)}</div>
      <p>积分是有限的,所以级数收敛。积分<b>不是</b>级数的和:这些柱只能把和夹在 ${ti(String.raw`\frac{\pi}{4}`)} 与 ${ti(String.raw`\frac12 + \frac{\pi}{4}`)} 之间,即 ${f(M.IT_LO, 3)} &lt; <i>S</i> &lt; ${f(M.IT_HI, 3)}。(实际上 <i>S</i> ≈ ${f(M.IT_SUM, 3)}。)</p>`,
    cam: { target: [SC.integral, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'itBars', look: {}, scene: 'integral',
    fig: "y = 1/(x² + 1) 下方的矩形条",
  },
  {
    kicker: '10.5', title: "调和级数与 p 级数", sub: "当 p > 1 时收敛",
    body: `
      <p class="lede"><b><i>p</i> 级数</b> ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n^p}`)} 在 <i>p</i> &gt; 1 时收敛,在 <i>p</i> ≤ 1 时发散。</p>
      <p>这由积分判别法得出:${ti(String.raw`\int_1^{\infty} x^{-p}\,dx`)} 有限当且仅当 <i>p</i> &gt; 1。</p>
      <p><b>调和级数</b>就是 <i>p</i> = 1 的情形:${ti(String.raw`\sum \frac1n = 1 + \frac12 + \frac13 + \cdots`)} 发散,尽管它的各项趋于 0。它的部分和(红色)像 ln <i>n</i> 一样增长,慢到 <i>H</i><sub>40</sub> = ${f(M.harmS(40))},超过 10 需要 ${HARM10.toLocaleString('en-US')} 项。但它们永远不会停止增长。</p>
      <p><i>p</i> = 2 时收敛(蓝色):<i>S</i><sub>40</sub> = ${f(M.baselS(40), 3)},和为 ${ti(String.raw`\frac{\pi^2}{6}`)} = ${f(M.ZETA2, 3)}。</p>
      <table class="data">
        <tr><th>级数</th><th><i>p</i></th><th></th></tr>
        <tr><td>${ti(String.raw`\sum 1/\sqrt n`)}</td><td>1/2</td><td>发散</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n^{1.01}`)}</td><td>1.01</td><td>收敛</td></tr>
        <tr><td>${ti(String.raw`\sum 1/(n\sqrt n)`)}</td><td>3/2</td><td>收敛</td></tr>
      </table>`,
    cam: { target: [SC.pser, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'harm', look: {}, scene: 'pser',
    fig: "p = 1 和 p = 2,四十项",
  },
  {
    kicker: '10.6', title: "比较判别法", sub: "与已知的级数比较",
    body: `      <p class="lede"><b>直接比较判别法。</b>若 0 ≤ <i>a<sub>n</sub></i> ≤ <i>b<sub>n</sub></i>:当 ${ti(String.raw`\sum b_n`)} 收敛时,${ti(String.raw`\sum a_n`)} 也收敛;当 ${ti(String.raw`\sum a_n`)} 发散时,${ti(String.raw`\sum b_n`)} 也发散。</p>
      <p>${ti(String.raw`\frac{1}{n^2+3} < \frac{1}{n^2}`)},且 ${ti(String.raw`\sum \frac{1}{n^2}`)} 收敛(<i>p</i> 级数),所以 ${ti(String.raw`\sum \frac{1}{n^2+3}`)} 收敛:每根红色柱子都落在蓝色柱子之内。</p>
      <p><b>极限比较判别法。</b>若 <i>a<sub>n</sub></i>、<i>b<sub>n</sub></i> &gt; 0,且 ${ti(String.raw`\lim \frac{a_n}{b_n} = L`)},其中 0 &lt; <i>L</i> &lt; ∞,则这两个级数同时收敛或同时发散。</p>
      <p>${ti(String.raw`\frac{1}{2^n - 1}`)} <b>大于</b> ${ti(String.raw`\frac1{2^n}`)},所以与收敛的 ${ti(String.raw`\sum \frac{1}{2^n}`)} 直接比较什么也证明不了。但是</p>
      <div class="eq">${T(String.raw`\lim_{n\to\infty} \frac{1/(2^n-1)}{1/2^n} = \lim_{n\to\infty} \frac{2^n}{2^n - 1} = 1`)}</div>
      <p>为正且有限,所以 ${ti(String.raw`\sum \frac{1}{2^n-1}`)} 也收敛。可以与各项的主要部分比较:等比级数或 <i>p</i> 级数。</p>`,
    cam: { target: [SC.cmp, 2.1, 0], az: -10, el: 7, dist: 24 }, lit: 'cmpA', look: {}, scene: 'cmp',
    fig: "1/(n² + 3) 位于 1/n² 之内",
  },
  {
    kicker: '10.7', title: "交错级数判别法", sub: "正负号交替出现",
    body: `      <p class="lede">若交错级数 ${ti(String.raw`\sum (-1)^{n+1} b_n`)}(其中 <i>b<sub>n</sub></i> &gt; 0)的 <i>b<sub>n</sub></i> 递减,且 ${ti(String.raw`\lim_{n\to\infty} b_n = 0`)},则该级数收敛。</p>
      <p>每一步都与上一步方向相反,而且更短,所以部分和以越来越小的幅度来回摆动,逐渐逼近同一个数。</p>
      <p>以交错调和级数 1 − ½ + ⅓ − ¼ + ⋯ 为例。这里 <i>b<sub>n</sub></i> = 1/<i>n</i> 递减趋于 0,所以它收敛。(它的和是 ln 2 ≈ ${f(M.LN2, 4)},来自 ln(1 + <i>x</i>) 的级数。)</p>
      <table class="data">
        <tr><th><i>n</i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th><i>S<sub>n</sub></i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${f(M.altS(n), 3)}</td>`).join('')}</tr>
      </table>
      <p>检查全部三个条件:符号交错、项的大小递减(从某个 <i>n</i> 起即可)、极限为 0。若 <i>b<sub>n</sub></i> 不趋于 0,就不要用这个判别法:由第 <i>n</i> 项判别法可知该级数发散。</p>`,
    cam: { target: [SC.alt, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'altSums', look: {}, scene: 'alt',
    fig: "锯齿式逼近 ln 2",
  },
  {
    kicker: '10.8', title: "比值判别法", sub: "每一项与前一项相比",
    body: `      <p class="lede">设 ${ti(String.raw`L = \lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|`)}。若 <i>L</i> &lt; 1,级数(绝对)收敛;若 <i>L</i> &gt; 1 或 <i>L</i> = ∞,级数发散;若 <i>L</i> = 1,则该判别法无法判定。</p>
      <p>当 <i>L</i> &lt; 1 时,各项最终至少会像公比小于 1 的等比级数那样快速缩小。</p>
      <p>以 ${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{3^n}`)} 为例:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{n+1}{3^{n+1}}\cdot\frac{3^n}{n} = \frac{n+1}{3n} \to \frac13`)}</div>
      <p><i>L</i> = ⅓ &lt; 1,所以级数收敛(其和为 ${f(M.RAT_SUM)})。红点是比值 ${f(M.ratQ(1), 3)}、${f(M.ratQ(2), 3)}、${f(M.ratQ(3), 3)}、……,它们逐渐稳定在 ⅓,远低于 1 处的灰线。</p>
      <p>比值判别法适用于含阶乘和幂的级数,如 <i>n</i>! 和 3<sup><i>n</i></sup>。它对 <i>p</i> 级数失效:${ti(String.raw`\sum\frac1n`)} 与 ${ti(String.raw`\sum\frac1{n^2}`)} 的 <i>L</i> 都等于 1,但一个发散,另一个收敛。</p>`,
    cam: { target: [SC.ratio, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'ratQ', look: {}, scene: 'ratio',
    fig: "比值趋于 ⅓",
  },
  {
    kicker: '10.9', title: "绝对收敛与条件收敛", sub: "带符号与不带符号",
    body: `      <p class="lede">若 ${ti(String.raw`\sum |a_n|`)} 收敛,则 ${ti(String.raw`\sum a_n`)} <b>绝对收敛</b>。绝对收敛蕴含收敛。若级数收敛而 ${ti(String.raw`\sum |a_n|`)} 发散,则称该级数<b>条件收敛</b>。</p>
      <p>交错调和级数收敛(由交错级数判别法),但它各项的绝对值构成调和级数,而调和级数发散:所以它条件收敛。</p>
      <table class="data">
        <tr><th>30 项之后</th><th></th></tr>
        <tr><td>${ti(String.raw`\sum (-1)^{n+1}/n`)}(蓝色)</td><td>${f(M.altS(30), 3)} → ln 2</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n`)}(红色)</td><td>${f(M.harmS(30), 3)} → ∞</td></tr>
      </table>
      <p>${ti(String.raw`\sum (-1)^{n+1}/n^2`)} 绝对收敛,因为 ${ti(String.raw`\sum 1/n^2`)} 收敛。</p>
      <p>所以先检验 ${ti(String.raw`\sum |a_n|`)}。若它收敛:绝对收敛。若不收敛,再检验带符号的级数;若它收敛:条件收敛。</p>`,
    cam: { target: [SC.abs, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'condSums', look: {}, scene: 'abs',
    fig: "带符号与不带符号",
  },
  {
    kicker: '10.10', title: "交错级数的误差界", sub: "误差不超过下一项",
    body: `      <p class="lede">若交错级数满足交错级数判别法的条件,则只取前 <i>n</i> 项时,误差至多等于被舍去的第一项:</p>
      <div class="eq">${T(String.raw`|S - S_n| \le b_{n+1}`)}</div>
      <p>级数的和总是位于相邻两个部分和 <i>S<sub>n</sub></i> 与 <i>S</i><sub><i>n</i>+1</sub> 之间(蓝色带),二者恰好相差 <i>b</i><sub><i>n</i>+1</sub>。</p>
      <p>对于 1 − ½ + ⅓ − ¼ + ⋯:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_4 &= 1 - \tfrac12 + \tfrac13 - \tfrac14 = \tfrac{7}{12} \\ |S - S_4| &\le b_5 = \tfrac15 \end{aligned}`)}</div>
      <p><i>S</i><sub>4</sub> ≈ ${f(M.ERR_S, 4)},真实误差为 ln 2 − 7/12 = ${f(M.ERR_TRUE, 4)},在 ${f(M.ERR_BOUND, 1)} 以内。下一项 +⅕ 为正,所以 <i>S</i><sub>4</sub> 是低估值。</p>
      <p>要使误差在 ${M.ERR_TOL} 以内,需要 ${ti(String.raw`\frac{1}{n+1} \le ${M.ERR_TOL}`)},所以 <i>n</i> = ${M.ERR_NEED} 项。</p>`,
    cam: { target: [SC.alt, 2.2, 0], az: -6, el: 5, dist: 24 }, lit: 'altBand', look: { err: 1 }, scene: 'alt',
    fig: "S 位于 S₄ 与 S₅ 之间",
  },
  {
    kicker: '10.11', title: "泰勒多项式", sub: "在某一点处导数相匹配",
    body: `      <p class="lede"><i>f</i> 在 <i>x</i> = <i>a</i> 处的 <i>n</i> 次泰勒多项式,在 <i>a</i> 处与 <i>f</i> 及其前 <i>n</i> 阶导数相等:</p>
      <div class="eq">${T(String.raw`P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k`)}</div>
      <p>即 ${ti(String.raw`f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots`)}:(<i>x</i> − <i>a</i>)<sup><i>k</i></sup> 的系数是第 <i>k</i> 阶导数除以 <i>k</i>!。当 <i>a</i> = 0 时,它也称为麦克劳林多项式。</p>
      <p>取 <i>f</i>(<i>x</i>) = e<sup><i>x</i></sup>,在 0 处展开。每一阶导数都是 e<sup><i>x</i></sup>,所以每个 <i>f</i><sup>(<i>k</i>)</sup>(0) = 1:</p>
      <div class="eq">${T(String.raw`P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}`)}</div>
      <p>在 <i>x</i> = 1 处:<i>P</i><sub>3</sub>(1) = 8/3 ≈ ${f(M.TP, 4)},而 e ≈ ${f(M.TE, 4)}。图中每增加一次(红色),曲线在 0 附近更宽的范围内贴近 e<sup><i>x</i></sup>,离 0 越远误差越大。</p>`,
    cam: { target: [SC.taylor, 2.5, 0], az: -8, el: 6, dist: 25 }, lit: 'taylorP', look: {}, scene: 'taylor',
    fig: "eˣ 的泰勒多项式",
  },
  {
    kicker: '10.12', title: "拉格朗日误差界", sub: "Pₙ 的误差最多有多大",
    body: `      <p class="lede">若对 <i>a</i> 与 <i>x</i> 之间的每个 <i>z</i>,都有 |<i>f</i><sup>(<i>n</i>+1)</sup>(<i>z</i>)| ≤ <i>M</i>,则</p>
      <div class="eq">${T(String.raw`|f(x) - P_n(x)| \le \frac{M\,|x-a|^{n+1}}{(n+1)!}`)}</div>
      <p>估计用 <i>P</i><sub>3</sub>(1) = 8/3 近似 e 的误差界。四阶导数是 e<sup><i>z</i></sup>,在 [0, 1] 上至多为 e &lt; ${M.LAG_M},所以取 <i>M</i> = ${M.LAG_M}:</p>
      <div class="eq">${T(String.raw`|e - P_3(1)| \le \frac{${M.LAG_M}\cdot 1^4}{4!} = ${f(M.LAG_B, 3)}`)}</div>
      <p>真实误差 e − 8/3 = ${f(M.TE - M.TP, 4)} 小于该误差界。图中在 [0, 1] 上放大了二者:真实误差 e<sup><i>x</i></sup> − <i>P</i><sub>3</sub>(<i>x</i>)(红色)始终在 ${M.LAG_M}<i>x</i>⁴/4!(蓝色)之下。</p>
      <p>要用第 (<i>n</i> + 1) 阶导数和 (<i>n</i> + 1)!,绝不是第 <i>n</i> 阶;<i>M</i> 必须覆盖从 <i>a</i> 到 <i>x</i> 的整个区间。</p>`,
    cam: { target: [SC.lagrange, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'lagErr', look: {}, scene: 'lagrange',
    fig: "误差,在误差界之内",
  },
  {
    kicker: '10.13', title: "收敛半径与收敛区间", sub: "幂级数在哪里收敛",
    body: `
      <p class="lede">幂级数 ${ti(String.raw`\sum c_n (x-a)^n`)} 在 |<i>x</i> − <i>a</i>| &lt; <i>R</i> 时收敛，称为<b>收敛半径</b>；在 |<i>x</i> − <i>a</i>| &gt; <i>R</i> 时发散。每个端点都必须单独检验。</p>
      <p>取 ${ti(String.raw`\sum_{n=1}^{\infty} \frac{(x-2)^n}{n\cdot 3^n}`)}。用比值判别法：</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-2|}{3}\cdot\frac{n}{n+1} \to \frac{|x-2|}{3}`)}</div>
      <p>当 |<i>x</i> − 2| &lt; 3 时它小于 1，所以 <i>R</i> = ${M.IR}：级数在 (${M.IA}, ${M.IB}) 上收敛。再看端点：</p>
      <table class="data">
        <tr><td><i>x</i> = ${M.IB}</td><td>${ti(String.raw`\sum \frac{1}{n}`)}，调和级数</td><td>发散</td></tr>
        <tr><td><i>x</i> = ${M.IA}</td><td>${ti(String.raw`\sum \frac{(-1)^n}{n}`)}，交错级数</td><td>收敛</td></tr>
      </table>
      <p>收敛区间是 [${M.IA}, ${M.IB})。在区间内，部分和会逐渐稳定到和；在区间外，部分和会越跑越远。</p>`,
    cam: { target: [SC.interval, 0.55, 0], az: -8, el: 6, dist: 22 }, lit: 'intInterval', look: {}, scene: 'interval',
    fig: "在 [−1, 5) 上收敛",
  },
  {
    kicker: '10.14', title: "泰勒级数与麦克劳林级数", sub: "永不终止的多项式",
    body: `
      <p class="lede"><i>f</i> 在 <i>a</i> 处的<b>泰勒级数</b>保留每一项：${ti(String.raw`\sum \frac{f^{(n)}(a)}{n!}(x-a)^n`)}。在 0 处展开时，它叫<b>麦克劳林级数</b>。</p>
      <p>对 sin <i>x</i>，它在 0 处的各阶导数依次重复 0, 1, 0, −1，所以只剩下奇次幂：</p>
      <div class="eq">${T(String.raw`\begin{aligned} \sin x &= x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots \\ &= \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!} \end{aligned}`)}</div>
      <p>它对每个 <i>x</i> 都收敛。取两项，得 sin ${M.SIN_X} ≈ ${f(M.SIN_P2, 6)}，而真值是 ${f(Math.sin(M.SIN_X), 6)}。</p>
      <table class="data">
        <tr><td>e<sup><i>x</i></sup></td><td>${ti(String.raw`1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots`)}</td><td>所有 <i>x</i></td></tr>
        <tr><td>cos <i>x</i></td><td>${ti(String.raw`1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots`)}</td><td>所有 <i>x</i></td></tr>
        <tr><td>${ti(String.raw`\frac{1}{1-x}`)}</td><td>${ti(String.raw`1 + x + x^2 + x^3 + \cdots`)}</td><td>|<i>x</i>| &lt; 1</td></tr>
      </table>`,
    cam: { target: [SC.maclaurin, 0.1, 0], az: -6, el: 5, dist: 25 }, lit: 'sinP', look: {}, scene: 'maclaurin',
    fig: "sin x 的麦克劳林级数",
  },
  {
    kicker: '10.15', title: "把函数表示为幂级数", sub: "由旧级数得到新级数",
    body: `      <p class="lede">已知级数可以推出新级数:代换、乘以 <i>x</i> 的幂,或逐项求导、逐项积分。半径不变;端点可能改变。</p>
      <p>在 ${ti(String.raw`\frac{1}{1-u} = \sum u^n`)} 中取 <i>u</i> = −<i>x</i>²:</p>
      <div class="eq">${T(String.raw`\frac{1}{1+x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n}, \quad |x| < 1`)}</div>
      <p>从 0 开始积分(arctan 0 = 0,所以常数为 0):</p>
      <div class="eq">${T(String.raw`\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{2n+1}`)}</div>
      <p>在 <i>x</i> = ½ 处,取三项得 ½ − 1/24 + 1/160 = ${f(M.AT_P3, 4)}(arctan ½ = ${f(M.AT_TRUE, 4)})。对 ${ti(String.raw`\frac1{1-x}`)} 求导得 ${ti(String.raw`\frac{1}{(1-x)^2} = \sum_{n=1}^{\infty} n x^{n-1}`)}。</p>`,
    cam: { target: [SC.atan, 0.2, 0], az: -8, el: 6, dist: 18 }, lit: 'atanP', look: {}, scene: 'atan',
    fig: "由几何级数得到 arctan x",
  },
];

// ---------- breakdowns: what each thing is, and its live numbers ----------
const n = (s, k) => k === 'tower' && s.full ? M.STEP.tower.max : M.count(s, k).n;
export const PLATES = {
  tower: { text: `每块板对应 Σ 3(2/3)ⁿ 中的一项,高度是下面一块的三分之二。叠起 N 块板后的总高度就是部分和 S_N。`,
    facts: s => { const N = n(s, 'tower'); return [['slabs', `${N}`], ["最新一块", f(M.geo(N - 1), 3)], ["高度 S_N", f(M.geoS(N), 3)], ["还需填满的部分", f(M.GSUM - M.geoS(N), 3)]]; } },
  ceiling: { text: `部分和的极限:a/(1 − r) = 3/(1 − 2/3) = 9。每块板盖住剩余差距的三分之一,所以差距每次缩小为原来的 2/3,却永远不会消失。`,
    facts: s => [['a', `${M.GA}`], ['r', '2/3'], ['sum', `${M.GSUM}`], ["当前的差距", f(M.GSUM - M.geoS(n(s, 'tower')), 3)]] },
  towerSums: { text: `同样的部分和画成图:S_n 对 n。它们上升,每一步是上一步的三分之二,最后趋于平稳,稳定在 9。`,
    facts: s => { const N = n(s, 'tower'); return [['n', `${N}`], ['S_n', f(M.geoS(N), 4)]]; } },
  teleTerms: { text: `各项 1/(n(n + 1)) = 1/n − 1/(n + 1):1/2、1/6、1/12、……它们趋于 0 的速度足够快,所以和是有限的。`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['a_n', f(M.tele(N), 4)]]; } },
  teleSums: { text: `S_n = 1 − 1/(n + 1):每个部分和的中间项都相互抵消。当 n → ∞ 时它们趋近于 1,所以级数收敛到 1。`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['S_n', f(M.teleS(N), 4)], ["1 − S_n", f(1 - M.teleS(N), 4)]]; } },
  nthTerms: { text: `n/(2n + 1) → 1/2,而不是 0。各项不趋于 0 的级数不可能收敛:这就是第 n 项判别法。`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['a_n', f(M.nth(N), 4)], ['limit', '1/2 ≠ 0']]; } },
  nthSums: { text: `每个部分和都比上一个大近 1/2,所以它们无限增大。级数发散。`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['S_n', f(M.sum(M.nth, N), 3)]]; } },
  itCurve: { text: `y = 1/(x² + 1) 在 1 到 b 之间的曲线下面积是 arctan b − π/4,当 b → ∞ 时趋于 π/2 − π/4 = π/4。面积有限:所以级数收敛。`,
    facts: s => { const { n: N, f: fr } = M.count(s, 'integral'), b = Math.min(1 + (N - 1 + fr) * 9 / M.STEP.integral.max, 10); return [['b', f(b)], ["从 1 到 b 的面积", f(M.itArea(b), 4)], ["从 1 到 ∞ 的面积", `π/4 = ${f(M.IT_INT, 4)}`]]; } },
  itBars: { text: `第 n 根柱子立在 [n − 1, n] 上,高度为 1/(n² + 1)。灰色的第一根柱子是 1/2;从 1 起,蓝色的第 2、3、4、…… 根柱子都落在曲线之下,所以和小于 1/2 + π/4。`,
    facts: s => { const N = Math.min(n(s, 'integral') + 1, 10); return [["从 1 起的矩形条 到 " + N, f(M.sum(M.itf, N), 4)], ["到 ∞ 的和", f(M.IT_SUM, 4)], ['bound', `< ${f(M.IT_HI, 4)}`]]; } },
  harm: { text: `调和级数 1 + 1/2 + 1/3 + ⋯(p = 1)。它的部分和沿着 ln n + 0.577(淡色曲线)增长,会无限增大,只是很慢。`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['H_n', f(M.harmS(N), 3)], ["ln n + 0.577", f(Math.log(N) + M.EULER, 3)]]; } },
  basel: { text: `1 + 1/4 + 1/9 + ⋯(p = 2)。它的部分和趋于平稳,稳定在 π²/6。`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['S_n', f(M.baselS(N), 4)], ['π²/6', f(M.ZETA2, 4)]]; } },
  cmpB: { text: `bₙ = 1/n²:p = 2 的 p 级数,所以收敛。任何为正且小于它的级数也收敛。`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['b_n', f(M.cmpB(N), 4)]]; } },
  cmpA: { text: `aₙ = 1/(n² + 3) 始终小于 1/n²。它的柱子落在蓝色柱子之内,所以它的和小于 π²/6:级数收敛。`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['a_n', f(M.cmpA(N), 4)], ["a_n / b_n", f(M.cmpA(N) / M.cmpB(N), 3)]]; } },
  altSums: { text: `每一步就是下一项:先减 1/2,再加 1/3,再减 1/4,……每一项都比前一项短,并且趋于 0,所以这条折线逐渐逼近 ln 2。`,
    facts: s => { const N = s.err ? M.ERR_N + 1 : n(s, 'alt'); return [['n', `${N}`], ['S_n', f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  altBand: { text: `S₄ = 7/12 与 S₅ = 47/60 相差 b₅ = 1/5,和 ln 2 就在两者之间。所以 S₄ 的误差至多为 1/5。`,
    facts: () => [['S₄', f(M.ERR_S, 4)], ['S₅', f(M.altS(M.ERR_N + 1), 4)], ["误差界 b₅", f(M.ERR_BOUND, 4)], ["真实误差", f(M.ERR_TRUE, 4)]] },
  ratTerms: { text: `aₙ = n/3ⁿ:1/3,2/9,3/27,……3 的幂很快就压过了分子上的 n。`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_n', f(M.rat(N), 4)]]; } },
  ratQ: { text: `每个点是一项与前一项的比值 (n + 1)/(3n)。它们趋于 1/3,低于 1 这条线,所以级数收敛。`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_{n+1}/a_n', f(M.ratQ(N), 4)], ["极限 L", '1/3 < 1']]; } },
  absSums: { text: `去掉符号后,交错调和级数就变成调和级数,而调和级数发散。所以它不是绝对收敛。`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ |a_n|", f(M.harmS(N), 3)]]; } },
  condSums: { text: `带着符号时,由交错级数判别法知该级数收敛(收敛到 ln 2)。它收敛,但不绝对收敛:这叫条件收敛。`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ a_n", f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  expCurve: { text: `y = eˣ。它的所有导数都是 eˣ,所以在 0 处每一阶都等于 1,泰勒系数就是 1/k!。`,
    facts: () => [['f(0)', '1'], ['f⁽ᵏ⁾(0)', '1'], ['e¹', f(M.TE, 4)]] },
  taylorP: { text: `eˣ 在 0 处的泰勒多项式。每增加一次,就加上 xᵏ/k!,并在 0 处多匹配一阶导数,所以拟合的范围更宽。`,
    facts: s => { const d = n(s, 'taylor') - 1; return [['degree', `${d}`], ['P(1)', f(M.expP(d, 1), 4)], ["e − P(1)", f(M.TE - M.expP(d, 1), 4)]]; } },
  lagBand: { text: `P₃ 在 [0, 1] 上的拉格朗日余项界:M·x⁴/4!,其中 M = 3,因为四阶导数 eˣ 在此区间上至多为 e < 3。真实误差永远不会超过它。`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["误差界 3x⁴/24", f(M.lagBound(x), 4)], ["在 x = 1 处", f(M.LAG_B, 4)]]; } },
  lagErr: { text: `真实误差 eˣ − P₃(x)(已放大)。它从 0 开始,在 0 附近像 x⁴/24 一样增长,在 x = 1 时为 e − 8/3,远小于误差界。`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["eˣ − P₃(x)", f(M.lagErr(x), 4)], ['bound', f(M.lagBound(x), 4)]]; } },
  intF: { text: `在收敛区间内,级数的和为 −ln(1 − (x − 2)/3) = ln(3/(5 − x))。左侧 −1 以外的淡色部分,是级数已无法逼近的函数部分。`,
    facts: () => [["在 x = −1 处", f(M.intF(-1), 4)], ["在 x = 2 处", '0'], ["在 x = 5 处", 'undefined']] },
  intSums: { text: `取 N 项的部分和。在 (−1, 5) 内,项数增加,部分和越来越接近和;在区间外,|x − 2|/3 > 1,各项增大,部分和摆动得越来越远。`,
    facts: s => { const N = n(s, 'interval'); return [['N', `${N}`], ["在 x = 4 处", f(M.intP(N, 4), 4)], ["x = 4 处的和", f(M.intF(4), 4)], ["在 x = 6 处", f(M.intP(N, 6), 1)]]; } },
  intInterval: { text: `由比值判别法得:中心为 2,半径为 3。端点 −1 给出交错调和级数(收敛,实心点);端点 5 给出调和级数(发散,空心点)。`,
    facts: () => [['centre', `${M.IC}`], ['radius', `${M.IR}`], ['interval', `[${M.IA}, ${M.IB})`]] },
  sinCurve: { text: `y = sin x。它的导数按 sin、cos、−sin、−cos 循环,所以在 0 处依次为 0、1、0、−1,周而复始。`,
    facts: () => [["sin 0", '0'], ["在 0 处的导数", '0, 1, 0, −1, …']] },
  sinP: { text: `sin x 的麦克劳林多项式,只含奇次幂,符号交替。每增加一项,拟合范围就扩大;完整的级数对每个 x 都等于 sin x。`,
    facts: s => { const k = n(s, 'maclaurin'); return [['terms', `${k}`], ['degree', `${2 * k - 1}`], ['P(3)', f(M.sinP(k, 3), 4)], ["sin 3", f(Math.sin(3), 4)]]; } },
  atanGeo: { text: `1 − x² + x⁴ − ⋯:公比为 −x² 的等比级数。它只在 |x| < 1 时等于 1/(1 + x²);在区间外,各项增大。`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["在 x = 0.5 处", f(M.geoP(k, 0.5), 4)], ['1/(1 + 0.25)', f(0.8, 4)]]; } },
  atanP: { text: `x − x³/3 + x⁵/5 − ⋯,即等比级数从 0 开始逐项积分的结果。它在 −1 ≤ x ≤ 1 时等于 arctan x:积分使两个端点都收敛了。`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["在 x = 0.5 处", f(M.atanP(k, 0.5), 4)], ["arctan 0.5", f(M.AT_TRUE, 4)]]; } },
};
