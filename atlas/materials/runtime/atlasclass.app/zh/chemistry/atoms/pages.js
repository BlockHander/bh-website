// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n - 1)}\\times10^{${e}}`; };
const { MASS: A } = M;
const pctH = 100 - M.PCT_C;
const ion = (el, q) => `${el}<sup>${Math.abs(q) > 1 ? Math.abs(q) : ''}${q > 0 ? '+' : '−'}</sup>`;

export const PAGES = [
  {
    kicker: "第1章", title: "原子结构与性质", sub: "物质的量、电子层、光谱",
    body: `
      <p class="lede">原子太小,无法一个一个地数。化学通过称量来计数原子,并通过电子所在的位置来解释原子的行为。</p>
      <p>这张图是原子的<b>壳层模型</b>。原子核含有质子(红色)和中子。电子受原子核吸引,分布在核外的壳层中。图中每次增加一个质子和一个电子,从氢(<i>Z</i> = 1)一直到钙(<i>Z</i> = 20)。</p>
      <p>最外层的电子是<b>价电子</b>(红色)。原子失去、得到或共用的就是它们,所以它们决定了元素的性质。</p>
      <p>本章用物质的量来计数原子,从质谱中读出同位素,并计算化合物和混合物的组成。然后用库仑定律逐层构建原子,用光电子能谱检验各电子层,并解释元素周期性变化趋势和离子的电荷。</p>`,
    cam: { target: [ST.shell + 1.0, 0, 0], az: 16, el: 10, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "一次增加一个电子来构建原子",
  },
  {
    kicker: '1.1', title: "称量即计数原子", sub: "物质的量与摩尔质量",
    body: `
      <p class="lede">每个盘中放入相同数量的原子,左边是碳,右边是镁。镁盘的质量总是碳盘的 ${f(A.Mg / A.C)} 倍。</p>
      <p>原子的质量极小,所以用<b>原子质量单位</b>(amu)来度量:1 amu = ${sci(M.AMU_G, 5)} g。碳原子的平均质量为 ${A.C} amu,镁原子的平均质量为 ${A.Mg} amu。</p>
      <p>1 <b>摩尔</b>是 ${sci(M.NA, 4)} 个粒子,即<b>阿伏伽德罗常数</b> <i>N</i><sub>A</sub>。它的取值使 1 mol 原子以克为单位的质量,在数值上等于一个原子以 amu 为单位的质量。这个质量就是<b>摩尔质量</b>:碳为 ${A.C} g/mol,镁为 ${A.Mg} g/mol。</p>
      <div class="eq">${tex(String.raw`n = \frac{m}{M} \qquad N = n\,N_\text{A}`)}</div>
      <p>这里 <i>n</i> 是物质的量(单位 mol),<i>m</i> 是质量,<i>M</i> 是摩尔质量,<i>N</i> 是粒子数。${f(M.EX1.g)} g 镁中有多少个原子?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.EX1.g)}\ \text{g}}{${A.Mg}\ \text{g/mol}} = ${M.EX1.mol.toFixed(4)}\ \text{mol} \\ N &= ${M.EX1.mol.toFixed(4)} \times ${sciT(M.NA, 4)} = ${sciT(M.EX1.atoms)}\end{aligned}`)}</div>
      <p>化合物的摩尔质量是各原子摩尔质量之和:H<sub>2</sub>O 为 2(${A.H}) + ${f(A.O)} = ${f(M.molar({ H: 2, O: 1 }))} g/mol。</p>`,
    cam: { target: [ST.mole, -0.2, 0], az: 10, el: 14, dist: 25 }, lit: 'pileMg', look: {}, scene: 'mole',
    fig: "原子数相同,质量不同",
  },
  {
    kicker: '1.2', title: "同位素与平均质量", sub: "元素的质谱",
    body: `
      <p class="lede">同一种元素的原子质子数都相同,但中子数不一定相同。这些不同的版本叫<b>同位素</b>,它们的质量不同。</p>
      <p>元素的<b>质谱</b>中,每种同位素对应一个峰。峰的位置是该同位素的质量;峰的高度是该同位素的<b>相对丰度</b>,即原子中属于该同位素的百分比。镁有三种同位素:</p>
      <table class="data">
        <tr><th>同位素</th>${M.MG_ISO.map(i => `<td><sup>${i.A}</sup>Mg</td>`).join('')}</tr>
        <tr><th>质量(amu)</th>${M.MG_ISO.map(i => `<td>${i.m.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>丰度(%)</th>${M.MG_ISO.map(i => `<td>${i.pct.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>元素周期表上的<b>平均原子质量</b>是对所有原子取平均,所以每种同位素按其丰度计入:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${M.MG_ISO.map(i => `${i.m.toFixed(3)}(${(i.pct / 100).toFixed(4)})`).join(' \\ &+ ')} \\ &= ${M.MG_AVG.toFixed(2)}\ \text{amu}\end{aligned}`)}</div>
      <p>图中原子是一个一个地计数的。起初各峰和红色的平均值上下跳动;随着计数增多,它们逐渐稳定在真实的质谱和 ${M.MG_AVG.toFixed(2)} amu 上。</p>
      <p>没有哪一个镁原子的质量是 ${M.MG_AVG.toFixed(2)} amu:它是一个平均值。平均值最接近丰度最高的同位素。氯中 <sup>35</sup>Cl 占 ${M.CL_ISO[0].pct}%,<sup>37</sup>Cl 占 ${M.CL_ISO[1].pct}%,所以它的平均值 ${M.CL_AVG.toFixed(2)} amu 更接近 35,而不是 37。</p>`,
    cam: { target: [ST.ms, 0.1, 0], az: -6, el: 4, dist: 25 }, lit: 'avg', look: {}, scene: 'ms',
    fig: "镁的质谱",
  },
  {
    kicker: '1.3', title: "固定的组成", sub: "质量百分比与实验式",
    body: `
      <p class="lede">纯净的化合物在每个样品中组成都相同:相同的元素,质量比也相同。这就是<b>定比定律</b>。</p>
      <p>化合物中某元素的<b>质量百分数</b>,是 1 mol 该化合物中该元素的质量除以摩尔质量。以乙烯 C<sub>2</sub>H<sub>4</sub> 为例:</p>
      <div class="eq">${tex(String.raw`\%\,\text{C} = \frac{2(${A.C})}{${f(M.molar(M.ETHENE))}} \times 100 = ${M.PCT_C.toFixed(1)}\%`)}</div>
      <p><b>最简式</b>给出原子数的最简整数比。乙烯和环丙烷 C<sub>3</sub>H<sub>6</sub> 都可以拆成 CH<sub>2</sub> 单元,所以它们的最简式都是 CH<sub>2</sub>,质量百分数也相同,${M.PCT_C.toFixed(1)}% 是 C,${pctH.toFixed(1)}% 是 H。只凭质量数据,只能求出最简式,求不出分子式。</p>
      <p>从质量百分数反推化学式:取 100 g,这样每个百分数就是克数;换算成物质的量;再除以最小的那个。某化合物含 ${M.EX3.pct.C}% C、${M.EX3.pct.H}% H 和 ${M.EX3.pct.O}% O:</p>
      <table class="data">
        <tr><th></th><th>克数</th><th>物质的量</th><th>÷ 最小值</th></tr>
        ${Object.entries(M.EX3.pct).map(([el, p]) => `<tr><th>${el}</th><td>${p}</td><td>${p} / ${A[el]} = ${M.EX3.mol[el].toFixed(3)}</td><td>${(M.EX3.mol[el] / M.EX3.min).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>比值是 1 : 2 : 1,所以最简式是 CH<sub>2</sub>O。葡萄糖 C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> 就具有这种组成。</p>`,
    cam: { target: [ST.comp + 0.6, 0.3, 0], az: 8, el: 8, dist: 26 }, lit: 'massbar', look: {}, scene: 'comp',
    fig: "两种化合物,同一个实验式",
  },
  {
    kicker: '1.4', title: "混合物的组成会变化", sub: "混合物的组成",
    body: `
      <p class="lede"><b>混合物</b>是由两种或两种以上没有发生化学结合的物质组成的。与纯净的化合物不同,它的组成会随样品而变化。</p>
      <p>图中的样品是氯化钠和氯化钾的混合物。每种纯盐中氯的质量百分数都是固定的:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{NaCl:}\ \frac{${A.Cl}}{${f(M.NACL)}} &= ${M.CL_NACL.toFixed(2)}\%\ \text{Cl} \\ \text{KCl:}\ \frac{${A.Cl}}{${f(M.KCL)}} &= ${M.CL_KCL.toFixed(2)}\%\ \text{Cl}\end{aligned}`)}</div>
      <p>随着混合比例的变化,氯的百分数沿着这两个值之间的一条直线变化。设 <i>x</i> 为 NaCl 的质量分数:</p>
      <div class="eq">${tex(String.raw`\%\,\text{Cl} = ${M.CL_NACL.toFixed(2)}\,x + ${M.CL_KCL.toFixed(2)}\,(1 - x)`)}</div>
      <p>元素分析则反过来推算。已知某样品中 Cl 的质量百分数为 ${f(M.EX4.pctCl, 1)}%。那么</p>
      <div class="eq">${tex(String.raw`x = \frac{${f(M.EX4.pctCl, 1)} - ${M.CL_KCL.toFixed(2)}}{${M.CL_NACL.toFixed(2)} - ${M.CL_KCL.toFixed(2)}} = ${M.EX4.x.toFixed(3)}`)}</div>
      <p>所以该样品中 NaCl 的质量百分数为 ${f(100 * M.EX4.x, 1)}%。同样的推理也可用来求样品的纯度:如果杂质不含所测的元素,杂质就会使该元素的质量百分数低于纯化合物的值。</p>`,
    cam: { target: [ST.mix - 0.3, 0.2, 0], az: 0, el: 4, dist: 37 }, lit: 'clLine', look: {}, scene: 'mix',
    fig: "组成不断变化的混合物",
  },
  {
    kicker: '1.5', title: "电子层中的电子", sub: "库仑定律与电子排布",
    body: `
      <p class="lede">原子由一个小而致密、带正电的原子核和核外带负电的电子组成。原子序数 <i>Z</i> 是质子数,在中性原子中它也等于电子数。</p>
      <p>束缚电子的是它与原子核之间的静电吸引。<b>库仑定律</b>指出,两个电荷之间的力随电荷增大而增大,随它们之间距离的平方而减小:</p>
      <div class="eq">${tex(String.raw`F \propto \frac{q_1 q_2}{r^2}`)}</div>
      <p>所以,原子核中的质子越多,或电子离原子核越近,电子就被束缚得越紧,移走它所需的能量也越多。</p>
      <p>电子占据距离依次增大的<b>电子层</b>(<i>n</i> = 1, 2, 3, …),每个电子层又有<b>亚层</b>:s 亚层容纳 2 个电子,p 亚层容纳 6 个。电子先填充能量最低的亚层(<b>构造原理</b>),顺序为 1s、2s、2p、3s、3p、4s。右侧的轨道图把每个轨道画成一个方框,最多容纳两个自旋相反的电子。由此得到<b>电子排布式</b>:</p>
      <table class="data">
        ${[7, 11, 17, 20].map(z => `<tr><th>${M.SYM[z]}(<i>Z</i> = ${z})</th><td>${M.configText(z)}</td></tr>`).join('')}
      </table>
      <p>内层已填满的电子层是<b>内层电子</b>。它们位于原子核与价电子之间,对价电子起<b>屏蔽</b>作用:钠的那个 3s 电子感受到的 11 个质子的吸引被 10 个内层电子部分抵消,因此束缚得很松。</p>
      <p>离子的电子排布由它的电子数决定:Na<sup>+</sup> 有 10 个电子,为 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>;Cl<sup>−</sup> 有 18 个电子,与氩的排布相同。</p>`,
    cam: { target: [ST.shell + 1.1, 0, 0], az: 6, el: 6, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "电子层与亚层的填充",
  },
  {
    kicker: '1.6', title: "测量电子层", sub: "光电子能谱",
    body: `
      <p class="lede">光电子能谱(PES)可以直接检验电子层模型。高能光子把电子从原子中击出,并测量每个电子逸出所需的能量。</p>
      <p>这个能量就是电子的<b>结合能</b>。光子的能量已知,因此由电子离开时的动能可以得到结合能:结合能 = 光子能量 − 动能。</p>
      <p>同一亚层的电子结合能相同,所以每个亚层对应一个峰。峰的<b>位置</b>就是它的结合能,即该亚层被束缚的强弱。峰的<b>高度</b>与其中的电子数成正比。以硅为例:</p>
      <table class="data">
        <tr><th>亚层</th>${M.PES.Si.map(([l]) => `<td>${l}</td>`).join('')}</tr>
        <tr><th>结合能(MJ/mol)</th>${M.PES.Si.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>相对高度</th>${M.PES.Si.map(([, , k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>结合能向左增大;图中采用对数坐标,使 178 和 0.79 能画在同一条轴上。五个峰对应五个亚层,即 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>2</sup>;各峰高度之和为 ${M.SI_ELECTRONS},即硅的原子序数。</p>
      <p>能谱遵循库仑定律。1s 电子离原子核最近,且不受屏蔽,所以它的峰在最左边。质子更多的元素中,同一亚层的结合能更高:1s 在钠中为 ${M.PES.Na[0][1]} MJ/mol,在镁中为 ${M.PES.Mg[0][1]} MJ/mol。</p>`,
    cam: { target: [ST.pes - 1.3, 0.1, 0], az: -4, el: 5, dist: 33 }, lit: 'spectrum', look: {}, scene: 'pes',
    fig: "硅的光电子能谱",
  },
  {
    kicker: '1.7', title: "周期性趋势", sub: "原子大小、电离能与电负性",
    body: `      <p class="lede">在同一周期中,从左到右原子越来越小,对电子的束缚越来越紧。在同一族中,自上而下原子越来越大,对电子的束缚越来越松。库仑定律和电子层模型可以解释这两点。</p>
      <p><b>在同一周期中</b>,每种元素多一个质子,但新增的电子进入同一电子层。内层不变,所以屏蔽作用几乎不变,价电子被拉得更紧。<b>在同一族中自上而下</b>,每种元素多一个电子层:价电子离核更远,且被更多内层电子屏蔽。</p>
      <table class="data">
        <tr><th>第 3 周期</th>${M.ROWS[1].map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>半径 (pm)</th>${M.ROWS[1].map(s => `<td>${M.RADIUS[s]}</td>`).join('')}</tr>
        <tr><th><i>IE</i><sub>1</sub> (kJ/mol)</th>${M.ROWS[1].map(s => `<td>${M.IE1[M.zOf(s)]}</td>`).join('')}</tr>
      </table>
      <p><b>原子半径</b>在同一周期中减小,在同一族中自上而下增大。<b>第一电离能</b>是从气态原子中移去一个电子所需的能量,变化趋势正好相反:碱金属最低,稀有气体最高。第 2 周期中硼和氧处(第 3 周期中铝和硫处)有两个小的下降,来自亚层结构;总体规律仍是库仑作用所致。</p>
      <p><b>电负性</b>是原子对其共用键中电子的吸引力,变化与电离能一致:在同一周期中增大,在同一族中自上而下减小,所以氟是电负性最大的元素。<b>电子亲和能</b>是原子得到一个电子时的能量变化,在同一周期中也趋向于变得更有利(放热更多)。</p>
      <p>离子的大小与其原子不同:阳离子因失去外层电子而比原子小,阴离子则比原子大,因为多出的电子受到其余电子的排斥。</p>`,
    cam: { target: [ST.trend, -0.5, 0], az: 0, el: 3, dist: 38 }, lit: 'radii', look: {}, scene: 'trend',
    fig: "原子半径与第一电离能",
  },
  {
    kicker: '1.8', title: "价电子形成离子", sub: "离子化合物的电荷与化学式",
    body: `
      <p class="lede">钠有一个价电子,氯有七个。它们反应时,钠失去电子,氯得到电子,两种离子相互吸引。</p>
      <p>对主族元素来说,价电子数由族数决定,其离子的典型电荷又由价电子数决定。金属失去价电子;非金属则获得足够的电子,把价电子层填满。无论哪种情况,离子都具有稀有气体的电子排布。</p>
      <table class="data">
        <tr><th>族</th><td>1</td><td>2</td><td>13</td><td>15</td><td>16</td><td>17</td></tr>
        <tr><th>价电子数</th><td>1</td><td>2</td><td>3</td><td>5</td><td>6</td><td>7</td></tr>
        <tr><th>离子</th><td>${ion("Na", 1)}</td><td>${ion("Mg", 2)}</td><td>${ion("Al", 3)}</td><td>${ion('N', -3)}</td><td>${ion('O', -2)}</td><td>${ion("Cl", -1)}</td></tr>
      </table>
      <p>钠只到 +1 为止,因为它的下一个电子是内层电子。它的第一电离能为 ${M.IE_NA[0]} kJ/mol,而第二电离能为 ${M.IE_NA[1]} kJ/mol:那个电子在第二层,离原子核更近,而且不再受已离去的 3s 电子的屏蔽。</p>
      <p>离子之间的吸引同样是库仑作用,而离子化合物整体不带电,所以它的化学式要使电荷平衡:NaCl、MgCl<sub>2</sub>、Na<sub>2</sub>O、Al<sub>2</sub>O<sub>3</sub>。同一族的元素形成电荷相同的离子,因此化合物的形式也相同:Na<sub>2</sub>O 与 K<sub>2</sub>O,MgCl<sub>2</sub> 与 CaCl<sub>2</sub>。</p>
      <p>在固体中,带相反电荷的离子在<b>晶格</b>中相互包围:氯化钠中每个 Na<sup>+</sup> 有六个 Cl<sup>−</sup> 相邻,每个 Cl<sup>−</sup> 也有六个 Na<sup>+</sup> 相邻。</p>`,
    cam: { target: [ST.ionic - 0.6, 0, 0], az: 4, el: 8, dist: 31 }, lit: 'transfer', look: {}, scene: 'ionic',
    fig: "一个电子转移;两个离子相互吸引",
  },
];

const F = (x, n = 2) => f(x, n);
const shellFacts = (s, pick) => { const z = M.shellZ(s.c), sh = M.shells(z), nv = sh.findLastIndex(k => k > 0); return pick(z, sh, nv); };
export const PLATES = {
  scales: { text: "两台秤。每个秤盘下沉的幅度与其上那堆物质的质量成正比,所以镁的秤盘总是下沉得约为另一个的两倍。", facts: s => { const n = M.moleN(s.c); return [["每一堆", `${F(n, 3)} mol`], ['carbon', `${F(n * A.C)} g`], ['magnesium', `${F(n * A.Mg)} g`]]; } },
  pileC: { text: `碳原子,平均质量每个 ${A.C} amu。1 mol 碳的质量为 ${A.C} g。每个球代表 ${M.MOLE.per} mol。`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['atoms', n ? sci(n * M.NA) : '0'], ['mass', `${F(n * A.C)} g`]]; } },
  pileMg: { text: `镁原子,平均质量每个 ${A.Mg} amu,即每摩尔 ${A.Mg} g。原子数与碳那一堆相同,质量是它的 ${f(A.Mg / A.C)} 倍。`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['mass', `${F(n * A.Mg)} g`], ["质量比 Mg : C", f(A.Mg / A.C)]]; } },
  peaks: { text: "镁的每种同位素对应一个峰。随着计数的原子增多,峰的高度趋于稳定在各同位素的丰度上。", facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return M.MG_ISO.map((i, k) => [`${i.A}Mg(${i.m.toFixed(3)} amu)`, t ? `已计数 ${n[k]} / ${t}` : '—']); } },
  avg: { text: `红线是目前已计数原子的平均质量;细蓝线是平均原子质量 ${M.MG_AVG.toFixed(2)} amu。平均值按丰度加权,所以它靠近 ²⁴Mg。`, facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return [["已计数的离子", `${t}`], ["滚动平均值", t ? `${M.msAvg(n).toFixed(3)} amu` : '—'], ["平均原子质量", `${M.MG_AVG.toFixed(3)} amu`]]; } },
  ethene: { text: "乙烯,C₂H₄:两个碳原子以双键相连,每个碳上各有两个氢。它可以拆成两个 CH₂ 单元。", facts: () => [["摩尔质量", `${f(M.molar(M.ETHENE))} g/mol`], ["实验式", 'CH₂'], ["C 的质量分数 (%)", M.PCT_C.toFixed(1)]] },
  cyclo: { text: "环丙烷,C₃H₆:由三个碳组成的环,每个碳上各有两个氢。三个 CH₂ 单元:组成与乙烯相同,却是另一种分子。", facts: () => [["摩尔质量", `${f(M.molar(M.CYCLO))} g/mol`], ["实验式", 'CH₂'], ["C 的质量分数 (%)", M.PCT_C.toFixed(1)]] },
  massbar: { text: "某种 CH₂ 化合物的质量,按元素划分。每份乙烯样品和每份环丙烷样品都有这样的划分:这就是定比定律。", facts: () => [['C', `${M.PCT_C.toFixed(1)} %`], ['H', `${pctH.toFixed(1)} %`], ['CH₂', `${f(M.molar({ C: 1, H: 2 }))} g/mol`]] },
  sample: { text: "NaCl(红色 Na⁺)与 KCl(蓝色 K⁺)的化学式单元的混合物,每个单元都带有各自的 Cl⁻。数目在变动:混合物没有固定的组成。", facts: s => { const k = M.mixK(s.c); return [["NaCl 式单元数", `${k}`], ["KCl 式单元数", `${M.MIX.units - k}`], ["NaCl 的质量", `${F(100 * M.massFracNaCl(k), 1)} %`]]; } },
  clLine: { text: `Cl 的质量百分数与 NaCl 的质量百分数的关系:从纯 KCl(${M.CL_KCL.toFixed(2)} %)到纯 NaCl(${M.CL_NACL.toFixed(2)} %)的一条直线。红点表示该样品。`, facts: s => { const x = M.massFracNaCl(M.mixK(s.c)); return [["NaCl 的质量", `${F(100 * x, 1)} %`], ["Cl 的质量", `${F(M.pctCl(x))} %`]]; } },
  nucleus: { text: "质子(红色)和中子紧密堆积成原子核,直径约 10⁻¹⁵ m,远小于原子。质子的电荷是束缚电子的原因。", facts: s => { const z = M.shellZ(s.c); return [['element', M.SYM[z]], ['protons', `${z}`], ["中子数(最常见的同位素)", `${M.NEUTRONS[z]}`]]; } },
  core: { text: "内层电子填充内层电子层。它们位于原子核与价电子之间,屏蔽了核电荷对价电子的一部分吸引。", facts: s => shellFacts(s, (z, sh, nv) => [["内层电子", `${sh.slice(0, nv).reduce((a, b) => a + b, 0)}`], ["已填满的电子层", `${nv}`]]) },
  valence: { text: "价电子位于最外层的已占据电子层。它们离原子核最远,又受到内层电子的屏蔽,所以最容易失去,并参与成键。", facts: s => shellFacts(s, (z, sh, nv) => [['element', `${M.SYM[z]}(Z = ${z})`], ["价电子层", `n = ${nv + 1}`], ["价电子", `${sh[nv]}`]]) },
  orbitals: { text: "每个方框是一个轨道,容纳两个自旋相反的电子。各亚层按能量高低依次填充;在 p 亚层中,电子先各占一个方框,然后才配对。", facts: s => { const z = M.shellZ(s.c); return [['electrons', `${z}`], ['configuration', M.configText(z).replace(/<sup>(\d+)<\/sup>/g, (_, d) => d.replace(/\d/g, x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]))]]; } },
  siatom: { text: "一个硅原子:14 个电子分布在三个电子层中,1s² 2s² 2p⁶ 3s² 3p²。每个撞上它的光子都会打出一个电子。", facts: () => [['configuration', "1s² 2s² 2p⁶ 3s² 3p²"], ["价电子", '4']] },
  photo: { text: "已知能量的光子(红色)射入,电子(蓝色)射出。每个电子带走的能量等于光子能量减去其结合能,所以速度慢的电子被束缚得更紧。", facts: s => { const n = M.pesCounts(s.c); return [["检测到的电子", `${n.reduce((a, b) => a + b, 0)} of ${M.PES_SEQ.length}`]]; } },
  spectrum: { text: "光电子能谱:每个亚层一个峰。从左到右:1s、2s、2p、3s、3p。2p 峰是其他峰的三倍:六个电子对两个电子。", facts: s => { const n = M.pesCounts(s.c); return M.PES.Si.map(([l, e], i) => [`${l}、${e} MJ/mol`, F(n[i] / M.PES_RUN.atoms, 1)]); } },
  radii: { text: "按共价半径等比例画出的原子:第 2、3 周期横向排列,钾和钙在下方。每个周期内原子半径自左向右减小,每一族内自上而下增大。", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['radius', `${M.RADIUS[e]} pm`], ["价电子", `${M.valence(e)}`], ["价电子层", `n = ${M.ROW_OF(e)}`]]; } },
  ieplot: { text: "第一电离能随原子序数的变化。稀有气体处为峰值,碱金属处为谷值,每个周期内呈上升的锯齿形。", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['IE₁', `${M.IE1[M.zOf(e)]} kJ/mol`]]; } },
  na: { text: `钠,2、8、1。它失去唯一的 3s 电子(${M.IE_NA[0]} kJ/mol),变成 Na⁺,电子构型与氖相同,少了一个电子层,所以更小。`, facts: () => [["原子半径", `${M.RADIUS.Na} pm`], ["Na⁺ 半径", `${M.ION_R.Na} pm`]] },
  cl: { text: "氯,2、8、7。它得到一个电子填满第三层,变成 Cl⁻,电子构型与氩相同;多出的电子使它变大。", facts: () => [["原子半径", `${M.RADIUS.Cl} pm`], ["Cl⁻ 半径", `${M.ION_R.Cl} pm`]] },
  transfer: { text: "发生转移的电子:钠的 3s 电子,束缚得很松。它最终进入氯的第三层,使该层达到八个电子。", facts: s => { const t = M.ionicT(s.c); return [['stage', t < 2 ? "在钠上" : t < 4 ? 'crossing' : t < 5 ? "在氯上" : "相互吸引的离子"]]; } },
  lattice: { text: "固态氯化钠:Na⁺(红色)与 Cl⁻ 在三个方向上交替排列,每个离子有六个电荷相反的近邻。化学式 NaCl 表示比例 1 : 1。", facts: () => [['ratio', "Na⁺ : Cl⁻ = 1 : 1"], ["每个离子的近邻数", '6']] },
};
export const PRACTICE = {};   // the paid questions are in problems/atoms.mjs
