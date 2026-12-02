// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sign = v => v > 0 ? '+' : '−';
const [X6, Y6] = M.WIN6;
const FIN = M.FIN12, DOMF = M.dom12(FIN), RANF = M.range12(FIN);

export const PAGES = [
  {
    kicker: "第 1 章", title: "多項式函數與有理函數", sub: "輸出如何隨輸入變化",
    body: `
      <p class="lede">函數把每個輸入配成一個輸出。微積分預備要問的是,輸入改變時輸出如何<b>變化</b>:在哪裡上升、下降,變得多快,以及遠處會發生什麼事。</p>
      <p>圖形是三次函數 ${tex.inline(String.raw`p(x) = \tfrac{1}{2}(x + 2)(x - 1)(x - 3)`)}。它的因式顯示它的<b>零點</b> ${M.ZEROS0.map(z => g(z)).join(', ')},也就是它與 <i>x</i> 軸相交的地方。紅色的<b>割線</b>沿著它滑動;割線的斜率就是它所在區間上的<b>平均變化率</b>。在 [${M.EX0[0]}, ${M.EX0[1]}] 上:</p>
      <div class="eq">${tex(String.raw`\frac{p(${M.EX0[1]}) - p(${M.EX0[0]})}{${M.EX0[1]} - ${M.EX0[0]}} = \frac{${g(M.p0(M.EX0[1]))} - ${g(M.p0(M.EX0[0]))}}{${M.EX0[1] - M.EX0[0]}} = ${g(M.aroc(M.p0, ...M.EX0))}`)}</div>
      <p>本章是 AP Precalculus 的第 1 單元,也是考試中份量最大的單元(約 30–40%)。它為<b>多項式</b>函數(<i>x</i> 的各次方之和)與<b>有理</b>函數(一個多項式除以另一個)建立工具:變化率、零點、端點行為、漸近線與洞、變換,最後是挑選並建立函數來為真實資料建模。</p>`,
    cam: cam('open', 15, { az: -10, el: 5 }), lit: 'sec0', look: {}, scene: 'open',
    fig: "一個三次函數、它的零點與一條割線",
  },
  {
    kicker: '1.1', title: "一起變化", sub: "輸入與輸出,一起變動",
    body: `
      <p class="lede">函數 <i>f</i> 把每個輸入 <i>x</i> 送到一個輸出 <i>f</i>(<i>x</i>)。輸入改變時,輸出也跟著一起變化。圖形同時顯示兩者:輸入沿著 <i>x</i> 軸,輸出則是高度。</p>
      <p>隨著 <i>x</i> 移動,跟著 ${tex.inline("f(x) = x^3 - 3x")} 上的點看。它的灰色輔助線把輸入向下帶到 <i>x</i> 軸,把輸出向旁邊帶到 <i>y</i> 軸。</p>
      ${rows(["<i>x</i>", ...M.TABLE1.map(x => g(x))], [["<i>f</i>(<i>x</i>)", ...M.TABLE1.map(x => g(M.f1(x)))]])}
      <p>若在某個區間上,輸入增加時輸出總是增加,則 <i>f</i> 在該區間上<b>遞增</b>:對區間內所有 <i>a</i> &lt; <i>b</i>,都有 <i>f</i>(<i>a</i>) &lt; <i>f</i>(<i>b</i>)。若輸出總是減少,則為<b>遞減</b>。這裡 <i>f</i> 在 <i>x</i> &lt; ${M.TURN1[0]} 時遞增(紅色),在 ${M.TURN1[0]} 與 ${M.TURN1[1]} 之間遞減(藍色),在 ${M.TURN1[1]} 之後又遞增。</p>
      <p>圖形在 <i>x</i> 軸上方的地方輸出為<b>正</b>,在下方的地方為<b>負</b>。它在<b>零點</b>改變正負號,零點就是使 <i>f</i>(<i>x</i>) = 0 的輸入:這裡是 0 與 ±√3 ≈ ±${f(M.ZERO1)}。</p>
      <p>在實際情境中,同樣的詞也適用:以固定速率把水倒進花瓶,水深會增加,在瓶身窄的地方增加得快,在寬的地方增加得慢。水深對體積的圖形,就是這兩個量如何一起變化的圖像。</p>`,
    cam: cam('tandem', 14.5, { az: 8 }), lit: 'tdPt', look: {}, scene: 'tandem',
    fig: "一個輸入與它的輸出",
  },
  {
    kicker: '1.2', title: "變化率", sub: "割線的斜率,與一點的斜率",
    body: `
      <p class="lede"><i>f</i> 在 [<i>a</i>, <i>b</i>] 上的<b>平均變化率</b>,是輸出的變化量除以輸入的變化量:也就是從 (<i>a</i>, <i>f</i>(<i>a</i>)) 到 (<i>b</i>, <i>f</i>(<i>b</i>)) 的割線斜率。</p>
      <div class="eq">${tex(String.raw`\frac{f(b) - f(a)}{b - a}`)}</div>
      <p>某一點的<b>變化率</b>,可以用該點附近越來越小的區間上的平均變化率來近似。對 ${tex.inline(String.raw`f(x) = \tfrac{1}{2}x^2`)} 在 <i>x</i> = ${M.A2} 處,取 [${M.A2} − <i>h</i>, ${M.A2}] 上的割線(藍色)與 [${M.A2}, ${M.A2} + <i>h</i>] 上的割線(紅色):</p>
      ${rows(["<i>h</i>", ...M.HS2.map(h => g(h))], [['left', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2 - h, M.A2), 4))], ['right', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2, M.A2 + h), 4))]])}
      <p>這兩欄從兩側逼近 ${M.RATE2}:在 <i>x</i> = ${M.A2} 處的變化率是 ${M.RATE2},也就是虛線切線的斜率。在 <i>x</i> = ${M.B2} 處做同樣的計算,得到 ${M.RATE2B}。</p>
      <p>比較兩者:${M.A2} 處的變化率比 ${M.B2} 處的大,所以隨著 <i>x</i> 增大,圖形變得更陡。要記住兩個關聯:</p>
      <ul class="rules">
        <li>變化率為正,表示 <i>f</i> 在那裡遞增;為負,則遞減;</li>
        <li>變化率遞增的地方,圖形<b>凹向上</b>(向上彎,像這個圖形一樣);變化率遞減的地方,則<b>凹向下</b>。</li>
      </ul>`,
    cam: cam('rates', 14.5, { az: -8 }), lit: 'rtSec', look: {}, scene: 'rates',
    fig: "割線從兩側逼近",
  },
  {
    kicker: '1.3', title: "線性函數與二次函數的變化率", sub: "固定的變化,以及穩定改變的變化",
    body: `
      <p class="lede">讓輸入每次增加相同的量,觀察輸出。變化量的規律,可以分辨線性函數與二次函數。</p>
      ${rows(["<i>x</i>", ...M.XS3.map(String)], [["2<i>x</i> + 1", ...M.XS3.map(x => g(M.L3(x)))], ['change', ...M.D1L.map(d => sign(d) + Math.abs(d))], ["<i>x</i>² − 4<i>x</i> + 5", ...M.XS3.map(x => g(M.Q3(x)))], ['change', ...M.D1Q.map(d => sign(d) + Math.abs(d))], ["變化的變化", ...M.D2Q.map(d => sign(d) + Math.abs(d))]])}
      <p><b>線性</b>:平均變化率在每個區間上都相同,就是斜率 ${M.D1L[0]}。相等的輸入步長,產生相等的輸出變化。</p>
      <p><b>二次</b>:在長度相等的連續區間上,平均變化率是 ${M.D1Q.map(d => g(d)).join(', ')}。它們不是常數,但它們以固定的速率變化,每步 ${M.D2Q[0]}。對 ${tex.inline("ax^2 + bx + c")} 而言,步長為 1 時,這個常數是 2<i>a</i>。</p>
      <p>這些變化率也能找出頂點。到 <i>x</i> = 2 為止它們是負的(函數遞減),之後是正的(遞增),所以最小值在 <i>x</i> = 2。因為變化率遞增,拋物線凹向上;若 <i>a</i> &lt; 0,變化率會遞減,拋物線就凹向下。</p>`,
    cam: cam('linquad', 18.5, { az: 6, dy: 0.2 }), lit: 'lqQSteps', look: {}, scene: 'linquad',
    fig: "相等的步長,兩種規律",
  },
  {
    kicker: '1.4', title: "多項式函數與變化率", sub: "轉折點、反曲點、整體極值",
    body: `
      <p class="lede"><b>多項式函數</b>是 ${tex.inline(String.raw`p(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0`)},其中係數為實數且 <i>a<sub>n</sub></i> ≠ 0。它的<b>次數</b>是 <i>n</i>,<i>a<sub>n</sub></i> 是<b>首項係數</b>。非零常數是 0 次多項式。</p>
      <p>圖形是 ${tex.inline(String.raw`p(x) = \tfrac{1}{4}x^4 - 2x^2 + 1`)}。紅線隨著曲線的斜率移動,也就是它的變化率:</p>
      <ul class="rules">
        <li><b>局部極大值</b>在變化率由正變負的地方:(${M.MAX4}, ${g(M.VMAX4)});</li>
        <li><b>局部極小值</b>在由負變正的地方:(${g(M.MIN4[0])}, ${g(M.VMIN4)}) 與 (${M.MIN4[1]}, ${g(M.VMIN4)});</li>
        <li><b>反曲點</b>在變化率由遞增變遞減、或反過來的地方,凹向也隨之改變:在 <i>x</i> = ±2/√3 ≈ ±${f(M.INF4)}。</li>
      </ul>
      <p>函數所能取的最低值 ${g(M.VMIN4)},是它的<b>整體極小值</b>。偶次多項式一定有整體極大值或整體極小值(當 <i>a<sub>n</sub></i> &gt; 0 時是極小值,如此處);奇次多項式則兩者都沒有,因為它的輸出會跑向 ∞ 與 −∞ 兩端。</p>
      <p>它的零點是 ±(√3 − 1) ≈ ±${f(M.ZEROS4[2])} 與 ±(√3 + 1) ≈ ±${f(M.ZEROS4[3])}。非常數多項式的任兩個相異實零點之間,必有一個局部極大值或極小值:這裡是 ${g(M.MIN4[0])} 處的極小值、${M.MAX4} 處的極大值、${M.MIN4[1]} 處的極小值。</p>`,
    cam: cam('polyrate', 15, { az: -6 }), lit: 'p4Tan', look: {}, scene: 'polyrate',
    fig: "四次函數的轉折點",
  },
  {
    kicker: '1.5', title: "多項式函數與複數零點", sub: "n 次有 n 個零點,重根重複計算",
    body: `
      <p class="lede"><i>n</i> 次多項式恰有 <i>n</i> 個複數零點,重根重複計算。有些可能是實數,有些則不是。</p>
      <p>取 ${tex.inline(String.raw`p(x) = \tfrac{1}{10}(x + 2)^2(x - 1)(x^2 + 1)`)},其次數為 2 + 1 + 2 = ${M.DEG5}。它的零點:</p>
      ${rows(['zero', 'multiplicity', "在圖形上"], [['−2', '2', "碰到 <i>x</i> 軸,但沒有穿過"], ['1', '1', "穿過 <i>x</i> 軸"], ["<i>i</i>, −<i>i</i>", "各 1", "沒有 <i>x</i> 截距:不是實數"]])}
      <ul class="rules">
        <li>當且僅當 (<i>x</i> − <i>a</i>) 是 <i>p</i>(<i>x</i>) 的因式時,<i>a</i> 是 <i>p</i> 的零點;當 <i>a</i> 為實數時,(<i>a</i>, 0) 是 <i>x</i> 截距。</li>
        <li>若 (<i>x</i> − <i>a</i>) 出現 <i>k</i> 次,則 <i>a</i> 的<b>重數</b>為 <i>k</i>。在重數為偶數的實零點,圖形碰到坐標軸後折返;重數為奇數時,則穿過。</li>
        <li>係數為實數時,非實數的零點會成<b>共軛對</b>出現:若 <i>a</i> + <i>bi</i> 是零點,則 <i>a</i> − <i>bi</i> 也是。</li>
      </ul>
      <p>圖形把最後一個因式換成 ${tex.inline("x^2 + q")},並滑動 <i>q</i>。當 <i>q</i> &lt; 0 時,它的零點 ±√(−<i>q</i>) 是實數,即兩個紅色的 <i>x</i> 截距;它們在 <i>q</i> = 0 時相遇,然後一起離開實軸,沿虛軸一上一下,成為 ±<i>i</i>√<i>q</i>。次數與零點的個數始終不變。</p>
      <p><b>偶函數與奇函數。</b>若對每個 <i>x</i> 都有 <i>f</i>(−<i>x</i>) = <i>f</i>(<i>x</i>)(對 <i>y</i> 軸對稱),則 <i>f</i> 為<b>偶</b>函數,像 1.4 的 ${tex.inline(String.raw`\tfrac{1}{4}x^4 - 2x^2 + 1`)};若 <i>f</i>(−<i>x</i>) = −<i>f</i>(<i>x</i>)(對原點對稱),則為<b>奇</b>函數,像 1.1 的 ${tex.inline("x^3 - 3x")}。只含偶次項的多項式是偶函數;只含奇次項的,是奇函數。</p>`,
    cam: cam('complex', 20, { az: 6, dx: 0.3 }), lit: 'cxPair', look: {}, scene: 'complex',
    fig: "實數零點與一對共軛零點",
  },
  {
    kicker: '1.6', title: "多項式函數與端點行為", sub: "遠處,只有首項才重要",
    body: `
      <p class="lede">函數的<b>端點行為</b>,是當 <i>x</i> → ∞ 與 <i>x</i> → −∞ 時它的輸出如何變化。對多項式而言,只由首項決定。</p>
      <p>紅色曲線是 ${tex.inline('p(x) = -x^3 + 3x^2 + x - 3 = -(x + 1)(x - 1)(x - 3)')}。它所在的視窗放大到 ${M.ZOOM6} 倍的大小再縮回來:請看坐標軸上的數字。縮小檢視時,零點擠向原點,起伏消失,曲線貼在它的首項 ${tex.inline('-x^3')}(藍色)上。在 <i>x</i> = ${X6 * M.ZOOM6} 時,<i>p</i>(<i>x</i>) 是 −<i>x</i>³ 的 ${f(M.p6(X6 * M.ZOOM6) / M.lead6(X6 * M.ZOOM6), 3)} 倍。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to\infty} p(x) &= -\infty \\ \lim_{x\to -\infty} p(x) &= \infty \end{aligned}`)}</div>
      ${rows(['', "<i>a<sub>n</sub></i> &gt; 0", "<i>a<sub>n</sub></i> &lt; 0"], [["<i>n</i> 為偶數", "兩端都向上", "兩端都向下"], ["<i>n</i> 為奇數", "左端向下,右端向上", "左端向上,右端向下"]])}
      <p>原因是:${tex.inline(String.raw`p(x) = -x^3\left(1 - \tfrac{3}{x} - \tfrac{1}{x^2} + \tfrac{3}{x^3}\right)`)},而括號中 1 之後的每一項,都會隨 |<i>x</i>| 變大而縮小到 0。極限記號可以讀成「當 <i>x</i> 無限增大時,<i>p</i>(<i>x</i>) 無限減小」。</p>`,
    cam: cam('endpoly', 14.5, { az: -6 }), lit: 'endP', look: {}, scene: 'endpoly',
    fig: "縮小檢視到首項",
  },
  {
    kicker: '1.7', title: "有理函數與端點行為", sub: "首項之比",
    body: `
      <p class="lede"><b>有理函數</b>是兩個多項式的比,${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)},其中 <i>q</i> 不是零多項式。在遠處,每個多項式的行為都像它的首項,所以 <i>r</i> 的行為像兩個首項之比。</p>
      ${rows(['degrees', "水平漸近線", "遠處"], [["分子 &lt; 分母", "<i>y</i> = 0", "3<i>x</i>/(<i>x</i>² + 1) ≈ 3/<i>x</i> → 0"], ["分子 = 分母", "<i>y</i> = 首項係數之比", "(2<i>x</i>² − 1)/(<i>x</i>² + 2) ≈ 2<i>x</i>²/<i>x</i>² = 2"], ["分子 &gt; 分母", "沒有;行為像多項式", "(<i>x</i>² + <i>x</i> + 1)/(<i>x</i> − 1) ≈ <i>x</i>²/<i>x</i> = <i>x</i>"]])}
      <p>在每一張圖中,紅點與藍點分別跑向 −∞ 與 ∞,並貼近紅色虛線。次數相等時,${tex.inline(String.raw`r(100) = ${g(M.r7b(100), 4)}`)}:接近 2,卻從下方永遠到不了。</p>
      <div class="eq">${tex(String.raw`\lim_{x\to\pm\infty} \frac{2x^2 - 1}{x^2 + 2} = 2`)}</div>
      <p>當分子的次數恰好比分母多 1 時,圖形會趨近一條<b>斜漸近線</b>,即一條直線 <i>y</i> = <i>mx</i> + <i>b</i>,可由長除法求得(1.11)。這裡是 <i>y</i> = <i>x</i> + ${M.SLANT7[1]}。圖形可以穿過水平或斜漸近線;漸近線只描述兩端。</p>`,
    cam: cam('endrat', 19.5, { az: 6, dy: 0.1 }), lit: 'erEq', look: {}, scene: 'endrat',
    fig: "三種次數情形",
  },
  {
    kicker: '1.8', title: "有理函數與零點", sub: "分子為零而分母不為零的地方",
    body: `
      <p class="lede">${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} 的實零點,是分子 <i>p</i> 的實零點中,落在 <i>r</i> 的定義域內的那些:<i>p</i> 為 0 而 <i>q</i> 不為 0 的輸入。</p>
      <p>對 ${tex.inline(String.raw`r(x) = \dfrac{(x + 2)(x - 1)}{(x + 1)(x - 3)}`)},零點是 ${M.ZEROS8.map(z => g(z)).join(' and ')}。輸入 ${M.VA8.map(z => g(z)).join(' and ')} 不在定義域內:在那裡分母是 0,圖形有鉛直漸近線(1.9)。</p>
      <p>輸出只可能在零點或 <i>r</i> 無定義的地方改變正負號。所以這四個輸入把數線切成幾個區間,在每個區間取一個測試輸入,就能得到整個區間的正負號:</p>
      ${rows(['interval', "<i>x</i> &lt; −2", "−2 &lt; <i>x</i> &lt; −1", "−1 &lt; <i>x</i> &lt; 1", "1 &lt; <i>x</i> &lt; 3", "<i>x</i> &gt; 3"], [["測試 <i>x</i>", ...M.TEST8.map(x => g(x))], ["<i>r</i>(<i>x</i>)", ...M.TEST8.map(x => g(M.r8(x), 2))], ['sign', ...M.TEST8.map(x => sign(M.r8(x)))]])}
      <p>這樣就能解不等式。${tex.inline(String.raw`r(x) \ge 0`)} 的地方是圖形在軸上或軸上方(紅色):<i>x</i> ≤ −2,或 −1 &lt; <i>x</i> ≤ 1,或 <i>x</i> &gt; 3。零點包含在內(在那裡 <i>r</i> = 0);漸近線則絕不包含。</p>
      <p>分子的零點如果同時也是分母的零點,就不是 <i>r</i> 的零點。那是洞或漸近線(1.10)。</p>`,
    cam: cam('ratzero', 16, { az: -6 }), lit: 'r8Zeros', look: {}, scene: 'ratzero',
    fig: "零點與符號表",
  },
  {
    kicker: '1.9', title: "有理函數與鉛直漸近線", sub: "分母為零,並且持續為零的地方",
    body: `
      <p class="lede">若 <i>a</i> 是分母的實零點,但不是分子的零點,或是分母的零點且重數較高,則直線 <i>x</i> = <i>a</i> 是 <i>r</i> 的<b>鉛直漸近線</b>。在它附近,輸出無限增大。</p>
      <p>對 ${tex.inline(String.raw`r(x) = \dfrac{4}{(x + 1)(x - 2)^2}`)},分母在 ${M.VA9.map(z => g(z)).join(' and ')} 為 0,而分子永遠不為 0:</p>
      ${rows(["<i>x</i>", '−1.01', '−0.99', '1.99', '2.01'], [["<i>r</i>(<i>x</i>)", ...[-1.01, -0.99, 1.99, 2.01].map(x => g(M.r9(x), 0))]])}
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to -1^-} r(x) &= -\infty \\ \lim_{x\to -1^+} r(x) &= \infty \\ \lim_{x\to 2^\pm} r(x) &= \infty \end{aligned}`)}</div>
      <p>每一側的正負號由各因式決定。在 <i>x</i> = −1 附近,因式 <i>x</i> + 1 改變正負號,所以兩側的方向相反。在 <i>x</i> = 2 附近,因式是平方,兩側都是正,所以兩側都向上。重數為奇數:方向相反;為偶數:方向相同。</p>
      <p>${tex.inline(String.raw`\lim_{x\to a^+}`)} 表示 <i>x</i> 從右側趨近 <i>a</i>,經過大於 <i>a</i> 的值;${tex.inline(String.raw`\lim_{x\to a^-}`)} 則是從左側趨近。</p>`,
    cam: cam('vasym', 15, { az: 8 }), lit: 'vaEven', look: {}, scene: 'vasym',
    fig: "奇數與偶數重數的漸近線",
  },
  {
    kicker: '1.10', title: "有理函數與洞", sub: "約掉的因式",
    body: `
      <p class="lede">若 <i>a</i> 同時是分子與分母的零點,且分子中的重數不小於分母中的重數,則圖形在 <i>x</i> = <i>a</i> 處有一個<b>洞</b>:缺少一個點。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} r(x) &= \frac{x^2 + x - 6}{x^2 - x - 2} \\ &= \frac{(x - 2)(x + 3)}{(x - 2)(x + 1)} \\ &= \frac{x + 3}{x + 1}, \quad x \ne 2 \end{aligned}`)}</div>
      <p>因式 <i>x</i> − 2 在上、下各約掉一次,所以 <i>x</i> = ${M.HOLE10[0]} 是洞。它的高度是化簡後的式子在該處給出的值,這也是兩側都趨近的極限:</p>
      <div class="eq">${tex(String.raw`\lim_{x\to 2} r(x) = \frac{2 + 3}{2 + 1} = \frac{5}{3}`)}</div>
      <p>因式 <i>x</i> + 1 沒有被約掉,所以 <i>x</i> = ${M.VA10} 是鉛直漸近線;分子剩下 <i>x</i> + 3,所以 <i>x</i> = ${M.ZERO10} 是唯一的零點。注意 2 不是零點,雖然它使分子為 0。</p>
      <p>若分母中的重數較高,約分之後分母仍留下一個因式,結果是漸近線而不是洞:${tex.inline(String.raw`\dfrac{x - 2}{(x - 2)^2} = \dfrac{1}{x - 2}`)} 在 <i>x</i> = 2 有鉛直漸近線。</p>`,
    cam: cam('holes', 15.5, { az: -8 }), lit: 'hlHole', look: {}, scene: 'holes',
    fig: "(2, 5/3) 處的洞",
  },
  {
    kicker: '1.11', title: "多項式與有理式的等價表示", sub: "因式分解、標準式、長除法、展開",
    body: `
      <p class="lede">同一個函數可以用好幾種方式來寫。每一種形式都顯示出其他形式藏起來的東西。</p>
      <ul class="rules">
        <li><b>標準式</b> ${tex.inline("x^3 - 2x^2 - 5x + 6")} 顯示首項(端點行為)與 <i>y</i> 截距 6。</li>
        <li><b>因式分解式</b> ${tex.inline("(x + 2)(x - 1)(x - 3)")} 顯示零點,在有理函數中還顯示漸近線與洞。</li>
      </ul>
      <p><b>多項式長除法</b>把有理函數改寫成一個多項式加上一個餘式分數。用 ${tex.inline("x - 1")} 除 ${tex.inline("x^2 + x + 1")}:<i>x</i>(<i>x</i> − 1) 減去 <i>x</i>² − <i>x</i>,剩下 2<i>x</i> + 1;2(<i>x</i> − 1) 減去 2<i>x</i> − 2,剩下 ${M.REM11}。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + x + 1 = (x - 1)(x + ${M.Q11[1]}) + ${M.REM11} \\ \frac{x^2 + x + 1}{x - 1} = x + ${M.Q11[1]} + \frac{${M.REM11}}{x - 1} \end{gathered}`)}</div>
      <p>隨著 |<i>x</i>| 變大,餘式項(藍色間隙)縮小到 0,所以商 <i>y</i> = <i>x</i> + ${M.Q11[1]} 就是斜漸近線。一般而言,若 <i>p</i> = <i>q</i>·<i>s</i> + <i>t</i>,則 <i>p</i>/<i>q</i> = <i>s</i> + <i>t</i>/<i>q</i>。餘式為 0,表示除式是因式。</p>
      <p><b>二項式定理</b>用巴斯卡三角形第 <i>n</i> 列的數來展開 ${tex.inline("(a + b)^n")},每個數都是它上方兩數之和:</p>
      <div class="eq">${tex(String.raw`(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k`)}</div>
      <p>第 ${M.BIN11} 列是 ${M.PASCAL[M.BIN11].join(', ')},所以 ${tex.inline(String.raw`(x + ${M.B11})^${M.BIN11} = x^3 + 3x^2(${M.B11}) + 3x(${M.B11})^2 + ${M.B11}^3 = x^3 + ${M.binTerms(M.BIN11, M.B11)[1]}x^2 + ${M.binTerms(M.BIN11, M.B11)[2]}x + ${M.binTerms(M.BIN11, M.B11)[3]}`)}。</p>`,
    cam: cam('equiv', 21, { az: 6, dx: 0.1 }), lit: 'eqGap', look: {}, scene: 'equiv',
    fig: "長除法與巴斯卡三角形",
  },
  {
    kicker: '1.12', title: "函數的變換", sub: "平移、伸縮與反射",
    body: `
      <p class="lede">可以從母函數 <i>f</i> 出發,透過平移與伸縮它的圖形來建立新函數。紅色圖形是 ${tex.inline(String.raw`g(x) = a\,f\big(b(x - h)\big) + k`)},由 [−2, 2] 上灰色的 ${tex.inline("f(x) = x^3 - 3x")} 建立;圖形一次只改變 <i>h</i>、<i>k</i>、<i>a</i> 與 <i>b</i> 其中之一。</p>
      ${rows(['form', "<i>f</i> 的圖形"], [["<i>f</i>(<i>x</i>) + <i>k</i>", "鉛直平移 <i>k</i>(<i>k</i> &gt; 0 時向上)"], ["<i>f</i>(<i>x</i> − <i>h</i>)", "水平平移 <i>h</i>(<i>h</i> &gt; 0 時向右);<i>f</i>(<i>x</i> + <i>h</i>) 則向左移"], ["<i>a</i>·<i>f</i>(<i>x</i>)", "鉛直伸縮 |<i>a</i>| 倍;若 <i>a</i> &lt; 0,則對 <i>x</i> 軸反射"], ["<i>f</i>(<i>bx</i>)", "水平伸縮 1/|<i>b</i>| 倍;若 <i>b</i> &lt; 0,則對 <i>y</i> 軸反射"]])}
      <p>加法的改變是平移;乘法的改變是伸縮。<i>f</i> 外面的改變作用在輸出上,做的就是字面上的事;裡面的改變作用在輸入上,做的剛好相反:<i>x</i> − ${FIN.h} 向右移,而 <i>b</i> = ${FIN.b} 把圖形壓縮到一半寬。</p>
      <p>定義域與值域隨圖形移動。在圖形演示結束時,<i>h</i> = ${FIN.h}、<i>k</i> = ${FIN.k}、<i>a</i> = ${FIN.a}、<i>b</i> = ${FIN.b}:</p>
      <div class="eq">${tex(String.raw`g(x) = ${FIN.a}\,f\big(${FIN.b}(x - ${FIN.h})\big) + ${FIN.k}`)}</div>
      <p>定義域 [−2, 2] 被壓縮為 1/${FIN.b} 並平移 ${FIN.h}:[${g(DOMF[0])}, ${g(DOMF[1])}]。值域 [−2, 2] 被伸長 ${FIN.a} 倍並向上平移 ${FIN.k}:[${g(RANF[0])}, ${g(RANF[1])}]。坐標軸上的藍色長條顯示這兩者。</p>`,
    cam: cam('transform', 15, { az: -6, dy: 0.2 }), lit: 'tfLive', look: {}, scene: 'transform',
    fig: "g(x) = a·f(b(x − h)) + k",
  },
  {
    kicker: '1.13', title: "函數模型的選擇與假設的說明", sub: "哪一種函數適用,以及在什麼定義域上",
    body: `
      <p class="lede">要為資料建模,先選出變化規律與資料相符的函數類型,再說明假設,以及模型有意義的定義域。</p>
      <p>一顆球被向上拋出;每秒量一次它的高度(假設的資料):</p>
      ${rows(["<i>t</i> (s)", ...M.T13.map(String)], [["<i>h</i> (m)", ...M.H13.map(h => g(h))], ['change', ...M.D1_13.map(d => g(d))], ["變化的變化", ...M.D2_13.map(d => g(d))]])}
      <p>一階差分不是常數,所以線性模型是錯的:通過前兩個點的虛線在 <i>t</i> = 4 預測 ${g(M.lin13(4))} m,而實測是 ${g(M.H13[4])} m。二階差分是常數 ${g(M.D2_13[0])},所以二次函數剛好適用:</p>
      <div class="eq">${tex(String.raw`h(t) = -5t^2 + 20t + 1`)}</div>
      <ul class="rules">
        <li><b>線性</b>:變化率大致固定;</li>
        <li><b>二次</b>:變化率以大致固定的速率改變,或資料先升後降,對稱於某個極值;</li>
        <li><b>三次</b>或更高次:轉折更多,或變化率本身的變化率也在改變;</li>
        <li><b>分段</b>:輸入的不同範圍有不同的規律;</li>
        <li><b>有理</b>:成反比的量,或趨近某個值而趨於平穩的量。</li>
      </ul>
      <p><b>假設。</b>這個模型忽略空氣阻力,並且只在球還在空中時成立:從拋出到 <i>h</i>(<i>t</i>) = 0 為止,即 0 ≤ <i>t</i> ≤ ${f(M.LAND13)}。在這個定義域之外,它的輸出(負的高度)沒有意義。</p>`,
    cam: cam('select', 14.5, { az: 6 }), lit: 'selModel', look: {}, scene: 'select',
    fig: "一條不適用的直線,一條適用的拋物線",
  },
  {
    kicker: '1.14', title: "函數模型的建立與應用", sub: "從情境到函數,再回到情境",
    body: `
      <p class="lede">建立模型,就是先為輸入命名,再根據情境的幾何形狀或規則,把輸出寫成輸入的式子,並找出情境所允許的定義域。然後模型就能回答問題。</p>
      <p>從 ${M.L14} × ${M.W14} 英寸紙板的每個角剪掉一個 <i>x</i> × <i>x</i> 的正方形,再把四邊折起。盒子深 <i>x</i>、長 ${M.L14} − 2<i>x</i>、寬 ${M.W14} − 2<i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} V(x) = x(${M.L14} - 2x)(${M.W14} - 2x) \\ ${M.DOM14[0]} < x < ${M.DOM14[1]} \end{gathered}`)}</div>
      <p>定義域來自情境:剪下的部分必須有正的大小,而 ${M.W14} 英寸的邊會在 <i>x</i> = ${M.DOM14[1]} 時用完。三次函數的其他行為(之後的負體積)不在模型之內。</p>
      <ul class="rules">
        <li><b>最大的盒子</b>:從圖形(或計算機)可知,最大值在 <i>x</i> ≈ ${f(M.XMAX14)} in,<i>V</i> ≈ ${f(M.VMAX14, 1)} in³。</li>
        <li><b>${M.GOAL14} in³ 的盒子</b>:解 <i>V</i>(<i>x</i>) = ${M.GOAL14}。有一個解是精確的,<i>x</i> = ${g(M.SOL14[0])}:${g(M.SOL14[0])} · ${M.L14 - 2 * M.SOL14[0]} · ${M.W14 - 2 * M.SOL14[0]} = ${M.GOAL14}。另一個是 <i>x</i> ≈ ${f(M.SOL14[1])}。</li>
      </ul>
      <p>其他模型也用同樣的方法建立。<i>n</i> 次多項式可以通過 <i>n</i> + 1 個輸入互異的點;有理模型則適合比值,例如每件的平均成本 ${tex.inline(String.raw`C(n) = \dfrac{500 + 3n}{n}`)} 元,它的水平漸近線 3 是固定的 $500 被攤薄之後每件的成本。回答時一定要用情境的單位,並對照情境的限制檢查。</p>`,
    cam: cam('model', 18.5, { az: -6, dx: 0.5 }), lit: 'mdBox', look: {}, scene: 'model',
    fig: "一個開口盒與它的體積",
  },
];

const r = (x, n = 3) => g(x, n);
const sw = s => s.c;
export const PLATES = {
  // opener
  cubic0: { text: "3 次多項式:三個一次因式,所以有三個零點。它上升到局部極大值,下降到局部極小值,然後一路上升。", facts: () => [['p(0)', r(M.p0(0))], ['degree', '3']] },
  zeros0: { text: "每個因式 x − a 在 x = a 處產生一個零點。因為每個的重數都是 1,圖形在每一個零點都穿過 x 軸。", facts: () => M.ZEROS0.map(z => [`p(${g(z)})`, '0']) },
  sec0: { text: "通過區間兩端曲線上的直線。它的斜率,即輸出變化量除以輸入變化量,就是那裡的平均變化率。", facts: s => { const a = M.sec0(sw(s)), b = a + M.W0; return [['interval', `[${r(a, 2)}, ${r(b, 2)}]`], ['slope', r(M.aroc(M.p0, a, b), 2)]]; } },
  // 1.1
  tdUp: { text: "f 遞增的地方:輸入越大,輸出總是越大。", facts: () => [['increasing', `x < ${M.TURN1[0]}, x > ${M.TURN1[1]}`]] },
  tdDown: { text: "f 遞減的地方:從 (−1, 2) 下降到 (1, −2),輸入越大,輸出越小。", facts: () => [['decreasing', `${M.TURN1[0]} < x < ${M.TURN1[1]}`]] },
  tdPt: { text: "一個輸入與它的輸出。輸入向右移動時,看輸出是上升還是下降。", facts: s => { const x = M.pt1(sw(s)); return [['x', r(x, 2)], ['f(x)', r(M.f1(x), 2)]]; } },
  // 1.2
  rtCurve: { text: "f(x) = x²/2。它在任何 x 的變化率就是 x 本身,所以越往右越陡。", facts: () => [[`f(${M.A2})`, r(M.f2(M.A2))]] },
  rtPoint: { text: "要求變化率的點。只有一個點看不出變化;附近的點才看得出。", facts: () => [['point', `(${M.A2}, ${r(M.f2(M.A2))})`]] },
  rtSec: { text: "[2 − h, 2] 與 [2, 2 + h] 上的割線。左邊的斜率比 2 處的變化率略小,右邊的略大;隨著 h 縮小,兩者都逼近。", facts: s => { const h = M.h2(sw(s)); return [['h', r(h)], ["左側斜率", r(M.aroc(M.f2, M.A2 - h, M.A2))], ["右側斜率", r(M.aroc(M.f2, M.A2, M.A2 + h))]]; } },
  rtTan: { text: "(2, 2) 處的切線,y = 2x − 2。它的斜率就是 x = 2 處的變化率。", facts: () => [['slope', `${M.RATE2}`]] },
  // 1.3
  lqLine: { text: "y = 2x + 1。它的圖形是一條直線:到處都是相同的變化率 2。", facts: () => [['slope', `${M.D1L[0]}`]] },
  lqQuad: { text: "y = x² − 4x + 5 = (x − 2)² + 1。它的頂點 (2, 1) 是變化量由負轉正的地方。", facts: () => [['vertex', '(2, 1)']] },
  lqLSteps: { text: "每段灰色的水平距離是 1;每段紅色的上升量是輸出的變化量。在直線上,它們都相等。", facts: () => [['changes', M.D1L.join(', ')]] },
  lqQSteps: { text: "在拋物線上,上升量每一步增加相同的量:二階差分是常數。", facts: () => [['changes', M.D1Q.map(d => g(d)).join(', ')], ["變化的變化", `${M.D2Q[0]}`]] },
  // 1.4
  p4Curve: { text: "x⁴/4 − 2x² + 1,4 次偶函數。它的兩端都上升,所以有整體極小值,卻沒有整體極大值。", facts: () => [['degree', '4'], ["首項係數", '1/4']] },
  p4Ext: { text: "轉折點。在每一個轉折點,變化率都改變正負號:在極大值處由正變負,在極小值處由負變正。", facts: () => [["局部極大", `(${M.MAX4}, ${g(M.VMAX4)})`], ["整體極小", `(±2, ${g(M.VMIN4)})`]] },
  p4Inf: { text: "反曲點。變化率不再遞減而開始遞增(或相反),所以圖形由凹向下變成凹向上。", facts: () => [['x', `±${r(M.INF4)}`], ['y', r(M.p4(M.INF4))]] },
  p4Tan: { text: "移動點上的斜率:p 遞增處為正,遞減處為負,在每個轉折點為 0。", facts: s => { const x = M.x4(sw(s)); return [['x', r(x, 2)], ["變化率", r(M.r4(x), 2)]]; } },
  // 1.5
  cxCurve: { text: "5 次多項式,最後一個因式是 x² + q。q = 1 時就是本頁的例子;它的圖形在 −2 碰到坐標軸,在 1 穿過。", facts: s => [['q', r(M.q5(sw(s)), 2)], ['degree', `${M.DEG5}`]] },
  cxReal: { text: "永遠不動的零點:−2,來自平方的因式(碰到不穿過),以及 1(穿過)。它們同樣位於複數平面的實軸上。", facts: () => M.REAL5.map(([z, k]) => [`x = ${g(z)}`, `multiplicity ${k}`]) },
  cxPair: { text: "x² + q 的零點。q < 0 時是實數,圖形在那裡穿過坐標軸;q > 0 時是一對共軛零點 ±i√q,圖形永遠碰不到它們。", facts: s => { const q = M.q5(sw(s)), { real, v } = M.pair5(q); return [['q', r(q, 2)], ['zeros', real ? `±${r(v, 2)}` : `±${r(v, 2)}i`]]; } },
  // 1.6
  endLead: { text: "首項 −x³。縮小 s 倍時,−x³ 變成 −(sx)³/s³ = −x³:在每一種尺度下看起來都一樣。", facts: () => [["x → ∞", '−∞'], ["x → −∞", '∞']] },
  endP: { text: "目前縮放程度下的多項式。它的低次項成長得比 x³ 慢,所以縮小得夠遠時,它們就融入首項之中。", facts: s => { const z = M.zoom6(sw(s)); return [['window', `|x| ≤ ${r(X6 * z, 1)}`], ["邊緣的 p(x)/(−x³)", r(M.p6(X6 * z) / M.lead6(X6 * z), 3)]]; } },
  // 1.7
  erLow: { text: "3x/(x² + 1):分母比分子成長得快,所以兩端的輸出都縮小到 0。", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7a(x))]]; } },
  erEq: { text: "(2x² − 1)/(x² + 2):分子與分母成長的速度相同,所以輸出趨近首項係數之比 2。", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7b(x))]]; } },
  erSlant: { text: "(x² + x + 1)/(x − 1):分子的次數高一次,所以圖形沿著直線 y = x + 2 走。它在 x = 1 還有一條鉛直漸近線。", facts: s => { const x = M.far7(sw(s)); return [['r(x) − (x + 2)', r(M.r7c(x) - M.slant11(x))]]; } },
  // 1.8
  r8Sign: { text: "圖形在 x 軸上方是紅色,在下方是藍色。顏色只會在零點或漸近線處改變。", facts: () => [["r(x) ≥ 0", "x ≤ −2, −1 < x ≤ 1, x > 3"]] },
  r8Curve: { text: "有理函數。因式分解之後,可以直接讀出它的零點與漸近線。", facts: () => [['zeros', M.ZEROS8.map(z => g(z)).join(', ')], ["不在定義域內", M.VA8.map(z => g(z)).join(', ')]] },
  r8VA: { text: "x = −1 與 x = 3 使分母為 0 而分子不為 0:鉛直漸近線。次數相等,給出水平漸近線 y = 1。", facts: () => [['vertical', "x = −1, x = 3"], ['horizontal', `y = ${M.HA8}`]] },
  r8Zeros: { text: "零點,即分子為 0 而分母不為 0 的地方。每一個的重數都是 1,所以圖形在那裡穿過坐標軸。", facts: () => M.ZEROS8.map(z => [`r(${g(z)})`, '0']) },
  r8Probe: { text: "一個沿著掃過的測試輸入。它的輸出的正負號,就是它所在整個區間的正負號。", facts: s => { const x = M.x8(sw(s)), y = M.r8(x); return [['x', r(x, 2)], ['r(x)', Number.isFinite(y) ? r(y, 2) : 'undefined']]; } },
  // 1.9
  vaCurve: { text: "4/((x + 1)(x − 2)²):永遠不為 0,因為分子是 4;兩端都趨向 0。", facts: () => [['r(0)', r(M.r9(0))], ['r(3)', r(M.r9(3))]] },
  vaOdd: { text: "x + 1 在 −1 改變正負號,所以輸出在左側俯衝到 −∞,在右側攀升到 ∞。", facts: s => { const h = M.h9(sw(s)); return [['r(−1 − h)', r(M.r9(-1 - h), 1)], ['r(−1 + h)', r(M.r9(-1 + h), 1)]]; } },
  vaEven: { text: "(x − 2)² 在 2 的兩側都是正的,所以輸出在兩側都攀升到 ∞。", facts: s => { const h = M.h9(sw(s)); return [['r(2 − h)', r(M.r9(2 - h), 1)], ['r(2 + h)', r(M.r9(2 + h), 1)]]; } },
  // 1.10
  hlCurve: { text: "與 (x + 3)/(x + 1) 相同的圖形,只是在 x = 2 處拿掉了一個點。", facts: () => [['simplified', "(x + 3)/(x + 1)"]] },
  hlHole: { text: "x − 2 同時是分子與分母的因式,各一次,所以被約掉。點 (2, 5/3) 缺失:r(2) 沒有定義,但那裡的極限是 5/3。", facts: () => [['r(2)', 'undefined'], ['limit', r(M.HOLE10[1])]] },
  hlVA: { text: "x + 1 沒有被約掉:x = −1 有鉛直漸近線。次數相等:y = 1 有水平漸近線。", facts: () => [['vertical', `x = ${M.VA10}`], ['horizontal', `y = ${M.HA10}`]] },
  hlZero: { text: "唯一的零點 −3,來自分子留下的因式 x + 3。", facts: () => [[`r(${M.ZERO10})`, '0']] },
  hlPts: { text: "從兩側逼近 x = 2 的點。兩個高度都趨向 5/3,也就是洞的高度。", facts: s => { const h = M.h10(sw(s)); return [['left', r(M.r10(2 - h))], ['right', r(M.r10(2 + h))]]; } },
  // 1.11
  eqCurve: { text: "有理函數,以及它長除法後的形式:x + 2 加上一個在兩端逐漸消失的餘式分數。", facts: () => [['quotient', "x + 2"], ['remainder', `${M.REM11}`]] },
  eqSlant: { text: "商 y = x + 2。遠離 x = 1 的地方,圖形沿著它走:斜漸近線。", facts: () => [['slope', `${M.Q11[0]}`], ['intercept', `${M.Q11[1]}`]] },
  eqGap: { text: "移動的 x 處,曲線與直線之間的間隙:恰好就是餘式項 3/(x − 1),隨 x 增大而縮小。", facts: s => { const x = M.x11(sw(s)); return [['x', r(x, 2)], ["3/(x − 1)", r(M.REM11 / (x - M.D11))]]; } },
  pascal: { text: "每個數都是它上方兩數之和。第 n 列給出 (a + b)ⁿ 的係數;紅色的第 3 列給出 (x + 2)³。", facts: () => [["第 3 列", M.PASCAL[3].join(' ')], ["第 4 列", M.PASCAL[4].join(' ')]] },
  // 1.12
  tfParent: { text: "母函數 x³ − 3x,限制在 [−2, 2]。在這個定義域上,它的值域是 [−2, 2]。", facts: () => [['domain', '[−2, 2]'], ['range', '[−2, 2]']] },
  tfLive: { text: "g(x) = a·f(b(x − h)) + k。演示依序改變 h(向右)、k(向上)、a(更高)、b(更窄),然後全部歸零。", facts: s => { const p = M.tf12(sw(s)); return [['h', r(p.h, 2)], ['k', r(p.k, 2)], ['a', r(p.a, 2)], ['b', r(p.b, 2)]]; } },
  tfSpans: { text: "g 的定義域沿 x 軸,值域沿 y 軸。h 與 b 移動定義域;k 與 a 移動值域。", facts: s => { const p = M.tf12(sw(s)), d = M.dom12(p), q = M.range12(p); return [['domain', `[${r(d[0], 2)}, ${r(d[1], 2)}]`], ['range', `[${r(q[0], 2)}, ${r(q[1], 2)}]`]]; } },
  // 1.13
  selLine: { text: "h = 15t + 1,通過前兩個資料點。它假設變化率固定,但資料並不是這樣。", facts: () => [["預測 h(4)", `${g(M.lin13(4))} m`], ['measured', `${g(M.H13[4])} m`]] },
  selModel: { text: "h = −5t² + 20t + 1 通過每一個資料點:二階差分是常數 −10。", facts: () => [['peak', `(2, ${g(M.m13(2))})`], ['lands', `t ≈ ${r(M.LAND13, 2)} s`]] },
  selData: { text: "每秒量一次的高度(假設的)。對稱於 t = 2,只有一個最大值:這是二次函數的徵兆。", facts: () => M.T13.map((t, i) => [`t = ${t}`, `${g(M.H13[i])} m`]) },
  selDomain: { text: "模型有意義的輸入:從拋出時的 t = 0,到落地時 h = 0 為止。", facts: () => [['domain', `0 ≤ t ≤ ${r(M.LAND13, 2)}`]] },
  selBall: { text: "模型在移動的時間點所給出的球的高度。", facts: s => { const t = M.t13(sw(s)); return [['t', `${r(t, 2)} s`], ['h', `${r(M.m13(t), 2)} m`]]; } },
  // 1.14
  mdCurve: { text: "V(x) = x(12 − 2x)(8 − 2x),三次函數,限制在盒子允許的定義域 0 < x < 4。", facts: () => [['V(1)', `${g(M.V14(1))} in³`], ['V(2)', `${g(M.V14(2))} in³`]] },
  mdMax: { text: "從圖形讀出的最大體積:V 的變化率由正變負的地方。", facts: () => [['x', `≈ ${r(M.XMAX14, 2)} in`], ['V', `≈ ${r(M.VMAX14, 1)} in³`]] },
  mdGoal: { text: `水平線 V = ${M.GOAL14}。它在定義域內與圖形相交兩次:有兩個不同的盒子容量為 ${M.GOAL14} in³。`, facts: () => M.SOL14.map(x => ['x', `${r(x, 2)} in`]) },
  mdPt: { text: "目前的剪法,以及它做成的盒子的體積。", facts: s => { const x = M.x14(sw(s)); return [['x', `${r(x, 2)} in`], ['V(x)', `${r(M.V14(x), 1)} in³`]]; } },
  mdBox: { text: "目前剪法做成的盒子:深 x、長 12 − 2x、寬 8 − 2x。灰色輪廓是原來的紙板;四個角是被剪掉的部分。", facts: s => { const x = M.x14(sw(s)); return [['depth', `${r(x, 2)} in`], ['base', `${r(M.L14 - 2 * x, 2)} × ${r(M.W14 - 2 * x, 2)} in`], ['volume', `${r(M.V14(x), 1)} in³`]]; } },
};
