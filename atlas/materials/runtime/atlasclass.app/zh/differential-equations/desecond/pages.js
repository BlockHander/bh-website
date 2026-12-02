// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [U, C, O] = M.DAMP;

export const PAGES = [
  {
    kicker: "第 3 章", title: "二阶线性方程", sub: "弹簧与特征方程",
    body: `
      <p class="lede">弹簧上的质量块满足一个含二阶导数的方程:加速度取决于位置和速度。常系数二阶线性方程描述弹簧、电路、小角度摆动的单摆,以及地震中的建筑物。</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>它们都可以用同一种方法求解:猜 ${t("y = e^{rt}")},方程就变成关于 <i>r</i> 的二次方程。它的根,无论是实根、复根还是重根,决定质量块是缓慢回到静止,还是越过静止位置继续摆动。</p>
      <p>红色的木块挂在一个弹簧上,<i>m</i> = ${M.MS} kg,<i>k</i> = ${M.KS} N/m,并有少量阻尼,<i>c</i> = ${M.CS} N·s/m。把它向上拉 1 m 后松手,它会在旁边的纸上画出自己的位置随时间变化的曲线。</p>`,
    cam: cam('spring', 27, { az: 14, el: 6, dx: -2.2, dy: 1.2 }), lit: 'trace', look: { forces: 0 }, scene: 'spring',
    fig: "阻尼弹簧画出 y(t)",
  },
  {
    kicker: '3.1', title: "弹簧–质量方程", sub: "牛顿定律与两个力",
    body: `
      <p class="lede">从静止位置开始测量 <i>y</i>。除了相互平衡的力之外,还有两个力在起作用。</p>
      <ul>
        <li><b>弹簧</b>按伸长量的大小成比例地向回拉:−<i>ky</i>(胡克定律)。蓝色箭头。</li>
        <li><b>阻尼器</b>(空气、摩擦、油缸)阻碍运动:−<i>cy</i>′。灰色箭头。</li>
      </ul>
      <p>牛顿第二定律 <i>my</i>″ = −<i>ky</i> − <i>cy</i>′ 可以整理为</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>它是<b>线性</b>的(<i>y</i> 及其导数都只以一次幂出现),也是<b>齐次</b>的(右边为 0)。它需要两个初始条件,即初始位置和初始速度:这里是 <i>y</i>(0) = 1,<i>y</i>′(0) = 0。</p>
      <p>没有阻尼时,质量块会以 ${t(String.raw`\omega_0 = \sqrt{k/m} = ${Math.sqrt(M.KS / M.MS)}`)} rad/s 摆动,周期为 ${t(String.raw`2\pi/\omega_0 = \pi`)} ≈ ${f(Math.PI)} s。这里的阻尼使摆动略微变慢,变为 ${f(M.SPRING.w, 3)} rad/s,并使振幅缩小了 ${t('e^{-t/4}')}。</p>`,
    cam: cam('spring', 17, { az: 6, el: 4, dx: -4.2, dy: 1.6 }), lit: 'springForce', look: { forces: 1 }, scene: 'spring',
    fig: "my″ + cy′ + ky = 0",
  },
  {
    kicker: '3.2', title: "特征方程", sub: "两个实根",
    body: `
      <p class="lede">把 ${t("y = e^{rt}")} 代入 ${t(String.raw`ay'' + by' + cy = 0`)}。每求一次导数就多出一个 <i>r</i>,而 ${t('e^{rt}')} 永远不为零,所以</p>
      <div class="eq">${tex(String.raw`ar^2 + br + c = 0`)}</div>
      <p>对于 ${t(String.raw`y'' + 5y' + 6y = 0`)},它就是 ${t(String.raw`(r + 2)(r + 3) = 0`)}:<i>r</i> = −2 和 −3。两个指数函数都是解,它们的任意组合也是解:</p>
      <div class="eq">${tex(String.raw`y = c_1e^{-2t} + c_2e^{-3t}`)}</div>
      <p>代入初始条件:${t(String.raw`c_1 + c_2 = 1`)} 和 ${t(String.raw`-2c_1 - 3c_2 = 0`)} 给出 ${t(String.raw`c_1 = ${M.REAL.A},\ c_2 = ${M.REAL.B}`)}。</p>
      <p>图中在每个时刻把两项叠在一起:蓝色的 ${t('3e^{-2t}')} 加上灰色的 ${t('-2e^{-3t}')} 就是红色的解。衰减较快的那一项先消失,所以当 <i>t</i> 很大时,${t(String.raw`y \approx 3e^{-2t}`)}:最接近零的那个根决定解稳定下来有多慢。</p>`,
    cam: cam('real', 23), lit: 'realNow', look: {}, scene: 'real',
    fig: "y = 3e^(−2t) − 2e^(−3t)",
  },
  {
    kicker: '3.3', title: "复根", sub: "衰减乘以振荡",
    body: `
      <p class="lede">对于 ${t(String.raw`y'' + 2y' + 5y = 0`)},特征方程 ${t(String.raw`r^2 + 2r + 5 = 0`)} 的根是 ${t(String.raw`r = -1 \pm 2i`)}。</p>
      <p>欧拉公式 ${t(String.raw`e^{i\theta} = \cos\theta + i\sin\theta`)} 把 ${t(String.raw`e^{(-1 + 2i)t}`)} 变成 ${t(String.raw`e^{-t}(\cos 2t + i\sin 2t)`)},它的实部和虚部各自都是实数解。对于根 ${t(String.raw`\lambda \pm i\mu`)}:</p>
      <div class="eq">${tex(String.raw`y = e^{\lambda t}\left(c_1\cos\mu t + c_2\sin\mu t\right)`)}</div>
      <p>由 <i>y</i>(0) = 1 和 <i>y</i>′(0) = 0:${t("c_1 = 1")} 和 ${t(String.raw`-c_1 + 2c_2 = 0`)},所以 ${t(String.raw`c_2 = \tfrac12`)}。</p>
      <p>实部 λ = −1 决定<b>包络线</b>(蓝色)即 ${t(String.raw`\pm\tfrac{\sqrt5}{2}e^{-t}`)},摆动在它里面不断缩小。虚部 μ = 2 决定<b>准频率</b>:解每隔 ${t(String.raw`2\pi/\mu = \pi`)} 碰到一次包络线。</p>`,
    cam: cam('complex', 23, { az: 5 }), lit: 'cpxNow', look: {}, scene: 'complex',
    fig: "r = −1 ± 2i",
  },
  {
    kicker: '3.4', title: "重根", sub: "第二个解多一个因子 t",
    body: `
      <p class="lede">对于 ${t(String.raw`y'' + 4y' + 4y = 0`)},${t(String.raw`r^2 + 4r + 4 = (r + 2)^2`)}:只有一个根,<i>r</i> = −2,是二重根。它只给出一个指数函数 ${t('e^{-2t}')},而二阶方程需要两个线性无关的解。</p>
      <p>第二个解是 ${t('te^{-2t}')}。验证一下:取 ${t("y = te^{-2t}")},</p>
      <div class="eq">${tex(String.raw`\begin{aligned} y' &= (1 - 2t)e^{-2t} \\ y'' &= (-4 + 4t)e^{-2t} \\ y'' + 4y' + 4y &= (-4 + 4t + 4 - 8t + 4t)\,e^{-2t} = 0 \end{aligned}`)}</div>
      <p>(求出它的方法叫<b>降阶法</b>,即试 ${t(String.raw`y = v(t)e^{-2t}`)} 并得到 ${t(String.raw`v'' = 0`)}。)于是</p>
      <div class="eq">${tex(String.raw`y = (c_1 + c_2t)e^{-2t}`)}</div>
      <p>取 <i>y</i>(0) = 1,<i>y</i>′(0) = 0,得 ${t(String.raw`y = (1 + 2t)e^{-2t}`)}。红色的曲线都从 1 出发,斜率各不相同;因子 <i>t</i> 使解可以上升或者穿过零一次,但永远不会振荡。</p>`,
    cam: cam('repeated', 23, { az: -5 }), lit: 'repLive', look: {}, scene: 'repeated',
    fig: "r = −2,二重根",
  },
  {
    kicker: '3.5', title: "叠加原理与朗斯基行列式", sub: "两个解生成所有的解",
    body: `
      <p class="lede">如果 ${t('y_1')} 和 ${t('y_2')} 是线性齐次方程的解,那么 ${t(String.raw`c_1y_1 + c_2y_2`)} 也是:这就是<b>叠加原理</b>。</p>
      <p>当且仅当它们的<b>朗斯基行列式</b>不为零时,它们才给出所有的解,构成一个<b>基本解组</b>:</p>
      <div class="eq">${tex(String.raw`W[y_1, y_2] = y_1y_2' - y_1'y_2 \neq 0`)}</div>
      <p>这是对任意初值求解 ${t(String.raw`c_1y_1(t_0) + c_2y_2(t_0) = y_0`)}、${t(String.raw`c_1y_1'(t_0) + c_2y_2'(t_0) = y_0'`)} 的条件。由阿贝尔定理,在一个区间上 <i>W</i> 要么永远不为零,要么恒为零。</p>
      <p>对于 ${t(String.raw`y'' + 4y = 0`)},${t(String.raw`W[\cos 2t, \sin 2t] = 2\cos^2 2t + 2\sin^2 2t = ${M.WRONSK}`)}。每个解都是 ${t(String.raw`c_1\cos 2t + c_2\sin 2t`)},并且它是一个单一的波:</p>
      <div class="eq">${tex(String.raw`c_1\cos 2t + c_2\sin 2t = R\cos(2t - \delta), \quad R = \sqrt{c_1^2 + c_2^2}`)}</div>
      <p>例如 ${t(String.raw`3\cos 2t + 4\sin 2t = 5\cos(2t - \delta)`)},其中 ${t(String.raw`\tan\delta = \tfrac43`)},δ ≈ ${f(M.EX5_D, 3)}。图中 (${t('c_1')}, ${t('c_2')}) 绕着一个椭圆转动;红色的波保持频率不变,只有它的高度 <i>R</i> 和移位 δ 在变化。</p>`,
    cam: cam('basis', 23), lit: 'combo', look: {}, scene: 'basis',
    fig: "c₁ cos 2t + c₂ sin 2t",
  },
  {
    kicker: '3.6', title: "阻尼", sub: "欠阻尼、临界阻尼与过阻尼",
    body: `
      <p class="lede">对于 ${t(String.raw`my'' + cy' + ky = 0`)},根是 ${t(String.raw`r = \frac{-c \pm \sqrt{c^2 - 4mk}}{2m}`)},${t(String.raw`c^2 - 4mk`)} 的符号决定了运动的类型。</p>
      <p>三个质量块,每个 <i>m</i> = 1,<i>k</i> = 4,向上拉 1 后松手。临界阻尼是 ${t(String.raw`c = 2\sqrt{mk} = ${M.C_CRIT}`)}。</p>
      <table class="data">
        <tr><th><i>c</i></th><th>根</th><th>运动</th></tr>
        <tr><td>${U.c}</td><td>${f(U.roots[0][0], 1)} ± ${f(U.w, 3)}<i>i</i></td><td>欠阻尼:越过平衡位置,振荡</td></tr>
        <tr><td>${C.c}</td><td>${f(C.roots[0][0], 0)},二重根</td><td>临界阻尼</td></tr>
        <tr><td>${O.c}</td><td>${f(O.roots[0][0], 3)}、${f(O.roots[1][0], 3)}</td><td>过阻尼:不越过平衡位置,很慢</td></tr>
      </table>
      <p>临界阻尼使质量块回到平衡位置最快,而且不越过它。阻尼更大反而更慢:过阻尼的质量块被最接近零的根 ${t(String.raw`-3 + \sqrt5`)} ≈ ${f(O.roots[0][0], 3)} 拖住,而临界阻尼的根是 −2。这就是汽车减震器要调到接近临界阻尼的原因。</p>`,
    cam: cam('damping', 31, { az: 8, dx: -2.6, dy: 0.8 }), lit: 'critical', look: {}, scene: 'damping',
    fig: "欠阻尼、临界阻尼与过阻尼",
  },
];

const ff = (x, n = 2) => f(x, n);
const ts = s => M.grow(M.clk(s, 'spring'), M.SPRING_T);
export const PLATES = {
  mass: { text: `一个 ${M.MS} kg 的质量块挂在劲度系数为 ${M.KS} N/m 的弹簧上,阻尼很小。向上为正;0 是它静止悬挂的位置。`,
    facts: s => [['y', `${ff(M.SPRING.y(ts(s)))} m`], ['y′', `${ff(M.SPRING.dy(ts(s)))} m/s`]] },
  trace: { text: "它的位置随时间变化:一个逐渐缩小的振荡。", facts: s => [['t', `${ff(ts(s), 1)} s`], ['y', ff(M.SPRING.y(ts(s)))]] },
  springForce: { text: "胡克定律:弹簧以 −ky 把质量块推回静止位置,质量块离静止位置越远,力越大。", facts: s => [['−ky', `${ff(-M.KS * M.SPRING.y(ts(s)))} N`]] },
  damperForce: { text: "阻尼以 −cy′ 阻碍速度:在每次摆动的最高点和最低点为零,经过静止位置时最大。", facts: s => [['−cy′', `${ff(-M.CS * M.SPRING.dy(ts(s)))} N`]] },
  realA: { text: "来自 r = −2 的项。每经过半个时间单位,它就除以 e。", facts: () => [['c₁', `${M.REAL.A}`]] },
  realB: { text: "来自 r = −3 的项:为负,并且消失得更快。", facts: () => [['c₂', `${M.REAL.B}`]] },
  realSum: { text: "它们的和,即 y(0) = 1 且 y′(0) = 0 的解。它一开始是水平的,因为 3(−2) + (−2)(−3) = 0。", facts: () => [['y(1)', ff(M.REAL.y(1), 4)]] },
  realNow: { text: "在移动的时刻:蓝色的条是 3e^(−2t),灰色的条 −2e^(−3t) 叠在它上面,红点是它们的和。",
    facts: s => { const t = M.grow(M.clk(s, 'real'), M.REAL_T); return [['t', ff(t)], ['3e^(−2t)', ff(3 * Math.exp(-2 * t), 3)], ['−2e^(−3t)', ff(-2 * Math.exp(-3 * t), 3)], ['y', ff(M.REAL.y(t), 3)]]; } },
  envelope: { text: "±(√5/2)e^(−t),由根的实部决定。解始终处在它们之间。", facts: () => [['√5/2', ff(M.CPX_AMP, 4)]] },
  cpxSol: { text: "整个解 e^(−t)(cos 2t + ½ sin 2t)。", facts: () => [['λ', '−1'], ['μ', '2']] },
  cpxNow: { text: "随时间画出的解。", facts: s => { const t = M.grow(M.clk(s, 'complex'), M.CPX_T); return [['t', ff(t)], ['y', ff(M.CPX.y(t), 3)]]; } },
  period: { text: "解碰到包络线的位置,相隔 π:即准周期 2π/μ。", facts: () => [['2π/μ', ff(Math.PI, 4)]] },
  repBasis: { text: "重根 −2 对应的两个基本解。", facts: () => [["W[e^(−2t), te^(−2t)]", 'e^(−4t)']] },
  repSol: { text: "y(0) = 1,y′(0) = 0 的解。", facts: () => [['c₁', '1'], ['c₂', '2']] },
  repLive: { text: "从 1 出发、斜率为 b − 2 的解。足够大的 b 会使质量块先上升再稳定下来;负的 b 会使它穿过 0 一次。",
    facts: s => { const b = M.repB(M.clk(s, 'repeated')); return [['b', ff(b)], ['y′(0)', ff(b - 2)]]; } },
  cos: { text: "cos 2t 是 y″ + 4y = 0 的解:它的二阶导数是 −4 cos 2t。", facts: () => [['y₁(0)', '1'], ['y₁′(0)', '0']] },
  sin: { text: "sin 2t 也是它的解,而且不是 cos 2t 的倍数。", facts: () => [['y₂(0)', '0'], ['y₂′(0)', '2']] },
  combo: { text: "c₁ 和 c₂ 变动时的 c₁ cos 2t + c₂ sin 2t:始终是周期为 π 的波。",
    facts: s => { const [a, b] = M.basis(M.clk(s, 'basis')); return [['c₁', ff(a)], ['c₂', ff(b)], ['R', ff(Math.hypot(a, b))]]; } },
  amplitude: { text: "直线 ±R,R = √(c₁² + c₂²):波的高度。", facts: s => [['R', ff(Math.hypot(...M.basis(M.clk(s, 'basis'))))]] },
  under: { text: `c = ${U.c}:c² = 1 < 16。它越过平衡位置并以 ${ff(U.w, 3)} rad/s 在 e^(−t/2) 之内振荡。`, facts: s => [['y', ff(U.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  critical: { text: `c = ${C.c}:c² = 16 = 4mk。它以不越过平衡位置的最快速度返回:y = (1 + 2t)e^(−2t)。`, facts: s => [['y', ff(C.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  over: { text: `c = ${O.c}:c² = 36 > 16。两个实根;较慢的那个 ${ff(O.roots[0][0], 3)} 使它缓慢地爬回。`, facts: s => [['y', ff(O.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
};
