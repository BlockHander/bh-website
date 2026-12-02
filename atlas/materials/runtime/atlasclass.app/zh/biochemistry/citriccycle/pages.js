// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const Y = M.YIELD, P = M.PO;
const CYC = { target: [ST.cycle, 0, 0], az: 0, el: 4, dist: 36 };

export const PAGES = [
  {
    kicker: "第 5 章", title: "柠檬酸循环", sub: "进来两个碳,出去两个 CO₂",
    body: `
      <p class="lede">糖酵解把葡萄糖的大部分能量留在了丙酮酸里。线粒体基质中的柠檬酸循环完成余下的工作:它把含两个碳的乙酰基氧化成两个 CO<sub>2</sub>,并把电子装载到载体上。</p>
      <p>图中就是这个循环。一个乙酰基(红色的碳)与四碳的<b>草酰乙酸</b>结合,生成六碳的柠檬酸。八步之后,两个碳以 CO<sub>2</sub> 的形式离开,草酰乙酸又回来了,准备迎接下一个乙酰基。在这一过程中,循环生成 ${Y.nadh} 个 NADH、${Y.fadh2} 个 FADH<sub>2</sub> 和 ${Y.gtp} 个 GTP。</p>
      <p>它因汉斯·克雷布斯在 1937 年阐明而称为<b>克雷布斯循环</b>,又因柠檬酸有三个羧基而称为<b>三羧酸(TCA)循环</b>。</p>
      <p>本章从丙酮酸到乙酰 CoA,走过八个步骤,讲到循环的能量收支及其调控,最后讲脂肪:另一种为循环供料的燃料,每次进来两个碳。</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "循环转一圈",
  },
  {
    kicker: '5.1', title: "从丙酮酸到乙酰 CoA", sub: "丙酮酸脱氢酶复合体",
    body: `
      <p class="lede">丙酮酸进入线粒体后被氧化:它的羧基以 CO<sub>2</sub> 的形式离开,剩下的两个碳与辅酶 A 相连。</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \text{CoA-SH} + \mathrm{NAD^+} \rightarrow \text{acetyl-CoA} + \mathrm{CO_2} + \mathrm{NADH}, \quad \Delta G'^\circ = ${M.PDH.dG0}\ \text{kJ/mol}`)}</div>
      <p><b>丙酮酸脱氢酶复合体</b>由三种酶组成,每种有许多拷贝,装配成一个颗粒:E1 除去 CO<sub>2</sub>,E2 把乙酰基转移到 CoA 上,E3 把电子交给 NAD<sup>+</sup>。中间产物始终不离开复合体;E2 上一条长而柔韧的硫辛酰臂把它从一个活性位点摆到下一个。</p>
      <table class="data">
        <tr><th>辅因子</th><th>来源的维生素</th><th>使用者</th></tr>
        ${M.COFACTORS.map(([c, v, e]) => `<tr><td>${c}</td><td>${v || '—'}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>缺乏硫胺素(维生素 B<sub>1</sub>)会使这一步严重受损。由此引起的<b>脚气病</b>首先影响神经和心脏,因为大脑几乎完全依靠葡萄糖供能。</p>
      <p>这一步是不可逆的。动物无法把乙酰 CoA 变回丙酮酸,所以不能用脂肪酸合成葡萄糖,因为脂肪酸的碳全都以乙酰 CoA 的形式出现。</p>`,
    cam: { target: [ST.pdh + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'complex', look: { ctl: 0 }, scene: 'pdh',
    fig: "丙酮酸失去一个碳",
  },
  {
    kicker: '5.2', title: "八个步骤", sub: "缩合、重排、氧化、再生",
    body: `
      <p class="lede">循环的方案很简单:先构建一个六碳酸,通过两次氧化以 CO<sub>2</sub> 的形式去掉两个碳,再通过另外两次氧化,由剩下的四碳物质重新生成草酰乙酸。</p>
      <table class="data">
        <tr><th>步骤</th><th>酶</th><th>产物</th><th>放出</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${M.CYCLE[(k + 1) % M.CYCLE.length][0]}</td><td>${/acetyl/.test(s[4]) ? '' : s[4]}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>步骤 1</b>使乙酰 CoA 与草酰乙酸缩合;硫酯的水解使这一步强烈地有利于进行。</li>
        <li><b>步骤 2</b>把羟基移到一个可以被氧化的碳上。</li>
        <li><b>步骤 3 和 4</b>是<b>氧化脱羧</b>:每一步都释放 CO<sub>2</sub> 和 NADH。α-酮戊二酸脱氢酶的工作方式与丙酮酸脱氢酶复合体完全相同,用的辅因子也一样。</li>
        <li><b>步骤 5</b>利用琥珀酰 CoA 硫酯的能量生成 GTP(或 ATP),即底物水平磷酸化。</li>
        <li><b>步骤 6 到 8</b>把琥珀酸变回草酰乙酸:一次生成 FADH<sub>2</sub> 的氧化,一次水合,以及一次生成 NADH 的氧化。琥珀酸脱氢酶是循环中唯一结合在内膜上的酶;它同时也是呼吸链的复合体 II。</li>
      </ul>`,
    cam: CYC, lit: 'outputs', look: { ctl: 0 }, scene: 'cycle',
    fig: "走过八个步骤",
  },
  {
    kicker: '5.3', title: "转一圈的产出", sub: "以及碳的去向",
    body: `
      <p class="lede">循环本身几乎不产生 ATP。它的产物是电子,由 NADH 和 FADH<sub>2</sub> 运往呼吸链,在那里这些电子换来细胞所产生的大部分 ATP。</p>
      <div class="eq">${tex(String.raw`\text{acetyl-CoA} + 3\,\mathrm{NAD^+} + \mathrm{FAD} + \mathrm{GDP} + \mathrm{P_i} + 2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{CO_2} + \text{CoA} + 3\,\mathrm{NADH} + \mathrm{FADH_2} + \mathrm{GTP} + 3\,\mathrm{H^+}`)}</div>
      <p><b>例题。</b>在氧化磷酸化中,每个 NADH 约值 ${P.nadh} 个 ATP,每个 FADH<sub>2</sub> 约值 ${P.fadh2} 个(第 6 章)。转一圈相当于 ${Y.nadh} × ${P.nadh} + ${Y.fadh2} × ${P.fadh2} + ${Y.gtp} = ${M.atpPerAcetyl} 个 ATP。一个葡萄糖生成两个乙酰 CoA,所以每个葡萄糖经过循环相当于 ${2 * M.atpPerAcetyl} 个 ATP,而糖酵解只有 2 个。</p>
      <p><b>追踪碳的去向。</b>在步骤 3 和 4 中以 CO<sub>2</sub> 离开的两个碳,并不是刚进来的那两个。图中,乙酰基的碳(红色)在这一圈中保留下来;CO<sub>2</sub> 来自草酰乙酸的碳(黑色)。乙酰基的碳要到后面的几圈才会失去。经过许多圈后,乙酰 CoA 的每个碳都被氧化,但没有哪一圈是由乙酰 CoA 生成草酰乙酸的。</p>
      <p>因为循环会归还它的草酰乙酸,所以少量草酰乙酸就能处理任意量的乙酰 CoA:它是<b>催化性</b>的。为生物合成而被抽走的中间产物(α-酮戊二酸变成谷氨酸、草酰乙酸变成天冬氨酸、琥珀酰 CoA 变成血红素)必须得到补充,见 5.5 页。</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "乙酰基的碳在这一圈中保留下来",
  },
  {
    kicker: '5.4', title: "循环的能量收支", sub: "一步上坡,由下一步拉动",
    body: `
      <p class="lede">大多数步骤是下坡的,但最后一步,苹果酸变成草酰乙酸,在标准条件下是强烈上坡的。循环照样转个不停。</p>
      <table class="data">
        <tr><th>步骤</th><th>酶</th><th>Δ<i>G</i>′°(kJ/mol)</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${sgn(s[3])}</td></tr>`).join('')}
      </table>
      <p>步骤 8,苹果酸脱氢酶,Δ<i>G</i>′° = ${sgn(M.CYCLE[7][3])} kJ/mol。在细胞里它之所以能正向进行,是因为步骤 1 的柠檬酸合酶在草酰乙酸一生成就将其移走,而该步的 Δ<i>G</i>′° = ${sgn(M.CYCLE[0][3])} kJ/mol。线粒体中草酰乙酸的浓度始终低于微摩尔级,这使步骤 8 的 <i>RT</i> ln <i>Q</i> 是很大的负值。</p>
      <p>这就是一般规律:代谢途径中的各步不必都是有利的,只需要每一步在细胞中的实际 Δ<i>G</i> 为负,而这可以通过不断移走产物来实现。</p>
      <p>转一圈,各步的 Δ<i>G</i>′° 之和为 ${f1(M.sumDG0)} kJ/mol(顺乌头酸酶的两个分步合并算作步骤 2)。大的能量释放发生在三个实际上不可逆的步骤,而循环的调控正在这些步骤。</p>`,
    cam: { target: [ST.dg, 0.6, 0], az: 0, el: 4, dist: 36 }, lit: 'pair', look: { ctl: 0 }, scene: 'dg',
    fig: "各步的 ΔG°′",
  },
  {
    kicker: '5.5', title: "调控与补充", sub: "受调控的步骤与回补反应",
    body: `
      <p class="lede">循环的速度只能跟得上呼吸链接收其 NADH 的速度。它在不可逆的步骤上受到限制,在中间产物被取走时得到补充。</p>
      <ul>
        <li><b>丙酮酸脱氢酶</b>(进入循环的闸门)受其产物乙酰 CoA 和 NADH 以及 ATP 的抑制。它还会被 PDH 激酶磷酸化而关闭,而这些信号同样激活 PDH 激酶;PDH 磷酸酶在工作的肌肉中被 Ca<sup>2+</sup> 激活,使它重新开启。</li>
        <li><b>柠檬酸合酶</b>受 NADH、琥珀酰 CoA 和柠檬酸自身的抑制。</li>
        <li><b>异柠檬酸脱氢酶</b>被 ADP 和 Ca<sup>2+</sup> 激活,被 ATP 抑制。</li>
        <li><b>α-酮戊二酸脱氢酶</b>受其产物琥珀酰 CoA 和 NADH 的抑制,被 Ca<sup>2+</sup> 激活。</li>
      </ul>
      <p>其中的逻辑是:NADH/NAD<sup>+</sup> 或 ATP/ADP 的比值高,说明细胞能量充足,循环就减慢;Ca<sup>2+</sup> 是肌肉收缩的信号,它在 ATP 来得及下降之前就加快循环。</p>
      <p><b>回补反应</b>(“填满”)。最重要的回补反应是<b>丙酮酸羧化酶</b>催化的:丙酮酸 + CO<sub>2</sub> + ATP → 草酰乙酸。乙酰 CoA 激活这个酶,所以当乙酰基因缺少可结合的草酰乙酸而堆积时,细胞就会制造更多草酰乙酸。</p>`,
    cam: CYC, lit: 'control', look: { ctl: 1 }, scene: 'cycle',
    fig: "受调控的步骤",
  },
  {
    kicker: '5.6', title: "脂肪为循环供料", sub: "β 氧化,每次两个碳",
    body: `
      <p class="lede">脂肪酸是身体最丰富的燃料。在线粒体中,它们每次被切下两个碳成为乙酰 CoA,每一轮还会生成一个 FADH<sub>2</sub> 和一个 NADH。</p>
      <p>脂肪酸首先在细胞质基质中被<b>活化</b>成它的 CoA 硫酯,代价是两个磷酸酐键(ATP → AMP + PP<sub>i</sub>),再由肉碱穿梭系统运入基质。然后每一轮 <b>β 氧化</b>包括四步:一次氧化(生成 FADH<sub>2</sub>)、一次水合、第二次氧化(生成 NADH),以及由 CoA 进行的硫解,它切下乙酰 CoA,留下少两个碳的链。</p>
      <p><b>例题:棕榈酸</b>(${M.PALM.n} 个碳)。${M.rounds} 轮把它切成 ${M.rounds + 1} 个乙酰 CoA(最后一轮留下两个):</p>
      <table class="data">
        <tr><th></th><th>数量</th><th>每个的 ATP</th><th>ATP</th></tr>
        <tr><td>FADH<sub>2</sub></td><td>${M.rounds}</td><td>${P.fadh2}</td><td>${M.rounds * P.fadh2}</td></tr>
        <tr><td>NADH</td><td>${M.rounds}</td><td>${P.nadh}</td><td>${M.rounds * P.nadh}</td></tr>
        <tr><td>乙酰 CoA,经过循环</td><td>${M.rounds + 1}</td><td>${M.atpPerAcetyl}</td><td>${(M.rounds + 1) * M.atpPerAcetyl}</td></tr>
        <tr><td>活化</td><td></td><td></td><td>−${M.ACTIVATION}</td></tr>
        <tr><th>合计</th><td></td><td></td><th>${M.palmATP}</th></tr>
      </table>
      <p>棕榈酸(摩尔质量 256 g/mol)产生 ${M.palmATP} 个 ATP;葡萄糖(180 g/mol)约产生 32 个。按每克计算,脂肪产生的 ATP 约是糖的 ${f1((M.palmATP / 256) / (32 / 180))} 倍,而且储存时不带水。</p>`,
    cam: { target: [ST.beta, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'acetylcoa', look: { ctl: 0 }, scene: 'beta',
    fig: "棕榈酸,切成 8 段",
  },
];

export const PLATES = {
  pyruvate: { text: "来自糖酵解的丙酮酸。它的羧基碳以 CO₂ 的形式离开;另外两个碳成为乙酰基(红色)。", facts: () => [['carbons', '3']] },
  coa: { text: "辅酶 A:一个以硫醇结尾的长载体。乙酰基以高能硫酯的形式搭载在上面。", facts: () => [["来自维生素", "泛酸(B₅)"]] },
  complex: { text: "丙酮酸脱氢酶复合体:E1、E2 和 E3,带有五种辅因子,把中间产物从一个位点传到下一个位点。", facts: () => [['ΔG°′', `${M.PDH.dG0} kJ/mol`]] },
  nad: { text: "NAD⁺ 接收从丙酮酸上移走的两个电子,变成 NADH。", facts: () => [] },
  co2: { text: "葡萄糖分解过程中第一个被完全氧化的碳。", facts: () => [] },
  stations: { text: "八种中间产物。步骤 1 用掉的草酰乙酸,在步骤 8 中重新生成。", facts: () => M.CYCLE.map(s => [s[0], `${s[1]} C`]) },
  carbons: { text: "在环中前行的碳骨架。红色:本圈乙酰 CoA 的两个碳。黑色:草酰乙酸的四个碳,其中两个以 CO₂ 的形式离开。", facts: s => { const k = Math.min(Math.floor(M.cycAt(s.c)), 7); return [['now', M.CYCLE[k][0]], ["下一步", M.CYCLE[k][2]]]; } },
  outputs: { text: "每一圈:2 个 CO₂(步骤 3、4),3 个 NADH(步骤 3、4、8),1 个 FADH₂(步骤 6),1 个 GTP(步骤 5)。", facts: () => [['worth', `${M.atpPerAcetyl} ATP`]] },
  control: { text: "循环内远离平衡的三个步骤,每一步都受细胞能量状态的调控。", facts: () => M.CONTROL.map(k => [`step ${k + 1}`, M.CYCLE[k][2]]) },
  pair: { text: "柠檬酸合酶(步骤 1)和苹果酸脱氢酶(步骤 8)。前者的大幅下降拉动了上坡的后者。", facts: () => [["步骤 1", `${M.CYCLE[0][3]} kJ/mol`], ["步骤 8", `+${M.CYCLE[7][3]} kJ/mol`]] },
  steps: { text: "其余的步骤,及其标准自由能变化。", facts: () => [["全部八位之和", `${f1(M.sumDG0)} kJ/mol`]] },
  chain: { text: "棕榈酰 CoA,每一轮从 CoA 一端缩短两个碳。", facts: s => [["已完成的轮数", `${M.palmDone(s.c)} of ${M.rounds}`], ["剩余的碳数", `${Math.max(M.PALM.n - 2 * M.palmDone(s.c), 0)}`]] },
  acetylcoa: { text: "切下的乙酰 CoA,各自去走柠檬酸循环。", facts: () => [["来自棕榈酸", `${M.rounds + 1}`]] },
  carriers: { text: "每轮生成一个 FADH₂ 和一个 NADH,送往呼吸链。", facts: () => [["每个棕榈酸", `${M.rounds} each`], ["ATP 总数", `${M.palmATP}`]] },
};
