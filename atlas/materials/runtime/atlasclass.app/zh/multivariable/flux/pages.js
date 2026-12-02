// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 16) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "第 7 章", title: "通量、斯托克斯定理与散度", sub: "穿过曲面的流量",
    body: `
      <p class="lede">第 6 章把场<i>沿着</i>曲线加起来。本章把它<i>穿过</i>曲面加起来：每秒有多少水穿过一张网，有多少电场从一个封闭的盒子里穿出。这个总量就是<b>通量</b>。</p>
      <p>图中是 <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ 穿出半径为 2 的球面。在每个点上，它都正对着曲面穿过。</p>
      <p>场的两个新导数，<b>散度</b>和<b>旋度</b>，引出最后两个大定理。<b>斯托克斯定理</b>把穿过曲面的旋度与绕其边界的环流联系起来。<b>散度定理</b>把穿出封闭曲面的通量与内部的散度联系起来。</p>`,
    cam: cam('flux', [0, 0, 0], 140, 22, 15), lit: 'xArrows', look: {}, scene: 'flux',
    fig: "F = ⟨x, y, z⟩ 穿出球面",
  },
  {
    kicker: '7.1', title: "旋度与散度", sub: "场如何旋转、如何扩散",
    body: `
      <p class="lede">对 <b>F</b> = ⟨<i>P</i>, <i>Q</i>, <i>R</i>⟩，把 ∇ = ⟨∂/∂<i>x</i>, ∂/∂<i>y</i>, ∂/∂<i>z</i>⟩ 当作一个向量。它与 <b>F</b> 的点积是<b>散度</b>，叉积是<b>旋度</b>：</p>
      <div class="eq">${tex(String.raw`\operatorname{div}\mathbf F = \nabla\cdot\mathbf F = P_x + Q_y + R_z`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}\nabla\times\mathbf F = \langle &R_y - Q_z,\\ &P_z - R_x,\ Q_x - P_y\rangle\end{aligned}`)}</div>
      <p>散度是一个数：流从一点向外扩散得多快。旋度是一个向量：它的方向是微小叶轮转动所绕的轴，它的长度是叶轮转速的两倍。</p>
      <p>螺旋场 <b>S</b> = ⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩ 的 div <b>S</b> = 1 + 1 = 2，curl <b>S</b> = ⟨0, 0, 1 − (−1)⟩ = ⟨0, 0, 2⟩。它的粒子向外盘旋，叶轮每秒转 1 弧度。</p>
      ${rows(['field', 'div', 'curl'], [["⟨<i>x</i>, <i>y</i>, <i>z</i>⟩", '3', '<b>0</b>'], ["⟨−<i>y</i>, <i>x</i>, 0⟩", '0', '⟨0, 0, 2⟩'], ["⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩", '2', '⟨0, 0, 2⟩']])}
      <p>对任何光滑的 <i>f</i> 和 <b>F</b>，有两个恒等式成立：curl(∇<i>f</i>) = <b>0</b>，所以梯度场从不旋转；以及 div(curl <b>F</b>) = 0。</p>`,
    cam: cam('spiral', [0, 0, 0.3], 150, 50, 15), lit: 'dWheel', look: {}, scene: 'spiral',
    fig: "同时扩散与旋转",
  },
  {
    kicker: '7.2', title: "参数曲面与面积", sub: "由矩形得到的曲面",
    body: `
      <p class="lede">曲线需要一个参数，曲面需要两个。<b>r</b>(<i>u</i>, <i>v</i>) 把 <i>uv</i> 平面上的一个区域映射到空间中的一个曲面上。抛物面 <i>z</i> = <i>x</i>² + <i>y</i>²（<i>x</i>² + <i>y</i>² ≤ 1）为</p>
      <div class="eq">${tex(String.raw`\mathbf r(u, \theta) = \langle u\cos\theta,\ u\sin\theta,\ u^2\rangle`)}</div>
      <p>其中 0 ≤ <i>u</i> ≤ 1，0 ≤ θ ≤ 2π。一个小的 Δ<i>u</i> × Δθ 矩形映射成一小块曲面，它近似是边为 <b>r</b><sub><i>u</i></sub>Δ<i>u</i> 和 <b>r</b><sub>θ</sub>Δθ 的平行四边形。它的面积是 |<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>| Δ<i>u</i> Δθ，所以</p>
      <div class="eq">${tex(String.raw`\text{Area} = \iint_D |\mathbf r_u \times \mathbf r_\theta|\,du\,d\theta`)}</div>
      <p>这里 <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> = ⟨−2<i>u</i>² cos θ, −2<i>u</i>² sin θ, <i>u</i>⟩，长度为 <i>u</i>√(1 + 4<i>u</i>²)：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^{2\pi}\!\!\int_0^1 u\sqrt{1+4u^2}\,du\,d\theta\\ &\quad= \frac{\pi(5\sqrt5 - 1)}{6} \approx ${f(M.PAR_AREA, 3)}\end{aligned}`)}</div>
      <p>向量 <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> 也是曲面的<b>法向量</b>，7.3 要用到它。对图形 <i>z</i> = <i>g</i>(<i>x</i>, <i>y</i>)，公式变为 ∬ √(1 + <i>g<sub>x</sub></i>² + <i>g<sub>y</sub></i>²) <i>dA</i>。</p>`,
    cam: cam('surf', [0, 0, 0.7], 150, 46, 14), lit: 'pVecs', look: {}, scene: 'surf',
    fig: "一小块：|r_u × r_θ| Δu Δθ",
  },
  {
    kicker: '7.3', title: "穿过曲面的通量", sub: "F · n 的曲面积分",
    body: `
      <p class="lede">如果 <b>F</b> 是流体的速度，每秒穿过一小块曲面的量，就是 <b>F</b> 沿单位法向量 <b>n</b> 的那一部分乘以这块曲面的面积。把它们加起来就得到<b>通量</b>：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= \iint_D \mathbf F(\mathbf r)\cdot(\mathbf r_u\times\mathbf r_v)\\ &\qquad du\,dv\end{aligned}`)}</div>
      <p>第二种形式不需要单位向量：<b>r</b><sub><i>u</i></sub> × <b>r</b><sub><i>v</i></sub> 同时带有方向和面积。曲面必须是<b>有向的</b>，即选定一侧；对封闭曲面，选的是外侧。翻转 <b>n</b> 会让符号反过来。</p>
      <p><b>穿出球面。</b>在半径为 2 的球面上，<b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ 笔直向外，长度为 2，所以 <b>F</b> · <b>n</b> = 2。通量是 2 乘以面积 16π：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= 2\cdot 16\pi = 32\pi\\ &\approx ${f(M.SPH_FLUX, 2)}\end{aligned}`)}</div>
      <p><b>向上穿过抛物面。</b>对 <b>F</b> = ⟨0, 0, 1⟩，<b>F</b> · (<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>) = <i>u</i>，而 ∬ <i>u du d</i>θ = π。稳定的竖直流穿过这个碗的量，恰好等于穿过它下面那个平圆盘的量。</p>`,
    cam: cam('flux', [0, 0, 0], 150, 28, 14), lit: 'xPatch', look: {}, scene: 'flux',
    fig: "通量 = 2 × 16π",
  },
  {
    kicker: '7.4', title: "斯托克斯定理", sub: "由边界得到穿过曲面的旋度",
    body: `
      <p class="lede">设 <i>S</i> 是一个有向曲面，它的边界是闭曲线 <i>C</i>，其方向这样确定：头朝 <b>n</b> 的方向沿 <i>C</i> 行走时，<i>S</i> 在你的左边。则</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = \iint_S (\nabla\times\mathbf F)\cdot\mathbf n\,dS`)}</div>
      <p>这就是把平面区域抬升到空间中的格林定理。每一小块曲面的旋转，在公共边上与相邻小块的旋转相互抵消，只剩下最外面的边。</p>
      <p>取旋涡场 <b>F</b> = ⟨−<i>y</i>, <i>x</i>, 0⟩，<i>C</i> 为 <i>xy</i> 平面上半径为 2 的圆，从上往下看为逆时针。在 <i>C</i> 上，<b>F</b> · <b>r</b>′ = 4，所以环流是 4 · 2π = 8π ≈ ${f(M.EDGE_WORK, 3)}。</p>
      <p>在右边，curl <b>F</b> = ⟨0, 0, 2⟩ 穿过一个曲面，这个曲面从平圆盘一直鼓成完整的半球面。每一小块让通过的量等于它在地面上的投影的 2 倍。这些投影加起来总是 4π，所以旋度的通量每次都是 8π。</p>
      <p>因此，任意两个边界相同的曲面，得到的旋度通量相同。在没有洞的区域里，无旋场绕每个回路的环流都为零，这又是 6.4 的保守场判别法。</p>`,
    cam: cam('stokes', [0, 0, 0.8], 135, 22, 15), lit: 'kCap', look: {}, scene: 'stokes',
    fig: "任何曲面盖，都是同一个 8π",
  },
  {
    kicker: '7.5', title: "散度定理", sub: "穿出的通量等于内部产生的量",
    body: `
      <p class="lede">设 <i>E</i> 是一个立体，它的边界 <i>S</i> 是闭曲面，<b>n</b> 指向外侧。则</p>
      <div class="eq">${tex(String.raw`\iint_S \mathbf F\cdot\mathbf n\,dS = \iiint_E \operatorname{div}\mathbf F\,dV`)}</div>
      <p>散度是流体在一点处产生的速率。内部产生的一切，都必须从曲面穿出去。</p>
      <p><b>球。</b>对 <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩，div <b>F</b> = 3。在半径为 2 的球上，3 乘以体积 32π/3 等于 32π，这正是 7.3 中不碰球面就求出的通量。</p>
      <p><b>立方体。</b>对 [0, 1]³ 上的 <b>F</b> = ⟨<i>x</i>², <i>y</i>², <i>z</i>²⟩，∭ (2<i>x</i> + 2<i>y</i> + 2<i>z</i>) <i>dV</i> = 1 + 1 + 1 = ${M.CUBE}。逐面来看：在 <i>x</i>、<i>y</i>、<i>z</i> = 1 处的三个面各让 1 穿出，在 0 处的面什么也不让穿出。</p>
      <p>本书中的每个定理都是同一个形状：导数在区域上的积分，等于函数在边界上的值。</p>
      ${rows(['theorem', 'inside', 'boundary'], [['FTC', "∫ <i>f</i> ′ <i>dx</i>", "<i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>)"], ["线积分", "∫ ∇φ · <i>d</i><b>r</b>", "φ(终点) − φ(起点)"], ["格林、斯托克斯", "∬ curl <b>F</b> · <b>n</b> <i>dS</i>", "∮ <b>F</b> · <i>d</i><b>r</b>"], ['divergence', "∭ div <b>F</b> <i>dV</i>", "∯ <b>F</b> · <b>n</b> <i>dS</i>"]])}`,
    cam: cam('div', [0, 0, 0], 140, 22, 15), lit: 'vFlow', look: {}, scene: 'div',
    fig: "内部产生，向外流出",
  },
];

export const PLATES = {
  dArrows: { text: "S = ⟨x − y, x + y, 0⟩，箭头画成原长的 0.15。每支箭头一部分背离原点，一部分绕着原点。", facts: () => [["div S", '2'], ["curl S", '⟨0, 0, 2⟩']] },
  dFlow: { text: "粒子以速度 S 运动。每个粒子按 r = r₀eᵗ 向外盘旋，同时以每秒 1 弧度转动。它们围成的一小块，面积以每单位面积 div S = 2 的速率增长。", facts: () => [['r(t)', 'r₀eᵗ'], ['θ(t)', "θ₀ + t"]] },
  dWheel: { text: "流中的小叶轮以旋度的一半转动，即每秒 1 弧度，绕旋度向量转动。", facts: s => [['angle', `${f(s.spiral, 2)} rad`], ["curl S", '⟨0, 0, 2⟩']] },
  pSurf: { text: "抛物面 z = x² + y²（x² + y² ≤ 1），写作 r(u, θ)。网格线是 u = 常数 和 θ = 常数。", facts: () => [['area', `π(5√5 − 1)/6 ≈ ${f(M.PAR_AREA, 3)}`]] },
  pPatch: { text: "uθ 平面上一个小矩形的像，大小为 1/5 × π/6。它近似是一个平行四边形。", facts: s => { const u = s.surfU + 0.1; return [['u', f(u)], ["面积 ≈ ", f(u * Math.sqrt(1 + 4 * u * u) * 0.2 * Math.PI / 6, 4)]]; } },
  pVecs: { text: "r_u 和 r_θ（墨色）张成这一小块。它们的叉积（红色）垂直于曲面，它的长度是每单位 u θ 对应的面积。", facts: s => { const u = s.surfU + 0.1; return [["|r_u × r_θ|", f(u * Math.sqrt(1 + 4 * u * u), 3)]]; } },
  xSphere: { text: "半径为 2 的球面，朝外定向。", facts: () => [['area', `16π ≈ ${f(M.SPH_AREA, 2)}`]] },
  xArrows: { text: "球面上各点处的 F = ⟨x, y, z⟩。在那里它等于 2n，所以每个点上 F · n = 2。", facts: () => [["F · n", '2'], ['flux', `32π ≈ ${f(M.SPH_FLUX, 2)}`]] },
  xPatch: { text: "球面的一小块和它的法向量。穿过它的通量是 F · n = 2 乘以它的面积。", facts: s => [["小块面积", f(4 * 0.4 * (Math.cos(s.fluxP) - Math.cos(s.fluxP + 0.32)), 3)]] },
  kCap: { text: "一个曲面，边界是半径为 2 的圆。它的高度从 0（圆盘）变到 2（半球面）。", facts: s => [['top', f(M.RC * s.stokes)], ["∬ curl F · n dS", `8π ≈ ${f(M.CAP_FLUX, 3)}`]] },
  kCurl: { text: "曲面各点处的 curl F = ⟨0, 0, 2⟩。穿过每一小块，它带过的量是这块在地面上的投影的 2 倍。", facts: () => [["投影面积", '4π']] },
  kEdge: { text: "边界，从上往下看为逆时针。F · r′ = 4 绕一整圈都成立。", facts: () => [["∮ F · dr", `8π ≈ ${f(M.EDGE_WORK, 3)}`]] },
  vBall: { text: "半径为 2 的球和它的边界球面。", facts: () => [['volume', `32π/3 ≈ ${f(32 * Math.PI / 3, 3)}`]] },
  vFlow: { text: "被 F = ⟨x, y, z⟩ 带动的粒子从中心涌出。处处 div F = 3，所以球每秒产生 3 × 32π/3 = 32π，全部穿过球面。", facts: () => [["∭ div F dV", `32π ≈ ${f(M.BALL, 2)}`]] },
};
