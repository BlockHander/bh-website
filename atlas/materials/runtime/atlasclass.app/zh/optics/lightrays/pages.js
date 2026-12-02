// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const deg = x => `${x.toFixed(1)}°`;
const n = M.N_GLASS, ex = M.prismPath(M.NRED, M.PR_EX), exB = M.prismPath(M.NBLUE, M.PR_EX);

export const PAGES = [
  {
    kicker: "第1章", title: "光与光线", sub: "光速、折射率,以及光所走的路径",
    body: `
      <p class="lede">光从 A 到达 B,可以想到的路径有很多,但它只走一条。穿过空气和玻璃的分界面时,这条路径会发生偏折。</p>
      <p>图中,一条试探路径从空气中的 A 到玻璃中的 B,在表面上的一点穿过,这一点来回滑动。它下方的图线把每一段的长度加起来,每段长度按光在那里走得多慢来加权。光实际走的路径,位于这条曲线的最低点。</p>
      <p>本章从这一个想法建立几何光学。光在材料中以 <i>c</i>/<i>n</i> 的速度传播;它沿用时最短的路径走(费马原理);由此得出反射定律、斯涅尔定律、光纤中的全内反射,以及棱镜把白光散成各种颜色。</p>
      <p>光线是沿光传播方向画出的线。当光遇到的物体和开口远大于它的波长(几百纳米)时,光线能很好地描述光。当不是这样时,第 5 到 7 章讲波动图景。</p>
    `,
    cam: { target: [ST.snell, -2.4, 0], az: 0, el: 6, dist: 48 }, lit: 'sPath', look: {}, scene: 'snell',
    fig: "用时最短的路径",
  },
  {
    kicker: '1.1', title: "光速与折射率", sub: "在玻璃中更慢,频率不变",
    body: `
      <p class="lede">在真空中,所有光的速度都是 <i>c</i> = 299 792 458 m/s,这是精确值(自 1983 年起,米就由它定义)。在材料中光变慢,慢的倍数叫做<b>折射率</b>:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>空气的 <i>n</i> = 1.0003,对大多数工作来说足够接近 1;水为 ${M.N_WATER};普通玻璃约为 ${n.toFixed(2)};金刚石为 ${M.N_DIAMOND}。在折射率为 ${n.toFixed(2)} 的玻璃中,光速为</p>
      <div class="eq">${tex(String.raw`v = \frac{c}{n} = ${st(M.vIn(n))}\ \text{m/s}`)}</div>
      <p>波进入玻璃时,它的<b>频率不变</b>:每个到达表面的波峰,在里面产生一个波峰,所以波峰离开表面的快慢与到达的快慢相同。速度更慢、频率相同的波峰靠得更近,所以波长按同样的倍数缩短:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{\lambda_0}{n} = \frac{${M.LAM0}\ \text{nm}}{${n.toFixed(2)}} = ${M.lamIn(n).toFixed(0)}\ \text{nm}, \qquad f = \frac{c}{\lambda_0} = ${st(M.FREQ)}\ \text{Hz}`)}</div>
      <p>图中按比例画出了这一点:空气中的红色波和玻璃中的蓝色波在表面处同步起伏,空气中的 1 个波长的空间里,玻璃中容得下 1.5 个波长。颜色由频率决定,所以红光在水下看起来还是红的。</p>
      <p>光穿过厚度为 <i>d</i> 的玻璃,用的时间和穿过 <i>nd</i> 的真空一样长。这个乘积,即<b>光程</b> <i>nd</i>,正是后面两页要使其最小的量。</p>
    `,
    cam: { target: [ST.index, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'idxIn', look: {}, scene: 'index',
    fig: "波进入玻璃",
  },
  {
    kicker: '1.2', title: "费马原理与反射", sub: "经过镜面的最短路径",
    body: `
      <p class="lede"><b>费马原理</b>(1662 年):光在两点之间沿用时最短的路径传播;更准确地说,是路径稍有改变时、时间在一阶上不变的路径。</p>
      <p>取镜子上方的光源 <i>A</i> 和眼睛 <i>B</i>。在同一种材料中,用时最短就是长度最短。图中一条试探路径在 <i>P</i> 点接触镜面,下方的图线画出 <i>P</i> 滑动时它的长度。最短的是 ${M.FMIN.toFixed(2)} 个单位,在 <i>x</i> = ${f(M.FX, 0)} 处。</p>
      <p>求它的技巧是:把 <i>A</i> 关于镜面作对称。从 <i>A</i> 到 <i>P</i> 的每条路径,都和从 <i>A</i> 的像到 <i>P</i> 的虚线一样长,所以到 <i>B</i> 的最短路径,就是从像出发的那条直线,它穿过镜面的位置在</p>
      <div class="eq">${tex(String.raw`x_P = \frac{x_A y_B + x_B y_A}{y_A + y_B} = ${f(M.FX, 0).replace('−', '-')}`)}</div>
      <p>其中 <i>A</i> = (${f(M.FA.x, 0)}, ${M.FA.y}),<i>B</i> = (${M.FB.x}, ${M.FB.y});路径的长度等于那条直线的长度,√(${M.FB.x - M.FA.x}² + ${M.FA.y + M.FB.y}²) = ${M.FMIN.toFixed(2)}。</p>
      <p>一条直线与镜面在两侧所成的角相等,于是得到<b>反射定律</b>:入射角等于反射角,都从法线量起,入射光线、法线和反射光线在同一平面内。</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>亚历山大的海伦在 1 世纪证明了镜面的这个最短路径性质。平面镜成像,用的也是同一个像的技巧(第 2 章)。</p>
    `,
    cam: { target: [ST.fermat, -1.4, 0], az: 0, el: 6, dist: 46 }, lit: 'fPath', look: {}, scene: 'fermat',
    fig: "经过镜面的最短路径",
  },
  {
    kicker: '1.3', title: "斯涅尔定律", sub: "穿过分界面的最短时间路径",
    body: `
      <p class="lede">从空气中的 <i>A</i> 到玻璃中的 <i>B</i>,直线不是最快的路径。在光更快的空气中多走一点,把玻璃中的距离缩短,是划算的,就像救生员先沿着沙滩跑一段再下水游泳。</p>
      <p>沿一条路径的时间等于它的光程除以 <i>c</i>,所以光使 <i>n</i><sub>1</sub>·<i>AP</i> + <i>n</i><sub>2</sub>·<i>PB</i> 最小。令它对 <i>x</i> 的导数为零,得到 (<i>x</i> − <i>x</i><sub>A</sub>)/<i>AP</i> = sin θ<sub>1</sub> 和 (<i>x</i><sub>B</sub> − <i>x</i>)/<i>PB</i> = sin θ<sub>2</sub>,于是</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>这就是<b>斯涅尔定律</b>,984 年伊本·萨赫尔在巴格达发现过,1621 年威理博·斯涅尔又一次发现。图中最小光程是 ${M.SMIN.toFixed(2)} 个单位,而直线是 ${M.SSTRAIGHT.toFixed(2)},它在 <i>x</i> = ${M.SX.toFixed(2)} 处穿过,那里</p>
      <div class="eq">${tex(String.raw`${M.N1.toFixed(2)} \sin ${M.anglesAt(M.SX)[0].toFixed(1)}^\circ = ${M.N2.toFixed(2)} \sin ${M.anglesAt(M.SX)[1].toFixed(1)}^\circ`)}</div>
      <p>光进入更慢的材料(<i>n</i> 更大)时,向法线<b>偏折</b>;离开时则偏离法线。一条光线以离法线 ${M.SNELL_EX.th1}° 的角度射到玻璃上,继续前进的角度为</p>
      <div class="eq">${tex(String.raw`\theta_2 = \sin^{-1}\!\left(\frac{${M.N_AIR.toFixed(2)} \sin ${M.SNELL_EX.th1}^\circ}{${n.toFixed(2)}}\right) = ${M.SNELL_EX2.toFixed(1)}^\circ`)}</div>
      <p>每个分界面也会反射一部分光,θ<sub>r</sub> = θ<sub>1</sub>;垂直入射到玻璃上时约为 4%(第 7 章给出具体的量)。</p>
    `,
    cam: { target: [ST.snell, -1.8, 0], az: 0, el: 6, dist: 46 }, lit: 'sNormal', look: {}, scene: 'snell',
    fig: "由最短时间得到斯涅尔定律",
  },
  {
    kicker: '1.4', title: "全内反射与光纤", sub: "被困在玻璃里的光",
    body: `
      <p class="lede">光从折射率较高的介质进入较低的介质时,偏离法线。在<b>临界角</b> θ<sub>c</sub> 处,折射光线将沿表面掠过(θ<sub>2</sub> = 90°);超过这个角,就完全没有光射出去,表面把光全部反射。</p>
      <div class="eq">${tex(String.raw`\sin\theta_c = \frac{n_2}{n_1} \qquad (n_1 > n_2)`)}</div>
      <p>从玻璃(${n.toFixed(2)})射入空气,θ<sub>c</sub> = ${deg(M.CRIT_GLASS)};从水射出为 ${deg(M.CRIT_WATER)};从金刚石射出只有 ${deg(M.CRIT_DIAMOND)},这就是切割过的金刚石能把光困住、再从顶部射出的原因。全内反射比任何金属镜都更完全,金属镜会吸收百分之几的光。</p>
      <p><b>光纤</b>是一根玻璃纤芯,外面包着折射率略低的包层;这里分别是 ${M.CORE} 和 ${M.CLAD}。射到纤芯壁上、超过 θ<sub>c</sub> = ${deg(M.CRIT_FIBER)} 的光,会一次又一次反射,留在纤芯里。入射端面处的斯涅尔定律把这变成光纤所接受的一个光锥,即它的<b>数值孔径</b>:</p>
      <div class="eq">${tex(String.raw`\text{NA} = \sin\theta_{\max} = \sqrt{n_1^2 - n_2^2} = ${M.NA.toFixed(3)}`)}</div>
      <p>所以光纤能接收与它的轴线夹角最大为 θ<sub>max</sub> = ${M.ACCEPT.toFixed(1)}° 的光。</p>
      <p>图中,入射角从 ${M.FIB.lo}° 扫到 ${M.FIB.hi}°。在光锥之内,光线沿光纤被导引;超过 ${M.ACCEPT.toFixed(1)}°,它射到管壁上时小于临界角,漏进包层。长距离光纤传输 1550 nm 的红外光,因为二氧化硅在这里吸收最少,每千米约损失 0.2 dB:传输约 15 km 后,还剩一半的光。</p>
    `,
    cam: { target: [ST.fiber - 3.2, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'fGuided', look: {}, scene: 'fiber',
    fig: "光被光纤导引",
  },
  {
    kicker: '1.5', title: "色散与棱镜", sub: "折射率取决于颜色",
    body: `
      <p class="lede">玻璃的折射率不是一个固定的数:它向蓝光一端增大。于是斯涅尔定律使每种颜色偏折的量不同,白光就散开成光谱。这就是<b>色散</b>,牛顿在 1666 年用棱镜研究过它。</p>
      <p>玻璃制造商在三条标准谱线处给出折射率:蓝色的氢 F 线(${M.LINES.F} nm)、黄色的氦 d 线(${M.LINES.d} nm)和红色的氢 C 线(${M.LINES.C} nm)。对图中的重火石玻璃 N-SF11,<i>n</i><sub>F</sub> = ${M.NBLUE.toFixed(4)},<i>n</i><sub>d</sub> = ${M.ND.toFixed(4)},<i>n</i><sub>C</sub> = ${M.NRED.toFixed(4)}。<b>阿贝数</b>衡量玻璃的色散有多小:</p>
      <div class="eq">${tex(String.raw`V_d = \frac{n_d - 1}{n_F - n_C} = \frac{${(M.ND - 1).toFixed(4)}}{${(M.NBLUE - M.NRED).toFixed(4)}} = ${M.abbe(M.SF11).toFixed(1)}`)}</div>
      <p>冕牌玻璃 N-BK7 的 <i>V</i><sub>d</sub> ≈ ${M.abbe(M.BK7).toFixed(0)},所以它使颜色散开的程度约小 ${(M.abbe(M.BK7) / M.abbe(M.SF11)).toFixed(1)} 倍。</p>
      <p>顶角为 <i>A</i> 的棱镜使光线偏转一个<b>偏向角</b> δ。光线对称地穿过棱镜时偏向角最小,这个最小值可以直接给出折射率:</p>
      <div class="eq">${tex(String.raw`n = \frac{\sin\frac{A + \delta_{\min}}{2}}{\sin\frac{A}{2}}`)}</div>
      <p>反过来,这块棱镜在黄光下的最小偏向角是 δ<sub>min</sub> = 2 sin⁻¹(${M.ND.toFixed(4)} × sin 30°) − 60° = ${M.minDev(M.ND).toFixed(2)}°。</p>
      <p>在这块棱镜上以 ${M.PR_EX}° 入射时,红光射出时偏向 ${deg(ex.dev)},蓝光偏向 ${deg(exB.dev)}:散开成宽 ${deg(exB.dev - ex.dev)} 的扇形。雨滴对水做的也是同样的事,彩虹就是这样把阳光分开的。</p>
    `,
    cam: { target: [ST.prism + 2.2, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pBlue', look: {}, scene: 'prism',
    fig: "棱镜把白光散开",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  idxGlass: { text: `折射率 ${n.toFixed(2)} 的玻璃。光以 c/n 的速度穿过它,所以在真空中容纳 1 个波长的长度里,它容纳 ${n.toFixed(2)} 个波长。`, facts: () => [['n', n.toFixed(2)], ['v', `${sci(M.vIn(n))} m/s`]] },
  idxAir: { text: `空气中的波(n ≈ 1),画的是 ${M.LAM0} nm。它的波峰以 c 向右运动。`, facts: () => [['λ₀', `${M.LAM0} nm`], ['f', `${sci(M.FREQ)} Hz`]] },
  idxIn: { text: "玻璃中的同一列波:频率相同,所以颜色相同,但更慢,所以波峰靠得更近。", facts: () => [['λ', `${M.lamIn(n).toFixed(0)} nm`], ['f', `${sci(M.FREQ)} Hz`], ['v', `${sci(M.vIn(n))} m/s`]] },
  fMirror: { text: "沿板底部的一面平面镜。来自 A 的光经过镜上的一点到达 B。", facts: () => [['A', `(${M.FA.x}, ${M.FA.y})`], ['B', `(${M.FB.x}, ${M.FB.y})`]] },
  fPath: { text: "从 A 到镜上的 P 再到 B 的一条试探路径。光走最短的一条,即与法线所成的角相等的那条。", facts: s => fx(s, 'fermat', c => { const x = M.fermatX(c), [a, b] = M.angleRefl(x); return [["P 的 x", f(x, 2)], ['length', M.pathRefl(x).toFixed(2)], ['θi', deg(a)], ['θr', deg(b)]]; }) },
  fImage: { text: "A 的像,在镜后的距离与 A 在镜前的距离相同。从 A 到 P 的路径,和从像到 P 的虚线路径一样长,所以到 B 的最短路径,在从像出发的那条直线上。", facts: () => [["最短长度", M.FMIN.toFixed(2)], ["在 x 处", f(M.FX, 0)]] },
  fPlot: { text: "从 A 到 P 再到 B 的路径长度,随 P 的位置变化。圆点是当前的路径;蓝点是最小值,是光所走的那条。", facts: s => fx(s, 'fermat', c => [['length', M.pathRefl(M.fermatX(c)).toFixed(2)], ['least', M.FMIN.toFixed(2)]]) },
  sGlass: { text: `折射率 ${M.N2.toFixed(2)} 的玻璃,在表面之下。光在这里更慢,所以每单位路程算作 ${M.N2.toFixed(2)} 倍。`, facts: () => [['n', M.N2.toFixed(2)]] },
  sPath: { text: "从空气中的 A 到表面上的 P 再到玻璃中的 B 的一条试探路径。光走用时最短的那条:最小光程 n₁·AP + n₂·PB。", facts: s => fx(s, 'snell', c => { const x = M.snellX(c); return [["P 的 x", f(x, 2)], ["光程", M.opl(x).toFixed(3)], ['least', M.SMIN.toFixed(3)]]; }) },
  sNormal: { text: "P 处的法线,角度从它量起。在最短的路径上,n₁ sin θ₁ 等于 n₂ sin θ₂。", facts: s => fx(s, 'snell', c => { const [a, b] = M.anglesAt(M.snellX(c)); return [['θ₁', deg(a)], ['θ₂', deg(b)], ["n₁ sin θ₁", (M.N1 * M.sind(a)).toFixed(3)], ["n₂ sin θ₂", (M.N2 * M.sind(b)).toFixed(3)]]; }) },
  sPlot: { text: "光程随路径穿过表面位置的变化。最小值(蓝色)是光所走的路径。", facts: () => [["最小在 x", M.SX.toFixed(2)], ["光程", M.SMIN.toFixed(3)], ["直线", M.SSTRAIGHT.toFixed(3)]] },
  fCore: { text: `纤芯,折射率 ${M.CORE}。光在它的管壁上靠全内反射沿它传播。`, facts: () => [['n₁', `${M.CORE}`], ["临界角", deg(M.CRIT_FIBER)]] },
  fClad: { text: `包层,折射率 ${M.CLAD},比纤芯略低,使纤芯的管壁在超过临界角时发生全反射。`, facts: () => [['n₂', `${M.CLAD}`]] },
  fCone: { text: "接收光锥:在端面上、与轴线夹角在此角度之内射入的光被导引;超过此角则漏出。", facts: () => [['NA', M.NA.toFixed(3)], ['half-angle', deg(M.ACCEPT)]] },
  fIn: { text: "空气中的光线,以与轴线成 θ 的角度射到端面中心。", facts: s => fx(s, 'fiber', c => [['θ', deg(M.fiberIn(c))], ['limit', deg(M.ACCEPT)]]) },
  fGuided: { text: "纤芯内的光线。它与管壁相遇的角度是 90° 减去它与轴线的夹角;超过临界角就发生全反射。", facts: s => fx(s, 'fiber', c => { const a = M.fiberIn(c); return [["与轴线的夹角", deg(M.insideOf(a))], ["在管壁处", deg(M.wallOf(a))], ['guided', a <= M.ACCEPT ? 'yes' : "否:漏出"]]; }) },
  prism: { text: `一块重火石玻璃(肖特 N-SF11)的正三棱镜,顶角 ${M.APEX}°。`, facts: () => [["n_C(红)", M.NRED.toFixed(4)], ["<i>n</i><sub>d</sub>", M.ND.toFixed(4)], ["n_F(蓝)", M.NBLUE.toFixed(4)]] },
  pWhite: { text: "白光:所有可见波长一起,射到左侧的面上。", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
  pRed: { text: "红光(656 nm)。玻璃对它的折射率最低,所以偏折最少。", facts: s => fx(s, 'prism', c => [['n', M.NRED.toFixed(4)], ['deviation', deg(M.prismPath(M.NRED, M.prismIn(c)).dev)]]) },
  pBlue: { text: "蓝光(486 nm)。折射率较高,所以偏折更多。", facts: s => fx(s, 'prism', c => [['n', M.NBLUE.toFixed(4)], ['deviation', deg(M.prismPath(M.NBLUE, M.prismIn(c)).dev)]]) },
  pNormal: { text: "光射入处该面的法线,以及从它量起的入射角。", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
};
