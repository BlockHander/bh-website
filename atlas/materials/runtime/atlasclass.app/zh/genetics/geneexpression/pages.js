// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const G = M.GENE, big = x => x.toLocaleString('en-US');
const cod = s => s.match(/.{3}/g).join(' ');

export const PAGES = [
  {
    kicker: "第 4 章", title: "从基因到蛋白质", sub: "转录、加工、翻译",
    body: `
      <p class="lede">基因的碱基序列通过两步变成蛋白质的氨基酸序列:<b>转录</b>把 DNA 复制成 RNA,<b>翻译</b>则每次读取 RNA 上的三个碱基。</p>
      <p>克里克把这种信息的流动,即 DNA → RNA → 蛋白质,称为中心法则。(逆转录病毒和端粒酶可以把 RNA 复制回 DNA,但没有任何细胞能把蛋白质翻译回核酸。)</p>
      <p>本章先讲把基因与酶联系起来的实验,然后沿着一个基因依次讲转录、RNA 加工、遗传密码和核糖体。</p>`,
    cam: { target: [ST.tl, 0.4, 0], az: -12, el: 8, dist: 23 }, lit: 'ribosome', look: {}, scene: 'tl',
    fig: "核糖体读取密码子",
  },
  {
    kicker: '4.1', title: "一个基因,一种酶", sub: "比德尔和塔特姆",
    body: `
      <p class="lede">1941 年,乔治·比德尔和爱德华·塔特姆用 X 射线照射面包霉<i>脉孢菌(Neurospora)</i>,收集到一些不能再在基本培养基上生长的突变体,不过只要给予某一种特定的营养物质,它们就能生长。</p>
      <p>他们的学生阿德里安·斯尔布和诺曼·霍罗威茨整理了需要精氨酸的<i>脉孢菌</i>突变体(1944 年)。每一种都能在精氨酸上生长;有些也能在瓜氨酸上生长;有些在瓜氨酸或鸟氨酸上都能生长。共有三类,模式如下:</p>
      <table class="data">
        <tr><th>突变体</th>${M.PATH.media.map(m => `<th>${m}</th>`).join('')}</tr>
        ${M.MUTANTS.map((mu, m) => `<tr><td>${mu.name}</td>${M.PATH.media.map((_, k) => `<td>${M.grows(m, k) ? 'grows' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>这一模式符合一条代谢途径,${M.PATH.steps.join(' → ')},每一类在不同的步骤被阻断:突变体能在其阻断点<i>之后</i>生成的任何物质上生长。III 类只能在精氨酸上生长,所以它在最后一步被阻断;I 类能在鸟氨酸上生长,所以它的阻断点在鸟氨酸之前。</p>
      <p>每个突变破坏一个基因,并使一种酶失效,这就是<b>一个基因一种酶</b>假说;后来修正为一个基因一条多肽,因为许多蛋白质由不同基因产生的几条多肽构成,而且有些基因产生的 RNA 从不被翻译。</p>
      <p>他们的方法,即根据哪些中间产物能挽救哪些突变体来排列一条途径中的先后顺序,至今仍是遗传学家解析代谢途径的方法。</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'plates', look: {}, scene: 'path',
    fig: "哪种突变体在什么培养基上生长",
  },
  {
    kicker: '4.2', title: "转录", sub: "RNA 聚合酶复制一条链",
    body: `
      <p class="lede"><b>RNA 聚合酶</b>结合<b>启动子</b>,打开双螺旋,并以其中一条链,即<b>模板链</b>为模板合成互补的 RNA,把核苷酸加到 RNA 的 3′ 端。</p>
      <p>所以 RNA 的序列与另一条链,即<b>编码链</b>(非模板链)相同,只是以 U 代替 T。以本章的基因为例:</p>
      <table class="data">
        <tr><td>编码链</td><td>5′-${cod(G.coding)}-3′</td></tr>
        <tr><td>模板链</td><td>3′-${cod(G.template)}-5′</td></tr>
        <tr><td>mRNA</td><td>5′-${cod(G.mrna)}-3′</td></tr>
      </table>
      <p>与 DNA 聚合酶不同,RNA 聚合酶不需要引物。在 <i>E. coli</i> 中,一个 RNA 聚合酶在 σ 因子的引导下,通过起点上游的两段短序列找到启动子:−35 框(共有序列 ${M.PROMOTER.m35})和 −10 框(${M.PROMOTER.m10}),二者相距约 ${M.PROMOTER.spacer} bp。启动子越接近共有序列,起始转录就越频繁。</p>
      <p>转录在<b>终止子</b>处结束。在细菌中,常见的一种终止子是 RNA 中富含 GC 的发夹结构,后面跟着一串 U,它使 RNA–DNA 杂交链松动,直至分离。</p>
      <p>真核生物有三种核 RNA 聚合酶:I(大多数 rRNA)、II(mRNA)和 III(tRNA、5S rRNA)。Pol II 不能单独找到启动子:要先装配通用转录因子,许多启动子位于起点上游约 25–30 bp 处的 TATA 框(共有序列 ${M.PROMOTER.tata})上。</p>`,
    cam: { target: [ST.tx, 0.6, 0], az: 0, el: 3, dist: 25 }, lit: 'rnap', look: {}, scene: 'tx',
    fig: "RNA 聚合酶沿着基因移动",
  },
  {
    kicker: '4.3', title: "RNA 加工", sub: "帽、尾和剪接",
    body: `
      <p class="lede">真核基因最初的转录产物,即前体 mRNA,要先在细胞核中加工,然后才被运出并翻译。</p>
      <p><b>5′ 帽:</b>一个 7-甲基鸟苷,通过一种特殊的 5′–5′ 三磷酸桥连接在第一个核苷酸上。它保护 5′ 端,并帮助核糖体找到 mRNA。</p>
      <p><b>3′ poly(A) 尾:</b>RNA 在 AAUAAA 信号之后被切断,然后不需要模板地加上约 ${M.SPLICE.tail} 个 A。尾帮助 mRNA 运出细胞核,并决定它能存在多久。</p>
      <p><b>剪接:</b>基因被分成保留下来的<b>外显子</b>和被去除的<b>内含子</b>。剪接体由小分子 RNA 和蛋白质构成,通过内含子 5′ 端的 GU、3′ 端的 AG 以及二者之间的分支点 A 识别内含子,把它环成套索状切下,并把外显子连接起来。</p>
      <p>图中,一个 ${big(M.PRE_NT)} 个核苷酸的前体 mRNA(外显子 ${M.SPLICE.exons.join(', ')};内含子 ${M.SPLICE.introns.join(', ')})变成了 ${M.EXON_NT} 的 mRNA,外加帽和尾。在人类基因中,内含子通常远多于外显子。</p>
      <p><b>可变剪接</b>把同一个基因的不同外显子连接在一起,所以一个基因可以产生多种蛋白质。人类含多个外显子的基因中,超过 90% 有不止一种剪接方式。一个有 <i>k</i> 个可选外显子的基因,每个外显子要么保留要么去除,可以产生 2<sup><i>k</i></sup> 种 mRNA。纪录属于果蝇的 <i>Dscam</i>,它有 ${M.DSCAM_CLUSTERS.join(', ')} 组可变外显子,每组选择一个:${M.DSCAM_CLUSTERS.join(' × ')} = ${big(M.DSCAM)} 种可能的蛋白质。</p>
      <p>细菌的 mRNA 没有帽,内含子也很少见,而且翻译可以在 RNA 仍在合成时就开始(4.6)。</p>`,
    cam: { target: [ST.splice, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'introns', look: {}, scene: 'splice',
    fig: "内含子被去除,外显子被连接",
  },
  {
    kicker: '4.4', title: "遗传密码", sub: "每个氨基酸对应三个碱基",
    body: `
      <p class="lede">四种碱基必须拼出二十种氨基酸。两个碱基一组只能有 4<sup>2</sup> = 16 个“词”;三个一组有 4<sup>3</sup> = 64 个,足够用而且有富余。</p>
      <p>1961 年,克里克、布伦纳及其同事证明,密码是从一个固定的起点开始、按三联体阅读的,中间没有间隔。在一个噬菌体基因中,增加或缺失一个碱基(移码)会破坏它,但靠得很近的三次增加或三次缺失常常能使它恢复。</p>
      <p>同一年,马歇尔·尼伦伯格和海因里希·马太把人工合成的 RNA poly(U) 加入无细胞翻译系统,得到了聚苯丙氨酸:UUU 代表 Phe。到 1966 年,全部 64 个密码子都已确定。</p>
      <table class="data">
        <tr><td>密码子</td><td>64</td></tr>
        <tr><td>有义密码子</td><td>${M.SENSE} 个,对应 20 种氨基酸</td></tr>
        <tr><td>终止密码子</td><td>${M.STOPS.join(', ')}</td></tr>
        <tr><td>起始密码子</td><td>AUG(Met)</td></tr>
      </table>
      <p>密码是<b>简并的</b>(有冗余):大多数氨基酸有多个密码子,Leu、Ser 和 Arg 各有六个,Met 和 Trp 各有一个。同义密码子通常在第三位碱基上不同。密码<b>几乎是通用的</b>:线粒体和少数生物对一两个密码子的解读不同。</p>
      <p>每一段 RNA 都可以按三种<b>阅读框</b>来读;起始密码子决定选用哪一种。图中把同一条序列按三种方式阅读:</p>
      <table class="data">
        ${M.FRAMES.map((fr, k) => `<tr><td>阅读框 ${k + 1}</td><td>${fr.join('-')}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.code, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'codons', look: {}, scene: 'code',
    fig: "一条序列,三种阅读框",
  },
  {
    kicker: '4.5', title: "平移", sub: "核糖体与 tRNA",
    body: `
      <p class="lede"><b>核糖体</b>沿着 mRNA 按 5′ → 3′ 方向一次移动一个密码子,并把<b>转运 RNA</b> 带来的氨基酸连接起来。</p>
      <p>每个 tRNA 都有一个<b>反密码子</b>,即与密码子反向平行配对的三个碱基,并在它的 3′ 端携带相应的氨基酸。称为氨酰-tRNA 合成酶的酶,每种氨基酸对应一种,把正确的氨基酸连接到正确的 tRNA 上:是它们,而不是核糖体,完成了解码。</p>
      <p>细胞需要的 tRNA 种类少于 61 种,因为在密码子第三位碱基处的配对比较松散,称为<b>摆动</b>。反密码子第一位(5′)的 G 可与 C 或 U 配对;该位置的次黄嘌呤核苷(I)可与 U、C 或 A 配对。</p>
      <p>核糖体由 rRNA 和蛋白质构成的两个亚基组成:细菌的是 30S 和 50S(合起来为 70S),真核生物的是 40S 和 60S(80S)。二者之间有三个 tRNA 位点:</p>
      <table class="data">
        <tr><td>A 位</td><td>进入的氨酰-tRNA</td></tr>
        <tr><td>P 位</td><td>结合着延伸中肽链的 tRNA</td></tr>
        <tr><td>E 位</td><td>空载的 tRNA,正在离开</td></tr>
      </table>
      <p><b>起始:</b>小亚基、起始 tRNA(Met;细菌中为甲酰-Met)和起始密码子装配在一起,然后大亚基加入。<b>延伸:</b>一个 tRNA 进入 A 位;大亚基的 rRNA 是一种核酶,把肽链转移到它的氨基酸上;核糖体前进一个密码子。<b>终止:</b>释放因子识别终止密码子,肽链被释放。</p>
      <p>图中的 mRNA 5′-${cod(G.mrna)}-3′ 得到 ${G.protein.join('-')}。每个氨基酸消耗 ${M.TL.bondsPerAA} 个高能键:2 个用于使 tRNA 携带氨基酸,1 个 GTP 用于把它带入,1 个用于前移。细菌的核糖体每秒添加约 ${M.TL.rateBact.join('–')} 个氨基酸;真核生物的则只有几个。</p>`,
    cam: { target: [ST.tl, 0.3, 0], az: 0, el: 3, dist: 21 }, lit: 'trnas', look: {}, scene: 'tl',
    fig: "逐个密码子地延伸",
  },
  {
    kicker: '4.6', title: "同时有许多拷贝", sub: "转录与翻译偶联",
    body: `
      <p class="lede">细菌没有细胞核,所以核糖体在 RNA 聚合酶仍在合成 mRNA 时就装载到它上面。</p>
      <p>1970 年,奥斯卡·米勒及其同事把 <i>E. coli</i> 的基因铺在电子显微镜的载网上,看到的正是图中的景象:一条 DNA 链上有许多 RNA 聚合酶,每个聚合酶下都垂着一条 mRNA,聚合酶走得越远,mRNA 越长,每条 mRNA 上都缀满了核糖体。</p>
      <p>一条 mRNA 上的一串核糖体称为<b>多聚核糖体</b>(polysome)。真核生物的 mRNA 在加工并运出细胞核后,在细胞质中也带有多聚核糖体。</p>
      <p>偶联使细菌能够在基因转录的同时通过翻译来调控它,如 <i>trp</i> 操纵子的衰减作用(第 5 章)。这也意味着细菌的 mRNA 寿命很短,往往只有几分钟,所以细胞合成的蛋白质与转录紧密对应。</p>
      <table class="data">
        <tr><th></th><th>细菌</th><th>真核生物</th></tr>
        <tr><td>翻译的位置</td><td>边转录边翻译</td><td>运出后在细胞质中</td></tr>
        <tr><td>帽和尾</td><td>无</td><td>有</td></tr>
        <tr><td>内含子</td><td>少见</td><td>常见</td></tr>
        <tr><td>每条 mRNA 上的基因数</td><td>常有多个(操纵子)</td><td>通常一个</td></tr>
      </table>`,
    cam: { target: [ST.poly, -0.2, 0], az: 0, el: 3, dist: 24 }, lit: 'polysomes', look: {}, scene: 'poly',
    fig: "聚合酶后面跟着核糖体",
  },
];

export const PLATES = {
  mrna: { text: "mRNA,按 5′ → 3′ 方向以密码子为单位阅读。", facts: () => [['mRNA', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "核糖体:mRNA 上有一个小亚基,上方有一个大亚基,二者之间有供 tRNA 使用的 A、P 和 E 位。", facts: s => [["P 位中的密码子", `${M.tlStep(s.c) + 1} of ${M.TL.codons}`], ['bacteria', "30S + 50S = 70S"], ['eukaryotes', "40S + 60S = 80S"]] },
  trnas: { text: "tRNA(蓝色)。正在进入的与 A 位的密码子配对;P 位的结合着肽链;空载的从 E 位离开。", facts: () => [["有义密码子", `${M.SENSE}`], ['pairing', "反密码子与密码子,反向平行"]] },
  chain: { text: "多肽链,第一个氨基酸(Met)为深色,每个密码子使它增长一个氨基酸。", facts: s => [["到目前为止", G.protein.slice(0, Math.min(M.tlStep(s.c) + 1, G.protein.length)).join('-')]] },
  pathway: { text: "精氨酸合成途径:每个箭头是由一种酶催化的反应,这种酶是一个基因的产物。", facts: () => [['steps', M.PATH.steps.join(' → ')]] },
  plates: { text: "每一类突变体在每种培养基上的情况。突变体能在其阻断步骤之后生成的任何中间产物上生长。", facts: () => M.MUTANTS.map((mu, m) => [mu.name, M.PATH.media.filter((_, k) => M.grows(m, k)).join(', ')]) },
  txDNA: { text: "基因:上方是编码链,下方是模板链。只有模板链被读取。", facts: () => [["编码链 5′→3′", G.coding], ["模板链 3′→5′", G.template]] },
  promoter: { text: "启动子(蓝色),聚合酶在此结合,DNA 首先在此打开;以及终止子(灰色),聚合酶在此脱离。", facts: () => [["−35 框", M.PROMOTER.m35], ["−10 框", M.PROMOTER.m10], ["TATA 框", M.PROMOTER.tata]] },
  rnap: { text: "RNA 聚合酶撑开一个未配对的 DNA 泡,并把核糖核苷酸加到 RNA 的 3′ 端。", facts: s => [['transcribed', `${Math.round(100 * M.txU(s.c))}%`], ["需要引物", 'no']] },
  txRNA: { text: "转录产物,从其 5′ 端开始,从聚合酶中延伸出来。", facts: () => [['mRNA', G.mrna]] },
  exons: { text: "外显子(红色),被保留并首尾相连。", facts: () => [['exons', `${M.SPLICE.exons.join(' + ')} = ${M.EXON_NT} nt`]] },
  introns: { text: "内含子,被剪接体环出并去除。每个都以 GU 开头,以 AG 结尾。", facts: () => [['introns', `${M.SPLICE.introns.join(' + ')} nt`], ['pre-mRNA', `${big(M.PRE_NT)} nt`]] },
  capTail: { text: "5′ 帽(蓝色小球)和 poly(A) 尾(蓝色链),在细胞核中加上。", facts: () => [['cap', "7-甲基鸟苷,5′–5′"], ['tail', `≈ ${M.SPLICE.tail} 个 A`]] },
  frameRNA: { text: "一条短 mRNA。它上面没有任何标记指明一个密码子在哪里结束、下一个在哪里开始。", facts: () => [['sequence', M.FRAME_SEQ]] },
  codons: { text: "正在阅读的读框中的密码子,白色和蓝色交替出现,下方是每个密码子所代表的氨基酸。", facts: s => { const k = M.frameAt(s.c); return [['frame', `${k + 1}`], ['reads', M.FRAMES[k].join('-')]]; } },
  polyDNA: { text: "一个细菌基因,启动子在左侧。", facts: () => [['nucleus', 'none']] },
  polymerases: { text: "RNA 聚合酶沿着基因一个接一个地前进。走得越远,身后的 mRNA 越长。", facts: () => [["可见", `${M.POLY.rnas}`]] },
  polysomes: { text: "核糖体(蓝色)装载到每条正在延长的 mRNA 上:翻译在转录完成之前就开始了。", facts: () => [['seen', "米勒、哈姆卡洛和托马斯,1970 年"]] },
};
