// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; every business in it is hypothetical except New Coke.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pct } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const list = a => a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const cam = (key, { x = 0, y = 1, z = 0, az = 0, el = 24, dist = 34 } = {}) => ({ target: [ST[key] + x, y, z], az, el, dist });

const segTable = tbl(['', ...M.SEG_RIDE], M.SEG_AGE.map((a, i) => [a, ...M.SEG_RIDE.map((_, j) => `${M.SEGS.find(s => s.age === i && s.ride === j).n}`)]));
const cacTable = tbl(['advertising', 'marketing', 'sales', "新顾客", 'CAC'], [[usd(M.ACQ.ads), usd(M.ACQ.marketing), usd(M.ACQ.sales), `${M.ACQ.customers}`, usd(M.CAC)]]);
const abTable = tbl(['page', 'visitors', 'orders', "下单率"], [['A', M.AB.a, M.AB.A], ['B', M.AB.b, M.AB.B]].map(([k, what, n]) => [`${k}: ${what}`, M.AB.visitors.toLocaleString('en-US'), `${n}`, pct(n / M.AB.visitors)]));
const sampTable = tbl(['', ...M.POP.map(p => p.k)], [['town', ...M.POP.map(p => `${p.n} (${pct(p.n / M.POP_N, 0)})`)], ["咖啡馆样本", ...M.SKEWED.map(String)], ["公平样本", ...M.FAIR.map(String)]]);
const stratTable = tbl(['strategy', 'price', "单位利润"], M.STRATS.map(s => [s.k, usd(s.price), usd(s.price - M.UNIT)]));
const powTable = tbl(['', 'price', "销量", 'revenue'], [['before', usd(M.POW.P0), M.POW.Q0.toLocaleString('en-US'), usd(M.REV.before)], ["之后，反应灵敏的顾客", usd(M.POW.P1), `${M.POW.elastic}`, usd(M.REV.elastic)], ["之后，反应较弱的顾客", usd(M.POW.P1), `${M.POW.inelastic}`, usd(M.REV.inelastic)]]);
const chanTable = tbl(['channel', "制造商每件得到", 'units', "制造商的利润"], [["直接（自己的网站）", `${usd(M.DIRECT.price)} − ${usd(M.DIRECT.cost)} = ${usd(M.DIRECT_KEEP)}`, M.DIRECT.units.toLocaleString('en-US'), usd(M.DIRECT_PROFIT)], ["间接（批发商、零售商）", usd(M.CHAIN[0][1]), M.INDIRECT.units.toLocaleString('en-US'), usd(M.INDIRECT_PROFIT)]]);

