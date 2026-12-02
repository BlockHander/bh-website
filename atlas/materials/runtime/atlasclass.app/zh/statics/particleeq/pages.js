// Chapter 2 of Statics, page by page: equilibrium of a particle (the free-body diagram, springs, cables and pulleys,
// coplanar force systems, a design load, and three-dimensional systems). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const R = M.RING, S = M.SPR, P = M.PUL, D = M.D3;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 2 章", title: "质点的平衡", sub: "ΣF = 0",
    body: `
      <p class="lede">物体静止或做匀速运动时，处于<b>平衡</b>状态。根据牛顿第一定律，这恰好发生在作用于它的力之和为零时：<b>ΣF</b> = <b>0</b>。</p>
      <p>当所有的力都交于一点时，物体可以当作<b>质点</b>。这里一个 ${R.m} kg 的木箱挂在由两根缆索拉住的圆环上。圆环上有三个力：两根缆索的拉力和木箱的重力，<i>W</i> = <i>mg</i> = ${R.m} × ${M.G} = ${f(R.W, 0)} N。</p>
      <p>每道静力学题的第一步都是画<b>受力图</b>（分离体图）：把物体单独画出来，与所有接触它的东西分开，再画出那些东西对它施加的每一个力，不多也不少。图中，圆环上的三个力从它身上伸展出来。</p>
      <p>缆索只能沿自身的长度方向拉。所以每个拉力的方向在计算之前就已知，只有大小未知。两个未知量，在平面内有两个方程：ΣF<sub>x</sub> = 0 和 ΣF<sub>y</sub> = 0。</p>`,
    cam: cam('ring', 1.5, { dx: -0.2 }), lit: 'ring', scene: 'ring', look: {},
    fig: "圆环及其受力图",
  },
  {
    kicker: '2.1', title: "弹簧", sub: "F = ks",
    body: `
      <p class="lede">线性弹性弹簧回拉的力与它被拉伸的长度成正比（压缩时则是推）：<i>F</i> = <i>ks</i>。</p>
      <p><i>k</i> 是<b>劲度系数</b>（刚度），单位 N/m，<i>s</i> = <i>l</i> − <i>l</i><sub>0</sub> 是<b>形变量</b>：弹簧现在的长度减去它未拉伸时的长度。</p>
      <p>把一个 ${S.m} kg 的载荷挂在 <i>k</i> = ${S.k} N/m、<i>l</i><sub>0</sub> = ${S.l0} m 的弹簧上。静止时，弹簧承受全部重力：</p>
      <div class="eq">${tex(String.raw`s = \frac{W}{k} = \frac{8(9.81)}{400} = 0.196\ \text{m}`)}</div>
      <p>所以它挂起来长 ${f(S.l, 3)} m。图中，载荷是用手慢慢放上去的：只要手还托着一部分，弹簧就被拉得少一些。弹簧的伸长量可以衡量它所受的力，弹簧秤就是这样工作的。</p>`,
    cam: cam('spring', 1.7), lit: 'spring', scene: 'spring', look: {},
    fig: "承受载荷的弹簧",
  },
  {
    kicker: '2.2', title: "缆索与滑轮", sub: "滑轮改变力的方向，而不改变力的大小",
    body: `
      <p class="lede">静力学把缆索看作无重量、不可伸长的，把滑轮看作无摩擦的。这样，缆索沿着它各处的<b>张力相同</b>，即使绕过滑轮时发生了弯曲。</p>
      <p>一个 ${P.m} kg 的物块挂在绕过滑轮的缆索上，所以两侧的张力都是 <i>T</i> = ${f(P.W)} N，不论自由端以什么角度离开。</p>
      <p>不过，滑轮的轴要承受两个张力。当自由端与竖直方向成 θ 角时，二者之和为</p>
      <div class="eq">${tex(String.raw`F_\text{axle} = 2T\cos\tfrac{\theta}{2}`)}</div>
      ${tbl(['θ', "轴上的载荷"], [[`0°`, `${f(M.axleOf(0))} N (2<i>T</i>)`], [`${P.th}°`, `${f(P.axle)} N`], [`90°`, `${f(M.axleOf(90))} N (√2 <i>T</i>)`]])}
      <p>把绳子直接折回去的滑轮，承受两倍的载荷。这就是它的支架必须按此设计的载荷。</p>`,
    cam: cam('pulley', 1.9), lit: 'pulley', scene: 'pulley', look: {},
    fig: "绕过无摩擦滑轮的缆索",
  },
  {
    kicker: '2.3', title: "共面力系", sub: "两个方程，两个未知量",
    body: `
      <p class="lede">回到圆环。取 <i>x</i> 向右、<i>y</i> 向上，写出每个力的分量，并令两个和都等于零。</p>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ T_2\cos 45^\circ - T_1\cos 30^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ T_1\sin 30^\circ + T_2\sin 45^\circ - 1962 = 0`)}</div>
      <p>第一个方程给出 <i>T</i><sub>2</sub> = 1.225 <i>T</i><sub>1</sub>；把它代入第二个方程：</p>
      ${tbl(['', 'tension'], [["<i>T</i><sub>1</sub>（30° 的缆索）", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>（45° 的缆索）", `${f(R.T2)} N`]])}
      <p>两个拉力的结果都是正的，所以两根缆索确实都在拉：我们假设的方向是对的。如果结果为负，就意味着缆索必须推，而这是不可能的。</p>
      <p>首尾相接地画出来，处于平衡的三个力会封闭成一个三角形（在装置的右侧）。这里每个拉力都小于重力，但如果把缆索放平，它们就会超过重力。</p>`,
    cam: cam('solve', 1.5, { dx: 0.4, dist: 13 }), lit: 'solve', scene: 'solve', look: {},
    fig: "圆环的力三角形",
  },
  {
    kicker: '2.4', title: "最大安全载荷", sub: "哪根缆索先断",
    body: `
      <p class="lede">设计时要把问题反过来：已知每根缆索能承受多大的力，最重能挂多重的木箱？</p>
      <p>2.3 中的方程是线性的，所以每个拉力都是重力的固定比例：<i>T</i><sub>1</sub> = ${f(M.K1, 3)} <i>W</i>，<i>T</i><sub>2</sub> = ${f(M.K2, 3)} <i>W</i>。如果任意一根缆索在 ${M.CAP} N 时断裂，那么 45° 的缆索先达到这个值：</p>
      <div class="eq">${tex(String.raw`W_\text{max} = \frac{2000}{0.897} = 2231\ \text{N}, \quad m_\text{max} = \frac{2231}{9.81} = 227\ \text{kg}`)}</div>
      <p>在这个载荷下，缆索 1 只承受 ${f(M.K1 * M.WMAX, 0)} N。图中，木箱从 100 kg 增大到 260 kg；超过 ${f(M.MMAX, 0)} kg 时，45° 的缆索变成红色。</p>
      <p>一定要把每个构件与它自己的极限相比：起决定作用的，并不总是看起来最陡的那一根。</p>`,
    cam: cam('maxload', 1.5), lit: 'maxload', scene: 'maxload', look: {},
    fig: "加载直到缆索断裂的装置",
  },
  {
    kicker: '2.5', title: "三维系统", sub: "三个方程，三个未知量",
    body: `
      <p class="lede">在空间中，ΣF = 0 给出三个方程，ΣF<sub>x</sub> = ΣF<sub>y</sub> = ΣF<sub>z</sub> = 0，足以求出三个未知的拉力。</p>
      <p>一个 ${D.m} kg 的木箱（<i>W</i> = ${f(D.W, 0)} N）挂在圆环 O 上，缆索通向 A (${D.A.join(', ')}) m、B (${D.B.join(', ')}) m 和 C (${D.C.join(', ')}) m。把每个拉力写成 <i>T</i> 乘以它的单位矢量（第 1.5 节）：OA 和 OB 长 3 m，OC 长 5 m。</p>
      <div class="eq">${tex(String.raw`x:\ -\tfrac23 T_A + \tfrac23 T_B = 0`)}</div>
      <div class="eq">${tex(String.raw`y:\ -\tfrac13 T_A - \tfrac13 T_B + \tfrac35 T_C = 0`)}</div>
      <div class="eq">${tex(String.raw`z:\ \tfrac23 T_A + \tfrac23 T_B + \tfrac45 T_C - 981 = 0`)}</div>
      <p>所以 <i>T</i><sub>A</sub> = <i>T</i><sub>B</sub>，然后 <i>T</i><sub>C</sub> = (10/9)<i>T</i><sub>A</sub>，并且 (20/9)<i>T</i><sub>A</sub> = 981 N：</p>
      ${tbl(['cable', 'tension'], [['OA', `${f(D.TA, 2)} N`], ['OB', `${f(D.TB, 2)} N`], ['OC', `${f(D.TC, 2)} N`]])}`,
    cam: cam('threed', 1.8, { az: -30, el: 14, dist: 13 }), lit: 'threed', scene: 'threed', look: {},
    fig: "挂在三根缆索上的木箱",
  },
];

export const PLATES = {
  ring: { text: "分离出来的圆环：沿缆索方向的两个拉力，以及向下悬挂的重力。它们的合力为零。",
    facts: () => [["<i>W</i> = <i>mg</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  spring: { text: "弹簧力等于 k 乘以伸长量。当有手帮忙托着载荷时，弹簧被拉得少一些。",
    facts: s => { const p = M.springAt(M.T(s, 'spring')); return [["伸长量 <i>s</i>", `${f(p.s, 3)} m`], ["弹簧力 <i>ks</i>", `${f(p.F)} N`], ['hand', `${f(p.hand)} N`]]; } },
  pulley: { text: "两侧的张力相同。轴承受它们的矢量和。",
    facts: s => { const th = M.pulleyAt(M.T(s, 'pulley')); return [["<i>T</i>", `${f(P.W)} N`], ['θ', `${f(th, 0)}°`], ["轴上的载荷", `${f(M.axleOf(th))} N`]]; } },
  solve: { text: "处于平衡的三个力，首尾相接地平移，构成一个封闭的三角形。",
    facts: () => [["<i>W</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  maxload: { text: `每个拉力都随载荷同比增大。45° 的缆索先达到 ${M.CAP} N。`,
    facts: s => { const m = M.loadAt(M.T(s, 'maxload')), W = m * M.G; return [['mass', `${f(m, 0)} kg`], ["<i>T</i><sub>1</sub>", `${f(M.K1 * W, 0)} N`], ["<i>T</i><sub>2</sub>", `${f(M.K2 * W, 0)} N`]]; } },
  threed: { text: "空间中的三根缆索拉住圆环。每个拉力都沿着它自己的缆索作用。",
    facts: () => [["<i>T</i><sub>A</sub>", `${f(D.TA, 2)} N`], ["<i>T</i><sub>B</sub>", `${f(D.TB, 2)} N`], ["<i>T</i><sub>C</sub>", `${f(D.TC, 2)} N`]] },
};
