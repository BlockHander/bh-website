// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${Math.round(x * 100)}%`;
const CG = M.chargaff(30);

export const PAGES = [
  {
    kicker: "第 3 章", title: "DNA 及其复制", sub: "复制双螺旋",
    body: `
      <p class="lede">基因是一段 DNA,而 DNA 靠四种碱基的排列顺序携带信息。它的结构一眼就能说明这些信息是如何被复制的。</p>
      <p>本章先讲证明基因由 DNA 构成的实验,然后是双螺旋、证明它如何被复制的实验、复制叉处的分子机器、这项工作的规模,以及染色体末端的特殊问题。</p>`,
    cam: { target: [ST.helix, 0, 0], az: -14, el: 10, dist: 22 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "双螺旋",
  },
  {
    kicker: '3.1', title: "遗传物质", sub: "蛋白质还是 DNA?",
    body: `
      <p class="lede">染色体由 DNA 和蛋白质构成。直到 1940 年代,大多数生物学家都押注蛋白质:二十种氨基酸看起来比四种碱基是更丰富的“字母表”。</p>
      <table class="data">
        <tr><th>年份</th><th>人物</th><th>发现</th></tr>
        ${M.HISTORY.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
      </table>
      <p><b>格里菲思</b>给小鼠注射肺炎球菌。活的光滑型(S)细菌使小鼠死亡;活的粗糙型(R)细菌或加热杀死的 S 型细菌则不会;但加热杀死的 S 型细菌与活的 R 型细菌混合后却会,而且在死鼠体内又找到了活的 S 型细菌。死细胞中的某种物质使 R 型菌株发生了可遗传的<b>转化</b>。</p>
      <p><b>埃弗里、麦克劳德和麦卡蒂</b>纯化了转化因子,并每次破坏一类分子。破坏蛋白质或 RNA 的酶不影响它的活性;DNA 酶则使它失活。</p>
      <p><b>赫尔希和蔡斯</b>(见图)用两种方式标记 T2 噬菌体。用 <sup>35</sup>S 培养的噬菌体,蛋白质被标记(DNA 不含硫);用 <sup>32</sup>P 培养的噬菌体,DNA 被标记(大多数蛋白质不含磷)。噬菌体感染细菌后,用厨房搅拌器把它们的外壳剪切下来。<sup>35</sup>S 大多留在液体中,与空壳在一起;<sup>32</sup>P 进入了细胞,随后产生了新的噬菌体。进入细胞并指导新噬菌体形成的物质是 DNA。</p>`,
    cam: { target: [ST.phage, -0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'phageDNA', look: {}, scene: 'phage',
    fig: "DNA 进入细胞,外壳留在外面",
  },
  {
    kicker: '3.2', title: "双螺旋", sub: "沃森、克里克、富兰克林和威尔金斯",
    body: `
      <p class="lede">1953 年,詹姆斯·沃森和弗朗西斯·克里克提出了这一结构,依据的是罗莎琳德·富兰克林和莫里斯·威尔金斯的 X 射线照片,以及埃尔文·查加夫的碱基计数结果。</p>
      <p>每条链都是一条核苷酸链:一个脱氧核糖、一个磷酸基团和四种碱基之一,即嘌呤类的腺嘌呤(A)和鸟嘌呤(G),以及嘧啶类的胸腺嘧啶(T)和胞嘧啶(C)。磷酸二酯键把一个糖的 3′ 碳与下一个糖的 5′ 碳连接起来,所以一条链有方向,即 5′ 到 3′。</p>
      <p>两条链相互缠绕,方向<b>反向平行</b>,碱基在内侧。A 与 T 之间形成两个氢键,G 与 C 之间形成三个氢键:嘌呤总是与嘧啶相对,所以螺旋的直径恒为 ${M.HELIX.diameter} nm。B 型 DNA 每圈约有 ${M.HELIX.turn} 个碱基对,相邻碱基对相距 ${M.HELIX.rise} nm,每圈 ${f(M.PITCH)} nm。</p>
      <p>碱基配对解释了<b>查加夫法则</b>:在双链 DNA 中,A = T,G = C。如果一个基因组中 A 占 ${CG.A}%,那么 T 占 ${CG.T}%,G 占 ${CG.G}%,C 占 ${CG.C}%。(单链病毒不必遵守这些法则。)</p>
      <p>图中的这条链 5′-${M.HELIX.seq}-3′,G + C 占 ${pct(M.gc(M.HELIX.seq))},与互补链之间有 ${M.hbonds(M.HELIX.seq)} 个氢键。G + C 越多,氢键越多,分开两条链所需的温度也越高。</p>
      <p>人类细胞中每份基因组拷贝有 ${sci(M.HUMAN_BP)} 个碱基对,每个碱基对 ${M.HELIX.rise} nm,拉直后约 ${f(M.HUMAN_M, 1)} m 长。细胞里有两份拷贝,约 2 m,被塞进只有几微米宽的细胞核中。</p>
      <p>沃森和克里克的论文以一句著名的轻描淡写结尾:这种配对方式“立即提示了遗传物质可能的复制机制”。</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 4, dist: 20 }, lit: 'backbone', look: {}, scene: 'helix',
    fig: "反向平行的两条链,配对的碱基",
  },
  {
    kicker: '3.3', title: "半保留复制", sub: "梅塞尔森和斯塔尔,1958 年",
    body: `
      <p class="lede">如果每条链都是模板,那么每个新的双螺旋应当保留一条旧链,并得到一条新链。马修·梅塞尔森和富兰克林·斯塔尔用氮同位素检验了这一点。</p>
      <p>他们让大肠杆菌(<i>E. coli</i>)在 <sup>15</sup>N 中生长许多代,使它所有的 DNA 都变重,然后转入 <sup>14</sup>N,每一代取一次样。在氯化铯密度梯度中离心时,DNA 停留在与其密度相同的位置:重链在 ${M.MS.rho.heavy} g/cm³,轻链在 ${M.MS.rho.light}。</p>
      <table class="data">
        <tr><th>代数</th><th>重</th><th>杂种</th><th>轻</th></tr>
        ${[0, 1, 2, 3, 4].map(n => { const s = M.semi(n); return `<tr><td>${n}</td><td>${pct(s.heavy)}</td><td>${pct(s.hybrid)}</td><td>${pct(s.light)}</td></tr>`; }).join('')}
      </table>
      <p>一代之后只有一条带,位于中间,即 ${M.MS.rho.hybrid}:每个分子都是一半旧、一半新。两代之后,一半是杂种,一半是轻链。经过 <i>n</i> ≥ 1 代后,杂种所占的比例是 2/2<sup><i>n</i></sup>,因为最初的两条旧链从不丢失,也不会再相互配对。</p>
      <p>另外两种假说都不成立。<b>全保留</b>复制(旧螺旋保持完整)在一代之后会得到重带和轻带,没有杂种带。<b>弥散</b>复制(新旧片段沿每条链混合)在每一代都只有一条带,每次向轻的方向移动,永远不会分成两条。第二代的结果排除了它。</p>`,
    cam: { target: [ST.ms, 0, 0], az: 0, el: 3, dist: 21 }, lit: 'bands', look: {}, scene: 'ms',
    fig: "重、杂种、轻",
  },
  {
    kicker: '3.4', title: "复制叉", sub: "前导链和后随链",
    body: `
      <p class="lede">DNA 聚合酶只能把核苷酸加到 3′ 末端,所以新链按 5′ → 3′ 方向延伸,而且它们不能从零开始合成一条链。正是这两条规则,使复制叉上的两条链以两种不同的方式合成。</p>
      <p><b>解旋酶</b>把亲代螺旋解开;单链结合蛋白使两条链保持分开;复制叉前方的<b>拓扑异构酶</b>切断并重新连接 DNA,以释放扭转的张力。</p>
      <p><b>引发酶</b>合成一小段 RNA <b>引物</b>,给聚合酶提供一个 3′ 末端。随后<b>前导链</b>在同一个引物上连续地朝复制叉方向延伸。</p>
      <p>另一条模板的方向相反。它的新链即<b>后随链</b>是分段合成的,每一段都在靠近复制叉处的新引物上起始,并朝远离复制叉的方向延伸:这些片段就是<b>冈崎片段</b>,在细菌中长 ${M.OKAZAKI.bacteria[0]}–${big(M.OKAZAKI.bacteria[1])} 个核苷酸,在真核生物中长 ${M.OKAZAKI.eukaryotes[0]}–${M.OKAZAKI.eukaryotes[1]} 个。</p>
      <p>在大肠杆菌(<i>E. coli</i>)中,DNA 聚合酶 III 合成两条链,DNA 聚合酶 I 把每个 RNA 引物换成 DNA,<b>DNA 连接酶</b>封合片段之间的缺口。</p>
      <table class="data">
        <tr><th>酶</th><th>作用</th></tr>
        <tr><td>解旋酶</td><td>使两条链分开</td></tr>
        <tr><td>拓扑异构酶</td><td>缓解复制叉前方的过度缠绕</td></tr>
        <tr><td>引发酶</td><td>合成 RNA 引物</td></tr>
        <tr><td>DNA 聚合酶 III</td><td>按 5′ → 3′ 方向延伸引物,并校对</td></tr>
        <tr><td>DNA 聚合酶 I</td><td>切除引物,并用 DNA 填补空缺</td></tr>
        <tr><td>DNA 连接酶</td><td>连接冈崎片段</td></tr>
      </table>`,
    cam: { target: [ST.fork, -1.4, 0], az: 0, el: 3, dist: 29 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "连续合成与分段合成",
  },
  {
    kicker: '3.5', title: "复制起点与速度", sub: "一个起点,还是数以万计的起点",
    body: `
      <p class="lede">复制从<b>复制起点</b>开始,并从每个起点向两个方向进行,所以每个起点形成两个复制叉。</p>
      <p>大肠杆菌(<i>E. coli</i>)的染色体是一个有 ${big(M.ECOLI.bp)} 个碱基对的环,只有一个复制起点 <i>oriC</i>。两个复制叉各以约每秒 ${big(M.ECOLI.fork)} 个核苷酸的速度前进,在起点的对面相遇:</p>
      <div class="eq">${tex(String.raw`t = \frac{${(M.ECOLI.bp / 1e6).toFixed(2)} \times 10^{6}}{2 \times ${M.ECOLI.fork}\ \text{s}^{-1}} \approx ${Math.round(M.ECOLI_S / 60)}\ \text{min}`)}</div>
      <p>然而在营养丰富的培养基中,<i>E. coli</i> 约每 20 分钟分裂一次。它的办法是在上一轮复制还没结束时,就在 <i>oriC</i> 起始新的一轮。</p>
      <p>人类二倍体细胞约有 ${sci(M.HUMAN.bp)} 个碱基对,复制叉也更慢,最快约每秒 ${M.HUMAN.fork} 个核苷酸。如果只从一个起点开始,复制需要</p>
      <div class="eq">${tex(String.raw`\frac{${(M.HUMAN.bp / 1e9).toFixed(1)} \times 10^{9}}{2 \times ${M.HUMAN.fork}\ \text{s}^{-1}} = ${(M.HUMAN_ONE / 1e7).toFixed(1)} \times 10^{7}\ \text{s}`)}</div>
      <p>也就是约 ${f(M.HUMAN_ONE / 3.156e7, 1)} 年。</p>
      <p>S 期约 8 小时。即使所有起点同时启动,也需要超过 ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)} 个起点;人类细胞有数以万计的起点。它们的复制泡不断增大并融合,如图所示。</p>`,
    cam: { target: [ST.ori, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'linear', look: {}, scene: 'ori',
    fig: "一个起点的环,多个起点的线",
  },
  {
    kicker: '3.6', title: "端粒", sub: "末端复制问题",
    body: `
      <p class="lede">在线状染色体的最末端,后随链的最后一个引物后面没有 DNA 可供替换它。每一轮复制,新链都比模板链短一点。</p>
      <p>染色体末端有<b>端粒</b>作为保护帽:由一小段重复序列的数千个拷贝组成,人类的是 5′-${M.TELO.repeat}-3′,长约 ${M.TELO.kb[0]}–${M.TELO.kb[1]} kb,末端有一个 3′ 突出端。端粒是缓冲区:缩短的是它们而不是基因,与它们结合的蛋白质还能防止末端被误认为断裂的染色体。</p>
      <p><b>端粒酶</b>由伊丽莎白·布莱克本和卡罗尔·格雷德于 1984 年发现,能够恢复端粒的长度。它是一种逆转录酶,自带 RNA 模板,人类的是 3′-${M.TELO.template}-5′。它把模板与突出端配对,在 3′ 末端添加一个重复序列,然后滑动并重复这一过程。之后引发酶和聚合酶就可以填补另一条链。</p>
      <p>生殖细胞和干细胞保持端粒酶的活性;大多数体细胞则没有,它们的端粒每分裂一次就缩短一点。培养中的人类细胞在约 ${M.TELO.hayflick[0]}–${M.TELO.hayflick[1]} 次分裂后停止分裂(海夫利克极限)。约 85–90% 的癌症重新启动了端粒酶,这是肿瘤逃脱这一极限的一种方式。</p>`,
    cam: { target: [ST.telo, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'telomerase', look: {}, scene: 'telo',
    fig: "端粒酶添加 TTAGGG",
  },
];

export const PLATES = {
  backbone: { text: "两条糖–磷酸骨架,方向相反:一条从左到右为 5′→3′,另一条为 3′→5′。", facts: () => [["每圈 bp 数", `${M.HELIX.turn}`], ['rise', `每 bp ${M.HELIX.rise} nm`], ['diameter', `${M.HELIX.diameter} nm`]] },
  pairs: { text: "碱基对:A(红色)与 T(蓝色),G(墨色)与 C(灰色)。嘌呤总是与嘧啶相对。", facts: () => [["G + C", pct(M.gc(M.HELIX.seq))], ["氢键", `${M.hbonds(M.HELIX.seq)}`], ["A–T,G–C", "2 个和 3 个键"]] },
  bacterium: { text: "一个受 T2 噬菌体攻击的大肠杆菌(E. coli)细胞。", facts: () => [["感染后在内部", '³²P'], ["搅拌后在外部", "大部分 ³⁵S"]] },
  coat: { text: "噬菌体的蛋白质外壳,在一个实验中用 ³⁵S 标记。它们注入 DNA 后留在外面;搅拌器把它们打落。", facts: () => [["标记物", "³⁵S(甲硫氨酸、半胱氨酸中的硫)"]] },
  phageDNA: { text: "噬菌体 DNA,在另一个实验中用 ³²P 标记。它进入细胞,指导新噬菌体的合成。", facts: () => [["标记物", "³²P(磷酸骨架)"]] },
  tube: { text: "一支装有氯化铯的离心管。高速离心时形成密度梯度,DNA 停留在与其密度相同的位置。", facts: () => Object.entries(M.MS.rho).map(([k, v]) => [k, `${v} g/cm³`]) },
  bands: { text: "各条 DNA 带及其所含的双链:¹⁵N 链为蓝色,¹⁴N 链为红色。带的粗细表示 DNA 的比例。", facts: s => { const n = M.genAt(s.c), r = M.semi(n); return [['generation', `${n}`], ['heavy', pct(r.heavy)], ['hybrid', pct(r.hybrid)], ['light', pct(r.light)]]; } },
  templates: { text: "两条亲代链,在复制叉处解开。每条都被复制;它们的 3′ 端和 5′ 端方向相反。", facts: () => [["新链延伸", "仅 5′ → 3′"]] },
  leading: { text: "前导链,在一个引物上朝复制叉方向连续合成。", facts: s => [['made', `${Math.round(100 * (M.leadTip(M.phase(s.c, M.FORK.run)) - M.FORK.left) / (M.FORK.knee - 0.2 - M.FORK.left))}%`]] },
  lagging: { text: "后随链,朝远离复制叉的方向以冈崎片段合成,每个片段有自己的引物,之后由连接酶连接。", facts: () => [['bacteria', `${M.OKAZAKI.bacteria.join('–')} nt`], ['eukaryotes', `${M.OKAZAKI.eukaryotes.join('–')} nt`]] },
  primers: { text: "RNA 引物(蓝色),由引发酶合成的几个核苷酸的 RNA。DNA 聚合酶 I 随后把它们换成 DNA。", facts: () => [["产生于", 'primase'], ["由下列酶切除", "DNA 聚合酶 I"]] },
  enzymes: { text: "解旋酶(复制叉处的环)、拓扑异构酶(在它前方)和连接酶(封合片段的深色圆点)。", facts: () => [['helicase', 'unwinds'], ['topoisomerase', "缓解扭转"], ['ligase', "封合缺口"]] },
  circle: { text: "细菌的染色体:一个环,一个复制起点。两个复制叉绕着它前进,在终点相遇。", facts: () => [["大肠杆菌(E. coli)", `${big(M.ECOLI.bp)} bp`], ['time', `≈ ${Math.round(M.ECOLI_S / 60)} 分钟`]] },
  linear: { text: "一段真核染色体,有四个在不同时间启动的复制起点。它们的复制泡不断增大并融合。", facts: () => [["一个起点,人类", `≈ ${f(M.HUMAN_ONE / 3.156e7, 1)} 年`], ["所需的复制起点数", `> ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)}`]] },
  chromEnd: { text: "染色体末端:3′ 端的那条链突出,另一条链在最后一个引物被切除后无法完成。", facts: () => [["人类的重复序列", `5′-${M.TELO.repeat}-3′`], ['length', `${M.TELO.kb.join('–')} kb`]] },
  telomerase: { text: "端粒酶:一个蛋白质(逆转录酶)和一个 RNA。RNA 与突出端配对,是新重复序列的模板。", facts: () => [["RNA 模板", `3′-${M.TELO.template}-5′`]] },
  newRepeats: { text: "端粒酶添加的重复序列,每次一个核苷酸,TTAGGG 一遍又一遍。", facts: s => [["已添加的重复序列", `${Math.floor(M.teloAdded(M.phase(s.c, M.TELO.run)))}`]] },
};
