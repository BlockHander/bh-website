// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const [A, B, C] = M.PLOTS.list, [NEAR, FAR] = M.ISLANDS, I = M.ISL, T = M.TOL, S = M.SEL, SEA = M.SEA, CK = M.CATSKILL;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.filter(n => n).forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };
const letters = ks => ks.map(j => 'ABCDE'[j]).join(', ');
const kept = [0, 1, 2, 3, 4].filter(j => M.shareAfter(j) > 0), lost = [0, 1, 2, 3, 4].filter(j => !M.shareAfter(j));

export const PAGES = [
  {
    kicker: "第 2 章", title: "生物界：生物多样性", sub: "多样性、它的价值,以及它如何变化",
    body: `
      <p class="lede">生物多样性是生命的多样性:包括种群内基因的多样性、群落内物种的多样性,以及景观中栖息地的多样性。</p>
      <p>这幅图是物种在岛屿上积累的模型。新物种从大陆迁入(蓝色),其他物种灭绝(红色)。在靠近大陆的大岛上,两者在 ${NEAR.S} 个物种处达到平衡;在遥远的小岛上,则只有 ${FAR.S} 个。</p>
      <p>本章从如何测量生物多样性,以及它为什么使生态系统具有恢复力、生态系统免费给予人类什么开始。然后探讨是什么限制了每个物种能生活在哪里:岛屿、对环境条件的耐受性,以及从风暴到冰期的自然干扰。最后讲种群如何通过自然选择而适应,以及群落在受到干扰后如何通过演替重建。</p>`,
    cam: { target: [ST.island + 0.4, 1.4, 0], az: 0, el: 30, dist: 34 }, lit: 'nearIsl', look: {}, scene: 'island',
    fig: "岛上的物种",
  },
  {
    kicker: '2.1', title: "生物多样性导论", sub: "遗传多样性、物种多样性和栖息地多样性",
    body: `
      <p class="lede">生物多样性存在于三个层次:种群内的<b>遗传多样性</b>、群落内的<b>物种多样性</b>,以及生态系统或景观内的<b>栖息地多样性</b>。</p>
      <p><b>物种丰富度</b>是不同物种的数量。<b>物种均匀度</b>是个体在各物种之间分布的均匀程度,即它们的相对多度。一个群落可以丰富但不均匀。</p>
      <p><b>这幅图。</b>学生们逐株清点三块各有 20 株植物的样地。A 和 B 的丰富度相同,都是 ${M.richness(A.counts)} 个物种,但 A 的分布均匀(${A.counts.join(', ')}),而 B 由一个物种主导(${B.counts.join(', ')})。C 是均匀的,但只有 ${M.richness(C.counts)} 个物种。辛普森多样性指数把丰富度和均匀度结合起来:</p>
      <div class="eq">${tex(String.raw`D = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(A.counts)} = ${F(M.simpson(A.counts))}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(B.counts)} = ${F(M.simpson(B.counts))}`)}</div>
      <p>C 虽然均匀,但物种数只有一半,得分为 ${F(M.simpson(C.counts))}。这里 <i>n</i> 是某一物种的个体数,<i>N</i> 是所有物种的个体总数。该指数是随机抽取两株植物属于不同物种的概率。</p>
      <p><b>为什么重要。</b>物种更多的生态系统更有可能从干扰中恢复:如果失去一个物种,其他物种可以填补它的角色。当栖息地丧失时,需要狭窄条件或单一食物的<b>特化种</b>最先消失,其次是<b>泛化种</b>。需要大片领地的物种,如狼和大型猫科动物,也会减少。</p>`,
    cam: { target: [ST.plots, 0.6, 0.2], az: 0, el: 34, dist: 38 }, lit: 'tally', look: {}, scene: 'plots',
    fig: "清点三块样地",
  },
  {
    kicker: '2.1', title: "遗传多样性与瓶颈效应", sub: "为什么小种群很脆弱",
    body: `
      <p class="lede">种群的遗传多样性越高,它就越能应对新疾病、干旱或气温上升等环境压力:总有一些个体可能携带有助于生存的等位基因。</p>
      <p><b>种群瓶颈</b>是种群规模因灾难、疾病或过度捕猎而急剧下降。为数不多的幸存者只携带种群的一部分等位基因,即使种群恢复,它们所缺少的等位基因也已经丢失。</p>
      <p><b>这幅图。</b>${M.BOT_N} 个个体携带某个基因的 ${M.ALLELES_BEFORE} 个等位基因,从 A 到 E(各用一种形状表示),数量为 ${M.BOT.counts.join(', ')}。一场灾难随机杀死了除 ${M.SURV.length} 个以外的所有个体。幸存者携带等位基因 ${letters(kept)}。它们繁殖回 ${M.BOT_N} 个,但其中每一个都继承了 ${letters(kept)}:等位基因 ${letters(lost)} 已经消失,尽管 ${letters(lost)} 曾占原种群的 ${pct((M.BOT.counts[lost[0]] + M.BOT.counts[lost[1]]) / M.BOT_N)}。</p>
      <p><b>一个真实案例。</b>北象海豹曾被猎杀到可能只剩 ${M.SEALS.low} 头,时间是 ${M.SEALS.lowYear}。受到保护后,它们现在的数量超过 ${k(Math.floor(M.SEALS.now / 1e5) * 1e5)} 头,但遗传变异非常少,所以一种新疾病就可能威胁到全部个体。</p>
      <p>小种群还会因偶然而逐代丢失等位基因,近亲繁殖也使有害的隐性性状更常见。保护工作试图保持种群庞大且相互连通。</p>`,
    cam: { target: [ST.bottle, 0.2, 0.3], az: 0, el: 40, dist: 30 }, lit: 'lost', look: {}, scene: 'bottle',
    fig: "种群瓶颈",
  },
  {
    kicker: '2.2', title: "生态系统服务", sub: "生态系统为人类做的事",
    body: `
      <p class="lede">生态系统给人类带来的益处称为<b>生态系统服务</b>。它们分为四类。</p>
      <table class="data">
        <tr><th>服务</th><th>含义</th><th>例子</th></tr>
        <tr><td>供给</td><td>直接取自生态系统的物品</td><td>食物、淡水、木材、纤维、药物</td></tr>
        <tr><td>调节</td><td>来自对自然过程的调节的益处</td><td>通过碳储存调节气候、控制洪水、净化水和空气</td></tr>
        <tr><td>文化</td><td>非物质的益处</td><td>休闲、旅游、精神价值、科学研究</td></tr>
        <tr><td>支持</td><td>其他所有服务所依赖的过程</td><td>养分循环、土壤形成、初级生产、栖息地</td></tr>
      </table>
      <p>蜜蜂为作物授粉也是一种服务;有些清单把它归为调节服务,另一些归为支持服务。</p>
      <p><b>这幅图。</b>雨落在两面山坡上。在有森林的山坡上,叶片、落叶层和根系减缓水流,大部分水渗入土壤(蓝色),补给地下水,并缓慢而经过过滤地将其释放出来。在这个模型中只有 ${pct(M.RAIN.runoff.forest)} 形成径流。在被清除的山坡上,${pct(M.RAIN.runoff.cleared)} 形成径流,速度很快,并把土壤(红色)带入溪流:洪水、浑浊的水、流失的表土。森林的防洪和净水功能属于调节服务。</p>
      <p><b>服务具有经济价值。</b>纽约市的饮用水来自卡茨基尔山。1990 年代,该市没有建造估计需 ${CK.plant[0]}–${CK.plant[1]} 十亿美元的过滤厂,而是花了约 ${CK.protect} 十亿美元保护流域,让森林和土壤来净化水。</p>
      <p>皆伐、排干湿地和过度捕捞等人类活动会破坏生态系统服务,造成生态和经济两方面的后果。</p>`,
    cam: { target: [ST.services + 0.4, 1.4, 0], az: 24, el: 22, dist: 36 }, lit: 'infil', look: {}, scene: 'services',
    fig: "落在两面山坡上的雨",
  },
  {
    kicker: '2.3', title: "岛屿生物地理学", sub: "面积、距离,以及岛屿所拥有的物种",
    body: `
      <p class="lede"><b>岛屿生物地理学</b>研究生物在岛屿上的生态关系和分布,以及它们的群落是如何构成的。岛上的每个物种都是在某个时候从别处来的,或是从来到这里的物种进化而来的。</p>
      <p><b>平衡模型。</b>物种从大陆物种库迁到岛上,这里的物种库有 ${I.P} 个物种。岛上已有的物种越少,迁来者中新物种的比例就越大,所以<b>迁入率</b>随物种积累而下降。岛上物种越多,可能灭绝的就越多,所以<b>灭绝率</b>上升。两条线相交之处,迁入与灭绝平衡,物种数保持稳定,尽管存在哪些物种在不断变化。</p>
      <ul>
        <li><b>距离:</b>近岛接收到的迁入者更多。这里迁入起初是近岛每世纪 ${I.a.near} 个新物种,远岛 ${I.a.far} 个。</li>
        <li><b>面积:</b>大岛有更多的栖息地和更大的种群,种群灭绝的可能性更小。这里每个物种的灭绝率在大岛上是每世纪 ${I.b.large},在小岛上是 ${I.b.small}。</li>
      </ul>
      <p>近而大的岛稳定在 ${NEAR.S} 个物种;远而小的岛稳定在 ${FAR.S} 个。其他组合则各为 ${M.eqS(I.a.near, I.b.small)} 个。</p>
      <p><b>物种与面积。</b>在大多数情况下,岛越大,物种越多。面积增加十倍,通常物种约增加到 ${Math.round(M.areaFactor(10))} 倍。</p>
      <p><b>岛上的进化。</b>由于竞争者少,食物和领地有限,岛上物种常常进化成<b>特化种</b>,一个定居者可以辐射分化成许多物种(<b>适应辐射</b>),加拉帕戈斯群岛的达尔文雀就是如此。当<b>入侵物种</b>(通常是泛化种)被引入并在竞争中胜出时,这些特化种就很脆弱。</p>
      <p>该模型也适用于<b>栖息地岛屿</b>:被农田包围的森林碎片、湖泊、山顶、国家公园。</p>`,
    cam: { target: [ST.island + 0.4, 1.8, -0.6], az: 0, el: 22, dist: 36 }, lit: 'immig', look: {}, scene: 'island',
    fig: "平衡模型",
  },
  {
    kicker: '2.4', title: "生态耐受性", sub: "一个物种能承受的环境条件范围",
    body: `
      <p class="lede"><b>生态耐受性</b>是生物在受伤或死亡之前能够承受的条件范围,如温度、盐度、流速和阳光。</p>
      <p>耐受性既适用于个体,也适用于物种。在<b>最适范围</b>内,生物生长和繁殖得最好,种群最大。在两侧的<b>生理胁迫区</b>,它们能存活,但生长和繁殖较少,数量也较少。超出极限,进入<b>不耐受区</b>,它们就会死亡。</p>
      <p><b>这幅图。</b>一种假想的溪流鱼类。它的最适范围是 ${T.s1}–${T.s2} °C;在 ${T.lo} 到 ${T.s1} °C 以及 ${T.s2} 到 ${T.hi} °C 受到胁迫,低于 ${T.lo} °C 或高于 ${T.hi} °C 则无法存活。图下方溪流中的鱼聚集在水最适合它们的地方。</p>
      <p>处于最适范围之外的生物可能通过迁移、改变行为,或在数代之中通过适应来应对。一个物种的耐受极限在很大程度上解释了它生活在哪里:例如,珊瑚只生活在足够温暖、清澈和咸的水中,当水温持续比平常高出仅约 1 °C 时,它们就会<b>白化</b>,排出为它们提供养分的藻类。</p>
      <p>相对于生物需求而言供应最短缺的因素往往决定了极限(<b>限制因子</b>):许多湖泊中的磷,沙漠中的水。</p>`,
    cam: { target: [ST.tol, 0.4, 0], az: 0, el: 12, dist: 31 }, lit: 'probe', look: {}, scene: 'tol',
    fig: "一条耐受曲线",
  },
  {
    kicker: '2.5', title: "对生态系统的自然干扰", sub: "周期性的、偶发的和随机的,从几天到几个地质时代",
    body: `
      <p class="lede">自然干扰对生态系统的改变可以与许多人为干扰一样大,甚至更大。1980 年圣海伦斯火山喷发在几分钟内夷平了约 600 km² 的森林。</p>
      <p>地球系统过程在许多时间尺度上运行,它们可以是:</p>
      <ul>
        <li><b>周期性的</b>,按固定间隔重复出现:潮汐、季节、冰期的循环;</li>
        <li><b>偶发的</b>,不规则地重复出现:干旱、每隔几年一次的厄尔尼诺、洪水;</li>
        <li><b>随机的</b>,没有规律:火山喷发、地震、陨石撞击。</li>
      </ul>
      <p><b>地质时间尺度上的气候。</b>地球的气候因许多原因而变化:轨道的变化、火山活动、大陆的移动。在过去的几十万年里,冰期大约每隔 ${k(SEA.cycle)} 年来去一次。</p>
      <p><b>这幅图。</b>随着冰盖在陆地上增长,它们所含的水来自海洋,海平面下降。在约 ${k(SEA.lgm)} 年前最近一次冰期的高峰期,海平面比今天低约 ${-SEA.low} m。亚洲与阿拉斯加之间的白令海峡底部只在水下约 ${-SEA.sill} m,所以它成了陆地,一座约 1,000 km 宽的陆桥。动物和人类由此进入北美洲;冰融化后,海面上升,又把它淹没。</p>
      <p>重大的环境剧变会改变大片区域的栖息地,野生动物通过迁徙来应对,既有短期的(季节性迁徙),也有长期的(随气候变化而改变分布范围)。</p>`,
    cam: { target: [ST.sea - 2.2, -0.8, 0], az: 0, el: 20, dist: 42 }, lit: 'animals', look: {}, scene: 'sea',
    fig: "白令陆桥",
  },
  {
    kicker: '2.6', title: "适应", sub: "种群如何应对变化的环境",
    body: `
      <p class="lede">自然选择作用于可遗传的性状,使种群通过遗传层面的逐步变化,在数代中适应其环境。</p>
      <p>适应的不是个体,而是种群。个体各不相同,部分原因是它们携带不同的等位基因。那些性状适合当前环境的个体存活和繁殖得更多,并把这些等位基因传下去,因此下一代拥有更多这样的等位基因。</p>
      <p><b>这幅图。</b>假想的雀类,参照彼得·格兰特和罗斯玛丽·格兰特在加拉帕戈斯群岛达芙妮岛上的研究:1977 年的干旱使岛上多数是大而硬的种子,幸存者的喙更深。这里有 ${S.N} 只鸟,喙深平均为 ${F(S.mu0, 1)} mm。每一代中喙最浅的 ${pct(1 - M.SURVIVE)} 无法咬开种子而饿死(红色)。幸存者平均深 ${F(M.S_DIFF)} mm。因为该性状只有部分可遗传,它们的后代(蓝色)平均比亲代深 ${F(M.RESP)} mm:</p>
      <table class="data">
        <tr><th>世代</th>${[0, 1, 2, 3, 4].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>平均喙深 (mm)</th>${[0, 1, 2, 3, 4].map(g => `<td>${F(M.meanAt(g))}</td>`).join('')}</tr>
      </table>
      <p>环境变化,无论是突然的还是渐进的,都可能威胁物种的生存。个体必须改变行为、迁移,否则就会死亡。只有存在可遗传的变异,并且变化相对于其世代时间足够缓慢,种群才能适应。这就是为什么世代短、种群庞大的细菌和昆虫能很快进化出对抗生素和杀虫剂的抗性,而体型大、繁殖慢的物种往往跟不上快速的变化。</p>`,
    cam: { target: [ST.select + 0.6, -0.4, 0], az: 0, el: 6, dist: 29 }, lit: 'starve', look: {}, scene: 'select',
    fig: "对喙深的选择",
  },
  {
    kicker: '2.7', title: "生态演替", sub: "原生演替,从裸岩开始",
    body: `
      <p class="lede"><b>生态演替</b>是构成群落的物种随时间发生的变化。主要有两种类型:原生演替和次生演替。</p>
      <p><b>原生演替</b>发生在没有土壤、也没有先前群落的地方:冰川退去后留下的裸岩、冷却的熔岩流、新形成的火山岛。它需要数百年甚至更久。</p>
      <p><b>这幅图。</b><b>先锋物种</b>,即地衣和苔藓(红色),最先在裸岩上定居。它们能耐受严酷、干燥、养分贫乏的条件,并开始造土:地衣产生的酸使岩石风化,它们死后的残体增加有机质。随着土壤加深,禾草和草本植物迁入,然后是灌木,然后是喜光树木,最后是耐荫树木,其幼苗可以在上层树木的树荫下生长。每个阶段都以一种方式改变条件,使下一个阶段得以接替。</p>
      <p>在演替过程中,随着植物长大,<b>总生物量</b>上升。<b>物种丰富度</b>(蓝色)往往在中间阶段达到峰值,那时几个阶段的物种相互重叠。<b>净初级生产力</b>在年轻、快速生长的群落中较高,在成熟群落中较低,因为在成熟群落中,呼吸作用消耗了光合作用所制造的大部分物质。</p>
      <p>早期演替物种的先锋成员常常迁入无主的栖息地,并随着时间推移适应其特殊条件,这可能导致新物种的形成,就像在新形成的岛屿上那样。</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 0, el: 16, dist: 38 }, lit: 'pioneers', look: { sec: 0 }, scene: 'succ',
    fig: "原生演替",
  },
  {
    kicker: '2.7', title: "次生演替、关键种与指示物种", sub: "土壤仍在的地方的再生",
    body: `
      <p class="lede"><b>次生演替</b>发生在干扰移除了群落但保留了土壤的地方:火灾、洪水、飓风、伐木之后,或农田被废弃之后。</p>
      <p><b>这幅图。</b>一场火(红色树桩)杀死了植物,但土壤(米色)仍在,其中有种子、根和养分。没有地衣阶段:禾草和速生草本植物在一年之内返回,然后是灌木,然后是树木。次生演替比原生演替快得多,从几十年到约 ${M.SUCC.secondaryYears} 年即可成为成熟森林,而不是数百年或更久。</p>
      <p>干扰使演替重置,由处于不同阶段的斑块组成的景观比单一的成熟森林拥有更多栖息地和更多物种。</p>
      <p><b>关键种</b>是其活动在决定群落结构方面起重大作用、与其数量不成比例的物种。海獭吃海胆;在海獭被猎杀殆尽的地方,海胆把海带森林啃光,栖身于海带中的许多物种也随之消失。河狸也是一个例子,它们的水坝把溪流变成池塘和湿地。移除一个关键种可以彻底改变一个生态系统。</p>
      <p><b>指示物种</b>是这样的植物或动物,它们的出现、丰度、稀少或化学成分能说明其环境的某种质量状况。地衣对二氧化硫敏感,所以它们的缺失暗示空气被污染。蜉蝣和石蝇的幼虫需要清洁、氧气充足的水,所以在溪流中发现它们表明水质良好。</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 14, el: 16, dist: 38 }, lit: 'soil', look: { sec: 1 }, scene: 'succ',
    fig: "次生演替",
  },
];

