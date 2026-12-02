// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { SP, ST, TH, DS } = M;

export const PAGES = [
  {
    kicker: "第 4 章", title: "电路定理", sub: "叠加定理、戴维南定理、诺顿定理与最大功率传输",
    body: `
      <p class="lede">通常电路里只有一部分是重要的:接在末端的负载,插在电路上的设备。电路定理让你把其余部分都换成简单得多的东西,而从端子看,它们的表现完全一样。</p>
      <p>左边是一个 ${TH.Vs} V 的电源和三个电阻,通过端子 a 和 b 驱动一个负载。右边是一个 ${g(M.VTH)} V 的电源,后面接一个 ${g(M.RTH)} Ω 的电阻。把同一个 ${M.RL_EX} Ω 的负载接到任何一边,得到的电流都是 ${g(M.iLoad(M.RL_EX))} A:从端子看,两者无法区分。右边的电路就是左边电路的<b>戴维南等效电路</b>。</p>
      <p>这一切都建立在<b>线性</b>之上。由电阻、线性受控源和独立源构成的电路,其输出对各个电源都是线性的,由此得到:</p>
      <ul class="rules">
        <li><b>叠加定理</b>:分别求出每个电源单独作用的效果,再相加;</li>
        <li><b>电源变换</b>:把电压源与串联电阻换成电流源与并联电阻;</li>
        <li><b>戴维南定理</b>和<b>诺顿定理</b>:任何线性二端网络都等效于一个电源加一个电阻;</li>
        <li><b>最大功率传输</b>:从网络获得最多功率的那个负载。</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4 }), lit: 'opThev', look: {}, scene: 'open',
    fig: "一个网络及其等效电路",
  },
  {
    kicker: '4.1', title: "叠加定理", sub: "一次一个电源",
    body: `
      <p class="lede">在线性电路中,任何电压或电流,都等于各个独立源单独作用时所起贡献之和。</p>
      <p>要让某个电源单独作用,就把其他电源<b>置零</b>:置为 0 V 的电压源相当于<b>短路</b>;置为 0 A 的电流源相当于<b>开路</b>。受控源永远不能置零;它们保持不变,由它们所依赖的量来控制。</p>
      <p>这个电路里有一个 ${SP.Vs} V 的电压源和一个 ${SP.Is} A 的电流源。求 ${SP.R2} Ω 两端的电压 <i>v</i>:</p>
      <ul class="rules">
        <li>${SP.Vs} V 单独作用(${SP.Is} A 的电流源开路):分压,<i>v</i>′ = ${SP.Vs} × ${SP.R2}/(${SP.R1} + ${SP.R2}) = ${g(M.V_VS)} V;</li>
        <li>${SP.Is} A 单独作用(${SP.Vs} V 的电压源短路):${SP.Is} A 流入 ${SP.R1} ∥ ${SP.R2} = ${g(SP.R1 * SP.R2 / (SP.R1 + SP.R2))} Ω,所以 <i>v</i>″ = ${g(M.V_IS)} V;</li>
        <li>共同作用:<i>v</i> = ${g(M.V_VS)} + ${g(M.V_IS)} = <b>${g(M.V_BOTH)} V</b>。</li>
      </ul>
      <p>用节点分析检验:${tex.inline(String.raw`\frac{v - ${SP.Vs}}{${SP.R1}} + \frac{v}{${SP.R2}} = ${SP.Is}`)} 得 <i>v</i> = ${g(M.V_BOTH)} V。</p>
      <p><b>功率不能叠加。</b>功率与电压或电流的平方成正比。${SP.R2} Ω 的电阻吸收的功率是 ${g(M.V_BOTH)}²/${SP.R2} = ${g(M.P_BOTH, 1)} W,而不是 ${g(M.V_VS)}²/${SP.R2} + ${g(M.V_IS)}²/${SP.R2} = ${g(M.P_PARTS, 1)} W。要先把电压或电流相加,再求功率。</p>
      <p>当电源类型不同时,叠加定理最能派上用场:比如放大器中的直流偏置加小信号,或者频率不同的电源(第8章)。</p>`,
    cam: cam('superpos', 22, { az: 5 }), lit: 'spBoth', look: {}, scene: 'superpos',
    fig: "每个电源单独作用,然后一起作用",
  },
  {
    kicker: '4.2', title: "电源变换", sub: "串联电压源 ⇄ 并联电流源",
    body: `
      <p class="lede">电压源 <i>v<sub>s</sub></i> 与电阻 <i>R</i> 串联,可以换成电流源 <i>i<sub>s</sub></i> = <i>v<sub>s</sub></i>/<i>R</i> 与同一个 <i>R</i> 并联,反过来也行。外部无法分辨二者的区别。</p>
      <p>原因:接上任意负载 <i>R<sub>L</sub></i>。左边的负载电压是分压结果,${tex.inline(String.raw`v_s\frac{R_L}{R + R_L}`)}。右边是 ${tex.inline(String.raw`i_s\,(R \parallel R_L) = \frac{v_s}{R}\cdot\frac{RR_L}{R + R_L}`)},结果相同。图中,${ST.Vs} V 串联 ${ST.R} Ω 变成 ${g(M.ST_I)} A 并联 ${ST.R} Ω;当 <i>R<sub>L</sub></i> = 3 Ω 时,两者都给出 ${g(M.vLoadV(3))} V。</p>
      <p>注意几点:</p>
      <ul class="rules">
        <li>电流源的箭头指向电压源的 + 端;</li>
        <li>等效只对外部成立;在内部,两者耗散的功率不同(什么都不接时,左边的电路不耗散功率,右边的电路在电阻中耗散 ${g(M.ST_I ** 2 * ST.R)} W);</li>
        <li>没有电阻的理想电源(<i>R</i> = 0 或 ∞)不能变换。</li>
      </ul>
      <p>反复变换,可以把由电源和电阻组成的梯形电路化成一个电源,往往比列节点方程更快。</p>`,
    cam: cam('transform', 21, { az: -5 }), lit: 'stLoad', look: {}, scene: 'transform',
    fig: "两个等效电源",
  },
  {
    kicker: '4.3', title: "戴维南定理", sub: "任何线性网络都等效于一个电源串联一个电阻",
    body: `
      <p class="lede">从两个端子看,任何线性网络都等效于一个电压源 <i>V</i><sub>Th</sub> 与一个电阻 <i>R</i><sub>Th</sub> 串联(莱昂·夏尔·戴维南,1883 年)。</p>
      <ul class="rules">
        <li><b><i>V</i><sub>Th</sub></b> 是端子处的<b>开路电压</b>。什么都不接时,${TH.R3} Ω 中没有电流,所以 <i>V</i><sub>Th</sub> 就是分压:${TH.Vs} × ${TH.R2}/(${TH.R1} + ${TH.R2}) = <b>${g(M.VTH)} V</b>。</li>
        <li><b><i>R</i><sub>Th</sub></b> 是把所有独立源置零后,从端子看进去的电阻。把 ${TH.Vs} V 的电压源短路:${TH.R1} ∥ ${TH.R2} + ${TH.R3} = <b>${g(M.RTH_DIRECT)} Ω</b>。</li>
      </ul>
      <p>第三个测量把它们联系起来:把端子短路,会有<b>短路电流</b> <i>i</i><sub>sc</sub> = ${g(M.ISC)} A 流过,所以 <i>R</i><sub>Th</sub> = <i>V</i><sub>Th</sub>/<i>i</i><sub>sc</sub> = ${g(M.VTH)}/${g(M.ISC)} = ${g(M.RTH)} Ω。三个量中任意两个都能给出第三个。</p>
      <p>图像说明了为什么一个电源加一个电阻就够了。不管接什么负载,端口电压和电流都落在同一条直线上,${tex.inline(String.raw`v_{ab} = ${g(M.VTH)} - ${g(M.RTH)}\,i`)},从开路点到短路点。线性网络只能产生直线,而直线只有两个数:截距(<i>V</i><sub>Th</sub>)和斜率(−<i>R</i><sub>Th</sub>)。负载决定工作点,即它自己的直线 <i>v</i> = <i>R<sub>L</sub>i</i> 与这条线相交的地方。</p>
      <p>接上 ${M.RL_EX} Ω 的负载:<i>i</i> = ${g(M.VTH)}/(${g(M.RTH)} + ${M.RL_EX}) = ${g(M.iLoad(M.RL_EX))} A,不用再把网络解一遍。</p>`,
    cam: cam('thevenin', 25, { az: 6 }), lit: 'thLine', look: {}, scene: 'thevenin',
    fig: "一个网络及其端口特性线",
  },
  {
    kicker: '4.4', title: "诺顿定理", sub: "或者一个电流源并联一个电阻",
    body: `
      <p class="lede">同一个网络,同样等效于一个电流源 <i>i</i><sub>N</sub> 与一个电阻 <i>R</i><sub>N</sub> 并联(爱德华·诺顿,1926 年)。它就是戴维南等效电路的电源变换:</p>
      <div class="eq">${tex(String.raw`i_N = i_{\text{sc}} = \frac{V_{\text{Th}}}{R_{\text{Th}}} = \frac{${g(M.VTH)}}{${g(M.RTH)}} = ${g(M.ISC)}\ \text{A} \qquad R_N = R_{\text{Th}} = ${g(M.RTH)}\ \Omega`)}</div>
      <p>诺顿电流,就是流过跨接在端子上的短路线的电流。图中,在每种形式上各接一根短路线,都流过 ${g(M.ISC)} A。在戴维南形式中,电流受串联电阻限制;在诺顿形式中,短路线拿走了电源的全部电流,旁边那个 ${g(M.RTH)} Ω 的电阻里一点电流也没有。</p>
      <p>用哪一种,看哪个方便。戴维南形式适合串联负载和电压源式的思路(电池、放大器的输出);诺顿形式适合并联负载和电流源式的思路(晶体管的集电极、光电二极管)。</p>
      <p>要求其中任何一个,就选 <i>v</i><sub>oc</sub>、<i>i</i><sub>sc</sub> 和 <i>R</i><sub>Th</sub> 中最容易求的两个。把电源置零的办法只在所有电源都是独立源时才行;下一页处理含受控源的情形。</p>`,
    cam: cam('norton', 21, { az: -5 }), lit: 'noNorton', look: {}, scene: 'norton',
    fig: "戴维南形式与诺顿形式",
  },
  {
    kicker: '4.5', title: "含受控源的等效电路", sub: "测试源法",
    body: `
      <p class="lede">受控源不能置零,因为它的值与电路其余部分相关联。求 <i>R</i><sub>Th</sub> 时,只把独立源置零,然后在端子上加一个<b>测试源</b>,测量响应:</p>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{v_T}{i_T}`)}</div>
      <p>图中的网络是一个 ${DS.R} Ω 的电阻,旁边有一个电流控制电流源,它把 ${DS.beta}<i>i<sub>x</sub></i> 送回端子 a。加上 <i>v<sub>T</sub></i> = ${DS.vT} V:</p>
      <ul class="rules">
        <li>电阻中的电流为 <i>i<sub>x</sub></i> = ${DS.vT}/${DS.R} = ${g(M.DS_IX, 3)} A;</li>
        <li>受控源自己提供了其中的 ${DS.beta}<i>i<sub>x</sub></i> = ${g(DS.beta * M.DS_IX, 3)} A;</li>
        <li>其余部分由测试源提供:<i>i<sub>T</sub></i> = ${g(M.DS_IX, 3)} − ${g(DS.beta * M.DS_IX, 3)} = ${g(M.DS_IT, 3)} A。</li>
      </ul>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{${DS.vT}}{${g(M.DS_IT, 3)}} = ${g(M.DS_RTH)}\ \Omega`)}</div>
      <p>这个 ${DS.R} Ω 的电阻,从外面看像是 ${g(M.DS_RTH)} Ω:受控源承担了它一半的工作。通过受控源的反馈,可以让电阻看起来变大、变小,甚至变成负值,放大器正是这样塑造自己呈现的阻抗。内部没有独立源时,<i>V</i><sub>Th</sub> = 0。</p>`,
    cam: cam('dependent', 15, { az: 6 }), lit: 'dsTest', look: {}, scene: 'dependent',
    fig: "含受控源网络上的测试源",
  },
  {
    kicker: '4.6', title: "最大功率传输", sub: "获得最多功率的负载",
    body: `
      <p class="lede">一个戴维南等效电路为 <i>V</i><sub>Th</sub>、<i>R</i><sub>Th</sub> 的网络,传给负载 <i>R<sub>L</sub></i> 的功率为</p>
      <div class="eq">${tex(String.raw`p_L = i^2R_L = \left(\frac{V_{\text{Th}}}{R_{\text{Th}} + R_L}\right)^2 R_L`)}</div>
      <p>很小的负载电流大但电压小;很大的负载电压大但电流小。两者之间有一个峰值。令 <i>dp<sub>L</sub></i>/<i>dR<sub>L</sub></i> = 0,得</p>
      <div class="eq">${tex(String.raw`R_L = R_{\text{Th}} \qquad p_{\max} = \frac{V_{\text{Th}}^2}{4R_{\text{Th}}}`)}</div>
      <p>对本章的这个网络,获得最多功率的负载是 <b>${g(M.RTH)} Ω</b>,它得到 ${g(M.VTH)}²/(4 × ${g(M.RTH)}) = <b>${g(M.PMAX)} W</b>。在它两侧功率都下降:2 Ω 时为 ${g(M.pLoad(2), 2)} W,32 Ω 时为 ${g(M.pLoad(32), 2)} W。</p>
      <p>在峰值处,负载与 <i>R</i><sub>Th</sub> 流过相同的电流、电阻也相同,所以得到相同的功率:电源功率只有<b>一半</b>到达负载。匹配适用于信号很弱、每一微瓦都很重要的场合(天线与接收机,音频级);对电力传输则不适用。电网让负载的电阻远高于电源的电阻,使大部分功率送达(效率为 <i>R<sub>L</sub></i>/(<i>R</i><sub>Th</sub> + <i>R<sub>L</sub></i>),这里 32 Ω 时为 ${g(100 * M.eff(32), 1)}%)。</p>`,
    cam: cam('maxpower', 23, { az: -5 }), lit: 'mpCurve', look: {}, scene: 'maxpower',
    fig: "负载功率与负载电阻的关系",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opNet: { text: "网络:一个电源和三个电阻。只有端子 a 和 b 可以接触。", facts: () => [["开路 v", `${g(M.VTH)} V`], ["短路 i", `${g(M.ISC)} A`]] },
  opThev: { text: "一个电源和一个电阻,端子特性相同。", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  opLoad: { text: "每个都接同一个负载:流过的电流相同。", facts: () => [['R_L', `${M.RL_EX} Ω`], ['i', `${g(M.iLoad(M.RL_EX))} A`]] },
  spBoth: { text: "两个电源同时作用。", facts: () => [['v', `${g(M.V_BOTH)} V`]] },
  spVs: { text: "电压源单独作用:电流源相当于开路。", facts: () => [['v′', `${g(M.V_VS)} V`]] },
  spIs: { text: "电流源单独作用:电压源相当于短路。", facts: () => [['v″', `${g(M.V_IS)} V`]] },
  stSeries: { text: "电压源后面串联一个电阻。", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  stParallel: { text: "变换后的电源:v_s/R 旁边并联同一个 R。", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadI(R))} V`]]; } },
  stLoad: { text: "对每个 R_L,两边的负载电压都相同。", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  thNet: { text: "要被替换的网络。", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  thLoad: { text: "负载在 0.6 到 60 Ω 之间扫描变化。", facts: s => { const R = M.loadTh(s.c); return [['R_L', `${r(R)} Ω`], ['i', `${r(M.iLoad(R))} A`]]; } },
  thLine: { text: "每一对端子 (i, v) 都落在这条线上。它的截距是 V_Th,斜率是 −R_Th。", facts: () => [["i = 0 时的 v", `${g(M.VTH)} V`], ["v = 0 时的 i", `${g(M.ISC)} A`]] },
  thOp: { text: "负载线与端口特性线在这里相交。", facts: s => { const R = M.loadTh(s.c), i = M.iLoad(R); return [['i', `${r(i)} A`], ['v', `${r(M.vTerm(i))} V`]]; } },
  noThev: { text: "戴维南形式。", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  noNorton: { text: "诺顿形式:电流源等于短路电流。", facts: () => [['i_N', `${g(M.ISC)} A`], ['R_N', `${g(M.RTH)} Ω`]] },
  noShort: { text: "跨接在端子上的短路线,在两种形式中流过相同的电流。", facts: () => [['i_sc', `${g(M.ISC)} A`]] },
  dsNet: { text: "一个电阻和一个电流控制电流源,没有独立源。", facts: () => [['R', `${DS.R} Ω`], ['gain', `${DS.beta}`]] },
  dsTest: { text: "1 V 的测试源:它提供的电流给出 R_Th。", facts: () => [['v_T', `${DS.vT} V`], ['i_T', `${g(M.DS_IT, 3)} A`], ['R_Th', `${g(M.DS_RTH)} Ω`]] },
  dsIx: { text: "控制电流,流过电阻。", facts: () => [['i_x', `${g(M.DS_IX, 3)} A`]] },
  mpThev: { text: "网络,化简为它的戴维南等效电路。", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  mpLoad: { text: "负载电阻,扫描变化。", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`], ['efficiency', `${r(100 * M.eff(R), 0)}%`]]; } },
  mpCurve: { text: "p_L 随 R_L 变化:两侧都小,当负载与 R_Th 相等时出现峰值。", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`]]; } },
  mpPeak: { text: "最大值:R_L = R_Th,一半的功率损耗在电源内部。", facts: () => [['R_L', `${g(M.RTH)} Ω`], ['p_max', `${g(M.PMAX)} W`], ['efficiency', '50%']] },
};
