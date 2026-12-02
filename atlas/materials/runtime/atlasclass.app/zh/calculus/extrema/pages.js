// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(3);      // short exact-looking numbers: 4.125, 5, 0.845
const sgn = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '0';
const I = s => tex.inline(s);
const D = s => `<div class="eq">${tex(s)}</div>`;
const R = String.raw;
const [c1, c2] = M.MC;
const hmin = M.h(M.HC);

export const PAGES = [
  {
    kicker: "第 5 章", title: "函数分析", sub: "导数告诉我们什么",
    body: `
      <p class="lede">导数就是函数的斜率。看它的符号,就知道函数在哪里上升、在哪里下降;看二阶导数的符号,就知道它朝哪个方向弯曲。</p>
      <p>本章大部分内容都在读同一个函数,它位于其一阶和二阶导数之上:</p>
      ${D(R`\begin{aligned} f(x) &= x^3 - 6x^2 + 9x + 1 \\ f'(x) &= 3(x - 1)(x - 3) \\ f''(x) &= 6x - 12 \end{aligned}`)}
      <p>在 ${I(R`f'`)} 为零的地方,${I('f')} 是平的:一个峰在 (${M.MAX[0]}, ${M.MAX[1]}),一个谷在 (${M.MIN[0]}, ${M.MIN[1]})。在 ${I(R`f''`)} 变号的地方,${I('f')} 的弯曲方向改变:在 (${M.INFL[0]}, ${M.INFL[1]})。竖直线把每个特征与其成因连在一起。</p>
      <p>本章最后讲实际用途:篱笆能围出的最大农田、一张纸板能折成的最大盒子,以及一条不是函数的曲线上的最高点。</p>
    `,
    cam: { target: [SC.stack + 0.3, 7.2, 0], az: -24, el: 8, dist: 46 }, lit: 'stackNow', look: {}, scene: 'stack',
    fig: "函数与它的各阶导数",
  },
  {
    kicker: '5.1', title: "中值定理", sub: "在某处,瞬时变化率等于平均变化率",
    body: `
      <p class="lede">如果 ${I('f')} 在 ${I("[a, b]")} 上连续,在 ${I("(a, b)")} 上可导,那么在两者之间的某个 ${I('c')} 处,切线与割线平行:</p>
      ${D(R`f'(c) = \frac{f(b) - f(a)}{b - a}`)}
      <p>在 ${I(`[${M.MA}, ${M.MB}]`)} 上,蓝色割线从 (${M.MA}, ${M.f(M.MA)}) 到 (${M.MB}, ${M.f(M.MB)}),斜率为 ${I(R`\tfrac{${M.f(M.MB)} - ${M.f(M.MA)}}{${M.MB} - ${M.MA}} = ${M.MS}`)}。令 ${I(R`3c^2 - 12c + 9 = ${M.MS}`)}:</p>
      ${D(R`c = 2 \pm \tfrac{2}{\sqrt3} \approx ${f2(c1, 3)},\ ${f2(c2, 3)}`)}
      <p>两个解都在区间内部,所以这里有两个这样的点。定理保证至少有一个,但没有说它在哪里。</p>
      <p><b>罗尔定理</b>是水平的特例:如果还有 ${I('f(a) = f(b)')},则存在某个 ${I(R`f'(c) = 0`)}。这里 ${I(`f(${M.RA}) = f(${M.RB}) = ${M.f(M.RA)}`)},并且 ${I(R`f'(1) = 0`)}。</p>
      <p>条件很重要:${I('|x|')} 在 ${I('[-1, 1]')} 上两端相等,但有一个尖点,所以任何地方都没有水平切线。</p>
    `,
    cam: { target: [SC.mvt, 3.1, 0], az: -8, el: 5, dist: 25 }, lit: 'mvtTan', look: {}, scene: 'mvt',
    fig: "割线与平行的切线",
  },
  {
    kicker: '5.2', title: "极值", sub: "全局与局部,以及去哪里找",
    body: `
      <p class="lede"><b>绝对</b>(全局)最大值是所考虑的整个定义域上的最大值。<b>相对</b>(局部)最大值只在附近的值中最大。最小值同理。</p>
      <p><b>极值定理。</b>在闭区间 ${I("[a, b]")} 上连续的函数,在该区间上必有绝对最大值和绝对最小值。两个条件缺一不可:在整个实数轴上,这个 ${I('f')} 既没有最大值也没有最小值,因为它趋向 ${I(R`\pm\infty`)}。</p>
      <p>极值只可能出现在<b>临界点</b>,即内部满足 ${I(R`f'(x) = 0`)} 或 ${I(R`f'(x)`)} 不存在的点 ${I('x')},或者出现在端点。对于我们的 ${I('f')}:</p>
      ${D(R`f'(x) = 3(x - 1)(x - 3)`)}
      <p>在 ${I("x = 1")} 和 ${I("x = 3")} 处为零,这两处就是临界点。在 ${I(`[${M.EA}, ${M.EB}]`)} 上,下降的蓝线最先在高度 ${M.f(M.C1)} 处碰到图像(绝对最大值,在 ${I("x = 1")} 处),最后在 ${M.f(M.C2)} 处离开(绝对最小值,在 ${I("x = 3")} 处)。每一个同时也是相对极值。</p>
      <p>临界点只是候选点:${I(R`f'`)} 可以为零而不是极值(5.4)。</p>
    `,
    cam: { target: [SC.evt, 3.1, 0], az: 7, el: 5, dist: 25 }, lit: 'interval', look: {}, scene: 'evt',
    fig: `f 在 [${M.EA}, ${M.EB}] 上`,
  },
  {
    kicker: '5.3', title: "递增与递减", sub: "f′ 的符号",
    body: `
      <p class="lede">如果在某个区间上 ${I(R`f'(x) > 0`)}，则 ${I('f')} 在该区间上递增；如果 ${I(R`f'(x) < 0`)}，则递减。切线向上或向下倾斜，它的斜率就是 ${I(R`f'`)} 的高度。</p>
      <p>要找出这些区间，先找出 ${I(R`f'`)} 为零或不存在的点，再在每一段里取一个点检验。${I(R`f'`)} 只可能在这些点处变号。</p>
      <table class="data">
        <tr><th>区间</th><th>检验点</th><th>${I(R`f'`)}</th><th>${I('f')}</th></tr>
        <tr><td>${I("x < 1")}</td><td>${I(`f'(0) = ${M.df(0)}`)}</td><td>+</td><td>递增</td></tr>
        <tr><td>${I("1 < x < 3")}</td><td>${I(`f'(2) = ${M.df(2)}`)}</td><td>−</td><td>递减</td></tr>
        <tr><td>${I("x > 3")}</td><td>${I(`f'(4) = ${M.df(4)}`)}</td><td>+</td><td>递增</td></tr>
      </table>
      <p>所以 ${I('f')} 在 ${I(R`(-\infty, 1]`)} 和 ${I(R`[3, \infty)`)} 上递增，在 ${I('[1, 3]')} 上递减。上下两图中，蓝色表示上升，红色表示下降。</p>
      <p>在 AP 考试中，要用符号来论证：“因为在那里 ${I(R`f'(x) < 0`)}，所以 ${I('f')} 在 ${I('(1, 3)')} 上递减。”</p>`,
    cam: { target: [SC.inc, 5.0, 0], az: -6, el: 4, dist: 35 }, lit: 'incNow', look: {}, scene: 'inc',
    fig: "f′ 的符号",
  },
  {
    kicker: '5.4', title: "一阶导数检验", sub: "符号变了吗?",
    body: `
      <p class="lede">在临界点 ${I('c')} 处,观察 ${I(R`f'`)} 在两侧的符号。由 + 变为 −,${I('f')} 有相对极大值;由 − 变为 +,有相对极小值;不变号,则两者都不是。</p>
      <p>取 ${I(R`g(x) = \tfrac{x^4 - 4x^3}{9}`)},则</p>
      ${D(R`g'(x) = \frac{4x^2(x - 3)}{9}`)}
      <p>在 ${I("x = 0")} 和 ${I("x = 3")} 处为零。检验每一段:</p>
      <table class="data">
        <tr><th></th><th>${I("x < 0")}</th><th>${I("0 < x < 3")}</th><th>${I("x > 3")}</th></tr>
        <tr><td>${I(R`g'`)}</td><td>${I(`g'(-1) = ${g(M.dg(-1))}`)}</td><td>${I(`g'(1) = ${g(M.dg(1))}`)}</td><td>${I(`g'(4) = ${g(M.dg(4))}`)}</td></tr>
        <tr><td>符号</td><td>−</td><td>−</td><td>+</td></tr>
      </table>
      <p>在 ${I("x = 0")} 处切线是水平的,但 ${I('g')} 在其前后都下降:没有极值。在 ${I("x = 3")} 处,${I(R`g'`)} 由 − 变为 +,所以 ${I('g')} 有相对极小值 ${I(`g(3) = ${M.g(3)}`)}。</p>
      <p>请这样说明理由:“因为 ${I(R`g'`)} 在该点由负变正,所以 ${I('g')} 在 ${I("x = 3")} 处有相对极小值。”只写“${I(R`g'(3) = 0`)}”是不够的。</p>`,
    cam: { target: [SC.fdt + 0.1, 4.9, 0], az: 6, el: 4, dist: 35 }, lit: 'fdtMin', look: {}, scene: 'fdt',
    fig: "g′ 的符号变化",
  },
  {
    kicker: '5.5', title: "候选点检验", sub: "闭区间上的绝对极值",
    body: `
      <p class="lede">在闭区间上,极值定理保证存在绝对最大值和最小值,它们只可能出现在临界点或端点处。所以先列出这些候选点,计算函数值,再比较。</p>
      <p>取 ${I(R`[0, \pi]`)} 上的 ${I(R`h(x) = x - 2\sin x`)}。则当 ${I(R`\cos x = \tfrac12`)} 时 ${I(R`h'(x) = 1 - 2\cos x = 0`)},即在 ${I(R`x = \tfrac{\pi}{3}`)} 处。</p>
      <table class="data">
        <tr><th>候选点</th><th>${I('h(x)')}</th></tr>
        <tr><td>${I("x = 0")}(端点)</td><td>${I(`${g(M.h(0))}`)}</td></tr>
        <tr><td>${I(R`x = \tfrac{\pi}{3}`)}(临界点)</td><td>${I(R`\tfrac{\pi}{3} - \sqrt3 \approx ${f2(hmin, 3)}`)}</td></tr>
        <tr><td>${I(R`x = \pi`)}(端点)</td><td>${I(R`\pi \approx ${f2(M.HB, 3)}`)}</td></tr>
      </table>
      <p>绝对最大值是 ${I(R`\pi`)},在端点 ${I(R`x = \pi`)} 处取得,而那里的 ${I(R`h'`)} 根本不为零。绝对最小值是 ${I(R`\tfrac{\pi}{3} - \sqrt3`)},在 ${I(R`x = \tfrac{\pi}{3}`)} 处取得。柱形表示这三个高度。</p>
      <p>不需要符号表,只需比较函数值。忘记端点是典型的错误。</p>`,
    cam: { target: [SC.cand + 0.2, 1.5, 0], az: -10, el: 8, dist: 26 }, lit: 'candidates', look: {}, scene: 'cand',
    fig: "三个候选点",
  },
  {
    kicker: '5.6', title: "凹凸性", sub: "图像向哪边弯",
    body: `
      <p class="lede">在 ${I(R`f'`)} 递增的地方,${I('f')} 是<b>凹向上</b>的:斜率不断增大,图像位于切线上方。在 ${I(R`f'`)} 递减的地方,它是<b>凹向下</b>的。所以由 ${I(R`f''`)} 的符号来决定。</p>
      ${D(R`f''(x) = 6x - 12\ \begin{cases} < 0, & x < 2 \\ > 0, & x > 2 \end{cases}`)}
      <p>所以 ${I('f')} 在 ${I(R`(-\infty, 2)`)} 上凹向下,在 ${I(R`(2, \infty)`)} 上凹向上。</p>
      <p><b>拐点</b>是指 ${I('f')} 连续且凹凸性发生改变的点:这里是 ${I(`(${M.INFL[0]}, ${M.INFL[1]})`)}。曲线与切线之间的阴影区域在经过该点时会翻到另一侧。</p>
      <p>仅有 ${I(R`f''(c) = 0`)} 是不够的。对于 ${I("y = x^4")},${I(R`y''(0) = 0`)},但 ${I(R`y'' = 12x^2 \ge 0`)} 在两侧都成立:全程凹向上,没有拐点。和极值一样,要看<b>符号是否改变</b>。</p>`,
    cam: { target: [SC.conc, 5.0, 0], az: -6, el: 4, dist: 35 }, lit: 'concNow', look: {}, scene: 'conc',
    fig: "先下凹,再上凹",
  },
  {
    kicker: '5.7', title: "二阶导数检验", sub: "帽形还是杯形",
    body: `
      <p class="lede">当 ${I(R`f'(c) = 0`)} 时,由图像的弯曲方向来判断:如果 ${I(R`f''(c) < 0`)},图像呈帽形,${I('f(c)')} 是相对极大值;如果 ${I(R`f''(c) > 0`)},图像呈杯形,是相对极小值。</p>
      ${D(R`\begin{aligned} f''(1) &= ${M.d2f(1)} < 0 &&\Rightarrow \text{max} \\ f''(3) &= ${M.d2f(3)} > 0 &&\Rightarrow \text{min} \end{aligned}`)}
      <p>所以 ${I(`f(1) = ${M.f(1)}`)} 是相对极大值,${I(`f(3) = ${M.f(3)}`)} 是相对极小值。</p>
      <p>红色抛物线与该点具有相同的高度、斜率和二阶导数。在 ${I(R`f'' < 0`)} 的地方它开口向下,在 ${I(R`f'' > 0`)} 的地方开口向上,并平贴在峰顶上。</p>
      <p>如果 ${I(R`f''(c) = 0`)},这个检验无法给出结论。对于第 5.4 页上的 ${I('g')},${I(R`g''(0) = 0`)} 且 ${I("x = 0")} 并不是极值点,而 ${I('x^4')} 有 ${I(R`y''(0) = 0`)},并且有极小值。这时要回到一阶导数检验。</p>
      <p>如果一个连续函数在某区间上只有一个临界点,且它是相对极值,那么它也是该区间上的绝对极值。最优化问题会用到这一点。</p>`,
    cam: { target: [SC.sdt, 3.1, 0], az: 6, el: 5, dist: 25 }, lit: 'sdtNow', look: {}, scene: 'sdt',
    fig: "相匹配的抛物线",
  },
  {
    kicker: '5.8', title: "画出 f、f′ 和 f″", sub: "一张表,三张图",
    body: `
      <p class="lede">每个图像都是上一个图像的斜率。把它们的符号放进一张表里,${I('f')} 的形状就清楚了。</p>
      <table class="data">
        <tr><th></th><th>${I(R`f'`)}</th><th>${I(R`f''`)}</th><th>${I('f')}</th></tr>
        <tr><td>${I("x < 1")}</td><td>+</td><td>−</td><td>上升,凹向下</td></tr>
        <tr><td>${I("1 < x < 2")}</td><td>−</td><td>−</td><td>下降,凹向下</td></tr>
        <tr><td>${I("2 < x < 3")}</td><td>−</td><td>+</td><td>下降,凹向上</td></tr>
        <tr><td>${I("x > 3")}</td><td>+</td><td>+</td><td>上升,凹向上</td></tr>
      </table>
      <p>把各个特征沿列对齐:</p>
      <ul class="rules">
        <li>${I(R`f'`)} 的零点且变号 ↔ ${I('f')} 的极值点</li>
        <li>${I(R`f'`)} 的极值点(${I(R`f''`)} 的零点且变号)↔ ${I('f')} 的拐点</li>
        <li>${I(R`f'`)} 为正 ↔ ${I('f')} 上升;${I(R`f'`)} 上升 ↔ ${I('f')} 凹向上</li>
      </ul>
      <p>根据 ${I('f')} 画 ${I(R`f'`)} 的草图:先标出 ${I('f')} 平坦的位置(零点),再标出它最陡的位置(${I(R`f'`)} 的峰和谷)。</p>`,
    cam: { target: [SC.stack, 6.9, 0], az: 0, el: 3, dist: 48 }, lit: 'stackD', look: {}, scene: 'stack',
    fig: "f、f′ 和 f″",
  },
  {
    kicker: '5.9', title: "由 f′ 读出 f", sub: "只有导数时怎么办",
    body: `
      <p class="lede">AP 题目常常只给出导数的图像。${I('p')} 在哪里上升、在哪里弯曲,都能从中读出来;只有 ${I('p')} 的高度还需要一个值,这里是 ${I(`p(0) = ${M.P0}`)}。</p>
      ${D(R`p'(x) = \tfrac14\,x(x - 3)^2`)}
      <ul class="rules">
        <li>${I("x < 0")} 时 ${I(R`p' < 0`)},之后 ${I(R`p' > 0`)},除了 ${I(R`p'(3) = 0`)}:${I('p')} 先减后增。</li>
        <li>在 ${I("x = 0")} 处,${I(R`p'`)} 由 − 变为 +:相对极小值。</li>
        <li>在 ${I("x = 3")} 处,${I(R`p'`)} 触及零但不穿过:没有极值。</li>
        <li>${I(R`p'`)} 在 ${I(R`(-\infty, 1)`)} 和 ${I(R`(3, \infty)`)} 上递增:${I('p')} 在那里凹向上,在 ${I('(1, 3)')} 上凹向下。</li>
        <li>${I(R`p'`)} 在 ${I("x = 1")} 处取最大值,在 ${I("x = 3")} 处取最小值:${I('p')} 在这两处都有拐点。</li>
      </ul>
      <p>所以 ${I("x = 3")} 处的平坦点不是峰顶,而是切线水平的拐点。${I('p')} 上的红色切线的斜率,始终等于 ${I(R`p'`)} 上红点所示的值。</p>`,
    cam: { target: [SC.read, 4.8, 0], az: 6, el: 4, dist: 34 }, lit: 'readKey', look: {}, scene: 'read',
    fig: "已知 p′,求 p",
  },
  {
    kicker: '5.10', title: "优化问题简介", sub: "要使一个量最大",
    body: `
      <p class="lede">最优化问题要求某个量的最大值或最小值。把它写成一个变量的函数,求出该变量的定义域,再用候选点检验。</p>
      <p>农夫有 ${M.FENCE} m 长的围栏,要沿河围出一块矩形;靠河的一边不需要围栏。把与河相接的两条边记为 ${I('x')}。与河相对的边用剩下的长度,即 ${I(R`${M.FENCE} - 2x`)}:</p>
      ${D(R`A(x) = x(${M.FENCE} - 2x) = ${M.FENCE}x - 2x^2`)}
      <p>其中 ${I(R`0 \le x \le ${M.FENCE / 2}`)}。则</p>
      ${D(R`A'(x) = ${M.FENCE} - 4x = 0 \implies x = ${M.FX}`)}
      <table class="data">
        <tr><th>${I('x')}(m)</th><td>0</td><td>${M.FX}</td><td>${M.FENCE / 2}</td></tr>
        <tr><th>${I('A')}(m²)</th><td>0</td><td>${M.FAREA}</td><td>0</td></tr>
      </table>
      <p>面积最大的田地是 ${M.FX} m × ${M.FENCE - 2 * M.FX} m,即 ${M.FAREA} m²。注意沿河的那条边是其他边的两倍。田地和图上的点一起移动。</p>`,
    cam: { target: [SC.fence, 1.4, 0.4], az: -6, el: 26, dist: 31 }, lit: 'field', look: {}, scene: 'fence',
    fig: `${M.FENCE} m 围栏`,
  },
  {
    kicker: '5.11', title: "解优化问题", sub: "无盖盒子",
    body: `
      <p class="lede">一张 ${M.SHEET} cm 见方的正方形薄片,从四个角各剪去边长为 ${I('x')} 的小正方形,再把四边折起,做成一个无盖的盒子。哪个 ${I('x')} 的盒子容积最大?</p>
      <p>底面边长是 ${I(R`${M.SHEET} - 2x`)},高是 ${I('x')},所以</p>
      ${D(R`V(x) = x(${M.SHEET} - 2x)^2, \quad 0 \le x \le ${M.SHEET / 2}`)}
      <p>由乘积法则和链式法则,</p>
      ${D(R`\begin{aligned} V'(x) &= (${M.SHEET} - 2x)^2 - 4x(${M.SHEET} - 2x) \\ &= (${M.SHEET} - 2x)(${M.SHEET} - 6x) \end{aligned}`)}
      <p>${I(R`V' = 0`)} 在 ${I(`x = ${M.BX}`)} 处成立,${I(`x = ${M.SHEET / 2}`)} 是端点。候选点:</p>
      <table class="data">
        <tr><th>${I('x')}(cm)</th><td>0</td><td>${M.BX}</td><td>${M.SHEET / 2}</td></tr>
        <tr><th>${I('V')}(cm³)</th><td>0</td><td>${M.BVOL}</td><td>0</td></tr>
      </table>
      <p>最大的盒子:深 ${M.BX} cm,底面是边长 ${M.SHEET - 2 * M.BX} cm 的正方形,容积 ${M.BVOL} cm³。作为检验,${I(R`V' > 0`)} 在 ${I(`x = ${M.BX}`)} 之前,${I(R`V' < 0`)} 在其之后,所以它是唯一的相对极大值,因此也是绝对最大值。</p>
      <p>太浅,盒子就成了托盘;太深,底面就没了。</p>`,
    cam: { target: [SC.box, 2.6, -0.8], az: -18, el: 20, dist: 31 }, lit: 'box', look: {}, scene: 'box',
    fig: "最大的无盖盒子",
  },
  {
    kicker: '5.12', title: "隐式关系", sub: "不用 y = f(x) 求切线与极值",
    body: `
      <p class="lede">像 ${I(R`x^2 - xy + y^2 = ${M.K}`)} 这样的曲线不是某个函数的图像,但隐函数求导仍然能给出它的斜率,而斜率仍然能找出它的水平切线点和垂直切线点。</p>
      ${D(R`2x - y - xy' + 2yy' = 0`)}
      ${D(R`\frac{dy}{dx} = \frac{y - 2x}{2y - x}`)}
      <p><b>水平切线</b>:分子为 0,所以 ${I("y = 2x")}。代入得 ${I(R`x^2 - 2x^2 + 4x^2 = 3`)},所以 ${I(R`x = \pm 1`)}:(1, 2) 和 (−1, −2)。</p>
      <p><b>垂直切线</b>:分母为 0(且分子不为 0),所以 ${I("x = 2y")}:${I(R`y = \pm1`)},在 (2, 1) 和 (−2, −1) 处。</p>
      <p>(1, 2) 是最高点吗?用商法则再对 ${I(R`\frac{dy}{dx}`)} 求一次导。在 (1, 2) 处 ${I(R`y'`)} 和 ${I("y - 2x")} 都为 0,所以只剩一项:</p>
      ${D(R`\frac{d^2y}{dx^2} = \frac{(y' - 2)(2y - x)}{(2y - x)^2}`)}
      ${D(R`= \frac{(0 - 2)(4 - 1)}{(4 - 1)^2} = ${M.d2yTop < 0 ? '-' : ''}\tfrac{${Math.round(Math.abs(M.d2yTop) * 3)}}{3}`)}
      <p>呈帽形:${I('y')} 在那里有相对极大值 2,这就是二阶导数检验,用在了一条曲线上。</p>`,
    cam: { target: [SC.impl, 0, 0], az: -6, el: 5, dist: 27 }, lit: 'implNow', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3",
  },
];

const at = (fn, x) => `${f2(fn(x))}`;
const now = (name, x, fn, dfn) => [[name, f2(x)], ['height', at(fn, x)], ['slope', at(dfn, x)]];
export const PLATES = {
  stackF: { text: `函数 f(x) = x³ − 6x² + 9x + 1。它上升到相对极大值 (${M.MAX[0]}, ${M.MAX[1]}),下降到相对极小值 (${M.MIN[0]}, ${M.MIN[1]}),并在 (${M.INFL[0]}, ${M.INFL[1]}) 处改变凹凸性。`, facts: s => now('x', M.stackX(s.c), M.f, M.df) },
  stackD: { text: "f′ 是 f 的斜率。在 f 平坦处(x = 1, 3)它为零,在 f 上升处为正,在 f 下降处为负。它的最低点在 x = 2,也就是 f 下降最快的地方:拐点。", facts: s => [['x', f2(M.stackX(s.c))], ['f′(x)', at(M.df, M.stackX(s.c))], ["所以 f 是", M.df(M.stackX(s.c)) > 0 ? 'increasing' : 'decreasing']] },
  stackDD: { text: "f″ 是 f′ 的斜率。在 2 的左侧为负,此处 f 向下凹;在右侧为正,f 向上凹。", facts: s => [['x', f2(M.stackX(s.c))], ['f″(x)', at(M.d2f, M.stackX(s.c))], ["所以 f 是", M.d2f(M.stackX(s.c)) > 0 ? "上凹" : "下凹"]] },
  stackNow: { text: "三张图取同一个 x。f 上红色切线的斜率等于 f′ 上圆点的高度;f′ 上蓝色切线的斜率等于 f″ 上圆点的高度。", facts: s => { const x = M.stackX(s.c); return [['x', f2(x)], ['f(x)', at(M.f, x)], ['f′(x)', at(M.df, x)], ['f″(x)', at(M.d2f, x)]]; } },
  mvtF: { text: "f 是多项式,所以它在 [0, 4] 上连续,在 (0, 4) 内可导:可以应用中值定理。", facts: () => [['f(0)', `${M.f(0)}`], ['f(4)', `${M.f(4)}`]] },
  secant: { text: `割线连接区间的两个端点。它的斜率就是平均变化率,(${M.f(M.MB)} − ${M.f(M.MA)})/(${M.MB} − ${M.MA}) = ${M.MS}。`, facts: () => [["平均变化率", `${M.MS}`]] },
  mvtC: { text: "在这两个点上,瞬时变化率等于平均变化率:f′(c) = 1。定理保证至少有一个这样的点;这个 f 有两个。", facts: () => M.MC.map((c, i) => [`c${i + 1}`, `${f2(c, 3)}:f′ = ${f2(M.df(c), 3)}`]) },
  rolle: { text: "罗尔定理:f(0) = f(3) = 1,所以在 (0, 3) 内某处切线是水平的。它在 x = 1,也就是峰顶。", facts: () => [['f(0) = f(3)', `${M.f(0)}`], ['f′(1)', `${M.df(1)}`]] },
  mvtTan: { text: "切线在区间上滑动。它的斜率时升时降;有两次恰好等于割线的斜率,此时它与蓝线平行。", facts: s => { const x = M.mvtX(s.c); return [['x', f2(x)], ['f′(x)', f2(M.df(x))], ["割线斜率", `${M.MS}`]]; } },
  interval: { text: `在闭区间 [${M.EA}, ${M.EB}] 上,f 连续,所以最值定理保证存在绝对最大值和最小值。它们出现在端点和临界点之中。`, facts: () => M.ECAND.map(([x, y]) => [`f(${x})`, g(y)]) },
  outside: { text: "在区间之外,f 继续变化:向右无界上升,向左无界下降,所以在全体实数上它没有绝对最大值或最小值。", facts: () => [['f(−0.5)', g(M.f(-0.5))], ['f(4.5)', g(M.f(4.5))]] },
  crit: { text: "临界点:定义域内 f′ = 0(或 f′ 不存在)的点。这里 f′ = 3(x − 1)(x − 3),在 1 和 3 处为零。两者都是相对极值;在这个区间上,它们也是绝对极值。", facts: () => [['f′(1)', `${M.df(1)}`], ['f(1)', `${M.f(1)}`], ['f′(3)', `${M.df(3)}`], ['f(3)', `${M.f(3)}`]] },
  level: { text: "一条水平线从上向下穿过区间。它与图像相交的第一个高度是绝对最大值;最后一个是绝对最小值。", facts: s => { const y = M.evtY(s.c); return [["y 处的直线", f2(y)], ["与图像相交", y <= M.f(M.C1) && y >= M.f(M.C2) ? 'yes' : 'no']]; } },
  incr: { text: "当 f′ > 0(坐标轴上方的蓝色区域)时,f 递增(蓝色曲线)。", facts: () => [['f′(0)', `${M.df(0)}`], ['f′(4)', `${M.df(4)}`]] },
  decr: { text: "当 f′ < 0(坐标轴下方的红色区域)时,f 递减(红色曲线)。", facts: () => [['f′(2)', `${M.df(2)}`]] },
  incD: { text: "f′(x) = 3(x − 1)(x − 3) 在 1 和 3 处为零,符号只可能在这两处改变。每个区间取一个试验值就能确定符号。", facts: s => [['x', f2(M.incX(s.c))], ['f′(x)', at(M.df, M.incX(s.c))]] },
  incNow: { text: "f 的切线和 f′ 上的圆点取同一个 x。切线向上,圆点在轴上方;切线向下,圆点在轴下方。", facts: s => { const x = M.incX(s.c), d = M.df(x); return [['x', f2(x)], ['f′(x)', f2(d)], ["f 是", d > 0 ? 'increasing' : 'decreasing']]; } },
  fdtG: { text: "g(x) = (x⁴ − 4x³)/9。下降时为红色,上升后为蓝色。它有两个平坦点,但只有一个极值。", facts: s => now('x', M.fdtX(s.c), M.g, M.dg) },
  fdtD: { text: "g′(x) = 4x²(x − 3)/9。因子 x² 的符号不变,所以 g′ 在 0 处碰到零后仍为负;因子 (x − 3) 使符号在 3 处翻转。", facts: s => [['x', f2(M.fdtX(s.c))], ['g′(x)', at(M.dg, M.fdtX(s.c))]] },
  shelf: { text: "在 x = 0 处切线是水平的,但 g′ 在两侧都为负:g 持续下降,经过一个平坦的台阶。这是临界点,不是极值点。", facts: () => [['g′(−1)', g(M.dg(-1))], ['g′(0)', '0'], ['g′(1)', g(M.dg(1))]] },
  fdtMin: { text: "在 x = 3 处,g′ 由负变正:g 不再下降,开始上升。这是相对最小值,g(3) = −3。", facts: () => [['g′(2)', g(M.dg(2))], ['g′(3)', '0'], ['g′(4)', g(M.dg(4))], ['g(3)', g(M.g(3))]] },
  fdtNow: { text: "g 的切线和 g′ 上的圆点取同一个 x。", facts: s => now('x', M.fdtX(s.c), M.g, M.dg) },
  candH: { text: "h(x) = x − 2 sin x,x 在 [0, π] 上:先下降,再上升。它在闭区间上连续,所以绝对极值存在。", facts: s => now('x', M.candX(s.c), M.h, M.dh) },
  candidates: { text: "三个候选点:端点 0 和 π,以及 h′ = 0 的临界点 π/3。比较各点的高度;最大的和最小的胜出。", facts: () => [['h(0)', f2(M.h(0), 3)], ['h(π/3)', f2(hmin, 3)], ['h(π)', f2(M.h(Math.PI), 3)]] },
  candNow: { text: "切线只在 π/3 处是平的。在右端点处它仍在陡峭地上升,但最大值恰好就在那里。", facts: s => now('x', M.candX(s.c), M.h, M.dh) },
  concF: { text: "f 向下凹(f″ < 0)处为红色,向上凹(f″ > 0)处为蓝色。", facts: s => { const x = M.concX(s.c); return [['x', f2(x)], ['f″(x)', at(M.d2f, x)], ['concave', M.d2f(x) > 0 ? 'up' : 'down']]; } },
  inflect: { text: `在 (${M.INFL[0]}, ${M.INFL[1]}) 处 f″ 变号,所以凹凸性翻转。这里也是 f′ 最小的地方:f 在此处下降得最快。`, facts: () => [['f″(2)', `${M.d2f(2)}`], ['f′(2)', `${M.df(2)}`]] },
  concD: { text: "f″(x) = 6x − 12:在 2 的左侧为负,右侧为正。", facts: s => [['x', f2(M.concX(s.c))], ['f″(x)', at(M.d2f, M.concX(s.c))]] },
  concNow: { text: "阴影部分位于曲线与切线之间。向上凹时,曲线在切线上方(蓝色);向下凹时,在切线下方(红色)。", facts: s => { const x = M.concX(s.c); return [['x', f2(x)], ['f″(x)', at(M.d2f, x)], ["曲线", M.d2f(x) > 0 ? "在切线上方" : "在切线下方"]]; } },
  sdtF: { text: "f 在 1 和 3 处有临界点,此处 f′ = 0。二阶导数检验只凭弯曲方向就能判断每个点。", facts: () => [['f″(1)', `${M.d2f(1)}`], ['f″(3)', `${M.d2f(3)}`]] },
  sdtCrit: { text: "在 x = 1 处,f″ < 0:像帽子,所以是相对最大值。在 x = 3 处,f″ > 0:像杯子,是相对最小值。", facts: () => [['f(1)', `${M.f(1)} (max)`], ['f(3)', `${M.f(3)} (min)`]] },
  sdtNow: { text: "红色抛物线在圆点处与 f 的高度、斜率和二阶导数都相同:q(x) = f(a) + f′(a)(x − a) + ½f″(a)(x − a)²。它的开口方向由 f″ 的符号决定。", facts: s => { const x = M.sdtX(s.c); return [['a', f2(x)], ['f′(a)', at(M.df, x)], ['f″(a)', at(M.d2f, x)], ['opens', M.d2f(x) > 0 ? 'up' : 'down']]; } },
  readD: { text: "p′(x) = x(x − 3)²/4 的图像。在轴下方 p 下降;在轴上方 p 上升。p′ 上升处,p 向上凹;p′ 下降处,p 向下凹。", facts: s => [['x', f2(M.readX(s.c))], ['p′(x)', at(M.dp, M.readX(s.c))]] },
  readF: { text: "p 从左到右绘制,始终沿着 p′ 给出的斜率前进,起点是 p(0) = 1。每一处转折和弯曲都由 p′ 决定。", facts: s => now('x', M.readX(s.c), M.p, M.dp) },
  readKey: { text: "x = 0:p′ 由负变正,p 有相对最小值。x = 1:p′ 达到峰值,所以 p 由向上凹变为向下凹。x = 3:p′ 降到零后又回升,所以 p 有一个平坦的拐点,不是极值点。", facts: () => [['p′(0)', '0'], ['p′(1)', f2(M.dp(1))], ['p′(3)', '0'], ["p″(1), p″(3)", '0, 0']] },
  readNow: { text: "p′ 上的圆点和 p 的切线取同一个 x:一个的高度就是另一个的斜率。", facts: s => now('x', M.readX(s.c), M.p, M.dp) },
  river: { text: "河流围住一边,所以只有三边需要围栏。", facts: () => [['fence', `${M.FENCE} m`]] },
  field: { text: `两条边长为 x,一条边长为 ${M.FENCE} − 2x。面积 x(${M.FENCE} − 2x) 在 x 的两个极端处都为零,在中间最大。`, facts: s => { const x = M.fenceX(s.c); return [['x', `${f2(x, 1)} m`], ["另一侧", `${f2(M.FENCE - 2 * x, 1)} m`], ['area', `${f2(M.area(x), 0)} m²`]]; } },
  fence: { text: `不论怎样划分这 ${M.FENCE} m,都有 2x + (${M.FENCE} − 2x) = ${M.FENCE}。这个约束把两个未知数变成了一个。`, facts: s => { const x = M.fenceX(s.c); return [['sides', `2 × ${f2(x, 1)} m`], ['front', `${f2(M.FENCE - 2 * x, 1)} m`]]; } },
  areaGraph: { text: `A(x) = ${M.FENCE}x − 2x² 是开口向下的抛物线。它的切线在 x = ${M.FX} 处是平的,也就是顶点:${M.FAREA} m²。`, facts: s => { const x = M.fenceX(s.c); return [['x', `${f2(x, 1)} m`], ['A(x)', `${f2(M.area(x), 0)} m²`], ["A′(x)", `${f2(M.darea(x), 1)} m²/m`]]; } },
  sheet: { text: `这是 ${M.SHEET} cm 的方形薄板,从每个角剪去一个边长为 x 的红色正方形。剩下的部分折起:x 成为高,${M.SHEET} − 2x 成为底边。`, facts: s => [['x', `${f2(M.boxX(s.c), 2)} cm`]] },
  box: { text: "这个盒子:底面为 (30 − 2x) × (30 − 2x),高为 x。浅盒子底大高小;深盒子则相反。", facts: s => { const x = M.boxX(s.c); return [['x', `${f2(x)} cm`], ['base', `${f2(M.SHEET - 2 * x)} cm`], ['volume', `${f2(M.vol(x), 0)} cm³`]]; } },
  volGraph: { text: `V(x) = x(30 − 2x)²。它的切线在 x = ${M.BX} 处是平的(最大值,${M.BVOL} cm³),在 x = 15 处也是平的,而此时盒子没有底面。`, facts: s => { const x = M.boxX(s.c); return [['x', `${f2(x)} cm`], ['V(x)', `${f2(M.vol(x), 0)} cm³`], ['V′(x)', `${f2(M.dvol(x), 1)} cm³/cm`]]; } },
  implC: { text: "x² − xy + y² = 3,一个倾斜的椭圆。没有单个 y = f(x) 能画出它,但隐函数求导能给出它在每一点的斜率。", facts: s => { const [x, y] = M.ICURVE(M.implTh(s.c)); return [['point', `(${f2(x)}, ${f2(y)})`], ["x² − xy + y²", f2(M.F(x, y))]]; } },
  implH: { text: "水平切线出现在 dy/dx = 0 处:y − 2x = 0。直线 y = 2x 与曲线交于 (1, 2),即最高点,和 (−1, −2),即最低点。", facts: () => [["在 (1, 2) 处", "dy/dx = 0"], ['d²y/dx²', "−2/3:极大值"]] },
  implV: { text: "垂直切线出现在分母 2y − x = 0 处(且分子不为零):直线 x = 2y 与曲线交于 (2, 1) 和 (−2, −1),即最右点和最左点。", facts: () => [["在 (2, 1) 处", "dy/dx 不存在"], ["分子 y − 2x", `${M.VR[1] - 2 * M.VR[0]}`]] },
  implNow: { text: "一个点带着它的切线沿曲线运动。斜率 (y − 2x)/(2y − x) 在顶部和底部为 0,在两侧趋于无穷大。", facts: s => { const [x, y] = M.ICURVE(M.implTh(s.c)), d = 2 * y - x; return [['point', `(${f2(x)}, ${f2(y)})`], ['dy/dx', Math.abs(d) < 0.02 ? 'vertical' : f2(M.slope(x, y))]]; } },
};
