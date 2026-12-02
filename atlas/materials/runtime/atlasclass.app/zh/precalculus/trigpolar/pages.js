// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const p = M.piStr;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { PI } = M, W = M.WHEEL, R2 = M.RAD.R, X2 = M.RAD.EX;

export const PAGES = [
  {
    kicker: "第 3 章", title: "三角函数与极坐标函数", sub: "一圈又一圈",
    body: `
      <p class="lede">一个点绕着圆转动。它的高度升高、降低,再升高,永远这样重复。描述这个高度和宽度的函数就是<b>正弦</b>和<b>余弦</b>,本章的一切都由它们生长出来。</p>
      <p>图中让一个点绕<b>单位圆</b>(半径为 1)转动。它的高度被送到右边,画出 ${tex.inline(String.raw`y = \sin\theta`)} 对角 θ 的图像:转四分之一圈时升到 1,转半圈时回到 0,然后降到 −1,转整整一圈 θ = 2π 后回到起点。</p>
      <p>本章先由圆建立三角函数(3.1–3.4),再把它们塑造成可以为潮汐、车轮和四季建模的<b>正弦型函数</b>(3.5–3.7),接着加入正切、反函数和倒数函数(3.8–3.11),以及把它们联系起来的恒等式(3.12)。最后讲<b>极坐标</b>,即用距离和角来表示一个点,以及它们画出的曲线(3.13–3.15)。</p>
      <p>这是 AP Precalculus 的第 3 单元,约占考试的 30–35%。</p>
`,
    cam: cam('open', 21, { az: -8, el: 5 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "单位圆与正弦曲线",
  },
  {
    kicker: '3.1', title: "周期现象", sub: "同样的规律,一遍又一遍",
    body: `
      <p class="lede">如果函数的输出按固定间隔重复,它就是<b>周期</b>函数:存在正数 <i>k</i>,使得对每个 <i>x</i> 都有 <i>f</i>(<i>x</i> + <i>k</i>) = <i>f</i>(<i>x</i>)。这样的最小 <i>k</i> 就是<b>周期</b>。</p>
      <p>潮汐、日照时长、心跳和转动的车轮都是周期性的。图像的一个周期,即一个<b>循环</b>,就决定了整个函数:其他每个循环都是它平移周期的整数倍后的副本。</p>
      <p>图中画的是 ${tex.inline(String.raw`g(x) = 2\sin\left(\tfrac{\pi x}{2}\right) + \sin(\pi x)`)},周期为 ${M.PER.P}。红色的一段是一个循环;两个红点相距 ${M.PER.P},总处于同一高度:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} g(x + ${M.PER.P}) = g(x) \\ g(13) = g(9) = g(5) = g(1) = ${g(M.g1(1))} \end{gathered}`)}</div>
      <p>一个循环中发生的一切,在每个循环中都会发生。<i>g</i> 在 <i>x</i> = 2/3 处取得最大值 ${g(M.G1MAX)},所以在每个整数 <i>k</i> 对应的 2/3 + 4<i>k</i> 处也取得。它递增或递减、凹向上或凹向下的区间,也以同样方式重复。平均变化率也是如此:在任意一个完整周期的区间上它都是 0,因为函数最后回到了起点。</p>
`,
    cam: cam('per', 19, { az: -8 }), lit: 'perCycle', look: {}, scene: 'per',
    fig: "一个循环,重复出现",
  },
  {
    kicker: '3.2', title: "正弦、余弦与正切", sub: "用半径来度量的角",
    body: `
      <p class="lede">处于<b>标准位置</b>的角,从正 <i>x</i> 轴出发,沿逆时针方向(负角则沿顺时针方向)转到它的<b>终边</b>。它以<b>弧度</b>计的大小,就是它截出的弧长,以半径为单位来度量。</p>
      <div class="eq">${tex(String.raw`\theta = \frac{s}{r}, \qquad 2\pi \text{ rad} = 360^\circ`)}</div>
      <p>在单位圆上,蓝色弧的长度就是 θ 本身;在半径为 ${R2} 的圆上,红色弧的长度是它的 ${R2} 倍。当 <b>θ = ${X2}</b> 弧度时,红色弧长为 ${g(M.arc(R2, X2))},且 ${X2} rad = ${X2} · 180°/π ≈ ${f(M.deg(X2), 2)}°。</p>
      <p>终边与半径为 <i>r</i> 的圆相交于点 (<i>x</i>, <i>y</i>),由于这些三角形相似,这三个比值不依赖于 <i>r</i>:</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{y}{r}, \quad \cos\theta = \frac{x}{r}, \quad \tan\theta = \frac{y}{x}`)}</div>
      <p>当 θ = ${X2}、半径为 ${R2} 时,点是 (${f(R2 * Math.cos(X2), 3)}, ${f(R2 * Math.sin(X2), 3)}),所以 sin ${X2} = ${f(R2 * Math.sin(X2), 3)}/${R2} = ${f(Math.sin(X2), 3)},cos ${X2} = ${f(Math.cos(X2), 3)}。在单位圆上,<i>r</i> = 1,点就是 (cos θ, sin θ)。正切就是终边的斜率。</p>
      <p>相差整数圈的角 θ 和 θ + 2π<i>k</i> 有同一条终边,所以它们的正弦、余弦和正切相同。</p>
`,
    cam: cam('rad', 14.5, { az: 6 }), lit: 'radArc', look: {}, scene: 'rad',
    fig: "用弧长表示的角,以半径为单位",
  },
  {
    kicker: '3.3', title: "正弦与余弦函数的值", sub: "特殊角及其符号",
    body: `
      <p class="lede">对少数几个角,精确值来自两个三角形:45°–45°–90° 三角形(边长 1、1、√2)和 30°–60°–90° 三角形(边长 1、√3、2),它们画在单位圆内,斜边为 1。</p>
      ${rows(['θ', '0', 'π/6', 'π/4', 'π/3', 'π/2'], [["sin θ", '0', '1/2', '√2/2', '√3/2', '1'], ["cos θ", '1', '√3/2', '√2/2', '1/2', '0'], ["tan θ", '0', '√3/3', '1', '√3', 'undefined']])}
      <p>其他每个特殊角都重复使用这些数。它的<b>参考角</b>是终边与 <i>x</i> 轴之间的锐角;函数值的大小取决于这个角,符号取决于该点所在象限的坐标符号。</p>
      <p><b>例。</b>θ = ${p(M.VAL_EX)} 的终边在第二象限,参考角为 ${p(M.refAngle(M.VAL_EX))}。在那里 <i>x</i> &lt; 0 且 <i>y</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{2}, \quad \sin\tfrac{5\pi}{6} = \tfrac12 \\ \tan\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{3} \end{gathered}`)}</div>
      <p>各象限的符号:第一象限三者皆正;第二象限只有正弦为正;第三象限只有正切为正;第四象限只有余弦为正。并且因为点在单位圆上,每个角都有 ${tex.inline(String.raw`\cos^2\theta + \sin^2\theta = 1`)},所以两个值都在 [−1, 1] 内。</p>
