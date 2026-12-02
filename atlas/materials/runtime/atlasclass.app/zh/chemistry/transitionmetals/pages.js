// The chapter, page by page (IB Chemistry Structure 3.1, HL: transition elements): text on the left, and for the figure
// on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = el => M.P3.find(p => p.el === el), D = el => M.DROW.find(d => d.el === el);
const H2O = M.CR[1], NH3 = M.CR[2];
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} \\times 10^{${e}}`; };
const E575 = M.H_PLANCK * M.C_LIGHT / (H2O.nm * 1e-9);

export const PAGES = [
  {
    kicker: "第 12 章", title: "过渡元素", sub: "亚层、配合物与颜色",
    body: `
      <p class="lede">过渡元素是 d 区的金属，其原子或离子的 d 亚层部分充满。这一个特征解释了为什么它们有多种氧化态、形成配离子、生成有色化合物并且常常有磁性。</p>
      <p>在图中，一个铜(II)离子聚集了六个水分子，每个水分子向它给出一对电子。然后四个氯离子取而代之，接着一个银离子带上两个氨分子：三种配离子，三种形状。</p>
      <p>本章面向 IB Chemistry 高级水平，先从第一电离能中亚层存在的证据讲起，然后追随 d 区的第一行：它的电子构型、它的氧化态、它的配离子，这些配合物为什么有颜色，以及为什么其中一些会被吸入磁场。</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'coordBonds', look: {}, scene: 'cplx',
    fig: "三种配离子",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "电离能的下降", sub: "亚层存在的证据",
    body: `
      <p class="lede">在第 3 周期中，第一电离能上升，因为核电荷增大而被移走的电子仍在同一个电子层。但它下降了两次：从镁到铝，以及从磷到硫。</p>
      <p><b>Mg → Al</b>(${P("Mg").ie} → ${P('Al').ie} kJ mol<sup>−1</sup>,下降 ${M.DIPS.Al})。镁的外层电子是 3s<sup>2</sup>;铝被移走的第一个电子是 3p<sup>1</sup>。3p 亚层的能量比 3s 高，而且 3p 电子部分被 3s 电子屏蔽，所以更容易被移走。</p>
      <p><b>P → S</b>(${P('P').ie} → ${P('S').ie} kJ mol<sup>−1</sup>,下降 ${M.DIPS.S})。磷是 3p<sup>3</sup>,每个 3p 轨道中各有一个电子。硫的第四个 3p 电子必须与已被占据的轨道中的电子配对。成对电子之间的排斥使它更容易被移走。</p>
      <p>如果一个电子层只是单一的能级，这两处下降就都不会发生。它们是电子层分为<b>亚层</b>(s、p、d……),且每个亚层是一组各容纳两个电子的轨道的证据。同样的规律也出现在第 2 周期中，从 Be 到 B,以及从 N 到 O。</p>`,
    cam: { target: [ST.ie, 0.2, 0], az: 0, el: 6, dist: 28 }, lit: 'dips', look: {}, scene: 'ie',
    fig: "第 3 周期：上升，有两处下降",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "d 区的第一行", sub: "在 4s 之后填充 3d",
    body: `
      <p class="lede">从钪(<i>Z</i> = 21)到锌(<i>Z</i> = 30),电子在 4s 填满之后进入 3d 亚层:Sc 为 [Ar] 3d<sup>1</sup> 4s<sup>2</sup>,一直到 Zn 为 [Ar] 3d<sup>10</sup> 4s<sup>2</sup>。</p>
      <p>有两个原子打破了这一规律。铬是 ${M.config(D("Cr"))},而不是 3d<sup>4</sup> 4s<sup>2</sup>;铜是 ${M.config(D("Cu"))},而不是 3d<sup>9</sup> 4s<sup>2</sup>。由于 3d 和 4s 的能量非常接近，半充满或全充满的 3d 亚层给出能量更低的排布。</p>
      <p>当这些原子形成离子时,<b>4s 电子先失去</b>,因为一旦 3d 被占据,4s 就是能量更高的外层亚层:</p>
      <div class="eq">${tex(String.raw`\text{Fe: [Ar]}\,3d^6\,4s^2 \;\rightarrow\; \text{Fe}^{2+}\text{: [Ar]}\,3d^6 \;\rightarrow\; \text{Fe}^{3+}\text{: [Ar]}\,3d^5`)}</div>
      <p>所以第一行的离子只是 3d 电子数不同，而这个数 d<sup><i>n</i></sup> 决定它们的颜色和磁性。</p>`,
    cam: { target: [ST.dblock, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'dBoxes', look: {}, scene: 'dblock',
    fig: "从钪到锌",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "什么是过渡元素", sub: "未充满的 d 亚层",
    body: `
      <p class="lede"><b>过渡元素</b>的原子或其某种常见离子中有一个不完整的 d 亚层。</p>
      <p>钪(3d<sup>1</sup>)凭它的原子符合条件，尽管它唯一的离子 Sc<sup>3+</sup> 没有 d 电子。锌则不符合：它的原子是 3d<sup>10</sup> 4s<sup>2</sup>,它唯一的离子 Zn<sup>2+</sup> 是 3d<sup>10</sup>。锌的化合物是白色的，而且锌只有一种氧化态。</p>
      <p>不完整的 d 亚层赋予它们特有的性质:</p>
      <ul><li><b>可变的氧化态</b>(下一页);</li>
      <li><b>配离子</b>,配体与金属离子成键;</li>
      <li><b>有色化合物</b>,来自分裂后的 d 轨道之间的电子跃迁;</li>
      <li><b>催化活性</b>:哈伯法中的 Fe,接触法中的 V<sub>2</sub>O<sub>5</sub>,氢化中的 Ni,分解 H<sub>2</sub>O<sub>2</sub> 的 MnO<sub>2</sub>;</li>
      <li><b>磁性</b>,来自未成对的 d 电子。</li></ul>
      <p>像其他金属一样，它们也密度大、硬度高、熔点高，有来自 4s 和 3d 两者的离域电子。</p>`,
    cam: { target: [ST.dblock + 1.0, -0.8, 0], az: 0, el: 6, dist: 20 }, lit: 'zinc', look: {}, scene: 'dblock',
    fig: "锌，例外",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "可变氧化态", sub: "4s 和 3d 电子，能量接近",
    body: `
      <p class="lede">4s 和 3d 亚层的能量很接近，所以过渡元素可以失去不同数目的电子，形成稳定的离子或化合物：它有多种氧化态。</p>
      <p>它们全都有 +2 价，来自失去两个 4s 电子(钪除外，它总是 +3)。从钪到锰，最高氧化态等于 4s 和 3d 电子的总数:Sc +3,Ti +4,V +5,Cr +6,Mn +7。过了锰之后，不断增大的核电荷把 3d 电子束缚得更紧，常见的最高氧化态随之下降。</p>
      <p>高氧化态通常出现在氧化物和含氧酸根中，此时金属与氧成键:MnO<sub>4</sub><sup>−</sup> 中的 Mn 是 +7,Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> 中的 Cr 是 +6。</p>
      <p><b>例子。</b>在 KMnO<sub>4</sub> 中:K 是 +1,每个 O 是 −2,所以</p>
      <div class="eq">${tex(String.raw`+1 + x + 4(-2) = 0 \quad\Rightarrow\quad x = +7`)}</div>`,
    cam: { target: [ST.ox, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'ox',
    fig: "氧化态,Sc 到 Zn",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "配离子", sub: "配体与配位键",
    body: `
      <p class="lede"><b>配离子</b>是中心金属离子与周围称为<b>配体</b>的分子或离子成键形成的。每个配体都有一对孤对电子，把它给予金属离子的一个空轨道，形成一个<b>配位键</b>(一种配位共价键)。</p>
      <p>配体是路易斯碱，金属离子是路易斯酸。常见的配体:H<sub>2</sub>O、NH<sub>3</sub>、Cl<sup>−</sup>、OH<sup>−</sup>、CN<sup>−</sup>。</p>
      <p><b>配位数</b>是与金属离子形成的配位键的数目。它决定形状:6 是八面体，如 [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>;4 是四面体或平面正方形，如 [CuCl<sub>4</sub>]<sup>2−</sup>;2 是直线形，如 [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>。</p>
      <p>配合物上的电荷是金属离子的电荷加上配体的电荷。<b>例子。</b>[Fe(CN)<sub>6</sub>]<sup>3−</sup>:</p>
      <div class="eq">${tex(String.raw`x + 6(-1) = -3 \quad\Rightarrow\quad x = +3`)}</div>
      <p>所以它含有铁(III)。在 [CuCl<sub>4</sub>]<sup>2−</sup> 中,${M.CPLX[1].charge} = <i>x</i> + 4(−1),所以铜是 +${M.oxOf(M.CPLX[1])},和 [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> 中一样，那里的水配体是中性的。</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'metalIon', look: {}, scene: 'cplx',
    fig: "配体进入，配体离开",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "d 轨道的分裂", sub: "配体造成两个能级",
    body: `
      <p class="lede">在自由离子中，五个 d 轨道的能量相同。在配合物中，配体的电子对排斥 d 电子，而且对有些轨道的排斥比对其他轨道更强，所以 d 轨道<b>分裂</b>成两个能级。</p>
      <p>在八面体配合物中，两个轨道正对着配体，能量升高；三个轨道指向配体之间，能量降低。两个能级之间的间隔是分裂能 Δ<sub>o</sub>。</p>
      <p>如果较低的能级上有电子而较高的能级上有空位，电子可以通过吸收一个能量与这个间隔相符的光子而被激发:<i>E</i> = <i>hc</i>/λ。图中显示的是 Cr<sup>3+</sup>(d<sup>3</sup>)。</p>
      <p><b>例子。</b>[Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> 在约 ${f(H2O.nm)} nm 处吸收最强:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \frac{(6.63\times10^{-34})(3.00\times10^{8})}{${f(H2O.nm)}\times10^{-9}} = ${sci(E575)}\ \text{J} \\ \Delta_o &= ${sci(E575)} \times 6.02\times10^{23} = ${f(M.kJ(H2O.nm))}\ \text{kJ mol}^{-1}\end{aligned}`)}</div>
      <p>没有 d 电子的离子(Sc<sup>3+</sup>,d<sup>0</sup>)或 d 亚层全充满的离子(Zn<sup>2+</sup>、Cu<sup>+</sup>,d<sup>10</sup>)不能发生这种跃迁，所以它们的化合物是无色或白色的。</p>`,
    cam: { target: [ST.split - 3.2, 0, 0], az: 0, el: 6, dist: 18 }, lit: 'gap', look: {}, scene: 'split',
    fig: "五个轨道变成两个能级",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "配合物的颜色", sub: "吸收了什么，看到了什么",
    body: `
      <p class="lede">配合物吸收能量与 Δ<sub>o</sub> 相符的那个波长的光。我们看到的颜色是剩下的光：被吸收颜色的<b>互补色</b>,在色轮上与它相对。</p>
      <p>[Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> 在约 ${f(H2O.nm)} nm 处吸收，处于黄色区域，所以它的溶液看起来是紫色。[Cr(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> 在约 ${f(NH3.nm)} nm 处吸收，处于蓝色区域，所以它看起来是橙黄色。[Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> 在橙色和红色区域吸收，这就是为什么铜(II)溶液是蓝色的。</p>
      <p>色轮上的对应关系：红与绿、橙与蓝、黄与紫。更大的分裂意味着更高能量的光子、被吸收的波长更短，而所看到的颜色更偏向红–橙–黄一侧。</p>
      <p>只有可见光范围内的光，大约 400 到 700 nm,与颜色有关。当分裂大到吸收移入紫外区时，如 [Cr(CN)<sub>6</sub>]<sup>3−</sup> 约在 ${f(M.CR[3].nm)} nm 处，只有紫色的边缘被吸收，化合物看起来是淡黄色。</p>`,
    cam: { target: [ST.split + 2.5, -0.5, 0], az: 0, el: 6, dist: 18 }, lit: 'wheel', look: {}, scene: 'split',
    fig: "被吸收的与看到的",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "光谱化学序列", sub: "是什么决定分裂的大小",
    body: `
      <p class="lede">分裂能，也就是颜色，取决于三样东西：金属、它的氧化态和配体。</p>
      <ul><li><b>金属:</b>不同的核电荷和 d 轨道大小，给出不同的分裂。</li>
      <li><b>氧化态:</b>更高的电荷把配体拉得更近，所以它们对 d 电子的排斥更强，分裂更大。配体相同时,Fe<sup>3+</sup> 配合物的分裂比 Fe<sup>2+</sup> 的更大。</li>
      <li><b>配体:</b>电荷密度更高的配体，或能与 d 轨道有更强相互作用的配体，使 d 轨道分裂得更大。</li></ul>
      <p><b>光谱化学序列</b>把配体从弱场(Δ 小)排到强场(Δ 大):</p>
      <div class="eq">${tex(String.raw`\text{I}^- < \text{Br}^- < \text{S}^{2-} < \text{Cl}^- < \text{F}^- < \text{OH}^- < \text{H}_2\text{O} < \text{SCN}^- < \text{NH}_3 < \text{CN}^- < \text{CO}`)}</div>
      <p>图中依次给 Cr<sup>3+</sup> 配上六个同种配体，沿序列:F<sup>−</sup>、H<sub>2</sub>O、NH<sub>3</sub>、CN<sup>−</sup>。Δ<sub>o</sub> 从 ${f(M.kJ(M.CR[0].nm))} 增大到 ${f(M.kJ(M.CR[3].nm))} kJ mol<sup>−1</sup>,被吸收的波长从约 ${f(M.CR[0].nm)} nm 缩短到 ${f(M.CR[3].nm)} nm。</p>
      <p>更换配体会改变颜色：向蓝色的 [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> 中加入氨，得到深蓝紫色的 [Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup>,因为 NH<sub>3</sub> 使 d 轨道分裂得比 H<sub>2</sub>O 更大。</p>`,
    cam: { target: [ST.split - 1.3, -0.1, 0], az: 0, el: 6, dist: 29 }, lit: 'levels', look: {}, scene: 'split',
    fig: "逐个配体比较",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "磁学", sub: "未成对电子",
    body: `
      <p class="lede">每个电子都像一块微小的磁铁。成对时，两个自旋方向相反，相互抵消。带有<b>未成对</b>电子的原子或离子有净磁矩。</p>
      <p><b>顺磁性</b>物质有未成对电子，会被吸入磁场；未成对电子越多，吸力越强。<b>抗磁性</b>物质的所有电子都成对，会被磁场轻微推出。</p>
      <p>要数未成对的 d 电子，先把五个 d 轨道各填一个电子，再配对(洪特规则，适用于这里的高自旋配合物)。Mn<sup>2+</sup>(d<sup>5</sup>)有 5 个未成对电子，是最多的;Fe<sup>2+</sup>(d<sup>6</sup>)有 4 个;Cu<sup>2+</sup>(d<sup>9</sup>)有 1 个。Sc<sup>3+</sup>(d<sup>0</sup>)和 Zn<sup>2+</sup>(d<sup>10</sup>)没有未成对电子，是抗磁性的。</p>
      <p>铁、钴和镍是<b>铁磁性</b>的：相邻原子的未成对电子在称为磁畴的区域内排成一致，所以这些金属可以被永久磁化。铁磁性属于固体；顺磁性则属于单个的原子或离子。</p>`,
    cam: { target: [ST.magnet - 0.2, 0.4, 0], az: 0, el: 6, dist: 25 }, lit: 'sample', look: {}, scene: 'magnet',
    fig: "被未成对电子吸引",
  },
];

const tn = (s, k) => M.tOf(s, k);
export const PLATES = {
  ieGraph: { text: "第 3 周期元素的第一电离能，来自数据手册。", facts: () => M.P3.map(p => [p.el, `${p.ie} kJ/mol`]) },
  dips: { text: "两次下降:3p 电子的能量比 3s 高(Mg → Al);成对的 3p 电子被它的伙伴排斥(P → S)。", facts: () => [["Mg → Al", `−${M.DIPS.Al} kJ/mol`], ["P → S", `−${M.DIPS.S} kJ/mol`]] },
  ieMarker: { text: "标记当前所在的元素。", facts: s => { const p = M.P3[M.ieNow(tn(s, 'ie'))]; return [['element', p.el], ["第一电离能", `${p.ie} kJ/mol`], ["外层电子", `3s${p.s > 1 ? '²' : '¹'}${p.p ? ` 3p${'¹²³⁴⁵⁶'[p.p - 1]}` : ''}`]]; } },
  ieBoxes: { text: "当前元素的 3s 和 3p 轨道。红色电子是它的第一电离所移走的那个。", facts: () => [['3s', "一个轨道"], ['3p', "三个轨道，先各填一个电子"]] },
  tiles: { text: "d 区的第一行，从钪到锌。", facts: () => [['Z', "21 到 30"]] },
  dMarker: { text: "标记当前所在的元素。", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['element', `${d.el},Z = ${d.Z}`], ['configuration', M.config(d)]]; } },
  dBoxes: { text: "原子的 4s 和 3d 轨道。在铬和铜中，一个 4s 电子(红色)移入了 3d。", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['4s', String(d.s)], ['3d', String(d.d)]]; } },
  zinc: { text: "锌：原子中和 Zn²⁺ 中都是 3d¹⁰。没有不完整的 d 亚层，所以它不是过渡元素。", facts: () => [['Zn²⁺', "[Ar] 3d¹⁰"], ['compounds', 'white']] },
  oxStates: { text: "各元素常见的正氧化态。", facts: () => M.DROW.map(d => [d.el, M.OX[d.el].map(o => `+${o}`).join(', ')]) },
  oxMax: { text: "最高的常见氧化态：每一步升高 1,直到锰的 +7(用掉全部七个 4s 和 3d 电子),然后下降。", facts: () => [["Mn", "MnO₄⁻ 中为 +7"]] },
  oxMarker: { text: "当前的元素，其氧化态用红色表示。", facts: s => { const d = M.DROW[M.dNow(tn(s, 'ox'))]; return [['element', d.el], ['states', M.OX[d.el].map(o => `+${o}`).join(', ')]]; } },
  metalIon: { text: "中心金属离子。它把电子对接受进空轨道：一种路易斯酸。", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [['ion', `${C.metal}, +${M.oxOf(C)}`]]; } },
  coordBonds: { text: "配位(配价)键：每个键的两个电子都来自配体的孤对电子。", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [["当前的键", String(C.n)]]; } },
  lig_oct: { text: "六个水配体，八面体:[Cu(H₂O)₆]²⁺。", facts: () => [["配位数", '6'], ['charge', "2+(水是中性的)"]] },
  lig_tet: { text: "四个氯配体，四面体:[CuCl₄]²⁻。", facts: () => [["配位数", '4'], ['charge', '+2 + 4(−1) = 2−']] },
  lig_lin: { text: "两个氨配体，直线形:[Ag(NH₃)₂]⁺。", facts: () => [["配位数", '2'], ['charge', '1+']] },
  freeIon: { text: "在自由离子中，五个 d 轨道的能量相同。", facts: () => [] },
  levels: { text: "在八面体配合物中：三个较低的轨道(t₂g)和两个较高的轨道(e_g)。", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['complex', R.html.replace(/<[^>]+>/g, '')], ['ligand', R.lig]]; } },
  gap: { text: "分裂能 Δo,由配体决定。", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [["Δo", `${M.kJ(R.nm).toFixed(0)} kJ/mol`], ['wavenumber', `${R.wn} cm⁻¹`]]; } },
  dElectrons: { text: "Cr³⁺ 有三个 d 电子，每个 t₂g 轨道中各一个。吸收一个光子会把其中一个激发到 e_g。", facts: () => [['Cr³⁺', "[Ar] 3d³"]] },
  photon: { text: "被吸收的光：能量等于 Δo 的光子。", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['wavelength', `≈ ${R.nm.toFixed(0)} nm`], ['band', M.WHEEL[M.band(R.nm)].hue]]; } },
  wheel: { text: "色轮：所看到的颜色与被吸收的颜色相对。", facts: () => M.WHEEL.map(b => [b.hue, `${b.lo}–${b.hi} nm`]) },
  solution: { text: "溶液呈现被吸收的光的互补色。", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['absorbed', M.WHEEL[M.band(R.nm)].hue], ['seen', M.WHEEL[M.opposite(M.band(R.nm))].hue]]; } },
  magnetPoles: { text: "一块强磁铁。顺磁性样品被拉向两极之间的磁场。", facts: () => [] },
  sample: { text: "一个用线吊着的该离子化合物的样品：未成对电子越多，吸力越强。", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [['ion', I.ion], ['unpaired', String(M.unpaired(I.d))]]; } },
  magBoxes: { text: "该离子的五个 3d 轨道，先各填一个电子，然后才配对。", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [["d 电子", String(I.d)], ['unpaired', String(M.unpaired(I.d))]]; } },
};
