// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ang = th => ({ 0: '0', [Math.PI / 2]: 'π/2', [2 * Math.PI / 3]: '2π/3', [Math.PI]: 'π', [3 * Math.PI / 2]: '3π/2' })[th];
const WRONG_SQ = M.simpson(th => 0.5 * (M.R(th) - M.RC) ** 2, -M.THT, M.THT);   // ½∫(R − r)², the mistake

export const PAGES = [
  {
    kicker: "第 9 章", title: "參數式、極座標與向量", sub: "隨時間描出的曲線",
    body: `
      <p class="lede">到目前為止,曲線就是一張圖形,<i>y</i> 是 <i>x</i> 的函數。在這一章,一個點在移動,它的 <i>x</i> 和 <i>y</i> 各自是時間的函數。</p>
      <p>這一整個單元<b>只屬於 BC</b>:AP Calculus BC 第 9 單元。</p>
      <p>這張圖把路徑 <i>x</i> = <i>t</i>²、<i>y</i> = <i>t</i>³ − 3<i>t</i> 上的每個點,依其時間 <i>t</i> 從紙面上抬起。紙上的路徑,是空間中一條曲線的影子,而影子所遺忘的高度,就是時間的先後。</p>
      <p>整章貫穿三種語言:<b>參數方程式</b>(用 <i>t</i> 表示 <i>x</i> 和 <i>y</i>)、<b>向量</b>(把位置、速度和加速度當作箭頭)以及<b>極座標</b>(在角度 θ 處的距離 <i>r</i>)。問題還是老問題(斜率、凹性、長度、面積),只是用新的語言來問。</p>`,
    cam: { target: [2, 0, 1.3], az: -40, el: 24, dist: 25 }, lit: 'lifted', look: {}, scene: 'lift',
    fig: "一條路徑與它的時間安排",
  },
  {
    kicker: '9.1', title: "參數方程式", sub: "x 與 y 都由 t 決定",
    body: `
      <p class="lede">一對方程式 <i>x</i> = <i>f</i>(<i>t</i>)、<i>y</i> = <i>g</i>(<i>t</i>),會為參數 <i>t</i> 的每個值給出一個點。當 <i>t</i> 變動時,這個點會沿著某個方向描出一條曲線。這裡 −2 ≤ <i>t</i> ≤ 2:</p>
      <div class="eq">${tex(String.raw`x = t^2,\quad y = t^3 - 3t`)}</div>
      ${rows(["<i>t</i>", '−2', '−1', '0', '1', '2'], [["<i>x</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.X(t)))], ["<i>y</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.Y(t)))]])}
      <p>這個點從 (4, −2) 出發,上升到 (1, 2),在 <i>t</i> = 0 時經過原點,下降到 (1, −2),再爬回 (4, 2)。它兩次經過 (3, 0),分別在 <i>t</i> = −√3 和 <i>t</i> = √3:參數曲線可以與自己相交,而函數的圖形不可能。</p>
      <p><b>消去參數</b>:<i>y</i> = <i>t</i>(<i>t</i>² − 3),所以 <i>y</i>² = <i>t</i>²(<i>t</i>² − 3)² = <i>x</i>(<i>x</i> − 3)²。這個方程式有相同的點,但失去了方向和時間的先後;紙上的圓錐保留了方向,抬起的曲線則保留了時間的先後。</p>`,
    cam: { target: [2, 0, 1.1], az: -24, el: 14, dist: 22 }, lit: 'path', look: {}, scene: 'lift',
    fig: "x = t²,y = t³ − 3t",
  },
  {
    kicker: '9.2', title: "參數曲線的斜率", sub: "dy/dx = (dy/dt)/(dx/dt)",
    body: `
      <p class="lede">在很短的時間 <i>dt</i> 內,點向右移動 <i>dx</i>、向上移動 <i>dy</i>。斜率就是兩者的比值,而 <i>dt</i> 會約掉:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \qquad \frac{dx}{dt} \ne 0`)}</div>
      <p>對這個環線而言,<i>dx</i>/<i>dt</i> = 2<i>t</i>,<i>dy</i>/<i>dt</i> = 3<i>t</i>² − 3。在 <i>t</i> = ${M.TS} 時,點位於 (${M.X(M.TS)}, ${M.Y(M.TS)}),<i>dx</i>/<i>dt</i> = ${M.DX(M.TS)},<i>dy</i>/<i>dt</i> = ${M.DY(M.TS)}:</p>
      <div class="eq">${tex(String.raw`\left.\frac{dy}{dx}\right|_{t=${M.TS}} = \frac{${M.DY(M.TS)}}{${M.DX(M.TS)}} = ${g(M.slope(M.TS))}`)}</div>
      <p>切線:<i>y</i> − ${M.Y(M.TS)} = ${g(M.slope(M.TS))}(<i>x</i> − ${M.X(M.TS)})。藍色箭頭是每單位時間的水平變化量 <i>dx</i>/<i>dt</i> 與垂直變化量 <i>dy</i>/<i>dt</i>。</p>
      <p><b>水平切線</b>:<i>dy</i>/<i>dt</i> = 0 且 <i>dx</i>/<i>dt</i> ≠ 0,出現在 <i>t</i> = ±${M.TH},即點 (1, −2) 與 (1, 2)。<b>鉛直切線</b>:<i>dx</i>/<i>dt</i> = 0 且 <i>dy</i>/<i>dt</i> ≠ 0,出現在 <i>t</i> = 0,即原點。在 (3, 0) 有兩條切線,斜率為 ±√3 ≈ ±${f(M.slope(M.TC))},分別對應通過該點的兩次。</p>`,
    cam: { target: [16.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'sTangent', look: {}, scene: 'slope',
    fig: "每單位時間的垂直變化除以水平變化",
  },
  {
    kicker: '9.3', title: "二階導數", sub: "先對斜率微分,再除以 dx/dt",
    body: `
      <p class="lede"><i>d</i>²<i>y</i>/<i>dx</i>² 表示斜率每單位 <i>x</i> 的變化速率。先將斜率對 <i>t</i> 微分,再除以 <i>dx</i>/<i>dt</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{\dfrac{d}{dt}\!\left(\dfrac{dy}{dx}\right)}{dx/dt}`)}</div>
      <p>對這個環線而言,${tex.inline(String.raw`\frac{dy}{dx} = \frac{3t^2 - 3}{2t} = \tfrac32 t - \tfrac32 t^{-1}`)},其對 <i>t</i> 的導數為 ${tex.inline(String.raw`\tfrac32 + \tfrac{3}{2t^2}`)};再除以 2<i>t</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{3(t^2+1)}{4t^3}`)}</div>
      <p>在 <i>t</i> = ${M.TS} 時,結果為 15/32 ≈ ${f(M.d2(M.TS), 3)},為正:凹向上。它的正負號與 <i>t</i> 相同:紅色部分 (<i>t</i> &gt; 0) 向上彎,藍色部分 (<i>t</i> &lt; 0) 向下彎。</p>
      <p><b>陷阱</b>:(<i>d</i>²<i>y</i>/<i>dt</i>²)/(<i>d</i>²<i>x</i>/<i>dt</i>²) = 6<i>t</i>/2 = ${g(M.D2Y(M.TS) / M.D2X())}(在 <i>t</i> = ${M.TS} 時)。這並不是 <i>d</i>²<i>y</i>/<i>dx</i>²。</p>`,
    cam: { target: [30.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'cUp', look: {}, scene: 'concave',
    fig: "向上彎,向下彎",
  },
  {
    kicker: '9.4', title: "弧長", sub: "把速率加總起來",
    body: `
      <p class="lede">在時間 <i>dt</i> 內,點移動的距離為 ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt`)}。把這些距離加總:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`)}</div>
      <p>只有當 <i>t</i> 從 <i>a</i> 到 <i>b</i> 時曲線只被描繪一次,這個式子才會把曲線只算一次。環線在 −√3 ≤ <i>t</i> ≤ √3 時恰被描繪一次:</p>
      <div class="eq">${tex(String.raw`L = \int_{-\sqrt3}^{\sqrt3} \sqrt{4t^2 + (3t^2 - 3)^2}\,dt`)}</div>
      <p>其值為 ${f(M.LOOP_L, 3)}。這裡找不到反導函數:和大多數 AP 弧長題一樣,這是要用計算機求值的積分。紅色弦顯示公式的由來:每一條長 ${tex.inline(String.raw`\sqrt{\Delta x^2 + \Delta y^2}`)},接近 ${tex.inline(String.raw`\sqrt{x'^2 + y'^2}\,\Delta t`)},它們的總和會從下方逼近弧長。</p>
      ${rows(['chords', ...[2, 4, 8, 24].map(String)], [['total', ...[2, 4, 8, 24].map(n => f(M.chordLen(n), 3))]])}`,
    cam: { target: [44.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'aChords', look: {}, scene: 'arc',
    fig: "弦長逐漸逼近曲線長度",
  },
  {
    kicker: '9.5', title: "向量值函數", sub: "位置、速度、加速度",
    body: `
      <p class="lede">把移動的點寫成一個物件,即位置向量 <b>r</b>(<i>t</i>) = ⟨<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)⟩。它的導數逐個分量來取:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf r(t) &= \langle t^2,\ t^3 - 3t\rangle \\ \mathbf v(t) = \mathbf r'(t) &= \langle 2t,\ 3t^2 - 3\rangle \\ \mathbf a(t) = \mathbf v'(t) &= \langle 2,\ 6t\rangle \end{aligned}`)}</div>
      <p>在 <i>t</i> = ${M.TS} 時:<b>r</b> = ⟨${M.X(M.TS)}, ${M.Y(M.TS)}⟩,<b>v</b> = ⟨${M.DX(M.TS)}, ${M.DY(M.TS)}⟩,<b>a</b> = ⟨${M.D2X()}, ${M.D2Y(M.TS)}⟩。<b>速率</b>是速度向量的長度:</p>
      <div class="eq">${tex(String.raw`|\mathbf v(${M.TS})| = \sqrt{${M.DX(M.TS)}^2 + ${M.DY(M.TS)}^2} = \sqrt{${M.DX(M.TS) ** 2 + M.DY(M.TS) ** 2}} \approx ${f(M.speed(M.TS), 3)}`)}</div>
      <p>速度與路徑相切,指向質點前進的方向;它的斜率 ${M.DY(M.TS)}/${M.DX(M.TS)} 就是 9.2 中的 <i>dy</i>/<i>dx</i>。加速度指向彎曲的內側,也就是凹的一側;加速度中沿著 <b>v</b> 的部分會改變速率。</p>`,
    cam: { target: [58.3, 0.3, 0], az: -8, el: 6, dist: 23 }, lit: 'vVel', look: {}, scene: 'vec',
    fig: "r、v 與 a",
  },
  {
    kicker: '9.6', title: "向量函數的積分", sub: "由速度回到位置",
    body: `
      <p class="lede">向量函數逐個分量積分。從速度回推位置還需要一個起點,它的作用就像 +<i>C</i>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(b) = \mathbf r(a) + \int_a^b \mathbf v(t)\,dt`)}</div>
      <p>滾動車輪邊緣上的一點,<b>v</b>(<i>t</i>) = ⟨1 − cos <i>t</i>, sin <i>t</i>⟩,起點為 <b>r</b>(0) = ⟨0, 0⟩。它在 <i>t</i> = π 時位於何處?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x(\pi) &= 0 + \int_0^\pi (1 - \cos t)\,dt = \pi \\ y(\pi) &= 0 + \int_0^\pi \sin t\,dt = 2 \end{aligned}`)}</div>
      <p>所以 <b>r</b>(π) = ⟨π, 2⟩,而對任意 <i>t</i>,<b>r</b>(<i>t</i>) = ⟨<i>t</i> − sin <i>t</i>, 1 − cos <i>t</i>⟩。</p>
      <p>圖中把同一個積分當成求和來做:${M.STEPS} 個短步 <b>v</b>(<i>t</i><sub><i>k</i></sub>)Δ<i>t</i> 首尾相接。經過 ${M.STEPS / 2} 步後,總和為 ⟨${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][0], 3)}, ${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][1], 3)}⟩,而精確值為 ⟨π, 2⟩;經過 ${M.STEPS} 步後,落在 ⟨2π, 0⟩。換一個起點,整條路徑就會平移:積分只給出位移。</p>`,
    cam: { target: [73.3, 1.0, 0], az: -6, el: 6, dist: 17 }, lit: 'iSteps', look: {}, scene: 'integ',
    fig: "速度的累加",
  },
  {
    kicker: '9.7', title: "平面上的運動", sub: "速率、路程與位移",
    body: `
      <p class="lede">9.6 中的邊緣點是一個運動中的質點:半徑為 1 的車輪以每秒一弧度向右滾動,該點描出一條擺線。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf v| &= \sqrt{(1 - \cos t)^2 + \sin^2 t} \\ &= \sqrt{2 - 2\cos t} = 2\left|\sin\tfrac t2\right| \end{aligned}`)}</div>
      <p>在 <i>t</i> = 0 和 2π 時速率為 0,此時該點接觸地面:它瞬間靜止,然後垂直向上抬起。速率在頂端 <i>t</i> = π 達到最大值 ${f(M.cspeed(M.CTM), 0)},是輪心速率的兩倍。當 <i>dy</i>/<i>dt</i> = sin <i>t</i> &gt; 0 時它向上運動,而且從不向左:<i>dx</i>/<i>dt</i> = 1 − cos <i>t</i> ≥ 0。</p>
      ${rows(["一個拱形,0 ≤ <i>t</i> ≤ 2π", "積分:", 'value'], [["行經的路程", "速率 |<b>v</b>|", `∫ 2 sin(<i>t</i>/2) <i>dt</i> = ${f(M.ARCH, 0)}`], ['displacement', "速度 <b>v</b>", `⟨2π, 0⟩,長度 ${f(M.CT1, 3)}`]])}
      <p>路程是速率的積分;位移是速度的積分。加速度 <b>a</b> = ⟨sin <i>t</i>, cos <i>t</i>⟩ 在每一瞬間長度都是 1,方向從邊緣點指向輪心。</p>`,
    cam: { target: [87.5, 1.0, 0.3], az: -10, el: 9, dist: 21 }, lit: 'wVel', look: {}, scene: 'wheel',
    fig: "滾動車輪輪緣上的一點",
  },
  {
    kicker: '9.8', title: "極座標", sub: "沿某個角度的一段距離",
    body: `
      <p class="lede">平面上的一點可以用它到極點(原點)的距離 <i>r</i>,以及它的射線與正 <i>x</i> 軸所成的角 θ 來表示。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta,\quad y = r\sin\theta \\ r^2 = x^2 + y^2,\quad \tan\theta = \tfrac yx \end{gathered}`)}</div>
      <p>極坐標曲線把 <i>r</i> 寫成 θ 的函數。心臟線 <i>r</i> = 2 + 2 cos θ:</p>
      ${rows(['θ', ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(ang)], [["<i>r</i>", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => g(M.R(th)))], ["(<i>x</i>, <i>y</i>)", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => `(${g(M.PX(th) + 0)}, ${g(M.PY(th) + 0)})`)]])}
      <p>從下方 <i>r</i> 對 θ 的圖形來讀這條曲線:那裡的每一個高度,就是上方藍色射線的長度。θ 從 0 到 π 時,<i>r</i> 從 4 降到 0,點滑向極點;從 π 到 2π,它又增大回 4,描出下半部。</p>
      <p>負的 <i>r</i> 表示沿射線往後退,進入相反的象限:(−2, π/3) 就是點 (−1, −√3)。這條心臟線不會出現負值。</p>`,
    cam: { target: [101.4, -2.3, 0], az: -5, el: 5, dist: 33 }, lit: 'pRay', look: {}, scene: 'polar',
    fig: "r = 2 + 2 cos θ",
  },
  {
    kicker: '9.9', title: "極座標曲線的斜率", sub: "θ 是參數",
    body: `
      <p class="lede">極座標曲線是以 θ 為參數的參數式曲線:<i>x</i> = <i>r</i> cos θ,<i>y</i> = <i>r</i> sin θ。所以 <i>dy</i>/<i>dx</i> = (<i>dy</i>/<i>d</i>θ)/(<i>dx</i>/<i>d</i>θ),各自用乘法法則:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{\dfrac{dr}{d\theta}\sin\theta + r\cos\theta}{\dfrac{dr}{d\theta}\cos\theta - r\sin\theta}`)}</div>
      <p>在心臟線上 θ = π/2 時,<i>r</i> = ${f(M.R(M.THS), 0)},<i>dr</i>/<i>d</i>θ = −2 sin θ = ${f(M.DR(M.THS), 0)}:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{(-2)(1) + (2)(0)}{(-2)(0) - (2)(1)} = ${f(M.pslope(M.THS), 0)}`)}</div>
      <p><b><i>dr</i>/<i>d</i>θ 不是斜率。</b>它的正負號表示點是遠離極點 (<i>dr</i>/<i>d</i>θ &gt; 0) 還是靠近極點 (&lt; 0):就是射線上的藍色箭頭。在 θ = π/2 時,它以每弧度 2 單位的速度靠近。</p>
      <p>水平切線需要 <i>dy</i>/<i>d</i>θ = 0。在 θ = π/3 時,<i>r</i> = 3,<i>dr</i>/<i>d</i>θ = −√3,所以 <i>dy</i>/<i>d</i>θ = −√3·(√3/2) + 3·(1/2) = 0:這是心臟線的頂端,(${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)})。</p>`,
    cam: { target: [117.4, 0, 0], az: -6, el: 6, dist: 22 }, lit: 'qRay', look: {}, scene: 'pslope',
    fig: "切線、射線與 dr/dθ",
  },
  {
    kicker: '9.10', title: "極座標中的面積", sub: "用扇形,不用矩形",
    body: `
      <p class="lede">極座標面積是從極點切成的細扇形。半徑為 <i>r</i>、角度為 Δθ 的扇形是圓的一個扇形,面積為 ½<i>r</i>²Δθ。把它們加起來:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta r^2\,d\theta`)}</div>
      <p>心臟線在第一象限的區域,0 ≤ θ ≤ π/2,利用 (2 + 2 cos θ)² = 6 + 8 cos θ + 2 cos 2θ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_0^{\pi/2}(2 + 2\cos\theta)^2\,d\theta \\ &= \tfrac12\Big[6\theta + 8\sin\theta + \sin 2\theta\Big]_0^{\pi/2} \\ &= \tfrac{3\pi}{2} + 4 \approx ${f(M.AQ, 3)} \end{aligned}`)}</div>
      ${rows(['wedges', ...M.WEDGE_NS.filter(n => n !== 16).map(String)], [["½Σ<i>r</i>²Δθ", ...M.WEDGE_NS.filter(n => n !== 16).map(n => f(M.wedgeSum(n), 3))]])}
      <p>整條心臟線,從 0 到 2π,面積為 6π ≈ ${f(M.AFULL)}。積分上下限是角度,而且必須恰好掃過該區域一次:圓 <i>r</i> = 3 cos θ 在 0 ≤ θ ≤ π 時就描繪一次,所以取 0 到 2π 會算兩次。</p>`,
    cam: { target: [131.4, 0, 0], az: -6, el: 8, dist: 22 }, lit: 'rWedges', look: {}, scene: 'parea',
    fig: "填滿第一象限的扇形",
  },
  {
    kicker: '9.11', title: "兩條極座標曲線之間的面積", sub: "外曲線的平方減內曲線的平方",
    body: `
      <p class="lede">在兩條極座標曲線之間,每個扇形都是外曲線的扇形扣掉內曲線的扇形:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta \left(R^2 - r^2\right)d\theta`)}</div>
      <p>取心臟線 <i>R</i> = 2 + 2 cos θ 內部、圓 <i>r</i> = 3 外部的區域。它們相交於 2 + 2 cos θ = 3,所以 cos θ = ½,θ = ±π/3:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_{-\pi/3}^{\pi/3}\left[(2 + 2\cos\theta)^2 - 9\right]d\theta \\ &= \tfrac12\Big[-3\theta + 8\sin\theta + \sin 2\theta\Big]_{-\pi/3}^{\pi/3} \\ &= \tfrac{9\sqrt3 - 2\pi}{2} \approx ${f(M.AB, 3)} \end{aligned}`)}</div>
      <p>先平方,再相減。½∫(<i>R</i> − <i>r</i>)² <i>d</i>θ 得到 ${f(WRONG_SQ, 3)},太小了:扇形的面積與半徑的平方成正比。每次都這樣做:畫草圖、解出曲線相交處、判斷哪條在外、再積分。</p>`,
    cam: { target: [144.5, 0, 0], az: -6, el: 6, dist: 24 }, lit: 'bRegion', look: {}, scene: 'between',
    fig: "在一條曲線內、另一條曲線外",
  },
];