`,
    cam: cam('val', 14, { az: -6 }), lit: 'valLegs', look: {}, scene: 'val',
    fig: "单位圆上的特殊点",
  },
  {
    kicker: '3.4', title: "正弦与余弦函数的图像", sub: "把圆展开",
    body: `
      <p class="lede">随着 θ 增大,单位圆上的点一圈又一圈地转。它的 <i>y</i> 坐标对 θ 作图,就是正弦曲线;它的 <i>x</i> 坐标作图,就是余弦曲线。</p>
      <p>两个函数的输入可取任意实数,输出都在 [−1, 1] 内,周期都是 2π。它们的区别在于一个循环从哪里开始:</p>
      ${rows(["<i>x</i>", '0', 'π/2', 'π', '3π/2', '2π'], [["sin <i>x</i>", '0', '1', '0', '−1', '0'], ["cos <i>x</i>", '1', '0', '−1', '0', '1']])}
      <p>在任意 <i>x</i> 处读出图中的竖直切片:红点是 sin <i>x</i>,蓝点是 cos <i>x</i>。其中一个取最大值或最小值时,另一个为 0。</p>
      <ul class="rules">
        <li><b>正弦是奇函数</b>:sin(−<i>x</i>) = −sin <i>x</i>,图像关于原点对称。</li>
        <li><b>余弦是偶函数</b>:cos(−<i>x</i>) = cos <i>x</i>,图像关于 <i>y</i> 轴对称。</li>
        <li>点沿圆的右侧上升时,正弦在 (−π/2, π/2) 上递增,在 (π/2, 3π/2) 上递减;余弦在 (0, π) 上递减,在 (π, 2π) 上递增。</li>
      </ul>
      <p>它们都是周期函数:正弦的零点在 <i>k</i>π,最大值点在 π/2 + 2<i>k</i>π;余弦的零点在 π/2 + <i>k</i>π,最大值点在 2<i>k</i>π。</p>
`,
    cam: cam('graph', 19, { az: 6 }), lit: 'gSlice', look: {}, scene: 'graph',
    fig: "sin x 与 cos x,并排比较",
  },
  {
    kicker: '3.5', title: "正弦型函数", sub: "振幅、中线、周期",
    body: `
      <p class="lede"><b>正弦型函数</b>是正弦函数经过任意变换得到的函数。余弦就是其中之一:它是向左平移 π/2 的正弦,即 ${tex.inline(String.raw`\cos\theta = \sin\left(\theta + \tfrac{\pi}{2}\right)`)}。</p>
      <p>每个正弦型函数都在最大值和最小值之间振荡。它的特征有:</p>
      <ul class="rules">
        <li><b>中线</b>:位于两者正中间的水平线,${tex.inline(String.raw`y = \tfrac{\max + \min}{2}`)}。</li>
        <li><b>振幅</b>:从中线到最大值的距离,${tex.inline(String.raw`\tfrac{\max - \min}{2}`)}。</li>
        <li><b>周期</b>:一个循环的长度;<b>频率</b>是 1/周期,即输入每个单位内的循环数。</li>
      </ul>
      <p><b>例。</b>图中的正弦型函数最大值为 ${M.SIN5.max},最小值为 ${M.SIN5.min},每隔 ${M.SIN5.P} 重复一次。所以中线是 <i>y</i> = (${M.SIN5.max} + ${M.SIN5.min})/2 = ${M.SIN5.D},振幅是 (${M.SIN5.max} − ${M.SIN5.min})/2 = ${M.SIN5.A},频率是 1/${M.SIN5.P},并且</p>
      <div class="eq">${tex(String.raw`y = ${M.SIN5.A}\sin\left(\tfrac{2\pi}{${M.SIN5.P}}x\right) + ${M.SIN5.D} = ${M.SIN5.A}\sin\tfrac{\pi x}{3} + ${M.SIN5.D}`)}</div>
      <p>看那条红色切线。在中线上方,图像凹向下;在下方,凹向上。每次穿过中线时,它的凹凸性改变,这就是<b>拐点</b>,这里也是它最陡的地方。</p>
