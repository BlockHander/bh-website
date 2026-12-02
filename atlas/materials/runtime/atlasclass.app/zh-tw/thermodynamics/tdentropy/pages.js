// The chapter, page by page (engineering thermodynamics, chapter 6: entropy): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const X = M.XFER, B1 = M.B1, A = M.AIR;

export const PAGES = [
  {
    kicker: "第 6 章", title: "熵", sub: "第二定律所需要的性質",
    body: `
      <p class="lede">第 5 章所述的第二定律,談的是循環與裝置。<b>熵</b>把它變成一種性質,每個狀態都有,就像 <i>T</i> 或 <i>h</i> 一樣,這使得第二定律可以套用到任何過程,一步一步地分析。</p>
      <p>把一個 ${X.TH} K 的塊體與一個 ${X.TL} K 的塊體放在一起,讓 ${X.Q} kJ 的熱從熱的那塊傳到冷的那塊。能量守恆:一塊失去 ${X.Q} kJ,另一塊得到它。但熵的帳卻不平衡。熱塊的熵減少 ${X.Q}/${X.TH} = ${f(-M.DS_H, 2)} kJ/K;冷塊的熵增加 ${X.Q}/${X.TL} = ${f(M.DS_L, 2)} kJ/K。總和增加了 ${f(M.S_GEN, 2)} kJ/K。</p>
      <p>它總是增加,頂多維持不變。這就是最一般形式的第二定律,本章要建立它:熵的定義、如何求熵變、T–s 圖,以及「等熵」對真實的渦輪機與壓縮機意味著什麼。</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sbars', look: {}, scene: 'transfer',
    fig: "熱從熱處流向冷處",
  },
  {
    kicker: '6.1', title: "克勞修斯不等式與熵", sub: "dS = δQ/T,沿可逆路徑",
    body: `
      <p class="lede">取任何一個循環,把它所接受的熱加起來,每一小份都除以它穿過的邊界的絕對溫度。克勞修斯證明,結果絕不會是正的:</p>
      <div class="eq">${tex(String.raw`\oint \frac{\delta Q}{T} \le 0`)}</div>
      <p>只有內部可逆的循環,等號才成立。循環積分為零的量是一種性質,所以對可逆過程而言,δ<i>Q</i>/<i>T</i> 就是某個性質的變化。克勞修斯把它命名為<b>熵</b> <i>S</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}dS &= \left(\frac{\delta Q}{T}\right)_\text{int rev} \\ \Delta S &= \int_1^2 \left(\frac{\delta Q}{T}\right)_\text{int rev}\end{aligned}`)}</div>
      <p>它的單位是 kJ/K;比熵 <i>s</i> 的單位是 kJ/(kg·K)。在工程上只有熵的變化才重要;<b>第三定律</b>訂定了絕對的零點(0 K 的純晶體熵為零)。因為 <i>S</i> 是性質,兩個狀態之間的 Δ<i>S</i> 對每一種過程都相同,不論可逆與否;上面的積分只是沿著可逆路徑去計算它的一種方法。</p>
      <p>最簡單的情形是在單一溫度下加熱,也就是<b>等溫熱傳</b>:Δ<i>S</i> = <i>Q</i>/<i>T</i>。</p>
      <p><b>例題。</b>在 1 atm 下使 ${M.BOIL.m} kg 的水沸騰。需要 <i>h</i><sub>fg</sub> = ${B1.hfg} kJ/kg,全部在 ${B1.T} °C = ${f(M.BOIL_TK, 2)} K 下進行,所以</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= \frac{h_{fg}}{T} = \frac{${B1.hfg}}{${f(M.BOIL_TK, 2)}} \\ &= ${f(M.BOIL_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>這就是蒸汽表中的 <i>s</i><sub>fg</sub> = ${B1.sfg}。在 T–s 圖上,路徑筆直橫越圓頂區,它下方的面積就是熱。</p>`,
    cam: { target: [ST.boil - 2.2, -0.3, 0], az: 0, el: 6, dist: 37 }, lit: 'boilArea', look: {}, scene: 'boil',
    fig: "在單一溫度下沸騰",
  },
  {
    kicker: '6.2', title: "熵產生與熵增原理", sub: "S_gen ≥ 0",
    body: `
      <p class="lede">對不可逆的過程,克勞修斯不等式給出 Δ<i>S</i> ≥ ∫δ<i>Q</i>/<i>T</i>。兩者的差就是不可逆性所<b>產生的熵</b> <i>S</i><sub>gen</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S_\text{sys} &= \int_1^2 \frac{\delta Q}{T} + S_\text{gen} \\ S_\text{gen} &\ge 0\end{aligned}`)}</div>
      <p>熵可以隨熱(對開放系統,還有隨質量)被帶進或帶出,但它只能被<i>產生</i>,不能被消滅。對孤立系統,或系統加上它的周圍環境,沒有任何東西穿過邊界,所以</p>
      <div class="eq">${tex(String.raw`\Delta S_\text{total} = S_\text{gen} \ge 0`)}</div>
      <p>這就是<b>熵增原理</b>:只有在 <i>S</i><sub>gen</sub> > 0 時,過程才可能發生;若 <i>S</i><sub>gen</sub> = 0,則過程可逆;若 <i>S</i><sub>gen</sub> &lt; 0,則過程不可能發生。</p>
      <p><b>例題。</b>兩個塊體:${X.Q} kJ 從 ${X.TH} K 傳到 ${X.TL} K。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S_\text{gen} &= -\frac{${X.Q}}{${X.TH}} + \frac{${X.Q}}{${X.TL}} \\ &= ${f(M.DS_H, 3)} + ${f(M.DS_L, 3)} \\ &= ${f(M.S_GEN, 3)}\ \text{kJ/K}\end{aligned}`)}</div>
      <p>為正,所以熱會往這個方向流。反過來,讓 ${X.Q} kJ 從冷處流到熱處,則 <i>S</i><sub>gen</sub> = −${f(M.S_GEN, 3)} kJ/K:被禁止,這又是克勞修斯敘述。兩個溫度越接近,產生的熵就越少;若完全沒有溫差,這個傳熱就是可逆的,而且無限緩慢。</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sgen', look: {}, scene: 'transfer',
    fig: "產生的熵",
  },
  {
    kicker: '6.3', title: "T–s 圖", sub: "面積就是熱",
    body: `
      <p class="lede">對內部可逆的過程,δ<i>Q</i> = <i>T</i> d<i>S</i>,所以</p>
      <div class="eq">${tex(String.raw`Q_\text{int rev} = \int_1^2 T\, dS`)}</div>
      <p>這就是 <b>T–s 圖上過程曲線下方的面積</b>,其中 <i>T</i> 以克耳文(kelvin)表示,從零開始量起。P–v 圖把功顯示為面積;T–s 圖則把熱顯示為面積。</p>
      <p>有兩種過程在 T–s 圖上特別簡單:</p>
      <ul><li><b>等溫</b>過程是一條水平線,它的熱是 <i>T</i>Δ<i>s</i>;</li><li>可逆絕熱過程不帶熱,也不產生熵,所以 <i>s</i> 固定不變:它是<b>等熵</b>的,是一條鉛直線。</li></ul>
      <p>所以卡諾循環(兩條等溫線與兩條可逆絕熱線)在圖上是一個矩形。上邊下方的面積是 <i>q</i><sub>H</sub>,下邊下方的面積是 <i>q</i><sub>L</sub>,矩形本身就是淨功。</p>
      <p><b>例題。</b>第 5 章的卡諾循環,空氣在 ${M.CT.TH} K 與 ${M.CT.TL} K 之間,每條等溫線上體積都加倍:Δ<i>s</i> = <i>R</i> ln 2 = (${A.R}) ln 2 = ${f(M.CT_DS, 4)} kJ/(kg·K)。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= T_H\,\Delta s = (${M.CT.TH})(${f(M.CT_DS, 4)}) \\ &= ${f(M.CT_QH, 2)}\ \text{kJ/kg} \\ q_L &= T_L\,\Delta s = ${f(M.CT_QL, 2)}\ \text{kJ/kg} \\ w_\text{net} &= (T_H - T_L)\,\Delta s \\ &= ${f(M.CT_W, 2)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>而 η = (<i>T</i><sub>H</sub> − <i>T</i><sub>L</sub>)/<i>T</i><sub>H</sub> = ${f(100 * M.CT_ETA, 1)}%:這就是卡諾效率,直接從圖上讀出來。</p>`,
    cam: { target: [ST.ts - 0.2, -0.4, 0], az: 0, el: 4, dist: 24 }, lit: 'wArea', look: {}, scene: 'ts',
    fig: "T–s 圖上的卡諾循環",
  },
  {
    kicker: '6.4', title: "氣體、液體與固體的熵變", sub: "由 T ds 關係式",
    body: `
      <p class="lede">把 δ<i>Q</i> = <i>T</i> d<i>S</i> 與 δ<i>W</i> = <i>P</i> d<i>V</i> 代入可逆過程的第一定律(取單位質量),就得到<b>吉布斯方程式</b>,也就是 <i>T</i> d<i>s</i> 關係式:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T\,ds &= du + P\,dv \\ T\,ds &= dh - v\,dP\end{aligned}`)}</div>
      <p>它們只涉及性質之間的關係,所以對每一種過程都成立。對<b>理想氣體</b>,代入 d<i>h</i> = <i>c</i><sub>p</sub> d<i>T</i> 與 <i>v</i> = <i>RT</i>/<i>P</i>,並在比熱為常數的條件下積分:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_2 - s_1 &= c_p \ln\frac{T_2}{T_1} - R \ln\frac{P_2}{P_1} \\ &= c_v \ln\frac{T_2}{T_1} + R \ln\frac{v_2}{v_1}\end{aligned}`)}</div>
      <p><b>例題。</b>空氣從 ${M.GS.T1} K、${M.GS.P1} kPa 變到 ${M.GS.T2} K、${M.GS.P2} kPa。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= (${A.cp})\ln\frac{${M.GS.T2}}{${M.GS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.GS.P2}}{${M.GS.P1}} \\ &= ${f(M.GS_A, 4)} - ${f(M.GS_A - M.GS_DS, 4)} \\ &= ${f(M.GS_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>圖中走的是其中一條路徑:先定壓加熱,再等溫壓縮;但在相同兩個狀態之間的任何路徑,都得到相同的答案。</p>
      <p><b>液體或固體</b>幾乎不可壓縮,所以 d<i>v</i> ≈ 0,d<i>u</i> = <i>c</i> d<i>T</i>:Δ<i>s</i> = <i>c</i> ln(<i>T</i><sub>2</sub>/<i>T</i><sub>1</sub>)。把水從 ${M.LIQ.T1} °C 加熱到 ${M.LIQ.T2} °C:Δ<i>s</i> = (${M.LIQ.c}) ln(${f(M.LIQ.T2 + M.K0, 2)}/${f(M.LIQ.T1 + M.K0, 2)}) = ${f(M.LIQ_DS, 4)} kJ/(kg·K)。溫度一律用克耳文。</p>
      <p>對蒸汽與冷媒,從表中讀 <i>s</i>;在圓頂區內,<i>s</i> = <i>s</i><sub>f</sub> + <i>x s</i><sub>fg</sub>。</p>`,
    cam: { target: [ST.gas - 2.5, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'gpath', look: {}, scene: 'gas',
    fig: "相同的狀態,相同的 Δs",
  },
  {
    kicker: '6.5', title: "等熵過程", sub: "可逆且絕熱",
    body: `
      <p class="lede">沒有熱傳,也沒有不可逆性的過程,熵保持不變:<i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>。隔熱良好的渦輪機、壓縮機與噴嘴很接近這種情況,所以<b>等熵過程</b>是衡量它們的理想標準。</p>
      <p>對比熱為常數的理想氣體,在 6.4 的關係式中令 Δ<i>s</i> = 0:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{T_2}{T_1} &= \left(\frac{P_2}{P_1}\right)^{(k-1)/k} = \left(\frac{v_1}{v_2}\right)^{k-1} \\ Pv^k &= \text{const}\end{aligned}`)}</div>
      <p>與第 3 章的多變過程相同,都是 <i>Pv</i><sup><i>k</i></sup> = 常數,其中 <i>n</i> = <i>k</i>。</p>
      <p><b>例題。</b>空氣以 ${M.IS.P1} kPa、${M.IS.T1} K 進入壓縮機,以 ${M.IS.P2} kPa 離開。若壓縮是等熵的,</p>
      <div class="eq">${tex(String.raw`T_2 = (${M.IS.T1})\left(\frac{${M.IS.P2}}{${M.IS.P1}}\right)^{0.4/1.4} = ${f(M.IS_T2, 1)}\ \text{K}`)}</div>
      <p>壓縮使溫度升高 ${f(M.IS_T2 - M.IS.T1, 0)} K,卻完全沒有輸入熱:對氣體所做的功,表現為內能。作為穩定流動的壓縮機(忽略動能與位能的變化),所做的功為</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_s &= h_2 - h_1 = c_p (T_2 - T_1) \\ &= (${A.cp})(${f(M.IS_W / A.cp, 1)}) = ${f(M.IS_W, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>等溫壓縮(邊壓縮邊冷卻)所需的功較少:若維持在 ${M.IS.T1} K,氣體保持較高的密度,推動它所需的功較少。這就是大型壓縮機要使用中間冷卻器的原因。</p>`,
    cam: { target: [ST.isen - 2.1, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'isentrope', look: {}, scene: 'isen',
    fig: "等熵壓縮",
  },
  {
    kicker: '6.6', title: "等熵效率", sub: "真實裝置有多接近理想",
    body: `
      <p class="lede">真實的壓縮機或渦輪機是絕熱的,但不可逆:摩擦與混合會產生熵,所以出口狀態在 T–s 圖上位於理想狀態的右側。它的<b>等熵效率</b>是把它與在相同入口狀態與出口壓力之間運作的等熵裝置相比:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_C &= \frac{w_s}{w_a} = \frac{h_{2s} - h_1}{h_{2a} - h_1} \\ \eta_T &= \frac{w_a}{w_s} = \frac{h_1 - h_{2a}}{h_1 - h_{2s}} \\ \eta_N &= \frac{V_{2a}^2}{V_{2s}^2}\end{aligned}`)}</div>
      <p>壓縮機需要的功<i>多於</i>理想值;渦輪機輸出的功<i>少於</i>理想值;噴嘴得到的出口動能較少。每個比值的寫法,都使它小於 1。</p>
      <p><b>例題。</b>6.5 的壓縮機,η<sub>C</sub> = ${M.EFF.eta}。於是</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_a &= \frac{w_s}{\eta_C} = \frac{${f(M.IS_W, 1)}}{${M.EFF.eta}} = ${f(M.EFF_WA, 1)}\ \text{kJ/kg} \\ T_{2a} &= ${M.IS.T1} + \frac{${f(M.EFF_WA, 1)}}{${A.cp}} = ${f(M.EFF_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>多出來的 ${f(M.EFF_WA - M.IS_W, 1)} kJ/kg 最後用來加熱空氣:它離開時比理想情況熱 ${f(M.EFF_T2 - M.IS_T2, 1)} K。它的熵增加了</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_{2a} - s_1 &= (${A.cp})\ln\frac{${f(M.EFF_T2, 1)}}{${M.IS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.IS.P2}}{${M.IS.P1}} \\ &= ${f(M.EFF_S2, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>在沒有熱傳的情況下,這全都是產生的熵。實際路徑以虛線畫出:它不是一連串平衡狀態,所以只知道兩端。</p>`,
    cam: { target: [ST.eff + 2.1, -0.6, 0], az: 0, el: 4, dist: 35 }, lit: 'actual', look: {}, scene: 'eff',
    fig: "理想壓縮機與實際壓縮機",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hotb: { text: `一個夠大的塊體,失去 ${X.Q} kJ 之後,溫度仍為 ${X.TH} K。在 ${X.TH} K 離開的熱,會帶走熵 Q/T。`, facts: () => [['ΔS', `${f(M.DS_H, 3)} kJ/K`]] },
  coldb: { text: `一個 ${X.TL} K 的塊體。同樣的熱以較低的溫度抵達,會帶來更多的熵。`, facts: () => [['ΔS', `+${f(M.DS_L, 3)} kJ/K`]] },
  wall: { text: "兩者之間的桿子讓熱穿過 500 K 的溫差。這個溫差就是不可逆性:熵在桿子中產生。", facts: () => [['ΔT', `${X.TH - X.TL} K`]] },
  heat: { text: "到目前為止傳遞的熱。", facts: s => [['Q', `${(X.Q * M.xferF(s.c)).toFixed(0)} kJ`]] },
  sbars: { text: "每個塊體的熵變,Q/T。冷塊增加的比熱塊減少的多。", facts: s => [["ΔS 熱", `${f(M.DS_H * M.xferF(s.c), 3)} kJ/K`], ["ΔS 冷", `${f(M.DS_L * M.xferF(s.c), 3)} kJ/K`]] },
  sgen: { text: "產生的熵:兩個塊體合起來的總變化,這是一個孤立系統。如第二定律所要求,為正。", facts: s => [['S_gen', `${f(M.S_GEN * M.xferF(s.c), 3)} kJ/K`]] },
  beaker: { text: "一個在大氣壓力下的敞口鍋。水沸騰時,它的溫度維持在飽和溫度。", facts: () => [['P', "101.325 kPa"], ['T', `${B1.T} °C`]] },
  water: { text: "1 kg 的水在定溫定壓下由液體變成蒸氣。", facts: s => [["乾度 x", M.boilX(s.c).toFixed(2)], ['s', `${f(B1.sf + M.boilX(s.c) * B1.sfg, 4)} kJ/(kg·K)`]] },
  flame: { text: "加入的熱,全部在單一溫度下:Δs = q/T。", facts: s => [["到目前為止的 q", `${(B1.hfg * M.boilX(s.c)).toFixed(0)} kJ/kg`]] },
  dome: { text: "水的飽和圓頂在 T–s 圖上。圓頂左側是壓縮液體,右側是過熱蒸氣,圓頂內是混合物。", facts: () => [["臨界點", "647.1 K,s = 4.407"]] },
  boilLine: { text: "在 1 atm 下沸騰:橫越圓頂的一條水平線,從飽和液體到飽和蒸氣。", facts: () => [['s_f', `${B1.sf}`], ['s_g', `${B1.sg}`], ['s_fg', `${B1.sfg} kJ/(kg·K)`]] },
  boilArea: { text: "路徑下方的面積 T 乘以 Δs,就是可逆過程中加入的熱。", facts: s => [['q', `${(B1.hfg * M.boilX(s.c)).toFixed(0)} / ${B1.hfg} kJ/kg`]] },
  boilNow: { text: "目前的狀態,在 99.97 °C 的那條線上。", facts: s => [['x', M.boilX(s.c).toFixed(2)]] },
  qlArea: { text: "下邊下方的面積:排給低溫熱庫的熱。", facts: () => [['q_L', `${f(M.CT_QL, 2)} kJ/kg`]] },
  wArea: { text: "矩形內部的面積:輸入的熱減去排出的熱,也就是這個循環的淨功。", facts: () => [['w_net', `${f(M.CT_W, 2)} kJ/kg`], ['η', `${f(100 * M.CT_ETA, 1)}%`]] },
  rect: { text: "T–s 圖上的卡諾循環:等溫線是水平的,等熵線是鉛直的。熱只在水平的兩邊穿過。", facts: () => [['q_H', `${f(M.CT_QH, 2)} kJ/kg`], ["Δs", `${f(M.CT_DS, 4)} kJ/(kg·K)`]] },
  ctNow: { text: "目前的狀態,沿順時針方向前進:這是動力循環。", facts: s => { const [ss, T] = M.ctAt(s.c); return [['T', `${T.toFixed(0)} K`], ["s − s₁", f(ss, 4)]]; } },
  agas: { text: "一公斤空氣,視為比熱為常數的理想氣體。", facts: s => { const st = M.gsAt(s.c); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ["s − s₁", f(st.s, 4)]]; } },
  apiston: { text: "氣體先在定壓下被加熱,再於定溫下被壓縮。", facts: s => [['leg', M.frac(s.c / M.GS.run) < 0.47 ? "在 100 kPa 下加熱" : "在 500 K 下壓縮"]] },
  isobars: { text: "T–s 圖上的等壓線。在相同溫度下,壓力越高,熵越低。", facts: () => [["固定 T 時的間隔", `R ln 3 = ${f(A.R * Math.log(3), 4)}`]] },
  gpath: { text: "加熱使熵增加;在定溫下(並冷卻)壓縮則使熵減少一些。不論走哪條路徑,淨變化都相同。", facts: () => [['heating', `+${f(M.GS_A, 4)}`], ['compressing', f(M.GS_DS - M.GS_A, 4)], ["Δs", `${f(M.GS_DS, 4)} kJ/(kg·K)`]] },
  gnow: { text: "目前的狀態,在 T–s 圖上。", facts: s => { const st = M.gsAt(s.c); return [["s − s₁", `${f(st.s, 4)} kJ/(kg·K)`]]; } },
  igas: { text: "空氣在沒有熱傳、沒有摩擦的情況下被壓縮:熵保持不變,溫度則上升。", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`], ['v', `${f(M.isV(P), 3)} m³/kg`]]; } },
  ipiston: { text: "一個無摩擦的活塞,緩緩移動。", facts: () => [['Pv^k', 'constant']] },
  insul: { text: "絕熱材料:沒有熱穿過,所以過程是絕熱的。", facts: () => [['Q', '0']] },
  isentrope: { text: "空氣等熵壓縮時溫度對壓力的關係:T 隨 P^0.286 上升。", facts: () => [["800 kPa 時的 T₂", `${f(M.IS_T2, 1)} K`]] },
  isotherm: { text: "在定溫下產生同樣的壓力增加,需要邊壓縮邊冷卻。", facts: () => [['T', "300 K"]] },
  inow: { text: "目前的狀態。", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`]]; } },
  eIsobars: { text: "入口與出口的壓力。兩台壓縮機都從狀態 1 出發,終點落在 800 kPa 的等壓線上。", facts: () => [['P₂/P₁', '8']] },
  ideal: { text: "等熵壓縮機:在 T–s 圖上筆直向上。", facts: () => [['T₂s', `${f(M.IS_T2, 1)} K`], ['w_s', `${f(M.IS_W, 1)} kJ/kg`]] },
  actual: { text: "實際的壓縮機,η_C = 0.85:它的終點溫度較高,熵也較大。以虛線表示,因為兩端之間的狀態不是平衡狀態。", facts: () => [['T₂a', `${f(M.EFF_T2, 1)} K`], ["s₂a − s₁", `${f(M.EFF_S2, 4)} kJ/(kg·K)`]] },
  wbars: { text: "每公斤的功:理想與實際。兩者的比值就是等熵效率。", facts: () => [['w_s', `${f(M.IS_W, 1)} kJ/kg`], ['w_a', `${f(M.EFF_WA, 1)} kJ/kg`], ['η_C', `${M.EFF.eta}`]] },
};
