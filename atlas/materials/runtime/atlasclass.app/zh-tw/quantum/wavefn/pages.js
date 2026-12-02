// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const PLANE_CAM = { target: [ST.plane - 0.4, -0.4, 0], az: 24, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "第2章", title: "波函數", sub: "玻恩規則與薛丁格方程式",
    body: `
      <p class="lede">在量子力學中，關於一個粒子所有能夠知道的資訊，都包含在一個複數函數中，也就是它的<b>波函數</b> Ψ(<i>x</i>, <i>t</i>)。它不是任何介質中的波，也無法直接測量。它給出的是機率。</p>
      <p>圖中把複數波畫成螺旋線：實部沿頁面向上，虛部朝向你。每個點都有大小與相位，隨著時間流動，相位會旋轉。</p>
      <p>本章列出規則：Ψ 的意義（玻恩規則）、如何由它求得平均值（期望值）、動量如何進入（作為算符）、Ψ 如何隨時間變化（薛丁格方程式），以及機率永遠不變的特殊態（定態）。</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "畫成螺旋線的複數波",
  },
  {
    kicker: '2.1', title: "玻恩規則", sub: "|Ψ|² 是機率密度",
    body: `
      <p class="lede">馬克斯·玻恩的詮釋（1926 年）：在時刻 <i>t</i>，在 <i>a</i> 與 <i>b</i> 之間找到粒子的機率，是該處 |Ψ|<sup>2</sup> 下方的面積，</p>
      <div class="eq">${tex(String.raw`P(a < x < b) = \int_a^b |\Psi(x,t)|^2\,dx, \qquad |\Psi|^2 = \Psi^*\Psi`)}</div>
      <p>所以 |Ψ|<sup>2</sup> 是<i>每單位長度</i>的機率，而 Ψ 的單位是 1/√長度。由於粒子一定在某處，總和必須是 1。滿足這一點的波函數稱為<b>歸一化</b>的：</p>
      <div class="eq">${tex(String.raw`\int_{-\infty}^{\infty} |\Psi(x,t)|^2\,dx = 1`)}</div>
      <p><b>歸一化。</b>取盒子從 0 到 <i>L</i> 內的 Ψ = <i>A x</i>(<i>L</i> − <i>x</i>)，盒外為零。那麼 ∫<i>A</i><sup>2</sup><i>x</i><sup>2</sup>(<i>L</i> − <i>x</i>)<sup>2</sup> <i>dx</i> = <i>A</i><sup>2</sup><i>L</i><sup>5</sup>/${M.NORM_A2}，所以 <i>A</i> = √(${M.NORM_A2}/<i>L</i><sup>5</sup>)。</p>
      <p><b>例題。</b>圖中的態是寬度為 <i>L</i> 的盒子最低能階中的粒子，ψ = √(2/<i>L</i>) sin(π<i>x</i>/<i>L</i>)。在第一個四分之一區間找到它的機率：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{2}{L}\int_0^{L/4}\sin^2\frac{\pi x}{L}\,dx = \frac14 - \frac{1}{2\pi} \\ &= ${M.BORN_P.toFixed(4)}\end{aligned}`)}</div>
      <p>小於四分之一，因為靠近牆壁處 |ψ|<sup>2</sup> 很小。一次測量只給出一個確定的位置；玻恩規則說明的是，對許多以相同方式製備的粒子，每個位置出現的頻率。</p>`,
    cam: { target: [ST.born, -0.6, 0], az: 0, el: 4, dist: 27 }, lit: 'area', look: {}, scene: 'born',
    fig: "|ψ|² 下方的面積就是機率",
  },
  {
    kicker: '2.2', title: "期望值", sub: "許多次測量的平均",
    body: `
      <p class="lede">對許多粒子測量 <i>x</i>，它們全都製備在同一個態 Ψ。結果會散開，而它們的直方圖填出 |Ψ|<sup>2</sup>。它們的平均就是<b>期望值</b>：</p>
      <div class="eq">${tex(String.raw`\langle x\rangle = \int x\,|\Psi|^2\,dx, \qquad \langle x^2\rangle = \int x^2|\Psi|^2\,dx`)}</div>
      <p>而它們的散布是標準差</p>
      <div class="eq">${tex(String.raw`\sigma_x = \sqrt{\langle x^2\rangle - \langle x\rangle^2}`)}</div>
      <p>⟨<i>x</i>⟩ 並不是任何一次測量預期會得到的值；它甚至可能是粒子永遠不會被找到的位置（節點）。</p>
      <p><b>例題。</b>盒子的基態，|ψ|<sup>2</sup> = (2/<i>L</i>) sin<sup>2</sup>(π<i>x</i>/<i>L</i>)：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle x\rangle &= \frac{L}{2} \\ \langle x^2\rangle &= L^2\Big(\frac13 - \frac{1}{2\pi^2}\Big) = ${M.X2.toFixed(4)}\,L^2 \\ \sigma_x &= L\sqrt{\frac{1}{12} - \frac{1}{2\pi^2}} = ${M.SIGMA.toFixed(3)}\,L\end{aligned}`)}</div>
      <p>對寬 ${M.L} nm 的盒中的電子，σ<sub><i>x</i></sub> = ${M.SIGMA.toFixed(2)} nm。圖中畫出 ${M.EXP.n} 次測量：隨著次數增加，它們的平均與散布會趨近這些值。</p>
      <p>同樣的方法適用於任何 <i>x</i> 的函數：例如 ⟨<i>V</i>⟩ = ∫<i>V</i>(<i>x</i>)|Ψ|<sup>2</sup> <i>dx</i>。</p>`,
    cam: { target: [ST.expect, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'mean', look: {}, scene: 'expect',
    fig: "測量填出 |ψ|²",
  },
  {
    kicker: '2.3', title: "動量作為算符", sub: "p̂ = −iħ ∂/∂x",
    body: `
      <p class="lede">波數確定的波 Ψ = <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>，具有德布羅意動量 <i>p</i> = ħ<i>k</i>。對它微分會把那個 <i>k</i> 帶下來：</p>
      <div class="eq">${tex(String.raw`-i\hbar\frac{\partial}{\partial x}e^{i(kx-\omega t)} = \hbar k\,e^{i(kx-\omega t)}`)}</div>
      <p>所以在量子力學中，動量變成一個<b>算符</b>，一道作用在 Ψ 上的指令：</p>
      <div class="eq">${tex(String.raw`\hat p = -i\hbar\frac{\partial}{\partial x}, \qquad \langle p\rangle = \int \Psi^*\Big(-i\hbar\frac{\partial\Psi}{\partial x}\Big)dx`)}</div>
      <p>平面波是 <i>p̂</i> 的<b>本徵函數</b>：作用在它上面，會得回同一個函數乘上一個數，也就是它的動量。注意 |Ψ|<sup>2</sup> = 1 處處成立：動量確定，就意味著位置完全未知，正如不確定性原理所要求的。</p>
      <p><b>例題。</b>波長 λ = ${M.PW.lam} nm 的電子，<i>k</i> = 2π/λ = ${M.PW_K.toFixed(2)} nm<sup>−1</sup>，所以</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p &= \hbar k = ${ts(M.PW_P, 3)}\ \text{kg}\cdot\text{m/s} \\ E &= \frac{\hbar^2k^2}{2m_e} = ${M.PW_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>實數的波函數，例如盒中的駐波，⟨<i>p</i>⟩ = 0：上面的積分此時是純虛數，而期望值必須是實數，所以它為零。它由相等份量的 <i>e</i><sup><i>ikx</i></sup> 與 <i>e</i><sup>−<i>ikx</i></sup> 組成，分別向左與向右運動。</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "確定的動量：e^(ikx)",
  },
  {
    kicker: '2.4', title: "薛丁格方程式", sub: "Ψ 如何隨時間變化",
    body: `
      <p class="lede">埃爾溫·薛丁格的方程式（1926 年）之於量子力學，就像 <i>F</i> = <i>ma</i> 之於力學：給定現在的 Ψ 與位能 <i>V</i>(<i>x</i>)，它就決定了之後每一個時刻的 Ψ。</p>
      <div class="eq">${tex(String.raw`i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x)\Psi`)}</div>
      <p>右邊是<b>哈密頓算符</b>，也就是總能量算符 <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>，作用在 Ψ 上。</p>
      <p>對自由粒子（<i>V</i> = 0），若 ħω = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>，也就是 <i>E</i> = <i>p</i><sup>2</sup>/2<i>m</i>，平面波就是解。由於 ω 隨 <i>k</i><sup>2</sup> 增長，波數加倍會使相位轉得快四倍（圖中的兩條螺旋線）。波峰以<b>相速度</b> ω/<i>k</i> = ħ<i>k</i>/2<i>m</i> 前進，是粒子速度的一半。對 ${M.PW.lam} nm 的電子：<i>v</i> = <i>p</i>/<i>m</i> = ${sci(M.PW_V)} m/s，波峰速度為 ${sci(M.PW_VPH)} m/s。（第 4 章會說明，波包，也就是粒子本身，以完整的速度前進。）</p>
      <p>這個方程式是線性的：如果 Ψ<sub>1</sub> 與 Ψ<sub>2</sub> 是解，那麼任何 <i>c</i><sub>1</sub>Ψ<sub>1</sub> + <i>c</i><sub>2</sub>Ψ<sub>2</sub> 也是解。這就是雙狹縫背後的<b>疊加原理</b>。而且它使總機率在所有時間都保持為 1，所以歸一化過一次的波函數會一直保持歸一化。</p>`,
    cam: PLANE_CAM, lit: 'wave2', look: {}, scene: 'plane',
    fig: "k 加倍，ω 變四倍",
  },
  {
    kicker: '2.5', title: "定態", sub: "變數分離",
    body: `
      <p class="lede">當 <i>V</i> 不隨時間改變時，試取 Ψ(<i>x</i>, <i>t</i>) = ψ(<i>x</i>)φ(<i>t</i>)。方程式分成兩個：φ(<i>t</i>) = <i>e</i><sup>−<i>iEt</i>/ħ</sup>，而 ψ 必須滿足<b>與時間無關的薛丁格方程式</b></p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V\psi = E\psi, \quad\text{that is}\quad \hat H\psi = E\psi`)}</div>
      <p>它的解就是能量確定的態。在每個這樣的態中，只有相位在轉動，所以 |Ψ|<sup>2</sup> = |ψ|<sup>2</sup> 永遠不變：這就是<b>定態</b>（圖的上方）。其中的每個期望值都是常數。</p>
      <p>任何會運動的東西，都是不同能量的定態的疊加。對其中兩個而言，</p>
      <div class="eq">${tex(String.raw`|\Psi|^2 = \tfrac12\big[\psi_1^2 + \psi_2^2 + 2\psi_1\psi_2\cos\big((E_2 - E_1)t/\hbar\big)\big]`)}</div>
      <p>它以週期 <i>h</i>/(<i>E</i><sub>2</sub> − <i>E</i><sub>1</sub>) 來回晃動（下方）。</p>
      <p><b>例題。</b>${M.L} nm 的盒子中的電子，<i>E</i><sub>1</sub> = ${M.E1.toFixed(3)} eV，<i>E</i><sub>2</sub> = 4<i>E</i><sub>1</sub> = ${M.E2.toFixed(3)} eV（第 3 章）。在 (ψ<sub>1</sub> + ψ<sub>2</sub>)/√2 中：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \frac{h}{E_2 - E_1} = \frac{${ts(M.H_EV, 3)}\ \text{eV}\cdot\text{s}}{${M.DE.toFixed(3)}\ \text{eV}} = ${M.PERIOD.toFixed(2)}\ \text{fs} \\ \langle x\rangle &= \frac{L}{2} - \frac{16L}{9\pi^2}\cos\omega t\end{aligned}`)}</div>
      <p>⟨<i>x</i>⟩ 在中點兩側各擺動 ${M.XAMP.toFixed(3)}<i>L</i>。測量能量會得到 ${M.E1.toFixed(3)} eV 或 ${M.E2.toFixed(3)} eV，各占一半的機會，永遠不會得到平均值 ${M.E_MEAN.toFixed(3)} eV。</p>`,
    cam: { target: [ST.slosh, -1.4, 0], az: 14, el: 8, dist: 30 }, lit: 'super', look: {}, scene: 'slosh',
    fig: "一個定態，以及兩個晃動的態",
  },
];

