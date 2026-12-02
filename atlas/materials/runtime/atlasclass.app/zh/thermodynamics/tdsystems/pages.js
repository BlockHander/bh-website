// The chapter, page by page (engineering thermodynamics, chapter 1: systems and properties): text on the left, and
// for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "第1章", title: "系统与性质", sub: "热力学要记录什么",
    body: `
      <p class="lede">热力学是关于能量的科学:能量如何储存,如何以热和功的形式转移,以及为什么其中一些转移会自发发生,而另一些从不发生。它驱动着发电厂、喷气发动机、制冷机,以及每块计算机芯片的冷却。</p>
      <p>在气缸中,一定量的气体从下方被加热。它的分子加速,气体膨胀并顶起加重的活塞:热量从底部进入,功从顶部输出。把它冷却,两个箭头都会反向。</p>
      <p>热力学中的每个问题都以同样的方式开始:选定<b>系统</b>,即你要记账的那部分世界,并画出它的边界。然后问什么穿过了这个边界(热量、功、质量),以及系统在前后处于什么状态。本章建立这套记账方法:系统、性质与状态、压强、温度和过程。</p>`,
    cam: { target: [ST.kinds - 6.4, -0.8, 0], az: 12, el: 8, dist: 24 }, lit: 'heatIn', look: {}, scene: 'kinds',
    fig: "吸热,做功",
  },
  {
    kicker: '1.1', title: "系统与控制体", sub: "闭口、开口与孤立",
    body: `
      <p class="lede"><b>系统</b>是我们选来研究的任何一定量的物质或一块空间区域。它之外的一切是<b>环境</b>,二者之间的面是<b>边界</b>。边界可以是真实的,也可以是想象的,可以固定,也可以移动。</p>
      <ul><li><b>闭口系统</b>(控制质量):质量固定。没有质量穿过边界,但能量可以以热或功的形式穿过。活塞下的气体就是一个;活塞上升时,它的边界随之移动。</li>
      <li><b>开口系统</b>(<b>控制体</b>):一块空间区域,通常围绕某个装置,质量在其中流过。它的边界是<b>控制面</b>。喷管、涡轮机、压缩机、泵和换热器都这样分析。</li>
      <li><b>孤立系统</b>:质量和能量都不穿过边界。密封且完全绝热的烧瓶接近这种情形。整个宇宙就是一个。</li></ul>
      <p>选择系统是一个决定,而不是关于装置的事实。同一台汽车发动机既可以当作控制体来研究(空气和燃料进入,废气排出),也可以在一个冲程中当作困在一个气缸里的闭口气体。选哪种,取决于哪种最便于计算穿过边界的量。</p>`,
    cam: { target: [ST.kinds, -0.2, 0], az: 0, el: 8, dist: 42 }, lit: 'surface', look: {}, scene: 'kinds',
    fig: "闭口、开口与孤立",
  },
  {
    kicker: '1.2', title: "性质、状态与平衡", sub: "强度量与广延量",
    body: `
      <p class="lede"><b>性质</b>是系统任何可测量的特征:压强 <i>P</i>、温度 <i>T</i>、体积 <i>V</i>、质量 <i>m</i>、能量 <i>E</i>。把系统切成两半,看看哪些性质改变。</p>
      <ul><li><b>强度</b>性质与大小无关:<i>T</i>、<i>P</i>、密度 ρ。每一半的值与整体相同。</li><li><b>广延</b>性质随大小而变:<i>m</i>、<i>V</i>、<i>E</i>。每一半只有一半。</li></ul>
      <p>广延性质除以质量,就是<b>比</b>性质,它是强度性质:比体积 <i>v</i> = <i>V</i>/<i>m</i> = 1/ρ,比能 <i>e</i> = <i>E</i>/<i>m</i>。小写字母表示每单位质量。</p>
      <p><b>例。</b>一个刚性箱中有 ${f(M.BLK.V, 3)} m³ 空气,压强 ${M.BLK.P} kPa,温度 ${M.BLK.T} K。这里空气可当作理想气体(第 2 章),<i>R</i> = ${M.AIR.R} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m &= \frac{PV}{RT} = \frac{(${M.BLK.P})(${f(M.BLK.V, 3)})}{(${M.AIR.R})(${M.BLK.T})} \\ &= ${f(M.BLK_M, 3)}\ \text{kg} \\ \rho &= \frac{m}{V} = ${f(M.BLK_RHO, 3)}\ \text{kg/m}^3 \\ v &= \frac{1}{\rho} = ${f(M.BLK_v, 3)}\ \text{m}^3\text{/kg}\end{aligned}`)}</div>
      <p>把隔板推入,再把两半拉开:每一半有 ${f(M.BLK_M / 2, 3)} kg,体积 ${f(M.BLK.V / 2, 3)} m³,仍然是 ${M.BLK.P} kPa、${M.BLK.T} K 和 ${f(M.BLK_RHO, 3)} kg/m³。</p>
      <p>系统的<b>状态</b>是它各性质取值的集合。当系统内部没有任何自发变化时,它处于<b>平衡</b>:没有不平衡的力(力学平衡),没有温差(热平衡),没有净反应或相变。性质只对平衡态有定义。<b>状态公设</b>说明确定一个状态需要几个性质:对于<b>简单可压缩系统</b>(只有压缩功起作用的系统,涵盖大多数流体),两个独立的强度性质就能确定状态。其他所有性质都由它们得出。</p>`,
    cam: { target: [ST.split, -0.3, 0], az: 4, el: 10, dist: 22 }, lit: 'partition', look: {}, scene: 'split',
    fig: "半个系统",
  },
  {
    kicker: '1.3', title: "压强", sub: "绝对压强、表压与真空度",
    body: `
      <p class="lede"><b>压强</b>是流体每单位面积施加的法向力,<i>P</i> = <i>F</i>/<i>A</i>。它的 SI 单位是帕斯卡,1 Pa = 1 N/m²;工程中多用千帕和兆帕。标准大气压是 101.325 kPa = 1 atm。</p>
      <p>大多数压力表读出的是某个压强与周围大气压之差:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= P_\text{abs} - P_\text{atm} \\ P_\text{vac} &= P_\text{atm} - P_\text{abs}\end{aligned}`)}</div>
      <p>热力学关系式总是使用<b>绝对</b>压强。“220 kPa”的轮胎,绝对压强约为 320 kPa;绝对压强 ${M.VAC.abs} kPa 的蒸汽冷凝器,在外面空气为 ${M.PATM} kPa 时,真空度是 ${f(M.PATM - M.VAC.abs, 1)} kPa。</p>
      <p>在静止的流体中,压强随深度增大,因为每一层都要托住上方流体的重量:</p>
      <div class="eq">${tex(String.raw`\Delta P = \rho g h`)}</div>
      <p><b>压力计</b>就是这样工作的。U 形管的一端接到储罐,另一端通大气。液体停在这样的位置:储罐多出的压强由开口一侧更高的液柱来平衡。</p>
      <p><b>例。</b>水银(ρ = ${M.RHO_HG.toLocaleString('en-US')} kg/m³)在开口一侧高出 <i>h</i> = ${f(M.MANO.h, 2)} m,大气压为 ${M.PATM} kPa:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= \rho g h = (${M.RHO_HG})(${M.G})(${f(M.MANO.h, 2)}) \\ &= ${f(M.EX_GAUGE * 1000, 0)}\ \text{Pa} \approx ${f(M.EX_GAUGE, 1)}\ \text{kPa} \\ P_\text{abs} &= ${M.PATM} + ${f(M.EX_GAUGE, 1)} = ${f(M.EX_ABS, 1)}\ \text{kPa}\end{aligned}`)}</div>`,
    cam: { target: [ST.mano - 1.3, -0.2, 0], az: 4, el: 8, dist: 33 }, lit: 'mano', look: {}, scene: 'mano',
    fig: "储罐上的压力计",
  },
  {
    kicker: '1.4', title: "温度与热力学第零定律", sub: "温度计之间的共识",
    body: `
      <p class="lede">把热的物块靠在冷的物块上,热量流动,直到二者温度相等:它们达到<b>热平衡</b>。<b>热力学第零定律</b>说,如果两个物体各自与第三个物体处于热平衡,那么它们彼此也处于热平衡。</p>
      <p>这听起来显而易见,但正是它使温度计成为可能。温度计就是第三个物体:如果它在 A 和 B 中读数相同,那么 A 和 B 接触时不会交换热量。</p>
      <p>温标建立在可重复的状态上,例如水在 1 atm 下的凝固和沸腾。四种温标中有两种从<b>绝对零度</b>(可能的最低温度)开始;热力学方程用的就是这两种。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T(\text{K}) &= T(^\circ\text{C}) + 273.15 \\ T(\text{R}) &= T(^\circ\text{F}) + 459.67 \\ T(^\circ\text{F}) &= 1.8\,T(^\circ\text{C}) + 32 \\ T(\text{R}) &= 1.8\,T(\text{K})\end{aligned}`)}</div>
      <p>一开尔文和一摄氏度一样大,所以温度<i>差</i>在两者中相同:Δ<i>T</i>(K) = Δ<i>T</i>(°C)。同样,Δ<i>T</i>(R) = Δ<i>T</i>(°F) = 1.8 Δ<i>T</i>(K)。</p>
      <p><b>例。</b>室温 ${M.SCALE.ex} °C 是 ${f(M.toK(M.SCALE.ex), 2)} K、${f(M.toF(M.SCALE.ex), 0)} °F 和 ${f(M.toR(M.SCALE.ex), 2)} R。把“25 °C”翻倍成 50 °C,并没有使任何物理量翻倍:在绝对温标上,它从 ${f(M.toK(25), 2)} K 变成 ${f(M.toK(50), 2)} K,只增加了 ${f(100 * (M.toK(50) / M.toK(25) - 1), 1)}%。</p>`,
    cam: { target: [ST.scales + 0.8, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'levels', look: {}, scene: 'scales',
    fig: "一个温度,四种温标",
  },
  {
    kicker: '1.5', title: "过程与循环", sub: "状态之间的路径",
    body: `
      <p class="lede">从一个平衡态到另一个平衡态的任何变化都是一个<b>过程</b>,它经过的一系列状态就是它的<b>路径</b>。<b>循环</b>是使系统回到初始状态的一系列过程。</p>
      <p>只有路径上的每个状态都是平衡态,才能画出这条路径。慢到满足这一点的过程叫<b>准平衡</b>(或准静态)过程。实际过程更快,但许多都很接近:在汽车发动机中,活塞的移动与气体中的声速相比很慢,所以压强几乎保持均匀。</p>
      <p>保持某个性质不变的过程,名称带有前缀 <i>iso</i>:</p>
      <ul><li><b>等温</b>:<i>T</i> 恒定;</li><li><b>等压</b>:<i>P</i> 恒定;</li><li><b>等容</b>(等体积):<i>v</i> 恒定;</li><li><b>等熵</b>:熵恒定(第 6 章)。</li></ul>
      <p>图中在 <i>P</i>–<i>v</i> 图上运行一个由四个过程组成的循环。空气从 1 到 2 被压缩,从 2 到 3 定容加热,从 3 到 4 膨胀,再定容冷却回到 1,这是汽油机的理想化循环(第 7 章)。在状态 1,它的压强为 ${M.CYC.P1} kPa,比体积为 ${f(M.CYC.v1, 2)} m³/kg,所以 <i>T</i><sub>1</sub> = <i>Pv</i>/<i>R</i> = ${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K;在状态 3,压强 ${M.CYC.P3} kPa,比体积 ${f(M.CYC.v2, 2)} m³/kg,<i>T</i><sub>3</sub> = ${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K。</p>
      <p>每绕一圈,每个性质都回到起始值。热和功却不会:它们取决于所走的路径,所以它们不是性质。环路围成的面积就是循环输出的净功(第 3 章)。</p>`,
    cam: { target: [ST.path - 0.3, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'now', look: {}, scene: 'path',
    fig: "P–v 图上的一个循环",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  closed: { text: "一定质量的气体。热量可以穿过它的边界进出,活塞移动时功也可以穿过,但没有气体进出。", facts: s => [["气体体积", `${f(M.sysV(s.c), 2)} units`], ['now', M.sysRate(s.c) > 0 ? "受热,膨胀" : "冷却,收缩"]] },
  piston: { text: "活塞和重物是环境的一部分。活塞移动时,重物使气体上的压强保持不变。", facts: () => [["属于", "环境"]] },
  boundary: { text: "系统与环境之间的面。这里它是真实的(气缸壁和活塞面),并随活塞移动。", facts: () => [["穿过的质量", "没有:闭口系统"]] },
  heatIn: { text: "热量:由于温差而穿过边界的能量。燃烧器比气体热时输入,比气体冷时输出。", facts: s => [['direction', M.sysRate(s.c) > 0 ? "进入气体" : "离开气体"]] },
  workOut: { text: "功:以力作用一段距离的形式穿过的能量。膨胀的气体把活塞向上推,所以功离开系统。", facts: s => [['direction', M.sysRate(s.c) > 0 ? "气体所做" : "对气体所做"]] },
  open: { text: "喷管:流体流入,通道变窄时加速,然后流出。质量不断穿过控制面,并带着能量。", facts: () => [["分析为", "一个控制体"], ["质量穿过", 'yes']] },
  surface: { text: "控制面画在方便的任何地方,通常就在装置周围。它可以在流体进出的地方切过流体。", facts: () => [['boundary', "在空间中固定"]] },
  isolated: { text: "密封、绝热,壁是刚性的:没有质量、热量和功能够穿过。它的总能量不能改变。", facts: () => [['heat', '0'], ['work', '0'], ['mass', '0']] },
  halfA: { text: "半个系统。它的广延性质是整体的一半;强度性质不变。", facts: () => [['m', `${f(M.BLK_M / 2, 3)} kg`], ['V', `${f(M.BLK.V / 2, 3)} m³`], ['T', `${M.BLK.T} K`], ['P', `${M.BLK.P} kPa`]] },
  halfB: { text: "另一半:与第一半相同。比体积 v = V/m 在两半中相同,在整体中也相同。", facts: () => [['v', `${f(M.BLK_v, 3)} m³/kg`], ['ρ', `${f(M.BLK_RHO, 3)} kg/m³`]] },
  partition: { text: "隔板只是把系统分开;每一侧空气的状态不变。这就是检验强度性质的方法。", facts: s => [['split', M.blkSplit(s.c) > 0.5 ? 'yes' : 'no']] },
  tank: { text: "一个刚性储气罐,它的绝对压强起伏变化。内部各处压强相同,包括通向压力计的管口处。", facts: s => [["P(绝对)", `${f(M.manoP(s.c), 1)} kPa`]] },
  mano: { text: "一根装水银的 U 形管。储罐推一侧,大气推另一侧;液面高度差 h 度量压强差 ρgh。", facts: s => { const P = M.manoP(s.c); return [['h', `${f(M.manoH(P) * 100, 1)} cm 汞柱`], ['ρgh', `${f(P - M.PATM, 1)} kPa`]]; } },
  pbars: { text: "绝对压强从完全真空算起;表压从大气压算起。热力学方程需要绝对值。", facts: s => [['absolute', `${f(M.manoP(s.c), 1)} kPa`], ['atmospheric', `${M.PATM} kPa`], ['gage', `${f(M.manoP(s.c) - M.PATM, 1)} kPa`]] },
  th0: { text: "开尔文温标:绝对温标,绝对零度为 0 K,每格大小与摄氏相同。", facts: s => [['reading', `${f(M.toK(M.scaleC(s.c)), 2)} K`]] },
  th1: { text: "摄氏温标:冰点为 0 °C,汽点为 100 °C(在 1 atm 下)。", facts: s => [['reading', `${f(M.scaleC(s.c), 1)} °C`]] },
  th2: { text: "华氏温标:同样两个点分别是 32 °F 和 212 °F,相隔 180 格。", facts: s => [['reading', `${f(M.toF(M.scaleC(s.c)), 1)} °F`]] },
  th3: { text: "兰金温标:绝对温标,每格大小与华氏相同。与英制单位一起使用。", facts: s => [['reading', `${f(M.toR(M.scaleC(s.c)), 2)} R`]] },
  levels: { text: "水在 1 atm 下的冰点和汽点,在每种温标上的读数。同一高度上的每支温度计读的是同一个温度,只是单位各自不同。", facts: () => [["冰点", "273.15 K = 0 °C = 32 °F = 491.67 R"], ["汽点", "373.15 K = 100 °C = 212 °F = 671.67 R"]] },
  cycle: { text: "四个准平衡过程使空气回到状态 1。每一圈结束时,每个性质都回到最初的值。", facts: () => [['T₁', `${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K`], ['T₂', `${f(M.Tof(M.P2, M.CYC.v2), 0)} K`], ['T₃', `${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K`], ['T₄', `${f(M.Tof(M.P4, M.CYC.v1), 0)} K`]] },
  now: { text: "空气沿路径移动的状态。两个独立的性质(这里是 P 和 v)确定它;温度由 Pv = RT 得出。", facts: s => { const [v, P] = M.cycAt(s.c); return [['process', M.LEGS[M.cycLeg(s.c)].name], ['P', `${f(P, 0)} kPa`], ['v', `${f(v, 3)} m³/kg`], ['T', `${f(M.Tof(P, v), 0)} K`]]; } },
  net: { text: "循环围成的面积。沿顺时针方向绕一圈,气体膨胀时所做的功大于被压缩时所受的功:差值就是循环的净功。", facts: () => [['sense', "顺时针:输出净功"]] },
};
