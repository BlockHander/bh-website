// Chapter 2, page by page: airfoils and lift. What an airfoil is, the pressure round it, how it turns the air, where
// circulation comes from, the lift curve and the pitching moment. Every number from model.js (thin-airfoil theory and
// exact Joukowski flows).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';
import { chart, sample } from '../chart.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const d = a => a / M.DEG;
const cp = M.cpCurves();

export const PAGES = [
  {
    kicker: "第 2 章", title: "翼型与升力", sub: "翼型截面的形状",
    body: `
      <p class="lede">把机翼从前到后切开,切口就是<b>翼型</b>:圆圆的<b>前缘</b>,尖尖的<b>后缘</b>,中间的形状稍厚一点,也稍弯一点。</p>
      <p><b>弦线</b>连接前缘和后缘,它的长度是弦长 <i>c</i>。上下表面正中间是<b>中弧线</b>;它相对于弦线向上弯出多少,就是<b>弯度</b>。<b>迎角</b> α 是从相对来流量到弦线的角度。</p>
      <p>NACA(NASA 的前身)用数字给翼型编号。在四位数系列中,NACA ${M.NACA.name} 的意思是:</p>
      <table class="data">
        <tr><td>2</td><td>最大弯度为弦长的 ${f(M.NACA.m * 100, 0)}%</td></tr>
        <tr><td>4</td><td>位置在离前缘 ${f(M.NACA.p * 100, 0)}% 弦长处</td></tr>
        <tr><td>12</td><td>最大厚度为弦长的 ${f(M.NACA.t * 100, 0)}%(这里在 ${f(M.TMAX.x * 100, 0)}% 处)</td></tr>
      </table>
      <p>对称截面(NACA 0012)没有弯度,在 α = 0 时不产生升力。弯度让截面在零迎角时也能产生升力:薄翼型理论给出 2412 的<b>零升迎角</b>为 α<sub>L0</sub> = ${f(d(M.AL0), 2)}°。</p>
      <p class="hintline">截面现在是 ${6}°。点击它,看看它的数值。</p>`,
    cam: { target: at('naca', 0.0, 1.55), az: -4, el: 4, dist: 9.5 }, lit: 'naca', scene: 'naca', look: {},
    fig: "NACA 2412",
  },
  {
    kicker: '2.1', title: "表面上的压强", sub: "升力从哪里来",
    body: `
      <p class="lede">空气只能用两种方式推机翼:用压强,垂直于表面;用摩擦,沿着表面。对升力来说,几乎全是压强的作用。</p>
      <p>压强用<b>压强系数</b>来写,即相对于来流压强的变化量,以来流动压为单位:</p>
      <div class="eq">${tex(String.raw`C_p = \frac{p - p_\infty}{q_\infty} = 1 - \left(\frac{V}{V_\infty}\right)^2`)}</div>
      <p>(第二种形式是伯努利方程的形式,适用于低速流动。)空气停住的地方 <i>C<sub>p</sub></i> = 1;凡是空气比来流快的地方,它就是负的。在 ${d(M.JOUK.alpha).toFixed(0)}° 迎角下,空气绕过机头和上表面飞速流动:<i>C<sub>p</sub></i> 降到 ${f(M.CP_MIN, 2)}。在下面,空气被减速,向上推一点点。</p>
      <p>大部分升力是上面的<b>吸力</b>。把表面各处的 <i>C<sub>p</sub></i> 加起来,净结果是升力系数 ${f(M.liftFromPressure().cl, 3)}。</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: -1, y1: 2.2, flipY: true, xlabel: 'x/c', ylabel: "−Cp(吸力向上)", label: "沿弦线的压强系数:上表面靠近机头处有很大的吸力峰,下面是很小的正压", h: 160, ylabels: ['2.2', '−1'],
        series: [{ pts: cp.up, tag: [0.35, -cp.up.find(p => p[0] > 0.35)[1] + 0.25, 'upper'] }, { pts: cp.lo, cls: 'trend', tag: [0.6, -cp.lo.find(p => p[0] > 0.6)[1] - 0.15, 'lower'] }] })}</div>
      <p class="hintline">红箭头向外拉(吸力);黑箭头向里推。箭头长度是 |<i>C<sub>p</sub></i>|。</p>`,
    cam: { target: at('pressure', -0.3, 1.8), az: -4, el: 6, dist: 13 }, lit: 'pressure', scene: 'pressure', look: {},
    fig: "上面是吸力,下面是压力",
  },
  {
    kicker: '2.2', title: "把空气偏转", sub: "下洗,以及跑在前面的上表面气流",
    body: `
      <p class="lede">看红色的时间线:一排排空气团,在机翼前方很远处同时出发。到了机翼处,这一排被分成两部分。从上面过去的空气团不只是跟上了下面的空气团,它们还<b>先</b>到达后缘,再也没有和原来的邻居相遇。</p>
      <p>所以流行的说法,即上面的空气必须在后缘和下面的空气会合,因此必须跑得更快,是错的:没有什么东西让它们相遇。上面的空气更快,是因为这个截面使气流弯曲,而使气流弯曲的压强场,同时也就是产生升力的压强场。</p>
      <p>机翼后面,流线向下倾斜:机翼给了空气向下的动量,这就是<b>下洗</b>。根据牛顿第三定律,空气把机翼向上推。压强的图像和动量的图像是同一个升力,只是用两种方式来数。</p>`,
    cam: { target: at('turning', 0.3, 1.6), az: 0, el: 5, dist: 23 }, lit: 'turning', scene: 'turning', look: {},
    fig: "时间线在机翼处分开",
  },
  {
    kicker: '2.3', title: "环量", sub: "库塔–茹科夫斯基定理",
    body: `
      <p class="lede">让圆柱在气流中旋转,它会带着空气一起转:一侧的流动被加快,另一侧被减慢。压强差把它推向侧面,这就是使旋转的球划出弧线的<b>马格努斯效应</b>。</p>
      <p>旋涡的强度就是<b>环量</b> Γ,即速度沿任何一条包围物体的闭合回路的线积分。<b>库塔–茹科夫斯基定理</b>说,理想气流中<i>任何</i>二维物体单位翼展上的升力只取决于 Γ:</p>
      <div class="eq">${tex(String.raw`L' = \rho_\infty V_\infty \Gamma, \qquad \Gamma = \oint \mathbf V \cdot d\mathbf s`)}</div>
      <p>翼型截面能产生升力,是因为绕它的流动带有环量。一个实际的例子:在海平面,弦长 ${M.KJ.c} m 的翼型以 ${M.KJ.V} m/s 飞行,<i>c<sub>l</sub></i> = ${M.KJ.cl},得到 <i>L</i>′ = <i>q</i><sub>∞</sub><i>c c<sub>l</sub></i> = ${f(M.KJ.L, 0)} N/每米翼展,所以 Γ = ${f(M.KJ.gamma, 0)} m²/s。</p>
      <p>同样的理想理论预言<b>完全没有阻力</b>(达朗贝尔佯谬):阻力需要黏性,见第 3 章。</p>
      <p class="hintline">两个红点是圆柱上空气停住的地方;旋转把它们都拉向下方。</p>`,
    cam: { target: at('cylinder', 0, 1.8), az: -4, el: 6, dist: 17 }, lit: 'cylinder', scene: 'cylinder', look: {},
    fig: "气流中旋转的圆柱",
  },
  {
    kicker: '2.4', title: "库塔条件", sub: "机翼如何选定它的环量",
    body: `
      <p class="lede">理想流动允许截面有任意的环量。没有环量时(左),沿下表面过来的空气会绕过尖锐的后缘,流到上表面的一个驻点。这样的转弯需要无穷大的速度,而略有黏性的真实空气做不到。</p>
      <p>实际上,流动会调整到平滑地从上下两个表面离开尖锐的后缘。这就是<b>库塔条件</b>,它决定了 Γ:</p>
      <div class="eq">${tex(String.raw`\text{flow leaves the trailing edge smoothly} \;\Rightarrow\; \Gamma \;\Rightarrow\; c_l`)}</div>
      <p>对这个截面,在 ${d(M.JOUK.alpha).toFixed(0)}° 时,它给出 <i>c<sub>l</sub></i> = ${f(M.J.cl, 3)}。机翼开始运动时,气流短暂地绕过后缘,脱落一个<b>起动涡</b>,被带向下游,同时留下大小相等、方向相反的环量附着在机翼上。</p>
      <p class="hintline">左:Γ = 0,没有升力。右:库塔环量。红点:驻点。</p>`,
    cam: { target: at('kutta', 0, 1.9), az: 0, el: 5, dist: 18 }, lit: 'kutta', scene: 'kutta', look: {},
    fig: "没有和有库塔条件",
  },
  {
    kicker: '2.5', title: "升力曲线", sub: "升力系数随迎角的变化",
    body: `
      <p class="lede">单位翼展的升力写成一个系数乘以动压和弦长:</p>
      <div class="eq">${tex(String.raw`L' = q_\infty\, c\, c_l, \qquad c_l = 2\pi(\alpha - \alpha_{L0})`)}</div>
      <p><b>薄翼型理论</b>给出这条直线:对所有薄截面,斜率都是每弧度 2π,即每度 ${f(2 * Math.PI * M.DEG, 3)},截距由弯度决定。对 2412,在 α = 0 时 <i>c<sub>l</sub></i> = ${f(M.clThin(0), 3)},在 5° 时是 ${f(M.clThin(5 * M.DEG), 3)}。</p>
      <p>真实的截面沿着这条直线变化,直到在大迎角时,空气再也不能沿着上表面流动而从表面脱离:<b>失速</b>。升力不再增大而下降,阻力猛增。常见翼型大约在 12° 到 18° 之间失速,<i>c<sub>l</sub></i> 在 1.2 到 1.8 附近,取决于形状和雷诺数。</p>
      <p class="hintline">粗曲线只是示意:到 ${d(M.LIFT.a1).toFixed(0)}° 之前是理论直线,然后弯曲,在 ${d(M.LIFT.aS).toFixed(0)}° 处达到 <i>c</i><sub><i>l</i>,max</sub> = ${f(M.CL_MAX, 2)},之后失速。</p>`,
    cam: { target: at('liftcurve', 0.8, 1.9), az: -4, el: 4, dist: 27 }, lit: 'liftcurve', scene: 'liftcurve', look: {},
    fig: "升力随迎角的变化",
  },
  {
    kicker: '2.6', title: "力矩和压力中心", sub: "升力作用在哪里",
    body: `
      <p class="lede">压强还会扭转截面。升力箭头应该画在哪里?哪里都行,只要带上一个力矩;而让问题变简单的选择,是力矩不随 α 变化的那一点,即<b>气动中心</b>。薄翼型理论把它放在<b>四分之一弦点</b>:</p>
      <div class="eq">${tex(String.raw`c_{m,c/4} = \frac{\pi}{4}(A_2 - A_1) = \text{const}`)}</div>
      <p>对 2412,理论给出 ${f(M.CM4, 3)}:在每个迎角下都有一个很小的低头力矩。(对称截面没有。)</p>
      <p>只靠升力就能给出正确力矩的那一点,即<b>压力中心</b>,是会移动的:</p>
      <div class="eq">${tex(String.raw`\frac{x_{cp}}{c} = \frac14 - \frac{c_{m,c/4}}{c_l}`)}</div>
      <p>在 2° 时,它在 ${f(M.xcp(2 * M.DEG), 3)}<i>c</i> 处;在 8° 时,在 ${f(M.xcp(8 * M.DEG), 3)}<i>c</i> 处。升力增大时它向前移,升力降到零时它移到很靠后的地方。所以设计者使用气动中心。</p>`,
    cam: { target: at('moment', -0.6, 1.7), az: -4, el: 5, dist: 12 }, lit: 'moment', scene: 'moment', look: {},
    fig: "c/4 处的升力,和移动的压力中心",
  },
];

export const PLATES = {
  naca: { text: `NACA 2412 的外形由它的弯度线和一个标准厚度分布构成,厚度分布垂直地叠加在弯度线上。薄翼型理论只需要弯度线,就能给出零升迎角和力矩。`,
    facts: () => [["最大弯度", `${f(M.NACA.m * 100, 0)}% c,位于 ${f(M.NACA.p * 100, 0)}% c`], ["最大厚度", `${f(M.TMAX.t * 100, 1)}% c,位于 ${f(M.TMAX.x * 100, 0)}% c`], ["零升迎角 α_L0", `${f(d(M.AL0), 2)}°`], ["c_m(关于 c/4)", f(M.CM4, 3)]] },
  pressure: { text: `每个箭头是某一点的压强系数,垂直于表面。把它们求和,沿垂直于来流方向分解,得到升力;沿来流方向,它们在理想流动中恰好抵消,所以没有阻力。`,
    facts: () => { const r = M.liftFromPressure(); return [["迎角", `${d(M.JOUK.alpha).toFixed(0)}°`], ["吸力峰 C_p", f(M.CP_MIN, 2)], ["由压强求得的 c_l", f(r.cl, 4)], ["由 2Γ/(V∞c) 求得的 c_l", f(M.J.cl, 4)], ["由压强求得的 c_d", f(Math.abs(r.cd), 4)]]; } },
  turning: { text: `红色的空气团是在竖直的一排中释放的。在上面它们跑到前面,在下面它们落在后面,截面后面的流线向下倾斜:这就是下洗,它带走了机翼传给空气的动量。`,
    facts: () => [["迎角", `${d(M.JOUK.alpha).toFixed(0)}°`], ['c_l', f(M.J.cl, 3)], ["上面和下面的空气团会再次相遇吗?", 'no']] },
  cylinder: { text: `旋转带着空气绕圈:上面更快,下面更慢,所以上面的压强更低。驻点沿圆柱向下滑动。升力是 ρVΓ,方向与来流成 90°,指向旋转方向与气流方向一致的那一侧。`,
    facts: () => [["Γ / (V R)", f(M.CYL.gamma / M.CYL.R, 2)], ["驻点", `在轴线下方 ${f(Math.asin(M.CYL_SIN) / M.DEG, 1)}°`], ["按直径计的升力系数", f(M.CYL_CL, 2)]] },
  kutta: { text: `左边,Γ = 0,一个驻点位于后缘附近的上表面,下面来的气流要绕过尖锐的边缘才能到达那里。右边,环量把这个点移到了后缘本身。`,
    facts: () => [["左:Γ", "0,所以 c_l = 0"], ["右:Γ / (V∞ R)", f(M.J.gamma / M.J.R, 3)], ["右:c_l", f(M.J.cl, 3)]] },
  liftcurve: { text: `虚线的理论直线每弧度上升 2π,永远上升下去;真实截面的曲线会弯过去,在失速时下降,这时气流从上表面分离。`,
    facts: s => { const a = M.liftA(s.c); return [['α', `${f(d(a), 1)}°`], ["薄翼型 c_l", f(M.clThin(a), 3)], ["示意 c_l", f(M.clModel(a), 3)], ['c_l,max', `${f(M.CL_MAX, 2)},${d(M.LIFT.aS).toFixed(0)}°`]]; } },
  moment: { text: `黑箭头是放在四分之一弦点的升力,带着固定的低头力矩;红箭头是同样的升力单独放在压力中心,它自己就给出同样的力矩。`,
    facts: s => { const a = M.momA(s.c); return [['α', `${f(d(a), 1)}°`], ['c_l', f(M.clThin(a), 3)], ['c_m,c/4', f(M.CM4, 4)], ["x_cp / c", f(M.xcp(a), 3)]]; } },
};
