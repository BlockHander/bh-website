// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const eV = (x, n = 2) => `${f(x, n)} eV`;

export const PAGES = [
  {
    kicker: "第 1 章", title: "量子觀念", sub: "能量一份一份地來，粒子如波",
    body: `
      <p class="lede">一次一個地把電子射向雙狹縫。每個電子都落在單一的點上，就像粒子應有的表現。但經過成千上萬個之後，這些點堆成了條紋：這是同時穿過兩條狹縫的波所形成的干涉圖樣。</p>
      <p>日常生活中沒有任何圖像能符合這一點。古典物理把世界分成粒子與波：粒子有位置，波會擴散與干涉。1900 年到 1927 年間，一連串實驗顯示光與物質兩者皆是，也兩者皆非：它們像波一樣傳播，卻像粒子一樣被偵測到。</p>
      <p>本章依序介紹這一連串發展：普朗克的能量子、愛因斯坦的光子、德布羅意的物質波、迫使我們把<i>機率幅</i>而非機率相加的雙狹縫，以及用波描述粒子所帶來的不確定性原理。</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 6, el: 6, dist: 32 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "電子一個一個地堆出條紋",
  },
  {
    kicker: '1.1', title: "普朗克的量子", sub: "黑體輻射光譜與 E = nhf",
    body: `
      <p class="lede">熱的物體發光，其光譜只取決於溫度。1900 年前後，古典物理無法導出那條曲線。</p>
      <p>把熱空腔中的輻射視為駐波，也就是模態。每單位波長的模態數目與 1/λ<sup>4</sup> 成比例，而古典統計給每個模態的平均能量是 <i>kT</i>。合起來就是<b>瑞立–京斯定律</b>，它在長波長處吻合，在短波長處卻發散到無限大，這就是「紫外災變」（圖中的藍線）。</p>
      <p>1900 年，馬克斯·普朗克假設頻率為 <i>f</i> 的模態只能以整份的能量塊來容納能量，因而找到吻合的曲線（紅線）：</p>
      <div class="eq">${tex(String.raw`E_n = nhf, \quad n = 0, 1, 2, \dots`)}</div>
      <p>以波茲曼因子 <i>e</i><sup>−<i>E</i><sub><i>n</i></sub>/<i>kT</i></sup> 加權每個 <i>n</i>，模態的平均能量變成</p>
      <div class="eq">${tex(String.raw`\langle E\rangle = \frac{hf}{e^{hf/kT} - 1}`)}</div>
      <p>當 <i>f</i> 低時，能量塊比 <i>kT</i> 小，⟨<i>E</i>⟩ → <i>kT</i>，也就是古典的答案。當 <i>f</i> 高時，一份能量塊所需的能量超過熱運動通常能提供的，所以模態幾乎是空的，曲線便向下彎。</p>
      <p><b>例題。</b>太陽表面約為 ${M.SUN.T} K。取 ${M.SUN.lam} nm 的模態：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}hf &= \frac{hc}{\lambda} = \frac{${M.HC.toFixed(1)}}{${M.SUN.lam}} = ${M.SUN_HF.toFixed(2)}\ \text{eV}, \quad kT = ${M.SUN_KT.toFixed(3)}\ \text{eV} \\ \langle E\rangle &= \frac{${M.SUN_HF.toFixed(2)}}{e^{${M.SUN_X.toFixed(2)}} - 1} = ${M.SUN_AVG.toFixed(4)}\ \text{eV}\end{aligned}`)}</div>
      <p>古典物理會給這個模態 ${M.SUN_KT.toFixed(2)} eV，約為實際的 ${f(M.SUN_RATIO, 0)} 倍，太多了。峰值位於 λ<sub>max</sub> = <i>b</i>/<i>T</i> = ${f(M.SUN_PEAK, 0)} nm（維恩位移定律，<i>b</i> = ${sci(M.WIEN, 3)} m·K），正好在可見光波段的中間。</p>
      <p><i>h</i> = ${sci(M.H, 4)} J·s 稱為<b>普朗克常數</b>。自 2019 年起，它依定義是精確值：公斤現在就是由它來定義的。</p>`,
    cam: { target: [ST.bb, -0.1, 0], az: 0, el: 4, dist: 29 }, lit: 'rj', look: {}, scene: 'bb',
    fig: "普朗克曲線與古典曲線",
  },
  {
    kicker: '1.2', title: "光子", sub: "光一次被吸收一個量子",
    body: `
      <p class="lede">1905 年，愛因斯坦比普朗克更進一步：光本身就是一份一份的量子，後來稱為<b>光子</b>，每個光子的能量為</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p><b>光電效應</b>證明了這一點。光只有在頻率高於門檻頻率時才能把電子從金屬中打出來，不論多亮；高於門檻時，最快電子的能量隨頻率上升，而不隨亮度上升。一個光子把全部能量給一個電子，電子需要<b>功函數</b> φ 才能逃出：</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>例題。</b>功函數 φ = ${eV(M.PE.phi)} 的金屬，受 ${M.PE.lam} nm 的光照射：<i>hf</i> = ${M.HC.toFixed(1)}/${M.PE.lam} = ${eV(M.PE_E)}，所以 <i>K</i><sub>max</sub> = ${eV(M.PE_K)}，最快的電子以 ${sci(M.PE_V)} m/s 離開。門檻是 <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.PE_F0)} Hz，或 λ = ${f(M.PE_LAM0, 0)} nm。密立根的測量（1916 年）證實這條直線的斜率對每種金屬都是 <i>h</i>。</p>
      <p>光子也帶有動量。康普頓（1923 年）讓 X 射線在電子上散射，發現散射後的波長變長了</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.COMPTON.toFixed(3)}\ \text{pm}`)}</div>
      <p>當光子帶有 <i>p</i> = <i>h</i>/λ 時，這恰好就是撞球式碰撞所給出的結果。在 θ = ${M.CO.th}° 時，位移是 ${M.CO_SHIFT.toFixed(2)} pm：對 0.07 nm 的 X 射線很大，對 500 nm 的光卻看不出來。</p>`,
    cam: { target: [ST.photo - 0.3, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "低於臨界頻率就沒有電子",
  },
  {
    kicker: '1.3', title: "物質波", sub: "電子也有 λ = h/p",
    body: `
      <p class="lede">1924 年，路易·德布羅意提出相反的想法：如果光波帶有動量 <i>p</i> = <i>h</i>/λ，那麼動量為 <i>p</i> 的粒子就有波長</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>從靜止出發、經電壓 <i>V</i> 加速的電子，<i>p</i> = √(2<i>m</i><sub>e</sub><i>eV</i>)，所以 λ = <i>h</i>/√(2<i>m</i><sub>e</sub><i>eV</i>) ≈ 1.226/√<i>V</i> nm（<i>V</i> 以伏特為單位）。</p>
      <p>1927 年，克林頓·戴維森與萊斯特·革末在貝爾實驗室把 ${M.DG.V} eV 的電子射向鎳晶體，並在每個角度計數。計數在 ${M.DG.th}° 達到峰值。鎳原子表面各列的間距是 ${M.DG.d} nm，間距為 <i>d</i> 的光柵會把第一個峰送到 <i>d</i> sin θ = λ 的位置：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{1.226}{\sqrt{${M.DG.V}}} = ${M.DG_LAM.toFixed(3)}\ \text{nm} \\ d\sin\theta &= ${M.DG.d}\sin ${M.DG.th}^\circ \\ &= ${M.DG_BRAGG.toFixed(3)}\ \text{nm}\end{aligned}`)}</div>
      <p>兩者的差異在 ${f(100 * M.DG_ERR, 1)}% 以內。同一年，G. P. 湯姆生讓電子穿過薄金屬膜，看到了繞射環。戴維森與湯姆生共同獲得 1937 年諾貝爾獎。</p>
      <p>為什麼我們在日常生活中看不到？一顆 ${M.BALL.m} kg 的棒球以 ${M.BALL.v} m/s 飛行，波長是 λ = ${sci(M.BALL_LAM)} m，比質子小了約 10<sup>19</sup> 倍。只有當 λ 與周圍事物的尺寸相當時，波動效應才重要：對原子中的電子而言，它就是一切。</p>`,
    cam: { target: [ST.dg - 1.0, 0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'polar', look: {}, scene: 'dg',
    fig: "電子在晶體上繞射",
  },
  {
    kicker: '1.4', title: "雙狹縫，單一電子", sub: "先把機率幅相加，再平方",
    body: `
      <p class="lede">把電子以極慢的速度射向雙狹縫，使儀器中同時只有一個電子。每個電子落在一個點上，但這些點卻堆出明暗條紋。克勞斯·約恩松於 1961 年首次用電子穿過真實狹縫做出這個實驗；1989 年，由外村彰領導的日立團隊錄下了條紋一個電子一個電子地形成的過程。</p>
      <p>如果每個電子不是穿過這條狹縫就是穿過那條，圖樣就會是兩個單縫圖樣的和，|ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>，沒有暗紋（藍線）。相反地，量子力學給每條路徑一個<b>機率幅</b>，也就是一個複數，把機率幅相加，然後才平方：</p>
      <div class="eq">${tex(String.raw`P = |\psi_1 + \psi_2|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\text{Re}(\psi_1^*\psi_2)`)}</div>
      <p>最後一項就是干涉：在兩個機率幅步調相反而抵消其他項的地方，電子永遠不會落下。</p>
      <p><b>例題。</b>能量為 ${M.SL.V} eV 的電子，λ = 1.226/√${M.SL.V} = ${M.SL_LAM.toFixed(4)} nm。狹縫相距 ${f(M.SL.d * 1e6, 1)} μm，螢幕在 ${f(M.SL.D, 1)} m 外，亮紋的間距為</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda D}{d} = \frac{(${ts(M.SL_LAM * 1e-9, 3)})(${M.SL.D.toFixed(1)})}{${ts(M.SL.d, 1)}} = ${M.SL_DY.toFixed(1)}\ \mu\text{m}`)}</div>
      <p>如果在狹縫處放一個偵測器來得知每個電子走了哪一條路，條紋就會消失：圖樣變成 |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>。知道路徑就把其中一個機率幅從和中去掉了。</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "機率幅相加；機率則不然",
  },
  {
    kicker: '1.5', title: "不確定性原理", sub: "窄的波包需要許多波長",
    body: `
      <p class="lede">波數為 <i>k</i> 的單一波有精確的動量 <i>p</i> = ħ<i>k</i>（ħ = <i>h</i>/2π），並且分布在整個空間。要造出位於某處的粒子，就把不同 <i>k</i> 的波加起來：它們在一個區域增強，在別處抵消，形成<b>波包</b>。</p>
      <p>波包愈窄，需要的 <i>k</i> 範圍就愈寬（圖中把一個波包擠窄再放鬆）。對高斯波包而言，兩個散布（標準差）的乘積恰好是 ½：σ<sub><i>x</i></sub>σ<sub><i>k</i></sub> = ½。其他任何形狀都更差。由於 <i>p</i> = ħ<i>k</i>，這就是海森堡的<b>不確定性原理</b>（1927 年；肯納德同年證明了這個精確的形式）：</p>
      <div class="eq">${tex(String.raw`\sigma_x\,\sigma_p \ge \frac{\hbar}{2}, \qquad \hbar = ${ts(M.HBAR, 4)}\ \text{J}\cdot\text{s}`)}</div>
      <p>這不是我們儀器的限制。同時具有確定位置與確定動量的粒子並不存在，就像一個波不可能既只有單一波長又位於單一位置。</p>
      <p><b>例題。</b>一個被限制在 σ<sub><i>x</i></sub> = ${M.UN.dx} nm 內的電子，約為原子的大小：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_p &\ge \frac{\hbar}{2\sigma_x} = ${ts(M.UN_DP)}\ \text{kg}\cdot\text{m/s} \\ \sigma_v &= \frac{\sigma_p}{m_e} \ge ${ts(M.UN_DV)}\ \text{m/s} \\ \frac{\sigma_p^2}{2m_e} &\ge ${M.UN_KE.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>光是限制它，就要花費約一電子伏特的動能：這是化學的尺度。這就是電子無法落入原子核的原因。把它擠得更靠近，動能升高的速度比位能降低的速度更快。</p>`,
    cam: { target: [ST.packet, -0.6, 0], az: 0, el: 4, dist: 29 }, lit: 'widths', look: {}, scene: 'packet',
    fig: "x 窄，k 寬",
  },
];

