// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole chapter is HL material.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const age = s => M.ageAt(s.c);

export const PAGES = [
  {
    kicker: "第 9 章 · IB Biology HL", title: "细胞与病毒的起源", sub: "生命可能是如何开始的，以及那些几乎不算有生命的颗粒",
    body: `
      <p class="lede">如今的每个细胞都来自另一个细胞。所以最早的细胞一定是以别的方式产生的：大约四十亿年前，在一个截然不同的地球上，由非生命的化学过程产生。</p>
      <p>没有人目睹过这件事，也还没有任何实验能从零开始造出一个活细胞。生物学家能做的，是检验其中的每一步：生命的分子能在没有生命的情况下形成吗？一个分子能自我复制吗？膜能自行形成，并把这样的分子聚在一起吗？图中展示的就是他们设想的样子：一个<b>原始细胞</b>,即一个包着 RNA(红色)的膜泡，它会生长并分裂。</p>
      <p>本章的后半部分讲<b>病毒</b>:它们微小、简单，不是细胞，离开宿主就什么也做不了，却是地球上数量最多、进化最快的东西之一。</p>`,
    cam: { target: [ST.open - 0.5, 0, 0], az: 8, el: 10, dist: 28 }, lit: 'protocell', look: {}, scene: 'open',
    fig: "正在生长和分裂的原始细胞",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "早期的地球", sub: "四十五亿年，浓缩成一天",
    body: `
      <p class="lede">地球形成于 ${M.EARTH} 十亿年前。把这段时间压缩成一天，证据表明生命出现得很早，远在早饭之前。</p>
      <table class="data">
        <tr><th>事件</th><th>十亿年前</th><th>在时钟上</th></tr>
        ${M.EVENTS.map(([n, t]) => `<tr><td>${n}</td><td>${t < 0.01 ? '0.0003' : t}</td><td>${M.hhmm(M.clockOf(t))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{time on the clock} = \frac{${M.EARTH} - t}{${M.EARTH}} \times 24\ \text{h}`)}</div>
      <p>我们人类这个物种只占午夜前的最后 ${f(M.LAST_SECONDS, 0)} 秒。</p>
      <p>按今天的标准，年轻的地球环境恶劣：火山频繁喷发，陨石不断撞击，雷电交加，大气由二氧化碳、氮气和水蒸气组成，可能还含有一些甲烷、氨和氢气，但<b>几乎没有游离的氧</b>。没有氧就没有臭氧层，所以强烈的紫外线直达地表。这些能量来源可以驱动今天不会发生的化学反应，而且没有氧气来分解它们，生成的有机分子得以积累。</p>
      <p>第一个细胞需要四样东西凑到一起:<b>催化</b>反应的分子、<b>自我复制</b>的分子、<b>自行组装</b>的结构，以及把它们聚在一起的<b>隔室</b>。接下来的几页依次讲述它们。</p>`,
    cam: { target: [ST.earth, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'life', look: {}, scene: 'earth',
    fig: "把地球历史看作一个 24 小时的时钟",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "米勒–尤里实验", sub: "没有生命的生命分子",
    body: `
      <p class="lede">1952 年，斯坦利·米勒和哈罗德·尤里提出一个问题：生命的构件能否从简单的气体加上一种能量来源中形成？结果是可以。</p>
      <ul>
        <li>一个烧瓶里的水被煮沸，代表“海洋”。</li>
        <li>水蒸气与 ${M.MU.gases.join(', ')} 混合，这是对早期大气的一种猜测，其中没有氧气。</li>
        <li>电极在气体中持续放电产生火花，代表闪电。</li>
        <li>冷凝器使混合物冷却，收集到的液体流回烧瓶，于是这个系统循环运行了一周。</li>
      </ul>
      <p>水变成了棕色，里面有<b>氨基酸</b>,包括甘氨酸和丙氨酸，还有其他有机化合物。2008 年对米勒保存的样品的重新分析发现，至少有 ${M.MU_AMINO} 种不同的氨基酸。</p>
      <p><b>它说明了什么</b>:简单的有机分子可以在能量来源的作用下由无机分子形成。<b>它没有说明什么</b>:地质学家现在认为早期大气主要是二氧化碳和氮气，产量会更低；而且它没有解释这些小分子如何连接成聚合物，也没有解释任何东西如何开始自我复制。有机分子也会随陨石抵达地球，也可能形成于海底的热液喷口。</p>`,
    cam: { target: [ST.mu - 0.2, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'trap', look: {}, scene: 'mu',
    fig: "米勒–尤里实验装置",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "RNA 世界", sub: "既是基因又是酶的分子",
    body: `
      <p class="lede">在如今的细胞中,DNA 储存信息，蛋白质起催化作用，而每一个都是制造另一个所必需的。哪一个先出现？也许都不是:<b>RNA</b> 可以同时承担两项工作。</p>
      <ul>
        <li>RNA 把信息储存在它的碱基序列中，这个序列可以通过互补碱基配对来复制,A 与 U 配对,G 与 C 配对，如图所示。</li>
        <li>有些 RNA 是催化剂:<b>核酶</b>。每个核糖体的核心，即形成肽键的地方，是 RNA,而不是蛋白质。</li>
      </ul>
      <p><b>RNA 世界</b>假说认为，早期生命用 RNA 同时承担这两项功能:RNA 分子催化它们自己的复制。这样自然选择就可以作用于它们，因为复制得最好的 RNA 会变得最常见。更稳定的 DNA 和催化能力更强的蛋白质则是后来才接手的。</p>
      <p><b>准确性的问题。</b>没有校对，复制就会出错。如果一个早期的复制子每复制 ${1 / M.FID.err} 个碱基出现一次错误，那么完美地复制一条 ${M.FID.length} 个碱基的 RNA 的概率是:</p>
      <div class="eq">${tex(String.raw`(1 - ${M.FID.err})^{${M.FID.length}} = ${f(M.P_PERFECT, 3)}`)}</div>
      <p>只有约 ${Math.round(M.P_PERFECT * 100)}%。错误限制了一个自我复制的分子能有多长，也就限制了它能携带多少信息。</p>`,
    cam: { target: [ST.rna, 0.3, 0], az: 0, el: 6, dist: 27 }, lit: 'newstrand', look: {}, scene: 'rna',
    fig: "正在被复制的 RNA 模板",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "原始细胞", sub: "自行组装的膜",
    body: `
      <p class="lede">细胞需要一道边界。脂肪酸可以自己形成一道。</p>
      <p>脂肪酸是<b>两亲性</b>的：有一个亲水的头部和一个疏水的尾部。在水中，尾部聚集起来远离水。小的集合形成<b>胶束</b>,即头部朝外的小球；浓度更高时，它们形成<b>囊泡</b>,即带有<b>双层</b>壁的空心球，尾部彼此相对。不需要任何东西去建造它们：它们之所以组装起来，是因为这种排列的能量最低。</p>
      <p>用脂肪酸囊泡做的实验表明，它们能够:</p>
      <ul>
        <li>让核苷酸之类的小分子进入，同时把 RNA 聚合物留在里面;</li>
        <li>通过吸收更多脂肪酸而生长，在被拉伸或晃动时分裂;</li>
        <li>在黏土颗粒上形成得更快，而黏土还能帮助 RNA 核苷酸连接成链。</li>
      </ul>
      <p>隔室把一条 RNA 和它制造的东西聚在一起，所以更好的复制子会让它自己的拷贝受益：选择可以作用于整个组合。这就是一个<b>原始细胞</b>。</p>
      <p><b>分裂所需的膜。</b>当一个球形囊泡分裂成两个总体积相同的子囊泡时，每个只有一半体积，所以每个半径缩小为原来的 2<sup>1/3</sup> 分之一。所需的膜的总面积增加:</p>
      <div class="eq">${tex(String.raw`\frac{2 \times 4\pi r_d^2}{4\pi r^2} = 2 \times 2^{-2/3} = 2^{1/3} = ${f(M.AREA_GAIN, 2)}`)}</div>
      <p>所以它必须多生长约 ${Math.round((M.AREA_GAIN - 1) * 100)}% 的膜才能分裂。</p>`,
    cam: { target: [ST.proto - 0.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'bilayer', look: {}, scene: 'proto',
    fig: "胶束和囊泡的剖面",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "LUCA", sub: "最后的共同祖先(last universal common ancestor)",
    body: `
      <p class="lede">如今所有的生命共有一些过于精细、不可能各自独立产生的特征，所以它们全都来自同一个细胞群体:<b>LUCA</b>,即最后的共同祖先(last universal common ancestor)。</p>
      <p>每个活细胞都共有的特征:</p>
      <ul>
        <li>以 DNA 作为遗传物质，基因通过互补碱基配对复制;</li>
        <li>相同的遗传密码(只有极少数小的变体);</li>
        <li>核糖体把 mRNA 翻译成蛋白质，用的是同样的 20 种氨基酸;</li>
        <li>以 ATP 作为能量货币，由 ATP 合酶制造;</li>
        <li>细胞周围有一层脂质膜。</li>
      </ul>
      <p>LUCA 并不是最早的生命。在它之前还有更早的形式，很可能同时还有其他谱系存在，但只有 LUCA 的后代存活了下来。通过比较细菌和古菌中都有的基因,2016 年的一项研究把 ${M.LUCA.families} 个蛋白质家族追溯到了 LUCA。它们表明,LUCA 在无氧条件下生活，利用氢气和二氧化碳，并且耐热：很像今天在深海海底<b>热液喷口</b>发现的微生物。对它生活年代的估计大约在 ${M.LUCA.age[0]} 到 ${M.LUCA.age[1]} 十亿年前之间。</p>
      <p>从 LUCA 开始，生命之树分成<b>细菌</b>和<b>古菌</b>;<b>真核生物</b>出现得更晚，由一个古菌细胞与一种后来变成线粒体的细菌合并而来。</p>`,
    cam: { target: [ST.luca + 0.2, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'luca', look: {}, scene: 'luca',
    fig: "从 LUCA 出发的生命之树",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "早期生命的证据", sub: "叠层石与化学痕迹",
    body: `
      <p class="lede">最早的生命没有留下骨骼或外壳。证据存在于岩石中：在微生物建造的结构里，以及在它们留下的碳的化学特征中。</p>
      <p><b>叠层石</b>是由微生物席(主要是蓝细菌)形成的层状土丘。黏糊糊的菌席困住沉积物；微生物向上生长穿过沉积物去追寻光线，下面的一层则变成石头，于是土丘一层一层地长高，如图所示。公认最古老的叠层石化石位于西澳大利亚，大约有 ${M.EVENTS[3][1]} 十亿年的历史。现存的叠层石今天仍在少数几个盐度很高的海湾里生长。</p>
      <p>现代叠层石每年大约生长 ${M.STROM.mm} mm,所以一座一米高的土丘代表:</p>
      <div class="eq">${tex(String.raw`\frac{1000\ \text{mm}}{${M.STROM.mm}\ \text{mm/year}} = ${big(M.YEARS_PER_M).replace(/,/g, '{,}')}\ \text{years}`)}</div>
      <p><b>化学痕迹。</b>固定碳的酶吸收较轻的同位素碳-12 比吸收碳-13 稍快一些，所以经过生物体的碳富含碳-12。带有这种特征的石墨见于大约 ${M.EVENTS[2][1]} 十亿年前的岩石中。有些研究者声称在热液喷口岩石中发现了可能更古老的微小管状化石，但这些发现存在争议。</p>
      <p>这么古老的证据总是有争论的余地：岩石会被加热、挤压和改变，非生命的过程也能模仿其中某些迹象。</p>`,
    cam: { target: [ST.strom, -0.3, 0], az: 0, el: 10, dist: 28 }, lit: 'mat', look: {}, scene: 'strom',
    fig: "一块正在生长的叠层石",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "病毒的结构", sub: "蛋白质外壳里的基因",
    body: `
      <p class="lede">病毒不是细胞。离开宿主时，它是一个惰性的颗粒；进入宿主后，它接管细胞的机器来制造自己的拷贝。</p>
      <p>所有病毒共有的特征:</p>
      <ul>
        <li><b>小</b>:大多数直径为 20–300 nm,比细菌小得多;</li>
        <li><b>遗传物质</b>:DNA 或 RNA,绝不会两者都有，基因很少;</li>
        <li><b>衣壳</b>,一层由一种或几种蛋白质的许多拷贝(衣壳粒)构成的外壳;</li>
        <li>没有细胞质，没有核糖体，没有新陈代谢：自己的酶很少甚至没有;</li>
        <li>它们只能在宿主细胞内繁殖：是<b>专性</b>细胞内寄生物。</li>
      </ul>
      <p>有些病毒还有一层<b>包膜</b>,这是它们离开宿主细胞时带走的一层膜，上面镶嵌着能与下一个宿主细胞结合的病毒糖蛋白。图中显示了一个没有包膜的病毒(左)和一个有包膜的病毒(右),都被剖开，露出里面的基因组。</p>
      <table class="data">
        <tr><th>颗粒</th><th>大小(nm)</th><th>可沿一个大肠杆菌(${big(M.ECOLI)} nm)排开的个数</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${f(M.ECOLI / d, 1)}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.vstruct, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'capsid', look: {}, scene: 'vstruct',
    fig: "两种病毒的剖面",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "病毒的多样性", sub: "形态各异，基因组各异",
    body: `
      <p class="lede">除了共有的特征之外，病毒几乎在所有方面都不同：它们的遗传物质、衣壳的形状、有没有包膜，以及它们感染什么。</p>
      <table class="data">
        <tr><th>病毒</th><th>基因组</th><th>衣壳</th><th>包膜</th><th>宿主</th></tr>
        ${M.DIVERSITY.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <ul>
        <li><b>基因组</b>:DNA 或 RNA,单链或双链，一段或多段。流感病毒把基因分在 8 段独立的 RNA 上。</li>
        <li><b>衣壳</b>:螺旋形(蛋白质围绕核酸形成的杆状或螺旋状结构)、二十面体(20 个三角形面),或复杂型，如头尾型噬菌体。</li>
        <li><b>宿主</b>:每一类生物都有病毒。感染细菌的称为<b>噬菌体</b>。</li>
        <li>有些携带一种酶:HIV 带着<b>逆转录酶</b>,它能由 RNA 合成 DNA。</li>
      </ul>
      <p>这种多样性是大多数生物学家认为病毒并非一次、由单一祖先产生，而是多次产生的原因之一。</p>`,
    cam: { target: [ST.vdiv, 0.2, 0], az: 0, el: 8, dist: 28 }, lit: 't4', look: {}, scene: 'vdiv',
    fig: "一个螺旋形、一个二十面体和一个复杂型病毒",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "裂解周期", sub: "感染、复制、破裂",
    body: `
      <p class="lede">在<b>裂解</b>周期中，病毒进入细胞，用它来制造新的病毒，并把它杀死。</p>
      <table class="data">
        <tr><th>步骤</th><th></th></tr>
        ${M.LYTIC_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>像 λ 或 T4 这样的噬菌体与细菌细胞壁上的受体结合，并注入它的 DNA;蛋白质外壳留在外面。噬菌体的基因接管了一切：宿主的酶、核糖体、ATP 和核苷酸现在用来制造噬菌体的 DNA 和噬菌体的蛋白质。新的噬菌体被组装出来，一种噬菌体酶从内部分解细胞壁。细胞破裂(裂解)。</p>
      <p>对于体温下的 T4,这个周期大约需要 ${M.LYTIC.minutes} 分钟，每个细胞释放大约 ${M.LYTIC.burst} 个新噬菌体(图中显示 ${M.LYTIC.shown} 个)。每个都能感染另一个细胞，所以三轮之后，一个噬菌体可以产生:</p>
      <div class="eq">${tex(String.raw`${M.LYTIC.burst}^3 = ${big(M.LYTIC.burst ** 3).replace(/,/g, '{,}')}\ \text{phages}`)}</div>
      <p>用时约 ${3 * M.LYTIC.minutes} 分钟，这就是为什么一个噬菌体能在一个下午清除一整份细菌培养物。</p>`,
    cam: { target: [ST.lytic, -0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'newphages', look: {}, scene: 'lytic',
    fig: "噬菌体的裂解周期",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "溶原周期", sub: "藏在宿主的染色体里",
    body: `
      <p class="lede">有些噬菌体，比如 λ,还有第二种选择：它们不是马上杀死细胞，而是成为细胞的一部分。</p>
      <table class="data">
        <tr><th>步骤</th><th></th></tr>
        ${M.LYSO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>注入之后，噬菌体 DNA 被切开，并在某个特定位点连接进宿主染色体。在那里它成为<b>原噬菌体</b>:它的大多数基因被它自己制造的一种阻遏蛋白关闭。细菌每复制一次染色体并分裂一次，原噬菌体也被复制一次，所以经过 n 次分裂后，有 2<sup>n</sup> 个细胞带着它，而没有制造出一个新的噬菌体。</p>
      <p>当细胞受到损伤时，例如被紫外线照射，原噬菌体会再次被切出，进入裂解周期：这是噬菌体抛弃一个本来也许会死去的宿主。</p>
      <p>原噬菌体可以改变它们的宿主。使<i>霍乱弧菌</i>引起霍乱的毒素，是由原噬菌体上的基因编码的：没有它的菌株是无害的。</p>`,
    cam: { target: [ST.lyso, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'prophage', look: {}, scene: 'lyso',
    fig: "噬菌体的溶原周期",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "病毒的起源", sub: "三种假说",
    body: `
      <p class="lede">病毒不留化石，所以它们的起源要根据基因和结构来论证。主要有三种观点。</p>
      <ul>
        <li><b>逃逸</b>(渐进式):细胞中的一些 DNA 或 RNA 片段，如质粒或转座子，获得了在细胞之间移动的能力，并获得了蛋白质外壳。</li>
        <li><b>简化</b>(退化式):病毒来自曾在其他细胞内过寄生生活的小型细胞，它们丢掉了不再需要的基因。<b>巨型病毒</b>为某些类群支持这一观点：拟菌病毒带上纤维后直径约 ${M.MIMI.nm} nm,比某些细菌还大，有约 ${big(M.MIMI.genes)} 个基因，其中包括一些用于蛋白质合成机器某些部分的基因。</li>
        <li><b>病毒优先</b>:病毒来自 RNA 世界中比细胞更古老的自我复制分子。</li>
      </ul>
      <p>有两个事实构成了这场争论的框架。病毒使用与宿主相同的遗传密码，并依赖宿主的核糖体，这表明就我们所知的病毒而言，它们是与细胞一同或在细胞之后进化的。而且病毒如此多样，几乎没有一个基因是它们全都共有的，所以它们很可能不止一次地产生：不同的类群可能有不同的起源。</p>
      <p>它们共有的东西是<b>趋同</b>的：同样的生活方式，即作为微小的专性寄生物，从不同的起点出发而达到。</p>`,
    cam: { target: [ST.vorig + 0.1, 0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'escape', look: {}, scene: 'vorig',
    fig: "逃逸、简化与病毒优先",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "病毒的快速进化", sub: "流感病毒与 HIV",
    body: `
      <p class="lede">病毒的进化速度比我们所知的任何东西都快，原因有三：种群庞大、世代极短，以及突变率高，因为 RNA 病毒复制基因时没有校对。</p>
      <p><b>HIV。</b>它的逆转录酶每复制 100,000 个核苷酸大约产生 ${f(M.HIVR.rate * 1e5, 0)} 个错误。基因组约有 ${big(M.HIVR.genome)} 个核苷酸:</p>
      <div class="eq">${tex(String.raw`${big(M.HIVR.genome).replace(/,/g, '{,}')} \times ${f(M.HIVR.rate * 1e5, 0)} \times 10^{-5} \approx ${f(M.HIV_MUT, 2)}\ \text{new mutations per copy}`)}</div>
      <p>一次未经治疗的感染每天会产生约 10<sup>10</sup> 个新病毒，所以在任何给定位置上，其中约有 ${big(M.PER_SITE)} 个带有变化。对药物有抗性的突变体，或能逃过这个人抗体的突变体，几天之内就会出现。这就是为什么治疗 HIV 要同时使用多种药物：病毒需要同时出现几种罕见的突变才能抵抗所有药物。</p>
      <p><b>流感。</b>表面蛋白血凝素和神经氨酸酶的基因发生的小突变一点一点地改变抗原(<b>抗原漂变</b>),所以早先感染或疫苗留下的记忆细胞对新毒株的识别会差一些。图中显示一种新变异株在种群中扩散，同时逃过免疫。疫苗每年都会更新。偶尔两种毒株感染同一个细胞，例如在一头猪体内，并交换整段 RNA(<b>抗原转变</b>),产生一种表面几乎无人有免疫力的病毒：这是流感大流行的原因，比如 1957 年、1968 年和 2009 年的那几次。</p>`,
    cam: { target: [ST.drift - 0.4, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'newvar', look: {}, scene: 'drift',
    fig: "一种新的抗原变异株正在扩散",
  },
];

export const PLATES = {
  protocell: { text: "一个原始细胞：围绕着能自我复制的分子、自行组装而成的膜。它通过吸收脂肪酸而生长，并会分裂。", facts: () => [["分裂需要膜", `×${f(M.AREA_GAIN, 2)}`]] },
  rna: { text: "RNA:它把信息储存在碱基序列中，有些 RNA 还能催化反应，包括复制 RNA。", facts: () => [] },
  dial: { text: `地球的全部历史,${M.EARTH} 十亿年，被画成一个 24 小时的一天。`, facts: s => [["十亿年前", f(age(s), 2)], ["时钟时间", M.hhmm(M.clockOf(age(s)))]] },
  events: { text: "地球历史上的事件，放在它们各自在时钟上的时刻。", facts: () => M.EVENTS.filter((_, k) => k !== 2 && k !== 3).map(([n, t]) => [n, M.hhmm(M.clockOf(t))]) },
  life: { text: "生命最早的证据：先是化学痕迹，然后是叠层石。两者都落在一天的前四分之一以内。", facts: () => [[M.EVENTS[2][0], M.hhmm(M.clockOf(M.EVENTS[2][1]))], [M.EVENTS[3][0], M.hhmm(M.clockOf(M.EVENTS[3][1]))]] },
  hand: { text: "时钟指针：此刻正从地球形成扫向今天。", facts: s => [["十亿年前", f(age(s), 2)], ["时钟时间", M.hhmm(M.clockOf(age(s)))]] },
  boil: { text: "沸腾的水，即“海洋”:它提供水蒸气，产物又被冲回其中。", facts: () => [] },
  sparkflask: { text: "气体，即“大气”:甲烷、氨、氢气和水蒸气，没有氧气。", facts: () => [] },
  spark: { text: "电火花，代表闪电：断开化学键的能量，使新的键得以形成。", facts: () => [] },
  tubes: { text: "玻璃管：装置是密封的，所以发现的一切都来自起始物质。", facts: () => [] },
  condenser: { text: "冷凝器：冷水使水蒸气冷却并凝结，如同下雨。", facts: () => [] },
  trap: { text: "产物：氨基酸和其他有机分子，在实验进行的几天里逐渐积聚。", facts: s => [['day', `${f(M.muDay(s.c), 1)} of ${M.MU.days}`], ["氨基酸(2008 年重新分析)", `至少 ${M.MU_AMINO}`]] },
  flow: { text: "循环：蓝色是气体和水蒸气；红色是火花之后生成的新有机分子。", facts: () => [] },
  template: { text: "模板链：一段碱基序列。每个碱基与一个配对对象结合:A 与 U,G 与 C。", facts: () => [['template', M.RNA.seq], ['copy', M.COPY]] },
  newstrand: { text: "拷贝，通过互补碱基配对一次一个核苷酸地构建。它是模板的互补链，而不是复制品。", facts: s => [["已添加的核苷酸", `${M.copied(s.c)} of ${M.RNA.seq.length}`]] },
  ribozyme: { text: "核酶：一种折叠的 RNA,起酶的作用。这里它把新的核苷酸连接起来。", facts: () => [] },
  micelle: { text: "胶束：单层脂肪酸卷成一个球，头部朝外，尾部藏在里面。", facts: () => [] },
  bilayer: { text: "囊泡：包围着水的脂肪酸双层。它在水中自行形成。", facts: () => [] },
  freefa: { text: "游离脂肪酸：它们进出膜；当加入的比离开的多时，囊泡就会长大。", facts: () => [] },
  inside: { text: "囊泡内部:RNA 太大，漏不出去，但核苷酸可以穿过有渗漏的脂肪酸膜。", facts: () => [] },
  luca: { text: "LUCA:今天所有生命的最后共同祖先。不是最早的生命，而是所有生物共有的最后一个祖先。", facts: () => [["可追溯到它的蛋白质家族", `${M.LUCA.families}`], ['lived', `${M.LUCA.age[0]}–${M.LUCA.age[1]} 十亿年前(估计)`]] },
  bacteria: { text: "细菌：原核生物；是从 LUCA 分出的两个分支之一。", facts: () => [] },
  archaea: { text: "古菌：原核生物，是另一个分支。真核生物从它们之中产生。", facts: () => [] },
  eukarya: { text: "真核生物：来自一个吞入细菌的古菌细胞，这个细菌后来变成了线粒体。", facts: () => [] },
  mat: { text: "微生物席：蓝细菌向着光向上生长，并困住沉积物。", facts: () => [['growth', `每年约 ${M.STROM.mm} mm`]] },
  layers: { text: "层：每一层都曾是表面，后来被掩埋并变成石头。", facts: () => [["1 m 需要", `${big(M.YEARS_PER_M)} years`]] },
  sediment: { text: "沉积物颗粒沉降在黏糊糊的菌席上。", facts: () => [] },
  rock: { text: "下面是更古老的岩石。", facts: () => [] },
  capsid: { text: "衣壳：由许多相同的蛋白质亚基(衣壳粒)构成的外壳，常呈二十面体排列。", facts: () => [] },
  genome: { text: "基因组:DNA 或 RNA,绝不两者都有，有几个到几百个基因。", facts: () => [] },
  envelope: { text: "包膜：病毒离开时从宿主那里带走的膜，上面有病毒蛋白。", facts: () => [] },
  spikes: { text: "刺突蛋白：与宿主细胞上的受体结合的糖蛋白。它们是抗体所针对的抗原。", facts: () => [] },
  scalebar: { text: "尺度：大多数病毒的直径为 20–300 nm,远低于光学显微镜的分辨率。", facts: () => M.SIZES.slice(0, 3).map(([n, d]) => [n, `${d} nm`]) },
  tmv: { text: "烟草花叶病毒：衣壳粒围绕单链 RNA 排成螺旋的杆状结构。它感染植物。", facts: () => [['length', "300 nm"]] },
  adeno: { text: "腺病毒：二十面体衣壳，角上有纤维；双链 DNA。它引起感冒。", facts: () => [['size', "90 nm"]] },
  t4: { text: "T4 噬菌体：一个装着 DNA 的头部，连着一条把 DNA 注入大肠杆菌的尾部。没有包膜。", facts: () => [['size', "200 nm,带尾部"]] },
  host: { text: "宿主细菌：它的染色体被降解，它的机器被用来制造噬菌体的部件。", facts: s => [['now', M.lyticStep(s.c)]] },
  phage: { text: "感染的噬菌体：它与细胞壁结合并注入 DNA;它的外壳留在外面。", facts: s => [['now', M.lyticStep(s.c)]] },
  phagedna: { text: "噬菌体 DNA,被宿主的酶大量复制。", facts: s => [['now', M.lyticStep(s.c)]] },
  newphages: { text: "新的噬菌体，在细胞内组装，细胞破裂时被释放出来。", facts: s => [['now', M.lyticStep(s.c)], ["每个电池", `about ${M.LYTIC.burst}`], ['cycle', `约 ${M.LYTIC.minutes} 分钟`]] },
  lcell: { text: "宿主细菌：它正常生长和分裂，并带着原噬菌体。", facts: s => [['now', M.lysoStep(s.c)]] },
  prophage: { text: "原噬菌体：并入宿主染色体的噬菌体 DNA,每次细胞分裂时都会被复制。", facts: s => [['now', M.lysoStep(s.c)]] },
  lphage: { text: "噬菌体：它注入它的 DNA,这些 DNA 并入染色体，而不是接管细胞。", facts: () => [] },
  escape: { text: "逃逸：一个细胞的一段遗传物质离开细胞，并获得了蛋白质外壳。", facts: () => [] },
  giant: { text: "巨型病毒：和一个小细菌一样大，有用于部分蛋白质合成机器的基因。是支持简化假说的证据。", facts: () => [['size', `约 ${M.MIMI.nm} nm`], ['genes', `about ${big(M.MIMI.genes)}`]] },
  smallbact: { text: "支原体，最小的细菌之一，与巨型病毒按比例并排画出。", facts: () => [['size', "约 300 nm"]] },
  rnafirst: { text: "病毒优先：细胞出现之前的自我复制 RNA,后来变成了细胞的寄生物。", facts: () => [] },
  oldvar: { text: "带有旧表面抗原的病毒颗粒：人们的记忆细胞能识别它们，所以它们传播得较少。", facts: s => [['share', f(1 - M.share(M.driftGen(s.c)))]] },
  newvar: { text: "带有新抗原的病毒颗粒，由少数几个突变产生：它们逃过现有的免疫并扩散开来。", facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
  sharecurve: { text: "带有新变异株的人群比例，按代数(示意)。", facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
};
export const PRACTICE = {};   // the paid questions are in problems/cellorigins.mjs