`,
    cam: cam('sinu', 19, { az: -6 }), lit: 'sTan', look: {}, scene: 'sinu',
    fig: "正弦型函数的中线、振幅和周期",
  },
  {
    kicker: '3.6', title: "正弦型函数的变换", sub: "四个数决定每一条波",
    body: `
      <p class="lede">每个正弦型函数都可以写成 ${tex.inline(String.raw`f(x) = a\sin\big(b(x - h)\big) + d`)}(或用余弦写成同样的形式)。每个数各司其职:</p>
      <ul class="rules">
        <li><b>|<i>a</i>|</b> 是振幅,即竖直拉伸;<i>a</i> &lt; 0 时还会把图像关于它的中线反射。</li>
        <li><b><i>b</i></b> 是水平压缩:周期变为 ${tex.inline(String.raw`\tfrac{2\pi}{|b|}`)}。</li>
        <li><b><i>h</i></b> 是相移:原本从 0 开始的一个循环,改为从 <i>x</i> = <i>h</i> 开始。</li>
        <li><b><i>d</i></b> 是竖直平移:中线是 <i>y</i> = <i>d</i>。</li>
      </ul>
      <p>CED 把同样的东西写成 ${tex.inline(String.raw`a\sin\big(b(\theta + c)\big) + d`)},其中 <i>c</i> = −<i>h</i>。图中一次改变一个数,把灰色的 ${tex.inline(String.raw`\sin x`)} 变成红色曲线:</p>
      <div class="eq">${tex(String.raw`f(x) = ${M.EX6.a}\sin\Big(${M.EX6.b}\big(x - \tfrac{\pi}{4}\big)\Big) + ${M.EX6.d}`)}</div>
      <p>振幅 ${M.EX6.a},周期 2π/${M.EX6.b} = ${p(2 * PI / M.EX6.b)},向右相移 ${p(M.EX6.c)},中线 <i>y</i> = ${M.EX6.d}。所以值域是 [${M.EX6.d - M.EX6.a}, ${M.EX6.d + M.EX6.a}],一个循环从 (${p(M.EX6.c)}, ${M.EX6.d}) 开始,第一个最大值在四分之一个周期之后,即 <i>x</i> = ${p(M.EX6.c + PI / M.EX6.b / 2)} 处:<i>f</i>(${p(M.EX6.c + PI / M.EX6.b / 2)}) = ${g(M.f6(M.EX6, M.EX6.c + PI / M.EX6.b / 2))}。</p>
      <p>注意括号里的顺序:${tex.inline(String.raw`\sin(2x - \tfrac{\pi}{2})`)} = ${tex.inline(String.raw`\sin\big(2(x - \tfrac{\pi}{4})\big)`)} 平移的是 π/4,而不是 π/2。要先把 <i>b</i> 提出来。</p>
`,
    cam: cam('trans', 18, { az: 6 }), lit: 'tCurve', look: {}, scene: 'trans',
    fig: "sin x 经过拉伸、压缩、平移和抬升",
  },
  {
    kicker: '3.7', title: "正弦型函数的情境与数据建模", sub: "一个车轮,写成函数",
    body: `
      <p class="lede">任何平滑重复的现象都可以用正弦型函数来建模。读出最大值、最小值、周期以及一个循环从哪里开始,四个数就确定了。</p>
      <p><b>例。</b>一个半径为 ${W.R} m 的摩天轮,圆心离地 ${W.C} m,每 ${W.P} 分钟转一圈。乘客在 <i>t</i> = 0 时从最低点上轮。</p>
      <ul class="rules">
        <li>最低 ${W.C - W.R} m,最高 ${W.C + W.R} m:中线 ${W.C},振幅 ${W.R}。</li>
        <li>周期 ${W.P} min,所以 <i>b</i> = 2π/${W.P} = ${p(2 * PI / W.P)}。</li>
        <li>乘坐从最小值开始,这是 −cos 的形状,所以不需要相移。</li>
      </ul>
      <div class="eq">${tex(String.raw`h(t) = ${W.C} - ${W.R}\cos\left(\tfrac{2\pi t}{${W.P}}\right)`)}</div>
      <p>经过 ${W.EX} 分钟后,<i>h</i>(${W.EX}) = ${W.C} − ${W.R} cos(3π/4) ≈ ${f(M.h7(W.EX), 2)} m。当 ${tex.inline(String.raw`\cos\left(\tfrac{2\pi t}{8}\right) < -\tfrac12`)} 时,乘客高于 ${W.LEVEL} m,即从 <i>t</i> = ${g(M.ABOVE7[0])} 到 ${g(M.ABOVE7[1])} min:每转一圈有 ${g(M.ABOVE7[1] - M.ABOVE7[0])} 分钟。</p>
      <p>对于<b>数据</b>,同样从表中读出这些数:最高值与最低值之差的一半是振幅,它们的平均值是中线,两个峰之间的时间是周期。计算器的正弦回归用最小二乘法拟合它们。</p>
`,
    cam: cam('model', 22, { dx: 0, az: -5 }), lit: 'rider', look: {}, scene: 'model',
    fig: "乘客的高度随时间变化",
  },
  {
    kicker: '3.8', title: "正切函数", sub: "斜率跑向无穷大",
    body: `
      <p class="lede">${tex.inline(String.raw`\tan\theta = \dfrac{\sin\theta}{\cos\theta}`)} 是终边的斜率。把终边延长,直到与竖直线 <i>x</i> = 1 相交:交点的高度就是 tan θ。</p>
      <p>当 θ 趋近 π/2 时,终边竖立起来,交点无限上升,图像有一条<b>垂直渐近线</b>。凡是 cos θ = 0,即 θ = π/2 + <i>k</i>π 处,正切无定义。</p>
      <ul class="rules">
        <li>周期是 π,不是 2π:θ 和 θ + π 在过原点的同一条直线上,所以斜率相同。</li>
        <li>零点在 <i>k</i>π,即 sin θ = 0 处;值域为全体实数。</li>
        <li>在渐近线之间的每个区间上递增;与正弦一样是奇函数。</li>
      </ul>
      <p><b>例。</b>${tex.inline(String.raw`\tan\tfrac{\pi}{3} = \dfrac{\sqrt3/2}{1/2} = \sqrt3 \approx`)} ${f(Math.tan(M.TAN_EX), 3)}。</p>
      <p>正切的变换与正弦类似:${tex.inline(String.raw`f(x) = a\tan\big(b(x - h)\big) + d`)} 的周期是 ${tex.inline(String.raw`\tfrac{\pi}{|b|}`)}。所以 ${tex.inline(String.raw`y = 2\tan(3x)`)} 的周期是 π/3,渐近线在 <i>x</i> = π/6 + <i>k</i>π/3。</p>
