// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "第 5 章", title: "多重积分", sub: "体积，一根柱子一根柱子地加",
    body: `
      <p class="lede">单重积分把细长的小条加起来得到面积。<b>二重积分</b>把细长的柱体加起来得到体积，<b>三重积分</b>把填满一个立体的微小盒子加起来。</p>
      <p>图中在方形网格上立起柱体，位于一个弯曲的屋顶下，每根柱子的高度等于屋顶在它中心处的高度。网格越细，它们的总体积就越接近曲面下的体积。</p>
      <p>本章介绍如何精确地计算这些和。把一个单重积分套在另一个里面做累次积分。区域是圆形时，改用极坐标、柱坐标或球坐标。一般情况下，用雅可比行列式做变量替换。沿途，同样的积分还能给出质量和质心。</p>`,
    cam: cam('boxes', [1, 1, 1.7], 135, 24, 20), lit: 'bCols', look: {}, scene: 'boxes',
    fig: "曲面下的柱体",
  },
  {
    kicker: '5.1', title: "矩形上的二重积分", sub: "黎曼和与富比尼定理",
    body: `
      <p class="lede">把矩形 <i>R</i> 切成面积为 Δ<i>A</i> 的小方块，在每块上立一根高为 <i>f</i>(<i>x</i>, <i>y</i>) 的柱子，然后相加。极限就是<b>二重积分</b>，即曲面下的体积：</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dA = \lim \sum f(x_i, y_j)\,\Delta A`)}</div>
      <p>对 [0, 2] × [0, 2] 上的 <i>f</i> = 4 − <i>x</i>²/2 − <i>y</i>²/4，每根柱子取中心处的高度：</p>
      ${rows(['grid', ...M.NS.slice(0, 4).map(n => `${n} × ${n}`)], [['sum', ...M.NS.slice(0, 4).map(n => f(M.mid(n), 4))]])}
      <p><b>富比尼定理</b>给出精确值。先固定 <i>x</i> 对 <i>y</i> 积分，再把结果对 <i>x</i> 积分：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int_0^2 f\,dy &= \tfrac{22}{3} - x^2 \\ \int_0^2 \left(\tfrac{22}{3} - x^2\right) dx &= \tfrac{44}{3} - \tfrac83 = ${M.V1} \end{aligned}`)}</div>
      <p>在矩形上，两种积分次序给出同样的答案。</p>`,
    cam: cam('boxes', [1, 1, 1.7], 120, 22, 19), lit: 'bSurf', look: {}, scene: 'boxes',
    fig: "n × n 根柱子，逐渐逼近 12",
  },
  {
    kicker: '5.2', title: "一般区域上的二重积分", sub: "积分限跟着边界走",
    body: `
      <p class="lede">当区域 <i>D</i> 不是矩形时，内层的积分限就变成函数。这里 <i>D</i> 位于抛物线 <i>y</i> = <i>x</i>²/2 和直线 <i>y</i> = <i>x</i> 之间，它们在 <i>x</i> = 0 和 <i>x</i> = 2 处相交。</p>
      <p>固定 <i>x</i>。穿过 <i>D</i> 的切片从 <i>y</i> = <i>x</i>²/2 到 <i>y</i> = <i>x</i>，它在屋顶 <i>z</i> = 1 + <i>y</i> 下的面积是</p>
      <div class="eq">${tex(String.raw`A(x) = \int_{x^2/2}^{x} (1 + y)\,dy = x - \frac{x^4}{8}`)}</div>
      <p>让红色切片扫过 <i>D</i>，就把体积加起来：</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \left(x - \frac{x^4}{8}\right) dx = 2 - \frac{32}{40} = ${M.V2}`)}</div>
      <p>同一个区域换个方向读，是 0 ≤ <i>y</i> ≤ 2，且 <i>y</i> ≤ <i>x</i> ≤ √(2<i>y</i>)。交换积分次序，意味着要根据图重新画出积分限，照抄是行不通的。当 <i>f</i> = 1 时，积分就是 <i>D</i> 的面积，这里是 2/3。</p>`,
    cam: cam('iter', [1, 1, 0.8], 150, 26, 13), lit: 'iSlice', look: {}, scene: 'iter',
    fig: "扫过 D 的一个切片",
  },
  {
    kicker: '5.3', title: "极坐标下的二重积分", sub: "dA = r dr dθ",
    body: `
      <p class="lede">圆形区域沿圆和射线来切更容易。从 <i>r</i> 到 <i>r</i> + Δ<i>r</i>、θ 到 θ + Δθ 的极坐标小盒，面积接近 <i>r</i> Δ<i>r</i> Δθ。越往外越宽，这就是多出来的 <i>r</i> 的由来：</p>
      <div class="eq">${tex(String.raw`\iint_D f\,dA = \int_\alpha^\beta \int_a^b f(r\cos\theta,\ r\sin\theta)\,r\,dr\,d\theta`)}</div>
      <p>圆盘 <i>r</i> ≤ 2 上 <i>z</i> = 2 − <i>r</i>²/2 下的体积：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^2 \left(2 - \frac{r^2}{2}\right) r\,dr\,d\theta \\ &= 2\pi\Big[r^2 - \frac{r^4}{8}\Big]_0^2 = 4\pi \end{aligned}`)}</div>
      ${rows(["极坐标小盒", ...M.WEDGES.map(([a, b]) => `${a * b}`)], [['sum', ...M.WEDGES.map(w => f(M.wedgeSum(w), 3))]])}
      <p>精确值是 4π ≈ ${f(M.V3, 3)}。极坐标还能解决一个著名的积分。整个平面上的 ∬ e<sup>−(<i>x</i>²+<i>y</i>²)</sup> <i>dA</i> 等于 π，所以整条直线上的 ∫ e<sup>−<i>x</i>²</sup> <i>dx</i> 等于 √π。</p>`,
    cam: cam('polar', [0, 0, 0.6], 135, 34, 15), lit: 'pWedges', look: {}, scene: 'polar',
    fig: "抛物面下的极坐标小盒",
  },
  {
    kicker: '5.4', title: "质量与质心", sub: "带密度的积分",
    body: `
      <p class="lede">密度为 ρ(<i>x</i>, <i>y</i>)（单位面积的质量）的薄板，质量为 ∬ ρ <i>dA</i>。它的<b>质心</b>，即它能够平衡的那一点，是按密度加权对 <i>x</i> 和 <i>y</i> 取的平均：</p>
      <div class="eq">${tex(String.raw`\bar x = \frac{1}{m}\iint_D x\,\rho\,dA, \qquad \bar y = \frac{1}{m}\iint_D y\,\rho\,dA`)}</div>
      <p>三角形 0 ≤ <i>y</i> ≤ 2 − <i>x</i>，密度 ρ = 1 + <i>x</i>，越往右越密。在图中这表现为厚度：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m &= \int_0^2 (1 + x)(2 - x)\,dx = \tfrac{10}{3} \\ \iint x\rho\,dA &= \tfrac83, \qquad \iint y\rho\,dA = 2 \end{aligned}`)}</div>
      <p>所以 (<i>x̄</i>, <i>ȳ</i>) = (8/10, 6/10) = (${M.XBAR}, ${M.YBAR})。如果密度均匀，它会在形心 (2/3, 2/3) 处平衡。右边多出来的质量把平衡点向右拉，又因为右侧较窄，所以稍微向下。</p>`,
    cam: cam('mass', [0.9, 0.9, 0.7], 140, 26, 11), lit: 'mBal', look: {}, scene: 'mass',
    fig: "针尖上的薄板",
  },
  {
    kicker: '5.5', title: "三重积分", sub: "把一个立体加起来",
    body: `
      <p class="lede"><b>三重积分</b>在填满立体 <i>E</i> 的微小盒子上把 <i>f</i>(<i>x</i>, <i>y</i>, <i>z</i>) Δ<i>V</i> 加起来。当 <i>f</i> = 1 时，它是 <i>E</i> 的体积；带上密度时，它是质量。它按三个嵌套的单重积分来计算，积分限从立体上读出。</p>
      <p>被 <i>x</i> + <i>y</i> + <i>z</i> = 2 从第一卦限切下的四面体：</p>
      <div class="eq">${tex(String.raw`V = \int_0^2\!\!\int_0^{2-x}\!\!\int_0^{2-x-y} dz\,dy\,dx = \frac43`)}</div>
      <p>图中改用 <i>dz</i> 放在最后的次序。在高度 <i>z</i> 处，截面是三角形 <i>x</i> + <i>y</i> ≤ 2 − <i>z</i>，面积为 (2 − <i>z</i>)²/2。把这些切片叠起来得到</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \frac{(2 - z)^2}{2}\,dz = \frac{8}{6} = \frac43`)}</div>
      <p>三重积分有六种积分次序，它们给出同样的答案。选积分限最简单的那一种。</p>`,
    cam: cam('triple', [0.8, 0.8, 0.8], 135, 24, 13), lit: 'tSlice', look: {}, scene: 'triple',
    fig: "穿过四面体的切片",
  },
  {
    kicker: '5.6', title: "柱坐标与球坐标", sub: "圆形的立体，圆形的小盒",
    body: `
      <p class="lede"><b>柱坐标</b>是极坐标加上高度：(<i>r</i>, θ, <i>z</i>)，<i>dV</i> = <i>r</i> <i>dz</i> <i>dr</i> <i>d</i>θ。<b>球坐标</b>使用到原点的距离 ρ、从 <i>z</i> 轴正方向向下量起的角 φ，以及同样的 θ：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x &= \rho\sin\varphi\cos\theta \\ y &= \rho\sin\varphi\sin\theta \\ z &= \rho\cos\varphi \\ dV &= \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \end{aligned}`)}</div>
      <p>红色的球坐标小盒显示了 ρ² sin φ 从何而来。它的边长大约是 Δρ、ρ Δφ 和 ρ sin φ Δθ。</p>
      <p>球面 ρ = 2 内、锥面 φ = π/4 上方的冰淇淋筒，在球坐标里就是一个盒子：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^2 \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \\ &= \frac{16\pi}{3}\left(1 - \frac{\sqrt2}{2}\right) \end{aligned}`)}</div>
      <p>这约为 ${f(M.V6, 3)}。如果 φ 一直取到 π，同样的积分给出整个球，32π/3 ≈ ${f(M.BALL, 2)}。</p>`,
    cam: cam('sph', [0, 0, 1.1], 135, 22, 14), lit: 'sBox', look: {}, scene: 'sph',
    fig: "冰淇淋筒与一个球坐标小盒",
  },
  {
    kicker: '5.7', title: "变量替换", sub: "雅可比行列式",
    body: `
      <p class="lede">代换 <i>x</i> = <i>x</i>(<i>u</i>, <i>v</i>)，<i>y</i> = <i>y</i>(<i>u</i>, <i>v</i>) 把小面积拉伸，倍数是<b>雅可比行列式</b>的绝对值：</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dx\,dy = \iint_S f\,\left|\frac{\partial(x,y)}{\partial(u,v)}\right| du\,dv`)}</div>
      <p>对 <i>x</i> = 2<i>u</i> + <i>v</i>，<i>y</i> = <i>u</i> − <i>v</i>：</p>
      <div class="eq">${tex(String.raw`\frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix} = -3`)}</div>
      <p><i>u</i>, <i>v</i> 平面上的单位正方形映射到顶点为 (0, 0)、(2, 1)、(3, 0) 和 (1, −1) 的平行四边形。它的面积是 3，每个面积为 1/16 的蓝色小格落在一个面积为 3/16 的红色小格上。所以</p>
      <div class="eq">${tex(String.raw`\iint_R x\,dA = \int_0^1\!\!\int_0^1 (2u + v)\cdot 3\,du\,dv = ${M.XINT}`)}</div>
      <p>极坐标也是一种变量替换。对 <i>x</i> = <i>r</i> cos θ，<i>y</i> = <i>r</i> sin θ，雅可比行列式是 <i>r</i>，也就是 <i>r</i> <i>dr</i> <i>d</i>θ 里的那个 <i>r</i>。</p>`,
    cam: cam('jac', [1.4, 0, 0.5], 165, 40, 11), lit: 'jCell', look: {}, scene: 'jac',
    fig: "单位正方形，被拉伸为原来的三倍",
  },
];

export const PLATES = {
  bSurf: { text: "屋顶 z = 4 − x²/2 − y²/4，在正方形 [0, 2] × [0, 2] 上方。它下面的体积是 12。", facts: () => [['f(0, 0)', '4'], ['f(2, 2)', '1']] },
  bCols: { text: "每个小方块一根柱子，高度等于屋顶在方块中心处的高度。它们的总和是一个黎曼和。", facts: s => { const n = M.NS[s.boxes]; return [['grid', `${n} × ${n}`], ['sum', f(M.mid(n), 4)], ['error', f(M.mid(n) - M.V1, 4)]]; } },
  iRegion: { text: "D：位于下方的抛物线 y = x²/2 和上方的直线 y = x 之间，0 ≤ x ≤ 2。", facts: () => [['area', '2/3']] },
  iSurf: { text: "屋顶 z = 1 + y，只立在 D 上方。", facts: () => [['volume', '6/5 = 1.2']] },
  iSlice: { text: "固定 x 处的切片：y 从 x²/2 到 x。它的面积 A(x) 是内层积分，体积是 ∫ A(x) dx。", facts: s => [['x', f(s.iter)], ["y 从", `${f(M.LO(s.iter))} to ${f(M.HI(s.iter))}`], ['A(x)', f(M.A2(s.iter), 4)]] },
  pSurf: { text: "z = 2 − r²/2，一个与地面在 r = 2 处相交的抛物面帽。", facts: () => [['volume', `4π ≈ ${f(M.V3, 4)}`]] },
  pWedges: { text: "极坐标小盒：被切成楔形的圆环。每个小盒在其中间半径处的面积为 r Δr Δθ，所以外圈的更大。", facts: s => { const w = M.WEDGES[s.polar]; return [["楔形 × 圆环", `${w[0]} × ${w[1]}`], ['sum', f(M.wedgeSum(w), 4)]]; } },
  mPlate: { text: "三角形薄板，每单位密度画成厚 0.25：左边缘密度为 1，右端尖角处为 3。", facts: () => [['mass', `10/3 ≈ ${f(M.MASS, 3)}`]] },
  mBal: { text: "质心，在这里一根针把薄板托平。它轻轻摇晃，但不会倒下。", facts: () => [['x̄', '(8/3)/(10/3) = 0.8'], ['ȳ', '2/(10/3) = 0.6']] },
  mCen: { text: "形心，即密度均匀时的平衡点：各顶点的平均，(2/3, 2/3)。", facts: () => [['centroid', '(0.667, 0.667)']] },
  tTet: { text: "顶点为 (0, 0, 0)、(2, 0, 0)、(0, 2, 0) 和 (0, 0, 2) 的四面体。", facts: () => [['volume', '(1/6)·2³ = 4/3']] },
  tSlice: { text: "高度 z 处的切片：第一象限中的三角形 x + y ≤ 2 − z。", facts: s => [['z', f(s.triple)], ['area', f(M.slice5(s.triple), 4)]] },
  sCone: { text: "冰淇淋筒：下方是锥面 φ = π/4，上方被球面 ρ = 2 封顶。", facts: () => [['volume', f(M.V6, 4)], ["占整个球的比例", f(M.V6 / M.BALL, 4)]] },
  sBox: { text: "由两个球面、两个锥面和两个半平面围成的小盒。它的体积约为 ρ² sin φ Δρ Δφ Δθ。", facts: () => [["ρ 从", "1.3 到 1.7"], ["φ 从", "0.42 到 0.67"]] },
  sRho: { text: "从原点到小盒远端顶点的线段：它的长度是 ρ，与 +z 轴向下的夹角是 φ，它在地面上的投影的角是 θ。", facts: s => [['θ', f(s.sph % (2 * Math.PI))]] },
  jSquare: { text: "u, v 平面的单位正方形，画在 x, y 平面上方，以便区分两者。", facts: () => [['area', '1']] },
  jImage: { text: "正方形在 x = 2u + v、y = u − v 下的像：一个面积为 3 的平行四边形，等于正方形面积的 |J| 倍。", facts: () => [['corners', '(0, 0), (2, 1), (3, 0), (1, −1)'], ['area', '3']] },
  jCell: { text: "一个小格和它的像。线性映射把每个小格拉伸相同的倍数，|J| = 3。", facts: s => [['cell', `16 份中的 ${s.jac + 1} 份`], ['area', '1/16 → 3/16']] },
};
