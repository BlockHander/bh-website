// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[0-9]/g, ch => '⁰¹²³⁴⁵⁶⁷⁸⁹'[ch]);   // plain-text exponent

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = (x, n = 1) => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const ts = (x, n = 1) => (x < 0 ? '-' : '+') + Math.abs(x).toFixed(n);
const C = M.CACO3, W = M.WATER;
const eHalf = h => `${h.ion} + ${h.n > 1 ? h.n : ''}e<sup>−</sup> → ${h.metal || h.key}`;

export const PAGES = [
  {
    kicker: "第 9 章", title: "热力学与电化学", sub: "反应朝哪个方向进行,以及它能做多少功",
    body: `
      <p class="lede">有些反应能自发进行,有些不能。由两个量决定:反应以热的形式放出的能量,以及反应使物质和能量分散的程度。</p>
      <p>在图中,锌把电子给了铜离子。Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu 能自发进行,所以可以把它一分为二:锌在一个烧杯中失去电子,铜离子在另一个烧杯中得到电子,而电子(红色)则被引导着经过导线。它们可以在那里做功:点亮灯泡,给手机供电。电压表读出的推动力为 ${f(M.E_ZNCU)} V。</p>
      <p>本章先度量这种分散,即<b>熵</b>;再把它与焓结合成<b>吉布斯自由能</b>,用来判断一个过程是否有利;然后把自由能与平衡常数联系起来,再联系到电池的电压,包括标准状态和非标准状态。最后讲相反的过程:通入电流,驱动本来不会自发进行的反应。</p>
    `,
    cam: { target: [ST.cell, 0.9, 0], az: 18, el: 10, dist: 31 }, lit: 'electrons', look: {}, scene: 'cell',
    fig: "锌–铜原电池",
  },
  {
    kicker: '9.1', title: "熵", sub: "物质和能量的分散",
    body: `
      <p class="lede"><b>熵</b> <i>S</i> 度量一个系统中物质和能量的分散程度:在总能量相同的情况下,其粒子及其能量有多少种排列方式,这些方式称为<b>微观状态</b>。</p>
      <p>让左下方的 ${M.NGAS} 个气体粒子扩散到两倍的体积中。每个粒子现在可以待的位置多了一倍,所以排列方式变为原来的 2<sup>${M.NGAS}</sup> = ${M.WAYS.toLocaleString('en-US')} 倍。在某一时刻发现全部 ${M.NGAS} 个粒子又回到左半边的概率是 1/${M.WAYS.toLocaleString('en-US')}。气体会扩散,是因为分散的排列方式远远多于聚集的排列方式。</p>
      <p>在下列情况下,熵增大</p>
      <table class="data">
        <tr><th>变化</th><th>原因</th></tr>
        <tr><td>固体 → 液体 → 气体</td><td>粒子获得更大的运动自由度:<i>S</i>(s) &lt; <i>S</i>(l) &lt; <i>S</i>(g)</td></tr>
        <tr><td>气体膨胀</td><td>有更大的体积可供扩散</td></tr>
        <tr><td>温度升高</td><td>粒子的动能分布范围更宽</td></tr>
        <tr><td>反应生成更多物质的量的气体</td><td>气体粒子是迄今最分散的</td></tr>
      </table>
      <p>所以 CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g) 的 Δ<i>S</i> &gt; 0(固体生成气体),而 N<sub>2</sub>(g) + 3H<sub>2</sub>(g) → 2NH<sub>3</sub>(g) 的 Δ<i>S</i> &lt; 0(4 mol 气体变为 2 mol)。</p>
    `,
    cam: { target: [ST.spread, -0.1, 0], az: 14, el: 10, dist: 27 }, lit: 'gasfull', look: {}, scene: 'spread',
    fig: "空间越大,微观状态越多",
  },
  {
    kicker: '9.2', title: "绝对熵与熵变", sub: "ΔS° = ΣS°(生成物) − ΣS°(反应物)",
    body: `
      <p class="lede">0 K 时的完美晶体只有一种排列方式,熵为零。高于 0 K 的每种物质都有正的<b>标准摩尔熵</b> <i>S</i>°,单位为 J/(mol·K)。</p>
      <p>红点表示水升温时的变化。<i>S</i>° 在每个相内稳步上升,在每次相变时跃升:熔化时增加 Δ<i>S</i><sub>fus</sub> = Δ<i>H</i><sub>fus</sub>/<i>T</i> = ${(W.Hfus / 1000).toFixed(2)} kJ ÷ ${W.tm.toFixed(0)} K = ${M.dSfus.toFixed(1)} J/(mol·K),沸腾时增加 ${M.dSvap.toFixed(1)} J/(mol·K)。沸腾使粒子分散的程度远大于熔化。</p>
      <p>与 Δ<i>H</i><sub>f</sub>° 不同,单质的 <i>S</i>° 不为零。有了这张表,反应的熵变等于生成物减去反应物,每项都乘以各自的系数:</p>
      <table class="data">
        <tr><th></th><th>N<sub>2</sub>(g)</th><th>H<sub>2</sub>(g)</th><th>NH<sub>3</sub>(g)</th></tr>
        <tr><th><i>S</i>° (J/mol·K)</th><td>${M.S0.N2}</td><td>${M.S0.H2}</td><td>${M.S0.NH3}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S^\circ &= 2(${M.S0.NH3}) \\ &\quad - [${M.S0.N2} + 3(${M.S0.H2})] \\ &= ${M.SP.toFixed(1)} - ${M.SR.toFixed(1)} \\ &= ${t(M.DS_NH3, 1)}\ \text{J/K}\end{aligned}`)}</div>
      <p>为负值,正如 9.1 所预测的:四摩尔气体变为两摩尔。</p>
    `,
    cam: { target: [ST.abs + 0.3, -0.45, 0], az: -6, el: 4, dist: 39 }, lit: 'scurve', look: {}, scene: 'abs',
    fig: "水的熵,0 至 600 K",
  },
  {
    kicker: '9.3', title: "吉布斯自由能", sub: "ΔG° = ΔH° − TΔS°",
    body: `
      <p class="lede">当 Δ<i>G</i>° &lt; 0 时,过程在热力学上是<b>自发的</b>(有利的)。<b>吉布斯自由能</b>变同时包含这两种驱动力:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = \Delta H^\circ - T\,\Delta S^\circ`)}</div>
      <p>放出热量(Δ<i>H</i>° &lt; 0)和混乱度增大(Δ<i>S</i>° &gt; 0)都会使 Δ<i>G</i>° 变为负值。温度决定熵项的贡献有多大:</p>
      <table class="data">
        <tr><th>Δ<i>H</i>°</th><th>Δ<i>S</i>°</th><th>自发条件</th></tr>
        <tr><td>−</td><td>+</td><td>任何 <i>T</i> 下</td></tr>
        <tr><td>+</td><td>−</td><td>任何 <i>T</i> 下都不自发</td></tr>
        <tr><td>−</td><td>−</td><td>低 <i>T</i> 下</td></tr>
        <tr><td>+</td><td>+</td><td>高 <i>T</i> 下</td></tr>
      </table>
      <p><b>例题。</b>石灰石的分解反应 CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g),Δ<i>H</i>° = ${sg(M.DH)} kJ,Δ<i>S</i>° = ${sg(M.DS)} J/K。先把 J 换算成 kJ。在 298 K 时:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${M.DH.toFixed(1)} - (298)(${(M.DS / 1000).toFixed(4)}) \\ &= ${ts(M.dG(298))}\ \text{kJ}\end{aligned}`)}</div><p>结果为正:在 298 K 下不自发。</p>
      <p>当温度高于 Δ<i>G</i>° = 0 时的温度 <i>T</i> = Δ<i>H</i>°/Δ<i>S</i>° = ${M.TX.toFixed(0)} K 时,反应变为自发,这里假设 Δ<i>H</i>° 和 Δ<i>S</i>° 随 <i>T</i> 变化不大。这就是石灰窑要高温运行的原因。Δ<i>G</i>° 也可以由表中数据求得:Δ<i>G</i>°<sub>rxn</sub> = ΣΔ<i>G</i><sub>f</sub>°(生成物) − ΣΔ<i>G</i><sub>f</sub>°(反应物)。</p>`,
    cam: { target: [ST.gibbs, 0, 0], az: -6, el: 3, dist: 29 }, lit: 'dgline', look: {}, scene: 'gibbs',
    fig: "ΔG° 随温度的变化",
  },
  {
    kicker: '9.4', title: "热力学控制与动力学控制", sub: "自发不等于快",
    body: `
      <p class="lede">Δ<i>G</i>° 只说明过程能否发生,不说明快慢。一个自发的过程如果以可测的速率都不发生,就是处于<b>动力学控制</b>之下:它的活化能太高。</p>
      <p>图中生成物低于反应物,所以 Δ<i>G</i>° &lt; 0。但红色的反应物只在势阱中来回摆动,始终越不过势垒顶端:在此温度下,几乎没有碰撞的能量达到 <i>E</i><sub>a</sub>。在催化路径(蓝色)上,势垒较低,反应得以进行。催化剂只改变速率;两条路径上的 Δ<i>G</i>° 和 <i>K</i> 相同。</p>
      <p><b>例子。</b>金刚石转变为石墨的 Δ<i>G</i>° = ${f(M.DIAMOND.dG, 1)} kJ/mol,但金刚石依然能长久保存。甲烷和氧气的混合物可稳定存在多年,尽管燃烧反应强烈自发,直到火花提供活化能。</p>
      <p>反过来则不成立:Δ<i>G</i>° &gt; 0 的过程,催化剂不能使它发生。它需要外界提供能量(9.7)。</p>`,
    cam: { target: [ST.kin, -0.95, 0], az: -6, el: 3, dist: 28 }, lit: 'uncat', look: {}, scene: 'kin',
    fig: "自发,但进行不了",
  },
  {
    kicker: '9.5', title: "自由能与平衡", sub: "ΔG° = −RT ln K",
    body: `
      <p class="lede">反应混合物的 <i>G</i> 不断下降,直到最低点:即平衡混合物。Δ<i>G</i>° 决定这个最低点的位置。</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -RT \ln K`)}</div>
      <table class="data">
        <tr><th>Δ<i>G</i>°</th><th><i>K</i></th><th>平衡时</th></tr>
        <tr><td>&lt; 0</td><td>&gt; 1</td><td>主要是生成物</td></tr>
        <tr><td>= 0</td><td>= 1</td><td>两者含量相当</td></tr>
        <tr><td>&gt; 0</td><td>&lt; 1</td><td>主要是反应物</td></tr>
      </table>
      <p>图中,当 A ⇌ B 的 Δ<i>G</i>° 连续变化时,最低点(黑色)在全为 A 与全为 B 之间滑动。在 298 K 时,<i>RT</i> = ${(M.RT / 1000).toFixed(2)} kJ/mol,所以 Δ<i>G</i>° 每变化 ${(M.RT * Math.LN10 / 1000).toFixed(1)} kJ/mol,<i>K</i> 就变化十倍。几 kJ 的 Δ<i>G</i>° 使 <i>K</i> 接近 1;几十 kJ 则使 <i>K</i> 远离 1。</p>
      <p><b>例题。</b>N<sub>2</sub>O<sub>4</sub>(g) ⇌ 2NO<sub>2</sub>(g),Δ<i>G</i>° = ${sg(M.N2O4.dG)} kJ/mol。<i>R</i> 以 J 为单位,所以 Δ<i>G</i>° 也必须用 J:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K &= e^{-\Delta G^\circ/RT} = e^{-${(M.N2O4.dG * 1000).toFixed(0)}/(8.314)(298)} \\ &= ${M.K_N2O4.toFixed(3)}\end{aligned}`)}</div>
      <p>Δ<i>G</i>° 决定 <i>K</i>;Δ<i>G</i>(不带度数符号)取决于混合物当前所处的状态。若 <i>Q</i> &lt; <i>K</i>,则 Δ<i>G</i> &lt; 0,正反应进行;平衡时,<i>Q</i> = <i>K</i>,Δ<i>G</i> = 0。</p>`,
    cam: { target: [ST.equil, -0.9, 0], az: -6, el: 3, dist: 35 }, lit: 'gcurve', look: {}, scene: 'equil',
    fig: "G 的最小值即为平衡",
  },
  {
    kicker: '9.6', title: "溶解的自由能", sub: "为什么有些盐能溶解,有些不能",
    body: `
      <p class="lede">溶解和其他过程一样:当 Δ<i>G</i>° &lt; 0 时是自发的,焓和熵都起作用。</p>
      <p><b>焓。</b>拆开晶格中的离子、推开水分子都需要能量。水分子聚集在每个离子周围(离子–偶极作用)则放出能量。两者大小相近,所以溶解的 Δ<i>H</i>° 可以很小,正负都有可能,难以预测。</p>
      <p><b>熵。</b>离子从有序的晶体进入整个溶液,熵增大。但每个离子都把一层水分子固定在周围,使熵减小,对小而电荷高的离子尤其明显。净的 Δ<i>S</i>° 正负也都有可能。</p>
      <p><b>例题。</b>NaCl(s) → Na<sup>+</sup>(aq) + Cl<sup>−</sup>(aq):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${ts(M.NACL.dH)} - (298)(${(M.NACL.dS / 1000).toFixed(4)}) \\ &= ${ts(M.NACL.dH)} - ${M.NACL_TDS.toFixed(1)} = ${ts(M.NACL_DG)}\ \text{kJ}\end{aligned}`)}</div>
      <p>食盐溶解略微吸热;熵的增加使它成为自发过程。图中的溶液是饱和的:离子离开晶格和返回晶格的速率相同。</p>`,
    cam: { target: [ST.diss, 0.0, 0], az: 18, el: 12, dist: 26 }, lit: 'hydrated', look: {}, scene: 'diss',
    fig: "盐溶于水",
  },
  {
    kicker: '9.7', title: "耦合反应", sub: "自发反应可以驱动非自发反应",
    body: `
      <p class="lede">Δ<i>G</i>° &gt; 0 的反应,可以通过共同的中间体,与 Δ<i>G</i>° 负值更大的反应耦合而发生。几个反应相加,它们的自由能也相加。</p>
      <p>可以从 Cu<sub>2</sub>S 中提取铜,但单靠加热不行:</p>
      <table class="data">
        <tr><th>反应</th><th>Δ<i>G</i>° (kJ)</th></tr>
        <tr><td>Cu<sub>2</sub>S(s) → 2Cu(s) + S(s)</td><td>${sg(M.COUPLE.up)}</td></tr>
        <tr><td>S(s) + O<sub>2</sub>(g) → SO<sub>2</sub>(g)</td><td>${sg(M.COUPLE.down)}</td></tr>
        <tr><th>Cu<sub>2</sub>S(s) + O<sub>2</sub>(g) → 2Cu(s) + SO<sub>2</sub>(g)</th><th>${sg(M.COUPLE_NET)}</th></tr>
      </table>
      <p>硫在第一步中生成、在第二步中消耗,是共同的中间体;两个反应相加时它被消去。总反应是自发的。由于 <i>K</i> = <i>e</i><sup>−Δ<i>G</i>°/<i>RT</i></sup>,Δ<i>G</i>° 相加,就是 <i>K</i> 相乘。</p>
      <p>活细胞也是这样耦合的:由谷氨酸合成谷氨酰胺(Δ<i>G</i>° ≈ ${sg(M.ATP.glu)} kJ/mol)与 ATP 水解(${sg(M.ATP.atp)})配对,总的结果为 ${sg(M.ATP.glu + M.ATP.atp)}。外部能源也可以驱动非自发过程:光合作用中的光,电解中的电流(9.11)。</p>`,
    cam: { target: [ST.couple, -1.2, 0], az: -6, el: 3, dist: 28 }, lit: 'downhill', look: {}, scene: 'couple',
    fig: "上坡反应由下坡反应提供能量",
  },
  {
    kicker: '9.8', title: "原电池与电解池", sub: "氧化还原反应分成两部分",
    body: `
      <p class="lede">在电化学电池中,氧化和还原发生在不同的电极上,电子通过导线在两极之间传递。</p>
      <p><b>氧化</b>(失去电子)发生在<b>阳极</b>;<b>还原</b>(得到电子)发生在<b>阴极</b>。在外电路的导线中,电子总是从阳极流向阴极。</p>
      <p>在这个<b>原电池</b>(伽伐尼电池)中,反应是自发的,所以能自行进行并做电功:</p>
      <table class="data">
        <tr><td>阳极(锌)</td><td>Zn(s) → Zn<sup>2+</sup>(aq) + 2e<sup>−</sup></td><td>电极质量减小</td></tr>
        <tr><td>阴极(铜)</td><td>Cu<sup>2+</sup>(aq) + 2e<sup>−</sup> → Cu(s)</td><td>铜析出;蓝色变浅</td></tr>
      </table>
      <p>没有<b>盐桥</b>,电荷就会累积(阳极烧杯中正离子过多,阴极烧杯中正离子过少),电流会立即停止。盐桥中的离子迁移以平衡电荷:阴离子(NO<sub>3</sub><sup>−</sup>)移向阳极,阳离子(K<sup>+</sup>)移向阴极。</p>
      <p>在<b>电解池</b>中,外部电源迫使非自发反应发生(9.11)。名称的含义不变,氧化仍发生在阳极,但电极的正负相反:在原电池中阳极是负极;在电解池中它与电源正极相连。</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 30 }, lit: 'anode', look: {}, scene: 'cell',
    fig: "这边氧化,那边还原",
  },
  {
    kicker: '9.9', title: "电池电动势与自由能", sub: "ΔG° = −nFE°",
    body: `
      <p class="lede">电池的标准电势,是阴极半反应吸引电子的强度减去阳极半反应吸引电子的强度:</p>
      <div class="eq">${tex(String.raw`E^\circ_\text{cell} = E^\circ_\text{cathode} - E^\circ_\text{anode}`)}</div>
      <p>两者都取自标准<b>还原</b>电势表。位置较高的被还原;位置较低的是阳极,其半反应逆向进行。半反应乘以系数时,电势不乘:电势是物质本身的性质,与物质的量无关。</p>
      <p><i>E</i>°<sub>cell</sub> 为正,表示反应自发,是原电池:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -nFE^\circ`)}</div>
      <p>其中 <i>n</i> 是转移电子的物质的量,<i>F</i> = ${M.F.toLocaleString('en-US')} C/mol e<sup>−</sup>,即 1 mol 电子所带的电荷量。</p>
      <p><b>例题。</b>Zn | Cu:<i>E</i>° = ${f(M.half('Cu').E)} − (${f(M.half('Zn').E)}) = ${f(M.E_ZNCU)} V,<i>n</i> = 2。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= -(2)(${M.F})(${f(M.E_ZNCU)}) \\ &= ${t(M.DG_ZNCU * 1000, 0)}\ \text{J} = ${t(M.DG_ZNCU, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>E</i>°</th><th>Δ<i>G</i>°</th><th><i>K</i></th><th>电池</th></tr>
        <tr><td>&gt; 0</td><td>&lt; 0</td><td>&gt; 1</td><td>原电池</td></tr>
        <tr><td>&lt; 0</td><td>&gt; 0</td><td>&lt; 1</td><td>需要外部电源:电解池</td></tr>
      </table>`,
    cam: { target: [ST.ladder + 0.2, -0.45, 0], az: -6, el: 3, dist: 30 }, lit: 'ecell', look: {}, scene: 'ladder',
    fig: "标准还原电势",
  },
  {
    kicker: '9.10', title: "非标准条件下的电池电势", sub: "电池逐渐耗尽",
    body: `
      <p class="lede"><i>E</i>° 是浓度为 1 M、压强为 1 atm 时的电势。偏离这些条件时,电池电势取决于反应商,由<b>能斯特方程</b>给出:</p>
      <div class="eq">${tex(String.raw`E = E^\circ - \frac{RT}{nF}\ln Q`)}</div>
      <p>对于 Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu,<i>Q</i> = [Zn<sup>2+</sup>]/[Cu<sup>2+</sup>]。用勒夏特列原理来推理:反应物更多(<i>Q</i> &lt; 1)时推动力更大,<i>E</i> &gt; <i>E</i>°;产物更多(<i>Q</i> &gt; 1)时,<i>E</i> &lt; <i>E</i>°。</p>
      <p><b>例题。</b>[Zn<sup>2+</sup>] = ${M.NEX.zn.toFixed(2)} M,[Cu<sup>2+</sup>] = ${M.NEX.cu.toFixed(1)} M,所以 <i>Q</i> = ${M.NEX.zn / M.NEX.cu}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= ${f(M.E_ZNCU)} - \frac{(8.314)(298)}{(2)(${M.F})}\ln ${M.NEX.zn / M.NEX.cu} \\ &= ${f(M.E_NEX, 3)}\ \text{V}\end{aligned}`)}</div>
      <p>电池工作时,Zn<sup>2+</sup> 不断积累,Cu<sup>2+</sup> 不断消耗,所以 <i>Q</i> 增大,<i>E</i> 下降。红点表示一个起始 [Zn<sup>2+</sup>] = ${M.NERNST.zn0} M 的电池的变化。当 <i>Q</i> 达到 <i>K</i> 时,<i>E</i> = 0,Δ<i>G</i> = 0:电池处于平衡,也就是电量耗尽的电池。</p>
      <p><b>浓差电池</b>两边的半反应相同,所以 <i>E</i>° = 0,但浓度不同时仍会产生电压。稀的一侧是阳极:那里发生氧化,使离子浓度升高,电池一直工作到两边浓度相等。</p>`,
    cam: { target: [ST.nernst - 0.4, -0.2, 0], az: -6, el: 3, dist: 29 }, lit: 'nline', look: {}, scene: 'nernst',
    fig: "Q 增大到 K 时,E 下降",
  },
  {
    kicker: '9.11', title: "电解与法拉第定律", sub: "用电流表和计时器数电子",
    body: `
      <p class="lede">在<b>电解</b>中,外部电源让电子以与反应相反的方向通过电池,从而驱动 Δ<i>G</i>° &gt; 0 的反应。它提供的电压至少要等于 <i>E</i>°<sub>cell</sub> 的大小,实际中还要更大。</p>
      <p>图中,电池把电子从左侧电极(阳极)抽出,铜在那里被氧化为 Cu<sup>2+</sup>;再把电子推入右侧电极(阴极),Cu<sup>2+</sup> 在那里被还原并析出。铜的精炼和物件的电镀都是这样进行的。</p>
      <p>电荷等于电流乘以时间,<i>q</i> = <i>It</i>,每摩尔电子带 <i>F</i> 库仑电荷。然后用半反应的系数把电子的物质的量换算成产物的物质的量。</p>
      <p><b>例题。</b>${M.CU.I.toFixed(2)} A 的电流通过 Cu<sup>2+</sup>(aq),持续 ${M.CU.min.toFixed(1)} min。以秒计的时间:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q &= (${M.CU.I.toFixed(2)})(${M.CU.min * 60}) = ${M.CU_Q}\ \text{C} \\ n_{e^-} &= ${M.CU_Q}/${M.F} = ${M.CU_MOLE.toFixed(4)}\ \text{mol} \\ n_\text{Cu} &= ${M.CU_MOLE.toFixed(4)}/2 = ${(M.CU_MOLE / 2).toFixed(4)}\ \text{mol} \\ m &= (${(M.CU_MOLE / 2).toFixed(4)})(${M.CU.M}) = ${M.CU_MASS.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p>每个 Cu<sup>2+</sup> 需要两个电子;每个 Ag<sup>+</sup> 需要一个。相同的电流沉积出的银的物质的量是铜的两倍。</p>`,
    cam: { target: [ST.electro, 0.9, 0], az: 10, el: 8, dist: 26 }, lit: 'ecath', look: {}, scene: 'electro',
    fig: "电解池",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  anode: { text: "锌阳极。锌原子各失去两个电子,以 Zn²⁺ 离子的形式离开,所以电极质量慢慢减少,[Zn²⁺] 升高。", facts: () => [['half-reaction', "Zn → Zn²⁺ + 2e⁻"], ["E°(按还原反应)", `${f(M.half('Zn').E)} V`], ['sign', "负极"]] },
  cathode: { text: "铜阴极。溶液中的 Cu²⁺ 离子各得到两个电子,沉积为金属铜:电极质量增加,蓝色溶液变浅。", facts: () => [['half-reaction', "Cu²⁺ + 2e⁻ → Cu"], ['E°', `${f(M.half('Cu').E)} V`], ['sign', "正极"]] },
  electrons: { text: "电子从释放它们的锌出发,经导线和电表流向吸收它们的铜。在溶液中,传递电荷的是离子,而不是电子。", facts: () => [['direction', "阳极 → 阴极"], ["每个 Zn 原子", "2 e⁻"]] },
  meter: { text: "电压表显示电池电势。溶液为 1 M、温度为 25 °C 时,读数就是标准电势。", facts: () => [['E°cell', `${f(M.E_ZNCU)} V`], ["ΔG° = −nFE°", `${f(M.DG_ZNCU, 0)} kJ`]] },
  bridge: { text: "一根装有 KNO₃ 溶液的管子(盐桥)。其中的离子使两个烧杯保持电中性:NO₃⁻ 移向正在生成 Zn²⁺ 的阳极;K⁺ 移向正在消耗 Cu²⁺ 的阴极。", facts: () => [["阴离子 →", 'anode'], ["阳离子 →", 'cathode']] },
  solid: { text: "在固体中,每个粒子都在晶格中的固定位置附近振动:排列方式少,熵低。", facts: () => [['entropy', 'lowest']] },
  liquid: { text: "液体的粒子与固体的粒子靠得一样近,但能互相滑过,所以排列方式多得多。", facts: () => [['entropy', "高于固态"]] },
  gashalf: { text: `${M.NGAS} 个气体粒子被一堵墙限制在盒子的一半里。`, facts: () => [['particles', `${M.NGAS}`], ['volume', 'V']] },
  gasfull: { text: `同样的 ${M.NGAS} 个粒子,体积变为两倍。每个粒子的活动空间都变为两倍,所以排列方式增加到 2${sup(M.NGAS)} 倍:熵更高。`, facts: () => [['volume', '2V'], ["微观状态数 ×", M.WAYS.toLocaleString('en-US')], ["全在左侧", `${M.WAYS.toLocaleString('en-US')} 分之 1`]] },
  scurve: { text: "水从 0 K 起的标准摩尔熵。它在每一相内上升,并在 273 K 和 373 K 处跳升。(冰的一段画成了直线;真实的曲线起始处更平缓。)", facts: s => { const T = M.absT(s.c); return [['T', `${T.toFixed(0)} K`], ['phase', M.phase(T)], ['S°', `${M.Sw(T).toFixed(1)} J/(mol·K)`]]; } },
  dsbars: { text: "N₂ + 3H₂ → 2NH₃ 两边的标准熵总和(已计入系数)。产物的熵更小:ΔS° 为负。", facts: () => [["ΣS° 反应物", `${M.SR.toFixed(1)} J/K`], ["ΣS° 生成物", `${M.SP.toFixed(1)} J/K`], ['ΔS°', `${f(M.DS_NH3, 1)} J/K`]] },
  dgline: { text: "石灰石分解的 ΔG° = ΔH° − TΔS°。吸热但由熵驱动:只有在交点温度以上才自发。", facts: s => { const T = M.gibbsT(s.c), g = M.dG(T); return [['T', `${T.toFixed(0)} K`], ['ΔG°', `${f(g, 1)} kJ`], ['favoured', g < 0 ? 'yes' : 'no'], ['crossover', `${M.TX.toFixed(0)} K`]]; } },
  cases: { text: "另外三种符号情形,标注为 (ΔH°, ΔS°)。(−, +) 在任何 T 下都自发;(+, −) 在任何 T 下都不自发;(−, −) 只在其交点温度以下自发。", facts: () => [["每条线的斜率", '−ΔS°'], ["T = 0 时的值", 'ΔH°']] },
  uncat: { text: "反应自身的路径。产物的自由能更低,但势垒很高:反应物在势阱中摆动,几乎越不过去。该反应受动力学控制。", facts: () => [['ΔG°', '< 0'], ['Eₐ', 'large'], ['rate', "慢得无法测量"]] },
  cat: { text: "加入催化剂后的路径:势垒更低,所以粒子经常能越过。起点和终点不变,所以 ΔG° 和 K 不变。", facts: () => [['ΔG°', 'unchanged'], ['Eₐ', 'lower'], ['rate', 'faster']] },
  gcurve: { text: "A 和 B 混合物的自由能,从全是 A(左)到全是 B(右)。混合使 G 降低,所以曲线在两端之间有一个最小值:即平衡混合物。", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ['K', M.Kof(g).toPrecision(3)], ["平衡时 B 的比例", M.xiEq(g).toFixed(3)]]; } },
  klink: { text: "298 K 时 ΔG° 对 log K 的关系:一条经过 K = 1、ΔG° = 0 的直线。ΔG° 为负时,K 大于 1。", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ["log K", f(Math.log10(M.Kof(g)), 2)]]; } },
  lattice: { text: "晶格中的 Na⁺ 和 Cl⁻,每个离子都被六个异种离子包围。把离子拉出晶格需要消耗能量。", facts: () => [['lattice', "断开需要吸热"]] },
  hydrated: { text: "一个离开晶格、被水分子外壳包围的离子:O 端朝向 Na⁺,H 端朝向 Cl⁻。形成水合外壳会释放能量,但使水变得有序。", facts: () => [["ΔH°溶解 (NaCl)", `${sg(M.NACL.dH)} kJ/mol`], ["298 K 时的 TΔS°", `${sg(M.NACL_TDS)} kJ/mol`], ['ΔG°soln', `${sg(M.NACL_DG)} kJ/mol`]] },
  water: { text: "水分子是极性分子:一个带部分负电的 O 和两个带部分正电的 H。", facts: () => [] },
  uphill: { text: "Cu₂S → 2Cu + S。自由能升高:单独进行不自发。", facts: () => [['ΔG°', `${sg(M.COUPLE.up)} kJ`]] },
  downhill: { text: "S + O₂ → SO₂。自由能陡降。它消耗第一步生成的硫,使两步联系在一起。", facts: () => [['ΔG°', `${sg(M.COUPLE.down)} kJ`]] },
  net: { text: "两步之和。中间产物 S 被消去;ΔG° 等于两个 ΔG° 之和。", facts: () => [["ΔG° 净值", `${sg(M.COUPLE_NET)} kJ`], ['favoured', 'yes']] },
  ladder: { text: "标准还原电势,半反应均写成还原反应。数值越高,左侧的氧化剂越强;数值越低,右侧的还原剂越强。2H⁺/H₂ 为零点。", facts: () => M.HALF.map(h => [eHalf(h).replace(/<[^>]+>/g, ''), `${f(h.E)} V`]).map(([a, b]) => [a.replace('e−', 'e⁻'), b]) },
  ecell: { text: "由两个“横档”构成的电池:较高的被还原(阴极),较低的被氧化(阳极)。E°cell 就是两者之间的高度差,对原电池来说总是正值。", facts: s => { const L = M.ladderAt(s.c), [a, c] = M.PAIRS[L.k]; return [["阳极 | 阴极", `${a} | ${c}`], ['E°cell', `${f(M.Ecell(a, c))} V`], ['n', `${M.nOf(a, c)}`], ['ΔG°', `${f(M.dGcell(a, c), 0)} kJ`]]; } },
  nline: { text: "锌–铜电池的能斯特方程,对 log Q 作图。Q = 1 时 E = E°;Q 每增大到十倍,E 下降 0.030 V,Q = K 时降为 0。", facts: s => { const x = M.nernstLogQ(s.c), k = M.nernstConc(x); return [["log Q", f(x, 1)], ['[Cu²⁺]', `${k.cu.toPrecision(2)} M`], ['E', `${f(M.E_nernst(x), 3)} V`]]; } },
  ebath: { text: "硫酸铜(II)溶液。Cu²⁺ 离子移向带负电的阴极;SO₄²⁻ 离子移向带正电的阳极。", facts: () => [['ions', "Cu²⁺、SO₄²⁻"]] },
  eanode: { text: "阳极,与 + 极相连。铜原子被氧化并溶解:电极变薄。", facts: () => [['half-reaction', "Cu → Cu²⁺ + 2e⁻"]] },
  ecath: { text: "阴极,与 − 极相连。Cu²⁺ 离子得到电子并沉积为铜:电极变厚。", facts: s => { const tm = M.plateMin(s.c), m = M.CU.I * tm * 60 / M.F / 2 * M.CU.M; return [['time', `${tm.toFixed(1)} min`], ['charge', `${(M.CU.I * tm * 60).toFixed(0)} C`], ["镀铜", `${m.toFixed(3)} g`]]; } },
  ewire: { text: "电池把电子从阳极抽出并送入阴极,方向与反应自身推动电子的方向相反。", facts: () => [['current', `${M.CU.I.toFixed(2)} A`], ['F', `${M.F} C/mol e⁻`]] },
  battery: { text: "外部电源。它提供的电压必须大于 E°cell 的大小,才能驱动不自发的反应。", facts: () => [['current', `${M.CU.I.toFixed(2)} A`]] },
};
