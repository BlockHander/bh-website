// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
// scientific notation: HTML, and the same inside tex
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const nuc = (A, Z, s) => `<sup>${A}</sup><sub>${Z}</sub>${s}`;
const L = M.LEVELS;

export const PAGES = [
  {
    kicker: "第 19 章", title: "近代物理", sub: "光子、原子与原子核",
    body: `
      <p class="lede">1900 年前后,光和原子不再按波和粒子的物理所说的那样行事。光竟是一份一份的能量到来的。原子中的电子竟只能处在某些特定的能级上。原子核竟会在随机的时刻裂开。</p>
      <p>图中,氢原子的电子从第 3 能级跌落到第 2 能级。它失去 ${f(M.dE(3, 2), 2)} eV,这份能量以一个光子的形式放出,波长 ${f(M.lamOf(M.dE(3, 2)), 0)} nm:红光。宇宙中任何地方的每个氢原子放出的都正是这种颜色,天文学家就是这样在恒星里找到氢的。</p>
      <p>本章沿着这个想法从光走到原子核:光子与物质波,原子的能级及其产生的光谱,热物体的发光,光把电子从金属中打出来,光子被电子弹开,以及原子核本身——它在裂开、聚合或衰变时释放能量。</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 10, el: 6, dist: 30 }, lit: 'emitted', look: {}, scene: 'spec',
    fig: "电子跌落一个能级",
  },
  {
    kicker: '19.1', title: "量子理论与波粒二象性", sub: "光以光子的形式出现,物质具有波长",
    body: `
      <p class="lede">光是波:它会衍射和干涉。但它被吸收和发射时是一份一份的,称为<b>光子</b>。光子没有质量,也不带电荷,所带能量由它的频率决定:</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}`)}</div>
      <p><i>h</i> 是普朗克常量,为 ${sci(M.H)} J·s 或 ${sci(M.H_EV)} eV·s。用 eV 和 nm 作单位时,<i>hc</i> = ${M.HC} eV·nm,这样光子的能量就能很快算出。</p>
      <p><b>例题。</b>波长为 ${M.PH.lam} nm 的绿光:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = ${ts(M.PH_F)}\ \text{Hz} \\ E &= hf = ${M.PH_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>用 <i>hc</i>/λ = ${M.HC}/${M.PH.lam} 算出的结果相同。在玻璃中(<i>n</i> = ${M.PH.n.toFixed(2)}),光子的速度减慢到 <i>c</i>/<i>n</i> = ${sci(M.PH_V)} m/s,波长缩短到 ${f(M.PH_LAMG, 0)} nm,但频率不变,因此能量也不变。</p>
      <p>光子还带有动量,<i>p</i> = <i>h</i>/λ。德布罗意把这个关系倒过来用:任何动量为 <i>p</i> 的粒子都有波长</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>速度为 ${sci(M.EL.v)} m/s 的电子,<i>p</i> = ${sci(M.EL_P)} kg·m/s,λ = ${sci(M.EL_LAM)} m,与晶体中原子的间距相近,所以晶体能使电子衍射。一个棒球(${M.BALL.m} kg,速度 ${f(M.BALL.v, 0)} m/s)的 λ = ${sci(M.BALL_LAM)} m,小得根本看不见。</p>
      <p>一个一个地向双缝发射电子。每个电子落在单独的一点,像粒子一样。但这些点逐渐堆出明暗条纹,恰好落在波穿过两条缝后发生干涉的位置。单靠任何一种图像都不是全部真相:这就是<b>波粒二象性</b>。量子理论还指出,束缚体系的能量,例如被原子束缚的电子,只能取某些特定的值。</p>`,
    cam: { target: [ST.dual - 0.3, 0.3, 0], az: 4, el: 6, dist: 30 }, lit: 'screen', look: {}, scene: 'dual',
    fig: "电子一个一个地堆出干涉条纹",
  },
  {
    kicker: '19.2', title: "玻尔原子模型", sub: "恰好容纳整数个波长的轨道",
    body: `
      <p class="lede">原子是一个微小而致密的原子核,由质子和中子组成,周围是电子。原子核记作 <sup><i>A</i></sup><sub><i>Z</i></sub>X:<i>Z</i> 是质子数(决定是哪种元素),<i>A</i> 是质子数加中子数。同一种元素的同位素 <i>Z</i> 相同而 <i>A</i> 不同。电子数多于或少于质子数的原子是离子。</p>
      <p>在玻尔的氢原子模型中,电子绕质子做圆周运动,库仑力使它不断转弯:</p>
      <div class="eq">${tex(String.raw`\frac{k e^2}{r^2} = \frac{m v^2}{r}`)}</div>
      <p>只有一些圆轨道是允许的:轨道周长恰为电子德布罗意波长的整数倍,这样它的波就以驻波的形式首尾相接:</p>
      <div class="eq">${tex(String.raw`2\pi r = n\lambda, \quad n = 1, 2, 3, \dots`)}</div>
      <p><b>例题。</b>最小的轨道 <i>r</i> = ${sci(M.R1)} m。从力的方程解出速度,再求波长:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= \sqrt{\frac{k e^2}{m r}} = ${ts(M.bohrV(1))}\ \text{m/s} \\ \lambda &= \frac{h}{mv} = ${ts(M.bohrLam(1))}\ \text{m} \\ 2\pi r &= ${ts(2 * Math.PI * M.R1)}\ \text{m}\end{aligned}`)}</div>
      <p>周长恰为一个波长:这就是 <i>n</i> = 1 的轨道。后面的轨道半径依次是它的 4 倍和 9 倍,分别容纳 2 个和 3 个波长。</p>
      <p>每条允许的轨道都有自己的能量。对氢来说:</p>
      <table class="data">
        <tr><th><i>n</i></th>${L.map((_, i) => `<td>${i + 1}</td>`).join('')}<td>∞</td></tr>
        <tr><th><i>E</i> (eV)</th>${L.map(e => `<td>${f(e, 2)}</td>`).join('')}<td>0</td></tr>
      </table>
      <p>能量为负,是因为电子被束缚:零能量对应刚好脱离原子的电子。这里使用该模型只是为了得到能级,它不涉及轨道的形状。</p>`,
    cam: { target: [ST.bohr - 0.6, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'orbit', look: {}, scene: 'bohr',
    fig: "容纳 1、2 和 3 个波长的轨道",
  },
  {
    kicker: '19.3', title: "发射光谱与吸收光谱", sub: "能级间每跃迁一次,对应一个光子",
    body: `
      <p class="lede">原子中的电子只有在恰好得到或失去两个能级之间的能量时,才能改变能级。当它通过光做到这一点时,一个光子带走这份能量:</p>
      <div class="eq">${tex(String.raw`hf = \frac{hc}{\lambda} = \Delta E = |E_\text{upper} - E_\text{lower}|`)}</div>
      <p><b>能级图</b>把每个能级画成处在相应能量处的一根横档。下降一档会<b>发射</b>一个光子;上升一档则<b>吸收</b>一个光子,而且只有能量恰好等于能级差的光子才会被吸收。其他光子直接穿过。</p>
      <p><b>例题。</b>图中,一个氢原子的电子起初在第 2 能级:</p>
      <table class="data">
        <tr><th>跃迁</th><th>Δ<i>E</i> (eV)</th><th>λ = ${M.HC}/Δ<i>E</i> (nm)</th><th></th></tr>
        ${M.SPEC_STEPS.map(([a, b]) => `<tr><td>${a} → ${b}</td><td>${f(M.dE(a, b), 2)}</td><td>${f(M.lamOf(M.dE(a, b)), 0)}</td><td>${b > a ? "吸收,蓝绿色" : M.lamOf(M.dE(a, b)) > 700 ? "发射,红外" : "发射,红色"}</td></tr>`).join('')}
      </table>
      <p>吸收的能量 ${f(M.dE(2, 4), 2)} eV,等于两次下降放出的能量之和,${f(M.dE(4, 3), 2)} + ${f(M.dE(3, 2), 2)}。</p>
      <p>某种元素的炽热气体只在它自己各次跃迁对应的波长处发光:这是明亮谱线构成的<b>发射光谱</b>。白光穿过同一种元素的冷气体时,恰好失去这些波长:这是<b>吸收光谱</b>,即连续光带上的暗线。每种元素都有自己的一套能级,所以谱线可以用来识别它。</p>
      <p>把电子完全移走所需的能量是<b>电离能</b>。从基态出发最大:氢从 <i>n</i> = 1 出发为 ${f(M.IONIZE, 1)} eV,从 <i>n</i> = 2 出发只有 ${f(-L[1], 2)} eV。</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 0, el: 4, dist: 30 }, lit: 'levels', look: {}, scene: 'spec',
    fig: "吸收一个光子,发射两个",
  },
  {
    kicker: '19.4', title: "黑体辐射", sub: "炽热物体的发光只取决于它的温度",
    body: `
      <p class="lede"><b>黑体</b>吸收落在它上面的全部辐射。被加热时,它发出连续光谱,光谱的形状只取决于温度,与它由什么构成无关。恒星、灯丝和你的皮肤都接近黑体。</p>
      <p>随着温度升高,黑体在每个波长上辐射得更多,峰值向较短的波长移动:一根拨火棒先发暗红光,再变橙,再变白。<b>维恩定律</b>给出峰值的位置:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{b}{T}, \quad b = 2.90\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <table class="data">
        <tr><th></th><th><i>T</i> (K)</th><th>λ<sub>max</sub></th></tr>
        <tr><td>太阳表面</td><td>${M.SUN.T}</td><td>${f(M.SUN_LAM, 0)} nm,可见光</td></tr>
        <tr><td>灯丝</td><td>${M.LAMP.T}</td><td>${f(M.LAMP_LAM, 0)} nm,红外</td></tr>
        <tr><td>人体</td><td>${M.BODY.T}</td><td>${f(M.BODY_LAM, 2)} μm,红外</td></tr>
      </table>
      <p>辐射的总功率,即曲线下的面积乘以表面积,与温度的四次方成正比(<b>斯特藩–玻尔兹曼定律</b>):</p>
      <div class="eq">${tex(String.raw`P = A\sigma T^4, \quad \sigma = 5.67\times 10^{-8}\ \text{W/(m}^2\cdot\text{K}^4)`)}</div>
      <p><b>例题。</b>太阳,半径 ${sci(M.SUN.R)} m 的球体,温度 ${M.SUN.T} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= 4\pi R^2 = ${ts(M.SUN_A)}\ \text{m}^2 \\ \sigma T^4 &= ${ts(M.SUN_FLUX)}\ \text{W/m}^2 \\ P &= A\sigma T^4 = ${ts(M.SUN_P)}\ \text{W}\end{aligned}`)}</div>
      <p>温度加倍,功率变为原来的 2<sup>4</sup> = 16 倍。波动理论曾预言黑体在短波长处会无限地辐射。普朗克假设能量是以 <i>hf</i> 为单位一份一份发射的,修正了这条曲线:这是量子理论的第一步。</p>`,
    cam: { target: [ST.bb, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'peak', look: {}, scene: 'bb',
    fig: "越热,越亮,也越蓝",
  },
  {
    kicker: '19.5', title: "光电效应", sub: "一个光子释放一个电子",
    body: `
      <p class="lede">光照在洁净的金属上,可以把电子从金属中打出来。它这样做的方式,用波动的光是无法解释的:</p>
      <p>低于<b>阈值频率</b>时,不论光多亮,都没有电子出来。高于阈值时,即使光很暗,电子也会立刻出来。电子的最大动能取决于频率,而不是亮度;更亮的光释放出更多电子,而不是更快的电子。</p>
      <p>爱因斯坦的解释:每个光子把它的全部能量 <i>hf</i> 交给一个电子。释放电子至少需要金属的<b>逸出功</b> φ,剩下的就是动能:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>例题。</b>某金属的 φ = ${f(M.PE.phi, 2)} eV。它的阈值,以及 ${M.PE.lamA} nm 和 ${M.PE.lamB} nm 的光会怎样:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f_0 &= \frac{\phi}{h} = ${ts(M.PE_F0)}\ \text{Hz} \\ E_{${M.PE.lamA}} &= \frac{${M.HC}}{${M.PE.lamA}} = ${M.PE_EA.toFixed(2)}\ \text{eV} \\ K_\text{max} &= ${M.PE_EA.toFixed(2)} - ${M.PE.phi.toFixed(2)} = ${M.PE_KA.toFixed(2)}\ \text{eV} \\ E_{${M.PE.lamB}} &= \frac{${M.HC}}{${M.PE.lamB}} = ${M.PE_EB.toFixed(2)}\ \text{eV} < \phi\end{aligned}`)}</div>
      <p>${M.PE.lamB} nm 的光子无论多亮都打不出电子;能奏效的最长波长是 ${M.HC}/${f(M.PE.phi, 2)} = ${f(M.PE_LAM0, 0)} nm。</p>
      <p>要测量 <i>K</i><sub>max</sub>,就在间隙两端加一个电压,使它把电子推回去,并不断升高,直到电流刚好为零。在这个<b>遏止电势</b>下,连最快的电子也被挡回:<i>e</i>Δ<i>V</i><sub>s</sub> = <i>K</i><sub>max</sub>,所以在 ${M.PE.lamA} nm 时 Δ<i>V</i><sub>s</sub> = ${f(M.PE_VS, 2)} V。</p>
      <p><i>K</i><sub>max</sub> 随 <i>f</i> 变化的图像是一条斜率为 <i>h</i> 的直线,对每种金属都一样。它与 <i>f</i> 轴相交于阈值 <i>f</i><sub>0</sub>,向后延长则与 <i>K</i> 轴相交于 −φ。</p>`,
    cam: { target: [ST.photo + 0.5, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "低于阈值,没有电子",
  },
  {
    kicker: '19.6', title: "康普顿散射", sub: "光子被电子弹开",
    body: `
      <p class="lede">X 射线被固体中的电子散射后,波长比入射时更长,而且偏转得越厉害,波长越长。波会以自己的波长散射。而发生碰撞并交出能量的粒子则不会。</p>
      <p>康普顿把它看作光子与一个静止的自由电子的碰撞,能量和动量都守恒,对光子使用 <i>E</i> = <i>hf</i> 和 <i>p</i> = <i>h</i>/λ。散射后的光子能量较少,因此波长较长,增加量为</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta)`)}</div>
      <p>其中 θ 是光子转过的角度。<i>h</i>/(<i>m</i><sub>e</sub><i>c</i>) = ${sci(M.H / (M.ME * M.C))} m,所以这一位移只对短波长的 X 射线和 γ 射线才显著。</p>
      <p><b>例题。</b>一个 ${f(M.CO.lam, 4)} nm 的 X 射线光子散射了 θ = ${M.CO.th}°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta\lambda &= \frac{h}{m_e c}(1 - \cos ${M.CO.th}^\circ) \\ &= ${f(M.CO_SHIFT, 5)}\ \text{nm} \\ \lambda' &= ${f(M.CO.lam, 4)} + ${f(M.CO_SHIFT, 5)} = ${f(M.CO_LAM2, 5)}\ \text{nm} \\ E &= ${M.HC}/${f(M.CO.lam, 4)} = ${f(M.CO_E0, 0)}\ \text{keV} \\ E' &= ${M.HC}/${f(M.CO_LAM2, 5)} = ${f(M.CO_E2, 1)}\ \text{keV}\end{aligned}`)}</div>
      <p>电子带着光子失去的 ${f(M.CO_KE, 1)} keV 反冲。动量是矢量,沿两个坐标轴都守恒。光子沿 <i>x</i> 方向射入,<i>p</i> = <i>h</i>/λ = ${sci(M.CO_P0)} kg·m/s,沿 <i>y</i> 方向射出,<i>h</i>/λ′ = ${sci(M.CO_P2)} kg·m/s,所以电子必须带有(单位 kg·m/s)</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p_x &= ${ts(M.CO_P0)} \\ p_y &= -${ts(M.CO_P2)} \\ p_e &= \sqrt{p_x^2 + p_y^2} = ${ts(M.CO_PE)} \\ \phi &= \tan^{-1}\frac{|p_y|}{p_x} = ${f(M.CO_PHI, 1)}^\circ\end{aligned}`)}</div>
      <p>电子沿 <i>x</i> 轴下方 ${f(M.CO_PHI, 1)}° 的方向飞走。在动量图中,光子碰撞前的动量等于碰撞后光子的动量加上电子的动量,首尾相接。</p>`,
    cam: { target: [ST.comp + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pdiag', look: {}, scene: 'comp',
    fig: "二维中的动量守恒",
  },
  {
    kicker: '19.7', title: "裂变与聚变", sub: "亏损的质量变成能量",
    body: `
      <p class="lede">原子核中的质子互相排斥,原子核却不散开。把它聚在一起的是<b>强力</b>,它吸引每个核子与其近邻。核反应只是把核子重新排列;它保持核子数、电荷、动量和能量不变,其中质量按能量计算:</p>
      <div class="eq">${tex(String.raw`E = mc^2, \quad 1\ \text{u} = 931\ \text{MeV}/c^2`)}</div>
      <p>如果产物的质量比反应物小,亏损的质量就变成了能量,以产物的动能或光子的形式带走。</p>
      <p><b>聚变</b>把轻核结合在一起。氘和氚聚变成氦和一个中子:</p>
      <table class="data">
        <tr><th>反应前 (u)</th><td><sup>2</sup>H ${M.MU.H2}</td><td><sup>3</sup>H ${M.MU.H3}</td><td>${M.FU_IN.toFixed(6)}</td></tr>
        <tr><th>反应后 (u)</th><td><sup>4</sup>He ${M.MU.He4}</td><td>n ${M.MU.n}</td><td>${M.FU_OUT.toFixed(6)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta m &= ${M.FU_IN.toFixed(6)} - ${M.FU_OUT.toFixed(6)} \\ &= ${M.FU_DM.toFixed(6)}\ \text{u} \\ E &= (${M.FU_DM.toFixed(6)})(931) \\ &= ${M.FU_E.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>两个产物以大小相等、方向相反的动量飞开,所以较轻的中子带走大部分能量:${M.FU_KN.toFixed(1)} MeV,氦带走 ${M.FU_KHE.toFixed(1)} MeV。</p>
      <p><b>裂变</b>使重核分裂。铀-235 吸收一个慢中子后可以裂开:</p>
      <div class="eq">${tex(String.raw`\text{n} + {}^{235}_{92}\text{U} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,\text{n}`)}</div>
      <p>核子数(236)和电荷(92)守恒。质量(${M.MU.U235}、${M.MU.Ba141} 和 ${M.MU.Kr92} u)给出 Δ<i>m</i> = ${M.FI_DM.toFixed(6)} u,即一个原子核放出 ${f(M.FI_E, 0)} MeV(${sci(M.FI_J)} J)。粒子撞击原子核引起的裂变(如这里)是<b>诱发</b>裂变;不稳定的原子核自己裂开则是<b>自发</b>裂变。这 3 个中子还能继续使更多的原子核裂开。</p>`,
    cam: { target: [ST.nuc - 0.2, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'massbar', look: {}, scene: 'nuc',
    fig: "一个原子核裂开;两个原子核聚合",
  },
  {
    kicker: '19.8', title: "核衰变与半衰期", sub: "对单个原子核是随机的,对大量原子核则可预测",
    body: `
      <p class="lede">不稳定的原子核可以自己发生变化,无需外界推动,变成一个或几个不同的原子核,或者变成同一原子核的较低能级。这就是<b>放射性衰变</b>。</p>
      <p>任何一个原子核何时衰变是无法预测的:同位素的每个原子核在每一秒内衰变的概率都相同,与它存在了多久无关。对于大量原子核,这个概率使剩下的数目以可预测的方式减少。<b>半衰期</b> <i>t</i><sub>½</sub> 是其中一半发生衰变所需的时间:</p>
      <div class="eq">${tex(String.raw`N = N_0 e^{-\lambda t}, \quad \lambda = \frac{\ln 2}{t_{1/2}}`)}</div>
      <p>λ 是<b>衰变常量</b>。每经过一个半衰期,剩下的数目减半,所以这个定律也可以写成 <i>N</i> = <i>N</i><sub>0</sub>(½)<sup><i>t</i>/<i>t</i><sub>½</sub></sup>。</p>
      <p><b>例题。</b>一种假想的同位素的 <i>t</i><sub>½</sub> = ${f(M.DEC.half)} h,样品起初有 ${sci(M.EX.N0, 1)} 个原子核:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{0.693}{${f(M.DEC.half)}\ \text{h}} = ${M.DEC_L.toFixed(4)}\ \text{h}^{-1} \\ N(${f(M.EX.t)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,(\tfrac12)^{3} \\ &= ${ts(M.EX_N, 1)} \\ N(${f(M.EX.t2)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,e^{-${(M.DEC_L * M.EX.t2).toFixed(3)}} \\ &= ${ts(M.EX_N2)}\end{aligned}`)}</div>
      <p>${f(M.EX.t)} h 是三个半衰期,剩下八分之一。${f(M.EX.t2)} h 不是半衰期的整数倍,所以需要用指数式。</p>
      <p>图中跟踪的是 ${M.DEC.N0} 个原子核。过一个半衰期后,剩下 ${M.decCount(M.DEC.half)} 个,并不恰好是 ${M.DEC.N0 / 2} 个:原子核很少时,偶然性就显现出来。真实样品中有数十亿个原子核,曲线几乎被精确地遵循。半衰期的范围从不到一秒到数十亿年。</p>`,
    cam: { target: [ST.dec, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'ncurve', look: {}, scene: 'dec',
    fig: "每过一个半衰期,剩下一半",
  },
  {
    kicker: '19.9', title: "放射性衰变的类型", sub: "α、β 和 γ",
    body: `
      <p class="lede">原子核以哪种方式衰变,取决于同位素。在每一种衰变中,核子数和电荷在衰变前后都相同。</p>
      <p><b>α 衰变。</b>原子核发射一个 α 粒子,即氦-4 的原子核:2 个质子和 2 个中子。<i>A</i> 减小 4,<i>Z</i> 减小 2。</p>
      <div class="eq">${tex(String.raw`{}^{238}_{92}\text{U} \rightarrow {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}`)}</div>
      <p><b>β⁻ 衰变。</b>原子核中的一个中子变成质子,同时发射一个电子和一个反中微子。<i>A</i> 不变,<i>Z</i> 增加 1。</p>
      <div class="eq">${tex(String.raw`{}^{14}_{6}\text{C} \rightarrow {}^{14}_{7}\text{N} + {}^{0}_{-1}e + \bar{\nu}`)}</div>
      <p><b>β⁺ 衰变。</b>一个质子变成中子,同时发射一个<b>正电子</b>(电子的反粒子:质量相同,电荷为 +<i>e</i>)和一个中微子。<i>Z</i> 减小 1。</p>
      <div class="eq">${tex(String.raw`{}^{22}_{11}\text{Na} \rightarrow {}^{22}_{10}\text{Ne} + {}^{0}_{+1}e + \nu`)}</div>
      <p><b>γ 衰变。</b>处于激发态的原子核(常常是在 α 或 β 衰变之后)跃迁到较低的能级,并发射一个高能光子。<i>A</i> 和 <i>Z</i> 都不变。</p>
      <div class="eq">${tex(String.raw`{}^{60}_{28}\text{Ni}^{*} \rightarrow {}^{60}_{28}\text{Ni} + \gamma`)}</div>
      <p>中微子不带电荷,质量几乎为零,与物质几乎不发生相互作用。在 β 衰变中,它们带走一部分能量,并使<b>轻子数</b>保持平衡:电子或正电子与它的中微子分别计为 +1 和 −1。</p>
      <table class="data">
        <tr><th>衰变</th><th>发射的粒子</th><th>Δ<i>A</i></th><th>Δ<i>Z</i></th></tr>
        <tr><td>α</td><td>${nuc(4, 2, "He")}</td><td>−4</td><td>−2</td></tr>
        <tr><td>β<sup>−</sup></td><td>e<sup>−</sup> 和一个反中微子</td><td>0</td><td>+1</td></tr>
        <tr><td>β<sup>+</sup></td><td>e<sup>+</sup> 和一个中微子</td><td>0</td><td>−1</td></tr>
        <tr><td>γ</td><td>一个光子</td><td>0</td><td>0</td></tr>
      </table>`,
    cam: { target: [ST.types, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'betam', look: {}, scene: 'types',
    fig: "α 衰变、β⁻ 衰变、β⁺ 衰变、γ 衰变",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const nm = x => `${x.toFixed(0)} nm`, eV = (x, n = 2) => `${f(x, n)} eV`;
const ab = k => { const s = M.sums(k); return [['nucleons', `${s.A[0]} → ${s.A[1]}`], ['charge', `${s.Z[0]} → ${s.Z[1]}`]]; };
export const PLATES = {
  photon: { text: `一个绿光光子,${M.PH.lam} nm。无论光如何扩散或变暗,它都是一个光子一个光子地被吸收,每个光子的能量相同。`, facts: () => [["E = hc/λ", eV(M.PH_E)], ['f', `${sci(M.PH_F)} Hz`], ["p = h/λ", `${sci(M.PH_P)} kg·m/s`]] },
  slits: { text: "两条窄缝。每个电子都像一列从两条缝扩散出来的波那样通过,并在屏上的某一点被发现。", facts: () => [["电子 λ", `${sci(M.EL_LAM)} m`], ['at', `${sci(M.EL.v)} m/s`]] },
  screen: { text: "屏的正面图。每个点是一个到达的电子。一个一个地看,它们似乎是随机的;合在一起,就形成了波所产生的条纹。", facts: s => [["到目前为止的电子数", `${M.dualN(s.c)}`]] },
  nucleus: { text: "氢的原子核:一个质子。它通过库仑力束缚电子。", facts: () => [['charge', '+e'], ["n = 1 时的力", `${sci(M.BOHR_F1)} N`]] },
  orbit: { text: "允许的轨道:它的周长恰好容纳整数个电子波长,所以这列波首尾相接。", facts: s => { const n = M.bohrN(s.c); return [['n', `${n}`], ['radius', `${sci(M.bohrR(n))} m`], ["绕一周的波长数", `${n}`], ['E', eV(M.lev(n))]]; } },
  electron: { text: "电子。指向质子(灰色)的库仑引力是使它的速度(蓝色)转向的向心力。", facts: s => { const n = M.bohrN(s.c); return [['speed', `${sci(M.bohrV(n))} m/s`], ["λ = h/mv", `${sci(M.bohrLam(n))} m`]]; } },
  levels: { text: "氢的能级,按比例绘制。零是电子刚好自由;能级间隔向零靠近时越来越小。", facts: s => [["当前能级", `${Math.round(M.specLevel(s.c))}`], ['E', eV(M.levE(M.specLevel(s.c)))], ["从 n = 1 电离", eV(M.IONIZE, 1)]] },
  atomE: { text: "电子,处在某一能级上,或在两个能级之间跃迁。", facts: s => [['E', eV(M.levE(M.specLevel(s.c)))]] },
  emitted: { text: "电子下降时放出的光子。每个光子带有的能量恰好等于两个能级之间的能量。", facts: () => [['4 → 3', `${eV(M.dE(4, 3))}, ${nm(M.lamOf(M.dE(4, 3)))}`], ['3 → 2', `${eV(M.dE(3, 2))}, ${nm(M.lamOf(M.dE(3, 2)))}`]] },
  absorbed: { text: "一个能量恰好等于能级 2 到能级 4 之间能隙的光子被吸收。能量不匹配任何能隙的光子会直接穿过。", facts: () => [['2 → 4', `${eV(M.dE(2, 4))}, ${nm(M.lamOf(M.dE(2, 4)))}`]] },
  strip: { text: "氢光谱的可见部分:发射光谱中是明亮的谱线,吸收光谱中则缺少相同波长的光。谱线都终止或起始于能级 2。", facts: () => [3, 4, 5].map(n => [`${n} → 2`, nm(M.lamOf(M.dE(n, 2)))]) },
  planck: { text: "黑体光谱:每个波长上辐射的功率。它的形状只由温度决定。", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  peak: { text: "曲线的峰值,在 λmax = b/T 处。温度升高时,它向较短的波长移动。", facts: s => [['λmax', nm(M.wien(M.bbT(s.c)) * 1e9)], ['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  area: { text: "曲线下的面积:每平方米辐射的总功率,σT⁴。它与 T 的四次方成正比。", facts: s => [['σT⁴', `${(M.SIGMA * M.bbT(s.c) ** 4 / 1e6).toFixed(1)} MW/m²`]] },
  band: { text: "可见光波段,400 到 700 nm。低于约 4000 K 时,大部分光是红外线。", facts: () => [] },
  metal: { text: `一块洁净的金属表面,逸出功 φ = ${M.PE.phi.toFixed(2)} eV:释放它的一个电子所需的最小能量。`, facts: () => [['φ', eV(M.PE.phi)], ["阈值 f₀", `${sci(M.PE_F0)} Hz`]] },
  light: { text: "光以光子的形式到来,每个光子的能量为 hf。频率越高:每个光子的能量越大,波长越短。", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "电子被打出,每个光子打出一个,动能最多为 hf − φ。低于阈值,则一个也没有。", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "无电子被释放"]]; } },
  kgraph: { text: "K_max 随频率的变化:一条斜率为 h 的直线。它与 f 轴相交于阈值,延长后与 K 轴相交于 −φ。", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['K_max', eV(Math.max(M.kmax(M.peF(s.c)), 0))], ['slope', `${sci(M.H_EV)} eV·s`]] },
  xray: { text: `入射的 X 射线光子,${f(M.CO.lam, 4)} nm。`, facts: () => [['E', `${f(M.CO_E0, 0)} keV`], ["p = h/λ", `${sci(M.CO_P0)} kg·m/s`]] },
  scattered: { text: `散射后的光子,偏转了 ${M.CO.th}°:能量减少,所以波长变长。`, facts: () => [['λ′', `${f(M.CO_LAM2, 5)} nm`], ['E′', `${f(M.CO_E2, 1)} keV`], ['p′', `${sci(M.CO_P2)} kg·m/s`]] },
  recoil: { text: "电子,碰撞前静止,带着光子失去的能量和动量被打飞。", facts: () => [["动能", `${f(M.CO_KE, 1)} keV`], ['momentum', `${sci(M.CO_PE)} kg·m/s`], ['direction', `x 轴下方 ${f(M.CO_PHI, 1)}°`]] },
  pdiag: { text: "碰撞前的动量 = 碰撞后的动量。入射光子的动量(红色)是散射光子的动量与电子的动量(蓝色)首尾相接的和。", facts: () => [["碰前 p", `${sci(M.CO_P0)}`], ["p′ 光子", `${sci(M.CO_P2)}`], ["p 电子", `${sci(M.CO_PE)}`]] },
  fission: { text: "铀-235 吸收一个中子,裂变成钡-141、氪-92 和三个中子。", facts: () => [["损失的质量", `${M.FI_DM.toFixed(6)} u`], ['energy', `${f(M.FI_E, 0)} MeV`]] },
  fusion: { text: "氘(1 个质子、1 个中子)和氚(1 个质子、2 个中子)聚变成氦-4 和一个中子。", facts: () => [['energy', `${M.FU_E.toFixed(1)} MeV`], ["中子得到", `${M.FU_KN.toFixed(1)} MeV`], ["氦得到", `${M.FU_KHE.toFixed(1)} MeV`]] },
  massbar: { text: "聚变前后的质量,从 5.000 u 起算。红色部分是变成了能量的质量。", facts: () => [['before', `${M.FU_IN.toFixed(6)} u`], ['after', `${M.FU_OUT.toFixed(6)} u`], ["Δm × 931", `${M.FU_E.toFixed(1)} MeV`]] },
  sample: { text: `一种假想同位素的 ${M.DEC.N0} 个原子核。红色:尚未衰变。下一个轮到哪一个,纯属偶然。`, facts: s => { const tt = M.decT(s.c); return [['time', `${tt.toFixed(1)} h`], ['left', `${M.decCount(tt)}`]]; } },
  ncurve: { text: "N = N₀e^(−λt):剩下的数目,每过一个半衰期减半。蓝点是样品中的计数。", facts: s => { const tt = M.decT(s.c); return [['t', `${tt.toFixed(1)} h`], ['N₀e^(−λt)', M.decN(tt).toFixed(1)], ['counted', `${M.decCount(tt)}`], ['t½', `${f(M.DEC.half)} h`]]; } },
  alpha: { text: "铀-238 发射一个 α 粒子,即氦-4 的原子核,变成钍-234。", facts: () => ab('alpha') },
  betam: { text: "在碳-14 中,一个中子变成质子,同时发射一个电子和一个反中微子。原子核变成氮-14。", facts: () => ab('betam') },
  betap: { text: "在钠-22 中,一个质子变成中子,同时发射一个正电子和一个中微子。原子核变成氖-22。", facts: () => ab('betap') },
  gamma: { text: "一个激发态的镍-60 原子核(由 β 衰变产生)跃迁到基态,并发射一个 γ 射线光子。", facts: () => ab('gamma') },
};