export const PLATES = {
  wave1: { text: "平面波 e^(i(kx − ωt))，畫成螺旋線：實部向上，虛部朝向你。左端的箭頭是 x = 0 處的 ψ，以複平面上的點表示，以 ω 轉動。", facts: () => [['momentum', "p = ħk"], ['|ψ|²', "處處為 1"]] },
  wave2: { text: "波數為兩倍的波：動量為兩倍，能量為四倍，所以它的相位轉得快四倍。", facts: () => [['k', '2k'], ["ω = ħk²/2m", '4ω']] },
  modsq: { text: "平面波的機率密度：在每個 x 都相同。動量確定，位置就完全未知。", facts: () => [['|e^(iθ)|²', '1']] },
  walls: { text: "無限深位能井的牆壁：粒子不可能超出牆外，所以那裡 ψ 為零。", facts: () => [['width', 'L']] },
  psi: { text: "波函數本身。它的值不是機率；它可以是負的，也可以是複數。", facts: () => [['ψ(x)', "√(2/L) sin(πx/L)"], ['units', '1/√length']] },
  rho: { text: "機率密度 |ψ|²：每單位長度的機率。它的總面積是 1。", facts: () => [['peak', "在 x = L/2 處為 2/L"], ['area', '1']] },
  area: { text: "在 0 與 b 之間找到粒子的機率：|ψ|² 在 b 以內的面積。", facts: s => { const b = M.bornB(s.c); return [['b', `${b.toFixed(2)}L`], ['P(0 < x < b)', M.wellP(1, b, 1).toFixed(3)]]; } },
  hist: { text: "測得位置的直方圖，每個位置都來自處於同一個態的新粒子，縮放後使其面積為 1。", facts: s => [['measurements', `${M.expN(s.c)}`]] },
  density: { text: "|ψ|²，隨著測量愈堆愈多，直方圖趨近的曲線。", facts: () => [['⟨x⟩', '0.5L'], ['σx', `${M.SIGMA.toFixed(3)}L`]] },
  mean: { text: "測量結果的累計平均，趨近 ⟨x⟩ = ∫x|ψ|² dx = L/2。", facts: s => { const n = M.expN(s.c); return [["目前的平均", n > 1 ? `${M.runMean(n).toFixed(3)}L` : '—'], ['⟨x⟩', '0.500L']]; } },
  spread: { text: "平均值兩側各一個標準差，趨近 σx。", facts: s => { const n = M.expN(s.c); return [["目前的散布", n > 1 ? `${M.runSigma(n).toFixed(3)}L` : '—'], ['σx', `${M.SIGMA.toFixed(3)}L`]]; } },
  stat: { text: "基態 Ψ₁ = φ₁(x)e^(−iE₁t/ħ)。它的形狀始終不變；只有相位在轉動。", facts: () => [["E₁（1 nm，電子）", `${M.E1.toFixed(3)} eV`]] },
  statrho: { text: "|Ψ₁|² = |φ₁|²：相位抵消，所以機率密度在每個時刻都相同。", facts: () => [["隨時間變化", 'no']] },
  super: { text: "(φ₁ + φ₂)/√2 的 |Ψ|²。交叉項以 (E₂ − E₁)/ħ 轉動，所以機率從一側晃到另一側。", facts: s => [['period', `${M.PERIOD.toFixed(2)} fs`], ["目前的 ⟨x⟩", `${M.xMean(M.sloshW(s.c)).toFixed(2)}L`]] },
  xmean: { text: "⟨x⟩ = L/2 − (16L/9π²) cos ωt，繞著位能井的中點擺動。", facts: s => [['⟨x⟩', `${M.xMean(M.sloshW(s.c)).toFixed(3)}L`], ['amplitude', `${M.XAMP.toFixed(3)}L`]] },
};
