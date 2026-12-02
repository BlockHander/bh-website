// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${+(x * 100).toFixed(1)}%`;
const CLS = M.CLASSES, H2 = M.MEIOSIS.human2n, HN = M.MEIOSIS.humanN;
const stageRow = (name, k) => `<tr><td>${name}</td><td>${M.COUNTS[k][0]}</td><td>${M.COUNTS[k][1]}</td><td>${M.COUNTS[k][2]}</td><td>${M.DNA[k]}</td></tr>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "遗传", sub: "减数分裂与孟德尔",
    body: `
      <p class="lede">亲代只把一半的染色体传给后代。传哪一半纯属偶然,而孟德尔统计的正是这种概率。</p>
      <p>图中,一个含四条染色体的细胞产生四个各含两条染色体的细胞。红色染色体来自该细胞的母方,蓝色染色体来自父方。每个新细胞从每对染色体中各得到一条,但得到哪一条是随机的。</p>
      <p>本章追踪染色体在<b>减数分裂</b>中的行为,说明减数分裂如何将染色体重新组合,并用概率预测杂交后代。随后讨论孟德尔比例无法描述的遗传模式、环境对表型的作用,以及染色体分配出错时会发生什么。</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: -10, el: 8, dist: 33 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "2n = 4 的细胞中的减数分裂",
  },
  {
    kicker: '5.1', title: "减数分裂", sub: "一个二倍体细胞,四个单倍体细胞",
    body: `
      <p class="lede">减数分裂产生配子(卵细胞和精子),其染色体数是亲代的一半。</p>
      <p><b>二倍体</b>细胞(2<i>n</i>)含有两套染色体,每套来自一方亲本。一对中的两条染色体是<b>同源染色体</b>:长度相同,基因相同且排列顺序相同,但这些基因可能有不同的版本(<b>等位基因</b>)。人的体细胞有 2<i>n</i> = ${H2};人的配子是<b>单倍体</b>,<i>n</i> = ${HN}。</p>
      <p>减数分裂之前,DNA 先复制,因此每条染色体由两条相同的<b>姐妹染色单体</b>组成,二者在着丝粒处相连。随后进行两次分裂:</p>
      <p><b>减数分裂 I</b> 使同源染色体分离。成对的染色体一起排列在细胞中央,每对中的一条移向一极。此时两个细胞都已是单倍体,不过它们的染色体仍含有两条染色单体。</p>
      <p><b>减数分裂 II</b> 使姐妹染色单体分离,与有丝分裂很相似。结果:得到四个单倍体细胞。</p>
      <table class="data">
        <tr><th>图中阶段</th><th>细胞数</th><th>每个细胞的染色体数</th><th>每条染色体的染色单体数</th><th>每个细胞的 DNA 量</th></tr>
        ${stageRow("减数分裂 I 之前", 0)}${stageRow("减数分裂 I 之后", 3)}${stageRow("减数分裂 II 之后", 5)}
      </table>
      <p>每个细胞的 DNA 量以一个配子的 DNA 量为单位。有丝分裂保持染色体数不变,产生相同的细胞;减数分裂使染色体数减半,产生互不相同的细胞。受精使两个单倍体配子结合,恢复为 2<i>n</i>。</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'cell', look: {}, scene: 'meiosis',
    fig: "两次分裂使染色体数目减半",
  },
  {
    kicker: '5.2', title: "交叉互换", sub: "同源染色体交换片段",
    body: `
      <p class="lede">在减数分裂 I 开始时,同源染色体配对,非姐妹染色单体之间互换相应的片段。这就是<b>交叉互换</b>。</p>
      <p>配对的同源染色体,共四条染色单体,组成一个<b>四分体</b>。红色同源染色体的一条染色单体与蓝色同源染色体的一条染色单体在同一位置断裂,并彼此连接。它们交叉的位置称为<b>交叉</b>。</p>
      <p>图中,基因 <i>A</i> 位于交叉点上方,基因 <i>B</i> 位于交叉点下方。红色同源染色体带有 <i>A</i> 和 <i>B</i>,蓝色的带有 <i>a</i> 和 <i>b</i>。减数分裂后,四条染色单体分别带有:</p>
      <table class="data">
        <tr>${M.CROSS_OUT.map(([g]) => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr>${M.CROSS_OUT.map(([, k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p><b>重组型</b>染色单体带有的等位基因组合,是亲本的两条染色体都没有的。正因为有交叉互换,配子得到的每条染色体都是两条同源染色体拼合而成的,而不是其中任何一条的复制品。</p>
      <p>染色体上相距较远的两个基因,比相距较近的两个基因更容易在它们之间发生交叉(5.4)。</p>`,
    cam: { target: [ST.cross, -0.1, 0], az: -6, el: 4, dist: 21 }, lit: 'chiasma', look: {}, scene: 'cross',
    fig: "A 和 B 之间发生交叉互换",
  },
  {
    kicker: '5.2', title: "自由组合与随机受精", sub: "组合数比人口还多",
    body: `
      <p class="lede">在中期 I,每对同源染色体排列时,来自母方的染色体在一侧还是另一侧,与其他各对无关。这就是<b>自由组合</b>。</p>
      <p>图中,长的一对带有基因 <i>A</i>,短的一对带有基因 <i>B</i>。一种排列方式使 <i>A B</i> 移向一极,<i>a b</i> 移向另一极。它的镜像排列则使 <i>A b</i> 和 <i>a B</i> 分开。经过许多次减数分裂,四种配子的数量相等。</p>
      <p>有 <i>n</i> 对染色体时,就有 2<sup><i>n</i></sup> 种组合。对人来说,<i>n</i> = ${HN}:</p>
      <div class="eq">${tex(String.raw`2^{${HN}} = ${big(M.HUMAN_GAMETES).replace(/,/g, '{,}')}`)}</div>
      <p><b>随机受精。</b>任何一个这样的卵细胞都可以与任何一个这样的精子相遇,因此一对夫妇可能产生 ${tex.inline(String.raw`2^{${HN}} \times 2^{${HN}}`)} ≈ ${sci(M.HUMAN_ZYGOTES)} 种不同的受精卵,这还没有算上交叉互换带来的更多变化。</p>
      <p>交叉互换、自由组合和随机受精共同使有性生殖的每个后代在遗传上都是独一无二的(同卵双胞胎除外),并为自然选择提供了可作用的变异。</p>`,
    cam: { target: [ST.assort, -0.85, 0], az: 0, el: 4, dist: 26.5 }, lit: 'gameteTypes', look: {}, scene: 'assort',
    fig: "两对染色体,两种排列方式",
  },
  {
    kicker: '5.3', title: "孟德尔分离定律", sub: "每个亲本各提供一个等位基因",
    body: `      <p class="lede">孟德尔用豌豆做杂交实验并统计子代。他让圆粒与皱粒植株的杂种相互杂交,下一代(F<sub>2</sub>)中圆粒与皱粒约为 3 : 1。</p>
      <table class="data">
        <tr><th>性状</th><th>显性</th><th>隐性</th><th>比例</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
      </table>
      <p>一个基因有不同的等位基因:<i>R</i>(圆粒)和 <i>r</i>(皱粒)。生物体的一对等位基因是它的<b>基因型</b>;它表现出的性状是<b>表型</b>。<i>RR</i> 和 <i>rr</i> 是<b>纯合子</b>,<i>Rr</i> 是<b>杂合子</b>。<i>R</i> 是<b>显性</b>:<i>Rr</i> 的种子是圆粒。<i>r</i> 是<b>隐性</b>:只有 <i>rr</i> 才表现出来。</p>
      <p><b>分离定律。</b>一个基因的两个等位基因分离进入不同的配子,各有一半配子带有其中一个。这发生在减数分裂 I:携带它们的同源染色体移向相反的两极。</p>
      <p><b>punnett 方格</b>把每种卵细胞与每种精子配对:<i>Rr</i> × <i>Rr</i> 得到 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>,即 3 圆粒 : 1 皱粒。</p>
      <p>圆粒种子可能是 <i>RR</i>,也可能是 <i>Rr</i>。与 <i>rr</i> 植株进行<b>测交</b>可以判断:<i>RR</i> 的后代全是圆粒,<i>Rr</i> 的后代一半是皱粒。</p>`,
    cam: { target: [ST.mono + 0.2, 0.1, 0], az: 0, el: 4, dist: 21 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '5.3', title: "两个基因与概率法则", sub: '9 : 3 : 3 : 1',
    body: `      <p class="lede">位于不同染色体上的基因彼此独立遗传:这就是孟德尔的<b>自由组合定律</b>,它源于各对染色体独立排列(5.2)。</p>
      <p>因此可以一次只考虑一个基因,再用两条规则把结果合起来:</p>
      <p><b>乘法法则。</b>对于独立事件,P(<i>A</i> 且 <i>B</i>) = P(<i>A</i>) × P(<i>B</i>)。<br><b>加法法则。</b>对于互斥事件,P(<i>A</i> 或 <i>B</i>) = P(<i>A</i>) + P(<i>B</i>)。</p>
      <p><b>例题。</b><i>RrYy</i> × <i>RrYy</i>,黄色(<i>Y</i>)对绿色(<i>y</i>)为显性。每个基因单独考虑,都是 3/4 显性、1/4 隐性:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{round, yellow}) &= \tfrac34\times\tfrac34 = \tfrac{9}{16}\\ P(\text{wrinkled, green}) &= \tfrac14\times\tfrac14 = \tfrac{1}{16}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>表型</th>${CLS.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>占 16 份中的</th>${M.DI_COUNTS.map(k => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>加法法则可用来求杂合子:在 <i>Rr</i> × <i>Rr</i> 中,<i>Rr</i> 来自 <i>R</i> 卵细胞与 <i>r</i> 精子,或 <i>r</i> 卵细胞与 <i>R</i> 精子,¼ + ¼ = ½。</p>
      <p>在 punnett 方格不好用的地方,这些法则仍然适用:<i>AaBbCc</i> × <i>AaBbCc</i> 中,P(<i>aabbcc</i>) = (¼)³ = 1/64。</p>
      <p>图中每粒种子的形状就是它自己的形状;白色代表黄色,灰色代表绿色。</p>`,
    cam: { target: [ST.di + 0.1, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'diSeeds', look: {}, scene: 'di',
    fig: "RrYy × RrYy",
  },
  {
    kicker: '5.3', title: "检验比例:卡方检验", sub: "差异只是偶然吗?",
    body: `      <p class="lede">实际的计数从不会与预期比例完全吻合。<b>卡方检验</b>用来判断差异是否小到可以归因于偶然。</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e}`)}</div>
      <p>其中 <i>o</i> 是每一类的观察数,<i>e</i> 是期望数。这里的<b>零假设</b>是:两个基因独立分配,因此 F<sub>2</sub> 为 9 : 3 : 3 : 1。孟德尔统计了 ${M.NTOT} 粒种子:</p>
      <table class="data">
        <tr><th></th><th><i>o</i></th><th><i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${CLS.map((c, k) => `<tr><td>${c}</td><td>${M.OBS[k]}</td><td>${M.EXP[k]}</td><td>${f((M.OBS[k] - M.EXP[k]) ** 2 / M.EXP[k], 3)}</td></tr>`).join('')}
        <tr><th>合计</th><td>${M.NTOT}</td><td>${M.NTOT}</td><td>χ² = ${f(M.CHI2, 2)}</td></tr>
      </table>
      <p>自由度 = 类别数 − 1 = ${M.CHI.df}。由公式表可知,<i>p</i> = 0.05 时的临界值为 ${M.CRIT[3]}。由于 ${f(M.CHI2)} < ${M.CRIT[3]},我们<b>不能拒绝</b>零假设:这种大小的偏差是偶然会产生的。</p>
      <p>如果 χ² 大于临界值,就会拒绝零假设:这些基因可能连锁(5.4),或者某种基因型的存活率较低。要使用计数,不要用百分比;另外,不能拒绝只是支持假设,并不能证明它。</p>`,
    cam: { target: [ST.chi + 0.8, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'chiBar', look: {}, scene: 'chi',
    fig: "观察值与期望值",
  },
  {
    kicker: '5.4', title: "连锁基因与图距单位", sub: "一起遗传的基因",
    body: `      <p class="lede">位于同一条染色体上且距离很近的基因是<b>连锁</b>的:它们倾向于一起遗传,不能独立分配。</p>
      <p>只有它们之间发生交换才会使它们分开。图中,<i>A</i> 与 <i>B</i> 之间的交换产生重组染色单体;发生在这一段之外的交换则使组合保持原样。</p>
      <p><b>测交。</b>一只从一个亲本得到 <i>A B</i>、从另一个亲本得到 <i>a b</i> 的果蝇,与 <i>aabb</i> 杂交。如果这两个基因独立分配,四种类型的比例应为 1 : 1 : 1 : 1。但事实并非如此:</p>
      <table class="data">
        <tr><th>子代</th><th>数量</th><th></th></tr>
        ${M.TESTCROSS.map(([g, n, k]) => `<tr><td><i>${g}</i></td><td>${n}</td><td>${k}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{RF} = \frac{${M.TESTCROSS[2][1]} + ${M.TESTCROSS[3][1]}}{${M.TC_N}} = ${M.RF.toFixed(2)}`)}</div>
      <p>RF 是<b>重组频率</b>。一个<b>图距单位</b>(厘摩)相当于 1% 的重组,所以 <i>A</i> 与 <i>B</i> 相距 ${+(M.RF * 100).toFixed(1)} 个图距单位。距离越远,落在两者之间的交换越多:频率越高。它不会超过 50%,而这正是非连锁基因的结果。</p>
      <p><b>作图。</b>如果 <i>A</i>–<i>B</i> 为 ${M.MAP3.AB},<i>B</i>–<i>C</i> 为 ${M.MAP3.BC},<i>A</i>–<i>C</i> 为 ${M.MAP3.AC},那么 ${M.MAP3.AB} + ${M.MAP3.BC} = ${M.MAP3.AC}:顺序是 <i>A</i>–<i>B</i>–<i>C</i>。</p>`,
    cam: { target: [ST.link, -1.1, 0], az: 0, el: 4, dist: 29 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "交叉互换发生在哪里",
  },
  {
    kicker: '5.4', title: "伴性基因", sub: "儿子的 X 染色体来自母亲",
    body: `      <p class="lede">在人类和果蝇中,雌性是 XX,雄性是 XY。位于 X 染色体上的基因是<b>伴 X 遗传</b>的;较小的 Y 染色体携带的基因很少。</p>
      <p>雄性只有一条 X,所以它携带的等位基因无论显性还是隐性都会表现出来。雌性只有两条 X 都携带隐性伴 X 性状时才会表现;只带一个拷贝时,她是<b>携带者</b>。</p>
      <p><b>摩尔根的果蝇。</b>白眼(<i>r</i>)是隐性伴 X 等位基因。携带者雌蝇 X<sup><i>R</i></sup>X<sup><i>r</i></sup> × 红眼雄蝇 X<sup><i>R</i></sup>Y:</p>
      <table class="data">
        <tr><th></th><th>雌性后代</th><th>雄性后代</th></tr>
        <tr><td>红眼</td><td>全部(其中一半是携带者)</td><td>一半</td></tr>
        <tr><td>白眼</td><td>无</td><td>一半</td></tr>
      </table>
      <p>父亲把 X 传给每个女儿,把 Y 传给每个儿子。所以伴 X 隐性性状在男性中常见得多,通常经由携带者母亲传给他们,而且绝不会由父亲传给儿子。</p>
      <p>人类的例子:红绿色盲和血友病。</p>`,
    cam: { target: [ST.sex + 0.1, 0.1, 0], az: 0, el: 4, dist: 24 }, lit: 'eyes', look: {}, scene: 'sex',
    fig: "Xᴿ Xʳ × Xᴿ Y",
  },
  {
    kicker: '5.4', title: "超越简单显性", sub: "多种遗传模式",
    body: `      <p class="lede">孟德尔的比例假设只有一个基因、两个等位基因、一个显性,以及一个性状。许多性状会打破其中某一条。</p>
      <table class="data">
        <tr><th>模式</th><th>表现</th><th>例子</th></tr>
        <tr><td><b>不完全显性</b></td><td>杂合子介于两者之间</td><td>红花 × 白花金鱼草得到粉花;F<sub>2</sub> 为 1 红 : 2 粉 : 1 白</td></tr>
        <tr><td><b>共显性</b></td><td>两个等位基因都完全表现</td><td><i>I<sup>A</sup>I<sup>B</sup></i>:AB 型血</td></tr>
        <tr><td><b>复等位基因</b></td><td>群体中有两个以上的等位基因</td><td>ABO:<i>I<sup>A</sup></i>、<i>I<sup>B</sup></i>、<i>i</i></td></tr>
        <tr><td><b>多基因遗传</b></td><td>若干基因的作用相加</td><td>人的身高、肤色</td></tr>
        <tr><td><b>基因多效性</b></td><td>一个基因影响多个性状</td><td>镰状细胞等位基因</td></tr>
      </table>
      <p><b>多基因遗传。</b>图中三个基因,每个大写等位基因使性状增加一个单位。<i>AaBbCc</i> × <i>AaBbCc</i> 产生 64 种等可能的组合,大写等位基因的数目呈钟形分布,${M.POLY_COUNTS.join(' : ')}。基因更多,再加上环境的影响,这些阶梯会变得模糊,成为连续变异。</p>
      <p><b>基因多效性。</b>镰状细胞等位基因改变了血红蛋白的一个氨基酸。它的影响包括红细胞镰变、贫血、疼痛、多个器官受损,以及在杂合子中对疟疾的抗性。</p>
      <p>这类性状不符合孟德尔比例;针对 3 : 1 或 9 : 3 : 3 : 1 做卡方检验,会拒绝这些比例。</p>`,
    cam: { target: [ST.poly, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'polyDots', look: {}, scene: 'poly',
    fig: "三个基因的效应叠加",
  },
  {
    kicker: '5.4', title: "细胞核外的基因", sub: "线粒体随卵细胞传递",
    body: `      <p class="lede">线粒体和叶绿体有自己的 DNA。它们的基因不遵循孟德尔定律。</p>
      <p>这些细胞器不是通过减数分裂来分配的。它们随细胞质一起被随机分配到子细胞和配子中。</p>
      <p>在人类和其他动物中,受精卵的线粒体来自卵细胞。精子带来细胞核;它中段里为数不多的线粒体会在卵细胞中被破坏。所以由线粒体 DNA 编码的性状是<b>母系遗传</b>的:</p>
      <table class="data">
        <tr><th>有该性状的亲本</th><th>可能遗传到它的子女</th></tr>
        <tr><td>母亲</td><td>儿子和女儿</td></tr>
        <tr><td>父亲</td><td>无</td></tr>
      </table>
      <p>例子:Leber 遗传性视神经病变,这是由线粒体基因突变引起的视力丧失。</p>
      <p>在植物中,叶绿体被随机分配到细胞里,可使叶片出现绿白相间的斑块(斑叶)。</p>`,
    cam: { target: [ST.mito + 1.4, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'eggMito', look: {}, scene: 'mito',
    fig: "受精,以及线粒体来自谁",
  },
  {
    kicker: '5.5', title: "环境对表型的影响", sub: "一种基因型,多种表型",
    body: `      <p class="lede">表型由基因和环境共同决定。同一基因型在不同环境中表现出不同表型,称为<b>表型可塑性</b>。</p>
      <p><b>温度与性别。</b>许多龟类没有性染色体,卵发育期间的温度决定性别。在图中的模型物种里,卵在低于临界温度 ${M.TSD.pivot} °C 时多孵出雄性,高于该温度时多孵出雌性:27 °C 时,雌性占 ${pct(M.female(27))};31 °C 时,为 ${pct(M.female(31))}。</p>
      <table class="data">
        <tr><th>环境</th><th>影响</th></tr>
        <tr><td>土壤 pH</td><td>绣球花在酸性土壤中开蓝花,在碱性土壤中开粉花</td></tr>
        <tr><td>温度</td><td>喜马拉雅兔在皮肤温度低的部位(耳朵、鼻子、爪子)长出深色毛</td></tr>
        <tr><td>季节</td><td>北极狐冬天长白色毛,夏天长棕色毛</td></tr>
        <tr><td>饮食</td><td>低苯丙氨酸饮食可预防 PKU 引起的智力障碍</td></tr>
        <tr><td>营养</td><td>人的身高</td></tr>
      </table>
      <p>兔的色素酶对温度敏感:只在身体温度较低的部位起作用。饮食不会改变 PKU 的基因型,但会改变表型。</p>`,
    cam: { target: [ST.env, 0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'eggs', look: {}, scene: 'env',
    fig: "孵化温度决定性别",
  },
  {
    kicker: '5.6', title: "染色体与不分离", sub: "减数分裂分配出错时",
    body: `      <p class="lede">基因位于染色体上,染色体在减数分裂中的行为可以解释孟德尔定律:这就是<b>遗传的染色体学说</b>。如果这些行为出错,配子的染色体数目就会不正常。</p>
      <p><b>不分离</b>是指本应分开的染色体没有分开:可能是减数分裂 I 中的同源染色体,也可能是减数分裂 II 中的姐妹染色单体。</p>
      <table class="data">
        <tr><th>出错时期</th><th>配子</th></tr>
        <tr><td>减数分裂 I</td><td>两个 <i>n</i> + 1,两个 <i>n</i> − 1</td></tr>
        <tr><td>减数分裂 II(一个细胞)</td><td>两个 <i>n</i>,一个 <i>n</i> + 1,一个 <i>n</i> − 1</td></tr>
      </table>
      <p><i>n</i> + 1 的配子与正常配子受精,形成<b>三体</b>(2<i>n</i> + 1);<i>n</i> − 1 的配子则形成<b>单体</b>(2<i>n</i> − 1)。</p>
      <table class="data">
        <tr><th>病症</th><th>染色体</th></tr>
        <tr><td>唐氏综合征,21 三体</td><td>${M.ND.human.trisomy21}</td></tr>
        <tr><td>特纳综合征,一条 X</td><td>${M.ND.human.turner},X</td></tr>
        <tr><td>克氏综合征</td><td>${M.ND.human.klinefelter},XXY</td></tr>
      </table>
      <p>其他大多数染色体数目的改变在出生前就会致死。21 三体的风险随母亲年龄增大而升高。</p>`,
    cam: { target: [ST.nd, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'ndChroms', look: {}, scene: 'nd',
    fig: "减数分裂 I 中的不分离",
  },
  {
    kicker: '5.6', title: "系谱图与人类遗传病", sub: "从家系中读懂遗传方式",
    body: `      <p class="lede"><b>系谱图</b>用来表示某一性状在家族中的传递:方形代表男性,圆形代表女性,实心符号表示患者;横线连接父母,竖线通向他们的孩子。</p>
      <p><b>推理过程。</b>II-2 是患者,但他的父母都不是。所以该性状是隐性的,他的基因型是 <i>aa</i>。父母各给了他一个 <i>a</i>,而自己表现出 <i>A</i>:两人都是 <i>Aa</i>。他的孩子都未患病,但从他那里得到了一个 <i>a</i>:基因型为 <i>Aa</i>。</p>
      <p>他未患病的姐姐 II-1 是 <i>AA</i> 或 <i>Aa</i>。<i>Aa</i> × <i>Aa</i> 的后代中,表现正常的个体里有 2/3 是 <i>Aa</i>:</p>
      <div class="eq">${tex(String.raw`P(Aa \mid \text{unaffected}) = \frac{2/4}{3/4} = \frac{2}{3}`)}</div>
      <table class="data">
        <tr><th>遗传方式</th><th>特征</th><th>实例</th></tr>
        <tr><td>常染色体隐性</td><td>隔代遗传;正常的父母生出患病的孩子</td><td>囊性纤维化、镰状细胞病</td></tr>
        <tr><td>常染色体显性</td><td>每个患者都有一位患病的父母</td><td>亨廷顿病</td></tr>
        <tr><td>X 连锁隐性</td><td>多为男性,经由携带者母亲传递</td><td>血友病</td></tr>
        <tr><td>线粒体遗传</td><td>由母亲传给她所有的孩子</td><td>LHON</td></tr>
      </table>
      <p>基因检测与遗传咨询会带来伦理、社会和医学方面的问题:谁应当知道检测结果,又该如何处理。</p>`,
    cam: { target: [ST.ped - 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'pedAffected', look: {}, scene: 'ped',
    fig: "常染色体隐性遗传系谱图",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stage = s => M.stageOf(M.phase(s.c, M.MEIOSIS.run));
const filledOf = (s, tm, run, n) => { const u = M.phase(s.c, run), pu = M.resetting(u) ? 0 : u; return Math.max(0, Math.min(n, Math.floor((pu - tm.start - tm.dur * 0.75) / tm.step) + 1)); };
export const PLATES = {
  cell: { text: "细胞,以及每次分裂后的子细胞。一个二倍体细胞经减数分裂 I 后得到两个细胞,经减数分裂 II 后得到四个细胞。", facts: s => { const k = stage(s); return [['stage', M.STAGES[k][2]], ['cells', `${M.COUNTS[k][0]}`], ["每个细胞的染色体数", `${M.COUNTS[k][1]}`]]; } },
  homologs: { text: "两对同源染色体,一对长,一对短。每条染色体由两条姐妹染色单体组成,直到减数分裂 II 才将它们分开。", facts: s => { const k = stage(s); return [["每条染色体的染色单体数", `${M.COUNTS[k][2]}`], ["每个细胞的 DNA 含量", `${M.DNA[k]} × 一个配子的`], ["人类", `2n = ${H2},n = ${HN}`]]; } },
  tetrad: { text: "前期 I 的一对同源染色体:四条染色单体,两条红色姐妹染色单体和两条蓝色姐妹染色单体。基因 A 和 B 在红色同源染色体上;a 和 b 在蓝色同源染色体上。", facts: () => [['chromatids', '4'], ['homologues', '2']] },
  chiasma: { text: "交叉互换:一条红色和一条蓝色染色单体在同一位置断裂,并彼此连接,交换断点以下的全部片段。", facts: () => M.CROSS_OUT.map(([g, k]) => [g, k]) },
  assortPairs: { text: "中期 I 的两对同源染色体。每对中红色染色体朝向哪一侧是随机的,与另一对无关。", facts: s => [['now', M.orient(M.phase(s.c, M.ASSORT.run)) < 0.5 ? "A 与 B 组合,a 与 b 组合" : "A 与 b 组合,a 与 B 组合"], ['pairs', '2'], ['arrangements', '2']] },
  gameteTypes: { text: "四种配子。每种排列方式产生其中两种;经过许多次减数分裂,四种配子出现的频率相等。", facts: () => [['kinds', `2² = ${M.gameteKinds(2)}`], ["人类,n = 23", big(M.HUMAN_GAMETES)]] },
  monoGametes: { text: "Rr 植株的配子:一半带 R,一半带 r,因为携带它们的同源染色体在减数分裂 I 中分离。红色:R;白色:r。", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "每个方格是一次受精,概率相等:一个等位基因来自卵细胞,一个来自精子。", facts: s => [['filled', `${filledOf(s, M.MONO, M.MONO.run, 4)} / 4`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "子代的种子。RR 和 Rr 为圆粒,rr 为皱粒。", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["孟德尔", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  diGametes: { text: "RrYy 植株的四种配子,各占四分之一,因为这两个基因位于不同的染色体上。红色球代表显性等位基因 R 和 Y。", facts: () => M.DI_GAMETES.map(g => [g, '1/4']) },
  diCells: { text: "十六种概率相等的受精组合,每种为 1/4 × 1/4 = 1/16。", facts: s => [['filled', `16 份中的 ${filledOf(s, M.DI, M.DI.run, 16)} 份`]] },
  diSeeds: { text: "子代。形状:圆粒或皱粒。颜色:白色代表黄色,灰色代表绿色。", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}/16`]) },
  diBars: { text: "由棋盘统计出的四种表型:9 : 3 : 3 : 1。", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}`]) },
  observed: { text: "孟德尔双因子杂交 F₂ 的计数结果,随图的运行逐步累计。", facts: () => CLS.map((c, k) => [c, `${M.OBS[k]}`]) },
  expected: { text: "9 : 3 : 3 : 1 对相同数量种子的预测值:总数乘以 9/16、3/16、3/16 和 1/16。", facts: () => CLS.map((c, k) => [c, `${M.EXP[k]}`]) },
  chiBar: { text: "χ² = Σ (o − e)²/e,与自由度为 3、p = 0.05 时的临界值比较。低于该线:不拒绝零假设。", facts: () => [['χ²', f(M.CHI2)], ["临界值", `${M.CRIT[3]}`], ['conclusion', "不能拒绝"]] },
  linkChroms: { text: "每条同源染色体各取一条染色单体:红色上是 A 和 B,蓝色上是 a 和 b。一次交叉互换会交换其右侧的全部片段。", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["交换发生在", f(x, 1)], ["A 位于", `${M.LINK.A}`], ["B 位于", `${M.LINK.B}`], ['result', M.xoBetween(x) ? 'recombinant' : 'parental']]; } },
  crossPoint: { text: "本次减数分裂中交叉互换发生的位置。只有发生在两个基因之间的交叉互换才会使它们重组,所以相距越远的基因重组越频繁。", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["A 与 B 之间", M.xoBetween(x) ? 'yes' : 'no']]; } },
  testcross: { text: "AaBb 果蝇与 aabb 的测交。亲本类型远多于重组类型:这两个基因是连锁的。", facts: () => [['recombinants', `${M.TC_REC} of ${M.TC_N}`], ['frequency', pct(M.RF)], ['distance', `${+(M.RF * 100).toFixed(1)} 个图距单位`]] },
  sexGametes: { text: "母亲的卵细胞带 Xᴿ 或 Xʳ;父亲的精子带他的 Xᴿ 或 Y。", facts: () => [['eggs', "Xᴿ、Xʳ"], ['sperm', "Xᴿ、Y"]] },
  sexCells: { text: "每一次受精。带父亲 X 的卵细胞发育为女儿;带他的 Y 则发育为儿子。", facts: s => [['filled', `${filledOf(s, M.SEX, M.SEX.run, 4)} / 4`]] },
  eyes: { text: "子代的眼色:红眼或白眼。所有女儿都是红眼;一半的儿子是白眼。", facts: () => [['daughters', "全为红眼"], ['sons', "1/2 红眼,1/2 白眼"]] },
  polyDots: { text: "每个点代表 64 个概率相等的子代之一,位于其显性等位基因数所对应的那一列。", facts: s => { const u = M.phase(s.c, M.POLY.run); return [['fallen', `${M.polyFallen(M.resetting(u) ? 0 : u)} of ${M.POLY_N}`]]; } },
  polyExpected: { text: "期望数:从 6 次抽取中得到 k 个显性等位基因的方式数。", facts: () => M.POLY_COUNTS.map((n, k) => [`${k} capitals`, `${n}/64`]) },
  egg: { text: "卵细胞:它的细胞核,以及合子起初拥有的全部细胞质。", facts: () => [['gives', "细胞核、细胞质、线粒体"]] },
  eggMito: { text: "卵细胞的线粒体,每个都有自己的 DNA。子代只保留这些线粒体。", facts: () => [["见图中", `${M.MITO.egg}`]] },
  sperm: { text: "精子。头部把父亲的细胞核带入卵细胞;尾部留在外面。", facts: () => [['gives', "一个单倍体细胞核"]] },
  spermMito: { text: "精子的线粒体位于中段,为尾部提供能量。进入卵细胞后,它们被降解。", facts: s => [['left', `${Math.round(100 * M.spermMitoLeft(M.phase(s.c, M.MITO.run)))}%`]] },
  tsdCurve: { text: "模型龟的孵出雌性的卵所占比例与孵化温度的关系,临界温度为 29 °C。", facts: s => { const T = M.tsdT(s.c); return [['temperature', `${f(T, 1)} °C`], ['female', pct(M.female(T))]]; } },
  eggs: { text: "在标出的温度下孵化的一窝卵:红色孵出雌性,蓝色孵出雄性。基因相同,由温度决定。", facts: s => { const T = M.tsdT(s.c), n = Math.round(M.TSD.clutch * M.female(T)); return [['female', `${n}`], ['male', `${M.TSD.clutch - n}`]]; } },
  ndCell: { text: "正在分裂的细胞及其子细胞。减数分裂 I 发生不分离后,一个子细胞有两条同源染色体,另一个一条也没有。", facts: () => [['gametes', "n + 1、n + 1、n − 1、n − 1"]] },
  ndChroms: { text: "一对在减数分裂 I 中未能分离的同源染色体:两条都移向同一极。随后减数分裂 II 照常分开姐妹染色单体。", facts: () => [["人类", "21 三体:47 条染色体"]] },
  pedUnaffected: { text: "未患病的个体:基因型为 AA 或 Aa。根据亲属情况,可以确定其中一些是携带者。", facts: () => M.PEOPLE.filter(p => !p.aff).map(p => [p.id, p.g]) },
  pedAffected: { text: "II-2 是患者:aa,尽管他的父母都未患病。这正是隐性性状的特征。", facts: () => [['genotype', 'aa']] },
  pedWork: { text: "推断基因型的顺序:先是患病的儿子,然后是他的父母,再是他的孩子。", facts: () => M.PEOPLE.map(p => [p.id, p.g]) },
};
