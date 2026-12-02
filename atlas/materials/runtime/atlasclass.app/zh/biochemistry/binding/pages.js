// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pc = x => `${Math.round(x * 100)}%`;
const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const O = M.O2;
const hbL = M.thHb(O.lungs), hbT = M.thHb(O.tissue), hbE = M.thHb(O.exercise), mbL = M.thMb(O.lungs), mbT = M.thMb(O.tissue);
const p50low = M.p50pH(M.BOHR.pH1), hbTlow = M.thHb(O.tissue, p50low);
const fetT = M.thHb(O.tissue, M.FETAL), fetL = M.thHb(O.lungs, M.FETAL);
const K = M.KD.Kd, L4 = 4 * K;

export const PAGES = [
  {
    kicker: "第 2 章", title: "蛋白质的功能", sub: "结合氧气,一次一个亚基",
    body: `
      <p class="lede">蛋白质所做的大部分事情都从结合开始:一个分子嵌入某个位点,蛋白质把它抓住、搬运或改变它。氧的运输最清楚地展示了结合。</p>
      <p>图中画出了两种氧结合蛋白在氧分压升高时被占满的程度。<b>肌红蛋白</b>(蓝色)在肌肉中储存氧;它是一条链,带一个血红素。<b>血红蛋白</b>(红色)在红细胞中运输氧;它由四条链组成,每条链带一个血红素,而且各亚基之间会相互沟通。</p>
      <p>这种沟通使血红蛋白有了 S 形曲线,而正是 S 形使它能在肺里装上氧,又在组织里放下其中大部分。</p>
      <p>本章一步步建立这个概念:一个结合位点及其解离常数;为什么只有一个位点的蛋白质不能很好地输送;四个亚基如何在低亲和力和高亲和力两种状态之间切换;如何测量协同性;以及酸、CO<sub>2</sub>、BPG、一氧化碳和单个氨基酸的改变,如何都通过这个开关起作用。</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'hb', look: {}, scene: 'curves',
    fig: "结合氧的两种方式",
  },
  {
    kicker: '2.1', title: "一个结合位点", sub: "解离常数与双曲线",
    body: `
      <p class="lede">蛋白质 P 与配体 L 可逆结合:P + L ⇌ PL。平衡时,解离常数 <i>K</i><sub>d</sub> 把三者的浓度联系起来。</p>
      <div class="eq">${tex(String.raw`K_d = \frac{[\mathrm{P}][\mathrm{L}]}{[\mathrm{PL}]}, \qquad \theta = \frac{[\mathrm{PL}]}{[\mathrm{P}]+[\mathrm{PL}]} = \frac{[\mathrm{L}]}{[\mathrm{L}] + K_d}`)}</div>
      <p><i>θ</i>(theta)是被占据的结合位点所占的分数。当 [L] = <i>K</i><sub>d</sub> 时,<i>θ</i> = ½:<b><i>K</i><sub>d</sub> 就是使一半位点被占据的配体浓度</b>。<i>K</i><sub>d</sub> 越小,结合越紧(亲和力越高)。</p>
      <p>这条曲线是<b>双曲线</b>。它起初上升很陡,随着位点用尽而趋于平缓:从半满到 90% 满,需要 <i>K</i><sub>d</sub> 的 9 倍,而最后几个位点只有在 [L] 很高时才会被占满。</p>
      <p><b>例题。</b>图中的蛋白质(假设的)<i>K</i><sub>d</sub> = ${K} µM。当 [L] = ${L4} µM 时,<i>θ</i> = ${L4}/(${L4} + ${K}) = ${f2(M.theta(L4, K))}:有 ${pc(M.theta(L4, K))} 的位点被占据。</p>
      <p>对于 O<sub>2</sub> 这样的气体,浓度用分压 <i>p</i>O<sub>2</sub> 来衡量,半饱和时的压力称为 P<sub>50</sub>。</p>`,
    cam: { target: [ST.kd, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'kd', look: {}, scene: 'kd',
    fig: "占满一个位点",
  },
  {
    kicker: '2.2', title: "储存氧与运输氧", sub: "为什么双曲线不能完成输送",
    body: `
      <p class="lede">载体必须在氧充足的地方结合氧,在氧稀缺的地方释放氧。只有一个位点、曲线为双曲线的蛋白质,只能做到其中一件,做不到两件。</p>
      <p>在肺中,<i>p</i>O<sub>2</sub> 约为 ${O.lungs} torr(${f1(O.lungs * M.TORR_KPA)} kPa);在静息的组织中约为 ${O.tissue} torr;在剧烈运动的肌肉中,可降到 ${O.exercise}。</p>
      <table class="data">
        <tr><th></th><th>P<sub>50</sub>(torr)</th><th>肺中的 <i>θ</i></th><th>组织中的 <i>θ</i></th><th>输送量</th></tr>
        <tr><td>肌红蛋白</td><td>${O.mbP50}</td><td>${pc(mbL)}</td><td>${pc(mbT)}</td><td>${pc(mbL - mbT)}</td></tr>
        <tr><td>血红蛋白</td><td>${O.hbP50}</td><td>${pc(hbL)}</td><td>${pc(hbT)}</td><td>${pc(hbL - hbT)}</td></tr>
      </table>
      <p>肌红蛋白结合得非常紧,在组织中仍几乎是满的,几乎不会输送任何氧。这正适合它的工作:在肌肉细胞内保存一份氧储备,只有当肌肉严重缺氧时才释放。</p>
      <p>血红蛋白的曲线是<b>S 形</b>(sigmoid),在组织与肺之间的范围内最陡。它离开肺时饱和度为 ${pc(hbL)},在静息组织中释放其 ${pc(hbL - hbT)} 的氧。在工作的肌肉中,${O.exercise} torr 时,它只有 ${pc(hbE)} 饱和,所以输送了 ${pc(hbL - hbE)}:曲线的陡峭部分会自动响应需求。</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'delivered', look: {}, scene: 'curves',
    fig: "肌红蛋白与血红蛋白",
  },
  {
    kicker: '2.3', title: "协同性", sub: "四个亚基,两种状态",
    body: `
      <p class="lede">血红蛋白的四个亚基一起在两种形状之间切换。在一个血红素上结合氧,会使其他血红素更容易结合:这就是<b>正协同性</b>。</p>
      <p>血红蛋白是四聚体,由两条 α 链(${M.HB.alpha} 个残基)和两条 β 链(${M.HB.beta} 个)组成,排成两个 αβ 二聚体。每条链的折叠方式与肌红蛋白相似,并带有一个血红素:卟啉环中的一个 Fe<sup>2+</sup> 离子,可结合一个 O<sub>2</sub>。</p>
      <ul>
        <li><b>T 态</b>(紧张态)亲和力低。它由亚基之间的盐桥稳定,在没有结合氧时占优势。</li>
        <li><b>R 态</b>(松弛态)亲和力高。O<sub>2</sub> 结合后,铁移入环所在的平面,并带动一个组氨酸及其螺旋一起移动。这使 T 态的盐桥受到应变;一个 αβ 二聚体相对另一个转动约 15°,整个四聚体转变为 R 态。</li>
      </ul>
      <p>图中,第一个 O<sub>2</sub> 很难结合到 T 态分子上;随着第二个和第三个结合,二聚体发生转动,其余已处于 R 态的血红素很快被占满。氧离开时,过程相反。结果是一条曲线:在低 <i>p</i>O<sub>2</sub> 时平坦,在中间陡峭,接近全满时又变平坦。</p>
      <p>有两种模型来描述它:<b>协同</b>(MWC)模型,四个亚基同时切换;以及<b>序贯</b>模型,每个亚基在结合时各自改变,并推动邻近的亚基。血红蛋白的行为大体上、但并不完全符合协同模型的预测。</p>`,
    cam: { target: [ST.tr, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'dimer1', look: {}, scene: 'tr',
    fig: "氧结合时由 T 态变为 R 态",
  },
  {
    kicker: '2.4', title: "测量协同性", sub: "希尔方程",
    body: `
      <p class="lede">希尔方程只多用一个数,即希尔系数 <i>n</i><sub>H</sub>,就能拟合 S 形的结合曲线,并把它变成一条直线。</p>
      <div class="eq">${tex(String.raw`\theta = \frac{p\mathrm{O_2}^{\,n_H}}{p\mathrm{O_2}^{\,n_H} + \mathrm{P_{50}}^{\,n_H}} \quad\Longrightarrow\quad \log\frac{\theta}{1-\theta} = n_H \log p\mathrm{O_2} - n_H \log \mathrm{P_{50}}`)}</div>
      <p>这样作图(称为<b>希尔图</b>),结合就是一条斜率为 <i>n</i><sub>H</sub> 的直线,在 log P<sub>50</sub> 处与零相交。</p>
      <ul>
        <li><i>n</i><sub>H</sub> = 1:没有协同性,为双曲线。肌红蛋白即是如此。</li>
        <li><i>n</i><sub>H</sub> &gt; 1:正协同性。血红蛋白的约为 ${O.n}。</li>
        <li><i>n</i><sub>H</sub> &lt; 1:负协同性,结合一个配体会使下一个更难结合。</li>
      </ul>
      <p><i>n</i><sub>H</sub> 不会超过位点数(血红蛋白为 4),只有四个位点同时结合时才会达到。${O.n} 意味着协同性很强但并不完全。实测的血红蛋白曲线在两端会弯向斜率 1,因为那里蛋白质几乎完全处于 T 态或 R 态;图中画的是理想化的希尔直线。</p>
      <p><b>例题。</b>把 <i>p</i>O<sub>2</sub> 提高到 10 倍,对血红蛋白来说 <i>θ</i>/(1 − <i>θ</i>) 乘以 10<sup>${O.n}</sup> ≈ ${Math.round(10 ** O.n)},而对肌红蛋白只乘以 10。</p>`,
    cam: { target: [ST.hill, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hillHb', look: {}, scene: 'hill',
    fig: "希尔图",
  },
  {
    kicker: '2.5', title: "调节曲线", sub: "H⁺、CO₂ 与 BPG",
    body: `
      <p class="lede">结合在血红蛋白其他位置(而不是血红素处)的分子,会使它的曲线移动。它们是<b>别构</b>调节物,而且都有利于 T 态。</p>
      <p><b>玻尔效应。</b>工作中的组织产生 CO<sub>2</sub> 和酸。H<sup>+</sup> 使少数几个组氨酸质子化,随后形成 T 态的盐桥;CO<sub>2</sub> 以氨基甲酸酯的形式结合在链的氨基端,又增加了一些盐桥。两者都降低亲和力,使曲线恰在需要氧的地方右移。在全血中,pH 每下降 1,log P<sub>50</sub> 约升高 ${-M.BOHR.coef}:</p>
      <div class="eq">${tex(String.raw`\mathrm{P_{50}}(\mathrm{pH}\ ${M.BOHR.pH1}) = ${O.hbP50} \times 10^{${-M.BOHR.coef} \times ${f1(M.BOHR.pH0 - M.BOHR.pH1)}} = ${f1(p50low)}\ \text{torr}`)}</div>
      <p>在 ${O.tissue} torr 时,这使血红蛋白的饱和度从 ${pc(hbT)} 降到 ${pc(hbTlow)}:仅靠酸,就多释放了 ${pc(hbT - hbTlow)} 的氧。</p>
      <p><b>BPG。</b>2,3-二磷酸甘油酸结合在 T 态血红蛋白的中央空腔里,位于 β 链之间,把它固定在 T 态。没有 BPG 时,血红蛋白的 P<sub>50</sub> 约为 ${M.STRIPPED} torr,结合得太紧,什么也输送不了。在高海拔处,红细胞会制造更多 BPG,使曲线进一步右移。</p>
      <p><b>胎儿血红蛋白</b>用 γ 链取代 β 链。它们与 BPG 结合较弱,所以胎儿血液的 P<sub>50</sub> 约为 ${M.FETAL} torr,而母亲的为 ${O.hbP50}:在 ${O.tissue} torr 时,胎儿血红蛋白会达到 ${pc(fetT)} 饱和,而母亲的是 ${pc(hbT)},于是氧穿过胎盘,从母亲传给胎儿。</p>`,
    cam: { target: [ST.bohr, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'shifted', look: {}, scene: 'bohr',
    fig: "曲线右移",
  },
  {
    kicker: '2.6', title: "结合出错时", sub: "一氧化碳与镰状细胞病",
    body: `
      <p class="lede">因为血红蛋白的功能依赖于两种状态和一个血红素,所以其中任何一处的微小改变都会造成很大的危害。</p>
      <p><b>一氧化碳</b>与血红素铁的结合,比 O<sub>2</sub> 紧约 ${M.CO_X} 倍。结合了 CO 的血红素会把四聚体的其余部分推向 R 态,于是其余的血红素牢牢抓住自己的氧。携带 CO 的血红蛋白不仅携带的氧更少,而且释放的氧也更少:它的曲线左移,并失去 S 形。</p>
      <p><b>镰状细胞病</b>源于 β 链上的一处改变:第 ${M.HB.sickle} 位残基,谷氨酸(带电),变成缬氨酸(非极性)。在脱氧血红蛋白中,缬氨酸形成一块黏性的疏水斑,正好嵌入相邻分子上的一个口袋。这些分子连成长纤维,把红细胞撑成僵硬的镰刀形,堵塞小血管,并被提前破坏。</p>
      <p>带有该等位基因一个拷贝的携带者(镰状细胞性状)基本健康,并且能抵抗严重疟疾,所以这个等位基因在疟疾流行的地方很常见。</p>
      <p>这两个例子体现了本章的一个主题:蛋白质的功能来自它的形状,以及这种形状可以改变的方式。</p>`,
    cam: { target: [ST.tr, 0, 0], az: 20, el: 10, dist: 30 }, lit: 'dimer2', look: {}, scene: 'tr',
    fig: "血红蛋白的两个二聚体",
  },
];

export const PLATES = {
  hyper: { text: "随着配体浓度升高,被占据位点的比例:一条始终不会完全达到 1 的双曲线。", facts: s => { const L = M.kdL(s.c); return [['[L]', `${f1(L)} µM`], ['θ', f2(M.theta(L, K))]]; } },
  kd: { text: "Kd:曲线穿过半满的位置。Kd 越小,结合越紧。", facts: () => [["Kd(假设值)", `${K} µM`]] },
  proteins: { text: "该蛋白质的 10 个分子。任一时刻,其中比例为 θ 的分子的位点上有配体。", facts: s => [['filled', `10 个中有 ${Math.round(M.theta(M.kdL(s.c), K) * 10)} 个`]] },
  ligand: { text: "配体,来来去去。结合是可逆的:同一个分子不会一直结合着。", facts: () => [] },
  mb: { text: "肌红蛋白:高亲和力,双曲线。在体内任何氧压下几乎都是满的。", facts: () => [['P50', `${O.mbP50} torr`], ["30 torr 时的 θ", pc(mbT)]] },
  hb: { text: "血红蛋白:亲和力较低,S 形。在肺中是满的,在组织中约为半满。", facts: () => [['P50', `${O.hbP50} torr`], ['nH', `${O.n}`], ["30 torr 时的 θ", pc(hbT)]] },
  sites: { text: "两个关键的压力:富氧的肺和缺氧的组织。", facts: () => [['lungs', `${O.lungs} torr`], ["静息组织", `${O.tissue} torr`], ["工作中的肌肉", `${O.exercise} torr`]] },
  delivered: { text: "血红蛋白一趟卸下的氧:它在肺中的 θ 减去在组织中的 θ。", facts: () => [['hemoglobin', pc(hbL - hbT)], ['myoglobin', pc(mbL - mbT)]] },
  dimer1: { text: "一个 αβ 二聚体。由 T 态转为 R 态时,它相对另一个二聚体转动约 15°。", facts: s => [["已结合 O₂", `${M.bound(s.c)} / 4`], ['state', M.rState(s.c) > 0.5 ? 'R' : 'T']] },
  dimer2: { text: "另一个 αβ 二聚体。镰状细胞血红蛋白的每条 β 链在第 6 位上是缬氨酸,而不是谷氨酸。", facts: () => [["α 链", `${M.HB.alpha} residues`], ["β 链", `${M.HB.beta} residues`]] },
  oxygen: { text: "每个 O₂ 结合一个血红素铁,铁仍保持 Fe²⁺。每结合一个,下一个就更容易。", facts: s => [["现已结合", `${M.bound(s.c)}`]] },
  hillMb: { text: "希尔图上的肌红蛋白:斜率 1。", facts: () => [['nH', '1']] },
  hillHb: { text: "希尔图上的血红蛋白:斜率 nH,在 log P50 处与零相交。", facts: () => [['nH', `${O.n}`], ["log P50", Math.log10(O.hbP50).toFixed(2)]] },
  ph74: { text: "动脉血中的血红蛋白,pH 7.4。", facts: () => [['P50', `${O.hbP50} torr`]] },
  shifted: { text: "pH 下降时的同一种血红蛋白。H⁺ 使 T 态稳定,所以曲线向右滑动。", facts: s => { const pH = M.pHNow(s.c); return [['pH', f2(pH)], ['P50', `${f1(M.p50pH(pH))} torr`], ["30 torr 时的 θ", pc(M.thHb(O.tissue, M.p50pH(pH)))]]; } },
  fetal: { text: "胎儿血红蛋白(α₂γ₂):与 BPG 结合较弱,所以比母亲的血红蛋白更紧地抓住氧。", facts: () => [['P50', `约 ${M.FETAL} torr`]] },
  tissueLine: { text: "静息组织,这种移动在这里最为重要。", facts: () => [['pO₂', `${O.tissue} torr`]] },
};
