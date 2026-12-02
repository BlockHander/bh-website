// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const v3 = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(3);
const CHN = { target: [ST.chain, 0, 0], az: 0, el: 6, dist: 42 };
const L = M.LADDER;

export const PAGES = [
  {
    kicker: "第 6 章", title: "氧化磷酸化", sub: "电子传给氧,质子被泵过膜,ATP 生成",
    body: `
      <p class="lede">糖酵解和柠檬酸循环把葡萄糖彻底氧化,但这样只产生 4 个 ATP。其余几乎所有的能量都在装载到 NADH 和 FADH<sub>2</sub> 上的电子里。氧化磷酸化把这些电子变成 ATP。</p>
      <p>它分为两个相互偶联的部分,都在线粒体内膜上进行。<b>呼吸链</b>把电子从 NADH 传给 O<sub>2</sub>,并利用其能量把质子泵出基质。<b>ATP 合酶</b>让质子流回,并利用质子的能量合成 ATP。</p>
      <p>两者之间的联系不是某种化学中间物,而是跨膜的质子梯度。彼得·米切尔(Peter Mitchell)在 1961 年提出了这个<b>化学渗透</b>学说,当时遭到强烈反对,他却因此获得 1978 年诺贝尔奖。</p>
      <p>本章跟随电子沿氧化还原阶梯向下,穿过呼吸链,形成梯度,再通过合成 ATP 的涡轮;然后算出每个葡萄糖产生的 ATP,并说明毒物的作用。</p>`,
    cam: CHN, lit: 'electrons', look: { block: 0 }, scene: 'chain',
    fig: "呼吸链",
  },
  {
    kicker: '6.1', title: "电子顺势而下", sub: "还原电位与自由能",
    body: `
      <p class="lede">每种电子载体都有一个<b>标准还原电位</b> <i>E</i>°′,表示它抓住电子的强弱。电子会自发地从 <i>E</i>°′ 较低的载体流向 <i>E</i>°′ 较高的载体,并释放自由能。</p>
      <div class="eq">${tex(String.raw`\Delta G'^\circ = -nF\,\Delta E'^\circ`)}</div>
      <p>其中 <i>n</i> 是电子数,<i>F</i> = ${M.F} kJ/(V·mol),即法拉第常数。</p>
      <table class="data">
        <tr><th>电对</th><th><i>E</i>°′ (V)</th></tr>
        ${L.map(([cp, e]) => `<tr><td>${cp}</td><td>${v3(e)}</td></tr>`).join('')}
      </table>
      <p><b>例题。</b>两个电子从 NADH 传到氧:Δ<i>E</i>°′ = ${v3(L[3][1])} − (${v3(L[0][1])}) = ${(L[3][1] - L[0][1]).toFixed(3)} V。于是 Δ<i>G</i>′° = −2 × ${M.F} × ${(L[3][1] - L[0][1]).toFixed(3)} = ${f1(M.dGtotal)} kJ/mol,足以合成好几个 ATP(在细胞中每个约需 50 kJ/mol)。</p>
      <p>呼吸链分步释放这些能量,而不是一次放出,这样每一步的那份能量都能被捕获。</p>`,
    cam: { target: [ST.ladder + 0.4, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'pair', look: { block: 0 }, scene: 'ladder',
    fig: "沿阶梯而下",
  },
  {
    kicker: '6.2', title: "呼吸链", sub: "四个复合体和两个可移动的载体",
    body: `
      <p class="lede">呼吸链由内膜中的四个大型蛋白复合体组成,由两个可移动的小载体连接:膜内的泛醌(Q)和膜外侧面的细胞色素 <i>c</i>。</p>
      <table class="data">
        <tr><th>复合体</th><th>作用</th><th>每 2 e<sup>−</sup> 泵出的 H<sup>+</sup></th></tr>
        <tr><td>I,NADH 脱氢酶</td><td>NADH → Q</td><td>${M.COMPLEX[0][1]}</td></tr>
        <tr><td>II,琥珀酸脱氢酶</td><td>琥珀酸 → Q(经 FADH<sub>2</sub>)</td><td>${M.COMPLEX[1][1]}</td></tr>
        <tr><td>III,细胞色素 <i>bc</i><sub>1</sub></td><td>QH<sub>2</sub> → 细胞色素 <i>c</i></td><td>${M.COMPLEX[2][1]}</td></tr>
        <tr><td>IV,细胞色素氧化酶</td><td>细胞色素 <i>c</i> → O<sub>2</sub></td><td>${M.COMPLEX[3][1]}</td></tr>
      </table>
      <p>来自 NADH 的电子依次经过 I、III 和 IV:${M.COMPLEX[0][1]} + ${M.COMPLEX[2][1]} + ${M.COMPLEX[3][1]} = 共泵出 <b>${M.H_NADH} 个 H<sup>+</sup></b>。来自琥珀酸的电子在复合体 II 进入,而复合体 II 正是柠檬酸循环自己的琥珀酸脱氢酶,电子绕过复合体 I:泵出 <b>${M.H_SUCC} 个 H<sup>+</sup></b>。这就是 FADH<sub>2</sub> 的价值低于 NADH 的原因。</p>
      <p>复合体 IV 把四个电子交给一个 O<sub>2</sub>,生成两个 H<sub>2</sub>O。氧是最终的电子受体;没有它,整条链就会停止,NADH 也就无法在这里重新被氧化。</p>`,
    cam: CHN, lit: 'protons', look: { block: 0 }, scene: 'chain',
    fig: "电子通过,质子泵出",
  },
  {
    kicker: '6.3', title: "质子动力势", sub: "跨膜的一块电池",
    body: `
      <p class="lede">把质子泵出基质会同时建立两种梯度:浓度梯度(基质变得更偏碱性)和电梯度(膜外变为正电)。</p>
      <div class="eq">${tex(String.raw`\Delta G = 2.303\,RT\,\Delta\mathrm{pH} + F\,\Delta\psi`)}</div>
      <p><b>例题。</b>在进行呼吸的线粒体中,ΔpH 约为 ${M.PMF.dpH},Δψ 约为 ${M.PMF.dpsi} V。在 37 °C 时,化学部分为 2.303 × ${M.RT.toFixed(3)} × ${M.PMF.dpH} = ${M.dGchem.toFixed(1)} kJ/mol,电学部分为 ${M.F} × ${M.PMF.dpsi} = ${M.dGelec.toFixed(1)} kJ/mol。每泵出一个质子大约储存 <b>${M.dGH.toFixed(0)} kJ/mol</b>,其中大部分以电压的形式存在。</p>
      <p>对一个 NADH 而言,${M.H_NADH} 个质子储存约 ${M.H_NADH} × ${M.dGH.toFixed(1)} = ${M.captured.toFixed(0)} kJ/mol,占电子释放的 ${Math.abs(M.dGtotal).toFixed(0)}。</p>
      <p>内膜对质子几乎不通透,所以梯度会一直保持,直到质子经 ATP 合酶流回。实测的 Δψ 约为 0.15 到 0.20 V;膜只有约 5 nm 厚,相当于每厘米几十万伏特的电场。</p>`,
    cam: { target: [ST.pmf + 0.4, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pmfparts', look: { block: 0 }, scene: 'pmf',
    fig: "跨膜的电荷与 pH",
  },
  {
    kicker: '6.4', title: "ATP 合酶", sub: "反向运转的旋转马达",
    body: `
      <p class="lede">ATP 合酶是一台涡轮。质子经其膜内部分 F<sub>o</sub> 流回基质,带动一圈 c 亚基和与之相连的 γ 轴转动。γ 轴在 F<sub>1</sub> 内部转动,ATP 就在那里合成。</p>
      <p><b>结合变构机制</b>(保罗·博耶,Paul Boyer)。F<sub>1</sub> 有三个催化性的 β 亚基。不对称的 γ 轴迫使它们在任一时刻各处于不同的构象:</p>
      <ul>
        <li><b>松弛</b>(L):结合 ADP 和 P<sub>i</sub>;</li>
        <li><b>紧密</b>(T):合成 ATP,位点内的 ATP 与 ADP + P<sub>i</sub> 几乎处于平衡;</li>
        <li><b>开放</b>(O):释放合成好的 ATP。</li>
      </ul>
      <p>γ 每转 120°,每个位点就前进一步,因此<b>每转一整圈产生 ${M.SYN.perTurn} 个 ATP</b>。能量并不是用来形成化学键,而是用来释放紧密结合的 ATP。1997 年,野池(Noji)等人把一根荧光肌动蛋白丝粘在 γ 上,在显微镜下看着它旋转。</p>
      <p><b>每个 ATP 所需的质子数。</b>哺乳动物的 c 环有 ${M.SYN.c} 个亚基,所以转一整圈需要 ${M.SYN.c} 个质子,产生 ${M.SYN.perTurn} 个 ATP:每个 ATP 需要 ${(M.SYN.c / M.SYN.perTurn).toFixed(2)} 个。把 P<sub>i</sub> 运进基质还要多花一个,所以约为 ${M.hPerATP.toFixed(1)},通常取整为 <b>4</b>。</p>`,
    cam: { target: [ST.synthase, -0.6, 0], az: 0.35, el: 24, dist: 30 }, lit: 'rotor', look: { block: 0 }, scene: 'synthase',
    fig: "涡轮转动",
  },
  {
    kicker: '6.5', title: "ATP 统计", sub: "一个葡萄糖能产生多少 ATP",
    body: `
      <p class="lede">按每个 ATP 约需 4 个质子计算,NADH(${M.H_NADH} 个质子)值 ${M.PO.nadh} 个 ATP,FADH<sub>2</sub>(${M.H_SUCC})值 ${M.PO.fadh2} 个。这就是 <b>P/O 比</b>,即每对电子传给氧时产生的 ATP 数。</p>
      <table class="data">
        <tr><th>来源,每个葡萄糖</th><th>ATP</th></tr>
        ${M.TALLY.map(r => `<tr><td>${r[0].replace('FADH₂', 'FADH<sub>2</sub>')}</td><td>${r[1] === r[2] ? r[1] : `${r[1]} or ${r[2]}`}</td></tr>`).join('')}
        <tr><th>合计</th><th>${M.total(1)} 或 ${M.total(2)}</th></tr>
      </table>
      <p>糖酵解产生的 NADH 位于细胞质基质中,而内膜上没有运载它的载体,它的电子要经穿梭系统进入。<b>苹果酸–天冬氨酸穿梭</b>(肝、心脏)把电子交给基质中的 NAD<sup>+</sup>,每个值 ${M.PO.nadh} 个 ATP。<b>甘油 3-磷酸穿梭</b>(骨骼肌、脑)把电子交给 FAD,再传给 Q,只值 ${M.PO.fadh2} 个。</p>
      <p>在这 ${M.total(1)} 个 ATP 中,只有 4 个来自底物水平磷酸化(糖酵解 2 个,循环中 2 个 GTP)。其余 ${M.total(1) - 4} 个,将近 90%,由 ATP 合酶合成。</p>`,
    cam: { target: [ST.tally, -0.2, 0], az: 0, el: 3, dist: 34 }, lit: 'sources', look: { block: 0 }, scene: 'tally',
    fig: "每个葡萄糖产生的 ATP",
  },
  {
    kicker: '6.6', title: "毒物与解偶联剂", sub: "阻断电子流,或使其短路",
    body: `
      <p class="lede">由于呼吸链与 ATP 合酶相互偶联,阻断其中任何一个都会使两者同时停止;而切断偶联则会让呼吸链空转,不再产生 ATP。</p>
      <p><b>呼吸链抑制剂</b>在某个复合体处阻断电子流。上游的载体全部保持还原态,不再有质子被泵出,ATP 合成也随之停止:</p>
      <table class="data">
        <tr><th>阻断位置</th><th>抑制剂</th></tr>
        ${M.COMPLEX.map(([n, , inh]) => `<tr><td>${n}</td><td>${inh}</td></tr>`).join('')}
        <tr><td>ATP 合酶(F<sub>o</sub>)</td><td>寡霉素</td></tr>
      </table>
      <p>氰化物结合复合体 IV 中血红素 <i>a</i><sub>3</sub> 的铁,也就是氧本该结合的位置,所以几分钟内就能致命。寡霉素阻断 ATP 合酶的质子通道;质子无路可回,梯度不断增大,直到质子泵无法再逆着它泵出,电子流也随之停止。</p>
      <p><b>解偶联剂</b>让质子不经 ATP 合酶就流回膜内。2,4-二硝基苯酚(DNP)是一种能溶于膜的弱酸,把质子带过膜;它在 1930 年代曾作为减肥药出售,却因使人体过热而致人死亡。棕色脂肪则是有意这样做:<b>UCP1</b>(产热素)打开质子泄漏通道,能量以热的形式释放,使新生儿和冬眠动物保持温暖。</p>`,
    cam: CHN, lit: 'poison', look: { block: 1 }, scene: 'chain',
    fig: "氰化物使呼吸链停止",
  },
];

export const PLATES = {
  rungs: { text: "按标准还原电位排列的载体。电子从上方(低 E°′)落向下方(高 E°′)。", facts: () => L.map(([cp, e]) => [cp, `${v3(e)} V`]) },
  pair: { text: "来自一个 NADH 的两个电子,在通往氧的途中逐步释放能量。", facts: () => [["NADH → O₂", `${f1(M.dGtotal)} kJ/mol`]] },
  membrane: { text: "线粒体内膜。真实的线粒体中它折叠成嵴,对质子几乎不通透。", facts: () => [] },
  complexes: { text: "复合体 I 到 IV。I、III 和 IV 是质子泵;II 把琥珀酸的电子送入 Q。", facts: () => M.COMPLEX.map(([n, h]) => [n, `${h} H⁺`]) },
  carriers: { text: "泛醌在膜内把电子从 I 和 II 运到 III;细胞色素 c 在外侧面把电子从 III 运到 IV。", facts: () => [] },
  electrons: { text: "来自一个 NADH 的电子对,在载体之间依次传递。", facts: s => [['stage', ['NADH', "复合体 I", 'Q', "复合体 III", "细胞色素 c", "复合体 IV", 'O₂'][Math.min(Math.round(Math.min(M.chainAt(s.c) / 4, 1) * 6), 6)]]] },
  protons: { text: "电子对经过时,每个复合体把质子从基质泵到膜间隙的数量。", facts: () => [["每个 NADH", `${M.H_NADH}`], ["每个琥珀酸", `${M.H_SUCC}`]] },
  poison: { text: "氰化物卡住了复合体 IV。电子停在细胞色素 c 上,任何地方都没有质子被泵出。", facts: () => [] },
  gradient: { text: "膜外的质子比膜内多,而且膜外带正电:两者都把质子推回基质。", facts: () => [['ΔpH', `${M.PMF.dpH}`], ["Δψ", `${M.PMF.dpsi} V`]] },
  pmfparts: { text: "把一个质子移回膜内的自由能,拆成浓度部分和电压部分。", facts: () => [["ΔpH 部分", `${M.dGchem.toFixed(1)} kJ/mol`], ["Δψ 部分", `${M.dGelec.toFixed(1)} kJ/mol`], ['total', `${M.dGH.toFixed(1)} kJ/mol`]] },
  synmembrane: { text: "内膜,以及嵌在其中的质子通道 Fo。", facts: () => [] },
  rotor: { text: "c 环和 γ 轴一起转动。γ 的弯曲部分把每个 β 位点推向下一种构象。", facts: () => [["c 亚基", `${M.SYN.c}`], ["每圈 H⁺", `${M.SYN.c}`]] },
  f1: { text: "F₁ 头部:三个 α 亚基和三个 β 亚基。浅色:开放;浅蓝:松弛,结合 ADP + Pᵢ;深蓝:紧密,正在合成 ATP。", facts: () => [["每转一圈产生的 ATP", `${M.SYN.perTurn}`]] },
  hplus: { text: "质子顺梯度流回,每个质子使环转过一个 c 亚基。", facts: () => [["每个 ATP", `about ${M.hPerATP.toFixed(1)}`]] },
  atp: { text: "ATP 从开放位点释放。", facts: () => [] },
  sources: { text: "一个葡萄糖产生的全部 ATP,按来源列出,采用苹果酸–天冬氨酸穿梭。", facts: () => [['total', `${M.total(1)}(采用甘油 3-磷酸穿梭时为 ${M.total(2)})`]] },
};
