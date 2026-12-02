// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Topic numbers follow the 2025 AP Biology framework (Unit 7).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), pc = x => `${Math.round(x * 100)}%`;
const Mo = M.MOTH, Dr = M.DRUG, A = M.ART;
const smallFix = M.DRIFT_SMALL.map(M.fixedAt), smallEnd = M.DRIFT_SMALL.map(l => l[M.DRIFT.gens]);
const largeEnd = M.DRIFT_LARGE.map(l => l[M.DRIFT.gens]);
const hx = M.hw(M.HWX_P), hc = M.hw(M.HWC_P);

export const PAGES = [
  {
    kicker: "第 7 章", title: "自然选择", sub: "种群如何世代变化",
    body: `
      <p class="lede">当一个种群的遗传组成在代与代之间发生变化时,种群就在进化。自然选择是指某些可遗传性状使个体留下的后代比其他个体更多,由此引起的变化。</p>
      <p>图中,蛾停在被煤烟熏黑的树皮上。鸟很容易发现浅色的蛾并把它们吃掉;深色的蛾则不易被看见。幸存者繁殖,后代与它们相似。一代又一代,深色类型不断扩散:开始时 ${Mo.n} 只蛾中有 ${M.MOTHS[0].n} 只是深色,经过 ${Mo.gens} 代后为 ${M.MOTHS[Mo.gens].n}。</p>
      <p>没有哪只蛾改变了颜色。选择作用于个体,但进化的是<b>种群</b>。</p>
      <p>本章讲述选择如何起作用及其作用对象、改变等位基因频率的其他因素(遗传漂变、基因流、突变)、描述不进化种群的哈迪–温伯格模型、进化与共同祖先的证据、如何读懂亲缘关系树、新物种如何形成,以及生命可能如何起源。</p>
    `,
    cam: { target: [ST.moths + 0.5, 0.3, 0], az: 10, el: 6, dist: 32 }, lit: 'moths', look: {}, scene: 'moths',
    fig: "深色树皮上的蛾",
  },
  {
    kicker: '7.1', title: "自然选择简介", sub: "变异、遗传、过度繁殖、差异性成功",
    body: `
      <p class="lede">对于任何种群,自然选择都源于四点观察。</p>
      <table class="data">
        <tr><th>1</th><td>个体的性状存在<b>变异</b>。</td></tr>
        <tr><th>2</th><td>部分变异是<b>可遗传的</b>:通过基因由亲代传给后代。</td></tr>
        <tr><th>3</th><td>产生的后代多于能够存活的数量,所以个体之间为有限的资源而<b>竞争</b>。</td></tr>
        <tr><th>4</th><td>可遗传性状更适应环境的个体,存活和繁殖得更多。</td></tr>
      </table>
      <p>因此,受青睐的可遗传性状在下一代中变得更常见。<b>环境</b>决定哪些性状受青睐,环境改变时,选择的方向也随之改变。</p>
      <p><b>桦尺蛾。</b>在工业时代的英国,煤烟使树干变黑,深色类型变得常见。空气污染减轻后,树干变浅,浅色类型又回来了。</p>
      <p><b>一个模型。</b>假设每一代鸟吃掉 ${pc(Mo.s)} 的浅色蛾,而不吃深色蛾。若深色蛾的比例为 <i>f</i>,则幸存者中深色蛾的比例为</p>
      <div class="eq">${tex(String.raw`f' = \frac{f}{f + (1-f)(1-${Mo.s})}`)}</div>
      <table class="data">
        <tr><th>代数</th>${[0, 2, 4, 6, 8].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>深色,预期</th>${[0, 2, 4, 6, 8].map(g => `<td>${f2(M.MOTH_F[g])}</td>`).join('')}</tr>
        <tr><th>深色,图中</th>${[0, 2, 4, 6, 8].map(g => `<td>${M.MOTHS[g].n}/${Mo.n}</td>`).join('')}</tr>
      </table>
      <p>选择不是随机的,但它所筛选的变异来自随机突变。蛾不会因为深色有利就变成深色。</p>
    `,
    cam: { target: [ST.moths + 0.6, 0.3, 0], az: -12, el: 4, dist: 31 }, lit: 'freq', look: {}, scene: 'moths',
    fig: "深色类型扩散开来",
  },
  {
    kicker: '7.2', title: "自然选择作用于表型", sub: "定向选择、稳定选择和分裂选择",
    body: `
      <p class="lede">选择作用于<b>表型</b>,即生物表现出的性状,并通过表型作用于产生这些性状的基因。选择压力来自环境:捕食者、气候、食物、疾病、竞争者。</p>
      <p>在每个图中,灰色是选择前性状的分布,蓝色表示各性状值的存活和繁殖情况,红色是经过 ${M.SEL.gens} 代后的种群。</p>
      <table class="data">
        <tr><th>选择类型</th><th>偏好</th><th>种群变化</th></tr>
        <tr><td><b>定向选择</b></td><td>一个极端</td><td>均值向它移动</td></tr>
        <tr><td><b>稳定选择</b></td><td>中间类型</td><td>变异范围变窄</td></tr>
        <tr><td><b>分裂选择</b></td><td>两个极端</td><td>分化为两种类型</td></tr>
      </table>
      <p><b>定向选择。</b>加拉帕戈斯群岛一场干旱过后,主要剩下大而硬的种子,喙更深的地雀存活得更好,下一代的平均喙深更大。</p>
      <p><b>稳定选择。</b>出生体重过低或过高的人类婴儿,历来比中等体重的婴儿存活率低。</p>
      <p><b>分裂选择。</b>在一种非洲雀类中,小喙的鸟吃软种子,大喙的鸟啄开硬种子;中等大小的喙对两者都不擅长。</p>
      <p><b>性选择</b>偏好那些能赢得配偶的性状,例如孔雀的尾羽,即使这些性状使生存更困难。</p>
    `,
    cam: { target: [ST.sel + 0.1, 0.65, 0], az: -6, el: 3, dist: 30 }, lit: 'directional', look: {}, scene: 'sel',
    fig: "改变种群的三种方式",
  },
  {
    kicker: '7.3', title: "人工选择", sub: "由人来选择谁来繁殖",
    body: `
      <p class="lede">在<b>人工选择</b>中,人决定哪些个体繁殖,选择自己想要的性状。机制与自然选择相同,只是选择者是人。</p>
      <p>育种者每一代都保留作物中最高的 ${pc(A.keep)} 作为亲本。第 0 代作物平均高 ${A.m0} cm;保留的每一株至少高 ${M.artCut(0).toFixed(1)} cm,保留植株的平均高度为 ${(A.m0 + M.ART_GAIN).toFixed(1)} cm。它们的后代平均高 ${M.ART_MEAN[1].toFixed(1)} cm:更高了,但没有亲本那么高,因为一部分高度变异来自土壤和水分,而不是基因。</p>
      <table class="data">
        <tr><th>代数</th>${M.ART_MEAN.map((_, g) => `<td>${g}</td>`).join('')}</tr>
        <tr><th>平均株高 (cm)</th>${M.ART_MEAN.map(m => `<td>${m.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>选择只能筛选已经存在且可遗传的变异。</p>
      <p><b>一种野生植物,多种作物。</b>野生甘蓝 <i>Brassica oleracea</i> 被培育成:</p>
      <table class="data">
        <tr><th>选择的部位</th><th>作物</th></tr>
        <tr><td>叶</td><td>羽衣甘蓝</td></tr>
        <tr><td>顶芽</td><td>卷心菜</td></tr>
        <tr><td>侧芽</td><td>抱子甘蓝</td></tr>
        <tr><td>花和茎</td><td>西兰花</td></tr>
        <tr><td>茎</td><td>球茎甘蓝</td></tr>
      </table>
      <p>狗的各个品种都由狼演化而来,是另一个例子。它们之间的巨大差异在几千年内就产生了。</p>
    `,
    cam: { target: [ST.art + 0.3, 0.45, 0], az: -8, el: 4, dist: 26 }, lit: 'chosen', look: {}, scene: 'art',
    fig: "从最高的五分之一中选育",
  },
  {
    kicker: '7.4', title: "群体遗传学", sub: "遗传漂变、瓶颈效应、奠基者效应与基因流",
    body: `      <p class="lede">进化是种群<b>等位基因频率</b>的改变。自然选择是原因之一;随机偶然事件、迁移和突变则是另外的原因。</p>
      <p><b>突变</b>产生新的等位基因,是其他所有因素的原材料。</p>
      <p><b>遗传漂变</b>是等位基因频率在代际间的随机变化,因为哪些个体恰好能繁殖,在一定程度上取决于偶然。它在小种群中最强。图中每个种群都从 <i>p</i> = ${M.DRIFT.p0} 开始:</p>
      <table class="data">
        <tr><th></th><th><i>N</i> = ${M.DRIFT.small}</th><th><i>N</i> = ${M.DRIFT.large}</th></tr>
        <tr><td>到第 ${M.DRIFT.gens} 代时等位基因丢失或固定</td><td>${M.nFixed(M.DRIFT_SMALL, M.DRIFT.gens)} / ${M.DRIFT.lines}</td><td>${M.nFixed(M.DRIFT_LARGE, M.DRIFT.gens)} / ${M.DRIFT.lines}</td></tr>
        <tr><td>第 ${M.DRIFT.gens} 代的 <i>p</i></td><td>${smallEnd.join(', ')}</td><td>${f2(Math.min(...largeEnd))} 到 ${f2(Math.max(...largeEnd))}</td></tr>
      </table>
      <p>漂变与适合度无关:有害的等位基因可能被固定,有益的等位基因也可能丢失。它会减少种群内的遗传变异。</p>
      <p>漂变的两种情形。<b>瓶颈效应</b>:灾难或过度捕猎使种群只剩少数幸存者,它们的等位基因可能不能代表原来的种群。<b>奠基者效应</b>:少数个体在新地方定居,新种群只携带它们的等位基因。</p>
      <p><b>基因流</b>是等位基因通过迁移的个体或配子在种群之间的移动。它使种群变得更相似。</p>`,
    cam: { target: [ST.drift + 0.3, 0.3, 0], az: -6, el: 3, dist: 25 }, lit: 'small', look: {}, scene: 'drift',
    fig: "小种群与大种群中的漂变",
  },
  {
    kicker: '7.5', title: "哈迪–温伯格平衡", sub: "一个没有进化的种群",
    body: `
      <p class="lede">对于一个有两个等位基因的基因,设 <i>p</i> 为 <i>A</i> 的频率,<i>q</i> 为 <i>a</i> 的频率。则</p>
      <div class="eq">${tex(String.raw`\begin{gathered}p + q = 1 \\ p^2 + 2pq + q^2 = 1\end{gathered}`)}</div>
      <p>如果配子随机结合,<i>AA</i> 后代需要从双亲各得到一个 <i>A</i>,概率为 <i>p</i>²;<i>aa</i> 为 <i>q</i>²;<i>Aa</i> 为 <i>pq</i>,有两种方式,即 2<i>pq</i>。这就是图中的方格。如果以下五个条件成立,等位基因频率就会代代保持不变:</p>
      <table class="data">
        <tr><td>种群足够大</td><td>无遗传漂变</td></tr>
        <tr><td>无迁移</td><td>无基因流</td></tr>
        <tr><td>无突变</td><td>无新等位基因</td></tr>
        <tr><td>随机交配</td><td>无配偶选择</td></tr>
        <tr><td>无自然选择</td><td>适合度相等</td></tr>
      </table>
      <p>现实中的种群很少同时满足这五个条件。这个方程是一个零模型:偏离它的种群正在进化。</p>
      <p><b>示例。</b>白花是隐性。在一个处于平衡的种群中,${M.HWX.n} 株植物里有 ${M.HWX.white} 株开白花:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q^2 &= ${M.HWX.white / M.HWX.n} \;\Rightarrow\; q = ${f2(M.HWX_Q)} \\ p &= 1 - q = ${f2(M.HWX_P)} \\ 2pq &= 2(${f2(M.HWX_P)})(${f2(M.HWX_Q)}) = ${f2(hx.Aa)}\end{aligned}`)}</div>
      <p>因此约 ${M.HWX.n} 株植物中有 ${Math.round(hx.Aa * M.HWX.n)} 株开紫花但携带白花等位基因,${Math.round(hx.AA * M.HWX.n)} 是 <i>AA</i>。一定要从 <i>q</i>² 开始:隐性表型是唯一能直接看到的基因型。</p>
      <p><b>检验。</b>统计得到 ${M.HWC.AA} 个 <i>AA</i>、${M.HWC.Aa} 个 <i>Aa</i>、${M.HWC.aa} 个 <i>aa</i>。则 <i>p</i> = (2·${M.HWC.AA} + ${M.HWC.Aa})/${2 * M.HWC_N} = ${f2(M.HWC_P)},平衡时预测为 ${Math.round(hc.AA * M.HWC_N)}、${Math.round(hc.Aa * M.HWC_N)}、${Math.round(hc.aa * M.HWC_N)}。杂合子太少:有某种因素,例如非随机交配,在起作用。卡方检验可以判断差距是否大于偶然。</p>
      `,
    cam: { target: [ST.hw + 0.1, -0.05, 0], az: 16, el: 8, dist: 23 }, lit: 'Aa', look: {}, scene: 'hw',
    fig: "p² + 2pq + q² = 1",
  },
  {
    kicker: '7.6', title: "进化的证据", sub: "化石、解剖、分子与地理",
    body: `      <p class="lede">进化得到几类相互独立、彼此吻合的证据支持。</p>
      <p><b>同源结构</b>起源相同,但功能可能不同。图中人、猫、鲸和蝙蝠的前肢由相同的骨按相同的顺序构成:一块上臂骨、两块前臂骨、腕骨和五根指骨。它们相似是因为从共同祖先遗传而来,而不是因为功能相似。</p>
      <p><b>同功结构</b>功能相似但独立演化而来:鸟的翅膀和昆虫的翅膀。这是<b>趋同进化</b>,不能证明亲缘关系近。</p>
      <p><b>痕迹结构</b>是祖先中有功能的结构退化后的残留,例如鲸的小髋骨。</p>
      <p><b>化石。</b>较深的岩层通常较古老,其中的化石显示出随时间发生的变化。<b>放射性测年</b>可给出绝对年龄。钾-40 的半衰期为 ${M.K40.half} 十亿年;一块岩石中剩下 ${pc(M.K40.left)} 的钾-40,就经历了 ${Math.log2(1 / M.K40.left)} 个半衰期,因此约有 ${M.K40_AGE} 十亿年。</p>
      <p><b>分子证据。</b>两个物种的 DNA 和蛋白质序列越相似,它们共同祖先出现的时间就越近。人和黑猩猩的细胞色素 c 是电子传递链中的一种蛋白质,氨基酸序列完全相同。</p>
      <p><b>生物地理学。</b>岛屿上的物种与最近大陆上的物种最相似,加拉帕戈斯群岛就是如此。</p>`,
    cam: { target: [ST.limb + 0.6, 0.4, 0], az: -4, el: 3, dist: 31 }, lit: 'humerus', look: {}, scene: 'limb',
    fig: "同一套骨骼,四种用途",
  },
  {
    kicker: '7.7', title: "共同祖先", sub: "所有活细胞的共同点",
    body: `      <p class="lede">所有生物共有的特征,最好的解释是它们来自共同祖先。</p>
      <p><b>三个域</b>(细菌域、古菌域、真核域)共有:</p>
      <table class="data">
        <tr><td>DNA 和 RNA</td><td>携带遗传信息</td></tr>
        <tr><td>遗传密码</td><td>相同的密码子决定相同的氨基酸,极少例外</td></tr>
        <tr><td>核糖体</td><td>把 mRNA 翻译成蛋白质</td></tr>
        <tr><td>核心代谢途径</td><td>例如糖酵解</td></tr>
        <tr><td>质膜</td><td>磷脂双分子层</td></tr>
      </table>
      <p>所以把人的基因放入细菌中,可以被翻译成人的蛋白质。</p>
      <p><b>所有真核生物</b>还共有细菌所没有的特征,这证明它们来自同一个真核祖先:</p>
      <table class="data">
        <tr><td>膜包被的细胞器</td><td>细胞核、线粒体</td></tr>
        <tr><td>线状染色体</td><td>细菌只有一条环状染色体</td></tr>
        <tr><td>含内含子的基因</td><td>翻译前从 RNA 中切除</td></tr>
      </table>
      <p>图中红色脉冲从一个祖先传到每个细胞:核糖体及其所读取的密码是遗传下来的,而不是三次独立发明的。</p>`,
    cam: { target: [ST.cells - 0.05, 0.35, 0], az: -4, el: 8, dist: 29 }, lit: 'ribo', look: {}, scene: 'cells',
    fig: "三种细胞,同一祖先",
  },
  {
    kicker: '7.8', title: "持续的进化", sub: "抗药性,在我们眼前进化",
    body: `      <p class="lede">所有物种都在继续进化。在世代短、选择强的情况下,几年内就能看到。</p>
      <p><b>抗生素抗性。</b>一个培养物中,${Dr.n} 个细胞里有 ${M.BUGS[0].n} 个抗性细胞。每次处理会杀死 ${pc(Dr.kill)} 的敏感细胞,而抗性细胞一个也不死;幸存者分裂,重新长满培养皿。</p>
      <table class="data">
        <tr><th>轮次</th>${M.DRUG_F.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>抗性细胞,预期</th>${M.DRUG_F.map(r => `<td>${pc(r)}</td>`).join('')}</tr>
        <tr><th>抗性细胞,图中</th>${M.BUGS.map(b => `<td>${b.n}</td>`).join('')}</tr>
      </table>
      <p>抗生素并不会引起抗性。抗性等位基因早先通过随机突变产生;药物杀死其余所有细胞,从而选择了它们。</p>
      <p>昆虫与杀虫剂、杂草与除草剂、肿瘤细胞与化疗、HIV 与抗病毒药物,都是同样的情形。流感变化很快,所以疫苗每年都要重新制备。进化出感染新宿主能力的病原体会引起<b>新发疾病</b>。</p>
      <p>化石记录和基因组记录了更长时间尺度上同样持续的变化。</p>`,
    cam: { target: [ST.dish, -0.35, 0.5], az: 0, el: 46, dist: 23 }, lit: 'colony', look: {}, scene: 'dish',
    fig: "抗生素的轮次",
  },
  {
    kicker: '7.9', title: "系统发育", sub: "阅读并构建进化树",
    body: `      <p class="lede"><b>系统发育树</b>或<b>分支图</b>是关于各类群如何通过共同祖先相联系的一种假说。</p>
      <p>每个<b>节点</b>是其后所有类群的最近共同祖先。共有的节点越近,两个类群的亲缘关系就越近。绕节点旋转分支不会改变任何信息。</p>
      <p><b>分支系</b>是一个祖先及其所有后代。分支系由<b>共有衍征</b>定义,即在它们共同祖先中出现的性状。这里每个红色短条标出一个性状出现的位置:</p>
      <table class="data">
        <tr><th></th>${M.TAXA.map(t => `<th>${t}</th>`).join('')}</tr>
        ${M.TRAITS.map((tr, t) => `<tr><td>${tr}</td>${M.HAS[t].map(h => `<td>${h ? '+' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p><b>外类群</b>文昌鱼不具有这些性状;它显示哪种状态是祖先状态。变化最少的最简单的树更受青睐(<b>简约性</b>)。</p>
      <p>树可以根据形态建立,而根据 DNA 和蛋白质序列建立则更可靠。分支图只显示分支的先后顺序;系统发育树的分支长度可以按时间或变化量来缩放。<b>分子钟</b>利用稳定的突变速率估计谱系分开的时间。</p>
      <p>树不是阶梯:豹并不比金枪鱼更进化。所有现存类群进化的时间同样长。</p>`,
    cam: { target: [ST.tree - 0.4, 0.3, 0], az: -4, el: 3, dist: 29 }, lit: 'traits', look: {}, scene: 'tree',
    fig: "脊椎动物的分支图",
  },
  {
    kicker: '7.10', title: "物种形成", sub: "一个物种变成两个",
    body: `
      <p class="lede">按<b>生物学物种概念</b>,物种是这样一个群体:其成员在自然条件下能够相互交配,并产生可育的有活力后代,而与其他群体则不能。</p>
      <p>当种群之间出现<b>生殖隔离</b>时,就会形成新物种。隔离机制有:</p>
      <table class="data">
        <tr><th>合子前隔离</th><td>栖息地、时间、求偶行为、机械结构不匹配、配子不能融合</td></tr>
        <tr><th>合子后隔离</th><td>杂种不能存活;杂种不育(如骡,由马和驴杂交而来);杂种的后代不能存活或不育</td></tr>
      </table>
      <p><b>异域物种形成</b>(见图):地理屏障把一个种群分隔开。没有基因流,两部分会因突变、遗传漂变和选择而发生分化。屏障消失后,如果它们不再相互交配,就成了两个物种。</p>
      <p><b>同域物种形成</b>不需要屏障。在植物中,减数分裂的错误可以产生<b>多倍体</b>后代,它与亲本物种不能产生可育的杂种,一代之内就形成了新物种。</p>
      <p><b>演化速度。</b>在<b>渐变论</b>中,物种缓慢而稳定地变化;在<b>间断平衡</b>中,长期的停滞被快速的变化打断。<b>适应辐射</b>是指随着新的栖息地或资源出现,许多物种从同一祖先迅速产生,如加拉帕戈斯地雀。</p>`,
    cam: { target: [ST.spec, -0.9, 0.5], az: 4, el: 40, dist: 26.5 }, lit: 'barrier', look: {}, scene: 'spec',
    fig: "屏障将种群分隔",
  },
  {
    kicker: '7.11', title: "种群中的变异与适合度", sub: "多样性是种群的保险",
    body: `
      <p class="lede">种群的遗传变异决定了它能在多大程度上经受环境变化。选择只能偏向已经存在的等位基因。</p>
      <p>图中,一场枯萎病横扫两块田地。在克隆田里,每株植物的基因型相同,无一幸存。在多样田里,${M.PLOT_N} 株中有 ${M.RESIST_N} 株带有抗性,留下来重新播种。</p>
      <p>这件事发生在 1840 年代的爱尔兰。当时种植的马铃薯是克隆繁殖的,马铃薯枯萎病杀死了几乎所有的植株,引发了饥荒。</p>
      <p><b>适合度</b>是繁殖成功率:一个个体留下的、能存活到繁殖的后代数量,与其他个体相比。它不是力量或寿命。<b>相对适合度</b>是用每种基因型的成功率除以最高值:</p>
      <table class="data">
        <tr><th>基因型</th>${Object.keys(M.FITX).map(g => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr><th>后代数</th>${Object.values(M.FITX).map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>相对适合度</th>${Object.values(M.FITX_W).map(w => `<td>${f2(w)}</td>`).join('')}</tr>
      </table>
      <p>适合度取决于环境。在疟疾常见的地方,镰状细胞等位基因的杂合子能抵抗疟疾,适合度最高;在没有疟疾的地方,同一个等位基因只带来代价。这种<b>杂合子优势</b>使两个等位基因都保留在种群中。</p>
`,
    cam: { target: [ST.blight, -0.55, 0.5], az: 0, el: 30, dist: 25 }, lit: 'diverse', look: {}, scene: 'blight',
    fig: "克隆田与多样田中的一场枯萎病",
  },
  {
    kicker: '7.12', title: "地球上生命的起源", sub: "从简单分子到细胞",
    body: `
      <p class="lede">地球形成于约 ${M.ORIGIN.earth} 十亿年前。它的表面在约 ${M.ORIGIN.hostile} 十亿年前之前一直过于恶劣,不适合生命存在,最早的生命化石证据约有 ${M.ORIGIN.fossil} 十亿年的历史。</p>
      <p><b>没有生命的有机分子。</b>${M.ORIGIN.year} 年,斯坦利·米勒和哈罗德·尤里把水煮沸,让水蒸气进入装有甲烷(CH<sub>4</sub>)、氨(NH<sub>3</sub>)和氢气(H<sub>2</sub>)的烧瓶,用火花模拟闪电,再把产物冷却。一周之内,就生成了氨基酸。这类实验表明,只要有能量,有机单体可以由无机分子产生。</p>
      <p>有机分子也可能形成于深海热泉口附近,或由陨石带来。</p>
      <p>一个分步骤的模型:</p>
      <table class="data">
        <tr><th>1</th><td>单体的非生物合成:氨基酸、核苷酸</td></tr>
        <tr><th>2</th><td>单体连接成聚合物,例如在热岩石或黏土上</td></tr>
        <tr><th>3</th><td>聚合物被膜包围:形成具有内部化学反应的<b>原始细胞</b></td></tr>
        <tr><th>4</th><td>能自我复制的分子使遗传成为可能</td></tr>
      </table>
      <p><b>RNA世界。</b>RNA既能储存信息,又能催化反应(核酶),所以它可能是最早的遗传物质,之后这些功能才由DNA和蛋白质接替。</p>`,
    cam: { target: [ST.origin, 0.15, 0], az: -4, el: 3, dist: 28 }, lit: 'molecules', look: {}, scene: 'origin',
    fig: "米勒–尤里实验",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mothNow = s => { const { k, u, held } = M.mothAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const drugNow = s => { const { k, u, held } = M.drugAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const selFacts = k => s => { const u = M.selU(s.c); return [['generation', `${M.selGen(s.c)}`], ...(k === 'directional' ? [["均值偏移", `${f2(M.SEL.shift * u)} SD`]] : k === 'stabilizing' ? [['spread', `起始值的 ${f2(1 - (1 - M.SEL.narrow) * u)} 倍`]] : [["峰值位于", `±${f2(M.SEL.split * u)} 标准差`]])]; };
const hwFacts = s => { const G = M.hw(M.hwP(s.c)); return [['p', f2(G.p)], ['q', f2(G.q)], ['p²', f3(G.AA)], ['2pq', f3(G.Aa)], ['q²', f3(G.aa)]]; };
export const PLATES = {
  trunk: { text: "树皮被煤烟熏黑。在黑树皮上,浅色蛾对鸟来说很显眼,深色蛾则不然:环境决定了哪种颜色受到青睐。", facts: () => [["每代被捕食的数量", `浅色蛾占 ${pc(Mo.s)},深色蛾为零`]] },
  moths: { text: "种群。体色可遗传;后代继承亲代的颜色。变红的蛾是被鸟发现的浅色蛾;空缺由幸存者的后代填补。", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ['dark', `${M.MOTHS[g].n} of ${Mo.n}`], ['light', `${Mo.n - M.MOTHS[g].n}`]]; } },
  freq: { text: "每一代中深色蛾所占的比例。灰色:模型的预期。红色:这些蛾的实际表现。当两种类型都很常见时,上升最快。", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ["深色,此处", f2(M.MOTHS[g].n / Mo.n)], ["深色,预期", f2(M.MOTH_F[g])]]; } },
  fitness: { text: "每个性状值的相对适合度:具有该性状值的个体在这种环境中生存和繁殖的能力。选择使种群向高处偏移。", facts: () => [['scale', "棋盘顶部 = 最高适合度"]] },
  before: { text: "起始时性状的分布:大多数个体靠近中间,两端各有少数。", facts: () => [['shape', "钟形曲线"]] },
  directional: { text: "定向选择:一个极端受到青睐,所以整个分布向那个方向移动。", facts: selFacts('directional') },
  stabilizing: { text: "稳定选择:中间值受到青睐,两个极端被淘汰,所以变异在不变的平均值周围缩小。", facts: selFacts('stabilizing') },
  disruptive: { text: "分裂选择:两个极端比中间更受青睐,所以种群分化为两种类型。", facts: selFacts('disruptive') },
  crop: { text: "当前这一代作物的株高。灰线是作物最初所在的位置。", facts: s => { const { k } = M.artAt(s.c); return [['generation', `${k}`], ['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["离散程度(SD)", `${A.sd} cm`]]; } },
  chosen: { text: `最高的 ${pc(A.keep)},被留作亲本。只有它们繁殖,其余的被淘汰。`, facts: s => { const { k } = M.artAt(s.c); return [['cut-off', `${M.artCut(k).toFixed(1)} cm`], ["亲代均值", `${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`], ["子代均值", `${M.ART_MEAN[Math.min(k + 1, A.gens)].toFixed(1)} cm`]]; } },
  mean: { text: "作物的平均高度。每一代上升亲本优势的一半,即可遗传的那一半。", facts: s => { const { k } = M.artAt(s.c); return [['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["每代增益", `${(A.pass * M.ART_GAIN).toFixed(1)} cm`]]; } },
  small: { text: `六个种群,每个有 ${M.DRIFT.small} 个个体(${2 * M.DRIFT.small} 个基因拷贝)。仅凭偶然,p 上下波动,直到该等位基因固定(p = 1)或丢失(p = 0)。`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["固定或丢失", `${M.nFixed(M.DRIFT_SMALL, g)} of ${M.DRIFT.lines}`], ["首次出现于第几代", `${Math.min(...smallFix)}`]]; } },
  large: { text: `六个种群,每个有 ${M.DRIFT.large}。同样的偶然性,在多得多的个体上取平均,只使 p 略有变化。`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["p 的范围", `${f2(Math.min(...M.DRIFT_LARGE.map(l => l[g])))} to ${f2(Math.max(...M.DRIFT_LARGE.map(l => l[g])))}`]]; } },
  pool: { text: "基因库:配子中的等位基因频率。红色是 A(p),蓝色是 a(q);p + q = 1。上方是精子,侧边是卵细胞。", facts: hwFacts },
  AA: { text: "显性纯合子:A 精子遇到 A 卵细胞,p × p。", facts: hwFacts },
  Aa: { text: "杂合子:A 精子与 a 卵细胞,或 a 精子与 A 卵细胞。两个矩形,每个 pq:2pq。", facts: hwFacts },
  aa: { text: "隐性纯合子:q × q。当 a 为隐性时,这是唯一能直接数出来的基因型,所以题目从这里入手。", facts: hwFacts },
  humerus: { text: "肱骨:这些哺乳动物每一种的上肢中都有的一块骨,不管前肢的功能是什么。", facts: s => { const L = M.limbAt(s.c); return [['now', L.name], ['use', (L.u < 0.5 ? L.from : L.to).use]]; } },
  forearm: { text: "桡骨和尺骨:两块前臂骨,在蝙蝠的翼中很长,在鲸的鳍肢中又短又宽。", facts: s => [['now', M.limbAt(s.c).name]] },
  wrist: { text: "腕骨,即手腕的骨头,在每种前肢中位置相同。", facts: s => [['now', M.limbAt(s.c).name]] },
  digits: { text: "掌骨和指骨:五个指。在蝙蝠中又长又分开,用来支撑翼;在猫爪中很短。", facts: s => [['now', M.limbAt(s.c).name]] },
  membrane: { text: "质膜是磷脂双分子层,是每个细胞的边界。植物细胞和细菌还有细胞壁,但由不同的材料构成。", facts: () => [['in', "三者皆有"]] },
  dna: { text: "DNA是这三者共同的遗传物质。细菌只有一条环状染色体,位于细胞质中;真核生物的线性染色体位于细胞核内。", facts: () => [['DNA', "三者皆有"], ['nucleus', "仅真核生物"]] },
  organelles: { text: "线粒体,具膜细胞器。存在于真核生物中,从不见于细菌:这是所有真核生物有共同祖先的证据。", facts: () => [['in', "植物细胞和动物细胞"]] },
  ribo: { text: "在每个活细胞中,核糖体都读取同一套遗传密码,把 mRNA 翻译成蛋白质。", facts: () => [['bacterium', `${M.CELLS.ribo[0]} shown`], ['plant', `${M.CELLS.ribo[1]} shown`], ['animal', `${M.CELLS.ribo[2]} shown`]] },
  ancestor: { text: "共同祖先和由它分出的各个谱系。真核生物彼此之间的共同祖先,比它们与细菌的共同祖先更近。", facts: () => [["所有生物都继承", "DNA、遗传密码、核糖体、膜"]] },
  dish: { text: "一个琼脂培养皿。每一轮加入抗生素,再洗去,幸存者重新生长。", facts: () => [['cells', `${Dr.n}`]] },
  colony: { text: "细菌。灰色细胞是敏感的;红色细胞带有一个早先由突变产生的抗性等位基因。分裂的细胞会把自己的类型传下去。", facts: s => { const k = drugNow(s); return [['round', `${k}`], ['resistant', `${M.BUGS[k].n} of ${Dr.n}`], ['expected', pc(M.DRUG_F[k])]]; } },
  drug: { text: `每一轮中,抗生素杀死 ${pc(Dr.kill)} 的敏感细胞,而不杀死抗性细胞。它起选择作用,而不引起突变。`, facts: () => [['kills', `敏感细胞的 ${pc(Dr.kill)}`]] },
  stem: { text: "通向豹的谱系,以及其他谱系从它分出的节点。每个节点都是一个共同祖先。", facts: s => [["达到所需时间", `已走过 ${f2(M.treeS(s.c) / M.TREE.top)}`]] },
  outgroup: { text: "文昌鱼:一种没有脊柱的脊索动物。作为外类群,它没有任何衍生性状,所以能显示每个性状的祖先状态。", facts: () => [["衍生性状", "0 / 5"]] },
  branches: { text: "末端的分类群都是现存的类群。金枪鱼和豹同样“现代”;这棵树记录的是谱系分开了多久,而不是谁更高等。", facts: () => M.TAXA.slice(1).map((t, i) => [t, `5 个性状中的 ${i + 1} 个`]) },
  traits: { text: "共同衍生特征,每个都在拥有它的分支之下的枝上获得一次。", facts: () => M.TRAITS.map((t, i) => [t, M.TAXA.slice(i + 1).join(', ')]) },
  popA: { text: "西半部。由于没有来自东部的基因流,它自身的突变、遗传漂变和选择使它向一个方向变化(红色)。", facts: s => [['now', M.specAt(s.c).phase]] },
  popB: { text: "东半部,以自己的方式变化(蓝色)。", facts: s => [['now', M.specAt(s.c).phase]] },
  barrier: { text: "动物无法越过的一条河:没有基因流。河消失后,两个群体相遇,但不再相互交配:成了两个物种。", facts: s => [['barrier', `${pc(M.specAt(s.c).wall)} up`], ['divergence', pc(M.specAt(s.c).div)]] },
  mono: { text: "克隆田:每株植物的基因型都相同,所以杀死一株的病原体会杀死所有植株。", facts: () => [['resistant', `${M.PLOT_N} 株中有 0 株`]] },
  diverse: { text: "多样田:基因型各不相同。有些(蓝色)带有抗性,所以种群能在枯萎病中存活。", facts: () => [['resistant', `${M.RESIST_N} of ${M.PLOT_N}`]] },
  blight: { text: "病原体的前沿。它只杀死没有抗性等位基因的植株。", facts: s => [["遍布各块田地", pc(M.clamp01(M.blightAt(s.c).front))]] },
  ocean: { text: "沸腾的烧瓶代表早期的海洋。加热使水蒸气进入气体烧瓶。", facts: () => [['contents', 'water']] },
  atmosphere: { text: "气体烧瓶:甲烷、氨、氢气和水蒸气,构成还原性大气。电极之间的火花提供能量,如同闪电。", facts: () => [['gases', "CH₄、NH₃、H₂、H₂O"], ['energy', "电火花"]] },
  condenser: { text: "冷凝管使气体冷却,水和新生成的分子像雨一样以液体形式落回。", facts: () => [['role', 'cooling']] },
  trap: { text: "在这里取了样。样品中含有氨基酸和其他有机化合物,而它们在开始时并不存在。", facts: () => [['found', "氨基酸"]] },
  molecules: { text: "分子在循环。灰色:起始的气体和水。红色:火花中生成的有机分子,被带入水中。", facts: () => [['experiment', `${M.ORIGIN.year}`]] },
};
