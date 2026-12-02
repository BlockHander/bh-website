// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const vec = v => `⟨${g(v[0])}, ${g(v[1])}⟩`;
const mt = A => String.raw`\begin{bmatrix} ${n(A[0][0])} & ${n(A[0][1])} \\ ${n(A[1][0])} & ${n(A[1][1])} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${n(v[0])} \\ ${n(v[1])} \end{bmatrix}`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

// worked numbers
const DXR = M.avg(M.mx, M.R_A, M.R_B), DYR = M.avg(M.my, M.R_A, M.R_B);
const DXR2 = M.avg(M.mx, M.R_A2, M.R_B2), DYR2 = M.avg(M.my, M.R_A2, M.R_B2);
const SEGD = [M.SEG.B[0] - M.SEG.A[0], M.SEG.B[1] - M.SEG.A[1]];
const UV = M.VW, UMV = [M.VU[0] - M.VV[0], M.VU[1] - M.VV[1]], PQ = [M.P_TO[0] - M.P_FROM[0], M.P_TO[1] - M.P_FROM[1]];
const PA = M.vp(M.V_A), PB = M.vp(M.V_B), DP = [PB[0] - PA[0], PB[1] - PA[1]], AVV = M.scale(1 / (M.V_B - M.V_A), DP);
const DA = M.det(M.MA), ADJ = [[M.MA[1][1], -M.MA[0][1]], [-M.MA[1][0], M.MA[0][0]]];
const S1 = M.stateN(1), S2 = M.stateN(2), S3 = M.stateN(3);

