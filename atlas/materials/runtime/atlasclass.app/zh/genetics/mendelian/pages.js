// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const K3 = M.kinds(3), K2 = M.kinds(2);
const phase = (s, run) => { const u = M.phase(s.c, run); return M.resetting(u) ? 0 : u; };

export const PAGES = [
  {
    kicker: "第1章", title: "孟德尔遗传", sub: "分离、自由组合与概率",
    body: `
      <p class="lede">基因成对存在,亲本随机传给后代每对基因中的一个。本章几乎所有内容,都源于这一句话和概率法则。</p>
      <p>格雷戈尔·孟德尔用豌豆推导出了这一点。他在 1866 年发表了结果,但无人理会,直到 1900 年三位植物学家雨果·德弗里斯、卡尔·科伦斯和埃里希·冯·切尔马克在各自的研究中发现了同样的规律。</p>
      <p>本章先讲一个基因,再讲两个,然后讲任意多个,并说明如何预测杂交结果、如何用计数检验预测。随后讨论等位基因相互混合、致死或掩盖的基因,以及如何从家系图读出遗传方式。</p>`,
    cam: { target: [ST.mono, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '1.1', title: "分离定律", sub: "每个亲本各提供一个等位基因",
    body: `
      <p class="lede">孟德尔把纯种的圆粒豌豆与皱粒豌豆杂交。所有 F<sub>1</sub> 的种子都是圆的。F<sub>1</sub> 植株自交后,F<sub>2</sub> 约为 3 圆 : 1 皱。他研究的全部七对性状都得到了同样的结果:</p>
      <table class="data">
        <tr><th>性状</th><th>显性</th><th>隐性</th><th>比例</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
        <tr><td>全部七对</td><td>${big(M.MENDEL_D)}</td><td>${big(M.MENDEL_R)}</td><td>${f(M.MENDEL_D / M.MENDEL_R)} : 1</td></tr>
      </table>
      <p>他的解释是:每株植物带有某种遗传因子的两个拷贝,这种因子现在称为<b>基因</b>,两个拷贝可以不同。这些不同的形式就是<b>等位基因</b>:<i>R</i>(圆)和 <i>r</i>(皱)。植株的两个等位基因<b>分离</b>到不同的配子中,所以 <i>Rr</i> 植株产生的 <i>R</i> 配子和 <i>r</i> 配子数量相等。配子随机结合。</p>
      <p>图中的方格是<b>庞纳特方格</b>:卵细胞排在左侧,精子排在上方,每个格子是一次等可能的受精。基因型为 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>。因为 <i>R</i> 是<b>显性</b>的,<i>RR</i> 和 <i>Rr</i> 外观相同,表型比为 3 : 1。</p>
      <p>圆粒种子可能是 <i>RR</i>,也可能是 <i>Rr</i>。与隐性的 <i>rr</i> 进行<b>测交</b>可以区分二者:<i>RR</i> × <i>rr</i> 的后代全是圆粒,<i>Rr</i> × <i>rr</i> 的后代为 1 圆 : 1 皱。</p>
      <p>其物理基础是减数分裂:两个等位基因位于一对同源染色体的两条染色体上,在减数分裂 I 中进入不同的配子。</p>`,
    cam: { target: [ST.mono, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'monoCells', look: {}, scene: 'mono',
    fig: "一对相对性状的杂交",
  },
  {
    kicker: '1.2', title: "自由组合", sub: "分支法",
    body: `
      <p class="lede">位于不同染色体上的基因是自由组合的:配子得到某个基因的哪个等位基因,并不能说明它会得到另一个基因的哪个等位基因。</p>
      <p>所以,两对基因的杂交相当于同时进行两个单基因杂交,概率相乘。在 <i>Aa Bb</i> × <i>Aa Bb</i> 中,P(<i>A</i>_) = 3/4,P(<i>B</i>_) = 3/4,因此</p>
      <div class="eq">${tex(String.raw`P(A\_\,B\_) = \tfrac34 \times \tfrac34 = \tfrac{9}{16}`)}</div>
      <p>四种表型的比例为 9 : 3 : 3 : 1。图中把它画成<b>分支图</b>:每个基因一个分叉,每条分支按其概率加权,每片叶子的概率等于沿其路径各概率的乘积。</p>
      <p>这种方法在庞纳特方格不适用的情况下仍然可用。对于三对基因,<i>Aa Bb Cc</i> × <i>Aa Bb Cc</i>:</p>
      <div class="eq">${tex(String.raw`P(A\_\,bb\,C\_) = \tfrac34\cdot\tfrac14\cdot\tfrac34 = \tfrac{9}{64}, \qquad P(aa\,bb\,cc) = \left(\tfrac14\right)^3 = \tfrac{1}{64}`)}</div>
      <table class="data">
        <tr><th>双亲中均为杂合的基因数</th><th>2</th><th>3</th><th><i>n</i></th></tr>
        <tr><td>配子的种类</td><td>${K2.gametes}</td><td>${K3.gametes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>后代的基因型数</td><td>${K2.genotypes}</td><td>${K3.genotypes}</td><td>3<sup><i>n</i></sup></td></tr>
        <tr><td>表型数(完全显性)</td><td>${K2.phenotypes}</td><td>${K3.phenotypes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>庞纳特方格中的格子数</td><td>${K2.squares}</td><td>${K3.squares}</td><td>4<sup><i>n</i></sup></td></tr>
      </table>
      <p>两条法则就能完成全部工作。<b>乘法法则</b>:对于独立事件,P(A 且 B) = P(A) P(B)。<b>加法法则</b>:对于互斥事件,P(A 或 B) = P(A) + P(B)。<i>Aa</i> × <i>Aa</i> 产生杂合子的概率是 1/4 + 1/4 = 1/2:卵细胞带 <i>A</i>、精子带 <i>a</i>,或者反过来。</p>`,
    cam: { target: [ST.branch, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'tree', look: {}, scene: 'branch',
    fig: "概率沿分支相乘",
  },
  {
    kicker: '1.3', title: "二项分布", sub: "一个家庭中有几个",
    body: `
      <p class="lede">两个隐性病携带者,每个孩子患病的概率是 1/4,且相互独立。他们的四个孩子中恰有两个患病的概率是多少?</p>
      <p>某一种顺序,比如患病、患病、未患病、未患病,概率为 (1/4)<sup>2</sup>(3/4)<sup>2</sup> = 9/256。但两个患病的孩子可以是四个孩子中的任意两个,这样的顺序有 C(4, 2) = 6 种,它们互斥:</p>
      <div class="eq">${tex(String.raw`P(2 \text{ of } 4) = \binom42\left(\tfrac14\right)^2\left(\tfrac34\right)^2 = 6\cdot\tfrac{9}{256} = \tfrac{54}{256} \approx ${f(M.BINOM_P[2], 3)}`)}</div>
      <p>一般地,如果 <i>n</i> 次独立试验中每次成功的概率为 <i>p</i>,则</p>
      <div class="eq">${tex(String.raw`P(k \text{ of } n) = \binom nk\, p^k (1-p)^{n-k}, \qquad \binom nk = \frac{n!}{k!\,(n-k)!}`)}</div>
      <table class="data">
        <tr><th>4 个孩子中患病的人数</th>${M.BINOM_P.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>概率(/256)</th>${M.BINOM_P.map(p => `<td>${Math.round(p * 256)}</td>`).join('')}</tr>
      </table>
      <p>这五个概率之和为 1。最可能的情形是有一个孩子患病,而不是“期望的” 4 × 1/4 = 1:比例描述的是大样本,而一个四口之家的样本很小。</p>`,
    cam: { target: [ST.binom, -0.2, 0], az: 0, el: 3, dist: 24.5 }, lit: 'binomKey', look: {}, scene: 'binom',
    fig: "四个孩子的家庭,按患病人数",
  },
  {
    kicker: '1.4', title: "检验一个比例", sub: "卡方拟合优度检验",
    body: `
      <p class="lede">计数永远不会与比例完全吻合。<b>卡方检验</b>要问的是:这个差距是否小到可以归结为偶然。</p>
      <p>孟德尔的双因子杂交 F<sub>2</sub> 有 ${M.NTOT} 粒种子。零假设是两个基因自由组合,所以各类应为 9 : 3 : 3 : 1,每一类的期望数是 ${M.NTOT} 乘以它所占的比例:</p>
      <table class="data">
        <tr><th>类别</th><th>观察值 <i>o</i></th><th>期望值 <i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${M.CLASSES.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${M.EXP[i]}</td><td>${f((M.OBS[i] - M.EXP[i]) ** 2 / M.EXP[i], 3)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = ${f(M.CHI2, 3)}`)}</div>
      <p>共有 4 类,所以<b>自由度</b> = 4 − 1 = ${M.DF}。df = 3、<i>p</i> = 0.05 时的临界值为 ${M.CRIT[3]}。这里的 χ² 远小于它(<i>p</i> ≈ ${f(M.P_VALUE)}):我们不能拒绝自由组合。</p>
      <p>有两点要注意。检验用的是<b>计数</b>,而不是百分比,因为同样的百分比,种子越多,证据越强。另外,它要求每个期望数都至少约为 5。</p>
      <p>χ² 很大说明数据不吻合,但并不说明原因。连锁基因(第 2 章)、致死等位基因,或者种子不均匀地死亡,都可能使它变大。</p>`,
    cam: { target: [ST.chi, -0.1, 0], az: 0, el: 3, dist: 27 }, lit: 'chiGauge', look: {}, scene: 'chi',
    fig: "观察值与期望值",
  },
  {
    kicker: '1.5', title: "显性及其例外", sub: "融合、共显和死亡",
    body: `
      <p class="lede">显性是两个等位基因对表型的作用之间的一种关系,而不是某个等位基因自身的性质。孟德尔的七对性状恰好都表现为完全显性。</p>
      <p><b>不完全显性:</b>杂合子介于两者之间。红色金鱼草(<i>C</i><sup>R</sup><i>C</i><sup>R</sup>)与白色金鱼草(<i>C</i><sup>W</sup><i>C</i><sup>W</sup>)杂交得到粉红色,粉红 × 粉红得到 1 红 : 2 粉红 : 1 白。表型比等于基因型比,因为每种基因型看起来都不同。一个 <i>C</i><sup>R</sup> 等位基因产生的色素只有两个的一半。</p>
      <p><b>共显性:</b>杂合子同时表现出两者。在 ABO 血型中,<i>I</i><sup>A</sup> 和 <i>I</i><sup>B</sup> 各自在红细胞上加上自己的糖,所以 <i>I</i><sup>A</sup><i>I</i><sup>B</sup> 是 AB 型,二者都对 <i>i</i> 为显性。三个等位基因产生 ${M.genotypeCount(3)} 种基因型,但只有 ${M.ABO.phenotypes} 种表型(A、B、AB、O)。一个基因有 <i>n</i> 个等位基因时,基因型有 <i>n</i>(<i>n</i> + 1)/2 种。</p>
      <p><b>致死等位基因:</b>1905 年,吕西安·屈埃诺发现,黄色小鼠相互交配,后代中黄色与非黄色之比为 2 : 1,而不是 3 : 1,而且得不到纯种的黄色品系。黄色等位基因 <i>A</i><sup>Y</sup>(图中写作 <i>Y</i>)对毛色是显性的,对死亡却是隐性的:<i>YY</i> 胚胎死亡,使本应是 <i>YY</i> 的那 1/4 消失了。</p>
      <p>这些情形都改变了比例,但仍然是孟德尔式的:等位基因照样分离,只是它们的表型不同。</p>`,
    cam: { target: [ST.dom, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'incomplete', look: {}, scene: 'dom',
    fig: "粉红色金鱼草和消失的小鼠",
  },
  {
    kicker: '1.6', title: "上位作用", sub: "一个基因掩盖另一个基因",
    body: `
      <p class="lede">当两个基因作用于同一条代谢途径时,一个基因可以掩盖另一个基因的效应。这就是<b>上位作用</b>,它把双因子杂交的 16 个方格归并为较少的几类。</p>
      <p>图中 <i>Aa Bb</i> × <i>Aa Bb</i> 的 16 个方格保持不变;改变的只是把基因型转化为表型的规则。</p>
      <table class="data">
        <tr><th>相互作用</th><th>实例</th><th>比例</th></tr>
        ${M.MODES.map((m, k) => `<tr><td>${m.name}</td><td>${m.ex}</td><td>${M.counts(k).join(' : ')}</td></tr>`).join('')}
      </table>
      <p><b>隐性上位:</b>在拉布拉多猎犬中,<i>B</i>(黑色)对 <i>b</i>(巧克力色)是显性的,但 <i>ee</i> 的狗无法把深色色素沉积到毛里,无论它的 <i>B</i> 基因如何,都是黄色。3 份 <i>B</i>_<i>ee</i> 和 1 份 <i>bbee</i> 合并:9 : 3 : 4。</p>
      <p><b>重复隐性上位:</b>两个基因各制造同一条合成紫色色素的途径中的一种酶。任何一个为隐性纯合都会使途径中断,所以只有 <i>C</i>_<i>P</i>_ 是紫色:9 : 7。贝特森和潘尼特用两株白色香豌豆杂交,得到了紫色的 F<sub>1</sub> 植株,因为两个亲本在不同的步骤上出了问题。</p>
      <p><b>显性上位:</b>在夏南瓜中,显性的 <i>W</i> 使果实呈白色,不论另一个基因如何;在 <i>ww</i> 植株中,<i>Y</i>_ 为黄色,<i>yy</i> 为绿色:12 : 3 : 1。</p>
      <p>改变了的比例是了解代谢途径的线索:9 : 7 表示同一条线上有两个步骤,任何一步出错都会失效。</p>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 3, dist: 27.5 }, lit: 'epiGrid', look: {}, scene: 'epi',
    fig: "十六个方格,四种比例",
  },
  {
    kicker: '1.7', title: "系谱", sub: "从一个家族读出遗传方式",
    body: `
      <p class="lede">人类的杂交无法设计,所以遗传学家要读一个家族的<b>系谱</b>:方形表示男性,圆形表示女性,实心符号表示患者,世代用罗马数字标记。</p>
      <table class="data">
        <tr><th>方式</th><th>特征</th></tr>
        <tr><td>常染色体隐性</td><td>未患病的父母生出患病的孩子;隔代出现;男女相同</td></tr>
        <tr><td>常染色体显性</td><td>每个患者都有一位患病的亲本;患病亲本的孩子中约一半患病</td></tr>
        <tr><td>X 连锁隐性</td><td>多为男性,通过未患病的母亲相互关联;从不由父传子</td></tr>
        <tr><td>X 连锁显性</td><td>患病的父亲把它传给每个女儿,不传给任何儿子</td></tr>
      </table>
      <p>图中,II-1 患病而他的父母没有:这个性状是隐性的,双亲都是 <i>Aa</i>。他的姐妹 II-2 未患病,所以她不是 <i>aa</i>。在其余三种等可能的结果 <i>AA</i>、<i>Aa</i>、<i>aA</i> 中,有两种使她成为携带者:</p>
      <div class="eq">${tex(String.raw`P(\text{II-2 is } Aa) = \frac{1/2}{3/4} = \frac23`)}</div>
      <p>她的配偶是已知的携带者。要使他们的孩子患病,她必须是携带者,并且双方都要传下 <i>a</i>:</p>
      <div class="eq">${tex(String.raw`P(\text{III-1 is } aa) = \tfrac23 \times 1 \times \tfrac14 = \tfrac16`)}</div>
      <p>在真实的家族中,有两点补充很重要。<b>外显率</b>是具有某种基因型的人中表现出该表型的比例;外显率为 80% 的显性等位基因,看起来可能会隔代出现。<b>表现度</b>是它在表现出来的人身上表现得有多强。</p>`,
    cam: { target: [ST.ped, 0, 0], az: 0, el: 3, dist: 20 }, lit: 'pedRisk', look: {}, scene: 'ped',
    fig: "常染色体隐性遗传系谱图",
  },
];

export const PLATES = {
  monoGametes: { text: "Rr 植株的配子,卵细胞排在左侧,精子排在上方:一半带 R(红色,显性),一半带 r(白色)。", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "每个格子是一次受精,可能性相等:一个等位基因来自卵细胞,一个来自精子。", facts: s => [['filled', `${M.filled(M.phase(s.c, M.MONO.run), M.MONO, 4)} / 4`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "后代:RR 和 Rr 的种子是圆的,rr 的是皱的。", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["孟德尔", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  tree: { text: "每个基因一个分叉。A 分叉分为 3/4 A_ 和 1/4 aa;它的每条分支再对 B 以同样方式独立地分叉。", facts: () => [['P(A_)', '3/4'], ['P(B_)', '3/4'], ['independent', "位于不同染色体上的基因"]] },
  leaves: { text: "每片叶子的概率是沿其路径各概率的乘积,以十六分之几表示。", facts: () => M.LEAVES.map(([a, b, n]) => [`${a ? 'A_' : 'aa'} ${b ? 'B_' : 'bb'}`, `${n}/16`]) },
  binomBars: { text: "当每个孩子患病的概率都是 1/4 时,4 个孩子中有 k 个患病的概率。", facts: () => M.BINOM_P.map((p, k) => [`${k} affected`, `${Math.round(p * 256)}/256`]) },
  binomKey: { text: "四个中恰有两个:每种顺序的概率为 (1/4)²(3/4)² = 9/256,六种顺序依次在图的上方循环出现。", facts: () => [['orders', `C(4, 2) = ${M.comb(4, 2)}`], ['each', '9/256'], ['total', `54/256 = ${f(M.BINOM_P[2], 3)}`]] },
  observed: { text: "孟德尔对四类种子的计数,随着图的运行逐个计入。", facts: () => M.CLASSES.map((c, i) => [c, `${M.OBS[i]}`]) },
  expected: { text: "9 : 3 : 3 : 1 对相同种子数的预测。", facts: () => M.CLASSES.map((c, i) => [c, `${M.EXP[i]}`]) },
  chiGauge: { text: "χ² 随计数增大,按比例画出,并与 df = 3、p = 0.05 时的临界值对比。", facts: s => { const u = M.chiU(s.c) * M.loopScale(M.phase(s.c, M.CHI.run)); return [["目前的 χ²", f(u > 0.01 ? M.chi2(M.OBS.map(x => x * u), M.EXP.map(x => x * u)) : 0, 3)], ["最终的 χ²", f(M.CHI2, 3)], ["临界值", `${M.CRIT[3]}`], ['p', `≈ ${f(M.P_VALUE)}`]]; } },
  incomplete: { text: "红 × 白金鱼草的 F₂。粉红色杂合子产生一半的色素;每种基因型都有自己的颜色。", facts: () => [['red', '1/4'], ['pink', '1/2'], ['white', '1/4']] },
  lethal: { text: "Yy × Yy 小鼠。四分之一的 YY 在胚胎期死亡,所以出生的幼鼠为 2 黄 : 1 非黄。", facts: s => [['YY', phase(s, M.DOM.run) > M.DOM.die[1] ? 'gone' : 'embryo'], ["出生的黄色", '2/3'], ["出生的非黄色", '1/3']] },
  epiGrid: { text: "双因子杂交的 16 种基因型。它们从不改变;改变的是把它们归入各表型的规则。", facts: s => { const m = M.modeAt(s.c); return M.MODES[m].classes.map((c, k) => [c, `${M.counts(m)[k]}`]); } },
  epiBars: { text: "按当前规则,16 个方格中落入各表型的数量。", facts: s => [['rule', M.MODES[M.modeAt(s.c)].name], ['ratio', M.counts(M.modeAt(s.c)).join(' : ')]] },
  pedFamily: { text: "两个未患病的父母生出患病的儿子:双方必定都是携带者,所以这个性状是隐性的。", facts: () => [["I-1, I-2", "Aa"], ['II-1', 'aa'], ['II-2', "AA 或 Aa"]] },
  pedRisk: { text: "他们的孩子为 aa 的概率:II-2 必须是携带者(2/3),并且双亲都必须传下 a(1/4)。", facts: () => [['P(II-2 is Aa)', '2/3'], ['P(aa | Aa × Aa)', '1/4'], ['risk', M.frac(1, 6)]] },
};
