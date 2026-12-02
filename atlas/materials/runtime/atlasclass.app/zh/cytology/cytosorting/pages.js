// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 3 章", title: "蛋白质分选", sub: "信号序列、核孔和内质网",
    body: `
      <p class="lede">人体细胞能制造约一万种蛋白质,几乎都是在细胞质基质中的核糖体上合成的。每一种都必须到达正确的区室,而且每一种都带着自己的“地址”。</p>
      <p>这个地址就是<b>信号序列</b>:一小段能被受体识别的氨基酸。京特·布洛贝尔(Günter Blobel)阐明了进入内质网的蛋白质的这一机制,并因此获得 1999 年诺贝尔奖。</p>
      <p>本章先画出各个区室的图,再读懂这些信号,然后依次追踪三种进入方式:穿过核孔,在合成的同时进入内质网,以及合成之后进入线粒体。</p>`,
    cam: { target: [ST.comp, 0, 0], az: -10, el: 8, dist: 29 }, lit: 'cellComp', look: {}, scene: 'comp',
    fig: "细胞的各个区室",
  },
  {
    kicker: '3.1', title: "区室化", sub: "一个由许多“房间”组成的细胞",
    body: `
      <p class="lede">真核细胞被膜分隔成许多区室,每个区室都有自己的一套蛋白质和自己的化学环境:溶酶体呈酸性,内质网是氧化性的,细胞质基质是还原性的。</p>
      <p>在一个体积约为 ${big(M.CELL_VOL)} µm³ 的肝细胞(hepatocyte)中:</p>
      <table class="data">
        <tr><th>区室</th><th>占体积的百分比</th></tr>
        ${M.VOLUME.map(([n, p]) => `<tr><td>${n}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p>它含有约 ${M.COUNTS.map(([n, k]) => `${big(k)} ${n}`).join(', ')}。${M.VOLUME[1][1]}% 的体积由 ${big(M.COUNTS[0][1])} 个线粒体分享,每个线粒体约为 ${f(M.MITO_VOL, 2)} µm³。</p>
      <p>蛋白质在区室之间移动有三种方式:</p>
      <table class="data">
        <tr><th>方式</th><th>在哪些区室之间</th><th>如何进行</th></tr>
        ${M.ROUTES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>内质网、高尔基体、内体和溶酶体组成一个由囊泡相连的<b>内膜系统</b>(第 4 章)。线粒体、质体和过氧化物酶体则自成一体:它们的蛋白质直接来自细胞质基质。</p>`,
    cam: { target: [ST.comp, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'volumes', look: {}, scene: 'comp',
    fig: "各区室的体积",
  },
  {
    kicker: '3.2', title: "信号序列", sub: "用氨基酸写成的地址",
    body: `
      <p class="lede">信号靠的是它的性质,而不是确切的字母:许多不同的内质网信号都能起作用,只要它们含有一段疏水残基。把一个信号移到另一种蛋白质上,那个蛋白质就会去信号所指的地方。</p>
      <table class="data">
        <tr><th>去向</th><th>在肽链中的位置</th><th>例子</th><th>它是什么</th></tr>
        ${M.SIGNALS.map(s => `<tr><td>${s.to}</td><td>${s.where}</td><td><code>${s.seq}</code></td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>这些例子用单字母代码表示:内质网信号序列;KDEL(Lys-Asp-Glu-Leu);酵母细胞色素 <i>c</i> 氧化酶亚基 IV 的前导序列,含 ${M.POS(M.SIGNALS[2].seq)} 个带正电的残基和 ${M.NEG(M.SIGNALS[2].seq)} 个带负电的残基;SV40 病毒大 T 抗原的核定位信号(NLS);以及过氧化物酶体信号 SKL。</p>
      <p>有些信号用过之后会被切掉(内质网信号、线粒体前导序列);另一些则保留下来,因为它们必须一直起作用(NLS:每次有丝分裂后都要重新形成细胞核,核蛋白必须再次被输入)。没有信号的蛋白质留在细胞质基质中。</p>
      <p>出错会带来后果。在 1 型原发性高草酸尿症中,一个突变使肝脏酶 AGT 在原有的过氧化物酶体信号之外又获得了线粒体信号;它被送到线粒体,在那里无法发挥作用。</p>`,
    cam: { target: [ST.signals, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'chains', look: {}, scene: 'signals',
    fig: "五种信号,五个目的地",
  },
  {
    kicker: '3.3', title: "核孔", sub: "门控运输与 Ran 循环",
    body: `
      <p class="lede">核被膜由两层膜构成,在典型的哺乳动物细胞中被 ${M.NPC.pores} 个<b>核孔复合体</b>穿过。每个核孔(${M.NPC.mass},脊椎动物)由约 ${M.NPC.nups} 种核孔蛋白(nucleoporin)构成 ${M.NPC.fold} 重对称的环。</p>
      <p>小分子可以自由扩散通过。分子量大于约 ${M.NPC.free} kDa 时,通过由无序的 FG 重复核孔蛋白织成的网状孔道的扩散会变得非常缓慢,蛋白质需要“护送者”:<b>核输入受体</b>(输入蛋白,importin),它结合货物的 NLS,并挤过这张网。</p>
      <p>使输入只能单向进行的是一种小 GTP 酶,<b>Ran</b>。它的交换因子位于染色质上,所以细胞核中的 Ran 大多是 Ran-GTP;它的 GTP 酶激活蛋白在细胞质基质中,所以那里的 Ran 是 Ran-GDP。在图中:</p>
      <table class="data">
        <tr><th>步骤</th><th></th></tr>
        <tr><td>1</td><td>输入蛋白在细胞质基质中与货物结合</td></tr>
        <tr><td>2</td><td>这一对分子穿过核孔</td></tr>
        <tr><td>3</td><td>Ran-GTP 在细胞核中与输入蛋白结合,货物被释放</td></tr>
        <tr><td>4</td><td>输入蛋白–Ran-GTP 返回细胞质基质</td></tr>
        <tr><td>5</td><td>GTP 被水解;Ran-GDP 放开输入蛋白,准备运送下一个货物</td></tr>
      </table>
      <p>输出沿同一循环反方向进行:输出蛋白(exportin)只有在细胞核中与 Ran-GTP 一起时才结合货物,并在细胞质基质中 GTP 被水解时放下货物。无论哪个方向,能量都来自 GTP,方向则取决于 Ran-GTP 的位置。</p>
      <p>这里的运输量很大。人的细胞复制它的 ${f(M.HIST.genome / 1e9)} × 10<sup>9</sup> 个碱基对时,需要约 ${f(M.HISTONES / 1e8)} × 10<sup>8</sup> 个新的组蛋白(每 ${M.HIST.bp} bp ${M.HIST.perNuc} 个),这些组蛋白都要在 ${M.HIST.sHours} 小时的 S 期内输入:有 3,500 个核孔的话,每个核孔每分钟约要输入 ${big(M.histPerPoreMin(3500))} 个组蛋白。</p>`,
    cam: { target: [ST.pore, 0, 0], az: -14, el: 10, dist: 26 }, lit: 'importin', look: {}, scene: 'pore',
    fig: "通过核孔输入",
  },
  {
    kicker: '3.4', title: "进入内质网", sub: "共翻译输入",
    body: `
      <p class="lede">去往内质网、高尔基体、溶酶体、质膜或细胞外的蛋白质,开头都一样:它们在还没合成完的时候,就被穿进了内质网。</p>
      <p>当 N 端信号序列离开核糖体时,<b>信号识别颗粒</b>(SRP)与它结合,并使翻译暂停。SRP 把核糖体带到内质网膜上的 <b>SRP 受体</b>,受体再把它交给 <b>Sec61 转位子</b>,这是一个由 ${M.SEC61.helices} 条螺旋组成的孔道。SRP 离开,翻译恢复,肽链径直穿过孔道进入内质网腔。<b>信号肽酶</b>把信号肽切掉。</p>
      <p>做这项工作的核糖体使内质网呈“粗糙”状。核糖体事先并没有被指定:同一个核糖体既制造细胞质基质蛋白,也制造内质网蛋白,取决于它正在合成的蛋白质有没有信号。</p>
      <p>膜蛋白也在同一台机器里合成。第二段疏水序列,即<b>停止转移</b>序列,会使穿入停止;转位子向侧面打开,让这一段进入脂双层,它就留在那里成为跨膜螺旋。内部的<b>信号锚</b>序列可以使穿入以任一方向开始。起始信号与终止信号交替出现,把多次跨膜的蛋白来回编织,所以它的拓扑结构就写在它的序列中。</p>
      <p>在内腔中,新蛋白被分子伴侣(BiP)折叠,由蛋白质二硫键异构酶形成二硫键,而且大多数蛋白会在序列 Asn-X-Ser/Thr 中的天冬酰胺上获得一条含 14 个糖的 N-连接寡糖。错误折叠的蛋白被送回细胞质基质,在蛋白酶体中被降解;如果它们堆积起来,<b>未折叠蛋白反应</b>会减慢翻译并制造更多分子伴侣。</p>`,
    cam: { target: [ST.srp, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'chainER', look: {}, scene: 'srp',
    fig: "一个蛋白质正在穿入内质网",
  },
  {
    kicker: '3.5', title: "线粒体和过氧化物酶体", sub: "翻译后输入",
    body: `
      <p class="lede">线粒体有自己的小基因组,人的为 ${big(M.MITO.mtDNA)} 个碱基对,含 ${M.MITO.genes} 个基因,但只编码 ${M.MITO.mtProteins} 种蛋白质。另外约 ${big(M.MITO.proteome)} 种蛋白在细胞质基质中合成后输入:占线粒体蛋白质组的 ${f(M.IMPORTED * 100, 0)}%。</p>
      <p>它们是在翻译之后以未折叠状态输入的。细胞质基质中的分子伴侣使前体蛋白不致折叠;它的 N 端<b>前导序列</b>是一段一侧带正电荷的两亲性螺旋,被外膜上的 <b>TOM</b> 复合体识别。肽链先穿过 TOM,再穿过内膜上的 <b>TIM23</b>,在这里有两种能量来源把它拉进去:</p>
      <table class="data">
        <tr><th>能量来源</th><th>作用</th></tr>
        <tr><td>膜电位(≈ ${M.DPSI} mV,基质一侧为负)</td><td>把带正电的前导序列拉过内膜</td></tr>
        <tr><td>ATP,由基质 Hsp70 使用</td><td>像棘轮一样把肽链的其余部分拉进去</td></tr>
      </table>
      <p>在基质中,加工肽酶切去前导序列,蛋白折叠。通过同一个 TOM 复合体的其他途径,可以把蛋白质送入外膜(β 桶插入机器)、膜间隙或内膜。</p>
      <p><b>过氧化物酶体</b>输入的蛋白质是已经折叠好的,甚至是寡聚体,通过由它们的受体 PEX5 自己形成的孔道进入。它们的信号是 C 端的 SKL(PTS1)或 N 端的 PTS2。在泽尔韦格综合征(Zellweger syndrome)中,缺少一种过氧化物酶体生成蛋白(peroxin),过氧化物酶体成了空壳,极长链脂肪酸便积累起来。</p>`,
    cam: { target: [ST.mito, 0, 0], az: -12, el: 8, dist: 26 }, lit: 'precursor', look: {}, scene: 'mito',
    fig: "穿过两层膜进入基质",
  },
];

export const PLATES = {
  cellComp: { text: "一个被剖开的细胞:细胞核、围绕它的粗面内质网、高尔基体堆叠、线粒体,以及小的过氧化物酶体、溶酶体和内体。", facts: () => M.COUNTS.map(([n, k]) => [n, big(k)]) },
  volumes: { text: "肝细胞体积在各区室中所占的份额,随图的运行逐项计入。", facts: () => M.VOLUME.slice(0, 5).map(([n, p]) => [n, `${p}%`]) },
  destinations: { text: "每条肽链的去向:内质网、回到内质网、线粒体、细胞核、过氧化物酶体。", facts: () => M.SIGNALS.map(s => [s.to, s.where]) },
  chains: { text: "五种蛋白质及其红色的信号:在 N 端、在 C 端,或在肽链内部。", facts: s => { const g = M.SIGNALS[M.sigAt(s.c)]; return [['signal', g.seq], ['to', g.to], ['what', g.what]]; } },
  envelope: { text: "两层膜,外膜与内质网相连续,在每个核孔处相接。", facts: () => [["每个细胞核的核孔数", M.NPC.pores]] },
  npc: { text: "核孔蛋白的环和辐,围绕着一条衬有无序 FG 重复序列的中央通道。", facts: () => [['mass', M.NPC.mass], ["核孔蛋白的种类", `≈ ${M.NPC.nups}`], ['symmetry', `${M.NPC.fold}-fold`]] },
  importin: { text: "输入蛋白(蓝色)携带带有 NLS(红色)的货物穿过核孔,并在细胞核中把它释放。", facts: s => [['step', M.poreStep(s.c)]] },
  ran: { text: "细胞核中的 Ran-GTP 把输入蛋白从货物上拉开;细胞质基质中的 GTP 水解使输入蛋白再次获得自由。", facts: () => [["GEF(生成 Ran-GTP)", "在染色质上,位于细胞核中"], ["GAP(生成 Ran-GDP)", "在细胞质基质中"]] },
  erMembrane: { text: "内质网膜,与外层核膜相连续。", facts: () => [['lumen', "氧化性的,富含分子伴侣"]] },
  translocon: { text: "Sec61:穿过膜的通道,空闲时被堵住,带有一道侧门,可让螺旋进入脂双层。", facts: () => [['helices', `${M.SEC61.helices}`]] },
  ribosome: { text: "一个 80S 核糖体正在翻译 mRNA;它停靠在转位子上,使肽链径直从孔道穿出。", facts: () => [['subunits', "60S + 40S"]] },
  srp: { text: "SRP 在信号刚露出时与它结合,使翻译暂停,并把核糖体带到它的受体上。", facts: s => [['step', M.erStep(s.c)]] },
  chainER: { text: "不断延长的肽链穿过转位子;信号肽酶在内腔中把信号(红色)切掉。", facts: s => [['step', M.erStep(s.c)]] },
  mitoMembranes: { text: "外膜、膜间隙和内膜,外侧为正,基质一侧为负。", facts: () => [['voltage', `≈ ${M.DPSI} mV`]] },
  tomtim: { text: "TOM(外膜)和 TIM23(内膜),在接触位点上对齐。", facts: () => [['TOM', "外膜转位酶(Translocase of the Outer Membrane)"], ['TIM', "内膜转位酶(Translocase of the Inner Membrane)"]] },
  precursor: { text: "一个未折叠的前体蛋白被它的前导序列(红色)引导;在基质中前导序列被切去,蛋白折叠。", facts: s => [['step', M.mitoStep(s.c)]] },
};