`,
    cam: cam('tan', 21, { az: -6 }), lit: 'tanRay', look: {}, scene: 'tan',
    fig: "终边在 tan θ 处与 x = 1 相交",
  },
  {
    kicker: '3.9', title: "反三角函数", sub: "从一个值回到一个角",
    body: `
      <p class="lede">正弦取 [−1, 1] 中的每个值无穷多次,所以按原样它没有反函数。保留其中每个值只取一次的一段,这一段就可以取反函数。</p>
      ${rows(['', "受限的定义域", 'inverse', "它的定义域", "它的值域"], [['sin', "[−π/2, π/2]", 'arcsin', '[−1, 1]', "[−π/2, π/2]"], ['cos', "[0, π]", 'arccos', '[−1, 1]', "[0, π]"], ['tan', "(−π/2, π/2)", 'arctan', "全体实数", "(−π/2, π/2)"]])}
      <p>${tex.inline(String.raw`\arcsin x`)}(也写作 ${tex.inline(String.raw`\sin^{-1}x`)})是 [−π/2, π/2] 内正弦为 <i>x</i> 的那个角。它的图像是保留下来的那段正弦关于 <i>y</i> = <i>x</i> 的反射:图中每个黑点 (θ, sin θ) 都有一个红色的对应点 (sin θ, θ)。</p>
      <p><b>例。</b></p>
      <div class="eq">${tex(String.raw`\begin{gathered} \arcsin\tfrac12 = \tfrac{\pi}{6}, \quad \arccos\left(-\tfrac12\right) = \tfrac{2\pi}{3} \\ \arctan 1 = \tfrac{\pi}{4} \end{gathered}`)}</div>
      <p>反函数只撤销自己的值域:对 [−1, 1] 内的每个 <i>x</i> 都有 ${tex.inline(String.raw`\sin(\arcsin x) = x`)},但 ${tex.inline(String.raw`\arcsin\left(\sin\tfrac{5\pi}{6}\right) = \arcsin\tfrac12 = \tfrac{\pi}{6}`)},而不是 5π/6。</p>
`,
    cam: cam('inv', 13.5, { az: 6 }), lit: 'iPair', look: {}, scene: 'inv',
    fig: "反正弦是正弦的一段经反射而得",
  },
  {
    kicker: '3.10', title: "三角方程和不等式", sub: "所有满足条件的角",
    body: `
      <p class="lede">像 sin <i>x</i> = <i>k</i> 这样的方程,问的是曲线在哪里穿过水平线 <i>y</i> = <i>k</i>。在一个周期内通常有两个解;在全体实数上有无穷多个解。</p>
      <p><b>例。</b>在 [0, 2π) 上解 ${tex.inline(String.raw`2\sin x - 1 = 0`)}。则 sin <i>x</i> = ${M.EQ.EX}。反函数给出一个解 arcsin ${M.EQ.EX} = ${p(Math.asin(M.EQ.EX))};圆的对称性给出另一个解 π − π/6:</p>
      <div class="eq">${tex(String.raw`x = \tfrac{\pi}{6} \quad\text{or}\quad x = \tfrac{5\pi}{6}`)}</div>
      <p>在全体实数上,再加上整圈:对每个整数 <i>k</i>,${tex.inline(String.raw`x = \tfrac{\pi}{6} + 2\pi k`)} 或 ${tex.inline(String.raw`x = \tfrac{5\pi}{6} + 2\pi k`)}。</p>
      <p><b>不等式</b>问的是曲线在水平线上方还是下方。在两个交点之间,正弦高于 ${M.EQ.EX},所以在 [0, 2π) 上</p>
      <div class="eq">${tex(String.raw`\sin x \ge \tfrac12 \iff \tfrac{\pi}{6} \le x \le \tfrac{5\pi}{6}`)}</div>
      <p>图中水平线在移动;红点是 sin <i>x</i> = <i>k</i> 的解,蓝色条是 sin <i>x</i> ≥ <i>k</i> 的解。</p>
      <p>关于正弦的二次方程可以像任何二次方程一样因式分解:${tex.inline(String.raw`2\sin^2 x - \sin x - 1 = (2\sin x + 1)(\sin x - 1) = 0`)},所以 sin <i>x</i> = 1(<i>x</i> = π/2)或 sin <i>x</i> = −1/2(<i>x</i> = 7π/6, 11π/6):在 [0, 2π) 上有三个解。</p>
