// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pol = (z, n = 2) => `${g(M.abs(z), n)}∠${g(M.deg(M.arg(z)), 2)}°`;
const { MAINS, PART } = M;
const XL = M.Z_L[1], XC = -M.Z_C[1];

export const PAGES = [
  {
    kicker: "第8章", title: "正弦量与相量", sub: "用复数分析交流电路",
    body: `
      <p class="lede">电网输送的是正弦电压:在美国是 ${MAINS.Vrms} V、${MAINS.f} Hz。收音机、音频以及大部分信号处理,也都是由正弦信号构成的。而由正弦信号驱动的线性电路,在暂态消失之后,各处的响应都是同频率的正弦量。</p>
      <p>用导数来求解这样的电路很费力。本章的诀窍是把每个正弦量看作复平面中一支转动的箭头的投影:<b>相量</b>。图中就是这样表示插座电压的:一支长 ${g(M.VM, 1)} V 的箭头,每秒转 ${MAINS.f} 圈,它的实部(蓝色)就是每个时刻的电压。</p>
      <p>有了相量,电容和电感就成了复数电阻,求导变成乘法,前五章中的每一种直流方法都可以原样使用。本章内容包括:</p>
      <ul class="rules">
        <li><b>正弦量</b>、<b>有效值</b>(rms)与<b>相量</b>;</li>
        <li><b>阻抗</b>与相量电路分析;</li>
        <li>交流<b>功率</b>:平均功率、无功功率与视在功率,以及<b>功率因数</b>。</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opPhasor', look: {}, scene: 'open',
    fig: "转动的相量及它画出的波形",
  },
  {
    kicker: '8.1', title: "正弦量", sub: "v = V_m cos(ωt + φ)",
    body: `
      <p class="lede">正弦电压写作</p>
      <div class="eq">${tex(String.raw`v(t) = V_m\cos(\omega t + \phi)`)}</div>
      <p>它含有三个数:<b>振幅</b> <i>V<sub>m</sub></i>(峰值)、以 rad/s 为单位的<b>角频率</b> ω,以及<b>相位</b> φ,它使波形在时间上平移。</p>
      <p>波形每隔一个<b>周期</b> <i>T</i> = 2π/ω 重复一次;<b>频率</b> <i>f</i> = 1/<i>T</i> 以赫兹(每秒的周数)为单位,所以 ω = 2π<i>f</i>。对于美国的市电:</p>
      ${rows(['', 'value'], [["频率 <i>f</i>", `${MAINS.f} Hz`], ["角频率 ω = 2π<i>f</i>", `${g(M.OMEGA, 1)} rad/s`], ["周期 <i>T</i> = 1/<i>f</i>", `${g(M.T_MS, 2)} ms`], ["振幅 <i>V<sub>m</sub></i>", `${g(M.VM, 1)} V`]])}
      <p>振幅并不是 ${MAINS.Vrms} V。标签上的 ${MAINS.Vrms} V 是<b>有效值</b>(8.2);峰值是它的 √2 倍,即 ${g(M.VM, 1)} V。欧洲的 230 V 市电,峰值约为 325 V。</p>
      <p>两个正弦量频率相同时,它们的相位差说明哪一个在前。如果 <i>v</i> = cos(ω<i>t</i> + 30°),<i>i</i> = cos(ω<i>t</i> − 20°),则 <i>v</i> <b>超前</b> <i>i</i> 50°:它提前一个周期的 50° 到达每个峰值。正弦是滞后 90° 的余弦:sin ω<i>t</i> = cos(ω<i>t</i> − 90°)。</p>`,
    cam: cam('sinusoid', 16, { az: 5 }), lit: 'snParts', look: {}, scene: 'sinusoid',
    fig: "墙上插座的电压",
  },
  {
    kicker: '8.2', title: "有效值", sub: "等效的直流值",
    body: `
      <p class="lede">正弦量的平均值为零,所以平均值并不能说明它能做多少功。决定发热的是平均<i>功率</i>,它与电压的<i>平方</i>成正比。</p>
      <p>把插座接到一盏 ${M.LAMP} Ω 的灯上。功率 <i>v</i>²/<i>R</i>(红色)每个周期在 0 和 ${g(M.P_PEAK, 1)} W 之间摆动两次(灯以 ${2 * MAINS.f} Hz 闪烁,太快而看不出)。因为 cos² 的平均值是 ½,平均功率恰好是峰值的一半:${g(M.P_LAMP, 1)} W(蓝色)。</p>
      <p><b>方均根</b>值就是能提供同样平均功率的直流电压:先平方、再取平均、再开方。</p>
      <div class="eq">${tex(String.raw`V_{rms} = \sqrt{\frac{1}{T}\int_0^T v^2\,dt} = \frac{V_m}{\sqrt 2}`)}</div>
      <p>√2 只对正弦量成立;方波的有效值等于它的峰值。有了有效值,直流的功率公式就可以原样沿用:</p>
      <div class="eq">${tex(String.raw`P = \frac{V_{rms}^2}{R} = \frac{${MAINS.Vrms}^2}{${M.LAMP}} = ${g(M.P_LAMP)}\ \text{W}`)}</div>
      <p>除非另有说明,仪表、铭牌和墙上插座给出的都是有效值。这盏灯的电流有效值为 ${g(MAINS.Vrms / M.LAMP, 3)} A,峰值为 ${g(MAINS.Vrms / M.LAMP * Math.SQRT2, 3)} A。</p>`,
    cam: cam('rms', 16, { az: -5 }), lit: 'rmAverage', look: {}, scene: 'rms',
    fig: "流入灯的功率",
  },
  {
    kicker: '8.3', title: "相量", sub: "把正弦量表示为复数",
    body: `
      <p class="lede">欧拉公式 <i>e<sup>jθ</sup></i> = cos θ + <i>j</i> sin θ,使余弦成为一个转动复数的实部(工程师用 <i>j</i> 表示 √−1,因为 <i>i</i> 已经表示电流):</p>
      <div class="eq">${tex(String.raw`V_m\cos(\omega t + \phi) = \operatorname{Re}\big\{V_m e^{j\phi}\,e^{j\omega t}\big\}`)}</div>
      <p>电路中的每个电压和电流都含有因子 <i>e<sup>jωt</sup></i>,所以把它去掉。剩下的是一个同时包含振幅和相位的复数,这就是<b>相量</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf V = V_m\angle\phi = V_m e^{j\phi}`)}</div>
      <p>同频率正弦量相加,就变成复数相加。取 3 cos ω<i>t</i> + 4 sin ω<i>t</i>。写成相量,3∠0° + 4∠−90° = 3 − <i>j</i>4,它的长度为 √(3² + 4²) = ${g(M.abs(M.SUM))},角度为 ${g(M.deg(M.arg(M.SUM)), 2)}°:</p>
      <div class="eq">${tex(String.raw`3\cos\omega t + 4\sin\omega t = 5\cos(\omega t - ${g(-M.deg(M.arg(M.SUM)), 2)}^\circ)`)}</div>
      <p>图中两支蓝色箭头首尾相接,一起转动;红色和矢量的投影就是红色的波。(这里 ω = 1000 rad/s,所以转一圈需要 2π ms。)</p>
      <p>求导就是乘以 <i>j</i>ω,因为 <i>e<sup>jωt</sup></i> 的 d/d<i>t</i> 是 <i>j</i>ω<i>e<sup>jωt</sup></i>:转 90°,再拉伸 ω 倍。积分则是除以 <i>j</i>ω。正是这一点,把电路的微分方程变成了代数方程。</p>`,
    cam: cam('phasors', 25, { az: 6, dx: 0.1 }), lit: 'phSum', look: {}, scene: 'phasors',
    fig: "两个相量及它们的和",
  },
  {
    kicker: '8.4', title: "阻抗", sub: "Z = V/I",
    body: `
      <p class="lede">把每个元件的规律写成相量形式。电阻:<b>V</b> = <i>R</i><b>I</b>。电感:<i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> 变成 <b>V</b> = <i>j</i>ω<i>L</i><b>I</b>。电容:<i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> 变成 <b>I</b> = <i>j</i>ω<i>C</i><b>V</b>。每一个都是带复数<b>阻抗</b> <b>Z</b> = <b>V</b>/<b>I</b>(单位为欧姆)的欧姆定律:</p>
      ${rows(['element', "<b>Z</b>", `在 ${M.W} rad/s 时`, "<i>i</i> 相对于 <i>v</i>"], [[`<i>R</i> = ${PART.R} Ω`, "<i>R</i>", `${g(M.Z_R[0])} Ω`, "同相"], [`<i>L</i> = ${PART.L * 1e3} mH`, "<i>j</i>ω<i>L</i>", `<i>j</i>${g(XL)} Ω`, "滞后 90°"], [`<i>C</i> = ${PART.C * 1e6} µF`, "1/<i>j</i>ω<i>C</i> = −<i>j</i>/ω<i>C</i>", `−<i>j</i>${g(XC)} Ω`, "超前 90°"]])}
      <p>阻抗的虚部是它的<b>电抗</b> <i>X</i>。电感的电抗 ω<i>L</i> 随频率增大:直流时是短路,频率很高时是开路。电容的电抗 1/ω<i>C</i> 随频率减小:直流时开路,高频时短路。两者都与第 6 章中的直流规则一致。</p>
      <p>图中是电感:它的电流(红)在电压(蓝)之后四分之一个周期达到峰值。有一句助记口诀:<b>ELI the ICE man</b>。电感(L)中,电压(E)先于电流(I);电容(C)中,电流先于电压。</p>
      <p>阻抗的组合方式与电阻完全相同:串联时相加,并联时它们的倒数(<b>导纳</b> <b>Y</b> = 1/<b>Z</b>)相加。</p>`,
    cam: cam('impedance', 25, { az: -6, dx: 0.1 }), lit: 'imL', look: {}, scene: 'impedance',
    fig: "复平面上的阻抗",
  },
  {
    kicker: '8.5', title: "相量电路分析", sub: "直流方法,复数运算",
    body: `
      <p class="lede">要求解稳态的交流电路:把每个电源变成相量,把每个元件变成阻抗,用任何直流方法(KVL、KCL、分压器、节点法、网孔法、戴维南)求解,再把相量变回正弦量。</p>
      <p>图中把 ${PART.R} Ω 和 ${PART.L * 1e3} mH 串联,由 <i>v</i> = ${M.VS} cos(${M.W}<i>t</i>) V 驱动。电感的阻抗为 <i>j</i>(${M.W})(${PART.L}) = <i>j</i>${g(XL)} Ω,所以</p>
      <div class="eq">${tex(String.raw`\mathbf Z = ${PART.R} + j${g(XL)} = ${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ\ \Omega, \qquad \mathbf I = \frac{\mathbf V}{\mathbf Z} = \frac{${M.VS}\angle 0^\circ}{${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ} = ${g(M.abs(M.I5))}\angle {-${g(M.deg(M.THETA), 2)}^\circ}\ \text{A}`)}</div>
      <p>极坐标形式的复数相除,是模相除、角度相减。变回时域:<i>i</i> = ${g(M.abs(M.I5))} cos(${M.W}<i>t</i> − ${g(M.deg(M.THETA), 2)}°) A。电流滞后电源 ${g(M.deg(M.THETA), 2)}°。</p>
      <p>各元件的电压:<b>V</b><sub><i>R</i></sub> = <i>R</i><b>I</b> = ${pol(M.VR5)} V,<b>V</b><sub><i>L</i></sub> = <i>j</i>${g(XL)}<b>I</b> = ${pol(M.VL5)} V。它们的峰值之和为 ${g(M.abs(M.VR5) + M.abs(M.VL5))} V,比电源的 ${M.VS} V 大,但 KVL 仍然成立:两个峰值出现在不同的时刻。把它们当作箭头首尾相接,恰好加得 ${M.VS}∠0°(红色)。</p>`,
    cam: cam('analysis', 25, { az: 6, dx: -0.1 }), lit: 'anSum', look: {}, scene: 'analysis',
    fig: "作为相量的串联 RL 电路的各电压",
  },
  {
    kicker: '8.6', title: "交流功率", sub: "P、Q、S 与功率因数",
    body: `
      <p class="lede">流入同一 RL 负载的瞬时功率为 <i>p</i> = <i>vi</i>。电流滞后时,它以电源频率的两倍在 ${g(M.P_AVG - M.S_APP)} W 和 ${g(M.P_AVG + M.S_APP)} W 之间摆动。每个周期中有一部分时间它为<i>负</i>:电感把储存的能量还给电源。</p>
      <p>它的平均值是<b>平均功率</b>(<b>有功功率</b>),即做功并产生热的那一部分:</p>
      <div class="eq">${tex(String.raw`P = V_{rms}I_{rms}\cos\theta = ${g(M.VRMS)}\times${g(M.IRMS, 4)}\times${g(M.PF)} = ${g(M.P_AVG)}\ \text{W}`)}</div>
      <p>其中 θ 是电压与电流之间的夹角,也就是负载阻抗的幅角。验算:全部功率都进入电阻,<i>I</i><sub>rms</sub>²<i>R</i> = ${g(M.IRMS ** 2, 3)} × ${PART.R} = ${g(M.IRMS ** 2 * PART.R)} W。</p>
      <p>再有两个量,就构成了<b>功率三角形</b>:</p>
      ${rows(['', 'formula', 'here', 'unit'], [["视在功率 <i>S</i>", "<i>V</i><sub>rms</sub><i>I</i><sub>rms</sub>", g(M.S_APP), 'VA'], ["有功功率 <i>P</i>", "<i>S</i> cos θ", g(M.P_AVG), 'W'], ["无功功率 <i>Q</i>", "<i>S</i> sin θ", g(M.Q), 'var'], ["功率因数", "cos θ", g(M.PF), 'lagging']])}
      <p><i>Q</i> 衡量的是每个周期中来回流动而没有被利用的能量。<b>功率因数</b> <i>P</i>/<i>S</i> = cos θ 说明有多少电流在做有用功:这里是 ${g(M.PF * 100, 0)}%。纯电阻的功率因数为 1;纯电感或纯电容的功率因数为 0。</p>`,
    cam: cam('power', 25, { az: -6, dx: 0.1 }), lit: 'pwTriangle', look: {}, scene: 'power',
    fig: "瞬时功率与功率三角形",
  },
  {
    kicker: '8.7', title: "功率因数校正", sub: "抵消无功电流",
    body: `
      <p class="lede">电源必须提供全部电流,峰值 ${g(M.abs(M.I5))} A,但只有一部分在做功。其余部分仍然会使导线发热、给发电机增加负担,所以电力公司会向大用户(装满电动机的工厂,电动机是感性的)收取功率因数过低的费用。</p>
      <p>解决办法是在负载两端并联一个电容。电容的电流超前 90°,与电感的滞后部分方向相反,两者相互抵消。要抵消 <i>Q</i> = ${g(M.Q)} var:</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\omega V_{rms}^2} = \frac{${g(M.Q)}}{${M.W}\times ${g(M.VRMS)}^2} = ${g(M.C_PF * 1e6)}\ \mu\text{F}`)}</div>
      <p>图中逐步接入这个电容。负载的电流不变,为 ${pol(M.I5)} A(蓝色);电容增加 ${pol(M.IC7)} A,方向笔直向上;电源的电流(红色)是两者之和,即用相量写出的 KCL。电容完全接入后为 ${pol(M.I7)} A:与电压同相,功率因数为 1。</p>
      ${rows(['', 'before', 'after'], [["电源电流(峰值)", `${g(M.abs(M.I5))} A`, `${g(M.abs(M.I7))} A`], ["功率因数", g(M.PF), '1'], ["有功功率", `${g(M.P_AVG)} W`, `${g(M.P_AVG)} W`], ["视在功率", `${g(M.S_APP)} VA`, `${g(M.P_AVG)} VA`]])}
      <p>负载得到同样的 ${g(M.P_AVG)} W,而电源提供的电流减少了 ${g((1 - M.abs(M.I7) / M.abs(M.I5)) * 100, 0)}%。与电流平方成正比的线路损耗,下降了 ${g((1 - (M.abs(M.I7) / M.abs(M.I5)) ** 2) * 100, 0)}%。</p>`,
    cam: cam('pfc', 25, { az: 6, dx: -0.1 }), lit: 'pfSource', look: {}, scene: 'pfc',
    fig: "抵消无功电流的电容",
  },
];

const r = (x, n = 2) => f(x, n);
const ang = (z, n = 1) => `${r(M.abs(z), 2)}∠${r(M.deg(M.arg(z)), n)}°`;
export const PLATES = {
  opPhasor: { text: "相量:一支以 ω 转动的箭头。它的实部(蓝色)就是此刻的电压。", facts: s => [['angle', `${r(M.deg(M.thM(s.c)) % 360, 0)}°`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  opWave: { text: "插座电压随时间的变化。", facts: () => [['peak', `${r(M.VM, 1)} V`], ['rms', `${MAINS.Vrms} V`], ['f', `${MAINS.f} Hz`]] },
  snWave: { text: "正弦量:振幅、频率与相位。", facts: s => [['t', `${r(M.scrollM(s.c), 2)} ms`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  snParts: { text: "振幅:从坐标轴到峰值;周期:从一个峰到下一个峰。", facts: () => [['V_m', `${r(M.VM, 1)} V`], ['T', `${r(M.T_MS)} ms`]] },
  rmPower: { text: "流入 144 Ω 灯的功率:始终为正,每个周期出现两次峰值。", facts: s => [['p', `${r(M.pLamp(M.scrollM(s.c)), 1)} W`]] },
  rmAverage: { text: "平均功率:对正弦量来说,是峰值的一半。", facts: () => [['P', `${r(M.P_LAMP, 0)} W`], ['V_rms', `${MAINS.Vrms} V`]] },
  phParts: { text: "两个相量首尾相接相加,以及它们所代表的波形。", facts: () => [['first', '3∠0°'], ['second', '4∠−90°']] },
  phSum: { text: "和:一个相量,一个正弦量。", facts: () => [['sum', ang(M.SUM, 2)]] },
  imR: { text: "电阻的阻抗:实数。", facts: () => [['Z_R', `${PART.R} Ω`]] },
  imC: { text: "电容的阻抗:负虚数。", facts: () => [['Z_C', `−j${r(XC, 0)} Ω`]] },
  imL: { text: "电感的阻抗:正虚数。", facts: () => [['Z_L', `j${r(XL, 0)} Ω`]] },
  imWaves: { text: "电感的电压与电流:电流落后四分之一个周期。", facts: () => [['phase', "i 滞后 v 90°"]] },
  anCircuit: { text: "以 1000 rad/s 驱动的串联 RL 电路。", facts: () => [['Z', ang(M.Z_RL, 2) + ' Ω'], ['I', ang(M.I5, 2) + ' A']] },
  anParts: { text: "电阻与电感的电压,互成直角。", facts: () => [['V_R', ang(M.VR5) + ' V'], ['V_L', ang(M.VL5) + ' V']] },
  anSum: { text: "它们的相量和:电源电压。", facts: () => [['V_s', `${M.VS}∠0° V`]] },
  pwCurve: { text: "瞬时功率,每个周期中有一部分为负。", facts: s => [['p', `${r(M.p6(M.scrollW(s.c)), 1)} W`]] },
  pwAverage: { text: "它的平均值:有功功率。", facts: () => [['P', `${r(M.P_AVG, 0)} W`]] },
  pwTriangle: { text: "功率三角形:有功功率为底,无功功率为高,视在功率为斜边。", facts: () => [['S', `${r(M.S_APP, 0)} VA`], ['P', `${r(M.P_AVG, 0)} W`], ['Q', `${r(M.Q, 0)} var`], ['pf', r(M.PF)]] },
  pfCircuit: { text: "两端并联了电容的 RL 负载。", facts: () => [['C', `${r(M.C_PF * 1e6)} µF`]] },
  pfCap: { text: "电容的电流:比电压超前 90°。", facts: s => [['I_C', `${r(M.abs(M.IC7) * M.pfK(s.c))} A`]] },
  pfLoad: { text: "负载的电流,不论有没有电容都一样。", facts: () => [['I', ang(M.I5) + ' A']] },
  pfSource: { text: "电源提供的电流:负载加电容。", facts: s => { const I = M.iSrc(M.pfK(s.c)); return [['I', ang(I) + ' A'], ['pf', r(Math.cos(M.arg(I)))]]; } },
};
