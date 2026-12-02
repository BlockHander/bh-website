// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const p = M.piStr;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { PI } = M, W = M.WHEEL, R2 = M.RAD.R, X2 = M.RAD.EX;

export const PAGES = [
  {
    kicker: "第 3 章", title: "三角函數與極坐標函數", sub: "轉啊轉,轉了又轉",
    body: `
      <p class="lede">一個點繞著圓走。它的高度上升、下降,再上升,永遠重複。描述這個高度與寬度的函數是<b>正弦</b>與<b>餘弦</b>,本章的一切都由它們長出來。</p>
      <p>圖形讓一個點繞<b>單位圓</b>(半徑 1)轉動。它的高度被帶到右邊,畫出 ${tex.inline(String.raw`y = \sin\theta`)} 對角度 θ 的圖形:轉四分之一圈時上升到 1,轉半圈時回到 0,再降到 −1,轉完一整圈 θ = 2π 後回到起點。</p>
      <p>本章先從圓建立三角函數(3.1–3.4),再把它們塑造成可以描述潮汐、輪子與季節的<b>正弦型函數</b>(3.5–3.7),接著加入正切、反函數與倒數函數(3.8–3.11),以及連結它們的恆等式(3.12)。最後是<b>極座標</b>,用距離與角度來命名一個點,以及由此畫出的曲線(3.13–3.15)。</p>
      <p>這是 AP Precalculus 的第 3 單元,約占考試的 30–35%。</p>`,
    cam: cam('open', 21, { az: -8, el: 5 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "單位圓與正弦曲線",
  },
  {
    kicker: '3.1', title: "週期現象", sub: "同樣的規律,一再重複",
    body: `
      <p class="lede">如果函數的輸出每隔固定的區間就重複,它就是<b>週期</b>函數:存在正數 <i>k</i>,使對每個 <i>x</i> 都有 <i>f</i>(<i>x</i> + <i>k</i>) = <i>f</i>(<i>x</i>)。最小的這種 <i>k</i> 就是<b>週期</b>。</p>
      <p>潮汐、日照時數、心跳與轉動的輪子,都是週期性的。圖形的一個週期,也就是一個<b>循環</b>,決定了整個函數:其他每個循環,都是它平移週期的整數倍的複製。</p>
      <p>圖形畫出 ${tex.inline(String.raw`g(x) = 2\sin\left(\tfrac{\pi x}{2}\right) + \sin(\pi x)`)},週期為 ${M.PER.P}。紅色的一段是一個循環;兩個相距 ${M.PER.P} 的紅點,高度永遠相同:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} g(x + ${M.PER.P}) = g(x) \\ g(13) = g(9) = g(5) = g(1) = ${g(M.g1(1))} \end{gathered}`)}</div>
      <p>一個循環中發生的事,在每個循環中都會發生。<i>g</i> 在 <i>x</i> = 2/3 達到最大值 ${g(M.G1MAX)},所以對每個整數 <i>k</i>,在 2/3 + 4<i>k</i> 也是。遞增或遞減的區間,以及凹向上或凹向下的區間,也同樣重複。平均變化率也是:在任何一個完整週期的區間上它都是 0,因為函數終點回到起點。</p>`,
    cam: cam('per', 19, { az: -8 }), lit: 'perCycle', look: {}, scene: 'per',
    fig: "一個循環,重複出現",
  },
  {
    kicker: '3.2', title: "正弦、餘弦與正切", sub: "角度,以半徑為單位來量",
    body: `
      <p class="lede">在<b>標準位置</b>的角,起點在正 <i>x</i> 軸上,逆時針(負角則順時針)轉到它的<b>終邊</b>。它以<b>弧度</b>表示的大小,就是它所截出的弧長,以半徑為單位來量。</p>
      <div class="eq">${tex(String.raw`\theta = \frac{s}{r}, \qquad 2\pi \text{ rad} = 360^\circ`)}</div>
      <p>在單位圓上,藍色弧的長度就是 θ 本身;在半徑為 ${R2} 的圓上,紅色弧是它的 ${R2} 倍長。當 <b>θ = ${X2}</b> 弧度時,紅色弧長為 ${g(M.arc(R2, X2))},而 ${X2} rad = ${X2} · 180°/π ≈ ${f(M.deg(X2), 2)}°。</p>
      <p>終邊與半徑為 <i>r</i> 的圓相交於點 (<i>x</i>, <i>y</i>) 時,因為這些三角形都相似,三個比值不取決於 <i>r</i>:</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{y}{r}, \quad \cos\theta = \frac{x}{r}, \quad \tan\theta = \frac{y}{x}`)}</div>
      <p>在半徑 ${R2} 上 θ = ${X2} 時,點是 (${f(R2 * Math.cos(X2), 3)}, ${f(R2 * Math.sin(X2), 3)}),所以 sin ${X2} = ${f(R2 * Math.sin(X2), 3)}/${R2} = ${f(Math.sin(X2), 3)},cos ${X2} = ${f(Math.cos(X2), 3)}。在單位圓上,<i>r</i> = 1,點就是 (cos θ, sin θ)。正切就是終邊的斜率。</p>
      <p>相差整數圈的角,即 θ 與 θ + 2π<i>k</i>,有同一條終邊,所以它們的正弦、餘弦與正切都相同。</p>`,
    cam: cam('rad', 14.5, { az: 6 }), lit: 'radArc', look: {}, scene: 'rad',
    fig: "角度視為弧,以半徑為單位",
  },
  {
    kicker: '3.3', title: "正弦與餘弦的函數值", sub: "特殊角,以及它們的正負號",
    body: `
      <p class="lede">有幾個角的精確值來自兩個三角形:45°–45°–90° 三角形(邊長 1, 1, √2)與 30°–60°–90° 三角形(邊長 1, √3, 2),它們畫在單位圓內,斜邊為 1。</p>
      ${rows(['θ', '0', 'π/6', 'π/4', 'π/3', 'π/2'], [["sin θ", '0', '1/2', '√2/2', '√3/2', '1'], ["cos θ", '1', '√3/2', '√2/2', '1/2', '0'], ["tan θ", '0', '√3/3', '1', '√3', 'undefined']])}
      <p>其他每個特殊角都重複使用這些數。它的<b>參考角</b>是終邊與 <i>x</i> 軸之間的銳角;函數值的大小與該參考角的函數值相同,正負號則是點的坐標在它所在象限的正負號。</p>
      <p><b>例題。</b>θ = ${p(M.VAL_EX)} 的終邊在第二象限,參考角為 ${p(M.refAngle(M.VAL_EX))}。在那裡 <i>x</i> &lt; 0 且 <i>y</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{2}, \quad \sin\tfrac{5\pi}{6} = \tfrac12 \\ \tan\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{3} \end{gathered}`)}</div>
      <p>各象限的正負號:第一象限三者皆為正;第二象限只有正弦為正;第三象限只有正切為正;第四象限只有餘弦為正。而且因為點在單位圓上,每個角都有 ${tex.inline(String.raw`\cos^2\theta + \sin^2\theta = 1`)},所以兩個值都落在 [−1, 1] 內。</p>`,
    cam: cam('val', 14, { az: -6 }), lit: 'valLegs', look: {}, scene: 'val',
    fig: "單位圓上的特殊點",
  },
  {
    kicker: '3.4', title: "正弦與餘弦函數的圖形", sub: "把圓攤開",
    body: `
      <p class="lede">隨著 θ 增加,單位圓上的點繞著圈走。它的 <i>y</i> 坐標對 θ 作圖,就是正弦曲線;它的 <i>x</i> 坐標則是餘弦曲線。</p>
      <p>兩個函數都接受所有實數輸入,輸出落在 [−1, 1]。兩者的週期都是 2π。它們的差別在於一個循環從哪裡開始:</p>
      ${rows(["<i>x</i>", '0', 'π/2', 'π', '3π/2', '2π'], [["sin <i>x</i>", '0', '1', '0', '−1', '0'], ["cos <i>x</i>", '1', '0', '−1', '0', '1']])}
      <p>在任何 <i>x</i> 讀圖形的切片:紅點是 sin <i>x</i>,藍點是 cos <i>x</i>。其中一個在最大值或最小值時,另一個就是 0。</p>
      <ul class="rules">
        <li><b>正弦是奇函數</b>:sin(−<i>x</i>) = −sin <i>x</i>,圖形對原點對稱。</li>
        <li><b>餘弦是偶函數</b>:cos(−<i>x</i>) = cos <i>x</i>,圖形對 <i>y</i> 軸對稱。</li>
        <li>正弦在 (−π/2, π/2) 遞增,此時點沿著圓的右側上升,在 (π/2, 3π/2) 遞減;餘弦在 (0, π) 遞減,在 (π, 2π) 遞增。</li>
      </ul>
      <p>兩者都是週期函數:正弦的零點在 <i>k</i>π,最大值在 π/2 + 2<i>k</i>π;餘弦的零點在 π/2 + <i>k</i>π,最大值在 2<i>k</i>π。</p>`,
    cam: cam('graph', 19, { az: 6 }), lit: 'gSlice', look: {}, scene: 'graph',
    fig: "sin x 與 cos x,並排比較",
  },
  {
    kicker: '3.5', title: "正弦型函數", sub: "振幅、中線、週期",
    body: `
      <p class="lede"><b>正弦型函數</b>是正弦的任何變換。餘弦就是其中之一:它是正弦向左平移 π/2,${tex.inline(String.raw`\cos\theta = \sin\left(\theta + \tfrac{\pi}{2}\right)`)}。</p>
      <p>每個正弦型函數都在一個最大值與一個最小值之間振盪。它的特徵:</p>
      <ul class="rules">
        <li><b>中線</b>:兩者正中間的水平線,${tex.inline(String.raw`y = \tfrac{\max + \min}{2}`)}。</li>
        <li><b>振幅</b>:從中線到最大值的距離,${tex.inline(String.raw`\tfrac{\max - \min}{2}`)}。</li>
        <li><b>週期</b>:一個循環的長度;<b>頻率</b>是 1/週期,即輸入每單位的循環數。</li>
      </ul>
      <p><b>例題。</b>圖中的正弦型函數最大值為 ${M.SIN5.max},最小值為 ${M.SIN5.min},每 ${M.SIN5.P} 重複一次。所以中線是 <i>y</i> = (${M.SIN5.max} + ${M.SIN5.min})/2 = ${M.SIN5.D},振幅是 (${M.SIN5.max} − ${M.SIN5.min})/2 = ${M.SIN5.A},頻率是 1/${M.SIN5.P},而</p>
      <div class="eq">${tex(String.raw`y = ${M.SIN5.A}\sin\left(\tfrac{2\pi}{${M.SIN5.P}}x\right) + ${M.SIN5.D} = ${M.SIN5.A}\sin\tfrac{\pi x}{3} + ${M.SIN5.D}`)}</div>
      <p>跟著紅色切線看。在中線上方,圖形凹向下;在下方,凹向上。每次穿過中線時,它都會在<b>反曲點</b>改變凹向,而那裡也正是最陡的地方。</p>`,
    cam: cam('sinu', 19, { az: -6 }), lit: 'sTan', look: {}, scene: 'sinu',
    fig: "正弦型函數的中線、振幅與週期",
  },
  {
    kicker: '3.6', title: "正弦型函數的變換", sub: "四個數決定每一個波",
    body: `
      <p class="lede">每個正弦型函數都可以寫成 ${tex.inline(String.raw`f(x) = a\sin\big(b(x - h)\big) + d`)}(或把正弦換成餘弦的同樣形式)。每個數各司其職:</p>
      <ul class="rules">
        <li><b>|<i>a</i>|</b> 是振幅,即鉛直伸縮;<i>a</i> &lt; 0 時還會對中線反射圖形。</li>
        <li><b><i>b</i></b> 是水平壓縮:週期變成 ${tex.inline(String.raw`\tfrac{2\pi}{|b|}`)}。</li>
        <li><b><i>h</i></b> 是相位移:原本從 0 開始的循環,改從 <i>x</i> = <i>h</i> 開始。</li>
        <li><b><i>d</i></b> 是鉛直平移:中線是 <i>y</i> = <i>d</i>。</li>
      </ul>
      <p>CED 把同樣的東西寫成 ${tex.inline(String.raw`a\sin\big(b(\theta + c)\big) + d`)},其中 <i>c</i> = −<i>h</i>。圖形一次改一個數,把灰色的 ${tex.inline(String.raw`\sin x`)} 變成紅色曲線:</p>
      <div class="eq">${tex(String.raw`f(x) = ${M.EX6.a}\sin\Big(${M.EX6.b}\big(x - \tfrac{\pi}{4}\big)\Big) + ${M.EX6.d}`)}</div>
      <p>振幅 ${M.EX6.a},週期 2π/${M.EX6.b} = ${p(2 * PI / M.EX6.b)},向右相位移 ${p(M.EX6.c)},中線 <i>y</i> = ${M.EX6.d}。所以值域是 [${M.EX6.d - M.EX6.a}, ${M.EX6.d + M.EX6.a}],一個循環從 (${p(M.EX6.c)}, ${M.EX6.d}) 開始,第一個最大值在四分之一個週期之後,即 <i>x</i> = ${p(M.EX6.c + PI / M.EX6.b / 2)}:<i>f</i>(${p(M.EX6.c + PI / M.EX6.b / 2)}) = ${g(M.f6(M.EX6, M.EX6.c + PI / M.EX6.b / 2))}。</p>
      <p>要注意括號內的順序:${tex.inline(String.raw`\sin(2x - \tfrac{\pi}{2})`)} = ${tex.inline(String.raw`\sin\big(2(x - \tfrac{\pi}{4})\big)`)} 平移的是 π/4,不是 π/2。先把 <i>b</i> 提出來。</p>`,
    cam: cam('trans', 18, { az: 6 }), lit: 'tCurve', look: {}, scene: 'trans',
    fig: "sin x,經過伸長、壓縮、滑動與提升",
  },
  {
    kicker: '3.7', title: "正弦型函數的情境與資料建模", sub: "輪子,寫成函數",
    body: `
      <p class="lede">任何平滑重複的現象都可以用正弦型函數建模。讀出最大值、最小值、週期以及循環從哪裡開始,四個數就出來了。</p>
      <p><b>例題。</b>半徑 ${W.R} m 的摩天輪,圓心離地 ${W.C} m,每 ${W.P} 分鐘轉一圈。乘客在 <i>t</i> = 0 時於最低點上車。</p>
      <ul class="rules">
        <li>最低 ${W.C - W.R} m,最高 ${W.C + W.R} m:中線 ${W.C},振幅 ${W.R}。</li>
        <li>週期 ${W.P} min,所以 <i>b</i> = 2π/${W.P} = ${p(2 * PI / W.P)}。</li>
        <li>旅程從最小值開始,這是 −cos 的形狀,所以不需要相位移。</li>
      </ul>
      <div class="eq">${tex(String.raw`h(t) = ${W.C} - ${W.R}\cos\left(\tfrac{2\pi t}{${W.P}}\right)`)}</div>
      <p>經過 ${W.EX} 分鐘後,<i>h</i>(${W.EX}) = ${W.C} − ${W.R} cos(3π/4) ≈ ${f(M.h7(W.EX), 2)} m。乘客高於 ${W.LEVEL} m 的時間是 ${tex.inline(String.raw`\cos\left(\tfrac{2\pi t}{8}\right) < -\tfrac12`)},從 <i>t</i> = ${g(M.ABOVE7[0])} 到 ${g(M.ABOVE7[1])} min:每一圈有 ${g(M.ABOVE7[1] - M.ABOVE7[0])} 分鐘。</p>
      <p>從<b>資料</b>出發,則從表格讀出同樣的數:最高值與最低值之差的一半是振幅,兩者的平均是中線,兩個波峰之間的時間是週期。計算機的正弦迴歸會用最小平方法配適它們。</p>`,
    cam: cam('model', 22, { dx: 0, az: -5 }), lit: 'rider', look: {}, scene: 'model',
    fig: "乘客的高度對時間",
  },
  {
    kicker: '3.8', title: "正切函數", sub: "一個跑向無窮大的斜率",
    body: `
      <p class="lede">${tex.inline(String.raw`\tan\theta = \dfrac{\sin\theta}{\cos\theta}`)} 是終邊的斜率。把終邊延長,直到它與鉛直線 <i>x</i> = 1 相交:交點的高度就是 tan θ。</p>
      <p>當 θ 趨近 π/2 時,終邊豎起來,交點無限上升,圖形有一條<b>鉛直漸近線</b>。凡是 cos θ = 0 的地方,即 θ = π/2 + <i>k</i>π,正切都無定義。</p>
      <ul class="rules">
        <li>週期是 π,不是 2π:θ 與 θ + π 在過原點的同一條直線上,所以斜率相同。</li>
        <li>零點在 <i>k</i>π,即 sin θ = 0 的地方;值域為所有實數。</li>
        <li>在兩條漸近線之間的每個區間上遞增;和正弦一樣是奇函數。</li>
      </ul>
      <p><b>例題。</b>${tex.inline(String.raw`\tan\tfrac{\pi}{3} = \dfrac{\sqrt3/2}{1/2} = \sqrt3 \approx`)} ${f(Math.tan(M.TAN_EX), 3)}。</p>
      <p>正切的變換方式和正弦一樣:${tex.inline(String.raw`f(x) = a\tan\big(b(x - h)\big) + d`)} 的週期是 ${tex.inline(String.raw`\tfrac{\pi}{|b|}`)}。所以 ${tex.inline(String.raw`y = 2\tan(3x)`)} 的週期是 π/3,漸近線在 <i>x</i> = π/6 + <i>k</i>π/3。</p>`,
    cam: cam('tan', 21, { az: -6 }), lit: 'tanRay', look: {}, scene: 'tan',
    fig: "終邊與 x = 1 相交於 tan θ",
  },
  {
    kicker: '3.9', title: "反三角函數", sub: "從函數值回到角度",
    body: `
      <p class="lede">正弦無限多次取到 [−1, 1] 中的每個值,所以它本身沒有反函數。保留其中每個值只取一次的一段,那一段就可以反過來。</p>
      ${rows(['', "限制後的定義域", 'inverse', "它的定義域", "它的值域"], [['sin', "[−π/2, π/2]", 'arcsin', '[−1, 1]', "[−π/2, π/2]"], ['cos', "[0, π]", 'arccos', '[−1, 1]', "[0, π]"], ['tan', "(−π/2, π/2)", 'arctan', "所有實數", "(−π/2, π/2)"]])}
      <p>${tex.inline(String.raw`\arcsin x`)}(也寫作 ${tex.inline(String.raw`\sin^{-1}x`)})是 [−π/2, π/2] 中正弦為 <i>x</i> 的那個角。它的圖形是保留的那段正弦關於 <i>y</i> = <i>x</i> 的反射:圖中每個黑點 (θ, sin θ) 都有一個紅色的孿生點 (sin θ, θ)。</p>
      <p><b>例題。</b></p>
      <div class="eq">${tex(String.raw`\begin{gathered} \arcsin\tfrac12 = \tfrac{\pi}{6}, \quad \arccos\left(-\tfrac12\right) = \tfrac{2\pi}{3} \\ \arctan 1 = \tfrac{\pi}{4} \end{gathered}`)}</div>
      <p>反函數只還原它自己的值域:對 [−1, 1] 中的每個 <i>x</i> 都有 ${tex.inline(String.raw`\sin(\arcsin x) = x`)},但 ${tex.inline(String.raw`\arcsin\left(\sin\tfrac{5\pi}{6}\right) = \arcsin\tfrac12 = \tfrac{\pi}{6}`)},不是 5π/6。</p>`,
    cam: cam('inv', 13.5, { az: 6 }), lit: 'iPair', look: {}, scene: 'inv',
    fig: "arcsin 是正弦被反射的一段",
  },
  {
    kicker: '3.10', title: "三角方程式與不等式", sub: "所有滿足的角度",
    body: `
      <p class="lede">像 sin <i>x</i> = <i>k</i> 這樣的方程式,問的是曲線在哪裡穿過水平線 <i>y</i> = <i>k</i>。在一個週期內通常有兩個答案;在全體實數上則有無限多個。</p>
      <p><b>例題。</b>在 [0, 2π) 上解 ${tex.inline(String.raw`2\sin x - 1 = 0`)}。則 sin <i>x</i> = ${M.EQ.EX}。反函數給出一個答案 arcsin ${M.EQ.EX} = ${p(Math.asin(M.EQ.EX))};圓的對稱性給出另一個,π − π/6:</p>
      <div class="eq">${tex(String.raw`x = \tfrac{\pi}{6} \quad\text{or}\quad x = \tfrac{5\pi}{6}`)}</div>
      <p>在全體實數上,加上整數圈:對每個整數 <i>k</i>,${tex.inline(String.raw`x = \tfrac{\pi}{6} + 2\pi k`)} 或 ${tex.inline(String.raw`x = \tfrac{5\pi}{6} + 2\pi k`)}。</p>
      <p><b>不等式</b>問的是曲線在水平線上方或下方的地方。在兩個交點之間,正弦大於 ${M.EQ.EX},所以在 [0, 2π) 上</p>
      <div class="eq">${tex(String.raw`\sin x \ge \tfrac12 \iff \tfrac{\pi}{6} \le x \le \tfrac{5\pi}{6}`)}</div>
      <p>圖中水平線會移動;紅點是 sin <i>x</i> = <i>k</i> 的解,藍色長條是 sin <i>x</i> ≥ <i>k</i> 的解。</p>
      <p>對正弦而言是二次的方程式,和任何二次方程式一樣可以因式分解:${tex.inline(String.raw`2\sin^2 x - \sin x - 1 = (2\sin x + 1)(\sin x - 1) = 0`)},所以 sin <i>x</i> = 1(<i>x</i> = π/2)或 sin <i>x</i> = −1/2(<i>x</i> = 7π/6, 11π/6):在 [0, 2π) 內有三個解。</p>`,
    cam: cam('eqn', 17.5, { az: -6 }), lit: 'eLevel', look: {}, scene: 'eqn',
    fig: "sin x = k,以及 sin x ≥ k",
  },
  {
    kicker: '3.11', title: "正割、餘割與餘切函數", sub: "各取倒數",
    body: `
      <p class="lede">這三個函數的倒數使函數組完整:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sec\theta = \frac{1}{\cos\theta}, \quad \csc\theta = \frac{1}{\sin\theta} \\ \cot\theta = \frac{\cos\theta}{\sin\theta} = \frac{1}{\tan\theta} \end{gathered}`)}</div>
      <p>倒數在原函數為 0 的地方無定義,在原函數很小的地方很大。所以正割在 cos θ = 0 的每個地方都有鉛直漸近線,在 cos θ = ±1 的地方兩個圖形相切。因為 |cos θ| ≤ 1,所以 |sec θ| ≥ 1:正割永遠不會取到嚴格介於 −1 與 1 之間的值。</p>
      ${rows(['', "在以下位置無定義", 'range', 'period'], [['sec', "π/2 + <i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['csc', "<i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['cot', "<i>k</i>π", "所有實數", 'π']])}
      <p><b>例題。</b>${tex.inline(String.raw`\sec\tfrac{\pi}{3} = \dfrac{1}{1/2} = 2`)}、${tex.inline(String.raw`\csc\tfrac{\pi}{6} = 2`)}、${tex.inline(String.raw`\cot\tfrac{\pi}{4} = 1`)}。而 ${tex.inline(String.raw`\sec\theta = 2`)} 的解和 cos θ = 1/2 相同:θ = π/3 + 2π<i>k</i> 或 5π/3 + 2π<i>k</i>。</p>
      <p>餘割是平移 π/2 的正割,就像正弦是平移的餘弦。餘切在兩條漸近線之間的每個區間上遞減,與正切相反。</p>`,
    cam: cam('recip', 18.5, { az: 6 }), lit: 'rSec', look: {}, scene: 'recip',
    fig: "sec x = 1/cos x",
  },
  {
    kicker: '3.12', title: "三角函數的等價表示", sub: "恆等式:同一個函數,換個寫法",
    body: `
      <p class="lede"><b>恆等式</b>是對兩邊都有定義的每個輸入皆成立的等式。第一個直接來自單位圓:點 (cos θ, sin θ) 與原點的距離為 1。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sin^2\theta + \cos^2\theta = 1 \\ 1 + \tan^2\theta = \sec^2\theta, \quad 1 + \cot^2\theta = \csc^2\theta \end{gathered}`)}</div>
      <p>(把第一式除以 cos² θ 或 sin² θ,可得另外兩個。)圖中紅色的 sin² <i>x</i> 與藍色的 cos² <i>x</i> 互換位置,但疊起來的長條永遠到達 1。</p>
      <p><b>和角恆等式</b>,以及由它們推出的<b>倍角</b>恆等式:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \sin(\alpha + \beta) &= \sin\alpha\cos\beta + \cos\alpha\sin\beta \\ \cos(\alpha + \beta) &= \cos\alpha\cos\beta - \sin\alpha\sin\beta \\ \sin 2\theta &= 2\sin\theta\cos\theta \\ \cos 2\theta &= \cos^2\theta - \sin^2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1 \end{aligned}`)}</div>
      <p><b>例題。</b>sin θ = 3/5,且 θ 在第二象限。則 cos² θ = 1 − 9/25 = 16/25,而餘弦在那裡是負的,所以 cos θ = ${g(M.ID.c)} = −4/5。於是 sin 2θ = 2(3/5)(−4/5) = −24/25 = ${g(M.ID.s2)},cos 2θ = 1 − 2(9/25) = 7/25 = ${g(M.ID.c2)}。</p>
      <p>而 sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4 ≈ ${f(M.SIN75, 4)}。恆等式也能把方程式改寫成可解的形式:${tex.inline(String.raw`\cos 2x = \sin x`)} 變成 ${tex.inline(String.raw`1 - 2\sin^2 x = \sin x`)},是 sin <i>x</i> 的二次方程式。</p>`,
    cam: cam('ident', 17, { az: -6 }), lit: 'idSlice', look: {}, scene: 'ident',
    fig: "sin² x + cos² x = 1",
  },
  {
    kicker: '3.13', title: "三角學與極座標", sub: "一個距離與一個角度",
    body: `
      <p class="lede">一個點可以用它與原點(<b>極點</b>)的距離,以及它的射線的角度來命名:<b>極座標</b> (<i>r</i>, θ)。3.2 的三角學可以在兩種座標系統之間轉換。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta, \quad y = r\sin\theta \\ r^2 = x^2 + y^2, \quad \tan\theta = \frac{y}{x} \end{gathered}`)}</div>
      <p><b>極座標轉直角座標。</b>(3, ${p(M.POL.EX)}) 是 (3 cos ${p(M.POL.EX)}, 3 sin ${p(M.POL.EX)}) = (−3/2, 3√3/2) ≈ (${f(M.toXY(M.POL.R, M.POL.EX)[0])}, ${f(M.toXY(M.POL.R, M.POL.EX)[1], 3)})。</p>
      <p><b>直角座標轉極座標。</b>(${M.RECT13[0]}, ${M.RECT13[1]}):<i>r</i> = √(4 + 4) = 2√2 ≈ ${f(M.toPolar(...M.RECT13)[0], 3)};tan θ = −1,而這個點在第二象限,所以 θ = ${p(M.toPolar(...M.RECT13)[1])},不是 −π/4。一定要檢查象限。</p>
      <p>一個點有許多名稱:(<i>r</i>, θ + 2π<i>k</i>) 是同一個點,(−<i>r</i>, θ + π) 也是。<b>負的 <i>r</i></b> 表示向後退,退到與 θ 相反的射線上:圖中藍點 (${M.POL.NEG}, θ) 永遠與紅點隔著極點相對。</p>
      <p><b>複數。</b><i>a</i> + <i>bi</i> 是複數平面上的點 (<i>a</i>, <i>b</i>),所以它也有極式,${tex.inline(String.raw`r(\cos\theta + i\sin\theta)`)}。例如 ${tex.inline(String.raw`1 + i\sqrt3 = 2\left(\cos\tfrac{\pi}{3} + i\sin\tfrac{\pi}{3}\right)`)}:<i>r</i> = √(1 + 3) = 2,θ = arctan √3 = π/3。</p>`,
    cam: cam('coord', 14.5, { az: 6 }), lit: 'cPt', look: {}, scene: 'coord',
    fig: "點 (3, θ) 與 (−2, θ)",
  },
  {
    kicker: '3.14', title: "極座標函數的圖形", sub: "r 是 θ 的函數",
    body: `
      <p class="lede">極座標函數 <i>r</i> = <i>f</i>(θ) 對每個角給出一個距離。可以讓 θ 掃過,並沿著每條射線向外走 <i>r</i> 來作圖,也可以從旁邊 <i>r</i> 對 θ 的一般圖形讀出。</p>
      <p><b>例題。</b>${tex.inline(String.raw`r = 3\sin 2\theta`)}:</p>
      ${rows(['θ', ...M.ROSE_TH.map(p)], [["<i>r</i>", ...M.ROSE_TH.map(th => g(M.rRose(th)))]])}
      <p>從 θ = 0 到 π/2,<i>r</i> 從 0 增加到 3(在 θ = π/4),再縮回來:一片花瓣,在第一象限。從 π/2 到 π,<i>r</i> 是負的,所以每個點落在相反的射線上:第二片花瓣在第四象限,不在第二象限。從 0 到 2π,共有四片花瓣。</p>
      <p>要認識的幾個類型:</p>
      <ul class="rules">
        <li><b>圓</b>:<i>r</i> = <i>a</i>(圓心在極點),<i>r</i> = <i>a</i> cos θ 或 <i>a</i> sin θ(通過極點)。</li>
        <li><b>玫瑰線</b>:<i>r</i> = <i>a</i> sin <i>n</i>θ 或 <i>a</i> cos <i>n</i>θ,花瓣長度 |<i>a</i>|:<i>n</i> 為奇數時有 <i>n</i> 片花瓣,<i>n</i> 為偶數時有 2<i>n</i> 片。</li>
        <li><b>蝸線</b>:<i>r</i> = <i>a</i> + <i>b</i> cos θ:|<i>a</i>| &gt; |<i>b</i>| 時是帶凹陷或橢圓形,|<i>a</i>| = |<i>b</i>| 時是心臟線,|<i>a</i>| &lt; |<i>b</i>| 時有內圈(3.15)。</li>
      </ul>`,
    cam: cam('rose', 22, { dy: 0.1, az: -5 }), lit: 'roseTrace', look: {}, scene: 'rose',
    fig: "玫瑰線 r = 3 sin 2θ",
  },
  {
    kicker: '3.15', title: "極座標函數的變化率", sub: "朝向極點,或遠離極點",
    body: `
      <p class="lede">對 <i>r</i> = <i>f</i>(θ) 而言,<i>r</i> 的正負號以及它變化的方向,可以判斷點是朝向極點還是遠離極點。</p>
      <ul class="rules">
        <li><i>r</i> 為正且遞增,或為負且遞減:與極點的距離 |<i>r</i>| 在<b>增加</b>。</li>
        <li><i>r</i> 為正且遞減,或為負且遞增:距離在<b>減少</b>。</li>
      </ul>
      <p>圖中的紅色箭頭顯示了這一點:距離增加時向外指,縮小時向內指。<i>r</i> 有相對極大值(正)或極小值(負)的地方,點位於相對最遠的距離。</p>
      <p><i>r</i> 在 [<i>a</i>, <i>b</i>] 上的<b>平均變化率</b>,是 <i>r</i>–θ 圖上割線的斜率,單位是每弧度 <i>r</i> 的變化。在 ${tex.inline(String.raw`r = 1 + 2\cos\theta`)} 上:</p>
      <div class="eq">${tex(String.raw`\frac{r(\pi/2) - r(0)}{\pi/2 - 0} = \frac{${M.rLim(M.PR_IV[1]).toFixed(0)} - ${M.rLim(M.PR_IV[0])}}{\pi/2} = -\frac{4}{\pi}`)}</div>
      <p>也就是每弧度約 ${f(M.avgRate(M.rLim, ...M.PR_IV), 3)}。在 [0, π/2] 上,<i>r</i> 為正且遞減:點朝向極點移動。在 [2π/3, π] 上,<i>r</i> 從 0 降到 −1,平均變化率是 −3/π ≈ ${f(M.avgRate(M.rLim, ...M.PR_IV2), 3)}:為負且遞減,所以點<i>遠離</i>極點,描出內圈。</p>
      <p>平均變化率也能估計函數值:在 θ = 0 附近,<i>r</i> 在那個區間上每弧度約改變 −4/π,所以 <i>r</i>(π/4) ≈ 3 − (4/π)(π/4) = 2。(真正的值是 1 + √2 ≈ ${f(M.rLim(PI / 4), 3)};變化率並不是常數。)</p>`,
    cam: cam('prate', 22, { dy: 0.25, az: 5 }), lit: 'lPt', look: {}, scene: 'prate',
    fig: "r = 1 + 2 cos θ:朝向極點,或遠離極點",
  },
];

const ang = th => `${f(th)} rad`;
export const PLATES = {
  // opener
  oCircle: { text: "單位圓:圓上每一點與原點的距離都是 1,所以 x² + y² = 1。它的圓周是 2π,所以以弧度表示的角就是它所截出的弧長。", facts: () => [['radius', '1'], ['circumference', '2π']] },
  oPoint: { text: "單位圓上角 θ 處的點是 (cos θ, sin θ)。紅色的直角邊是它的高度 sin θ。", facts: s => [['θ', ang(s.open)], ["cos θ", f(Math.cos(s.open), 3)], ["sin θ", f(Math.sin(s.open), 3)]] },
  oSine: { text: "正弦函數:輸入角度,輸出高度。點轉完一整圈 2π,就是圖形的一個循環。", facts: () => [['period', '2π'], ['range', '[−1, 1]']] },
  oCarry: { text: "灰線把點的高度帶到旁邊:圖上的紅點位於 (θ, sin θ)。", facts: s => [['θ', ang(s.open)], ["sin θ", f(Math.sin(s.open), 3)]] },
  // 3.1
  perCurve: { text: "g(x) = 2 sin(πx/2) + sin(πx):不是單純的正弦波,但有週期。每 4 個單位就剛好重複一次。", facts: () => [['period', `${M.PER.P}`], ['maximum', g(M.G1MAX)], ['minimum', g(-M.G1MAX)]] },
  perCycle: { text: "一個循環:長度為 4 的任何區間上的圖形。兩個紅點相距 4,所以高度永遠相同。", facts: s => [['x', f(s.per)], ['g(x)', f(M.g1(s.per), 3)], ['g(x + 4)', f(M.g1(s.per + M.PER.P), 3)]] },
  perSpan: { text: "週期是使 g(x + k) = g(x) 對所有 x 成立的最小 k。這裡 k = 4:把圖形平移 4,它就和自己重合。", facts: () => [['period', `${M.PER.P}`], ["一個週期上的平均變化率", '0']] },
  // 3.2
  radCircles: { text: "同一圓心、半徑為 1 與 2.5 的兩個圓。同一個角在它們上面截出長度不同的弧,與半徑成比例。", facts: () => [['radii', `1 與 ${R2}`]] },
  radRay: { text: "角的終邊。它與半徑為 r 的圓相交處,點 (x, y) 給出 sin θ = y/r、cos θ = x/r 與 tan θ = y/x。", facts: s => [['θ', ang(s.rad)], ["(x, y)", `(${f(R2 * Math.cos(s.rad))}, ${f(R2 * Math.sin(s.rad))})`]] },
  radArc: { text: "角所截出的弧。在單位圓上(藍色),弧長是 θ;在半徑 2.5 的圓上(紅色),弧長是 2.5θ。弧度以半徑為單位來量角:θ = s/r。", facts: s => [['θ', ang(s.rad)], ["以度表示", `${f(M.deg(s.rad), 1)}°`], ["紅色弧", f(M.arc(R2, s.rad))]] },
  radTri: { text: "點下方的直角三角形:兩股 |x| 與 |y|,斜邊 r。對每個半徑都相似,所以比值只取決於 θ。", facts: s => [["y/r = sin θ", f(Math.sin(s.rad), 3)], ["x/r = cos θ", f(Math.cos(s.rad), 3)]] },
  // 3.3
  valCircle: { text: "單位圓。圓上角 θ 處的點是 (cos θ, sin θ),所以兩個值都落在 [−1, 1] 內。", facts: () => [['equation', "x² + y² = 1"]] },
  valSpecial: { text: "十六個特殊角:π/6 與 π/4 的倍數。它們的坐標由 1/2、√2/2 與 √3/2 構成,正負號由象限決定。", facts: () => [['count', `${M.SPECIAL.length}`], ["在第一象限", "π/6, π/4, π/3"]] },
  valPt: { text: "角 θ 處的點。它的參考角,即它的射線與 x 軸所成的銳角,決定了坐標的大小。", facts: s => [['θ', ang(s.val)], ["參考角", ang(M.refAngle(s.val))]] },
  valLegs: { text: "cos θ 是點的 x(藍色),sin θ 是點的 y(紅色)。當那一股指向左方或下方時,各為負。", facts: s => [["cos θ", f(Math.cos(s.val), 3)], ["sin θ", f(Math.sin(s.val), 3)]] },
  // 3.4
  gSin: { text: "y = sin x:零點在 kπ,最大值 1 在 π/2 + 2kπ,最小值 −1 在 3π/2 + 2kπ。奇函數:對原點對稱。", facts: () => [['period', '2π'], ['sin(π/2)', '1']] },
  gCos: { text: "y = cos x:向左平移 π/2 的正弦曲線。最大值 1 在 2kπ,零點在 π/2 + kπ。偶函數:對 y 軸對稱。", facts: () => [['period', '2π'], ["cos 0", '1']] },
  gSlice: { text: "在一個輸入處的鉛直切片:紅點是 sin x,藍點是 cos x。它們的平方和永遠是 1。", facts: s => [['x', f(s.graph)], ["sin x", f(Math.sin(s.graph), 3)], ["cos x", f(Math.cos(s.graph), 3)]] },
  // 3.5
  sCurve: { text: "y = 3 sin(πx/3) + 4,一個正弦型函數,最大值 7,最小值 1,週期 6。", facts: () => [['max', `${M.SIN5.max}`], ['min', `${M.SIN5.min}`], ['frequency', `1/${M.SIN5.P}`]] },
  sMid: { text: "中線 y = 4,位於 7 與 1 的正中間。圖形每半個週期穿過它一次,穿過的地方是反曲點,也是最陡的地方。", facts: () => [['midline', `y = ${M.SIN5.D}`], ["反曲點", "x = 0, 3, 6, 9, 12"]] },
  sSpans: { text: "振幅是從中線到最大值的距離 3;週期是一個循環的長度 6。", facts: () => [['amplitude', `${M.SIN5.A}`], ['period', `${M.SIN5.P}`]] },
  sTan: { text: "切線沿著曲線移動。在中線上方,它位於曲線上方(凹向下);在下方,它位於曲線下方(凹向上)。", facts: s => [['x', f(s.sinu)], ['y', f(M.s5(s.sinu), 3)], ['concave', M.s5(s.sinu) > M.SIN5.D + 1e-9 ? 'down' : M.s5(s.sinu) < M.SIN5.D - 1e-9 ? 'up' : 'neither']] },
  // 3.6
  tGhost: { text: "y = sin x,母函數:振幅 1,週期 2π,中線 y = 0,循環從 0 開始。", facts: () => [["a, b, h, d", '1, 1, 0, 0']] },
  tCurve: { text: "變換後的正弦型函數。a 決定振幅,b 決定週期 2π/b,h 決定循環從哪裡開始,d 決定中線。", facts: s => { const q = M.trans6(s.trans); return [['a', f(q.a)], ['b', f(q.b)], ['h', f(q.c)], ['d', f(q.d)], ['period', f(2 * PI / q.b)]]; } },
  tMid: { text: "中線 y = d,以及循環開始的點 (h, d):在中線上,向上走(a > 0 時)。", facts: s => { const q = M.trans6(s.trans); return [["(h, d)", `(${f(q.c)}, ${f(q.d)})`]]; } },
  // 3.7
  wheel: { text: "半徑 20 m 的輪子,圓心離地 22 m,每 8 分鐘轉一圈。乘客的高度是時間的正弦型函數。", facts: () => [['radius', `${W.R} m`], ['centre', `${W.C} m`], ['period', `${W.P} min`]] },
  rider: { text: "乘客在最低點上車。紅色長條是高度 h(t),被帶到圖上。", facts: s => [['t', `${f(s.model)} min`], ['h', `${f(M.h7(s.model), 1)} m`]] },
  hCurve: { text: "h(t) = 22 − 20 cos(2πt/8):中線 22,振幅 20,週期 8。用負的餘弦,因為旅程從最小值開始。", facts: () => [['h(0)', `${W.C - W.R} m`], ['h(4)', `${W.C + W.R} m`], [`h(${W.EX})`, `${f(M.h7(W.EX), 2)} m`]] },
  hKey: { text: "決定模型的點:一個最小值和一個最大值給出中線與振幅,兩個最小值給出週期。", facts: () => [['midline', `${W.C} m`], ['amplitude', `${W.R} m`], ['period', `${W.P} min`]] },
  // 3.8
  tanCircle: { text: "單位圓,以及在 (1, 0) 與它相切的鉛直線 x = 1:這條線就是正切名稱的由來。", facts: () => [['line', "x = 1"]] },
  tanRay: { text: "終邊延長,直到與 x = 1 相交。它的斜率,以及它與該線相交處的高度,是 tan θ = sin θ / cos θ。", facts: s => [['θ', ang(s.tan)], ["tan θ", f(Math.tan(s.tan), 3)]] },
  tanCurve: { text: "y = tan x:週期 π,零點在 kπ,在每一支上遞增,每一支上每個實數值恰好取一次。", facts: () => [['period', 'π'], ['tan(π/3)', f(Math.tan(M.TAN_EX), 3)]] },
  tanAsym: { text: "鉛直漸近線在 cos x = 0 處:x = ±π/2, ±3π/2, …。在那裡終邊是鉛直的,永遠不會與 x = 1 相交。", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  // 3.9
  iSin: { text: "限制在 [−π/2, π/2] 的正弦(黑色)對 [−1, 1] 中的每個值恰好取一次,所以有反函數。其餘部分(灰色)被省略。", facts: () => [['domain', "[−π/2, π/2]"], ['range', '[−1, 1]']] },
  iArc: { text: "y = arcsin x:[−π/2, π/2] 中正弦為 x 的那個角。保留的那段正弦,關於 y = x 反射。", facts: () => [['arcsin(1/2)', p(Math.asin(M.INV_EX))], ['arcsin(1)', 'π/2']] },
  iMirror: { text: "直線 y = x。把每個點的坐標對調,就是把它關於這條線反射:這就是求反函數對圖形所做的事。", facts: () => [['line', "y = x"]] },
  iPair: { text: "正弦上的點 (θ, sin θ),以及它在 arcsin 上的孿生點 (sin θ, θ),關於 y = x 互為鏡像。", facts: s => [['θ', f(s.inv, 3)], ["sin θ", f(Math.sin(s.inv), 3)], ['arcsin(sin θ)', f(Math.asin(Math.sin(s.inv)), 3)]] },
  // 3.10
  eCurve: { text: "正弦的一個週期 [0, 2π]。介於 −1 與 1 之間的水平線,在這個週期內與它相交兩次。", facts: () => [['period', '2π']] },
  eLevel: { text: "水平線 y = k,以及 sin x = k 的解:arcsin k 與 π − arcsin k,調整到 [0, 2π) 內。", facts: s => { const [a, b] = M.solve10(s.eqn); return [['k', f(s.eqn, 3)], ['solutions', `${f(a, 3)}, ${f(b, 3)}`]]; } },
  eSet: { text: "sin x ≥ k 的解:曲線在水平線上或上方的輸入,在 x 軸上以藍色區間表示。", facts: s => [['k', f(s.eqn, 3)], ['intervals', M.above10(s.eqn).map(([a, b]) => `[${f(a)}, ${f(b)}]`).join(' ∪ ')]] },
  // 3.11
  rCos: { text: "y = cos x,介於 −1 與 1 之間。它的零點變成正割的漸近線;它的波峰與波谷,是兩者相切的地方。", facts: () => [['range', '[−1, 1]']] },
  rSec: { text: "y = sec x = 1/cos x。cos x 很小的地方,sec x 很大;它永遠不會嚴格介於 −1 與 1 之間。", facts: () => [['sec(π/3)', g(M.sec(M.REC_EX))], ['range', "|y| ≥ 1"]] },
  rAsym: { text: "鉛直漸近線在 x = π/2 + kπ,那裡 cos x = 0,1/cos x 無定義。", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  rPair: { text: "在一個輸入處,cos x(藍色)與它的倒數 sec x(紅色)。它們的乘積永遠是 1。", facts: s => [['x', f(s.recip)], ["cos x", f(Math.cos(s.recip), 3)], ["sec x", f(M.sec(s.recip), 3)]] },
  // 3.12
  idSin2: { text: "y = sin² x:永遠介於 0 與 1 之間,週期 π。它的波峰在 π/2 + kπ。", facts: s => [["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  idCos2: { text: "y = cos² x:平移 π/2 的 sin² x。其中一個是 1 時,另一個是 0。", facts: s => [["cos² x", f(Math.cos(s.ident) ** 2, 3)]] },
  idOne: { text: "y = 1:在每個 x 處的和 sin² x + cos² x。這其實就是單位圓 x² + y² = 1 換了個樣子。", facts: () => [['sum', '1']] },
  idSlice: { text: "cos² x(藍色),上面疊著 sin² x(紅色):長條永遠恰好到達 1。", facts: s => [['x', f(s.ident)], ["cos² x", f(Math.cos(s.ident) ** 2, 3)], ["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  // 3.13
  cPt: { text: "點 (3, θ):沿著角 θ 的射線向外 3。以直角座標表示,是 (3 cos θ, 3 sin θ)。", facts: s => { const [x, y] = M.toXY(M.POL.R, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cNeg: { text: "點 (−2, θ):負的 r 向後退,退到與 θ 相反的射線上。它和 (2, θ + π) 是同一個點。", facts: s => { const [x, y] = M.toXY(M.POL.NEG, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cAngle: { text: "角 θ,從極軸(正 x 軸)起逆時針量起。加上 2π 仍是同一條射線。", facts: s => [['θ', ang(s.coord)], ["以度表示", `${f(M.deg(s.coord), 1)}°`]] },
  // 3.14
  roseCurve: { text: "r = 3 sin 2θ:長度為 3 的四瓣玫瑰線,θ 從 0 走到 2π 時描出一次。", facts: () => [['petals', '4'], ["最長的 r", `θ = π/4 時 ${M.ROSE.A}`]] },
  roseTrace: { text: "角 θ 處的點,以及它剛描出的一段。當 r 為負時,它位於與 θ 相反的射線上(灰色)。", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  roseGraph: { text: "r 對 θ 在一般坐標軸上的圖形:週期為 π 的正弦波。軸上方的每個拱形是它自己射線上的一片花瓣;軸下方的每個凹陷是另一側的一片花瓣。", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  // 3.15
  lCurve: { text: "r = 1 + 2 cos θ,一條蝸線。θ = 0 時 r = 3;θ = 2π/3 與 4π/3 時 r = 0;兩者之間 r 為負,描出內圈。", facts: () => [['r(0)', `${M.rLim(0)}`], ['r(π)', `${M.rLim(PI)}`]] },
  lPt: { text: "點,以及它與極點的距離 |r|。|r| 增大時紅色箭頭向外指,縮小時向內指。", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)], ['distance', M.away(s.prate) > 0 ? 'increasing' : 'decreasing']] },
  lGraph: { text: "r = 1 + 2 cos θ 對 θ。在軸上方且遞增,或在軸下方且遞減的地方,點遠離極點。", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)]] },
  lChord: { text: "θ = 0 到 π/2 的割線:r 從 3 變成 1,所以平均變化率是 −2/(π/2) = −4/π 每弧度。", facts: () => [["平均變化率", f(M.avgRate(M.rLim, ...M.PR_IV), 3)]] },
};