`,
    cam: cam('eqn', 17.5, { az: -6 }), lit: 'eLevel', look: {}, scene: 'eqn',
    fig: "sin x = k,以及 sin x ≥ k",
  },
  {
    kicker: '3.11', title: "正割、余割与余切函数", sub: "各取倒数",
    body: `
      <p class="lede">这三个函数的倒数使这一组函数完整:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sec\theta = \frac{1}{\cos\theta}, \quad \csc\theta = \frac{1}{\sin\theta} \\ \cot\theta = \frac{\cos\theta}{\sin\theta} = \frac{1}{\tan\theta} \end{gathered}`)}</div>
      <p>倒数在原函数为 0 处无定义,在原函数很小处很大。所以凡是 cos θ = 0 处,正割都有垂直渐近线,而在 cos θ = ±1 处,两条图像相切。因为 |cos θ| ≤ 1,所以 |sec θ| ≥ 1:正割永远不会取严格介于 −1 和 1 之间的值。</p>
      ${rows(['', "无定义于", 'range', 'period'], [['sec', "π/2 + <i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['csc', "<i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['cot', "<i>k</i>π", "全体实数", 'π']])}
      <p><b>例。</b>${tex.inline(String.raw`\sec\tfrac{\pi}{3} = \dfrac{1}{1/2} = 2`)},${tex.inline(String.raw`\csc\tfrac{\pi}{6} = 2`)},${tex.inline(String.raw`\cot\tfrac{\pi}{4} = 1`)}。并且 ${tex.inline(String.raw`\sec\theta = 2`)} 与 cos θ = 1/2 有相同的解:θ = π/3 + 2π<i>k</i> 或 5π/3 + 2π<i>k</i>。</p>
      <p>余割是平移了 π/2 的正割,就像正弦是平移了的余弦。余切在渐近线之间的每个区间上递减,与正切相反。</p>
`,
    cam: cam('recip', 18.5, { az: 6 }), lit: 'rSec', look: {}, scene: 'recip',
    fig: "sec x = 1/cos x",
  },
  {
    kicker: '3.12', title: "三角函数的等价表示", sub: "恒等式:改写后的同一个函数",
    body: `
      <p class="lede"><b>恒等式</b>是在两边都有定义的每个输入处都成立的等式。第一个直接来自单位圆:点 (cos θ, sin θ) 到原点的距离是 1。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sin^2\theta + \cos^2\theta = 1 \\ 1 + \tan^2\theta = \sec^2\theta, \quad 1 + \cot^2\theta = \csc^2\theta \end{gathered}`)}</div>
      <p>(把第一个式子除以 cos² θ 或 sin² θ,就得到另外两个。)图中红色的 sin² <i>x</i> 和蓝色的 cos² <i>x</i> 互换位置,但叠起来的条总是达到 1。</p>
      <p><b>和角公式</b>,以及由它们推出的<b>二倍角</b>公式:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \sin(\alpha + \beta) &= \sin\alpha\cos\beta + \cos\alpha\sin\beta \\ \cos(\alpha + \beta) &= \cos\alpha\cos\beta - \sin\alpha\sin\beta \\ \sin 2\theta &= 2\sin\theta\cos\theta \\ \cos 2\theta &= \cos^2\theta - \sin^2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1 \end{aligned}`)}</div>
      <p><b>例。</b>sin θ = 3/5,θ 在第二象限。则 cos² θ = 1 − 9/25 = 16/25,而余弦在那里为负,所以 cos θ = ${g(M.ID.c)} = −4/5。于是 sin 2θ = 2(3/5)(−4/5) = −24/25 = ${g(M.ID.s2)},cos 2θ = 1 − 2(9/25) = 7/25 = ${g(M.ID.c2)}。</p>
      <p>再如 sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4 ≈ ${f(M.SIN75, 4)}。恒等式还能把方程改写成可解的形式:${tex.inline(String.raw`\cos 2x = \sin x`)} 变成 ${tex.inline(String.raw`1 - 2\sin^2 x = \sin x`)},这是关于 sin <i>x</i> 的二次方程。</p>
`,
    cam: cam('ident', 17, { az: -6 }), lit: 'idSlice', look: {}, scene: 'ident',
    fig: "sin² x + cos² x = 1",
  },
  {
    kicker: '3.13', title: "三角学与极坐标", sub: "一个距离和一个角",
    body: `
      <p class="lede">一个点可以用它到原点(即<b>极点</b>)的距离和它的射线的角来表示:这就是<b>极坐标</b> (<i>r</i>, θ)。3.2 中的三角学可以在这两种坐标系之间换算。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta, \quad y = r\sin\theta \\ r^2 = x^2 + y^2, \quad \tan\theta = \frac{y}{x} \end{gathered}`)}</div>
      <p><b>极坐标化为直角坐标。</b>(3, ${p(M.POL.EX)}) 就是 (3 cos ${p(M.POL.EX)}, 3 sin ${p(M.POL.EX)}) = (−3/2, 3√3/2) ≈ (${f(M.toXY(M.POL.R, M.POL.EX)[0])}, ${f(M.toXY(M.POL.R, M.POL.EX)[1], 3)})。</p>
      <p><b>直角坐标化为极坐标。</b>(${M.RECT13[0]}, ${M.RECT13[1]}):<i>r</i> = √(4 + 4) = 2√2 ≈ ${f(M.toPolar(...M.RECT13)[0], 3)};tan θ = −1,而点在第二象限,所以 θ = ${p(M.toPolar(...M.RECT13)[1])},不是 −π/4。一定要检查象限。</p>
      <p>一个点有许多名字:(<i>r</i>, θ + 2π<i>k</i>) 是同一个点,(−<i>r</i>, θ + π) 也是。<b>负的 <i>r</i></b> 表示向后退,落在与 θ 相反的射线上:图中蓝点 (${M.POL.NEG}, θ) 总是与红点分居极点两侧。</p>
      <p><b>复数。</b><i>a</i> + <i>bi</i> 是复平面内的点 (<i>a</i>, <i>b</i>),所以它也有极坐标形式 ${tex.inline(String.raw`r(\cos\theta + i\sin\theta)`)}。例如 ${tex.inline(String.raw`1 + i\sqrt3 = 2\left(\cos\tfrac{\pi}{3} + i\sin\tfrac{\pi}{3}\right)`)}:<i>r</i> = √(1 + 3) = 2,θ = arctan √3 = π/3。</p>
`,
    cam: cam('coord', 14.5, { az: 6 }), lit: 'cPt', look: {}, scene: 'coord',
    fig: "点 (3, θ) 和 (−2, θ)",
  },
  {
    kicker: '3.14', title: "极坐标函数的图像", sub: "r 作为 θ 的函数",
    body: `
      <p class="lede">极坐标函数 <i>r</i> = <i>f</i>(θ) 为每个角给出一个距离。可以通过扫过 θ,沿每条射线取出 <i>r</i> 来作图,也可以从旁边 <i>r</i> 对 θ 的普通图像读出来。</p>
      <p><b>例。</b>${tex.inline(String.raw`r = 3\sin 2\theta`)}:</p>
      ${rows(['θ', ...M.ROSE_TH.map(p)], [["<i>r</i>", ...M.ROSE_TH.map(th => g(M.rRose(th)))]])}
      <p>从 θ = 0 到 π/2,<i>r</i> 从 0 增大到 3(在 θ = π/4 处),再缩回:这是第一象限里的一片花瓣。从 π/2 到 π,<i>r</i> 为负,所以每个点都落在相反的射线上:第二片花瓣在第四象限,不在第二象限。从 0 到 2π,一共四片花瓣。</p>
      <p>需要熟悉的几类曲线:</p>
      <ul class="rules">
        <li><b>圆</b>:<i>r</i> = <i>a</i>(圆心在极点),<i>r</i> = <i>a</i> cos θ 或 <i>a</i> sin θ(过极点)。</li>
        <li><b>玫瑰线</b>:<i>r</i> = <i>a</i> sin <i>n</i>θ 或 <i>a</i> cos <i>n</i>θ,花瓣长 |<i>a</i>|:<i>n</i> 为奇数时有 <i>n</i> 片,<i>n</i> 为偶数时有 2<i>n</i> 片。</li>
        <li><b>蚶线</b>:<i>r</i> = <i>a</i> + <i>b</i> cos θ:|<i>a</i>| &gt; |<i>b</i>| 时是带凹陷的或椭圆形的,|<i>a</i>| = |<i>b</i>| 时是心形线,|<i>a</i>| &lt; |<i>b</i>| 时有内环(3.15)。</li>
      </ul>
