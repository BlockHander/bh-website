// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Lm = M.L * 1e3, Cu = M.C * 1e6;
const OV = M.coeffs(M.R_OVER), CR = M.coeffs(M.R_CRIT), UN = M.UND;
const ipk = R => Math.max(...Array.from({ length: 2001 }, (_, k) => Math.abs(M.iNat(R, k / 1000))));

export const PAGES = [
  {
    kicker: "第 7 章", title: "二阶电路", sub: "RLC 电路、阻尼与振荡",
    body: `
      <p class="lede">把电容和电感放进同一个电路,就会出现新的现象。能量可以在它们之间来回传递,从电容的电场传到电感的磁场,再传回来,所以电路可以<b>振荡</b>。</p>
      <p>图中,一个充电到 ${M.V0} V 的 ${Cu} µF 电容,被接到串联的 ${M.R_UNDER} Ω 电阻和 ${Lm} mH 电感上。电压并不像在 RC 电路中那样单纯地衰减:它越过零点,摆回来,然后逐渐衰减,每毫秒约振荡 ${g(M.F_D, 2)} 个周期。</p>
      <p>两个储能元件会给出一个二阶微分方程:这就是<b>二阶电路</b>。本章内容包括:</p>
      <ul class="rules">
        <li>串联 RLC 电路的<b>特征方程</b>及其两个根;</li>
        <li>三种响应:<b>过阻尼</b>、<b>临界阻尼</b>与<b>欠阻尼</b>;</li>
        <li><b>阶跃响应</b>与超调;</li>
        <li>电容与电感之间传递的能量。</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "串联 RLC 电路的振铃",
  },
  {
    kicker: '7.1', title: "特征方程", sub: "s² + 2αs + ω₀² = 0",
    body: `
      <p class="lede">在串联 RLC 电路中,同一个电流 <i>i</i> 流过所有元件。沿回路列 KVL,并用电容电压 <i>v</i> 表示电流 <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i>:</p>
      <div class="eq">${tex(String.raw`LC\,\frac{d^2v}{dt^2} + RC\,\frac{dv}{dt} + v = 0`)}</div>
      <p>像解任何常系数线性方程一样,试取 <i>v</i> = <i>Ae<sup>st</sup></i>。每求一次导数就带出一个 <i>s</i>,整体约去后得到<b>特征方程</b>:</p>
      <div class="eq">${tex(String.raw`s^2 + 2\alpha s + \omega_0^2 = 0, \qquad \alpha = \frac{R}{2L}, \quad \omega_0 = \frac{1}{\sqrt{LC}}`)}</div>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}`)}</div>
      <p><b>α</b> 是<b>阻尼系数</b>,<b>ω₀</b> 是<b>谐振频率</b>,二者单位都是 s⁻¹(rad/s)。取 ${Lm} mH 和 ${Cu} µF 时,ω₀ = 1/√(${tex.inline(String.raw`10^{-8}`)}) = ${g(M.W0 * 1000)} rad/s,与 <i>R</i> 的大小无关。</p>
      <p>图中画出了 <i>R</i> 从 0 扫到 ${M.R_MAX} Ω 时两个根在 <b>s 平面</b>上的位置。当 α &lt; ω₀ 时,根号内为负,两个根是一对共轭复数,落在半径为 ω₀ 的圆上。α = ω₀ 时,两根在实轴上相遇;再往后,它们沿实轴分开。根的位置决定了一切:</p>
      ${rows(['', 'condition', 'roots', 'here'], [['overdamped', "α &gt; ω₀", "两个实根", `<i>R</i> &gt; ${g(M.R_CRIT)} Ω`], ["临界阻尼", "α = ω₀", "一个重实根", `<i>R</i> = ${g(M.R_CRIT)} Ω`], ['underdamped', "α &lt; ω₀", "共轭复根", `<i>R</i> &lt; ${g(M.R_CRIT)} Ω`]])}
      <p>分界电阻为 <i>R</i> = 2√(<i>L</i>/<i>C</i>) = ${g(M.R_CRIT)} Ω。</p>`,
    cam: cam('roots', 25, { az: 6, dx: -0.2 }), lit: 'rtRoots', look: {}, scene: 'roots',
    fig: "R 变化时,根在 s 平面上的轨迹",
  },
  {
    kicker: '7.2', title: "过阻尼", sub: "两个实根",
    body: `
      <p class="lede">当 <i>R</i> = ${M.R_OVER} Ω 时,α = ${M.R_OVER}/(2 × ${M.L}) = ${g(M.alphaOf(M.R_OVER) * 1000)} s⁻¹,大于 ω₀。两个根是实数:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = ${g((OV.s1 + OV.s2) * 500)} \pm \sqrt{${g(-(OV.s1 + OV.s2) * 500)}^2 - ${g(M.W0 * 1000)}^2} = ${g((OV.s1 + OV.s2) * 500)} \pm ${g((OV.s1 - OV.s2) * 500)}`)}</div>
      <p>所以 <i>s</i><sub>1</sub> = ${g(OV.s1 * 1000)} s⁻¹,<i>s</i><sub>2</sub> = ${g(OV.s2 * 1000)} s⁻¹。响应是两个衰减指数函数之和:</p>
      <div class="eq">${tex(String.raw`v(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}`)}</div>
      <p>两个未知数需要两个初始条件。电容电压不能突变,所以 <i>v</i>(0) = ${M.V0} V。电感电流同样不能突变,而它原来为零,所以 <i>i</i>(0) = <i>C</i> d<i>v</i>/d<i>t</i>(0) = 0:</p>
      <div class="eq">${tex(String.raw`A_1 + A_2 = ${M.V0}, \qquad s_1A_1 + s_2A_2 = 0`)}</div>
      <p>解得 <i>A</i><sub>1</sub> = ${g(OV.A1, 2)} V,<i>A</i><sub>2</sub> = ${g(OV.A2, 2)} V。快的那一项在不到一毫秒内就消失了;慢的那一项,时间常数为 1/${g(-OV.s1 * 1000)} s = ${g(-1 / OV.s1)} ms,决定了整个过程要多久。电压降到零,但不越过零。电阻越大,<i>s</i><sub>1</sub> 越接近零,衰减就越慢。</p>`,
    cam: cam('over', 25, { az: -6, dx: -0.2 }), lit: 'ovCurve', look: {}, scene: 'over',
    fig: "过阻尼响应",
  },
  {
    kicker: '7.3', title: "临界阻尼", sub: "一个重根",
    body: `
      <p class="lede">当 <i>R</i> = ${g(M.R_CRIT)} Ω 恰好成立时,α = ω₀ = ${g(M.W0 * 1000)} s⁻¹,根号内为零:两个根都是 −α。同一个指数函数写两遍,并不是两个独立的解,第二个解变成 <i>te</i><sup>−α<i>t</i></sup>:</p>
      <div class="eq">${tex(String.raw`v(t) = (B_1 + B_2 t)\,e^{-\alpha t}`)}</div>
      <p>由 <i>v</i>(0) = ${M.V0} V 得 <i>B</i><sub>1</sub> = ${M.V0} V。由 d<i>v</i>/d<i>t</i>(0) = 0 得 <i>B</i><sub>2</sub> − α<i>B</i><sub>1</sub> = 0,所以 <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub> = ${g(CR.B2 * 1000)} V/s。</p>
      <p>这是电压不过冲、回到零最快的情形:电阻再小,电压就会越过零点;电阻再大,就成了过阻尼,回得更慢。电流在 <i>t</i> = 1/α = ${g(1 / CR.a, 2)} ms 时达到峰值 ${g(ipk(M.R_CRIT), 1)} mA。</p>
      <p>凡是过冲有害、速度又重要的地方,设计者都会让系统接近临界阻尼:比如要平稳停住、不来回摆动的仪表指针,汽车的悬架(一个机械二阶系统),还有在磁道之间移动的硬盘磁头。</p>`,
    cam: cam('critical', 25, { az: 6, dx: -0.2 }), lit: 'crCurve', look: {}, scene: 'critical',
    fig: "临界阻尼响应",
  },
  {
    kicker: '7.4', title: "欠阻尼", sub: "振铃",
    body: `
      <p class="lede">当 <i>R</i> = ${M.R_UNDER} Ω 时,α = ${g(UN.a * 1000)} s⁻¹ 小于 ω₀,根是复数:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm j\omega_d, \qquad \omega_d = \sqrt{\omega_0^2 - \alpha^2} = \sqrt{${g(M.W0 * 1000)}^2 - ${g(UN.a * 1000)}^2} = ${g(UN.wd * 1000)}\ \text{rad/s}`)}</div>
      <p>由欧拉公式,<i>e</i><sup>±<i>j</i>ω<i><sub>d</sub>t</i></sup> 合成余弦和正弦。响应是频率为<b>阻尼频率</b> ω<sub><i>d</i></sub> 的正弦波,包在一个衰减的包络线里:</p>
      <div class="eq">${tex(String.raw`v(t) = e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>由初始条件得 <i>B</i><sub>1</sub> = ${M.V0} V,<i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub>/ω<sub><i>d</i></sub> = ${g(UN.B2)} V。电压以周期 2π/ω<sub><i>d</i></sub> = ${g(M.T_D, 3)} ms(${g(M.F_D * 1000, 0)} Hz)振铃,同时包络线(蓝色)按 <i>e</i><sup>−α<i>t</i></sup> 收缩,每 ${g(1 / UN.a, 3)} ms 缩小为原来的 1/<i>e</i>。</p>
      <p>当 <i>R</i> → 0 时,α → 0:振铃永不衰减,ω<sub><i>d</i></sub> → ω₀。理想 LC 电路会以 ω₀ 永远振荡下去,这正是每台收音机调谐器的原理。</p>
      ${rows(["<i>R</i>", 'type', "根(s⁻¹)", "峰值 |<i>i</i>|"], [[`${M.R_OVER} Ω`, 'over', `${g(OV.s1 * 1000)}, ${g(OV.s2 * 1000)}`, `${g(ipk(M.R_OVER), 1)} mA`], [`${g(M.R_CRIT)} Ω`, 'critical', `${g(-CR.a * 1000)} twice`, `${g(ipk(M.R_CRIT), 1)} mA`], [`${M.R_UNDER} Ω`, 'under', `${g(-UN.a * 1000)} ± <i>j</i>${g(UN.wd * 1000)}`, `${g(ipk(M.R_UNDER), 1)} mA`]])}`,
    cam: cam('under', 25, { az: -6, dx: -0.2 }), lit: 'unEnvelope', look: {}, scene: 'under',
    fig: "欠阻尼响应",
  },
  {
    kicker: '7.5', title: "阶跃响应", sub: "终值加上自然响应",
    body: `
      <p class="lede">在 <i>t</i> = 0 时,把一个 ${M.VS} V 的电源接入串联 RLC 电路(<i>R</i> = ${M.R_UNDER} Ω),此时电容没有电荷,也没有电流。</p>
      <p>答案是<b>终值</b>加上自然响应,自然响应仍是上述三种之一:</p>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>在稳态直流下,电容相当于开路,电感相当于短路,所以没有电流流过,<i>v</i>(∞) = ${M.VS} V。初始条件为 <i>v</i>(0) = 0 和 d<i>v</i>/d<i>t</i>(0) = <i>i</i>(0)/<i>C</i> = 0,由此得 <i>B</i><sub>1</sub> = −${M.VS} V,<i>B</i><sub>2</sub> = −${g(UN.B2)} V。</p>
      <p>电压会<b>过冲</b>。第一个峰出现在开关闭合后半个振铃周期,即 π/ω<sub><i>d</i></sub> = ${g(M.T_PEAK, 3)} ms 时,峰值为</p>
      <div class="eq">${tex(String.raw`v_{peak} = ${M.VS}\,\big(1 + e^{-\alpha\pi/\omega_d}\big) = ${f(M.V_PEAK)}\ \text{V}`)}</div>
      <p>过冲为 ${g(M.OVERSHOOT * 100, 1)}%。电容暂时储存的电压比电源电压还高:带着电流的电感在电容电压到达 ${M.VS} V 之后,仍继续把电荷推向电容。</p>
      <p>当快速数字边沿驱动一根长走线时,你在示波器上看到的阶跃过冲和振铃,就是这样来的:走线的电感和电容组成了一个欠阻尼 RLC 电路。</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'spCurve', look: {}, scene: 'step',
    fig: "带过冲的阶跃响应",
  },
  {
    kicker: '7.6', title: "能量来回流动", sub: "½Cv² ⇄ ½Li²",
    body: `
      <p class="lede">振铃就是能量在流动。回到 7.4 节的欠阻尼电路:电容起初储存 ½<i>CV</i><sub>0</sub>² = ½ × ${tex.inline(String.raw`10^{-6}`)} × ${M.V0}² = ${g(M.W_TOTAL)} µJ 的能量,电感则没有。</p>
      <p>电容放电时,电感中的电流逐渐增大,能量转移到它的磁场中(红色)。电容电压过零时,剩下的能量全在电感里;此后电感电流继续流动,给电容反向充电(蓝色)。每个振铃周期里,能量来回往返两次。</p>
      <p>每一趟,电阻都会取走它的一份,即 ${tex.inline(String.raw`\int i^2R\,dt`)},所以总能量(黑色)只会下降。电流最大时下降最快,电流为零处则暂时持平。</p>
      <p>谐振器的品质,常用能量耗尽前振铃的次数来表示。这个比值就是<b>品质因数 <i>Q</i></b>,它会在第9章再次出现,决定调谐电路从众多频率中挑出某一个频率的锐利程度。</p>
      ${rows(['', 'mechanical', 'electrical'], [['inertia', "质量 <i>m</i>", "电感 <i>L</i>"], ['spring', "劲度系数 <i>k</i>", "1/<i>C</i>"], ['friction', "阻尼 <i>b</i>", "电阻 <i>R</i>"], ["固有频率", "√(<i>k</i>/<i>m</i>)", "1/√(<i>LC</i>)"]])}
      <p>这张表其实是同一个方程写了两遍:带摩擦的弹簧振子就是一个串联 RLC 电路。</p>`,
    cam: cam('energy', 16, { az: 5 }), lit: 'enTotal', look: {}, scene: 'energy',
    fig: "电容和电感中的能量",
  },
];

