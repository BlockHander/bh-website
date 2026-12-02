// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const deg = x => `${x.toFixed(1)}°`;
const n = M.N_GLASS, ex = M.prismPath(M.NRED, M.PR_EX), exB = M.prismPath(M.NBLUE, M.PR_EX);

export const PAGES = [
  {
    kicker: "第 1 章", title: "光與光線", sub: "速率、折射率，以及光所走的路徑",
    body: `
      <p class="lede">從 A 到 B，光有很多條可想像的路徑，但它只走其中一條。越過空氣與玻璃的交界時，這條路徑會彎折。</p>
      <p>圖中，一條試探路徑從空氣中的 A 到玻璃中的 B，穿過表面上一個來回滑動的點。下方的圖把每一段的長度加起來，並依光在該處移動得多慢來加權。光實際走的路徑，就位於那條曲線的最低點。</p>
      <p>本章就從這一個想法建立幾何光學。光在材料中以 <i>c</i>/<i>n</i> 的速率傳播；它沿著所需時間最短的路徑前進（費馬原理）；由此得出反射定律、司乃耳定律、光纖中的全反射，以及稜鏡把白光展開成各種顏色。</p>
      <p>光線是沿著光傳播方向畫出的線。只要光遇到的物體與開口遠大於它的波長（幾百奈米），光線就能把光描述得很好。第 5 到 7 章處理波動的圖像，用於不符合這個條件的時候。</p>
`,
    cam: { target: [ST.snell, -2.4, 0], az: 0, el: 6, dist: 48 }, lit: 'sPath', look: {}, scene: 'snell',
    fig: "所需時間最短的路徑",
  },
  {
    kicker: '1.1', title: "光速與折射率", sub: "在玻璃中較慢，頻率不變",
    body: `
      <p class="lede">在真空中，所有的光都以 <i>c</i> = 299 792 458 m/s 傳播，這是精確值（自 1983 年起，公尺就由它來定義）。在材料中，光較慢，慢的倍數稱為<b>折射率</b>：</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>空氣的 <i>n</i> = 1.0003，對大多數工作而言已接近 1；水 ${M.N_WATER}；一般玻璃約 ${n.toFixed(2)}；鑽石 ${M.N_DIAMOND}。在折射率為 ${n.toFixed(2)} 的玻璃中，光以</p>
      <div class="eq">${tex(String.raw`v = \frac{c}{n} = ${st(M.vIn(n))}\ \text{m/s}`)}</div>
      <p>波進入玻璃時，它的<b>頻率不變</b>：每個抵達表面的波峰，會在內部產生一個波峰，所以波峰離開表面的頻率與抵達時相同。同樣頻率但速度較慢的波峰靠得更近，所以波長以相同的倍數縮短：</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{\lambda_0}{n} = \frac{${M.LAM0}\ \text{nm}}{${n.toFixed(2)}} = ${M.lamIn(n).toFixed(0)}\ \text{nm}, \qquad f = \frac{c}{\lambda_0} = ${st(M.FREQ)}\ \text{Hz}`)}</div>
      <p>圖中按比例畫出這一點：空氣中的紅色波與玻璃中的藍色波在表面處一起起伏，玻璃中在空氣中一個波長的空間裡容納了 1.5 個波長。顏色屬於頻率，所以紅光在水下看起來仍是紅色。</p>
      <p>光穿過厚度為 <i>d</i> 的玻璃所需的時間，與穿過 <i>nd</i> 的真空相同。這個乘積，即<b>光程</b> <i>nd</i>，就是接下來兩頁要使它最小的量。</p>