`,
    cam: cam('rose', 22, { dy: 0.1, az: -5 }), lit: 'roseTrace', look: {}, scene: 'rose',
    fig: "玫瑰线 r = 3 sin 2θ",
  },
  {
    kicker: '3.15', title: "极坐标函数的变化率", sub: "朝向极点,或远离极点",
    body: `
      <p class="lede">对于 <i>r</i> = <i>f</i>(θ),<i>r</i> 的符号以及它的变化方向,说明了点是在朝向极点运动还是在远离极点。</p>
      <ul class="rules">
        <li><i>r</i> 为正且递增,或为负且递减:到极点的距离 |<i>r</i>| 在<b>增大</b>。</li>
        <li><i>r</i> 为正且递减,或为负且递增:距离在<b>减小</b>。</li>
      </ul>
      <p>图中的红色箭头显示了这一点:距离增大时向外指,缩小时向内指。<i>r</i> 取相对最大值(为正)或相对最小值(为负)的地方,点处于相对最远的距离。</p>
      <p><i>r</i> 在 [<i>a</i>, <i>b</i>] 上的<b>平均变化率</b>,是 <i>r</i>–θ 图像上割线的斜率,单位是每弧度 <i>r</i> 的变化量。在 ${tex.inline(String.raw`r = 1 + 2\cos\theta`)} 上:</p>
      <div class="eq">${tex(String.raw`\frac{r(\pi/2) - r(0)}{\pi/2 - 0} = \frac{${M.rLim(M.PR_IV[1]).toFixed(0)} - ${M.rLim(M.PR_IV[0])}}{\pi/2} = -\frac{4}{\pi}`)}</div>
      <p>约为每弧度 ${f(M.avgRate(M.rLim, ...M.PR_IV), 3)}。在 [0, π/2] 上,<i>r</i> 为正且递减:点朝向极点运动。在 [2π/3, π] 上,<i>r</i> 从 0 降到 −1,平均变化率为 −3/π ≈ ${f(M.avgRate(M.rLim, ...M.PR_IV2), 3)}:为负且递减,所以点<i>远离</i>极点,描出内环。</p>
      <p>平均变化率也可以用来估计数值:在 θ = 0 附近,<i>r</i> 在该区间上每弧度大约变化 −4/π,所以 <i>r</i>(π/4) ≈ 3 − (4/π)(π/4) = 2。(真值是 1 + √2 ≈ ${f(M.rLim(PI / 4), 3)};变化率并不恒定。)</p>
