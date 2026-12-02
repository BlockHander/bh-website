// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const VEC_CAM = { target: [ST.vec + 0.2, -0.2, 0], az: 22, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "第 5 章", title: "形式體系", sub: "態是向量，可觀測量是算符",
    body: `
      <p class="lede">波函數可以相加、縮放，也有重疊，就像箭頭一樣。量子力學把這點當真：態是可能態空間中一個長度為 1 的向量，可測量的物理量是作用在這些向量上的算符，而每一個機率都是某個投影的平方。</p>
      <p>圖中顯示的是有三個基底態的空間中的一個態。它沿三個軸的分量就是機率幅；它們的平方，也就是長條，是在每個基底態中找到系統的機率，而且加起來永遠等於 1。</p>
      <p>這是所有量子系統的語言，從電子的自旋（二維）到直線上的粒子（無限維）都是如此。本章列出它的規則：狄拉克記號、厄米算符、測量假設、對易子與一般的不確定性原理，以及時間演化。</p>`,
    cam: VEC_CAM, lit: 'probs', look: {}, scene: 'vec',
    fig: "態是單位向量",
  },
  {
    kicker: '5.1', title: "態是向量", sub: "右矢、左矢與內積",
    body: `
      <p class="lede">保羅·狄拉克的記號把態寫成<b>右矢</b> |ψ⟩。右矢存在於帶有內積的複向量空間中，這個空間稱為<b>希爾伯特空間</b>。對波函數而言，內積是一個積分：</p>
      <div class="eq">${tex(String.raw`\langle\phi|\psi\rangle = \int \phi^*(x)\,\psi(x)\,dx, \qquad \langle\phi|\psi\rangle^* = \langle\psi|\phi\rangle`)}</div>
      <p>⟨φ| 是<b>左矢</b>：括號的左半邊。當 ⟨ψ|ψ⟩ = 1 時，態已歸一化。給定一組正規正交基底 |<i>n</i>⟩（⟨<i>m</i>|<i>n</i>⟩ = δ<sub><i>mn</i></sub>），任何態都是基底右矢的和，其分量由投影求得：</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \sum_n c_n|n\rangle, \qquad c_n = \langle n|\psi\rangle, \qquad \sum_n |c_n|^2 = 1`)}</div>
      <p>第 3 章中位能井的 φ<sub><i>n</i></sub> 就是這樣的一組基底，那裡的 <i>c</i><sub><i>n</i></sub> 正是這些分量。</p>
      <p><b>例題。</b>在三維中，|ψ⟩ = (|1⟩ + 2|2⟩ + 3|3⟩)/√14。它的機率為</p>
      <div class="eq">${tex(String.raw`\frac{1}{14} = ${M.PROBS[0].toFixed(3)}, \quad \frac{4}{14} = ${M.PROBS[1].toFixed(3)}, \quad \frac{9}{14} = ${M.PROBS[2].toFixed(3)}`)}</div>
      <p>取 |φ⟩ = (|1⟩ + |2⟩)/√2，重疊為 ⟨φ|ψ⟩ = (1 + 2)/√28 = ${M.OVERLAP.toFixed(3)}，而 |⟨φ|ψ⟩|<sup>2</sup> = 9/28 = ${M.OVERLAP2.toFixed(3)}，就是處於 |ψ⟩ 的系統被發現處於 |φ⟩ 的機率。</p>`,
    cam: VEC_CAM, lit: 'comps', look: {}, scene: 'vec',
    fig: "分量是投影",
  },
  {
    kicker: '5.2', title: "可觀測量", sub: "厄米算符，實本徵值",
    body: `
      <p class="lede">每一個可測量的物理量，也就是<b>可觀測量</b>，都是一個線性算符 <i>Â</i>。它在 |ψ⟩ 中的期望值是 ⟨ψ|<i>Â</i>|ψ⟩，而測得的平均值對每個態都必須是實數，所以 <i>Â</i> 必須是<b>厄米</b>的，也就是等於它自己的共軛轉置：</p>
      <div class="eq">${tex(String.raw`\langle\phi|\hat A\psi\rangle = \langle\hat A\phi|\psi\rangle, \qquad A_{mn} = A_{nm}^*`)}</div>
      <p>算符的特殊態是它的<b>本徵向量</b>：<i>Â</i>|<i>a</i>⟩ = <i>a</i>|<i>a</i>⟩。對厄米算符而言，本徵值 <i>a</i> 是實數，對應不同本徵值的本徵向量互相正交，而且構成一組完備基底。圖中把</p>
      <div class="eq">${tex(String.raw`A = \begin{pmatrix}2 & 1\\ 1 & 2\end{pmatrix}`)}</div>
      <p>作用在每個單位向量上。大部分向量得到的結果既被拉長也被轉向。只有兩個方向只被拉長：(1, 1)/√2 被拉長 ${M.EIG[0].val} 倍，(1, −1)/√2 被拉長 ${M.EIG[1].val} 倍。這兩個就是本徵向量，而且它們互相垂直。</p>
      <p>常見的算符有：<i>x̂</i> 是乘以 <i>x</i>，<i>p̂</i> = −<i>i</i>ħ <i>d</i>/<i>dx</i>，以及哈密頓算符 <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>(<i>x̂</i>)，其本徵向量就是第 3 章的定態。位置與動量有連續譜：它們的「本徵函數」δ(<i>x</i> − <i>x</i><sub>0</sub>) 與 <i>e</i><sup><i>ipx</i>/ħ</sup> 無法歸一化，要透過積分而非求和來使用。</p>`,
    cam: { target: [ST.herm, -0.4, 0], az: 0, el: 4, dist: 26 }, lit: 'test', look: {}, scene: 'herm',
    fig: "本徵向量保持原方向",
  },
  {
    kicker: '5.3', title: "測量", sub: "得到一個本徵值，然後進入新的態",
    body: `
      <p class="lede">測量假設，分為三部分：</p>
      <p>1. 測量 <i>A</i> 會得到 <i>Â</i> 的某一個本徵值 <i>a</i><sub><i>n</i></sub>，不會得到別的值。<br>2. 得到 <i>a</i><sub><i>n</i></sub> 的機率是 |⟨<i>a</i><sub><i>n</i></sub>|ψ⟩|<sup>2</sup>（玻恩規則）。<br>3. 測量後立刻，態變成 |<i>a</i><sub><i>n</i></sub>⟩：馬上再測一次會得到相同的結果。</p>
      <p>第 3 步稱為<b>塌縮</b>，它不是由薛丁格方程式產生的，它在物理上的意義至今仍有爭論（哥本哈根詮釋、多世界詮釋、退相干）。但計算會看到什麼結果的規則則毫無疑問。</p>
      <p><b>例題。</b>取上一頁的算符 <i>A</i>，其本徵值為 3 與 1，以及態</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \frac{\sqrt3}{2}|a_1\rangle + \frac12|a_2\rangle`)}</div>
      <p>（圖中把它畫在離 |<i>a</i><sub>1</sub>⟩ ${M.MS.th}° 的位置）。每次測量得到 3 的機率是 ${M.P1.toFixed(2)}，得到 1 的機率是 ${M.P2.toFixed(2)}，而箭頭會落到該軸上。對許多份相同的系統：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle A\rangle &= (0.75)(3) + (0.25)(1) = ${M.MEAN_A.toFixed(1)} \\ \sigma_A &= \sqrt{(0.75)(9) + (0.25)(1) - 2.5^2} = ${M.SIG_A.toFixed(3)}\end{aligned}`)}</div>
      <p>任何一次測量都不會得到 2.5。如果 |ψ⟩ 是本徵向量，σ<sub><i>A</i></sub> 就會是零：結果是確定的。</p>`,
    cam: { target: [ST.measure, -0.2, 0], az: 0, el: 4, dist: 27 }, lit: 'mstate', look: {}, scene: 'measure',
    fig: "測量後：態落到某一個軸上",
  },
  {
    kicker: '5.4', title: "對易子與不確定性", sub: "[x̂, p̂] = iħ",
    body: `
      <p class="lede">算符不一定可交換：<i>ÂB̂</i> 可能與 <i>B̂Â</i> 不同。旋轉就說明了這一點（圖中把一本書先繞 <i>x</i> 轉 90° 再繞 <i>z</i> 轉，與先繞 <i>z</i> 再繞 <i>x</i> 轉；最後結果不同）。<b>對易子</b>衡量這個差異：</p>
      <div class="eq">${tex(String.raw`[\hat A, \hat B] = \hat A\hat B - \hat B\hat A, \qquad [\hat x, \hat p] = i\hbar`)}</div>
      <p>第二式可由作用在任意 <i>f</i> 上得出：<i>x</i>(−<i>i</i>ħ<i>f</i>′) − (−<i>i</i>ħ)(<i>xf</i>)′ = <i>i</i>ħ<i>f</i>。對任意兩個可觀測量，羅伯森不等式（1929 年）成立：</p>
      <div class="eq">${tex(String.raw`\sigma_A\,\sigma_B \ge \frac12\big|\langle[\hat A, \hat B]\rangle\big|`)}</div>
      <p>對 <i>x</i> 與 <i>p</i> 而言，這就是海森堡的 σ<sub><i>x</i></sub>σ<sub><i>p</i></sub> ≥ ħ/2。可交換的可觀測量是<b>相容的</b>：它們共用一組本徵向量基底，可以同時被精確得知，例如氫原子的 <i>Ĥ</i>、<i>L̂</i><sup>2</sup> 與 <i>L̂<sub>z</sub></i>（第 6 章）。不相容的則不行：角動量的三個分量滿足 [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>，與它們所生成的旋轉遵守同一條規則。</p>
      <p>時間不是算符，但<b>能量–時間</b>關係在以下意義上成立：存在時間為 τ 的態，其能量散布約為 ħ/τ。氫原子的 2p 態壽命為 τ = ${M.TAU2P * 1e9} ns，所以它的譜線自然寬度為 ħ/τ = ${sci(M.WIDTH_EV)} eV，或 1/(2πτ) ≈ ${f(M.WIDTH_HZ / 1e6, 0)} MHz。</p>`,
    cam: { target: [ST.commute, -1.0, 0], az: 18, el: 16, dist: 26 }, lit: 'zthenx', look: {}, scene: 'commute',
    fig: "兩次旋轉，兩種順序，兩種結果",
  },
  {
    kicker: '5.5', title: "時間演化", sub: "埃倫費斯特：平均值依古典方式運動",
    body: `
      <p class="lede">對與時間無關的 <i>Ĥ</i>，薛丁格方程式 <i>i</i>ħ <i>d</i>|ψ⟩/<i>dt</i> = <i>Ĥ</i>|ψ⟩ 的解由<b>時間演化算符</b>給出：</p>
      <div class="eq">${tex(String.raw`|\psi(t)\rangle = e^{-i\hat Ht/\hbar}|\psi(0)\rangle = \sum_n c_n e^{-iE_nt/\hbar}|n\rangle`)}</div>
      <p>它是么正的：它旋轉態向量而不改變其長度，所以機率守恆。任何期望值的變化為</p>
      <div class="eq">${tex(String.raw`\frac{d\langle Q\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H, \hat Q]\rangle + \Big\langle\frac{\partial\hat Q}{\partial t}\Big\rangle`)}</div>
      <p>因此與 <i>Ĥ</i> 可交換的可觀測量是<b>守恆</b>的。對 <i>x</i> 與 <i>p</i> 而言，就得到<b>埃倫費斯特定理</b>（1927 年）：</p>
      <div class="eq">${tex(String.raw`\frac{d\langle x\rangle}{dt} = \frac{\langle p\rangle}{m}, \qquad \frac{d\langle p\rangle}{dt} = -\Big\langle\frac{\partial V}{\partial x}\Big\rangle`)}</div>
      <p>平均值遵守牛頓定律，其中的力是對波包取平均的力。在力在波包範圍內幾乎不變的地方，例如任何大的物體，中心的運動就與古典粒子完全相同。對簡諧振子而言，力與 <i>x</i> 成線性關係，所以不論大小都精確成立：被位移的基態高斯波包（<b>相干態</b>，即圖中所示）以 ⟨<i>x</i>⟩ = <i>x</i><sub>0</sub> cos ω<i>t</i> 來回擺動，並保持形狀不變。雷射光就處於這類相干態。</p>`,
    cam: { target: [ST.ehren, -0.6, 0], az: 0, el: 4, dist: 25 }, lit: 'cohere', look: {}, scene: 'ehren',
    fig: "波包與球一起擺動",
  },
];

export const PLATES = {
  basis: { text: "三個正規正交基底態：每個長度為 1，彼此互相垂直。", facts: () => [['⟨m|n⟩', 'δₘₙ']] },
  state: { text: "態 |ψ⟩：長度為 1 的向量。它的方向才是物理，整體相位則不是。", facts: s => [['|ψ⟩', `(${M.vecAt(s.c).map(c => c.toFixed(2)).join(', ')})`]] },
  comps: { text: "分量 cₙ = ⟨n|ψ⟩：|ψ⟩ 沿每個基底態延伸多遠。", facts: s => M.vecAt(s.c).map((c, i) => [`c${'₁₂₃'[i]}`, c.toFixed(3)]) },
  probs: { text: "找到每個基底態的機率 |cₙ|²。它們加起來為 1，因為 |ψ⟩ 的長度為 1。", facts: s => M.vecAt(s.c).map((c, i) => [`|c${'₁₂₃'[i]}|²`, (c * c).toFixed(3)]) },
  circle: { text: "平面上的每一個單位向量。", facts: () => [] },
  ellipse: { text: "算符 A 對它們每一個做了什麼：圓變成橢圓，橢圓的軸就是本徵向量。", facts: () => [['semi-axes', "3 與 1"]] },
  eigen: { text: "A 的本徵向量，彼此垂直。沿著它們，A 只做拉伸，拉伸的倍數就是本徵值。", facts: () => M.EIG.map(e => [`eigenvalue ${e.val}`, `(${e.vec.map(x => x.toFixed(3)).join(', ')})`]) },
  test: { text: "測試向量 v（藍）與 Av（紅）一起轉動。只有在本徵向量上，兩者才指向同一方向。", facts: s => { const th = M.hermTh(s.c), v = [Math.cos(th), Math.sin(th)], w = M.apply(M.A, v); return [['v', `(${v.map(x => x.toFixed(2)).join(', ')})`], ["Av", `(${w.map(x => x.toFixed(2)).join(', ')})`]]; } },
  axes: { text: "A 的本徵向量：測量 A 之後，態只可能留在這些態上。", facts: () => [['|a₁⟩', "值 3"], ['|a₂⟩', "值 1"]] },
  mstate: { text: "每次試驗：製備一份新的、離 |a₁⟩ 30° 的複本，然後測量。它有四分之三的機會落到 |a₁⟩。", facts: s => { const t = M.trialAt(s.c); return [['P(3)', M.P1.toFixed(2)], ['P(1)', M.P2.toFixed(2)], ["這次試驗", t.snap > 0.5 ? `${t.out ? 1 : 3}` : '—']]; } },
  counts: { text: "到目前為止每種結果所占的比例，以及預測的 3/4 與 1/4（黑線）。", facts: s => { const t = M.trialAt(s.c); return [['trials', `${t.n}`], ["得到 3", `${t.n1}`]]; } },
  xthenz: { text: "一本書先繞 x 轉 90°，再繞 z 轉 90°。", facts: () => [['order', 'Rz·Rx']] },
  zthenx: { text: "同樣兩次旋轉，順序相反：先繞 z 轉 90°，再繞 x 轉 90°。書的最後位置不同，因為旋轉不可交換。", facts: () => [['order', 'Rx·Rz'], ["[Lx, Ly]", 'iħLz']] },
  raxes: { text: "旋轉所繞的軸：x 向右，z 朝向你。", facts: () => [] },
  well5: { text: "簡諧位能，V = ½mω²x²。", facts: () => [] },
  cohere: { text: "相干態：基態的高斯波包被位移後，來回擺動而不擴散。它的中心是 ⟨x⟩。", facts: s => [['⟨x⟩', M.ehX(s.c).toFixed(2)]] },
  classic: { text: "從同一位置釋放的古典球。由於力與 x 成線性關係，埃倫費斯特定理讓 ⟨x⟩ 與它完全吻合。", facts: s => [['x', M.ehX(s.c).toFixed(2)]] },
};
