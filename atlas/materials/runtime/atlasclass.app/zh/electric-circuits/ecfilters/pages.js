// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { RC, RLC } = M;
const [W1, W2] = M.w12(RLC.R), [V1, V2] = M.w12(RLC.R2);

export const PAGES = [
  {
    kicker: "第 9 章", title: "频率响应", sub: "滤波器、伯德图与谐振",
    body: `
      <p class="lede">电感的阻抗随频率升高而增大,电容的阻抗则随频率升高而减小,所以含有它们的电路对不同频率的信号反应不同。这就是<b>滤波器</b>:让某些频率通过,把另一些挡住。</p>
      <p>图中把一个 1 V 的正弦信号送入一个电阻和电容,并让频率扫过两个十倍频程,从 ω<sub><i>c</i></sub> = ${g(M.WC / 1000)} krad/s 的十分之一扫到它的十倍。低频时输出(红色)与输入一致;高频时输出变小,并且落后于输入。右边的图讲清了滤波器的全部:它在每个频率上的增益。</p>
      <p>滤波器无处不在:音箱上的音调控制,把低音送给低音喇叭的分频器,选出某一个电台的调谐器,每个模数转换器前面的抗混叠滤波器。本章内容包括:</p>
      <ul class="rules">
        <li><b>传递函数</b>与<b>截止频率</b>;</li>
        <li><b>分贝</b>与<b>伯德图</b>;</li>
        <li>RC <b>低通</b>与<b>高通</b>滤波器;</li>
        <li>串联<b>谐振</b>、<b>带宽</b>与<b>品质因数</b>,以及<b>带通</b>与<b>带阻</b>滤波器。</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opBode', look: {}, scene: 'open',
    fig: "随频率扫描的低通滤波器",
  },
  {
    kicker: '9.1', title: "传递函数", sub: "H(jω) = V_out/V_in",
    body: `
      <p class="lede">滤波器的<b>传递函数</b>是输出相量与输入相量之比,是频率的函数。它的模是增益,它的幅角是相移。</p>
      <p>对于 RC 电路,输出取自电容两端,用阻抗的分压公式可得</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{1/j\omega C}{R + 1/j\omega C} = \frac{1}{1 + j\omega RC} = \frac{1}{1 + j\omega/\omega_c}`)}</div>
      <p>其中<b>截止频率</b>为</p>
      <div class="eq">${tex(String.raw`\omega_c = \frac{1}{RC} = \frac{1}{${RC.R}\times${RC.C * 1e9}\times10^{-9}} = ${g(M.WC)}\ \text{rad/s} \quad (f_c = ${g(M.FC, 1)}\ \text{Hz})`)}</div>
      <p>模 |<i>H</i>| = 1/√(1 + (ω/ω<sub><i>c</i></sub>)²) 在直流时为 1,此时电容相当于开路;随着电容把输出短路,它趋向 0。低频信号通过:这是<b>低通滤波器</b>。</p>
      <p>在 ω = ω<sub><i>c</i></sub> 处,|<i>H</i>| = 1/√2 = ${g(M.lpMag(1), 3)}。由于功率与电压的平方成正比,有一半的功率通过:所以 ω<sub><i>c</i></sub> 也叫<b>半功率频率</b>,是通带边缘的通行定义。</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.1', '0.5', '1', '2', '10'], [["|<i>H</i>|", ...[0.1, 0.5, 1, 2, 10].map(u => g(M.lpMag(u), 3))], ['phase', ...[0.1, 0.5, 1, 2, 10].map(u => `${g(M.lpPh(u), 1)}°`)]])}`,
    cam: cam('transfer', 25, { az: 6, dx: -0.2 }), lit: 'tfHalf', look: {}, scene: 'transfer',
    fig: "RC 低通滤波器及其增益",
  },
  {
    kicker: '9.2', title: "分贝与伯德图", sub: "每十倍频程 −20 dB",
    body: `
      <p class="lede">增益的跨度可达许多个数量级,所以工程师用对数坐标来作图。以<b>分贝</b>表示的增益为</p>
      <div class="eq">${tex(String.raw`|H|_{\text{dB}} = 20\log_{10}|H|`)}</div>
      ${rows(["|<i>H</i>|", '10', '2', '1', '1/√2', '1/2', '1/10', '1/100'], [['dB', ...[10, 2, 1, Math.SQRT1_2, 0.5, 0.1, 0.01].map(m => g(M.dB(m), 1))]])}
      <p><b>伯德图</b>把以 dB 为单位的增益和相位画在对数频率轴上,轴上每一格是一个<b>十倍频程</b>(10 倍)。多级电路中相乘的增益,用 dB 表示就变成了简单相加。</p>
      <p>在伯德图上,低通滤波器几乎是两条直线(蓝色)。远低于 ω<sub><i>c</i></sub> 时,|<i>H</i>| ≈ 1:0 dB。远高于它时,|<i>H</i>| ≈ ω<sub><i>c</i></sub>/ω:频率每增加一个十倍频程,增益除以 10,即<b>每十倍频程下降 20 dB</b>。两条直线在 ω<sub><i>c</i></sub> 处相交,真实曲线在此处比它们低 ${g(-M.dB(M.lpMag(1)), 2)} dB:这就是 <b>−3 dB 点</b>。</p>
      <p>相位从 0° 降到 −90°,在 ω<sub><i>c</i></sub> 处为 −45°。用渐近线作草图,是工程师一眼看出电路响应的办法;含 <i>n</i> 个电容和电感的滤波器,每十倍频程最多可下降 20<i>n</i> dB。</p>`,
    cam: cam('bode', 25, { az: -6, dx: 0.1 }), lit: 'bdMag', look: {}, scene: 'bode',
    fig: "低通滤波器的伯德图",
  },
  {
    kicker: '9.3', title: "高通滤波器", sub: "把 R 与 C 对调",
    body: `
      <p class="lede">把电阻和电容对调,让输出取自电阻两端。这时电容挡住低频、让高频通过:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{R}{R + 1/j\omega C} = \frac{j\omega/\omega_c}{1 + j\omega/\omega_c}`)}</div>
      <p>截止频率不变,ω<sub><i>c</i></sub> = 1/<i>RC</i> = ${g(M.WC)} rad/s。低于它时,增益以<b>每十倍频程 +20 dB</b> 的速率上升;高于它时,增益为 0 dB。这张伯德图是低通图关于 ω<sub><i>c</i></sub> 的镜像,相位从 +90° 降到 0°,在 ω<sub><i>c</i></sub> 处为 +45°。</p>
      <p>在每个频率上,两个输出是同一个分压器的两个部分,所以它们的相量之和等于输入。它们的模不是简单相加,但它们的功率是:|<i>H</i><sub>LP</sub>|² + |<i>H</i><sub>HP</sub>|² = 1。</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.01', '0.1', '1', '10', '100'], [["低通(dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.lpMag(u)), 1))], ["高通(dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.hpMag(u)), 1))]])}
      <p>频率为几赫兹的高通滤波器就是放大器级间的<b>耦合电容</b>:它在让信号通过的同时,挡住前一级的直流电平,使其不干扰后一级。</p>`,
    cam: cam('highpass', 25, { az: 6, dx: -0.2 }), lit: 'hpCurve', look: {}, scene: 'highpass',
    fig: "RC 高通滤波器",
  },
  {
    kicker: '9.4', title: "串联谐振", sub: "ω₀ = 1/√(LC)",
    body: `
      <p class="lede">在串联 RLC 电路中,阻抗为</p>
      <div class="eq">${tex(String.raw`Z = R + j\Big(\omega L - \frac{1}{\omega C}\Big)`)}</div>
      <p>电感的电抗随 ω 增大,电容的电抗随 ω 减小。在某一个频率上两者相等而相互抵消,只剩下 <i>Z</i> = <i>R</i>,阻抗最小。这就是<b>谐振</b>:</p>
      <div class="eq">${tex(String.raw`\omega_0 L = \frac{1}{\omega_0 C} \quad\Rightarrow\quad \omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{${RLC.L}\times${RLC.C * 1e6}\times10^{-6}}} = ${g(M.W0)}\ \text{rad/s}`)}</div>
      <p>(<i>f</i><sub>0</sub> = ${g(M.F0, 1)} Hz。)第 7 章中振荡衰减所用的也是这个 ω₀:电路在它自然振荡的频率上响应最强。</p>
      <p>用 ${RLC.V} V 峰值驱动时,电流在谐振处达到峰值 <i>V</i>/<i>R</i> = ${RLC.V}/${RLC.R} = ${g(M.iPk(RLC.R, 1))} A,并且与电源同相。偏离谐振后电抗重新出现,电流下降:在 0.5ω₀ 处为 ${g(M.iPk(RLC.R, 0.5), 3)} A。</p>
      <p>谐振时电容的电压为 <i>I</i>/(ω₀<i>C</i>) = ${g(M.VC_RES)} V 峰值,是电源 ${RLC.V} V 的 ${g(M.Q)} 倍。电感的电压与之大小相等、方向相反,所以在回路中相互抵消。谐振电路会放大电压,这在收音机里很有用,在电力系统中则很危险。</p>`,
    cam: cam('resonance', 25, { az: -6, dx: -0.2 }), lit: 'rsCurve', look: {}, scene: 'resonance',
    fig: "在谐振处达到峰值的电流",
  },
  {
    kicker: '9.5', title: "带宽与 Q", sub: "B = R/L,Q = ω₀/B",
    body: `
      <p class="lede">输出取自电阻两端:<i>H</i> = <i>R</i>/<i>Z</i>,在 ω₀ 处为 1,向两侧下降。这是<b>带通滤波器</b>。它的频带有多窄,取决于 <i>R</i>。</p>
      <p><b>半功率频率</b> ω<sub>1</sub> 和 ω<sub>2</sub>(此处 |<i>H</i>| = 1/√2)标出频带的两个边缘。它们之差是<b>带宽</b>,ω₀ 与带宽之比是<b>品质因数</b>:</p>
      <div class="eq">${tex(String.raw`B = \omega_2 - \omega_1 = \frac{R}{L}, \qquad Q = \frac{\omega_0}{B} = \frac{\omega_0 L}{R}`)}</div>
      ${rows(["<i>R</i>", "<i>B</i>(rad/s)", "<i>Q</i>", "ω<sub>1</sub>(rad/s)", "ω<sub>2</sub>(rad/s)"], [[`${RLC.R} Ω`, g(M.bw(RLC.R)), g(M.Q), g(W1, 0), g(W2, 0)], [`${RLC.R2} Ω`, g(M.bw(RLC.R2)), g(M.Q2), g(V1, 0), g(V2, 0)]])}
      <p>电阻越小,<i>Q</i> 越高,峰越尖锐。<i>Q</i> 较高时,频带几乎以 ω₀ 为中心:ω<sub>1,2</sub> ≈ ω₀ ∓ <i>B</i>/2。精确地说,ω₀ = √(ω<sub>1</sub>ω<sub>2</sub>),是几何平均数。</p>
      <p><i>Q</i> 是同一个数的三种看法:峰的尖锐程度;谐振时的电压放大倍数(电容的 ${g(M.VC_RES)} V 是电源的 <i>Q</i> = ${g(M.Q)} 倍);还有,如第 7 章所述,自由振荡衰减得有多慢。调幅收音机需要足够高的 <i>Q</i>,才能让一个电台 10 kHz 的频道通过,并抑制邻近的电台;石英晶体的 <i>Q</i> 可达几万。</p>`,
    cam: cam('quality', 16, { az: 5 }), lit: 'qHigh', look: {}, scene: 'quality',
    fig: "两条带通响应,Q = 5 和 Q = 1",
  },
  {
    kicker: '9.6', title: "带阻滤波器", sub: "在 ω₀ 处的陷波",
    body: `
      <p class="lede">改为把输出取自电感和电容两者的串联两端。谐振时它们的阻抗相互抵消,相当于短路,输出为零。偏离 ω₀ 时它们合起来的电抗很大,输入的大部分出现在它们两端。这是<b>带阻滤波器</b>,也叫<b>陷波滤波器</b>:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{j(\omega L - 1/\omega C)}{R + j(\omega L - 1/\omega C)}`)}</div>
      <p>带通与带阻的输出是同一个分压器的两个部分,所以它们的相量之和等于输入:<i>H</i><sub>BP</sub> + <i>H</i><sub>BS</sub> = 1。陷波器与带通滤波器具有相同的 ω₀、带宽和 <i>Q</i>:这里 ω₀ = ${g(M.W0)} rad/s,<i>B</i> = ${g(M.bw(RLC.R))} rad/s,<i>Q</i> = ${g(M.Q)}。</p>
      <p>陷波滤波器能去掉某一个不需要的频率而保留其余部分:比如输电线在心电图和音频设备中感应出的 60 Hz 嗡声,或某个很强的干扰电台。</p>
      ${rows(['filter', 'passes', "输出取自", "在 ω₀ 处"], [["低通(RC)", "低于 ω<sub><i>c</i></sub>", "<i>C</i>", '—'], ["高通(RC)", "高于 ω<sub><i>c</i></sub>", "<i>R</i>", '—'], ["带通(RLC)", "在 ω₀ 附近", "<i>R</i>", "|<i>H</i>| = 1"], ["带阻(RLC)", "远离 ω₀", "<i>L</i> 和 <i>C</i>", "|<i>H</i>| = 0"]])}
      <p>这些无源滤波器只会损失信号。加上运放(第 5 章),同样的思路就能做成有增益、滚降更陡的<b>有源滤波器</b>,这是电子学或信号与系统课程的内容。</p>`,
    cam: cam('bandstop', 25, { az: 6, dx: -0.2 }), lit: 'bsCurve', look: {}, scene: 'bandstop',
    fig: "陷波滤波器",
  },
];