`,
    cam: { target: [ST.index, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'idxIn', look: {}, scene: 'index',
    fig: "進入玻璃的波",
  },
  {
    kicker: '1.2', title: "費馬原理與反射", sub: "經過鏡面的最短路徑",
    body: `
      <p class="lede"><b>費馬原理</b>（1662）：光在兩點之間沿著所需時間最短的路徑前進；更精確地說，是當路徑被輕微推動時，時間（到一階）不變的路徑。</p>
      <p>取一個光源 <i>A</i> 與鏡面上方的一隻眼睛 <i>B</i>。在同一種材料中，時間最短就是長度最短。圖中，一條試探路徑在 <i>P</i> 碰到鏡面，下方的圖畫出 <i>P</i> 滑動時它的長度。最短的是 ${M.FMIN.toFixed(2)} 單位，在 <i>x</i> = ${f(M.FX, 0)}。</p>
      <p>找到它的訣竅：把 <i>A</i> 對鏡面做反射。從 <i>A</i> 到 <i>P</i> 的每條路徑，長度都等於從 <i>A</i> 的像到 <i>P</i> 的虛線，所以到 <i>B</i> 的最短路徑就是從像出發的直線，它在</p>
      <div class="eq">${tex(String.raw`x_P = \frac{x_A y_B + x_B y_A}{y_A + y_B} = ${f(M.FX, 0).replace('−', '-')}`)}</div>
      <p>穿過鏡面，其中 <i>A</i> = (${f(M.FA.x, 0)}, ${M.FA.y})、<i>B</i> = (${M.FB.x}, ${M.FB.y})；路徑長度等於那條直線的長度，√(${M.FB.x - M.FA.x}² + ${M.FA.y + M.FB.y}²) = ${M.FMIN.toFixed(2)}。</p>
      <p>直線與鏡面在兩側所成的角相等，於是得到<b>反射定律</b>：入射角等於反射角，兩者都從法線量起，而入射光線、法線與反射光線在同一平面上。</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>亞歷山卓的海龍在一世紀就證明了鏡面的這項最短路徑性質。平面鏡成像（第 2 章）也是用同樣的鏡像訣竅。</p>
`,
    cam: { target: [ST.fermat, -1.4, 0], az: 0, el: 6, dist: 46 }, lit: 'fPath', look: {}, scene: 'fermat',
    fig: "經過鏡面的最短路徑",
  },
  {
    kicker: '1.3', title: "司乃耳定律", sub: "跨越交界的最短時間路徑",
    body: `
      <p class="lede">從空氣中的 <i>A</i> 到玻璃中的 <i>B</i>，直線並不是最快的路徑。在光較快的空氣中多走一點，並縮短在玻璃中的距離，是划算的，就像救生員先沿著海灘跑一段再下水游泳。</p>
      <p>沿一條路徑所需的時間，是它的光程除以 <i>c</i>，所以光使 <i>n</i><sub>1</sub>·<i>AP</i> + <i>n</i><sub>2</sub>·<i>PB</i> 最小。令它對 <i>x</i> 的導數為零，得到 (<i>x</i> − <i>x</i><sub>A</sub>)/<i>AP</i> = sin θ<sub>1</sub> 與 (<i>x</i><sub>B</sub> − <i>x</i>)/<i>PB</i> = sin θ<sub>2</sub>，所以</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>這就是<b>司乃耳定律</b>，984 年由巴格達的伊本・薩爾發現，1621 年又由威理博・司乃耳再次發現。圖中，最小光程是 ${M.SMIN.toFixed(2)} 單位，而直線是 ${M.SSTRAIGHT.toFixed(2)}，它在 <i>x</i> = ${M.SX.toFixed(2)} 處穿過，此處</p>
      <div class="eq">${tex(String.raw`${M.N1.toFixed(2)} \sin ${M.anglesAt(M.SX)[0].toFixed(1)}^\circ = ${M.N2.toFixed(2)} \sin ${M.anglesAt(M.SX)[1].toFixed(1)}^\circ`)}</div>
      <p>光進入較慢的材料（<i>n</i> 較大）時，向法線<b>偏折</b>；離開時，則偏離法線。一條與法線夾 ${M.SNELL_EX.th1}° 射到玻璃的光線，會繼續以</p>
      <div class="eq">${tex(String.raw`\theta_2 = \sin^{-1}\!\left(\frac{${M.N_AIR.toFixed(2)} \sin ${M.SNELL_EX.th1}^\circ}{${n.toFixed(2)}}\right) = ${M.SNELL_EX2.toFixed(1)}^\circ`)}</div>
      <p>在每個交界處也有一些光反射，θ<sub>r</sub> = θ<sub>1</sub>；垂直入射到玻璃時約為 4%（第 7 章會給出各種量）。</p>
