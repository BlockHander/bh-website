// Chapter 5 of Statics, page by page: structural analysis (simple trusses, the method of joints, zero-force members,
// the method of sections, frames and machines). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.SOL_A, B = M.SOL_B, PL = M.PLI;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 8, dist: o.dist ?? 24 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const nm = k => k.replace(/(\d)/g, '<sub>$1</sub>');
const st = v => Math.abs(v) < 1e-9 ? '0' : v > 0 ? `${f(v, 2)} kN（拉）` : `${f(-v, 2)} kN（压）`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "桁架", sub: "承载桥梁的三角形",
    body: `
      <p class="lede"><b>桁架</b>是由直杆在两端连接而成的框架。它由三角形构成，除非有杆件被拉长或缩短，否则形状不会改变，所以既轻又很刚。</p>
      <p>静力学用两个假设来分析它：节点是无摩擦的销钉，载荷只作用在节点上。这样每一根杆件都是二力构件（4.3）：它要么被拉，处于<b>受拉</b>状态（红色），要么被推，处于<b>受压</b>状态（蓝色）。</p>
      <p>这个普拉特桁架跨度 ${M.SPAN} m，分为四个 ${M.PANEL} m 的节间，高 ${M.DEPTH} m，在每个桥面内部节点上承受 ${M.CASE_A.L1} kN。由对称性，每个支座承受 ${f(A.R0, 0)} kN。</p>
      <p>它有 <i>m</i> = ${M.MEMBERS.length} 根杆件和 <i>j</i> = ${Object.keys(M.JOINTS).length} 个节点。每个节点给出两个方程，而 <i>m</i> + 3 = 2<i>j</i>（${M.MEMBERS.length} + 3 = 16），所以全部杆件力和三个反力都可以只用静力学求出：这个桁架是静定的。</p>
      <p>下弦杆受拉，上弦杆受压：桁架的作用就像一根深梁（第 6 章）。</p>`,
    cam: cam('truss', 1.4), lit: 'truss', scene: 'truss', look: {},
    fig: "承受桥面载荷的普拉特桁架",
  },
  {
    kicker: '5.1', title: "节点法", sub: "一次分析一个销钉",
    body: `
      <p class="lede">把一个节点分离出来。它的力交于销钉，所以它是一个质点（第 2 章）：两个方程，因此每个节点最多有两个未知杆件。从满足这一点的地方开始。</p>
      <p>在 L<sub>0</sub> 处，支座向上推 ${f(M.J0.R, 0)} kN，有两根杆件相交：45° 的端柱 L<sub>0</sub>U<sub>1</sub> 和下弦杆 L<sub>0</sub>L<sub>1</sub>。假设两者都受拉（背离销钉）：</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 + F_{L_0U_1}\sin 45^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ F_{L_0L_1} + F_{L_0U_1}\cos 45^\circ = 0`)}</div>
      <p>所以 <i>F</i><sub>L0U1</sub> = ${f(M.J0.L0U1, 2)} kN：为负，所以端柱<b>受压</b>，大小 ${f(-M.J0.L0U1, 2)} kN。然后 <i>F</i><sub>L0L1</sub> = ${f(M.J0.L0L1, 0)} kN，<b>受拉</b>。</p>
      <p>再转到只剩两个未知量的节点，重复这个过程。所有的力：</p>
      ${tbl(['member', 'force'], ['L0L1', 'L1L2', 'U1U2', 'L0U1', 'U1L1', 'U1L2', 'U2L2'].map(k => [nm(k), st(M.kN(A, k))]))}`,
    cam: cam('joints', 1.4, { dx: -0.8, dist: 9 }), lit: 'joints', scene: 'joints', look: {},
    fig: "节点 L₀ 及其三个力",
  },
  {
    kicker: '5.2', title: "零力杆", sub: "先找出它们，再计算",
    body: `
      <p class="lede">在某种载荷下，有些杆件不承受任何力。用两条规则可以通过观察找出它们：</p>
      <p><b>1.</b> 在不受外载荷、只连接两根杆件且两杆不共线的节点上，两根杆件都是零力杆。</p>
      <p><b>2.</b> 在不受外载荷、连接三根杆件且其中两根共线的节点上，第三根是零力杆。</p>
      <p>在跨中放一个 ${M.CASE_B.L2} kN 的载荷。在 L<sub>1</sub> 处，两根弦杆共线且没有外力作用，所以竖杆 U<sub>1</sub>L<sub>1</sub> 的力为零（规则 2）。L<sub>3</sub> 处也一样，U<sub>2</sub> 处两根上弦杆共线也一样：${M.ZEROS_B.map(nm).join(', ')} 都不承受任何力。</p>
      ${tbl(['member', 'force'], ['L0U1', 'U1U2', 'U1L2', 'L1L2', 'U1L1'].map(k => [nm(k), st(M.kN(B, k))]))}
      <p>它们并非无用：它们支撑弦杆防止屈曲，而且载荷一移动，它们就开始承力。在开头那一页的桥面载荷下，U<sub>1</sub>L<sub>1</sub> 承受 ${f(M.kN(A, 'U1L1'), 0)} kN。</p>`,
    cam: cam('zero', 1.4), lit: 'zero', scene: 'zero', look: {},
    fig: "单个载荷下的零力杆",
  },
  {
    kicker: '5.3', title: "截面法", sub: "截开，取矩",
    body: `
      <p class="lede">要求桁架深处某一根杆件的力，不必一个节点一个节点地推进。把桁架从那根杆件（以及至多另外两根）处截开，把任一部分当作刚体来处理：三个方程（第 4 章）。</p>
      <p>从第二个节间截开。左边部分承受 ${f(A.R0, 0)} kN 的反力和 L<sub>1</sub> 处的 ${M.CASE_A.L1} kN 载荷。选择矩心，使三个未知力的作用线中有两条交于该点：</p>
      <div class="eq">${tex(String.raw`\Sigma M_{L_2} = 0:\ \ -30(6) + 20(3) - F_{U_1U_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_{U_1} = 0:\ \ -30(3) + F_{L_1L_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 - 20 - F_{U_1L_2}\sin 45^\circ = 0`)}</div>
      ${tbl(['member', 'force'], ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]))}
      <p>每个方程直接给出一个答案，与节点法得到的值相同。斜杆承受该节间的<b>剪力</b>，30 − 20 = 10 kN，所以它需要 10/sin 45° = ${f(M.SEC.U1L2, 2)} kN。</p>`,
    cam: cam('sections', 1.4, { dx: 0.6 }), lit: 'sections', scene: 'sections', look: {},
    fig: "在一个节间处被截开的桁架",
  },
  {
    kicker: '5.4', title: "框架与机构", sub: "受三个或更多力的构件",
    body: `
      <p class="lede"><b>框架</b>或<b>机构</b>至少包含一根在三个或更多点上受力，或者在两端之间有载荷的构件。它的构件不是二力构件，所以要把它拆开，对每一部分应用全部三个方程。</p>
      <p>框架静止不动并承受载荷；机构会运动，并把输入力转换成不同的输出力。钳子就是一种机构。</p>
      <p>用 ${PL.F} N 的力握紧每个手柄，手柄离销钉 <i>a</i> = ${PL.a * 1000} mm。螺栓在销钉另一侧，距销钉 <i>b</i> = ${PL.b * 1000} mm。单独取一半，对销钉取矩：</p>
      <div class="eq">${tex(String.raw`\Sigma M_\text{pin} = 0:\ \ 100(0.15) - F_\text{grip}(0.03) = 0`)}</div>
      <p>所以夹紧力是 ${f(PL.grip, 0)} N，机械利益为 <i>a</i>/<i>b</i> = ${f(PL.MA, 0)}。对同一半取 ΣF<sub>y</sub> = 0，可知销钉承受 ${f(PL.pin, 0)} N，即手的力与螺栓的力之和。</p>
      <p>两半之间在销钉处和螺栓上的力，对每一半来说大小相等、方向相反：在两张受力图上都要这样画。</p>`,
    cam: cam('pliers', 1.6, { dist: 10 }), lit: 'pliers', scene: 'pliers', look: {},
    fig: "钳子夹住螺栓",
  },
];

export const PLATES = {
  truss: { text: "每根杆件沿着它的长度方向承受拉力（红色，受拉）或推力（蓝色，受压）。",
    facts: () => [["上弦杆 U<sub>1</sub>U<sub>2</sub>", st(M.kN(A, 'U1U2'))], ["下弦杆 L<sub>1</sub>L<sub>2</sub>", st(M.kN(A, 'L1L2'))], ["端柱 L<sub>0</sub>U<sub>1</sub>", st(M.kN(A, 'L0U1'))], ['reactions', `每个 ${f(A.R0, 0)} kN`]] },
  joints: { text: "一个销钉及其上的三个力：反力和两根杆件的力，它们平衡。",
    facts: () => [['reaction', `${f(M.J0.R, 0)} kN`], ["L<sub>0</sub>U<sub>1</sub>", st(M.J0.L0U1)], ["L<sub>0</sub>L<sub>1</sub>", st(M.J0.L0L1)]] },
  zero: { text: "在跨中一个载荷下，三根竖杆不承受任何力。",
    facts: () => [['zero-force', M.ZEROS_B.map(nm).join(', ')], ["U<sub>1</sub>L<sub>2</sub>", st(M.kN(B, 'U1L2'))]] },
  sections: { text: "分离出来的左半部分，在反力、一个载荷和三根被截杆件的力作用下平衡。",
    facts: () => ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]) },
  pliers: { text: "每一半都是绕销钉的杠杆：长手柄上是小力，短钳口处是大力。",
    facts: () => [['hand', `${PL.F} N`], ['grip', `${f(PL.grip, 0)} N`], ['pin', `${f(PL.pin, 0)} N`], ['advantage', `${f(PL.MA, 0)}×`]] },
};