const r = (x, n = 2) => f(x, n);
const lpFacts = s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['|H|', r(M.lpMag(u), 3)], ['dB', r(M.dB(M.lpMag(u)), 1)], ['phase', `${r(M.lpPh(u), 1)}°`]]; };
const rsFacts = (fn, R = RLC.R) => s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['|H|', r(fn(R, u), 3)]]; };
export const PLATES = {
  opScope: { text: "低通滤波器在当前频率下的输入(蓝)与输出(红)。", facts: lpFacts },
  opBode: { text: "滤波器在每个频率上的增益,以分贝表示。", facts: lpFacts },
  tfCircuit: { text: "RC 低通滤波器:R 串联,输出取自 C 两端。", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`], ['f_c', `${r(M.FC, 1)} Hz`]] },
  tfHalf: { text: "截止点:增益为 1/√2,即半功率。", facts: () => [['|H(ω_c)|', r(M.lpMag(1), 3)]] },
  tfCurve: { text: "增益随频率的变化,线性坐标。", facts: lpFacts },
  bdAsymptotes: { text: "直线近似:先是平坦的,然后每十倍频程下降 20 dB。", facts: () => [['slope', "−20 dB/十倍频程"]] },
  bdMag: { text: "以分贝表示的幅值,频率轴为对数坐标。", facts: lpFacts },
  bdPhase: { text: "相位:从 0° 到 −90°。", facts: lpFacts },
  hpCircuit: { text: "RC 高通滤波器:C 串联,输出取自 R 两端。", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`]] },
  hpLow: { text: "同样的元件构成的低通响应。", facts: () => [] },
  hpCurve: { text: "高通响应。", facts: s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['dB', r(M.dB(M.hpMag(u)), 1)], ['phase', `${r(M.hpPh(u), 1)}°`]]; } },
  rsCircuit: { text: "串联 RLC 电路,输出取自 R 两端。", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`], ['f₀', `${r(M.F0, 1)} Hz`]] },
  rsCurve: { text: "电流随频率的变化:在谐振处出现峰值。", facts: s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['I', `${r(M.iPk(RLC.R, u), 3)} A`], ['|Z|', `${r(M.zMag(RLC.R, u), 1)} Ω`]]; } },
  qLow: { text: "R = 100 Ω:Q = 1,响应较宽。", facts: rsFacts(M.bpMag, RLC.R2) },
  qHalf: { text: "半功率电平,1/√2。", facts: () => [['|H|', r(Math.SQRT1_2, 3)]] },
  qHigh: { text: "R = 20 Ω:Q = 5,响应尖锐。标出了它的截止频率。", facts: () => [['B', `${r(M.bw(RLC.R), 0)} rad/s`], ['Q', r(M.Q, 0)], ["ω₁, ω₂", `${r(W1, 0)}, ${r(W2, 0)} rad/s`]] },
  bsCircuit: { text: "陷波滤波器:输出取自 L 和 C 两端。", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`]] },
  bsPass: { text: "同一电路的带通响应。", facts: () => [] },
  bsCurve: { text: "陷波:输出在 ω₀ 处消失。", facts: rsFacts(M.bsMag) },
};