export const PAGES = [
  {
    kicker: "第 2 章", title: "市场营销", sub: "顾客、调研和四个 P",
    body: `
      <p class="lede">每年都有企业把数以千计的新产品推向市场。有些产品占领了它们的市场；另一些则悄悄消失。这种差别，很大程度上来自营销。</p>
      <p><b>营销</b>是企业所做的一切：找出顾客的问题、需要和欲望，并向他们推广、销售和交付产品。它从顾客出发，而不是从产品出发：谁会买，为什么买，愿意付多少钱。</p>
      <p>图中把一位<b>目标顾客</b>放在中间，围绕他的是营销人员做出的四项决策，常被称为四个 P：<b>产品</b>、它的<b>价格</b>、顾客获得它的<b>渠道</b>，以及告诉他们这个产品的<b>促销</b>。每一项都是着眼于这位顾客来制定的。</p>
      <p>本章按课程的顺序展开：顾客是谁、什么数据能描述他们（2.1），他们如何决定买什么（2.2），企业如何调研市场并检验自己的猜测（2.3），然后依次是四个 P（2.4–2.7）。</p>
      <p>这是 AP Business with Personal Finance 的第 2 单元，占考试选择题部分的 20–30%。它的题目都附有要读的数据：调查结果、销售表、图表和广告。</p>`,
    cam: cam('mix', { y: 0.8, el: 36, dist: 40 }), lit: 'target', look: {}, scene: 'mix',
    fig: "营销组合",
  },
  {
    kicker: '2.1', title: "顾客和他们的数据", sub: "服务谁，以及了解他们的风险",
    body: `
      <p class="lede">顾客数据帮助营销人员决定服务哪些顾客、生产哪些产品，以及如何有效而有利可图地进行营销。</p>
      <p>营销人员收集两类特征：</p>
      <ul>
        <li><b>人口统计特征</b>：描述一个人群的可测量的特质，如${list(M.DEMO)}。</li>
        <li><b>心理特征</b>：认知和行为方面的因素，如人们的${list(M.PSYCHO)}。</li>
      </ul>
      <p>这些数据来自数字工具（${list(M.SOURCES.filter(s => s.kind === 'digital').map(s => s.k))}）、传统调研（${list(M.SOURCES.filter(s => s.kind === 'traditional').map(s => s.k))}），以及出售数据的其他企业。</p>
      <p>图中，记录从顾客出发，经过每个来源流入同一个数据库：蓝色标签表示人口统计特征，红色表示心理特征。</p>
      <p><b>风险。</b>收集、汇总和存储${list(M.SENSITIVE)}，可能侵犯顾客的隐私，尤其是当他们不知道自己的数据被收集，或不知道这些数据将如何使用时。没有妥善保护的数据可能在<b>数据泄露</b>中外流（图中离开数据库的红色记录），使顾客面临<b>欺诈</b>和<b>身份盗用</b>。</p>
      <p>所以企业要权衡使用数据的好处与它自身的风险：流失顾客、违背核心价值观，以及损害声誉。</p>
      <p><b>对你自己的钱来说：</b>只分享一次购买所需要的数据，每个账户用一个强度高且各不相同的密码，并检查银行和信用卡对账单上有没有你没做过的扣款。</p>`,
    cam: cam('data', { x: -1.5, y: 1.2, el: 32, dist: 64 }), lit: 'store', look: {}, scene: 'data',
    fig: "记录进，记录出",
  },
  {
    kicker: '2.1', title: "细分市场和目标顾客", sub: "市场细分和顾客画像",
    body: `
      <p class="lede"><b>市场细分</b>按共同的人口统计特征和心理特征，把潜在顾客分成若干<b>细分市场</b>，这样企业就能看出每个群体需要和想要什么，以及自己的产品如何满足他们。</p>
      <p>一家假想的自行车店调查了 ${M.SEG_N} 位购物者，按年龄（人口统计特征）和骑车的原因（心理特征）把他们分类：</p>
      ${segTable}
      <p>这家店选出它的<b>目标顾客</b>：因其欲望、需要和偏好而最有可能购买某一特定产品的买家。对于结实的通勤车锁和防刺扎轮胎来说，就是年轻的通勤者，${M.SEG_N} 人中的 ${M.SEGS[M.TARGET].n} 人。</p>
      <p><b>顾客画像</b>把目标顾客人格化：对一位样本顾客的虚构描述，包含人口统计和心理数据，以及他们的欲望、需要和偏好。这家店的画像是 ${M.PROFILE.age} 岁的 ${M.PROFILE.name}：${list(M.PROFILE.lines)}。</p>
      <p>为 ${M.PROFILE.name} 设计产品、品牌、价格和广告，通常比试图同时吸引所有人更有效、成本更低。</p>`,
    cam: cam('seg', { y: 1, el: 44, dist: 52 }), lit: 'targetseg', look: {}, scene: 'seg',
    fig: "分成各个细分市场",
  },
  {
    kicker: '2.1', title: "顾客关系", sub: "获客成本和终身价值",
    body: `
      <p class="lede">企业通过个性化服务、面向常客的<b>奖励计划</b>，以及提供<b>反馈</b>的机会（如满意度调查）与顾客建立关系。社交媒体和互联网使这三者都更容易。</p>
      <p>牢固的关系通过两种方式提高利润。</p>
      <p><b>客户获取成本（CAC）</b>下降，因为满意的顾客会介绍新顾客。CAC 是获取顾客的全部营销、广告和销售成本，除以获得的顾客数量。一家假想的咖啡烘焙商的一年：</p>
      ${cacTable}
      <p>${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = 每位顾客 ${usd(M.CAC)}。如果推荐不需要额外成本就带来了 ${M.ACQ.referred} 位顾客，CAC 降到 ${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}。</p>
      <p><b>终身价值</b>上升：估计一位顾客随着时间推移会在企业的产品上花多少钱。满意的顾客更有<b>品牌忠诚度</b>，会再次购买。一位每月买一袋 ${usd(M.LTV.bag)} 咖啡的顾客，一年花 ${usd(M.YEAR_SPEND)}。如果他们留下 ${M.LTV.loyal} 年，终身价值是 ${usd(M.LTV_LOYAL)}；如果 ${M.LTV.once} 后就离开，是 ${usd(M.LTV_ONCE)}。</p>
      <p>图中画出了两者：成本条被分给各位新顾客，每位顾客的消费逐年攀升，红色是忠实顾客，蓝色是一次性买家。</p>`,
    cam: cam('cac', { x: -2, y: 0.6, el: 4, dist: 68 }), lit: 'loyal', look: {}, scene: 'cac',
    fig: "赢得顾客的成本，留住顾客的价值",
  },
  {
    kicker: '2.2', title: "消费者如何决定", sub: "理性购买和习惯性购买，以及塑造它们的因素",
    body: `
      <p class="lede">消费者购买商品和服务来满足基本的需要和欲望。当相互竞争的产品满足同一种需要时，选择取决于${list(M.RIVAL_BY)}。</p>
      <p>有些决定，尤其是买房这样影响重大的决定，遵循<b>理性过程</b>：${list(M.RATIONAL)}，系统地进行。它能找到最符合买家需要和欲望的产品，但有成本，首先是收集信息花费的时间。许多较小的决定，比如上班路上的一杯咖啡，是<b>习惯性</b>的或例行的。图中买家为房子走长路径，为咖啡走短路径。</p>
      <p>四类因素塑造每一次购买，即指向买家的箭头：</p>
      <ul>${M.INFLUENCES.map(f => `<li><b>${cap(f.k)}</b>（${f.eg}）决定${f.how}。</li>`).join('')}</ul>
      <p>一位预算紧张的购物者（个人因素），相信朋友的建议（社会因素），可能仍然买下自己从小用到大的那个品牌（学习，一种心理因素），因为那天货架上只有它（情境因素）。</p>`,
    cam: cam('decide', { y: 1, el: 34, dist: 64 }), lit: 'buyer', look: {}, scene: 'decide',
    fig: "长路，短路",
  },
  {
    kicker: '2.2', title: "购买模式", sub: "法律和技术如何改变它们",
    body: `
      <p class="lede"><b>购买模式</b>是消费者典型的购买惯例：购买的<b>时机</b>、<b>频率</b>和<b>数量</b>。</p>
      <p>模式取决于一个人住在哪里、在哪里工作、收入多少，以及家人和朋友的模式。图中追踪一个假想的家庭 ${M.WEEKS} 周：每个圆点是一次购买，大小代表包数。</p>
      <p><b>技术</b>和创新让新产品和新的购买方式变得触手可及。当${M.EVENTS[0][1]}，这个家庭就从每周在店里买一包，改成每隔一周在网上买两包：新的时机、频率和数量。放在更大的尺度上，1990 年代的互联网和 2010 年代的智能手机，改变了人们购物、查找信息和寻找娱乐的方式。</p>
      <p><b>法律</b>规定消费者能买什么，以及在何时何地买。<b>消费者保护法</b>帮助人们避开欺诈性或不安全的产品。当${M.EVENTS[1][1]}，这个家庭就转向<b>替代品</b>：法律限制常常催生替代产品，因为消费者会找到新的方式来满足同样的需要和欲望。</p>`,
    cam: cam('pattern', { x: -1.2, y: 0.2, el: 4, dist: 62 }), lit: 'buys', look: {}, scene: 'pattern',
    fig: "十二周的购买",
  },
  {
    kicker: '2.2', title: "影响力原则", sub: "Cialdini 的七条原则，以及建立在它们之上的策略",
    body: `
      <p class="lede">心理学家 Robert Cialdini 描述了<b>影响力原则</b>：使人们顺从某项请求的心理因素。营销人员以它们为基础设计销售策略。</p>
      ${tbl(['principle', "人们倾向于……", "营销人员的策略"], M.CIALDINI.map(p => [`<b>${p.k}</b>`, p.rule, p.tactic]))}
      <p>在考试中，要根据策略说出对应的原则。“最后机会”的横幅是稀缺，不是共识；牙医推荐牙膏是权威，不是喜好。图中每次点亮一条原则。</p>
      <p><b>作为买家</b>，同样这份清单就是一种防御：紧迫感、免费赠品和一大堆五星好评，都是为了加快你的决定。放慢脚步，比较竞争产品的价格和特点，就是 2.2 中的理性过程。</p>`,
    cam: cam('cialdini', { y: 1, el: 32, dist: 50 }), lit: 'principles', look: {}, scene: 'cialdini',
    fig: "七个杠杆",
  },
  {
    kicker: '2.3', title: "企业为什么做市场调研", sub: "值得想要、可行和可持续",
    body: `
      <p class="lede"><b>市场调研</b>是收集关于市场、产品和顾客行为的详细信息，以指导营销决策。</p>
      <p>调研人员收集两类数据：</p>
      <ul>
        <li><b>定量</b>：可以测量和分析的数字。它回答有多少、多少钱、多频繁：在一家假想的水瓶制造商的调查中，${pct(M.QUANT.share, 0)} 的购物者愿意为更轻的水瓶多付钱。</li>
        <li><b>定性</b>：用文字和图像做的描述。它回答为什么和怎么样：同样这些购物者中有一位写道：“${M.QUANT.quote}”</li>
      </ul>
      <p>在为<b>新产品</b>投入大量资源之前，企业用调研来检验三件事，也就是图中的三个圆圈：</p>
      <ul>${M.DFV.map(d => `<li><b>${cap(d.k)}</b>: ${d.test}.</li>`).join('')}</ul>
      <p>值得推出的产品，位于三者重叠之处。一款顾客喜爱、但制造成本高于他们愿意支付的价格的小玩意，是值得想要的、可行的，但不可持续。</p>
      <p>拥有<b>现有产品</b>的企业也做调研：跟踪顾客不断变化的需要和欲望，发现创新的机会，并规划如何保持或扩大<b>市场份额</b>。</p>`,
    cam: cam('dfv', { y: 0.6, el: 52, dist: 44 }), lit: 'overlap', look: {}, scene: 'dfv',
    fig: "三者重叠之处",
  },
  {
    kicker: '2.3', title: "检验假设", sub: "二手调研和一手调研",
    body: `
      <p class="lede">企业通过两种调研了解顾客、竞争对手和市场格局，包括其 <b>PESTEL</b> 因素。</p>
      <p><b>二手资料调研</b>收集他人已经发布的信息：政府、商业和学术出版物及数据库。它涵盖市场规模（以美元和顾客数计）、趋势、细分市场和驱动顾客决策的因素，包括竞争对手的详细情况。因为它比大规模的一手调研便宜，企业通常从这里开始，来判断一个产品潜在的可持续性。</p>
      <p><b>一手资料调研</b>收集新数据来检验一个<b>商业假设</b>：关于顾客、产品或市场的一个假定，在企业决定采取某项行动之前先加以检验。方法由所需的数据决定：</p>
      <ul>
        <li><b>调查</b>：大量反映一个群体观点的定量数据。</li>
        <li><b>焦点小组</b>和一对一的<b>访谈</b>：来自少数积极参与的顾客的深入定性数据，可以追问。</li>
        <li><b>实验</b>和<b>观察</b>：在受控或自然的环境中，顾客做什么，而不是说什么。</li>
        <li><b>A/B 测试</b>，一种实验：真实顾客对两个可行方案的反应。</li>
      </ul>
      <p>一家假想的网店猜测免运费比折扣更好卖，于是给一半访客看结账页面的每一个版本：</p>
      ${abTable}
      <p>B 版本转化了 ${pct(M.AB_RATE.B)} 的访客，对比 ${pct(M.AB_RATE.A)}：证据支持这个假设。</p>`,
    cam: cam('research', { x: -1, y: 0.8, el: 30, dist: 68 }), lit: 'abbars', look: {}, scene: 'research',
    fig: "六种提问方式",
  },
  {
    kicker: '2.3', title: "有偏差的数据", sub: "样本、中立的问题，以及调研的局限",
    body: `
      <p class="lede">只有数据反映企业所关心的人群，调研才有用。有两件事会让数据产生偏差。</p>
      <p><b>样本。</b>它必须足够大，并且构成与被研究的总体一致。一家假想的果汁吧所在的小镇有 ${M.POP_N} 位常客。在一家校园咖啡馆调查 ${M.SAMPLE} 个人，即图中的第一个样本，找到的几乎都是学生；一个公平的 ${M.SAMPLE} 人样本，按比例从每个群体中抽取：</p>
      ${sampTable}
      <p><b>问题。</b>中立的措辞避免把受访者推向某个答案。“${M.LEADING.bad}”会引出“是”；“${M.LEADING.good}”则不会。</p>
      <p><b>即使是好的调研也可能出错。</b>${M.NEWCOKE.year} 年，Coca-Cola 用一种更甜的配方取代了原来的配方，这种配方在大规模盲测中胜出。许多顾客非常愤怒：测试测量的是一口的味道，而不是他们对熟悉的品牌的感情。${M.NEWCOKE.year} 年 7 月，在改变后不到三个月，原配方作为 Coca-Cola Classic 回归。</p>
      <p>企业并不总能预测顾客和市场会如何反应。它们常常不得不在有限、不清晰或相互矛盾的数据基础上创新和行动，并持续测试。</p>`,
    cam: cam('bias', { x: -2.4, y: 0.8, el: 36, dist: 76 }), lit: 'sample', look: {}, scene: 'bias',
    fig: "一个与小镇相像的样本",
  },
  {
    kicker: '2.3', title: "数据可视化", sub: "为要说明的观点选对图表",
    body: `
      <p class="lede">图表帮助利益相关者看出调研数据中的规律、趋势和洞见，并做出基于证据的决策。企业选择最能说明它的观点的图表。</p>
      <p>图中用四种方式展示同一个假想的果汁市场：</p>
      <ul>${M.VIZ.map(v => `<li><b>${cap(v.k)}</b>：${v.shows}。这里是${v.what}。</li>`).join('')}</ul>
      <p>读每一张图，看它能说明什么。条形图说明 Citrus Co. 去年收入最高，${usd(M.RIVALS[0][1] * 1000)}。堆叠条形图说明我们的总销售额从 ${usd(M.LINE_TOT[0] * 1000)} 升到 ${usd(M.LINE_TOT.at(-1) * 1000)}，而且冰沙增长最快，从 ${usd(M.LINES[1][1][0] * 1000)} 升到 ${usd(M.LINES[1][1].at(-1) * 1000)}。折线图显示顾客每年攀升，从 ${M.CUSTOMERS[0].toLocaleString('en-US')} 到 ${M.CUSTOMERS.at(-1).toLocaleString('en-US')}。饼图显示我们的市场份额：${usd(M.RIVAL_TOT * 1000)} 中的 ${usd(M.RIVALS[1][1] * 1000)}，即 ${pct(M.SHARE[1][1])}。</p>
      <p>饼图不能展示随时间的变化，而折线图不适合用来比较同一年中的四家企业。</p>`,
    cam: cam('viz', { x: -1.8, y: -1.8, el: 4, dist: 74 }), lit: 'stacked', look: {}, scene: 'viz',
    fig: "一个市场，四张图表",
  },
  {
    kicker: '2.4', title: "产品开发", sub: "六个阶段，从创意到上市",
    body: `
      <p class="lede"><b>产品开发</b>通过调研和迭代来创造或改进一个产品，通常分六个阶段，也就是图中的底座。</p>
      <ol>
        <li><b>构思</b>：通过市场调研、技术研发（R&D）和头脑风暴，为新产品或改进的产品产生创意。</li>
        <li><b>验证</b>：用潜在顾客来检验这个创意，常常借助<b>最小可行产品（MVP）</b>，这是一个基础版本，用来了解产品能否达到<b>产品与市场契合</b>：顾客需求大到足以盈利。</li>
        <li><b>设计</b>：采购材料，制作<b>原型</b>，估算生产和交付成本，并确定关键特点：功能（它如何工作）、用户体验，以及尺寸、颜色和质量。对原型的反馈显示谁可能会买，以及他们对各项特点有何反应。</li>
        <li><b>信息传达</b>：整体营销战略。<b>价值主张</b>基于调研，说明产品服务谁、解决什么问题或需要，以及它如何胜过替代品。<b>产品定位</b>塑造顾客相对于竞争对手如何看待它。</li>
        <li><b>生产</b>：利用设计反馈把它造出来；确定生产流程和供应链；使产量与需求相匹配。</li>
        <li><b>上市</b>：接受订单，分销最终产品，并向目标细分市场推广它。</li>
      </ol>`,
    cam: cam('dev', { x: 0.8, y: 1, el: 30, dist: 66 }), lit: 'mvp', look: {}, scene: 'dev',
    fig: "六个阶段",
  },
  {
    kicker: '2.4', title: "品牌和产品生命周期", sub: "身份、无品牌商品，以及每个阶段的营销",
    body: `
      <p class="lede"><b>品牌塑造</b>为企业或产品建立一种身份，即<b>品牌</b>：它使企业或产品有别于竞争对手，提高知名度并建立忠诚度。</p>
      <p>品牌身份来自企业的愿景或产品的价值主张：承诺速度的配送服务，可能会选一个暗示运动的名称和标志。它由名称、理念、术语、符号或设计来承载，常常作为<b>商标</b>受到保护。有些顾客更在乎省钱，而不是品牌，所以企业也销售<b>无品牌</b>商品：图中货架上，${usd(M.BRAND.generic)} 对比品牌的 ${usd(M.BRAND.brand)}。</p>
      <p><b>产品生命周期</b>追踪一个产品从推出（开发的结束）到衰退的全过程，因为顾客需求在变化。在每个阶段，营销都要随之调整，以应对竞争对手并保持或扩大市场份额：</p>
      ${tbl(['stage', 'sales', "营销重点"], M.PHASES.map(p => [`<b>${p.k}</b>`, p.sales, p.focus]))}
      <p>在成长期，销售额以递增的速度上升，产量增加，竞争对手进入。在成熟期，市场饱和，企业捍卫自己的份额。在衰退期，顾客转向竞争产品或新的替代品。</p>`,
    cam: cam('plc', { x: -0.3, y: 0.6, el: 6, dist: 82 }), lit: 'cycle', look: {}, scene: 'plc',
    fig: "上升、平台、衰退",
  },
  {
    kicker: '2.5', title: "定价策略", sub: "成本、价值、竞争对手和渗透",
    body: `
      <p class="lede"><b>定价策略</b>决定收多少钱。合适的价格对企业的可持续性至关重要：它吸引并留住顾客，并产生收入和利润。</p>
      <p>每一种策略都从生产和分销产品的<b>单位成本</b>出发。低价可能赢得市场份额，但如果价格等于或低于单位成本，产品就不盈利。一款假想的水瓶，每件成本 ${usd(M.UNIT)}：</p>
      ${stratTable}
      <ul>
        <li><b>成本导向定价</b>把价格定在能赚取选定的单位利润（价格减去单位成本）的水平，不考虑顾客感知的价值或竞争对手的价格。它适合有清楚、可以解释的单位成本的企业，如建筑承包商。</li>
        <li><b>竞争导向定价</b>按竞争对手的价格来定价（价格匹配）。认为自己的产品差异化很强的企业，可能收取溢价；产品不具差异化的企业，可能定价等于或低于竞争对手，以牺牲单位利润为代价来争取份额。</li>
        <li><b>价值导向定价</b>按顾客认为产品值多少钱来定价。差异化程度高或价值独特的产品最常使用它。</li>
        <li><b>渗透定价</b>定一个低价，可能低于单位成本，计划以后再提价（这里提到 ${usd(M.PEN.later)}），以便从竞争对手那里吸引对价格敏感的顾客，并快速扩大市场份额。</li>
      </ul>`,
    cam: cam('price', { x: 1, y: 0.6, el: 4, dist: 52 }), lit: 'pricebar', look: {}, scene: 'price',
    fig: "四种价格，一个成本",
  },
  {
    kicker: '2.5', title: "定价能力和法律", sub: "反应灵敏的顾客，以及什么是违法的",
    body: `
      <p class="lede"><b>定价能力</b>是在不冒丢失市场份额风险的情况下提高价格的能力。</p>
      <p>在竞争激烈、差异化很小的市场中的企业几乎没有定价能力，可能不得不把价格压到尽可能低。在竞争较弱的市场中，或产品高度差异化的企业，定价能力更强，可以更有利可图地定价。</p>
      <p>定价能力还取决于顾客对价格的反应有多强烈，用<b>需求价格弹性</b>来衡量。需求有弹性（反应灵敏）时，涨价可能减少收入，因为顾客买得少得多；降价可能卖得更多，但不足以弥补价格降低的损失。需求缺乏弹性（反应较弱）时，企业可以更放心地提价。两家假想的卖家把同样的价格提高了 10%：</p>
      ${powTable}
      <p>收入是价格 × 销量：就是图中的矩形。面对反应灵敏顾客的卖家损失 ${usd(M.REV.before - M.REV.elastic)}；另一家增加 ${usd(M.REV.inelastic - M.REV.before)}。（考试不要求你计算弹性。）</p>
      <p><b>法律限制定价能力：</b></p>
      <ul>${M.LAWS.map(l => `<li><b>${cap(l.k)}</b>，${l.what}，${l.when}。</li>`).join('')}</ul>`,
    cam: cam('power', { y: 0.6, el: 4, dist: 62 }), lit: 'revel', look: {}, scene: 'power',
    fig: "同样的涨价，两种结果",
  },
  {
    kicker: '2.6', title: "渠道", sub: "直接和间接，以及如何选择",
    body: `
      <p class="lede"><b>渠道</b>指顾客在哪里、以什么方式获得产品：在零售店、公司自营店、通过会员俱乐部，或在网上。</p>
      <p>渠道由企业的<b>营销渠道</b>（或分销渠道）决定，它是供应链的最后一个环节：把成品送到最终顾客手中所需的每一个人和每一家企业。消费品走<b>企业对消费者（B2C）</b>渠道，如网站和零售店；企业用品走<b>企业对企业（B2B）</b>渠道，如工业分销商。有些产品，如处方药和有健康或安全风险的产品，依法必须经过特定的渠道。</p>
      <p><b>直接渠道</b>把企业与顾客直接连接起来，没有中间商。<b>间接渠道</b>要经过中间商，如<b>批发商</b>和<b>零售商</b>，它们各自低买高卖。一家假想的背包制造商以 ${usd(M.MAKE)} 的成本做出一个 ${usd(M.CHAIN.at(-1)[1])} 的背包：</p>
      ${chanTable}
      <p>企业通过比较每条渠道的成本和潜在利润、它给顾客的体验，以及它能否触达目标顾客来做选择。直接渠道保持对定价和顾客体验的控制，但搭建成本可能更高，触达的人更少，并且需要销售和分销方面的专业能力。间接渠道借用合作伙伴的专业能力和网络，降低成本，触达更多顾客，不过分销商和货架空间可能已经被竞争对手占据。</p>`,
    cam: cam('place', { y: 0.8, el: 32, dist: 66 }), lit: 'indirect', look: {}, scene: 'place',
    fig: "通往顾客的两条路",
  },
  {
    kicker: '2.7', title: "促销", sub: "促销组合和数字营销",
    body: `
      <p class="lede"><b>营销活动</b>是一项协调一致的努力，用<b>促销组合</b>的五种工具中的部分或全部来推广产品。每一种都传递信息，使产品有所区别、建立品牌忠诚度，并提高销售额和收入。</p>
      ${tbl(['tool', "例如", "选择它的原因"], M.TOOLS.map(t => [`<b>${t.k}</b>`, t.eg, t.when]))}
      <p>这些工具随顾客的决策方式而定。影响重大的购买可能需要详细的、个人化的互动：<b>销售推介</b>是对产品价值主张的简短陈述。例行的购买可以因一则大众媒体广告或一张传单而完成。</p>
      <p><b>数字营销</b>使用互联网和数字工具（${list(M.DIGITAL)}）来联系和服务顾客。21 世纪初，企业把营销预算从报纸、杂志、广播和电视广告转向数字工具。它们以更个性化、更低的成本，触达全球受众或有针对性的细分市场。</p>
      <p>它们还收集<b>大数据</b>：顾客如何回应，以及什么使他们更可能购买。一封发给 ${M.EMAIL.sent.toLocaleString('en-US')} 位顾客的假想电子邮件报告回来：${M.EMAIL.opened.toLocaleString('en-US')} 次打开，${M.EMAIL.clicked} 次点击，${M.EMAIL.bought} 个订单。人员推销在小范围内做到过这一点；电视广告或广告牌则永远做不到。</p>`,
    cam: cam('promo', { y: 1, el: 32, dist: 66 }), lit: 'tools', look: {}, scene: 'promo',
    fig: "触达顾客的五种方式",
  },
];