export const PAGES = [
  {
    kicker: "第 4 章", title: "参数、向量与矩阵", sub: "运动、方向与变换",
    body: `
      <p class="lede">到目前为止,每个函数都是一个输入对应一个输出。本章描述运动的东西和被移动的东西:沿路径行进的点,有长度和方向的箭头,以及能把整个平面旋转或拉伸的一组数。</p>
      <p>第 4 单元属于 AP Precalculus 课程,但不在 AP 考试的考查范围内。</p>
      <p>图中的点沿一个“8”字形行进。它的位置是时间的一对函数 ${tex.inline(String.raw`x = 3\sin t`)} 和 ${tex.inline(String.raw`y = 2\sin 2t`)},蓝色箭头显示它在每一时刻朝哪个方向前进。<i>y</i> 对 <i>x</i> 的图像永远画不出这条曲线:它在原点处与自身相交。</p>
      <p>本章靠三种工具:<b>参数函数</b>(点的坐标,各自是参数 <i>t</i> 的函数)、<b>向量</b>(有大小和方向的量)和<b>矩阵</b>(作用在向量上的数组)。途中还会遇到由 <i>x</i> 和 <i>y</i> 的方程画出、而无需解出其中任何一个变量的曲线:圆、椭圆、抛物线和双曲线。</p>
`,
    cam: cam('open', 14.5, { az: -10, el: 6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "一条路径,以及它前进的方向",
  },
  {
    kicker: '4.1', title: "参数函数", sub: "每个 t 的值对应一个点",
    body: `
      <p class="lede"><b>参数函数</b>用第三个变量,即参数 <i>t</i>,给出点的两个坐标:${tex.inline(String.raw`f(t) = (x(t), y(t))`)}。当 <i>t</i> 取遍一个区间时,点沿某个方向描出一条曲线。</p>
      <p>取 ${tex.inline(String.raw`x(t) = t^2 - 1`)} 和 ${tex.inline(String.raw`y(t) = 2t`)},其中 ${tex.inline(String.raw`${M.PT0} \le t \le ${M.PT1}`)}。列出数值表就得到各点;按 <i>t</i> 的顺序连起来,就得到曲线:</p>
      ${rows(["<i>t</i>", ...M.P_T.map(t => g(t))], [["<i>x</i>(<i>t</i>)", ...M.P_T.map(t => g(M.px(t)))], ["<i>y</i>(<i>t</i>)", ...M.P_T.map(t => g(M.py(t)))]])}
      <p>点从 (${g(M.px(M.PT0))}, ${g(M.py(M.PT0))}) 出发,向左上方移动到 <i>t</i> = 0 时的 (${g(M.px(0))}, 0),然后向右上方移动到 (${g(M.px(M.PT1))}, ${g(M.py(M.PT1))})。曲线上的圆锥标记了这个方向,而曲线本身是看不出方向的。</p>
      <p>这条曲线不是 <i>x</i> 的函数的图像:在 <i>x</i> = ${g(M.px(2))} 处有两个点,${g(M.py(-2))} 和 ${g(M.py(2))}。参数曲线可以这样。<b>消去参数</b>可以得到 <i>x</i> 和 <i>y</i> 的方程:由 ${tex.inline(String.raw`t = y/2`)},</p>
      <div class="eq">${tex(String.raw`x = \left(\frac{y}{2}\right)^2 - 1 = \frac{y^2}{4} - 1`)}</div>
      <p>这个方程保留了各点,但丢掉了时间:它不再说明 <i>t</i> = 1 时点在哪里,也不再说明它朝哪个方向走。</p>
`,
    cam: cam('param', 14, { az: -8 }), lit: 'pPoint', look: {}, scene: 'param',
    fig: "x = t² − 1, y = 2t",
  },
  {
    kicker: '4.2', title: "用参数函数描述平面运动", sub: "x(t) 给出左右位置,y(t) 给出上下位置",
    body: `
      <p class="lede">当 <i>t</i> 是时间时,参数函数就是质点在平面内的运动。每个坐标都可以单独来读:<i>x</i>(<i>t</i>) 是左右位置,<i>y</i>(<i>t</i>) 是上下位置。</p>
      <p>这里的质点,在 ${tex.inline(String.raw`${M.MT0} \le t \le ${M.MT1}`)} 时有 ${tex.inline(String.raw`x(t) = t^2 - 4t + 5`)} 和 ${tex.inline(String.raw`y(t) = t^3 - 6t^2 + 9t`)}:</p>
      ${rows(["<i>t</i>", ...M.M_T.map(String)], [["<i>x</i>(<i>t</i>)", ...M.M_T.map(t => g(M.mx(t)))], ["<i>y</i>(<i>t</i>)", ...M.M_T.map(t => g(M.my(t)))]])}
      <p>路径下方的两张图把运动分开来看:</p>
      <ul>
        <li><i>x</i>(<i>t</i>) 在 ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_X} 时递减,在 ${M.TURN_X} &lt; <i>t</i> &lt; ${M.MT1} 时递增:质点先向<b>左</b>,再向<b>右</b>运动。它的最左点是 (${g(M.mx(M.TURN_X))}, ${g(M.my(M.TURN_X))}),在 <i>x</i>(<i>t</i>) 的最小值处。</li>
        <li><i>y</i>(<i>t</i>) 在 ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_Y[0]} 时递增,在 ${M.TURN_Y[0]} &lt; <i>t</i> &lt; ${M.TURN_Y[1]} 时递减,在 ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1} 时又递增:<b>上</b>、<b>下</b>、<b>上</b>。它的最大高度 ${g(M.my(1))} 取到两次,在 <i>t</i> = 1 和 <i>t</i> = 4 时。</li>
      </ul>
      <p>合起来看:在 ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1} 时,两个坐标都递增,所以质点向右上方运动。在 1 &lt; <i>t</i> &lt; 2 时,它向左下方运动。一个坐标转向不等于停止:在 <i>t</i> = ${M.TURN_X} 时,质点的左右方向反转,而仍在向下运动。</p>
`,
    cam: cam('motion', 23, { az: -6, dy: 0.3 }), lit: 'mPoint', look: {}, scene: 'motion',
    fig: "一个质点,及它的两个坐标",
  },
  {
    kicker: '4.3', title: "参数函数与变化率", sub: "Δx/Δt、Δy/Δt,以及它们的比",
    body: `
      <p class="lede">在一段时间内,每个坐标都有自己的<b>平均变化率</b>。它们的比就是 <i>y</i> 关于 <i>x</i> 的平均变化率:两个位置之间弦的斜率。</p>
      <div class="eq">${tex(String.raw`\frac{\Delta y}{\Delta x} = \frac{\Delta y / \Delta t}{\Delta x / \Delta t} = \frac{y(b) - y(a)}{x(b) - x(a)}`)}</div>
      <p>对于 4.2 中的质点,在 ${tex.inline(String.raw`${M.R_A} \le t \le ${M.R_B}`)} 上:它从 (${g(M.mx(M.R_A))}, ${g(M.my(M.R_A))}) 运动到 (${g(M.mx(M.R_B))}, ${g(M.my(M.R_B))}),所以</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \frac{\Delta x}{\Delta t} = \frac{${n(M.mx(M.R_B))} - ${n(M.mx(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DXR)} \\ \frac{\Delta y}{\Delta t} = \frac{${n(M.my(M.R_B))} - ${n(M.my(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DYR)} \\ \frac{\Delta y}{\Delta x} = \frac{${n(DYR)}}{${n(DXR)}} = ${n(DYR / DXR)} \end{gathered}`)}</div>
      <p>平均来说,质点每秒向右移动 ${g(DXR)} 个单位、向上移动 ${g(DYR)} 个单位,每向右一个单位就向上 ${g(DYR / DXR)} 个单位。在 ${tex.inline(String.raw`${M.R_A2} \le t \le ${M.R_B2}`)} 上,变化率是 ${g(DXR2)} 和 ${g(DYR2)}:向左上方,弦的斜率是 ${tex.inline(String.raw`-\tfrac{4}{3}`)}。</p>
      <p>符号给出方向:Δ<i>x</i>/Δ<i>t</i> 为正表示向右,Δ<i>y</i>/Δ<i>t</i> 为正表示向上。当 Δ<i>x</i> = 0 时,比无定义,弦是竖直的,如在 [1, 3] 上,<i>x</i> 的起点和终点都是 ${g(M.mx(1))}。</p>
      <p>图中让一秒长的区间 [<i>t</i>, <i>t</i> + 1] 沿路径滑动。区间越短,它的弦就越接近质点在那一刻前进的方向。</p>
`,
    cam: cam('rates', 14.5, { az: 8 }), lit: 'rChord', look: {}, scene: 'rates',
    fig: "一秒长区间上的弦",
  },
  {
    kicker: '4.4', title: "用参数方程表示的圆和直线", sub: "绕圈走,与直线走",
    body: `
      <p class="lede">在以 (<i>h</i>, <i>k</i>) 为圆心、半径为 <i>r</i> 的圆上,角为 <i>t</i> 的点是 ${tex.inline(String.raw`(h + r\cos t,\ k + r\sin t)`)}。当 <i>t</i> 从 0 到 2π 时,它从最右边的点出发,沿<b>逆时针</b>方向绕一圈。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.CIRC.h} + ${M.CIRC.r}\cos t \\ y(t) = ${M.CIRC.k} + ${M.CIRC.r}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>这是圆 ${tex.inline(String.raw`(x - ${M.CIRC.h})^2 + (y - ${M.CIRC.k})^2 = ${M.CIRC.r ** 2}`)},因为 ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}。把正弦项的符号反过来,${tex.inline(String.raw`y(t) = ${M.CIRC.k} - ${M.CIRC.r}\sin t`)},描出的是同一个圆,但沿<b>顺时针</b>方向;让 <i>t</i> 取遍 [0, π],只画出它的一半。</p>
      <p>当 <i>t</i> 从 0 变到 1 时,从 (<i>x</i>₁, <i>y</i>₁) 到 (<i>x</i>₂, <i>y</i>₂) 的<b>线段</b>以均匀的速度被描出:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = x_1 + (x_2 - x_1)\,t \\ y(t) = y_1 + (y_2 - y_1)\,t \end{gathered}`)}</div>
      <p>从 <i>A</i>(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])}) 到 <i>B</i>(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])}):${tex.inline(String.raw`x(t) = ${n(M.SEG.A[0])} + ${SEGD[0]}t`)},${tex.inline(String.raw`y(t) = ${n(M.SEG.A[1])} + ${SEGD[1]}t`)}。在 <i>t</i> = ½ 时,点是中点 (${g(M.sx(0.5))}, ${g(M.sy(0.5))})。若改在时间区间 [<i>t</i>₁, <i>t</i>₂] 上,就把 <i>t</i> 换成 ${tex.inline(String.raw`\frac{t - t_1}{t_2 - t_1}`)}。</p>
      <p>让 <i>t</i> 取遍所有实数,线段就延伸成整条<b>直线</b>。它的斜率是变化率之比 ${SEGD[1]}/${SEGD[0]} = ${g(SEGD[1] / SEGD[0])},在每个 <i>t</i> 处都相同:这正是它成为直线的原因。</p>
`,
    cam: cam('circ', 14.5, { az: -8 }), lit: 'cTurn', look: {}, scene: 'circ',
    fig: "用参数表示的圆和线段",
  },
  {
    kicker: '4.5', title: "隐函数", sub: "一个关于 x 和 y 的方程,二者都没有解出来",
    body: `
      <p class="lede"><i>x</i> 和 <i>y</i> 的方程<b>隐式</b>地定义一条曲线:曲线是所有坐标使方程成立的点。两个变量中,不必有一个写成另一个的函数。</p>
      <div class="eq">${tex(String.raw`x^2 - xy + y^2 = ${M.IMP_C}`)}</div>
      <p>要检验一个点,就把它代入:(1, 2) 得 1 − 2 + 4 = 3,所以它在曲线上;(1, 1) 得 1,所以不在。曲线过六个坐标为整数的点,图中已标出。</p>
      <p>要找出给定 <i>x</i> 之上的点,就解出 <i>y</i>。把它看成关于 <i>y</i> 的二次方程,${tex.inline(String.raw`y^2 - xy + (x^2 - 3) = 0`)},所以</p>
      <div class="eq">${tex(String.raw`y = \frac{x \pm \sqrt{12 - 3x^2}}{2}`)}</div>
      <p>在 <i>x</i> = 1 处,这是 ${tex.inline(String.raw`(1 \pm 3)/2`)}:<i>y</i> = ${g(M.yUp(1))} 或 ${g(M.yDn(1))}。图中竖直线 <i>x</i> = <i>a</i> 在 −${M.IMP_X} &lt; <i>a</i> &lt; ${M.IMP_X} 时与曲线相交两次,所以 <i>y</i> 不是 <i>x</i> 的函数;但上半支和下半支各自是。它们在根号为 0 之处相连,即 <i>x</i> = ±${M.IMP_X} 处:最右点是 (${M.IMP_X}, ${g(M.yUp(M.IMP_X))}),最左点是 (−${M.IMP_X}, ${g(M.yUp(-M.IMP_X))})。超出它们之外,${tex.inline(String.raw`12 - 3x^2 < 0`)},根本没有点。</p>
      <p>交换 <i>x</i> 和 <i>y</i> 方程不变,所以曲线关于直线 <i>y</i> = <i>x</i> 对称:它的最高点是 (1, 2),是 (2, 1) 的镜像。这条曲线是椭圆,倾斜 45°。</p>
`,
    cam: cam('impl', 14.5, { az: 8 }), lit: 'iLine', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3,被 x = a 截开",
  },
  {
    kicker: '4.6', title: "圆锥曲线", sub: "抛物线、椭圆、双曲线",
    body: `
      <p class="lede">用平面截一个双锥面,截口的边缘就是<b>圆锥曲线</b>:椭圆(平面水平时是圆)、平面平行于锥面母线时是抛物线、同时截到两半时是双曲线。每一种都有 <i>x</i> 和 <i>y</i> 的二次方程。</p>
      <p>顶点或中心在 (<i>h</i>, <i>k</i>) 时,抛物线、椭圆和双曲线的标准形式是</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (x - h)^2 = 4p(y - k) \\ \frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1 \\ \frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1 \end{gathered}`)}</div>
      ${rows(['', 'here', 'features'], [
        ['parabola', tex.inline(String.raw`x^2 = 4y`), `顶点 (0, 0),焦点 (0, ${M.PARA.p}),准线 <i>y</i> = −${M.PARA.p}`],
        ['ellipse', tex.inline(String.raw`\tfrac{x^2}{9} + \tfrac{y^2}{4} = 1`), `中心 (0, 0),轴长 ${2 * M.ELL.a} 和 ${2 * M.ELL.b},焦点 (±√5, 0)`],
        ['hyperbola', tex.inline(String.raw`\tfrac{x^2}{4} - y^2 = 1`), `顶点 (±${M.HYP.a}, 0),渐近线 <i>y</i> = ±½<i>x</i>`]])}
      <p>每种圆锥曲线也是一组具有距离性质的点,图中随着 <i>P</i> 的移动对它进行测量。在抛物线上,<i>P</i> 到焦点和到准线的距离相等。在椭圆上,到两个焦点的距离之和是 ${2 * M.ELL.a},即长轴。在双曲线上,它们之差是 ${2 * M.HYP.a}。对椭圆和双曲线,焦点都与中心相距 <i>c</i>,椭圆有 ${tex.inline(String.raw`c^2 = a^2 - b^2`)},双曲线有 ${tex.inline(String.raw`c^2 = a^2 + b^2`)}。</p>
      <p>双曲线的两支在远离中心处趋近直线 ${tex.inline(String.raw`y - k = \pm\frac{b}{a}(x - h)`)}。不是标准形式的方程,可以用<b>配方</b>化成标准形式:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + 4y^2 - 2x - 8y + 1 = 0 \\ \Leftrightarrow\; (x - 1)^2 + 4(y - 1)^2 = 4 \\ \Leftrightarrow\; \frac{(x - 1)^2}{4} + (y - 1)^2 = 1 \end{gathered}`)}</div>
      <p>这是一个中心在 (1, 1) 的椭圆。两个变量的平方项符号相同,得到椭圆;符号相反,得到双曲线;只有一个变量有平方项,得到抛物线。</p>
`,
    cam: cam('conic', 22.5, { az: -6, dy: -0.1 }), lit: 'kEll', look: {}, scene: 'conic',
    fig: "三种圆锥曲线,以及定义它们的距离",
  },
  {
    kicker: '4.7', title: "隐函数的参数化", sub: "为没有参数的曲线引入参数",
    body: `
      <p class="lede">由方程给出的曲线,往往也可以用参数函数来描出,这样就增加了方向和起点。窍门是方程本身已经包含的一个恒等式。</p>
      <p>对于椭圆 ${tex.inline(String.raw`\frac{x^2}{9} + \frac{y^2}{4} = 1`)},令 ${tex.inline(String.raw`\frac{x}{3} = \cos t`)} 和 ${tex.inline(String.raw`\frac{y}{2} = \sin t`)};这时方程变成 ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)},对每个 <i>t</i> 都成立:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.ELL.a}\cos t \\ y(t) = ${M.ELL.b}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>图中用两个圆构造每个点:角为 <i>t</i> 的射线与半径为 ${M.ELL.a} 的圆相交,得到 <i>x</i>,与半径为 ${M.ELL.b} 的圆相交,得到 <i>y</i>。点从 (${M.ELL.a}, 0) 出发,沿逆时针方向运动。</p>
      ${rows(['curve', 'parametrization'], [
        ["<i>y</i> = <i>f</i>(<i>x</i>)", tex.inline(String.raw`x = t,\ y = f(t)`)],
        ["<i>x</i> = <i>g</i>(<i>y</i>)", tex.inline(String.raw`x = g(t),\ y = t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\cos t,\ y = k + b\sin t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\sec t,\ y = k + b\tan t`)]])}
      <p>双曲线用的是 ${tex.inline(String.raw`\sec^2 t - \tan^2 t = 1`)}。参数化从来不是唯一的:${tex.inline(String.raw`-4 \le t \le 4`)} 时的 ${tex.inline(String.raw`x = \tfrac{t^2}{4} - 1,\ y = t`)} 描出的曲线与 4.1 中的 ${tex.inline(String.raw`x = t^2 - 1,\ y = 2t`)} 相同,只是上升的速度慢一半。连 4.5 中倾斜的椭圆也有参数化,${tex.inline(String.raw`x = \sqrt{3}\cos t - \sin t,\ y = \sqrt{3}\cos t + \sin t`)}:代入得到 ${tex.inline(String.raw`3\cos^2 t + 3\sin^2 t = 3`)}。</p>
`,
    cam: cam('eparam', 15, { az: -8 }), lit: 'ePoint', look: {}, scene: 'eparam',
    fig: "椭圆,由两个圆构造",
  },
  {
    kicker: '4.8', title: "矢量", sub: "一个长度和一个方向",
    body: `
      <p class="lede"><b>向量</b>只有大小和方向,别无其他:它画在哪里无关紧要。在平面内,它由分量来表示,${tex.inline(String.raw`\mathbf{v} = \langle a, b \rangle = a\mathbf{i} + b\mathbf{j}`)},即横向的变化和纵向的变化。</p>
      <p>从 <i>P</i>(${g(M.P_FROM[0])}, ${g(M.P_FROM[1])}) 到 <i>Q</i>(${g(M.P_TO[0])}, ${g(M.P_TO[1])}) 的向量是 ${vec(PQ)},即终点减起点。它的<b>模</b>是 ${tex.inline(String.raw`\sqrt{${PQ[0]}^2 + (${PQ[1]})^2} = ${M.len(PQ)}`)},除以它得到同方向的<b>单位向量</b> ${vec(M.scale(1 / M.len(PQ), PQ))}。大小为 <i>r</i>、方向角为 θ 的向量是 ${tex.inline(String.raw`\langle r\cos\theta, r\sin\theta \rangle`)}。</p>
      <p>设 <b>u</b> = ${vec(M.VU)},<b>v</b> = ${vec(M.VV)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{u} + \mathbf{v} = \langle ${UV[0]}, ${UV[1]} \rangle \\ \mathbf{u} - \mathbf{v} = \langle ${UMV[0]}, ${n(UMV[1])} \rangle \\ ${M.VK}\mathbf{u} = \langle ${M.VK * M.VU[0]}, ${M.VK * M.VU[1]} \rangle \qquad |\mathbf{u} + \mathbf{v}| = ${M.len(UV)} \end{gathered}`)}</div>
      <p>相加就是让它们<b>首尾相接</b>:把 <b>v</b> 平移到从 <b>u</b> 的终点开始,和就是从前者的起点到后者的终点。乘以 <i>k</i> 使长度变为 |<i>k</i>| 倍,若 <i>k</i> &lt; 0 则方向反转。</p>
      <p><b>点积</b>把对应的分量相乘再相加:${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = ${M.VU[0]}(${M.VV[0]}) + ${M.VU[1]}(${M.VV[1]}) = ${M.VDOT}`)}。它给出两个向量的夹角:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\theta = \frac{\mathbf{u} \cdot \mathbf{v}}{|\mathbf{u}|\,|\mathbf{v}|} = \frac{${M.VDOT}}{\sqrt{10}\,\sqrt{5}} = \frac{1}{\sqrt{2}} \\ \theta = ${Math.round(M.VANG)}^\circ \end{gathered}`)}</div>
      <p>点积为 0 表示两个向量垂直:⟨1, −3⟩ · <b>u</b> = 3 − 3 = 0。</p>