`,
    cam: cam('prate', 22, { dy: 0.25, az: 5 }), lit: 'lPt', look: {}, scene: 'prate',
    fig: "r = 1 + 2 cos θ:朝向极点,或远离极点",
  },
];

const ang = th => `${f(th)} rad`;
export const PLATES = {
  // opener
  oCircle: { text: "单位圆:圆上每个点到原点的距离都是 1,所以 x² + y² = 1。它的周长是 2π,所以以弧度计的角就是它截出的弧长。", facts: () => [['radius', '1'], ['circumference', '2π']] },
  oPoint: { text: "单位圆上角为 θ 的点是 (cos θ, sin θ)。红色的直角边是它的高度 sin θ。", facts: s => [['θ', ang(s.open)], ["cos θ", f(Math.cos(s.open), 3)], ["sin θ", f(Math.sin(s.open), 3)]] },
  oSine: { text: "正弦函数:输入角,输出高度。点转整整一圈 2π,就是图像的一个循环。", facts: () => [['period', '2π'], ['range', '[−1, 1]']] },
  oCarry: { text: "灰线把点的高度送过去:图像上的红点位于 (θ, sin θ)。", facts: s => [['θ', ang(s.open)], ["sin θ", f(Math.sin(s.open), 3)]] },
  // 3.1
  perCurve: { text: "g(x) = 2 sin(πx/2) + sin(πx):不是简单的正弦波,但是周期函数。每 4 个单位精确地重复一次。", facts: () => [['period', `${M.PER.P}`], ['maximum', g(M.G1MAX)], ['minimum', g(-M.G1MAX)]] },
  perCycle: { text: "一个循环:任意长度为 4 的区间上的图像。两个红点相距 4,所以高度总是相同。", facts: s => [['x', f(s.per)], ['g(x)', f(M.g1(s.per), 3)], ['g(x + 4)', f(M.g1(s.per + M.PER.P), 3)]] },
  perSpan: { text: "周期是使 g(x + k) = g(x) 对所有 x 成立的最小 k。这里 k = 4:把图像平移 4,它就与自身重合。", facts: () => [['period', `${M.PER.P}`], ["一个周期上的平均变化率", '0']] },
  // 3.2
  radCircles: { text: "同一圆心的半径为 1 和 2.5 的圆。同一个角在它们上截出长度不同的弧,与半径成比例。", facts: () => [['radii', `1 和 ${R2}`]] },
  radRay: { text: "角的终边。它与半径为 r 的圆相交处,点 (x, y) 给出 sin θ = y/r,cos θ = x/r,tan θ = y/x。", facts: s => [['θ', ang(s.rad)], ["(x, y)", `(${f(R2 * Math.cos(s.rad))}, ${f(R2 * Math.sin(s.rad))})`]] },
  radArc: { text: "这个角截出的弧。在单位圆上(蓝色),弧长是 θ;在半径 2.5 的圆上(红色),弧长是 2.5θ。弧度是用半径来度量角:θ = s/r。", facts: s => [['θ', ang(s.rad)], ["以度计", `${f(M.deg(s.rad), 1)}°`], ["红色弧", f(M.arc(R2, s.rad))]] },
  radTri: { text: "点下方的直角三角形:直角边 |x| 和 |y|,斜边 r。对每个半径都相似,所以比值只取决于 θ。", facts: s => [["y/r = sin θ", f(Math.sin(s.rad), 3)], ["x/r = cos θ", f(Math.cos(s.rad), 3)]] },
  // 3.3
  valCircle: { text: "单位圆。圆上角为 θ 的点是 (cos θ, sin θ),所以两个值都在 [−1, 1] 内。", facts: () => [['equation', "x² + y² = 1"]] },
  valSpecial: { text: "十六个特殊角:π/6 和 π/4 的倍数。它们的坐标由 1/2、√2/2 和 √3/2 构成,符号由象限决定。", facts: () => [['count', `${M.SPECIAL.length}`], ["在第一象限", "π/6, π/4, π/3"]] },
  valPt: { text: "角为 θ 的点。它的参考角,即射线与 x 轴所成的锐角,决定了坐标的大小。", facts: s => [['θ', ang(s.val)], ["参考角", ang(M.refAngle(s.val))]] },
  valLegs: { text: "cos θ 是点的 x(蓝色),sin θ 是点的 y(红色)。当这条直角边指向左或下时,各自为负。", facts: s => [["cos θ", f(Math.cos(s.val), 3)], ["sin θ", f(Math.sin(s.val), 3)]] },
  // 3.4
  gSin: { text: "y = sin x:零点在 kπ,最大值 1 在 π/2 + 2kπ,最小值 −1 在 3π/2 + 2kπ。奇函数:关于原点对称。", facts: () => [['period', '2π'], ['sin(π/2)', '1']] },
  gCos: { text: "y = cos x:正弦曲线向左平移 π/2。最大值 1 在 2kπ,零点在 π/2 + kπ。偶函数:关于 y 轴对称。", facts: () => [['period', '2π'], ["cos 0", '1']] },
  gSlice: { text: "某个输入处的竖直切片:红点是 sin x,蓝点是 cos x。它们的平方和总是 1。", facts: s => [['x', f(s.graph)], ["sin x", f(Math.sin(s.graph), 3)], ["cos x", f(Math.cos(s.graph), 3)]] },
  // 3.5
  sCurve: { text: "y = 3 sin(πx/3) + 4,一个正弦型函数,最大值 7,最小值 1,周期 6。", facts: () => [['max', `${M.SIN5.max}`], ['min', `${M.SIN5.min}`], ['frequency', `1/${M.SIN5.P}`]] },
  sMid: { text: "中线 y = 4,在 7 和 1 的正中间。图像每过半个周期穿过它一次,在拐点处,这里最陡。", facts: () => [['midline', `y = ${M.SIN5.D}`], ["拐点", "x = 0, 3, 6, 9, 12"]] },
  sSpans: { text: "振幅是从中线到最大值的距离,为 3;周期是一个循环的长度,为 6。", facts: () => [['amplitude', `${M.SIN5.A}`], ['period', `${M.SIN5.P}`]] },
  sTan: { text: "切线贴着曲线移动。在中线上方,它在曲线上方(凹向下);在下方,它在曲线下方(凹向上)。", facts: s => [['x', f(s.sinu)], ['y', f(M.s5(s.sinu), 3)], ['concave', M.s5(s.sinu) > M.SIN5.D + 1e-9 ? 'down' : M.s5(s.sinu) < M.SIN5.D - 1e-9 ? 'up' : 'neither']] },
  // 3.6
  tGhost: { text: "y = sin x,母函数:振幅 1,周期 2π,中线 y = 0,一个循环从 0 开始。", facts: () => [["a, b, h, d", '1, 1, 0, 0']] },
  tCurve: { text: "变换后的正弦型函数。a 决定振幅,b 决定周期 2π/b,h 决定循环从哪里开始,d 决定中线。", facts: s => { const q = M.trans6(s.trans); return [['a', f(q.a)], ['b', f(q.b)], ['h', f(q.c)], ['d', f(q.d)], ['period', f(2 * PI / q.b)]]; } },
  tMid: { text: "中线 y = d,以及循环开始的点 (h, d):在中线上,向上走(当 a > 0 时)。", facts: s => { const q = M.trans6(s.trans); return [["(h, d)", `(${f(q.c)}, ${f(q.d)})`]]; } },
  // 3.7
  wheel: { text: "一个半径 20 m 的车轮,圆心离地 22 m,每 8 分钟转一圈。乘客的高度是时间的正弦型函数。", facts: () => [['radius', `${W.R} m`], ['centre', `${W.C} m`], ['period', `${W.P} min`]] },
  rider: { text: "乘客从最低点上轮。红色的条是高度 h(t),被送到图像上。", facts: s => [['t', `${f(s.model)} min`], ['h', `${f(M.h7(s.model), 1)} m`]] },
  hCurve: { text: "h(t) = 22 − 20 cos(2πt/8):中线 22,振幅 20,周期 8。用负余弦,因为乘坐从最小值开始。", facts: () => [['h(0)', `${W.C - W.R} m`], ['h(4)', `${W.C + W.R} m`], [`h(${W.EX})`, `${f(M.h7(W.EX), 2)} m`]] },
  hKey: { text: "确定模型的点:一个最小值和一个最大值给出中线和振幅,两个最小值给出周期。", facts: () => [['midline', `${W.C} m`], ['amplitude', `${W.R} m`], ['period', `${W.P} min`]] },
  // 3.8
  tanCircle: { text: "单位圆和竖直线 x = 1,它在 (1, 0) 处与圆相切:正切(tangent)就是以这条线得名的。", facts: () => [['line', "x = 1"]] },
  tanRay: { text: "延长到与 x = 1 相交的终边。它的斜率,也就是它与该直线相交处的高度,是 tan θ = sin θ / cos θ。", facts: s => [['θ', ang(s.tan)], ["tan θ", f(Math.tan(s.tan), 3)]] },
  tanCurve: { text: "y = tan x:周期 π,零点在 kπ,每个分支上递增,每个分支上每个实数值取一次。", facts: () => [['period', 'π'], ['tan(π/3)', f(Math.tan(M.TAN_EX), 3)]] },
  tanAsym: { text: "cos x = 0 处有垂直渐近线:x = ±π/2, ±3π/2, …。在那里射线是竖直的,永远不会与 x = 1 相交。", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  // 3.9
  iSin: { text: "正弦限制在 [−π/2, π/2] 上(黑色),对 [−1, 1] 中的每个值恰好取一次,所以它有反函数。其余部分(灰色)被舍去。", facts: () => [['domain', "[−π/2, π/2]"], ['range', '[−1, 1]']] },
  iArc: { text: "y = arcsin x:[−π/2, π/2] 内正弦为 x 的那个角。保留下来的那段正弦,关于 y = x 反射而得。", facts: () => [['arcsin(1/2)', p(Math.asin(M.INV_EX))], ['arcsin(1)', 'π/2']] },
  iMirror: { text: "直线 y = x。交换每个点的坐标,就是把它关于这条线反射:这就是求反函数对图像所做的事。", facts: () => [['line', "y = x"]] },
  iPair: { text: "正弦上的一点 (θ, sin θ) 和它在 arcsin 上的对应点 (sin θ, θ),关于 y = x 互为镜像。", facts: s => [['θ', f(s.inv, 3)], ["sin θ", f(Math.sin(s.inv), 3)], ['arcsin(sin θ)', f(Math.asin(Math.sin(s.inv)), 3)]] },
  // 3.10
  eCurve: { text: "正弦的一个周期 [0, 2π]。−1 和 1 之间的水平线在这个周期内穿过它两次。", facts: () => [['period', '2π']] },
  eLevel: { text: "水平线 y = k,以及 sin x = k 的解:arcsin k 和 π − arcsin k,取到 [0, 2π) 内。", facts: s => { const [a, b] = M.solve10(s.eqn); return [['k', f(s.eqn, 3)], ['solutions', `${f(a, 3)}, ${f(b, 3)}`]]; } },
  eSet: { text: "sin x ≥ k 的解:曲线在水平线上或其上方的输入,在 x 轴上显示为蓝色区间。", facts: s => [['k', f(s.eqn, 3)], ['intervals', M.above10(s.eqn).map(([a, b]) => `[${f(a)}, ${f(b)}]`).join(' ∪ ')]] },
  // 3.11
  rCos: { text: "y = cos x,介于 −1 和 1 之间。它的零点成为正割的渐近线;它的峰和谷,是两者相切之处。", facts: () => [['range', '[−1, 1]']] },
  rSec: { text: "y = sec x = 1/cos x。cos x 很小时,sec x 很大;它永远不会严格介于 −1 和 1 之间。", facts: () => [['sec(π/3)', g(M.sec(M.REC_EX))], ['range', "|y| ≥ 1"]] },
  rAsym: { text: "cos x = 0 因而 1/cos x 无定义的 x = π/2 + kπ 处,有垂直渐近线。", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  rPair: { text: "在某个输入处,cos x(蓝色)和它的倒数 sec x(红色)。它们的乘积总是 1。", facts: s => [['x', f(s.recip)], ["cos x", f(Math.cos(s.recip), 3)], ["sec x", f(M.sec(s.recip), 3)]] },
  // 3.12
  idSin2: { text: "y = sin² x:始终介于 0 和 1 之间,周期 π。它的峰在 π/2 + kπ。", facts: s => [["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  idCos2: { text: "y = cos² x:平移了 π/2 的 sin² x。一个为 1 时另一个为 0。", facts: s => [["cos² x", f(Math.cos(s.ident) ** 2, 3)]] },
  idOne: { text: "y = 1:每个 x 处的和 sin² x + cos² x。这就是单位圆 x² + y² = 1 的另一种形式。", facts: () => [['sum', '1']] },
  idSlice: { text: "cos² x(蓝色)上面叠着 sin² x(红色):这条总是恰好达到 1。", facts: s => [['x', f(s.ident)], ["cos² x", f(Math.cos(s.ident) ** 2, 3)], ["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  // 3.13
  cPt: { text: "点 (3, θ):沿角为 θ 的射线向外走 3。用直角坐标表示,是 (3 cos θ, 3 sin θ)。", facts: s => { const [x, y] = M.toXY(M.POL.R, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cNeg: { text: "点 (−2, θ):负的 r 表示向后退,落在与 θ 相反的射线上。它与 (2, θ + π) 是同一个点。", facts: s => { const [x, y] = M.toXY(M.POL.NEG, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cAngle: { text: "角 θ,从极轴(正 x 轴)起沿逆时针方向度量。加上 2π 表示的是同一条射线。", facts: s => [['θ', ang(s.coord)], ["以度计", `${f(M.deg(s.coord), 1)}°`]] },
  // 3.14
  roseCurve: { text: "r = 3 sin 2θ:一朵有四片花瓣的玫瑰线,花瓣长 3,θ 从 0 到 2π 时描出一次。", facts: () => [['petals', '4'], ["最长的 r", `θ = π/4 时为 ${M.ROSE.A}`]] },
  roseTrace: { text: "角为 θ 的点,以及它刚刚描出的部分。当 r 为负时,它落在与 θ 相反的射线上(灰色)。", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  roseGraph: { text: "r 对 θ 在普通坐标轴上的图像:周期为 π 的正弦波。轴上方的每个拱是它自己那条射线上的一片花瓣;下方的每个凹陷是对侧的一片花瓣。", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  // 3.15
  lCurve: { text: "r = 1 + 2 cos θ,一条蚶线。θ = 0 时 r = 3;θ = 2π/3 和 4π/3 时 r = 0;在这两者之间 r 为负,描出内环。", facts: () => [['r(0)', `${M.rLim(0)}`], ['r(π)', `${M.rLim(PI)}`]] },
  lPt: { text: "点,以及它到极点的距离 |r|。|r| 增大时红色箭头向外指,缩小时向内指。", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)], ['distance', M.away(s.prate) > 0 ? 'increasing' : 'decreasing']] },
  lGraph: { text: "r = 1 + 2 cos θ 对 θ 的图像。在轴上方且上升,或在下方且下降之处,点远离极点。", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)]] },
  lChord: { text: "从 θ = 0 到 π/2 的割线:r 从 3 变到 1,所以平均变化率是 −2/(π/2) = −4/π 每弧度。", facts: () => [["平均变化率", f(M.avgRate(M.rLim, ...M.PR_IV), 3)]] },
};