const r = (x, n = 2) => f(x, n);
const tt = c => M.cursor(c, M.T_END);
const nat = (R, label) => ({
  Circuit: { text: `一个已充电的 ${Cu} µF 电容、${R} Ω 电阻和 ${Lm} mH 电感串联。`, facts: () => [['type', M.kind(R)], ['α', `${g(M.alphaOf(R) * 1000)} s⁻¹`], ['ω₀', `${g(M.W0 * 1000)} rad/s`]] },
  Others: { text: "另外两种电阻值,用于对比。", facts: () => [] },
  Curve: { text: label, facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vNat(R, t))} V`], ['i', `${r(M.iNat(R, t), 1)} mA`]]; } },
});
const pre = (k, o) => Object.fromEntries(Object.entries(o).map(([a, b]) => [k + a, b]));
export const PLATES = {
  ...pre('op', nat(M.R_UNDER, "电容电压,逐渐衰减的振铃。")),
  rtCircuit: { text: "串联 RLC 电路,电阻在扫描变化。", facts: () => [['L', `${Lm} mH`], ['C', `${Cu} µF`]] },
  rtLocus: { text: "根的轨迹:欠阻尼时沿半径为 ω₀ 的圆移动,然后沿实轴移动。", facts: () => [['ω₀', `${g(M.W0 * 1000)} rad/s`], ["临界 R", `${g(M.R_CRIT)} Ω`]] },
  rtRoots: { text: "当前 R 对应的两个根。", facts: s => { const R = M.rSweep(s.c), k = M.roots(R); return [['R', `${r(R, 0)} Ω`], ['type', M.kind(R)], ['roots', k.im ? `${r(k.re[0] * 1000, 0)} ± j${r(k.im * 1000, 0)}` : `${r(k.re[0] * 1000, 0)}, ${r(k.re[1] * 1000, 0)}`]]; } },
  ...pre('ov', nat(M.R_OVER, "过阻尼:缓慢回到零,不越过零。")),
  ...pre('cr', nat(M.R_CRIT, "临界阻尼:不过冲的最快回归。")),
  ...pre('un', nat(M.R_UNDER, "欠阻尼:衰减的正弦波。")),
  unEnvelope: { text: "振铃所在的包络线 e^(−αt)。", facts: () => [['α', `${g(UN.a * 1000)} s⁻¹`], ['ω_d', `${g(UN.wd * 1000)} rad/s`]] },
  spCircuit: { text: "把电源接入串联 RLC 电路。", facts: () => [['V_s', `${M.VS} V`], ['R', `${M.R_UNDER} Ω`]] },
  spFinal: { text: "电压最终停在哪里:电源电压。", facts: () => [['v(∞)', `${M.VS} V`]] },
  spCurve: { text: "阶跃响应:先过冲,再振铃衰减到终值。", facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vStep(t))} V`], ['peak', `${r(M.V_PEAK)} V`]]; } },
  enC: { text: "电容电场中的能量。", facts: s => [['½Cv²', `${r(M.wC(tt(s.c)), 1)} µJ`]] },
  enL: { text: "电感磁场中的能量。", facts: s => [['½Li²', `${r(M.wL(tt(s.c)), 1)} µJ`]] },
  enTotal: { text: "总能量:只会下降,因为电阻把能量变成了热。", facts: s => { const t = tt(s.c); return [['stored', `${r(M.wC(t) + M.wL(t), 1)} µJ`], ["已产生的热量", `${r(M.W_TOTAL - M.wC(t) - M.wL(t), 1)} µJ`]]; } },
};
