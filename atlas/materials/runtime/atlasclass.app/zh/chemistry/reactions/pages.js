// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const { ch } = M;
const sf = (x, n = 3) => +x.toPrecision(n) === Math.round(+x.toPrecision(n)) && Math.abs(x) >= 10 ** (n - 1) ? x.toFixed(0) : x.toPrecision(n);   // n significant figures
const m = f => M.molar(f).toFixed(2);
const S = M.STO, T = M.TITR, G = M.GAS;

export const PAGES = [
  {
    kicker: "第 4 章", title: "化学反应", sub: "方程式与化学计量",
    body: `
      <p class="lede">在化学反应中,化学键断裂,新的化学键形成,所以原子最终组成了新的物质。没有原子被创造或消灭:相同的原子只是重新组合。</p>
      <p>在方框中,氮分子和氢分子变成氨。配平的方程式 ${ch("N2 + 3H2 -> 2NH3")} 表示一个 N<sub>2</sub> 与三个 H<sub>2</sub> 反应,生成两个 NH<sub>3</sub>。方框起初有 ${M.LIMIT.n2} 个 N<sub>2</sub> 和 ${M.LIMIT.h2} 个 H<sub>2</sub>。生成 ${M.LIMIT_NH3} 个 NH<sub>3</sub> 后,氢就用完了,还剩 ${M.LIMIT_N2_LEFT} 个 N<sub>2</sub> 没有可以反应的对象。</p>
      <p>本章区分化学变化与物理变化,把反应写成真正参与反应的离子形式,并学习读粒子图。我们用方程式的系数来计算物质的量,包括以克为单位的质量、以升为单位的气体体积,以及滴定中的用量。最后介绍 AP 考试中的三类反应:沉淀反应、酸碱反应(质子转移)和氧化还原反应(电子转移)。</p>
    `,
    cam: { target: [ST.limit, 0.2, 0], az: 22, el: 12, dist: 27 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "氮气和氢气生成氨",
  },
  {
    kicker: '4.1', title: "发生反应的证据", sub: "是新物质,还是同一种物质发生了变化",
    body: `      <p class="lede"><b>物理变化</b>改变物质的形态,如状态、形状或大小,但不改变物质本身。<b>化学变化</b>生成具有新性质的新物质。</p>
      <p>左边的烧杯中,冰在融化。液态水仍是 H<sub>2</sub>O,将它冷冻又得到冰。右边的烧杯中,镁条在盐酸中冒泡并慢慢消失。气泡是氢气,这是之前没有的气体:${ch('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)')}。</p>
      <p>可能发生了反应的迹象有:产生气体、两种溶液中生成固体(<b>沉淀</b>)、颜色变化、发光,或温度变化。每种迹象也都有物理变化中的相似现象,所以单凭一项观察不能证明发生了反应。证据是生成了新物质。</p>
      <table class="data">
        <tr><th>观察到的现象</th><th>化学变化</th><th>相似的物理变化</th></tr>
        <tr><td>产生气体</td><td>Mg 与酸反应生成 H<sub>2</sub></td><td>水沸腾</td></tr>
        <tr><td>生成固体</td><td>Ag<sup>+</sup> + Cl<sup>−</sup> 生成 AgCl</td><td>水蒸发,盐结晶析出</td></tr>
        <tr><td>温度变化</td><td>甲烷燃烧</td><td>水蒸气凝结,使周围变暖</td></tr>
        <tr><td>颜色变化</td><td>锌与蓝色 Cu<sup>2+</sup> 反应,蓝色褪去</td><td>灰色固体碘升华成紫色蒸气</td></tr>
      </table>`,
    cam: { target: [ST.evid, 0.2, 0], az: 14, el: 10, dist: 19 }, lit: 'mg', look: {}, scene: 'evid',
    fig: "熔化与冒泡",
  },
  {
    kicker: '4.2', title: "离子方程式", sub: "只写参与反应的离子",
    body: `      <p class="lede">许多反应发生在水中的离子之间。净离子方程式只表示发生变化的离子。</p>
      <p>将硝酸银溶液与氯化钠溶液混合,会生成白色固体。<b>分子方程式</b>把每种化合物都写成完整的化学式:</p>
      <div class="eq">${ch("AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)")}</div>
      <p>可溶性离子化合物、强酸和强碱是<b>强电解质</b>:在水中以独立的离子形式存在。<b>完全离子方程式</b>就按这种方式书写:</p>
      <div class="eq">${ch("Ag^+(aq) + NO3^-(aq) + Na^+(aq) + Cl^-(aq) -> AgCl(s) + Na^+(aq) + NO3^-(aq)")}</div>
      <p>Na<sup>+</sup> 和 NO<sub>3</sub><sup>−</sup> 在两边都以原样出现。这些<b>旁观离子</b>可以消去,留下<b>净离子方程式</b>:</p>
      <div class="eq">${ch("Ag^+(aq) + Cl^-(aq) -> AgCl(s)")}</div>
      <p>图中,红色的 Ag<sup>+</sup> 和墨色的 Cl<sup>−</sup> 结成一对,沉降为晶格。蓝色的 Na<sup>+</sup> 和纸色的 NO<sub>3</sub><sup>−</sup> 继续四处游动。</p>
      <p>凡在溶液中不是强电解质的物质,都要写成完整的化学式:固体、液体、气体,以及弱酸和弱碱。醋酸与氢氧化钠反应的净离子方程式是 ${ch("CH3COOH(aq) + OH^-(aq) -> CH3COO^-(aq) + H2O(l)")}。Na<sup>+</sup>、K<sup>+</sup>、NH<sub>4</sub><sup>+</sup> 和 NO<sub>3</sub><sup>−</sup> 的盐都可溶;其他需要用到的溶解性,考试会给出。净离子方程式必须同时满足原子守恒和电荷守恒。</p>`,
    cam: { target: [ST.ionic, 0.1, 0], az: 12, el: 12, dist: 20 }, lit: 'precip', look: {}, scene: 'ionic',
    fig: "生成沉淀;旁观离子四处游动",
  },
  {
    kicker: '4.3', title: "反应的表示方法", sub: "粒子图与配平的方程式",
    body: `      <p class="lede">配平的方程式和粒子图表示同一件事:哪些粒子参与反应、比例是多少,以及反应后每个原子仍然存在。</p>
      <p>一氧化碳燃烧:${ch("2CO(g) + O2(g) -> 2CO2(g)")}。系数表示粒子的比例,即 2 : 1 : 2,所以方框中有 ${M.MIX.co} 个 CO 和 ${M.MIX.o2} 个 O<sub>2</sub>,生成 ${M.MIX_CO2} 个 CO<sub>2</sub>。每个 O<sub>2</sub> 分裂,它的两个原子分别进入两个不同的 CO<sub>2</sub> 分子。</p>
      <table class="data">
        <tr><th></th><th>C 原子</th><th>O 原子</th></tr>
        <tr><td>反应前:${M.MIX.co} CO + ${M.MIX.o2} O<sub>2</sub></td><td>${M.MIX.co}</td><td>${M.MIX.co + 2 * M.MIX.o2}</td></tr>
        <tr><td>反应后:${M.MIX_CO2} CO<sub>2</sub></td><td>${M.MIX_CO2}</td><td>${2 * M.MIX_CO2}</td></tr>
      </table>
      <p>原子守恒,所以质量也守恒。${M.MIX.co} mol CO 和 ${M.MIX.o2} mol O<sub>2</sub> 的质量是 ${M.MIX.co} × ${m('CO')} + ${M.MIX.o2} × ${m('O2')} = ${M.MIX_MASS.before.toFixed(2)} g。${M.MIX_CO2} mol CO<sub>2</sub> 的质量是 ${M.MIX_CO2} × ${m('CO2')} = ${M.MIX_MASS.after.toFixed(2)} g。</p>
      <p>配平方程式时,只改变系数,并使用最小的整数。改变下标就改变了物质:CO<sub>2</sub> 不是 CO。在粒子图中,产物要画出相同的原子,如果有剩余的反应物,也要画出。</p>`,
    cam: { target: [ST.mix, 0.2, 0], az: 18, el: 12, dist: 22 }, lit: 'o2', look: {}, scene: 'mix',
    fig: "2CO + O₂ → 2CO₂,逐个原子来看",
  },
  {
    kicker: '4.4', title: "物理变化与化学变化", sub: "粒子间的作用力,或粒子内的化学键",
    body: `      <p class="lede">在粒子层面上,<b>化学过程</b>会断开和形成化学键。<b>物理过程</b>(如相变)只改变粒子之间的作用力。</p>
      <p>左边,水在沸腾。每个 H<sub>2</sub>O 分子完整地离开液体:分子间的氢键被克服,每个 O–H 键都保持不变。右边,水发生分解,${ch("2H2O -> 2H2 + O2")}。O–H 键断裂,H–H 键和 O=O 键形成。</p>
      <p>能量说明了这种差别。汽化 1 mol 水需要 ${M.PHASE_E.vap} kJ。断开 1 mol 水分子中的全部 O–H 键(每个分子 2 个)大约需要 2 × ${M.PHASE_E.OH} = ${2 * M.PHASE_E.OH} kJ,是前者的二十多倍。分子内的化学键比分子间的作用力强得多。</p>
      <p>有些过程并不容易划分。NaCl 溶解时,Na<sup>+</sup> 和 Cl<sup>−</sup> 之间的离子键断裂,并与水形成新的离子–偶极作用。你可以说这是物理变化,因为蒸发掉水又得到 NaCl;也可以说这是化学变化,因为化学键断裂了。好的答案要给出论证,而不只是给一个标签。</p>`,
    cam: { target: [ST.phase, 0.2, 0], az: 6, el: 10, dist: 31 }, lit: 'split', look: {}, scene: 'phase',
    fig: "水的沸腾与分解",
  },
  {
    kicker: '4.5', title: "化学计量", sub: "由物质的量之比求量",
    body: `      <p class="lede">配平的方程式中,系数就是物质的量之比。要由一种物质的量求另一种,就要通过物质的量来计算:质量 → 物质的量 → 比例 → 物质的量 → 质量。</p>
      <p><b>限量反应物。</b>${S.mN2.toFixed(1)} g N<sub>2</sub> 与 ${S.mH2.toFixed(2)} g H<sub>2</sub> 反应:${ch("N2 + 3H2 -> 2NH3")}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{N}_2} &= \frac{${S.mN2.toFixed(1)}\ \text{g}}{${m('N2')}\ \text{g/mol}} = ${M.STO_n.N2.toFixed(3)}\ \text{mol} \\ n_{\text{H}_2} &= \frac{${S.mH2.toFixed(2)}\ \text{g}}{${m('H2')}\ \text{g/mol}} = ${M.STO_n.H2.toFixed(3)}\ \text{mol}\end{aligned}`)}</div>
      <p>这些 N<sub>2</sub> 需要 3 × ${M.STO_n.N2.toFixed(3)} = ${M.STO_need.toFixed(3)} mol H<sub>2</sub>,而实际只有 ${M.STO_n.H2.toFixed(3)} mol。H<sub>2</sub> 是<b>限量反应物</b>:它最先用完,决定生成多少产物。N<sub>2</sub> 是<b>过量</b>的,就像方框中剩下的那个分子。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{NH}_3} &= ${M.STO_n.H2.toFixed(3)} \times \tfrac{2}{3} = ${M.STO_nNH3.toFixed(3)}\ \text{mol} \\ m_{\text{NH}_3} &= ${M.STO_nNH3.toFixed(3)} \times ${m('NH3')} = ${M.STO_mNH3.toFixed(1)}\ \text{g}\end{aligned}`)}</div>
      <p>${M.STO_mNH3.toFixed(1)} g 是<b>理论产量</b>。如果实际收集到 ${S.actual.toFixed(1)} g,则<b>产率</b>为 ${S.actual.toFixed(1)}/${M.STO_mNH3.toFixed(1)} × 100 = ${M.STO_pct.toFixed(1)}%。剩余:${M.STO_left.toFixed(1)} g N<sub>2</sub>。</p>
      <p><b>涉及气体时。</b>4.1 页中的 ${G.mMg} g Mg 是 ${M.GAS_nH2.toFixed(4)} mol,生成 ${M.GAS_nH2.toFixed(4)} mol H<sub>2</sub>(1 : 1)。在 ${G.T} K 和 ${G.P.toFixed(2)} atm 下,${tex.inline(String.raw`V = nRT/P = ${sf(M.GAS_V)}\ \text{L}`)}。对于溶液,物质的量 = 摩尔浓度 × 体积(单位为升)。</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: -12, el: 8, dist: 22 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "氢气先耗尽",
  },
  {
    kicker: '4.6', title: "滴定入门", sub: "求浓度",
    body: `      <p class="lede"><b>滴定</b>是通过加入已知浓度的溶液(<b>滴定剂</b>),直到恰好完全反应,来求出某种物质(<b>待测物</b>)的量。</p>
      <p>滴定管中装有 ${T.cB.toFixed(3)} M NaOH。锥形瓶中有 ${T.Va.toFixed(2)} mL 浓度未知的 HCl,并加入几滴酚酞指示剂。每滴碱都会中和一部分酸:${ch("H^+(aq) + OH^-(aq) -> H2O(l)")}。</p>
      <p>当加入的 OH<sup>−</sup> 的物质的量等于锥形瓶中原有 H<sup>+</sup> 的物质的量时,就到达了<b>化学计量点</b>。指示剂在<b>滴定终点</b>变为粉红色,好的指示剂会使终点非常接近化学计量点。这里终点出现在 ${T.Veq.toFixed(2)} mL:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{OH}^-} &= ${T.cB.toFixed(3)}\ \text{M} \times ${(T.Veq / 1000).toFixed(5)}\ \text{L} \\ &= ${(M.TITR_n / 1000).toFixed(5)}\ \text{mol} \\ [\text{HCl}] &= \frac{${(M.TITR_n / 1000).toFixed(5)}\ \text{mol}}{${(T.Va / 1000).toFixed(5)}\ \text{L}} = ${M.TITR_cA.toFixed(4)}\ \text{M}\end{aligned}`)}</div>
      <p>图中表示的是物质的量。剩余的酸(墨色)沿直线下降,在 ${T.Veq.toFixed(2)} mL 时降到零。此后,多余的 OH<sup>−</sup>(蓝色)不断积累,没有物质可与之反应。</p>
      <p>注意比例。二元酸(如 H<sub>2</sub>SO<sub>4</sub>)每个酸分子需要两个 OH<sup>−</sup>。</p>`,
    cam: { target: [ST.titr - 0.1, 1.4, 0], az: 6, el: 6, dist: 32 }, lit: 'flask', look: {}, scene: 'titr',
    fig: "将 NaOH 滴入 HCl,直到终点",
  },
  {
    kicker: '4.7', title: "化学反应的类型", sub: "沉淀反应、酸碱反应、氧化还原反应",
    body: `      <p class="lede">AP Chemistry 按转移或生成的对象来划分反应:不溶性固体、质子或电子。</p>
      <table class="data">
        <tr><th>类型</th><th>发生了什么</th><th>示例</th></tr>
        <tr><td>沉淀反应</td><td>溶液中的离子结合成不溶性固体</td><td>${ch("Ag^+ + Cl^- -> AgCl(s)")}</td></tr>
        <tr><td>酸碱反应</td><td>质子 H<sup>+</sup> 从酸转移到碱</td><td>${ch("HCl + NH3 -> NH4^+ + Cl^-")}</td></tr>
        <tr><td>氧化还原反应</td><td>电子转移;氧化数发生变化</td><td>${ch("Zn + Cu^2+ -> Zn^2+ + Cu")}</td></tr>
      </table>
      <p>图中燃烧的是甲烷:${ch("CH4 + 2O2 -> CO2 + 2H2O")}。<b>燃烧</b>是氧化还原反应。碳的氧化数从 CH<sub>4</sub> 中的 −4 升到 CO<sub>2</sub> 中的 +4,所以被氧化。氧的氧化数从 O<sub>2</sub> 中的 0 降到 −2,所以被还原。</p>
      <p>有几个简便的判断方法。如果某种元素在一边以单质形式出现,在另一边在化合物中,这个反应就是氧化还原反应。如果两种溶液中生成了固体,而且没有氧化数变化,就是沉淀反应。如果 H<sup>+</sup> 发生转移,比如酸遇到氢氧化物、碳酸盐或氨,就是酸碱反应。</p>`,
    cam: { target: [ST.types, 0.2, 0], az: 20, el: 12, dist: 22 }, lit: 'oxy', look: {}, scene: 'types',
    fig: "甲烷燃烧:一个氧化还原反应",
  },
  {
    kicker: '4.8', title: "酸碱反应入门", sub: "布朗斯特–劳里:质子易主",
    body: `
      <p class="lede"><b>布朗斯特–劳里酸</b>给出质子(H<sup>+</sup>)。<b>布朗斯特–劳里碱</b>利用孤对电子接受质子。</p>
      <p>氨在水中:</p>
      <div class="eq">${ch("NH3(aq) + H2O(l) <=> NH4^+(aq) + OH^-(aq)")}</div>
      <p>水把一个质子给了氨,所以水是酸,氨是碱。氮原子的孤对电子(蓝色电子云)形成新的 N–H 键。逆反应同样是质子转移:NH<sub>4</sub><sup>+</sup> 把质子还给 OH<sup>−</sup>。双向箭头表示两个方向的反应都会发生,事实上大部分氨仍以 NH<sub>3</sub> 的形式存在。</p>
      <p>酸与它失去 H<sup>+</sup> 后形成的碱构成一对<b>共轭酸碱对</b>,二者恰好相差一个 H<sup>+</sup>。这里的两对是 H<sub>2</sub>O/OH<sup>−</sup> 和 NH<sub>4</sub><sup>+</sup>/NH<sub>3</sub>。</p>
      <p>水也可以作碱。与 HCl 反应时,水接受质子:${ch('HCl(aq) + H2O(l) -> H3O^+(aq) + Cl^-(aq)')}。既能给出质子又能接受质子的物质,如 H<sub>2</sub>O 或 HCO<sub>3</sub><sup>−</sup>,称为<b>两性物质</b>。在水中,“H<sup>+</sup>”指的是 H<sub>3</sub>O<sup>+</sup>。</p>
    `,
    cam: { target: [ST.proton - 0.2, 0.2, 0], az: 10, el: 10, dist: 17 }, lit: 'proton', look: {}, scene: 'proton',
    fig: "质子发生转移",
  },
  {
    kicker: '4.9', title: "氧化还原反应", sub: "电子易主",
    body: `
      <p class="lede"><b>氧化</b>是失去电子,<b>还原</b>是得到电子。二者总是同时发生,一种物质失去的每个电子都会被另一种物质得到。</p>
      <p>把一片锌放进蓝色的硫酸铜(II)溶液中。表面的每个锌原子把两个电子给一个 Cu<sup>2+</sup> 离子。锌以 Zn<sup>2+</sup> 的形式离开,金属铜(图中为墨色)留在锌片上:</p>
      <div class="eq">${ch("Zn(s) -> Zn^2+(aq) + 2e^-")}&emsp;氧化<br>${ch("Cu^2+(aq) + 2e^- -> Cu(s)")}&emsp;还原</div>
      <p>Cu<sup>2+</sup> 是<b>氧化剂</b>:它得到电子,被还原。Zn 是<b>还原剂</b>:它给出电子,被氧化。</p>
      <p><b>氧化数</b>用来追踪电子。它是一种记账方法,并非真实电荷。单质的氧化数为 0,单原子离子的氧化数等于其电荷。在化合物中,F 为 −1,H 与非金属结合时为 +1,O 通常为 −2。各原子氧化数之和等于该物种的电荷。在 MnO<sub>4</sub><sup>−</sup> 中:Mn + 4(−2) = −1,所以 Mn 为 +7。氧化使氧化数升高,还原使氧化数降低。</p>
      <p><b>在酸性条件下配平。</b>先使每个半反应的原子守恒,再加 H<sub>2</sub>O 配平 O,加 H<sup>+</sup> 配平 H,加电子配平电荷。然后给两个半反应乘以适当系数,使电子相消。Mn 从 +7 变为 +2,得到 ${M.MNO4.e} 个 e<sup>−</sup>;每个 Fe<sup>2+</sup> 给出一个,所以需要 ${M.MNO4.Fe} 个:</p>
      <div class="eq">${ch(`MnO4^- + ${M.MNO4.H}H^+ + ${M.MNO4.Fe}Fe^2+ -> Mn^2+ + ${M.MNO4.Fe}Fe^3+ + ${M.MNO4.W}H2O`)}</div>
    `,
    cam: { target: [ST.redox + 0.6, 0.0, 0], az: 16, el: 10, dist: 23 }, lit: 'electrons', look: {}, scene: 'redox',
    fig: "锌把电子给了铜(II)",
  },
];