const pt = (x, y) => `(${f(x)}, ${f(y)})`;
export const PLATES = {
  // lift
  path: { text: "紙面上的路徑:−2 ≤ t ≤ 2 時的每個點 (t², t³ − 3t)。圓錐表示行進方向,這是直角座標方程式無法表達的。", facts: s => [['t', f(s.lift)], ["(x, y)", pt(M.X(s.lift), M.Y(s.lift))], ["直角座標形式", "y² = x(x − 3)²"]] },
  lifted: { text: "每個點被抬離紙面,高度與它的 t 成正比。從上方看,這條空間曲線就是路徑;從側面看,它的高度就是時鐘。帷幕把兩者連在一起。", facts: s => [['t', f(s.lift)], ['height', `${f((s.lift - M.T0) * 0.75)}(每單位 t 為 0.75)`]] },
  particle: { text: "移動的點,在紙面上與在抬升的曲線上。它兩次經過 (3, 0),分別在 t = ±√3,高度不同:同一個地點,兩個不同的時間。", facts: s => [['t', f(s.lift)], ["x = t²", f(M.X(s.lift))], ["y = t³ − 3t", f(M.Y(s.lift))]] },
  // slope
  sCurve: { text: "再看一次環線。它在某點的斜率來自 x 與 y 隨時間變化的快慢,而不是來自公式 y = f(x),因為這條曲線沒有這樣的公式。", facts: s => [['t', f(s.slope)], ["(x, y)", pt(M.X(s.slope), M.Y(s.slope))]] },
  sTangent: { text: "移動點處的切線。它的斜率是 (dy/dt)/(dx/dt);在 dy/dt = 0 處呈水平,在 dx/dt = 0 處呈鉛直。", facts: s => [['dy/dt', f(M.DY(s.slope))], ['dx/dt', f(M.DX(s.slope))], ['dy/dx', Math.abs(M.DX(s.slope)) < 1e-6 ? "未定義(垂直)" : f(M.slope(s.slope))]] },
  sRates: { text: "水平變化量 dx/dt 與垂直變化量 dy/dt,均為每單位時間,按比例繪出。它們的比值就是斜率;時間單位會約掉。", facts: s => [["dx/dt = 2t", f(M.DX(s.slope))], ["dy/dt = 3t² − 3", f(M.DY(s.slope))]] },
  sSpecial: { text: "水平切線在 (1, 2) 與 (1, −2),此處 dy/dt = 0(t = ∓1)且 dx/dt ≠ 0。鉛直切線在原點,此處 dx/dt = 0(t = 0)且 dy/dt = −3 ≠ 0。", facts: () => [["t = −1", "dy/dt = 0,dx/dt = −2"], ["t = 1", "dy/dt = 0,dx/dt = 2"], ["t = 0", "dx/dt = 0,dy/dt = −3"]] },
  // concave
  cUp: { text: "0 < t ≤ 2 所描繪的那一半。這裡 d²y/dx² = 3(t² + 1)/(4t³) > 0:曲線向上彎,位於切線上方。", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave > 1e-3 ? f(M.d2(s.concave), 3) : "(另一半上的點)"]] },
  cDown: { text: "−2 ≤ t < 0 所描繪的那一半,是紅色那一半對 x 軸的鏡像。這裡 t³ < 0,所以 d²y/dx² < 0:凹向下。", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave < -1e-3 ? f(M.d2(s.concave), 3) : "(另一半上的點)"]] },
  cTangent: { text: "切線隨著點的移動而轉動。d²y/dx² 衡量斜率每單位 x 變化得多快:斜率對 t 的變化率,除以 dx/dt。", facts: s => [['t', f(s.concave)], ['dy/dx', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.slope(s.concave))], ["d/dt (dy/dx)", f(1.5 + 1.5 / s.concave ** 2)], ['d²y/dx²', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.d2(s.concave), 3)]] },
  // arc
  aLoop: { text: "從 t = −√3 到 t = √3 的迴圈:它從 (3, 0) 出發,也回到 (3, 0),中間恰好描繪一次。它的長度要用計算機對速率積分來求。", facts: () => [['length', f(M.LOOP_L, 4)], ['integrand', "√(4t² + (3t² − 3)²)"]] },
  aChords: { text: "在 t 等間距的點之間連成的直線弦。每一條長度為 √(Δx² + Δy²);直線是最短路徑,所以總和永遠略小於曲線長度,弦越短就越接近。", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["短少了", f(M.LOOP_L - M.chordLen(s.arc), 4)]] },
  // vec
  vCurve: { text: "質點沿著 r(t) = ⟨t², t³ − 3t⟩ 運動,−2 ≤ t ≤ 2。", facts: s => [['t', f(s.vec)], ['r(t)', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`]] },
  vPos: { text: "位置向量,從原點指向質點。它的分量是 x(t) 與 y(t)。", facts: s => [['r', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`], ["與原點的距離", f(Math.hypot(M.X(s.vec), M.Y(s.vec)))]] },
  vVel: { text: "速度 r′(t),從質點處畫出。永遠與路徑相切;它的長度就是速率。", facts: s => [['v', `⟨${f(M.DX(s.vec))}, ${f(M.DY(s.vec))}⟩`], ["速率 |v|", f(M.speed(s.vec))], ["v 的斜率", Math.abs(M.DX(s.vec)) < 1e-6 ? 'vertical' : f(M.slope(s.vec))]] },
  vAcc: { text: "加速度 v′(t)。它指向路徑彎曲的內側。當它在 v 方向上有分量(a · v > 0)時,質點加速;與 v 反向時,質點減速。", facts: s => { const t = s.vec, dot = M.DX(t) * 2 + M.DY(t) * 6 * t; return [['a', `⟨2, ${f(M.D2Y(t))}⟩`], ["a · v", f(dot)], ["速率為", dot > 1e-6 ? 'increasing' : dot < -1e-6 ? 'decreasing' : "瞬間維持不變"]]; } },
  // integ
  iPath: { text: "精確位置 r(t) = ⟨t − sin t, 1 − cos t⟩ = r(0) + ∫₀ᵗ v dt,其中 r(0) = ⟨0, 0⟩。", facts: () => [['r(π)', "⟨π, 2⟩ = ⟨3.142, 2⟩"], ['r(2π)', "⟨2π, 0⟩ = ⟨6.283, 0⟩"]] },
  iSteps: { text: `每個箭頭是 v(tₖ)·Δt:一小段時間中點的速度乘以時間間隔。首尾相接後加總成位移,等於同時對每個分量做黎曼和。`, facts: s => { const k = Math.min(Math.floor(s.integ), M.STEPS), [x, y] = M.sumPath(k)[k]; return [["已走的步數", `${k} of ${M.STEPS}`], ['sum', `⟨${f(x, 3)}, ${f(y, 3)}⟩`], ["精確的 r(t)", `⟨${f(M.CX(k * M.CT1 / M.STEPS), 3)}, ${f(M.CY(k * M.CT1 / M.STEPS), 3)}⟩`]]; } },
  iEnds: { text: "起點 r(0) 是初始條件:v 的積分只給出位置的變化量。空心圓標示 r(π) = ⟨π, 2⟩ 與 r(2π) = ⟨2π, 0⟩。", facts: () => [['r(0)', '⟨0, 0⟩'], ["∫₀^π v dt", "⟨π, 2⟩"], ["∫₀^2π v dt", "⟨2π, 0⟩"]] },
  // wheel
  wWheel: { text: "半徑為 1 的輪子無滑動滾動:輪心每秒向右移動 1 單位,同時每秒轉 1 弧度。輪心位於 (t, 1)。", facts: s => [['t', f(s.wheel)], ['hub', pt(s.wheel, 1)]] },
  wTrace: { text: "目前已描出的擺線。一個拱形 0 ≤ t ≤ 2π 的長度為 8,而它的兩端只相距 2π ≈ 6.283。", facts: s => [["目前路徑長", f(M.cdist(s.wheel), 3)], ["目前的位移", f(Math.hypot(M.CX(s.wheel), M.CY(s.wheel)), 3)]] },
  wPoint: { text: "輪緣上的點。接觸地面時它的速度為零:滾動輪子的最底端瞬間靜止。", facts: s => [['r(t)', `⟨${f(M.CX(s.wheel))}, ${f(M.CY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))]] },
  wVel: { text: "速度 ⟨1 − cos t, sin t⟩。它的長度 2|sin(t/2)| 在地面為 0,在最高點為 2。", facts: s => [['v', `⟨${f(M.CVX(s.wheel))}, ${f(M.CVY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))], ['moving', M.CVY(s.wheel) > 1e-3 ? "向右上" : M.CVY(s.wheel) < -1e-3 ? "向右下" : M.cspeed(s.wheel) > 1e-3 ? "向右、水平" : "靜止"]] },
  wAcc: { text: "加速度 ⟨sin t, cos t⟩:長度永遠是 1,永遠指向輪心。以速度三分之四的比例尺繪出。", facts: s => [['a', `⟨${f(M.CAX(s.wheel))}, ${f(M.CAY(s.wheel))}⟩`], ['|a|', '1.00']] },
  // polar
  pCurve: { text: "心臟線 r = 2 + 2 cos θ,隨 θ 從 0 變到 2π 逐步描出。它在 θ = π 時碰到極點一次,此時 r = 0。", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))]] },
  pRay: { text: "與正 x 軸夾角為 θ 的射線,以及射線上距離為 r 的點:x = r cos θ,y = r sin θ。", facts: s => [['θ', `${f(s.polar)} rad`], ['r', f(M.R(s.polar))], ["(x, y)", pt(M.PX(s.polar), M.PY(s.polar))]] },
  pGraph: { text: "同一個函數 r = 2 + 2 cos θ 畫在一般座標軸上:橫軸是 θ,縱軸是 r。每個高度就是極座標圖中射線的長度。", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))], ['dr/dθ', f(M.DR(s.polar))]] },
  // pslope
  qCurve: { text: "心臟線,x = (2 + 2 cos θ) cos θ,y = (2 + 2 cos θ) sin θ:以 θ 為參數的參數式曲線。", facts: s => [['θ', f(s.pslope)], ["(x, y)", pt(M.PX(s.pslope), M.PY(s.pslope))]] },
  qTangent: { text: "移動點處的切線,斜率為 (dy/dθ)/(dx/dθ)。在極點(θ = π)兩者都是 0:這個公式在尖點處求不出切線斜率。", facts: s => [['dx/dθ', f(M.DXT(s.pslope))], ['dy/dθ', f(M.DYT(s.pslope))], ['dy/dx', Math.abs(M.DXT(s.pslope)) < 1e-6 ? 'undefined' : f(M.pslope(s.pslope))]] },
  qRay: { text: "指向該點的射線,以及沿射線方向的箭頭 dr/dθ:r 增大時向外,r 減小時向內。它並不表示切線指向哪個方向。", facts: s => [['r', f(M.R(s.pslope))], ['dr/dθ', f(M.DR(s.pslope))], ["所以該點", M.DR(s.pslope) > 1e-6 ? "正遠離極點" : M.DR(s.pslope) < -1e-6 ? "正靠近極點" : "瞬間與極點距離不變"]] },
  qSpecial: { text: "θ = π/3:r = 3,dy/dθ = 0,最上方有水平切線。θ = π/2:r = 2,斜率 (−2)/(−2) = 1。", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}),斜率為 0`], ["θ = π/2", "(0, 2),斜率為 1"]] },
  // parea
  rCurve: { text: "整個心臟線:½∫₀^2π (2 + 2 cos θ)² dθ = 6π。", facts: () => [['area', `6π ≈ ${f(M.AFULL, 3)}`]] },
  rRegion: { text: "射線從 θ = 0 掃到 θ = π/2,向外到心臟線所圍成的區域。", facts: () => [['area', `3π/2 + 4 ≈ ${f(M.AQ, 4)}`]] },
  rWedges: { text: "每個楔形是一個扇形,半徑為該小段中間角度處的 r:面積 ½r²Δθ。楔形的總和就是 ½∫r² dθ 的黎曼和。", facts: s => { const n = M.WEDGE_NS[s.parea]; return [['wedges', `${n}`], ["Δθ", f(Math.PI / 2 / n, 4)], ['sum', f(M.wedgeSum(n), 4)], ['exact', f(M.AQ, 4)]]; } },
  // between
  bOuter: { text: "在 −π/3 < θ < π/3 時,心臟線是外側曲線,此時 2 + 2 cos θ > 3。", facts: s => [['θ', f(s.between)], ['R', f(M.R(s.between))]] },
  bInner: { text: "圓 r = 3,是這個區域的內側邊界。", facts: () => [['r', '3']] },
  bMeet: { text: "令兩者相等:2 + 2 cos θ = 3,cos θ = ½,θ = ±π/3。這就是積分的上下限。", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 2)}, ${f(M.PY(M.THT), 3)})`], ["θ = −π/3", `(${f(M.PX(-M.THT), 2)}, ${f(M.PY(-M.THT), 3)})`]] },
  bRegion: { text: "由 θ = −π/3 開始的射線掃過:每個細楔形是 ½(R² − r²)Δθ,即外側扇形減去內側扇形。", facts: s => [['θ', f(s.between)], ["R² − r²", f(M.R(s.between) ** 2 - 9)], ["目前累積的面積", f(M.abSoFar(s.between), 3)], ['total', `(9√3 − 2π)/2 ≈ ${f(M.AB, 3)}`]] },
};
