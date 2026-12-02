// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const vec = v => `⟨${g(v[0])}, ${g(v[1])}⟩`;
const mt = A => String.raw`\begin{bmatrix} ${n(A[0][0])} & ${n(A[0][1])} \\ ${n(A[1][0])} & ${n(A[1][1])} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${n(v[0])} \\ ${n(v[1])} \end{bmatrix}`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

// worked numbers
const DXR = M.avg(M.mx, M.R_A, M.R_B), DYR = M.avg(M.my, M.R_A, M.R_B);
const DXR2 = M.avg(M.mx, M.R_A2, M.R_B2), DYR2 = M.avg(M.my, M.R_A2, M.R_B2);
const SEGD = [M.SEG.B[0] - M.SEG.A[0], M.SEG.B[1] - M.SEG.A[1]];
const UV = M.VW, UMV = [M.VU[0] - M.VV[0], M.VU[1] - M.VV[1]], PQ = [M.P_TO[0] - M.P_FROM[0], M.P_TO[1] - M.P_FROM[1]];
const PA = M.vp(M.V_A), PB = M.vp(M.V_B), DP = [PB[0] - PA[0], PB[1] - PA[1]], AVV = M.scale(1 / (M.V_B - M.V_A), DP);
const DA = M.det(M.MA), ADJ = [[M.MA[1][1], -M.MA[0][1]], [-M.MA[1][0], M.MA[0][0]]];
const S1 = M.stateN(1), S2 = M.stateN(2), S3 = M.stateN(3);

