// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const W1 = M.W1, W2 = M.INC.m * M.G;

export const PAGES = [
  {
    kicker: "第 2 章", title: "力与加速度", sub: "ΣF = ma,适用于任意坐标系",
    body: `
      <p class="lede">动力学要问的是:什么使质点产生加速度。牛顿第二定律一句话作答:作用在质点上的各力的矢量和等于它的质量乘以加速度。</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = m\mathbf a`)}</div>
      <p>它在<b>惯性系</b>中成立:即不加速也不转动的参考系。对地面上的机器和车辆来说,固连在地球上的参考系已足够接近。</p>
      <p>本章每道题都从两张图开始。<b>受力图</b>把质点隔离出来,画出作用于它的每个力:它的重力,以及与它接触的每处的力。旁边的<b>动力图</b>只画 <i>m</i><b>a</b>。定律说这两者作为矢量相等,所以在你选定的任何方向上它们的分量也相等。</p>
      <p>斜面上的木箱受三个力,没有一个沿着它的加速度方向,但它们之和恰好等于沿斜面向下的 <i>m</i><b>a</b>。选择使这个求和变得容易的坐标(沿斜面和垂直于斜面、沿曲线的切向和指向曲率中心的法向、从枢轴向外的径向),是其中大部分的技巧。</p>`,
    cam: cam('open', 24, { az: -3, el: 5, dx: 0.2 }), lit: 'fKin', look: {}, scene: 'open',
    fig: "受力图 = 动力图",
  },
  {
    kicker: '2.1', title: "运动微分方程", sub: "两个分量,两个方程",
    body: `
      <p class="lede">在直角坐标系中,矢量定律变成三个标量方程 ${tex.inline(String.raw`\sum F_x = ma_x,\ \sum F_y = ma_y,\ \sum F_z = ma_z`)},每个方向一个。质点在某方向上不能运动时,它在该方向的加速度为零,该方程便用来求一个未知力。</p>
      <p>一个 ${M.PULL.m} kg 的木箱被一根绳以 ${M.PULL.P} N 的力、与水平成 ${M.PULL.deg}° 向上拉,在 μ<sub>k</sub> = ${M.PULL.mu} 的地面上运动。它不会离开地面,所以 <i>a<sub>y</sub></i> = 0:</p>
      <div class="eq">${tex(String.raw`\sum F_y = 0:\quad N + ${M.PULL.P}\sin ${M.PULL.deg}^\circ - ${n(W1, 1)} = 0 \quad\Rightarrow\quad N = ${n(M.N1, 1)}\text{ N}`)}</div>
      <p>拉力的向上分量承担了 ${g(M.PY)} N 的重力,所以地面的支持力变小,动摩擦力 ${tex.inline(String.raw`f = \mu_k N = ${n(M.F1, 2)}\text{ N}`)} 也比水平拉时小。沿地面方向,</p>
      <div class="eq">${tex(String.raw`\sum F_x = ma_x:\quad ${M.PULL.P}\cos ${M.PULL.deg}^\circ - ${n(M.F1, 2)} = ${M.PULL.m}\,a \quad\Rightarrow\quad a = ${n(M.A1, 2)}\text{ m/s}^2`)}</div>
      <p>顺序很重要:摩擦力取决于 <i>N</i>,而 N 来自另一个方程。重力是 <i>mg</i>(<i>g</i> = ${M.G} m/s²),是以牛顿为单位的力;以千克为单位的质量属于 <i>m</i><b>a</b> 一侧。</p>`,
    cam: cam('pull', 15, { az: 5 }), lit: 'pNormal', look: {}, scene: 'pull',
    fig: "与水平成 30° 拉动的木箱",
  },
  {
    kicker: '2.2', title: "斜轴:斜面", sub: "沿斜面,以及垂直于斜面",
    body: `
      <p class="lede">在斜面上,木箱只能沿斜面运动,所以取 <i>x</i> 沿斜面向下,<i>y</i> 垂直于斜面向外。于是 <i>a<sub>y</sub></i> = 0,全部加速度都在 <i>x</i> 方向。只有重力需要分解:沿斜面的 <i>mg</i> sin θ 和垂直于斜面(压向斜面)的 <i>mg</i> cos θ。</p>
      <p>一个 ${M.INC.m} kg 的木箱在 ${M.INC.deg}° 的斜面上被释放,μ<sub>k</sub> = ${M.INC.mu}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_y = 0:\quad N = mg\cos\theta = ${n(M.N2, 1)}\text{ N} \\ \sum F_x = ma:\quad mg\sin\theta - \mu_k N = ma \\ a = g(\sin\theta - \mu_k\cos\theta) = ${n(M.A2, 3)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>质量被消去:任何同种材料的木箱都以同样方式下滑。<i>a</i> 为常数,沿斜面滑下 ${M.INC.d} m 后,速度为 ${tex.inline(String.raw`v = \sqrt{2as} = ${n(M.V2, 2)}\text{ m/s}`)},这是释放后 ${g(M.T2, 2)} s 的时候。</p>
      <p>它到底会不会开始滑动,是静摩擦的问题:静摩擦最多能托住木箱到 μ<sub>s</sub><i>N</i>,所以当 μ<sub>s</sub> ≥ tan θ 时木箱保持不动。在 ${M.INC.deg}° 的斜面上,这意味着只要 μ<sub>s</sub> 为 ${g(M.MU_TIP, 3)} 或更大即可。一旦滑动,就由动摩擦接手,而它通常更小。</p>`,
    cam: cam('incline', 17.5, { az: -4, dy: 0.3 }), lit: 'iWeight', look: {}, scene: 'incline',
    fig: "沿斜面和垂直于斜面的坐标轴",
  },
  {
    kicker: '2.3', title: "连接质点", sub: "各画一张受力图",
    body: `
      <p class="lede">由绳或连杆连接的物体,各自有一张受力图。绳对每个物体的拉力都是同一个张力 <i>T</i>(如果绳是轻绳、滑轮无摩擦),而绳的运动学(第 1.7 章)把它们的加速度联系起来。</p>
      <p>物块 A(${M.PAIR.mA} kg)放在 μ<sub>k</sub> = ${M.PAIR.mu} 的桌面上;一根绕过桌边滑轮的绳吊着物块 B(${M.PAIR.mB} kg)。B 下落的加速度与 A 滑动的 <i>a</i> 相同:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{A:}\quad T - \mu_k m_A g &= m_A a \\ \text{B:}\quad m_B g - T &= m_B a \end{aligned}`)}</div>
      <p>两个方程相加,消去 <i>T</i>:</p>
      <div class="eq">${tex(String.raw`a = \frac{m_B g - \mu_k m_A g}{m_A + m_B} = \frac{${n(M.PAIR.mB * M.G, 2)} - ${n(M.PAIR.mu * M.PAIR.mA * M.G, 3)}}{${M.PAIR.mA + M.PAIR.mB}} = ${n(M.A3, 3)}\text{ m/s}^2`)}</div>
      <p>任取一个方程都得到 ${tex.inline(String.raw`T = m_B(g - a) = ${n(M.T3, 2)}\text{ N}`)}。张力比 B 的重力(${g(M.PAIR.mB * M.G, 2)} N)小,否则 B 不会向下加速;又比 A 受的摩擦力(${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N)大,否则 A 不会沿绳加速。</p>
      <p>把两个物块看作一个系统,一行就能得到同样的 <i>a</i>,因为张力对它来说是内力;但张力本身仍需用到其中一张分离体的受力图。</p>`,
    cam: cam('pair', 15, { az: 4 }), lit: 'cCord', look: {}, scene: 'pair',
    fig: "一根绳,两张受力图",
  },
  {
    kicker: '2.4', title: "变化的力", sub: "阻力与极限速度",
    body: `
      <p class="lede">当力取决于运动时,ΣF = <i>ma</i> 就成为微分方程。日常速度下的空气阻力随速度的平方增大,${tex.inline(String.raw`F_D = cv^2`)}。对下落的物体,取 <i>v</i> 向下为正,</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - cv^2`)}</div>
      <p>速度增大时加速度减小,在<b>极限速度</b>处减为零,此时阻力与重力平衡:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} v_t &= \sqrt{\frac{mg}{c}} \\ &= \sqrt{\frac{${M.DRAG.m}(${M.G})}{${M.DRAG.c}}} = ${n(M.VT, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>对于一个 ${M.DRAG.m} kg 的跳伞者,腹部朝下下落(<i>c</i> = ${M.DRAG.c} kg/m,约 194 km/h)。分离变量并从静止开始积分,得</p>
      <div class="eq">${tex(String.raw`v = v_t \tanh\!\left(\frac{gt}{v_t}\right)`)}</div>
      <p>速度永远不会完全达到 <i>v<sub>t</sub></i>,但经过 ${tex.inline(String.raw`t = (v_t/g)\tanh^{-1}0.95 = ${n(M.T95, 1)}\text{ s}`)} 后已达到其 5% 以内。若没有阻力,同样的下落到那时速度将为 ${g(M.G * M.T95, 0)} m/s。</p>
      <p>同样的方法适用于弹簧力 −<i>kx</i>(用 <i>a</i> = <i>v</i> d<i>v</i>/d<i>x</i>)或随时间变化的推力:把力写成它所依赖的量的函数,然后积分。</p>`,
    cam: cam('drag', 15, { az: -4, dx: -0.4 }), lit: 'dForces', look: {}, scene: 'drag',
    fig: "阻力增大,直到与重力相等",
  },
  {
    kicker: '2.5', title: "法向和切向:倾斜弯道", sub: "ΣFₙ = mv²/ρ",
    body: `
      <p class="lede">沿轨迹的切向和垂直于轨迹的法向,定律写作 ${tex.inline(String.raw`\sum F_t = m\dot v`)} 和 ${tex.inline(String.raw`\sum F_n = mv^2/\rho`)}。曲线上的质点需要指向曲率中心的合力;必须有东西提供它。</p>
      <p>在倾角 θ = ${M.BANK.deg}°、半径 ${M.BANK.R} m 的弯道上,法向力向内倾斜,单独就能提供它。无摩擦时,竖直方向和向心方向的方程给出</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N\cos\theta = mg,\quad N\sin\theta = \frac{mv^2}{R} \\ \Rightarrow\ v = \sqrt{gR\tan\theta} = ${n(M.V_DESIGN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>这就是<b>设计速度</b>,约 ${g(M.V_DESIGN * 3.6, 0)} km/h。更快时,摩擦力必须沿斜面向下,帮助把车拉入弯道;更慢时,它沿斜面向上,防止车向内滑。当 μ<sub>s</sub> = ${M.BANK.mu} 时,摩擦力取极限值,给出安全速度的范围:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_{\max} = \sqrt{gR\,\frac{\sin\theta + \mu_s\cos\theta}{\cos\theta - \mu_s\sin\theta}} = ${n(M.V_MAX, 1)}\text{ m/s} \\ v_{\min} = ${n(M.V_MIN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>图中速度从 8 升到 30 m/s,再降回来。注意摩擦力箭头在 ${g(M.V_DESIGN, 1)} m/s 时缩小到零并换向。超过 ${g(M.V_MAX, 1)} m/s 后,再大的摩擦力也不够,汽车会向上、向外滑出。</p>`,
    cam: cam('bank', 14, { az: 3 }), lit: 'kForces', look: {}, scene: 'bank',
    fig: "倾斜弯道(从后方看)",
  },
  {
    kicker: '2.6', title: "极坐标", sub: "臂只能横向施力",
    body: `
      <p class="lede">利用第 1.6 章的极坐标分量,定律变为</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_r = m(\ddot r - r\dot\theta^2) \\ \sum F_\theta = m(r\ddot\theta + 2\dot r\dot\theta) \end{gathered}`)}</div>
      <p>一个 ${M.COL.m} kg 的套环可以在一根水平面内以恒定 ${M.COL.w} rad/s 转动的臂上无摩擦滑动。臂能横向推套环,但不能沿自身方向推,所以 ${tex.inline(String.raw`\sum F_r = 0`)}:</p>
      <div class="eq">${tex(String.raw`\ddot r = r\dot\theta^2 \quad\Rightarrow\quad r = r_0\cosh(\dot\theta t)`)}</div>
      <p>在 <i>r</i>₀ = ${M.COL.r0} m 处释放后,套环被甩向外侧,而并没有任何东西把它往外推:从转动臂上看似乎有,但从地面看,它只是想走直线。经过 ${M.COL.t} s,它到达 ${g(M.R6, 4)} m 处,向外运动的速度为 ${g(M.RD6, 3)} m/s,臂必须以</p>
      <div class="eq">${tex(String.raw`\begin{aligned} F_\theta &= m(2\dot r\dot\theta) \\ &= ${M.COL.m}(2)(${n(M.RD6, 3)})(${M.COL.w}) = ${n(M.F6, 2)}\text{ N} \end{aligned}`)}</div>
      <p>横向推它,这全部是科氏项,因为 θ̈ = 0。套环向外加速时,推力随之增大,它在 ${g(M.T_OFF, 3)} s 后离开 1 m 长臂的末端。</p>`,
    cam: cam('collar', 16, { az: -4 }), lit: 'rForce', look: {}, scene: 'collar',
    fig: "转动臂上的套环(俯视)",
  },
  {
    kicker: '2.7', title: "有心力运动", sub: "轨道",
    body: `
      <p class="lede">当唯一的力指向某个固定中心时(卫星受到的引力就是如此),${tex.inline(String.raw`F_\theta = 0`)},θ 方程积分得到常数 ${tex.inline(String.raw`r^2\dot\theta = h`)}:卫星与中心的连线在相等时间内扫过相等的面积。卫星在离地球最近的点速度最大。</p>
      <p>对于半径为 <i>r</i> 的圆轨道,引力就是全部的法向力:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>${tex.inline(String.raw`GM = 3.986\times10^{14}\text{ m}^3/\text{s}^2`)} 对地球而言。在 ${M.ORB.h / 1000} km 的高度,<i>r</i> = ${M.R7 / 1000} km,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = \sqrt{\frac{3.986\times10^{14}}{${n(M.R7 / 1e6, 3)}\times10^{6}}} = ${n(M.V7, 0)}\text{ m/s} \\ T = \frac{2\pi r}{v} = ${n(M.P7 / 60, 1)}\text{ min} \end{gathered}`)}</div>
      <p>大致就是国际空间站的轨道。那里的引力加速度仍有 ${g(M.G7, 2)} m/s²,接近地面值的 90%;宇航员漂浮,是因为他们与空间站一起在自由下落。</p>
      <p>从同一高度更快地发射,会得到以地球为一个焦点的椭圆,如图所示;在 ${tex.inline(String.raw`\sqrt{2GM/r} = ${n(M.VESC / 1000, 2)}\text{ km/s}`)} 时轨道张开成抛物线,卫星逃逸。</p>`,
    cam: cam('orbit', 14, { az: 4 }), lit: 'oGrav', look: {}, scene: 'orbit',
    fig: "引力始终指向中心",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  fRamp: { text: `${M.INC.deg}° 的斜面,动摩擦因数为 ${M.INC.mu}。`, facts: () => [["tan θ", g(M.MU_TIP, 3)]] },
  fCrate: { text: `一个 ${M.INC.m} kg 的木箱沿斜面下滑。`, facts: () => [['a', `${g(M.A2, 3)} m/s²`]] },
  fFBD: { text: "它的受力图:重力、斜面的法向力和摩擦力。画在木箱上,采用同一比例。", facts: () => [['W', `${g(W2, 1)} N`], ['N', `${g(M.N2, 1)} N`], ['f', `${g(M.F2, 2)} N`]] },
  fKin: { text: "动力图:一个箭头 ma,沿斜面向下。三个力之和恰好等于它。", facts: () => [['ma', `${g(M.INC.m * M.A2, 1)} N`]] },
  pCrate: { text: `一个 ${M.PULL.m} kg 的木箱在粗糙地面上。`, facts: s => [['moved', `${g(M.pullX(P('pull', s)), 2)} m`]] },
  pPull: { text: "绳的拉力及其两个分量。", facts: () => [["P cos 30°", `${g(M.PX, 2)} N`], ["P sin 30°", `${g(M.PY, 2)} N`]] },
  pNormal: { text: "重力向下,法向力向上。拉力的向上分量使地面承担的力小于全部重力。", facts: () => [['W', `${g(M.W1, 1)} N`], ['N', `${g(M.N1, 1)} N`]] },
  pFric: { text: "动摩擦力 μk N,与运动方向相反。", facts: () => [['f', `${g(M.F1, 2)} N`]] },
  pAcc: { text: "加速度:向前的合力除以质量。", facts: () => [['ΣFₓ', `${g(M.PX - M.F1, 2)} N`], ['a', `${g(M.A1, 2)} m/s²`]] },
  iRamp: { text: `${M.INC.deg}° 的斜面,μk = ${M.INC.mu}。`, facts: () => [] },
  iCrate: { text: `一个 ${M.INC.m} kg 的木箱,从静止释放。`, facts: s => { const t = M.T2 * M.head(P('incline', s)); return [['t', `${g(t, 2)} s`], ['v', `${g(M.A2 * t, 2)} m/s`]]; } },
  iWeight: { text: "重力沿倾斜的坐标轴分解:沿斜面向下和垂直于斜面。", facts: () => [["mg sin θ", `${g(W2 * M.SIN, 2)} N`], ["mg cos θ", `${g(W2 * M.COS, 2)} N`]] },
  iNF: { text: "法向力与 mg cos θ 平衡;摩擦力是它的 μk 倍,沿斜面向上。", facts: () => [['N', `${g(M.N2, 2)} N`], ['f', `${g(M.F2, 2)} N`]] },
  iAcc: { text: "加速度沿斜面向下。速度以该加速度沿此方向增大。", facts: () => [['a', `${g(M.A2, 3)} m/s²`], [`滑过 ${M.INC.d} m 后的 v`, `${g(M.V2, 2)} m/s`]] },
  cPulley: { text: "轻质无摩擦的滑轮:它只改变绳的方向,不改变张力。", facts: () => [] },
  cA: { text: `物块 A,${M.PAIR.mA} kg:张力向前,摩擦力向后。`, facts: () => [['f', `${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N`]] },
  cB: { text: `物块 B,${M.PAIR.mB} kg:重力向下,张力向上。`, facts: () => [["m_B g", `${g(M.PAIR.mB * M.G, 2)} N`]] },
  cCord: { text: "一根绳,一个张力,把每个物块拉向滑轮。", facts: () => [['T', `${g(M.T3, 2)} N`]] },
  cForces: { text: "除张力以外的力:B 的重力,以及桌面对 A 的摩擦力。", facts: () => [] },
  cAcc: { text: "A 和 B 的加速度大小相同,由绳决定。", facts: () => [['a', `${g(M.A3, 3)} m/s²`]] },
  dBody: { text: `一个 ${M.DRAG.m} kg 的跳伞者,腹部朝下。`, facts: s => { const t = M.dragT(P('drag', s)); return [['t', `${g(t, 1)} s`], ['v', `${g(M.dv(t), 1)} m/s`], ['fallen', `${g(M.ds(t), 0)} m`]]; } },
  dForces: { text: "重力不变;阻力随 v² 增大。", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['W', `${g(M.DRAG.m * M.G, 1)} N`], ['F_D', `${g(M.DRAG.c * v * v, 1)} N`]]; } },
  dAcc: { text: "合力除以质量:起初是 g,然后越来越小。", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['a', `${g(M.G - M.DRAG.c * v * v / M.DRAG.m, 2)} m/s²`]]; } },
  dCurve: { text: "速度朝 v_t 增大,并趋于平稳。", facts: () => [['v_t', `${g(M.VT, 1)} m/s`], ["之后达到 95%", `${g(M.T95, 1)} s`]] },
  kRoad: { text: `一条倾角 ${M.BANK.deg}°、转弯半径 ${M.BANK.R} m 的弯道。`, facts: () => [["设计速度", `${g(M.V_DESIGN, 1)} m/s`]] },
  kCar: { text: "从后方看的一辆汽车,驶入纸面。", facts: s => [['v', `${g(M.bankV(P('bank', s)), 1)} m/s`]] },
  kForces: { text: "重力、法向力和摩擦力(每千克)。摩擦力在设计速度处为零,并在那里改变方向。", facts: s => { const v = M.bankV(P('bank', s)), F = M.bankF(v); return [['N/m', `${g(M.bankN(v), 2)} N/kg`], ['f/m', `${g(Math.abs(F), 2)} N/kg ${F > 1e-3 ? "沿斜面向下" : F < -1e-3 ? "沿斜面向上" : ''}`]]; } },
  kAcc: { text: "v²/R,水平,指向弯道中心。不是沿斜面。", facts: s => { const v = M.bankV(P('bank', s)); return [['aₙ', `${g(v * v / M.BANK.R, 2)} m/s²`]]; } },
  rArm: { text: `一根在水平面内以 ${M.COL.w} rad/s 转动的臂。`, facts: () => [] },
  rCollar: { text: `一个 ${M.COL.m} kg 的套环,在距枢轴 ${M.COL.r0} m 处释放。`, facts: s => { const t = M.colT(P('collar', s)); return [['t', `${g(t, 3)} s`], ['r', `${g(M.colR(t), 3)} m`], ['ṙ', `${g(M.colRd(t), 3)} m/s`]]; } },
  rForce: { text: "臂对套环的推力 F_θ = 2mṙθ̇:套环向外加速时它随之增大。", facts: s => [['F_θ', `${g(M.colF(M.colT(P('collar', s))), 3)} N`]] },
  rVel: { text: "套环的速度:沿臂向外,并随臂一起转动。", facts: s => { const t = M.colT(P('collar', s)); return [['v_r', `${g(M.colRd(t), 2)} m/s`], ['v_θ', `${g(M.colR(t) * M.COL.w, 2)} m/s`]]; } },
  oEarth: { text: "地球。GM = 3.986 × 10¹⁴ m³/s²。", facts: () => [['radius', `${M.ORB.Re / 1000} km`]] },
  oPath: { text: "一条椭圆轨道,以及作为对照的圆轨道(淡色)。", facts: () => [["偏心率(图示)", g(M.E7, 3)]] },
  oSat: { text: "卫星。靠近地球时速度最大,远离时最小。", facts: () => [["圆轨道,400 km", `${g(M.V7, 0)} m/s`], ['period', `${g(M.P7 / 60, 1)} min`]] },
  oGrav: { text: "引力,唯一的力:指向地球中心,按 1/r² 减弱。", facts: () => [["400 km 处的 g", `${g(M.G7, 2)} m/s²`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particleforces.mjs
