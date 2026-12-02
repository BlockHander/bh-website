// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const D = M.DETER, K = M.MKT, Fi = M.FISH, Fm = M.FIRMS, C = M.CBA, W = M.WTP, Da = M.DAM, Fu = M.FUT, R = M.RAMSEY;
const [cites, montreal, paris] = M.TREATIES;
const pct = x => `${f(100 * x, 1)}%`;

export const PAGES = [
  {
    kicker: "第11章", title: "法律、经济与伦理", sub: "看待环境问题的三种视角",
    body: `
      <p class="lede">科学可以说明环境正在发生什么。要决定怎么办，还需要另外三个视角:<b>法律</b>,它制定规则并强制执行;<b>经济学</b>,它解释市场为什么过度使用自然，以及价格如何能纠正这一点；以及<b>伦理学</b>,它追问我们对自然、对彼此、对尚未出生的人亏欠什么。</p>
      <p>图中从每一个视角各展示一种工具：一个统一的碳价，无论由税收还是许可证市场设定，都让两家成本不同的企业以最低的总成本，共同削减 ${Fm.cut} 千吨二氧化碳。</p>
      <p>HL.a 讲环境法律，从条约到地方规则，以及监督它们的非政府组织;HL.b 讲环境经济学：外部性、公地、碳定价、给自然估价和贴现;HL.c 讲环境伦理：价值的种类、伦理框架、公正和后代。</p>
      <p>本章是为 IB 环境系统与社会课程(ESS)的高阶(HL)视角而写。</p>`,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 10, el: 8, dist: 36 }, lit: 'price', look: {}, scene: 'tax',
    fig: "一个碳价，两家企业",
  },
  {
    kicker: "HL.a · IB ESS HL", title: "国际协定", sub: "国家之间的条约",
    body: `
      <p class="lede">污染和野生动物不受国界限制，所以许多环境问题需要<b>国际法</b>:各国签署并随后<b>批准</b>的条约(公约、议定书、协定),使自己受其约束。没有世界政府来强制执行条约；它靠报告、同侪压力、贸易措施和各国自己的法院来发挥作用。</p>
      <ul>
        <li><b>${cites.name}</b>(${cites.year})管控${cites.what}。附录 I 禁止对最濒危物种(老虎、大多数犀牛)的商业贸易；附录 II 要求许可证。有 180 多个缔约方，列入的物种超过 40,000 种。</li>
        <li><b>${montreal.name}</b>(${montreal.year})${montreal.what}。它是第一个被每个联合国会员国批准的条约，破坏臭氧的化学品的使用量下降了约 99%(蓝色曲线，示意绘制),臭氧层预计将在约 2040 年到 2066 年之间恢复(南极最晚)。它 2016 年的《基加利修正案》逐步削减氢氟碳化物(HFC),这类物质是强温室气体。</li>
        <li><b>${paris.name}</b>(${paris.year})${paris.what}:<b>国家自主贡献</b>(NDC),每五年更新一次，并在全球盘点中核查。它没有设定有约束力的减排目标，而目前的承诺达不到 1.5 °C 的目标。</li>
      </ul>
      <p><b>《蒙特利尔议定书》为什么比气候条约更成功:</b>氯氟烃有替代品，生产它们的公司很少，危害(皮肤癌、臭氧空洞)清楚，而且它包含贸易限制和一笔帮助发展中国家的基金。削减二氧化碳则触及每个经济体的每个部分。</p>`,
    cam: { target: [ST.treaties, 3.6, 0], az: 0, el: 6, dist: 32 }, lit: 'montreal', look: {}, scene: 'treaties',
    fig: "三项条约与破坏臭氧的化学品的下降",
  },
  {
    kicker: "HL.a · IB ESS HL", title: "国家和地方法律", sub: "非政府组织与执法",
    body: `
      <p class="lede">条约通过<b>国内法</b>生效：议会或国会的法案，以及美国环境保护署等机构的规章。<b>地方法规</b>在当地落实它们：分区规划、建筑规范、工厂排放的许可证。</p>
      <p>常见的法律工具：排放限值和许可证、新项目开工前的环境影响评价、保护区、禁令(禁止滴滴涕、禁止汽油中含铅),以及责任，即让污染者为损害付费。有些国家赋予了自然本身法律权利：厄瓜多尔在 2008 年的宪法中，新西兰的旺格努伊河则自 2017 年起成为法人。</p>
      <p><b>非政府组织</b>(NGO,如世界自然基金会、绿色和平组织和地方的河流团体)进行监测、发布证据、游说、开展运动，并把政府和公司告上法庭。它们不是选举产生的，也不能立法，但常常把问题揭露出来。</p>
      <p><b>执法</b>决定法律是否有效。一家公司在权衡是否违规时，会把它的收益与<b>预期罚款</b>,即被抓到的概率乘以罚款，作比较。</p>
      <p><b>图中</b>(假想)。倾倒使一家工厂节省 $${k(D.gain)};检查能抓到 ${D.p * 100}% 的违规。要产生威慑，预期罚款必须超过收益:</p>
      <div class="eq">${tex(String.raw`${D.p} \times F > ${D.gain} \;\Rightarrow\; F > \$${D.fmin}`)}</div>
      <p>需要 $${k(D.fmin)} 的罚款，是收益的四倍；把检查次数加倍，罚款就可以减半。处罚轻、检查员少和腐败，都会让污染有利可图。</p>`,
    cam: { target: [ST.enforce - 0.2, 2.2, 0], az: 8, el: 14, dist: 42 }, lit: 'deter', look: {}, scene: 'enforce',
    fig: "法律、一个非政府组织和一名检查员",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "外部性与市场失灵", sub: "落在他人身上的成本",
    body: `
      <p class="lede"><b>外部性</b>是一项活动的成本(或收益)落在交易之外的人身上。工厂的烟害及邻居，而他们既没有生产也没有购买它的产品。因为企业不付这笔成本，它就生产过多：这是<b>市场失灵</b>。</p>
      <p><b>图中</b>(假想,Q 以千件计)。需求是 P = ${K.a} − Q;企业的私人成本是 P = ${K.c} + Q;每件还造成 $${K.e} 的污染损害，所以社会成本是 P = ${K.c + K.e} + Q。</p>
      <ul>
        <li>市场让需求等于私人成本:Q = ${K.q},P = $${K.p}。</li>
        <li>社会在需求与社会成本相交处最好:Q = ${K.qs},P = $${K.ps}。</li>
        <li>多出来的 ${K.q - K.qs} 千件，每一件让社会付出的成本都比它的价值高；涂色的三角形是<b>福利损失</b>:½ × ${K.q - K.qs} × ${K.e} = $${K.dwl} 千。</li>
      </ul>
      <p>与损害相等的<b>庇古税</b>,每件 $${K.e},把企业的成本线抬到社会成本线上，市场自己就会移到 Q = ${K.qs}:这就是<b>谁污染谁付费</b>。监管(对产量或排放设限)和对更清洁方法的补贴是替代办法。</p>
      <p>其他的市场失灵：公共物品(清洁的空气，没有人能被排除在外)、缺失的市场(没有人出售稳定的气候)和信息失灵(买家看不到产品的环境成本)。</p>`,
    cam: { target: [ST.extern, 2.8, 0], az: 0, el: 4, dist: 30 }, lit: 'dwl', look: {}, scene: 'extern',
    fig: "一个有污染的市场",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "公地悲剧", sub: "开放获取及其解决办法",
    body: `
      <p class="lede">像海洋渔场这样的<b>公共池塘资源</b>是共享的：很难把任何人排除在外，而一位使用者拿走的，别人就拿不到了。在<b>开放准入</b>下，每位使用者多捕鱼得到全部的好处，却只承担鱼群减少的那一份成本，所以资源被过度使用(加勒特·哈丁,1968)。</p>
      <p><b>图中</b>(一个假想的渔场，单位为每年 $ 千)。有 <i>E</i> 条船时，船队的收入是 ${Fi.a}<i>E</i> − ${Fi.b}<i>E</i><sup>2</sup>:起初船越多捕得越多，然后把鱼群捕光。每条船每年的成本是 $${Fi.c} 千。</p>
      <ul>
        <li>渔获量最大，即<b>最大可持续产量</b>,在 ${Fi.msy} 条船时。</li>
        <li>整个渔场的利润在 ${Fi.best} 条船时最大，此时多一条船增加的收入等于它的成本：每年 $${Fi.rent} 千的租金。</li>
        <li>在开放准入下，只要还有利润，船就不断加入，直到收入等于成本，在 ${Fi.open} 条船时：利润没有了，鱼群被捕到低于它最有生产力的水平。</li>
      </ul>
      <p><b>解决办法:</b>政府限制(许可证、配额、禁渔期)、<b>个人可转让配额</b>(让每位渔民分到固定渔获量的一份)、私人或社区所有权，以及像埃莉诺·奥斯特罗姆所表明的，社区自己制定并监督规则，有清晰的边界、监测和分级的制裁。</p>`,
    cam: { target: [ST.commons, 3.0, 0], az: 0, el: 10, dist: 30 }, lit: 'fleet', look: {}, scene: 'commons',
    fig: "一个开放获取的渔场",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "碳税与总量控制和交易", sub: "给碳定价的两种方式",
    body: `
      <p class="lede">二氧化碳是最大的外部性。给<b>碳定价</b>,使排放者支付它的一部分成本，并让各自决定削减多少。</p>
      <p><b>碳税</b>确定价格；削减的量随之而定。<b>总量管制与交易</b>确定数量(总排放量的上限，分成企业可以买卖的许可证);价格则由交易形成。欧盟排放交易体系自 2005 年起实行，是最大的总量管制与交易计划。</p>
      <p><b>图中</b>(假想)。企业 A 多削减一吨的成本，每多削减一千吨上升 $${Fm.sa};企业 B 上升 $${Fm.sb}。两者合计必须削减 ${Fm.cut} 千吨。面对价格 <i>p</i>,每家都削减到下一吨的成本超过 <i>p</i> 为止:</p>
      <div class="eq">${tex(String.raw`\frac{p}{${Fm.sa}} + \frac{p}{${Fm.sb}} = ${Fm.cut} \;\Rightarrow\; p = \$${Fm.tax}\ \text{a tonne}`)}</div>
      <p>企业 A 削减 ${Fm.qa},企业 B 削减 ${Fm.qb} 千吨，总成本为 ½ × ${Fm.sa} × ${Fm.qa}² + ½ × ${Fm.sb} × ${Fm.qb}² = $${k(Fm.cost)} 千。如果命令每家各削减 ${Fm.cut / 2},成本是 $${k(Fm.even)} 千：价格让成本较低的企业多削减，因而省钱。$${Fm.tax} 的税，或者许可证以 $${Fm.tax} 交易的总量上限，结果相同。</p>
      <p><b>税:</b>价格确定，简单，能增加收入；但削减的量不确定。<b>总量管制与交易:</b>数量确定；但价格可能波动，大方的免费许可证或抵消额度会削弱它。除非把收入返还，否则两者都可能对较贫穷的家庭不公平，而且两者都有<b>碳泄漏</b>到没有碳价的国家的风险。</p>`,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 0, el: 6, dist: 34 }, lit: 'firmA', look: {}, scene: 'tax',
    fig: "一个碳价，两家企业",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "评估生态系统服务的价值", sub: "总经济价值",
    body: `
      <p class="lede">自然的服务是免费的，所以市场认为它们毫无价值，决策也忽视了它们。用货币给它们<b>估价</b>,就能把它们与开发带来的收益放在一起权衡。</p>
      <p><b>总经济价值</b>由下列各项相加:</p>
      <ul>
        ${M.TEV.map(t => `<li><b>${t.name}</b>(${t.eg}):这里每年 $${t.v} 百万，按 ${t.how}。</li>`).join('')}
      </ul>
      <p>前三项是<b>使用价值</b>;存在价值和遗赠价值是<b>非使用价值</b>(红色),由那些也许永远不会去那里的人持有。</p>
      <p><b>方法。</b>已出售商品的市场价格;<b>重置成本</b>(建一座污水处理厂来净化湿地所净化的水要花多少);<b>旅行成本</b>(游客到那里花多少);<b>条件价值评估</b>,即对<b>支付意愿</b>的调查。图中的调查发现，在 ${W.households} 百万户家庭中，平均每户每年 $${W.mean}:$${W.total} 百万，即非使用价值。总共每年 $${M.TEV.total} 百万(假想)。</p>
      <p><b>局限。</b>调查取决于问题怎么问，也取决于人们的收入；有些价值(一个物种的存在、神圣之地)也许根本无法用货币衡量；而一个价格可能暗示，任何愿意付钱的人都可以毁掉自然。</p>`,
    cam: { target: [ST.value + 0.6, 2.4, 0], az: 10, el: 10, dist: 32 }, lit: 'existence', look: {}, scene: 'value',
    fig: "一块湿地的总经济价值",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "成本–效益分析", sub: "以及对未来打折",
    body: `
      <p class="lede"><b>成本-效益分析</b>(CBA)把一个项目的每项成本和效益都用货币列出来，如果效益超过成本就去做。因为效益常常来得更晚，所以要<b>贴现</b>:在贴现率为 <i>r</i> 时,<i>t</i> 年后的一美元，在今天值 1/(1 + <i>r</i>)<sup><i>t</i></sup>。</p>
      <p><b>图中</b>(假想)。修复一块湿地，现在要花 $${C.cost} 百万，此后 ${C.n} 年里每年带来 $${C.b * 1000} 千的防洪效益。每根蓝色柱条是一年的效益，折算成今天的钱；它们的总和就是效益的现值。</p>
      <div class="eq">${tex(String.raw`\text{NPV} = \sum_{t=1}^{${C.n}} \frac{${C.b}}{(1+r)^t} - ${C.cost}`)}</div>
      <p>在 ${pct(C.lo)} 时净现值为 $${f(C.at3, 2)} 百万：修复它。在 ${pct(C.hi)} 时为 −$${f(-C.at7, 2)} 百万：否决它。答案在 ${pct(C.irr)} 处翻转。贴现率的选择可以决定一个项目的命运。</p>
      <p>时间一长，影响就很大:50 年后的 $1,在 ${pct(C.lo)} 时今天只值 ${f(C.far, 2)}。高的贴现率使遥远的损害，如气候损害或枯竭的含水层，看起来几乎不花钱。</p>
      <p><b>CBA 的局限:</b>它需要为一切都给出货币价值(见上一页),它把得失加在一起，而不问谁得谁失，而且它可能把不可逆转的损失，如物种灭绝，隐藏在一个为正的总数里。</p>`,
    cam: { target: [ST.cba, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'benefits', look: {}, scene: 'cba',
    fig: "逐年折现的收益",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "内在价值与工具价值", sub: "自然值多少，对谁而言？",
    body: `
      <p class="lede">如果某物作为达到目的的手段而有价值，它就有<b>工具性价值</b>:森林因其木材、清洁的水、碳储存或旅游而有价值。如果某物本身就有价值，不管对任何人有没有用，它就有<b>内在价值</b>。</p>
      <p>人类中心主义的观点主要赋予自然工具性价值；前几页的经济估价就是在度量它。生态中心主义的观点认为物种和生态系统有内在价值：奥尔多·利奥波德的<b>大地伦理</b>(1949)称一件事是对的，“当它倾向于保持生物共同体的完整、稳定和美丽时”。</p>
      <p>这种差别在实践中很重要。如果一块湿地只有工具性价值，当一个购物中心更值钱时，它就可能被排干。如果它有内在价值，有些损失无论赚多少钱都是错的。前几页的<b>自然权利</b>法律，以及许多把人看作自然的一部分而不是它的主人的原住民世界观，都以内在价值为基础。</p>
      <p>图中天平在摆动：哪一边更重不是一个可以测量的事实，而取决于称重的人的价值体系。</p>`,
    cam: { target: [ST.intrinsic, 2.6, 0], az: 0, el: 8, dist: 24 }, lit: 'intrinsic', look: {}, scene: 'intrinsic',
    fig: "工具价值与内在价值",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "伦理框架", sub: "功利主义、权利论和美德伦理",
    body: `
      <p class="lede">伦理学提供了不同的方式来评判同一个决定。图中通过三种方式看一座拟建的大坝。</p>
      <ul>
        <li><b>功利主义</b>(后果):选择带来最大总体好处的。大坝使 ${k(Da.gainers)} 个人各得 ${Da.gain} 个单位的收益，使 ${k(Da.losers)} 位村民各损失 ${Da.loss}:净值 ${k(Da.gainers * Da.gain)} − ${k(Da.losers * Da.loss)} = +${k(Da.net)}。建它。</li>
        <li><b>权利论</b>(义务):有些行为无论总体如何都是错的。未经人们同意就淹没他们的家园侵犯了他们的权利；别人得到的好处不能为此辩护。按原计划不行。</li>
        <li><b>美德伦理</b>(品格):问一个公正、关怀、审慎的人会怎么做。也许只有在得到村民同意、给予公平补偿并缩小水库的情况下才建。视情况而定。</li>
      </ul>
      <p>每种都有弱点。功利主义可能为了多数而牺牲少数，而且需要把一切放在同一尺度上度量；权利之间可能冲突(用水和用电的权利对居住的权利);美德伦理给出的答案不那么精确。大多数真实的决定会同时借鉴这三者。</p>
      <p>这些框架可以扩展，把动物、物种和生态系统也纳入进来，视为其福祉、权利或繁荣值得考虑的存在。</p>`,
    cam: { target: [ST.frames, 2.4, 0.6], az: 8, el: 12, dist: 30 }, lit: 'rights', look: {}, scene: 'frames',
    fig: "一座水坝，三种视角",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "环境正义", sub: "谁承担负担",
    body: `
      <p class="lede"><b>环境正义</b>是环境好处和负担的公平分享，以及对造成这些的决策的公平参与，不论种族、收入或国籍。</p>
      <p>负担很少被公平分担。垃圾场、焚化炉和污染工厂更常建在贫困和少数族裔社区附近，北卡罗来纳州沃伦县的抗议(1982)就说明了这一点；路易斯安那州石化工厂密集的“癌症走廊”是另一个例子。在全球范围内，电子垃圾和塑料垃圾被运往较穷的国家。</p>
      <p><b>图中</b>(示意，据乐施会 2015 年的数据)。世界上最富有的十分之一人口造成约 ${M.RICH_TENTH}% 的消费排放；最穷的一半人口，约 ${M.POOR_HALF}%。然而最穷的人最容易受到危害：作物歉收、洪水、高温和海平面上升，而适应所用的钱最少。</p>
      <p><b>气候正义</b>随之而来：气候条约中的<b>共同但有区别的责任</b>原则;2022 年关于为脆弱国家设立损失与损害基金的协议；以及为化石燃料行业的工人实现公正转型的呼吁。</p>`,
    cam: { target: [ST.justice, 2.2, 0], az: 0, el: 8, dist: 26 }, lit: 'richtenth', look: {}, scene: 'justice',
    fig: "谁在排放",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "代际公平", sub: "我们对未来负有什么责任",
    body: `
      <p class="lede"><b>代际公平</b>是几代人之间的公平：现在的人不应该给后来的人留下一个更贫穷的星球。它是布伦特兰对可持续发展定义的核心。</p>
      <p>未来的人不能投票、购买或抗议。他们的利益只通过法律、制度和贴现率进入今天的决策。有些国家给了他们发声的渠道：威尔士的后代专员(2015),以及判定政府软弱的气候政策侵犯了年轻人权利的法院。</p>
      <p><b>图中。</b>一个世纪之后的 $${k(Fu.damage)} 十亿的损害，在今天值:</p>
      <div class="eq">${tex(String.raw`\frac{${Fu.damage}}{1.014^{100}} = ${r0(Fu.atStern)} \qquad \frac{${Fu.damage}}{1.045^{100}} = ${f(Fu.atNord, 1)}\ \ (\$\text{billion})`)}</div>
      <p>在 ${pct(Fu.stern)}(斯特恩报告,2006,采用的贴现率)时，它算 $${r0(Fu.atStern)} 十亿；在 ${pct(Fu.nordhaus)}(接近威廉·诺德豪斯基于市场的贴现率)时，只有 $${f(Fu.atNord, 1)} 十亿：少到二十分之一。一个数字的选择，决定了今天的人应该付出多少努力。</p>
      <p>这个贴现率分成两部分(<b>拉姆齐规则</b>):<i>r</i> = δ + η<i>g</i>。未来的人很可能更富有(增长 <i>g</i>),这是贴现的一个合理理由。但 δ,即<b>纯时间偏好</b>,仅仅因为人们活在更晚的时候就更少地看重他们。斯特恩把 δ 定为 ${pct(R.delta)},主张一个人出生的日期并不会使他的生命更不值钱；取 η = ${R.eta} 和增长 ${pct(R.g)},<i>r</i> = ${pct(R.r)}。</p>`,
    cam: { target: [ST.future, 2.4, 0], az: 0, el: 8, dist: 30 }, lit: 'pvnow', look: {}, scene: 'future',
    fig: "一个世纪的损害，折算到今天",
  },
];

