// The chapter, page by page (IB Chemistry Reactivity 1.3, energy from fuels): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const FU = M.FUELS, CH4 = FU.ch4, OCT = FU.oct, ETH = FU.eth, H2 = FU.h2, MEOH = FU.meoh;
const CO2 = "CO<sub>2</sub>", H2O = "H<sub>2</sub>O", O2 = "O<sub>2</sub>";
const ROW = k => `<tr><td>${FU[k].name}</td><td>${FU[k].f}</td><td>${f(FU[k].dHc, 0)}</td><td>${f(M.specE(k))}</td><td>${FU[k].rho ? f(M.densE(k)) : '–'}</td></tr>`;
const CO2KG = 1000 / CH4.M * M.M_CO2 / 1000;                               // kg CO₂ per kg methane
const OCT_L = 1000 * OCT.rho / OCT.M, OCT_CO2 = OCT_L * 8 * M.M_CO2 / 1000;   // mol per liter; kg CO₂ per liter

export const PAGES = [
  {
    kicker: "第11章", title: "燃料的能量", sub: "燃烧、储存与转化化学能",
    body: `
      <p class="lede">燃料是一种在反应(通常是与氧气反应)时释放有用能量的物质。世界上大部分能量仍然来自燃烧碳化合物。</p>
      <p>在图中，天然气的主要成分甲烷在燃烧。氧气充足时，每个碳原子都变成二氧化碳，每摩尔甲烷释放 ${f(-CH4.dHc, 0)} kJ。氧气太少时，有些碳停留在一氧化碳阶段，放出的能量更少。</p>
      <p>本章面向 IB Chemistry,讲述完全燃烧与不完全燃烧、化石燃料、如何用比能量和能量密度比较燃料、它们释放的二氧化碳、由光合作用制成的生物燃料，以及燃料电池，它把燃料的能量变成电而无需燃烧。</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'complete', look: {}, scene: 'burn',
    fig: "甲烷燃烧",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "完全燃烧与不完全燃烧", sub: "碳最终去了哪里",
    body: `
      <p class="lede">燃烧是燃料与氧气的放热反应。当碳化合物在充足的氧气中燃烧时，燃烧是<b>完全</b>的：产物是二氧化碳和水。</p>
      <div class="eq">${tex(String.raw`\text{CH}_4(g) + 2\,\text{O}_2(g) \rightarrow \text{CO}_2(g) + 2\,\text{H}_2\text{O}(l) \qquad \Delta H = ${t(CH4.dHc, 0)}\ \text{kJ mol}^{-1}`)}</div>
      <p>氧气供应有限时，燃烧是<b>不完全</b>的。氢仍然变成水，但有些碳以一氧化碳 CO 的形式留下，或以碳 C 本身的形式留下，表现为烟炱:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}2\,\text{CH}_4 + 3\,\text{O}_2 &\rightarrow 2\,\text{CO} + 4\,\text{H}_2\text{O} \\ \text{CH}_4 + \text{O}_2 &\rightarrow \text{C} + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>不完全燃烧每摩尔燃料释放的能量更少，因为碳没有被完全氧化。<b>例子。</b>CO 继续燃烧成 CO<sub>2</sub>,ΔH = ${f(M.DHC_CO, 0)} kJ mol<sup>−1</sup>,所以停在 CO 阶段就少放出这么多:</p>
      <div class="eq">${tex(String.raw`${f(-CH4.dHc, 0)} - ${f(-M.DHC_CO, 0)} = ${f(M.Q_CO, 0)}\ \text{kJ per mol CH}_4`)}</div>
      <p>这占能量的 ${f(100 * M.Q_CO / -CH4.dHc, 0)}%。停在烟炱阶段(C 燃烧的 ΔH = ${f(M.DHC_C, 0)} kJ mol<sup>−1</sup>)则只剩 ${f(M.Q_SOOT, 0)} kJ。</p>
      <p>产物也很重要。一氧化碳有毒：它与血红蛋白的结合比氧气更强，减少了血液的氧气供应。它无色无味。烟炱颗粒损害肺部并把表面熏黑。两者都表明火焰需要更多空气。</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'incomplete', look: {}, scene: 'burn',
    fig: "氧气充足与氧气不足",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "需要多少氧气", sub: "配平燃烧方程式",
    body: `
      <p class="lede">要配平燃烧方程式，先配平碳，再配平氢，最后配平氧，因为 O<sub>2</sub> 是单独出现的。O<sub>2</sub> 的系数可以是分数，也可以把整个方程式加倍。</p>
      <p><b>例子。</b>辛烷 C<sub>8</sub>H<sub>18</sub>,汽油的一个模型。八个碳给出 8CO<sub>2</sub>;十八个氢给出 9H<sub>2</sub>O。产物含有 16 + 9 = 25 个氧原子，所以需要 12½ O<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_8\text{H}_{18} + 12\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO}_2 + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 8\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO} + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 4\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{C} + 9\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>图遵循一个供氧有限的火焰的简单模型：氧先给氢，然后把碳变成 CO,最后才把 CO 变成 CO<sub>2</sub>。每摩尔辛烷的 O<sub>2</sub> 低于 ${M.OCT_CO} mol 时，有些碳以烟炱形式留下；在 ${M.OCT_CO} 和 ${M.OXY.hi} 之间,CO 和 CO<sub>2</sub> 分摊碳；到 ${M.OXY.hi} 时，燃烧是完全的。</p>
      <p>真实的火焰会同时产生这三种产物，但趋势是一样的：氧气越少,CO 和烟炱越多。这就是发动机和加热器被调节为用过量空气燃烧的原因。</p>`,
    cam: { target: [ST.oxy, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'oxy',
    fig: "产物与供氧量的关系",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "化石燃料", sub: "煤、原油和天然气",
    body: `
      <p class="lede">煤、原油和天然气是<b>化石燃料</b>:数百万年前被埋藏的生物遗骸，在没有空气的情况下经热和压力而变化。它们储存着光合作用很久以前从阳光中捕获的能量。</p>
      <ul><li><b>煤</b>由沼泽中的陆生植物形成。它主要是碳，还含有一些氢、氧、硫和氮。</li>
      <li><b>原油</b>由海洋浮游生物形成。它是烃的混合物，经分馏分离成汽油、煤油和柴油等燃料。</li>
      <li><b>天然气</b>的形成方式与石油相同，常与石油共存。它主要是甲烷。</li></ul>
      <p>它们是<b>不可再生</b>的：形成的速度远比我们使用的速度慢。它们的优点是比能量高、易于运输(石油、天然气)以及已有基础设施。它们的缺点是释放的 CO<sub>2</sub>,污染物(如煤中的硫产生的 SO<sub>2</sub>和不完全燃烧产生的 CO),以及开采造成的破坏。</p>
      <p>氢原子与碳原子之比从煤到石油再到天然气依次升高。这样更多的能量来自生成水而不是 CO<sub>2</sub>,这就是为什么每兆焦耳天然气释放的二氧化碳最少(见后面几页)。</p>`,
    cam: { target: [ST.fossil, -0.5, 0], az: 0, el: 6, dist: 27 }, lit: 'gas', look: {}, scene: 'fossil',
    fig: "三种化石燃料",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "比能量与能量密度", sub: "每千克与每升",
    body: `
      <p class="lede">有两个数可以比较燃料。<b>比能量</b>是单位质量释放的能量;<b>能量密度</b>是单位体积释放的能量。</p>
      <div class="eq">${tex(String.raw`\text{specific energy} = \frac{\text{energy released}}{\text{mass of fuel}} \qquad \text{energy density} = \frac{\text{energy released}}{\text{volume of fuel}}`)}</div>
      <p><b>例子。</b>辛烷：ΔH<sub>c</sub> = ${f(OCT.dHc, 0)} kJ mol<sup>−1</sup>,<i>M</i> = ${f(OCT.M, 2)} g mol<sup>−1</sup>,密度 ${OCT.rho} g cm<sup>−3</sup>。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{specific energy} &= \frac{${f(-OCT.dHc, 0)}\ \text{kJ}}{${f(OCT.M, 2)}\ \text{g}} = ${f(M.specE('oct'), 1)}\ \text{kJ g}^{-1} = ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \\ \text{energy density} &= ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \times ${OCT.rho}\ \text{kg L}^{-1} = ${f(M.densE('oct'), 1)}\ \text{MJ L}^{-1}\end{aligned}`)}</div>
      <table class="data"><tr><th>燃料</th><th></th><th>ΔH<sub>c</sub>(kJ mol<sup>−1</sup>)</th><th>MJ kg<sup>−1</sup></th><th>MJ L<sup>−1</sup></th></tr>${M.SCAT.map(ROW).join('')}</table>
      <p>氢的比能量远高于其他燃料，为 ${f(M.specE('h2'), 0)} MJ kg<sup>−1</sup>,但即使在 −253 °C 液化，它也非常轻(${H2.rho} g cm<sup>−3</sup>),能量密度只有 ${f(M.densE('h2'), 1)} MJ L<sup>−1</sup>,不到辛烷的三分之一。这里的甲烷按液化天然气计算；作为气体，两者每升的数值都会低几百倍。</p>
      <p>在质量代价高昂的地方，如飞机和火箭，比能量很重要；在空间有限的地方，如汽车油箱，能量密度很重要。乙醇和甲醇本身已含有氧，所以每克释放的能量比烃少。</p>`,
    cam: { target: [ST.energy, -0.7, 0], az: 0, el: 6, dist: 29 }, lit: 'scatMarker', look: {}, scene: 'energy',
    fig: "每千克对每升",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "二氧化碳与气候", sub: "每种燃料中的碳都有去处",
    body: `
      <p class="lede">完全燃烧的燃料中的每个碳原子都变成一个 CO<sub>2</sub> 分子。燃烧化石燃料，在几十年内把埋藏了数百万年的碳送回大气。</p>
      <p><b>例子。</b>燃烧 1.00 kg 甲烷:</p>
      <div class="eq">${tex(String.raw`n = \frac{1000}{${f(CH4.M, 2)}} = ${f(1000 / CH4.M, 1)}\ \text{mol} \qquad m_{\text{CO}_2} = ${f(1000 / CH4.M, 1)} \times ${f(M.M_CO2, 2)} = ${f(CO2KG * 1000, 0)}\ \text{g}`)}</div>
      <p>所以每千克甲烷产生 ${f(CO2KG, 2)} kg CO<sub>2</sub>:比它自己的质量还多，因为氧来自空气。一升辛烷(${f(OCT_L, 2)} mol)产生 ${f(OCT_CO2, 2)} kg。</p>
      <p>要公平地比较燃料，就要除以释放的能量。图中显示每兆焦耳的 CO<sub>2</sub> 克数：煤(按碳计)为 ${f(M.co2PerMJ('c'), 0)},石油(按辛烷计)为 ${f(M.co2PerMJ('oct'), 0)},天然气(甲烷)为 ${f(M.co2PerMJ('ch4'), 0)}。每个碳对应的氢越多，单位能量产生的 CO<sub>2</sub> 就越少。</p>
      <p>CO<sub>2</sub> 是一种温室气体：它吸收地球表面发射的红外辐射。它的浓度已从工业化之前的约 ${M.CO2_PRE} ppm 上升到 ${f(M.CO2_2023, 0)} ppm(2023 年),主要来自燃烧化石燃料，多出来的吸收正使气候变暖。天然气井和管道泄漏释放的甲烷，按每个分子计，是比 CO<sub>2</sub> 更强的温室气体。</p>`,
    cam: { target: [ST.fossil, -0.3, 0], az: 0, el: 6, dist: 26 }, lit: 'co2Bars', look: {}, scene: 'fossil',
    fig: "每兆焦耳产生的二氧化碳",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "生物燃料", sub: "来自今年阳光的燃料",
    body: `
      <p class="lede"><b>生物燃料</b>由生物质制成，如作物、木材或废物。它的能量通过光合作用来自阳光，是近期的，而不是数百万年前的。</p>
      <div class="eq">${tex(String.raw`6\,\text{CO}_2 + 6\,\text{H}_2\text{O} \xrightarrow{\text{light}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2`)}</div>
      <p>叶绿素吸收光；能量储存在葡萄糖中。然后酵母在无氧条件下把葡萄糖发酵成乙醇:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_6\text{H}_{12}\text{O}_6 &\rightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2 \\ \text{C}_2\text{H}_5\text{OH} + 3\,\text{O}_2 &\rightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>在图中追踪碳。六个 CO<sub>2</sub> 分子进入一个葡萄糖；发酵放回两个，燃烧两个乙醇分子放回四个。原则上这种燃料是<b>碳中和</b>的：它归还植物所取走的。</p>
      <p>实际上，种植、收获、施肥、发酵和蒸馏都要消耗能量，通常来自化石燃料，所以节省的要少一些。生物燃料作物还与粮食作物争夺土地和水。生物柴油和沼气(来自腐烂废物的甲烷)是另外的生物燃料。乙醇的比能量 ${f(M.specE('eth'))} MJ kg<sup>−1</sup> 低于汽油，所以常与汽油混合使用。</p>`,
    cam: { target: [ST.bio, -0.4, 0], az: 0, el: 6, dist: 31 }, lit: 'carbons', look: {}, scene: 'bio',
    fig: "碳从空气来，又回到空气",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "燃料电池", sub: "不用火焰，从燃料中获得电",
    body: `
      <p class="lede"><b>燃料电池</b>把燃料的化学能直接转化为电能。燃料和氧化剂被连续供应，并在不同的电极上反应，所以它们从不燃烧。</p>
      <p>在带有酸性电解质(质子交换膜)的氢燃料电池中，氢在<b>阳极</b>(负极)被氧化，氧在<b>阴极</b>(正极)被还原:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{H}_2 &\rightarrow 2\,\text{H}^+ + 2\,e^- \\ \text{cathode:}\quad \text{O}_2 + 4\,\text{H}^+ + 4\,e^- &\rightarrow 2\,\text{H}_2\text{O} \\ \text{overall:}\quad 2\,\text{H}_2 + \text{O}_2 &\rightarrow 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>电子经外电路流动，在灯中做功;H<sup>+</sup> 离子穿过膜。若电解质为碱性，则由 OH<sup>−</sup> 离子传递电荷:H<sub>2</sub> + 2OH<sup>−</sup> → 2H<sub>2</sub>O + 2e<sup>−</sup> 和 O<sub>2</sub> + 2H<sub>2</sub>O + 4e<sup>−</sup> → 4OH<sup>−</sup>。</p>
      <p>唯一的产物是水：每千克氢产生 ${f(M.H2O_PER_KG_H2, 2)} kg。燃料电池比在发动机中燃烧燃料更高效，后者把大部分能量变成了废热。但大多数氢仍然由天然气制得，而且它很难储存，从它的能量密度可以看出。</p>`,
    cam: { target: [ST.cell, 3.1, 0], az: 0, el: 6, dist: 22 }, lit: 'circuit', look: {}, scene: 'cell',
    fig: "氢燃料电池",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "甲醇燃料电池", sub: "一种液体燃料，每个分子 6 个电子",
    body: `
      <p class="lede">直接甲醇燃料电池使用液体燃料，比氢更容易储存和携带。甲醇在阳极与水反应:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{CH}_3\text{OH} + \text{H}_2\text{O} &\rightarrow \text{CO}_2 + 6\,\text{H}^+ + 6\,e^- \\ \text{cathode:}\quad \tfrac32\,\text{O}_2 + 6\,\text{H}^+ + 6\,e^- &\rightarrow 3\,\text{H}_2\text{O} \\ \text{overall:}\quad \text{CH}_3\text{OH} + \tfrac32\,\text{O}_2 &\rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>写阳极半反应式时，先配平碳，加水配平氧，加 H<sup>+</sup> 配平氢，然后加电子配平电荷。碳的氧化态从甲醇中的 −2 变为 CO<sub>2</sub> 中的 +4:每个分子 6 个电子，而每个 H<sub>2</sub> 是 2 个。</p>
      <p><b>例子。</b>1.00 mol 甲醇使 ${M.E_PER.meoh} mol 电子通过电路，电量为 ${M.E_PER.meoh} × ${M.F} = ${(M.E_PER.meoh * M.F / 1e5).toFixed(2)} × 10<sup>5</sup> C。</p>
      <p>与氢电池不同，甲醇电池会放出 CO<sub>2</sub>。它的总反应与燃烧甲醇相同，所以每摩尔最多释放 ${f(-MEOH.dHc, 0)} kJ,并且在电池中其中大部分以电能而不是热的形式释放。</p>`,
    cam: { target: [ST.cell, -3.7, 0], az: 0, el: 6, dist: 22 }, lit: 'meohCell', look: {}, scene: 'cell',
    fig: "一个甲醇燃料电池",
  },
];

const T0 = s => M.tOf(s, 'oxy'), x0 = s => M.oxyX(T0(s));
export const PLATES = {
  complete: { text: "一个甲烷分子和两个氧分子：它们的键断开，原子重新结合成二氧化碳和两个水分子。", facts: () => [['ΔH', `每 mol CH₄ ${f(CH4.dHc, 0)} kJ`], ["碳最终变成", 'CO₂']] },
  incomplete: { text: "两个甲烷分子和只有三个氧分子：碳停在一氧化碳阶段。", facts: () => [['released', `每 mol CH₄ ${f(M.Q_CO, 0)} kJ`], ["碳最终变成", 'CO']] },
  heatOut: { text: "放出的能量，按每燃烧一摩尔甲烷画出：不完全燃烧时更短。", facts: () => [['complete', `${f(-CH4.dHc, 0)} kJ`], ["变成 CO", `${f(M.Q_CO, 0)} kJ`], ["变成烟炱", `${f(M.Q_SOOT, 0)} kJ`]] },
  sootC: { text: "每摩尔辛烷作为烟炱残留的碳的摩尔数：在 4½ mol O₂ 时全部 8 个，从 8½ 起为零。", facts: s => [['now', f(M.soot(x0(s)), 2)]] },
  coC: { text: "一氧化碳的摩尔数：在供给 8½ mol O₂ 时达到峰值 8。", facts: s => [['now', f(M.co(x0(s)), 2)]] },
  co2C: { text: "二氧化碳的摩尔数：从 8½ mol O₂ 时开始上升，到 12½ 时达到 8,即完全燃烧。", facts: s => [['now', f(M.co2(x0(s)), 2)]] },
  oxMarker: { text: "每摩尔辛烷的供氧量，从 4½ 扫到 12½ 再回来。", facts: s => [['O₂', `${f(x0(s), 2)} mol`], ["C、CO、CO₂", `${f(M.soot(x0(s)), 1)}、${f(M.co(x0(s)), 1)}、${f(M.co2(x0(s)), 1)} mol`]] },
  coal: { text: "煤：由沼泽中被埋藏的植物形成；主要是碳。", facts: () => [["按……计算", "碳，ΔHc −394 kJ/mol"], ["比能量", `${f(M.specE('c'))} MJ/kg`]] },
  oil: { text: "原油：来自海洋浮游生物的烃的混合物，经分馏分离。", facts: () => [["按……计算", "辛烷,C₈H₁₈"], ["比能量", `${f(M.specE('oct'))} MJ/kg`]] },
  gas: { text: "天然气：主要是甲烷，常与石油共存。", facts: () => [["按……计算", "甲烷,CH₄"], ["比能量", `${f(M.specE('ch4'))} MJ/kg`]] },
  co2Bars: { text: "每兆焦耳热量释放的 CO₂ 克数：一摩尔燃料中的碳 × 44.01 g,除以它释放的能量。", facts: () => M.FOSSIL.map(F => [F.name, `${f(M.co2PerMJ(F.key), 1)} g/MJ`]) },
  fuelDots: { text: "五种燃料，按比能量(横向)和能量密度(纵向)定位，均为液态。", facts: () => M.SCAT.map(k => [FU[k].name, `${f(M.specE(k))} MJ/kg,${f(M.densE(k))} MJ/L`]) },
  densLine: { text: "一条经过原点和该燃料的直线：它的斜率是该燃料的密度，因为 MJ/L = MJ/kg × kg/L。", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['density', `${FU[k].rho} kg/L`]]; } },
  scatMarker: { text: "标记当前所在的燃料。", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['fuel', `${FU[k].name}, ${FU[k].f.replace(/<\/?sub>/g, '')}`], ['ΔHc', `${f(FU[k].dHc, 0)} kJ/mol`], ["比能量", `${f(M.specE(k))} MJ/kg`], ["能量密度", `${f(M.densE(k))} MJ/L(${FU[k].as})`]]; } },
  plant: { text: "光合作用：光能储存在由 CO₂ 和水制成的葡萄糖中。", facts: () => [['equation', "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"]] },
  fermenter: { text: "酵母的发酵，无氧：葡萄糖变成乙醇，把六个碳中的两个以 CO₂ 的形式放出。", facts: () => [['equation', "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂"]] },
  burner: { text: "燃烧乙醇，把另外四个碳以 CO₂ 的形式放回。", facts: () => [['equation', "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O"], ['ΔHc', `${f(ETH.dHc, 0)} kJ/mol`]] },
  carbons: { text: "六个碳原子，沿循环追踪。红色的氧表示碳在 CO₂ 中的时刻。", facts: s => [['stage', M.BIO_STAGES[M.bioStage(M.tOf(s, 'bio'))]], ["吸收，再释放", '6, 2 + 4']] },
  h2Cell: { text: "一个氢燃料电池：膜两侧各有一个电极。", facts: () => [["阳极(−)", "H₂ → 2H⁺ + 2e⁻"], ["阴极(+)", "O₂ + 4H⁺ + 4e⁻ → 2H₂O"]] },
  meohCell: { text: "一个直接甲醇燃料电池：甲醇和水从阳极进入,CO₂ 排出。", facts: () => [["阳极(−)", "CH₃OH + H₂O → CO₂ + 6H⁺ + 6e⁻"], ["阴极(+)", "1½O₂ + 6H⁺ + 6e⁻ → 3H₂O"]] },
  circuit: { text: "阳极释放的电子沿外电路流动，点亮灯，到达阴极。", facts: () => [["每个 H₂", `${M.E_PER.h2} e⁻`], ["每个 CH₃OH", `${M.E_PER.meoh} e⁻`]] },
  membrane: { text: "电解质：它把 H⁺ 离子从阳极送到阴极，并阻挡电子，电子必须绕电路走。", facts: () => [['carries', "H⁺(酸性),或反方向的 OH⁻(碱性)"]] },
  fuelIn: { text: "燃料持续地送到阳极，氧气持续地送到阴极，只要电池在运行。", facts: () => [] },
  products: { text: "水从阴极离开；甲醇电池还在阳极放出 CO₂。", facts: () => [["每 kg H₂ 产生的水", `${f(M.H2O_PER_KG_H2, 2)} kg`]] },
};
