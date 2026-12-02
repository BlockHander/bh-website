// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence, size and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n0 = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第8章", title: "基因组与生物技术", sub: "读取、复制和编辑 DNA",
    body: `
      <p class="lede">1970 年,没有人能读出一个基因。如今,一个人类基因组大约一天就能测完序,而且其中的一个碱基可以被有意改变。</p>
      <p>本章按这些工具出现的先后顺序介绍:在选定的序列处切割 DNA 的酶、复制 DNA 的 PCR、分离 DNA 的凝胶、读取 DNA 的测序、整个基因组,以及编辑 DNA 的 CRISPR。每一种都建立在前面各章的分子之上:碱基配对、聚合酶,以及细菌抵御病毒的一种防御机制。</p>`,
    cam: { target: [ST.cut, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'ecoRI', look: {}, scene: 'cut',
    fig: "EcoRI 切割 GAATTC",
  },
  {
    kicker: '8.1', title: "限制酶与克隆", sub: "剪切和粘贴 DNA",
    body: `
      <p class="lede">细菌用<b>限制酶</b>抵御病毒,限制酶在短而特定的序列处切割 DNA。细菌通过使这些位点甲基化来保护自己的 DNA。</p>
      <p>来自 <i>E. coli</i> 的 EcoRI 在 ${M.ECORI.site} 处切割。这个位点是一个<b>回文序列</b>:按 5′→3′ 读,两条链读出来相同,所以这种酶(一个二聚体,每半个对应一条链)在 G 和 A 之间切开两条链。切口是错开的,使每个末端留下一段单链的 5′ ${M.OVERHANG} 突出端。这些<b>黏性末端</b>能与任何其他 EcoRI 末端配对,DNA 连接酶把它们封合。在随机序列中,一个 6 碱基的位点大约每 4<sup>6</sup> = ${n0(M.EXPECT_EVERY)} bp 出现一次;4 碱基的位点则每 256 个出现一次。</p>
      <p>这是<b>重组 DNA</b> 的基础(斯坦利·科恩和赫伯特·博耶,1973 年)。用同一种酶切开一个基因和一个<b>质粒</b>载体,混合并连接,再把质粒放入细菌(<b>转化</b>)。载体带有复制起点、用来筛选已摄入质粒的细胞的抗生素抗性基因,以及一簇酶切位点。在许多载体中,这些位点位于 <i>lacZ</i>α 之内:带有插入片段的质粒不再合成 β-半乳糖苷酶,所以它的菌落在 X-gal 上保持白色,而没有插入片段的菌落则变蓝。</p>
      <p>真核生物的基因通常以 <b>cDNA</b> 的形式克隆,即由逆转录酶根据它的 mRNA 复制而成,所以它没有内含子,细菌可以表达它。用 <i>E. coli</i> 生产的人胰岛素于 1982 年获批。</p>`,
    cam: { target: [ST.cut, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'rightEnd', look: {}, scene: 'cut',
    fig: "黏性末端",
  },
  {
    kicker: '8.2', title: "PCR", sub: "聚合酶链式反应",
    body: `
      <p class="lede">凯利·穆利斯于 1983 年发明了 PCR(1993 年诺贝尔奖)。它在一支试管中,把由两个短引物选定的一段 DNA 一遍又一遍地复制。</p>
      <table class="data">
        <tr><th>步骤</th><th>约</th><th>发生什么</th></tr>
        <tr><td>${M.PCR.steps[0][0]}</td><td>${M.PCR.steps[0][1]} °C</td><td>两条链分开</td></tr>
        <tr><td>${M.PCR.steps[1][0]}</td><td>${M.PCR.steps[1][1]} °C</td><td>一个引物与每条链配对,位于目标序列的两端</td></tr>
        <tr><td>${M.PCR.steps[2][0]}</td><td>${M.PCR.steps[2][1]} °C</td><td>DNA 聚合酶延伸每个引物</td></tr>
      </table>
      <p>每一轮循环使目标序列加倍:n 轮之后有 2<sup>n</sup> 个拷贝,30 轮把一个分子变成 2<sup>30</sup> = ${n0(M.COPIES_30)} 个,约十亿个,只需一两个小时。聚合酶必须经得住加热,所以 PCR 使用来自嗜热栖热菌(<i>Thermus aquaticus</i>,一种生活在温泉中的细菌)的 <b>Taq 聚合酶</b>。(退火温度取决于引物。)</p>
      <p>PCR 用于诊断、法医学(从一点血迹中复制 DNA)和克隆。<b>定量 PCR</b> 根据产物出现时的循环数,测定样品中含有多少目标序列;<b>RT-PCR</b> 先把 RNA 复制成 DNA,如检测 RNA 病毒的试验。</p>`,
    cam: { target: [ST.pcr, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'copies', look: {}, scene: 'pcr',
    fig: "每一轮加倍",
  },
  {
    kicker: '8.3', title: "凝胶电泳", sub: "按大小分离 DNA",
    body: `
      <p class="lede">DNA 的磷酸骨架带负电,所以在电场中向正极移动。通过琼脂糖凝胶时,短片段比长片段移动得更快。</p>
      <p>片段移动的距离大致随其长度的对数而减小,所以同一块胶上一个泳道中已知大小的<b>标准梯</b>可以给出其余片段的大小。条带用一种与 DNA 结合、在紫外光或蓝光下发光的染料显示出来。</p>
      <p>图中,一个假设的 ${n0(M.INSERT.length)} bp 片段在距一端 ${M.INSERT.sites.map(n0).join(' and ')} bp 处有 EcoRI 位点。未切时,它跑出一条带;切开后,跑出三条带:${M.FRAGMENTS.join(', ')} bp,加起来恢复为 ${n0(M.INSERT.length)}。确定酶在哪里切割的图称为<b>限制酶图谱</b>。</p>
      <p><b>Southern 印迹</b>(埃德温·萨瑟恩,1975 年)把凝胶中的 DNA 转移到膜上,再用与某一序列配对的标记探针,从中找出这一序列;对 RNA 做同样的操作是 Northern 印迹,对蛋白质用抗体检测是 Western 印迹。<b>DNA 指纹</b>比较因人而异的重复序列的长度;如今法医实验室用 PCR 扩增短串联重复序列。</p>`,
    cam: { target: [ST.gel, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'gelDigest', look: {}, scene: 'gel',
    fig: "一个标准梯、一个片段、一次酶切",
  },
  {
    kicker: '8.4', title: "DNA 测序", sub: "从桑格到人类基因组",
    body: `
      <p class="lede">弗雷德里克·桑格 1977 年的方法,制造出在每个位置都终止的模板拷贝,再按长度把它们分开。</p>
      <p>反应体系中有一个引物、DNA 聚合酶、四种正常的核苷酸和少量的每种<b>双脱氧核苷酸</b>(ddNTP)。ddNTP 缺少下一个核苷酸需要连接的 3′ OH,所以只要加入一个,链就终止。每条链都终止于模板在该位置所要求的碱基所对应的 ddNTP,只要链足够多,每种长度的链都会产生。</p>
      <p>每种 ddNTP 带有各自的荧光染料。毛细管按长度把这些链分开,先出来的最短,检测器读取每条链的染料:这些颜色按顺序就是序列,5′→3′。图中这些链读出的是 ${M.READ}。一次反应可读约 700 到 1,000 个碱基。</p>
      <p>人类基因组计划使用桑格测序,于 2003 年宣布完成,仍有约 8% 缺失;第一个没有缺口的序列出现在 2022 年。<b>新一代</b>方法一次读取数亿条短片段,<b>长读长</b>方法(单分子,数万个碱基)可以跨越重复序列;重叠的读段由计算机拼接。</p>`,
    cam: { target: [ST.sanger, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'fragments', look: {}, scene: 'sanger',
    fig: "每种长度,被分开",
  },
  {
    kicker: '8.5', title: "基因组", sub: "序列显示了什么",
    body: `
      <p class="lede">已测序的基因组,小的不到 200,000 bp(某些共生细菌),大的超过 100 billion(某些植物)。基因组的大小并不能说明生物的复杂程度。</p>
      <table class="data">
        <tr><th>生物</th><th>基因组</th><th>蛋白质编码基因</th></tr>
        ${M.GENOMES.map(g => `<tr><td>${g.name === 'E. coli' ? "<i>E. coli</i>" : g.name}</td><td>${M.sizeLabel(g.bp)}</td><td>约 ${n0(g.genes)}</td></tr>`).join('')}
      </table>
      <p>线虫的基因数与人差不多,芥菜(拟南芥一类的植物)的更多。基因组大小与复杂程度不成正比,这就是 <b>C 值悖论</b>:差异大部分来自非编码 DNA。人类基因组中只有约 ${Math.round(M.HUMAN.coding * 1000) / 10}% 编码蛋白质;近一半来自<b>转座因子</b>。其余部分包括内含子、调控区、RNA 基因,以及着丝粒和端粒处的重复序列。</p>
      <p>比较基因组可以看出进化保守了哪些序列,也就是哪些序列重要。两个人的基因组大约每 ${n0(M.HUMAN.snpEvery)} 个碱基中有 1 个不同,多数是<b>单核苷酸多态性</b>(SNP)。<b>全基因组关联研究</b>检验数十万个 SNP,找出在具有某种性状或疾病的人群中更常见的那些;对于身高这类数量性状,它能找到成千上万个,每个的效应都很小(7.7)。<b>转录组学</b>和<b>蛋白质组学</b>则调查细胞中所有的 RNA 和蛋白质。</p>`,
    cam: { target: [ST.genome, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'geneCount', look: {}, scene: 'genome',
    fig: "大小与基因数",
  },
  {
    kicker: '8.6', title: "CRISPR 与基因组编辑", sub: "细菌的免疫系统,被改作他用",
    body: `
      <p class="lede">细菌把病毒 DNA 的片段存放在基因组中的重复序列(CRISPR)之间。它们的 RNA 拷贝引导核酸酶 Cas9,在病毒再次入侵时切断与之匹配的病毒 DNA。</p>
      <p>2012 年,Jennifer Doudna 和 Emmanuelle Charpentier 证明,Cas9 只需一条<b>向导 RNA</b> 就能被设定为切割任意选定的 DNA(2020 年诺贝尔化学奖)。向导 RNA 的 ${M.CRISPR.guide} 个碱基与靶序列配对;切割还需要一个 <b>PAM</b>(NGG),位于靶序列之后、不与向导配对的那条链上。Cas9 在 PAM 前 ${M.CRISPR.cutFromPam} bp 处切断两条链,产生平末端。</p>
      <p>随后细胞修复这个断口(6.4)。<b>非同源末端连接</b>常常增加或丢失几个碱基;在编码序列中,这通常会使阅读框移位,使基因失活,如图所示。如果提供带有所需改变的修复模板,<b>同源定向修复</b>就可以把它复制进去。较新的变体能在不切断两条链的情况下改变单个碱基(碱基编辑)。</p>
      <p>应用范围从在研究生物中敲除基因,到作物和医学。首个获批的 CRISPR 疗法(2023 年)用于治疗镰状细胞病(6.1),它并不修复突变,而是破坏造血干细胞中 <i>BCL11A</i> 基因的一个增强子,从而重新启动胎儿血红蛋白的表达。对胚胎进行编辑,其改变会遗传给后代,由此引发的伦理问题至今没有定论。</p>`,
    cam: { target: [ST.crispr, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'cas9', look: {}, scene: 'crispr',
    fig: "找到、切开、修复",
  },
];

export const PLATES = {
  leftEnd: { text: "EcoRI 切割后的左侧片段。它的下链比上链延伸得更远:形成单链突出端。", facts: () => [['site', M.ECORI.site], ['overhang', `5′ ${M.OVERHANG}`]] },
  rightEnd: { text: "右侧片段。它的上链以突出端开头,这个突出端可以与任何其他 EcoRI 末端配对。", facts: () => [['overhang', `5′ ${M.OVERHANG}`], ["预期每隔", `${n0(M.EXPECT_EVERY)} bp`]] },
  ecoRI: { text: "EcoRI 是二聚体:它结合回文序列,并在 G 与 A 之间切断每条链。", facts: () => [['site', `${M.ECORI.site},切点 G^AATTC`], ['palindrome', M.PALINDROME ? 'yes' : 'no']] },
  template: { text: "PCR 起始的那个分子(蓝色)。它留在管中,每个循环都被复制。", facts: () => [["30 个循环后的拷贝数", n0(M.COPIES_30)]] },
  copies: { text: "拷贝:每个拷贝都有一条较早的链(墨色)和一条在后来的循环中合成的链(红色)。", facts: s => { const S = M.pcrState(s.c); return [['cycle', `${S.n}`], ['copies', `${M.copies(S.n)}`]]; } },
  gelLadder: { text: "一组已知大小的片段阶梯,用来读取其他片段的大小。", facts: () => [["大小,bp", M.LADDER.join(', ')]] },
  gelUncut: { text: "未切割的片段:一条带。", facts: () => [['size', `${n0(M.INSERT.length)} bp`]] },
  gelDigest: { text: "用 EcoRI 切割的片段:三条带,最小的跑得最远。", facts: () => [["片段,bp", M.FRAGMENTS.join(', ')], ['sum', n0(M.FRAGMENTS.reduce((a, b) => a + b, 0))]] },
  primer: { text: "每条链都由此起始的引物。", facts: () => [['chains', `${M.READ.length}`]] },
  fragments: { text: "各种长度的链,每条都终止于一个带染料标记的双脱氧碱基。排序之后,它们的末位碱基依次拼出序列。", facts: () => [['read', `5′-${M.READ}-3′`]] },
  genomeSize: { text: "基因组大小,每一条线是前一条线的十倍。", facts: () => M.GENOMES.map(g => [g.name, M.sizeLabel(g.bp)]) },
  geneCount: { text: "蛋白质编码基因,约数。大小与基因数并不对应。", facts: () => M.GENOMES.map(g => [g.name, `~${n0(g.genes)}`]) },
  target: { text: "待编辑的 DNA:与向导匹配的 20-bp 靶序列,后面是 PAM。", facts: () => [['target', M.TARGET], ['PAM', M.PAM]] },
  guide: { text: "向导 RNA 的 20 个碱基,与靶链配对。", facts: () => [['length', `${M.CRISPR.guide} nt`]] },
  cas9: { text: "结合着向导的 Cas9。它需要 PAM 才能结合,然后切断两条链。", facts: () => [['PAM', 'NGG'], ['cut', `PAM 前 ${M.CRISPR.cutFromPam} bp,平末端`]] },
  indel: { text: "末端连接时多加入了一个碱基对:在基因中,就是移码。", facts: s => [['stage', M.CR_STAGES[M.crStage(s.c)][1]]] },
};
