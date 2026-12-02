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
    kicker: "第2章", title: "導數", sub: "某一點的斜率",
    body: `
      <p class="lede">導數衡量函數在單一輸入值處變化得多快:也就是圖形在某一點的斜率。</p>
      <p>上方的圖是 <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>。紅線與曲線在該點有相同的傾斜程度,稱為<b>切線</b>。下方的圖畫出每個 <i>x</i> 處切線的斜率。這是一個新的函數,即<b>導函數</b>,<i>f</i> ′(<i>x</i>) = <i>x</i>² − 1。</p>
      <p><i>f</i> 上升的地方,<i>f</i> ′ 為正;<i>f</i> 下降的地方,<i>f</i> ′ 為負。在峰頂與谷底,<i>x</i> = ±1,切線是水平的,<i>f</i> ′ = 0。</p>
      <p>本章會用極限來定義導數、從資料估計導數、找出導數不存在的情形,並建立不必使用極限就能求導數的規則。</p>`,
    cam: { target: [ST.pair + 0.3, -2.4, 0], az: 20, el: 9, dist: 32 }, lit: 'ftangent', look: {}, scene: 'pair',
    fig: "函數與它的導數",
  },
  {
    kicker: '2.1', title: "變化率", sub: "從割線到切線",
    body: `
      <p class="lede">一輛小車在 <i>t</i> 秒後的位置為 <i>s</i>(<i>t</i>) = <i>t</i>² 公尺。在 <i>t</i> = ${SA} s 時,它的速度有多快?</p>
      <p>在 [${SA}, ${SA} + <i>h</i>] 上的<b>平均變化率</b>,就是通過 <i>P</i> 與 <i>Q</i> 的<b>割線</b>斜率:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{s(${SA}+h) - s(${SA})}{h} &= \frac{(${SA}+h)^2 - ${M.s(SA)}}{h} \\ &= ${M.ds(SA)} + h\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>h</i> (s)</th>${M.SEC.hs.map(h => `<td>${num(h)}</td>`).join('')}</tr>
        <tr><th>平均速度 (m/s)</th>${M.SEC.hs.map(h => `<td>${num(M.secSlope(h))}</td>`).join('')}</tr>
      </table>
      <p>當 <i>h</i> → 0,<i>Q</i> 滑向 <i>P</i>,割線變成切線,平均值逐漸趨近 ${M.ds(SA)}。在 <i>t</i> = ${SA} 的<b>瞬時變化率</b>是 ${M.ds(SA)} m/s,也就是 <i>P</i> 點切線的斜率。</p>
      <p>變化率的單位是每單位輸入對應的輸出單位:這裡是公尺每秒。</p>`,
    cam: { target: [ST.sec + 1, 2.25, 0], az: -10, el: 4, dist: 19.5 }, lit: 'secant', look: {}, scene: 'sec',
    fig: "割線變成切線",
  },
  {
    kicker: '2.2', title: "導數", sub: "差商的極限",
    body: `
      <p class="lede"><i>f</i> 在 <i>x</i> = <i>a</i> 處的導數,是割線斜率的極限(若該極限存在):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f'(a) &= \lim_{h\to0}\frac{f(a+h) - f(a)}{h} \\ &= \lim_{x\to a}\frac{f(x) - f(a)}{x - a}\end{aligned}`)}</div>
      <p>這兩種形式是同一個極限,只要令 <i>x</i> = <i>a</i> + <i>h</i>。當極限存在時,稱 <i>f</i> 在 <i>a</i> 處<b>可微</b>。</p>
      <p>讓 <i>a</i> 變動,<i>f</i> ′ 就成了一個函數。對 <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>,展開並約去 <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{f(x+h) - f(x)}{h} \\ &= x^2 + xh + \tfrac13h^2 - 1 \;\to\; x^2 - 1\end{aligned}`)}</div>
      <p><i>f</i> ′(<i>x</i>)、<i>y</i> ′、<i>dy</i>/<i>dx</i> 與 (<i>d</i>/<i>dx</i>) <i>f</i>(<i>x</i>) 都是它的記法。在 <i>x</i> = ${PA} 時,<i>f</i> ′(${PA}) = ${M.dg(PA)},所以該處的切線是 ${tex.inline(String.raw`y = ${fr(M.g(PA))} + ${M.dg(PA)}(x - ${PA})`)}。</p>`,
    cam: { target: [ST.pair, -2.4, 0], az: -8, el: 3, dist: 30 }, lit: 'fderiv', look: {}, scene: 'pair',
    fig: "f′ 描繪 f 的斜率",
  },
  {
    kicker: '2.3', title: "估計導數", sub: "由數值表估計",
    body: `
      <p class="lede">從表格只能估計導數,方法是用最鄰近兩筆讀數的割線斜率。一杯咖啡正在變涼;要估計 <i>T</i> ′(${C.at}),可用 <i>t</i> = ${C.at} 兩側的讀數:</p>
      <table class="data">
        <tr><th><i>t</i> (min)</th>${M.TABLE.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        <tr><th><i>T</i>(<i>t</i>) (°C)</th>${M.TABLE.map(([, y]) => `<td>${y.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}T'(${C.at}) &\approx \frac{T(${C.hi}) - T(${C.lo})}{${C.hi} - ${C.lo}} \\ &= \frac{${M.Tread(C.hi).toFixed(1)} - ${M.Tread(C.lo).toFixed(1)}}{${C.hi - C.lo}} \\ &= ${t(M.ESTIMATE)}\ {}^\circ\text{C/min}\end{aligned}`)}</div>
      <p>放到情境中:在 <i>t</i> = ${C.at} min 時,溫度約以每分鐘 ${f(-M.ESTIMATE, 1)} °C 的速率下降。單位:<i>T</i> 的單位除以 <i>t</i> 的單位。</p>
      <p>藍色的<b>對稱差商</b> [<i>T</i>(7 + <i>h</i>) − <i>T</i>(7 − <i>h</i>)]/2<i>h</i> 會收斂到真正的切線,斜率為 ${f(M.dT(C.at))}。</p>`,
    cam: { target: [ST.cool + 3, 3.1, 0], az: -6, el: 3, dist: 23 }, lit: 'chord', look: {}, scene: 'cool',
    fig: "估計 T′(7)",
  },
  {
    kicker: '2.4', title: "可微與連續", sub: "導數不存在之處",
    body: `
      <p class="lede">若 <i>f</i> 在 <i>a</i> 處可微,則 <i>f</i> 在 <i>a</i> 處連續。反過來則不成立。</p>
      <p>要有導數,從左邊(藍)與右邊(紅)的割線斜率必須趨近<b>同一個有限</b>的數。在 <i>x</i> = 0 處:</p>
      <table class="data">
        <tr><th></th><th>左</th><th>右</th></tr>
        <tr><td>尖角,|<i>x</i>|</td><td>−1</td><td>1</td></tr>
        <tr><td>尖點,<i>x</i><sup>2/3</sup></td><td>−∞</td><td>+∞</td></tr>
        <tr><td>垂直切線,<i>x</i><sup>1/3</sup></td><td>+∞</td><td>+∞</td></tr>
        <tr><td>跳躍</td><td>−∞</td><td>${f(M.rightSlope(M.FAILS[3].f, 1), 1)}</td></tr>
      </table>
      <p>前三者在 0 處連續,但不可微;跳躍則連連續都不是。</p>
      <p><b>接合處。</b><i>g</i>(<i>x</i>) 在 <i>x</i> ≤ ${M.PIECE.at} 時為 <i>x</i>²,在 <i>x</i> > ${M.PIECE.at} 時為 2<i>x</i> − 1。兩段在 <i>x</i> = ${M.PIECE.at} 處的值都是 ${M.PIECE.left(M.PIECE.at)},所以 <i>g</i> 連續;斜率 ${M.PIECE.dleft(M.PIECE.at)} 與 ${M.PIECE.dright(M.PIECE.at)} 相等,所以 <i>g</i> ′(${M.PIECE.at}) = ${M.PIECE.dright(M.PIECE.at)}。要先檢查連續性:沒有連續性,斜率相等也沒有意義。</p>`,
    cam: { target: [ST.diff, 0.35, 0], az: -5, el: 3, dist: 25 }, lit: 'corner', look: {}, scene: 'diff',
    fig: "x = 0 處的左割線與右割線",
  },
  {
    kicker: '2.5', title: "冪法則", sub: "把次方放到前面,再把次方減 1",
    body: `
      <p class="lede">對任何實數 <i>n</i>,${tex.inline(String.raw`\dfrac{d}{dx}\,x^n = n\,x^{n-1}`)}。</p>
      <p><b>為什麼,以 <i>n</i> = 3 為例。</b>把邊長為 <i>x</i> 的立方體增加 Δ<i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{(x+\Delta x)^3 - x^3}{\Delta x} \\ &= 3x^2 + 3x\,\Delta x + (\Delta x)^2 \;\to\; 3x^2\end{aligned}`)}</div>
      <p>三塊紅色的板就是 3<i>x</i>²Δ<i>x</i>;藍色的長條與黑色的角落縮小得比 Δ<i>x</i> 更快。在 <i>x</i> = ${M.CUBE.x} 時,邊長每增加一個單位,體積增加 ${M.cubeSlope} 立方單位。</p>
      <p>先把根式與倒數改寫成冪:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><th>寫成冪</th><th><i>f</i> ′(<i>x</i>)</th></tr>
        <tr><td><i>x</i><sup>5</sup></td><td><i>x</i><sup>5</sup></td><td>5<i>x</i><sup>4</sup></td></tr>
        <tr><td>1/<i>x</i><sup>2</sup></td><td><i>x</i><sup>−2</sup></td><td>−2<i>x</i><sup>−3</sup> = −2/<i>x</i><sup>3</sup></td></tr>
        <tr><td>√<i>x</i></td><td><i>x</i><sup>1/2</sup></td><td>½<i>x</i><sup>−1/2</sup> = 1/(2√<i>x</i>)</td></tr>
      </table>
      <p>指數必須是常數:2<sup><i>x</i></sup> 不是冪函數。</p>`,
    cam: { target: [ST.cube + 0.5, 0.5, 0.5], az: 36, el: 24, dist: 21 }, lit: 'slabs', look: {}, scene: 'cube',
    fig: "(x + Δx)³ 的拆解",
  },
  {
    kicker: '2.6', title: "和與常數倍", sub: "逐項微分",
    body: `
      <p class="lede">導數可以通過和、差與常數倍,而常數本身的導數為 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}(c)' = 0 \qquad (c\,f)' = c\,f' \\ (f \pm g)' = f' \pm g'\end{gathered}`)}</div>
      <p>在圖中,<i>u</i> = <i>x</i>²/2(藍)的斜率是 <i>x</i>,<i>v</i> = 3 − <i>x</i>(灰)的斜率是 −1。在每個 <i>x</i> 處,<i>u</i> + <i>v</i>(黑)的斜率是兩者之和,<i>x</i> − 1。常數 3 把 <i>v</i> 往上抬,卻不改變它的傾斜。</p>
      <p><b>例題。</b>逐項來做:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f(x) &= 4x^3 - 5x^2 + 7x - 2 \\ f'(x) &= 12x^2 - 10x + 7\end{aligned}`)}</div>
      <p>所以 <i>f</i> ′(${M.POLY.at}) = ${M.dpoly(M.POLY.at)}。−2 沒有任何貢獻。</p>
      <p>先拆開:(<i>x</i>² + 3)/<i>x</i> = <i>x</i> + 3<i>x</i><sup>−1</sup>,其導數為 1 − 3/<i>x</i>²。</p>`,
    cam: { target: [ST.sum + 1.25, 2.75, 0], az: -8, el: 3, dist: 25.5 }, lit: 'uv', look: {}, scene: 'sum',
    fig: "斜率相加",
  },
  {
    kicker: '2.7', title: "正弦、餘弦、eˣ 與 ln x", sub: "必須記住的四個導數",
    body: `
      <p class="lede"><i>x</i> 以弧度為單位:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>sin <i>x</i></td><td>cos <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>ln <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>cos <i>x</i></td><td>−sin <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>1/<i>x</i></td></tr>
      </table>
      <p><b>上圖。</b>藍點畫出 sin <i>x</i> 的斜率,並描出 cos <i>x</i>:在 <i>x</i> = 0 為 1,在峰頂為 0,在 ±π 為 −1。</p>
      <p><b>下圖。</b><i>e</i><sup><i>x</i></sup> 的導數就是它自己:斜率等於高度(虛線)。ln <i>x</i> 是它對 <i>y</i> = <i>x</i> 的鏡像,所以斜率互為倒數:在 (<i>a</i>, <i>e</i><sup><i>a</i></sup>) 處為 <i>e</i><sup><i>a</i></sup>,在 (<i>e</i><sup><i>a</i></sup>, <i>a</i>) 處為 1/<i>e</i><sup><i>a</i></sup>。</p>
      <p><b>例題。</b>用 2.6 的規則:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\tfrac{d}{dx}\big(3\sin x - 2e^x + 5\ln x\big) \\ &= 3\cos x - 2e^x + \tfrac5x\end{aligned}`)}</div>
      <p>在 <i>x</i> = ${M.MIX.at}:3 cos 1 − 2<i>e</i> + 5 = ${f(M.MIX.df(M.MIX.at), 3)}。</p>`,
    cam: { target: [ST.trig + 0.4, -0.75, 0], az: -6, el: 3, dist: 34 }, lit: 'cos', look: {}, scene: 'trig',
    fig: "sin x、eˣ 與 ln x 的斜率",
  },
  {
    kicker: '2.8', title: "乘法法則", sub: "不是導數的乘積",
    body: `
      <div class="eq">${tex(String.raw`(f g)' = f'g + f g'`)}</div>
      <p class="lede">把 <i>f</i>·<i>g</i> 想成一個邊長為 <i>f</i> 與 <i>g</i> 的矩形面積。</p>
      <p>讓 <i>x</i> 增加 Δ<i>x</i>。面積多了一條紅色長條 <i>f</i>·Δ<i>g</i>、一條藍色長條 <i>g</i>·Δ<i>f</i>,以及黑色的角落 Δ<i>f</i>·Δ<i>g</i>。除以 Δ<i>x</i> 並令它趨近 0:長條給出 <i>f g</i> ′ + <i>g f</i> ′,而角落消失。</p>
      <p><b>從表格。</b><i>f</i>(2) = ${M.PROD.f},<i>f</i> ′(2) = ${M.PROD.df},<i>g</i>(2) = ${M.PROD.g},<i>g</i> ′(2) = ${M.PROD.dg}。對 <i>h</i> = <i>f g</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}h'(2) &= f'(2)g(2) + f(2)g'(2) \\ &= ${M.PROD.df}\cdot${M.PROD.g} + ${M.PROD.f}\cdot${M.PROD.dg} = ${M.PROD_RATE}\end{aligned}`)}</div>
      <p>而不是 <i>f</i> ′(2)<i>g</i> ′(2) = ${M.PROD.df * M.PROD.dg}。這就是圖中的情形:邊長為 ${M.PROD.f} 與 ${M.PROD.g},每單位 <i>x</i> 分別以 ${M.PROD.df} 與 ${M.PROD.dg} 增長。</p>
      <p><b>從公式。</b>(<i>x</i>²<i>e</i><sup><i>x</i></sup>)′ = 2<i>x</i> <i>e</i><sup><i>x</i></sup> + <i>x</i>²<i>e</i><sup><i>x</i></sup> = <i>x e</i><sup><i>x</i></sup>(<i>x</i> + 2)。</p>`,
    cam: { target: [ST.prod + 2, 1.2, 0], az: -16, el: 24, dist: 16.5 }, lit: 'stripG', look: {}, scene: 'prod',
    fig: "面積 f·g 的增長",
  },
  {
    kicker: '2.9', title: "除法法則", sub: "分母乘分子的導數,減分子乘分母的導數",
    body: `
      <div class="eq">${tex(String.raw`\left(\frac{f}{g}\right)' = \frac{f'g - f g'}{g^2}, \quad g \ne 0`)}</div>
      <p class="lede">順序很重要:把分子的兩項對調,正負號就會反過來。</p>
      <p><b>例題。</b><i>q</i>(<i>x</i>) = (3<i>x</i> + 1)/(<i>x</i>² + 1):<i>f</i> = 3<i>x</i> + 1,<i>f</i> ′ = 3,<i>g</i> = <i>x</i>² + 1,<i>g</i> ′ = 2<i>x</i>。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q'(x) &= \frac{3(x^2+1) - (3x+1)(2x)}{(x^2+1)^2} \\ &= \frac{-3x^2 - 2x + 3}{(x^2+1)^2}\end{aligned}`)}</div>
      <p>在 <i>x</i> = ${M.QUOT.at} 時:<i>q</i> ′(1) = (3·2 − 4·2)/2² = ${tex.inline(fr(M.dq(M.QUOT.at)))}。把兩個導數相除,3/(2·1) = 3/2,是錯的,連正負號都不對。</p>
      <p>藍色曲線是 <i>q</i> ′。它在切線水平的地方等於零:在最高點(<i>x</i> = ${f(M.QPEAK, 3)})和最低點(<i>x</i> = ${f(M.QLOW, 3)})。</p>`,
    cam: { target: [ST.quot, 1, 0], az: -6, el: 3, dist: 24 }, lit: 'dquot', look: {}, scene: 'quot',
    fig: "q 與它的斜率 q′",
  },
  {
    kicker: '2.10', title: "正切、餘切、正割、餘割", sub: "由正弦、餘弦與除法法則推得",
    body: `
      <p class="lede">把它們各寫成正弦與餘弦的商,再用 2.9。對 tan <i>x</i> = sin <i>x</i>/cos <i>x</i>,分子是 cos <i>x</i> · cos <i>x</i> − sin <i>x</i> · (−sin <i>x</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(\tan x)' &= \frac{\cos^2 x + \sin^2 x}{\cos^2 x} \\ &= \frac{1}{\cos^2 x} = \sec^2 x\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>tan <i>x</i></td><td>cot <i>x</i></td><td>sec <i>x</i></td><td>csc <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>sec² <i>x</i></td><td>−csc² <i>x</i></td><td>sec <i>x</i> tan <i>x</i></td><td>−csc <i>x</i> cot <i>x</i></td></tr>
      </table>
      <p>帶「co-」的函數,導數都帶負號。</p>
      <p>在圖中,tan <i>x</i> 在漸近線 ±π/2 之間上升,而且從不水平:它的斜率 sec² <i>x</i>(藍色)never 小於 1,只有在 <i>x</i> = 0 時才等於 1。在 <i>x</i> = π/4 時,斜率為 sec²(π/4) = ${f(M.sec2(Math.PI / 4), 0)}。</p>
      <p><b>例題。</b>在 <i>x</i> = π/3 時,(sec <i>x</i>)′ = sec(π/3) tan(π/3) = 2√3 ≈ ${f(Math.tan(Math.PI / 3) / Math.cos(Math.PI / 3), 3)}。</p>`,
    cam: { target: [ST.tan, 0.75, 0], az: -6, el: 3, dist: 25.5 }, lit: 'sec2', look: {}, scene: 'tan',
    fig: "tan x 與它的斜率 sec² x",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const F = (x, n = 3) => f(x, n);
const failFacts = k => s => {
  const h = M.diffH(s.c), fn = M.FAILS.find(x => x.key === k).f;
  return [['h', F(h)], ["左割線斜率", F(M.leftSlope(fn, h), 2)], ["右割線斜率", F(M.rightSlope(fn, h), 2)]];
};
export const PLATES = {
  fcurve: { text: "f(x) = x³/3 − x 先上升,在 x = −1 轉向,下降,在 x = 1 再轉向,然後又上升。", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f(x)', F(M.g(x))]]; } },
  ftangent: { text: "切線在一點與曲線相觸,斜率與曲線在該點的斜率相同。它的斜率就是該 x 處的導數。", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ["斜率 f′(x) = x² − 1", F(M.dg(x))], ["所以 f 是", Math.abs(M.dg(x)) < 0.02 ? 'turning' : M.dg(x) > 0 ? 'increasing' : 'decreasing']]; } },
  fderiv: { text: "導函數:它在每個 x 處的高度,就是 f 在該 x 處的斜率。它在 x = ±1 時為零,此處 f 轉向;在兩者之間為負,此處 f 下降。", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f′(x)', F(M.dg(x))]]; } },
  sgraph: { text: "小車的位置,s(t) = t² 公尺。越陡表示越快。P 標示 t = 1 s。", facts: () => [['P', '(1, 1)'], ['s′(t)', '2t'], ['s′(1)', "2 m/s"]] },
  secant: { text: "割線連接 P 與 h 秒後的 Q。它的斜率是這段區間的平均速度,2 + h。隨著 h 縮小,它會轉向切線。", facts: s => { const h = M.secH(s.c); return [['h', `${F(h)} s`], ["Δs", `${F(M.s(1 + h) - M.s(1))} m`], ["斜率 Δs/h", `${F(M.secSlope(h))} m/s`]]; } },
  stangent: { text: "P 點的切線:割線的極限。它的斜率 2 m/s,就是小車在 t = 1 s 這一瞬間的速度。", facts: () => [['slope', "2.000 m/s"], ['line', "s = 1 + 2(t − 1)"]] },
  formula: { text: "這張表來自 T = 22 + 68e^(−t/10),也就是牛頓冷卻,溫度朝 22 °C 的室溫下降。只有表格時,這條曲線是未知的。", facts: () => [["T′(7) 的精確值", `${F(M.dT(M.COOL.at))} °C/min`]] },
  data: { text: "五筆讀數。它們之間沒有測量,所以斜率只能估計。", facts: () => M.TABLE.map(([x, y]) => [`T(${x})`, `${y.toFixed(1)} °C`]) },
  chord: { text: "通過 t = 5 與 t = 9 讀數的割線,這是 7 兩側最近的讀數。它的斜率就是 T′(7) 的估計值。", facts: () => [['slope', `(${M.Tread(9).toFixed(1)} − ${M.Tread(5).toFixed(1)})/4`], ["T′(7) ≈", `${f(M.ESTIMATE)} °C/min`]] },
  symm: { text: "以 t = 7 為中心的割線,從 7 − h 到 7 + h。在 h = 2 時,它就是表格的割線;隨著 h 縮小,它會變成切線。", facts: s => { const h = M.coolH(s.c); return [['h', `${F(h)} min`], ["[T(7+h) − T(7−h)]/2h", `${F(M.symDiff(M.T, M.COOL.at, h))} °C/min`], ['T′(7)', `${F(M.dT(M.COOL.at))} °C/min`]]; } },
  corner: { text: "y = |x|。連續,但左側斜率為 −1,右側為 1。割線的斜率始終不一致,所以在 0 處沒有導數。", facts: failFacts('corner') },
  cusp: { text: "y = x^(2/3)。連續;兩側從相反方向垂直地靠近,斜率 → −∞ 與 +∞。", facts: failFacts('cusp') },
  vert: { text: "y = x^(1/3)。連續;兩條割線都趨於垂直。切線存在,但斜率為無限大,所以 f′(0) 不存在。", facts: failFacts('vert') },
  jump: { text: "跳躍:f(0) = 0,但在 0 的左邊附近,圖形接近 1。不連續,所以不可微;左側割線的斜率會無限增大。", facts: failFacts('jump') },
  cube: { text: "邊長 x = 2 的立方體:體積 x³ = 8。", facts: () => [['x', '2'], ['x³', '8']] },
  slabs: { text: "三塊薄板,每塊為 x × x × Δx:合起來是 3x²Δx,即新增體積中與 Δx 成正比的部分。除以 Δx:3x²。", facts: s => { const dx = M.cubeDx(s.c); return [["Δx", F(dx)], ['3x²Δx', F(3 * 4 * dx)], ['ΔV/Δx', F(M.cubeRate(dx))], ['3x²', `${M.cubeSlope}`]]; } },
  rods: { text: "三根長條,每根為 x × Δx × Δx。除以 Δx 後仍帶有 Δx,所以在極限中會消失。", facts: s => { const dx = M.cubeDx(s.c); return [['3x(Δx)²', F(3 * 2 * dx * dx, 4)], ["÷ Δx", F(6 * dx, 4)]]; } },
  corner3: { text: "角落的小立方體,每邊都是 Δx:(Δx)³。除以 Δx 後是 (Δx)²,在極限中消失。", facts: s => { const dx = M.cubeDx(s.c); return [['(Δx)³', F(dx ** 3, 4)]]; } },
  u: { text: "u(x) = x²/2:斜率 x。", facts: s => { const x = M.sumX(s.c); return [['x', F(x)], ['u′(x)', F(M.du(x))]]; } },
  v: { text: "v(x) = 3 − x:斜率處處為 −1 的直線。3 決定它的高度,而不是斜率。", facts: () => [['v′(x)', '−1']] },
  uv: { text: "u + v = x²/2 − x + 3。在每個 x 處,它的切線斜率等於另外兩條切線斜率之和。", facts: s => { const x = M.sumX(s.c); return [['u′', F(M.du(x))], ['v′', F(M.dv(x))], ["(u + v)′", F(M.du(x) + M.dv(x))]]; } },
  sin: { text: "y = sin x 的切線。它的斜率是 cos x。", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["sin x", F(Math.sin(x))], ['slope', F(Math.cos(x))]]; } },
  cos: { text: "藍點的高度,就是 sin x 在同一個 x 處的斜率。它的軌跡是 y = cos x。", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["cos x", F(Math.cos(x))]]; } },
  exp: { text: "y = eˣ:每一點的斜率都等於高度。灰色豎線是高度;紅色切線具有這個斜率。", facts: s => { const a = M.expA(s.c); return [['x', F(a)], ['eˣ', F(Math.exp(a))], ['slope', F(Math.exp(a))]]; } },
  ln: { text: "y = ln x 是 y = eˣ 對 y = x 的鏡射,這會把每個斜率 m 變成 1/m。所以 ln x 在 x 處的斜率是 1/x。", facts: s => { const a = M.expA(s.c), x = Math.exp(a); return [['x', F(x)], ["ln x", F(a)], ["斜率 1/x", F(1 / x)]]; } },
  area: { text: `一個邊長為 f(2) = ${M.PROD.f} 與 g(2) = ${M.PROD.g} 的矩形:面積是乘積 f·g = ${M.PROD.f * M.PROD.g}。`, facts: () => [['f·g', `${M.PROD.f * M.PROD.g}`]] },
  stripG: { text: "f 不變,g 增加 Δg = g′Δx:一條面積為 f·Δg 的長條。每 Δx:f·g′。", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['f·Δg', F(M.PROD.f * M.PROD.dg * dx)], ['f·g′', `${M.PROD.f * M.PROD.dg}`]]; } },
  stripF: { text: "g 不變,f 增加 Δf = f′Δx:一條面積為 g·Δf 的長條。每 Δx:g·f′。", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['g·Δf', F(M.PROD.g * M.PROD.df * dx)], ['g·f′', `${M.PROD.g * M.PROD.df}`]]; } },
  cornerFG: { text: "角落的小矩形 Δf·Δg = f′g′(Δx)²。除以 Δx 後仍帶有 Δx,所以在極限中會消失。", facts: s => { const dx = M.prodDx(s.c); return [['Δf·Δg', F(M.PROD.df * M.PROD.dg * dx * dx, 4)], ['ΔA/Δx', F(M.prodRate(dx))], ['limit', `${M.PROD_RATE}`]]; } },
  quot: { text: "q = (3x + 1)/(x² + 1),以及它的切線。", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q(x)', F(M.q(x))], ['q′(x)', F(M.dq(x))]]; } },
  dquot: { text: "用商法則求得的 q′。在 q 上升處為正,在最高點與最低點為零,在 q 下降處為負。", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q′(x)', F(M.dq(x))]]; } },
  tan: { text: "y = tan x = sin x / cos x,在 cos x = 0 處無定義。在漸近線之間始終遞增。", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["tan x", F(Math.tan(x))], ['slope', F(M.sec2(x))]]; } },
  sec2: { text: "sec² x = 1/cos² x,是 tan x 的斜率。永遠不小於 1。", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["sec² x", F(M.sec2(x))]]; } },
};
