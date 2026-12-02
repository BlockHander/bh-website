// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const G = M.GENE, cod = s => M.codons(s).join(' ');
const sp = s => s.match(/.{1,3}/g).join(' ');
const mutRow = m => {
  const wc = M.codons(M.MUT.wt), mc = M.codons(m.seq), j = Math.floor(m.at / 3);
  return `<tr><td>${m.name}</td><td>${wc[j]} → ${mc[j]}</td><td>${m.protein.join('-')}${m.protein.length < M.WT_PROTEIN.length ? ' (stop)' : ''}</td></tr>`;
};
const gelRows = M.LADDER.map(bp => `<td>${M.migrate(bp).toFixed(1)}</td>`).join('');

export const PAGES = [
  {
    kicker: "第 6 章", title: "基因表达与调控", sub: "从 DNA 到蛋白质",
    body: `
      <p class="lede">基因是 DNA 上的一段,其碱基序列决定一条 RNA,通常还决定一种蛋白质。基因的表达分两步:<b>转录</b>,即 DNA 到 RNA;以及<b>翻译</b>,即 RNA 到蛋白质。</p>
      <p>图中是一段正在转动的双螺旋。它的两条链靠中间的碱基对结合在一起,这些碱基的排列顺序就是信息。</p>
      <p>本章沿着这条信息展开:DNA 如何构成(6.1)和复制(6.2),基因如何被读成 RNA(6.3)和蛋白质(6.4),细胞如何决定读取哪些基因(6.5、6.6),序列改变时会发生什么(6.7),以及实验室如何切割、扩增和分离 DNA(6.8)。</p>`,
    cam: { target: [ST.dna, 0.2, 0], az: 14, el: 10, dist: 32 }, lit: 'pairs', look: {}, scene: 'dna',
    fig: "双螺旋",
  },
  {
    kicker: '6.1', title: "DNA 和 RNA", sub: "DNA 和 RNA 的结构",
    body: `
      <p class="lede">DNA 是细胞的遗传信息,在某些病毒中则是 RNA。二者都是由<b>核苷酸</b>连成的链:一个糖、一个磷酸和一个含氮碱基。</p>
      <p>糖和磷酸交替排列,形成<b>骨架</b>。每条链都有方向:<b>5′</b> 端有一个游离的磷酸,<b>3′</b> 端的糖上有一个游离的 –OH。DNA 的两条链方向相反,即<b>反向平行</b>,并扭成双螺旋。</p>
      <p>碱基通过氢键在中间配对:<b>A 与 T</b>(两个氢键)和 <b>G 与 C</b>(三个氢键)。A 和 G 是<b>嘌呤</b>,有两个环;C、T 和 U 是<b>嘧啶</b>,有一个环。每一对都是一个嘌呤配一个嘧啶,所以螺旋的宽度保持不变(约 2 nm),每 ${M.HELIX.turn} 个碱基对转一圈。</p>
      <p><b>查加夫法则。</b>由于碱基配对,双链 DNA 中 A = T,G = C。如果一个样品中 A 占 ${M.CHARGAFF.A}%,则 T 也占 ${M.CHARGAFF.T}%,其余的 ${100 - 2 * M.CHARGAFF.A}% 平分:G 占 ${M.CHARGAFF.G}%,C 占 ${M.CHARGAFF.C}%。</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>糖</td><td>脱氧核糖</td><td>核糖</td></tr>
        <tr><td>碱基</td><td>A、T、G、C</td><td>A、U、G、C</td></tr>
        <tr><td>链</td><td>两条,双螺旋</td><td>通常一条</td></tr>
      </table>
      <p>原核生物的 DNA 在一条<b>环状</b>染色体中;真核生物的 DNA 在细胞核内的多条<b>线状</b>染色体中,缠绕在组蛋白上。二者都可能带有<b>质粒</b>:染色体之外的小型环状双链 DNA。</p>`,
    cam: { target: [ST.dna, -0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'backbone', look: {}, scene: 'dna',
    fig: "DNA 和一条 RNA 链",
  },
  {
    kicker: '6.2', title: "复制 DNA", sub: "DNA 复制",
    body: `
      <p class="lede">复制是<b>半保留</b>的:每个新的双螺旋保留一条旧链,并新增一条链,新链以旧链为模板,按碱基配对原则合成。</p>
      <p>在<b>复制叉</b>处,<b>解旋酶</b>解开亲代螺旋,断开碱基之间的氢键。位于复制叉前方的<b>拓扑异构酶</b>缓解解旋造成的扭曲。</p>
      <p><b>DNA 聚合酶</b>只能把核苷酸加到链的 3′ 端,所以新链只能按 5′→3′ 方向延伸。而且它不能从零开始合成一条链:需要一小段 <b>RNA 引物</b>(蓝色)作为起点。</p>
      <p>两条模板链方向相反,所以两条新链(红色)的合成方式不同:</p>
      <table class="data">
        <tr><th></th><th>前导链</th><th>后随链</th></tr>
        <tr><td>方向</td><td>朝向复制叉</td><td>背离复制叉</td></tr>
        <tr><td>合成</td><td>连续合成,一个引物</td><td>分段合成,每段一个引物</td></tr>
      </table>
      <p>后随链的这些片段是<b>冈崎片段</b>。它们的 RNA 引物被 DNA 取代,<b>DNA 连接酶</b>封合片段之间的缺口,使其成为一条连续的链。</p>
      <p>DNA 聚合酶还具有校对功能,所以复制错误很少,但不会为零:留下来的错误就是突变(6.7)。</p>`,
    cam: { target: [ST.fork, 0, 0], az: -4, el: 8, dist: 42 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "复制叉",
  },
  {
    kicker: '6.3', title: "从 DNA 到 RNA", sub: "转录与 RNA 加工",
    body: `
      <p class="lede">在<b>转录</b>中,RNA 聚合酶在基因处打开 DNA,并以其中一条链为模板合成 RNA 拷贝。</p>
      <p>它结合在<b>启动子</b>上,按 3′→5′ 方向读取<b>模板链</b>,并按 5′→3′ 方向合成 RNA,配对方式为 A 配 U,T 配 A,G 配 C,C 配 G。它在终止子处停止。RNA 的序列与另一条链,即<b>编码链</b>相同,只是以 U 代替 T。</p>
      <table class="data">
        <tr><th>编码链 5′→3′</th><td>${sp(G.coding)}</td></tr>
        <tr><th>模板链 3′→5′</th><td>${sp(G.template)}</td></tr>
        <tr><th>mRNA 5′→3′</th><td>${cod(G.mrna)}</td></tr>
      </table>
      <p>三种 RNA 参与蛋白质的合成:<b>mRNA</b> 携带基因的信息;<b>tRNA</b> 运送氨基酸;<b>rRNA</b> 构成核糖体的核心。</p>
      <p><b>加工。</b>在真核生物中,最初的转录产物,即前体 mRNA,在离开细胞核之前要经过修饰:加上 <b>5′ 帽</b>(一个修饰过的鸟嘌呤核苷酸)和 <b>poly-A 尾</b>,起到保护作用并有助于翻译;<b>内含子</b>被剪切掉,<b>外显子</b>则连接起来。下面的前体 mRNA 有 ${M.PRE_NT} 个核苷酸;其外显子共 ${M.EXON_NT} 个。</p>
      <p>通过<b>可变剪接</b>,一个基因可以产生不同的 mRNA,进而产生不同的蛋白质,这取决于保留哪些外显子。</p>`,
    cam: { target: [ST.tx, -0.2, 0], az: -4, el: 6, dist: 38 }, lit: 'transcript', look: {}, scene: 'tx',
    fig: "先转录,再剪接",
  },
  {
    kicker: '6.4', title: "从 RNA 到蛋白质", sub: "翻译",
    body: `      <p class="lede">在<b>翻译</b>中,核糖体每次读取 mRNA 上的三个碱基,每个<b>密码子</b>对应一个氨基酸。</p>
      <p><b>起始。</b>小亚基与 mRNA 结合,找到<b>起始密码子</b> AUG;携带甲硫氨酸的第一个 tRNA 与它配对;大亚基随后结合。</p>
      <p><b>延伸。</b>每个 tRNA 都有一个<b>反密码子</b>,与一个密码子配对,并携带该密码子对应的氨基酸。新的 tRNA 进入 A 位;核糖体通过<b>肽键</b>把正在延长的肽链与它的氨基酸连接起来;核糖体向 3′ 端移动一个密码子,空载的 tRNA 从 E 位离开。</p>
      <p><b>终止。</b>遇到<b>终止密码子</b>(UAA、UAG、UGA)时,没有 tRNA 与之配对;释放因子使多肽链释放出来。</p>
      <table class="data">
        <tr><th>mRNA</th>${M.codons(G.mrna).map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>氨基酸</th>${M.codons(G.mrna).map(c => `<td>${M.CODE[c]}</td>`).join('')}</tr>
      </table>
      <p>密码子的含义可从遗传密码表中查到,而且它几乎是<b>通用</b>的:细菌和人类中,相同的密码子代表相同的氨基酸,所以人的基因可以在细菌中表达。密码还具有简并性:61 个密码子对应 20 种氨基酸。</p>
      <p>在原核生物中,mRNA 还在转录时,核糖体就已开始翻译它。<b>逆转录病毒</b>(如 HIV)先让信息流动方向倒过来:它们的逆转录酶把病毒 RNA 复制成 DNA,再整合进宿主的基因组。</p>`,
    cam: { target: [ST.tl, 0.9, 0], az: -6, el: 8, dist: 34 }, lit: 'trna', look: {}, scene: 'tl',
    fig: "核糖体沿 mRNA 移动",
  },
  {
    kicker: '6.5', title: "基因的开启与关闭", sub: "基因表达的调控",
    body: `      <p class="lede">细胞并不会时时表达它的全部基因。DNA 中的<b>调控序列</b>结合<b>调控蛋白</b>,使转录增强或减弱。</p>
      <p>大肠杆菌(<i>E. coli</i>)的<b><i>lac</i> 操纵子</b>是一个<b>操纵子</b>:执行同一功能(利用乳糖)的几个基因,共用一个启动子和一个<b>操纵基因</b>,转录成一条 mRNA。它是<b>可诱导的</b>,通常处于关闭状态:</p>
      <table class="data">
        <tr><th>条件</th><th>阻遏蛋白</th><th><i>lacZYA</i></th></tr>
        ${M.LAC_CASES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p><b>阻遏蛋白</b>由另一个基因 <i>lacI</i> 编码,结合在操纵基因上,阻挡 RNA 聚合酶。有乳糖时,由乳糖生成的别乳糖与阻遏蛋白结合并改变其形状;阻遏蛋白脱落,基因得以转录。(当葡萄糖也缺乏时,转录最强。)</p>
      <p><b><i>trp</i> 操纵子</b>是<b>可阻遏的</b>,通常处于开启状态。它的阻遏蛋白本身是无活性的;色氨酸充足时,色氨酸与它结合,阻遏蛋白便结合在操纵基因上,合成色氨酸的基因随之关闭。</p>
      <p><b>表观遗传变化</b>不改变序列而调控基因。组蛋白的<b>乙酰化</b>使缠绕其上的 DNA 松开,允许转录;DNA 的<b>甲基化</b>通常使基因沉默。这些标记是可逆的,并且可以在细胞分裂时传给子细胞。</p>`,
    cam: { target: [ST.lac, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "乳糖操纵子",
  },
  {
    kicker: '6.6', title: "同一个基因组,多种细胞类型", sub: "基因表达与细胞分化",
    body: `      <p class="lede">你身体里几乎每个细胞都有相同的基因。细胞之所以不同,是因为它们表达的基因不同。</p>
      <p>真核基因由<b>转录因子</b>开启。通用因子帮助 RNA 聚合酶结合<b>启动子</b>。特异的<b>激活因子</b>结合<b>增强子</b>,增强子可能远在数千个碱基之外;DNA 弯曲,使激活因子接触启动子处的转录装置,转录随之增强。阻遏蛋白则结合并阻止转录。</p>
      <p>图中:染色质高度压缩,处于沉默状态;乙酰基(红色)使组蛋白松开;激活因子(蓝色)结合增强子,DNA 成环,mRNA 随之合成。</p>
      <table class="data">
        <tr><th>细胞</th>${M.TISSUES.genes.map(g => `<th>${g}</th>`).join('')}</tr>
        ${Object.entries(M.TISSUES.cells).map(([c, on]) => `<tr><td>${c}</td>${on.map(x => `<td>${x ? 'on' : '—'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>每种细胞类型都有自己的一套转录因子,因此有自己的一套活跃基因和蛋白质。共有同一调控序列的基因会响应同一个因子,所以一个信号就能同时开启一整套程序。</p>
      <p>转录之后,表达还会被进一步调节:<b>小 RNA</b>(如 microRNA)与特定的 mRNA 配对,阻止其翻译或使其被降解。</p>`,
    cam: { target: [ST.spec, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'enhancer', look: {}, scene: 'spec',
    fig: "增强子成环,靠近启动子",
  },
  {
    kicker: '6.7', title: "当序列改变时", sub: "突变",
    body: `      <p class="lede"><b>突变</b>是 DNA 序列的改变。它可以改变基因所产生的蛋白质,从而改变表型。</p>
      <p>图中对 mRNA ${cod(M.MUT.wt)} 进行突变,它编码 ${M.WT_PROTEIN.join('-')}:</p>
      <table class="data">
        <tr><th>突变</th><th>密码子</th><th>蛋白质</th></tr>
        ${M.MUTANTS.map(mutRow).join('')}
      </table>
      <p><b>同义</b>替换把一个密码子改成编码同一种氨基酸的另一个密码子。<b>错义</b>替换改变一个氨基酸:GAG → GUG,谷氨酸变为缬氨酸,这就是血红蛋白中的镰状细胞突变。<b>无义</b>替换产生终止密码子,使蛋白质提前中断。插入或缺失一个碱基属于<b>移码突变</b>:其后的每个密码子都会在错误的读码框中被读取。</p>
      <p>突变来自复制或修复中的错误,也来自辐射和化学物质。突变相对于生物的需要是随机的;其影响可能有害、中性或有益,取决于环境。突变是遗传变异的最初来源。</p>
      <p>整条染色体也会发生变化:减数分裂中的<b>不分离</b>使配子多一条或少一条染色体,如 21 三体综合征(唐氏综合征)。细菌还可以横向获得基因:<b>转化</b>(摄取 DNA)、<b>转导</b>(由病毒携带)、<b>接合</b>(细胞之间)和<b>转座</b>(基因在基因组内移动)。</p>`,
    cam: { target: [ST.mut - 0.5, 0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'mutant', look: {}, scene: 'mut',
    fig: "同一基因的四种突变",
  },
  {
    kicker: '6.8', title: "读取和复制 DNA", sub: "生物技术",
    body: `      <p class="lede">四种实验方法都源于对 DNA 本质的认识。</p>
      <p><b>凝胶电泳</b>按大小分离 DNA。DNA 带负电(来自磷酸基团),所以在电场中向 + 极移动;凝胶对长片段的阻滞比对短片段更强,因此最短的片段走得最远。与样品并排跑一条已知大小的<b>标准条带(ladder)</b>。迁移距离随片段大小的对数匀速下降:</p>
      <table class="data">
        <tr><th>大小(bp)</th>${M.LADDER.map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>距离(mm)</th>${gelRows}</tr>
      </table>
      <p>距加样孔 ${M.UNKNOWN.d} mm 的条带位于 500 bp 和 300 bp 条带之间;在直线上读取,约为 ${Math.round(M.sizeAt(M.UNKNOWN.d) / 10) * 10} bp。图中,犯罪现场样品的条带与嫌疑人 2 的相吻合。</p>
      <p><b>PCR</b>(聚合酶链式反应)可以复制选定的一段 DNA:加热到 ${M.PCR.steps[0][1]} °C 使两条链分开,冷却到约 ${M.PCR.steps[1][1]} °C 使引物结合在目标序列两侧,然后升到 ${M.PCR.steps[2][1]} °C,让耐热的 DNA 聚合酶延伸引物。每个循环使目标序列加倍:${M.PCR.cycles} 个循环把 1 个拷贝变成 ${M.copies(M.PCR.cycles)} 个,30 个循环约得到 ${(M.copies(30) / 1e9).toFixed(2)} 十亿个。</p>
      <p><b>细菌转化</b>是把基因通过质粒导入细菌,通常还带有抗生素抗性基因,这样只有转化成功的细胞才能在含抗生素的平板上生长。</p>
      <p><b>DNA 测序</b>读出碱基的排列顺序。</p>`,
    cam: { target: [ST.bio + 0.6, 0, 0], az: -4, el: 6, dist: 36 }, lit: 'bands', look: {}, scene: 'bio',
    fig: "凝胶电泳与 PCR 倍增",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const deg = c => `${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
const tlNow = s => { const S = M.tlState(s.c), c = M.codons(G.mrna); return { S, A: S.stage === 'init' ? '—' : c[S.p + 1], chain: G.protein.slice(0, S.chain).join('-') }; };
const lacNow = s => M.lacState(s.c);
const specNow = s => M.specState(s.c);
export const PLATES = {
  backbone: { text: "每条骨架都是糖、磷酸、糖、磷酸交替排列。磷酸基团带负电。一条链从左到右为 5′→3′,另一条从右到左。", facts: s => [['strands', "2 条,反向平行"], ['turned', deg(s.c)]] },
  pairs: { text: "A 与 T 以两个氢键配对,G 与 C 以三个氢键配对。每一对都是一个嘌呤(A、G:两个环)和一个嘧啶(T、C:一个环)。", facts: () => [["显示的碱基对数", M.HELIX.seq.length], ["每圈", M.HELIX.turn], ["每对碱基的上升距离", `${M.HELIX.rise} nm`]] },
  rna: { text: "RNA 通常是单链:以核糖代替脱氧核糖,以尿嘧啶(U)代替胸腺嘧啶。它自身折叠,而不是与另一条互补链配对。", facts: () => [['sequence', M.GENE.mrna.slice(0, 14)], ['strands', 1]] },
  parent: { text: "两条旧链已解开。每一条都是模板:它的碱基决定了在其对面添加哪些核苷酸。", facts: () => [["显示的模板碱基数", 'grey'], ["每个新双螺旋中保留的", "1 条旧链"]] },
  leading: { text: "朝向复制叉合成的链,从单个引物开始连续合成。它的模板链沿 3′→5′ 方向朝向复制叉。", facts: () => [['grows', "5′→3′,朝向复制叉"], ['primers', '1']] },
  lagging: { text: "背离复制叉合成的链,以短的冈崎片段形式合成,每个片段有各自的引物,之后由连接酶连接起来。", facts: s => { const k = Math.floor(s.c / M.FORK.T), o = M.okazaki(k, s.c); return [['grows', "5′→3′,远离复制叉"], ["最新的片段", `已完成 ${Math.round(100 * (o.right - o.left) / M.FORK.frag)}%`]]; } },
  primer: { text: "DNA 聚合酶不能从头起始一条新链,只能延伸已有的链。一小段 RNA 引物为它提供一个可延伸的 3′ 端。引物之后会被 DNA 取代。", facts: () => [["组成成分", 'RNA'], ["在后随链上", "每个片段一个"]] },
  pol: { text: "DNA 聚合酶把核苷酸加到新链的 3′ 端,使每个核苷酸与模板配对,并在合成过程中进行校对。", facts: () => [['direction', "新链 5′→3′"], ['needs', "一条模板和一个引物"]] },
  helicase: { text: "解旋酶在复制叉处解开双螺旋,通过打断碱基对之间的氢键使两条链分开。", facts: () => [['breaks', "碱基间的氢键"]] },
  topo: { text: "解旋使复制叉前方的 DNA 发生过度缠绕。拓扑异构酶将其切断、解开缠绕并重新连接,从而缓解张力。", facts: () => [['acts', "在复制叉前方"]] },
  ligase: { text: "引物被替换后,两个片段之间的骨架上仍留有一个缺口。DNA 连接酶用共价键把它封合。", facts: () => [['joins', "冈崎片段"]] },
  template: { text: "一个基因只有一条链被读取:模板链,方向为 3′→5′。另一条是编码链,其序列与 RNA 相同,只是以 T 代替 U。", facts: () => [["编码链 5′→3′", sp(G.coding)], ["模板链 3′→5′", sp(G.template)]] },
  rnap: { text: "RNA 聚合酶结合启动子,打开一个 DNA 泡,并沿 5′→3′ 方向添加 RNA 核苷酸。与 DNA 聚合酶不同,它不需要引物。", facts: s => { const t = M.txState(s.c); return [["已合成的 RNA", `${Math.round(t.u * G.mrna.length)} / ${G.mrna.length} nt`]]; } },
  transcript: { text: "RNA 从它的 5′ 端开始延长;每个新核苷酸在加入的同时与模板配对,随后 RNA 从模板上剥离。", facts: s => { const t = M.txState(s.c), k = Math.round(t.u * G.mrna.length); return [["到目前为止", G.mrna.slice(0, k) || '—']]; } },
  splice: { text: "真核生物的前体 mRNA 在细胞核中加工:加上 5′ 帽和多聚 A 尾,切除内含子并连接外显子。", facts: s => [['pre-mRNA', `${M.PRE_NT} nt`], ["保留的外显子", `${M.EXON_NT} nt`], ["切除的内含子", `${M.PRE_NT - M.EXON_NT} nt`], ['spliced', `${Math.round(100 * M.spliceU(s.c))}%`]] },
  mrna: { text: "这条信息从起始密码子 AUG 开始,沿 5′→3′ 方向读取,以三个碱基为一个密码子,彼此不重叠。", facts: () => [['codons', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "由 rRNA 和蛋白质构成的两个亚基。A 位接纳进入的 tRNA,P 位容纳带有肽链的 tRNA,E 位是出口。", facts: s => { const n = tlNow(s); return [['stage', { init: 'initiation', elong: 'elongation', term: 'termination' }[n.S.stage]], ["A 位点中的密码子", n.A]]; } },
  trna: { text: "每个 tRNA 携带一个氨基酸,并有一个与该氨基酸的密码子互补的反密码子。", facts: s => { const n = tlNow(s); return [["A 位点中的密码子", n.A], ['brings', n.A === '—' ? '—' : M.CODE[n.A] === 'Stop' ? "无:由释放因子识别" : M.CODE[n.A]]]; } },
  chain: { text: "多肽链从氨基(N)端开始延伸;每个氨基酸通过在核糖体中形成的肽键连接到链上。", facts: s => [["到目前为止", tlNow(s).chain]] },
  lacdna: { text: "lac 操纵子:一个启动子和一个操纵基因,后面是 lacZ、lacY 和 lacA,三者一起转录成一条 mRNA。lacI 有自己的启动子,负责合成阻遏蛋白。", facts: s => [['transcription', lacNow(s).txOn ? 'on' : 'off']] },
  operator: { text: "位于启动子与基因之间的一小段 DNA 序列。阻遏蛋白结合其上时,RNA 聚合酶无法通过。", facts: s => [['repressor', lacNow(s).off > 0.5 ? 'off' : 'bound']] },
  lacgenes: { text: "lacZ 编码 β-半乳糖苷酶(把乳糖分解为葡萄糖和半乳糖),lacY 编码透性酶(让乳糖进入细胞),lacA 编码转乙酰酶。", facts: s => [["正在转录", lacNow(s).txOn ? 'yes' : 'no']] },
  repressor: { text: "由 lacI 持续合成。单独存在时,它与操纵基因结合。结合别乳糖后,它的形状改变并脱离操纵基因。", facts: s => { const L = lacNow(s); return [["已结合别乳糖", L.bound ? 'yes' : 'no'], ["结合在操纵基因上", L.off > 0.5 ? 'no' : 'yes']]; } },
  lactose: { text: "乳糖进入细胞后,有一小部分转变为别乳糖,即诱导物:开启操纵子的信号。", facts: s => [['lactose', lacNow(s).lact > 0.5 ? 'present' : 'absent']] },
  lacpol: { text: "RNA 聚合酶结合在启动子上;只有操纵基因空出时,它才能移入基因区域。", facts: s => [['transcribing', lacNow(s).txOn ? 'yes' : 'no']] },
  lacmrna: { text: "一条 mRNA 携带全部三个基因(多顺反子),因此它们的蛋白质同时合成。", facts: () => [["其上的基因", "lacZ、lacY、lacA"]] },
  chromatin: { text: "在真核生物中,DNA 缠绕在组蛋白上,形成核小体。紧密包装的染色质很难被 RNA 聚合酶接近。", facts: s => [['state', specNow(s).open > 0.5 ? 'loosened' : 'condensed']] },
  acetyl: { text: "组蛋白上添加乙酰基会减弱它们与 DNA 的结合;染色质变得松散,基因便可以转录。这是一种表观遗传变化:可逆,且不改变序列。", facts: s => [['acetylated', specNow(s).open > 0.5 ? 'yes' : 'no']] },
  enhancer: { text: "一种特定的转录因子,即激活因子,结合在远离基因的增强子上。DNA 弯曲成环,使它能接触启动子处的聚合酶复合体。", facts: s => [["已结合激活蛋白", specNow(s).loop > 0.5 ? 'yes' : 'no'], ["DNA 成环", `${Math.round(100 * specNow(s).loop)}%`]] },
  specpol: { text: "RNA 聚合酶和通用转录因子聚集在启动子处。没有激活因子时,它们转录得很慢,甚至完全不转录。", facts: s => [['transcribing', specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  specmrna: { text: "这个基因的 mRNA 只在含有激活因子的细胞中合成,而且只在染色质开放时合成。", facts: s => [["当前合成的量", specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  codons: { text: "正常的 mRNA,从 AUG 起划分为密码子。", facts: () => [['codons', cod(M.MUT.wt)], ['protein', M.WT_PROTEIN.join('-')]] },
  mutant: { text: "同一条 mRNA,但有一个碱基改变,或多了一个碱基。红色碱基就是突变位点。", facts: s => { const m = M.mutState(s.c).m; return [['mutation', m.name], ['sequence', cod(m.seq)]]; } },
  protein: { text: "每个珠子代表一个氨基酸;红色珠子与正常蛋白质不同。", facts: s => { const m = M.mutState(s.c).m; return [['normal', M.WT_PROTEIN.join('-')], ['mutant', m.protein.join('-')]]; } },
  gel: { text: "样品加在 − 端的加样孔中。通电后,带负电的 DNA 穿过凝胶的网状结构,向 + 端移动。", facts: s => [['run', `${Math.round(100 * M.gelU(s.c))}%`]] },
  bands: { text: "每条条带由许多长度相同的 DNA 片段组成。较短的片段移动得更远。", facts: () => M.LANES.slice(1).map(L => [L.name, L.bands.join(', ') + ' bp']) },
  ladder: { text: "长度已知的片段,在同一块凝胶中电泳,用来读出其他片段的大小。", facts: () => M.LADDER.map(b => [`${b} bp`, `${M.migrate(b).toFixed(1)} mm`]) },
  pcr: { text: "加热使两条链分开,冷却使引物结合,升温使聚合酶延伸:每个循环使目标序列加倍。", facts: s => { const n = Math.min(Math.floor(M.pcrCycle(s.c)), M.PCR.cycles); return [['cycles', n], ['copies', M.copies(n)]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/genes.mjs
