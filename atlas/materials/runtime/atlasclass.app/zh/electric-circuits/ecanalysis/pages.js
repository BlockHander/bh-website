// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const t = x => g(x).replace('−', '-');   // inside tex
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { N1, N2, N3, ME, SM } = M;

export const PAGES = [
  {
    kicker: "第 3 章", title: "节点分析与网孔分析", sub: "求解任意电路的两种系统方法",
    body: `
      <p class="lede">串并联化简很快就不够用了。节点电压分析和网孔电流分析则总是有效:每种方法都把电路变成一组线性方程,每个未知量一个方程,可以手算,也可以交给计算机求解。</p>
      <ul class="rules">
        <li><b>节点电压法(节点分析)</b>选定一个参考节点,在每个节点上用 KCL,求出其余各节点的电压。</li>
        <li><b>网孔电流法</b>给平面电路的每个窗格设一个环流,在每个网孔里用 KVL,求出这些电流。</li>
      </ul>
      <p>图中的电路有一个未知节点(红色,${g(M.MEV)} V)和两个网孔(蓝色,${g(M.MEI[0])} A 和 ${g(M.MEI[1])} A)。无论取哪一组未知量,都可以用欧姆定律求出电路中其余所有的电压和电流。本章依次讲解两种方法、它们的特殊情形(一个不便地夹在两个未知节点之间的电源,以及受控源),以及如何在两者之间做出选择。</p>
      <p>SPICE 等电路仿真软件使用节点分析的一种形式(改进节点分析)来求解含有成千上万个节点的电路。</p>`,
    cam: cam('open', 16, { az: -8, el: 4 }), lit: 'opCircuitNode', look: {}, scene: 'open',
    fig: "一个节点,还是两个网孔",
  },
  {
    kicker: '3.1', title: "节点电压法", sub: "除一个节点外,每个节点都写 KCL",
    body: `
      <p class="lede">步骤如下:</p>
      <ol class="rules">
        <li>选一个<b>参考节点</b>(地,0 V),通常选支路最多的那个节点。</li>
        <li>设其余每个节点相对于它的电压:<i>v</i><sub>1</sub>、<i>v</i><sub>2</sub>、……。</li>
        <li>在这些节点上逐一写出 KCL,用节点电压表示每个电阻中的电流:从节点 <i>j</i> 经 <i>R</i> 流向节点 <i>k</i> 的电流为 (<i>v<sub>j</sub></i> − <i>v<sub>k</sub></i>)/<i>R</i>。</li>
        <li>解方程。</li>
      </ol>
      <p>在图中,经电阻流出每个节点的电流之和,等于流入该节点的电源电流:</p>
      <div class="eq">${tex(String.raw`\text{node 1: } \frac{v_1}{${N1.R1}} + \frac{v_1 - v_2}{${N1.R2}} = ${N1.Ia} \qquad \text{node 2: } \frac{v_2 - v_1}{${N1.R2}} + \frac{v_2}{${N1.R3}} = ${N1.Ib}`)}</div>
      <p>整理后,这组方程有一个值得记住的规律:对角线上是每个节点上电导之和;非对角线上是连接两个节点的电导取负;右边是流入每个节点的电源电流。</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} \tfrac{1}{${N1.R1}} + \tfrac{1}{${N1.R2}} & -\tfrac{1}{${N1.R2}} \\ -\tfrac{1}{${N1.R2}} & \tfrac{1}{${N1.R2}} + \tfrac{1}{${N1.R3}} \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} ${N1.Ia} \\ ${N1.Ib} \end{bmatrix}`)}</div>
      <p>解得 <i>v</i><sub>1</sub> = <b>${g(M.N1V[0])} V</b>,<i>v</i><sub>2</sub> = <b>${g(M.N1V[1])} V</b>。在节点 1 验算:${g(M.N1V[0])}/${N1.R1} + (${g(M.N1V[0])} − ${g(M.N1V[1])})/${N1.R2} = ${g(M.N1V[0] / N1.R1)} − ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} = ${N1.Ia} A。${N1.R2} Ω 电阻中的电流为 ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A,从节点 2 流向节点 1。</p>`,
    cam: cam('nodal', 16, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodal',
    fig: "两个未知节点",
  },
  {
    kicker: '3.2', title: "电压源与超节点", sub: "当电源连接两个未知节点时",
    body: `
      <p class="lede">接在参考节点上的电压源直接确定该节点的电压,少了一个未知量。而<b>夹在两个非参考节点之间</b>的电压源就麻烦多了:通过它的电流无法用欧姆定律写出,所以只对其中一个节点写 KCL 会多出一个未知量。</p>
      <p>解决办法是用<b>超节点</b>:围着这两个节点和电源画一条边界,对整个区域写 KCL(电源的电流留在区域内部)。电源再给出第二个方程:</p>
      <div class="eq">${tex(String.raw`\text{supernode: } \frac{v_1}{${N2.R1}} + \frac{v_2}{${N2.R2}} = ${N2.I} \qquad \text{source: } v_2 - v_1 = ${N2.Vs}`)}</div>
      <p>代入 <i>v</i><sub>2</sub> = <i>v</i><sub>1</sub> + ${N2.Vs}:</p>
      <div class="eq">${tex(String.raw`\frac{v_1}{${N2.R1}} + \frac{v_1 + ${N2.Vs}}{${N2.R2}} = ${N2.I} \;\Rightarrow\; v_1 = ${g(M.N2V[0])}\ \text{V},\quad v_2 = ${g(M.N2V[1])}\ \text{V}`)}</div>
      <p>这时电源的电流就容易求了:${g(M.N2V[1])}/${N2.R2} = ${g(-M.N2IS)} A 从它的 + 端经 ${N2.R2} Ω 流出,所以它输出 ${g(N2.Vs * -M.N2IS)} W。${N2.I} A 电流源的 ${N2.I} A 分成两路:${g(M.N2V[0] / N2.R1)} A 流入 ${N2.R1} Ω,${g(-M.N2IS)} A 继续流过电压源。</p>`,
    cam: cam('supernode', 16, { az: -6 }), lit: 'snBoundary', look: {}, scene: 'supernode',
    fig: "一个超节点",
  },
  {
    kicker: '3.3', title: "受控源", sub: "多一个方程:控制变量",
    body: `
      <p class="lede">受控源写进节点方程的方式与独立源一样,用它自己的符号表示(这里是 ${N3.beta}<i>i<sub>x</sub></i>)。然后再多写一个方程,把控制变量用节点电压表示出来。</p>
      <p>图中,一个电流控制电流源向节点 2 注入 ${N3.beta}<i>i<sub>x</sub></i>,其中 <i>i<sub>x</sub></i> 是第一个 ${N3.R1} Ω 电阻中的电流:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{node 1: }&\ \frac{v_1 - ${N3.Vs}}{${N3.R1}} + \frac{v_1 - v_2}{${N3.R2}} = 0 \\ \text{node 2: }&\ \frac{v_2 - v_1}{${N3.R2}} + \frac{v_2}{${N3.R3}} = ${N3.beta}i_x \\ \text{control: }&\ i_x = \frac{${N3.Vs} - v_1}{${N3.R1}} \end{aligned}`)}</div>
      <p>代入控制方程并求解:<i>v</i><sub>1</sub> = <b>${g(M.N3V[0])} V</b>,<i>v</i><sub>2</sub> = <b>${g(M.N3V[1])} V</b>,<i>i<sub>x</sub></i> = ${g(M.N3IX)} A,所以受控源输出 ${g(N3.beta * M.N3IX)} A。</p>
      <p>验算节点 2:${g((M.N3V[1] - M.N3V[0]) / N3.R2)} + ${g(M.N3V[1] / N3.R3)} = ${g(N3.beta * M.N3IX)}。有受控源时有一点不同:系数矩阵不再对称,3.1 中整齐的“电导之和”规律也不再成立。</p>`,
    cam: cam('dependent', 16, { az: 6 }), lit: 'dpSource', look: {}, scene: 'dependent',
    fig: "节点分析中的一个受控源",
  },
  {
    kicker: '3.4', title: "网孔电流法", sub: "对每个窗格写 KVL",
    body: `
      <p class="lede"><b>网孔</b>是内部不再含有其他回路的回路:平面图中的一个窗格。给每个网孔设一个环绕它的电流(习惯上取顺时针)。两个网孔共用的支路中,电流是两个网孔电流之差。</p>
      <ol class="rules">
        <li>设网孔电流 <i>i</i><sub>1</sub>、<i>i</i><sub>2</sub>、……。</li>
        <li>沿每个网孔写 KVL,每个电阻的电压等于 <i>R</i> 乘以通过它的净电流。</li>
        <li>解方程。</li>
      </ol>
      <p>沿网孔 1 顺时针走,${ME.V1} V 电源是电位升;沿网孔 2,${ME.V2} V 电源从 − 端进、+ 端出,也是电位升:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{mesh 1: }&\ ${ME.R1}i_1 + ${ME.R2}(i_1 - i_2) = ${ME.V1} \\ \text{mesh 2: }&\ ${ME.R2}(i_2 - i_1) + ${ME.R3}i_2 = ${ME.V2} \end{aligned}`)}</div>
      <p>这是节点法规律的镜像:对角线上是每个网孔的总电阻(${ME.R1 + ME.R2} 和 ${ME.R2 + ME.R3} Ω);非对角线上是共用电阻取负(${ME.R2} Ω)。解得 <i>i</i><sub>1</sub> = <b>${g(M.MEI[0])} A</b>,<i>i</i><sub>2</sub> = <b>${g(M.MEI[1])} A</b>。</p>
      <p>共用的 ${ME.R2} Ω 电阻中有 <i>i</i><sub>1</sub> − <i>i</i><sub>2</sub> = ${g(M.MER2)} A 向下流过,所以它上方的节点电压为 ${ME.R2} × ${g(M.MER2)} = ${g(M.MEV)} V。图中,内圈的电荷流动速度是外圈的两倍:${g(M.MEI[0])} A 对 ${g(M.MEI[1])} A。</p>
      <p>网孔分析要求电路是平面的,也就是能画成导线互不交叉的样子;节点分析则适用于任何电路。</p>`,
    cam: cam('mesh', 16, { az: -6 }), lit: 'meCircuitLoops', look: {}, scene: 'mesh',
    fig: "两个网孔电流",
  },
  {
    kicker: '3.5', title: "电流源与超网孔", sub: "当电源位于两个网孔之间时",
    body: `
      <p class="lede">位于网孔外侧边上的电流源直接确定该网孔电流。而<b>两个网孔共用</b>的电流源,其两端电压未知,所以对任一网孔写 KVL 都会多出一个未知量。</p>
      <p>与超节点对应的是<b>超网孔</b>:把两个网孔合在一起绕一圈,跳过共用的那条支路,再由电流源给出另一个方程。</p>
      <div class="eq">${tex(String.raw`\text{supermesh: } ${SM.R1}i_1 + ${SM.R2}i_2 + ${SM.R3}i_2 = ${SM.V} \qquad \text{source: } i_2 - i_1 = ${SM.Is}`)}</div>
      <p>电流源指向上方,与 <i>i</i><sub>2</sub> 的方向相同、与 <i>i</i><sub>1</sub> 相反,因此是 <i>i</i><sub>2</sub> − <i>i</i><sub>1</sub>。代入 <i>i</i><sub>2</sub> = <i>i</i><sub>1</sub> + ${SM.Is}:</p>
      <div class="eq">${tex(String.raw`${SM.R1}i_1 + ${SM.R2 + SM.R3}(i_1 + ${SM.Is}) = ${SM.V} \;\Rightarrow\; i_1 = ${g(M.SMI[0])}\ \text{A},\quad i_2 = ${g(M.SMI[1])}\ \text{A}`)}</div>
      <p>于是上方各节点的电压为 ${g(SM.V)} − ${SM.R1}(${g(M.SMI[0])}) = ${g(M.SMV[0])} V 和 ${SM.R3}(${g(M.SMI[1])}) = ${g(M.SMV[1])} V,电流源自身两端的电压为 ${g(M.SMV[0])} V。</p>`,
    cam: cam('supermesh', 16, { az: 6 }), lit: 'smBoundary', look: {}, scene: 'supermesh',
    fig: "一个超网孔",
  },
  {
    kicker: '3.6', title: "选择方法", sub: "先数一数方程的个数",
    body: `
      <p class="lede">两种方法得到的答案总是相同的。选方程较少的那一种。</p>
      <ul class="rules">
        <li><b>节点法:</b>每个非参考节点一个方程,每有一个电压源就减少一个(电压源要么确定一个节点,要么把两个节点绑在一起)。</li>
        <li><b>网孔法:</b>每个网孔一个方程,每有一个电流源就减少一个。</li>
      </ul>
      <p>3.4 中的电路有两个网孔,却只有一个未知节点:以底部导线为地,${ME.V1} V 电源把左节点定在 ${ME.V1} V,${ME.V2} V 电源(+ 端在下)把右节点定在 ${g(M.MEV3)} V。所以节点分析只需一个方程,针对中间节点 <i>v</i>:</p>
      <div class="eq">${tex(String.raw`\frac{v - ${ME.V1}}{${ME.R1}} + \frac{v}{${ME.R2}} + \frac{v - (${t(M.MEV3)})}{${ME.R3}} = 0 \;\Rightarrow\; v = ${g(M.MEV)}\ \text{V}`)}</div>
      <p>它与网孔法的结果一致:${ME.R2} Ω × (${g(M.MEI[0])} − ${g(M.MEI[1])}) A = ${g(M.MEV)} V。经验法则:电压源多或并联支路多的电路,适合用节点法;串联路径上电流源多或串联元件多的电路,适合用网孔法。题目问节点电压时,节点法能直接得出;问支路电流时,网孔法往往更快。</p>`,
    cam: cam('choose', 21, { az: -4 }), lit: 'chNodalNode', look: {}, scene: 'choose',
    fig: "同一个电路,两种解法",
  },
];

export const PLATES = {
  opCircuit: { text: "一个 8 V 电源和一个 2 V 电源,三个电阻,两个窗格。", facts: () => [['node', `${g(M.MEV)} V`], ["i₁, i₂", `${g(M.MEI[0])}, ${g(M.MEI[1])} A`]] },
  opCircuitLoops: { text: "网孔电流在每个窗格中循环。", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
  opCircuitNode: { text: "电压不由电源设定的那个节点。", facts: () => [['v', `${g(M.MEV)} V`]] },
  ndCircuit: { text: "两个电流源给两个经 4 Ω 相连的节点供电。", facts: () => [['sources', `${N1.Ia} A, ${N1.Ib} A`]] },
  ndNodes: { text: "两个未知的节点电压,都是从地量起。", facts: () => [['v₁', `${g(M.N1V[0])} V`], ['v₂', `${g(M.N1V[1])} V`], ["电流 2 → 1", `${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A`]] },
  ndGround: { text: "参考节点。每个节点电压都从它量起。", facts: () => [['v', "0 V"]] },
  snCircuit: { text: "一个 8 V 电源,夹在两个非参考节点之间。", facts: () => [["v₂ − v₁", `${N2.Vs} V`]] },
  snBoundary: { text: "超节点:对内部区域写 KCL,电源自身的电流在其中相互抵消。", facts: () => [['leaving', `${g(M.N2V[0] / N2.R1)} + ${g(M.N2V[1] / N2.R2)} A`], ['entering', `${N2.I} A`]] },
  dpCircuit: { text: "一个 16 V 电源、三个电阻和一个电流控制电流源。", facts: () => [['v₁', `${g(M.N3V[0])} V`], ['v₂', `${g(M.N3V[1])} V`]] },
  dpSource: { text: `一个 CCCS:电流 i_x 的 ${N3.beta} 倍。`, facts: () => [['β', `${N3.beta}`], ['delivers', `${g(N3.beta * M.N3IX)} A`]] },
  dpIx: { text: "用节点电压表示的控制电流。", facts: () => [['i_x', `${g(M.N3IX)} A`]] },
  meCircuit: { text: "双网孔电路。", facts: () => [["R₂ 的电流", `${g(M.MER2)} A,向下`]] },
  meCircuitLoops: { text: "顺时针网孔电流。共用的 4 Ω 通过的是它们的差。", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`], ["i₁ − i₂", `${g(M.MER2)} A`]] },
  smCircuit: { text: "两个网孔共用的支路里有一个 2 A 电流源。", facts: () => [["i₂ − i₁", `${SM.Is} A`]] },
  smLoops: { text: "网孔电流。", facts: () => [['i₁', `${g(M.SMI[0])} A`], ['i₂', `${g(M.SMI[1])} A`]] },
  smBoundary: { text: "超网孔:沿外圈写 KVL,跳过电流源。", facts: () => [['drops', `${g(SM.R1 * M.SMI[0])} + ${g((SM.R2 + SM.R3) * M.SMI[1])} V`], ['source', `${SM.V} V`]] },
  chNodal: { text: "节点视角:外侧的节点由电源确定。", facts: () => [['equations', `${M.COUNT.nodal}`]] },
  chNodalNode: { text: "唯一的未知量。", facts: () => [['v', `${g(M.MEV)} V`]] },
  chMesh: { text: "网孔视角:两个窗格。", facts: () => [['equations', `${M.COUNT.mesh}`]] },
  chMeshLoops: { text: "两个网孔电流,两个方程。", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
};
