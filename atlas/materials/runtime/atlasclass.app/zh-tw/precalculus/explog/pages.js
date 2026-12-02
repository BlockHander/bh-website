// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => (x < 0 ? '−' : '') + +Math.abs(x).toFixed(n);     // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const tr = (head, xs, fn) => `<tr><th>${head}</th>${xs.map(x => `<td>${fn(x)}</td>`).join('')}</tr>`;

const [k2, k5] = M.SEQ_K, [j1, j4] = M.GEO_K;
const ln = Math.log, L = M.LIN6, X = M.EXP6;

export const PAGES = [
  {
    kicker: "第2章", title: "指數函數與對數函數", sub: "靠相乘而成長",
    body: `
      <p class="lede">有些量每一步都加上同樣的數量。另一些則每一步都<b>乘以</b>同樣的倍數。第二種一開始很慢,然後會超越任何一條直線。</p>
      <p>藍色曲線是 ${tex.inline("y = 2^x")}:每向右 1 步,高度就加倍,從 <i>x</i> = −2 處的 ${g(M.exp2(-2))} 到 <i>x</i> = 3 處的 ${M.exp2(3)}。紅色曲線把它還原。${tex.inline(String.raw`y = \log_2 x`)} 問的是 2 的幾次方會得到 <i>x</i>,所以它把 ${M.exp2(3)} 變回 3。</p>
      <div class="eq">${tex(String.raw`2^3 = 8 \iff \log_2 8 = 3`)}</div>
      <p>兩條曲線關於虛線 ${tex.inline("y = x")} 互為鏡像:一條上的點 (<i>x</i>, 2<sup><i>x</i></sup>) 對應到另一條上的 (2<sup><i>x</i></sup>, <i>x</i>)。</p>
      <p>本章從數列談到指數函數及其模型,接著經過函數合成與反函數,進入對數、對數所解的方程式,以及把指數資料變成直線的半對數圖。這是 AP Precalculus 的第 2 單元。</p>`,
    cam: cam('open', 17, { az: -10, el: 5, dx: 0.4 }), lit: 'openPair', look: {}, scene: 'open',
    fig: "2ˣ 與 log₂ x,互為鏡像",
  },
  {
    kicker: '2.1', title: "等差數列與等比數列", sub: "相加,或相乘",
    body: `
      <p class="lede"><b>數列</b>是輸入為整數 <i>n</i> 的函數。在<b>等差</b>數列中,每一項都加上同樣的<b>公差</b> <i>d</i>;在<b>等比</b>數列中,每一項都乘以同樣的<b>公比</b> <i>r</i>。</p>
      <div class="eq">${tex(String.raw`a_n = a_0 + dn \qquad\qquad g_n = g_0\, r^n`)}</div>
      <p>藍點是 ${tex.inline(`a_n = ${M.A0} + ${M.D}n`)},紅點是 ${tex.inline(`g_n = ${M.G0}(${M.R})^n`)}。兩者都從 ${M.A0} 出發。等差數列每一步上升 ${M.D};等比數列每次上升得更多,到 <i>n</i> = ${M.NSEQ} 時就超前了。</p>
      <table class="data">
        ${tr("<i>n</i>", [...Array(M.NSEQ + 1).keys()], n => n)}
        ${tr("<i>a<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => M.arith(n))}
        ${tr("<i>g<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => g(M.geom(n), 2))}
      </table>
      <p>任何已知的一項都可以當起點:${tex.inline("a_n = a_k + d(n - k)")} 與 ${tex.inline("g_n = g_k\\, r^{\\,n-k}")}。<b>例題。</b>若 ${tex.inline(`a_${k2} = ${M.arith(k2)}`)} 且 ${tex.inline(`a_${k5} = ${M.arith(k5)}`)},則公差為 ${tex.inline(String.raw`d = \frac{${M.arith(k5)} - ${M.arith(k2)}}{${k5} - ${k2}} = ${M.D}`)}。若 ${tex.inline(`g_${j1} = ${M.geom(j1)}`)} 且 ${tex.inline(`g_${j4} = ${g(M.geom(j4))}`)},則 ${tex.inline(`r^${j4 - j1} = ${g(M.geom(j4) / M.geom(j1))}`)},所以 <i>r</i> = ${M.R}。</p>
      <p>同樣的兩種規律,輸入改為每個實數而不只是整數步,就是線性函數與指數函數。</p>`,
    cam: cam('seq', 14.5, { az: -8 }), lit: 'seqStep', look: {}, scene: 'seq',
    fig: "加 3,或乘以 1.5",
  },
  {
    kicker: '2.2', title: "線性變化與指數變化", sub: "輸入等量增加,輸出得到等差或等比",
    body: `
      <p class="lede">在長度相等的輸入區間上,<b>線性</b>函數的變化量有相等的<b>差</b>;<b>指數</b>函數的變化量有相等的<b>比</b>。線性變化是加法的,指數變化是乘法的。</p>
      <p>讓區間 [<i>x</i>, <i>x</i> + ${M.DX}] 沿兩條曲線滑動。在 ${tex.inline(`f(x) = ${M.A0} + ${M.D}x`)} 上,增加量永遠是 ${M.D}。在 ${tex.inline(`g(x) = ${M.G0}(${M.R})^x`)} 上,增加量越來越大,但兩個高度的比永遠是 ${M.R}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} f(x + 1) - f(x) = ${M.D} \\ \frac{g(x + 1)}{g(x)} = ${M.R} \end{gathered}`)}</div>
      <p>這幾種形式說的是同一件事。${tex.inline("f(x) = b + mx")} 從 <i>b</i> 出發,每單位加 <i>m</i>;${tex.inline("g(x) = a r^x")} 從 <i>a</i> 出發,每單位乘以 <i>r</i>。等差數列就是定義在整數上的線性函數,等比數列則是定義在整數上的指數函數。</p>
      <p>在長度為 2 的區間上,線性函數增加 ${2 * M.D},是 ${M.D} 的兩倍,而指數函數則乘以 ${tex.inline(`${M.R}^2 = ${g(M.R ** 2)}`)}。給定兩點,線性模型是 ${tex.inline('f(x) = y_i + m(x - x_i)')},指數模型是 ${tex.inline("g(x) = y_i\\, r^{\\,x - x_i}")}。</p>`,
    cam: cam('lin', 14.5, { az: 8 }), lit: 'linWin', look: {}, scene: 'lin',
    fig: "差為 3,比為 1.5",
  },
  {
    kicker: '2.3', title: "指數函數", sub: "a·bˣ,以及 b 決定了什麼",
    body: `
      <p class="lede"><b>指數函數</b>的形式為 ${tex.inline("f(x) = a b^x")},其中初始值 <i>a</i> ≠ 0,底數 <i>b</i> &gt; 0 且 <i>b</i> ≠ 1。它的圖形通過 (0, <i>a</i>)。</p>
      <p>紅色曲線是 ${tex.inline("y = b^x")},其中 <i>b</i> 從 2 掃過 1 降到 ${tex.inline(String.raw`\tfrac{1}{2}`)},再回來。當 <i>a</i> &gt; 0 時:</p>
      <ul class="rules">
        <li><i>b</i> &gt; 1:<b>指數成長</b>,恆為遞增;當 ${tex.inline(String.raw`x \to \infty`)} 時 ${tex.inline(String.raw`f(x) \to \infty`)},當 ${tex.inline(String.raw`x \to -\infty`)} 時 ${tex.inline(String.raw`f(x) \to 0`)}。</li>
        <li>0 &lt; <i>b</i> &lt; 1:<b>指數衰減</b>,恆為遞減;端點行為相反。</li>
        <li>定義域:所有實數。值域:<i>y</i> &gt; 0。直線 <i>y</i> = 0 是水平漸近線。</li>
        <li>恆為凹向上,沒有極值,也沒有反曲點。</li>
      </ul>
      <p>當 <i>b</i> = 1 時,曲線是水平直線 <i>y</i> = 1,這就是為什麼 1 不能當底數。若 <i>a</i> &lt; 0,圖形會翻到坐標軸下方,凹向也隨之相反。</p>
      <p><b>例題。</b>${tex.inline(`f(x) = ${M.EX3.a}\\left(\\tfrac{1}{2}\\right)^x`)} 從 ${M.EX3.a} 出發,每增加一單位就減半:${tex.inline(`f(${M.EX3.x}) = ${M.EX3.a} \\cdot \\tfrac{1}{4} = ${g(M.EX3.a * M.EX3.b ** M.EX3.x)}`)}。隨著 <i>x</i> 增大,它趨近 0,卻永遠到不了 0。</p>`,
    cam: cam('exp', 14, { az: -8 }), lit: 'expLive', look: {}, scene: 'exp',
    fig: "b 經過 1 時的 bˣ",
  },
  {
    kicker: '2.4', title: "指數的運算", sub: "平移就是伸縮",
    body: `
      <p class="lede">指數律可以把指數函數改寫成等價的形式,而每一種形式都顯示圖形的不同特徵。</p>
      <table class="data">
        <tr><th>乘積</th><td>${tex.inline("b^m b^n = b^{m+n}")}</td></tr>
        <tr><th>冪次</th><td>${tex.inline("(b^m)^n = b^{mn}")}</td></tr>
        <tr><th>負指數</th><td>${tex.inline(String.raw`b^{-n} = \dfrac{1}{b^n}`)}</td></tr>
        <tr><th>有理指數</th><td>${tex.inline(String.raw`b^{1/k} = \sqrt[k]{b}`)}</td></tr>
      </table>
      <p>由乘積律得 ${tex.inline("2^{x+k} = 2^k \\cdot 2^x")}。所以把 ${tex.inline("y = 2^x")} 向左移 <i>k</i>(藍色),得到的曲線與把它鉛直伸縮 ${tex.inline('2^k')} 倍(紅色)完全相同。圖形讓 <i>k</i> 從 0 掃到 2:點 (${M.X4}, ${2 ** M.X4}) 向左滑到 (${M.X4} − <i>k</i>, ${2 ** M.X4}),並升到 (${M.X4}, ${tex.inline('2^{1+k}')}),兩者都落在紅色曲線上。</p>
      <div class="eq">${tex(String.raw`2^{x+${M.SHIFT4}} = 2^${M.SHIFT4} \cdot 2^x = ${2 ** M.SHIFT4} \cdot 2^x`)}</div>
      <p>指數函數的水平平移永遠等於鉛直伸縮。其他指數律還能告訴我們更多:${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^x = 2^{-x}`)} 是 ${tex.inline('2^x')} 對 <i>y</i> 軸的反射,而 ${tex.inline("8^{x/3} = (8^{1/3})^x = 2^x")}。每個指數函數都可以改用 1 以外的任何正數當底數來寫,包括自然底數 <i>e</i> ≈ ${f(Math.E, 4)}。</p>`,
    cam: cam('shift', 14, { az: 8 }), lit: 'shiftMoves', look: {}, scene: 'shift',
    fig: "向左 k,或向上乘以 2ᵏ 倍",
  },
  {
    kicker: '2.5', title: "指數模型", sub: "固定的百分比變化",
    body: `
      <p class="lede">指數模型適用於在相同時間內變化<b>比例</b>相同的量:人口、投資、放射性樣本。</p>
      <p>碳-14 的<b>半衰期</b>是 ${M.HALF.toLocaleString('en-US')} 年:每過 ${M.HALF.toLocaleString('en-US')} 年,剩下的就有一半衰變。以 <i>t</i> 為年數,剩餘的百分比為</p>
      <div class="eq">${tex(String.raw`C(t) = ${M.C0}\left(\tfrac{1}{2}\right)^{t/${M.HALF}}`)}</div>
      <p>改寫成每單位形式,可得年因子:${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^{1/${M.HALF}} \approx ${f(0.5 ** (1 / M.HALF), 6)}`)}。剩下 ${M.LEFT5}% 的樣本大約有 ${Math.round(M.AGE5).toLocaleString('en-US')} 年,介於一個與兩個半衰期之間(2.13 說明如何解出 <i>t</i>)。</p>
      <p>其他形式則由情境而來:</p>
      <ul class="rules">
        <li><b>百分率</b> <i>r</i>:${tex.inline("f(t) = a(1 + r)^t")}(成長)或 ${tex.inline("a(1 - r)^t")}(衰減)。</li>
        <li><b>複利</b>,一年 <i>n</i> 次:$${M.P5.toLocaleString('en-US')} 以 ${M.RATE5 * 100}% 月利率存 ${M.YRS5} 年,結果是 ${tex.inline(String.raw`${M.P5}\left(1 + \tfrac{${M.RATE5}}{${M.NPER5}}\right)^{${M.NPER5 * M.YRS5}} \approx ${f(M.MONTHLY5)}`)};連續複利則是 ${tex.inline(String.raw`${M.P5}e^{${M.RATE5}(${M.YRS5})} \approx ${f(M.CONT5)}`)}。</li>
        <li><b>兩個點</b>決定模型 ${tex.inline("y = y_i\\, b^{\\,x - x_i}")}。一個假設的小鎮有 ${M.TWO5[0][1].toLocaleString('en-US')} 人,在 ${M.TWO5[1][0]} 年內達到 ${M.TWO5[1][1].toLocaleString('en-US')} 人,則 ${tex.inline(String.raw`b = \left(\tfrac{${M.TWO5[1][1]}}{${M.TWO5[0][1]}}\right)^{1/${M.TWO5[1][0]}} \approx ${f(M.B5, 4)}`)}:每年成長 ${f((M.B5 - 1) * 100)}%。</li>
        <li><b>資料</b>:在計算機上做指數迴歸,可求出最能配適散布圖的 <i>a</i> 與 <i>b</i>。</li>
      </ul>
      <p>模型的好壞取決於它的假設:超出資料範圍,或碰到真實的限制(食物、空間)時,它可能就不再適用。</p>`,
    cam: cam('decay', 17, { az: -8 }), lit: 'decayHalves', look: {}, scene: 'decay',
    fig: "碳-14,每 5730 年減半",
  },
  {
    kicker: '2.6', title: "選擇模型:殘差", sub: "模型漏掉了什麼",
    body: `
      <p class="lede"><b>殘差</b>是實際值減去模型預測值。若<b>殘差圖</b>沒有任何規律,這個模型就是適當的。</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>這些數量是假設的:每小時計數一次的細菌培養。我們用兩個模型去配適,即最小平方直線 ${tex.inline(`\\hat y = ${f(L.a)} + ${f(L.b)}x`)}(藍色)與指數函數 ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)}(紅色)。</p>
      <table class="data">
        ${tr('hour', M.HOURS, x => x)}
        ${tr('count', M.COUNTS, y => y)}
        ${tr("線性殘差", M.RES_LIN, r => f(r, 0))}
        ${tr("指數殘差", M.RES_EXP, r => f(r, 0))}
      </table>
      <p>直線的殘差先正、再負、又回到正:呈 U 形,這是直線追不上的彎曲的徵兆。指數函數的殘差則在 0 的上下散開,沒有規律,所以指數模型是比較好的選擇。</p>
      <p>正負號可以直接解讀:殘差為正表示模型在那裡<b>低估</b>,為負則表示<b>高估</b>。在第 3 小時,直線預測 ${f(M.linHat(3), 0)},而實際是 ${M.COUNTS[3]},高估了 ${f(-M.RES_LIN[3], 0)}。</p>`,
    cam: cam('resid', 16.5, { az: 6, dy: 0.7 }), lit: 'residPlotExp', look: {}, scene: 'resid',
    fig: "兩個模型,兩張殘差圖",
  },
  {
    kicker: '2.7', title: "函數的合成", sub: "一個函數的輸出,是下一個函數的輸入",
    body: `
      <p class="lede"><b>合成函數</b> ${tex.inline('f(g(x))')},也寫作 ${tex.inline(String.raw`(f \circ g)(x)`)},是先套用 <i>g</i>,再把結果套用 <i>f</i>。</p>
      <p>這裡 ${tex.inline("g(x) = x - 1")} 且 ${tex.inline("f(x) = 2^x")}。順著圓點往下看:最上面一條線是 <i>x</i>,接著是 <i>g</i>(<i>x</i>),即少 1,然後是 2 的那個次方。</p>
      <div class="eq">${tex(String.raw`x = ${M.X7} \;\xrightarrow{\;g\;}\; ${M.g7(M.X7)} \;\xrightarrow{\;f\;}\; 2^{${M.g7(M.X7)}} = ${M.f7(M.g7(M.X7))}`)}</div>
      <p>所以 ${tex.inline("f(g(x)) = 2^{x-1}")}。換個順序就是不同的函數:${tex.inline("g(f(x)) = 2^x - 1")},而 ${tex.inline(`g(f(${M.X7})) = ${M.g7(M.f7(M.X7))}`)},不是 ${M.f7(M.g7(M.X7))}。一般來說 ${tex.inline(String.raw`f(g(x)) \ne g(f(x))`)}。</p>
      <ul class="rules">
        <li>${tex.inline('f(g(x))')} 的定義域,是 <i>g</i> 的輸入中,輸出落在 <i>f</i> 的定義域內的那些。</li>
        <li><b>恆等函數</b> ${tex.inline("I(x) = x")} 什麼都不改變:${tex.inline('f(I(x)) = I(f(x)) = f(x)')}。</li>
        <li>變換就是合成:${tex.inline('f(x - 1)')} 是 <i>f</i> 與輸入的加法平移的合成,${tex.inline('3f(x)')} 是在 <i>f</i> 之後再乘以 3 的合成。</li>
        <li><b>分解</b>函數,就是找出可以合成它的各個部分:${tex.inline("h(x) = (x^2 + 1)^3")} 是 ${tex.inline('f(g(x))')},其中 ${tex.inline("g(x) = x^2 + 1")} 且 ${tex.inline("f(x) = x^3")}。</li>
      </ul>
      <p>合成也可以從表格或圖形讀出:先求 <i>g</i>(<i>x</i>),再把這個值當成 <i>f</i> 的輸入去查。</p>`,
    cam: cam('comp', 16, { az: -6, dx: -0.2 }), lit: 'compF', look: {}, scene: 'comp',
    fig: "x,然後 x − 1,然後 2 的那個次方",
  },
  {
    kicker: '2.8', title: "反函數", sub: "把函數還原",
    body: `
      <p class="lede">函數的<b>反函數</b> ${tex.inline('f^{-1}')} 把它反過來:若 ${tex.inline("f(a) = b")} 則 ${tex.inline("f^{-1}(b) = a")},而且 ${tex.inline("f^{-1}(f(x)) = f(f^{-1}(x)) = x")}。</p>
      <p>把輸入和輸出對調,圖形會關於 ${tex.inline("y = x")} 反射:<i>f</i> 上的點 (<i>a</i>, <i>b</i>) 變成 ${tex.inline('f^{-1}')} 上的 (<i>b</i>, <i>a</i>)。<i>f</i> 的定義域變成 ${tex.inline('f^{-1}')} 的值域,值域則變成它的定義域。</p>
      <p>只有當 <i>f</i> 是<b>一對一</b>,也就是每個輸出只來自一個輸入時,才有反函數。藍色直線 ${tex.inline("y = c")} 與整條拋物線 ${tex.inline("y = x^2")} 相交兩次,在 ${tex.inline(String.raw`x = \pm\sqrt{c}`)},所以 ${tex.inline('x^2')} 在全體實數上沒有反函數。把<b>定義域限制</b>在 <i>x</i> ≥ 0,就保留了一對一的那一半,在那裡反函數是 ${tex.inline(String.raw`f^{-1}(x) = \sqrt{x}`)}(紅色)。</p>
      <p><b>求反函數。</b>寫下 ${tex.inline(`y = ${M.LIN8.m}x - ${-M.LIN8.b}`)},對調 <i>x</i> 與 <i>y</i>,再解出 <i>y</i>:</p>
      <div class="eq">${tex(String.raw`x = ${M.LIN8.m}y - ${-M.LIN8.b} \implies f^{-1}(x) = \frac{x + ${-M.LIN8.b}}{${M.LIN8.m}}`)}</div>
      <p>驗算:${tex.inline(`f(${M.LIN8.x}) = ${M.LIN8.m * M.LIN8.x + M.LIN8.b}`)} 且 ${tex.inline(String.raw`f^{-1}(${M.LIN8.m * M.LIN8.x + M.LIN8.b}) = \frac{${M.LIN8.m * M.LIN8.x + M.LIN8.b} + ${-M.LIN8.b}}{${M.LIN8.m}} = ${M.LIN8.x}`)}。反函數按相反的順序一步一步還原 <i>f</i>:先加 ${-M.LIN8.b},再除以 ${M.LIN8.m}。</p>`,
    cam: cam('inv', 15, { az: 8 }), lit: 'invMirror', look: {}, scene: 'inv',
    fig: "x² 在 x ≥ 0 的部分,以及它的鏡像 √x",
  },
  {
    kicker: '2.9', title: "對數式", sub: "所求的就是那個指數",
    body: `
      <p class="lede"><b>對數</b> ${tex.inline(String.raw`\log_b c`)} 是把底數 <i>b</i> 變成 <i>c</i> 的指數 <i>a</i>,其中 <i>b</i> &gt; 0、<i>b</i> ≠ 1 且 <i>c</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\log_b c = a \iff b^a = c`)}</div>
      <table class="data">
        <tr><th>式子</th>${M.EX9.map(([b, c]) => `<td>${tex.inline(String.raw`\log_{${b}} ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`).join('')}</tr>
        <tr><th>因為</th>${M.EX9.map(([b, c]) => { const a = Math.round(Math.log(c) / Math.log(b)); return `<td>${tex.inline(`${b}^{${a}} = ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`; }).join('')}</tr>
        <tr><th>值</th>${M.EX9.map(([b, c]) => `<td>${g(Math.round(Math.log(c) / Math.log(b)))}</td>`).join('')}</tr>
      </table>
      <p>有兩個底數有專屬的名稱:<b>常用對數</b> ${tex.inline(String.raw`\log x`)} 以 10 為底,<b>自然對數</b> ${tex.inline(String.raw`\ln x`)} 以 <i>e</i> 為底。永遠有 ${tex.inline(String.raw`\log_b 1 = 0`)} 與 ${tex.inline(String.raw`\log_b b = 1`)}。</p>
      <p>圖形把數值 ${tex.inline("c = 10^u")} 放在<b>對數刻度</b>上(紅色),下方是它們的指數 ${tex.inline(String.raw`u = \log_{10} c`)}(藍色)。刻度上相等的長度代表相等的比:1 到 10、10 到 100、100 到 1000 的距離都一樣。這就是對數刻度能把大小懸殊的數值放在同一條線上的原因。</p>
      <p>估計值來自相鄰的冪:${M.EST9} 介於 10 與 100 之間,所以 ${tex.inline(String.raw`\log_{10} ${M.EST9}`)} 介於 1 與 2 之間;它是 ${f(Math.log10(M.EST9), 3)}。</p>`,
    cam: cam('scale', 16.5, { az: -6, dx: 0.2 }), lit: 'scaleMark', look: {}, scene: 'scale',
    fig: "對數刻度上的指數",
  },
  {
    kicker: '2.10', title: "指數函數的反函數", sub: "對數把 bˣ 還原",
    body: `
      <p class="lede">${tex.inline("f(x) = b^x")} 是一對一函數,所以有反函數,而這個反函數就是對數 ${tex.inline(String.raw`f^{-1}(x) = \log_b x`)}。</p>
      <p>把 ${tex.inline("y = 2^x")} 的表格每一列都對調,就得到 ${tex.inline(String.raw`y = \log_2 x`)} 的表格。圖中的紅點正是這樣做的:每個 (<i>x</i>, 2<sup><i>x</i></sup>) 越過 ${tex.inline("y = x")} 飛到 (2<sup><i>x</i></sup>, <i>x</i>)。</p>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(x))}
        ${tr("2<sup><i>x</i></sup>", M.XS10, x => g(2 ** x))}
      </table>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(2 ** x))}
        ${tr("log<sub>2</sub> <i>x</i>", M.XS10, x => g(x))}
      </table>
      <p>於是這兩個函數的特徵互相對調。${tex.inline('b^x')} 的定義域是所有實數,值域是 <i>y</i> &gt; 0,水平漸近線是 <i>y</i> = 0;${tex.inline(String.raw`\log_b x`)} 的定義域是 <i>x</i> &gt; 0,值域是所有實數,鉛直漸近線是 <i>x</i> = 0。兩者互相還原:</p>
      <div class="eq">${tex(String.raw`\log_b\left(b^x\right) = x \quad\text{for all } x, \qquad b^{\log_b x} = x \quad\text{for } x > 0`)}</div>
      <p>以 <i>e</i> 為底時,${tex.inline('e^x')} 與 ${tex.inline(String.raw`\ln x`)} 互為反函數:${tex.inline(String.raw`\ln e^{${M.XS10.at(-1)}} = ${M.XS10.at(-1)}`)} 與 ${tex.inline(String.raw`e^{\ln ${M.EST9}} = ${M.EST9}`)}。</p>`,
    cam: cam('swap', 16, { az: 8, dx: 0.4 }), lit: 'swapPts', look: {}, scene: 'swap',
    fig: "2ˣ 的每一列,對調之後",
  },
  {
    kicker: '2.11', title: "對數函數", sub: "輸入相乘,輸出相加",
    body: `
      <p class="lede"><b>對數函數</b>的形式為 ${tex.inline(String.raw`f(x) = a \log_b x`)},其中 <i>a</i> ≠ 0、<i>b</i> &gt; 0 且 <i>b</i> ≠ 1。它把乘法的變化變成加法的變化。</p>
      <p>在 ${tex.inline(String.raw`y = \log_2 x`)} 上,輸入每加倍一次,輸出就加 1:藍色階梯從 (1, 0) 走到 (2, 1)、(4, 2)、(8, 3)、(16, 4)。在<b>比值</b>相同的輸入區間上,輸出的<b>差</b>也相同:恰好與指數函數相反。</p>
      <table class="data">
        ${tr("<i>x</i>", M.DOUBLES, x => x)}
        ${tr("log<sub>2</sub> <i>x</i>", M.DOUBLES, x => Math.log2(x))}
      </table>
      <p>當 <i>a</i> &gt; 0 且 <i>b</i> &gt; 1 時:</p>
      <ul class="rules">
        <li>定義域 <i>x</i> &gt; 0,值域為所有實數;<i>x</i> 截距是 (1, 0)。</li>
        <li><i>y</i> 軸是鉛直漸近線:當 ${tex.inline(String.raw`x \to 0^+`)} 時 ${tex.inline(String.raw`\log_b x \to -\infty`)}。</li>
        <li>恆為遞增,且恆為凹向下;當 ${tex.inline(String.raw`x \to \infty`)} 時 ${tex.inline(String.raw`\log_b x \to \infty`)},但比 <i>x</i> 的任何正次方都慢。</li>
        <li>沒有極值,也沒有反曲點。當 0 &lt; <i>b</i> &lt; 1 時,它恆為遞減(且凹向上)。</li>
      </ul>
      <p>它的緩慢正是特色:輸入每加倍一次,輸出只增加 1,所以 ${tex.inline(String.raw`\log_2 x`)} 要到 <i>x</i> = ${2 ** 10} 才會達到 10。</p>`,
    cam: cam('log', 17.5, { az: -8, dx: 0.2 }), lit: 'logSteps', look: {}, scene: 'log',
    fig: "x 加倍,y 加 1",
  },
  {
    kicker: '2.12', title: "對數的運算", sub: "伸縮就是平移",
    body: `
      <p class="lede">每一條指數律都有一條對數律與之對應,因為對數就是指數。</p>
      <table class="data">
        <tr><th>乘積</th><td>${tex.inline(String.raw`\log_b(xy) = \log_b x + \log_b y`)}</td></tr>
        <tr><th>商</th><td>${tex.inline(String.raw`\log_b \dfrac{x}{y} = \log_b x - \log_b y`)}</td></tr>
        <tr><th>冪次</th><td>${tex.inline(String.raw`\log_b x^n = n \log_b x`)}</td></tr>
        <tr><th>換底</th><td>${tex.inline(String.raw`\log_b x = \dfrac{\log_a x}{\log_a b}`)}</td></tr>
      </table>
      <p>由乘積律得 ${tex.inline(String.raw`\log_2(kx) = \log_2 k + \log_2 x`)}。把 ${tex.inline(String.raw`y = \log_2 x`)} 朝 <i>y</i> 軸壓縮為 1/<i>k</i> 倍(藍色),得到的曲線與把它向上提升 ${tex.inline(String.raw`\log_2 k`)}(紅色)相同。當 <i>k</i> 從 1 掃到 4 時,點 (${M.X12}, 1) 向內移到 (${M.X12}/<i>k</i>, 1),並向上移到 (${M.X12}, 1 + ${tex.inline(String.raw`\log_2 k`)}),兩者都落在紅色曲線上。</p>
      <p>所以對數的水平伸縮就是鉛直平移,這是 2.4 的對應版本。冪次律使 ${tex.inline(String.raw`\log_b x^n`)} 成為鉛直方向 <i>n</i> 倍的伸縮,${tex.inline(String.raw`\log_b \tfrac{1}{x} = -\log_b x`)} 則是對 <i>x</i> 軸的反射。</p>
      <p><b>例題。</b>${tex.inline(String.raw`\log_2 ${M.EX12.a * M.EX12.b} = \log_2 ${M.EX12.a} + \log_2 ${M.EX12.b} \approx 3 + ${f(Math.log2(M.EX12.b), 4)} = ${f(Math.log2(M.EX12.a * M.EX12.b), 4)}`)};${tex.inline(String.raw`\log_2 ${M.EX12.q[0]} - \log_2 ${M.EX12.q[1]} = \log_2 ${M.EX12.q[0] / M.EX12.q[1]} = ${Math.log2(M.EX12.q[0] / M.EX12.q[1])}`)};再由換底公式,${tex.inline(String.raw`\log_${M.EX12.cb[0]} ${M.EX12.cb[1]} = \dfrac{\ln ${M.EX12.cb[1]}}{\ln ${M.EX12.cb[0]}} \approx ${f(ln(M.EX12.cb[1]) / ln(M.EX12.cb[0]), 4)}`)}。每個對數函數都是 ${tex.inline(String.raw`\ln x`)} 的常數倍。</p>`,
    cam: cam('lshift', 14, { az: 8 }), lit: 'lshiftMoves', look: {}, scene: 'lshift',
    fig: "向內壓縮 1/k,或向上提升 log₂ k",
  },
  {
    kicker: '2.13', title: "指數與對數方程式及不等式", sub: "先還原,再驗算",
    body: `
      <p class="lede">解指數方程式,要先把冪孤立出來,再取對數;解對數方程式,要先把對數孤立出來,再取指數。反函數會把函數還原。</p>
      <p>圖形同時對每個水平位置 <i>c</i> 解 ${tex.inline(`${M.A13} \\cdot 2^x = c`)}:曲線與藍線相交於 ${tex.inline(String.raw`x = \log_2 \tfrac{c}{3}`)}。在 ${tex.inline(`c = ${M.LEVEL13}`)} 時:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.A13} \cdot 2^x &= ${M.LEVEL13} \\ 2^x &= ${M.LEVEL13 / M.A13} \\ x &= \log_2 ${M.LEVEL13 / M.A13} = ${M.solve13(M.LEVEL13)} \end{aligned}`)}</div>
      <p><b>不等式</b> ${tex.inline(`${M.A13} \\cdot 2^x > ${M.LEVEL13}`)} 只需要看方向:${tex.inline('2^x')} 是遞增的,所以當 <i>x</i> &gt; ${M.solve13(M.LEVEL13)} 時成立,也就是坐標軸上紅色的那一段。遞減函數(底數介於 0 與 1 之間)會使不等號反向。</p>
      <p><b>以 <i>e</i> 為底。</b>${tex.inline(`${M.EX13.a}e^{${M.EX13.k}t} = ${M.EX13.y}`)} 得 ${tex.inline(`e^{${M.EX13.k}t} = ${M.EX13.y / M.EX13.a}`)},所以 ${tex.inline(String.raw`t = \frac{\ln ${M.EX13.y / M.EX13.a}}{${M.EX13.k}} \approx ${f(ln(M.EX13.y / M.EX13.a) / M.EX13.k, 3)}`)}。</p>
      <p><b>一個對數方程式。</b>${tex.inline(String.raw`\log_2 x + \log_2(x - 2) = 3`)} 合併為 ${tex.inline(String.raw`\log_2\big(x(x - 2)\big) = 3`)},所以 ${tex.inline("x^2 - 2x = 8")},而 <i>x</i> = 4 或 <i>x</i> = −2。但 −2 不在 ${tex.inline(String.raw`\log_2 x`)} 的定義域內:它是<b>增根</b>。唯一的解是 <i>x</i> = 4。一定要把解代回原方程式驗算。</p>
      <p>同樣的步驟也能求反函數:${tex.inline(`y = ${M.A13} \\cdot 2^x`)} 的反函數是 ${tex.inline(String.raw`f^{-1}(x) = \log_2 \tfrac{x}{3}`)}。</p>`,
    cam: cam('solve', 14.5, { az: -8 }), lit: 'solveRoot', look: {}, scene: 'solve',
    fig: "3 · 2ˣ 與水平線相交處",
  },
  {
    kicker: '2.14', title: "對數模型", sub: "一開始進步快,之後變慢",
    body: `
      <p class="lede">對數模型 ${tex.inline(String.raw`y = a + b\ln x`)} 適用於一開始成長很快、之後越來越慢的量,或是輸入的相等<b>比值</b>會使輸出產生相等<b>差</b>的量。</p>
      <p>資料是假設的:某位打字員練習每週後的速度,單位為每分鐘字數。對數迴歸得到</p>
      <div class="eq">${tex(String.raw`\hat y = ${f(M.LOG14.a)} + ${f(M.LOG14.b)}\ln x`)}</div>
      <p>週數每加倍一次,速度就增加每分鐘 ${tex.inline(String.raw`${f(M.LOG14.b)} \ln 2 \approx ${f(M.LOG14.b * ln(2))}`)} 字:從第 1 週到第 2 週,和從第 4 週到第 8 週增加得一樣多。第 10 週的預測值為 ${tex.inline(`\\hat y \\approx ${f(M.logHat(10), 1)}`)},這是超出資料範圍的<b>外插</b>,可信度較低。</p>
      <p>對數刻度可以衡量許多真實的量,因為這些量的值橫跨許多個 10 的次方:</p>
      <ul class="rules">
        <li>以分貝表示的<b>音量</b>:${tex.inline(String.raw`L = 10 \log_{10} \tfrac{I}{I_0}`)}。強度加倍會增加 ${tex.inline(String.raw`10\log_{10} 2 \approx ${f(M.DB14)}`)} dB;乘以 10 則增加 10 dB。</li>
        <li><b>酸度</b>:${tex.inline(String.raw`\text{pH} = -\log_{10}[\text{H}^+]`)}。${tex.inline("[\\text{H}^+] = 10^{-3}")} 的溶液 pH 為 3;濃度變成十倍,pH 就降低 1。</li>
      </ul>
      <p>對數模型與指數模型互為反函數:若 <i>y</i> 隨 <i>x</i> 呈指數成長,則 <i>x</i> 隨 <i>y</i> 呈對數成長。</p>`,
    cam: cam('lmodel', 15.5, { az: 8 }), lit: 'lmFit', look: {}, scene: 'lmodel',
    fig: "打字速度對練習週數",
  },
  {
    kicker: '2.15', title: "半對數圖", sub: "把指數資料拉成直線",
    body: `
      <p class="lede"><b>半對數圖</b>的 <i>x</i> 軸保持線性,而把 <i>y</i> 放在對數刻度上。在這種圖上,指數資料會落在一條直線上。</p>
      <p>對指數模型 ${tex.inline("y = a b^x")} 取對數:</p>
      <div class="eq">${tex(String.raw`\log_{10} y = \log_{10} a + x \log_{10} b`)}</div>
      <p>這是 ${tex.inline(String.raw`\log_{10} y`)} 中的一條直線,斜率為 ${tex.inline(String.raw`\log_{10} b`)},鉛直截距為 ${tex.inline(String.raw`\log_{10} a`)}。任何底數 <i>n</i> &gt; 1 的作法都相同。</p>
      <p>2.6 的細菌數量(假設的)在一般方格紙上向上彎曲,在半對數紙上卻排成一直線。它們的最佳配適直線是 ${tex.inline(String.raw`\log_{10}\hat y = ${f(X.la, 4)} + ${f(X.lb, 4)}x`)},所以</p>
      <div class="eq">${tex(String.raw`\begin{aligned} a &= 10^{${f(X.la, 4)}} \approx ${f(X.a)} \\ b &= 10^{${f(X.lb, 4)}} \approx ${f(X.b, 3)} \end{aligned}`)}</div>
      <p>模型為 ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)}:每小時細菌約增加 ${f((X.b - 1) * 100, 0)}%。</p>
      <p>半對數圖既是工具,也是檢驗:排成直線的資料是指數型的;仍然彎曲的資料則不是,需要另一種模型。</p>`,
    cam: cam('semi', 18, { az: -6 }), lit: 'semiLine', look: {}, scene: 'semi',
    fig: "同樣的數量,畫在兩種紙上",
  },
];

const s = (st, key) => M.clk(st, key);
export const PLATES = {
  // opener
  openExp: { text: "y = 2ˣ:對每個 x 都為正,在 x = 0 時為 1,每向右 1 步就加倍。", facts: () => [['2⁻²', g(M.exp2(-2))], ['2³', `${M.exp2(3)}`]] },
  openLog: { text: "y = log₂ x,即得到 x 所需的 2 的次方。只在 x > 0 時有定義;通過 (1, 0) 與 (2, 1)。", facts: () => [["log₂ 8", `${Math.log2(8)}`], ["log₂ 1", '0']] },
  openMirror: { text: "關於 y = x 反射會對調每個點的坐標,所以函數的圖形會變成它的反函數的圖形。", facts: () => [["(a, b)", "→ (b, a)"]] },
  openPair: { text: "y = 2ˣ 上的一點,與它在 y = log₂ x 上的鏡像。灰色連線與 y = x 垂直相交。", facts: st => { const u = M.open(s(st, 'open')); return [["在 2ˣ 上", `(${g(u, 2)}, ${g(M.exp2(u), 2)})`], ["在 log₂ x 上", `(${g(M.exp2(u), 2)}, ${g(u, 2)})`]]; } },
  // 2.1
  seqArith: { text: `等差數列:從 ${M.A0} 出發,每次加 ${M.D}。它的點落在一條直線上。`, facts: () => [['a₀', `${M.A0}`], ['d', `${M.D}`], ['a₆', `${M.arith(M.NSEQ)}`]] },
  seqGeom: { text: `等比數列:從 ${M.G0} 出發,每次乘以 ${M.R}。每次的增加量是前一次的 ${M.R} 倍。`, facts: () => [['g₀', `${M.G0}`], ['r', `${M.R}`], ['g₆', g(M.geom(M.NSEQ), 2)]] },
  seqStep: { text: "從 n 到 n + 1 的一步。藍色的增加量永遠相同;紅色的增加量越來越大,但倍數永遠相同。", facts: st => { const { k } = M.seqStep(s(st, 'seq')); return [['n', `${k} → ${k + 1}`], ['a', `+${M.arith(k + 1) - M.arith(k)}`], ['g', `${g(M.geom(k), 3)} → ${g(M.geom(k + 1), 3)}`]]; } },
  // 2.2
  linLine: { text: `f(x) = ${M.A0} + ${M.D}x:變化率固定,每單位 ${M.D}。`, facts: () => [['slope', `${M.D}`], ['f(0)', `${M.A0}`]] },
  linExp: { text: `g(x) = ${M.G0} · ${M.R}ˣ:比值固定,每單位 ×${M.R}。它的變化率不斷增大。`, facts: () => [["每單位的比值", `${M.R}`], ['g(0)', `${M.G0}`]] },
  linWin: { text: "寬度為 1 的區間,滑動中。不論它在哪裡,直線都增加相同的量,指數函數都乘以相同的倍數。", facts: st => { const x = M.win(s(st, 'lin')); return [["f 的變化", `+${f(M.lin(x + 1) - M.lin(x))}`], ["g 的變化", `+${f(M.expo(x + 1) - M.expo(x))}`], ["g 的比值", f(M.expo(x + 1) / M.expo(x))]]; } },
  // 2.3
  expGhosts: { text: "y = 2ˣ 與 y = (1/2)ˣ = 2⁻ˣ:成長與衰減,互為對 y 軸的反射。", facts: () => [["2ˣ 在 x = 3", '8'], ["(1/2)ˣ 在 x = 3", '0.125']] },
  expLive: { text: "y = bˣ 隨 b 變化。大於 1 時成長,小於 1 時衰減,恰好等於 1 時是常數 1。", facts: st => { const b = M.b3(s(st, 'exp')); return [['b', f(b)], ['kind', b > 1.005 ? 'growth' : b < 0.995 ? 'decay' : 'constant']]; } },
  expIntercept: { text: "因為 b⁰ = 1,每個 bˣ 在 x = 0 時都是 1。對 a · bˣ 而言,截距是 a。", facts: () => [['b⁰', '1']] },
  // 2.4
  shiftBase: { text: "y = 2ˣ 通過點 (1, 2)。", facts: () => [["在 x = 1", `${2 ** M.X4}`]] },
  shiftLive: { text: "y = 2ˣ⁺ᵏ,由乘積律等於 2ᵏ · 2ˣ。", facts: st => { const k = M.k4(s(st, 'shift')); return [['k', f(k)], ['2ᵏ', f(2 ** k)]]; } },
  shiftMoves: { text: "藍色的動作向左平移 k;紅色的動作向上伸縮 2ᵏ 倍。兩者落在同一條新曲線上。", facts: st => { const k = M.k4(s(st, 'shift')); return [['left', f(k)], ["向上 ×", f(2 ** k)]]; } },
  // 2.5
  decayCurve: { text: `C(t) = ${M.C0}(1/2)^(t/${M.HALF}):經過 t 年後碳-14 剩下的百分比。`, facts: () => [['C(0)', `${M.C0}%`], ["年因子", f(0.5 ** (1 / M.HALF), 6)]] },
  decayHalves: { text: `經過 1、2 與 3 個半衰期(${M.HALF}、${2 * M.HALF} 與 ${3 * M.HALF} 年)後,分別剩下 50%、25% 與 12.5%。`, facts: () => [['half-life', `${M.HALF.toLocaleString('en-US')} yr`]] },
  decayNow: { text: "一個隨時間老化的樣本。量出剩下的百分比,並對 t 解 C(t),就能得到它的年齡。", facts: st => { const a = M.age5(s(st, 'decay')); return [['age', `${Math.round(a).toLocaleString('en-US')} yr`], ['left', `${f(M.c14(a), 1)}%`]]; } },
  // 2.6
  residData: { text: "假設的細菌培養數量,六小時內每小時一次。", facts: () => [["第 0 小時", `${M.COUNTS[0]}`], ["第 6 小時", `${M.COUNTS[6]}`]] },
  residLin: { text: `最小平方直線 ŷ = ${f(L.a)} + ${f(L.b)}x。它漏掉了資料中的彎曲。`, facts: () => [['slope', f(L.b)], ['intercept', f(L.a)]] },
  residExp: { text: `指數迴歸 ŷ = ${f(X.a)}(${f(X.b, 3)})ˣ。`, facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  residPlotLin: { text: "直線的殘差:兩端為正,中間為負。出現規律,就表示有更好的模型。", facts: () => [["第 3 小時", f(M.RES_LIN[3], 1)], ["第 6 小時", f(M.RES_LIN[6], 1)]] },
  residPlotExp: { text: "指數函數的殘差,刻度細了十倍:很小,而且沒有規律。這個模型是適當的。", facts: () => [['largest', f(Math.max(...M.RES_EXP.map(Math.abs)), 1)]] },
  // 2.7
  compX: { text: "輸入,在最上面一條線上。", facts: st => [['x', f(M.x7(s(st, 'comp')))]] },
  compG: { text: "g(x) = x − 1,先套用:每個輸入都向左移 1。", facts: st => { const x = M.x7(s(st, 'comp')); return [['g(x)', f(M.g7(x))]]; } },
  compF: { text: "f(u) = 2^u,套用在 g 的輸出上。合起來,f(g(x)) = 2^(x − 1)。", facts: st => { const x = M.x7(s(st, 'comp')); return [['f(g(x))', f(M.f7(M.g7(x)))], ['g(f(x))', f(M.g7(M.f7(x)))]]; } },
  // 2.8
  invF: { text: "f(x) = x²,定義域限制為 x ≥ 0:現在每個輸出只來自一個輸入。", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLeft: { text: "拋物線的左半邊。有了它,每個正的高度都來自兩個輸入 x 與 −x,所以沒有反函數。", facts: () => [['(−2)²', '4'], ['2²', '4']] },
  invInv: { text: "f⁻¹(x) = √x:受限的拋物線關於 y = x 的反射。", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLine: { text: "水平線 y = c 與 y = x² 相交於 x = ±√c:兩個輸入,一個輸出。", facts: st => { const c = M.c8(s(st, 'inv')); return [['c', f(c)], ['x', `±${f(Math.sqrt(c))}`]]; } },
  invMirror: { text: "y = x,以及從 f 上的 (√c, c) 到 f⁻¹ 上的 (c, √c) 的連線:同一組點,坐標對調。", facts: st => { const c = M.c8(s(st, 'inv')); return [["在 f 上", `(${f(Math.sqrt(c))}, ${f(c)})`], ["在 f⁻¹ 上", `(${f(c)}, ${f(Math.sqrt(c))})`]]; } },
  // 2.9
  scaleExp: { text: "指數線:log₁₀ c,從 0 到 3,等距排列。", facts: () => [["log₁₀ 1", '0'], ["log₁₀ 1000", '3']] },
  scaleLog: { text: "對數刻度:1 到 10、10 到 100、100 到 1000 的長度相等,而 2 位於 log₁₀ 2 ≈ 0.301 的位置。", facts: () => [["log₁₀ 2", f(Math.log10(2), 3)], ["log₁₀ 5", f(Math.log10(5), 3)]] },
  scaleMark: { text: "對數刻度上的值 c,以及它上方的指數:當且僅當 u = log₁₀ c 時,c = 10^u。", facts: st => { const u = M.u9(s(st, 'scale')); return [['u', f(u, 3)], ["c = 10^u", f(10 ** u)]]; } },
  // 2.10
  swapExp: { text: "y = 2ˣ。水平漸近線 y = 0 變成反函數的鉛直漸近線 x = 0。", facts: () => [['domain', "所有實數"], ['range', "y > 0"]] },
  swapLog: { text: "y = log₂ x,2ˣ 的反函數。", facts: () => [['domain', "x > 0"], ['range', "所有實數"]] },
  swapMirror: { text: "對調 x 與 y 會把每個點關於 y = x 反射。", facts: () => [['(3, 8)', '→ (8, 3)']] },
  swapPts: { text: "2ˣ 表格的各列。把每一對對調,就把點搬到 y = log₂ x 上。", facts: st => { const w = M.w10(s(st, 'swap')); return [['progress', `${Math.round(w * 100)}%`]]; } },
  // 2.11
  logCurve: { text: "y = log₂ x:遞增、凹向下、上方無界,但非常緩慢。", facts: () => [["log₂ 1", '0'], ["log₂ 1024", '10']] },
  logAsym: { text: "y 軸,x = 0。當 x → 0⁺ 時,log₂ x → −∞;函數在 x ≤ 0 時沒有定義。", facts: () => [["log₂ 0.25", '−2']] },
  logSteps: { text: "輸入從 1 加倍到 16,每次輸出增加 1:輸入是乘法的變化,輸出是加法的變化。", facts: () => [["輸入的比值", '× 2'], ["輸出的差", '+ 1']] },
  logDot: { text: "x = 2^u 處的點:它的高度是 u。", facts: st => { const u = M.u11(s(st, 'log')); return [['x', f(2 ** u)], ["log₂ x", f(u)]]; } },
  // 2.12
  lshiftBase: { text: "y = log₂ x 通過 (2, 1)。", facts: () => [["log₂ 2", '1']] },
  lshiftLive: { text: "y = log₂(kx) = log₂ k + log₂ x,由乘積律。", facts: st => { const k = M.k12(s(st, 'lshift')); return [['k', f(k)], ["log₂ k", f(Math.log2(k))]]; } },
  lshiftMoves: { text: "藍色的動作朝 y 軸壓縮為 1/k 倍;紅色的動作向上提升 log₂ k。兩者落在新的曲線上。", facts: st => { const k = M.k12(s(st, 'lshift')); return [["向內壓縮到", `x = ${f(M.X12 / k)}`], ["向上提升", f(Math.log2(k))]]; } },
  // 2.13
  solveCurve: { text: `y = ${M.A13} · 2ˣ:恆為遞增,所以每個正的水平高度恰好被到達一次。`, facts: () => [["x = 0 時的 y", `${M.A13}`]] },
  solveLevel: { text: "水平線 y = c:方程式的右邊。", facts: st => [['c', f(M.c13(s(st, 'solve')))]] },
  solveRoot: { text: `交點:當且僅當 x = log₂(c/3) 時,3 · 2ˣ = c。`, facts: st => { const c = M.c13(s(st, 'solve')); return [['c', f(c)], ['x', f(M.solve13(c), 3)]]; } },
  solveSet: { text: "曲線在水平線上方的部分:3 · 2ˣ > c 的解集,是交點右側的一個區間。", facts: st => [["x >", f(M.solve13(M.c13(s(st, 'solve'))), 3)]] },
  // 2.14
  lmData: { text: "假設:某位打字員練習 8 週中每週後的速度。", facts: () => [["第 1 週", `${M.WPM[0]} wpm`], ["第 8 週", `${M.WPM[7]} wpm`]] },
  lmFit: { text: `對數迴歸:ŷ = ${f(M.LOG14.a)} + ${f(M.LOG14.b)} ln x。x 每加倍一次,就增加相同的量。`, facts: () => [['a', f(M.LOG14.a)], ['b', f(M.LOG14.b)]] },
  lmPredict: { text: "模型在第 x 週的預測。", facts: st => { const x = M.x14(s(st, 'lmodel')); return [['week', f(x, 1)], ['ŷ', `${f(M.logHat(x), 1)} wpm`]]; } },
  // 2.15
  semiLinear: { text: "畫在一般坐標軸上的數量,以及指數模型:一條向上彎曲的曲線。", facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  semiLog: { text: "同樣的數量,鉛直軸改用對數刻度:10、100、1000 等距排列。", facts: () => [["log₁₀ 52", f(Math.log10(M.COUNTS[0]), 3)], ["log₁₀ 834", f(Math.log10(M.COUNTS[6]), 3)]] },
  semiLine: { text: "半對數紙上的模型是一條直線:斜率 log₁₀ b,截距 log₁₀ a。", facts: () => [['slope', f(X.lb, 4)], ['intercept', f(X.la, 4)]] },
  semiDot: { text: "模型的某一時刻,畫在兩張圖上。", facts: st => { const x = M.x15(s(st, 'semi')), y = M.expHat(x); return [['x', f(x)], ['ŷ', f(y, 1)], ["log₁₀ ŷ", f(Math.log10(y), 3)]]; } },
};
