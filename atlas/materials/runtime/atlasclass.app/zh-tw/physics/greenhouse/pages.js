// The chapter, page by page (IB Physics B.2, the greenhouse effect): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 3.83 × 10²⁶ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const W2 = x => `${x.toFixed(0)} W/m²`;
const S = M.SUN, Ea = M.EARTH, al = Ea.albedo;

export const PAGES = [
  {
    kicker: "第 20 章", title: "溫室效應", sub: "輻射進，輻射出",
    body: `
      <p class="lede">陽光傾瀉穿過空氣，使地面變暖。溫暖的地面反過來也發光，發的是紅外線，而這些光有很大一部分永遠到不了太空：空氣中的幾種氣體吸收了它，並把一部分送回地面。</p>
      <p>圖中，紅色的小珠是射入的陽光；藍色的小珠是紅外線，從地表升起，被空氣層捕獲，再向上與向下重新發射。結果地表比完全沒有空氣時暖，大約暖 ${f(Ea.Tobs - M.T_BARE, 0)} K。</p>
      <p>本章面向 IB 物理，從各個組成部分搭建這幅圖景：每個溫暖的物體如何輻射、黑體輻射的定律、發射率與反照率、到達地球的陽光、行星的能量平衡、溫室氣體如何吸收紅外線，以及增加更多溫室氣體會怎樣。</p>`,
    cam: { target: [ST.atmos, 0.7, 0], az: 12, el: 10, dist: 38 }, lit: 'irPaths', look: {}, scene: 'atmos',
    fig: "陽光進入，紅外線被截留",
  },
  {
    kicker: "B.2 · IB Physics", title: "熱輻射與黑體", sub: "一切溫暖的東西都會發光",
    body: `
      <p class="lede">每個高於絕對零度的物體都發射電磁輻射。它的帶電粒子隨熱運動抖動，而加速的電荷會輻射。這就是<b>熱輻射</b>。</p>
      <p>越熱的物體發射得越多，波長也越短。幾百克耳文的爐圈只發出紅外線，你能感覺到卻看不見；再加熱，它發出暗紅色的光，然後是橙色。人、地面與海洋，在約 300 K 時，幾乎完全在紅外波段發射。</p>
      <p>物體也會吸收落在它上面的輻射。<b>黑體</b>是一種理想的物體，它吸收落在它上面的<i>所有</i>輻射，在每個波長上都是如此，不反射任何輻射。它也是可能的最佳發射體：在給定的溫度下，沒有哪個表面輻射得更多。它發射的輻射只取決於它的溫度，而不取決於它由什麼構成。</p>
      <p>封閉空腔壁上的一個小孔，非常接近黑體。進入的光在裡面反彈，每次反彈都被吸收一點，然後才可能再找到那個孔。</p>
      <p><b>例子。</b>如果內壁每次反彈吸收一半的光，那麼經過 ${M.CAV.bounces} 次反彈後，剩下的比例是 (½)<sup>${M.CAV.bounces}</sup> = 1/${1 / M.CAV_LEFT}，約 ${f(100 * M.CAV_LEFT)}%。幾乎沒有東西能再出來：這個孔看起來是黑的。加熱空腔，這個孔就發出只由壁溫決定的輻射。</p>
      <p>太陽在約 ${S.T} K 時接近黑體。地球表面在約 ${Ea.Tobs} K 時，在紅外波段表現得像一個黑體。</p>`,
    cam: { target: [ST.body + 0.2, 0.2, 0], az: 14, el: 10, dist: 26 }, lit: 'ray', look: {}, scene: 'body',
    fig: "一個空腔困住一束光",
  },
  {
    kicker: "B.2 · IB Physics", title: "史特凡–波茲曼定律", sub: "功率與溫度的四次方成正比",
    body: `
      <p class="lede">黑體在所有波長上輻射的總功率，與它的表面積與絕對溫度的四次方成正比：</p>
      <div class="eq">${tex(String.raw`L = \sigma A T^4`)}</div>
      <p><i>L</i> 是發射的功率（對恆星來說是它的<b>光度</b>），<i>A</i> 是它的表面積，<i>T</i> 以克耳文計，σ = ${sci(M.SIGMA)} W m<sup>−2</sup> K<sup>−4</sup> 是<b>史特凡-波茲曼常數</b>。四次方的變化很陡：溫度加倍，功率就升到原來的 2<sup>4</sup> = 16 倍。</p>
      <p><b>例子。</b>一個半徑 ${f(M.BALL.r * 100)} cm 的黑球保持在 ${M.BALL.hi} K。它的面積是 4π<i>r</i><sup>2</sup> = ${f(M.BALL_A, 4)} m²，所以</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= (${tsci(M.SIGMA)})(${f(M.BALL_A, 4)})(${M.BALL.hi})^4 \\ &= ${f(M.BALL_P, 0)}\ \text{W}\end{aligned}`)}</div>
      <p>在 ${M.BALL.lo} K，即溫度減半時，它輻射 ${f(M.BALL_P_LO)} W，是原來的十六分之一。</p>
      <p><b>例子。</b>太陽的半徑為 ${sci(S.R)} m，表面溫度為 ${S.T} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \sigma (4\pi R^2) T^4 \\ &= (${tsci(M.SIGMA)})\,4\pi(${tsci(S.R)})^2(${S.T})^4 \\ &= ${tsci(M.SUN_L)}\ \text{W}\end{aligned}`)}</div>
      <p>物體也會吸收周圍環境的輻射。溫度為 <i>T</i> 的黑體處在溫度為 <i>T</i><sub>s</sub> 的環境中，淨損失功率的速率為 σ<i>A</i>（<i>T</i><sup>4</sup> − <i>T</i><sub>s</sub><sup>4</sup>），兩個溫度相等時它為零。</p>`,
    cam: { target: [ST.sb - 1.2, 0.1, 0], az: 6, el: 6, dist: 32 }, lit: 'rays', look: {}, scene: 'sb',
    fig: "溫度加倍，功率變為十六倍",
  },
  {
    kicker: "B.2 · IB Physics", title: "韋恩位移定律", sub: "越熱的物體，峰值波長越短",
    body: `
      <p class="lede">黑體並不是在所有波長上均等地輻射。它的光譜從短波長處幾乎為零上升到一個峰值，然後沿著一條長長的尾巴下降。</p>
      <p>隨著溫度升高，曲線在每個波長上都變大（它的面積，即每平方米的總功率，是 σ<i>T</i><sup>4</sup>），峰值移向更短的波長。<b>韋恩位移定律</b>給出峰值：</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max}\,T = b = 2.9 \times 10^{-3}\ \text{m K}`)}</div>
      <p><b>例子。</b>太陽，${S.T} K:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{2.9 \times 10^{-3}}{${S.T}} = ${tsci(M.LMAX_SUN)}\ \text{m} = ${f(M.LMAX_SUN * 1e9, 0)}\ \text{nm}`)}</div>
      <p>這正在可見光波段的中間，太陽的大部分功率位於近紫外與近紅外之間：<b>短波</b>輻射。</p>
      <p>地球表面在 ${Ea.Tobs} K 時，峰值在 2.9 × 10<sup>−3</sup>/${Ea.Tobs} = ${f(M.LMAX_EARTH * 1e6)} µm，深入紅外波段：<b>長波</b>輻射。這兩個光譜幾乎不重疊，而溫室效應正是以這個差別為轉移的。</p>
      <p>反過來讀，峰值給出溫度。光譜峰值在 ${f(M.STAR_LMAX * 1e9, 0)} nm 的恆星，<i>T</i> = 2.9 × 10<sup>−3</sup>/(${sci(M.STAR_LMAX, 1)}) = ${f(M.STAR_T, 0)} K：藍白色。</p>`,
    cam: { target: [ST.planck - 0.5, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'peak', look: {}, scene: 'planck',
    fig: "黑體光譜",
  },
  {
    kicker: "B.2 · IB Physics", title: "發射率與反照率", sub: "真實的表面發射得更少，還會反射一些",
    body: `
      <p class="lede">真實的表面並不是完美的黑體。兩個數說明它們差多少：發射率說明它們發射的，反照率說明它們反射的。</p>
      <p><b>發射率</b> <i>e</i> 是一個表面輻射的功率，除以相同面積的黑體在相同溫度下輻射的功率。它在 0 到 1 之間（黑體為 1），史特凡-波茲曼定律於是變成</p>
      <div class="eq">${tex(String.raw`L = e\sigma A T^4`)}</div>
      <p><b>例子。</b>在 ${M.EM.T} K，黑體輻射 σ<i>T</i><sup>4</sup> = ${W2(M.EM_BLACK)};<i>e</i> = ${f(M.EM.e, 2)} 的灰體輻射 ${f(M.EM.e, 2)} × ${M.EM_BLACK.toFixed(0)} = ${W2(M.EM_GREY)}。好的吸收體就是好的發射體：一個表面吸收某個波長吸收得好，發射它也發射得好。</p>
      <p><b>反照率</b> α 是落在表面上的輻射中被散射（反射）回去、而沒有被吸收的那一部分：</p>
      <div class="eq">${tex(String.raw`\alpha = \frac{\text{total scattered power}}{\text{total incident power}}`)}</div>
      <table class="data">
        <tr><th>表面</th>${M.SURF.map(s => `<td>${s.name}</td>`).join('')}</tr>
        <tr><th>反照率（典型值）</th>${M.SURF.map(s => `<td>${s.a.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p><b>例子。</b>${M.ALB.I} W/m² 的陽光落在新雪上：它散射 ${f(M.SURF[0].a * M.ALB.I, 0)} W/m²，只吸收 ${f((1 - M.SURF[0].a) * M.ALB.I, 0)} W/m²。在海洋上，它吸收 ${f((1 - M.SURF[3].a) * M.ALB.I, 0)} W/m²。</p>
      <p>地球的反照率，在整個行星與全年上平均，約為 ${f(al, 2)}。雲、冰與雪使它升高；海洋與森林使它降低。它隨季節、雲量與緯度而變化。</p>`,
    cam: { target: [ST.albedo - 1.1, -0.3, 0], az: 6, el: 10, dist: 40 }, lit: 'light', look: {}, scene: 'albedo',
    fig: "四種表面，四種反照率",
  },
  {
    kicker: "B.2 · IB Physics", title: "太陽常數", sub: "太陽的功率，散布在一個球面上",
    body: `
      <p class="lede">太陽向各個方向均等地發出它的功率。在距離 <i>d</i> 處，它散布在面積為 4π<i>d</i><sup>2</sup> 的球面上，所以<b>強度</b>（單位面積的功率，也叫視亮度）是</p>
      <div class="eq">${tex(String.raw`I = \frac{L}{4\pi d^2}`)}</div>
      <p>這是一個平方反比定律。距離加倍，同樣的功率穿過四倍的面積：強度是四分之一。</p>
      <p><b>太陽常數</b> <i>S</i> 是在地球到太陽的平均距離 ${sci(S.d, 3)} m 處、正對太陽的表面上、大氣層之上的陽光強度：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S &= \frac{${tsci(S.L)}}{4\pi(${tsci(S.d, 3)})^2} \\ &= ${f(M.S0, 0)}\ \text{W m}^{-2}\end{aligned}`)}</div>
      <p>它並不完全恆定：太陽的輸出在 11 年的週期中變化約 0.1%，地球的距離在一年中變化約 3%。</p>
      <p><b>例子。</b>火星在 ${sci(M.MARS_D, 2)} m 處繞太陽運行。那裡的陽光強度是 ${f(M.S_MARS, 0)} W/m²，是地球的 ${f(M.S_MARS / M.S0, 2)}：（${f(S.d / 1e11, 3)}/${f(M.MARS_D / 1e11, 2)}）<sup>2</sup>。</p>`,
    cam: { target: [ST.solar - 5.2, 0.3, 0], az: 22, el: 12, dist: 30 }, lit: 'square', look: {}, scene: 'solar',
    fig: "平方反比定律",
  },
  {
    kicker: "B.2 · IB Physics", title: "陽光照在一個旋轉的球上", sub: "圓盤接住它，球面分擔它",
    body: `
      <p class="lede">地球依它的橫截面，即面積為 π<i>R</i><sup>2</sup> 的圓盤，攔截陽光：這就是它投下的陰影。但它在自轉，這份能量要分攤到它的整個表面，即面積為 4π<i>R</i><sup>2</sup> 的球面，是前者的四倍。</p>
      <p>所以對整個表面、並對白天與黑夜平均後，陽光的平均強度是太陽常數的四分之一：</p>
      <div class="eq">${tex(String.raw`\frac{S\,\pi R^2}{4\pi R^2} = \frac{S}{4} = \frac{${f(M.S0, 0)}}{4} = ${f(M.S_MEAN, 0)}\ \text{W m}^{-2}`)}</div>
      <p>夜晚的一面什麼也得不到，兩極的陽光是斜射的，而太陽正下方的那一點得到全部的 ${f(M.S0, 0)} W/m²;${f(M.S_MEAN, 0)} W/m² 是平均值。</p>
      <p>其中有一部分 α 被雲、冰與地表直接散射回太空。地球每平方米表面所吸收的是</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = (1 - ${f(al, 2)})(${f(M.S_MEAN, 0)}) = ${f(M.S_ABS, 0)}\ \text{W m}^{-2}`)}</div>
      <p><b>例子。</b>整個地球（<i>R</i> = ${sci(Ea.R, 2)} m）攔截 <i>S</i>π<i>R</i><sup>2</sup> = ${sci(M.P_EARTH, 2)} W 的陽光。</p>`,
    cam: { target: [ST.solar + 6.4, 0, 0], az: 30, el: 12, dist: 19 }, lit: 'disc', look: {}, scene: 'solar',
    fig: "圓盤與球",
  },
  {
    kicker: "B.2 · IB Physics", title: "地球的能量平衡", sub: "吸收等於發射",
    body: `
      <p class="lede">行星的溫度穩定在它從太陽吸收的功率等於它向太空輻射的功率之處。太冷，它輻射的比吸收的少，於是變暖；太熱，它輻射得更多，於是變冷。</p>
      <p>依每平方米表面計算，吸收的陽光 (1 − α)<i>S</i>/4 必須等於發射的紅外線 <i>e</i>σ<i>T</i><sup>4</sup>:</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = e\sigma T^4`)}</div>
      <p><b>例子。</b>把地球當作沒有大氣的黑體（<i>e</i> = 1），但反照率不變：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \left(\frac{${f(M.S_ABS, 1)}}{${tsci(M.SIGMA)}}\right)^{1/4} \\ &= ${f(M.T_BARE, 0)}\ \text{K}\end{aligned}`)}</div>
      <p>那是 ${f(M.T_BARE - 273, 0)} °C：整個星球冰凍。實測的平均地表溫度約為 ${Ea.Tobs} K（${Ea.Tobs - 273} °C），暖 ${f(Ea.Tobs - M.T_BARE, 0)} K。這個差就是大氣的溫室效應。</p>
      <p>${Ea.Tobs} K 的表面輻射 σ<i>T</i><sup>4</sup> = ${W2(M.OUT_OBS)}，比吸收的 ${W2(M.S_ABS)} 多得多。如果從太空看地球的<b>有效發射率</b>是 ${f(M.S_ABS, 0)}/${f(M.OUT_OBS, 0)} = ${f(M.E_EFF, 2)}，這個模型就平衡了：地表的紅外線只有這一部分逃逸出去。</p>
      <p>反照率也很重要：在這個模型中，一個什麼也不反射的地球，溫度將是 ${f(M.T_NOALB, 0)} K。</p>`,
    cam: { target: [ST.balance - 0.7, 0.1, 0], az: 4, el: 6, dist: 40 }, lit: 'trial', look: {}, scene: 'balance',
    fig: "吸收與發射的對比",
  },
  {
    kicker: "B.2 · IB Physics", title: "溫室氣體如何吸收紅外線", sub: "在合適的頻率上振動的分子",
    body: `
      <p class="lede">氮與氧佔乾燥空氣的 99%，讓紅外線直接穿過。少量存在的幾種氣體會強烈地吸收它：水蒸氣、二氧化碳、甲烷、一氧化二氮與臭氧。這些就是<b>溫室氣體</b>。</p>
      <p>分子中的原子由行為像彈簧的化學鍵連接，所以分子有固有的振動頻率：伸縮、彎曲。紅外輻射是振盪的電場。如果它的頻率與分子的某個固有頻率相符，而且這種振動使電荷移動（改變分子的電偶極矩），電場就會在<b>共振</b>下驅動振動，光子被吸收。</p>
      <p>被激發的分子隨後要麼沿隨機方向重新發射一個相同頻率的光子，要麼在碰撞中把能量傳給相鄰的分子，使空氣變暖。無論哪種，射向太空的紅外線都被改變了方向。</p>
      <p>N<sub>2</sub> 與 O<sub>2</sub> 是兩個相同的原子：拉伸它們並不使電荷移動，所以它們不能這樣吸收。</p>
      <p><b>例子。</b>二氧化碳的彎曲振動與波長 ${f(M.CO2_LAM * 1e6)} µm 的紅外線相符：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = \frac{${tsci(M.C)}}{${tsci(M.CO2_LAM, 1)}} = ${tsci(M.CO2_F, 1)}\ \text{Hz} \\ E &= hf = ${tsci(M.PHOTON_E)}\ \text{J}\end{aligned}`)}</div>
      <p>${f(M.CO2_LAM * 1e6, 0)} µm 靠近地球發射的峰值（${f(M.LMAX_EARTH * 1e6)} µm），而峰值在 ${f(M.LMAX_SUN * 1e9, 0)} nm 的陽光在那裡幾乎什麼也沒有。這些氣體在散布於紅外線的各個帶上吸收；在 ${f(M.WINDOW[0], 0)} 到 ${f(M.WINDOW[1])} µm 之間是<b>大氣窗口</b>，地表的大部分輻射從這裡逃逸。</p>`,
    cam: { target: [ST.absorb - 0.8, 0.0, 0], az: 4, el: 6, dist: 38 }, lit: 'co2', look: {}, scene: 'absorb',
    fig: "CO₂ 分子中的共振",
  },
  {
    kicker: "B.2 · IB Physics", title: "溫室效應", sub: "空氣把一部分熱量送回地面",
    body: `
      <p class="lede">大氣對太陽的短波輻射幾乎是透明的，卻吸收來自地面的大部分長波紅外線。這種差別使地表保持溫暖。</p>
      <ul><li>陽光穿過空氣，被地表吸收，地表變暖。</li>
      <li>地表發射紅外線。溫室氣體吸收其中的大部分。</li>
      <li>它們向各個方向重新發射紅外線：一部分向上射向太空，一部分向下回到地表。</li>
      <li>地表現在接收到陽光<i>與</i>來自空氣的紅外線，所以它不斷變暖，直到輻射出足以平衡兩者的量。</li></ul>
      <p><b>例子。</b>在 ${Ea.Tobs} K，地表發射 ${W2(M.OUT_OBS)}。平衡時，只有從太陽吸收的 ${W2(M.S_ABS)} 才能離開大氣頂部。在這個簡單的模型中（沒有對流、蒸發，空氣裡也沒有吸收陽光），地表必須從大氣接收到 ${f(M.OUT_OBS, 0)} − ${f(M.S_ABS, 0)} = ${f(M.BACK, 0)} W/m² 的回射。</p>
      <p><b>單層模型。</b>假設空氣吸收地表<i>全部</i>的紅外線，並向上與向下都輻射 σ<i>T</i><sub>a</sub><sup>4</sup>。在頂部，σ<i>T</i><sub>a</sub><sup>4</sup> = ${f(M.S_ABS, 0)} W/m²，所以 <i>T</i><sub>a</sub> = ${f(M.T_BARE, 0)} K。在地表，σ<i>T</i><sub>s</sub><sup>4</sup> = ${f(M.S_ABS, 0)} + σ<i>T</i><sub>a</sub><sup>4</sup>，是它的兩倍，所以</p>
      <div class="eq">${tex(String.raw`T_s = 2^{1/4}\,T_a = ${f(M.T_ONE, 0)}\ \text{K}`)}</div>
      <p>真實的空氣會讓一部分紅外線從窗口通過，所以真實的地表 ${Ea.Tobs} K，處於 ${f(M.T_BARE, 0)} K 與 ${f(M.T_ONE, 0)} K 之間。沒有天然的溫室效應，地球會冰凍。</p>`,
    cam: { target: [ST.atmos + 0.3, 0.7, 0], az: 8, el: 8, dist: 36 }, lit: 'layer', look: {}, scene: 'atmos',
    fig: "陽光進入，紅外線向上並返回",
  },
  {
    kicker: "B.2 · IB Physics", title: "增強的溫室效應", sub: "氣體更多，地表更暖",
    body: `
      <p class="lede">人類活動向空氣中增加溫室氣體的速度，快於自然過程把它們清除的速度。這加強了天然的效應：<b>增強的溫室效應</b>。</p>
      <ul><li><b>二氧化碳</b>：燃燒煤、石油與天然氣；水泥生產；砍伐森林。</li>
      <li><b>甲烷</b>：牲畜、稻田、垃圾填埋場、氣井與管道的洩漏。</li>
      <li><b>一氧化二氮</b>：氮肥。</li></ul>
      <p>在工業化之前，空氣中約含 ${M.CO2_PRE} 百萬分之一（ppm）的 CO<sub>2</sub>（由困在冰芯氣泡中的空氣測得）。在冒納羅亞，${M.KEELING[0][0]} 年的平均值是 ${f(M.KEELING[0][1], 0)} ppm，${M.KEELING[M.KEELING.length - 1][0]} 年是 ${f(M.CO2_NOW, 0)} ppm：比工業化前的水平高 ${f(100 * M.CO2_RISE, 0)}%。</p>
      <p>吸收性氣體越多，到達太空的紅外線就來自更高、更冷的空氣，所以逃逸得更少：有一段時間，地球吸收的比發射的多。它不斷變暖，直到向外的紅外線再次與吸收的陽光相匹配。</p>
      <p><b>例子。</b>在平衡模型中，假設有效發射率下降了 ${f(M.E_DROP, 2)}，從 ${f(M.E_EFF, 3)} 降到 ${f(M.E_EFF - M.E_DROP, 3)}，吸收的仍是 ${f(M.S_ABS, 0)} W/m²:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${f(M.S_ABS, 1)}}{(${f(M.E_EFF - M.E_DROP, 3)})(${tsci(M.SIGMA)})}\right)^{1/4} = ${f(M.T_DROP, 1)}\ \text{K}`)}</div>
      <p>約暖 ${f(M.T_DROP - Ea.Tobs, 1)} K。回饋會使它進一步改變：更暖的空氣含更多的水蒸氣，而水蒸氣本身就是溫室氣體；融化的冰與雪降低反照率，所以吸收更多的陽光。兩者都放大了變暖。</p>`,
    cam: { target: [ST.enhanced - 1.3, 0.1, 0], az: 6, el: 6, dist: 38 }, lit: 'keeling', look: {}, scene: 'enhanced',
    fig: "不斷上升的二氧化碳",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`;