`,
    cam: { target: [ST.snell, -1.8, 0], az: 0, el: 6, dist: 46 }, lit: 'sNormal', look: {}, scene: 'snell',
    fig: "由最短時間導出司乃耳定律",
  },
  {
    kicker: '1.4', title: "全反射與光纖", sub: "被困在玻璃中的光",
    body: `
      <p class="lede">光從折射率較高的介質進入較低的介質時，會偏離法線。在<b>臨界角</b> θ<sub>c</sub>，折射光線會貼著表面前進（θ<sub>2</sub> = 90°）；超過這個角度，完全沒有光能射出，表面把光全部反射回去。</p>
      <div class="eq">${tex(String.raw`\sin\theta_c = \frac{n_2}{n_1} \qquad (n_1 > n_2)`)}</div>
      <p>從玻璃（${n.toFixed(2)}）射入空氣，θ<sub>c</sub> = ${deg(M.CRIT_GLASS)}；從水 ${deg(M.CRIT_WATER)}；從鑽石只有 ${deg(M.CRIT_DIAMOND)}，這就是為什麼切割過的鑽石會困住光，再從頂部射出。全反射比任何金屬鏡都更完全，金屬鏡會吸收幾個百分比。</p>
      <p><b>光纖</b>是被折射率稍低的包層包住的玻璃纖芯；這裡是 ${M.CORE} 與 ${M.CLAD}。光射到纖芯管壁的角度超過 θ<sub>c</sub> = ${deg(M.CRIT_FIBER)} 時，就會一次又一次地反彈而留在纖芯內。入射端面的司乃耳定律把這件事轉成光纖所接受的光錐，也就是它的<b>數值孔徑</b>：</p>
      <div class="eq">${tex(String.raw`\text{NA} = \sin\theta_{\max} = \sqrt{n_1^2 - n_2^2} = ${M.NA.toFixed(3)}`)}</div>
      <p>所以光纖能接收與軸夾角最大 θ<sub>max</sub> = ${M.ACCEPT.toFixed(1)}° 以內的光。</p>
      <p>圖中，入射角從 ${M.FIB.lo}° 掃到 ${M.FIB.hi}°。在光錐內，光線被導引沿著光纖前進；超過 ${M.ACCEPT.toFixed(1)}° 時，它以小於臨界角的角度射到管壁，漏進包層。長距離光纖傳送 1550 nm 的紅外線，矽在這個波長吸收最少，每公里損失約 0.2 dB：走約 15 km 後，光會剩一半。</p>