// ---------- breakdowns: one per assembly ----------
const dat = s => M.dataNow(M.clk(s));
export const PLATES = {
  target: { text: "目标顾客：整个营销组合围绕他设计的买家。", facts: () => [['decisions', M.MIX.map(m => m.k).join(', ')]] },
  mix: { text: "四个 P，每一个都是着眼于目标顾客而做出的一组决策。", facts: s => { const m = M.MIX[M.mixNow(M.clk(s)).k]; return [['now', m.k], ['decides', m.what], ['topic', m.topic]]; } },
  customers: { text: "顾客，每一位都是一条人口统计和心理特征的记录。", facts: () => [['demographic', M.DEMO.join(', ')], ['psychographic', M.PSYCHO.join(', ')]] },
  sources: { text: "顾客数据的来源：数字工具、传统调研，以及出售数据的其他企业。", facts: s => [['now', dat(s).src.k], ['kind', dat(s).src.kind]] },
  store: { text: "企业的顾客数据库。有保护时，它指导营销；没有保护时，可能在泄露中外流。", facts: s => [['state', dat(s).leak > 0.05 ? "已泄露：记录外流" : 'collecting']] },
  leak: { text: "数据泄露：记录从没有保护的数据库中被取走，面临欺诈和身份盗用。", facts: () => [["面临风险", M.SENSITIVE.join(', ')]] },
  shoppers: { text: `自行车店调查的 ${M.SEG_N} 位购物者，按年龄（人口统计特征）和骑车的原因（心理特征）分类。`, facts: () => M.SEGS.map(x => [`${M.SEG_AGE[x.age]}, ${M.SEG_RIDE[x.ride]}`, `${x.n}`]) },
  targetseg: { text: "目标细分市场：最有可能购买通勤车锁和轮胎的购物者。", facts: () => [['segment', `${M.SEG_AGE[0]}, ${M.SEG_RIDE[0]}`], ['size', `${M.SEGS[M.TARGET].n} of ${M.SEG_N}`]] },
  profile: { text: "顾客画像：一位代表目标细分市场的虚构样本顾客。", facts: () => [['name', `${M.PROFILE.name}, ${M.PROFILE.age}`], ...M.PROFILE.lines.map((l, i) => [i ? '' : 'notes', l])] },
  costs: { text: "这一年获取顾客的成本：广告、营销和销售。", facts: () => [['advertising', usd(M.ACQ.ads)], ['marketing', usd(M.ACQ.marketing)], ['sales', usd(M.ACQ.sales)], ['total', usd(M.ACQ_COST)]] },
  cacline: { text: "客户获取成本：全部获客成本 ÷ 获得的顾客数。", facts: () => [['CAC', `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)}`], ["有推荐时", `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}`]] },
  loyal: { text: `一位忠实顾客逐年的消费：${M.LTV.loyal} 年，每年 ${usd(M.YEAR_SPEND)}。`, facts: s => { const t = M.ltvT(M.clk(s)); return [['year', t.toFixed(1)], ["已花费", usd(Math.round(M.spendAt(t, M.LTV.loyal)))], ["终身价值", usd(M.LTV_LOYAL)]]; } },
  once: { text: "一位一次性顾客，第一年后就离开。", facts: () => [["终身价值", usd(M.LTV_ONCE)]] },
  buyer: { text: "一位正在做决定的消费者：大额购买系统地决定，小额购买凭习惯。", facts: s => { const d = M.decideNow(M.clk(s)); return [['now', d.half ? "一杯咖啡：习惯性" : "一套房子：理性"]]; } },
  rational: { text: "理性过程：有系统，与需要匹配得更好，但耗费时间。", facts: () => M.RATIONAL.map((r, i) => [`${i + 1}`, r]) },
  habit: { text: "习惯性购买：一步完成，不用搜索。", facts: () => [['e.g.', "上班路上的一杯咖啡"]] },
  influences: { text: "塑造消费者购买什么的四类因素。", facts: s => { const f = M.INFLUENCES[M.decideNow(M.clk(s)).inf.k]; return [['now', f.k], ["例如", f.eg], ['shape', f.how]]; } },
  buys: { text: "每次购买：它发生在哪一周（时机）、多久一次（频率）、有多大（数量）。", facts: s => { const w = M.weekAt(M.clk(s)); return [['week', `${Math.min(M.WEEKS, Math.max(1, Math.round(w)))}`], ['buying', M.ROWS[M.stretch(w)]]]; } },
  events: { text: "两个外部变化：先是一项新技术，然后是一项新法律。", facts: () => M.EVENTS.map(e => [e[2], e[1]]) },
  principles: { text: "Cialdini 的七条影响力原则。", facts: s => { const p = M.CIALDINI[M.cialNow(M.clk(s)).k]; return [['principle', p.k], ['people', p.rule], ['tactic', p.tactic]]; } },
  shopper: { text: "这些策略所针对的消费者。", facts: () => [] },
  circles: { text: "对新产品的三项检验。", facts: () => M.DFV.map(d => [d.k, d.test]) },
  overlap: { text: "值得推出的产品：同时值得想要、可行和可持续。", facts: () => [] },
  secondary: { text: "二手资料：政府、商业和学术出版物及数据库。", facts: () => [['gives', "市场规模、趋势、细分市场、竞争对手"], ['cost', "低于一手调研"]] },
  methods: { text: "一手调研方法，按它们给出的数据摆放：意见或行为，少数人深入或许多人广泛。", facts: s => { const m = M.METHODS[M.methNow(M.clk(s)).k]; return [['method', m.k], ['gives', m.data]]; } },
  hyp: { text: "假设：免运费（B）比折扣（A）更好卖。", facts: () => [["检验方式", "一次 A/B 测试"]] },
  abbars: { text: "A/B 测试：每个版本展示给一半访客。", facts: () => [['A', `${M.AB.visitors} 的 ${M.AB.A} = ${pct(M.AB_RATE.A)}`], ['B', `${M.AB.visitors} 的 ${M.AB.B} = ${pct(M.AB_RATE.B)}`]] },
  town: { text: `小镇的 ${M.POP_N} 位顾客：${M.POP.map(p => `${p.n} ${p.k}`).join(', ')}。`, facts: () => M.POP.map(p => [p.k, pct(p.n / M.POP_N, 0)]) },
  sample: { text: "10 人的样本：先来自一家咖啡馆（有偏差），再按比例抽取（公平）。", facts: s => { const h = M.sampNow(M.clk(s)).half, v = h ? M.FAIR : M.SKEWED; return [['sample', h ? 'fair' : 'café'], ...M.POP.map((p, i) => [p.k, `${v[i]}`])]; } },
  bar: { text: M.VIZ[0].what, facts: () => M.RIVALS.map(([k, v]) => [k, usd(v * 1000)]) },
  stacked: { text: M.VIZ[1].what, facts: () => M.YEARS.map((y, i) => [`${y}`, `${M.LINES.map(([k, v]) => `${k} ${v[i]}`).join(', ')}：${M.LINE_TOT[i]} 千`]) },
  line: { text: M.VIZ[2].what, facts: () => M.YEARS.map((y, i) => [`${y}`, M.CUSTOMERS[i].toLocaleString('en-US')]) },
  pie: { text: M.VIZ[3].what, facts: () => M.SHARE.map(([k, v]) => [k, pct(v)]) },
  stages: { text: "产品开发的六个典型阶段。", facts: s => { const t = M.STAGES[M.devNow(M.clk(s)).k]; return [['stage', t.k], ['focus', t.focus]]; } },
  mvp: { text: "逐渐成形的产品：验证时是 MVP，设计时是原型，生产时是成品。", facts: s => [['stage', M.STAGES[M.devNow(M.clk(s)).k].k]] },
  cycle: { text: "整个产品生命周期中的销售额（假想，每年千件）。", facts: s => { const t = M.plcT(M.clk(s)), p = M.phaseAt(t); return [['year', t.toFixed(1)], ['sales', `${Math.round(M.sales(t))} thousand`], ['stage', p.k], ['focus', p.focus]]; } },
  brand: { text: "品牌：使产品与众不同并建立忠诚度的名称和符号。", facts: () => [['price', usd(M.BRAND.brand)]] },
  generic: { text: "无品牌商品：同一类产品，没有品牌，面向把省钱放在第一位的顾客。", facts: () => [['price', usd(M.BRAND.generic)], ['saves', usd(M.SAVE)]] },
  unitcost: { text: "生产和分销一瓶水的单位成本。价格等于或低于它，就赚不到利润。", facts: () => [["单位成本", usd(M.UNIT)]] },
  pricebar: { text: "每种策略定的价格；成本线以上的红色是单位利润，以下是亏损。", facts: s => { const t = M.STRATS[M.priceNow(M.clk(s)).k]; return [['strategy', t.k], ["定型于", t.why], ['price', usd(t.price)], ["单位利润", usd(t.price - M.UNIT)]]; } },
  revel: { text: "顾客反应灵敏（有弹性）时，涨价 10% 之前（灰色）和之后的收入。", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.elastic)]] },
  revin: { text: "顾客反应较弱（缺乏弹性）时的同样涨价。", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.inelastic)]] },
  maker: { text: `制造商：制造每个背包的成本是 ${usd(M.MAKE)}。`, facts: () => [["直接渠道的利润", usd(M.DIRECT_PROFIT)], ["间接渠道的利润", usd(M.INDIRECT_PROFIT)]] },
  direct: { text: "直接渠道：制造商自己的网站，直达顾客。", facts: () => [['price', usd(M.DIRECT.price)], ["渠道成本", `每件 ${usd(M.DIRECT.cost)}`], ['units', M.DIRECT.units.toLocaleString('en-US')]] },
  indirect: { text: "间接渠道：制造商和顾客之间有一家批发商和若干零售商。", facts: () => M.CHAIN.map(([k, p]) => [`${k} 的售价`, usd(p)]) },
  buyers: { text: "最终顾客。", facts: () => [] },
  launchbuyers: { text: "目标细分市场，上市产品的第一批顾客。", facts: () => [] },
  biz: { text: "开展营销活动的企业。", facts: () => [] },
  tools: { text: "促销组合的五种工具。", facts: s => { const t = M.TOOLS[M.toolNow(M.clk(s)).k]; return [['tool', t.k], ['e.g.', t.eg], ['for', t.when]]; } },
  audience: { text: "潜在顾客。", facts: () => [["发出的电子邮件", M.EMAIL.sent.toLocaleString('en-US')], ['opened', M.EMAIL.opened.toLocaleString('en-US')], ['clicked', `${M.EMAIL.clicked}`], ['bought', `${M.EMAIL.bought}`]] },
};
