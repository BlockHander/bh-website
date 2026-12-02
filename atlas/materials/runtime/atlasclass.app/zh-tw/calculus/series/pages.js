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
    kicker: "第 10 章", title: "無窮級數", sub: "一直加下去,而且會到達某個值",
    body: `
      <p class="lede">無窮級數是把無窮多個數相加。它仍然可以有有限的和:當逐步累加的總和趨於某一個數時,那個數就是這個級數的和。</p>
      <p>這座塔堆疊的板塊高度為 ${M.GA}、2、4/3、8/9、…,每一塊都是下面那一塊的三分之二高。沒有最後一塊,但整座塔永遠達不到 ${M.GSUM},卻能任意接近 ${M.GSUM}。</p>
      <p>本章要問:無窮和何時存在(一組收斂檢驗法)、部分和與它相差多遠(誤差界),然後把想法反過來:把 e<sup><i>x</i></sup> 和 sin <i>x</i> 這類函數寫成冪級數,也就是永不結束的多項式。</p>
      <p>整個單元僅屬於 AP Calculus BC。</p>`,
    cam: { target: [-0.2, 2.45, 0], az: 24, el: 12, dist: 25 }, lit: 'tower', look: { full: 1 }, scene: 'tower',
    fig: "一疊項,以及它們的和",
  },
  {
    kicker: '10.1', title: "收斂級數與發散級數", sub: "和就是一個極限",
    body: `
      <p class="lede">第 <i>n</i> 個<b>部分和</b> <i>S<sub>n</sub></i> = <i>a</i><sub>1</sub> + <i>a</i><sub>2</sub> + ⋯ + <i>a<sub>n</sub></i> 是一個普通的有限和。若 ${ti(String.raw`\lim_{n\to\infty} S_n = S`)},則級數 ${ti(String.raw`\sum a_n`)} <b>收斂</b>到 <i>S</i>;若部分和沒有有限的極限,則它<b>發散</b>。</p>
      <p>考慮 ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n(n+1)}`)}。每一項可拆成 ${ti(String.raw`\frac1n - \frac1{n+1}`)},所以每個部分和的中間部分都會抵消:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_n &= \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \cdots \\ &\quad + \left(\tfrac1n - \tfrac1{n+1}\right) \\ &= 1 - \frac{1}{n+1} \end{aligned}`)}</div>
      <p>所以 <i>S</i><sub>4</sub> = ${f(M.teleS(4))},<i>S</i><sub>99</sub> = ${f(M.teleS(99))},且 <i>S<sub>n</sub></i> → ${M.TELE_SUM}:此級數收斂到 ${M.TELE_SUM}。</p>
      <p>${ti(String.raw`\sum_{n=0}^{\infty} (-1)^n`)} 的部分和是 1, 0, 1, 0, …,永遠無法穩定下來:它發散。${ti(String.raw`\sum n`)} 也發散,它的部分和無限增大。</p>`,
    cam: { target: [SC.tele, 2.1, 0], az: -8, el: 6, dist: 25 }, lit: 'teleSums', look: {}, scene: 'tele',
    fig: "部分和逐步趨近 1",
  },
  {
    kicker: '10.2', title: "等比級數", sub: "每次的公比都相同",
    body: `
      <p class="lede"><b>等比級數</b>從每一項到下一項都乘以同一個公比 <i>r</i>:<i>a</i> + <i>ar</i> + <i>ar</i>² + ⋯。它恰好在 |<i>r</i>| &lt; 1 時收斂,此時</p>
      <div class="eq">${T(String.raw`\sum_{n=0}^{\infty} a r^n = \frac{a}{1-r}, \qquad |r| < 1`)}</div>
      <p>原因:${ti(String.raw`S_N = a\,\frac{1-r^N}{1-r}`)},而 <i>r<sup>N</sup></i> → 0 只在 |<i>r</i>| &lt; 1 時成立。當 |<i>r</i>| ≥ 1 時,各項不會縮小到 0,級數發散。</p>
      <p>這座塔是 ${ti(String.raw`\sum_{n=0}^{\infty} 3\left(\tfrac23\right)^n`)}:<i>a</i> = ${M.GA},<i>r</i> = 2/3,所以和為 ${ti(String.raw`\frac{3}{1 - 2/3} = ${M.GSUM}`)}。</p>
      <table class="data">
        <tr><th><i>N</i> 塊板</th><td>1</td><td>2</td><td>3</td><td>5</td><td>10</td></tr>
        <tr><th><i>S<sub>N</sub></i></th>${[1, 2, 3, 5, 10].map(N => `<td>${f(M.geoS(N))}</td>`).join('')}</tr>
      </table>
      <p><i>a</i> 一定是<b>首</b>項。${ti(String.raw`\sum_{n=1}^{\infty} 3\left(\tfrac23\right)^n`)} 從 2 開始,所以它的和是 ${ti(String.raw`\frac{2}{1-2/3} = ${M.GSUM1}`)}。</p>`,
    cam: { target: [-0.4, 2.45, 0], az: -6, el: 5, dist: 24 }, lit: 'ceiling', look: {}, scene: 'tower',
    fig: "Σ 3(2/3)ⁿ = 9",
  },
  {
    kicker: '10.3', title: "第 n 項檢驗", sub: "不會縮小的項",
    body: `
      <p class="lede">若級數的各項不趨近 0,則級數發散:若 ${ti(String.raw`\lim_{n\to\infty} a_n \ne 0`)} 或極限不存在,則 ${ti(String.raw`\sum a_n`)} 發散。</p>
      <p>原因:若部分和收斂到 <i>S</i>,則 ${ti(String.raw`a_n = S_n - S_{n-1} \to S - S = 0`)}。</p>
      <p>考慮 ${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{2n+1}`)}。它的各項趨近 ${ti(String.raw`\lim \frac{n}{2n+1} = \frac12 \ne 0`)},所以發散。圖中每新增一項,都增加近 ½(藍色長條趨於平緩),部分和沿著一條直線斜坡上升:<i>S</i><sub>16</sub> = ${f(M.sum(M.nth, 16))},沒有上限。</p>
      <p>這個檢驗只能證明<b>發散</b>。若 <i>a<sub>n</sub></i> → 0,它什麼也說不出來:1/<i>n</i> → 0,但 ${ti(String.raw`\sum \frac1n`)} 發散(10.5),而 1/<i>n</i>² → 0 且 ${ti(String.raw`\sum \frac1{n^2}`)} 收斂。先用它快速檢查,再改用其他檢驗法。</p>`,
    cam: { target: [SC.nth, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'nthTerms', look: {}, scene: 'nth',
    fig: "趨近 ½ 的項",
  },
  {
    kicker: '10.4', title: "積分檢驗", sub: "一個級數與一塊面積",
    body: `
      <p class="lede">若 <i>f</i> 在 <i>x</i> ≥ 1 時為正、連續且遞減,並且 <i>a<sub>n</sub></i> = <i>f</i>(<i>n</i>),則 ${ti(String.raw`\sum_{n=1}^{\infty} a_n`)} 與 ${ti(String.raw`\int_1^{\infty} f(x)\,dx`)} 同時收斂或同時發散。</p>
      <p>把第 <i>n</i> 項畫成寬度為 1、位於 [<i>n</i> − 1, <i>n</i>] 上的長條。因為 <i>f</i> 遞減,從 1 起第 2、3、4、… 個長條都位於曲線下方,所以有限的面積容得下它們;而無限的面積對它們來說太大了。</p>
      <p>考慮 ${ti(String.raw`\sum_{n=1}^{\infty}\frac{1}{n^2+1}`)}。在 [1, ∞) 上,<i>f</i>(<i>x</i>) = 1/(<i>x</i>² + 1) 為正、連續且遞減,並且</p>
      <div class="eq">${T(String.raw`\begin{aligned} \int_1^{\infty}\frac{dx}{x^2+1} &= \lim_{b\to\infty}\Big[\arctan x\Big]_1^b \\ &= \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4} \end{aligned}`)}</div>
      <p>積分是有限的,所以級數收斂。積分<b>不是</b>級數的和:長條只能把和限定在 ${ti(String.raw`\frac{\pi}{4}`)} 與 ${ti(String.raw`\frac12 + \frac{\pi}{4}`)} 之間,即 ${f(M.IT_LO, 3)} &lt; <i>S</i> &lt; ${f(M.IT_HI, 3)}。(事實上 <i>S</i> ≈ ${f(M.IT_SUM, 3)}。)</p>`,
    cam: { target: [SC.integral, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'itBars', look: {}, scene: 'integral',
    fig: "y = 1/(x² + 1) 下方的長條",
  },
  {
    kicker: '10.5', title: "調和級數與 p 級數", sub: "當 p > 1 時收斂",
    body: `      <p class="lede"><b><i>p</i> 級數</b> ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n^p}`)} 在 <i>p</i> &gt; 1 時收斂,在 <i>p</i> ≤ 1 時發散。</p>
      <p>這可由積分審斂法得出:${ti(String.raw`\int_1^{\infty} x^{-p}\,dx`)} 有限,若且唯若 <i>p</i> &gt; 1。</p>
      <p><b>調和級數</b>就是 <i>p</i> = 1:${ti(String.raw`\sum \frac1n = 1 + \frac12 + \frac13 + \cdots`)} 發散,雖然它的項趨近於 0。它的部分和(紅色)像 ln <i>n</i> 一樣成長,慢到 <i>H</i><sub>40</sub> = ${f(M.harmS(40))},要超過 10 需要 ${HARM10.toLocaleString('en-US')} 項。但它永遠不會停下來。</p>
      <p><i>p</i> = 2 收斂(藍色):<i>S</i><sub>40</sub> = ${f(M.baselS(40), 3)},級數和是 ${ti(String.raw`\frac{\pi^2}{6}`)} = ${f(M.ZETA2, 3)}。</p>
      <table class="data">
        <tr><th>級數</th><th><i>p</i></th><th></th></tr>
        <tr><td>${ti(String.raw`\sum 1/\sqrt n`)}</td><td>1/2</td><td>發散</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n^{1.01}`)}</td><td>1.01</td><td>收斂</td></tr>
        <tr><td>${ti(String.raw`\sum 1/(n\sqrt n)`)}</td><td>3/2</td><td>收斂</td></tr>
      </table>`,
    cam: { target: [SC.pser, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'harm', look: {}, scene: 'pser',
    fig: "p = 1 與 p = 2,四十項",
  },
  {
    kicker: '10.6', title: "比較檢驗", sub: "與已知的級數比較",
    body: `      <p class="lede"><b>直接比較審斂法。</b>若 0 ≤ <i>a<sub>n</sub></i> ≤ <i>b<sub>n</sub></i>:當 ${ti(String.raw`\sum b_n`)} 收斂時,${ti(String.raw`\sum a_n`)} 也收斂;當 ${ti(String.raw`\sum a_n`)} 發散時,${ti(String.raw`\sum b_n`)} 也發散。</p>
      <p>${ti(String.raw`\frac{1}{n^2+3} < \frac{1}{n^2}`)},而 ${ti(String.raw`\sum \frac{1}{n^2}`)} 收斂(<i>p</i> 級數),所以 ${ti(String.raw`\sum \frac{1}{n^2+3}`)} 收斂:每一根紅色長條都落在藍色長條之內。</p>
      <p><b>極限比較審斂法。</b>若 <i>a<sub>n</sub></i>、<i>b<sub>n</sub></i> &gt; 0,且 ${ti(String.raw`\lim \frac{a_n}{b_n} = L`)},其中 0 &lt; <i>L</i> &lt; ∞,則兩個級數同時收斂或同時發散。</p>
      <p>${ti(String.raw`\frac{1}{2^n - 1}`)} <b>大於</b> ${ti(String.raw`\frac1{2^n}`)},所以與收斂的 ${ti(String.raw`\sum \frac{1}{2^n}`)} 做直接比較什麼也證明不了。但是</p>
      <div class="eq">${T(String.raw`\lim_{n\to\infty} \frac{1/(2^n-1)}{1/2^n} = \lim_{n\to\infty} \frac{2^n}{2^n - 1} = 1`)}</div>
      <p>為正且有限,所以 ${ti(String.raw`\sum \frac{1}{2^n-1}`)} 也收斂。可與各項的主導部分比較:等比級數或 <i>p</i> 級數。</p>`,
    cam: { target: [SC.cmp, 2.1, 0], az: -10, el: 7, dist: 24 }, lit: 'cmpA', look: {}, scene: 'cmp',
    fig: "1/(n² + 3) 在 1/n² 之內",
  },
  {
    kicker: '10.7', title: "交錯級數審斂法", sub: "正負號輪流出現",
    body: `      <p class="lede">交錯級數 ${ti(String.raw`\sum (-1)^{n+1} b_n`)},其中 <i>b<sub>n</sub></i> &gt; 0,若 <i>b<sub>n</sub></i> 遞減且 ${ti(String.raw`\lim_{n\to\infty} b_n = 0`)},則收斂。</p>
      <p>每一步都與前一步方向相反且更短,所以部分和會在越來越窄的擺幅中上下擺盪,逐漸逼近同一個數。</p>
      <p>以交錯調和級數 1 − ½ + ⅓ − ¼ + ⋯ 為例。這裡 <i>b<sub>n</sub></i> = 1/<i>n</i> 遞減趨近 0,所以收斂。(它的和是 ln 2 ≈ ${f(M.LN2, 4)},來自 ln(1 + <i>x</i>) 的級數。)</p>
      <table class="data">
        <tr><th><i>n</i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th><i>S<sub>n</sub></i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${f(M.altS(n), 3)}</td>`).join('')}</tr>
      </table>
      <p>三個條件都要檢查:正負號交錯、大小遞減(從某個 <i>n</i> 起即可)、極限為 0。若 <i>b<sub>n</sub></i> 不趨近 0,就不要用這個審斂法:由第 <i>n</i> 項審斂法可知級數發散。</p>`,
    cam: { target: [SC.alt, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'altSums', look: {}, scene: 'alt',
    fig: "鋸齒狀逼近 ln 2",
  },
  {
    kicker: '10.8', title: "比值審斂法", sub: "每一項與前一項相比",
    body: `      <p class="lede">令 ${ti(String.raw`L = \lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|`)}。若 <i>L</i> &lt; 1,級數(絕對)收斂;若 <i>L</i> &gt; 1 或 <i>L</i> = ∞,級數發散;若 <i>L</i> = 1,此審斂法無法判定。</p>
      <p>當 <i>L</i> &lt; 1 時,各項最終縮小的速度至少與公比小於 1 的等比級數一樣快。</p>
      <p>取 ${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{3^n}`)}:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{n+1}{3^{n+1}}\cdot\frac{3^n}{n} = \frac{n+1}{3n} \to \frac13`)}</div>
      <p><i>L</i> = ⅓ &lt; 1,所以級數收斂(其和為 ${f(M.RAT_SUM)})。紅點是各項比值,${f(M.ratQ(1), 3)}、${f(M.ratQ(2), 3)}、${f(M.ratQ(3), 3)}、…,逐漸穩定在 ⅓,遠低於 1 處的灰線。</p>
      <p>比值審斂法適用於含階乘和冪的項,例如 <i>n</i>! 與 3<sup><i>n</i></sup>。它對 <i>p</i> 級數無效:${ti(String.raw`\sum\frac1n`)} 與 ${ti(String.raw`\sum\frac1{n^2}`)} 的 <i>L</i> 都是 1,但一個發散,另一個收斂。</p>`,
    cam: { target: [SC.ratio, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'ratQ', look: {}, scene: 'ratio',
    fig: "比值趨近 ⅓",
  },
  {
    kicker: '10.9', title: "絕對收斂與條件收斂", sub: "有正負號,與沒有正負號",
    body: `      <p class="lede">若 ${ti(String.raw`\sum |a_n|`)} 收斂,則 ${ti(String.raw`\sum a_n`)} <b>絕對收斂</b>。絕對收斂蘊含收斂。若級數收斂,但 ${ti(String.raw`\sum |a_n|`)} 發散,則稱為<b>條件收斂</b>。</p>
      <p>交錯調和級數收斂(交錯級數審斂法),但它各項的絕對值構成調和級數,而調和級數發散:所以它是條件收斂。</p>
      <table class="data">
        <tr><th>30 項之後</th><th></th></tr>
        <tr><td>${ti(String.raw`\sum (-1)^{n+1}/n`)}(藍色)</td><td>${f(M.altS(30), 3)} → ln 2</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n`)}(紅色)</td><td>${f(M.harmS(30), 3)} → ∞</td></tr>
      </table>
      <p>${ti(String.raw`\sum (-1)^{n+1}/n^2`)} 絕對收斂,因為 ${ti(String.raw`\sum 1/n^2`)} 收斂。</p>
      <p>所以先檢驗 ${ti(String.raw`\sum |a_n|`)}。若它收斂:絕對收斂。若不收斂,再檢驗帶正負號的級數;若它收斂:條件收斂。</p>`,
    cam: { target: [SC.abs, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'condSums', look: {}, scene: 'abs',
    fig: "有正負號與沒有正負號",
  },
  {
    kicker: '10.10', title: "交錯級數的誤差界", sub: "誤差不會超過下一項",
    body: `      <p class="lede">若交錯級數滿足交錯級數審斂法的條件,則在第 <i>n</i> 項後停止,誤差至多是被略去的第一項:</p>
      <div class="eq">${T(String.raw`|S - S_n| \le b_{n+1}`)}</div>
      <p>級數和永遠落在兩個相鄰的部分和 <i>S<sub>n</sub></i> 與 <i>S</i><sub><i>n</i>+1</sub> 之間(藍色帶),而兩者恰好相差 <i>b</i><sub><i>n</i>+1</sub>。</p>
      <p>對於 1 − ½ + ⅓ − ¼ + ⋯:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_4 &= 1 - \tfrac12 + \tfrac13 - \tfrac14 = \tfrac{7}{12} \\ |S - S_4| &\le b_5 = \tfrac15 \end{aligned}`)}</div>
      <p><i>S</i><sub>4</sub> ≈ ${f(M.ERR_S, 4)},真正的誤差是 ln 2 − 7/12 = ${f(M.ERR_TRUE, 4)},在 ${f(M.ERR_BOUND, 1)} 之內。下一項 +⅕ 為正,所以 <i>S</i><sub>4</sub> 是低估。</p>
      <p>若要誤差在 ${M.ERR_TOL} 之內,需要 ${ti(String.raw`\frac{1}{n+1} \le ${M.ERR_TOL}`)},所以 <i>n</i> = ${M.ERR_NEED} 項。</p>`,
    cam: { target: [SC.alt, 2.2, 0], az: -6, el: 5, dist: 24 }, lit: 'altBand', look: { err: 1 }, scene: 'alt',
    fig: "S 介於 S₄ 與 S₅ 之間",
  },
  {
    kicker: '10.11', title: "泰勒多項式", sub: "在某一點使各階導數相符",
    body: `      <p class="lede"><i>f</i> 在 <i>x</i> = <i>a</i> 處的 <i>n</i> 次泰勒多項式,在 <i>a</i> 處與 <i>f</i> 及其前 <i>n</i> 階導數相等:</p>
      <div class="eq">${T(String.raw`P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k`)}</div>
      <p>也就是 ${ti(String.raw`f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots`)}:(<i>x</i> − <i>a</i>)<sup><i>k</i></sup> 的係數是第 <i>k</i> 階導數除以 <i>k</i>!。在 <i>a</i> = 0 處,它也稱為麥克勞林多項式。</p>
      <p>取 <i>f</i>(<i>x</i>) = e<sup><i>x</i></sup>,在 0 處展開。每一階導數都是 e<sup><i>x</i></sup>,所以每個 <i>f</i><sup>(<i>k</i>)</sup>(0) = 1:</p>
      <div class="eq">${T(String.raw`P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}`)}</div>
      <p>在 <i>x</i> = 1 時:<i>P</i><sub>3</sub>(1) = 8/3 ≈ ${f(M.TP, 4)},而 e ≈ ${f(M.TE, 4)}。圖中每增加一次(紅色),就在 0 附近更寬的範圍內貼近 e<sup><i>x</i></sup>,離 0 越遠誤差越大。</p>`,
    cam: { target: [SC.taylor, 2.5, 0], az: -8, el: 6, dist: 25 }, lit: 'taylorP', look: {}, scene: 'taylor',
    fig: "eˣ 的泰勒多項式",
  },
  {
    kicker: '10.12', title: "拉格朗日誤差界", sub: "Pₙ 最多會差多少",
    body: `      <p class="lede">若對 <i>a</i> 與 <i>x</i> 之間的每個 <i>z</i>,都有 |<i>f</i><sup>(<i>n</i>+1)</sup>(<i>z</i>)| ≤ <i>M</i>,則</p>
      <div class="eq">${T(String.raw`|f(x) - P_n(x)| \le \frac{M\,|x-a|^{n+1}}{(n+1)!}`)}</div>
      <p>估計 <i>P</i><sub>3</sub>(1) = 8/3 作為 e 的近似值的誤差界。四階導數是 e<sup><i>z</i></sup>,在 [0, 1] 上至多 e &lt; ${M.LAG_M},所以取 <i>M</i> = ${M.LAG_M}:</p>
      <div class="eq">${T(String.raw`|e - P_3(1)| \le \frac{${M.LAG_M}\cdot 1^4}{4!} = ${f(M.LAG_B, 3)}`)}</div>
      <p>真正的誤差 e − 8/3 = ${f(M.TE - M.TP, 4)},小於誤差界。圖中在 [0, 1] 上放大比較兩者:真正的誤差 e<sup><i>x</i></sup> − <i>P</i><sub>3</sub>(<i>x</i>)(紅色)始終低於 ${M.LAG_M}<i>x</i>⁴/4!(藍色)。</p>
      <p>要用第 (<i>n</i> + 1) 階導數與 (<i>n</i> + 1)!,絕不是第 <i>n</i> 階;<i>M</i> 必須涵蓋從 <i>a</i> 到 <i>x</i> 的整個區間。</p>`,
    cam: { target: [SC.lagrange, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'lagErr', look: {}, scene: 'lagrange',
    fig: "誤差,在誤差界之下",
  },
  {
    kicker: '10.13', title: "收斂半徑與收斂區間", sub: "冪級數在哪裡收斂",
    body: `
      <p class="lede">冪級數 ${ti(String.raw`\sum c_n (x-a)^n`)} 在 |<i>x</i> − <i>a</i>| &lt; <i>R</i> 時收斂,稱為<b>收斂半徑</b>,在 |<i>x</i> − <i>a</i>| &gt; <i>R</i> 時發散。每個端點都必須單獨檢查。</p>
      <p>考慮 ${ti(String.raw`\sum_{n=1}^{\infty} \frac{(x-2)^n}{n\cdot 3^n}`)}。比值檢定:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-2|}{3}\cdot\frac{n}{n+1} \to \frac{|x-2|}{3}`)}</div>
      <p>當 |<i>x</i> − 2| &lt; 3 時這個值小於 1,所以 <i>R</i> = ${M.IR}:級數在 (${M.IA}, ${M.IB}) 上收斂。再看端點:</p>
      <table class="data">
        <tr><td><i>x</i> = ${M.IB}</td><td>${ti(String.raw`\sum \frac{1}{n}`)},調和級數</td><td>發散</td></tr>
        <tr><td><i>x</i> = ${M.IA}</td><td>${ti(String.raw`\sum \frac{(-1)^n}{n}`)},交錯級數</td><td>收斂</td></tr>
      </table>
      <p>收斂區間是 [${M.IA}, ${M.IB})。在區間內,部分和會趨近於總和;在區間外,則會一路跑掉。</p>`,
    cam: { target: [SC.interval, 0.55, 0], az: -8, el: 6, dist: 22 }, lit: 'intInterval', look: {}, scene: 'interval',
    fig: "收斂於 [−1, 5)",
  },
  {
    kicker: '10.14', title: "泰勒級數與麥克勞林級數", sub: "永不停止的多項式",
    body: `      <p class="lede"><i>f</i> 在 <i>a</i> 處的<b>泰勒級數</b>保留每一項:${ti(String.raw`\sum \frac{f^{(n)}(a)}{n!}(x-a)^n`)}。在 0 處展開時,稱為<b>麥克勞林級數</b>。</p>
      <p>對 sin <i>x</i> 而言,在 0 處的各階導數依序重複 0、1、0、−1,所以只剩下奇數次方:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \sin x &= x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots \\ &= \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!} \end{aligned}`)}</div>
      <p>它對每個 <i>x</i> 都收斂。取兩項得 sin ${M.SIN_X} ≈ ${f(M.SIN_P2, 6)},而真值為 ${f(Math.sin(M.SIN_X), 6)}。</p>
      <table class="data">
        <tr><td>e<sup><i>x</i></sup></td><td>${ti(String.raw`1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots`)}</td><td>所有 <i>x</i></td></tr>
        <tr><td>cos <i>x</i></td><td>${ti(String.raw`1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots`)}</td><td>所有 <i>x</i></td></tr>
        <tr><td>${ti(String.raw`\frac{1}{1-x}`)}</td><td>${ti(String.raw`1 + x + x^2 + x^3 + \cdots`)}</td><td>|<i>x</i>| &lt; 1</td></tr>
      </table>`,
    cam: { target: [SC.maclaurin, 0.1, 0], az: -6, el: 5, dist: 25 }, lit: 'sinP', look: {}, scene: 'maclaurin',
    fig: "sin x 的麥克勞林級數",
  },
  {
    kicker: '10.15', title: "將函數表示為冪級數", sub: "由舊級數得到新級數",
    body: `      <p class="lede">已知的級數可以生出新的級數:代換、乘以 <i>x</i> 的冪,或逐項微分、積分。收斂半徑不變;端點可能改變。</p>
      <p>在 ${ti(String.raw`\frac{1}{1-u} = \sum u^n`)} 中令 <i>u</i> = −<i>x</i>²:</p>
      <div class="eq">${T(String.raw`\frac{1}{1+x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n}, \quad |x| < 1`)}</div>
      <p>從 0 開始積分(arctan 0 = 0,所以常數為 0):</p>
      <div class="eq">${T(String.raw`\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{2n+1}`)}</div>
      <p>在 <i>x</i> = ½ 時,取三項得 ½ − 1/24 + 1/160 = ${f(M.AT_P3, 4)}(arctan ½ = ${f(M.AT_TRUE, 4)})。對 ${ti(String.raw`\frac1{1-x}`)} 微分得 ${ti(String.raw`\frac{1}{(1-x)^2} = \sum_{n=1}^{\infty} n x^{n-1}`)}。</p>`,
    cam: { target: [SC.atan, 0.2, 0], az: -8, el: 6, dist: 18 }, lit: 'atanP', look: {}, scene: 'atan',
    fig: "由等比級數得到 arctan x",
  },
];

