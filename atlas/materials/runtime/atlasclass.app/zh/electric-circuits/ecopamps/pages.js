// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { INV, SUM, NON, DIF } = M;
const bits = n => M.bitsOf(n).slice().reverse().join('');

export const PAGES = [
  {
    kicker: "第 5 章", title: "运算放大器", sub: "理想运放及建立在它之上的电路",
    body: `
      <p class="lede">运算放大器是一种有两个输入端和一个输出端的芯片,它把两个输入之间的<i>差</i>放大一个极大的倍数。单独使用时,它几乎没什么用。接上几个电阻,把一部分输出反馈到输入,它就成了增益只由电阻决定的放大器。</p>
      <p>图中是最常见的例子,<b>反相放大器</b>:用一个 ${INV.Rs} kΩ 和一个 ${INV.Rf} kΩ 的电阻,输出恰好是输入乘以 ${g(M.G_INV)},与芯片自身的增益无关。</p>
      <p>这个名字来自 1940 年代的模拟计算机,当时这类放大器执行数学<i>运算</i>:加、减、乘系数、积分。本章内容包括:</p>
      <ul class="rules">
        <li>运放本身及其传输特性曲线;</li>
        <li><b>理想运放</b>,以及使分析变得容易的两条规则;</li>
        <li><b>反相</b>、<b>求和</b>、<b>同相</b>与<b>差分</b>放大器;</li>
        <li>理想模型失效之处:<b>饱和</b>与有限增益。</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opWaves', look: {}, scene: 'open',
    fig: "反相放大器",
  },
  {
    kicker: '5.1', title: "运放", sub: "两条电源轨之间的巨大增益",
    body: `
      <p class="lede">运放有一个<b>反相输入端</b>(−)、一个<b>同相输入端</b>(+)和一个输出端,另有两个电源端,这里是 ±${M.VCC} V。在限度之内,输出为</p>
      <div class="eq">${tex(String.raw`v_o = A\,(v_+ - v_-) = A\,v_d`)}</div>
      <p>其中 <i>A</i> 是<b>开环增益</b>,非常大:通用运放约为 ${tex.inline(String.raw`2\times10^{5}`)}。它的输入电阻也非常大(兆欧到太欧),输出电阻很小(几十欧)。</p>
      <p>输出不能超过电源电压。图中画出了 <i>v<sub>o</sub></i> 随输入差 <i>v<sub>d</sub></i> 的变化,单位是<b>微伏</b>。只有在 |<i>v<sub>d</sub></i>| &lt; ${M.VCC}/${tex.inline(String.raw`(2\times10^5)`)} = ${g(M.VD_LIN * 1e6)} µV 时,运放才是线性的。超出这个窗口,它就在某一条电源轨上<b>饱和</b>(实际的运放比电源轨略低一点就停止)。</p>
      <p>六十微伏比大多数电路中的噪声还小。单独使用(<b>开环</b>)时,运放只会从一条电源轨猛地跳到另一条:这就是比较器。因此,每个线性运放电路都采用<b>负反馈</b>,即从输出回到 − 输入端的一条通路,它自动把 <i>v<sub>d</sub></i> 保持在那个极小的窗口之内。</p>`,
    cam: cam('opamp', 25, { az: 6, dx: -0.2 }), lit: 'oaCurve', look: {}, scene: 'opamp',
    fig: "符号与传输特性曲线",
  },
  {
    kicker: '5.2', title: "理想运放", sub: "两条规则",
    body: `
      <p class="lede"><b>理想运放</b>取极限情形:增益无穷大,输入电阻无穷大,输出电阻为零。由此得出两条规则,它们几乎就是运放分析的全部。</p>
      <ol class="rules">
        <li><b>没有电流流入任一输入端:</b><i>i</i><sub>+</sub> = <i>i</i><sub>−</sub> = 0。</li>
        <li><b>有负反馈时,两个输入端的电压相同:</b><i>v</i><sub>+</sub> = <i>v</i><sub>−</sub>。输出会想尽办法做到这一点。(增益无穷大而输出有限,就要求 <i>v<sub>d</sub></i> = 0。)这就是<b>虚短</b>:两个输入端电压相同,但它们之间并没有电流通过。</li>
      </ol>
      <p>图中是最简单的反馈电路,<b>电压跟随器</b>。输出接到 − 输入端,所以 <i>v</i><sub>−</sub> = <i>v<sub>o</sub></i>;电源接在 + 输入端,所以 <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>。由规则 2 得 <i>v<sub>o</sub></i> = <i>v<sub>s</sub></i>:增益为 1。</p>
      <p>增益为 1 听起来没什么用,但由规则 1,跟随器<b>不从</b>电源取走电流,而它的输出却能为负载提供所需的任何电流。它是一个<b>缓冲器</b>:把一个电压从无法提供电流的源(传感器、分压器)复制给需要电流的负载,而不会给信号源增加负担。</p>
      <p>后面各页每个电路的分析方法都一样:用规则 2 求出输入端电压,在 − 输入端用规则 1 和 KCL,再解出 <i>v<sub>o</sub></i>。</p>`,
    cam: cam('ideal', 15, { az: -6 }), lit: 'idShort', look: {}, scene: 'ideal',
    fig: "电压跟随器与两条规则",
  },
  {
    kicker: '5.3', title: "反相放大器", sub: "v_o = −(R_f/R_s)v_s",
    body: `
      <p class="lede">输入经 <i>R<sub>s</sub></i> 接到 − 输入端;<i>R<sub>f</sub></i> 把输出反馈到该端;+ 输入端接地。</p>
      <p>由规则 2,<i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = 0:− 输入端是一个<b>虚地</b>(红色),电压为 0 V,但并没有真的接地。由规则 1,流过 <i>R<sub>s</sub></i> 的全部电流都继续流过 <i>R<sub>f</sub></i>。在 − 输入端写 KCL:</p>
      <div class="eq">${tex(String.raw`\frac{v_s - 0}{R_s} = \frac{0 - v_o}{R_f} \quad\Rightarrow\quad v_o = -\frac{R_f}{R_s}\,v_s`)}</div>
      <p>取 <i>R<sub>s</sub></i> = ${INV.Rs} kΩ,<i>R<sub>f</sub></i> = ${INV.Rf} kΩ,增益为 <b>${g(M.G_INV)}</b>:输入 ${M.IN_AMP} V 的正弦波,输出变成翻转的 ${g(Math.abs(M.G_INV) * M.IN_AMP)} V 正弦波。选两个电阻就能得到任意增益,而且它不取决于运放自身的增益(只要那个增益足够大)。</p>
      <p>信号源看到的<b>输入电阻</b>是 <i>R<sub>s</sub></i> = ${M.R_IN_INV} kΩ,因为 <i>R<sub>s</sub></i> 的一端接在虚地上。这是反相放大器的弱点:它会给信号源增加负担。不过,它的输出可以驱动任何负载(在运放的电流限度之内),增益不会改变。</p>`,
    cam: cam('inverting', 25, { az: 6, dx: -0.2 }), lit: 'ivGround', look: {}, scene: 'inverting',
    fig: "增益 −5,由两个电阻决定",
  },
  {
    kicker: '5.4', title: "求和放大器", sub: "带权重地把电压相加",
    body: `
      <p class="lede">给虚地接上几个输入电阻。每个输入的电流 <i>v<sub>k</sub></i>/<i>R<sub>k</sub></i> 各自独立地流入这个节点(节点被保持在 0 V,所以各输入互不影响),并且全部从 <i>R<sub>f</sub></i> 流出:</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\frac{R_f}{R_1}v_1 + \frac{R_f}{R_2}v_2 + \frac{R_f}{R_3}v_3\right)`)}</div>
      <p>图中把它用作一个 <b>3 位数模转换器</b>。每个输入是一位,电压为 0 V 或 1 V,分别经过 ${SUM.R[0]}、${SUM.R[1]} 和 ${SUM.R[2]} kΩ,<i>R<sub>f</sub></i> = ${SUM.Rf} kΩ,所以权重为 ${M.W.map(w => g(w)).join(', ')}:每一位的权重是前一位的两倍,和二进制一样。</p>
      <p>对于代码 ${bits(M.EX4)}(5):</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\tfrac{${SUM.Rf}}{${SUM.R[2]}}(1) + \tfrac{${SUM.Rf}}{${SUM.R[1]}}(0) + \tfrac{${SUM.Rf}}{${SUM.R[0]}}(1)\right) = ${g(M.CODES[M.EX4]).replace('−', '-')}\ \text{V}`)}</div>
      ${rows(['code', ...Array.from({ length: 8 }, (_, n) => bits(n))], [["<i>v<sub>o</sub></i> (V)", ...M.CODES.map(v => g(v))]])}
      <p>八个代码,得到八个等间距的输出,相隔 ${g(-M.CODES[1])} V。实际的转换器会用更多位(通常用一个等值电阻构成的梯形网络,这样更容易做得精确),但思路就是这样。如果所有权重都相等,同样的电路就是一个<b>音频混音器</b>。</p>`,
    cam: cam('summing', 25, { az: -6, dx: -0.2 }), lit: 'suSteps', look: {}, scene: 'summing',
    fig: "一个 3 位转换器",
  },
  {
    kicker: '5.5', title: "同相放大器", sub: "v_o = (1 + R_f/R_s)v_s",
    body: `
      <p class="lede">把角色对调:输入直接接到 + 端,而反馈分压器 <i>R<sub>f</sub></i>、<i>R<sub>s</sub></i> 从输出接到地,− 输入端接在它的中点。</p>
      <p>由规则 2,<i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>。由规则 1,分压器中没有别的电流,所以 <i>v</i><sub>−</sub> 就是分压器的输出:</p>
      <div class="eq">${tex(String.raw`v_s = \frac{R_s}{R_s + R_f}\,v_o \quad\Rightarrow\quad v_o = \left(1 + \frac{R_f}{R_s}\right)v_s`)}</div>
      <p>取 <i>R<sub>s</sub></i> = ${NON.Rs} kΩ,<i>R<sub>f</sub></i> = ${NON.Rf} kΩ,增益为 <b>${g(M.G_NON)}</b>,输出与输入<b>同相</b>。增益至少为 1;当 <i>R<sub>f</sub></i> = 0(或去掉 <i>R<sub>s</sub></i>)时恰好为 1,就是 5.2 中的电压跟随器。</p>
      <p>与反相放大器相比,最大的优点是:信号源只接到 + 输入端,而它不取走电流,所以<b>输入电阻是无穷大</b>(实际中是极大)。同相放大器能放大微弱的信号源,而不给它增加负担。</p>
      ${rows(['', 'inverting', 'non-inverting'], [['gain', "−<i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>", "1 + <i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>"], ['phase', 'inverted', "同相"], ["输入电阻", "<i>R<sub>s</sub></i>", '∞']])}`,
    cam: cam('noninv', 25, { az: 6, dx: -0.2 }), lit: 'niWaves', look: {}, scene: 'noninv',
    fig: "增益 4,同相",
  },
  {
    kicker: '5.6', title: "差分放大器", sub: "放大 v₂ − v₁,忽略两者共有的部分",
    body: `
      <p class="lede">把两个输入分别经匹配的分压网络接到两个输入端,运放就放大它们的差。设 <i>R</i><sub>1</sub> 在 − 端,<i>R</i><sub>2</sub> 是它的反馈电阻,<i>R</i><sub>3</sub>、<i>R</i><sub>4</sub> 是 + 端的分压器,由叠加定理得</p>
      <div class="eq">${tex(String.raw`v_o = \frac{R_4}{R_3 + R_4}\cdot\frac{R_1 + R_2}{R_1}\,v_2 - \frac{R_2}{R_1}\,v_1 \;\xrightarrow{\;R_2/R_1 = R_4/R_3\;}\; \frac{R_2}{R_1}(v_2 - v_1)`)}</div>
      <p>取 <i>R</i><sub>1</sub> = <i>R</i><sub>3</sub> = ${DIF.R1} kΩ,<i>R</i><sub>2</sub> = <i>R</i><sub>4</sub> = ${DIF.R2} kΩ,增益为 ${DIF.R2 / DIF.R1}。输入 ${DIF.v1} V 和 ${DIF.v2} V 时,输出为 ${DIF.R2 / DIF.R1}(${DIF.v2} − ${DIF.v1}) = <b>${g(M.DIF_OUT)} V</b>。</p>
      <p>两个输入共有的部分,即它们的<b>共模</b>电压,会被抑制:两个输入端都是 ${g(5)} V 时,输出为 ${g(M.DIF_CM)} V。图中两个蓝色输入一起上下漂移,而它们的小差值在振荡;红色的输出只跟随这个差值。</p>
      <p>传感器的微弱信号就是这样从两根导线上同时拾取到的噪声中被提取出来的,例如心电图或应变片电桥。抑制效果取决于电阻比值是否匹配;集成的<b>仪表放大器</b>把匹配的电阻与每个输入端的缓冲器封装在一起。</p>`,
    cam: cam('difference', 25, { az: -6, dx: -0.2 }), lit: 'dfWaves', look: {}, scene: 'difference',
    fig: "差分放大器",
  },
  {
    kicker: '5.7', title: "饱和与有限增益", sub: "理想模型的终点",
    body: `
      <p class="lede">只有输出保持在两条电源轨之间,理想规则才成立。要求增益为 ${g(M.G_INV)} 的放大器输出超过 ±${M.VCC} V,它做不到:输出会被<b>削波</b>,在电源轨上变平。</p>
      <p>当输入幅值达到 ${M.VCC}/${g(Math.abs(M.G_INV))} = <b>${g(M.CLIP_AT)} V</b> 时,削波开始。图中输入增大到超过这个值,又回落;灰色曲线是增益所要求的输出,红色曲线是运放实际给出的输出。被削波的正弦波含有丰富的谐波,这就是过载吉他音箱那种刺耳的声音。</p>
      <p>理想模型还假设增益无穷大。开环增益 <i>A</i> 有限时,在 − 输入端(此时电压不再恰好为 0 V)写 KCL 得</p>
      <div class="eq">${tex(String.raw`\frac{v_o}{v_s} = \frac{-R_f/R_s}{1 + (1 + R_f/R_s)/A}`)}</div>
      ${rows(["<i>A</i>", ...M.AS7.map(a => a >= 1e4 ? `${a / 1e4 >= 10 ? '2 × 10⁵' : '10⁴'}` : String(a))], [['gain', ...M.AS7.map(a => g(M.gFinite(a), 4))]])}
      <p>对于典型的 <i>A</i>,误差只有十万分之几,比电阻的容差还小。这就是负反馈的交换:用运放那个巨大而不精确的增益,换取一个由精确的无源元件决定的较小增益。其他限制(输出电流、压摆率、高频时增益下降)会在电子学课程中讲到。</p>`,
    cam: cam('saturation', 17, { az: 5 }), lit: 'saOut', look: {}, scene: 'saturation',
    fig: "在电源轨上被削波的输出",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opAmp: { text: "一个运放加两个电阻:R_s 接在输入端,R_f 把输出接回 − 输入端。", facts: () => [['gain', `${g(M.G_INV)}`]] },
  opWaves: { text: "蓝:输入。红:输出,大五倍并且反相。", facts: () => [['in', `${M.IN_AMP} V 峰值`], ['out', `${g(Math.abs(M.G_INV) * M.IN_AMP)} V 峰值`]] },
  oaSymbol: { text: "运放的符号。绘图时常省略电源,但它们决定输出的限度。", facts: () => [['rails', `±${M.VCC} V`], ['A', '2 × 10⁵']] },
  oaCurve: { text: "v_o 随 v_d 的变化。只在微伏量级的窗口内是线性的;超出后在电源轨上变平。", facts: s => { const v = M.vd1(s.c); return [['v_d', `${r(v * 1e6, 1)} µV`], ['v_o', `${r(M.vOut(v))} V`]]; } },
  idFollower: { text: "输出接回 − 输入端:负反馈,增益为 1。", facts: () => [['v_o', 'v_s']] },
  idCurrent: { text: "规则 1:输入端不取走电流。", facts: () => [['i₊', '0'], ['i₋', '0']] },
  idShort: { text: "规则 2:有负反馈时,两个输入端电压相同。", facts: () => [["v₊ − v₋", '0']] },
  ivCircuit: { text: "反相放大器。", facts: () => [['R_s', `${INV.Rs} kΩ`], ['R_f', `${INV.Rf} kΩ`], ['gain', `${g(M.G_INV)}`]] },
  ivGround: { text: "− 输入端:由反馈保持在 0 V,但并没有接地。", facts: () => [['v₋', "0 V"], ["输入电阻", `${M.R_IN_INV} kΩ`]] },
  ivWaves: { text: "输入与输出随时间的变化。", facts: s => { const t = s.c; return [['v_s', `${r(M.vsT(t))} V`], ['v_o', `${r(M.G_INV * M.vsT(t))} V`]]; } },
  suCircuit: { text: "三个带权重的输入接到同一个虚地。", facts: () => [['weights', M.W.map(w => g(w)).join(', ')]] },
  suBits: { text: "各位从 000 数到 111。实心圆点表示 1 V。", facts: s => [['code', bits(M.code(s.c))]] },
  suSteps: { text: "每个代码对应的输出:台阶等高。", facts: s => { const n = M.code(s.c); return [['code', bits(n)], ['v_o', `${g(M.CODES[n])} V`]]; } },
  niCircuit: { text: "同相放大器。", facts: () => [['R_s', `${NON.Rs} kΩ`], ['R_f', `${NON.Rf} kΩ`], ['gain', `${g(M.G_NON)}`]] },
  niWaves: { text: "同相,大四倍。", facts: s => { const v = M.NON_IN * M.vsT(s.c); return [['v_s', `${r(v)} V`], ['v_o', `${r(M.G_NON * v)} V`]]; } },
  dfCircuit: { text: "比值匹配的差分放大器。", facts: () => [['gain', `${DIF.R2 / DIF.R1}`], ["共模输出", `${g(M.DIF_CM)} V`]] },
  dfWaves: { text: "两个一起漂移的输入(蓝)和输出(红),输出只跟随它们的差。", facts: s => { const d = M.dd6(s.c); return [["v₂ − v₁", `${r(d, 3)} V`], ['v_o', `${r(DIF.R2 / DIF.R1 * d)} V`]]; } },
  saRails: { text: "输出不能超过电源电压。", facts: () => [['rails', `±${M.VCC} V`]] },
  saIdeal: { text: "增益乘以输入:理想模型预测的结果。", facts: s => [["输入峰值", `${r(M.amp7(s.c))} V`], ["要求", `${r(Math.abs(M.G_INV) * M.amp7(s.c))} V`]] },
  saOut: { text: "实际输出:输入超过 2.4 V 后被削波。", facts: s => { const a = M.amp7(s.c); return [["输入峰值", `${r(a)} V`], ['clipping', a > M.CLIP_AT ? 'yes' : 'no']]; } },
};
