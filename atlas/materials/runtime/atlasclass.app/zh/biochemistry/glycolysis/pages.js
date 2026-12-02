// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const A = M.ATP;
const lnQ = Math.log(A.adp * A.pi / A.atp);
const keqATP = M.keq(A.dG0);
const ald = M.STEPS[3];

export const PAGES = [
  {
    kicker: "第 4 章", title: "糖酵解", sub: "葡萄糖裂解,生成 ATP,消耗 NAD⁺",
    body: `
      <p class="lede">糖酵解在地球上几乎每个细胞的细胞质基质中,分十步把一个葡萄糖裂解成两个丙酮酸。它不需要氧,并净产生 2 个 ATP。</p>
      <p>图中跟踪了葡萄糖的六个碳(黑色)沿途径前行。在前五步,即<b>准备阶段</b>,细胞<i>消耗</i> 2 个 ATP,把磷酸基团(红色)加到糖上,然后把它切成两个三碳的一半。在后五步,即<b>收获阶段</b>,每一半都被氧化并产生 2 个 ATP,所以一共 4 个,外加一个 NADH。</p>
      <div class="eq">${tex(String.raw`\text{glucose} + 2\,\mathrm{NAD^+} + 2\,\mathrm{ADP} + 2\,\mathrm{P_i} \rightarrow 2\,\text{pyruvate} + 2\,\mathrm{NADH} + 2\,\mathrm{H^+} + 2\,\mathrm{ATP} + 2\,\mathrm{H_2O}`)}</div>
      <p>本章先讲让代谢得以运转的自由能核算,再走完整条途径,找出决定其方向和速度的三个步骤,看看没有氧时 NADH 的去向,最后讲反方向进行的途径:<b>糖异生</b>。</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'carbons', look: { gng: 0 }, scene: 'path',
    fig: "葡萄糖,沿 10 个步骤下行",
  },
  {
    kicker: '4.1', title: "自由能与 ATP", sub: "ΔG = ΔG°′ + RT ln Q",
    body: `
      <p class="lede">反应只有在自由能变化为负时才能正向进行。在细胞里,这个变化取决于浓度,而不仅仅取决于表中的标准值。</p>
      <div class="eq">${tex(String.raw`\Delta G = \Delta G'^\circ + RT \ln Q, \qquad \Delta G'^\circ = -RT\ln K'_{eq}`)}</div>
      <p>Δ<i>G</i>′° 是生化标准条件(各物质 1 M,pH 7)下的变化。<i>Q</i> 是实际存在的产物与反应物之比。平衡时 Δ<i>G</i> = 0。</p>
      <p><b>ATP</b> 在反应之间传递自由能。除去它末端的(γ)磷酸基团会释放大量能量:Δ<i>G</i>′° = ${A.dG0} kJ/mol(37 °C 时 <i>K</i>′<sub>eq</sub> ≈ ${sci(keqATP)})。其产物因共振以及负电荷拥挤程度减轻而更稳定。</p>
      <p><b>例题。</b>在人的红细胞中,[ATP] = ${A.atp * 1e3} mM,[ADP] = ${A.adp * 1e3} mM,[P<sub>i</sub>] = ${A.pi * 1e3} mM。37 °C 时,<i>RT</i> = ${f2(M.RT)} kJ/mol:</p>
      <div class="eq">${tex(String.raw`\Delta G = ${A.dG0} + ${f2(M.RT)}\ln\frac{(${A.adp * 1e3}\times10^{-3})(${A.pi * 1e3}\times10^{-3})}{${A.atp * 1e3}\times10^{-3}} = ${A.dG0} + (${f1(M.RT * lnQ)}) = ${f1(M.dGcell)}\ \text{kJ/mol}`)}</div>
      <p>细胞使 ATP 与 ADP 保持在远离平衡的状态,所以它的水解释放的能量远多于表中的值。这就是细胞所花费的自由能。</p>
      <p><b>偶联。</b>不利的反应与有利的反应共享一个中间产物时,就能正向进行,因为两者的 Δ<i>G</i> 相加。葡萄糖 + P<sub>i</sub> → 6-磷酸葡萄糖(+13.8 kJ/mol)不能进行;葡萄糖 + ATP → 6-磷酸葡萄糖 + ADP 则能进行(${M.STEPS[0][3]} kJ/mol),这就是糖酵解的第一步。</p>`,
    cam: { target: [ST.atp - 0.6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'gamma', look: {}, scene: 'atp',
    fig: "ATP,失去又重新获得它的 γ 磷酸基团",
  },
  {
    kicker: '4.2', title: "十个步骤", sub: "投入 2 个 ATP,收回 4 个",
    body: `
      <p class="lede">每一步都由各自的酶催化。其中的逻辑是:先把葡萄糖困住,把它平分成两半,再把磷酸基团转移到 ADP 上。</p>
      <table class="data">
        <tr><th>步骤</th><th>酶</th><th>发生了什么</th></tr>
        <tr><td>1</td><td>己糖激酶</td><td>ATP 使葡萄糖磷酸化,把它困在细胞内</td></tr>
        <tr><td>2</td><td>磷酸己糖异构酶</td><td>6-磷酸葡萄糖变成 6-磷酸果糖</td></tr>
        <tr><td>3</td><td>磷酸果糖激酶-1</td><td>消耗第二个 ATP:1,6-二磷酸果糖(关键步骤)</td></tr>
        <tr><td>4</td><td>醛缩酶</td><td>六碳糖被切成两个丙糖</td></tr>
        <tr><td>5</td><td>磷酸丙糖异构酶</td><td>DHAP 变成 3-磷酸甘油醛,于是两半都能继续前进</td></tr>
        <tr><td>6</td><td>3-磷酸甘油醛脱氢酶</td><td>氧化:NAD<sup>+</sup> 变成 NADH,并加上 P<sub>i</sub></td></tr>
        <tr><td>7</td><td>磷酸甘油酸激酶</td><td>1,3-BPG 把一个磷酸基团交给 ADP:生成 ATP</td></tr>
        <tr><td>8</td><td>磷酸甘油酸变位酶</td><td>磷酸基团从 C-3 移到 C-2</td></tr>
        <tr><td>9</td><td>烯醇化酶</td><td>脱去水:生成磷酸烯醇式丙酮酸(PEP)</td></tr>
        <tr><td>10</td><td>丙酮酸激酶</td><td>PEP 把它的磷酸基团交给 ADP:生成 ATP</td></tr>
      </table>
      <p>每个葡萄糖的步骤 6 到 10 会发生两次。步骤 7 和 10 是<b>底物水平磷酸化</b>:磷酸基团直接从高能底物转移给 ADP。总账:步骤 1 和 3 消耗 −2 ATP,步骤 7 生成 +2,步骤 10 生成 +2,净得 <b>2 个 ATP</b>,外加步骤 6 生成的 <b>2 个 NADH</b>。</p>
      <p>丙酮酸仍保有葡萄糖的大部分能量。有氧时,它继续进入柠檬酸循环(第 5 章);无氧时,它被还原(见 4.5 页)。</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'energy', look: { gng: 0 }, scene: 'path',
    fig: "总账:−2,+4",
  },
  {
    kicker: '4.3', title: "哪些步骤起决定作用", sub: "远离平衡,与接近平衡",
    body: `
      <p class="lede">细胞中真正重要的是 Δ<i>G</i>,而不是 Δ<i>G</i>′°。在红细胞中测得,糖酵解有 7 个步骤接近平衡,3 个步骤远离平衡。</p>
      <table class="data">
        <tr><th>步骤</th><th>Δ<i>G</i>′°(kJ/mol)</th><th>红细胞中的 Δ<i>G</i></th></tr>
        ${M.STEPS.map(s => `<tr><td>${s[0]}</td><td>${sgn(s[3])}</td><td>${sgn(s[4])}</td></tr>`).join('')}
      </table>
      <p><b>接近平衡</b>(Δ<i>G</i> 接近 0):这些步骤朝浓度推动的方向进行。醛缩酶是最突出的例子:Δ<i>G</i>′° = +${ald[3]} kJ/mol,从表上看强烈不利,但在细胞中是 ${sgn(ald[4])} kJ/mol,因为它的产物始终保持在极低的浓度(一个底物生成两个产物,使 <i>Q</i> 很小)。</p>
      <p><b>远离平衡</b>:步骤 1(己糖激酶)、3(磷酸果糖激酶-1)和 10(丙酮酸激酶)。它们实际上是不可逆的,决定了途径的方向,也是途径受<b>调控</b>的地方:改变接近平衡的酶的活性,几乎不会改变通量,但这三步控制着通量。</p>
      <p>整条途径上,表中的 Δ<i>G</i>′° 值(步骤 6–10 计两次)之和为 ${f1(M.sumDG0)} kJ/mol,Δ<i>G</i> 之和为 ${f1(M.sumDG)} kJ/mol。糖酵解自始至终都是下坡的。</p>`,
    cam: { target: [ST.profile, -1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'irrev', look: {}, scene: 'profile',
    fig: "各步的 ΔG,在红细胞中",
  },
  {
    kicker: '4.4', title: "调控糖酵解", sub: "磷酸果糖激酶-1 读取细胞的能量状况",
    body: `
      <p class="lede">细胞需要 ATP 时让糖酵解快速运行,ATP 充足时则让它缓慢运行。主要的控制点是磷酸果糖激酶-1(PFK-1),即专属于糖酵解的第一个关键步骤。</p>
      <ul>
        <li><b>ATP</b> 既是 PFK-1 的底物,也是别构抑制剂:浓度高时它结合在调节位点上,使酶对 6-磷酸果糖的 <i>K</i><sub>0.5</sub> 升高。图中(假设的数值),<i>K</i><sub>0.5</sub> 在 ${M.PFK.lowATP} 和 ${M.PFK.highATP} mM 之间摆动。</li>
        <li><b>AMP</b> 和 <b>ADP</b> 随 ATP 被消耗而升高,解除抑制。因为腺苷酸激酶使 2 ADP ⇌ ATP + AMP 保持接近平衡,ATP 的小幅下降会使 AMP 相对大幅上升:这是一个灵敏的信号。</li>
        <li><b>柠檬酸</b>表明柠檬酸循环已经充满,它抑制 PFK-1。</li>
        <li><b>2,6-二磷酸果糖</b>在血糖高时(由胰岛素发出信号)生成,在肝脏中是强效激活剂。</li>
      </ul>
      <p>当 6-磷酸果糖为 ${M.PFK.highATP / 2} mM 时,ATP 低时酶以其最大速率的 ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.lowATP) * 100)}% 运行,ATP 高时则为 ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.highATP) * 100)}%。</p>
      <p>另外两个不可逆步骤也受调控:己糖激酶受其自身产物 6-磷酸葡萄糖的抑制;丙酮酸激酶受 ATP 和丙氨酸的抑制,并被 1,6-二磷酸果糖激活(来自前一步的<b>前馈</b>激活)。</p>`,
    cam: { target: [ST.pfk, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pfkNow', look: {}, scene: 'pfk',
    fig: "ATP 使 PFK-1 减慢",
  },
  {
    kicker: '4.5', title: "发酵", sub: "无氧时再生 NAD⁺",
    body: `
      <p class="lede">步骤 6 需要 NAD<sup>+</sup>,而细胞里只有一点点。没有氧来重新氧化 NADH,糖酵解几秒钟内就会停止,除非细胞找到另一种方法把电子交出去。</p>
      <p>办法是把电子交给丙酮酸。在<b>乳酸发酵</b>中(冲刺时的肌肉、红细胞、许多细菌),乳酸脱氢酶把丙酮酸还原成乳酸:</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \mathrm{NADH} + \mathrm{H^+} \rightarrow \text{lactate} + \mathrm{NAD^+}, \qquad \Delta G'^\circ = ${M.LDH.dG0}\ \text{kJ/mol}`)}</div>
      <p>图中就是这个循环:NAD<sup>+</sup>(白色)在 GAPDH 处接收电子,变成 NADH(蓝色);NADH 在 LDH 处把电子交给丙酮酸,又变回 NAD<sup>+</sup>。没有净 NADH 生成,细胞保住了糖酵解每个葡萄糖产生的 <b>2 个 ATP</b>。</p>
      <p>在<b>酒精发酵</b>中(酵母),丙酮酸先脱羧生成乙醛,释放 CO<sub>2</sub>,乙醛再被 NADH 还原成乙醇。CO<sub>2</sub> 使面包发起来;乙醇则存在于啤酒和葡萄酒中。</p>
      <p>每个葡萄糖产生 2 个 ATP,产量很低。有氧时把葡萄糖完全氧化,约产生 30 到 32 个(第 6 章),所以发酵的细胞要多烧约 15 倍的葡萄糖,才能得到同样多的 ATP。肌肉产生的乳酸进入肝脏,肝脏把它变回葡萄糖:这就是<b>科里循环</b>。</p>`,
    cam: { target: [ST.ferm, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'carriers', look: {}, scene: 'ferm',
    fig: "NAD⁺ 与 NADH,循环往复",
  },
  {
    kicker: '4.6', title: "糖异生", sub: "绕过不可逆的步骤来合成葡萄糖",
    body: `
      <p class="lede">肝脏和肾脏用丙酮酸、乳酸、甘油和大多数氨基酸合成葡萄糖。它们把糖酵解 7 个可逆的步骤倒过来使用,再用新的酶绕过 3 个不能逆转的步骤。</p>
      <table class="data">
        <tr><th>旁路</th><th>酶</th><th>绕过的步骤</th></tr>
        ${M.BYPASS.map(([r, e, s]) => `<tr><td>${r}</td><td>${e}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>第一条旁路需要两步和两个区室:线粒体中的丙酮酸羧化酶用 ATP 加上 CO<sub>2</sub>,生成草酰乙酸;PEP 羧激酶消耗 GTP 再把它除去,生成 PEP。两次消耗能量,才使反方向变得有利。</p>
      <p><b>代价。</b>两个丙酮酸合成一个葡萄糖,需要 ${M.GNG.atp} 个 ATP、${M.GNG.gtp} 个 GTP 和 ${M.GNG.nadh} 个 NADH,而反方向的糖酵解则产生 2 个 ATP 和 2 个 NADH。多出来的四个磷酸酐键,就是让两个方向都下坡所付出的代价。</p>
      <p><b>相互调控。</b>如果两条途径同时运行,细胞只会在<b>无效循环</b>中白白烧掉 ATP。所以加快其中一条的信号会使另一条减慢:2,6-二磷酸果糖和 AMP 激活 PFK-1,并抑制 1,6-二磷酸果糖酶;乙酰 CoA 激活丙酮酸羧化酶,同时抑制丙酮酸的氧化。</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'bypass', look: { gng: 1 }, scene: 'path',
    fig: "三条旁路,逆行回到起点",
  },
];

export const PLATES = {
  adenosine: { text: "腺苷:碱基腺嘌呤与核糖相连。磷酸基团挂在核糖的 5′ 碳上。", facts: () => [] },
  phosphates: { text: "α 和 β 磷酸基团。在 ADP 中,β 磷酸基团是链的末端。", facts: () => [] },
  gamma: { text: "γ 磷酸基团:转移给另一个分子,或以无机磷酸(Pi)的形式释放。", facts: () => [["水解的 ΔG°′", `${A.dG0} kJ/mol`], ["红细胞中的 ΔG", `${f1(M.dGcell)} kJ/mol`]] },
  dgbars: { text: "同一个反应,两种自由能变化:各物质均为 1 M 时,以及细胞实际维持的浓度下。", facts: () => [["ATP、ADP、Pi", `${A.atp * 1e3}、${A.adp * 1e3}、${A.pi * 1e3} mM`]] },
  stations: { text: "从葡萄糖到丙酮酸的十种中间产物。葡萄糖之后的每一种都带有磷酸基团,使它留在细胞内。", facts: () => [] },
  carbons: { text: "葡萄糖的六个碳。经过醛缩酶和磷酸丙糖异构酶之后,两个相同的三碳分子一起继续前进。", facts: s => { const t = M.tally(s.c); return [["已完成的步骤", `${t.k} of ${M.MOVES.length}`]]; } },
  energy: { text: "每个葡萄糖的能量收支:消耗 2 个 ATP(红色),生成 4 个 ATP 和 2 个 NADH(蓝色)。", facts: s => { const t = M.tally(s.c); return [["净 ATP", sgn(t.atp) || '0'], ['NADH', `${t.nadh}`]]; } },
  bypass: { text: "糖异生绕开糖酵解不可逆步骤的三条迂回路线。", facts: () => M.BYPASS.map(([, e, s]) => [s, e]) },
  irrev: { text: "己糖激酶、磷酸果糖激酶-1 和丙酮酸激酶:在细胞中 ΔG 为很大的负值。它们决定方向,并受到调控。", facts: () => M.STEPS.filter(s => M.IRREV.includes(s[0])).map(s => [s[2], `${s[4]} kJ/mol`]) },
  rev: { text: "其他步骤:ΔG 接近零,所以同样的酶也可以反向用于糖异生。", facts: () => [] },
  lowATP: { text: "ATP 低时的 PFK-1:对 6-磷酸果糖亲和力高,所以糖酵解运行。", facts: () => [['K0.5', `${M.PFK.lowATP} mM`]] },
  highATP: { text: "ATP 高时的 PFK-1:调节位点上的 ATP 降低其亲和力,所以糖酵解减慢。", facts: () => [['K0.5', `${M.PFK.highATP} mM`]] },
  pfkNow: { text: "PFK-1 随细胞能荷升降的变化。", facts: s => [['K0.5', `${f1(M.pfkK(s.c))} mM`]] },
  loop: { text: "NAD⁺ 走的路径:在糖酵解中被还原,在发酵中被重新氧化。", facts: () => [] },
  gapdh: { text: "3-磷酸甘油醛脱氢酶,步骤 6:糖酵解中唯一的一次氧化。", facts: () => [['makes', "每个葡萄糖产生 2 个 NADH"]] },
  ldh: { text: "乳酸脱氢酶:丙酮酸接收 NADH 的电子,变成乳酸。", facts: () => [['ΔG°′', `${M.LDH.dG0} kJ/mol`]] },
  carriers: { text: "NAD⁺(白色)和 NADH(蓝色):同一种载体,把电子从 GAPDH 运到 LDH。", facts: () => [] },
};