const nm = x => `${f(x, 0)} nm`;
export const PLATES = {
  source: { text: `電子槍：電子經 ${M.SL.V} V 加速，送出的速度極慢，同時只有一個在途中。`, facts: () => [["λ = h/p", `${M.SL_LAM.toFixed(4)} nm`]] },
  slits: { text: "雙狹縫。每條狹縫給電子一條通往螢幕的路徑，每條路徑各有自己的機率幅。", facts: () => [["間距 d", `${f(M.SL.d * 1e6, 1)} μm`], ["條紋間距", `${M.SL_DY.toFixed(1)} μm，在 ${M.SL.D.toFixed(1)} m 處`]] },
  screen: { text: "螢幕，正面視角。每個電子落在一個點上；落在哪裡是隨機的，機率為 |ψ₁ + ψ₂|²。", facts: s => [["目前的電子數", `${M.dualN(s.c)}`]] },
  pattern: { text: "紅色：|ψ₁ + ψ₂|²，電子堆出的圖樣，機率幅抵消處為暗紋。藍色：|ψ₁|² + |ψ₂|²，粒子穿過這條或那條狹縫時會得到的圖樣。", facts: () => [["干涉項", "2 Re(ψ₁*ψ₂)"]] },
  band: { text: "可見光波段，400 到 700 nm。低於約 4000 K 時，黑體的光大部分是紅外線。", facts: () => [] },
  planck: { text: "普朗克定律：每個模態只容納整份的量子 hf。高頻模態所需的能量超過熱運動所能提供的，所以曲線向下彎。灰色：同樣情形在 4000 K。", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`], ["λmax = b/T", nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  rj: { text: "瑞立–京斯定律：每個模態得到 kT，而模態數目隨 1/λ⁴ 增加，所以它預測短波長處的功率沒有上限。", facts: () => [["每個模態的平均值", 'kT'], ["在 500 nm、5800 K", `普朗克的 ${M.SUN_RATIO.toFixed(0)} 倍`]] },
  peak: { text: "峰值，位於 λmax = b/T：溫度升高時，它移向較短的波長。", facts: s => [['λmax', nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  metal: { text: `功函數 φ = ${M.PE.phi.toFixed(2)} eV 的潔淨金屬，φ 是釋出其中一個電子所需的最小能量。`, facts: () => [["臨界值 f₀", `${sci(M.PE_F0)} Hz`], ["最長 λ", nm(M.PE_LAM0)]] },
  light: { text: "光以光子的形式到來，每個光子的能量為 hf。較亮的光束帶來更多光子，而不是更大的光子。", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "每個光子釋出一個電子，動能最多為 hf − φ。低於門檻就一個也沒有。", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "沒有電子被釋放"]]; } },
  kgraph: { text: "K_max 對頻率：一條斜率為 h 的直線，對每種金屬都相同。它在 f₀ 處與軸相交，延長後在 K 軸上交於 −φ。", facts: () => [["斜率 h", `${sci(M.H_EV, 3)} eV·s`], ['f₀', `${sci(M.PE_F0)} Hz`]] },
  crystal: { text: `一塊鎳晶體。它表面上間距為 ${M.DG.d} nm 的各列原子，對波長約為該值的波來說就是光柵。`, facts: () => [["列間距 d", `${M.DG.d} nm`]] },
  beam: { text: `電子經 ${M.DG.V} V 加速，正面撞擊晶體。`, facts: () => [["λ = h/√(2meV)", `${M.DG_LAM.toFixed(3)} nm`]] },
  polar: { text: "每個角度離開的電子數（示意圖；與撞擊點的距離代表計數）。在 50° 有一個峰，相鄰各列的波在此同相到達。", facts: () => [["峰值在", `${M.DG.th}°`], ["d sin θ", `${M.DG_BRAGG.toFixed(3)} nm`], ["德布羅意 λ", `${M.DG_LAM.toFixed(3)} nm`]] },
  detector: { text: "偵測器，從一個角度擺到另一個角度，計數散射的電子。", facts: s => [['angle', `${M.dgTh(s.c).toFixed(0)}°`]] },
  psi: { text: "波包：ψ 的實部（紅色），在它的包絡 |ψ|（灰色）之內。它是下方各個波的和。", facts: s => [['σx', M.pkS(s.c).toFixed(2)]] },
  phik: { text: "組成波包的各個波，每個波一根長條：它的振幅對其波數 k = p/ħ。", facts: s => [["中心 k₀", `${M.PK.k0}`], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)]] },
  widths: { text: "波包在位置上的散布與在波數上的散布。擠窄一個，另一個就變寬：兩者的乘積維持為 ½。", facts: s => [['σx', M.pkS(s.c).toFixed(2)], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)], ['σx·σk', (M.pkS(s.c) * M.pkSk(M.pkS(s.c))).toFixed(2)]] },
};