export const PLATES = {
  // HL.a
  ods: { text: "全世界破坏臭氧的化学品的使用量，以指数表示(1987 = 100),示意绘制。", facts: s => { const y = M.yearAt(M.U(s, 'treaties')); return [['year', r0(y)], ['index', r0(M.odsIndex(y))]]; } },
  ...Object.fromEntries(M.TREATIES.map(t => [t.key, { text: `${t.name} (${t.year}): ${t.what}.`, facts: () => [['signed', `${t.year}`]] }])),
  tiers: { text: "国际、国家和地方法律。", facts: () => [] },
  factory: { text: "一家正在决定是否遵守规则的工厂。", facts: () => [["倾倒带来的收益", `$${k(D.gain)}`]] },
  ngo: { text: "一个非政府组织：它监测、发布、游说和起诉，但不能立法。", facts: () => [] },
  inspector: { text: "执法：检查、采样和罚款。", facts: () => [["被抓到的概率", `${D.p * 100}%`]] },
  deter: { text: "威慑：预期罚款对比收益。", facts: s => { const F = M.fineAt(M.U(s, 'enforce')); return [['fine', `$${k(F)}`], ["预期罚款", `$${k(D.p * F)}`], ["罚款高于此值时才有威慑力", `$${k(D.fmin)}`]]; } },
  // HL.b
  demand: { text: "需求：买家为每多一个单位愿意付的钱。", facts: () => [['market', `Q = ${K.q},P = $${K.p}`]] },
  mpc: { text: "企业每多生产一个单位的私人成本。", facts: () => [] },
  msc: { text: "社会成本：私人成本加上对别人造成的损害。", facts: () => [["每单位的损害", `$${K.e}`], ['optimum', `Q = ${K.qs},P = $${K.ps}`]] },
  dwl: { text: "生产过剩造成的福利损失。", facts: () => [['loss', `$${K.dwl} 千`]] },
  ptax: { text: "庇古税，升到每单位的损害值。", facts: s => { const t = M.taxAt(M.U(s, 'extern')); return [['tax', `$${r0(t)}`], ['quantity', f(M.qWithTax(t), 1)]]; } },
  revenue: { text: "船队从渔获中得到的总收入。", facts: s => [['now', `$${r0(M.revenue(M.boatsAt(M.U(s, 'commons'))))} 千`], ["最大可持续产量", `${Fi.msy} boats`]] },
  cost: { text: "船队的总成本。", facts: s => [['now', `$${r0(M.cost(M.boatsAt(M.U(s, 'commons'))))} 千`]] },
  fleet: { text: "开放获取下的船队。", facts: s => { const E = M.boatsAt(M.U(s, 'commons')); return [['boats', r0(E)], ['profit', `$${r0(M.revenue(E) - M.cost(E))} 千`]]; } },
  firmA: { text: "企业 A:清理成本低。", facts: s => [["在这个价格下减排", `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sa)} kt`]] },
  firmB: { text: "企业 B:清理成本较高。", facts: s => [["在这个价格下减排", `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sb)} kt`]] },
  price: { text: "碳价：一种税，或者许可证的价格。", facts: s => { const p = M.priceAt(M.U(s, 'tax')); return [['price', `每吨$${r0(p)}`], ["总减排量", `${r0(p / Fm.sa + p / Fm.sb)} kt`]]; } },
  wetland: { text: "一块湿地及其服务。", facts: () => [["总价值", `每年 $${M.TEV.total} 百万`]] },
  ...Object.fromEntries(M.TEV.map(t => [t.key, { text: `${t.name}: ${t.eg}.`, facts: () => [['value', `每年 $${t.v} 百万`], ['method', t.how]] }])),
  benefits: { text: "每年的收益，按今天的货币计算。", facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [["折现率", pct(r)], ["第 30 年的收益折算到今天", `$${r0(1000 * M.pv(C.b, r, 30))} 千`]]; } },
  upfront: { text: "成本，现在支付。", facts: () => [['cost', `$${C.cost}百万`]] },
  pvsum: { text: "所有收益的现值。", facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [["折现率", pct(r)], ['NPV', `$${f(M.npv(r), 2)}百万`]]; } },
  // HL.c
  balance: { text: "权衡各种价值。", facts: () => [] },
  instrumental: { text: "工具价值：对人有用。", facts: () => M.INSTR.map(([n]) => [n, "一种用途"]) },
  intrinsic: { text: "内在价值：本身就有价值。", facts: () => [] },
  dam: { text: "拟建的水坝。", facts: () => [['gainers', k(Da.gainers)], ['displaced', k(Da.losers)]] },
  ...Object.fromEntries(M.FRAMES.map(fr => [fr.key, { text: `${fr.name}: ${fr.q}`, facts: () => [['verdict', fr.verdict === true ? "建造它" : fr.verdict === false ? "不按原计划" : "视情况而定"]] }])),
  poorhalf: { text: "世界上较贫穷的一半人口。", facts: () => [["排放份额", `约 ${M.POOR_HALF}%`]] },
  middle: { text: "中间的十分之四。", facts: () => [["排放份额", `约 ${100 - M.POOR_HALF - M.RICH_TENTH}%`]] },
  richtenth: { text: "最富有的十分之一。", facts: () => [["排放份额", `约 ${M.RICH_TENTH}%`]] },
  generations: { text: "跨越一个世纪的五代人。", facts: () => [] },
  damage: { text: "一个世纪后的损害，按它自己那一年的钱计。", facts: () => [['damage', `$${k(Fu.damage)}十亿`]] },
  pvnow: { text: "损害的现值。", facts: s => { const r = M.futRateAt(M.U(s, 'future')); return [['rate', pct(r)], ["今天的价值", `$${k(M.pv(Fu.damage, r, Fu.years))}十亿`]]; } },
};
