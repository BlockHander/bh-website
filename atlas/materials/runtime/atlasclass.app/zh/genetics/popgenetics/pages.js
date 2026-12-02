// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count and frequency comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pct = (x, d = 1) => `${(100 * x).toFixed(d)}%`;

export const PAGES = [
  {
    kicker: "第 7 章", title: "群体遗传学与数量遗传学", sub: "群体中的基因,以及程度连续变化的性状",
    body: `
      <p class="lede">孟德尔每次只跟踪一个杂交。群体遗传学则跟踪群体中某个基因的每一个拷贝,并探究是什么使它们的频率从一代到下一代发生变化。</p>
      <p>有四种力量改变频率:突变、迁移、自然选择和遗传漂变。哈迪和温伯格证明,没有这些力量,频率就保持不变。本章先计数等位基因,检验这种平衡,然后逐一加入近交、选择和漂变,最后讲身高这类由许多基因和环境共同决定的性状。</p>`,
    cam: { target: [ST.freq, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'genotypes', look: {}, scene: 'freq',
    fig: "从基因型到等位基因",
  },
  {
    kicker: '7.1', title: "等位基因频率", sub: "计数拷贝",
    body: `
      <p class="lede">遗传学中,<b>种群</b>(群体)是一群相互交配的个体。它的<b>基因库</b>是它们所携带的全部等位基因。MN 血型很适合用来计数:<i>M</i> 和 <i>N</i> 等位基因是共显性的,所以每种基因型都可以直接读出。</p>
      <table class="data">
        <tr><th>基因型</th><th>人数</th><th>基因型频率</th></tr>
        ${['MM', 'MN', 'NN'].map(g => `<tr><td><i>${g}</i></td><td>${M.MN[g]}</td><td>${(M.MN[g] / M.N_PEOPLE).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>在这个假设的 ${M.N_PEOPLE.toLocaleString('en-US')} 人样本中,共有 ${(2 * M.N_PEOPLE).toLocaleString('en-US')} 个等位基因。每个 <i>MM</i> 的人带有两个 <i>M</i>,每个 <i>MN</i> 的人带有一个:</p>
      <p class="eq">p = (2 × ${M.MN.MM} + ${M.MN.MN}) / ${2 * M.N_PEOPLE} = ${M.P_M},   q = 1 − p = ${M.Q_N.toFixed(4)}</p>
      <p>同样,p 等于 <i>MM</i> 的频率加上 <i>MN</i> 频率的一半。图中每个人是一根分成两半的柱,每个等位基因一半;然后这些半柱按等位基因分类。等位基因频率是传给下一代的东西,因为每个配子携带一个等位基因。</p>`,
    cam: { target: [ST.freq, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'alleles', look: {}, scene: 'freq',
    fig: "计数等位基因",
  },
  {
    kicker: '7.2', title: "哈迪–温伯格定律", sub: "p² + 2pq + q² = 1",
    body: `
      <p class="lede">1908 年,G. H. 哈迪和威廉·温伯格各自证明:在随机交配下,等位基因频率自身不会改变,基因型频率在一代之后就稳定在固定比例上。</p>
      <p>如果配子随机相遇,带 <i>A</i> 的卵细胞与带 <i>A</i> 的精子相遇的概率为 p × p。所以基因型为 <b>p²</b> <i>AA</i>、<b>2pq</b> <i>Aa</i> 和 <b>q²</b> <i>aa</i>,它们产生的带 <i>A</i> 的配子又是 p² + pq = p。这在种群很大、交配随机、没有突变、迁移或选择时成立。每一个被打破的假设都是改变频率的一种力量,这正是这条定律作为基线的意义。</p>
      <p>图中把这三个比例对 p 作图。杂合子在 p = ½ 时最多。当一个等位基因很稀有时,它的几乎所有拷贝都在杂合子中。在北欧裔人群中,囊性纤维化约每 ${M.CF.births.toLocaleString('en-US')} 例出生中有 1 例,所以 q² = 1/${M.CF.births.toLocaleString('en-US')},q = ${M.CF_Q},携带者为 2pq = ${pct(M.CF_CARRIER)},约每 ${Math.round(1 / M.CF_CARRIER)} 人中有 1 个:携带者约是患者的 ${Math.round(M.CF_CARRIER / M.CF_Q ** 2)} 倍。</p>
      <p><b>X 连锁基因。</b>男性只有一条 X,所以患病男性的比例就是 q 本身。红绿色盲在欧洲裔男性中约占 ${pct(M.XL.q, 0)};女性需要两个拷贝,所以患病者约为 q² = ${pct(M.XL.q ** 2, 2)}。</p>`,
    cam: { target: [ST.hw, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hwHet', look: {}, scene: 'hw',
    fig: "基因型频率随 p 变化",
  },
  {
    kicker: '7.3', title: "检验哈迪–温伯格平衡", sub: "χ² 检验,一个自由度",
    body: `
      <p class="lede">样本是否符合哈迪–温伯格比例?由样本估计 p,算出期望计数,再用 χ² 与观察计数比较。</p>
      <table class="data">
        <tr><th>基因型</th><th>观察值</th><th>期望值</th><th>(O − E)²/E</th></tr>
        ${['MM', 'MN', 'NN'].map((k, i) => `<tr><td><i>${k}</i></td><td>${M.MN[k]}</td><td>${['Np²', '2Npq', 'Nq²'][i]} = ${M.EXPECTED[k].toFixed(1)}</td><td>${((M.MN[k] - M.EXPECTED[k]) ** 2 / M.EXPECTED[k]).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>χ² = ${M.CHI2.toFixed(2)}。共有三类,但自由度是 3 − 1 − 1 = ${M.DF}:失去一个,是因为计数之和必须等于 N;再失去一个,是因为 p 是从同一数据估计出来的。1 个自由度时 5% 的临界值是 ${M.CRIT},所以样本是吻合的。</p>
      <p>吻合得差,说明有某个假设被打破。杂合子太少,提示有近交,或者样本混入了频率不同的种群(<b>瓦赫伦德效应</b>)。某一种纯合子太少,可能意味着在取样之前对它已有选择作用。</p>`,
    cam: { target: [ST.chi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'expected', look: {}, scene: 'chi',
    fig: "观察值与期望值",
  },
  {
    kicker: '7.4', title: "近交", sub: "亲属之间的交配",
    body: `
      <p class="lede">亲属共有从共同祖先继承来的等位基因,所以他们的孩子更常是纯合子。<b>近交系数</b> F 是一个个体在某个位点上的两个等位基因来源相同(即同一个祖先等位基因的拷贝)的概率。</p>
      <p>求 F 时,要追踪每条环路:从一个亲本向上到共同祖先,再向下到另一个亲本。如果环路上有 n 个人(不算孩子),那么一个等位基因沿着整条环路传下来的概率是 (½)<sup>n</sup>。对于表兄弟姐妹,每条环路上有 ${M.LOOP} 个人,共同祖先有两位祖父母:</p>
      <p class="eq">F = 2 × (½)<sup>${M.LOOP}</sup> = 1/16</p>
      <p>(如果共同祖先本身是近交的,每一项都要乘以 1 + F<sub>A</sub>。)近交使基因型从杂合子转向纯合子,而不改变等位基因频率:</p>
      <p class="eq">P(<i>aa</i>) = q² + Fpq</p>
      <p>对于 q = ${M.INB.q} 的隐性等位基因,随机夫妇的孩子为 <i>aa</i> 的概率是 ${M.pAA(M.INB.q, 0).toFixed(4)};表兄弟姐妹的孩子是 ${M.pAA(M.INB.q, M.F_COUSIN).toFixed(6)},约为前者的 ${M.INB_RATIO.toFixed(1)} 倍。等位基因越稀有,这个比值越大,所以罕见的隐性疾病在亲属的子女中出现得特别多。随之而来的适合度下降称为<b>近交衰退</b>。自交使杂合子每代减半。</p>`,
    cam: { target: [ST.inb, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'loopA', look: {}, scene: 'inb',
    fig: "两条环路,F = 1/16",
  },
  {
    kicker: '7.5', title: "自然选择", sub: "适合度与 q 的变化",
    body: `
      <p class="lede">一个基因型的<b>适合度</b> w 是它对下一代的相对贡献。如果 <i>AA</i>、<i>Aa</i> 和 <i>aa</i> 的适合度分别为 w<sub>AA</sub>、w<sub>Aa</sub>、w<sub>aa</sub>,那么经过一代选择后</p>
      <p class="eq">q′ = (pq w<sub>Aa</sub> + q² w<sub>aa</sub>) / w̄,   w̄ = p² w<sub>AA</sub> + 2pq w<sub>Aa</sub> + q² w<sub>aa</sub></p>
      <p><b>隐性致死</b>(w<sub>aa</sub> = 0)按 q<sub>t</sub> = q₀/(1 + tq₀) 下降。从 ${M.LETHAL.q0} 出发,10 代之后为 ${M.qLethal(10).toFixed(3)},但从 q 减半需要 1/q 代,所以稀有等位基因藏在杂合子中,下降得非常慢。相比之下,显性致死基因一代就消失了。稀有的有害等位基因在新突变与选择之间的平衡处持续存在,对隐性基因约为 q̂ = √(μ/s):μ = 10<sup>−6</sup> 且为致死时为 ${M.Q_MUTSEL}。</p>
      <p><b>杂合子优势</b>(超显性)使两个等位基因都得以保留。适合度为 1 − s、1、1 − t 时,q 稳定在 q̂ = s/(s + t);图中 s = ${M.HETADV.s},t = ${M.HETADV.t},q̂ = ${M.Q_HAT}。教科书上的例子是镰状细胞:在有疟疾的地区,<i>Hb<sup>A</sup>Hb<sup>S</sup></i> 携带者受到保护,不患严重疟疾,而 <i>Hb<sup>S</sup>Hb<sup>S</sup></i> 的人患镰状细胞病,<i>Hb<sup>S</sup></i> 等位基因因此一直很常见。</p>
      <p><b>迁移</b>(基因流)使种群混合:如果每一代中有比例 m 来自频率为 Q 的种群,则 q′ = (1 − m)q + mQ,差值每代缩小为原来的 1 − m 倍。</p>`,
    cam: { target: [ST.sel, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hetAdv', look: {}, scene: 'sel',
    fig: "两类选择",
  },
  {
    kicker: '7.6', title: "遗传漂变", sub: "小种群中的偶然性",
    body: `
      <p class="lede">每一代的等位基因都是上一代的一个样本。在小种群中,样本可以偏离很远,所以频率随机游走:这就是<b>遗传漂变</b>。</p>
      <p>图中运行了 ${M.DRIFT.pops} 个种群,每个种群 ${M.DRIFT.N} 个个体(各有 ${2 * M.DRIFT.N} 个等位基因),都从 p = ${M.DRIFT.p0} 出发,共 ${M.DRIFT.gens} 代。每个种群各自漂变,直到该等位基因<b>固定</b>(p = 1)或<b>丢失</b>(p = 0),此后不再变化。到最后,${M.FIXED} 个固定,${M.LOST} 个丢失,${M.DRIFT.pops - M.FIXED - M.LOST} 个仍在分离。种群彼此分歧,各自失去变异,但它们的平均值仍接近 ${M.DRIFT.p0}:一个等位基因最终被固定的概率就是它当前的频率。一个新的中性突变起始频率为 1/(2N),所以几乎总是丢失;极少数被固定的突变约需 4N 代。</p>
      <p>起作用的是<b>有效种群大小</b> N<sub>e</sub>,它通常小于个体总数。当繁殖的雄性和雌性数目不等时,N<sub>e</sub> = 4N<sub>m</sub>N<sub>f</sub>/(N<sub>m</sub> + N<sub>f</sub>):${M.NE_EX.m} 只雄性和 ${M.NE_EX.f} 只雌性,N<sub>e</sub> = ${M.ne(M.NE_EX.m, M.NE_EX.f)},而不是 ${M.NE_EX.m + M.NE_EX.f}。</p>
      <p><b>奠基者效应</b>是少数个体建立新种群时发生的漂变:埃利伟氏综合征是一种罕见的隐性侏儒症,在兰开斯特郡的老派阿米什人中远为常见,他们是一小群奠基者的后代。<b>瓶颈效应</b>是数量的骤降:北象海豹在 1890 年代被猎杀到可能只剩 20 头,如今种群虽大,遗传变异却极少。</p>`,
    cam: { target: [ST.drift, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'paths', look: {}, scene: 'drift',
    fig: "十个漂变的种群",
  },
  {
    kicker: '7.7', title: "数量性状", sub: "多个基因、遗传力与对选择的响应",
    body: `
      <p class="lede">身高、产量和血压是连续变化的。它们是<b>数量</b>(多基因)性状:由许多基因(每个效应很小)加上环境共同决定。</p>
      <p>1909 年,赫尔曼·尼尔松-埃勒用红色和白色小麦杂交。籽粒颜色受三个基因控制,等位基因的效应可加:n 个这样的基因在 F₂ 中产生 ${M.classes(3)} = 2n + 1 个颜色类别,两个极端各占 (¼)<sup>n</sup> = 1/${1 / M.extreme(3)}。基因更多、再加上一些环境噪声时,各类别就模糊成一条钟形曲线。</p>
      <p>性状的方差分解为 V<sub>P</sub> = V<sub>G</sub> + V<sub>E</sub>,而 V<sub>G</sub> = V<sub>A</sub> + V<sub>D</sub> + V<sub>I</sub>(加性、显性、互作)。<b>广义遗传力</b>为 H² = V<sub>G</sub>/V<sub>P</sub>;<b>狭义</b>遗传力 h² = V<sub>A</sub>/V<sub>P</sub> 是使后代像亲本的那一部分。它可由亲属之间的相似程度估计,例如双胞胎:h² ≈ 2(r<sub>MZ</sub> − r<sub>DZ</sub>)。遗传力属于某一个种群在某一种环境中的情形。它并不能说明两个群体为什么不同。</p>
      <p>育种者用下式预测<b>对选择的响应</b></p>
      <p class="eq">R = h²S</p>
      <p>其中 S 是选择差,即被选中的亲本的平均值高于种群平均值的程度。图中(假设)种群的平均值为 ${M.QT.mean},选取最高的 ${Math.round(M.SHARE * 100)}% 用于繁殖,其平均值为 ${M.QT.sel},所以 S = ${M.S_DIFF};h² = ${M.QT.h2} 时,后代的平均值为 ${M.QT.mean} + ${M.RESP} = ${M.QT.mean + M.RESP}。这类性状背后的基因,通过作图被找到,称为 <b>QTL</b>(数量性状位点);在人类中则通过全基因组关联研究(8.5)找到。</p>`,
    cam: { target: [ST.quant, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'offspring', look: {}, scene: 'quant',
    fig: "R = h²S",
  },
];

export const PLATES = {
  genotypes: { text: "样本中的人,以按人数确定大小的柱表示:MM、MN 和 NN。每根柱的两半是两个等位基因。", facts: () => ['MM', 'MN', 'NN'].map(g => [g, `${M.MN[g]}`]) },
  alleles: { text: "分类后的同样这些等位基因:M(红色)和 N(蓝色)。", facts: () => [['M', `${2 * M.MN.MM + M.MN.MN} / ${2 * M.N_PEOPLE},p = ${M.P_M}`], ['N', `${2 * M.MN.NN + M.MN.MN},q = ${M.Q_N.toFixed(4)}`]] },
  hwHom: { text: "哈迪–温伯格平衡时的纯合子:p² 和 q²。", facts: s => { const p = M.hwP(s.c), f = M.hw(p); return [['p', p.toFixed(2)], ['AA', f.AA.toFixed(3)], ['aa', f.aa.toFixed(3)]]; } },
  hwHet: { text: "杂合子 2pq:p = ½ 时最高,为 ½。", facts: s => { const p = M.hwP(s.c); return [['p', p.toFixed(2)], ["Aa", M.hw(p).Aa.toFixed(3)]]; } },
  observed: { text: "样本中的基因型计数。", facts: () => ['MM', 'MN', 'NN'].map(k => [k, `${M.MN[k]}`]) },
  expected: { text: "哈迪–温伯格根据样本自身的 p 预测的计数。", facts: () => [...['MM', 'MN', 'NN'].map(k => [k, M.EXPECTED[k].toFixed(1)]), ['χ²', `${M.CHI2.toFixed(2)}(df ${M.DF})`]] },
  family: { text: "表兄弟姐妹的婚姻:表亲双方的父母是兄妹(姐弟)。", facts: () => [["他们孩子的 F", '1/16']] },
  loopA: { text: "从一个表亲经祖父到另一个表亲的一条路径:五个人,所以是 (½)⁵。", facts: () => [["环路上的人", `${M.LOOP}`], ['contribution', '1/32']] },
  loopB: { text: "第二条路径,经祖母:又一个 (½)⁵。", facts: () => [["环路上的人", `${M.LOOP}`], ['contribution', '1/32']] },
  lethal: { text: "隐性致死等位基因:aa 从不繁殖,但携带者把它藏了起来。", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.LETHAL_PATH, t).toFixed(3)]]; } },
  hetAdv: { text: "由杂合子优势维持的等位基因,从稀有上升到它的平衡点。", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.HETADV_PATH, t).toFixed(3)], ['q̂', `${M.Q_HAT}`]]; } },
  paths: { text: "每条线是一个种群的等位基因频率:最终固定为红色,丢失为蓝色,仍在分离为灰色。", facts: () => [['fixed', `${M.FIXED}`], ['lost', `${M.LOST}`], ["仍在分离", `${M.DRIFT.pops - M.FIXED - M.LOST}`]] },
  meanLine: { text: "十个种群的平均值,漂变平均而言不会使它移动。", facts: () => [['start', `${M.DRIFT.p0}`]] },
  population: { text: "种群中的性状:一条钟形曲线。", facts: () => [['mean', `${M.QT.mean}`], ["标准差", `${M.QT.sd}`]] },
  selected: { text: "被选中用于繁殖的亲本:所有高于分界线的个体。", facts: () => [['cut-off', M.TRUNC.toFixed(1)], ['share', `${Math.round(M.SHARE * 100)}%`], ["它们的均值", `${M.QT.sel}`], ['S', `${M.S_DIFF}`]] },
  offspring: { text: "它们的后代:只移动了亲本优势的 h²。", facts: () => [['h²', `${M.QT.h2}`], ['R', `${M.RESP}`], ['mean', `${M.QT.mean + M.RESP}`]] },
};
