// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every rule and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const yes = b => b ? '+' : '−';

export const PAGES = [
  {
    kicker: "第 5 章", title: "基因调控", sub: "开启和关闭基因",
    body: `
      <p class="lede">你身体的每个细胞都有相同的基因。肝细胞和神经元不同,是因为它们使用的基因不同;细菌则通过在需要时开启基因、不需要时关闭基因来求生。</p>
      <p>大多数调控作用于转录:结合在基因附近的蛋白质决定 RNA 聚合酶是否在那里起始转录。本章从最早弄清这一机制的系统开始,即 <i>E. coli</i> 的 <i>lac</i> 操纵子,然后讲到衰减作用、真核生物的增强子,以及细胞传给后代的表观遗传标记。</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: -10, el: 8, dist: 26 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "乳糖操纵子",
  },
  {
    kicker: '5.1', title: "乳糖操纵子", sub: "阻遏蛋白的负调控",
    body: `
      <p class="lede"><i>E. coli</i> 只有在有乳糖时才合成利用乳糖所需的酶。弗朗索瓦·雅各布和雅克·莫诺在 1961 年解释了其中的机制。</p>
      <p>三个基因 <i>lacZ</i>(β-半乳糖苷酶,分解乳糖)、<i>lacY</i>(透性酶,把乳糖运入细胞)和 <i>lacA</i>(转乙酰酶)并排排列,从同一个启动子转录成一条 mRNA。像这样受同一控制的基因构成一个<b>操纵子</b>。</p>
      <p>在它们旁边,<i>lacI</i> 一直在合成<b>乳糖阻遏蛋白</b>。阻遏蛋白结合<b>操纵基因</b>,这是一段与启动子重叠的序列,它会阻挡 RNA 聚合酶。操纵子处于关闭状态。</p>
      <p>乳糖进入细胞时,有一小部分转化为<b>别乳糖</b>,即<b>诱导物</b>。它与阻遏蛋白结合,改变其形状,使它脱离操纵基因。RNA 聚合酶转录 <i>lacZYA</i>。乳糖用完后,阻遏蛋白再次结合。</p>
      <table class="data">
        <tr><th>基因或位点</th><th>是什么</th></tr>
        ${M.GENES.map(g => `<tr><td>${g.length > 1 ? `<i>${g}</i>` : g}</td><td>${M.PRODUCTS[g] ?? (g === 'P' ? 'promoter' : 'operator')}</td></tr>`).join('')}
      </table>
      <p>这就是<b>负</b>调控:调节蛋白使转录关闭,诱导物使调节蛋白失活。实验室里常用 IPTG,它能诱导操纵子,而自身不会被分解。</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: 0, el: 3, dist: 25 }, lit: 'lactose', look: {}, scene: 'lac',
    fig: "乳糖把阻遏蛋白拉离",
  },
  {
    kicker: '5.2', title: "突变体与部分二倍体", sub: "顺式和反式",
    body: `
      <p class="lede">雅各布和莫诺把 <i>lac</i> 区域的第二个拷贝通过 F′ 质粒放入细胞,形成部分二倍体,再通过判断哪个突变是显性的,弄清了各个组成部分的作用。</p>
      <p>像蛋白质这样能够扩散的产物,可以作用于任何一个拷贝:它以<b>反式</b>作用。DNA 上的位点只作用于同一个分子上的基因:以<b>顺式</b>作用。</p>
      <table class="data">
        <tr><th>基因型</th><th>无诱导物时的 β-半乳糖苷酶</th><th>有诱导物时</th></tr>
        ${M.MERO.map(g => { const k = M.parse(g); return `<tr><td>${M.pretty(g)}</td><td>${yes(M.betaGal(k, false))}</td><td>${yes(M.betaGal(k, true))}</td></tr>`; }).join('')}
      </table>
      <p><b><i>I</i><sup>−</sup></b> 不产生阻遏蛋白,所以操纵子始终开启,是<b>组成型</b>。另一个拷贝上有 <i>I</i><sup>+</sup> 时,它又变得可诱导:正常的阻遏蛋白扩散过来。<i>I</i><sup>−</sup> 是隐性的,<i>lacI</i> 以反式作用。</p>
      <p><b><i>O</i><sup>c</sup></b> 不能结合阻遏蛋白,所以它自己的操纵子始终开启。图中染色体带有 <i>O</i><sup>c</sup> 和一个损坏的 <i>Z</i>,F′ 上是一个正常的操纵子:没有诱导物时,完全不合成 β-半乳糖苷酶。<i>O</i><sup>c</sup> 只解除它旁边的基因。操纵基因以顺式作用,DNA 上的位点必然如此。</p>
      <p><b><i>I</i><sup>s</sup></b> 产生的阻遏蛋白不能结合诱导物,所以它永远不会脱离:即使有 <i>I</i><sup>+</sup> 存在,操纵子也永远不会被诱导。一个永久关闭基因的显性、反式作用突变,是阻遏蛋白的标志。</p>`,
    cam: { target: [ST.mero - 0.6, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'chromo', look: {}, scene: 'mero',
    fig: "Oᶜ 只作用于它自己的拷贝",
  },
  {
    kicker: '5.3', title: "分解代谢物阻遏", sub: "CAP 的正调控",
    body: `
      <p class="lede">当葡萄糖和乳糖同时存在时,<i>E. coli</i> 先利用葡萄糖。<i>lac</i> 启动子很弱,需要一个激活蛋白才能很好地工作。</p>
      <p>这个激活蛋白是 <b>CAP</b>(分解代谢物激活蛋白,也称 CRP)。只有当它结合了<b>环腺苷酸</b>时,它才结合在 <i>lac</i> 启动子的上游,并帮助 RNA 聚合酶结合。葡萄糖的转运使 cAMP 保持在低水平;葡萄糖耗尽时,cAMP 升高。</p>
      <table class="data">
        <tr><th>葡萄糖</th><th>乳糖</th><th>cAMP</th><th>lacZYA</th></tr>
        ${M.CONDS.map(c => `<tr><td>${yes(c.glucose)}</td><td>${yes(c.lactose)}</td><td>${c.cAMP}</td><td>${c.say}</td></tr>`).join('')}
      </table>
      <p>两个开关,两种信号。阻遏蛋白回答“有乳糖吗?”,CAP 回答“有更好的吗?”只有在有乳糖而没有葡萄糖时,操纵子才完全开启。这就是<b>正</b>调控:调节蛋白在有活性时使转录开启。</p>
      <p>在混合培养基上生长时,细胞表现出两个生长期,中间有一个转换时的停顿:这就是莫诺的<b>二次生长现象</b>(1941),正是这一观察引发了整个研究。</p>`,
    cam: { target: [ST.cap, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'capBars', look: {}, scene: 'cap',
    fig: "葡萄糖和乳糖同时存在",
  },
  {
    kicker: '5.4', title: "衰减作用", sub: "trp 操纵子读取自己的前导序列",
    body: `
      <p class="lede"><i>trp</i> 操纵子合成色氨酸所需的酶,色氨酸充足时它应当关闭。阻遏蛋白完成了其中一部分:只有结合了色氨酸时,它才结合操纵基因。查尔斯·亚诺夫斯基发现了第二种通过翻译起作用的调控。</p>
      <p>在第一个基因 <i>trpE</i> 之前,mRNA 有一段 ${M.TRP.leader} 个核苷酸的<b>前导序列</b>,其中有四个区域可以互相配对:1 与 2、2 与 3,或 3 与 4。3:4 发夹后面跟着一串 U,就是一个<b>终止子</b>。区域 1 编码一条 ${M.TRP.peptide.length} 个氨基酸的前导肽,其中有两个连续的色氨酸,位于第 ${M.TRP_W.join(' and ')} 位。</p>
      <p>在细菌中,核糖体在前导序列还在合成时就开始翻译它,紧跟在聚合酶后面:</p>
      <table class="data">
        <tr><th>色氨酸</th><th>核糖体</th><th>发夹</th><th>结果</th></tr>
        <tr><td>充足</td><td>读完区域 1,覆盖区域 2</td><td>3:4</td><td>转录终止</td></tr>
        <tr><td>缺乏</td><td>在区域 1 的 Trp 密码子处停滞</td><td>2:3</td><td>没有终止子:合成 <i>trpEDCBA</i></td></tr>
      </table>
      <p>核糖体是传感器:只有携带色氨酸的 tRNA<sup>Trp</sup> 缺乏时,它才会停在 Trp 密码子处。阻遏作用和衰减作用共同使操纵子的产量变化达几百倍。衰减作用需要转录和翻译偶联,所以它是细菌特有的机制。</p>`,
    cam: { target: [ST.trp, 0.3, 0], az: 0, el: 3, dist: 23 }, lit: 'leader', look: {}, scene: 'trp',
    fig: "哪种发夹形成",
  },
  {
    kicker: '5.5', title: "真核生物的调控", sub: "增强子与组合调控",
    body: `
      <p class="lede">真核基因大多处于关闭状态,除非被激活,而且它们的开关可能离得很远。</p>
      <p><b>增强子</b>是结合激活蛋白并提高转录的 DNA 位点,可以位于上游、下游或内含子内,方向可正可反,有时离得很远:<i>Sonic hedgehog</i> 基因的肢体增强子离它约一百万个碱基对。两者之间的 DNA 环出,于是增强子上的激活蛋白就能接触启动子处的<b>中介体</b>复合物和 RNA 聚合酶 II。</p>
      <p>激活蛋白有一个 DNA 结合结构域和一个激活结构域,二者可以在蛋白质之间互换而依然起作用。许多激活蛋白会招募打开染色质的酶。阻遏蛋白结合<b>沉默子</b>。<b>绝缘子</b>使增强子不会作用于错误的基因。</p>
      <p>调控是<b>组合式</b>的:一个基因在含有几种因子的正确组合的细胞中开启,所以几千个转录因子就能决定几百种细胞类型。</p>
      <p>转录之后,调控仍在继续:哪些外显子被剪接(4.3)、mRNA 能存在多久、它是否被翻译。小分子 RNA 完成了其中很多工作。一种长约 22 个核苷酸的 <b>microRNA</b> 引导一个蛋白质复合物(RISC)去结合与它部分互补的 mRNA,并抑制它们。安德鲁·法尔和克雷格·梅洛在 1998 年证明,双链 RNA 能使与之匹配的基因沉默(RNA 干扰);维克托·安布罗斯和加里·鲁夫昆在 1993 年于线虫中发现了第一个 microRNA <i>lin-4</i>。</p>`,
    cam: { target: [ST.enh, 0.4, 0], az: 0, el: 3, dist: 26.5 }, lit: 'activator', look: {}, scene: 'enh',
    fig: "增强子成环,靠近启动子",
  },
  {
    kicker: '5.6', title: "表观遗传学", sub: "细胞传给后代的标记",
    body: `
      <p class="lede">基因的某些状态,开启或关闭,在细胞分裂时会被复制,而 DNA 序列并没有改变。这些可遗传的标记是<b>表观遗传</b>的。</p>
      <p><b>DNA 甲基化:</b>CG 对中胞嘧啶上的甲基,通常使基因沉默。复制之后,一种酶读取旧链上的甲基,并使新链按相同模式甲基化,所以这种模式得以遗传。<b>组蛋白标记:</b>乙酰化使染色质松开,与基因活跃相关;有些甲基化则使它压缩。</p>
      <p><b>X 染色体失活。</b>雌性哺乳动物有两条 X 染色体,雄性只有一条。1961 年,玛丽·莱昂提出,在胚胎早期,每个细胞随机关闭其中一条 X,它的所有后代都保持同一条关闭。沉默的 X 凝缩成<b>巴氏小体</b>:有 <i>n</i> 条 X 染色体的细胞有 <i>n</i> − 1 个巴氏小体。一种长链非编码 RNA <i>Xist</i> 覆盖它所来自的那条 X 并使其沉默。</p>
      <p>图中是一只对 X 连锁毛色基因杂合的猫,<i>X</i><sup>O</sup>(橙色)和 <i>X</i><sup>o</sup>(黑色)。每一块斑是一个胚胎细胞的克隆;图中毛色有 ${Math.round(M.ORANGE_SHARE * 100)}% 是橙色。(真正的三色猫还有另一个基因造成的白斑。)三色猫几乎都是雌性;罕见的雄性是 XXY。</p>
      <p><b>基因组印记:</b>少数基因只从一方亲本的拷贝表达,由卵或精子中的甲基化所设定。在小鼠和人类中,<i>Igf2</i> 从父方染色体表达,<i>H19</i> 从母方染色体表达。15 号染色体某一区域的父方拷贝缺失会导致普拉德–威利综合征;母方拷贝缺失则导致天使综合征。</p>`,
    cam: { target: [ST.xi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'coat', look: {}, scene: 'xi',
    fig: "随机的 X 染色体失活",
  },
];

export const PLATES = {
  lacDNA: { text: "lac 区域:lacI 带有自己的启动子,然后是操纵子的启动子、操纵基因和三个基因。", facts: () => M.GENES.filter(g => M.PRODUCTS[g]).map(g => [g, M.PRODUCTS[g]]) },
  repressor: { text: "乳糖阻遏蛋白,一个四聚体。在操纵基因上,它阻断转录;结合诱导物后,它脱离。", facts: s => [["结合在操纵基因上", M.lacState(s.c).off > 0.5 ? 'no' : 'yes']] },
  lactose: { text: "别乳糖由乳糖转化而来,结合阻遏蛋白并改变其形状。", facts: s => [['lactose', M.lacState(s.c).lactose > 0.5 ? 'present' : 'absent']] },
  rnapLac: { text: "RNA 聚合酶把 lacZ、lacY 和 lacA 转录成一条 mRNA。", facts: s => [['transcribing', M.lacState(s.c).tx ? 'yes' : 'no']] },
  chromo: { text: "染色体的 lac 区域:I⁺ Oᶜ Z⁻。它的操纵基因不能结合阻遏蛋白,所以它损坏的 lacZ 一直在被转录。", facts: () => [['genotype', "I⁺ Oᶜ Z⁻"], ['makes', "无活性的蛋白质,始终合成"]] },
  fprime: { text: "F′ 质粒的 lac 区域:正常,所以在加入诱导物之前处于阻遏状态。", facts: s => [['genotype', "I⁺ O⁺ Z⁺"], ['inducer', M.induced(s.c) ? 'present' : 'absent']] },
  meroRep: { text: "来自任一 lacI 基因的阻遏蛋白在细胞中扩散,可以结合任何 O⁺,但不能结合 Oᶜ。", facts: () => [['acts', "反式"]] },
  enzyme: { text: "两个 lacZ 基因的产物:Z⁻ 产生灰色的无活性蛋白质,Z⁺ 产生红色的 β-半乳糖苷酶。", facts: s => [['β-galactosidase', M.betaGal(M.parse(M.FIG_MERO), M.induced(s.c)) ? 'made' : 'none']] },
  capBars: { text: "四种条件下 lacZYA 的转录:只有在有乳糖而没有葡萄糖时才高。", facts: () => M.CONDS.map(c => [`葡萄糖 ${yes(c.glucose)},乳糖 ${yes(c.lactose)}`, c.say.split(':')[0]]) },
  signals: { text: "葡萄糖(白色)、乳糖(灰色)和 CAP–cAMP(蓝色),后者只有在葡萄糖耗尽时才结合在启动子附近。", facts: () => [["有葡萄糖", "cAMP 低"], ["无葡萄糖", "cAMP 高"]] },
  leader: { text: "trp 前导序列:区域 1(墨色,带有两个 Trp 密码子)、2(蓝色)、3(红色)和 4(灰色)。3:4 是终止子;2:3 则阻止它形成。", facts: s => { const S = M.trpState(s.c); return [['tryptophan', S.mode === 'high' ? 'plenty' : 'scarce'], ['hairpin', S.h34 > 0.5 ? '3:4' : S.h23 > 0.5 ? '2:3' : 'forming']]; } },
  trpRibo: { text: "核糖体紧跟在聚合酶后面翻译前导肽。它在哪里停下,决定哪种发夹形成。", facts: () => [["前导肽", M.TRP.peptide], ["Trp 位于", M.TRP_W.join(', ')]] },
  trpPol: { text: "RNA 聚合酶合成前导序列。3:4 发夹使它脱离。", facts: s => [['outcome', M.trpState(s.c).end]] },
  enhDNA: { text: "增强子位于启动子上游很远处的 DNA。两者之间的 DNA 环出。", facts: () => [["增强子到启动子", "可达约 10⁶ bp"]] },
  activator: { text: "增强子上的激活蛋白。通过这个环,它接触中介体和聚合酶。", facts: s => [['bound', M.enhState(s.c).bind > 0.5 ? 'yes' : 'no']] },
  machinery: { text: "启动子处的 RNA 聚合酶 II、通用转录因子和中介体。", facts: s => [['transcribing', M.enhState(s.c).tx ? 'yes' : 'no']] },
  coat: { text: "毛色:细胞中有活性的 X 带有橙色等位基因处为橙色,带有黑色等位基因处为黑色。", facts: () => [['cells', `${M.PATCH.cells.length}`], ['orange', `${Math.round(M.ORANGE_SHARE * 100)}%`], ["起始细胞", `${M.XI.founders}`]] },
  nucleus: { text: "毛色的一个细胞核:一条 X 有活性,另一条凝缩成巴氏小体。", facts: () => [["巴氏小体,XX", `${M.BARR(2)}`], ['XXX', `${M.BARR(3)}`], ['XY', `${M.BARR(1)}`]] },
};
