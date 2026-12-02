// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "第1章", title: "质点运动学", sub: "位置在哪里、多快、朝哪个方向",
    body: `
      <p class="lede">动力学是力学中研究加速运动物体的部分。它分为两半:<b>运动学</b>,即运动的几何描述(位置、速度、加速度,不问是什么引起它们),以及<b>动力学</b>,把这种运动与引起它的力联系起来。本章是<b>质点</b>的运动学:质点指的是,对所问的问题来说,其大小和转动都无关紧要的物体。</p>
      <p>质点的位置由位置矢量 <b>r</b>(<i>t</i>) 给出。它的速度是位置变化的快慢,加速度是速度变化的快慢:</p>
      <div class="eq">${tex(String.raw`\mathbf v = \frac{d\mathbf r}{dt} \qquad \mathbf a = \frac{d\mathbf v}{dt} = \frac{d^2\mathbf r}{dt^2}`)}</div>
      <p>图中的质点绕着一个椭圆运动。它的速度(蓝色)始终沿着轨迹。它的加速度(红色)却不是:这里它自始至终指向椭圆的中心,所以在一圈的两个四分之一段中使质点加速,在另外两个四分之一段中使它减速,同时还使它转向。</p>
      <p>本章用适合问题的任何坐标来描述这种运动:沿直线、用 <i>x</i> 和 <i>y</i>、沿轨迹和垂直于轨迹,或从转动的中心向外。然后用一根绳把质点联系起来,并比较两个运动的观察者。</p>`,
    cam: cam('open', 16.5, { az: -8, el: 6 }), lit: 'oAcc', look: {}, scene: 'open',
    fig: "速度沿轨迹,加速度则不是",
  },
  {
    kicker: '1.1', title: "直线运动", sub: "直线上的位置、速度和加速度",
    body: `
      <p class="lede">在一条直线上,位置是一个数 <i>s</i>,从固定原点 O 量起,速度和加速度也是如此。它们的正负号给出它们的方向。</p>
      <div class="eq">${tex(String.raw`v = \frac{ds}{dt} \qquad a = \frac{dv}{dt} \qquad a\,ds = v\,dv`)}</div>
      <p>第三个关系式是从前两个中消去 <i>dt</i> 得到的;当 <i>a</i> 已知为位置的函数时,就用它。</p>
      <p>这里的质点按 ${tex.inline(String.raw`s = t^3 - 9t^2 + 15t`)}(m,<i>t</i> 以 s 为单位)运动,${tex.inline(String.raw`0 \le t \le ${M.T1}`)}。求导得</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 18t + 15 = 3(t-1)(t-5) \qquad a = 6t - 18`)}</div>
      ${rows(["<i>t</i> (s)", '0', '1', '3', '5', '6'], [["<i>s</i> (m)", ...[0, 1, 3, 5, 6].map(t => g(M.s1(t)))], ["<i>v</i> (m/s)", ...[0, 1, 3, 5, 6].map(t => g(M.v1(t)))], ["<i>a</i> (m/s²)", ...[0, 1, 3, 5, 6].map(t => g(M.a1(t)))]])}
      <p>速度在 <i>t</i> = ${M.STOPS1[0]} s 和 ${M.STOPS1[1]} s 时为零:质点停下并折返。所以 6 s 内的<b>位移</b> ${tex.inline(String.raw`s(6) - s(0) = ${n(M.DISP1)}\text{ m}`)} 并不等于<b>路程</b>,路程是把每一段不计符号地相加:</p>
      <div class="eq">${tex(String.raw`|${n(M.s1(1))} - 0| + |${n(M.s1(5))} - ${n(M.s1(1))}| + |${n(M.s1(6))} - (${n(M.s1(5))})| = ${n(M.DIST1)}\text{ m}`)}</div>
      <p>速度和加速度的符号不必一致。当 1 &lt; <i>t</i> &lt; 3 s 时,<i>v</i> &lt; 0 且 <i>a</i> &lt; 0:质点沿 −<i>s</i> 方向运动并加速。当 3 &lt; <i>t</i> &lt; 5 s 时,<i>a</i> &gt; 0 而 <i>v</i> &lt; 0,所以它在减速。</p>`,
    cam: cam('rect', 22, { az: -4, dy: 0.6 }), lit: 'rV', look: {}, scene: 'rect',
    fig: "单个质点的 s、v 和 a",
  },
  {
    kicker: '1.2', title: "匀加速度", sub: "三个公式,一个制动距离",
    body: `
      <p class="lede">当 <i>a</i> 为常数 <i>a</i><sub>c</sub> 时,三个关系式可以积分成封闭形式,取 <i>t</i> = 0 时 <i>s</i> = <i>s</i>₀、<i>v</i> = <i>v</i>₀:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = v_0 + a_c t \\ s = s_0 + v_0 t + \tfrac12 a_c t^2 \\ v^2 = v_0^2 + 2a_c(s - s_0) \end{gathered}`)}</div>
      <p>第三个式子来自 ${tex.inline(String.raw`v\,dv = a_c\,ds`)},完全不含时间。它们只在 <i>a</i> 为常数时成立:地面附近的重力、稳定的制动。对弹簧、阻力或火箭,它们就不对了。</p>
      <p>一辆以 ${M.BRAKE.v0} m/s 行驶的汽车以恒定的 ${-M.BRAKE.a} m/s² 制动。令 <i>v</i> = 0,</p>
      <div class="eq">${tex(String.raw`t = \frac{v_0}{|a_c|} = \frac{${M.BRAKE.v0}}{${-M.BRAKE.a}} = ${n(M.T_STOP)}\text{ s} \qquad s - s_0 = \frac{v_0^2}{2|a_c|} = \frac{${M.BRAKE.v0 ** 2}}{${-2 * M.BRAKE.a}} = ${n(M.S_STOP)}\text{ m}`)}</div>
      <p><i>v</i> 对 <i>s</i> 的图线是一条横向的抛物线。汽车要走过 ${g(M.S_HALF, 1)} m 才损失一半速度,这已是全程的四分之三:动能与 <i>v</i>² 成正比,所以速度的前一半要用掉制动距离的四分之三。速度加倍,制动距离就变为四倍。</p>`,
    cam: cam('brake', 21.5, { az: 6 }), lit: 'bCurve', look: {}, scene: 'brake',
    fig: "制动:v-s 曲线",
  },
  {
    kicker: '1.3', title: "由图像求运动", sub: "斜率与面积",
    body: `
      <p class="lede">当运动分阶段变化(加速、巡航、制动)时,没有单一公式能描述它,图像可以。读图靠两个事实:</p>
      <ul>
        <li><i>s</i>–<i>t</i> 图的<b>斜率</b>是 <i>v</i>,<i>v</i>–<i>t</i> 图的斜率是 <i>a</i>;</li>
        <li><i>a</i>–<i>t</i> 图下的<b>面积</b>是 <i>v</i> 的变化量,<i>v</i>–<i>t</i> 图下的面积是 <i>s</i> 的变化量。</li>
      </ul>
      <p>这里的列车在 10 s 内加速到 20 m/s,保持 20 s,再在 5 s 内停下。它的加速度就是三段斜率,2、0 和 −4 m/s²。它的路程是 <i>v</i> 曲线下的面积,即一个三角形、一个矩形和一个三角形:</p>
      <div class="eq">${tex(String.raw`\Delta s = \tfrac12(10)(20) + (20)(20) + \tfrac12(5)(20) = 100 + 400 + 50 = ${n(M.S_ER)}\text{ m}`)}</div>
      <p>下方把面积画成逐步累积成 <i>s</i>(<i>t</i>) 的样子。<i>v</i> 上升处,<i>s</i> 向上弯曲(抛物线);<i>v</i> 为常数处,<i>s</i> 是直线;制动时它向下弯并在 ${g(M.S_ER)} m 处趋于平坦,此处斜率,即速度,降为零。</p>
      <p>反过来读也一样成立。<i>a</i>–<i>s</i> 图通过 ${tex.inline(String.raw`\tfrac12(v_2^2 - v_1^2) = \int a\,ds`)} 给出 <i>v</i>:其下的面积是 <i>v</i>² 变化量的一半。</p>`,
    cam: cam('erratic', 20, { az: 0, dy: 0 }), lit: 'eArea', look: {}, scene: 'erratic',
    fig: "v 曲线下的面积就是 s",
  },
  {
    kicker: '1.4', title: "曲线运动:x 和 y", sub: "同时解两个直线运动问题",
    body: `
      <p class="lede">在平面内,${tex.inline(String.raw`\mathbf r = x\,\mathbf i + y\,\mathbf j`)},由于 <b>i</b> 和 <b>j</b> 永不变化,每个分量各自求导:${tex.inline(String.raw`v_x = \dot x,\ a_x = \ddot x`)},<i>y</i> 也一样。曲线运动变成共用同一时钟的两个直线运动。</p>
      <p>抛体是经典的例子。忽略空气,${tex.inline(String.raw`a_x = 0`)} 且 ${tex.inline(String.raw`a_y = -g`)}。一个球以 ${M.PROJ.v0} m/s、与水平成 ${M.PROJ.deg}° 向上的方向离开水平地面:</p>
      <div class="eq">${tex(String.raw`v_{x} = ${M.PROJ.v0}\cos ${M.PROJ.deg}^\circ = ${n(M.VX0, 2)}\text{ m/s} \qquad v_{y0} = ${M.PROJ.v0}\sin ${M.PROJ.deg}^\circ = ${n(M.VY0, 2)}\text{ m/s}`)}</div>
      <p>在竖直方向上这是一个匀加速度问题。它在空中直到 <i>y</i> = 0 为止,${tex.inline(String.raw`t = 2v_{y0}/g = ${n(M.T_FLIGHT, 3)}\text{ s}`)},最高升到 ${tex.inline(String.raw`h = v_{y0}^2/2g = ${n(M.H_MAX, 2)}\text{ m}`)}。在水平方向上是匀速,所以它落在</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${n(M.VX0, 2)}(${n(M.T_FLIGHT, 3)}) = ${n(M.RANGE, 1)}\text{ m}`)}</div>
      <p>之外。消去 <i>t</i> 得到轨迹 ${tex.inline(String.raw`y = x\tan\theta_0 - \dfrac{g x^2}{2 v_0^2\cos^2\theta_0}`)}:一条抛物线。在最高点 <i>v<sub>y</sub></i> = 0,但速率不为零:它是 <i>v<sub>x</sub></i>,即 ${g(M.VX0, 2)} m/s,而加速度仍是竖直向下的 <i>g</i>。</p>`,
    cam: cam('proj', 21, { az: 5 }), lit: 'pVel', look: {}, scene: 'proj',
    fig: "x、y 方向上的抛体",
  },
  {
    kicker: '1.5', title: "法向和切向分量", sub: "沿轨迹方向,以及指向其曲率中心",
    body: `
      <p class="lede">轨迹已知时(道路、轨道),沿轨迹度量往往最简单。令 <b>u</b><sub>t</sub> 指向质点前进的方向,<b>u</b><sub>n</sub> 指向曲率中心。则</p>
      <div class="eq">${tex(String.raw`\mathbf v = v\,\mathbf u_t \qquad \mathbf a = \dot v\,\mathbf u_t + \frac{v^2}{\rho}\,\mathbf u_n`)}</div>
      <p>其中 ρ 是轨迹在该点的<b>曲率半径</b>。这两部分起不同的作用:<i>a<sub>t</sub></i> = <i>dv</i>/<i>dt</i> 改变速率,<i>a<sub>n</sub></i> = <i>v</i>²/ρ 改变方向。在直路上 ρ 为无穷大,<i>a<sub>n</sub></i> = 0;匀速时 <i>a<sub>t</sub></i> = 0,但沿曲线运动的质点仍有加速度。</p>
      <p>一辆汽车在半径 ${M.NT.rho} m 的弯道上以 ${M.NT.v} m/s 行驶,并以 ${M.NT.at} m/s² 加速:</p>
      <div class="eq">${tex(String.raw`a_n = \frac{v^2}{\rho} = \frac{${M.NT.v}^2}{${M.NT.rho}} = ${n(M.AN)}\text{ m/s}^2 \qquad a = \sqrt{${M.NT.at}^2 + ${n(M.AN)}^2} = ${n(M.A_NT, 2)}\text{ m/s}^2`)}</div>
      <p>对于以 <i>y</i>(<i>x</i>) 给出的轨迹,曲率半径为</p>
      <div class="eq">${tex(String.raw`\rho = \frac{\left[1 + (dy/dx)^2\right]^{3/2}}{\left|d^2y/dx^2\right|}`)}</div>
      <p>图中,汽车在每圈的一半路程上加速,另一半上减速。注意 <i>a<sub>t</sub></i> 改变方向,而 <i>a<sub>n</sub></i> 始终指向内侧,在车速最快处最长。</p>`,
    cam: cam('nt', 16.5, { az: -6 }), lit: 'nA', look: {}, scene: 'nt',
    fig: "aₜ 改变速率;aₙ 改变方向",
  },
  {
    kicker: '1.6', title: "极坐标", sub: "沿径向远离中心,以及绕中心",
    body: `
      <p class="lede">当质点由它到某点的距离 <i>r</i> 和一个角 θ 确定位置时(雷达、转动的臂、行星),使用指向外的 <b>u</b><sub>r</sub> 和与之垂直、沿 θ 增大方向的 <b>u</b><sub>θ</sub>。两者都随 θ 转动,这种转动带来额外的项:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v = \dot r\,\mathbf u_r + r\dot\theta\,\mathbf u_\theta \\ \mathbf a = (\ddot r - r\dot\theta^2)\,\mathbf u_r + (r\ddot\theta + 2\dot r\dot\theta)\,\mathbf u_\theta \end{gathered}`)}</div>
      <p>${tex.inline(String.raw`-r\dot\theta^2`)} 是向心部分,指向内侧。${tex.inline(String.raw`2\dot r\dot\theta`)} 是<b>科氏</b>部分:沿转动臂向外滑动的套环必须受到横向的推力,因为越往外,臂上的点运动得越快。</p>
      <p>某一时刻,套环位于 <i>r</i> = ${M.PO.r} m,以 ${M.PO.rd} m/s 沿臂向外滑动并以 ${M.PO.rdd} m/s² 加速,而臂以恒定的 ${M.PO.thd} rad/s 转动:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_r = ${n(M.VR)},\ v_\theta = (${M.PO.r})(${M.PO.thd}) = ${n(M.VTH)} \text{ m/s} \\ a_r = ${M.PO.rdd} - (${M.PO.r})(${M.PO.thd})^2 = ${n(M.AR)}\text{ m/s}^2 \\ a_\theta = 0 + 2(${M.PO.rd})(${M.PO.thd}) = ${n(M.ATH)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>于是套环的速度为 ${g(M.V_PO, 2)} m/s,加速度为 ${g(M.A_PO, 2)} m/s²,主要指向内侧,尽管它沿臂向外是在加速。</p>`,
    cam: cam('polar', 15.5, { az: 5 }), lit: 'cAcc', look: {}, scene: 'polar',
    fig: "转动臂上的套环",
  },
  {
    kicker: '1.7', title: "相关运动", sub: "一根绳,两个物块",
    body: `
      <p class="lede">用不可伸长的绳连接的质点不能自由运动:绳长决定了它们位置之间的关系。从一个固定基准量取每个位置,把绳的各段加起来,令总和等于常数。</p>
      <p>这里绳系在天花板上,向下绕过吊着物块 B 的滑轮,向上绕过一个定滑轮,再向下连到物块 A。从天花板向下量取 <i>s<sub>A</sub></i> 和 <i>s<sub>B</sub></i>,有两股绳吊着 B,一股吊着 A:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} 2s_B + s_A = L \\ 2v_B + v_A = 0 \qquad 2a_B + a_A = 0 \end{gathered}`)}</div>
      <p>绕在滑轮上的那段绳长是常数,求导时就消去了。若 A 以 ${M.PU.vA} m/s 向下被拉,${tex.inline(String.raw`v_B = -v_A/2 = ${n(M.VB)}\text{ m/s}`)}:B 以 ${g(-M.VB)} m/s 上升。它移动的距离只有一半,因为它每上升一米,两股绳都要各让出一米。</p>
      <p>这个方法适用于任何装置:每根绳一个方程,需要几根绳就写几个。吊在有 <i>n</i> 股绳的滑轮上的物块,速度是自由端的 1/<i>n</i>,这就是起重装置用距离换力的原因。</p>`,
    cam: cam('pulley', 15, { az: -5 }), lit: 'dCord', look: {}, scene: 'pulley',
    fig: "2s_B + s_A = L",
  },
  {
    kicker: '1.8', title: "相对运动", sub: "运动的观察者看到什么",
    body: `
      <p class="lede">从 A 看 B 的位置是 ${tex.inline(String.raw`\mathbf r_{B/A} = \mathbf r_B - \mathbf r_A`)}。对于不转动、只平移的观察者,求导得</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_B = \mathbf v_A + \mathbf v_{B/A} \\ \mathbf a_B = \mathbf a_A + \mathbf a_{B/A} \end{gathered}`)}</div>
      <p>汽车 A 以 ${M.REL.vA[0]} m/s 向东行驶,汽车 B 以 ${M.REL.vB[1]} m/s 向北行驶。对 A 中的乘客来说,B 的速度为</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_{B/A} = \mathbf v_B - \mathbf v_A = \langle ${M.VBA[0]}, ${M.VBA[1]} \rangle\text{ m/s} \\ |\mathbf v_{B/A}| = \sqrt{${-M.VBA[0]}^2 + ${M.VBA[1]}^2} = ${n(M.VBA_MAG)}\text{ m/s} \end{gathered}`)}</div>
      <p>方向为西偏北 ${tex.inline(String.raw`\tan^{-1}(${M.VBA[1]}/${-M.VBA[0]}) = ${n(M.VBA_DEG, 1)}^\circ`)}。乘客看到 B 以 ${g(M.VBA_MAG)} m/s 向后并向侧面滑动,尽管两辆车都没有那么快。</p>
      <p>右边的矢量三角形就是这个方程的图示:<b>v</b><sub>A</sub> 与 <b>v</b><sub>B/A</sub> 首尾相接,得到 <b>v</b><sub>B</sub>。运动汽车车窗上的雨、风中飞行的飞机和过河的船,都是同一个三角形。当观察者也在<i>转动</i>(旋转平台)时,会出现额外的项;第 5 章在刚体中讨论它们。</p>`,
    cam: cam('rel', 22, { az: 4, dx: 0.9 }), lit: 'lTri', look: {}, scene: 'rel',
    fig: "v_B = v_A + v_B/A",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  oPath: { text: "一个椭圆,x = 4 cos θ, y = 2.2 sin θ,θ 以恒定速率增大。", facts: () => [['half-widths', `${M.OPEN.a} and ${M.OPEN.b}`]] },
  oParticle: { text: "质点。它的位置矢量从中心指向它。", facts: s => { const [x, y] = M.opos(2 * Math.PI * P('open', s)); return [['x', g(x, 2)], ['y', g(y, 2)]]; } },
  oVel: { text: "速度在每一点都与轨迹相切:质点朝它前进的方向运动。", facts: s => { const v = M.ovel(2 * Math.PI * P('open', s)); return [["速率(每单位 θ̇)", g(Math.hypot(...v), 2)]]; } },
  oAcc: { text: "加速度指向中心。它沿速度方向的分量改变速率;垂直于速度的分量使质点转向。", facts: s => { const th = 2 * Math.PI * P('open', s), v = M.ovel(th), a = M.oacc(th), along = (v[0] * a[0] + v[1] * a[1]) / Math.hypot(...v); return [["沿轨迹", g(along, 2)], [along > 1e-3 ? "加速" : along < -1e-3 ? "减速" : 'steady', '']]; } },
  rParticle: { text: "直线上的质点。蓝色箭头是它的速度;在 t = 1 s 和 5 s 时反向。", facts: s => { const t = M.t1(P('rect', s)); return [['t', `${g(t, 2)} s`], ['s', `${g(M.s1(t), 2)} m`], ['v', `${g(M.v1(t), 2)} m/s`]]; } },
  rS: { text: "s(t) = t³ − 9t² + 15t。最高点在 t = 1 s,最低点在 t = 5 s。", facts: () => [['s(1)', `${g(M.s1(1))} m`], ['s(5)', `${g(M.s1(5))} m`], ['s(6)', `${g(M.s1(6))} m`]] },
  rV: { text: "v(t) = 3t² − 18t + 15,即 s 的斜率。它的零点就是质点折返之处。", facts: s => { const t = M.t1(P('rect', s)); return [['v', `${g(M.v1(t), 2)} m/s`], ["距离,0 到 6 s", `${M.DIST1} m`]]; } },
  rA: { text: "a(t) = 6t − 18,即 v 的斜率。t = 3 s 之前为负,之后为正。", facts: s => { const t = M.t1(P('rect', s)); return [['a', `${g(M.a1(t), 2)} m/s²`]]; } },
  bCar: { text: `汽车以恒定的 ${-M.BRAKE.a} m/s² 从 ${M.BRAKE.v0} m/s 开始制动。`, facts: s => { const t = M.tb(P('brake', s)); return [['t', `${g(Math.min(t, M.T_STOP), 2)} s`], ['v', `${g(M.bv(t), 2)} m/s`], ['s', `${g(M.bs(t), 1)} m`]]; } },
  bCurve: { text: "速度与距离的关系:v = √(v₀² + 2as)。末端很陡:最后几米损失的速度最多。", facts: () => [["s = 31.25 m 处的 v", `${g(M.vOfS(M.S_STOP / 2), 2)} m/s`], ["v 减半于", `${g(M.S_HALF, 2)} m`]] },
  bStop: { text: "汽车停下的位置:v₀²/(2|a|)。", facts: () => [['distance', `${M.S_STOP} m`], ['time', `${M.T_STOP} s`]] },
  eV: { text: "速度由三段直线组成。每段的斜率就是一个加速度。", facts: () => [["0–10 s", "2 m/s²"], ["10–30 s", '0'], ["30–35 s", "−4 m/s²"]] },
  eArea: { text: "v 曲线从 0 到 t 下的面积就是列车行驶的距离。", facts: s => { const t = M.te(P('erratic', s)); return [['t', `${g(t, 1)} s`], ['area', `${g(M.se(t), 1)} m`]]; } },
  eS: { text: "s(t),由面积累积而成。它在每一时刻的斜率是 v。", facts: () => [['total', `${M.S_ER} m`]] },
  pPath: { text: "球所沿的抛物线,不计空气阻力。", facts: () => [["飞行时间", `${g(M.T_FLIGHT, 3)} s`], ['range', `${g(M.RANGE, 2)} m`], ['top', `${g(M.H_MAX, 3)} m`]] },
  pBall: { text: `球,从水平地面以 ${M.PROJ.v0} m/s、${M.PROJ.deg}° 抛出。`, facts: s => { const t = M.tp(P('proj', s)); return [['t', `${g(t, 2)} s`], ['x', `${g(M.px(t), 2)} m`], ['y', `${g(M.py(t), 2)} m`]]; } },
  pVel: { text: "速度及其分量。vₓ 保持不变;v_y 减小到最高点为零,之后向下增大。", facts: s => { const t = M.tp(P('proj', s)); return [['vₓ', `${g(M.VX0, 2)} m/s`], ['v_y', `${g(M.pvy(t), 2)} m/s`]]; } },
  pAcc: { text: "重力:唯一的加速度,飞行中每一点都相同。", facts: () => [['g', `${M.G} m/s²`]] },
  nPath: { text: "一条圆形道路:它的曲率半径处处相同。", facts: () => [['ρ', `${M.NT_R} m`]] },
  nCar: { text: `汽车平均每 ${M.NT_LAP} s 绕行一圈,在一圈中的一侧比另一侧更快。`, facts: s => { const u = P('nt', s); return [['speed', `${g(M.ntV(u), 2)} m/s`]]; } },
  nVel: { text: "速度沿 uₜ,即运动方向。", facts: s => [['v', `${g(M.ntV(P('nt', s)), 2)} m/s`]] },
  nAt: { text: "aₜ = dv/dt,沿轨迹:汽车加速时向前,减速时向后。", facts: s => [['aₜ', `${g(M.ntAt(P('nt', s)), 2)} m/s²`]] },
  nAn: { text: "aₙ = v²/ρ,指向中心。在曲线上它永不为零,即使速率不变。", facts: s => [['aₙ', `${g(M.ntAn(P('nt', s)), 2)} m/s²`]] },
  nA: { text: "总加速度:两部分相加。它指向曲线内侧,偏向半径的前方或后方。", facts: s => { const u = P('nt', s); return [['a', `${g(Math.hypot(M.ntAt(u), M.ntAn(u)), 2)} m/s²`]]; } },
  cArm: { text: `臂以恒定速率绕 O 转动,每 ${M.PO_RUN} s 一圈。`, facts: s => [['θ̇', `${g(M.poRates(P('polar', s)).thd, 3)} rad/s`]] },
  cCollar: { text: "套环在转动的同时沿臂来回滑动。", facts: s => { const q = M.poRates(P('polar', s)); return [['r', `${g(q.r, 2)} m`], ['ṙ', `${g(q.rd, 2)} m/s`]]; } },
  cVel: { text: "径向分量 ṙ(沿臂)和横向分量 rθ̇(垂直于臂)。", facts: s => { const q = M.poRates(P('polar', s)); return [['v_r', `${g(q.vr, 2)} m/s`], ['v_θ', `${g(q.vth, 2)} m/s`]]; } },
  cAcc: { text: "a_r = r̈ − rθ̇²,a_θ = rθ̈ + 2ṙθ̇。2ṙθ̇ 项是科氏加速度。", facts: s => { const q = M.poRates(P('polar', s)); return [['a_r', `${g(q.ar, 2)} m/s²`], ['a_θ', `${g(q.ath, 2)} m/s²`]]; } },
  dFixed: { text: "定滑轮只是让绳转过一个弯。", facts: () => [] },
  dCord: { text: "绳。它的长度固定,所以 A 和 B 的位置相互关联:2s_B + s_A = L。", facts: () => [['v_B', "−v_A / 2"]] },
  dB: { text: "物块 B 由两股绳吊着。它的速度只有 A 的一半,方向相反。", facts: () => [["当 v_A = 2 m/s 向下时", `B 以 ${g(-M.VB)} m/s 上升`]] },
  dA: { text: "物块 A 位于绳的自由端。", facts: s => [["A 移动了", `向下 ${g(M.puA(P('pulley', s)), 2)} m`], ["B 移动了", `向下 ${g(-M.puB(P('pulley', s)), 2)} m`]] },
  lRoads: { text: "两条互相垂直的道路。两辆车在同一时刻经过路口。", facts: () => [] },
  lA: { text: "汽车 A,向东行驶。", facts: () => [['v_A', `向东 ${M.REL.vA[0]} m/s`]] },
  lB: { text: "汽车 B,向北行驶。", facts: () => [['v_B', `向北 ${M.REL.vB[1]} m/s`]] },
  lTri: { text: "方程 v_B = v_A + v_B/A,首尾相接地画出。", facts: () => [['v_B/A', `⟨${g(M.VBA[0])}, ${g(M.VBA[1])}⟩ m/s`]] },
  lSeen: { text: "A 中乘客所见的 B 的速度:向后(向西)并向北。", facts: () => [['speed', `${M.VBA_MAG} m/s`], ['direction', `西偏北 ${g(M.VBA_DEG, 1)}°`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particlemotion.mjs