`,
    cam: cam('vec', 14.5, { az: 8 }), lit: 'aSum', look: {}, scene: 'vec',
    fig: "u + v,首尾相接",
  },
  {
    kicker: '4.9', title: "向量值函数", sub: "一个移动的位置向量",
    body: `
      <p class="lede"><b>向量值函数</b> ${tex.inline(String.raw`\mathbf{p}(t) = \langle x(t), y(t) \rangle`)} 是写成向量形式的参数函数:从原点指向时刻 <i>t</i> 的质点的箭头。</p>
      <p>这里 ${tex.inline(String.raw`${M.VT0} \le t \le ${M.VT1}`)} 时 ${tex.inline(String.raw`\mathbf{p}(t) = \langle 2t,\ 4t - t^2 \rangle`)}。它的 <i>x</i> 分量始终递增,所以质点总是向右运动;它的 <i>y</i> 分量在 <i>t</i> = 2 时升到 ${g(M.vy(2))},然后下降。在 <i>t</i> = 2 时,质点离原点 ${tex.inline(String.raw`|\mathbf{p}(2)| = \sqrt{4^2 + 4^2} = 4\sqrt{2}`)}。</p>
      <p>两个时刻之间位置的变化也是一个向量,即<b>位移</b>:${tex.inline(String.raw`\mathbf{p}(b) - \mathbf{p}(a)`)}。从 <i>t</i> = ${M.V_A} 到 <i>t</i> = ${M.V_B}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{p}(${M.V_B}) - \mathbf{p}(${M.V_A}) = \langle ${PB[0]}, ${PB[1]} \rangle - \langle ${PA[0]}, ${PA[1]} \rangle \\ = \langle ${DP[0]}, ${DP[1]} \rangle \end{gathered}`)}</div>
      <p>除以所用的 ${M.V_B - M.V_A} 秒,就是 <b>p</b> 的<b>平均变化率</b>,每秒 ${vec(AVV)}:平均每秒向右 ${g(AVV[0])} 个单位,高度没有净变化,尽管质点在这期间升起又落下。</p>
      <p>图中的红色箭头是接下来一秒内的位移 ${tex.inline(String.raw`\mathbf{p}(t + 1) - \mathbf{p}(t)`)}。它的 <i>x</i> 分量始终是 2;它的 <i>y</i> 分量 ${tex.inline(String.raw`3 - 2t`)} 在路径到顶后缩小并变成负数。</p>
`,
    cam: cam('vfun', 14.5, { az: -8 }), lit: 'fDisp', look: {}, scene: 'vfun',
    fig: "p(t),以及它在一秒内的变化",
  },
  {
    kicker: '4.10', title: "矩阵", sub: "行乘以列",
    body: `
      <p class="lede"><b>矩阵</b>是数的矩形阵列;<i>m</i> × <i>n</i> 矩阵有 <i>m</i> 行 <i>n</i> 列。当第一个矩阵的列数等于第二个矩阵的行数时,两个矩阵可以相乘:(<i>m</i> × <i>n</i>)(<i>n</i> × <i>p</i>) 是 <i>m</i> × <i>p</i>。</p>
      <p>乘积的每个元素都是一个点积:第一个矩阵的第 <i>i</i> 行与第二个矩阵的第 <i>j</i> 列。设</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A = ${mt(M.MA)}, \quad B = ${mt(M.MB)} \\ AB = ${mt(M.MAB)}, \quad BA = ${mt(M.MBA)} \end{gathered}`)}</div>
      <p><i>AB</i> 的左上元素是 ${tex.inline(String.raw`${M.MA[0][0]}(${M.MB[0][0]}) + ${M.MA[0][1]}(${M.MB[1][0]}) = ${M.MAB[0][0]}`)}。顺序很重要:<i>AB</i> ≠ <i>BA</i>。</p>
      <p>2 × 2 矩阵的<b>行列式</b>是一个数:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc \\ \det A = ${M.MA[0][0]}(${M.MA[1][1]}) - ${M.MA[0][1]}(${M.MA[1][0]}) = ${DA} \end{gathered}`)}</div>
      <p>它的绝对值是它的两列所张成的<b>平行四边形的面积</b>,这里两列是 ⟨${M.MA[0][0]}, ${M.MA[1][0]}⟩ 和 ⟨${M.MA[0][1]}, ${M.MA[1][1]}⟩:${DA} 平方单位,图下方的网格方块证实了这一点。让第二列沿第一列滑动,会改变形状,但不改变底和高,所以面积仍是 ${DA},ad − bc 也一样。行列式是相乘的:${tex.inline(String.raw`\det(AB) = \det A \cdot \det B = ${DA}(${M.det(M.MB)}) = ${M.det(M.MAB)}`)}。</p>
`,
    cam: cam('mat', 14.5, { az: 8 }), lit: 'dArea', look: {}, scene: 'mat',
    fig: "行列式即面积",
  },
  {
    kicker: '4.11', title: "矩阵的逆与行列式", sub: "撤销一个矩阵,如果能撤销的话",
    body: `
      <p class="lede"><b>单位矩阵</b> ${tex.inline(String.raw`I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}`)} 不改变与它相乘的任何东西。<i>A</i> 的<b>逆矩阵</b>是满足 ${tex.inline(String.raw`AA^{-1} = A^{-1}A = I`)} 的矩阵 ${tex.inline(String.raw`A^{-1}`)}。对 2 × 2 矩阵,交换对角线上的两个元素,把另外两个元素变号,再除以行列式:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \\ ${mt(M.MA)}^{-1} = \frac{1}{${DA}}${mt(ADJ)} \\ = ${mt(M.MAI)} \end{gathered}`)}</div>
      <p>逆矩阵恰在 <b>det <i>A</i> ≠ 0</b> 时存在。图中 <i>A</i> 把单位正方形变成面积为 ${DA} 的平行四边形,${tex.inline(String.raw`A^{-1}`)} 把它送回原处,面积缩小同样的倍数:${tex.inline(String.raw`\det(A^{-1}) = 1/${DA}`)}。矩阵 ${tex.inline(mt(M.MS))} 的行列式是 ${M.det(M.MS)}:它的两列指向同一方向,把正方形压扁成一条线,而没有任何矩阵能把它还原。</p>
      <p>逆矩阵可以解方程组。${tex.inline(String.raw`3x + y = ${M.SYS_B[0]}`)} 和 ${tex.inline(String.raw`x + 2y = ${M.SYS_B[1]}`)} 就是 <i>A</i>⟨<i>x</i>, <i>y</i>⟩ = ⟨${M.SYS_B[0]}, ${M.SYS_B[1]}⟩,所以</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \begin{bmatrix} x \\ y \end{bmatrix} = A^{-1}${cv(M.SYS_B)} \\ = \frac{1}{${DA}}\begin{bmatrix} ${ADJ[0][0]}(${M.SYS_B[0]}) ${ADJ[0][1] < 0 ? '-' : '+'} ${Math.abs(ADJ[0][1])}(${M.SYS_B[1]}) \\ ${n(ADJ[1][0])}(${M.SYS_B[0]}) + ${ADJ[1][1]}(${M.SYS_B[1]}) \end{bmatrix} = ${cv(M.SYS_X)} \end{gathered}`)}</div>
      <p>检验:3(${g(M.SYS_X[0])}) + ${g(M.SYS_X[1])} = ${M.SYS_B[0]},${g(M.SYS_X[0])} + 2(${g(M.SYS_X[1])}) = ${M.SYS_B[1]}。当 det = 0 时,方程组无解或有无穷多个解,绝不会恰好有一个解。</p>
`,
    cam: cam('inv', 21, { dx: 0.5, az: -6 }), lit: 'nSquare', look: {}, scene: 'inv',
    fig: "先 A,再 A⁻¹;以及一个没有逆的矩阵",
  },
  {
    kicker: '4.12', title: "线性变换与矩阵", sub: "两列就是 i 和 j 去的地方",
    body: `
      <p class="lede">平面的<b>线性变换</b>把每个向量 ⟨<i>x</i>, <i>y</i>⟩ 送到 ⟨<i>ax</i> + <i>by</i>, <i>cx</i> + <i>dy</i>⟩。这就是乘以矩阵 ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)},它由对两个向量的作用决定:第一列是 ${tex.inline(String.raw`\mathbf{i} = \langle 1, 0 \rangle`)} 去的地方,第二列是 ${tex.inline(String.raw`\mathbf{j} = \langle 0, 1 \rangle`)} 去的地方。</p>
      <p>线性变换使原点不动,直线仍是直线,平行线仍然平行,并且保持和与倍数:${tex.inline(String.raw`L(\mathbf{u} + \mathbf{v}) = L(\mathbf{u}) + L(\mathbf{v})`)},${tex.inline(String.raw`L(k\mathbf{u}) = kL(\mathbf{u})`)}。</p>
      <p>把平面沿逆时针方向旋转 θ,<b>i</b> 变成 ⟨cos θ, sin θ⟩,<b>j</b> 变成 ⟨−sin θ, cos θ⟩,所以</p>
      <div class="eq">${tex(String.raw`\begin{gathered} R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \\ R_{${M.ROT}^\circ}${cv(M.LP)} = ${mt(M.R90)}${cv(M.LP)} = ${cv(M.app(M.R90, M.LP))} \end{gathered}`)}</div>
      ${rows(['transformation', 'matrix', 'det'], [
        [`旋转 ${M.ROT}°`, tex.inline(mt(M.R90)), String(M.det(M.R90))],
        ["关于 <i>x</i> 轴反射", tex.inline(mt(M.REFL_X)), g(M.det(M.REFL_X))],
        [`放缩 ${M.DIL} 倍`, tex.inline(mt([[M.DIL, 0], [0, M.DIL]])), String(M.DIL ** 2)],
        ["水平拉伸为 2 倍", tex.inline(mt([[2, 0], [0, 1]])), '2']])}
      <p>行列式是变换把每块面积放缩的倍数。旋转和反射保持面积不变(|det| = 1);放缩 ${M.DIL} 倍的伸缩把面积乘以 ${M.DIL ** 2}。行列式为负,说明平面被翻了过来:<b>i</b> 和 <b>j</b> 绕原点的先后顺序交换了。</p>
`,
    cam: cam('lin', 14.5, { az: -8 }), lit: 'lCols', look: {}, scene: 'lin',
    fig: "一个旋转,由它的两列表示",
  },
  {
    kicker: '4.13', title: "矩阵即函数", sub: "复合就是相乘",
    body: `
      <p class="lede">矩阵是一个函数:输入向量,输出向量。一个变换接着一个变换,就是<b>复合</b>,它的矩阵是乘积,先作用的那个写在<b>右边</b>。</p>
      <p>设 <i>A</i> 把平面旋转 90°,<i>B</i> 把它沿水平方向拉伸为 2 倍。先作用 <i>A</i>,再作用 <i>B</i>,就是 ${tex.inline(String.raw`B(A\mathbf{x}) = (BA)\mathbf{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} BA = ${mt(M.CB)}${mt(M.CA)} = ${mt(M.CBA)} \\ AB = ${mt(M.CAB)} \end{gathered}`)}</div>
      <p>跟着 ⟨${M.CP[0]}, ${M.CP[1]}⟩ 看:<i>A</i> 把它转成 ${vec(M.app(M.CA, M.CP))},然后 <i>B</i> 把它拉伸成 ${vec(M.app(M.CBA, M.CP))},与 ${tex.inline(String.raw`BA${cv(M.CP)}`)} 相同。换一个顺序,<i>AB</i> 把它送到 ${vec(M.app(M.CAB, M.CP))}:先拉伸后旋转是另一个函数。</p>
      <p><b>逆</b>矩阵就是反函数:它撤销这个变换,且仅当 det ≠ 0 时存在。复合要按相反的顺序撤销,${tex.inline(String.raw`(BA)^{-1} = A^{-1}B^{-1} = ${mt(M.CBAI)}`)}:先撤销拉伸,再撤销旋转。把同一个变换作用 <i>n</i> 次,就是幂 ${tex.inline(String.raw`A^n`)};四个四分之一圈合成一整圈,所以 ${tex.inline(String.raw`A^4 = I`)}。</p>
      <p>矩阵也可以作用于不是位置的东西。向量可以保存几个状态中各自的数量,矩阵可以一步接一步地在状态之间转移它们。这就是下一页的内容。</p>
`,
    cam: cam('comp', 14.5, { az: 8 }), lit: 'cmSquare', look: {}, scene: 'comp',
    fig: "先旋转,再拉伸:BA",
  },
  {
    kicker: '4.14', title: "矩阵建模的情境", sub: "转移矩阵,一步一步",
    body: `
      <p class="lede"><b>转移矩阵</b>在各状态之间转移数量。每一列说明一个状态的内容在一步中去了哪里,所以每一列之和为 1。把<b>状态向量</b>乘以矩阵,就得到下一个状态。</p>
      <p>某共享单车有两个站点(假设数据)。每晚 <i>A</i> 站有 ${g(M.TM[0][0] * 100)}% 的车留下,${g(M.TM[1][0] * 100)}% 被骑到 <i>B</i> 站;<i>B</i> 站有 ${g(M.TM[1][1] * 100)}% 留下,${g(M.TM[0][1] * 100)}% 去了 <i>A</i> 站。两站各有 ${M.S0[0]} 辆车:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} T = ${mt(M.TM)} \\ T${cv(M.S0)} = ${cv(S1)} \\ T^2${cv(M.S0)} = ${cv(S2)} \end{gathered}`)}</div>
      <p>第三晚给出 ${vec(S3)}。经过 <i>n</i> 晚,状态是 ${tex.inline(String.raw`T^n\mathbf{s}_0`)}。总数保持 ${M.TOTAL},因为每一列之和都是 1。要回到前一晚,就乘以逆矩阵:${tex.inline(String.raw`T^{-1} = ${mt(M.TMI)}`)},以及 ${tex.inline(String.raw`T^{-1}${cv(S1)} = ${cv(M.S0)}`)}。</p>
      <p>图中的柱子趋向一个<b>稳态</b>,即被 <i>T</i> 作用后保持不变的状态:${tex.inline(String.raw`T\mathbf{s} = \mathbf{s}`)}。对它来说,每晚离开 <i>A</i> 的车必须等于到达那里的车:${tex.inline(String.raw`0.2a = 0.3b`)},且 ${tex.inline(String.raw`a + b = ${M.TOTAL}`)},所以 ${vec(M.STEADY)}。这里与它的差距每晚减半:${M.STEADY[0]} − <i>a</i> 依次是 ${[M.S0, S1, S2, S3].map(s => g(M.STEADY[0] - s[0])).join(', ')}。</p>