`,
    cam: { target: [ST.fiber - 3.2, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'fGuided', look: {}, scene: 'fiber',
    fig: "由光纖導引的光",
  },
  {
    kicker: '1.5', title: "色散與稜鏡", sub: "折射率隨顏色而異",
    body: `
      <p class="lede">玻璃的折射率不是一個固定的數：越往藍光越大。於是司乃耳定律對每種顏色彎折的量都不同，白光就展開成光譜。這就是<b>色散</b>，牛頓在 1666 年用稜鏡研究過它。</p>
      <p>玻璃製造商在三條標準譜線上標示折射率：藍色的氫 F 線（${M.LINES.F} nm）、黃色的氦 d 線（${M.LINES.d} nm）與紅色的氫 C 線（${M.LINES.C} nm）。圖中的高折射率火石玻璃 N-SF11，<i>n</i><sub>F</sub> = ${M.NBLUE.toFixed(4)}，<i>n</i><sub>d</sub> = ${M.ND.toFixed(4)}，<i>n</i><sub>C</sub> = ${M.NRED.toFixed(4)}。<b>阿貝數</b>衡量一種玻璃色散得有多少：</p>
      <div class="eq">${tex(String.raw`V_d = \frac{n_d - 1}{n_F - n_C} = \frac{${(M.ND - 1).toFixed(4)}}{${(M.NBLUE - M.NRED).toFixed(4)}} = ${M.abbe(M.SF11).toFixed(1)}`)}</div>
      <p>冕牌玻璃 N-BK7 的 <i>V</i><sub>d</sub> ≈ ${M.abbe(M.BK7).toFixed(0)}，所以它分散顏色的程度約少 ${(M.abbe(M.BK7) / M.abbe(M.SF11)).toFixed(1)} 倍。</p>
      <p>頂角為 <i>A</i> 的稜鏡，使光線偏轉一個<b>偏向角</b> δ。光線對稱地穿過稜鏡時偏向角最小，而這個最小值直接給出折射率：</p>
      <div class="eq">${tex(String.raw`n = \frac{\sin\frac{A + \delta_{\min}}{2}}{\sin\frac{A}{2}}`)}</div>
      <p>反過來，這個稜鏡在黃光下的最小偏向角是 δ<sub>min</sub> = 2 sin⁻¹(${M.ND.toFixed(4)} × sin 30°) − 60° = ${M.minDev(M.ND).toFixed(2)}°。</p>
      <p>在這個稜鏡上以 ${M.PR_EX}° 入射時，紅光偏轉 ${deg(ex.dev)}，藍光偏轉 ${deg(exB.dev)}：展開成寬 ${deg(exB.dev - ex.dev)} 的扇形。雨滴對水也做同樣的事，彩虹就是這樣把陽光分開的。</p>
