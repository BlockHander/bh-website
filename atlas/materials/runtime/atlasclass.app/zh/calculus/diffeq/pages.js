// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const E5 = M.EULER, eu = h => M.euler(h).at(-1)[1];
const eRow = i => { const [x, y] = E5[i], s = M.F(x, y); return `<tr><td>${f(x, 1)}</td><td>${f(y, 3)}</td><td>${f(s, 3)}</td><td>${f(M.H * s, 3)}</td></tr>`; };

export const PAGES = [
  {
    kicker: "第 7 章", title: "微分方程", sub: "变化率如何决定函数",
    body: `
      <p class="lede">微分方程用量本身来表示该量变化的快慢。解方程就是找出按这种方式变化的函数。</p>
      <p>图中是湖中鱼群数量的方程:</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = ${M.KL}\,P\left(1 - \frac{P}{${M.L}}\right)`)}</div>
      <p>在每个点 (<i>t</i>, <i>P</i>) 处它给出一个斜率,用一小段线段表示。每个解都沿着这些线段走。湖中放养 ${M.COVER_P0.slice(0, 3).join(', ')} 或 ${M.COVER_P0[3]} 条鱼,最终都会达到同样的规模 ${M.L},而无需解任何方程。</p>
      <p>本章先由文字写出这类方程(7.1),检验给出的解(7.2),把它们画出来(7.3、7.4),沿着它们逐步推进(7.5),精确求解(7.6、7.7),并研究两个最重要的模型:指数增长和逻辑斯蒂增长(7.8、7.9)。</p>`,
    cam: cam('cover', 19, { az: 24, el: 13, dx: 0.4 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "沿着斜率场的解",
  },
  {
    kicker: '7.1', title: "用微分方程建模", sub: "把一句关于变化率的话写成方程",
    body: `
      <p class="lede">“咖啡冷却的速率与它比室温高出多少成正比。”这句话就是一个微分方程。</p>
      <p>速率是 <i>dT</i>/<i>dt</i>;比室温高出多少是 <i>T</i> − ${M.ROOM};成正比意味着乘以常数,因为热咖啡在变冷,所以常数为负:</p>
      <div class="eq">${tex(String.raw`\frac{dT}{dt} = -k\,(T - ${M.ROOM})`)}</div>
      <p>取 <i>k</i> = 每分钟 ${M.KC},无需知道 <i>T</i>(<i>t</i>),就能得到任意温度下的速率。红色切线的斜率始终是蓝色间距的 −${M.KC} 倍。</p>
      <table class="data">
        <tr><th><i>T</i> (°C)</th>${[90, 55, 30, 20].map(T => `<td>${T}</td>`).join('')}</tr>
        <tr><th><i>dT</i>/<i>dt</i> (°C/min)</th>${[90, 55, 30, 20].map(T => `<td>${f(M.coffeeRate(T), 1)}</td>`).join('')}</tr>
      </table>
      <p>同样,“与 √<i>y</i> 成正比”就是 <i>dy</i>/<i>dt</i> = <i>k</i>√<i>y</i>,“同时与 <i>y</i> 和 100 − <i>y</i> 成正比”就是 <i>ky</i>(100 − <i>y</i>)。</p>`,
    cam: cam('coffee', 19, { az: -8 }), lit: 'tangent', look: {}, scene: 'coffee',
    fig: "dT/dt = −0.1(T − 20)",
  },
  {
    kicker: '7.2', title: "验证解", sub: "代入,两边必须相等",
    body: `
      <p class="lede">如果把一个函数代入方程后,两边在区间内每个 <i>x</i> 处都相等,它就是解。只在一点相等是不够的。</p>
      <p>在 <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i> 中检验 <i>y</i> = <i>x</i> − 1 + 2<i>e</i><sup>−<i>x</i></sup>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \frac{dy}{dx} &= 1 - 2e^{-x} \\ x - y &= x - (x - 1 + 2e^{-x}) \\ &= 1 - 2e^{-x} \end{aligned}`)}</div>
      <p>两边相等,所以它是解,而 <i>y</i>(0) = ${M.Y0} 把它选了出来。再看 <i>y</i> = <i>x</i> + 2<i>e</i><sup>−<i>x</i></sup>:它的导数相同,为 1 − 2<i>e</i><sup>−<i>x</i></sup>,但 <i>x</i> − <i>y</i> = −2<i>e</i><sup>−<i>x</i></sup>。两者处处相差 1:不是解。</p>
      <p>在图中,每条曲线都带有它的切线(红色,即它实际的斜率)和一段斜率为 <i>x</i> − <i>y</i> 的线段(蓝色,即方程要求的斜率)。在解上,两者重合。</p>
      <p>二阶导数同理:<i>y</i> = sin 2<i>x</i> 给出 <i>y</i>″ = −4 sin 2<i>x</i> = −4<i>y</i>,所以它是 <i>y</i>″ = −4<i>y</i> 的解。</p>`,
    cam: cam('verify', 17.5, { az: -6 }), lit: 'deSlopes', look: {}, scene: 'verify',
    fig: "斜率与 x − y 相符吗?",
  },
  {
    kicker: '7.3', title: "画斜率场", sub: "方程,逐点画出",
    body: `
      <p class="lede">微分方程给出每个点处的斜率。在网格的每个点上画一小段具有该斜率的线段,得到的就是斜率场。</p>
      <p>对于 <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>,在各点处计算:</p>
      <table class="data">
        <tr><th>(<i>x</i>, <i>y</i>)</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>(${f(x, 0)}, ${f(y, 0)})</td>`).join('')}</tr>
        <tr><th>斜率</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>${f(M.F(x, y), 0)}</td>`).join('')}</tr>
      </table>
      <p>用些捷径可以省力。沿任意直线 <i>x</i> − <i>y</i> = <i>c</i>,斜率处处相同:在 <i>y</i> = <i>x</i> 上每条线段都是水平的(虚线);向右一步,在 <i>y</i> = <i>x</i> − 1 上,斜率都是 1。向右移动斜率增大,向上移动斜率减小,所以左上方陡直下降,右下方陡直上升。</p>
      <p>如果方程只含 <i>x</i>,则每一列线段都平行;如果只含 <i>y</i>,则每一行都平行。</p>`,
    cam: cam('field', 17.5, { az: 8 }), lit: 'field', look: { trace: 0 }, scene: 'field',
    fig: "dy/dx = x − y 的斜率场",
  },
  {
    kicker: '7.4', title: "利用斜率场推理", sub: "顺着线段走",
    body: `
      <p class="lede">解曲线在经过的每一处都与斜率场相切。从一点出发,沿着线段走下去。</p>
      <p>从 (0, ${M.Y0}) 出发,斜率为 −1,所以曲线下降。它在与 <i>y</i> = <i>x</i> 相交处变平,即 (ln 2, ln 2) ≈ (${f(M.XMIN)}, ${f(M.YMIN)}),这是它的最低点,之后曲线上升。</p>
      <p>凹凸性也可由方程得出。两边对 <i>x</i> 求导,注意 <i>y</i> 依赖于 <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = 1 - \frac{dy}{dx} = 1 - x + y`)}</div>
      <p>在 (0, ${M.Y0}) 处,它等于 ${f(1 - 0 + M.Y0, 0)} &gt; 0:凹向上。在直线 <i>y</i> = <i>x</i> − 1 上方的每一点它都为正,所以这条线上方的每个解都是凹向上的,下方的每个解都是凹向下的。</p>
      <p>这条直线本身(蓝色)是一个解,而且随着 <i>x</i> 增大,其他每个解 <i>y</i> = <i>x</i> − 1 + <i>Ce</i><sup>−<i>x</i></sup> 都向它靠拢。</p>`,
    cam: cam('field', 17.5, { az: -8 }), lit: 'solution', look: { trace: 1 }, scene: 'trace',
    fig: "沿斜率场描出的解",
  },
  {
    kicker: "7.5 · BC", title: "欧拉法", sub: "沿切线一步步前进",
    body: `
      <p class="lede">当解无法精确求出时,就沿着它一步步走。从已知点出发,沿切线前进一小段距离 <i>h</i>,再在落点处重新计算斜率。其中 <i>x</i><sub><i>n</i>+1</sub> = <i>x</i><sub><i>n</i></sub> + <i>h</i>:</p>
      <div class="eq">${tex(String.raw`y_{n+1} = y_n + h \cdot f(x_n, y_n)`)}</div>
      <p>对 <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>,从 (0, ${M.Y0}) 出发,取 <i>h</i> = ${M.H}:</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>y</i></th><th>斜率 <i>x</i> − <i>y</i></th><th><i>h</i> · 斜率</th></tr>
        ${[0, 1, 2, 3].map(eRow).join('')}
        <tr><td>${f(E5[4][0], 1)}</td><td>${f(E5[4][1], 3)}</td><td></td><td></td></tr>
      </table>
      <p>所以 <i>y</i>(2) ≈ ${f(E5[4][1], 3)}。真值为 1 + 2<i>e</i><sup>−2</sup> = ${f(M.EXACT_E, 3)}。估计值偏低,因为解是凹向上的(7.4):每条切线都在曲线下方。</p>
      <p>步长减半为 ${M.HS[1]} 时得到 ${f(eu(M.HS[1]), 3)};取 ${M.HS[2]} 时得到 ${f(eu(M.HS[2]), 3)}。每减半一次,误差大约减半(蓝色)。</p>`,
    cam: cam('euler', 17, { az: 6 }), lit: 'euler', look: {}, scene: 'euler',
    fig: "欧拉法,h = 0.5、0.25、0.125",
  },
  {
    kicker: '7.6', title: "分离变量法", sub: "通解",
    body: `
      <p class="lede">如果 <i>dy</i>/<i>dx</i> 是 <i>x</i> 的函数与 <i>y</i> 的函数之积,就把所有含 <i>y</i> 的项与 <i>dy</i> 放在一边,所有含 <i>x</i> 的项与 <i>dx</i> 放在另一边,再对两边积分。</p>
      <p>解 <i>dy</i>/<i>dx</i> = <i>y</i> cos <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int \frac{dy}{y} &= \int \cos x\,dx \\ \ln|y| &= \sin x + C \\ y &= Ae^{\sin x} \end{aligned}`)}</div>
      <p>只需要一个常数:两边的常数可以合并为一个。取指数得 |<i>y</i>| = <i>e</i><sup><i>C</i></sup><i>e</i><sup>sin <i>x</i></sup>,其中 ± 与 <i>e</i><sup><i>C</i></sup> 合并为一个常数 <i>A</i>。</p>
      <p>两边除以 <i>y</i> 时假设了 <i>y</i> ≠ 0,所以要单独检验 <i>y</i> = 0:它也是一个解(<i>A</i> = 0)。</p>
      <p>求导检验:<i>Ae</i><sup>sin <i>x</i></sup> · cos <i>x</i> = <i>y</i> cos <i>x</i>。这就是<b>通解</b>:一族曲线,每个 <i>A</i> 对应一条。这里 <i>A</i> = <i>y</i>(0),因为 sin 0 = 0。</p>`,
    cam: cam('sep', 18, { az: -6 }), lit: 'sepLive', look: {}, scene: 'sep',
    fig: "y = Ae^(sin x),A 取多个值",
  },
  {
    kicker: '7.7', title: "特解", sub: "一条曲线,以及它所在的范围",
    body: `
      <p class="lede">初始条件从曲线族中选出一条曲线。积分之后,先求出常数,再解出 <i>y</i>。</p>
      <p>解 <i>dy</i>/<i>dx</i> = 2<i>xy</i>²,<i>y</i>(0) = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int y^{-2}\,dy &= \int 2x\,dx \\ -\frac{1}{y} &= x^2 + C \end{aligned}`)}</div>
      <p>当 <i>x</i> = 0 时,<i>y</i> = 1:−1 = 0 + <i>C</i>,所以 <i>C</i> = ${M.DOM_C}。于是 −1/<i>y</i> = <i>x</i>² − 1,从而</p>
      <div class="eq">${tex(String.raw`y = \frac{1}{1 - x^2}, \qquad -1 < x < 1`)}</div>
      <p>定义域很重要。解必须在包含初始点的<b>区间</b>上可导。公式在 <i>x</i> = ±1 处失效,所以特解只是中间那一段。灰色部分也满足方程,但渐近线把它们与 (0, 1) 隔开了。</p>`,
    cam: cam('dom', 19.5, { az: 6 }), lit: 'domSol', look: {}, scene: 'dom',
    fig: "y = 1/(1 − x²),在 −1 < x < 1 上",
  },
  {
    kicker: '7.8', title: "指数模型", sub: "dy/dt = ky",
    body: `
      <p class="lede">当一个量的变化率与它自身成正比时,解总是指数函数:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = ky \quad\Rightarrow\quad y = y_0\,e^{kt}`)}</div>
      <p>(分离变量:∫ <i>dy</i>/<i>y</i> = ∫ <i>k dt</i>,所以 ln|<i>y</i>| = <i>kt</i> + <i>C</i>。)<i>k</i> &gt; 0 表示增长,<i>k</i> &lt; 0 表示衰减。一份含 ${M.P0} 个细菌的培养物每 ${M.TD} 小时翻一番:</p>
      <div class="eq">${tex(String.raw`e^{${M.TD}k} = 2 \;\Rightarrow\; k = \frac{\ln 2}{${M.TD}} \approx ${f(M.KG, 4)}`)}</div>
      <p>10 小时后,<i>P</i> = ${M.P0}<i>e</i><sup>10<i>k</i></sup> = ${M.P0} · 2<sup>2.5</sup> ≈ ${Math.round(M.grow(10))}。当 <i>P</i> = ${4 * M.P0} 时,它以 <i>kP</i> = ${f(M.KG * 4 * M.P0, 1)} 个细菌每小时的速率增长:数量越大,增长越快。</p>
      <p>7.1 中的咖啡也符合这个模型:它的温差 <i>D</i> = <i>T</i> − ${M.ROOM} 满足 <i>dD</i>/<i>dt</i> = −${M.KC}<i>D</i>,所以 <i>T</i> = ${M.ROOM} + ${M.T0 - M.ROOM}<i>e</i><sup>−${M.KC}<i>t</i></sup>,10 分钟后为 ${f(M.coffee(10), 1)} °C。</p>`,
    cam: cam('exp', 18.5, { az: -6 }), lit: 'growTangent', look: {}, scene: 'exp',
    fig: "P = 500e^(kt),每 4 h 翻一番",
  },
  {
    kicker: "7.9 · BC", title: "逻辑斯谛模型", sub: "有上限的增长",
    body: `
      <p class="lede">真实的种群不可能永远指数增长。逻辑斯谛方程让增长在 <i>P</i> 接近环境容纳量 <i>L</i> 时放缓：</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = kP\left(1 - \frac{P}{L}\right)`)}</div>
      <p>不用求解，直接读它。<i>P</i> 很小时，它近似于 <i>kP</i>：指数增长。当 <i>P</i> → <i>L</i> 时，变化率 → 0。超过 <i>L</i> 后变化率为负，所以 <i>P</i> 会回落。<i>P</i> = 0 和 <i>P</i> = <i>L</i> 是常数解，并且对任意 <i>P</i>(0) &gt; 0，都有 <i>P</i> → <i>L</i>。</p>
      <p>作为 <i>P</i> 的函数，变化率是一条抛物线（见下），在两个零点正中间最高。所以增长在 <b><i>P</i> = <i>L</i>/2</b> 时最快，此处 <i>P</i>(<i>t</i>) 有拐点。</p>
      <p>一个湖最多容纳 <i>L</i> = ${M.L} 条鱼；<i>k</i> = ${M.KL} 每年；放养了 ${M.PL0} 条。增长最快时有 ${M.L / 2} 条鱼，此时每年增加 ${f(M.KL)} · ${M.L / 2}(1 − ½) = ${M.RMAX} 条鱼。由解 <i>P</i> = ${M.L}/(1 + ${M.AL}<i>e</i><sup>−${M.KL}<i>t</i></sup>) 可知，这发生在 <i>t</i> = ln ${M.AL}/${M.KL} ≈ ${f(M.TH)} 年时。</p>`,
    cam: cam('logiP', 29, { az: -6, dy: -2.2 }), lit: 'rateNow', look: {}, scene: 'logi',
    fig: "dP/dt = 0.6P(1 − P/1200)",
  },
];

const ff = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = s => {
  const ep = M.eulerPhase(s.c), pts = M.euler(ep.h);
  return { ep, pts, x: M.verifyX(s.c), xt: M.traceX(s.c), tc: M.coffeeT(s.c), tg: M.growT(s.c), tl: M.logiT(s.c) };
};
export const PLATES = {
  coverField: { text: `每条线段表示该点处的斜率 dP/dt。它只取决于 P,所以每一行线段都平行:在 P = 0 和 P = ${M.L} 处是水平的,在 P = ${M.L / 2} 处最陡,在 ${M.L} 以上则指向下方。`,
    facts: () => [['equation', `dP/dt = ${M.KL}P(1 − P/${M.L})`], ["P = 600 处的斜率", `每单位 t ${M.RMAX}`], ["P = 1400 处的斜率", ff(M.logiRate(1400), 1)]] },
  coverSols: { text: "四个解,对应四种初始大小。它们互不相交:每个点恰好有一个解经过。所有解最终都趋于环境容纳量。",
    facts: s => { const t = M.coverT(s.c); return [['t', ff(t)], ...M.COVER_P0.map(p => [`从 P(0) = ${p} 开始`, ff(M.logi(t, p), 0)])]; } },
  coverL: { text: `在直线 P = ${M.L} 上斜率为零,所以数量恰为 ${M.L} 的种群会一直保持不变:这是一个平衡解。低于它的种群上升到它,高于它的则下降到它。`,
    facts: () => [["P = L 时的 dP/dt", '0']] },
  coffeeCurve: { text: `咖啡在半小时内的温度变化。见 7.8:T = ${M.ROOM} + ${M.T0 - M.ROOM}e^(−${M.KC}t)。开始时降温快,接近室温时变慢。`,
    facts: s => { const t = at(s).tc; return [['t', `${ff(t, 1)} min`], ['T', `${ff(M.coffee(t), 1)} °C`]]; } },
  room: { text: `在 T = ${M.ROOM} 时,模型给出 dT/dt = 0:处于室温的咖啡会一直保持室温。曲线逼近这条直线,但永远达不到。`,
    facts: () => [['T', `${M.ROOM} °C`], ['dT/dt', '0']] },
  gap: { text: "T − 20,即比室温高出多少。模型说降温速率是它的 0.1 倍,所以随着差距缩小,降温也变慢。",
    facts: s => { const T = M.coffee(at(s).tc); return [["T − 20", `${ff(T - M.ROOM, 1)} °C`], ["× −0.1 = dT/dt", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  tangent: { text: "当前时刻的切线。它的斜率是 dT/dt,而微分方程仅凭温度就能给出这个斜率。",
    facts: s => { const t = at(s).tc, T = M.coffee(t); return [['t', `${ff(t, 1)} min`], ['T', `${ff(T, 1)} °C`], ["dT/dt = −0.1(T − 20)", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  good: { text: "这条曲线在其上每一点的斜率都等于 x − y,所以它是一个解。它也经过 (0, 1)。",
    facts: s => { const x = at(s).x, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))]]; } },
  bad: { text: "形状相同,但高出一个单位。它的斜率与解的斜率相同,但因为 y 大 1,x − y 就小 1。两边永远不相等。",
    facts: s => { const x = at(s).x, y = M.wrong(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))], ['difference', "恒为 1"]]; } },
  tangents: { text: "红色:每条曲线的切线,即它真实的斜率。两条曲线平行,所以两条切线斜率相同,为 1 − 2e^(−x)。",
    facts: s => { const x = at(s).x; return [['x', ff(x)], ["两者的斜率", ff(M.dsol(x))]]; } },
  deSlopes: { text: "蓝色:方程在相同点上所要求的斜率 x − y。在解上,它藏在红色切线里;在另一条曲线上,它指向错误的方向。",
    facts: s => { const x = at(s).x; return [["在解上", ff(M.F(x, M.sol(x)))], ["在候选函数上", ff(M.F(x, M.wrong(x)))], ["切线斜率", ff(M.dsol(x))]]; } },
  field: { text: "四十九条线段,位于从 −3 到 3 的每个整数点上。每条的斜率为 x − y。沿任意对角线 x − y = c,它们都互相平行。",
    facts: s => { const n = M.sketchCount(s.c), i = Math.min(n, M.SKETCH_N - 1), x = M.GRID[i % 7], y = M.GRID[6 - Math.floor(i / 7)]; return [['drawn', `${n} of ${M.SKETCH_N}`], ['at', `(${ff(x, 0)}, ${ff(y, 0)})`], ["斜率 x − y", ff(M.F(x, y), 0)]]; } },
  isocline: { text: "y = x 上的每个点斜率 x − y = 0,所以解只会在变平处穿过这条直线:也就是它们的最低点。",
    facts: () => [["其上的斜率", '0']] },
  straight: { text: "在 y = x − 1 上,斜率场的斜率为 x − (x − 1) = 1,而这条直线本身的斜率也是 1。所以这条直线是一个解,即 C = 0 的那个解,其他每个解都趋近于它。",
    facts: () => [['C', '0'], ['slope', "处处为 1"], ['d²y/dx²', '0']] },
  family: { text: "来自其他起点的解:y = x − 1 + Ce^(−x),取 C = 4 和 C = −1。蓝线上方的那条凹向上,下方的那条凹向下。",
    facts: () => [["C = 4", "y(0) = 3"], ["C = −1", "y(0) = −2"]] },
  solution: { text: "经过 (0, 1) 的解,已描出:与它遇到的每条线段都相切。它先下降,在 y = x 上变平,然后向 y = x − 1 上升。",
    facts: s => { const x = at(s).xt, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = x − y", ff(M.F(x, y))], ["d²y/dx² = 1 − x + y", ff(1 - x + y)]]; } },
  lowest: { text: "解与 y = x 相交处,斜率为 0。那里的二阶导数为 1 − 0 = 1 > 0,所以这是一个极小值。",
    facts: () => [["x = ln 2", ff(M.XMIN, 4)], ['y', ff(M.YMIN, 4)], ['dy/dx', '0'], ['d²y/dx²', '1']] },
  eField: { text: "与 7.3 相同的斜率场,淡淡显示。欧拉法在每一步、在它到达的点上读取一条线段。",
    facts: () => [['equation', "dy/dx = x − y"]] },
  exact: { text: `真实的解 y = x − 1 + 2e^(−x)。它在整个区间上凹向上,所以每一步切线都落在它的下方。`,
    facts: () => [['y(2)', ff(M.EXACT_E, 4)]] },
  euler: { text: "每个红色台阶沿其起点处的切线前进水平距离 h,然后重新读取斜率。步长越小,越贴近曲线。",
    facts: s => { const { ep, pts } = at(s), k = Math.min(Math.floor(ep.shown), ep.n), [x, y] = pts[k]; return [['h', `${ep.h}`], ["已画出的步骤", `${k} of ${ep.n}`], ['at', `(${ff(x, 3)}, ${ff(y, 3)})`], ["y(2) 的估计值", ff(pts[ep.n][1], 4)]]; } },
  table: { text: "表中的四步(h = 0.5)以灰色保留。它的折点就是表中的各行:(0, 1),(0.5, 0.5),(1, 0.5),(1.5, 0.75),(2, 1.125)。",
    facts: () => M.EULER.map(([x, y]) => [`x = ${x}`, `y ≈ ${y}`]) },
  error: { text: "x = 2 处真实值与估计值之间的差。h 每减半,它大约也减半。",
    facts: s => { const { ep, pts } = at(s); return [['h', `${ep.h}`], ['estimate', ff(pts[ep.n][1], 4)], ['true', ff(M.EXACT_E, 4)], ['error', ff(M.EXACT_E - pts[ep.n][1], 4)]]; } },
  sepField: { text: "dy/dx = y cos x 的方向场。在 x 轴(y = 0)上以及 cos x = 0 处(x = ±π/2, 3π/2, …)是水平的。",
    facts: () => [["水平处于", "y = 0,x = π/2 + nπ"]] },
  sepFamily: { text: "通解 y = Ae^(sin x),分别取 A = ±0.5, ±1, ±1.5 作图。每条曲线都是同一条波形的 A 倍,它们互不相交。",
    facts: () => [['A', '±0.5, ±1, ±1.5'], ['period', '2π']] },
  sepLive: { text: "曲线族中的一条,A 在其取值范围内连续变化。它与 y 轴相交处 y = A,因为 sin 0 = 0。A = 0 给出解 y = 0。",
    facts: s => { const A = M.sepC(s.c); return [["A = y(0)", ff(A)], ['highest', `x = π/2 处为 ${ff(A * Math.E)}`], ['lowest', `x = −π/2 处为 ${ff(A / Math.E)}`]]; } },
  domSol: { text: "特解:y = 1/(1 − x²) 中经过 (0, 1) 的那一段。当 x 趋近 ±1 时它无限增大,因此无法延伸到这两点之外。",
    facts: s => { const x = M.domX(s.c), y = M.domSol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = 2xy²", ff(2 * x * y * y)]]; } },
  outside: { text: "当 |x| > 1 时,同一个公式也满足 dy/dx = 2xy²,但这些部分与初始点不相连,所以不属于这个解。",
    facts: () => [["x = 2 时的 y", ff(M.domSol(2), 3)], ["是解的一部分吗?", 'no']] },
  asymptotes: { text: "当 1 − x² = 0 时解无定义。特解的区间止于 x = 0 两侧各自的第一个间断点。",
    facts: () => [['at', "x = −1 和 x = 1"], ['domain', "−1 < x < 1"]] },
  start: { text: "初始条件 y(0) = 1 确定常数:−1/1 = 0² + C,所以 C = −1。",
    facts: () => [['x', '0'], ['y', '1'], ['C', `${M.DOM_C}`.replace('-', '−')]] },
  growCurve: { text: `P = ${M.P0}e^(kt),其中 k = ln 2/${M.TD}。这是指数增长:相等的时间内增长的倍数相同。`,
    facts: s => { const t = at(s).tg; return [['t', `${ff(t, 1)} h`], ['P', ff(M.grow(t), 0)]]; } },
  doubling: { text: `每过 ${M.TD} 小时,P 翻一番,无论它多大:${M.P0}、${2 * M.P0}、${4 * M.P0}、${8 * M.P0}。倍增时间为 ln 2/k。`,
    facts: () => [["倍增时间", `${M.TD} h`], ["k = ln 2/4", ff(M.KG, 4)]] },
  growTangent: { text: "切线的斜率是 dP/dt = kP:与该点的高度成正比,所以曲线越高越陡。",
    facts: s => { const t = at(s).tg, P = M.grow(t); return [['P', ff(P, 0)], ["dP/dt = kP", `每小时 ${ff(M.KG * P, 1)}`]]; } },
  logiCurve: { text: `逻辑斯谛曲线:起初缓慢,在 P = ${M.L / 2} 时最快,然后趋于平缓,最终接近 ${M.L}。它呈 S 形,拐点在中间高度处。`,
    facts: s => { const t = at(s).tl; return [['t', `${ff(t)} years`], ['P', ff(M.logi(t), 0)]]; } },
  carrying: { text: `环境容纳量。当 P = ${M.L} 时 dP/dt = 0,所以当 t → ∞ 时,P 趋近这条线。`,
    facts: () => [['L', `${M.L}`], ["lim P(t)", `${M.L}`]] },
  half: { text: `容纳量的一半,即 ${M.L / 2} 条鱼。曲线在最陡处(蓝色)穿过它,此时 t = ln ${M.AL}/${M.KL}。`,
    facts: () => [['P', `${M.L / 2}`], ['t', `${ff(M.TH, 3)} years`], ['dP/dt', `${M.RMAX} fish/year`]] },
  logiTangent: { text: "当前时刻的切线。它的斜率为 kP(1 − P/L):两端都很小,在 L/2 处最大。",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`]]; } },
  rateCurve: { text: `dP/dt 对 P 的图像:抛物线 0.6P(1 − P/1200),在 P = 0 和 P = ${M.L} 处为零,在中点 P = ${M.L / 2} 处最高。`,
    facts: () => [['zeros', `P = 0,${M.L}`], ['max', `P = ${M.L / 2} 处为 ${M.RMAX}`]] },
  rateNow: { text: "红点表示当前的种群数量,在变化率抛物线上读取。随着 P 增大它向右移动:当 P < 600 时沿抛物线上升,之后下降。",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`], ["增长是", P < M.L / 2 ? "加速" : "减速"]]; } },
};