`,
    cam: cam('markov', 14.5, { az: -8 }), lit: 'mkA', look: {}, scene: 'markov',
    fig: "两个站点的车辆,一夜接一夜",
  },
];

// ---------- the breakdowns: one per assembly ----------
const P = (scene, s) => M.phase(scene, s);
const at = (fx, fy, t) => `(${g(fx(t), 2)}, ${g(fy(t), 2)})`;
const mtxt = A => `[[${g(A[0][0], 2)}, ${g(A[0][1], 2)}], [${g(A[1][0], 2)}, ${g(A[1][1], 2)}]]`;
const tOpen = s => 2 * Math.PI * P('open', s), tParam = s => M.PT0 + (M.PT1 - M.PT0) * M.head(P('param', s)), tMotion = s => 4 * M.head(P('motion', s));
const tRates = s => M.slide3(P('rates', s)), tCirc = s => 2 * Math.PI * P('circ', s), tEll = s => 2 * Math.PI * P('eparam', s);
export const PLATES = {
  // opener
  oPath: { text: "0 ≤ t ≤ 2π 时的每个点 (3 sin t, 2 sin 2t)。它两次经过原点,在 t = 0 和 t = π 时,每次的前进方向不同;圆锥表示运动方向。", facts: () => [["x 的范围", `−${M.OPEN.a} 到 ${M.OPEN.a}`], ["y 的范围", `−${M.OPEN.b} 到 ${M.OPEN.b}`]] },
  oPoint: { text: "t 时刻的点。每绕一圈,它的 x 来回一次,而 y 来回两次,这就把路径折成了一个“8”字。", facts: s => [['t', g(tOpen(s), 2)], ["(x, y)", at(M.ox, M.oy, tOpen(s))]] },
  oDir: { text: `点前进的方向:它在接下来 ${M.OPEN.dt} s 内的位置变化,除以 ${M.OPEN.dt}。更短的区间给出几乎相同的箭头。`, facts: s => { const [a, b] = M.odir(tOpen(s)); return [['Δx/Δt', g(a, 2)], ['Δy/Δt', g(b, 2)]]; } },
  // 4.1
  pPath: { text: "−2 ≤ t ≤ 2 时的曲线 x = t² − 1, y = 2t。消去 t 得 x = y²/4 − 1,是开口向右的抛物线。", facts: () => [['start', at(M.px, M.py, M.PT0)], ['end', at(M.px, M.py, M.PT1)]] },
  pTable: { text: "表中的五行,t = −2 到 2。按 t 的顺序连起来,就勾画出曲线及其方向。", facts: () => M.P_T.map(t => [`t = ${g(t)}`, at(M.px, M.py, t)]) },
  pPoint: { text: "t 增大时的点 (x(t), y(t))。它一直向上运动,因为 y = 2t 递增;它向左运动到 t = 0,之后向右。", facts: s => [['t', g(tParam(s), 2)], ["(x, y)", at(M.px, M.py, tParam(s))]] },
  // 4.2
  mPath: { text: "质点在 0 ≤ t ≤ 4 上的路径,以及它在每个整数秒的位置。", facts: () => M.M_T.map(t => [`t = ${t}`, at(M.mx, M.my, t)]) },
  mPoint: { text: "质点。分别从 x(t) 读它的左右运动,从 y(t) 读它的上下运动。", facts: s => { const t = tMotion(s); return [['t', g(t, 2)], ["(x, y)", at(M.mx, M.my, t)], ['moving', `${M.goesX(t)}, ${M.goesY(t)}`]]; } },
  mX: { text: "x(t) = t² − 4t + 5 对 t 的图像。到 t = 2 前递减,之后递增:质点先向左,再向右。最小值 x = 1 是最左点。", facts: s => [['x(t)', g(M.mx(tMotion(s)), 2)]] },
  mY: { text: "y(t) = t³ − 6t² + 9t 对 t 的图像。到 t = 1 前递增,到 t = 3 前递减,然后又递增:上、下、上。", facts: s => [['y(t)', g(M.my(tMotion(s)), 2)]] },
  // 4.3
  rPath: { text: "4.2 中的质点,x = t² − 4t + 5, y = t³ − 6t² + 9t。", facts: () => [['p(2)', at(M.mx, M.my, 2)], ['p(4)', at(M.mx, M.my, 4)]] },
  rWorked: { text: `从 t = ${M.R_A} 到 t = ${M.R_B} 的弦。Δx/Δt = ${g(DXR)},Δy/Δt = ${g(DYR)},所以它的斜率是 ${g(DYR / DXR)}。`, facts: () => [['Δx/Δt', g(DXR)], ['Δy/Δt', g(DYR)], ['Δy/Δx', g(DYR / DXR)]] },
  rChord: { text: "从 p(t) 到 p(t + 1) 的弦。它的斜率是 y 关于 x 在这一秒内的平均变化率:(Δy/Δt)/(Δx/Δt)。", facts: s => { const a = tRates(s), b = a + 1, dx = M.mx(b) - M.mx(a), dy = M.my(b) - M.my(a); return [['interval', `[${g(a, 2)}, ${g(b, 2)}]`], ['Δy/Δx', Math.abs(dx) < 1e-6 ? "不存在(竖直)" : g(dy / dx, 2)]]; } },
  rLegs: { text: "这一秒内横向的变化 Δx 和纵向的变化 Δy。在一秒内,它们也是平均变化率 Δx/Δt 和 Δy/Δt。", facts: s => { const a = tRates(s); return [["Δx", g(M.mx(a + 1) - M.mx(a), 2)], ["Δy", g(M.my(a + 1) - M.my(a), 2)]]; } },
  // 4.4
  cCircle: { text: `以 (${M.CIRC.h}, ${M.CIRC.k}) 为圆心、半径为 ${M.CIRC.r} 的圆:(x − ${M.CIRC.h})² + (y − ${M.CIRC.k})² = ${M.CIRC.r ** 2}。圆锥表示逆时针方向。`, facts: () => [['centre', `(${M.CIRC.h}, ${M.CIRC.k})`], ['radius', `${M.CIRC.r}`]] },
  cTurn: { text: "点 (h + r cos t, k + r sin t) 和它的半径。角 t 从向右的方向起沿逆时针方向度量。", facts: s => [['t', g(tCirc(s), 2)], ["(x, y)", at(M.cx, M.cy, tCirc(s))]] },
  cSeg: { text: `从 A 到 B 的线段:0 ≤ t ≤ 1 时 x = −3 + 8t, y = −2 + 4t。它的斜率是 ${SEGD[1]}/${SEGD[0]}。`, facts: () => [['A', `(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])})`], ['B', `(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])})`]] },
  cMove: { text: "点 A + t(B − A),以均匀的速度从 A(t = 0)移动到 B(t = 1)。", facts: s => { const t = M.smooth(0.04, 0.92, P('circ', s)); return [['t', g(t, 2)], ["(x, y)", at(M.sx, M.sy, t)]]; } },
  // 4.5
  iCurve: { text: "所有满足 x² − xy + y² = 3 的点:一个椭圆,倾斜 45°,关于 y = x 对称。", facts: () => [["x 从", `−${M.IMP_X} 到 ${M.IMP_X}`], ['rightmost', `(${M.IMP_X}, ${g(M.yUp(M.IMP_X))})`]] },
  iPts: { text: "六个坐标为整数的点。每个点都恰好满足方程。", facts: () => M.IMP_PTS.map(([x, y]) => [`(${g(x)}, ${g(y)})`, `${g(M.imp(x, y))}`]) },
  iLine: { text: "直线 x = a 在 y = (a ± √(12 − 3a²))/2 处与曲线相交:一个 x 对应两个 y 值,上面的(红色)和下面的(蓝色)。", facts: s => { const a = M.impA(P('impl', s)); return [['a', g(a, 2)], ["上面的 y", g(M.yUp(a), 2)], ["下面的 y", g(M.yDn(a), 2)]]; } },
  // 4.6
  kPara: { text: "y = x²/4,即 x² = 4y。每个点 P 到焦点 (0, 1) 和到准线 y = −1 的距离相等。", facts: s => { const x = 3 * Math.sin(2 * Math.PI * P('conic', s)), y = M.para(x); return [["到焦点", g(M.dist([x, y], [0, M.PARA.p]), 2)], ["到准线", g(y + M.PARA.p, 2)]]; } },
  kEll: { text: `x²/9 + y²/4 = 1。从任意点 P 到焦点 (±√5, 0) 的距离之和是 ${2 * M.ELL.a},即长轴的长度。`, facts: s => { const t = 2 * Math.PI * P('conic', s), p = [M.ex(t), M.ey(t)], a = M.dist(p, [-M.ELL_C, 0]), b = M.dist(p, [M.ELL_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ + d₂", g(a + b, 2)]]; } },
  kHyp: { text: `x²/4 − y² = 1,两支位于渐近线 y = ±x/2 之间。从任意点 P 到焦点 (±√5, 0) 的距离之差是 ${2 * M.HYP.a}。`, facts: s => { const y = 1.8 * Math.sin(2 * Math.PI * P('conic', s)), p = [M.hypX(y), y], a = M.dist(p, [-M.HYP_C, 0]), b = M.dist(p, [M.HYP_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ − d₂", g(a - b, 2)]]; } },
  // 4.7
  eCurve: { text: "椭圆 x²/9 + y²/4 = 1,由 x = 3 cos t, y = 2 sin t 从 (3, 0) 出发沿逆时针方向描出。", facts: () => M.E_T.map((t, i) => [["t = 0", "t = π/2", "t = π", "t = 3π/2"][i], at(M.ex, M.ey, t)]) },
  eCircles: { text: "半径为 3 和 2 的圆,以及角为 t 的射线。大圆给出点的 x,小圆给出点的 y。", facts: s => [['t', g(tEll(s), 2)]] },
  ePoint: { text: "点 (3 cos t, 2 sin t):在射线与大圆交点的正下方或正上方,并与射线和小圆的交点等高。", facts: s => [['t', g(tEll(s), 2)], ["(x, y)", at(M.ex, M.ey, tEll(s))]] },
  // 4.8
  aU: { text: "u = ⟨3, 1⟩:横向 3,纵向 1。它的方向角约为 18.4°。", facts: () => [['|u|', `√10 ≈ ${M.len(M.VU).toFixed(3)}`]] },
  aV: { text: "v = ⟨1, 2⟩。移动它不会改变它:无论画在哪里,长度和方向都相同。", facts: () => [['|v|', `√5 ≈ ${M.len(M.VV).toFixed(3)}`]] },
  aSum: { text: "u + v = ⟨3 + 1, 1 + 2⟩ = ⟨4, 3⟩,当 v 从 u 的终点开始时,从 u 的起点到 v 的尖端。", facts: () => [["u + v", vec(UV)], ["|u + v|", `${M.len(UV)}`]] },
  aAngle: { text: "u 和 v 之间的夹角,由点积得出:cos θ = 5/(√10 · √5) = 1/√2。", facts: () => [["u · v", `${M.VDOT}`], ['θ', `${Math.round(M.VANG)}°`]] },
  // 4.9
  fPath: { text: "质点的路径 p(t) = ⟨2t, 4t − t²⟩,以及它在每个整数秒的位置。", facts: () => [0, 1, 2, 3, 4].map(t => [`p(${t})`, vec(M.vp(t))]) },
  fPos: { text: "位置向量 p(t):它的分量就是质点的坐标。", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t)', vec(M.vp(t).map(v => +v.toFixed(2)))], ['|p(t)|', g(M.len(M.vp(t)), 2)]]; } },
  fDisp: { text: "接下来一秒内的位移 p(t + 1) − p(t) = ⟨2, 3 − 2t⟩:始终向右 2;3 − 2t > 0 时向上,之后向下。", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t + 1) − p(t)', `⟨2, ${g(3 - 2 * t, 2)}⟩`]]; } },
  // 4.10
  dArea: { text: `以矩阵的两列为边的平行四边形。它的面积是 |ad − bc|:在每一时刻都是 ${DA},因为让一条边沿另一条边滑动,底和高都不变。`, facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [['matrix', mtxt(A)], ["ad − bc", g(M.det(A), 2)]]; } },
  dCols: { text: "矩阵的两列,画成从原点出发的向量。红色的保持 ⟨3, 1⟩;蓝色的沿它滑动。", facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [["第 1 列", vec([A[0][0], A[1][0]])], ["第 2 列", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  // 4.11
  nSquare: { text: `单位正方形和它里面的纸,从 I 变到 A,再变回来。A 把每块面积乘以 ${DA};A⁻¹ 把它除以 ${DA}。`, facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [['matrix', mtxt(A)], ['area', g(M.det(A), 2)]]; } },
  nCols: { text: "i 和 j 落在哪里:正在作用的矩阵的两列。", facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  nSing: { text: "矩阵 [[2, 1], [4, 2]]:它的两列 ⟨2, 4⟩ 和 ⟨1, 2⟩ 在同一条直线上,所以正方形被压扁成面积为 0 的线段。许多点落到同一个点上,因此没有什么能把它们送回去。", facts: () => [['det', `${M.det(M.MS)}`], ['inverse', 'none']] },
  // 4.12
  lSquare: { text: "单位正方形和它周围的网格,随平面一起旋转。长度、角度和面积都保持不变。", facts: s => [['θ', `${g(M.rotDeg(P('lin', s)), 1)}°`], ['det', '1']] },
  lCols: { text: "i 和 j 的像。它们是矩阵的两列:⟨cos θ, sin θ⟩ 和 ⟨−sin θ, cos θ⟩。", facts: s => { const A = M.rot(M.rotDeg(P('lin', s))); return [['L(i)', `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ['L(j)', `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  lPoint: { text: `⟨3, 1⟩ = 3i + j,所以它的像是 3L(i) + L(j)。在 ${M.ROT}° 时,就是 3⟨0, 1⟩ + ⟨−1, 0⟩ = ⟨−1, 3⟩。`, facts: s => { const p = M.app(M.rot(M.rotDeg(P('lin', s))), M.LP); return [['image', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.13
  cmSquare: { text: "单位正方形先经过 A(转四分之一圈),再经过 B(每个 x 加倍)。结果就是单个矩阵 BA 作用下的正方形。", facts: s => { const u = P('comp', s); return [['stage', M.compStage(u)], ['matrix', mtxt(M.compM(u))]]; } },
  cmCols: { text: "i 和 j 的像:到目前为止矩阵的两列。在 BA 下它们是 ⟨0, 1⟩ 和 ⟨−2, 0⟩。", facts: s => { const A = M.compM(P('comp', s)); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  cmPoint: { text: "⟨1, 2⟩ 被 A 转成 ⟨−2, 1⟩,再被 B 拉伸成 ⟨−4, 1⟩。换个顺序,用 AB,它会落在 ⟨−2, 2⟩。", facts: s => { const p = M.app(M.compM(P('comp', s)), M.CP); return [['now', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.14
  mkA: { text: `每天早晨 A 站的车。A 站的车中,${g(M.TM[0][0] * 100)}% 留下;B 站的车中,${g(M.TM[0][1] * 100)}% 到达。`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["在 A 店", g(M.stateN(d)[0], 2)]]; } },
  mkB: { text: `每天早晨 B 站的车。B 站的车中,${g(M.TM[1][1] * 100)}% 留下;A 站的车中,${g(M.TM[1][0] * 100)}% 到达。`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["在 B 店", g(M.stateN(d)[1], 2)]]; } },
  mkSteady: { text: `稳态 ⟨${M.STEADY[0]}, ${M.STEADY[1]}⟩:${M.STEADY[0]} 的 ${g(M.TM[1][0] * 100)}% 离开 A 站,${M.STEADY[1]} 的 ${g(M.TM[0][1] * 100)}% 到达,双向各 ${g(M.TM[1][0] * M.STEADY[0])}。`, facts: () => [["T s", vec(M.app(M.TM, M.STEADY))]] },
};
