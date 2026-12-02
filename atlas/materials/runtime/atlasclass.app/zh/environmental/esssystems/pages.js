// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const L = M.LAKE, D = M.DRY, P = M.TIP, De = M.DEER, Fo = M.FOREST, La = M.LAND, W = M.WORLD, Lo = M.LOOP;
const ser = g => M.loopSeries(g).map(v => `${v < 0 ? '−' : ''}${+Math.abs(v).toFixed(2)}`).join(', ');

export const PAGES = [
  {
    kicker: "第 10 章", title: "系统与可持续性", sub: "视角、系统和一个星球的极限",
    body: `
      <p class="lede">环境科学研究人与自然如何相互作用。本章提出整个课程所依据的三个思想：视角、系统和可持续性。</p>
      <p><b>视角</b>(1.1):人们对同一片森林、同一条河或同一项政策的判断各不相同，因为他们持有不同的环境价值体系。</p>
      <p><b>系统</b>(1.2):一个湖、一个农场或整个地球，都可以当作由流连接起来的储存库来研究，由反馈使其保持稳定或被推离，有时还会被推入一个新的状态。</p>
      <p><b>可持续性</b>(1.3):使用自然资本的速度不超过它更新的速度，兼顾环境、社会和经济的需要，并用足迹、行星边界和图中的甜甜圈来度量：它是人的需求与地球所能承受的极限之间的一个环。</p>
      <p>本章是为 IB 环境系统与社会课程(主题 1,基础部分)而写。</p>`,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 6, dist: 34 }, lit: 'overshoot', look: {}, scene: 'doughnut',
    fig: "甜甜圈模型",
  },
  {
    kicker: "1.1 · IB ESS", title: "视角", sub: "环境价值体系",
    body: `
      <p class="lede"><b>视角</b>是一个人看待一个议题的方式。它的底下是<b>世界观</b>,而在环境问题上是<b>环境价值体系</b>(EVS):即塑造一个人或一个社会如何对待环境的一整套信念和价值观。</p>
      <p>EVS 本身就像一个系统。它的<b>输入</b>是教育、文化、宗教、媒体、家庭、经济和政治环境，以及个人经历；它的<b>输出</b>是决定、行动和观点。EVS 在一生中可以改变，整个社会也会转变(就像 1960 年代和 1970 年代漏油事故、烟雾和农药恐慌之后许多社会所经历的那样)。</p>
      <p>图中的<b>光谱</b>从<b>生态中心</b>到<b>技术中心</b>:</p>
      <ul>
        <li><b>生态中心:</b>自然第一；它本身就有价值。${M.EVS[0].name} 认为 ${M.EVS[0].view}。${M.EVS[1].name} 主张 ${M.EVS[1].view}。</li>
        <li><b>人类中心:</b>以人为中心，但需要自然:${M.EVS[2].name.toLowerCase()} 相信 ${M.EVS[2].view}。</li>
        <li><b>技术中心:</b>技术和增长将解决问题。${M.EVS[3].name} 认为 ${M.EVS[3].view}。</li>
      </ul>
      <p>很少有人在每个议题上都处于同一个点。同一个人可以对一片本地的树林持生态中心的态度，而对能源持技术中心的态度。原住民的价值体系，以及宗教中的管家式守护观念，常常把精神的、社会的和生态的价值合在一种看法中。</p>`,
    cam: { target: [ST.evs, 1.6, 0], az: 0, el: 10, dist: 52 }, lit: 'pointer', look: {}, scene: 'evs',
    fig: "环境价值体系的光谱",
  },
  {
    kicker: "1.2 · IB ESS", title: "系统", sub: "开放、封闭与孤立",
    body: `
      <p class="lede"><b>系统</b>是一组相互作用的部分，共同构成一个整体：由流连接起来的物质和能量的储存库。<b>系统思维</b>着眼于各部分如何共同运作，而不是单看每个部分。</p>
      <p>每个系统都有一个<b>边界</b>,由研究它的人选定。穿过边界的是什么，决定了它的类型:</p>
      <ul>
        <li><b>${M.KINDS[0].name}:</b>能量和物质都能穿过。几乎每个生态系统都是开放的:${M.KINDS[0].eg}。阳光进来；水、养分和动物来来去去。</li>
        <li><b>${M.KINDS[1].name}:</b>能量能穿过，物质不能，所以物质必须在内部循环。${M.KINDS[1].eg[0].toUpperCase() + M.KINDS[1].eg.slice(1)}:阳光进来，热量出去，但几乎没有物质的得失(少数陨石，一点逸向太空的气体)。</li>
        <li><b>${M.KINDS[2].name}:</b>两者都不能穿过。${M.KINDS[2].eg[0].toUpperCase() + M.KINDS[2].eg.slice(1)}。</li>
      </ul>
      <p>系统包含在系统里：池塘在森林里，森林在生物群系里，生物群系在生物圈里。选择的<b>尺度</b>(一片叶子、一块田、整个星球)取决于所问的问题。</p>
      <p>图中，能量是红色，物质是蓝色。在封闭的盒子里，物质一圈一圈地循环；在孤立的盒子里，能量也是如此。</p>`,
    cam: { target: [ST.kinds, 2.2, 0], az: 0, el: 12, dist: 52 }, lit: 'closed', look: {}, scene: 'kinds',
    fig: "开放系统、封闭系统与孤立系统",
  },
  {
    kicker: "1.2 · IB ESS", title: "储存与流动", sub: "转移与转化",
    body: `
      <p class="lede">系统图把<b>储存库</b>(存量)画成方框，把<b>流</b>画成箭头，标注为输入和输出，数据允许时，箭头的宽度与它的大小成比例。</p>
      <p>流有两种:</p>
      <ul>
        <li><b>转移</b>把物质或能量移到新的地方而不改变它：河流携带水，食草动物吃植物(物质沿食物链向上移动)。</li>
        <li><b>转化</b>改变它的状态或形式：蒸发(液体变成气体)、光合作用(光能变成化学能)、分解。</li>
      </ul>
      <p><b>图中</b>(一个假想的湖，千 m³ 每天)。输入：河水 ${L.river},降雨平均 ${L.rain}。输出：出水溪流 ${L.outflow},蒸发 ${L.evap}。输入 ${L.inputs} = 输出 ${L.outputs},所以一年里储存量保持稳定，约 ${k(L.V)}:这是<b>稳态平衡</b>。降雨一年里起起落落，存量在平均值两侧各摆动 ${k(L.swing)},然后又回来。</p>
      <div class="eq">${tex(String.raw`\text{change in storage} = \text{inputs} - \text{outputs}`)}</div>
      <p><b>一个干燥的月份。</b>如果降雨降到 ${D.rain},持续 ${D.days} 天，净流量是 ${L.river} + ${D.rain} − ${L.outputs} = ${f(D.net, 0)} 每天，湖损失 ${k(-D.change)} 千 m³。</p>
      <p><b>停留时间</b>是物质平均在储存库中停留多久：这个湖的水为 ${k(L.V)} ÷ ${L.outputs} = ${f(L.residence, 0)} 天。</p>`,
    cam: { target: [ST.flows, 3.4, 0], az: 10, el: 10, dist: 34 }, lit: 'evap', look: {}, scene: 'flows',
    fig: "一个湖的水量收支",
  },
  {
    kicker: "1.2 · IB ESS", title: "反馈", sub: "负反馈与正反馈",
    body: `
      <p class="lede"><b>反馈</b>是指系统中的一个变化引发了一些效应，它们又绕回来作用于这个变化本身。</p>
      <p><b>负反馈</b>抵消变化，使系统回到原来的位置：它起<b>稳定</b>作用。捕食者与猎物：野兔多了，养活更多的山猫，山猫吃掉更多的野兔，于是野兔数量回落。出汗和发抖所维持的体温是另一个例子。</p>
      <p><b>正反馈</b>放大变化，把系统推得更远：它起<b>去稳定</b>作用。变暖使海冰融化；黑暗的开阔水面比冰吸收更多的阳光；这使水进一步变暖，融化更多的冰。冻土融化释放甲烷是另一个例子。</p>
      <p><b>用数字看图。</b>一个 ${Lo.d0} 的变化绕一个环路走 ${Lo.n} 次。当每一次返回的是变化的 ${Lo.neg} 倍(负反馈)时，它缩小:${ser(Lo.neg)}。当每一次返回的是变化的 ${Lo.pos} 倍(正反馈)时，它增大:${ser(Lo.pos)}。</p>
      <p>碗里的球滚回碗底：稳定。山顶上的球，一经推动，就越滚越快地离开：不稳定。真实的系统通常同时含有两种环路，它们的平衡决定会发生什么。</p>`,
    cam: { target: [ST.feedback, 2.0, 0], az: 0, el: 10, dist: 38 }, lit: 'hill', look: {}, scene: 'feedback',
    fig: "负反馈与正反馈",
  },
  {
    kicker: "1.2 · IB ESS", title: "平衡与临界点", sub: "稳定状态，以及它们之间的翻转",
    body: `
      <p class="lede"><b>平衡</b>是系统保持现状的倾向。自然系统处于<b>稳态平衡</b>:输入和输出不断流动，系统围绕一个平均值摆动。没有任何东西在流动的<b>静态平衡</b>(桌上的一块石头)在自然中很少见。</p>
      <p>如果负反馈使系统在受到扰动之后恢复，平衡就是<b>稳定</b>的；如果不能，就是<b>不稳定</b>的。有些系统有不止一个稳定状态。</p>
      <p><b>临界点</b>是一个阈值，在那里再有一点小小的变化，就会使系统翻转到一个新的状态，常常由正反馈驱动，而且常常难以逆转。</p>
      <p><b>图中</b>(一个模型，任意单位)。一个浅湖可以是清澈的，有生根的植物固住泥；也可以是浑浊的，藻类很浓。景观 <i>V</i>(<i>x</i>) = <i>x</i><sup>4</sup>/4 − <i>x</i><sup>2</sup>/2 − <i>px</i> 为每个状态各有一个谷，而养分负荷 <i>p</i> 使它倾斜。随着磷的上升，清澈的谷变浅，在负荷为 ${r0(P.up)} 时消失：湖翻转为浑浊。把负荷降回到原来的水平，并不能使它恢复。只有降到 ${r0(P.down)} 以下，浑浊的谷才消失，湖才翻转回清澈。这种滞后就是<b>滞回</b>。</p>
      <p>地球系统中的临界点包括亚马孙雨林变成稀树草原、珊瑚礁死亡退化，以及格陵兰冰盖融化到无法恢复。</p>`,
    cam: { target: [ST.tip, 2.2, 0], az: 0, el: 8, dist: 34 }, lit: 'ball', look: {}, scene: 'tip',
    fig: "一个有两种稳定状态的湖",
  },
  {
    kicker: "1.2 · IB ESS", title: "模型", sub: "系统的简化版本",
    body: `
      <p class="lede"><b>模型</b>是系统的简化版本，用来理解系统并预测它将如何变化。模型可以是实物的(一水箱的水)、图示的(方框和箭头)、数学的(方程),或计算机模拟(气候模型)。</p>
      <p><b>图中</b>(假想)。鹿来到一座没有捕食者的岛上。<b>逻辑斯蒂模型</b>说，数量少时它们每年增长 ${De.r},接近承载力 ${De.K} 时增长放缓:</p>
      <div class="eq">${tex(String.raw`N(t) = \frac{${De.K}}{1 + ${(De.K - De.N0) / De.N0}\,e^{-${De.r}t}}`)}</div>
      <p>从 ${De.N0} 开始，它预测 6 年后有 ${r0(De.t6)} 只鹿，并在第 ${f(De.half, 1)} 年达到承载力的一半。每年的计数(蓝色)围绕曲线散布：一个严酷的冬天，一次漏数。</p>
      <p><b>优点:</b>模型使复杂的系统更容易理解，让我们能在不伤害真实系统的情况下检验“如果……会怎样”,还能预测未来。<b>局限:</b>它们会遗漏东西，依赖假设，好坏取决于数据；不同的模型可以给出不同的答案，而且没有一个就是系统本身。模型的评判标准是它与观测吻合得如何，不吻合时就加以改进。</p>`,
    cam: { target: [ST.models - 1.4, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'deermodel', look: {}, scene: 'models',
    fig: "一个模型及其数据",
  },
  {
    kicker: "1.3 · IB ESS", title: "可持续性", sub: "自然资本与自然收入",
    body: `
      <p class="lede"><b>可持续性</b>是以让资源能够更新的方式使用资源，使系统继续生产它们。<b>可持续发展</b>是在满足当代人需要的同时，不损害后代人满足自己需要的能力(布伦特兰报告,1987)。</p>
      <p><b>自然资本</b>是能够生产商品和服务的自然资源存量：一片森林、一个鱼群、肥沃的土壤、一个含水层。<b>自然收益</b>是它产出的收益：一年新长的木材、新生的鱼、补给的水。可持续地生活，就是靠收益生活，绝不动用资本。</p>
      <p><b>图中</b>(假想)。一片森林有 ${k(Fo.S0)} m³ 木材，每年增长 ${Fo.g * 100}%:自然收益为 ${k(Fo.income)} m³。每年采伐 ${Fo.low} m³,恰好取走收益，存量保持在 ${k(Fo.S0)}。每年采伐 ${Fo.high} m³ 就会吃掉资本；增长随存量缩小而下降,${Fo.years} 年后只剩下 ${k(Fo.end)} m³,即红色的树桩。</p>
      <div class="eq">${tex(String.raw`S_{n+1} = 1.03\,S_n - h`)}</div>
      <p>自然资本还提供不被采收的<b>生态系统服务</b>:防洪、授粉、清洁的水、气候调节。有些资本更新得快(作物),有些慢(土壤),有些在人类的时间尺度上根本不更新(化石燃料、矿物)。</p>`,
    cam: { target: [ST.capital, 0.8, 0], az: 0, el: 30, dist: 36 }, lit: 'over', look: {}, scene: 'capital',
    fig: "自然资本与自然收入",
  },
  {
    kicker: "1.3 · IB ESS", title: "三大支柱与可持续发展目标", sub: "环境、社会与经济",
    body: `
      <p class="lede">可持续性有三根<b>支柱</b>,三根都必须立得住:</p>
      <ul>
        ${M.PILLARS.map(([n, d]) => `<li><b>${n[0].toUpperCase() + n.slice(1)}:</b> ${d}.</li>`).join('')}
      </ul>
      <p>一个赚钱却毁掉湿地的项目，或者通过驱逐居住在森林里的人来保护森林的项目，是不可持续的。图中，随着环境支柱变弱，整个屋顶倾斜了。</p>
      <p>联合国的<b>可持续发展目标</b>(SDG)是 ${M.SDGS.length} 个目标，含 169 项具体目标，由每个会员国在 2015 年商定，面向 2030 年。它们把这些支柱联系起来：消除贫困和饥饿(目标 1 和 2)、健康和教育、清洁饮水(6)、清洁能源(7)、可持续城市(11)、负责任的消费(12)、气候行动(13)、水下生物(14)和陆地生物(15)。</p>
      <p>这些目标有助于设定共同的指标并衡量进展。批评者指出，有些目标相互冲突(增长，目标 8,对气候行动，目标 13),它们没有约束力，而且到 2025 年，大多数具体目标的进展都远远落后于计划。</p>`,
    cam: { target: [ST.pillars, 1.6, 0], az: 0, el: 10, dist: 30 }, lit: 'penv', look: {}, scene: 'pillars',
    fig: "三大支柱与十七个目标",
  },
  {
    kicker: "1.3 · IB ESS", title: "足迹与生物承载力", sub: "我们的使用量与再生量的对比",
    body: `
      <p class="lede"><b>生态足迹</b>是为供应一个人口所使用的资源并吸收其废物，所需要的具有生物生产力的土地和水域的面积，以<b>全球公顷</b>(gha)计：即具有世界平均生产力的公顷数。<b>生物承载力</b>是实际可用于供应这些的面积。</p>
      <p>如果足迹大于生物承载力，这个人口就出现<b>生态赤字</b>:它进口资源，或耗用自己的自然资本，或把二氧化碳排入大气。</p>
      <p><b>图中</b>(一个假想的 ${La.pop} 百万人口的国家)。人均足迹为 ${La.parts.map(([n, v]) => `${n} ${f(v, 1)}`).join(', ')}:共 ${f(La.per, 1)} gha。人均生物承载力为 ${f(La.bio, 1)} gha。</p>
      <div class="eq">${tex(String.raw`\text{deficit} = ${f(La.per, 1)} - ${f(La.bio, 1)} = ${f(La.deficit, 1)}\ \text{gha a person}`)}</div>
      <p>对整个国家来说,${f(La.deficit, 1)} × ${La.pop} 百万 = ${k(La.total)} 百万 gha。世界人均生物承载力约为 ${W.bio} gha,所以如果每个人都这样生活，我们就需要 ${f(La.per, 1)} ÷ ${W.bio} = ${f(La.earths, 2)} 个地球。全人类平均每人使用约 ${W.per} gha:${f(W.earths, 1)} 个地球(全球足迹网络)。</p>
      <p>碳足迹，即吸收我们排放的 CO<sub>2</sub> 所需要的森林，是大多数富裕国家足迹中最大的一部分。足迹容易理解，但它遗漏了一些影响(有毒污染、用水),而且依赖许多估计。</p>`,
    cam: { target: [ST.footprint, 2.4, 0], az: 0, el: 8, dist: 34 }, lit: 'foot', look: {}, scene: 'footprint',
    fig: "生态足迹与生物承载力",
  },
  {
    kicker: "1.3 · IB ESS", title: "地球边界", sub: "人类的安全运行空间",
    body: `
      <p class="lede"><b>行星边界</b>模型(罗克斯特伦等人,2009,由理查森等人在 2023 年更新)列出了九个地球系统过程，并为每个过程确定一个极限，超过它，发生大规模、突然或不可逆转的变化的风险就会急剧上升。</p>
      <p>边界之内是一个<b>安全运行空间</b>:全新世期间的地球，在稳定的 10,000 年中，农业和城市得以发展。</p>
      <p>这九个是:${M.BOUNDS.map(([n]) => n.toLowerCase()).join('; ')}。</p>
      <p>2023 年的评估发现九个中有 ${M.CROSSED} 个已被越过(图中红色):气候变化、生物圈完整性、土地系统变化、淡水变化、氮和磷的生物地球化学流，以及新型物质(合成化学品和塑料)。海洋酸化接近它的边界,2025 年的更新判定它也已被越过。由于《蒙特利尔议定书》,臭氧层正在其边界之内恢复。</p>
      <p><b>优点:</b>它设定了基于科学的全球极限，并表明各过程如何相互作用。<b>局限:</b>有些边界难以测量，它们是全球平均值，掩盖了区域性的危害，而且对安全空间如何公平分享只字不提，下一页会补上这一点。</p>`,
    cam: { target: [ST.bounds, 4.2, 0], az: 0, el: 4, dist: 40 }, lit: 'bounds', look: {}, scene: 'bounds',
    fig: "九个地球边界",
  },
  {
    kicker: "1.3 · IB ESS", title: "甜甜圈经济学", sub: "一个安全且公正的空间",
    body: `
      <p class="lede"><b>甜甜圈经济学</b>(凯特·拉沃思,2017)把经济的目标画成一个环。内边是<b>社会基础</b>:${M.SOCIAL.length} 项没有人应该缺少的必需品。外边是<b>生态上限</b>:${M.ECOLOGICAL.length} 个行星边界。</p>
      <p>两者之间是<b>人类安全而公正的空间</b>。落到基础之内是<b>短缺</b>(图中蓝色):人们没有足够的食物、水、能源、教育或政治话语权。越过上限是<b>超越</b>(红色):气候变化、生物多样性丧失、氮和磷的负荷。</p>
      <p>今天人类同时处在两者之中：数十亿人基本需求不足，而且有好几项极限已经被越过。这个模型要求建立一个<b>再生的</b>(与自然循环合作，就像循环经济那样)和<b>分配的</b>(公平地分享价值)的经济，而不是一个需要无休止增长的经济。</p>
      <p>包括 2020 年的阿姆斯特丹在内的一些城市，已经用甜甜圈来制定地方政策。批评者说，它描述了一个目标，却没有完整的计划去实现它，而且有些维度难以测量。</p>`,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 4, dist: 30 }, lit: 'short', look: {}, scene: 'doughnut',
    fig: "安全且公正的空间",
  },
];