const tal = (L, s) => M.tally(L.counts, M.counted(s.c));
const plotPlate = L => ({ text: `${L.name}:${M.richness(L.counts)} 个物种共 ${L.counts.filter(n => n).join(', ')} 株植物。${L.counts[0] === 17 ? "丰富但不均匀:一个物种占优势。" : M.richness(L.counts) === 2 ? "均匀,但只有两个物种。" : "丰富而均匀。"}`,
  facts: s => [['richness', `${M.richness(L.counts)}`], ["辛普森指数", F(M.simpson(L.counts))], ["目前已计数", `${M.counted(s.c)}/20`], ['tally', tal(L, s).slice(0, M.richness(L.counts)).join(' · ')]] });
const isl = (Ii, s) => [["现有物种", `${M.onIsland(Ii, s.c)}`], ['equilibrium', `${Ii.S}`], ['turnover', `每世纪 ${M.turnover(Ii)} 个物种`]];
const sec = () => [["原生演替,到森林", `~${k(M.SUCC.primaryYears)} 年或更久`], ["次生演替,到森林", `~${M.SUCC.secondaryYears} 年`]];
const sc = () => M.SUCC.now || 0, tNow = s => M.succT(s.c, sc());   // the scene's own setting: primary or secondary
export const PLATES = {
  sea: { text: "开阔水域:每个迁入者都必须越过的屏障,途径是飞越、游过、漂流或被携带。", facts: () => [] },
  mainland: { text: `大陆:迁入者的来源,本模型中有 ${I.P} 个物种。`, facts: () => [["物种库", `${I.P}`]] },
  immig: { text: "迁入:新物种到达。随着岛屿被填满,迁入率下降,因为已有更多的物种到达过;离大陆近的岛屿迁入率更高。", facts: () => [["近的空岛", `每世纪 ${I.a.near}`], ["远的空岛", `每世纪 ${I.a.far}`]] },
  extinct: { text: "灭绝:物种在岛上消失。灭绝率随现有物种数的增加而上升,在小岛上更高,因为那里的种群更小。", facts: () => [["每个物种,大岛", `每世纪 ${I.b.large}`], ["每个物种,小岛", `每世纪 ${I.b.small}`]] },
  equil: { text: "当迁入等于灭绝时,物种数保持稳定,而物种本身在不断更替。", facts: () => M.ISLANDS.map(Ii => [Ii.name.toLowerCase(), `${Ii.S} species`]) },
  nearIsl: { text: "近而大:迁入多、灭绝少,所以容纳许多物种。", facts: s => isl(NEAR, s) },
  farIsl: { text: "远而小:迁入少、灭绝频繁,所以只容纳少量物种。", facts: s => isl(FAR, s) },
  counter: { text: "一名学生依次记录每一株植物。数出每个个体,就同时得到了丰富度和均匀度。", facts: s => [["已计数的植物", `${M.counted(s.c)}/20`]] },
  tally: { text: "计数表:每个物种一列。各列等高表示群落均匀;有一列特别高则表示该群落由一个物种占优势。", facts: s => M.PLOTS.list.map(L => [L.name, tal(L, s).join(' · ')]) },
  plotA: plotPlate(A), plotB: plotPlate(B), plotC: plotPlate(C),
  trays: { text: "灾难之前(左)和恢复之后(右)的同一个种群。狭窄的颈部就是瓶颈。", facts: () => [] },
  pop: { text: `灾难之前的种群:${M.BOT_N} 个个体,一个基因的 ${M.ALLELES_BEFORE} 个等位基因,用形状表示。`, facts: () => M.BOT.counts.map((n, j) => [`allele ${'ABCDE'[j]}`, `${n}`]) },
  lost: { text: `一场灾难杀死了除 ${M.SURV.length} 之外的所有个体。哪些个体存活取决于偶然,而不是哪些等位基因最好。`, facts: s => [['alive', `${M.botAlive(s.c)}`]] },
  young: { text: `种群重新增长到 ${M.BOT_N},但每个新个体继承的都是幸存者的等位基因:${letters(lost)} 个等位基因永远消失了。`, facts: () => [["灾难前的等位基因", `${M.ALLELES_BEFORE}`], ["灾难后的等位基因", `${M.ALLELES_AFTER}`], ...kept.map(j => [`allele ${'ABCDE'[j]}`, pct(M.shareAfter(j))])] },
  forest: { text: "树叶减缓雨的冲击,凋落物覆盖土壤,根系在土中开辟通道,所以大部分水渗入土中。", facts: () => [['runoff', pct(M.RAIN.runoff.forest)]] },
  cleared: { text: "树木被砍伐后,雨水打在裸露的土壤上,封住其表面,并顺坡流下,带走土壤。", facts: () => [['runoff', pct(M.RAIN.runoff.cleared)]] },
  stream: { text: "溪流接收径流:清理之后,它涨水更快,水也变得浑浊。", facts: () => [] },
  infil: { text: "渗入土壤的水被过滤,并缓慢释放到溪流和水井中:这是防洪和净水,属于调节服务。", facts: () => [["渗入,森林", pct(1 - M.RAIN.runoff.forest)], ["渗入,已清理", pct(1 - M.RAIN.runoff.cleared)]] },
  runoff: { text: "裸露地面上的径流侵蚀表土(红色)并把它带入溪流。", facts: () => [["径流,森林", pct(M.RAIN.runoff.forest)], ["径流,已清理", pct(M.RAIN.runoff.cleared)]] },
  optimal: { text: "最适范围:鱼生长和繁殖得最好的条件。", facts: () => [['range', `${T.s1}–${T.s2} °C`]] },
  stress: { text: "生理胁迫区:鱼能存活,但生长和繁殖较少,所以数量更少。", facts: () => [["冷的一侧", `${T.lo}–${T.s1} °C`], ["暖的一侧", `${T.s2}–${T.hi} °C`]] },
  intol: { text: "不耐受区:超出耐受极限,鱼就会死亡。", facts: () => [['below', `${T.lo} °C`], ['above', `${T.hi} °C`]] },
  tcurve: { text: "相对丰度随温度的变化:在最适范围内是一个平台,穿过胁迫区下降,在极限处降到零。", facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ["相对丰度", pct(M.perf(t))]]; } },
  probe: { text: "正在读取的温度,从冷扫到暖再扫回来。", facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ['zone', M.zone(t)]]; } },
  fish: { text: `同一物种的 ${T.fish} 条鱼。大多数位于最适范围内;胁迫区内较少;极限之外没有。`, facts: () => [["在最适范围内", `${M.FISH_T.filter(t => t >= T.s1 && t <= T.s2).length}`], ["在胁迫区内", `${M.FISH_T.filter(t => t < T.s1 || t > T.s2).length}`]] },
  land: { text: `亚洲和阿拉斯加的剖面图。白令海峡的海底只比今天的海平面低约 ${-SEA.sill} m。`, facts: () => [["海峡底部", `−${-SEA.sill} m`]] },
  ocean: { text: "海洋:从海洋蒸发并以雪的形式降落在陆地上的水被储存在冰盖中,所以海平面下降。", facts: s => [["海平面", `${F(M.seaLevel(s.c), 0)} m`]] },
  ice: { text: "陆地上的冰盖在冰期中增长,并在随后温暖的间冰期中融化。", facts: s => [["冰期冰的占比", pct(M.iceShare(s.c))]] },
  animals: { text: "动物在陆桥干出时穿越:一种由自然变化促成的长期迁徙。", facts: s => [["海平面", `${F(M.seaLevel(s.c), 0)} m`], ['bridge', M.bridgeOpen(s.c) ? 'dry' : 'flooded']] },
  gen: { text: `这一代的喙深,${S.N} 只鸟,按 ${S.bin} mm 分组。`, facts: s => [['generation', `${M.selStage(s.c).g}`], ['mean', `${F(M.meanAt(M.selStage(s.c).g))} mm`]] },
  starve: { text: "选择:干旱中只剩下硬种子,喙最浅的鸟无法啄开它们。", facts: () => [['survive', pct(M.SURVIVE)], ["幸存者的平均值,高于整体", `${F(M.S_DIFF)} mm`]] },
  kids: { text: "幸存者的后代。喙深在一定程度上可遗传,所以它们只向幸存者的平均值移动了一部分。", facts: () => [['heritability', `${S.h2}`], ["每代的变化量", `${F(M.RESP)} mm`]] },
  beak: { text: "一只雀的喙,深度与这一代的平均值相同。", facts: s => [['generation', `${M.selStage(s.c).g}`]] },
  rock: { text: "裸岩:没有土壤,没有种子。原生演替开始的地方。", facts: () => [] },
  soil: { text: "土壤由风化的岩石和每个阶段的遗体积累而成。火灾或洪水之后,土壤仍然存在,所以次生演替从有土壤开始。", facts: s => [["现在的深度", `成熟时的 ${pct(M.soilDepth(tNow(s), sc()) / M.SUCC.soil)}`]] },
  ...Object.fromEntries(M.GROUPS.map(G => [G.key, { text: {
    pioneers: "先锋物种:定居在裸岩上的地衣和苔藓,使岩石风化,并开始形成土壤。",
    grasses: "禾草和草本植物:生长快、喜阳的植物,需要一些土壤。",
    shrubs: "灌木:木本植物,遮蔽并压制禾草。",
    pines: "松树等喜阳的树:在充足阳光下生长迅速,但它们自己的幼苗无法在自己的树荫下生长。",
    hardwoods: "橡树、枫树和山毛榉等耐荫的树:它们的幼苗在林冠下生长,所以作为成熟森林持续存在。",
  }[G.key], facts: s => [['abundance', pct(M.groupOn(G, tNow(s), sc()))]] }])),
  burn: { text: "火灾:杀死植物,但留下土壤、种子和根,所以群落通过次生演替重新生长。", facts: () => sec() },
  curves: { text: "总生物量(黑色)随演替上升。物种丰富度(蓝色)在几个阶段重叠处达到峰值。", facts: s => [['stage', M.stageName(tNow(s), sc())], ['biomass', pct(M.biomass(tNow(s), sc()))]] },
};