// ---------- breakdowns: what each thing is, and its live numbers ----------
const n = (s, k) => k === 'tower' && s.full ? M.STEP.tower.max : M.count(s, k).n;
export const PLATES = {
  tower: { text: `每一塊板是 Σ 3(2/3)ⁿ 的一項,高度是下一塊板的三分之二。N 塊板堆疊後的高度就是部分和 S_N。`,
    facts: s => { const N = n(s, 'tower'); return [['slabs', `${N}`], ["最新的一層", f(M.geo(N - 1), 3)], ["高度 S_N", f(M.geoS(N), 3)], ["尚待填滿的部分", f(M.GSUM - M.geoS(N), 3)]]; } },
  ceiling: { text: `部分和的極限:a/(1 − r) = 3/(1 − 2/3) = 9。每一塊板都蓋住剩餘差距的三分之一,所以差距每次縮小為原來的 2/3,卻永遠不會消失。`,
    facts: s => [['a', `${M.GA}`], ['r', '2/3'], ['sum', `${M.GSUM}`], ["目前的差距", f(M.GSUM - M.geoS(n(s, 'tower')), 3)]] },
  towerSums: { text: `同樣的部分和畫成圖:S_n 對 n。它們不斷上升,每一步是前一步的三分之二,最後趨近於 9。`,
    facts: s => { const N = n(s, 'tower'); return [['n', `${N}`], ['S_n', f(M.geoS(N), 4)]]; } },
  teleTerms: { text: `各項 1/(n(n + 1)) = 1/n − 1/(n + 1):1/2、1/6、1/12、…。它們縮小到 0 的速度夠快,所以和是有限的。`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['a_n', f(M.tele(N), 4)]]; } },
  teleSums: { text: `S_n = 1 − 1/(n + 1):每個部分和的中間項都互相抵消。當 n → ∞ 時,它們趨近於 1,所以級數收斂到 1。`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['S_n', f(M.teleS(N), 4)], ["1 − S_n", f(1 - M.teleS(N), 4)]]; } },
  nthTerms: { text: `n/(2n + 1) → 1/2,不是 0。各項不趨近於 0 的級數不可能收斂:這就是第 n 項審斂法。`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['a_n', f(M.nth(N), 4)], ['limit', '1/2 ≠ 0']]; } },
  nthSums: { text: `每個部分和幾乎都比前一個多約 1/2,所以會無限增大。這個級數發散。`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['S_n', f(M.sum(M.nth, N), 3)]]; } },
  itCurve: { text: `y = 1/(x² + 1) 在 1 到 b 之間的曲線下面積是 arctan b − π/4;當 b → ∞ 時,它趨近於 π/2 − π/4 = π/4。面積有限:這個級數收斂。`,
    facts: s => { const { n: N, f: fr } = M.count(s, 'integral'), b = Math.min(1 + (N - 1 + fr) * 9 / M.STEP.integral.max, 10); return [['b', f(b)], ["從 1 到 b 的面積", f(M.itArea(b), 4)], ["從 1 到 ∞ 的面積", `π/4 = ${f(M.IT_INT, 4)}`]]; } },
  itBars: { text: `第 n 個長條位於 [n − 1, n] 上,高度為 1/(n² + 1)。灰色的第一個長條是 1/2;藍色的第 2、3、4、… 個長條從 1 起都落在曲線下方,所以總和小於 1/2 + π/4。`,
    facts: s => { const N = Math.min(n(s, 'integral') + 1, 10); return [["長條,從 1 到 " + N, f(M.sum(M.itf, N), 4)], ["總和到 ∞", f(M.IT_SUM, 4)], ['bound', `< ${f(M.IT_HI, 4)}`]]; } },
  harm: { text: `調和級數 1 + 1/2 + 1/3 + ⋯(p = 1)。它的部分和沿著 ln n + 0.577(淡色曲線)成長,會永遠增大,只是很慢。`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['H_n', f(M.harmS(N), 3)], ["ln n + 0.577", f(Math.log(N) + M.EULER, 3)]]; } },
  basel: { text: `1 + 1/4 + 1/9 + ⋯(p = 2)。它的部分和會趨近於 π²/6。`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['S_n', f(M.baselS(N), 4)], ['π²/6', f(M.ZETA2, 4)]]; } },
  cmpB: { text: `bₙ = 1/n²:p = 2 的 p 級數,所以收斂。任何比它小的正項級數也會收斂。`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['b_n', f(M.cmpB(N), 4)]]; } },
  cmpA: { text: `aₙ = 1/(n² + 3) 永遠小於 1/n²。它的長條落在藍色長條之內,所以它的和小於 π²/6:收斂。`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['a_n', f(M.cmpA(N), 4)], ["a_n / b_n", f(M.cmpA(N) / M.cmpB(N), 3)]]; } },
  altSums: { text: `每一步都是下一項:下降 1/2、上升 1/3、下降 1/4、…… 每一步都比前一步短,而且縮小到 0,所以這條折線會逐漸逼近 ln 2。`,
    facts: s => { const N = s.err ? M.ERR_N + 1 : n(s, 'alt'); return [['n', `${N}`], ['S_n', f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  altBand: { text: `S₄ = 7/12 與 S₅ = 47/60 相差 b₅ = 1/5,而和 ln 2 就在兩者之間。所以 S₄ 的誤差至多是 1/5。`,
    facts: () => [['S₄', f(M.ERR_S, 4)], ['S₅', f(M.altS(M.ERR_N + 1), 4)], ["誤差界 b₅", f(M.ERR_BOUND, 4)], ["實際誤差", f(M.ERR_TRUE, 4)]] },
  ratTerms: { text: `aₙ = n/3ⁿ:1/3、2/9、3/27、…… 3 的次方很快就壓過分子上的 n。`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_n', f(M.rat(N), 4)]]; } },
  ratQ: { text: `每個點是一項與前一項的比值 (n + 1)/(3n)。它們趨近於 1/3,低於 1 的那條線,所以級數收斂。`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_{n+1}/a_n', f(M.ratQ(N), 4)], ["極限 L", '1/3 < 1']]; } },
  absSums: { text: `去掉正負號,交錯調和級數就變成調和級數,而它發散。所以這個收斂不是絕對收斂。`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ |a_n|", f(M.harmS(N), 3)]]; } },
  condSums: { text: `帶著正負號時,由交錯級數審斂法可知級數收斂(收斂到 ln 2)。它收斂,但不是絕對收斂:是條件收斂。`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ a_n", f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  expCurve: { text: `y = eˣ。它的所有導數都是 eˣ,所以在 0 處每一個都等於 1,泰勒係數就是 1/k!。`,
    facts: () => [['f(0)', '1'], ['f⁽ᵏ⁾(0)', '1'], ['e¹', f(M.TE, 4)]] },
  taylorP: { text: `eˣ 在 0 附近的泰勒多項式。每增加一次,就多加 xᵏ/k!,並多吻合 0 處的一階導數,所以在更寬的範圍內都貼合。`,
    facts: s => { const d = n(s, 'taylor') - 1; return [['degree', `${d}`], ['P(1)', f(M.expP(d, 1), 4)], ["e − P(1)", f(M.TE - M.expP(d, 1), 4)]]; } },
  lagBand: { text: `P₃ 在 [0, 1] 上的拉格朗日餘項界:M·x⁴/4!,其中 M = 3,因為四階導數 eˣ 在此區間至多為 e < 3。真正的誤差絕不會超過它。`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["誤差界 3x⁴/24", f(M.lagBound(x), 4)], ["在 x = 1", f(M.LAG_B, 4)]]; } },
  lagErr: { text: `真正的誤差 eˣ − P₃(x)(已放大)。它從 0 開始,在 0 附近像 x⁴/24 一樣成長,在 x = 1 時為 e − 8/3,遠小於誤差界。`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["eˣ − P₃(x)", f(M.lagErr(x), 4)], ['bound', f(M.lagBound(x), 4)]]; } },
  intF: { text: `在收斂區間內,這個級數的和為 −ln(1 − (x − 2)/3) = ln(3/(5 − x))。淡色的部分在 −1 的左側,是級數已無法逼近的函數。`,
    facts: () => [["在 x = −1", f(M.intF(-1), 4)], ["在 x = 2", '0'], ["在 x = 5", 'undefined']] },
  intSums: { text: `取 N 項的部分和。在 (−1, 5) 內,加入更多項會使它們趨近於和;在區間外,|x − 2|/3 > 1,各項變大,所以擺盪得越來越遠。`,
    facts: s => { const N = n(s, 'interval'); return [['N', `${N}`], ["在 x = 4", f(M.intP(N, 4), 4)], ["x = 4 時的和", f(M.intF(4), 4)], ["在 x = 6", f(M.intP(N, 6), 1)]]; } },
  intInterval: { text: `由比值審斂法得到中心 2、半徑 3。端點 −1 得到交錯調和級數(收斂,實心點);端點 5 得到調和級數(發散,空心點)。`,
    facts: () => [['centre', `${M.IC}`], ['radius', `${M.IR}`], ['interval', `[${M.IA}, ${M.IB})`]] },
  sinCurve: { text: `y = sin x。它的導數依 sin、cos、−sin、−cos 循環,所以在 0 處的值是 0、1、0、−1,不斷重複。`,
    facts: () => [["sin 0", '0'], ["在 0 的各階導數", '0, 1, 0, −1, …']] },
  sinP: { text: `sin x 的麥克勞林多項式,只有奇數次方,正負號交錯。每增加一項,貼合範圍就更廣;完整的級數對任何 x 都等於 sin x。`,
    facts: s => { const k = n(s, 'maclaurin'); return [['terms', `${k}`], ['degree', `${2 * k - 1}`], ['P(3)', f(M.sinP(k, 3), 4)], ["sin 3", f(Math.sin(3), 4)]]; } },
  atanGeo: { text: `1 − x² + x⁴ − ⋯:公比為 −x² 的等比級數。只有在 |x| < 1 時它才等於 1/(1 + x²);在區間外,各項會變大。`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["在 x = 0.5", f(M.geoP(k, 0.5), 4)], ['1/(1 + 0.25)', f(0.8, 4)]]; } },
  atanP: { text: `x − x³/3 + x⁵/5 − ⋯,是等比級數從 0 起逐項積分的結果。它在 −1 ≤ x ≤ 1 時等於 arctan x:積分使兩個端點都納入了。`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["在 x = 0.5", f(M.atanP(k, 0.5), 4)], ["arctan 0.5", f(M.AT_TRUE, 4)]]; } },
};