const EV = Object.fromEntries(M.EVS.map(e => [e.key, { text: `${e.name}: ${e.view}.`, facts: () => [["在谱系上", M.bandAt(e.pos)]] }]));
const KD = Object.fromEntries(M.KINDS.map(x => [x.key, { text: `${x.name}:${x.energy ? 'energy' : "没有能量"} 和 ${x.matter ? 'matter' : "没有物质"} 越过了边界。`, facts: () => [['examples', x.eg]] }]));
export const PLATES = {
  // 1.1
  spectrum: { text: "环境价值体系分布在一条光谱上，从生态中心到技术中心。", facts: () => M.BANDS.map(([n, a, b]) => [n, `走了 ${r0(a * 100)}–${r0(b * 100)}% 的路程`]) },
  ...EV,
  pointer: { text: "一个人的环境价值体系，由文化、宗教、教育、媒体和经历塑造。它在一生中可以移动。", facts: s => { const p = M.evsAt(M.U(s, 'evs')); return [['position', `向技术中心走了 ${r0(p * 100)}%`], ['closest', M.nearestEvs(p).name]]; } },
  // 1.2
  ...KD,
  lake: { text: "湖：水的一个储存库。", facts: s => [["现在储存", `${k(M.storeAt(M.U(s, 'flows')))} 千 m³`], ["滞留时间", `${f(L.residence, 0)} days`]] },
  river: { text: "河流：一种转移。水流入湖中而不改变状态。", facts: () => [['flow', `${L.river} 千 m³ 每天`]] },
  outflow: { text: "出水溪流：向外的一个转移。", facts: () => [['flow', `${L.outflow} 千 m³ 每天`]] },
  rain: { text: "降雨：随季节起落的输入。", facts: s => [['now', `${f(M.rainAt(M.U(s, 'flows')), 1)} 千 m³ 每天`], ['mean', `${L.rain}`]] },
  evap: { text: "蒸发：一种转化。液态水变成水蒸气，并带走能量。", facts: () => [['flow', `${L.evap} 千 m³ 每天`]] },
  bowl: { text: "负反馈：绕环路走的每一圈都使变化反向并缩小。", facts: s => [["环路增益", `${Lo.neg}`], ["当前变化", `${+(Lo.d0 * Lo.neg ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  hill: { text: "正反馈：绕环路走的每一圈都使变化增大。", facts: s => [["环路增益", `${Lo.pos}`], ["当前变化", `${+(Lo.d0 * Lo.pos ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  landscape: { text: "稳定性景观。每个谷是一个稳定状态；养分负荷使地面倾斜。", facts: s => [['load', r0(M.loadOf(M.pAt(M.U(s, 'tip'))))]] },
  ball: { text: "湖的状态：它停在它所在的那个谷的谷底。", facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  pond: { text: "湖：清澈，有生根的植物；或浑浊，有藻类。", facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  load: { text: "养分负荷，以及两个临界点。", facts: () => [["翻转为浑浊", `above ${r0(P.up)}`], ["翻转回清澈", `below ${r0(P.down)}`]] },
  deermodel: { text: "逻辑斯蒂模型：数量少时快速增长，接近承载力时放缓。", facts: s => { const t = M.yearAt(M.U(s, 'models')); return [['year', f(t, 1)], ['model', `${r0(M.logistic(t))} deer`]]; } },
  counts: { text: "每年的计数。它们围绕模型散布，真实的数据就是这样。", facts: () => [['counts', `${M.COUNTS.length}`]] },
  boxmodel: { text: "同一个系统画成图：一个储存库，一个输入，一个输出。", facts: () => [['storage', 'deer'], ['input', 'births'], ['output', 'deaths']] },
  // 1.3
  kept: { text: "采伐量等于自然收益：资本没有被动用。", facts: () => [['harvest', `每年 ${Fo.low} m³`], ['income', `每年 ${k(Fo.income)} m³`]] },
  over: { text: "采伐量高于收益：资本本身被花掉了。", facts: s => [['harvest', `每年 ${Fo.high} m³`], ['stock', `${k(M.stockAt(Fo.high, M.forestYear(M.U(s, 'capital'))))} m³`]] },
  penv: { text: `环境支柱:${M.PILLARS[0][1]}。`, facts: s => [['strength', `${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%`]] },
  psoc: { text: `社会支柱:${M.PILLARS[1][1]}。`, facts: () => [] },
  pecon: { text: `经济支柱:${M.PILLARS[2][1]}。`, facts: () => [] },
  roof: { text: "可持续性建立在三根支柱之上。", facts: () => [] },
  sdgs: { text: "17 个可持续发展目标,2015 年商定，面向 2030 年。", facts: s => { const i = M.sdgAt(M.U(s, 'pillars')); return [['goal', `${i + 1}: ${M.SDGS[i]}`]]; } },
  foot: { text: "人均生态足迹，按组成部分。", facts: () => [...La.parts.map(([n, v]) => [n, `${f(v, 1)} gha`]), ['total', `${f(La.per, 1)} gha`]] },
  biocap: { text: "人均生物承载力：这个国家的土地和水域能够更新的量。", facts: () => [['biocapacity', `${f(La.bio, 1)} gha`], ['deficit', `${f(La.deficit, 1)} gha`]] },
  earths: { text: "按这个足迹，每个人需要多少个地球。", facts: () => [["这个国家", f(La.earths, 2)], ["当今世界", f(W.earths, 1)]] },
  bounds: { text: "九个行星边界，示意绘制；红色的已被越过。", facts: s => { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return [['now', n], ['status', v > 1 ? 'crossed' : 'within']]; } },
  safe: { text: "安全运行空间：在每个边界之内。", facts: () => [['crossed', `${M.CROSSED} of ${M.BOUNDS.length}`]] },
  space: { text: "安全而公正的空间：在社会基础与生态上限之间。", facts: () => [] },
  foundation: { text: "社会基础：每个人都需要的必需品。", facts: () => [['dimensions', `${M.SOCIAL.length}`]] },
  ceiling: { text: "生态上限：行星边界。", facts: () => [['dimensions', `${M.ECOLOGICAL.length}`]] },
  short: { text: "缺口：并非人人的需求都得到满足。", facts: () => [['examples', "食物、水、能源、政治话语权"]] },
  overshoot: { text: "超载：已经越过的极限。", facts: () => [['examples', "气候变化、生物多样性丧失、氮和磷"]] },
};