export const PLATES = {
  cavity: { text: "一個帶小孔的封閉盒子。進入的光在每次反彈時被吸收一點，然後才可能找到出路，所以這個孔幾乎吸收一切：黑體。", facts: () => [["被反射回去", "幾乎沒有"], ["它發射的輻射取決於", "僅僅它的溫度"]] },
  ray: { text: `一條射入孔中的光線。暗淡的內壁每次反彈都吸收撞到它的一半。`, facts: () => [["已畫出的反彈次數", `${M.CAV.bounces}`], ["在這些之後剩下的", `1/${1 / M.CAV_LEFT} = ${f(100 * M.CAV_LEFT)}%`]] },
  glow: { text: "加熱後，壁在輻射，從孔裡出來的就是黑體輻射：它的光譜只由溫度決定。", facts: () => [["太陽", `在 ${S.T} K 時接近黑體`]] },
  sphere: { text: `一個半徑 ${f(M.BALL.r * 100)} cm 的黑球，溫度在 ${M.BALL.lo} K 與 ${M.BALL.hi} K 之間掃動。`, facts: s => [['T', K(M.ballT(s.c))], ["面積 4πr²", `${f(M.BALL_A, 4)} m²`]] },
  rays: { text: "它輻射的功率 σAT⁴。箭頭隨溫度的四次方增長。", facts: s => [["當前 L", `${f(M.power(M.ballT(s.c), M.BALL_A), 1)} W`], [`在 ${M.BALL.lo} K`, `${f(M.BALL_P_LO)} W`], [`在 ${M.BALL.hi} K`, `${f(M.BALL_P, 0)} W`]] },
  t4: { text: "每平方米的功率對溫度：σT⁴。T 每加倍一次，它就乘以 16。", facts: s => [['T', K(M.ballT(s.c))], ['σT⁴', `${f(M.power(M.ballT(s.c)), 0)} W/m²`]] },
  visible: { text: "眼睛能看到的波長範圍，從 0.38 µm（紫）到 0.75 µm（紅）。", facts: () => [["太陽的峰值", `${f(M.LMAX_SUN * 1e9, 0)} nm，在其中`]] },
  fixed: { text: "4000、5000 與 6000 K 的黑體光譜，依同一比例繪製。越熱的曲線在每個波長上越高。", facts: () => M.PL.fixed.map(T => [`峰值在 ${T} K`, `${f(M.lmax(T) * 1e9, 0)} nm`]) },
  live: { text: "一個溫度升降的黑體。越熱：整條曲線升高，峰值向左移動。", facts: s => [['T', K(M.plT(s.c))], ['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`]] },
  peak: { text: "峰值強度的波長，由韋恩定律給出：λmax = 2.9 × 10⁻³ m K / T。", facts: s => [['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`], ["λmax T", "2.9 × 10⁻³ m K"]] },
  light: { text: `同樣的陽光照在四種表面上。彈回去的小珠是被散射的份額，即反照率；其餘的被吸收。`, facts: () => [["入射到每個表面上", `${M.ALB.I} W/m²`]] },
  ...Object.fromEntries(M.SURF.map(s => [s.key, { text: `${s.name[0].toUpperCase()}${s.name.slice(1)}：反照率 ${s.a.toFixed(2)}。它下面的柱條是被吸收的份額。`, facts: () => [['scattered', `${f(s.a * M.ALB.I, 0)} W/m²`], ['absorbed', `${f((1 - s.a) * M.ALB.I, 0)} W/m²`]] }])),
  black: { text: `${M.EM.T} K 的黑體：發射率為 1，是任何表面在該溫度下所能輻射的最大值。`, facts: () => [['σT⁴', W2(M.EM_BLACK)]] },
  grey: { text: `同樣 ${M.EM.T} K 的灰體，發射率為 ${f(M.EM.e, 2)}：它輻射黑體功率的這一部分。`, facts: () => [['eσT⁴', W2(M.EM_GREY)]] },
  sun: { text: "太陽，向各個方向均等地輻射它的功率。", facts: () => [['luminosity', `${sci(S.L)} W`], ["表面溫度", `${S.T} K`]] },
  fronts: { text: "太陽的功率穿過半徑越來越大的球面。同樣的功率分布在更大的面積上：強度更低。", facts: () => [['I', 'L/4πd²']] },
  square: { text: "在距離 d 處穿過一個正方形的射線，在 2d 處穿過四個同樣大小的正方形：強度是四分之一。", facts: () => [["在距離 d 處", 'I'], ["在 2d 處", 'I/4'], ["在 3d 處", 'I/9']] },
  earth: { text: "地球在陽光中自轉。白天與黑夜分攤向陽的半球所接收到的。", facts: () => [["太陽常數 S", W2(M.S0)], ["整個球面上的平均值，S/4", W2(M.S_MEAN)]] },
  disc: { text: "地球的陰影：擋住陽光的面積 πR²，是球面面積 4πR² 的四分之一。", facts: () => [["截獲的功率", `${sci(M.P_EARTH, 2)} W`]] },
  planet: { text: "有反照率但沒有大氣的地球，設在一個試驗溫度，看它會朝哪個方向走。", facts: s => [['T', K(M.balT(s.c))]] },
  inflow: { text: `對球面平均後的陽光，S/4。${f(100 * al, 0)}% 被散射（反照率）；其餘的被吸收。`, facts: () => [['S/4', W2(M.S_MEAN)], ["吸收的，（1 − α）S/4", W2(M.S_ABS)]] },
  outflow: { text: "地表發射的紅外線，對黑體是 σT⁴。它隨溫度陡增。", facts: s => [['σT⁴', W2(M.power(M.balT(s.c)))]] },
  absLine: { text: "每平方米吸收的功率。它不取決於行星的溫度。", facts: () => [["(1 − α)S/4", W2(M.S_ABS)]] },
  emitCurve: { text: "溫度為 T 的黑體每平方米發射的功率。", facts: () => [["在 255 K 時", W2(M.power(255))], [`在 ${Ea.Tobs} K`, W2(M.OUT_OBS)]] },
  eq: { text: "曲線相交之處：吸收等於發射。沒有大氣，地球就會穩定在這裡。", facts: () => [['T', `${f(M.T_BARE, 1)} K`], ['observed', `${Ea.Tobs} K`]] },
  trial: { text: "在試驗溫度下，吸收與發射之間的差：淨功率。低於平衡溫度時它向內，行星變暖；高於時向外，行星變冷。", facts: s => [['T', K(M.balT(s.c))], ["淨輸入", `${f(M.net(M.balT(s.c)), 0)} W/m²`]] },
  co2: { text: "O=C=O。在它的彎曲振動中，碳向一個方向動，氧向另一個方向動，所以分子的電偶極矩振盪：它能吸收該頻率的紅外線。", facts: () => [["彎曲共振", `${f(M.CO2_LAM * 1e6)} µm`], ['frequency', `${sci(M.CO2_F, 1)} Hz`]] },
  n2: { text: "N≡N。兩個相同的原子：拉伸化學鍵並不使電荷移動，所以紅外線直接從旁邊通過。", facts: () => [["吸收紅外線嗎？", 'no']] },
  photons: { text: "來自地面的紅外光子。與振動相符的一個被吸收，分子振動得更厲害，然後一個光子被沿隨機方向重新發射。", facts: () => [["光子能量 hf", `${sci(M.PHOTON_E)} J`]] },
  spectrum: { text: `${Ea.Tobs} K 的表面發射的紅外線對波長的關係，峰值在 ${f(M.LMAX_EARTH * 1e6, 0)} µm 附近。`, facts: () => [['λmax', `${f(M.LMAX_EARTH * 1e6)} µm`]] },
  bands: { text: "溫室氣體的主要吸收帶（近似）。在它們之間，大氣窗口讓輻射逃逸。", facts: () => M.BANDS.filter((b, i) => i !== 5).map(b => [b.gas, `${f(b.a)}–${f(b.b)} µm`]) },
  ground: { text: "地表吸收陽光與來自空氣的紅外線，並在約 288 K 時像黑體一樣輻射。", facts: () => [['σT⁴', W2(M.OUT_OBS)]] },
  layer: { text: "大氣：對陽光幾乎透明，但它的溫室氣體吸收大部分紅外線，並向上與向下重新發射。", facts: () => [["回到地表", W2(M.BACK)], ["一層不透明的大氣會得到", `${f(M.T_ONE, 0)} K`]] },
  sunIn: { text: "短波的陽光穿過空氣到達地表。", facts: () => [["吸收的，每 m²", W2(M.S_ABS)]] },
  irPaths: { text: "長波紅外線：從地表向上，在空氣中被吸收，向兩個方向重新發射。有一小部分直接穿過窗口逃逸。", facts: () => [["地表發射", W2(M.OUT_OBS)], ["到達太空", W2(M.S_ABS)]] },
  space: { text: "大氣頂部。平衡時，從這裡離開的等於吸收的陽光。", facts: () => [['out', W2(M.S_ABS)]] },
  keeling: { text: "夏威夷冒納羅亞觀測站的年平均 CO₂，自 1958 年起連續測量（NOAA）。", facts: s => [['year', `${M.enhYear(s.c).toFixed(0)}`], ['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  pre: { text: "工業化之前的水平，來自困在南極冰中的舊空氣氣泡。", facts: () => [['CO₂', `${M.CO2_PRE} ppm`], [`上升 ${M.KEELING[M.KEELING.length - 1][0]}`, `${f(100 * M.CO2_RISE, 0)}%`]] },
  column: { text: "一柱空氣。隨著 CO₂ 積累，地表的紅外線被吸收得更多，一部分被向下重新發射。", facts: s => [['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  thermo: { text: "地表不斷變暖，直到向外的紅外線再次與吸收的陽光平衡。", facts: () => [["e 減小 0.01", `T 上升 ${f(M.T_DROP - Ea.Tobs, 1)} K`]] },
};
