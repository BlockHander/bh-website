// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const OSC_CAM = { target: [ST.osc + 0.6, -0.2, 0], az: 0, el: 4, dist: 29 };
const S = M.FIN.states;

export const PAGES = [
  {
    kicker: "第 3 章", title: "束縛態", sub: "位能井、能階與簡諧振子",
    body: `
      <p class="lede">把粒子困在一個區域中，不論是用牆壁、彈簧或吸引力，它的能量就不能再取任意值。只有某些駐波能夠放得進去，而且各有各的能量。「量子力學」的「量子」就是從這裡來的。</p>
      <p>圖中顯示的是最簡單的情形：粒子被困在兩道無法穿透的牆之間。它允許的能量依 1、4、9、16… 增加，而每個允許的態都是駐波，比前一個多一個波腹。</p>
      <p>本章對三種位能求解與時間無關的薛丁格方程式 <i>Ĥ</i>ψ = <i>E</i>ψ：無限深位能井、有限位能井，以及簡諧振子，並說明任何態如何由這些能量態組成。</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wstates', look: {}, scene: 'well',
    fig: "盒中粒子：能階為 n²",
  },
  {
    kicker: '3.1', title: "無限深位能井", sub: "Eₙ = n²π²ħ²/2mL²",
    body: `
      <p class="lede">令 0 &lt; <i>x</i> &lt; <i>L</i> 時 <i>V</i> = 0，外面 <i>V</i> = ∞。粒子不可能在牆內，所以那裡 ψ = 0，又因為 ψ 連續，ψ(0) = ψ(<i>L</i>) = 0。在內部，方程式是 −(ħ<sup>2</sup>/2<i>m</i>)ψ″ = <i>E</i>ψ，其解為 sin <i>kx</i>，<i>E</i> = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>。</p>
      <p>要在 <i>x</i> = <i>L</i> 處為零，需要 <i>kL</i> = <i>n</i>π：盒子裡剛好容納整數個半波長。所以</p>
      <div class="eq">${tex(String.raw`\psi_n(x) = \sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L}, \qquad E_n = \frac{n^2\pi^2\hbar^2}{2mL^2}, \quad n = 1, 2, 3, \dots`)}</div>
      <p>沒有 <i>n</i> = 0：那樣 ψ 會處處為零。最低能量不是零，這正是不確定性原理對受限粒子的要求。</p>
      <p><b>例題。</b>寬 ${M.L} nm 的盒中的電子：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_1 &= \frac{\pi^2(\hbar c)^2}{2m_ec^2L^2} = \frac{\pi^2(197.3\ \text{eV}\cdot\text{nm})^2}{2(511\,000\ \text{eV})(1\ \text{nm})^2} \\ &= ${M.E[0].toFixed(3)}\ \text{eV}\end{aligned}`)}</div>
      <p>所以 <i>E</i><sub>2</sub> = ${M.E[1].toFixed(3)} eV，<i>E</i><sub>3</sub> = ${M.E[2].toFixed(3)} eV。從 2 降到 1 放出 ${(M.E[1] - M.E[0]).toFixed(3)} eV，是一個 ${f(M.LAM21, 0)} nm 的紅外線光子。把盒子縮小一半，每個能階都升高為四倍：這就是為什麼較小的量子點發出較藍的光。</p>
      <p>一個被困在原子核大小的盒子裡的質子，盒寬 ${M.NUC.L} fm，<i>E</i><sub>1</sub> = ${M.NUC_E1.toFixed(1)} MeV：較重的質量與小得多的盒子，把尺度從 eV 移到 MeV，這就是核物理的能量。</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wlevels', look: {}, scene: 'well',
    fig: "能階為 E₁ 的 1、4、9、16 倍",
  },
  {
    kicker: '3.2', title: "疊加與完備性", sub: "任何態都是 φₙ 的和",
    body: `
      <p class="lede">位能井的態是<b>正規正交</b>的，∫ψ<sub><i>m</i></sub>ψ<sub><i>n</i></sub> <i>dx</i> = δ<sub><i>mn</i></sub>（<i>m</i> = <i>n</i> 時為 1，否則為 0），而且是<b>完備</b>的：盒內任何允許的函數都是它們的和（傅立葉正弦級數），</p>
      <div class="eq">${tex(String.raw`\Psi(x,0) = \sum_n c_n\psi_n(x), \qquad c_n = \int \psi_n(x)\,\Psi(x,0)\,dx`)}</div>
      <p>每一項各以自己的相位 <i>e</i><sup>−<i>iE<sub>n</sub>t</i>/ħ</sup> 演化，這就是對任何初始態求解方程式的方法。而且係數是有意義的：測量能量得到 <i>E</i><sub><i>n</i></sub> 的機率為 |<i>c</i><sub><i>n</i></sub>|<sup>2</sup>，所以</p>
      <div class="eq">${tex(String.raw`\sum_n |c_n|^2 = 1, \qquad \langle H\rangle = \sum_n |c_n|^2 E_n`)}</div>
      <p>圖中逐項建構一個均勻分布在盒子左半邊的粒子。係數 |<i>c</i><sub><i>n</i></sub>|<sup>2</sup>（藍色）是每個能量的機率，而且它們加起來趨近 1。</p>
      <p><b>例題。</b>Ψ = √(30/<i>L</i><sup>5</sup>) <i>x</i>(<i>L</i> − <i>x</i>) 在 <i>n</i> 為奇數時 <i>c</i><sub><i>n</i></sub> = 8√15/(<i>n</i>π)<sup>3</sup>，<i>n</i> 為偶數時為 0（這個態對中點對稱，所以沒有反對稱的態）。於是</p>
      <div class="eq">${tex(String.raw`|c_1|^2 = \frac{960}{\pi^6} = ${M.PAR_C1SQ.toFixed(4)}, \qquad \langle H\rangle = \frac{5\hbar^2}{mL^2} = ${M.PAR_H.toFixed(4)}\,E_1`)}</div>
      <p>這條拋物線幾乎就是基態，它的平均能量只比 <i>E</i><sub>1</sub> 高一點點。它永遠不可能更低：沒有任何態的 ⟨<i>H</i>⟩ 會低於最低能階，這就是變分法背後的想法。</p>`,
    cam: { target: [ST.expand, -1.6, 0], az: 0, el: 4, dist: 28 }, lit: 'sum', look: {}, scene: 'expand',
    fig: "用 φₙ 組成一個態",
  },
  {
    kicker: '3.3', title: "有限深位能井", sub: "尾巴進入禁區",
    body: `
      <p class="lede">讓牆壁變成有限的：寬度為 <i>L</i> 的位能井內 <i>V</i> = 0，外面 <i>V</i> = <i>V</i><sub>0</sub>。對束縛態（<i>E</i> &lt; <i>V</i><sub>0</sub>），內部的 ψ 仍像先前一樣振盪。在外面，也就是古典粒子絕不可能到達的地方，方程式變成 ψ″ = κ<sup>2</sup>ψ，其中</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}, \qquad \psi \propto e^{-\kappa|x|}`)}</div>
      <p>波洩漏進牆壁，並在<b>穿透深度</b> 1/κ 的距離內衰減。在牆壁處使 ψ 與 ψ′ 連續，得到只有某些能量才能滿足的條件。令 <i>z</i> = <i>kL</i>/2 與 <i>z</i><sub>0</sub> = (<i>L</i>/2)√(2<i>mV</i><sub>0</sub>)/ħ，偶態滿足 <i>z</i> tan <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>)，奇態滿足 −<i>z</i> cot <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>)，以數值方法求解。</p>
      <p><b>例題。</b>電子在深 ${M.FW.V0.toFixed(2)} eV、寬 ${M.FW.L.toFixed(2)} nm 的位能井中：<i>z</i><sub>0</sub> = ${M.FIN.z0.toFixed(3)}，允許 ${M.FIN_N} 個束縛態（<i>z</i><sub>0</sub> 每超過 π/2 就多一個，無條件進位）：</p>
      <table class="data">
        <tr><th></th>${S.map((_, j) => `<td><i>n</i> = ${j + 1}</td>`).join('')}</tr>
        <tr><th><i>E</i> (eV)</th>${S.map(s => `<td>${s.E.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>無限深位能井</th>${M.FIN_INF.map(e => `<td>${e.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>1/κ (nm)</th>${M.FIN_DEPTH.map(d => `<td>${d.toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>每個能階都低於無限深位能井的對應能階：洩漏出去使波實質上變寬，所以波長較長。最頂端、最靠近井口的態洩漏得最遠。一維位能井不論多淺，至少會有一個束縛態。</p>`,
    cam: { target: [ST.finite + 0.3, -0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'bound', look: {}, scene: 'finite',
    fig: "三個束縛態，洩漏進牆壁",
  },
  {
    kicker: '3.4', title: "簡諧振子", sub: "Eₙ = (n + ½)ħω",
    body: `
      <p class="lede">在任何平滑山谷的谷底附近，位能都是拋物線，<i>V</i> = ½<i>m</i>ω<sup>2</sup><i>x</i><sup>2</sup>。所以量子簡諧振子可以描述分子振動、固體中的原子，以及普朗克所猜測的光的每個模態。</p>
      <p>它的能階是等間距的：</p>
      <div class="eq">${tex(String.raw`E_n = \Big(n + \frac12\Big)\hbar\omega, \quad n = 0, 1, 2, \dots \qquad \psi_0 = \Big(\frac{m\omega}{\pi\hbar}\Big)^{1/4}e^{-m\omega x^2/2\hbar}`)}</div>
      <p>基態是高斯函數，具有<b>零點能量</b> ½ħω：振子永遠不可能完全靜止。每個 φ<sub><i>n</i></sub> 都是 <i>n</i> 次厄米多項式乘以該高斯函數，有 <i>n</i> 個節點。</p>
      <p>能量為 <i>E</i> 的古典振子在 <i>V</i> = <i>E</i> 處折返。量子振子則會在這些<b>轉折點</b>之外被找到：在基態時，有 ${(100 * M.HO_OUTSIDE).toFixed(1)}% 的時間（1 − erf 1，紅色的尾巴）。</p>
      <p><b>例題。</b>一氧化碳吸收波數為 ${M.CO.nu} cm<sup>−1</sup> 的紅外光，對應從 <i>n</i> = 0 到 1 的躍遷。把鍵當作彈簧：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hbar\omega &= hc\,\tilde\nu = ${M.CO_HW.toFixed(4)}\ \text{eV}, \quad \lambda = ${M.CO_LAM.toFixed(2)}\ \mu\text{m} \\ E_0 &= \tfrac12\hbar\omega = ${M.CO_ZPE.toFixed(3)}\ \text{eV} \\ \sqrt{\hbar/\mu\omega} &= ${M.CO_X0.toFixed(1)}\ \text{pm}\end{aligned}`)}</div>
      <p>其中 μ = ${(M.CO_MU / M.U).toFixed(3)} u 是 C 與 O 的約化質量。即使在絕對零度，兩個原子仍會抖動約 ${M.CO_X0.toFixed(0)} pm，而鍵長是 113 pm。</p>`,
    cam: OSC_CAM, lit: 'outside', look: {}, scene: 'osc',
    fig: "拋物線中的等間距能階",
  },
  {
    kicker: '3.5', title: "階梯算符", sub: "a⁺ 與 a⁻ 沿能階上下",
    body: `
      <p class="lede">狄拉克不必解微分方程式就找到了振子的能階。定義</p>
      <div class="eq">${tex(String.raw`\hat a_\pm = \frac{1}{\sqrt{2\hbar m\omega}}\big(\mp i\hat p + m\omega\hat x\big)`)}</div>
      <p>由 [<i>x̂</i>, <i>p̂</i>] = <i>i</i>ħ（第 5 章）可得</p>
      <div class="eq">${tex(String.raw`[\hat a_-, \hat a_+] = 1, \qquad \hat H = \hbar\omega\Big(\hat a_+\hat a_- + \frac12\Big)`)}</div>
      <p>因此 <i>Ĥ</i>(<i>â</i><sub>+</sub>ψ) = (<i>E</i> + ħω)(<i>â</i><sub>+</sub>ψ)：<i>â</i><sub>+</sub> 把能量為 <i>E</i> 的態變成能量為 <i>E</i> + ħω 的態，而 <i>â</i><sub>−</sub> 則變成能量為 <i>E</i> − ħω 的態。它們是<b>升階與降階算符</b>。對歸一化的態 |<i>n</i>⟩，</p>
      <div class="eq">${tex(String.raw`\hat a_+|n\rangle = \sqrt{n+1}\,|n+1\rangle, \qquad \hat a_-|n\rangle = \sqrt{n}\,|n-1\rangle`)}</div>
      <p>階梯必須有最底下的一階，因為能量不可能低於位能的底部：<i>â</i><sub>−</sub>|0⟩ = 0。這個一階方程式立即給出高斯基態，以及 <i>Ĥ</i>|0⟩ = ½ħω|0⟩。其他每個態都是 |<i>n</i>⟩ = (<i>â</i><sub>+</sub>)<sup><i>n</i></sup>|0⟩/√<i>n</i>!。</p>
      <p>同樣的代數貫穿整個物理學。在光的量子理論中，<i>â</i><sub>+</sub> 在某個模態中產生一個光子，<i>â</i><sub>−</sub> 則湮滅一個光子：普朗克的能量塊 <i>nhf</i> 就是這座階梯的各階。</p>`,
    cam: OSC_CAM, lit: 'ladder', look: {}, scene: 'osc',
    fig: "以 a⁺ 上升，以 a⁻ 下降",
  },
];

export const PLATES = {
  walls: { text: "無限高的牆：粒子絕不可能在牆內，所以它的波函數在兩端為零。", facts: () => [["寬度 L", `${M.L} nm（電子）`]] },
  wlevels: { text: "允許的能量 Eₙ = n²E₁，依比例繪製：是最低能量的 1、4、9、16 倍。", facts: () => M.E.map((e, i) => [`E${'₁₂₃₄'[i]}`, `${e.toFixed(3)} eV`]) },
  wstates: { text: "定態，每個畫在自己的能階上：盒子裡剛好容納整數個半波長。每個以自己的頻率 Eₙ/ħ 起伏。", facts: () => [['φₙ', "√(2/L) sin(nπx/L)"], ["內部的節點", "n − 1"]] },
  target: { text: "要組成的態：粒子均勻分布在盒子的左半邊，那裡 ψ = √(2/L)，其他地方為 0。", facts: () => [['cₙ', "2(1 − cos(nπ/2))/(nπ)"]] },
  sum: { text: "前 N 項 cₙφₙ 的和。每多一項，階梯就更陡一些；跳躍處的過衝始終不會完全消失（吉布斯現象）。", facts: s => [['terms', `${M.expandN(s.c)}`]] },
  coefs: { text: "每個 |cₙ|²：測量能量得到 Eₙ 的機率。每隔四項有一項為零。", facts: s => { const N = M.expandN(s.c); return [['|c₁|²', (M.cHalf(1) ** 2).toFixed(3)], ['|c₂|²', (M.cHalf(2) ** 2).toFixed(3)], [`Σ 到 n = ${N}`, M.HALF_SUM(N).toFixed(3)]]; } },
  pot: { text: `有限位能井：內部 V = 0，外部 ${M.FW.V0.toFixed(2)} eV。`, facts: () => [["深度 V₀", `${M.FW.V0.toFixed(2)} eV`], ['width', `${M.FW.L.toFixed(2)} nm`], ['z₀', M.FIN.z0.toFixed(3)]] },
  leak: { text: "在 E < V 之處，古典粒子絕不可能到達。量子粒子卻會在那裡被找到，它的波以 e^(−κ|x|) 衰減。", facts: () => S.map((s, j) => [`1/κ，能階 ${j + 1}`, `${M.FIN_DEPTH[j].toFixed(3)} nm`]) },
  flevels: { text: "束縛能階，共三個：兩側各有一條衰減的尾巴，能與內部的波相接的能量。", facts: () => S.map((s, j) => [`level ${j + 1}`, `${s.E.toFixed(3)} eV`]) },
  olevels: { text: "振子的能階 (n + ½)ħω：等間距，從比底部高半步處開始。", facts: () => [['spacing', 'ħω'], ['lowest', '½ħω']] },
  ostates: { text: "定態 φₙ，各在自己的能階上：有 n 個節點，隨 n 增大而變寬，各以 (n + ½)ω 起伏。", facts: () => [['φ₀', "高斯函數"], ['φₙ', 'Hₙ(ξ)e^(−ξ²/2)']] },
  inf: { text: "寬度相同的無限深位能井的前兩個能階，作為比較：有限位能井的能階較低。", facts: () => M.FIN_INF.slice(0, 2).map((e, j) => [`level ${j + 1}`, `${e.toFixed(3)} eV`]) },
  bound: { text: "束縛態，各畫在自己的能階上：內部是餘弦或正弦，外部是衰減的指數。", facts: () => S.map((s, j) => [`E${'₁₂₃'[j]}`, `${s.E.toFixed(3)} eV`]) },
  parab: { text: "拋物線位能 V = ½mω²x²：彈簧上的質量，或任何平滑山谷的谷底。", facts: () => [['ξ', 'x/√(ħ/mω)']] },
  outside: { text: "基態在古典轉折點（ξ = ±1）之外的機率，那裡 V > E。", facts: () => [['probability', `${(100 * M.HO_OUTSIDE).toFixed(1)}%`]] },
  ladder: { text: "升階算符 a⁺ 把態上移一階，高 ħω；降階算符 a⁻ 把它下移。|0⟩ 之下什麼也沒有：a⁻|0⟩ = 0。", facts: s => { const l = M.ladderAt(s.c); return [['state', `|${Math.round(l.n)}⟩`], ['energy', `${M.hoE(Math.round(l.n))} ħω`]]; } },
};