export const PAGES = [
  {
    kicker: "第 4 章", title: "參數、向量與矩陣", sub: "運動、方向與變換",
    body: `
      <p class="lede">到目前為止,每個函數都是一個輸入對應一個輸出。本章描述會動的東西,以及被搬動的東西:沿著路徑行進的點、有長度也有方向的箭頭、能把整個平面轉動或拉伸的一組數字。</p>
      <p>第 4 單元是 AP Precalculus 課程的一部分,但不在 AP 考試的範圍內。</p>
      <p>圖中的點沿著一個八字形行進。它的位置是時間的一對函數 ${tex.inline(String.raw`x = 3\sin t`)} 與 ${tex.inline(String.raw`y = 2\sin 2t`)},藍色箭頭顯示它在每個時刻朝哪個方向前進。<i>y</i> 對 <i>x</i> 的圖形永遠畫不出這條曲線:它在原點與自己相交。</p>
      <p>本章靠三個工具:<b>參數式函數</b>(一個點的坐標,各是參數 <i>t</i> 的函數)、<b>向量</b>(有大小和方向的量)與<b>矩陣</b>(作用在向量上的數字陣列)。沿途還會看到不必解出 <i>x</i> 或 <i>y</i> 就能由 x 與 y 的方程式畫出的曲線:圓、橢圓、拋物線與雙曲線。</p>`,
    cam: cam('open', 14.5, { az: -10, el: 6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "一條路徑,以及它前進的方向",
  },
  {
    kicker: '4.1', title: "參數式函數", sub: "每個 t 值對應一個點",
    body: `
      <p class="lede"><b>參數式函數</b>用第三個變數,也就是參數 <i>t</i>,給出一個點的兩個坐標:${tex.inline(String.raw`f(t) = (x(t), y(t))`)}。當 <i>t</i> 走過一個區間時,點就沿某個方向描出一條曲線。</p>
      <p>取 ${tex.inline(String.raw`x(t) = t^2 - 1`)} 與 ${tex.inline(String.raw`y(t) = 2t`)},其中 ${tex.inline(String.raw`${M.PT0} \le t \le ${M.PT1}`)}。用值的表格給出各點;按 <i>t</i> 的順序連起來,就得到曲線:</p>
      ${rows(["<i>t</i>", ...M.P_T.map(t => g(t))], [["<i>x</i>(<i>t</i>)", ...M.P_T.map(t => g(M.px(t)))], ["<i>y</i>(<i>t</i>)", ...M.P_T.map(t => g(M.py(t)))]])}
      <p>點從 (${g(M.px(M.PT0))}, ${g(M.py(M.PT0))}) 出發,向左上移到 <i>t</i> = 0 時的 (${g(M.px(0))}, 0),再向右上移到 (${g(M.px(M.PT1))}, ${g(M.py(M.PT1))})。曲線上的圓錐記錄了這個方向,這是曲線本身無法顯示的。</p>
      <p>這條曲線不是 <i>x</i> 的函數的圖形:在 <i>x</i> = ${g(M.px(2))} 有兩個點,${g(M.py(-2))} 與 ${g(M.py(2))}。參數式曲線可以這樣。<b>消去參數</b>可以得到 <i>x</i> 與 <i>y</i> 的方程式:由 ${tex.inline(String.raw`t = y/2`)},</p>
      <div class="eq">${tex(String.raw`x = \left(\frac{y}{2}\right)^2 - 1 = \frac{y^2}{4} - 1`)}</div>
      <p>這個方程式保留了各點,卻失去了時間資訊:它不再告訴我們點在 <i>t</i> = 1 時在哪裡,或朝哪個方向走。</p>`,
    cam: cam('param', 14, { az: -8 }), lit: 'pPoint', look: {}, scene: 'param',
    fig: "x = t² − 1, y = 2t",
  },
  {
    kicker: '4.2', title: "用參數式函數描述平面上的運動", sub: "x(t) 決定左右,y(t) 決定上下",
    body: `
      <p class="lede">當 <i>t</i> 是時間時,參數式函數就是質點在平面上的運動。每個坐標都可以單獨來看:<i>x</i>(<i>t</i>) 是左右位置,<i>y</i>(<i>t</i>) 是上下位置。</p>
      <p>這裡的質點有 ${tex.inline(String.raw`x(t) = t^2 - 4t + 5`)} 與 ${tex.inline(String.raw`y(t) = t^3 - 6t^2 + 9t`)},其中 ${tex.inline(String.raw`${M.MT0} \le t \le ${M.MT1}`)}:</p>
      ${rows(["<i>t</i>", ...M.M_T.map(String)], [["<i>x</i>(<i>t</i>)", ...M.M_T.map(t => g(M.mx(t)))], ["<i>y</i>(<i>t</i>)", ...M.M_T.map(t => g(M.my(t)))]])}
      <p>路徑下方的兩張圖把運動拆開來看:</p>
      <ul>
        <li><i>x</i>(<i>t</i>) 在 ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_X} 遞減,在 ${M.TURN_X} &lt; <i>t</i> &lt; ${M.MT1} 遞增:質點先往<b>左</b>,再往<b>右</b>。它最左邊的點是 (${g(M.mx(M.TURN_X))}, ${g(M.my(M.TURN_X))}),在 <i>x</i>(<i>t</i>) 的最小值處。</li>
        <li><i>y</i>(<i>t</i>) 在 ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_Y[0]} 遞增,在 ${M.TURN_Y[0]} &lt; <i>t</i> &lt; ${M.TURN_Y[1]} 遞減,在 ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1} 又遞增:<b>上</b>、<b>下</b>、<b>上</b>。它的最大高度 ${g(M.my(1))} 出現兩次,在 <i>t</i> = 1 與 <i>t</i> = 4。</li>
      </ul>
      <p>合起來看:在 ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1} 時,兩個坐標都遞增,所以質點往右上移動。在 1 &lt; <i>t</i> &lt; 2 時它往左下移動。一個坐標轉向並不表示停下來:在 <i>t</i> = ${M.TURN_X} 時,質點的左右方向反轉,但仍在向下移動。</p>`,
    cam: cam('motion', 23, { az: -6, dy: 0.3 }), lit: 'mPoint', look: {}, scene: 'motion',
    fig: "一個質點,以及它的兩個坐標",
  },
  {
    kicker: '4.3', title: "參數式函數與變化率", sub: "Δx/Δt、Δy/Δt,以及它們的比",
    body: `
      <p class="lede">在一段時間內,每個坐標都有自己的<b>平均變化率</b>。它們的比就是 <i>y</i> 對 <i>x</i> 的平均變化率:兩個位置之間弦的斜率。</p>
      <div class="eq">${tex(String.raw`\frac{\Delta y}{\Delta x} = \frac{\Delta y / \Delta t}{\Delta x / \Delta t} = \frac{y(b) - y(a)}{x(b) - x(a)}`)}</div>
      <p>對 4.2 的質點,在 ${tex.inline(String.raw`${M.R_A} \le t \le ${M.R_B}`)} 上:它從 (${g(M.mx(M.R_A))}, ${g(M.my(M.R_A))}) 移到 (${g(M.mx(M.R_B))}, ${g(M.my(M.R_B))}),所以</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \frac{\Delta x}{\Delta t} = \frac{${n(M.mx(M.R_B))} - ${n(M.mx(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DXR)} \\ \frac{\Delta y}{\Delta t} = \frac{${n(M.my(M.R_B))} - ${n(M.my(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DYR)} \\ \frac{\Delta y}{\Delta x} = \frac{${n(DYR)}}{${n(DXR)}} = ${n(DYR / DXR)} \end{gathered}`)}</div>
      <p>平均而言,質點每秒向右移動 ${g(DXR)} 單位、向上移動 ${g(DYR)} 單位,也就是每向右 1 單位就向上 ${g(DYR / DXR)} 單位。在 ${tex.inline(String.raw`${M.R_A2} \le t \le ${M.R_B2}`)} 上,變化率是 ${g(DXR2)} 與 ${g(DYR2)}:往左上,弦的斜率是 ${tex.inline(String.raw`-\tfrac{4}{3}`)}。</p>
      <p>正負號給出方向:Δ<i>x</i>/Δ<i>t</i> 為正表示向右,Δ<i>y</i>/Δ<i>t</i> 為正表示向上。當 Δ<i>x</i> = 0 時,比值無定義,弦是鉛直的,如在 [1, 3] 上,<i>x</i> 的起點與終點都是 ${g(M.mx(1))}。</p>
      <p>圖形讓一秒長的區間 [<i>t</i>, <i>t</i> + 1] 沿著路徑滑動。區間越短,它的弦就越接近質點在那一瞬間前進的方向。</p>`,
    cam: cam('rates', 14.5, { az: 8 }), lit: 'rChord', look: {}, scene: 'rates',
    fig: "每一秒區間上的弦",
  },
  {
    kicker: '4.4', title: "以參數式定義的圓與直線", sub: "繞圈,以及直線前進",
    body: `
      <p class="lede">在以 (<i>h</i>, <i>k</i>) 為圓心、半徑為 <i>r</i> 的圓上,角 <i>t</i> 處的點是 ${tex.inline(String.raw`(h + r\cos t,\ k + r\sin t)`)}。當 <i>t</i> 從 0 走到 2π 時,它從最右邊的點出發,<b>逆時針</b>繞一圈。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.CIRC.h} + ${M.CIRC.r}\cos t \\ y(t) = ${M.CIRC.k} + ${M.CIRC.r}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>這是圓 ${tex.inline(String.raw`(x - ${M.CIRC.h})^2 + (y - ${M.CIRC.k})^2 = ${M.CIRC.r ** 2}`)},因為 ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}。把正弦項的正負號改變,${tex.inline(String.raw`y(t) = ${M.CIRC.k} - ${M.CIRC.r}\sin t`)},描出的是同一個圓,但是<b>順時針</b>;讓 <i>t</i> 走過 [0, π] 就只畫出一半。</p>
      <p>從 (<i>x</i>₁, <i>y</i>₁) 到 (<i>x</i>₂, <i>y</i>₂) 的<b>線段</b>,當 <i>t</i> 從 0 走到 1 時以穩定的速度描出:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = x_1 + (x_2 - x_1)\,t \\ y(t) = y_1 + (y_2 - y_1)\,t \end{gathered}`)}</div>
      <p>從 <i>A</i>(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])}) 到 <i>B</i>(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])}):${tex.inline(String.raw`x(t) = ${n(M.SEG.A[0])} + ${SEGD[0]}t`)},${tex.inline(String.raw`y(t) = ${n(M.SEG.A[1])} + ${SEGD[1]}t`)}。在 <i>t</i> = ½ 時,點是中點 (${g(M.sx(0.5))}, ${g(M.sy(0.5))})。若改在時間區間 [<i>t</i>₁, <i>t</i>₂] 上,就把 <i>t</i> 換成 ${tex.inline(String.raw`\frac{t - t_1}{t_2 - t_1}`)}。</p>
      <p>讓 <i>t</i> 取每個實數值,線段就延伸成整條<b>直線</b>。它的斜率是變化率之比,${SEGD[1]}/${SEGD[0]} = ${g(SEGD[1] / SEGD[0])},在每個 <i>t</i> 都相同:這就是它是直線的原因。</p>`,
    cam: cam('circ', 14.5, { az: -8 }), lit: 'cTurn', look: {}, scene: 'circ',
    fig: "參數化的圓與線段",
  },
  {
    kicker: '4.5', title: "隱函數", sub: "x 與 y 的方程式,沒有對任何一個解出",
    body: `
      <p class="lede"><i>x</i> 與 <i>y</i> 的方程式可以<b>隱含地</b>定義一條曲線:曲線就是坐標使方程式成立的每一個點。不需要把任何一個變數寫成另一個的函數。</p>
      <div class="eq">${tex(String.raw`x^2 - xy + y^2 = ${M.IMP_C}`)}</div>
      <p>要檢驗某個點,就把它代入:(1, 2) 得 1 − 2 + 4 = 3,所以它在曲線上;(1, 1) 得 1,所以不在。曲線通過六個坐標為整數的點,標在圖上。</p>
      <p>要找出給定 <i>x</i> 之上的點,就解 <i>y</i>。把它當作 <i>y</i> 的二次方程式,${tex.inline(String.raw`y^2 - xy + (x^2 - 3) = 0`)},所以</p>
      <div class="eq">${tex(String.raw`y = \frac{x \pm \sqrt{12 - 3x^2}}{2}`)}</div>
      <p>在 <i>x</i> = 1 時是 ${tex.inline(String.raw`(1 \pm 3)/2`)}:<i>y</i> = ${g(M.yUp(1))} 或 ${g(M.yDn(1))}。圖中的鉛直線 <i>x</i> = <i>a</i> 在 −${M.IMP_X} &lt; <i>a</i> &lt; ${M.IMP_X} 時與曲線相交兩次,所以 <i>y</i> 不是 <i>x</i> 的函數;上半部與下半部則各自是。它們在平方根為 0 處相接,即 <i>x</i> = ±${M.IMP_X}:最右邊的點是 (${M.IMP_X}, ${g(M.yUp(M.IMP_X))}),最左邊的是 (−${M.IMP_X}, ${g(M.yUp(-M.IMP_X))})。超出它們之外,${tex.inline(String.raw`12 - 3x^2 < 0`)},根本沒有任何點。</p>
      <p>對調 <i>x</i> 與 <i>y</i> 不會改變方程式,所以曲線關於直線 <i>y</i> = <i>x</i> 對稱:它的最高點是 (1, 2),是 (2, 1) 的鏡像。這條曲線是橢圓,傾斜了 45°。</p>`,
    cam: cam('impl', 14.5, { az: 8 }), lit: 'iLine', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3,被 x = a 所截",
  },
  {
    kicker: '4.6', title: "圓錐曲線", sub: "拋物線、橢圓、雙曲線",
    body: `
      <p class="lede">用一個平面切雙圓錐,切口的邊緣就是<b>圓錐曲線</b>:橢圓(平面水平時是圓)、平面與錐面母線平行時是拋物線、同時切過上下兩半時是雙曲線。每一種都有 <i>x</i> 與 <i>y</i> 的二次方程式。</p>
      <p>在標準式中,以頂點或中心在 (<i>h</i>, <i>k</i>),拋物線、橢圓與雙曲線分別是</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (x - h)^2 = 4p(y - k) \\ \frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1 \\ \frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1 \end{gathered}`)}</div>
      ${rows(['', 'here', 'features'], [
        ['parabola', tex.inline(String.raw`x^2 = 4y`), `頂點 (0, 0),焦點 (0, ${M.PARA.p}),準線 <i>y</i> = −${M.PARA.p}`],
        ['ellipse', tex.inline(String.raw`\tfrac{x^2}{9} + \tfrac{y^2}{4} = 1`), `中心 (0, 0),軸長 ${2 * M.ELL.a} 與 ${2 * M.ELL.b},焦點 (±√5, 0)`],
        ['hyperbola', tex.inline(String.raw`\tfrac{x^2}{4} - y^2 = 1`), `頂點 (±${M.HYP.a}, 0),漸近線 <i>y</i> = ±½<i>x</i>`]])}
      <p>每種圓錐曲線也是具有某種距離性質的點的集合,圖形在 <i>P</i> 移動時量出了這些距離。在拋物線上,<i>P</i> 到焦點與到準線一樣遠。在橢圓上,到兩個焦點的距離之和是 ${2 * M.ELL.a},即長軸的長。在雙曲線上,它們的差是 ${2 * M.HYP.a}。對兩者而言,焦點與中心的距離都是 <i>c</i>,橢圓是 ${tex.inline(String.raw`c^2 = a^2 - b^2`)},雙曲線是 ${tex.inline(String.raw`c^2 = a^2 + b^2`)}。</p>
      <p>雙曲線的兩支在遠離中心處趨近直線 ${tex.inline(String.raw`y - k = \pm\frac{b}{a}(x - h)`)}。不是標準式的方程式,可以用<b>配方法</b>化成標準式:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + 4y^2 - 2x - 8y + 1 = 0 \\ \Leftrightarrow\; (x - 1)^2 + 4(y - 1)^2 = 4 \\ \Leftrightarrow\; \frac{(x - 1)^2}{4} + (y - 1)^2 = 1 \end{gathered}`)}</div>
      <p>這是以 (1, 1) 為中心的橢圓。兩個變數的平方項同號是橢圓,異號是雙曲線;只有一個變數有平方項則是拋物線。</p>`,
    cam: cam('conic', 22.5, { az: -6, dy: -0.1 }), lit: 'kEll', look: {}, scene: 'conic',
    fig: "三種圓錐曲線,以及定義它們的距離",
  },
  {
    kicker: '4.7', title: "隱函數的參數化", sub: "替沒有參數的曲線找一個參數",
    body: `
      <p class="lede">由方程式給出的曲線,常常也能用參數式函數描出,這樣還會多出方向與起點。訣竅是方程式本身已經包含的一個恆等式。</p>
      <p>對橢圓 ${tex.inline(String.raw`\frac{x^2}{9} + \frac{y^2}{4} = 1`)},令 ${tex.inline(String.raw`\frac{x}{3} = \cos t`)} 與 ${tex.inline(String.raw`\frac{y}{2} = \sin t`)};則方程式變成 ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)},對每個 <i>t</i> 都成立:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.ELL.a}\cos t \\ y(t) = ${M.ELL.b}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>圖形用兩個圓來建構每個點:角 <i>t</i> 的射線與半徑 ${M.ELL.a} 的圓相交,得到 <i>x</i>;與半徑 ${M.ELL.b} 的圓相交,得到 <i>y</i>。點從 (${M.ELL.a}, 0) 出發,逆時針前進。</p>
      ${rows(['curve', 'parametrization'], [
        ["<i>y</i> = <i>f</i>(<i>x</i>)", tex.inline(String.raw`x = t,\ y = f(t)`)],
        ["<i>x</i> = <i>g</i>(<i>y</i>)", tex.inline(String.raw`x = g(t),\ y = t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\cos t,\ y = k + b\sin t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\sec t,\ y = k + b\tan t`)]])}
      <p>雙曲線則用 ${tex.inline(String.raw`\sec^2 t - \tan^2 t = 1`)}。參數化從來不是唯一的:${tex.inline(String.raw`x = \tfrac{t^2}{4} - 1,\ y = t`)}(其中 ${tex.inline(String.raw`-4 \le t \le 4`)})描出的曲線與 4.1 的 ${tex.inline(String.raw`x = t^2 - 1,\ y = 2t`)} 相同,只是上升的速度慢一半。即使是 4.5 中傾斜的橢圓也有一個,${tex.inline(String.raw`x = \sqrt{3}\cos t - \sin t,\ y = \sqrt{3}\cos t + \sin t`)}:代入得到 ${tex.inline(String.raw`3\cos^2 t + 3\sin^2 t = 3`)}。</p>`,
    cam: cam('eparam', 15, { az: -8 }), lit: 'ePoint', look: {}, scene: 'eparam',
    fig: "橢圓,由兩個圓構成",
  },
  {
    kicker: '4.8', title: "向量", sub: "一個長度與一個方向",
    body: `
      <p class="lede"><b>向量</b>只有大小和方向,沒有別的:它畫在哪裡並不重要。在平面上,它用分量來寫,${tex.inline(String.raw`\mathbf{v} = \langle a, b \rangle = a\mathbf{i} + b\mathbf{j}`)},即橫向的變化與縱向的變化。</p>
      <p>從 <i>P</i>(${g(M.P_FROM[0])}, ${g(M.P_FROM[1])}) 到 <i>Q</i>(${g(M.P_TO[0])}, ${g(M.P_TO[1])}) 的向量是 ${vec(PQ)},即終點減起點。它的<b>大小</b>是 ${tex.inline(String.raw`\sqrt{${PQ[0]}^2 + (${PQ[1]})^2} = ${M.len(PQ)}`)},除以它就得到同方向的<b>單位向量</b> ${vec(M.scale(1 / M.len(PQ), PQ))}。大小為 <i>r</i>、方向角為 θ 的向量是 ${tex.inline(String.raw`\langle r\cos\theta, r\sin\theta \rangle`)}。</p>
      <p>設 <b>u</b> = ${vec(M.VU)},<b>v</b> = ${vec(M.VV)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{u} + \mathbf{v} = \langle ${UV[0]}, ${UV[1]} \rangle \\ \mathbf{u} - \mathbf{v} = \langle ${UMV[0]}, ${n(UMV[1])} \rangle \\ ${M.VK}\mathbf{u} = \langle ${M.VK * M.VU[0]}, ${M.VK * M.VU[1]} \rangle \qquad |\mathbf{u} + \mathbf{v}| = ${M.len(UV)} \end{gathered}`)}</div>
      <p>相加就是把它們<b>首尾相接</b>:把 <b>v</b> 滑到從 <b>u</b> 的終點開始,和就從一個的起點連到另一個的終點。乘以 <i>k</i> 倍,長度乘以 |<i>k</i>|,若 <i>k</i> &lt; 0 則方向反轉。</p>
      <p><b>內積</b>是把對應分量相乘再相加:${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = ${M.VU[0]}(${M.VV[0]}) + ${M.VU[1]}(${M.VV[1]}) = ${M.VDOT}`)}。它給出兩個向量的夾角:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\theta = \frac{\mathbf{u} \cdot \mathbf{v}}{|\mathbf{u}|\,|\mathbf{v}|} = \frac{${M.VDOT}}{\sqrt{10}\,\sqrt{5}} = \frac{1}{\sqrt{2}} \\ \theta = ${Math.round(M.VANG)}^\circ \end{gathered}`)}</div>
      <p>內積為 0,表示兩向量互相垂直:⟨1, −3⟩ · <b>u</b> = 3 − 3 = 0。</p>`,
    cam: cam('vec', 14.5, { az: 8 }), lit: 'aSum', look: {}, scene: 'vec',
    fig: "u + v,首尾相接",
  },
  {
    kicker: '4.9', title: "向量值函數", sub: "一個會移動的位置向量",
    body: `
      <p class="lede"><b>向量值函數</b> ${tex.inline(String.raw`\mathbf{p}(t) = \langle x(t), y(t) \rangle`)} 是寫成向量形式的參數式函數:從原點指向時刻 <i>t</i> 的質點的箭頭。</p>
      <p>這裡 ${tex.inline(String.raw`\mathbf{p}(t) = \langle 2t,\ 4t - t^2 \rangle`)},其中 ${tex.inline(String.raw`${M.VT0} \le t \le ${M.VT1}`)}。它的 <i>x</i> 分量一直遞增,所以質點一直往右移動;它的 <i>y</i> 分量在 <i>t</i> = 2 時升到 ${g(M.vy(2))},然後下降。在 <i>t</i> = 2 時,質點離原點 ${tex.inline(String.raw`|\mathbf{p}(2)| = \sqrt{4^2 + 4^2} = 4\sqrt{2}`)}。</p>
      <p>兩個時刻之間的位置變化也是向量,即<b>位移</b>:${tex.inline(String.raw`\mathbf{p}(b) - \mathbf{p}(a)`)}。從 <i>t</i> = ${M.V_A} 到 <i>t</i> = ${M.V_B}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{p}(${M.V_B}) - \mathbf{p}(${M.V_A}) = \langle ${PB[0]}, ${PB[1]} \rangle - \langle ${PA[0]}, ${PA[1]} \rangle \\ = \langle ${DP[0]}, ${DP[1]} \rangle \end{gathered}`)}</div>
      <p>除以所花的 ${M.V_B - M.V_A} 秒,就得到 <b>p</b> 的<b>平均變化率</b>,每秒 ${vec(AVV)}:平均向右 ${g(AVV[0])} 單位,高度沒有淨變化,雖然質點在中途有上升與下降。</p>
      <p>圖中的紅色箭頭是接下來一秒的位移,${tex.inline(String.raw`\mathbf{p}(t + 1) - \mathbf{p}(t)`)}。它的 <i>x</i> 分量永遠是 2;它的 <i>y</i> 分量 ${tex.inline(String.raw`3 - 2t`)},在路徑到頂之後縮小並變成負的。</p>`,
    cam: cam('vfun', 14.5, { az: -8 }), lit: 'fDisp', look: {}, scene: 'vfun',
    fig: "p(t),以及它在一秒內的變化",
  },
  {
    kicker: '4.10', title: "矩陣", sub: "列乘以行",
    body: `
      <p class="lede"><b>矩陣</b>是數字排成的矩形陣列;<i>m</i> × <i>n</i> 矩陣有 <i>m</i> 列、<i>n</i> 行。當第一個矩陣的行數等於第二個矩陣的列數時,兩個矩陣可以相乘:(<i>m</i> × <i>n</i>)(<i>n</i> × <i>p</i>) 是 <i>m</i> × <i>p</i>。</p>
      <p>乘積的每個元素都是一個內積:第一個矩陣的第 <i>i</i> 列與第二個矩陣的第 <i>j</i> 行。設</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A = ${mt(M.MA)}, \quad B = ${mt(M.MB)} \\ AB = ${mt(M.MAB)}, \quad BA = ${mt(M.MBA)} \end{gathered}`)}</div>
      <p><i>AB</i> 左上角的元素是 ${tex.inline(String.raw`${M.MA[0][0]}(${M.MB[0][0]}) + ${M.MA[0][1]}(${M.MB[1][0]}) = ${M.MAB[0][0]}`)}。順序很重要:<i>AB</i> ≠ <i>BA</i>。</p>
      <p>2 × 2 矩陣的<b>行列式</b>是一個數:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc \\ \det A = ${M.MA[0][0]}(${M.MA[1][1]}) - ${M.MA[0][1]}(${M.MA[1][0]}) = ${DA} \end{gathered}`)}</div>
      <p>它的絕對值是兩個行向量所張成的<b>平行四邊形的面積</b>,這裡是 ⟨${M.MA[0][0]}, ${M.MA[1][0]}⟩ 與 ⟨${M.MA[0][1]}, ${M.MA[1][1]}⟩:${DA} 平方單位,圖形下方的方格可以驗證。把第二個行向量沿著第一個滑動,會改變形狀,但底與高不變,所以面積仍是 ${DA},ad − bc 也不變。行列式會相乘:${tex.inline(String.raw`\det(AB) = \det A \cdot \det B = ${DA}(${M.det(M.MB)}) = ${M.det(M.MAB)}`)}。</p>`,
    cam: cam('mat', 14.5, { az: 8 }), lit: 'dArea', look: {}, scene: 'mat',
    fig: "行列式就是面積",
  },
  {
    kicker: '4.11', title: "矩陣的反矩陣與行列式", sub: "把矩陣還原,如果能還原的話",
    body: `
      <p class="lede"><b>單位矩陣</b> ${tex.inline(String.raw`I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}`)} 不會改變它所乘的東西。<i>A</i> 的<b>反矩陣</b>是滿足 ${tex.inline(String.raw`AA^{-1} = A^{-1}A = I`)} 的矩陣 ${tex.inline(String.raw`A^{-1}`)}。對 2 × 2 矩陣,把對角線上的兩個元素對調,另外兩個元素變號,再除以行列式:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \\ ${mt(M.MA)}^{-1} = \frac{1}{${DA}}${mt(ADJ)} \\ = ${mt(M.MAI)} \end{gathered}`)}</div>
      <p>反矩陣恰好在 <b>det <i>A</i> ≠ 0</b> 時存在。圖中 <i>A</i> 把單位正方形搬到面積為 ${DA} 的平行四邊形,而 ${tex.inline(String.raw`A^{-1}`)} 把它搬回去,面積縮小同樣的倍數:${tex.inline(String.raw`\det(A^{-1}) = 1/${DA}`)}。矩陣 ${tex.inline(mt(M.MS))} 的行列式是 ${M.det(M.MS)}:它的兩個行向量指向同一個方向,把正方形壓平到一條線上,沒有任何矩陣能把它還原。</p>
      <p>反矩陣可以解方程組。${tex.inline(String.raw`3x + y = ${M.SYS_B[0]}`)} 與 ${tex.inline(String.raw`x + 2y = ${M.SYS_B[1]}`)} 就是 <i>A</i>⟨<i>x</i>, <i>y</i>⟩ = ⟨${M.SYS_B[0]}, ${M.SYS_B[1]}⟩,所以</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \begin{bmatrix} x \\ y \end{bmatrix} = A^{-1}${cv(M.SYS_B)} \\ = \frac{1}{${DA}}\begin{bmatrix} ${ADJ[0][0]}(${M.SYS_B[0]}) ${ADJ[0][1] < 0 ? '-' : '+'} ${Math.abs(ADJ[0][1])}(${M.SYS_B[1]}) \\ ${n(ADJ[1][0])}(${M.SYS_B[0]}) + ${ADJ[1][1]}(${M.SYS_B[1]}) \end{bmatrix} = ${cv(M.SYS_X)} \end{gathered}`)}</div>
      <p>驗算:3(${g(M.SYS_X[0])}) + ${g(M.SYS_X[1])} = ${M.SYS_B[0]},${g(M.SYS_X[0])} + 2(${g(M.SYS_X[1])}) = ${M.SYS_B[1]}。當 det = 0 時,方程組要嘛無解,要嘛有無限多組解,絕不會恰好只有一組。</p>`,
    cam: cam('inv', 21, { dx: 0.5, az: -6 }), lit: 'nSquare', look: {}, scene: 'inv',
    fig: "A,再 A⁻¹;以及一個沒有反矩陣的矩陣",
  },
  {
    kicker: '4.12', title: "線性變換與矩陣", sub: "行向量就是 i 與 j 的去處",
    body: `
      <p class="lede">平面的<b>線性變換</b>把每個向量 ⟨<i>x</i>, <i>y</i>⟩ 送到 ⟨<i>ax</i> + <i>by</i>, <i>cx</i> + <i>dy</i>⟩。這就是乘以矩陣 ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)},而且只要知道它對兩個向量做了什麼就能決定:它的第一行是 ${tex.inline(String.raw`\mathbf{i} = \langle 1, 0 \rangle`)} 的去處,第二行是 ${tex.inline(String.raw`\mathbf{j} = \langle 0, 1 \rangle`)} 的去處。</p>
      <p>線性變換保持原點不動、直線仍是直線、平行線仍是平行線,並且保持加法與倍數:${tex.inline(String.raw`L(\mathbf{u} + \mathbf{v}) = L(\mathbf{u}) + L(\mathbf{v})`)},${tex.inline(String.raw`L(k\mathbf{u}) = kL(\mathbf{u})`)}。</p>
      <p>把平面逆時針轉 θ,<b>i</b> 被送到 ⟨cos θ, sin θ⟩,<b>j</b> 被送到 ⟨−sin θ, cos θ⟩,所以</p>
      <div class="eq">${tex(String.raw`\begin{gathered} R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \\ R_{${M.ROT}^\circ}${cv(M.LP)} = ${mt(M.R90)}${cv(M.LP)} = ${cv(M.app(M.R90, M.LP))} \end{gathered}`)}</div>
      ${rows(['transformation', 'matrix', 'det'], [
        [`旋轉 ${M.ROT}°`, tex.inline(mt(M.R90)), String(M.det(M.R90))],
        ["對 <i>x</i> 軸反射", tex.inline(mt(M.REFL_X)), g(M.det(M.REFL_X))],
        [`伸縮 ${M.DIL} 倍`, tex.inline(mt([[M.DIL, 0], [0, M.DIL]])), String(M.DIL ** 2)],
        ["水平伸長 2 倍", tex.inline(mt([[2, 0], [0, 1]])), '2']])}
      <p>行列式是這個變換把每塊面積放大的倍數。旋轉與反射保持面積不變(|det| = 1);伸縮 ${M.DIL} 倍則把面積乘以 ${M.DIL ** 2}。行列式為負,表示平面被翻面了:<b>i</b> 與 <b>j</b> 繞著原點的順序互換。</p>`,
    cam: cam('lin', 14.5, { az: -8 }), lit: 'lCols', look: {}, scene: 'lin',
    fig: "旋轉,由它的行向量來看",
  },
  {
    kicker: '4.13', title: "作為函數的矩陣", sub: "合成就是乘法",
    body: `
      <p class="lede">矩陣是函數:輸入向量,輸出向量。一個變換接著另一個變換,就是<b>合成</b>,它的矩陣是乘積,先做的那個寫在<b>右邊</b>。</p>
      <p>設 <i>A</i> 把平面轉 90°,<i>B</i> 把平面水平伸長 2 倍。先做 <i>A</i>,再做 <i>B</i>,是 ${tex.inline(String.raw`B(A\mathbf{x}) = (BA)\mathbf{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} BA = ${mt(M.CB)}${mt(M.CA)} = ${mt(M.CBA)} \\ AB = ${mt(M.CAB)} \end{gathered}`)}</div>
      <p>跟著 ⟨${M.CP[0]}, ${M.CP[1]}⟩ 走:<i>A</i> 把它轉成 ${vec(M.app(M.CA, M.CP))},然後 <i>B</i> 把它伸長成 ${vec(M.app(M.CBA, M.CP))},與 ${tex.inline(String.raw`BA${cv(M.CP)}`)} 相同。換個順序,<i>AB</i> 把它送到 ${vec(M.app(M.CAB, M.CP))}:先伸長再轉,是不同的函數。</p>
      <p><b>反</b>矩陣就是反函數:它把變換還原,而且只有在 det ≠ 0 時才存在。合成要以相反的順序還原,${tex.inline(String.raw`(BA)^{-1} = A^{-1}B^{-1} = ${mt(M.CBAI)}`)}:先還原伸長,再還原旋轉。同一個變換做 <i>n</i> 次是冪 ${tex.inline(String.raw`A^n`)};四個四分之一圈合成一整圈,所以 ${tex.inline(String.raw`A^4 = I`)}。</p>
      <p>矩陣也能作用在不是位置的東西上。向量可以裝著好幾個狀態各自的量,矩陣則能一步接一步地在狀態之間搬動它們。這就是下一頁的內容。</p>`,
    cam: cam('comp', 14.5, { az: 8 }), lit: 'cmSquare', look: {}, scene: 'comp',
    fig: "先旋轉,再伸長:BA",
  },
  {
    kicker: '4.14', title: "用矩陣建模的情境", sub: "轉移矩陣,一步一步",
    body: `
      <p class="lede"><b>轉移矩陣</b>在各個狀態之間搬動量。每一行說明一個狀態的內容在一步之後去了哪裡,所以每一行的和都是 1。把<b>狀態向量</b>乘以矩陣,就得到下一個狀態。</p>
      <p>一個共享單車系統有兩個站(假設的數字)。每晚 <i>A</i> 站有 ${g(M.TM[0][0] * 100)}% 的車留下,${g(M.TM[1][0] * 100)}% 被騎到 <i>B</i>;<i>B</i> 站有 ${g(M.TM[1][1] * 100)}% 留下,${g(M.TM[0][1] * 100)}% 去 <i>A</i>。兩站各有 ${M.S0[0]} 輛車:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} T = ${mt(M.TM)} \\ T${cv(M.S0)} = ${cv(S1)} \\ T^2${cv(M.S0)} = ${cv(S2)} \end{gathered}`)}</div>
      <p>第三夜給出 ${vec(S3)}。經過 <i>n</i> 夜後,狀態是 ${tex.inline(String.raw`T^n\mathbf{s}_0`)}。總數仍是 ${M.TOTAL},因為每一行的和都是 1。要回到前一夜,就乘以反矩陣:${tex.inline(String.raw`T^{-1} = ${mt(M.TMI)}`)},以及 ${tex.inline(String.raw`T^{-1}${cv(S1)} = ${cv(M.S0)}`)}。</p>
      <p>圖中的長條逐漸趨向一個<b>穩定狀態</b>,也就是 <i>T</i> 不會改變的狀態:${tex.inline(String.raw`T\mathbf{s} = \mathbf{s}`)}。對它來說,每晚從 <i>A</i> 離開的車必須等於到達的車:${tex.inline(String.raw`0.2a = 0.3b`)},其中 ${tex.inline(String.raw`a + b = ${M.TOTAL}`)},所以 ${vec(M.STEADY)}。這裡與它的差距每夜減半:${M.STEADY[0]} − <i>a</i> 依序是 ${[M.S0, S1, S2, S3].map(s => g(M.STEADY[0] - s[0])).join(', ')}。</p>`,
    cam: cam('markov', 14.5, { az: -8 }), lit: 'mkA', look: {}, scene: 'markov',
    fig: "兩個站的單車,一夜一夜地變化",
  },
];

// ---------- the breakdowns: one per assembly ----------
const P = (scene, s) => M.phase(scene, s);
const at = (fx, fy, t) => `(${g(fx(t), 2)}, ${g(fy(t), 2)})`;
const mtxt = A => `[[${g(A[0][0], 2)}, ${g(A[0][1], 2)}], [${g(A[1][0], 2)}, ${g(A[1][1], 2)}]]`;
const tOpen = s => 2 * Math.PI * P('open', s), tParam = s => M.PT0 + (M.PT1 - M.PT0) * M.head(P('param', s)), tMotion = s => 4 * M.head(P('motion', s));
const tRates = s => M.slide3(P('rates', s)), tCirc = s => 2 * Math.PI * P('circ', s), tEll = s => 2 * Math.PI * P('eparam', s);
export const PLATES = {
  // opener
  oPath: { text: "對 0 ≤ t ≤ 2π 的每個點 (3 sin t, 2 sin 2t)。它兩次經過原點,在 t = 0 與 t = π,每次前進的方向不同;圓錐顯示行進的方向。", facts: () => [["x 範圍", `−${M.OPEN.a} 到 ${M.OPEN.a}`], ["y 範圍", `−${M.OPEN.b} 到 ${M.OPEN.b}`]] },
  oPoint: { text: "時刻 t 的點。它的 x 每繞一圈來回一次,y 來回兩次,這就是路徑被折成八字形的原因。", facts: s => [['t', g(tOpen(s), 2)], ["(x, y)", at(M.ox, M.oy, tOpen(s))]] },
  oDir: { text: `點前進的方向:它在接下來 ${M.OPEN.dt} s 內的位置變化,除以 ${M.OPEN.dt}。區間越短,箭頭越幾乎相同。`, facts: s => { const [a, b] = M.odir(tOpen(s)); return [['Δx/Δt', g(a, 2)], ['Δy/Δt', g(b, 2)]]; } },
  // 4.1
  pPath: { text: "曲線 x = t² − 1,y = 2t,−2 ≤ t ≤ 2。消去 t 得 x = y²/4 − 1,一條開口向右的拋物線。", facts: () => [['start', at(M.px, M.py, M.PT0)], ['end', at(M.px, M.py, M.PT1)]] },
  pTable: { text: "表格的五列,t = −2 到 2。按 t 的順序連起來,就勾勒出曲線與它的方向。", facts: () => M.P_T.map(t => [`t = ${g(t)}`, at(M.px, M.py, t)]) },
  pPoint: { text: "t 增加時的點 (x(t), y(t))。因為 y = 2t 遞增,它一直向上移動;到 t = 0 之前向左,之後向右。", facts: s => [['t', g(tParam(s), 2)], ["(x, y)", at(M.px, M.py, tParam(s))]] },
  // 4.2
  mPath: { text: "質點在 0 ≤ t ≤ 4 的路徑,以及它在每一整秒的位置。", facts: () => M.M_T.map(t => [`t = ${t}`, at(M.mx, M.my, t)]) },
  mPoint: { text: "質點。分別從 x(t) 讀出它的左右運動,從 y(t) 讀出它的上下運動。", facts: s => { const t = tMotion(s); return [['t', g(t, 2)], ["(x, y)", at(M.mx, M.my, t)], ['moving', `${M.goesX(t)}, ${M.goesY(t)}`]]; } },
  mX: { text: "x(t) = t² − 4t + 5 對 t。到 t = 2 為止遞減,之後遞增:質點先向左,再向右。最小值 x = 1 是最左邊的點。", facts: s => [['x(t)', g(M.mx(tMotion(s)), 2)]] },
  mY: { text: "y(t) = t³ − 6t² + 9t 對 t。到 t = 1 為止遞增,到 t = 3 為止遞減,又再遞增:上、下、上。", facts: s => [['y(t)', g(M.my(tMotion(s)), 2)]] },
  // 4.3
  rPath: { text: "4.2 的質點,x = t² − 4t + 5,y = t³ − 6t² + 9t。", facts: () => [['p(2)', at(M.mx, M.my, 2)], ['p(4)', at(M.mx, M.my, 4)]] },
  rWorked: { text: `從 t = ${M.R_A} 到 t = ${M.R_B} 的弦。Δx/Δt = ${g(DXR)},Δy/Δt = ${g(DYR)},所以它的斜率是 ${g(DYR / DXR)}。`, facts: () => [['Δx/Δt', g(DXR)], ['Δy/Δt', g(DYR)], ['Δy/Δx', g(DYR / DXR)]] },
  rChord: { text: "從 p(t) 到 p(t + 1) 的弦。它的斜率是 y 對 x 在那一秒內的平均變化率:(Δy/Δt)/(Δx/Δt)。", facts: s => { const a = tRates(s), b = a + 1, dx = M.mx(b) - M.mx(a), dy = M.my(b) - M.my(a); return [['interval', `[${g(a, 2)}, ${g(b, 2)}]`], ['Δy/Δx', Math.abs(dx) < 1e-6 ? "未定義(垂直)" : g(dy / dx, 2)]]; } },
  rLegs: { text: "這一秒內的橫向變化 Δx 與縱向變化 Δy。在一秒內,它們也就是平均變化率 Δx/Δt 與 Δy/Δt。", facts: s => { const a = tRates(s); return [["Δx", g(M.mx(a + 1) - M.mx(a), 2)], ["Δy", g(M.my(a + 1) - M.my(a), 2)]]; } },
  // 4.4
  cCircle: { text: `以 (${M.CIRC.h}, ${M.CIRC.k}) 為圓心、半徑 ${M.CIRC.r} 的圓:(x − ${M.CIRC.h})² + (y − ${M.CIRC.k})² = ${M.CIRC.r ** 2}。圓錐顯示逆時針的方向。`, facts: () => [['centre', `(${M.CIRC.h}, ${M.CIRC.k})`], ['radius', `${M.CIRC.r}`]] },
  cTurn: { text: "點 (h + r cos t, k + r sin t) 與它的半徑。角 t 從向右的方向起逆時針量起。", facts: s => [['t', g(tCirc(s), 2)], ["(x, y)", at(M.cx, M.cy, tCirc(s))]] },
  cSeg: { text: `從 A 到 B 的線段:x = −3 + 8t,y = −2 + 4t,0 ≤ t ≤ 1。它的斜率是 ${SEGD[1]}/${SEGD[0]}。`, facts: () => [['A', `(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])})`], ['B', `(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])})`]] },
  cMove: { text: "點 A + t(B − A),以穩定的速度從 A(t = 0)移到 B(t = 1)。", facts: s => { const t = M.smooth(0.04, 0.92, P('circ', s)); return [['t', g(t, 2)], ["(x, y)", at(M.sx, M.sy, t)]]; } },
  // 4.5
  iCurve: { text: "所有滿足 x² − xy + y² = 3 的點:一個傾斜 45° 的橢圓,關於 y = x 對稱。", facts: () => [["x 從", `−${M.IMP_X} 到 ${M.IMP_X}`], ['rightmost', `(${M.IMP_X}, ${g(M.yUp(M.IMP_X))})`]] },
  iPts: { text: "六個坐標為整數的點。每一個都恰好滿足方程式。", facts: () => M.IMP_PTS.map(([x, y]) => [`(${g(x)}, ${g(y)})`, `${g(M.imp(x, y))}`]) },
  iLine: { text: "直線 x = a 在 y = (a ± √(12 − 3a²))/2 處穿過曲線:一個 x 對應兩個 y 值,上面的(紅色)與下面的(藍色)。", facts: s => { const a = M.impA(P('impl', s)); return [['a', g(a, 2)], ["上方的 y", g(M.yUp(a), 2)], ["下方的 y", g(M.yDn(a), 2)]]; } },
  // 4.6
  kPara: { text: "y = x²/4,即 x² = 4y。每個點 P 到焦點 (0, 1) 與到準線 y = −1 的距離相等。", facts: s => { const x = 3 * Math.sin(2 * Math.PI * P('conic', s)), y = M.para(x); return [["到焦點", g(M.dist([x, y], [0, M.PARA.p]), 2)], ["到準線", g(y + M.PARA.p, 2)]]; } },
  kEll: { text: `x²/9 + y²/4 = 1。從任何點 P 到焦點 (±√5, 0) 的距離之和是 ${2 * M.ELL.a},即長軸的長度。`, facts: s => { const t = 2 * Math.PI * P('conic', s), p = [M.ex(t), M.ey(t)], a = M.dist(p, [-M.ELL_C, 0]), b = M.dist(p, [M.ELL_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ + d₂", g(a + b, 2)]]; } },
  kHyp: { text: `x²/4 − y² = 1,漸近線 y = ±x/2 之間的兩支。從任何點 P 到焦點 (±√5, 0) 的距離之差是 ${2 * M.HYP.a}。`, facts: s => { const y = 1.8 * Math.sin(2 * Math.PI * P('conic', s)), p = [M.hypX(y), y], a = M.dist(p, [-M.HYP_C, 0]), b = M.dist(p, [M.HYP_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ − d₂", g(a - b, 2)]]; } },
  // 4.7
  eCurve: { text: "橢圓 x²/9 + y²/4 = 1,由 x = 3 cos t,y = 2 sin t 從 (3, 0) 起逆時針描出。", facts: () => M.E_T.map((t, i) => [["t = 0", "t = π/2", "t = π", "t = 3π/2"][i], at(M.ex, M.ey, t)]) },
  eCircles: { text: "半徑 3 與 2 的圓,以及角 t 的射線。大圓給出點的 x,小圓給出它的 y。", facts: s => [['t', g(tEll(s), 2)]] },
  ePoint: { text: "點 (3 cos t, 2 sin t):在射線與大圓交點的正下方或正上方,並且與射線和小圓交點同高。", facts: s => [['t', g(tEll(s), 2)], ["(x, y)", at(M.ex, M.ey, tEll(s))]] },
  // 4.8
  aU: { text: "u = ⟨3, 1⟩:橫向 3,縱向 1。它的方向角約為 18.4°。", facts: () => [['|u|', `√10 ≈ ${M.len(M.VU).toFixed(3)}`]] },
  aV: { text: "v = ⟨1, 2⟩。移動它不會改變它:不論畫在哪裡,長度與方向都相同。", facts: () => [['|v|', `√5 ≈ ${M.len(M.VV).toFixed(3)}`]] },
  aSum: { text: "u + v = ⟨3 + 1, 1 + 2⟩ = ⟨4, 3⟩,在 v 從 u 的終點開始之後,從 u 的起點到 v 的尖端。", facts: () => [["u + v", vec(UV)], ["|u + v|", `${M.len(UV)}`]] },
  aAngle: { text: "u 與 v 的夾角,由內積求得:cos θ = 5/(√10 · √5) = 1/√2。", facts: () => [["u · v", `${M.VDOT}`], ['θ', `${Math.round(M.VANG)}°`]] },
  // 4.9
  fPath: { text: "質點的路徑 p(t) = ⟨2t, 4t − t²⟩,以及它在每一整秒的位置。", facts: () => [0, 1, 2, 3, 4].map(t => [`p(${t})`, vec(M.vp(t))]) },
  fPos: { text: "位置向量 p(t):它的分量就是質點的坐標。", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t)', vec(M.vp(t).map(v => +v.toFixed(2)))], ['|p(t)|', g(M.len(M.vp(t)), 2)]]; } },
  fDisp: { text: "接下來一秒的位移 p(t + 1) − p(t) = ⟨2, 3 − 2t⟩:永遠向右 2;3 − 2t > 0 時向上,之後向下。", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t + 1) − p(t)', `⟨2, ${g(3 - 2 * t, 2)}⟩`]]; } },
  // 4.10
  dArea: { text: `以矩陣的行向量為邊的平行四邊形。它的面積是 |ad − bc|:每個時刻都是 ${DA},因為把一邊沿著另一邊滑動,底與高都不變。`, facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [['matrix', mtxt(A)], ["ad − bc", g(M.det(A), 2)]]; } },
  dCols: { text: "矩陣的兩個行向量,畫成從原點出發的向量。紅色的保持 ⟨3, 1⟩;藍色的沿著它滑動。", facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [["第 1 行", vec([A[0][0], A[1][0]])], ["第 2 行", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  // 4.11
  nSquare: { text: `單位正方形和它裡面的紙,從 I 搬到 A,再搬回來。A 把每塊面積乘以 ${DA};A⁻¹ 除以 ${DA}。`, facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [['matrix', mtxt(A)], ['area', g(M.det(A), 2)]]; } },
  nCols: { text: "i 與 j 的落點:正在搬動的矩陣的行向量。", facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  nSing: { text: "矩陣 [[2, 1], [4, 2]]:它的行向量 ⟨2, 4⟩ 與 ⟨1, 2⟩ 在同一條直線上,所以正方形被壓扁成面積 0 的線段。許多點落在同一點上,所以沒有東西能把它們送回去。", facts: () => [['det', `${M.det(M.MS)}`], ['inverse', 'none']] },
  // 4.12
  lSquare: { text: "單位正方形和它周圍的方格,隨平面一起轉動。長度、角度與面積都保持不變。", facts: s => [['θ', `${g(M.rotDeg(P('lin', s)), 1)}°`], ['det', '1']] },
  lCols: { text: "i 與 j 的像。它們是矩陣的行向量:⟨cos θ, sin θ⟩ 與 ⟨−sin θ, cos θ⟩。", facts: s => { const A = M.rot(M.rotDeg(P('lin', s))); return [['L(i)', `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ['L(j)', `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  lPoint: { text: `⟨3, 1⟩ = 3i + j,所以它的像是 3L(i) + L(j)。在 ${M.ROT}° 時,這是 3⟨0, 1⟩ + ⟨−1, 0⟩ = ⟨−1, 3⟩。`, facts: s => { const p = M.app(M.rot(M.rotDeg(P('lin', s))), M.LP); return [['image', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.13
  cmSquare: { text: "單位正方形先經過 A(四分之一圈),再經過 B(每個 x 加倍)。結果就是單一矩陣 BA 作用下的正方形。", facts: s => { const u = P('comp', s); return [['stage', M.compStage(u)], ['matrix', mtxt(M.compM(u))]]; } },
  cmCols: { text: "i 與 j 的像:到目前為止的矩陣的行向量。在 BA 下它們是 ⟨0, 1⟩ 與 ⟨−2, 0⟩。", facts: s => { const A = M.compM(P('comp', s)); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  cmPoint: { text: "⟨1, 2⟩ 被 A 轉成 ⟨−2, 1⟩,再被 B 伸長成 ⟨−4, 1⟩。若換成另一個順序 AB,它會落在 ⟨−2, 2⟩。", facts: s => { const p = M.app(M.compM(P('comp', s)), M.CP); return [['now', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.14
  mkA: { text: `每天早上 A 站的單車。A 站的車有 ${g(M.TM[0][0] * 100)}% 留下;B 站的車有 ${g(M.TM[0][1] * 100)}% 抵達。`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["在 A", g(M.stateN(d)[0], 2)]]; } },
  mkB: { text: `每天早上 B 站的單車。B 站的車有 ${g(M.TM[1][1] * 100)}% 留下;A 站的車有 ${g(M.TM[1][0] * 100)}% 抵達。`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["在 B", g(M.stateN(d)[1], 2)]]; } },
  mkSteady: { text: `穩定狀態 ⟨${M.STEADY[0]}, ${M.STEADY[1]}⟩:${M.STEADY[0]} 的 ${g(M.TM[1][0] * 100)}% 離開 A,${M.STEADY[1]} 的 ${g(M.TM[0][1] * 100)}% 抵達,兩個方向各 ${g(M.TM[1][0] * M.STEADY[0])}。`, facts: () => [["T s", vec(M.app(M.TM, M.STEADY))]] },
};