const P = x => `${Math.round(100 * x)}%`;
export const PLATES = {
  ice: { text: "冰块在水中熔化。分子仍是 H₂O,只是排列从刚性的晶格变成了液体。凝固则相反:这是物理变化。", facts: s => [['melted', P(M.evid(s.c))], ['substance', "反应前后的 H₂O"]] },
  mg: { text: "镁条放入盐酸中。金属消失,是因为 Mg 原子变成溶液中的 Mg²⁺ 离子,生成了新物质:这是化学变化(也是氧化还原反应)。", facts: s => [['reacted', P(M.evid(s.c))], ["释放的 H₂", `${(1000 * M.GAS_nH2).toFixed(1)} 的量:${(1000 * M.GAS_nH2 * M.evid(s.c)).toFixed(1)} mmol`]] },
  bubbles: { text: "反应生成的氢气。产生气体是发生反应的证据,但不是证明:水沸腾时也会冒泡。这里的气体是新物质 H₂。", facts: () => [['gas', 'H₂'], ['from', `${M.GAS.mMg} g Mg`], ["298 K、1 atm 下的体积", `${M.GAS_V.toFixed(3)} L`]] },
  precip: { text: "Ag⁺ 和 Cl⁻,发生反应的离子。它们相遇后结合成固体 AgCl,并沉淀下来。净离子方程式为 Ag⁺(aq) + Cl⁻(aq) → AgCl(s)。", facts: s => [["生成的 AgCl 单元数", `${M.paired(s.c)} of ${M.IONIC.pairs}`]] },
  spect: { text: "Na⁺ 和 NO₃⁻ 是旁观离子。它们在反应前后都在溶液中,没有变化,所以在净离子方程式中被消去。", facts: () => [['Na⁺', `${M.IONIC.pairs},全程游离`], ['NO₃⁻', `${M.IONIC.pairs},全程游离`]] },
  co: { text: "一氧化碳分子。每个分子保留自己的 C 和 O,并从一个 O₂ 中再得到一个 O 原子。", facts: s => [["生成的 CO₂", `${M.formed(s.c, M.MIX_CO2)} of ${M.MIX_CO2}`], ["C 原子", `反应前后均为 ${M.MIX.co}`]] },
  o2: { text: "氧分子。每个 O₂ 分裂,它的两个原子分别与两个不同的 CO 分子结合。这就是方程式中一个 O₂ 对应两个 CO 的原因。", facts: () => [["O 原子", `反应前 ${M.MIX.co + 2 * M.MIX.o2},反应后 ${2 * M.MIX_CO2}`], ["CO : O₂ : CO₂ 之比", '2 : 1 : 2']] },
  boil: { text: "水沸腾。完整的 H₂O 分子离开液体;分子间的氢键被克服,没有共价键断裂。这是物理变化。", facts: s => [["在蒸气中", `${M.formed(s.c, M.PHASE.boil)} of ${M.PHASE.boil}`], ["汽化焓变 ΔH", `${M.PHASE_E.vap} kJ/mol`]] },
  split: { text: "水的分解(如电解)。O–H 键断裂,形成 H–H 键和 O=O 键:生成新物质,是化学变化。", facts: s => [["生成的产物", `共 6 个中的 ${M.formed(s.c, 6)} 个(4 个 H₂,2 个 O₂)`], ["O–H 键焓", `${M.PHASE_E.OH} kJ/mol`]] },
  n2: { text: "参与反应的氮。每个 N₂ 为两个 NH₃ 提供 N。", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["生成的 NH₃", `${k} of ${M.LIMIT_NH3}`], ["消耗的 N₂", `${k / 2}`]]; } },
  h2: { text: "氢,限量反应物。每个 N₂ 需要三个 H₂,所以九个 H₂ 只够三个 N₂ 反应。", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["消耗的 H₂", `${1.5 * k} of ${M.LIMIT.h2}`], ["与全部四个 N₂ 反应所需", `${3 * M.LIMIT.n2}`]]; } },
  excess: { text: "过量反应物:氢用完后剩下一个 N₂。产物的量由限量反应物决定,而不是由它决定。", facts: () => [["剩余", `${M.LIMIT_N2_LEFT} N₂`], ["在以克为单位的例子中", `${M.STO_left.toFixed(1)} g N₂`]] },
  burette: { text: `滴定管滴加滴定剂,即 ${M.TITR.cB.toFixed(3)} M NaOH,读数精确到 0.01 mL。用去的体积等于末读数减初读数。`, facts: s => { const v = M.titrV(s.c); return [["加入的 NaOH", `${v.toFixed(2)} mL`], ["已加入的 OH⁻", `${(M.TITR.cB * v).toFixed(3)} mmol`]]; } },
  flask: { text: `被分析物:${M.TITR.Va.toFixed(2)} mL 含酚酞的 HCl,酚酞在酸中无色,在碱中呈粉红色。它在滴定终点变色。`, facts: s => { const v = M.titrV(s.c); return [["剩余的 H⁺", `${M.acidLeft(v).toFixed(3)} mmol`], ['colour', v >= M.TITR.Veq ? 'pink' : 'colourless'], ['[HCl]', `${M.TITR_cA.toFixed(4)} M`]]; } },
  titgraph: { text: "物质的量随碱体积的变化。每加入 1 mL,酸减少 0.100 mmol,在等当点降为零;此后 OH⁻ 开始积累。", facts: s => { const v = M.titrV(s.c); return [['V', `${v.toFixed(2)} mL`], ["剩余的酸", `${M.acidLeft(v).toFixed(3)} mmol`], ["过量的 OH⁻", `${M.baseXs(v).toFixed(3)} mmol`]]; } },
  ch4: { text: "甲烷,燃料。它的碳被氧化,从 −4 升到 +4;氢仍为 +1,最终进入水中。", facts: s => [["生成的产物", `${M.formed(s.c, M.TYPES_N)} of ${M.TYPES_N}`], ['C', '−4 → +4']] },
  oxy: { text: "氧,氧化剂。每个 O 原子从 O₂ 中的 0 变为 CO₂ 或 H₂O 中的 −2:被还原。", facts: () => [['O', '0 → −2'], ["每个 CH₄ 消耗的 O₂", '2']] },
  water: { text: "水作为酸:它把 H⁺ 给氨,自己变成共轭碱 OH⁻。", facts: s => [['now', M.hop(s.c) < 0.5 ? 'H₂O' : 'OH⁻'], ['pair', "H₂O / OH⁻"]] },
  ammonia: { text: "氨作为碱:N 上的孤对电子接受 H⁺,生成共轭酸 NH₄⁺。", facts: s => [['now', M.hop(s.c) < 0.5 ? 'NH₃' : 'NH₄⁺'], ['pair', "NH₄⁺ / NH₃"]] },
  proton: { text: "质子 H⁺:失去电子的氢原子。布朗斯特–劳里酸碱反应就是它从一种物质转移到另一种物质,两个方向都可以。", facts: s => [['on', M.hop(s.c) < 0.5 ? 'H₂O' : 'NH₃']] },
  zinc: { text: "金属锌,还原剂。表面的每个原子失去两个电子,以 Zn²⁺(aq) 的形式离开:被氧化,0 → +2。", facts: s => [["生成的 Zn²⁺", `${M.redoxDone(s.c)}`]] },
  copper: { text: "铜(II)离子,氧化剂(使溶液呈蓝色)。每个离子得到两个电子,变成金属铜:被还原,+2 → 0。", facts: s => [["沉积的 Cu", `${M.redoxDone(s.c)}`]] },
  electrons: { text: "电子在 Zn 与 Cu²⁺ 接触处直接从 Zn 转移到 Cu²⁺:每个 Zn 失去两个,每个 Cu²⁺ 得到两个,所以总数始终相等。", facts: s => [["转移的电子", `${2 * M.redoxDone(s.c)}`]] },
};
