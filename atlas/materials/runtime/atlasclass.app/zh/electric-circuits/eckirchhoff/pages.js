// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const L = M.LAD;

export const PAGES = [
  {
    kicker: "第 2 章", title: "基尔霍夫定律", sub: "节点上的电流,回路上的电压",
    body: `
      <p class="lede">欧姆定律描述一个元件。1845 年古斯塔夫·基尔霍夫提出的两条定律,描述元件如何连接:电荷不会在节点处堆积,能量也不会在沿闭合路径绕行一周时凭空增减。</p>
      <p>图中是本章反复用到的电路,一个<b>梯形电路</b>:一个 ${L.V} V 电源,然后串联 ${L.R1} Ω,再有 ${L.R2} Ω 接到地,${L.R3} Ω 横跨,以及 ${L.R4} Ω 接到地。它的节点电压(蓝色)分别为 ${g(M.V1)}、${g(M.V2)} 和 ${g(M.V3)} V。本章其余部分将说明如何求出它们。</p>
      <ul class="rules">
        <li><b>节点、支路与回路</b>:基本术语;</li>
        <li><b>基尔霍夫电流定律</b>(KCL)与<b>电压定律</b>(KVL);</li>
        <li><b>串联</b>与<b>并联</b>电阻,以及<b>分压器</b>与<b>分流器</b>;</li>
        <li>把网络化简成一个<b>等效电阻</b>,以及用于既非串联也非并联的网络的 <b>Δ–Y</b> 变换。</li>
      </ul>`,
    cam: cam('open', 15, { az: -8, el: 4 }), lit: 'opLadder', look: {}, scene: 'open',
    fig: "梯形电路",
  },
  {
    kicker: '2.1', title: "节点、支路与回路", sub: "描述电路如何连接的术语",
    body: `
      <p class="lede"><b>支路</b>是单个二端元件。<b>节点</b>是若干支路相连的点;由理想导线连在一起的所有部分,不论导线多长,都是同一个节点。<b>回路</b>是任何不经过同一节点两次的闭合路径。</p>
      <p>这个梯形电路有 <i>b</i> = ${M.COUNT.b} 条支路(电源和四个电阻)和 <i>n</i> = ${M.COUNT.n} 个节点:1、2、3,以及底部的导线,它们合起来算一个节点。选底部节点作<b>地</b>,即 0 V 的参考点。</p>
      <p>并不是每个回路都提供新的信息。<b>独立</b>回路的个数是</p>
      <div class="eq">${tex(String.raw`l = b - n + 1 = ${M.COUNT.b} - ${M.COUNT.n} + 1 = ${M.LOOPS}`)}</div>
      <p>在平面电路(能画成导线不交叉的电路)中,独立回路可以取作<b>网孔</b>,即图中空着的窗格:这里就是两个蓝色回路。绕整个梯形电路一圈的外圈回路是第三个回路,但它是两个网孔之和。</p>
      <p>所以这个梯形电路有 ${M.COUNT.n - 1} 个独立的节点方程(除参考节点外每个节点一个)和 ${M.LOOPS} 个独立的回路方程:一共 ${M.COUNT.b} 个,对应 ${M.COUNT.b} 个未知的支路电流,每个电流一个方程。</p>`,
    cam: cam('nodes', 15, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodes',
    fig: "它的节点、支路与网孔",
  },
  {
    kicker: '2.2', title: "基尔霍夫电流定律", sub: "流入节点的,等于流出节点的",
    body: `
      <p class="lede"><b>KCL:</b>流出任一节点的电流的代数和为零。等价地说,流入的电流等于流出的电流。</p>
      <div class="eq">${tex(String.raw`\sum_{k} i_k = 0`)}</div>
      <p>它成立是因为电荷守恒,而节点不能储存电荷。把流出的电流记为正、流入的记为负,在梯形电路的节点 2 处:</p>
      <div class="eq">${tex(String.raw`-${g(M.I1)} + ${g(M.I2)} + ${g(M.I3)} = 0`)}</div>
      <p>经过 ${L.R1} Ω 到来的 ${g(M.I1)} A 分成两路:${g(M.I2)} A 向下经过 ${L.R2} Ω,${g(M.I3)} A 继续经过 ${L.R3} Ω。图中,内圈的电荷流经 ${L.R2} Ω,外圈的电荷流经 ${L.R3} 和 ${L.R4} Ω;两股电荷共用电源和 ${L.R1} Ω。</p>
      <p>KCL 对围住电路某一部分的任何闭合曲面(<b>超节点</b>)同样成立:穿过边界的电流之和为零。把节点 2 和 3 一起围住,${g(M.I1)} A 流入,${g(M.I2)} + ${g(M.I3)} A 经 ${L.R2} 和 ${L.R4} Ω 流出。</p>
      <p>两个推论:<b>串联</b>的元件(一个接一个,中间的节点上没有别的支路)通过相同的电流;电流源不能与开路串联。</p>`,
    cam: cam('kcl', 15, { az: -6 }), lit: 'kclNode', look: {}, scene: 'kcl',
    fig: "节点 2 处汇聚的电流",
  },
  {
    kicker: '2.3', title: "基尔霍夫电压定律", sub: "沿任一回路绕行一周,电压之和为零",
    body: `
      <p class="lede"><b>KVL:</b>沿任一闭合回路,电压的代数和为零。</p>
      <div class="eq">${tex(String.raw`\sum_{k} v_k = 0`)}</div>
      <p>它成立是因为电压是电势差:沿回路走一圈,回到出发点,电势也相同。图中记录了蓝色行走者沿外圈回路顺时针走一圈时电势的变化:经过电源上升 ${L.V} V,然后经过每个电阻下降。</p>
      <div class="eq">${tex(String.raw`-${L.V} + ${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} = 0`)}</div>
      <p>每个电阻上的电压降为 <i>iR</i>:${g(M.I1)} A × ${L.R1} Ω = ${g(M.V1 - M.V2)} V,${g(M.I3)} A × ${L.R3} Ω = ${g(M.V2 - M.V3)} V,${g(M.I3)} A × ${L.R4} Ω = ${g(M.V3)} V。理想导线不增不减:图中沿导线的部分是平的。</p>
      <p>一条符号规则能保证求和不出错:绕行时,如果从某个元件的 − 端进入、从 + 端离开,就加上它的电压(电位升);如果先进入 + 端,就减去它的电压(电位降)。沿回路的两个方向绕行得到的是同一个方程,只差一个负号。</p>
      <p>两个推论:<b>并联</b>的元件(接在同样两个节点之间)电压相同;电压源不能接在短路两端。</p>`,
    cam: cam('kvl', 24, { az: 6, dx: -0.2 }), lit: 'kvlCurve', look: {}, scene: 'kvl',
    fig: "沿外圈回路绕行一周",
  },
  {
    kicker: '2.4', title: "串联电阻与分压器", sub: "电流相同,电压按比例分配",
    body: `
      <p class="lede">串联的电阻通过同一个电流 <i>i</i>,所以由 KVL 得 <i>v</i> = <i>iR</i><sub>1</sub> + <i>iR</i><sub>2</sub> + ⋯:它们相当于一个电阻,阻值为</p>
      <div class="eq">${tex(String.raw`R_{\text{eq}} = R_1 + R_2 + \cdots + R_N`)}</div>
      <p>电源电压按电阻的比例分配。<i>R</i><sub>2</sub> 两端的电压为:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{R_2}{R_1 + R_2}\,v_s`)}</div>
      <p>这就是<b>分压器</b>,电子学中用得最多的结论之一。取 <i>v<sub>s</sub></i> = ${M.DIV.V} V,<i>R</i><sub>1</sub> = ${M.DIV.R1} kΩ,<i>R</i><sub>2</sub> = ${M.DIV.R2} kΩ:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{${M.DIV.R2}}{${M.DIV.R1} + ${M.DIV.R2}}(${M.DIV.V}) = ${g(M.VOUT)}\ \text{V}`)}</div>
      <p>图中 <i>R</i><sub>2</sub> 从 ${g(0.25)} 扫到 10 kΩ。<i>R</i><sub>2</sub> = <i>R</i><sub>1</sub> 时,<i>v</i><sub>out</sub> 是电源电压的一半,<i>R</i><sub>2</sub> 增大时则趋近于全部电源电压。电位器(带滑动触点的电阻)就是一个分压比可以用手调节的分压器。</p>
      <p>这个公式假设输出端没有被取走电流。接在 <i>R</i><sub>2</sub> 两端的负载与它并联,会使 <i>v</i><sub>out</sub> 下降;第 4 章会说明如何把这一点考虑进去。</p>`,
    cam: cam('divider', 23, { az: -6 }), lit: 'dvCurve', look: {}, scene: 'divider',
    fig: "分压器及其输出",
  },
  {
    kicker: '2.5', title: "并联电阻与分流器", sub: "电压相同,电流按比例分配",
    body: `
      <p class="lede">并联的电阻共用同一个电压 <i>v</i>,所以由 KCL 得 <i>i</i> = <i>v</i>/<i>R</i><sub>1</sub> + <i>v</i>/<i>R</i><sub>2</sub> + ⋯。电导相加:</p>
      <div class="eq">${tex(String.raw`\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots \qquad R_1 \parallel R_2 = \frac{R_1R_2}{R_1 + R_2}`)}</div>
      <p>等效电阻总是小于这一组中最小的那个电阻。输入的电流按<b>电导</b>的比例分配,所以电阻较小的那个分得较大的份额。对于两个电阻:</p>
      <div class="eq">${tex(String.raw`i_1 = \frac{R_2}{R_1 + R_2}\,i \qquad i_2 = \frac{R_1}{R_1 + R_2}\,i`)}</div>
      <p>注意交叉的形式:<i>i</i><sub>1</sub> 的分子是 <i>R</i><sub>2</sub>。图中,${M.CDIV.I} A 流入 ${M.CDIV.Ra} Ω ∥ ${M.CDIV.Rb} Ω = ${g(M.CDIV_REQ)} Ω,所以电压为 ${g(M.CDIV_V)} V,而</p>
      <div class="eq">${tex(String.raw`i_{${M.CDIV.Ra}\Omega} = \frac{${M.CDIV.Rb}}{${M.CDIV.Ra} + ${M.CDIV.Rb}}(${M.CDIV.I}) = ${g(M.IA)}\ \text{A} \qquad i_{${M.CDIV.Rb}\Omega} = ${g(M.IB)}\ \text{A}`)}</div>
      <p>电导大一倍,电流也大一倍:红色的电荷流动速度是蓝色的两倍。</p>`,
    cam: cam('cdivider', 15, { az: 6 }), lit: 'cdA', look: {}, scene: 'cdivider',
    fig: "分流器",
  },
  {
    kicker: '2.6', title: "等效电阻", sub: "化简串并联网络",
    body: `
      <p class="lede">只由串联和并联组合构成的网络,可以一步一步化简成单个电阻。从离电源最远的一端开始。</p>
      <ol class="rules">
        <li><i>R</i><sub>3</sub> 和 <i>R</i><sub>4</sub> 通过相同的电流:串联,${L.R3} + ${L.R4} = ${M.R34} Ω。</li>
        <li>这个 ${M.R34} Ω 与 <i>R</i><sub>2</sub> 接在节点 2 和地之间:并联,${L.R2} ∥ ${M.R34} = ${g(M.R234)} Ω。</li>
        <li>再与 <i>R</i><sub>1</sub> 相连:串联,${L.R1} + ${g(M.R234)} = <b>${g(M.REQ)} Ω</b>。</li>
      </ol>
      <p>电源看到的是 ${g(M.REQ)} Ω,所以它提供 ${L.V}/${g(M.REQ)} = ${g(M.I1)} A。现在利用分压和分流公式,反过来逐步展开:</p>
      <ul class="rules">
        <li>节点 2 的电压为 ${g(M.I1)} × ${g(M.R234)} = ${g(M.V2)} V(或用分压公式,${L.V} × ${g(M.R234)}/${g(M.REQ)});</li>
        <li>分流器把 ${g(M.I1)} A 分成:经过 ${L.R2} Ω 的 ${g(M.I2)} A,和经过 ${L.R3} 与 ${L.R4} Ω 的 ${g(M.I3)} A;</li>
        <li>节点 3 的电压为 ${g(M.I3)} × ${L.R4} = ${g(M.V3)} V。</li>
      </ul>
      <p>这些数值就是前几页用 KCL 和 KVL 验证过的结果。遇到无法这样化简的网络(例如电桥),可以用下一页的 Δ–Y 变换,或第 3 章的系统方法。</p>`,
    cam: cam('reduce', 26, { az: -4 }), lit: 'rdEq', look: {}, scene: 'reduce',
    fig: "分三步化简的梯形电路",
  },
  {
    kicker: '2.7', title: "Δ–Y 变换", sub: "当电阻既不是串联也不是并联时",
    body: `
      <p class="lede">在节点 a、b、c 之间连成三角形的三个电阻(<b>Δ</b> 形,或 π 形),可以换成连在一个中心点上的三个电阻(<b>Y</b> 形,或 T 形),而从这些节点看过去,一切都不变。</p>
      <p>把每个 Δ 形电阻以它所对的节点命名:<i>R<sub>a</sub></i> 位于 b 与 c 之间。这样,每条 Y 形的臂等于它所在节点两侧的两个 Δ 形电阻之积,除以三个电阻之和:</p>
      <div class="eq">${tex(String.raw`R_1 = \frac{R_bR_c}{R_a + R_b + R_c} \quad R_2 = \frac{R_cR_a}{R_a + R_b + R_c} \quad R_3 = \frac{R_aR_b}{R_a + R_b + R_c}`)}</div>
      <p>对于 ${M.DELTA.Ra}、${M.DELTA.Rb} 和 ${M.DELTA.Rc} Ω 的 Δ 形(总和 ${M.DELTA.Ra + M.DELTA.Rb + M.DELTA.Rc} Ω):<i>R</i><sub>1</sub> = ${g(M.Y.R1)},<i>R</i><sub>2</sub> = ${g(M.Y.R2)},<i>R</i><sub>3</sub> = ${g(M.Y.R3)} Ω。</p>
      <p>从 a 和 b 来验证。在 Δ 形中,<i>R<sub>c</sub></i> 与 <i>R<sub>a</sub></i> + <i>R<sub>b</sub></i> 并联:${M.DELTA.Rc} ∥ ${M.DELTA.Ra + M.DELTA.Rb} = ${g(M.RAB_DELTA)} Ω。在 Y 形中,<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> = ${g(M.RAB_Y)} Ω。结果相同。</p>
      <p>反过来,从 Y 形变到 Δ 形,则是做除法:每个 Δ 形电阻等于 Y 形各臂两两乘积之和,除以与它相对的那条 Y 形臂,${tex.inline(String.raw`R_a = (R_1R_2 + R_2R_3 + R_3R_1)/R_1`)}。平衡的网络最简单:由三个相等电阻 <i>R</i> 构成的 Δ 形,等效于 <i>R</i>/3 的 Y 形(${M.EQUAL.R} Ω 变成 ${M.EQUAL.Y} Ω)。</p>
      <p>这个变换能解开电桥电路,例如用来测量未知电阻的惠斯通电桥:把其中一个 Δ 形换成 Y 形,网络就变成了串并联电路。</p>`,
    cam: cam('deltay', 23, { az: 5 }), lit: 'dyY', look: {}, scene: 'deltay',
    fig: "一个 Δ 形及其等效的 Y 形",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opLadder: { text: "一个电源和四个电阻。蓝色:每个节点相对于地的电压。", facts: () => [["节点 1", `${g(M.V1)} V`], ["节点 2", `${g(M.V2)} V`], ["节点 3", `${g(M.V3)} V`]] },
  ndBranches: { text: "每个元件是一条支路:电源和四个电阻。", facts: () => [["支路数 b", `${M.COUNT.b}`]] },
  ndNodes: { text: "红点标出节点。底部的两个点在同一根导线上,所以是同一个节点:地。", facts: () => [["节点数 n", `${M.COUNT.n}`], ["KCL 方程", `${M.COUNT.n - 1}`]] },
  ndLoops: { text: "两个网孔。它们的 KVL 方程是独立的;其他任何回路的方程都是这两个之和。", facts: () => [["b − n + 1", `${M.LOOPS}`]] },
  kclLadder: { text: "两股电荷:内圈经过 R₂,外圈经过 R₃ 和 R₄。", facts: () => [["经过 R₁", `${g(M.I1)} A`]] },
  kclNode: { text: "节点 2。经 R₁ 流入的电流,经 R₂ 和 R₃ 流出。", facts: () => [['in', `${g(M.I1)} A`], ['out', `${g(M.I2)} + ${g(M.I3)} A`], ["流出之和", '0']] },
  kclArrows: { text: "节点 2 处三个电流的参考方向。", facts: () => [['i₁', `${g(M.I1)} A`], ['i₂', `${g(M.I2)} A`], ['i₃', `${g(M.I3)} A`]] },
  kvlLadder: { text: "外圈回路:经过电源、R₁、R₃ 和 R₄。", facts: () => [['drops', `${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} V`], ['source', `${L.V} V`]] },
  kvlWalker: { text: "每次运行,行走者沿外圈回路顺时针走一圈。", facts: s => [["此处的电势", `${r(M.walkV(M.walkS(s.c)))} V`]] },
  kvlCurve: { text: "电势随行走距离的变化:经过电源上升,经过每个电阻下降,沿导线保持不变。最终回到起点的电势。", facts: () => [['rise', `${L.V} V`], ["总压降", `${g(M.V1)} V`]] },
  kvlNow: { text: "行走者所在位置的电势,相对于地。", facts: s => [['potential', `${r(M.walkV(M.walkS(s.c)))} V`]] },
  dvSrc: { text: "电源接在串联的一对电阻两端。", facts: () => [['v_s', `${M.DIV.V} V`]] },
  dvR1: { text: "固定电阻。", facts: () => [['R₁', `${M.DIV.R1} kΩ`]] },
  dvR2: { text: "可调电阻。它分得的 24 V 的份额为 R₂/(R₁ + R₂)。", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  dvOut: { text: "输出端,接在 R₂ 两端。没有连接任何东西,所以不取走电流。", facts: s => [['v_out', `${r(M.vout(M.r2(s.c)))} V`]] },
  dvCurve: { text: "v_out 随 R₂ 的变化。R₂ = R₁ 时为电源电压的一半;永远达不到 24 V。", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  cdSrc: { text: "理想电流源:6 A,与电压无关。", facts: () => [['i', `${M.CDIV.I} A`], ["它两端的 v", `${g(M.CDIV_V)} V`]] },
  cdA: { text: "电阻较小,所以分得的份额较大。", facts: () => [['R', `${M.CDIV.Ra} Ω`], ['i', `${g(M.IA)} A`]] },
  cdB: { text: "电阻大一倍,电流少一半。", facts: () => [['R', `${M.CDIV.Rb} Ω`], ['i', `${g(M.IB)} A`]] },
  cdWires: { text: "两个电阻都接在同样两个节点之间。", facts: () => [['v', `${g(M.CDIV_V)} V`], ['R_eq', `${g(M.CDIV_REQ)} Ω`]] },
  rdFull: { text: "第 1 步:搭好的梯形电路。", facts: () => [["R₁ … R₄", `${L.R1}, ${L.R2}, ${L.R3}, ${L.R4} Ω`]] },
  rdSeries: { text: "第 2 步:R₃ 与 R₄ 串联。", facts: () => [["R₃ + R₄", `${M.R34} Ω`]] },
  rdPar: { text: "第 3 步:它再与 R₂ 并联。", facts: () => [[`${L.R2} ∥ ${M.R34}`, `${g(M.R234)} Ω`]] },
  rdEq: { text: "第 4 步:一个电阻。电源看到的是 R_eq,提供 V/R_eq。", facts: () => [['R_eq', `${g(M.REQ)} Ω`], ['i', `${g(M.I1)} A`]] },
  dyDelta: { text: "Δ 形:每个电阻以它所对的节点命名。", facts: () => [['R_a', `${M.DELTA.Ra} Ω`], ['R_b', `${M.DELTA.Rb} Ω`], ['R_c', `${M.DELTA.Rc} Ω`]] },
  dyY: { text: "等效的 Y 形。每条臂等于它所在节点两侧的两个 Δ 形电阻之积,除以三者之和。", facts: () => [['R₁', `${g(M.Y.R1)} Ω`], ['R₂', `${g(M.Y.R2)} Ω`], ['R₃', `${g(M.Y.R3)} Ω`]] },
  dyNodes: { text: "三个端点。在任意两端之间,Δ 形和 Y 形测得的结果相同。", facts: () => [["R_ab(Δ)", `${g(M.RAB_DELTA)} Ω`], ["R_ab(Y)", `${g(M.RAB_Y)} Ω`]] },
};
