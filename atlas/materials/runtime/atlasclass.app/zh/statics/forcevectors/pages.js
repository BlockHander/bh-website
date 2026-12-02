// Chapter 1 of Statics, page by page: force vectors (after the order of a first engineering-mechanics course:
// scalars and vectors, the parallelogram law, components, Cartesian vectors, position vectors, the dot product).
// Text on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PAR, C = M.CMP, CA = M.CART, PL = M.POLE, D = M.DOT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 13 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第1章", title: "力的向量", sub: "力是什么，力如何相加",
    body: `
      <p class="lede"><b>静力学</b>研究不产生加速度的物体：桥梁、起重机、架子、骨骼。其中每个问题都归结为一个要求：作用在物体上的力必须平衡。</p>
      <p>所以首先要问，力是什么。力是一个<b>矢量</b>：它有<b>大小</b>（多大，单位牛顿）、<b>方向</b>（一个角度，或它所沿的直线）和<b>作用点</b>（它作用在物体上的位置）。</p>
      <p>标量，比如质量或长度，只有大小。两个标量像数一样相加；两个力则不然。300 N 的拉力和 400 N 的拉力相加，结果可以是 100 N 到 700 N 之间的任何值，取决于它们之间的夹角。</p>
      <p>图中，一个 ${M.EYE.F} N 的力拉着一个吊环螺栓，它的方向从 ${M.EYE.a0}° 摆动到 ${M.EYE.a1}°，从 <i>x</i> 轴起逆时针量起。大小始终不变；变的是它对螺栓的效果。</p>`,
    cam: cam('eyebolt', 1.3), lit: 'eyebolt', scene: 'eyebolt', look: {},
    fig: "吊环螺栓上的一个力",
  },
  {
    kicker: '1.1', title: "平行四边形法则", sub: "两个力相加",
    body: `
      <p class="lede">作用在同一点的两个力，按它们所张成的平行四边形的对角线相加。这条对角线就是<b>合力</b> <b>F</b><sub>R</sub>。</p>
      <p>平行四边形的一半是三角形：把 <b>F</b><sub>2</sub> 平移，使它的尾部落在 <b>F</b><sub>1</sub> 的箭头上（首尾相接），<b>F</b><sub>R</sub> 就从第一个力的尾部指向最后一个力的箭头。于是用三角形的两条定律就得到答案：</p>
      <div class="eq">${tex(String.raw`F_R^2 = F_1^2 + F_2^2 - 2F_1F_2\cos\phi`)}</div>
      <div class="eq">${tex(String.raw`\frac{F_2}{\sin\alpha} = \frac{F_R}{\sin\phi}`)}</div>
      <p>其中 φ 是三角形中两边的夹角，这里是 180° − ${P.between}° = ${P.inner}°。</p>
      ${tbl(['', 'magnitude', 'direction'], [["<b>F</b><sub>1</sub>", `${P.F1} N`, `${P.a1}°`], ["<b>F</b><sub>2</sub>", `${P.F2} N`, `${P.a2}°`], ["<b>F</b><sub>R</sub>", `${f(P.R)} N`, `${f(P.aR)}°`]])}
      <p>由正弦定理，<b>F</b><sub>R</sub> 在 <b>F</b><sub>1</sub> 之外 ${f(P.alpha)}°，所以方向是 ${P.a1}° + ${f(P.alpha)}° = ${f(P.aR)}°。注意 ${f(P.R)} N 小于 ${P.F1} + ${P.F2} = ${P.F1 + P.F2} N：成一定夹角的力会部分地互相抵消。</p>`,
    cam: cam('parallelogram', 1.5, { dx: -0.4 }), lit: 'parallelogram', scene: 'parallelogram', look: {},
    fig: "平行四边形法则",
  },
  {
    kicker: '1.2', title: "直角分量", sub: "把一个力看成两个",
    body: `
      <p class="lede">平面内的任何力，都可以用两个相互垂直、加起来又等于它的<b>分量</b>来代替：<b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b>。</p>
      <p>设与 <i>x</i> 轴的夹角为 θ，则 <i>F</i><sub>x</sub> = <i>F</i> cos θ，<i>F</i><sub>y</sub> = <i>F</i> sin θ。图纸上常常给出斜率三角形而不是角度，这时就不需要三角函数：每个分量等于力乘以它所对的边与斜边之比。</p>
      <p>这个 ${C.F} N 的力沿着 ${C.rise}-${C.run}-${C.hyp} 的斜坡：</p>
      <div class="eq">${tex(String.raw`F_x = 500\left(\tfrac{4}{5}\right) = 400\ \text{N}, \quad F_y = 500\left(\tfrac{3}{5}\right) = 300\ \text{N}`)}</div>
      <p>检验：√(${f(C.Fx, 0)}² + ${f(C.Fy, 0)}²) = ${f(Math.hypot(C.Fx, C.Fy), 0)} N，角度为 tan⁻¹(3/4) = ${f(C.a, 2)}°。</p>
      <p>分量的正负表示它的方向：指向左的力，其 <i>F</i><sub>x</sub> 为负。把符号写进数里，而不要放在一张你会忘掉的图里。</p>`,
    cam: cam('components', 1.3, { dx: -0.2 }), lit: 'components', scene: 'components', look: {},
    fig: "一个 500 N 的力及其分量",
  },
  {
    kicker: '1.3', title: "多个力相加", sub: "把分量加起来",
    body: `
      <p class="lede">对于三个或更多的力，平行四边形法就太繁琐了。把每个力分解成分量，把 <i>x</i> 分量加起来，把 <i>y</i> 分量加起来，再合成一个合力。</p>
      ${tbl(['force', "<i>F</i><sub>x</sub> (N)", "<i>F</i><sub>y</sub> (N)"], [
        ...M.SUM.map(s => [`${s.name} = ${s.F} N`, f(s.x), f(s.y)]),
        ["<b>合计</b>", `<b>${f(M.SUMX)}</b>`, `<b>${f(M.SUMY)}</b>`]])}
      <p><b>F</b><sub>3</sub> 沿 12-5-13 的斜坡指向右下方，所以它的分量是 260(12/13) = 240 N 和 −260(5/13) = −100 N。</p>
      <div class="eq">${tex(String.raw`F_R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}, \quad \theta = \tan^{-1}\frac{\Sigma F_y}{\Sigma F_x}`)}</div>
      <p>所以 <i>F</i><sub>R</sub> = ${f(M.SUMR)} N，方向在 <i>x</i> 轴上方 ${f(M.SUMA)}°。图中各力首尾相接，红色的合力封闭了这个多边形：答案相同，只是画了出来。</p>`,
    cam: cam('sum', 1.4, { dx: -0.2 }), lit: 'sum', scene: 'sum', look: {},
    fig: "三个首尾相接相加的力",
  },
  {
    kicker: '1.4', title: "3D 笛卡尔矢量", sub: "三个分量和三个角",
    body: `
      <p class="lede">在空间中，一个力有三个分量，<b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b> + <i>F</i><sub>z</sub><b>k</b>，它们是一个长方体的三条棱，而这个力就是长方体的对角线。</p>
      <p>它的方向由它与 +<i>x</i>、+<i>y</i>、+<i>z</i> 轴所成的<b>坐标方向角</b> α、β、γ 给出。这些角的余弦就是单位矢量 <b>u</b> = <b>F</b>/<i>F</i> 的各个分量，所以它们互相关联：</p>
      <div class="eq">${tex(String.raw`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`)}</div>
      <p>这个 ${CA.F} N 的力，α = ${CA.alpha}°，β = ${CA.beta}°。于是 cos²γ = 1 − 0.25 − 0.5 = 0.25，所以 cos γ = ±0.5；它指向上方，所以 γ = ${f(CA.gamma, 0)}°。</p>
      ${tbl(['component', 'value'], [["<i>F</i><sub>x</sub> = <i>F</i> cos α", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub> = <i>F</i> cos β", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub> = <i>F</i> cos γ", `${f(CA.Fz)} N`]])}
      <p>静力学中把 <i>z</i> 轴画成向上，就像这里一样。3D 力的相加与 1.3 中完全一样，只是多了第三列。</p>`,
    cam: cam('cartesian', 1.0, { az: -32, el: 18, dist: 11 }), lit: 'cartesian', scene: 'cartesian', look: {},
    fig: "一个 900 N 的力及其分量长方体",
  },
  {
    kicker: '1.5', title: "沿一条直线的力", sub: "位置矢量与 F = F u",
    body: `
      <p class="lede">缆索和撑杆沿着自身的长度方向施力。当图中给出的是两个点而不是角度时，就把力写成它的大小乘以沿该直线的单位矢量。</p>
      <p>一根拉线从 ${PL.A[2]} m 高的电线杆顶端 A (${PL.A.join(', ')}) m 拉到锚点 B (${PL.B.join(', ')}) m，拉力为 ${f(PL.F / 1000)} kN。从 A 到 B 的<b>位置矢量</b>等于终点减起点：</p>
      <div class="eq">${tex(String.raw`\mathbf r_{AB} = \{4\,\mathbf i + 4\,\mathbf j - 7\,\mathbf k\}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`r_{AB} = \sqrt{4^2+4^2+7^2} = 9\ \text{m}`)}</div>
      <p>除以长度得到单位矢量，再乘以力：</p>
      <div class="eq">${tex(String.raw`\mathbf F = 1800\left(\tfrac{4}{9}\mathbf i + \tfrac{4}{9}\mathbf j - \tfrac{7}{9}\mathbf k\right)\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf F = \{800\,\mathbf i + 800\,\mathbf j - 1400\,\mathbf k\}\ \text{N}`)}</div>
      <p>拉线把杆顶拉向锚点：向外、向侧面、向下。向下的 ${f(-PL.Fv[2], 0)} N 分力，就是带拉线的电线杆需要牢固基础的原因。</p>`,
    cam: cam('cable', 1.4, { az: -30, el: 12, dist: 12 }), lit: 'cable', scene: 'cable', look: {},
    fig: "从电线杆拉到锚点的拉线",
  },
  {
    kicker: '1.6', title: "点积", sub: "一个力有多少沿着某条直线作用",
    body: `
      <p class="lede">两个矢量的<b>点积</b>，<b>A</b> · <b>B</b> = <i>A</i><sub>x</sub><i>B</i><sub>x</sub> + <i>A</i><sub>y</sub><i>B</i><sub>y</sub> + <i>A</i><sub>z</sub><i>B</i><sub>z</sub> = <i>AB</i> cos θ，能给出静力学需要的两样东西：两条直线之间的夹角，以及力沿某条直线的分量。</p>
      <p>一个力 <b>F</b> = {${D.F.map(c => f(c, 0)).join(', ')}} N 作用在一根沿 (${D.u.join(', ')}) 方向的管子上，所以管子的单位矢量是 <b>u</b> = (2/7, 3/7, 6/7)。沿管子的分量：</p>
      <div class="eq">${tex(String.raw`F_\parallel = \mathbf F\cdot\mathbf u = \tfrac{300(2) - 200(3) + 600(6)}{7}`)}</div>
      <div class="eq">${tex(String.raw`F_\parallel = \tfrac{3600}{7} = 514.3\ \text{N}`)}</div>
      <p>这个力的大小是 √(300² + 200² + 600²) = ${f(D.Fm, 0)} N，所以力与管子的夹角是 cos⁻¹(${f(D.par)}/${f(D.Fm, 0)}) = ${f(D.theta)}°，垂直于管子的分量是 √(${f(D.Fm, 0)}² − ${f(D.par)}²) = ${f(D.perp)} N。</p>
      <p>沿管子的分量把它沿长度方向拉伸；垂直于管子的分量使它弯曲。第 3 章会用同样的乘积来求对某个轴的力矩。</p>`,
    cam: cam('dot', 2.0, { dx: -0.2, az: -26, el: 14, dist: 11 }), lit: 'dot', scene: 'dot', look: {},
    fig: "投影到管子上的力",
  },
];

export const PLATES = {
  eyebolt: { text: `一个力，要知道三件事：${M.EYE.F} N、它与 <i>x</i> 轴的夹角，以及它作用的吊环螺栓。这里只有角度在变。`,
    facts: s => { const a = M.eyeAt(M.T(s, 'eyebolt')), [x, y] = M.polar(M.EYE.F, a); return [['magnitude', `${M.EYE.F} N`], ['direction', `${f(a)}°`], ["<i>F</i><sub>x</sub>", `${f(x)} N`], ["<i>F</i><sub>y</sub>", `${f(y)} N`]]; } },
  parallelogram: { text: "一点上的两个力及其合力：它们所张成平行四边形的对角线，也就是首尾相接的三角形的第三条边。",
    facts: () => [["<i>F</i><sub>1</sub>", `${P.F1} N，方向 ${P.a1}°`], ["<i>F</i><sub>2</sub>", `${P.F2} N，方向 ${P.a2}°`], ["<i>F</i><sub>R</sub>", `${f(P.R)} N，方向 ${f(P.aR)}°`]] },
  components: { text: "这个力和加起来等于它的两个相互垂直的分量。在 3-4-5 的斜坡上，它们是力的 4/5 和 3/5。",
    facts: () => [["<i>F</i>", `${C.F} N`], ["<i>F</i><sub>x</sub> = <i>F</i>(4/5)", `${f(C.Fx, 0)} N`], ["<i>F</i><sub>y</sub> = <i>F</i>(3/5)", `${f(C.Fy, 0)} N`], ['angle', `${f(C.a, 2)}°`]] },
  sum: { text: "节点板上的三个力，首尾相接地平移。合力封闭了这个多边形；它的分量是各力分量之和。",
    facts: () => [["Σ<i>F</i><sub>x</sub>", `${f(M.SUMX)} N`], ["Σ<i>F</i><sub>y</sub>", `${f(M.SUMY)} N`], ["<i>F</i><sub>R</sub>", `${f(M.SUMR)} N`], ['direction', `${f(M.SUMA)}°`]] },
  cartesian: { text: "空间中的力，是它的三个分量所张成长方体的对角线。它的方向角的余弦就是它的单位矢量的各个分量。",
    facts: () => [["α, β, γ", `${CA.alpha}°, ${CA.beta}°, ${f(CA.gamma, 0)}°`], ["<i>F</i><sub>x</sub>", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub>", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub>", `${f(CA.Fz)} N`]] },
  cable: { text: "拉线作用在杆上的力从 A 指向 B。它的单位矢量是 r<sub>AB</sub> 除以拉线的长度。",
    facts: () => [["<b>r</b><sub>AB</sub>", `(${PL.r.join(', ')}) m`], ['length', `${f(PL.L, 0)} m`], ["<b>F</b>", `(${PL.Fv.map(c => f(c, 0)).join(', ')}) N`]] },
  dot: { text: "这个力分成沿管子的分量 (F · u) 和垂直于管子的分量。两者相互垂直，加起来又等于 F。",
    facts: () => [["<i>F</i>", `${f(D.Fm, 0)} N`], ["沿管子", `${f(D.par)} N`], ["垂直于管子", `${f(D.perp)} N`], ['angle', `${f(D.theta)}°`]] },
};
