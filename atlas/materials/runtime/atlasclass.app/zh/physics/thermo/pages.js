// The chapter, page by page (AP Physics 2, Unit 9: thermodynamics): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 0) => (x > 1e-9 ? '+' : '') + f(x, n);                           // with its sign either way
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 5.74 × 10⁻²³ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const L = x => `${x.toFixed(1)} L`;
const P = M.PIST, PR = Object.fromEntries(M.PROC.map(p => [p.key, p]));

export const PAGES = [
  {
    kicker: "第 16 章", title: "热力学", sub: "气体、热与熵",
    body: `
      <p class="lede">气体是一群原子,沿直线飞行,互相碰撞,也与器壁碰撞。气体的一切行为,从它对活塞的推力到它如何变热变冷,都来自这种运动。</p>
      <p>图中的汽缸里,热流入重物活塞下的气体。它的原子加快了速度,气体膨胀并抬起重物,在图上,它的状态沿一条等压线滑动。一部分热量变成了原子的运动;其余的又以抬起活塞所做的功的形式离开了。</p>
      <p>本章从原子出发建立热力学:压强和温度从何而来,理想气体定律,热如何流动,热力学第一定律对热和功的核算,比热容和热传导,以及为什么热只会朝一个方向流动。</p>`,
    cam: { target: [ST.piston - 0.6, 0.3, 0], az: 10, el: 9, dist: 42 }, lit: 'pvPath', look: {}, scene: 'piston',
    fig: "吸热,做功",
  },
  {
    kicker: '16.1', title: "压强的分子动理论", sub: "每一次碰撞都是一次推力",
    body: `
      <p class="lede">气体的原子同时朝各个方向运动。每次撞到器壁上,它就弹回去,器壁感受到一个小小的推力。气体的压强,就是每一瞬间数十亿个这样的推力。</p>
      <p>取一个质量为 <i>m</i> 的原子,以速率 <i>v</i><sub><i>x</i></sub> 正撞器壁,又沿原路弹回,这是弹性碰撞。它垂直于器壁方向的动量反向,从 +<i>mv</i><sub><i>x</i></sub> 变为 −<i>mv</i><sub><i>x</i></sub>。动量守恒,所以器壁获得原子失去的动量:</p>
      <div class="eq">${tex(String.raw`\Delta p_\text{wall} = 2mv_x`)}</div>
      <p>器壁受到的力,是它单位时间内获得的动量,对所有撞击它的原子求和。把它分摊到器壁的面积上,就是压强:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>更快的原子每次推力带来的动量更大,<i>而且</i>撞击得更频繁,所以压强随速率增大。容器里的原子越多,撞击就越多,压强也越大。</p>
      <p>压强不只存在于器壁上。放在气体中任何位置的一个表面,两面都受到撞击,所以压强存在于整个气体中。</p>
      <p><b>例题。</b>一个氩原子(<i>m</i> = ${sci(M.M_AR)} kg)以 ${f(M.V_KIN, 0)} m/s 的速度正撞器壁。它给器壁的动量是</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta p &= 2(${tsci(M.M_AR)})(${f(M.V_KIN, 0)}) \\ &= ${tsci(M.DP_KIN)}\ \text{kg}\cdot\text{m/s}\end{aligned}`)}</div>
      <p>图中被追踪的那个原子,每绕一圈撞击右侧器壁 ${M.KIN_HITS} 次;其他原子各自增加自己的推力,较慢的原子推力较小。</p>`,
    cam: { target: [ST.kin - 1.0, -0.1, 0], az: 18, el: 12, dist: 25 }, lit: 'wall', look: {}, scene: 'kin',
    fig: "原子撞击器壁",
  },
  {
    kicker: '16.2', title: "温度的分子动理论", sub: "原子的平均动能",
    body: `
      <p class="lede">温度衡量气体原子运动得有多快。更准确地说,热力学温度 <i>T</i> 与原子的平均动能成正比:</p>
      <div class="eq">${tex(String.raw`K_\text{avg} = \tfrac{3}{2}k_BT = \tfrac{1}{2}mv_\text{rms}^2`)}</div>
      <p><i>k</i><sub>B</sub> = ${sci(M.KB)} J/K 是玻尔兹曼常量,<i>T</i> 的单位是开尔文。<i>v</i><sub>rms</sub> 是<b>方均根速率</b>,即 <i>v</i><sup>2</sup> 的平均值的平方根:具有平均动能的原子所具有的速率。</p>
      <p><b>例题。</b>${M.MB.T1} K 的氩:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_\text{avg} &= \tfrac{3}{2}(${tsci(M.KB)})(${M.MB.T1}) \\ &= ${tsci(M.kAvg(M.MB.T1))}\ \text{J} \\ v_\text{rms} &= \sqrt{\frac{2K_\text{avg}}{m}} \\ &= \sqrt{\frac{2(${tsci(M.kAvg(M.MB.T1))})}{${tsci(M.M_AR)}}} \\ &= ${f(M.vrms(M.MB.T1), 0)}\ \text{m/s}\end{aligned}`)}</div>
      <p>没有哪个原子能长时间保持同一个速率:碰撞时刻都在它们之间交换能量。在任何瞬间,速率都按<b>麦克斯韦–玻尔兹曼分布</b>散开:少数原子几乎静止,大多数在中间附近,还有一条长长的快速原子的尾巴。</p>
      <p>加热气体,整条曲线向较高的速率移动。它的峰值右移并降低,而且变宽。曲线下的面积,即原子数,保持不变。在 ${M.MB.hi} K,即 ${M.MB.T1} K 的三倍时,<i>v</i><sub>rms</sub> 是原来的 √3 倍:${f(M.vrms(M.MB.hi), 0)} m/s。</p>
      <p>在同一温度下,所有气体的 <i>K</i><sub>avg</sub> 都相同,所以较轻的原子运动得更快:氦的 <i>v</i><sub>rms</sub> 是氩的 ${f(M.RMS_HE, 2)} 倍,因为氩原子的质量是氦的十倍。</p>`,
    cam: { target: [ST.mb - 0.5, -0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'mbHot', look: {}, scene: 'mb',
    fig: "速率的分布",
  },
  {
    kicker: '16.3', title: "理想气体状态方程", sub: "PV = nRT",
    body: `
      <p class="lede"><b>理想气体</b>是最简单的气体模型,真实气体只要不是密度很大,或者冷到接近凝结,就很接近它。它假定</p>
      <ul><li>原子朝随机的方向运动,速率各不相同;</li><li>原子本身的体积与气体的体积相比可以忽略;</li><li>碰撞,无论是原子之间还是原子与器壁之间,都是弹性的;</li><li>原子只在碰撞时才对彼此施加力。</li></ul>
      <p>对这样的气体,压强、体积和温度由<b>理想气体定律</b>联系在一起:</p>
      <div class="eq">${tex(String.raw`PV = nRT = Nk_BT`)}</div>
      <p><i>n</i> 是以摩尔为单位的物质的量,<i>R</i> = ${M.R} J/(mol·K);或者 <i>N</i> 是原子数,<i>k</i><sub>B</sub> 是玻尔兹曼常量。(<i>N</i> = <i>nN</i><sub>A</sub>,<i>R</i> = <i>N</i><sub>A</sub><i>k</i><sub>B</sub>。)<i>P</i> 的单位是帕斯卡,<i>V</i> 的单位是 m³,<i>T</i> 的单位是开尔文。</p>
      <p><b>例题。</b>${f(M.LAW.n, 3)} mol 气体充满一个刚性的 ${L(M.LAW.V)} 容器(${f(M.LAW.V / 1000, 4)} m³),温度 0 °C = ${M.K0} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} = \frac{(${f(M.LAW.n, 3)})(${M.R})(${M.K0})}{${f(M.LAW.V / 1000, 4)}} \\ &= ${tsci(M.lawP(0))}\ \text{Pa}\end{aligned}`)}</div>
      <p>保持体积不变,加热气体:压强与热力学温度成正比地增大,0 °C 时为 ${f(M.lawP(0) / 1000)} kPa,100 °C 时为 ${f(M.lawP(100) / 1000)} kPa。把它对摄氏温度 <i>T</i> 作图,各点落在一条直线上。把这条线向低温延长,它在 −${M.K0} °C 时压强为零,任何其他气体、任何其他的量得到的直线也是如此。这个温度就是<b>绝对零度</b>,0 K,那时原子的动能将为零。</p>`,
    cam: { target: [ST.law - 2.0, -0.3, 0], az: 6, el: 6, dist: 39 }, lit: 'zero', look: {}, scene: 'law',
    fig: "压强随温度的变化",
  },
  {
    kicker: '16.4', title: "热能传递与平衡", sub: "从较热的物体传到较冷的物体,直到温度相等",
    body: `
      <p class="lede">两个温度不同的物体热接触时,能量从较热的物体传向较冷的物体。因温度差而以这种方式传递的能量就是<b>热量</b> <i>Q</i>。</p>
      <p>它有三种方式:</p>
      <ul><li><b>热传导:</b>相互接触的原子发生碰撞,平均来说,较快的原子把能量交给较慢的原子。发生在固体中、接触的表面处。</li><li><b>热对流:</b>温热的流体运动,把能量带走,就像暖空气从暖气片上升。</li><li><b>热辐射:</b>由电磁波携带能量,中间不需要任何物质。阳光使地球变暖。</li></ul>
      <p>热自发地从热处流向冷处,绝不会自己反过来流动。原子之间时刻在两个方向上交换能量;但能量均匀分摊的方式远多于它们全部聚集在较热物体中的方式,所以均匀分摊是压倒性地最可能的状态。</p>
      <p>温度相等时,两个物体处于<b>热平衡</b>。能量仍然在碰撞中来回传递,但两个方向上相等:没有<i>净</i>传递,两个温度都保持不变。</p>
      <p><b>例题。</b>两块材料和质量相同的金属块,温度分别是 ${M.EQ.TA} °C 和 ${M.EQ.TB} °C,被压在一起。一块降低多少度,另一块就升高多少度,所以它们在中间相遇,在 ${M.T_EQ} °C。热一开始流得最快,那时温差最大,随着温度接近而变慢。</p>`,
    cam: { target: [ST.equil + 0.4, -0.5, 0], az: 8, el: 8, dist: 34 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "两个物块达到同一温度",
  },
  {
    kicker: '16.5', title: "热力学第一定律", sub: "ΔU = Q + W",
    body: `
      <p class="lede">系统的<b>内能</b> <i>U</i> 是它的原子和分子的动能与势能之和。理想气体的原子在两次碰撞之间不对彼此施加力,所以它没有内部势能;对于单原子理想气体</p>
      <div class="eq">${tex(String.raw`U = \tfrac{3}{2}nRT = \tfrac{3}{2}Nk_BT`)}</div>
      <p>改变气体内能的方式有两种:加热它,或对它做功。这就是<b>热力学第一定律</b>,即能量守恒:</p>
      <div class="eq">${tex(String.raw`\Delta U = Q + W`)}</div>
      <p><i>Q</i> 是通过加热<i>传入</i>气体的能量(如果离开则为负)。<i>W</i> 是<i>对</i>气体做的功。在恒定(或平均)压强下,</p>
      <div class="eq">${tex(String.raw`W = -P\,\Delta V`)}</div>
      <p>气体膨胀时,它把活塞推出去,对周围环境做功,所以对它做的功为负。压缩它,<i>W</i> 为正。</p>
      <p><b>例题。</b>${f(P.n, 3)} mol 的气体在重物活塞下保持 ${f(P.P / 1000, 0)} kPa,同时从 ${L(P.VA)} 被加热到 ${L(P.VB)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W &= -(${tsci(P.P, 2)})(${f((P.VB - P.VA) / 1000, 4)}) = ${t(M.W_AB, 0)}\ \text{J} \\ \Delta U &= \tfrac{3}{2}nR\Delta T = \tfrac{3}{2}P\Delta V \\ &= ${t(M.DU_AB, 0)}\ \text{J} \\ Q &= \Delta U - W = ${t(M.DU_AB, 0)} + ${t(-M.W_AB, 0)} \\ &= ${t(M.Q_AB, 0)}\ \text{J}\end{aligned}`)}</div>
      <p>在 ${f(M.Q_AB, 0)} J 的热量中,${f(M.DU_AB, 0)} J 留在气体里变成更快的原子(它的温度从 ${f(M.T_A, 0)} K 升到 ${f(M.T_B, 0)} K),${f(-M.W_AB, 0)} J 作为抬起重物的功离开。把它冷却回 A,每一项都变号。</p>`,
    cam: { target: [ST.piston - 3.7, -0.6, 0], az: 12, el: 8, dist: 25 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "热、功与内能",
  },
  {
    kicker: '16.6', title: "PV 图上的过程", sub: "路径下的面积就是功",
    body: `
      <p class="lede">气体的状态是压强–体积图上的一个点;过程则是从一个点到另一个点的路径。功的大小就是路径下的面积:</p>
      <div class="eq">${tex(String.raw`|W| = \text{area under the } P\text{–}V \text{ curve}`)}</div>
      <p>向右移动(膨胀)时,对气体做的功为负;向左移动(压缩)时为正。恒温曲线称为<b>等温线</b>,是双曲线,<i>PV</i> = 常数;离原点越远的等温线温度越高。因为单原子气体的 <i>U</i> = (3/2)<i>PV</i>,所以 ΔU 可以从起点和终点读出。</p>
      <p>从状态 A(${f(M.PV.PA, 0)} kPa,${L(M.PV.VA)})出发的四种过程:</p>
      <table class="data">
        <tr><th>过程</th><th>保持不变的量</th><th><i>W</i> (J)</th><th>Δ<i>U</i> (J)</th><th><i>Q</i> (J)</th></tr>
        ${M.PROC.map(p => `<tr><td>${p.name}</td><td>${{ isobaric: "<i>P</i>", isothermal: "<i>T</i>", adiabatic: "<i>Q</i> = 0", isochoric: "<i>V</i>" }[p.key]}</td><td>${f(p.W, 0)}</td><td>${f(p.dU, 0)}</td><td>${f(p.Q, 0)}</td></tr>`).join('')}
      </table>
      <ul><li><b>等压</b>(压强恒定):水平的路径;<i>W</i> = −<i>P</i>Δ<i>V</i> = −(${f(M.PV.PA, 0)} kPa)(${f((M.PV.VB - M.PV.VA) / 1000, 3)} m³)。</li>
      <li><b>等容</b>(体积恒定):竖直的路径,没有面积,所以 <i>W</i> = 0,Δ<i>U</i> = <i>Q</i>。</li>
      <li><b>等温</b>(温度恒定):沿一条等温线,所以 Δ<i>U</i> = 0,<i>Q</i> = −<i>W</i>:每做一焦耳的功,就有一焦耳的热量进入。</li>
      <li><b>绝热</b>(无热量,<i>Q</i> = 0):Δ<i>U</i> = <i>W</i>。膨胀时,气体消耗自己的内能做功而变冷,所以它的路径比等温线下降得更陡。</li></ul>
      <p>相同的起点和终点可以由不同的路径连接,<i>W</i> 和 <i>Q</i> 各不相同;Δ<i>U</i> 只取决于起点和终点。</p>`,
    cam: { target: [ST.pv - 0.3, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pvNow', look: {}, scene: 'pv',
    fig: "从同一状态出发的四种过程",
  },
  {
    kicker: '16.7', title: "比热容与热导率", sub: "需要多少热量使它升温,热通过得有多快",
    body: `
      <p class="lede">改变物体温度所需的热量,与它的质量和温度的变化成正比:</p>
      <div class="eq">${tex(String.raw`Q = mc\,\Delta T`)}</div>
      <p><i>c</i> 是<b>比热容</b>,即使 1 kg 的物质升高 1 K(或 1 °C)所需的能量。它是材料的性质,对同一种材料的任何样品都一样;这里假定它不随温度变化。</p>
      <table class="data">
        <tr><th>材料</th>${Object.keys(M.C_SP).map(k => `<td>${k}</td>`).join('')}</tr>
        <tr><th><i>c</i> (J/(kg·K))</th>${Object.values(M.C_SP).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p><b>例题。</b>${f(M.HEAT.Q / 1000, 1)} kJ 分别输入各 ${f(M.HEAT.m, 3)} kg 的水和铝:水升高 Δ<i>T</i> = ${f(M.HEAT.Q, 0)}/((${f(M.HEAT.m, 3)})(${M.C_SP.water})) = ${f(M.heatDT(M.HEAT.Q, 'water'))} K,铝升高 ${f(M.heatDT(M.HEAT.Q, 'aluminum'))} K。水的比热容大,是它升温和降温都慢的原因。</p>
      <p>热通过平板或棒传导的速率,由材料和形状决定:</p>
      <div class="eq">${tex(String.raw`\frac{Q}{\Delta t} = \frac{kA\,\Delta T}{L}`)}</div>
      <p><i>A</i> 是横截面积,<i>L</i> 是热经过的长度,Δ<i>T</i> 是两端的温度差,<i>k</i> 是材料的<b>热导率</b>:铜 ${M.K_TH.copper},铝 ${M.K_TH.aluminum},玻璃 ${f(M.K_TH.glass, 2)},木材 ${f(M.K_TH.wood, 2)} W/(m·K)。</p>
      <p><b>例题。</b>一根铜棒,<i>A</i> = ${sci(M.ROD.A, 1)} m²,<i>L</i> = ${f(M.ROD.L, 2)} m,连接 ${M.ROD.TH} °C 和 ${M.ROD.TC} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{Q}{\Delta t} &= \frac{(${M.ROD.k})(${tsci(M.ROD.A, 1)})(${M.ROD.TH - M.ROD.TC})}{${f(M.ROD.L, 2)}} \\ &= ${f(M.ROD_RATE)}\ \text{W}\end{aligned}`)}</div>
      <p>同样的棒如果是玻璃的,只能传导 ${f(M.ROD_GLASS, 4)} W。面积加倍,速率加倍;长度加倍,速率减半。</p>`,
    cam: { target: [ST.cond - 1.3, -0.4, 0], az: 6, el: 8, dist: 34 }, lit: 'rod', look: {}, scene: 'cond',
    fig: "热量相同,升温不同;热沿棒传导",
  },
  {
    kicker: '16.8', title: "熵与热力学第二定律", sub: "能量散开,并保持散开",
    body: `
      <p class="lede">抬起隔板,气体就扩散到容器空着的那一半。没有什么东西把它推过去:原子只是在运动,而 ${M.ENT.n} 个原子分布在整个容器里的方式,比聚集在一半里的方式多得多。要在同一时刻发现全部 ${M.ENT.n} 个又回到左半边,概率是 (½)<sup>${M.ENT.n}</sup>,约为 ${sci(M.ALL_LEFT, 0)}。</p>
      <p><b>熵</b>衡量系统的能量在原子之间和空间中分散的程度。它是状态函数:只取决于系统的状态,而不取决于它是怎样到达这个状态的。不受干扰的系统会趋向熵最大的状态,也就是平衡态。</p>
      <p><b>热力学第二定律</b>:孤立系统的总熵永不减少。在不可逆过程中,例如气体的扩散、热从热处流向冷处或摩擦,熵增加。只有在理想的可逆过程中,它才保持不变。</p>
      <p>这就是热会自己从热处流向冷处的原因。分散在两个物体上的能量,比集中在热物体里的能量熵更大。</p>
      <p><i>非</i>孤立系统的熵可以减少,只要它周围环境的熵至少增加同样多。冰箱里结冰的水熵减少了;冰箱释放到厨房里的热量,使厨房的熵增加得更多。</p>`,
    cam: { target: [ST.entropy - 1.5, -0.2, 0], az: 10, el: 10, dist: 27 }, lit: 'sbar', look: {}, scene: 'entropy',
    fig: "气体扩散到真空中",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`, J = x => `${f(x, 0)} J`;
export const PLATES = {
  gasbox: { text: `${M.KIN.T} K 的氩。每个原子沿直线运动,直到撞上器壁(在真实气体中还可能撞上另一个原子),并发生弹性反弹。`, facts: () => [['temperature', K(M.KIN.T)], ['v_rms', `${f(M.V_KIN, 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.KIN.T))} J`]] },
  tracer: { text: "被追踪的一个原子。在两次碰撞之间它的速度(蓝色)不变;在器壁处,垂直于器壁的分量反向,其他分量不变。", facts: s => { const g = M.KIN_GAS[0], l = M.kinLaps(s.c); return [["沿 x 方向运动", M.going(g, l) > 0 ? "朝右侧器壁" : "朝左侧器壁"], ["每圈撞击右侧器壁的次数", `${M.KIN_HITS}`]]; } },
  wall: { text: "每次碰撞使原子垂直于器壁的动量反向,所以器壁获得 2mvₓ。力是所有碰撞每秒获得的动量;压强是这个力除以面积。", facts: () => [["一次正碰的推力", `${sci(M.DP_KIN)} kg·m/s`], ['P', 'F⊥/A']] },
  mbCold: { text: `${M.MB.T1} K 时氩原子的速率。曲线的高度表示有多少原子具有每一个速率;曲线下的面积是原子数。`, facts: () => [["最概然速率", `${f(M.vPeak(M.MB.T1), 0)} m/s`], ['v_rms', `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  mbHot: { text: "同一种气体,温度时升时降。越热:峰值移向较高的速率并降低,曲线变宽。面积,即原子数,保持不变。", facts: s => [['T', K(M.mbT(s.c))], ['v_rms', `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.mbT(s.c)))} J`]] },
  vrms: { text: "方均根速率:具有平均动能的原子的速率。它按 √T 变化,所以温度变为 4 倍,它加倍。", facts: s => [["当前 v_rms", `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ["在 300 K 时", `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  rigid: { text: `${M.LAW.n.toFixed(3)} mol 的气体,${f(M.LAW_N / 1e23, 2)} × 10²³ 个原子,装在一个大小不能改变的容器里。加热使它的原子加速,它们撞击器壁更重、更频繁。`, facts: s => [['T', `${M.lawT(s.c).toFixed(0)} °C = ${(M.lawT(s.c) + M.K0).toFixed(0)} K`], ['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  pushes: { text: "气体对每个器壁的力,每平方米在各个方向上都相同。体积不变时,它与热力学温度成正比。", facts: s => [['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  ptLine: { text: `${M.LAW.n.toFixed(3)} mol 气体在 ${L(M.LAW.V)} 中的压强随温度的变化,测量范围是 0 °C 到 100 °C。一条直线。`, facts: () => [["在 0 °C", `${f(M.lawP(0) / 1000)} kPa`], ["在 100 °C", `${f(M.lawP(100) / 1000)} kPa`]] },
  ptLine2: { text: `同一个容器里气体减半:每个温度下压强都减半。斜率不同,零点相同。`, facts: () => [["在 0 °C", `${f(M.lawP(0, M.LAW.n2) / 1000)} kPa`], ["在 100 °C", `${f(M.lawP(100, M.LAW.n2) / 1000)} kPa`]] },
  zero: { text: "两条线延长后,都在同一个温度 −273 °C 时压强为零。任何气体都是如此。这就是绝对零度,0 K,开尔文温标的零点。", facts: () => [["绝对零度", `−${M.K0} °C = 0 K`]] },
  blockA: { text: `较热的物块。它的原子在固定位置附近振动,比物块 B 的更剧烈;在接触处,它们把能量传给 B 的原子。`, facts: s => [['temperature', `${f(M.tA(s.c))} °C`]] },
  blockB: { text: "较冷的物块,与 A 材料和质量相同。它获得的能量恰好等于 A 失去的。", facts: s => [['temperature', `${f(M.tB(s.c))} °C`]] },
  flow: { text: "能量的净流动,从较热处流向较冷处。温差最大时它最大,温度相等时停止:热平衡。", facts: s => [["A − B", `${f(M.tA(s.c) - M.tB(s.c))} °C`], ["净流量", M.tA(s.c) - M.tB(s.c) > 0.5 ? "A → B" : "无:平衡"]] },
  tgraph: { text: "两个温度随时间的变化。它们起初很快接近,然后变慢,趋于同一个最终温度。", facts: s => [['A', `${f(M.tA(s.c))} °C`], ['B', `${f(M.tB(s.c))} °C`], ['final', `${M.T_EQ} °C`]] },
  cylinder: { text: `${P.n.toFixed(3)} mol 的单原子理想气体。它的内能只是原子的动能,U = (3/2)nRT,所以随温度升降。`, facts: s => [['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))], ['U', J(1.5 * P.n * M.R * M.pistT(s.c))]] },
  piston: { text: `重物下的一个自由活塞。无论气体怎么变化,重物都使它的压强保持在 ${f(P.P / 1000, 0)} kPa:这个过程是等压的。`, facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))]] },
  heatQ: { text: "气体从 A 膨胀到 B 时有热量流入;被压缩回去时有热量流出。", facts: s => [["来自 A 的 Q", J(M.pistQ(M.pistV(s.c)))]] },
  bars: { text: "第一定律,从状态 A 出发:吸收的热量(Q)加上对气体做的功(W),等于它内能的变化(ΔU)。膨胀时,W 为负:气体做功抬起重物。", facts: s => { const v = M.pistV(s.c); return [['Q', J(M.pistQ(v))], ['W', J(M.pistW(v))], ["ΔU = Q + W", J(M.pistDU(v))]]; } },
  pvPath: { text: "气体的状态,在压强–体积图上。压强恒定时,它沿一条水平线移动,膨胀时穿过越来越热的等温线。", facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))]] },
  work: { text: "路径下的面积:功的大小,PΔV。膨胀时,对气体做的功为负。", facts: s => [['W', J(M.pistW(M.pistV(s.c)))]] },
  isobaric: { text: "压强恒定。气体膨胀并升温:吸收的热量等于 U 的增加加上气体所做的功。", facts: () => [['W', J(PR.isobaric.W)], ['ΔU', J(PR.isobaric.dU)], ['Q', J(PR.isobaric.Q)]] },
  isothermal: { text: "温度恒定,沿等温线 PV = 常数。U 不变,所以吸收的热量等于气体所做的功。", facts: () => [['W', J(PR.isothermal.W)], ['ΔU', "0 J"], ['Q', J(PR.isothermal.Q)]] },
  adiabatic: { text: "没有热量流入或流出。气体消耗自己的内能做功,所以变冷:路径落到等温线以下。", facts: () => [['W', J(PR.adiabatic.W)], ['ΔU', J(PR.adiabatic.dU)], ['Q', "0 J"]] },
  isochoric: { text: "体积恒定:竖直的路径,没有面积,不做功。每一焦耳热量都进入或离开 U。", facts: () => [['W', "0 J"], ["ΔU = Q", J(PR.isochoric.dU)]] },
  pvNow: { text: "正在进行的过程,以及它的路径下的面积:功的大小。它从 A 出发,然后沿同一路径返回,即逆过程,此时每个量的符号都改变。", facts: s => { const p = M.PROC[M.pvStage(s.c)], u = M.pvU(s.c); return [['process', p.name], ["到目前为止的 W", J(M.pvWork(p, u))], ["W 总计", J(p.W)]]; } },
  water: { text: `${M.HEAT.m.toFixed(3)} kg 的水。它的比热容大,所以同样的热量使它升温最少。`, facts: s => [["Q 吸入", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'water'))} K`], ['c', `${M.C_SP.water} J/(kg·K)`]] },
  alum: { text: `${M.HEAT.m.toFixed(3)} kg 的铝。与水相同的热量使它升温是水的 ${f(M.C_SP.water / M.C_SP.aluminum, 2)} 倍。`, facts: s => [["Q 吸入", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'aluminum'))} K`], ['c', `${M.C_SP.aluminum} J/(kg·K)`]] },
  hot: { text: `一个保持在 ${M.ROD.TH} °C 的热源:它提供热量而不降温。`, facts: () => [['T', `${M.ROD.TH} °C`]] },
  cold: { text: `一个保持在 ${M.ROD.TC} °C 的冷源:它吸收热量而不升温。`, facts: () => [['T', `${M.ROD.TC} °C`]] },
  rod: { text: "热沿棒传导,从一个原子传到下一个原子,从热端传到冷端。在稳态下,每个横截面每秒通过的能量相同。", facts: () => [["Q/Δt = kAΔT/L", `${f(M.ROD_RATE)} W`], ["k(铜)", `${M.ROD.k} W/(m·K)`], ["换成玻璃", `${f(M.ROD_GLASS, 4)} W`]] },
  gradient: { text: "棒上的温度沿直线从热端降到冷端。下降得越陡(ΔT 越大,L 越短),热流动得越快。", facts: () => [['ΔT/L', `${f((M.ROD.TH - M.ROD.TC) / M.ROD.L, 0)} K/m`]] },
  expand: { text: `${M.ENT.n} 个原子。隔板一旦撤去,就没有什么能阻止它们穿过;它们扩散到整个容器,并保持扩散的状态。`, facts: s => [["在左半边", `${M.entLeft(s.c)}`], ["在右半边", `${M.ENT.n - M.entLeft(s.c)}`]] },
  partition: { text: "抬起隔板既不对气体做功,也不增加热量。扩散自己发生:这是不可逆过程。", facts: () => [] },
  sbar: { text: "气体的熵在扩散时增大,并保持在最大值,即平衡态。容器是孤立的,所以熵永远不会回落。", facts: s => [['spread', `${(100 * M.entSpread(s.c)).toFixed(0)}%`], ["全部回到左边的概率", `${sci(M.ALL_LEFT, 0)}`]] },
};
