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
    kicker: "第 6 章", title: "積分", sub: "把各部分加起來",
    body: `
      <p class="lede">導數把變化中的量拆開,看出它的變化率。積分則把它組回去:一片一片地把變化率 × 寬度加起來,得到總量。</p>
      <p>這張圖在 ${ti(R`y = 1 + \tfrac{x^2}{4}`)} 之下,從 ${ti("x = 0")} 到 ${ti('4')},排上許多矩形。每個矩形都是高乘以寬;合在一起,它們幾乎填滿整個區域。用 ${M.N0} 個矩形時,和是 ${f(M.sum('right', M.N0), 3)};用 ${M.NS.at(-1)} 個時,和是 ${f(M.sum('right', M.NS.at(-1)), 3)};取極限時,它恰好就是面積,${ti(R`\tfrac{28}{3}`)} ≈ ${f(M.EXACT, 3)}。</p>
      <p>本章內容:變化率圖形下的面積代表什麼;用求和來估計面積;把定積分視為這些和的極限;微積分基本定理,它把面積轉成反導數;以及求反導數的方法:基本法則、代換與代數技巧,對 BC 來說還有分部積分、部分分式與瑕積分。</p>
`,
    cam: { target: [ST.riemann + 0.3, 0.2, 0], az: -34, el: 16, dist: 25 }, lit: 'slabsR', look: { open: 1 }, scene: 'open',
    fig: "用矩形填滿面積",
  },
  {
    kicker: '6.1', title: "累積變化量", sub: "變化率 × 時間,再加總",
    body: `
      <p class="lede">當變化率固定時,變化量就是變化率 × 時間:也就是變化率圖形下方矩形的面積。當變化率改變時,變化量仍然是其圖形下方的面積。</p>
      <p>一個粒子沿直線運動,速度為 ${ti(R`v(t) = t(4 - t)`)} m/s,時間為 ${ti(R`0 \le t \le 5`)}。一個軸的單位是 m/s,另一個是 s,所以面積的單位是公尺。</p>
      <table class="data">
        <tr><th>區段</th><th>面積</th><th>意義</th></tr>
        <tr><td>0 到 4 s,在軸上方</td><td>${ti(R`\tfrac{32}{3}`)} ≈ ${f(M.FWD1)}</td><td>向前 ${f(M.FWD1)} m</td></tr>
        <tr><td>4 到 5 s,在軸下方</td><td>${ti(R`\tfrac{7}{3}`)} ≈ ${f(M.BACK1)}</td><td>向後 ${f(M.BACK1)} m</td></tr>
      </table>
      <p>軸下方的面積算作負的變化量。<b>位移</b>是 ${f(M.FWD1)} − ${f(M.BACK1)} = ${f(M.DISP1)} m;<b>路徑長(總行進距離)</b>則把兩者都當作正值,${f(M.FWD1)} + ${f(M.BACK1)} = ${f(M.DIST1)} m。</p>
      <p>數線上的紅點永遠停在目前為止的有號面積處:圖形在軸上方時,它向前移動,到 ${ti("t = 4")} 時折返,因為 ${ti('v')} 在此變號。</p>`,
    cam: { target: [ST.flow + 0.5, -1.3, 0], az: -4, el: 4, dist: 33 }, lit: 'track', look: {}, scene: 'flow',
    fig: "速度,以及它累積出的距離",
  },
  {
    kicker: '6.2', title: "黎曼和", sub: "矩形與梯形",
    body: `
      <p class="lede">要估計面積,就把 ${ti("[a, b]")} 切成許多小段,在每一段放上一個矩形或梯形,再把它們的面積加起來。</p>
      <p>在 ${ti(R`f(x) = 1 + \tfrac{x^2}{4}`)} 之下、區間 ${ti('[0, 4]')} 上,分成 ${M.N2} 段,每段寬度為 1(精確面積為 ${f(M.EXACT, 3)}):</p>
      <table class="data">
        <tr><th>和</th><th>每一段的高度</th><th>值</th><th></th></tr>
        <tr><td>左端點</td><td>左端的 ${ti('f')}</td><td>${f(sums.left)}</td><td>低估</td></tr>
        <tr><td>右端點</td><td>右端的 ${ti('f')}</td><td>${f(sums.right)}</td><td>高估</td></tr>
        <tr><td>中點</td><td>中間的 ${ti('f')}</td><td>${f(sums.midpoint)}</td><td>低估</td></tr>
        <tr><td>梯形</td><td>兩端高度取平均</td><td>${f(sums.trapezoid)}</td><td>高估</td></tr>
      </table>
      <p>${ti('f')} 是<b>遞增</b>的,所以左端點和偏小,右端點和偏大。它是<b>上凹</b>的,所以梯形位於曲線上方,中點和則偏小。(遞減或下凹時,情況相反。)</p>
      <p>表格中的寬度可能不相等:要使用各自的寬度。水以 ${ti('R(t)')} L/min 流入:</p>
      <table class="data"><tr><th>${ti('t')} (min)</th>${M.TABLE.t.map(t => `<td>${t}</td>`).join('')}</tr><tr><th>${ti('R(t)')}</th>${M.TABLE.r.map(r => `<td>${r}</td>`).join('')}</tr></table>
      <p>寬度為 ${M.TABLE.t.slice(1).map((t, i) => t - M.TABLE.t[i]).join(', ')} 的梯形:${legs.join(' + ')} = ${f(M.tableSum('trapezoid'), 1)} 公升。</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: -6, el: 4, dist: 22 }, lit: 'slabsR', look: { cyc: 1 }, scene: 'cycle',
    fig: "左端點、右端點、中點、梯形",
  },
  {
    kicker: '6.3', title: "定積分", sub: "和的極限",
    body: `
      <p class="lede">切得越多、越細,估計就越準確。定積分就是當小段縮小到趨近於零時,這些和所趨近的值。</p>
      <p>以 sigma 符號寫成右端點和,其中 ${ti(R`\Delta x = \tfrac{b-a}{n}`)} 且 ${ti(R`x_i = a + i\,\Delta x`)}:</p>
      ${td(R`\int_a^b f(x)\,dx = \lim_{n\to\infty} \sum_{i=1}^{n} f(x_i)\,\Delta x`)}
      <p>對於連續的 ${ti('f')},極限存在,而且左端點和、右端點和與中點和都會趨近於它。在 ${ti(R`1 + \tfrac{x^2}{4}`)} 之下、區間 ${ti('[0, 4]')} 上:</p>
      <table class="data"><tr><th>${ti('n')}</th>${[4, 16, 64].map(n => `<td>${n}</td>`).join('')}<td>→ ∞</td></tr>
        <tr><th>右端點和</th>${[4, 16, 64].map(n => `<td>${f(M.sum('right', n), 3)}</td>`).join('')}<td>${f(M.EXACT, 3)}</td></tr></table>
      <p>把極限倒過來讀,方法是對照它的各個部分:</p>
      ${td(R`\lim_{n\to\infty} \sum_{i=1}^{n} \Big(1 + \frac14\Big(\frac{4i}{n}\Big)^2\Big)\frac{4}{n}`)}
      <p>${ti(R`\Delta x = \tfrac4n`)} 表示 ${ti("b - a = 4")},而 ${ti(R`x_i = \tfrac{4i}{n}`)} 表示 ${ti("a = 0")}:它是 ${ti(R`\int_0^4 \big(1 + \tfrac{x^2}{4}\big)\,dx`)}。若改從 ${ti("a = 1")} 開始,${ti(R`x_i = 1 + \tfrac{4i}{n}`)},同樣的和就是 ${ti(R`\int_1^5 \big(1 + \tfrac{(x-1)^2}{4}\big)\,dx`)}。</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: 8, el: 6, dist: 22 }, lit: 'slabsR', look: {}, scene: 'refine',
    fig: "把分割加倍",
  },
  {
    kicker: '6.4', title: "累積函數", sub: "微積分基本定理,第一部分",
    body: `
      <p class="lede">讓上限移動,積分就變成一個函數:到目前為止累積的面積。</p>
      <p>上方的圖形是 ${ti('f')}:在 ${ti('[-2, 2]')} 上是半徑為 2 的半圓,接著是通往 ${ti('(4, -2)')} 和 ${ti('(6, 0)')} 的線段。下方是 ${ti(R`g(x) = \int_{-2}^{x} f(t)\,dt`)}。</p>
      <p>再往前走一小段 ${ti('h')},面積約增加 ${ti(R`f(x)\,h`)}:${ti('g')} 以變化率 ${ti('f(x)')} 上升。這就是<b>微積分基本定理</b>:</p>
      ${td(R`\frac{d}{dx}\int_a^x f(t)\,dt = f(x)`)}
      <p>所以 ${ti(R`g(2) = 2\pi`)}(半個圓盤)而且 ${ti(R`g'(1) = f(1) = \sqrt3`)};${ti('g')} 上的藍色切線斜率為 ${ti('f(x)')}。</p>
      <p>若上限是函數 ${ti('u(x)')},連鎖律會多出一個因子 ${ti(R`u'(x)`)}。對於 ${ti(R`h(x) = \int_{-2}^{x^2} f(t)\,dt`)}:</p>
      ${al(R`h'(x) &= f(x^2)\cdot 2x`, R`h'(1) &= 2f(1) = 2\sqrt3 \approx ${f(M.H1, 3)}`)}`,
    cam: { target: [ST.acc, 0.35, 0], az: -4, el: 3, dist: 35 }, lit: 'tangentG', look: {}, scene: 'acc',
    fig: "到目前為止的面積與它的斜率",
  },
  {
    kicker: '6.5', title: "解讀累積函數", sub: "f 告訴我們 g 的什麼",
    body: `
      <p class="lede">因為 ${ti(R`g' = f`)},${ti('f')} 的圖形就是 ${ti('g')} 的斜率圖,導數各章學過的一切都能從中讀出來。</p>
      <table class="data">
        <tr><th>${ti('f')} 的圖形</th><th>所以 ${ti('g')}</th></tr>
        <tr><td>在軸上方</td><td>遞增</td></tr>
        <tr><td>由 + 變為 −</td><td>在相對極大值處</td></tr>
        <tr><td>遞增(${ti(R`g'' = f' > 0`)})</td><td>上凹</td></tr>
        <tr><td>轉向(${ti('f')} 的極大或極小值)</td><td>在反曲點處</td></tr>
      </table>
      <p>在這裡,${ti('g')} 在 ${ti('(-2, 2)')} 上遞增,在 ${ti('(2, 6)')} 上遞減:它的極大值是 ${ti(R`g(2) = 2\pi \approx ${f(2 * Math.PI)}`)}。要找絕對最小值,就比較兩端點 ${ti("g(-2) = 0")} 和 ${ti(R`g(6) = 2\pi - 4 \approx ${f(M.gS(6))}`)}:它是 0,出現在 ${ti("x = -2")}。</p>
      <p>${ti('f')} 在 ${ti('(-2, 0)')} 和 ${ti('(4, 6)')} 上遞增,其中 ${ti('g')} 是上凹的;在 ${ti('(0, 4)')} 上遞減,那裡它是下凹的。${ti('f')} 在 ${ti("x = 0")} 和 ${ti('4')} 處的轉折點,就是 ${ti('g')} 的反曲點。</p>`,
    cam: { target: [ST.acc, 0.35, 0], az: 5, el: 3, dist: 35 }, lit: 'features', look: { feat: 1 }, scene: 'acc',
    fig: "最大值與彎曲方向",
  },
  {
    kicker: '6.6', title: "定積分的性質", sub: "拆分、反轉、倍數",
    body: `
      <p class="lede">定積分的加法、倍數與反轉,都符合有號面積應有的規則。</p>
      <table class="data">
        <tr><td>${ti(R`\int_a^a f = 0`)}</td><td>沒有寬度,就沒有面積</td></tr>
        <tr><td>${ti(R`\int_b^a f = -\int_a^b f`)}</td><td>上下限對調,正負號相反</td></tr>
        <tr><td>${ti(R`\int_a^c f + \int_c^b f = \int_a^b f`)}</td><td>相鄰的兩段可以相加</td></tr>
        <tr><td>${ti(R`\int_a^b (kf \pm g) = k\!\int_a^b f \pm \int_a^b g`)}</td><td>常數與和可以提到積分外</td></tr>
      </table>
      <p>這種分割對任何 ${ti('c')} 都成立:圖中 ${ti('c')} 滑過去,紅色與藍色的部分加起來永遠是同一個總和。</p>
      <p>對於這個 ${ti('f')},半圓盤給出 ${ti(R`\int_{-2}^{2} f = 2\pi`)},下方的三角形給出 ${ti(R`\int_{2}^{6} f = -\tfrac12(4)(2) = -4`)},所以 ${ti(R`\int_{-2}^{6} f = 2\pi - 4 \approx ${f(M.intS(-2, 6))}`)} 且 ${ti(R`\int_{6}^{2} f = 4`)}。再做倍數與相加:</p>
      ${al(R`\int_{-2}^{6} (3f + 1)\,dx &= 3(2\pi - 4) + 8`, R`&= 6\pi - 4 \approx ${f(M.SCALED)}`)}
      <p>常數 1 積分後是區間的寬度 8,不是 1。</p>`,
    cam: { target: [ST.prop + 0.1, -1, 0], az: -3, el: 3, dist: 25 }, lit: 'splitC', look: {}, scene: 'prop',
    fig: "在任意 c 處拆開",
  },
  {
    kicker: '6.7', title: "微積分基本定理,第二部分", sub: "用反導數求面積",
    body: `
      <p class="lede">要精確求出面積,不需要用到和的極限:任何一個反導數都可以。若 ${ti(R`F' = f`)} 且 ${ti('f')} 在 ${ti("[a, b]")} 上連續,</p>
      ${td(R`\int_a^b f(x)\,dx = F(b) - F(a)`)}
      <p>原因:${ti(R`G(x) = \int_a^x f`)} 是一個反導數(第一部分),其中 ${ti("G(a) = 0")};任何其他反導數都是 ${ti("G + C")},而 ${ti('C')} 在相減時會抵消。</p>
      ${al(R`\int_1^2 x^2\,dx &= \Big[\frac{x^3}{3}\Big]_1^2`, R`&= \frac83 - \frac13 = \frac73 \approx ${f(M.FTC7, 3)}`)}
      <p>圖中,${ti('x^2')} 之下的紅色面積從 ${ti("x = 1")} 開始增長,右側紅色的增量 ${ti('F(b) - F(a)')} 也隨之增長。曲線 ${ti(R`\tfrac{x^3}{3} + C`)} 會隨著 ${ti('C')} 的改變而上下起伏;增量卻從不起伏。</p>
      <p>反過來讀,這就是<b>淨變化定理</b>,${ti(R`F(b) = F(a) + \int_a^b F'(x)\,dx`)}:若 ${ti(`F(1) = ${M.T7.F1}`)} 且 ${ti(R`F'(x) = x^2`)},則 ${ti(R`F(2) = ${M.T7.F1} + \tfrac73 = \tfrac{22}{3}`)}。</p>`,
    cam: { target: [ST.ftc - 0.4, 0.3, 0], az: -3, el: 3, dist: 25 }, lit: 'rise', look: {}, scene: 'ftc',
    fig: "面積就是上升的高度",
  },
  {
    kicker: '6.8', title: "反導數", sub: "還原導數",
    body: `
      <p class="lede">${ti(R`\int f(x)\,dx = F(x) + C`)} 的意思是 ${ti(R`F' = f`)}。${ti("+ C")} 很重要:${ti('F')} 的每一個上下平移,導數都相同。</p>
      <table class="data">
        <tr><td>${ti(R`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C,\ n \ne -1`)}</td><td>${ti(R`\int \frac1x\,dx = \ln|x| + C`)}</td></tr>
        <tr><td>${ti(R`\int e^x\,dx = e^x + C`)}</td><td>${ti(R`\int a^x\,dx = \frac{a^x}{\ln a} + C`)}</td></tr>
        <tr><td>${ti(R`\int \cos x\,dx = \sin x + C`)}</td><td>${ti(R`\int \sin x\,dx = -\cos x + C`)}</td></tr>
        <tr><td>${ti(R`\int \sec^2 x\,dx = \tan x + C`)}</td><td>${ti(R`\int \sec x\tan x\,dx = \sec x + C`)}</td></tr>
        <tr><td>${ti(R`\int \frac{dx}{1+x^2} = \arctan x + C`)}</td><td>${ti(R`\int \frac{dx}{\sqrt{1-x^2}} = \arcsin x + C`)}</td></tr>
      </table>
      <p>和與常數倍可以逐項處理:</p>
      ${td(R`\int (x^2 - 1)\,dx = \frac{x^3}{3} - x + C`)}
      <p>圖中畫出這個函數族的五個成員。在每一個 ${ti('x')} 處,它們的切線都互相平行,斜率都是 ${ti("x^2 - 1")}:它們只有高度不同。再多一個條件,就能選出其中一條曲線:${ti(`F(0) = ${M.C8}`)} 得到 ${ti(`C = ${M.C8}`)},也就是紅色那一條。</p>`,
    cam: { target: [ST.family + 0.2, 0, 0], az: 3, el: 3, dist: 25 }, lit: 'family', look: {}, scene: 'family',
    fig: "同一斜率,多種高度",
  },
  {
    kicker: '6.9', title: "代換積分法", sub: "連鎖律的逆向運用",
    body: `
      <p class="lede">連鎖律告訴我們 ${ti(R`\frac{d}{dx}F(g(x)) = f(g(x))\,g'(x)`)}。所以當被積函數有這種形式時,令 ${ti("u = g(x)")} 且 ${ti(R`du = g'(x)\,dx`)}:</p>
      ${td(R`\int f(g(x))\,g'(x)\,dx = \int f(u)\,du`)}
      <p>上下限也要一起改,從 ${ti('x')} 的值改成 ${ti('u')} 的值。令 ${ti("u = x^2")}:</p>
      ${al(R`&\int_0^{\sqrt{\pi/2}} 2x\cos(x^2)\,dx`, R`&= \int_0^{\pi/2} \cos u\,du`, R`&= \sin\tfrac\pi2 - \sin 0 = 1`)}
      <p>原因:在 ${ti('x')} 處寬度為 ${ti('dx')} 的一小條,會落在 ${ti("u = x^2")},並被拉伸成寬度 ${ti(R`du = 2x\,dx`)}。因子 ${ti('2x')} 正是這個拉伸量,所以藍色的小條面積相等,紅色的面積也一起增長。</p>
      <p>少了常數可以補上,${ti(R`\int x\cos(x^2)\,dx = \tfrac12\sin(x^2) + C`)};少了 ${ti('x')} 則不行。</p>`,
    cam: { target: [ST.sub + 0.25, -0.1, 0], az: -3, el: 3, dist: 25 }, lit: 'strips', look: {}, scene: 'sub',
    fig: "同一塊面積,用 x 與用 u 來看",
  },
  {
    kicker: '6.10', title: "除法與配方", sub: "先改寫,再積分",
    body: `
      <p class="lede">有些有理函數照原樣不符合任何公式;先做一點代數,就能把它們變成符合的形式。<b>長除法</b>,用於分子次數不小於分母次數時:</p>
      ${td(R`\frac{x^2+2x+2}{x+1} = (x + 1) + \frac{1}{x+1}`)}
      ${al(R`&\int_0^2 \frac{x^2+2x+2}{x+1}\,dx`, R`&= \Big[\frac{x^2}{2} + x + \ln|x+1|\Big]_0^2`, R`&= 4 + \ln 3 \approx ${f(M.DIV10, 3)}`)}
      <p>上圖中,疊在 ${ti("x + 1")} 上方的紅色層被抬了起來:它單獨就是 ${ti(R`\tfrac{1}{x+1}`)}。</p>
      <p><b>配方法</b>,用於分母是沒有實根的二次式,然後 ${ti(R`\int \frac{du}{u^2 + a^2} = \frac1a\arctan\frac ua`)}:</p>
      ${al(R`\int_{-1}^{1} \frac{4\,dx}{(x+1)^2 + 4} &= \Big[2\arctan\frac{x+1}{2}\Big]_{-1}^{1}`, R`&= 2\cdot\frac\pi4 = \frac\pi2`)}
      <p>下圖:${ti(R`\tfrac{4}{x^2+4}`)} 向左平移 1,移到 ${ti(R`\tfrac{4}{x^2+2x+5}`)}。配方就是一次平移。</p>`,
    cam: { target: [ST.div + 0.6, 0.55, 0], az: -3, el: 3, dist: 28 }, lit: 'quotient', look: {}, scene: 'div',
    fig: "一個商加一個餘式;一次平移",
  },
  {
    kicker: "6.11 · BC", title: "分部積分法", sub: "乘法法則的逆向運用",
    body: `
      <p class="lede">乘法法則 ${ti(R`(uv)' = u'v + uv'`)},經過積分與移項,得到</p>
      ${td(R`\int u\,dv = uv - \int v\,du`)}
      <p>選擇微分後會變簡單的 ${ti('u')},以及容易積分的 ${ti('dv')}。對於 ${ti(R`\int_0^1 xe^x\,dx`)},取 ${ti("u = x")}、${ti(R`dv = e^x dx`)},所以 ${ti("du = dx")}、${ti(R`v = e^x`)}:</p>
      ${al(R`\int_0^1 x e^x\,dx &= \big[x e^x\big]_0^1 - \int_0^1 e^x\,dx`, R`&= e - (e - 1) = 1`)}
      <p>圖中畫出 ${ti(R`(u, v) = (x, e^x)`)}。這條曲線把矩形 ${ti('uv')} 分成下方的 ${ti(R`\int v\,du`)}(紅色)和旁邊的 ${ti(R`\int u\,dv`)}(藍色):在 ${ti("x = 1")} 時,${ti("(e - 1) + 1 = e")}。</p>
      <p>同樣的選法也適用於 ${ti(R`\int x\cos x\,dx = x\sin x + \cos x + C`)}。對於 ${ti(R`\int \ln x\,dx`)},取 ${ti(R`u = \ln x`)}、${ti("dv = dx")}。</p>`,
    cam: { target: [ST.parts + 0.15, 0.1, 0], az: -3, el: 3, dist: 22 }, lit: 'rectP', look: {}, scene: 'parts',
    fig: "uv,由曲線分開",
  },
  {
    kicker: "6.12 · BC", title: "部分分式", sub: "先拆開,再取對數",
    body: `
      <p class="lede">若分母可分解成相異的一次因式,函數就能拆成簡單的分式,每一項積分後都是對數。</p>
      ${al(R`\frac{3}{x(x+3)} &= \frac{A}{x} + \frac{B}{x+3}`, R`3 &= A(x+3) + Bx`)}
      <p>選擇 ${ti('x')} 來消去一項:${ti("x = 0")} 得到 ${ti("3 = 3A")},所以 ${ti("A = 1")};${ti("x = -3")} 得到 ${ti("3 = -3B")},所以 ${ti("B = -1")}。</p>
      ${al(R`&\int_1^3 \Big(\frac1x - \frac{1}{x+3}\Big)dx`, R`&= \Big[\ln\frac{x}{x+3}\Big]_1^3 = \ln\frac12 - \ln\frac14`, R`&= \ln 2 \approx ${f(M.PF12, 3)}`)}
      <p>圖中,紅色的 ${ti(R`\tfrac1x`)} 與藍色的 ${ti(R`-\tfrac{1}{x+3}`)} 逐個高度相加,就得到黑色曲線:紅色長條升高,藍色長條降下來,最後恰好落在曲線上。灰色的面積是 ${ti(R`\ln 2`)}。(若分子的次數不小於分母的次數,要先做除法。)</p>`,
    cam: { target: [ST.pf + 0.35, 0.3, 0], az: -3, el: 3, dist: 22 }, lit: 'pieceA', look: {}, scene: 'pf',
    fig: "兩個簡單的部分,一條曲線",
  },
  {
    kicker: "6.13 · BC", title: "瑕積分", sub: "無窮延伸的區域,面積卻有限?",
    body: `
      <p class="lede">在無限區間上的積分,或被積函數發散(趨向無限大)的積分,是用極限來定義的。若極限存在,這個積分<b>收斂</b>;若不存在,則<b>發散</b>。</p>
      ${al(R`\int_1^\infty \frac{dx}{x^2} &= \lim_{b\to\infty}\Big(1 - \frac1b\Big) = 1`, R`\int_1^\infty \frac{dx}{x} &= \lim_{b\to\infty} \ln b = \infty`)}
      <p>兩條曲線看起來很像,但在下方的圖中,紅色面積累積到 1 就趨於平緩,藍色面積卻持續上升。在 ${ti(`b = ${M.B13}`)} 時,它們分別是 ${f(M.area2(M.B13), 3)} 和 ${f(M.area1(M.B13), 3)};${ti(R`\ln b`)} 會超過任何界限,只是增長得很慢。一般而言,${ti(R`\int_1^\infty x^{-p}\,dx`)} 收斂,若且唯若 ${ti("p > 1")}。</p>
      <p>當函數在端點處無界時,就在該端點取極限:</p>
      ${td(R`\int_0^1 \frac{dx}{\sqrt x} = \lim_{a\to 0^+}\big(2 - 2\sqrt a\big) = 2`)}`,
    cam: { target: [ST.improper + 0.3, -0.45, 0], az: -3, el: 3, dist: 27 }, lit: 'tally', look: {}, scene: 'improper',
    fig: "一個面積收斂,一個不收斂",
  },
  {
    kicker: '6.14', title: "選擇積分技巧", sub: "先看被積函數",
    body: `
      <p class="lede">積分之前,先看被積函數的形式;它通常會告訴你該用哪種方法。</p>
      <table class="data">
        <tr><th>被積函數</th><th>方法</th><th>反導數</th><th>${ti(R`\int_0^3`)}</th></tr>
        ${M.PICK.map(p => `<tr><td>${ti(p.tex)}</td><td>${p.how}</td><td>${ti(p.anti)}</td><td>${f(p.val, 3)}</td></tr>`).join('')}
      </table>
      <p>依下列順序檢查:基本公式(必要時先展開);一個函數乘上它的內函數導數;有理函數,且分子次數 ≥ 分母次數;分母為無實根的二次式;在 BC 中,則是不同類型函數的乘積,或分母有相異一次因式。</p>
      <p>留意容易混淆的情況:${ti(R`\frac{2x}{x^2+1}`)} 用代換積分法(結果是對數),但 ${ti(R`\frac{1}{x^2+1}`)} 的結果是反正切。</p>`,
    cam: { target: [ST.pick + 0.2, 0.4, 0], az: -3, el: 3, dist: 22 }, lit: 'integrand', look: {}, scene: 'pick',
    fig: "六個被積函數,六種方法",
  },
];

const f3 = x => f(x, 3);
export const PLATES = {
  // opener, 6.2, 6.3
  curveR: { text: "被積函數 f(x) = 1 + x²/4,區間 [0, 4]。它在此區間遞增且上凹,這決定了哪些和會高估。其底下的精確面積是 28/3。", facts: () => [['f(0), f(4)', '1, 5'], ['antiderivative', "x + x³/12"], ["精確面積", f3(M.EXACT)]] },
  slabsR: { text: "每個長條是和中的一項:高度乘上寬度 Δx。高度取自該小段的左端點、右端點或中點;梯形則同時用到兩端。分段越多,誤差越小。", facts: s => {
    const k = live.cyc ? M.kindAt(s.c) : 'right', n = live.cyc ? M.N2 : live.open ? M.N0 : M.nAt(s.c), v = M.sum(k, n);
    return [['kind', k], ['n', `${n}`], ["Δx", f3(4 / n)], ['sum', f3(v)], ['exact', f3(M.EXACT)], ['error', f3(v - M.EXACT)]]; } },
  // 6.1
  rate: { text: "速度 v(t) = t(4 − t) m/s。在軸上方時,粒子向前移動;在軸下方時,向後移動。其下的面積(軸下方的面積算負)就是位移。", facts: () => [["0–4 秒的面積", `+${f3(M.FWD1)} m`], ["4–5 秒的面積", `−${f3(M.BACK1)} m`], ['displacement', `${f3(M.DISP1)} m`], ['distance', `${f3(M.DIST1)} m`]] },
  now: { text: "面積累積到的那一刻。這裡的變化率,就是面積(也就是位置)變化的快慢。", facts: s => { const t = M.flowT(s.c); return [['t', `${f(t)} s`], ['v(t)', `${f(M.v1(t))} m/s`], ["目前累積的面積", `${f3(M.X1(t))} m`]]; } },
  track: { text: "粒子的位置:從 0 到現在的有號面積。當 v > 0 時它向前移動,在 t = 4 時停下,然後折返。", facts: s => { const t = M.flowT(s.c), x = M.X1(t), d = t <= 4 ? x : M.FWD1 + (M.FWD1 - x); return [['t', `${f(t)} s`], ['position', `${f3(x)} m`], ["目前路徑長", `${f3(d)} m`]]; } },
  // 6.4–6.5
  fGraph: { text: "f:以原點為圓心、半徑為 2 的半圓,接著是從 (2, 0) 到 (4, −2) 的線段,再一條回到 (6, 0) 的線段。軸上方的面積會加到 g,軸下方的面積則會減去。", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['f(x)', f3(M.fS(x))], ["上方的面積", '2π'], ["下方的面積", '4']]; } },
  gGraph: { text: "g(x) = ∫ f(t) dt,從 −2 到 x,即目前為止的有號面積。灰色是整張圖,紅色是已累積的部分。", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['g(x)', f3(M.gS(x))], ['g(−2), g(2), g(6)', `0, ${f3(2 * Math.PI)}, ${f3(M.gS(6))}`]]; } },
  tangentG: { text: "g 在 x 處的切線。它的斜率是 f(x),可直接從上方的圖讀出:微積分基本定理,d/dx ∫ f(t) dt = f(x)。", facts: s => { const x = M.accX(s.c), h = 1e-4; return [['x', f(x)], ["g 的斜率(數值)", f3((M.gS(x + h) - M.gS(x - h)) / (2 * h))], ['f(x)', f3(M.fS(x))]]; } },
  features: { text: "g 在 f 由正轉負處(x = 2)有最大值,在 f 轉向處(x = 0 是其峰值,x = 4 是其最低點)有反曲點。", facts: () => [['max', `g(2) = 2π ≈ ${f3(2 * Math.PI)}`], ['inflection', `g(0) = π ≈ ${f3(Math.PI)}`], ['inflection', `g(4) = 2π − 2 ≈ ${f3(M.gS(4))}`], ["絕對最小值", "g(−2) = 0"]] },
  // 6.6
  fProp: { text: "同一個 f:一個半圓,接著是軸下方的三角形。", facts: () => [["∫ 從 −2 到 2", `2π ≈ ${f3(2 * Math.PI)}`], ["∫ 從 2 到 6", '−4'], ["∫ 從 −2 到 6", `2π − 4 ≈ ${f3(M.intS(-2, 6))}`]] },
  splitC: { text: "在 c 處把 [−2, 6] 分開:從 −2 到 c 的積分(紅色)加上從 c 到 6 的積分(藍色)等於整體,不論 c 在哪裡。", facts: s => { const c = M.propC(s.c), l = M.intS(-2, c), r = M.intS(c, 6); return [['c', f(c)], ["∫ 從 −2 到 c", f3(l)], ["∫ 從 c 到 6", f3(r)], ['sum', f3(l + r)]]; } },
  // 6.7
  fFtc: { text: "f(x) = x²。紅色面積從 a = 1 到 b。", facts: s => { const b = M.ftcB(s.c); return [['b', f(b)], ["面積(辛普森法)", f3(M.simpson(M.f7, 1, Math.max(b, 1)))]]; } },
  FFtc: { text: "F(x) = x³/3 + C。任何 C 都是 x² 的反導數;圖中的 C 會不斷變化。", facts: s => [["目前的 C", f(M.ftcC(s.c))], ['F′(x)', 'x²']] },
  rise: { text: "F 從 x = a 到 x = b 的增量。它等於 f 下方的面積,而 C 會把兩端同樣抬高,因此被抵消。", facts: s => { const b = M.ftcB(s.c), C = M.ftcC(s.c); return [['F(a)', f3(M.F7(1) + C)], ['F(b)', f3(M.F7(b) + C)], ['F(b) − F(a)', f3(M.F7(b) - M.F7(1))], ["在 b = 2 時", `7/3 ≈ ${f3(M.FTC7)}`]]; } },
  // 6.8
  family: { text: "x² − 1 的反導數彼此只差一個常數:每一個都是 x³/3 − x 上下平移。在任何 x 處,它們的切線都互相平行。", facts: s => { const x = M.famX(s.c); return [['x', f(x)], ["各自的斜率", f3(M.f8(x))], ["顯示的 C", '−2, −1, 0, 1, 2']] } },
  picked: { text: "初始條件會選出其中一個:F(0) = 1 得 0 − 0 + C = 1,所以 F(x) = x³/3 − x + 1。", facts: s => { const x = M.famX(s.c); return [['F(x)', "x³/3 − x + 1"], ['F(0)', '1'], [`F(${f(x)})`, f3(M.F8(x) + 1)]]; } },
  // 6.9
  xSide: { text: "原本寫成 x 的積分:2x cos(x²),從 0 到 √(π/2)。", facts: s => { const x = M.subX(s.c); return [['x', f3(x)], ["目前累積的面積", f3(M.simpson(M.h9, 0, x))]]; } },
  uSide: { text: "令 u = x² 之後:cos u,從 0 到 π/2。到目前為止的面積是 sin u。", facts: s => { const x = M.subX(s.c); return [["u = x²", f3(x * x)], ["到目前為止的面積,sin u", f3(Math.sin(x * x))]]; } },
  strips: { text: "x 處寬度為 dx 的一條帶,以及它在 u 中落在哪裡:在 x² 處,寬度為 (x + dx)² − x² ≈ 2x dx。變高變窄,或變矮變寬:面積相同。", facts: s => { const x = M.subX(s.c), x2 = Math.min(x + M.DX9, M.XB9); return [["x 方向的寬度", f3(x2 - x)], ["u 方向的寬度", f3(x2 * x2 - x * x)], ["x 方向的面積", f3(M.simpson(M.h9, x, x2, 40))], ["u 方向的面積", f3(Math.sin(x2 * x2) - Math.sin(x * x))]]; } },
  // 6.10
  quotient: { text: "長除法:(x² + 2x + 2) ÷ (x + 1) = x + 1,餘式為 1。藍線是商 x + 1;紅色那一層是 1/(x + 1)。", facts: () => [["∫₀² (x + 1)", '4'], ["∫₀² 1/(x + 1)", `ln 3 ≈ ${f3(Math.log(3))}`], ['total', f3(M.DIV10)]] },
  square: { text: "x² + 2x + 5 = (x + 1)² + 4,所以這條曲線是 4/(u² + 4) 向左平移 1,積分的結果是反正切。", facts: s => [["目前的平移量", f(M.shift10(s.c))], ["∫ 從 −1 到 1", `π/2 ≈ ${f3(M.SQV10)}`]] },
  // 6.11
  curveP: { text: "當 x 從 0 變到 1 時,(u, v) = (x, eˣ) 描出的曲線。", facts: s => { const x = M.partsS(s.c); return [['x', f3(x)], ['u', f3(x)], ['v', f3(Math.exp(x))]]; } },
  rectP: { text: "以 (u, v) 為頂點的矩形面積是 uv。曲線把它切成 ∫ v du(紅色,在曲線下方)和 ∫ u dv(藍色,在曲線旁邊)。這就是分部積分,用圖來表示。", facts: s => { const x = M.partsS(s.c); return [['uv', f3(x * Math.exp(x))], ["∫ v du", f3(M.vdu(x))], ["∫ u dv", f3(M.udv(x))], ['sum', f3(M.vdu(x) + M.udv(x))]]; } },
  // 6.12
  fPf: { text: "被積函數 3/(x(x + 3)),即兩部分之和。從 1 到 3 的灰色面積是 ln 2。", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['f(x)', f3(M.f12(x))], ["∫ 從 1 到 3", `ln 2 ≈ ${f3(M.PF12)}`]]; } },
  pieceA: { text: "1/x:A/x 這一項,其中 A = 1,是在 3 = A(x + 3) + Bx 中代入 x = 0 求得。", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['1/x', f3(M.pA12(x))], ["∫ 從 1 到 3", `ln 3 ≈ ${f3(Math.log(3))}`]]; } },
  pieceB: { text: "−1/(x + 3):B/(x + 3) 這一項,其中 B = −1,是代入 x = −3 求得。", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ["−1/(x + 3)", f3(M.pB12(x))], ["∫ 從 1 到 3", `−ln (6/4) ≈ ${f3(-Math.log(1.5))}`]]; } },
  // 6.13
  inv1: { text: "y = 1/x。從 1 到 b 的面積是 ln b,它會無限增長:從 1 到 ∞ 的 ∫ 發散。", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area1(b))], ["當 b → ∞", '∞']]; } },
  inv2: { text: "y = 1/x²。從 1 到 b 的面積是 1 − 1/b,永遠不會超過 1:從 1 到 ∞ 的 ∫ 收斂到 1。", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area2(b))], ["當 b → ∞", '1']]; } },
  tally: { text: "這兩個面積作為 b 的函數。1 − 1/b 趨近 1 處的紅線;ln b 則持續上升。", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ["1 − 1/b", f3(M.area2(b))], ["ln b", f3(M.area1(b))], ["在 b = 1000 時", `${f3(M.area2(1000))}, ${f3(M.area1(1000))}`]]; } },
  // 6.14
  integrand: { text: "一次一個被積函數,每個都變形成下一個。陰影面積是它從 0 到 3 的積分。", facts: s => { const p = M.PICK[M.pickAt(s.c).i]; return [['method', p.how], ["∫ 從 0 到 3", f3(p.val)]]; } },
};