`,
    cam: { target: [ST.prism + 2.2, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pBlue', look: {}, scene: 'prism',
    fig: "稜鏡把白光展開",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  idxGlass: { text: `折射率為 ${n.toFixed(2)} 的玻璃。光以 c/n 穿過它，所以在真空中容納一個波長的長度裡，它容納 ${n.toFixed(2)} 個波長。`, facts: () => [['n', n.toFixed(2)], ['v', `${sci(M.vIn(n))} m/s`]] },
  idxAir: { text: `空氣中的波（n ≈ 1），畫在 ${M.LAM0} nm。它的波峰以 c 向右移動。`, facts: () => [['λ₀', `${M.LAM0} nm`], ['f', `${sci(M.FREQ)} Hz`]] },
  idxIn: { text: "玻璃中的同一列波：頻率相同，所以顏色相同，但速度較慢，所以波峰靠得更近。", facts: () => [['λ', `${M.lamIn(n).toFixed(0)} nm`], ['f', `${sci(M.FREQ)} Hz`], ['v', `${sci(M.vIn(n))} m/s`]] },
  fMirror: { text: "沿著板子底部的一面平面鏡。從 A 來的光經過鏡上一點到達 B。", facts: () => [['A', `(${M.FA.x}, ${M.FA.y})`], ['B', `(${M.FB.x}, ${M.FB.y})`]] },
  fPath: { text: "從 A 到鏡上的 P 再到 B 的一條試探路徑。光走最短的那一條，也就是與法線的夾角相等之處。", facts: s => fx(s, 'fermat', c => { const x = M.fermatX(c), [a, b] = M.angleRefl(x); return [["P 的 x", f(x, 2)], ['length', M.pathRefl(x).toFixed(2)], ['θi', deg(a)], ['θr', deg(b)]]; }) },
  fImage: { text: "A 的像，在鏡後的距離與 A 在鏡前的距離相同。從 A 到 P 的路徑，長度等於從像到 P 的虛線，所以到 B 的最短路徑，就沿著從像出發的直線。", facts: () => [["最短長度", M.FMIN.toFixed(2)], ["在 x", f(M.FX, 0)]] },
  fPlot: { text: "從 A 到 P 再到 B 的路徑長度，與 P 位置的關係。圓點是目前的路徑；藍色圓點是最小的，也就是光所走的那一條。", facts: s => fx(s, 'fermat', c => [['length', M.pathRefl(M.fermatX(c)).toFixed(2)], ['least', M.FMIN.toFixed(2)]]) },
  sGlass: { text: `折射率為 ${M.N2.toFixed(2)} 的玻璃，在表面之下。光在這裡較慢，所以每一單位路徑算作 ${M.N2.toFixed(2)} 倍。`, facts: () => [['n', M.N2.toFixed(2)]] },
  sPath: { text: "從空氣中的 A 到表面上的 P 再到玻璃中的 B 的一條試探路徑。光走時間最短的那一條：光程 n₁·AP + n₂·PB 最小。", facts: s => fx(s, 'snell', c => { const x = M.snellX(c); return [["P 的 x", f(x, 2)], ["光程", M.opl(x).toFixed(3)], ['least', M.SMIN.toFixed(3)]]; }) },
  sNormal: { text: "P 處的法線，以及從它量起的各個角。在最短路徑上，n₁ sin θ₁ 等於 n₂ sin θ₂。", facts: s => fx(s, 'snell', c => { const [a, b] = M.anglesAt(M.snellX(c)); return [['θ₁', deg(a)], ['θ₂', deg(b)], ["n₁ sin θ₁", (M.N1 * M.sind(a)).toFixed(3)], ["n₂ sin θ₂", (M.N2 * M.sind(b)).toFixed(3)]]; }) },
  sPlot: { text: "光程與路徑穿過表面位置的關係。最小的，藍色那一點，就是光所走的路徑。", facts: () => [["最小於 x", M.SX.toFixed(2)], ["光程", M.SMIN.toFixed(3)], ["直線", M.SSTRAIGHT.toFixed(3)]] },
  fCore: { text: `纖芯，折射率 ${M.CORE}。光依靠管壁處的全反射沿著它前進。`, facts: () => [['n₁', `${M.CORE}`], ["臨界角", deg(M.CRIT_FIBER)]] },
  fClad: { text: `包層，折射率 ${M.CLAD}，比纖芯略低，使纖芯管壁在超過臨界角時發生全反射。`, facts: () => [['n₂', `${M.CLAD}`]] },
  fCone: { text: "接收光錐：在與軸夾角此角度以內進入端面的光會被導引；超過就漏出去。", facts: () => [['NA', M.NA.toFixed(3)], ['half-angle', deg(M.ACCEPT)]] },
  fIn: { text: "空氣中的光線，以與軸夾角 θ 射到端面中心。", facts: s => fx(s, 'fiber', c => [['θ', deg(M.fiberIn(c))], ['limit', deg(M.ACCEPT)]]) },
  fGuided: { text: "纖芯內的光線。它以 90° 減去它與軸夾角的角度射到管壁；超過臨界角時發生全反射。", facts: s => fx(s, 'fiber', c => { const a = M.fiberIn(c); return [["與軸的夾角", deg(M.insideOf(a))], ["在管壁處", deg(M.wallOf(a))], ['guided', a <= M.ACCEPT ? 'yes' : "不行：漏出"]]; }) },
  prism: { text: `高折射率火石玻璃（Schott N-SF11）做成的正三角稜鏡，頂角 ${M.APEX}°。`, facts: () => [["n_C（紅）", M.NRED.toFixed(4)], ["<i>n</i><sub>d</sub>", M.ND.toFixed(4)], ["n_F（藍）", M.NBLUE.toFixed(4)]] },
  pWhite: { text: "白光：所有可見光的波長混在一起，射到左面。", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
  pRed: { text: "紅光（656 nm）。玻璃對它的折射率最低，所以它偏折得最少。", facts: s => fx(s, 'prism', c => [['n', M.NRED.toFixed(4)], ['deviation', deg(M.prismPath(M.NRED, M.prismIn(c)).dev)]]) },
  pBlue: { text: "藍光（486 nm）。折射率較高，所以它偏折得較多。", facts: s => fx(s, 'prism', c => [['n', M.NBLUE.toFixed(4)], ['deviation', deg(M.prismPath(M.NBLUE, M.prismIn(c)).dev)]]) },
  pNormal: { text: "光進入處那個面的法線，以及從它量起的入射角。", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
};
