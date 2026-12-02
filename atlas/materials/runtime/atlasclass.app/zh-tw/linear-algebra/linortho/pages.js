// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 2) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const XS = M.DATA.map(p => p[0]), YS = M.DATA.map(p => p[1]);
const DA = XS.map(x => [1, x]);

export const PAGES = [
  {
    kicker: "第 6 章", title: "正交性與最小平方法", sub: "最近的點就是垂直的那一點",
    body: `
      <p class="lede">5 筆測量值，${M.DATA.map(p => `(${p[0]}, ${p[1]})`).join(', ')}，沒有任何一條直線能通過全部的點。用矩陣的形式來說，要求直線 ${tex.inline("y = \\beta_0 + \\beta_1 x")} 通過每一點的方程組無解。那麼<i>最好</i>的直線是哪一條？</p>
      <p>圖形讓一條試驗直線在資料中心擺動，並畫出它在每個點所差的距離，也就是<b>殘差</b>。標準答案是<b>最小平方法</b>：挑出使殘差平方和最小的直線，這裡是 ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}，總平方誤差為 ${n(M.SSE)}。</p>
      <p>背後是一個幾何事實。直線或平面上離給定點最近的點，是由<b>垂線</b>求得的，而線性代數能在任何維度中作垂線。Legendre 在 1805 年發表了這個方法；Gauss 曾用它預測失蹤的矮行星穀神星將在何處重新出現，而它在 1801 年底被重新找到。</p>`,
    cam: cam('open', 13.5, { az: 4, dy: 0.2 }), lit: 'oRes', look: {}, scene: 'open',
    fig: "試驗直線，與它所差的距離",
  },
  {
    kicker: '6.1', title: "內積、長度與正交", sub: "u · v 與兩者的夾角",
    body: `
      <p class="lede">${tex.inline('\\mathbb{R}^n')} 中 <b>u</b> 與 <b>v</b> 的<b>內積</b>（點積）是 ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = \mathbf{u}^T\mathbf{v} = u_1v_1 + \cdots + u_nv_n`)}。它給出<b>長度</b> ${tex.inline(String.raw`\|\mathbf{v}\| = \sqrt{\mathbf{v} \cdot \mathbf{v}}`)}、<b>距離</b> ${tex.inline(String.raw`\|\mathbf{u} - \mathbf{v}\|`)}，以及夾角：</p>
      <div class="eq">${tex(String.raw`\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta`)}</div>
      <p>圖形中，${tex.inline(String.raw`\mathbf{u} = ${cv(M.U)}`)}，其中 ${tex.inline(String.raw`\|\mathbf{u}\| = \sqrt{10}`)}，長度為 ${M.VLEN} 的 <b>v</b> 繞著轉動。θ 為銳角時內積為正，直角時為零，超過直角後為負。當 ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = 0`)} 時，<b>u</b> 與 <b>v</b> <b>正交</b>，例如 ${tex.inline(String.raw`\langle -1, 3\rangle`)}：${tex.inline('3(-1) + 1(3) = 0')}。這時畢氏定理成立：${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`)}。</p>
      <p>由夾角公式可得兩個不等式：${tex.inline(String.raw`|\mathbf{u} \cdot \mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`)}（柯西–施瓦茨不等式）與 ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|`)}（三角不等式）。</p>
      <p>與子空間 <i>W</i> 正交的所有向量所成的集合，稱為它的<b>正交補空間</b> ${tex.inline('W^\\perp')}，也是子空間；圖形中，灰色的直線就是 Span{<b>u</b>} 的正交補空間。${tex.inline("A\\mathbf{x} = \\mathbf{0}")} 的每一個方程式都說 <i>A</i> 的某一列與 <b>x</b> 正交，所以</p>
      <div class="eq">${tex(String.raw`(\operatorname{Row} A)^\perp = \operatorname{Nul} A, \qquad (\operatorname{Col} A)^\perp = \operatorname{Nul} A^T`)}</div>
      <p>這就是為什麼在第 4 章中，對稱矩陣的零空間那條直線會與它的行空間互相垂直。</p>`,
    cam: cam('inner', 11, { az: 4, dy: 0.2 }), lit: 'iV', look: {}, scene: 'inner',
    fig: "u · v 在直角處變號",
  },
  {
    kicker: '6.2', title: "對直線的正交投影", sub: "ŷ = (y · u / u · u) u",
    body: `
      <p class="lede">給定非零向量 <b>u</b>，任何 <b>y</b> 都可以拆成沿著 <b>u</b> 的一部分，與正交於它的一部分：${tex.inline(String.raw`\mathbf{y} = \hat{\mathbf{y}} + \mathbf{z}`)}。要求 ${tex.inline(String.raw`(\mathbf{y} - c\mathbf{u}) \cdot \mathbf{u} = 0`)}，就得到倍數：</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{\mathbf{y} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}\,\mathbf{u}`)}</div>
      <p>對 ${tex.inline(String.raw`\mathbf{y} = ${cv(M.PY)}`)} 與 ${tex.inline(String.raw`\mathbf{u} = ${cv(M.PU)}`)}：${tex.inline(String.raw`\mathbf{y} \cdot \mathbf{u} = 5`)} 與 ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{u} = 5`)}，所以 ${tex.inline(String.raw`\hat{\mathbf{y}} = ${cv(M.PYH)}`)} 與 ${tex.inline(String.raw`\mathbf{z} = ${cv(M.PZ)}`)}。檢驗：${tex.inline(String.raw`\mathbf{z} \cdot \mathbf{u} = -2 + 2 = 0`)}。<b>y</b> 到這條直線的距離是 ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt5`)}。</p>
      <p>圖形中 <b>y</b> 到處游走，而 ŷ 沿著直線跟隨，使得虛線的 <b>z</b> 總是與直線成直角相交。</p>
      <p>有了<b>正交基底</b>（基底中的向量兩兩正交），投影最簡單。這時任何 <b>y</b> 的權重直接由內積得到，${tex.inline(String.raw`c_j = \frac{\mathbf{y} \cdot \mathbf{u}_j}{\mathbf{u}_j \cdot \mathbf{u}_j}`)}，不需要列簡化。若這些向量的長度也都是 1，這個基底就是<b>單範正交</b>的，各行為單範正交的矩陣 <i>U</i> 滿足 ${tex.inline("U^TU = I")}：它保持長度與角度，${tex.inline(String.raw`\|U\mathbf{x}\| = \|\mathbf{x}\|`)}。方陣的情形稱為<b>正交矩陣</b>，滿足 ${tex.inline("U^{-1} = U^T")}。</p>`,
    cam: cam('pline', 10.5, { az: 4, dy: 0.2 }), lit: 'pHat', look: {}, scene: 'pline',
    fig: "ŷ 就是從 y 作垂線的落點",
  },
  {
    kicker: '6.3', title: "正交投影", sub: "子空間中的最佳近似",
    body: `
      <p class="lede">對於任何具有正交基底 ${tex.inline(String.raw`\{\mathbf{u}_1, \dots, \mathbf{u}_p\}`)} 的子空間 <i>W</i>，做法相同：對每個基底向量作投影，再相加。</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \operatorname{proj}_W \mathbf{y} = \frac{\mathbf{y} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 + \cdots + \frac{\mathbf{y} \cdot \mathbf{u}_p}{\mathbf{u}_p \cdot \mathbf{u}_p}\mathbf{u}_p`)}</div>
      <p>圖形中的平面由 ${tex.inline(String.raw`\mathbf{u}_1 = ${cv(M.W1)}`)} 與 ${tex.inline(String.raw`\mathbf{u}_2 = ${cv(M.W2)}`)} 張成，兩者正交（${tex.inline('-4 + 5 - 1 = 0')}）。對於 ${tex.inline(String.raw`\mathbf{y} = ${cv(M.WY)}`)}，</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{9}{30}\mathbf{u}_1 + \frac{3}{6}\mathbf{u}_2 = ${cv(M.WYH)}, \qquad \mathbf{z} = \mathbf{y} - \hat{\mathbf{y}} = ${cv(M.WZ)}`)}</div>
      <p>而 <b>z</b> 與 ${tex.inline('\\mathbf{u}_1')} 和 ${tex.inline('\\mathbf{u}_2')} 都正交，所以與整個平面正交。</p>
      <p><b>最佳近似定理。</b>ŷ 是 <i>W</i> 中離 <b>y</b> 最近的點：對 <i>W</i> 中其他每個 <b>v</b> 都有 ${tex.inline(String.raw`\|\mathbf{y} - \hat{\mathbf{y}}\| < \|\mathbf{y} - \mathbf{v}\|`)}。原因是畢氏定理：${tex.inline(String.raw`\mathbf{y} - \mathbf{v} = (\mathbf{y} - \hat{\mathbf{y}}) + (\hat{\mathbf{y}} - \mathbf{v})`)} 是兩個正交部分的和，所以它的長度平方就是兩者長度平方的和。這裡，<b>y</b> 到平面的距離是 ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt{9.8} \approx ${M.norm(M.WZ).toFixed(2)}`)}。</p>
      <p>若以單範正交基底作為 <i>U</i> 的各行，公式就變成 ${tex.inline(String.raw`\operatorname{proj}_W \mathbf{y} = UU^T\mathbf{y}`)}。</p>`,
    cam: cam('pplane', 11, { az: -30, el: 38, dy: 0.3 }), lit: 'wHat', look: {}, scene: 'pplane',
    fig: "y、它在平面上的影子 ŷ，以及筆直向上的 z",
  },
  {
    kicker: '6.4', title: "Gram–Schmidt 正交化過程", sub: "把基底變成正交",
    body: `
      <p class="lede">任何基底都可以變成正交的：保留第一個向量，然後從之後的每個向量中，減去它對已經建好的向量的投影。對於 ${tex.inline(String.raw`\mathbf{x}_1 = ${cv(M.X1)}`)} 與 ${tex.inline(String.raw`\mathbf{x}_2 = ${cv(M.X2)}`)}：</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 = \mathbf{x}_1, \qquad \mathbf{v}_2 = \mathbf{x}_2 - \frac{\mathbf{x}_2 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 = ${cv(M.X2)} - \frac{4}{5}${cv(M.X1)} = ${cv(M.GV2)}`)}</div>
      <p>檢驗：${tex.inline(String.raw`\mathbf{v}_1 \cdot \mathbf{v}_2 = -1.2 + 1.2 = 0`)}。圖形中，${tex.inline('\\mathbf{x}_2')} 在 ${tex.inline('\\mathbf{x}_1')} 上投下影子，並以直角立起。張成的空間完全不變：${tex.inline('\\mathbf{v}_2')} 是 ${tex.inline('\\mathbf{x}_1')} 與 ${tex.inline('\\mathbf{x}_2')} 的組合。</p>
      <p>向量更多時，每個新的 ${tex.inline('\\mathbf{v}_k')} 都要減去它對先前每個 ${tex.inline('\\mathbf{v}_j')} 的投影。再把每個向量除以它的長度，就得到單範正交基底：這裡是 ${tex.inline(String.raw`\mathbf{q}_1 = \tfrac{1}{\sqrt5}${cv(M.X1)}`)} 與 ${tex.inline(String.raw`\mathbf{q}_2 = \tfrac{1}{\sqrt5}${cv([-1, 2])}`)}。</p>
      <p><b>QR 分解。</b>把這個過程記錄成矩陣，得到 ${tex.inline("A = QR")}，其中 <i>Q</i> 的各行單範正交，<i>R</i> 是上三角矩陣，${tex.inline("R = Q^TA")}：</p>
      <div class="eq">${tex(String.raw`${mt([M.X1, M.X2].map((_, i) => [M.X1[i], M.X2[i]]))} = \begin{bmatrix} \frac{2}{\sqrt5} & -\frac{1}{\sqrt5} \\ \frac{1}{\sqrt5} & \frac{2}{\sqrt5} \end{bmatrix}\begin{bmatrix} \sqrt5 & \frac{4}{\sqrt5} \\ 0 & \frac{3}{\sqrt5} \end{bmatrix}`)}</div>
      <p>電腦用 QR 來解最小平方問題，也用它來求特徵值。</p>`,
    cam: cam('gram', 10, { az: 4, dy: 0.2 }), lit: 'gV2', look: {}, scene: 'gram',
    fig: "x₂ 失去它在 x₁ 上的影子，並以直角立起",
  },
  {
    kicker: '6.5', title: "最小平方法", sub: "正規方程式 A<sup>T</sup>Ax̂ = A<sup>T</sup>b",
    body: `
      <p class="lede">當 ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} 無解時，次佳的做法是找一個 ${tex.inline('\\hat{\\mathbf{x}}')}，使 ${tex.inline('A\\hat{\\mathbf{x}}')} 盡可能接近 <b>b</b>：這就是<b>最小平方解</b>。${tex.inline('A\\hat{\\mathbf{x}}')} 的範圍是 Col <i>A</i>，所以由 6.3 節可知，最近的那個是 <b>b</b> 的投影，而誤差 ${tex.inline(String.raw`\mathbf{b} - A\hat{\mathbf{x}}`)} 與 <i>A</i> 的每一行都正交。這表示 ${tex.inline(String.raw`A^T(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}`)}：</p>
      <div class="eq">${tex(String.raw`A^TA\hat{\mathbf{x}} = A^T\mathbf{b}`)}</div>
      <p>這就是<b>正規方程式</b>。對開頭那組（假設的）資料求直線 ${tex.inline("y = \\beta_0 + \\beta_1x")}，<i>A</i> 有一行全是 1，另一行是 <i>x</i> 的值：</p>
      <div class="eq">${tex(String.raw`A = ${mt(DA)}, \quad \mathbf{y} = ${cv(YS)}, \quad A^TA = ${mt(M.ATA)}, \quad A^T\mathbf{y} = ${cv(M.ATY)}`)}</div>
      <p>解 ${tex.inline(String.raw`${mt(M.ATA)}\boldsymbol\beta = ${cv(M.ATY)}`)} 得到 ${tex.inline(`\\beta_0 = ${M.B0},\\ \\beta_1 = ${M.B1}`)}：直線 ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}。它的殘差是 −0.4、0.8、−1、1.2 與 −0.6；它們的平方和為 ${n(M.SSE)}。</p>
      <p>圖形把每個殘差平方畫成真正的正方形。當試驗直線擺動時，總面積在藍色直線的兩側都會增加，而在藍線上最小。同樣的正規方程式也可以用來擬合拋物線、平面，以及任何對未知係數呈線性的模型。</p>`,
    cam: cam('lsq', 13.5, { az: 4, dy: 0.2 }), lit: 'lSq', look: {}, scene: 'lsq',
    fig: "正方形在最小平方直線上最小",
  },
  {
    kicker: '6.6', title: "對稱矩陣與奇異值分解", sub: "每個矩陣都是一次旋轉、一次拉伸，再加一次旋轉",
    body: `
      <p class="lede"><b>對稱</b>矩陣（${tex.inline("A^T = A")}）有最好的特徵向量。<b>譜定理</b>：它的特徵值都是實數，屬於不同特徵值的特徵向量互相正交，而且可以寫成 ${tex.inline("A = PDP^T")}，其中 <i>P</i> 是正交矩陣。它沿著互相垂直的軸拉伸空間。</p>
      <p>任何矩陣，不論是不是方陣，都可以透過對稱矩陣 ${tex.inline('A^TA')} 得到同樣的處理。對於 ${tex.inline(String.raw`A = ${mt(M.SA)}`)}，</p>
      <div class="eq">${tex(String.raw`A^TA = ${mt(M.SATA)}, \quad \text{eigenvalues } 45 \text{ and } 5, \quad \mathbf{v}_1 = \tfrac{1}{\sqrt2}${cv([1, 1])},\ \mathbf{v}_2 = \tfrac{1}{\sqrt2}${cv([1, -1])}`)}</div>
      <p><b>奇異值</b>是它們的平方根，${tex.inline(String.raw`\sigma_1 = \sqrt{45} = 3\sqrt5 \approx ${M.SIG[0].toFixed(2)}`)} 與 ${tex.inline(String.raw`\sigma_2 = \sqrt5 \approx ${M.SIG[1].toFixed(2)}`)}。互相垂直的 ${tex.inline("\\mathbf{v}_1, \\mathbf{v}_2")} 落在互相垂直的向量 ${tex.inline(String.raw`A\mathbf{v}_i = \sigma_i\mathbf{u}_i`)} 上，其中 ${tex.inline(String.raw`\mathbf{u}_1 = \tfrac{1}{\sqrt{10}}${cv([1, 3])}`)} 與 ${tex.inline(String.raw`\mathbf{u}_2 = \tfrac{1}{\sqrt{10}}${cv([3, -1])}`)}：這就是圖形中橢圓的軸。這就是<b>奇異值分解</b>：</p>
      <div class="eq">${tex(String.raw`A = U\Sigma V^T, \qquad \Sigma = \begin{bmatrix} 3\sqrt5 & 0 \\ 0 & \sqrt5 \end{bmatrix}`)}</div>
      <p>由右往左讀：${tex.inline('V^T')} 旋轉，Σ 沿著各軸拉伸，<i>U</i> 再旋轉一次。每個 <i>m</i> × <i>n</i> 矩陣都有奇異值分解。只保留最大的奇異值，就得到矩陣的最佳低秩近似，這就是奇異值分解壓縮影像，以及找出資料主要方向（主成分分析）的方式。</p>`,
    cam: cam('svd', 13.5, { az: 4, dy: 0.2 }), lit: 'vAxes', look: {}, scene: 'svd',
    fig: "圓上互相垂直的 v₁、v₂ 落在橢圓的軸上",
  },
];

export const PLATES = {
  oData: { text: "5 個點，假設的資料。通過所有這些點的直線，就是這個不一致方程組的解。", facts: () => [["x̄, ȳ", `${M.XBAR}, ${M.YBAR}`]] },
  oLine: { text: "一條通過 (2, 3) 的試驗直線，它的斜率在最小平方斜率 0.8 附近擺動。", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [['line', `y = ${g(b0)} + ${g(b1)}x`], ["平方和", g(M.sse(b0, b1))]]; } },
  oRes: { text: "殘差 yᵢ − ŷᵢ。最小平方法使它們的平方和最小，最小為 3.6。", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [["平方和", g(M.sse(b0, b1))], ["最小可能值", g(M.SSE)]]; } },
  iPerp: { text: "Span{u}⊥：所有滿足 u · v = 0 的 v，即通過 ⟨−1, 3⟩ 的直線。", facts: () => [["u · ⟨−1, 3⟩", '0']] },
  iU: { text: "u = ⟨3, 1⟩。", facts: () => [['‖u‖', '√10 ≈ 3.16']] },
  iV: { text: "v，長度 2，正在轉動。u · v = ‖u‖‖v‖cos θ：θ 為銳角時為正，90° 時為 0，超過後為負。", facts: s => { const v = M.vAt(P('inner', s)); return [['v', ang(v)], ["u · v", g(M.dot(M.U, v))], ['θ', `${g(M.angleDeg(M.U, v), 1)}°`]]; } },
  pLine: { text: "由 u = ⟨2, 1⟩ 張成的直線 L。", facts: () => [["u · u", '5']] },
  pY: { text: "y，在 ⟨1, 3⟩ 附近游走。", facts: s => [['y', ang(M.yAt(P('pline', s)))]] },
  pHat: { text: "ŷ = (y · u / u · u) u：L 上離 y 最近的點。", facts: s => { const y = M.yAt(P('pline', s)); return [["y · u", g(M.dot(y, M.PU))], ['ŷ', ang(M.proj(y, M.PU))]]; } },
  pZ: { text: "z = y − ŷ，y 與 L 正交的部分。它的長度就是 y 到 L 的距離。", facts: s => { const y = M.yAt(P('pline', s)), z = M.sub(y, M.proj(y, M.PU)); return [['z', ang(z)], ["z · u", g(M.dot(z, M.PU))], ['‖z‖', g(M.norm(z))]]; } },
  wPlane: { text: "由正交向量 u₁ = ⟨2, 5, −1⟩ 與 u₂ = ⟨−2, 1, 1⟩ 張成的平面 W（畫成縮短的樣子）。", facts: () => [["u₁ · u₂", '0']] },
  wY: { text: "y，沿著垂直於平面的方向，穿過 ⟨1, 2, 3⟩ 上下移動。它的影子 ŷ 不動。", facts: s => [['y', ang(M.wyAt(P('pplane', s)))]] },
  wHat: { text: "ŷ = (9/30)u₁ + (3/6)u₂ = ⟨−0.4, 2, 0.2⟩，W 上離 y 最近的點。", facts: () => [['ŷ', ang(M.WYH)]] },
  wZ: { text: "z = y − ŷ，與 u₁ 及 u₂ 都正交。在 y = ⟨1, 2, 3⟩ 時，它是 ⟨1.4, 0, 2.8⟩，長度 √9.8。", facts: s => { const y = M.wyAt(P('pplane', s)), z = M.sub(y, M.WYH); return [["z · u₁", g(M.dot(z, M.W1))], ["z · u₂", g(M.dot(z, M.W2))], ['‖z‖', g(M.norm(z))]]; } },
  gLine: { text: "x₁ = ⟨2, 1⟩，保留為 v₁，以及它張成的直線。", facts: () => [['v₁', '⟨2, 1⟩']] },
  gX2: { text: "x₂ = ⟨1, 2⟩，與 x₁ 約成 37°。", facts: () => [["x₁ · x₂", '4']] },
  gShadow: { text: "x₂ 在 x₁ 上的投影：(4/5)x₁ = ⟨1.6, 0.8⟩。", facts: () => [['coefficient', '4/5']] },
  gV2: { text: "x₂ 減去（一部分）它的影子。全部減去後，v₂ = ⟨−0.6, 1.2⟩，與 v₁ 正交。", facts: s => { const v = M.gramAt(P('gram', s)); return [['v₂', ang(v)], ["v₁ · v₂", g(M.dot(M.X1, v))]]; } },
  lData: { text: "5 個資料點。", facts: () => [['n', '5']] },
  lBest: { text: "ŷ = 1.4 + 0.8x，由 A<sup>T</sup>Aβ = A<sup>T</sup>y 得到。", facts: () => [['β₀', `${M.B0}`], ['β₁', `${M.B1}`], ["平方和", g(M.SSE)]] },
  lTrial: { text: "一條通過 (2, 3) 的試驗直線。", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [['slope', g(b1)]]; } },
  lSq: { text: "每個殘差畫成一個正方形。它們的總面積就是殘差平方和。", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [["總面積", g(M.sse(b0, b1))], ["最小可能值", g(M.SSE)]]; } },
  vCircle: { text: "單位圓（灰色）與它在當下矩陣作用後的像（紅色），從 I 變到 A = [[3, 0], [4, 5]]。", facts: s => { const B = M.svdAt(P('svd', s)); return [['matrix', JSON.stringify(B.map(r => r.map(x => +x.toFixed(2))))]]; } },
  vAxes: { text: "v₁ = ⟨1, 1⟩/√2 與 v₂ = ⟨1, −1⟩/√2 的像。完整呈現時它們是 σ₁u₁ 與 σ₂u₂：互相垂直，是橢圓的軸。", facts: s => { const B = M.svdAt(P('svd', s)), p = M.app(B, M.SV[0]), q = M.app(B, M.SV[1]); return [['‖Av₁‖', g(M.norm(p))], ['‖Av₂‖', g(M.norm(q))], ["Av₁ · Av₂", g(M.dot(p, q))]]; } },
};
