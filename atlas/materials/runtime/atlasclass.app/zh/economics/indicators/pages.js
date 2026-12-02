// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economies, baskets and people are hypothetical (the text says
// so). Real-world facts were checked against BEA, BLS and NBER (sources in the chapter's report).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 1) => `${(100 * x).toFixed(n)}%`;
const $n = v => Math.round(v).toLocaleString('en-US');
const d1 = v => v.toFixed(1);
const sgn = (v, n = 0) => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(n);
const E = M.EX, P = M.PEOPLE, B4 = M.BEFORE, A4 = M.AFTER, L = M.LOAN;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const basketTable = tbl(['item', "第1年", "第2年", "第3年"], [...M.BASKET.map(b => [b[0], ...b[1].map(v => `$${$n(v)}`)]), ["<b>成本</b>", ...M.COST.map(v => `<b>$${$n(v)}</b>`)], ['CPI', ...M.CPI.map(v => v.toFixed(0))]]);
const gdpTable = tbl(['year', "名义 GDP", 'deflator', "实际 GDP"], M.YEARS.map((y, i) => [y, d1(M.NOM[i]), M.DEFL[i], M.REAL[i]]));
const G4 = M.growth(M.NOM, 3), R4 = M.growth(M.REAL, 3);
const PCAP = M.REAL.map((r, i) => 1000 * r / M.POPN[i]);    // real GDP per person, dollars ($ billions ÷ millions × 1000)
const gapAtTrough = M.gapPct(M.TROUGH.t), uAtTrough = M.ucyc(M.TROUGH.t), gapAtPeak = M.gapPct(M.PEAK.t), uAtPeak = M.ucyc(M.PEAK.t);

export const PAGES = [
  {
    kicker: "第 2 章", title: "经济指标与经济周期", sub: "衡量一个经济体",
    body: `
      <p class="lede">要调控一个经济体,首先要衡量它:它生产了多少,有多少人想工作却找不到工作,以及物价上涨有多快。</p>
      <p>图中是<b>循环流动</b>模型。家庭拥有生产要素,并把要素服务卖给企业;企业用它们生产商品和服务,再卖给家庭。货币(红色)沿一个方向流动;商品、服务和生产要素(蓝色)沿另一个方向流动。</p>
      <p>花在最终产品上的每一美元,都是某家企业的收入,而每一美元的收入又会作为某人的收入支付出去:工资、租金、利息或利润。因此,总支出、总收入和总产出的价值,是同一个数的三种看法,即<b>国内生产总值</b>。</p>
      <p>本章衡量产出(<b>GDP</b>,名义和实际)、劳动力市场(<b>失业率</b>)和物价(<b>消费者价格指数</b>与通货膨胀),然后在<b>经济周期</b>中追踪这三者。在 AP 考试中,本单元占选择题的 12–17%。</p>`,
    cam: { target: [ST.flow, 0, -1.2], az: -10, el: 48, dist: 46 }, lit: 'money', look: {}, scene: 'flow',
    fig: "循环流动",
  },
  {
    kicker: '2.1', title: "循环流动", sub: "家庭、企业、政府和国外部门",
    body: `
      <p class="lede">循环流动模型展示了经济中谁向谁付款,以及换取的是什么。</p>
      <p>有两个市场。在<b>产品市场</b>中,家庭向企业购买商品和服务。在<b>要素市场</b>(资源市场)中,企业向家庭购买劳动、土地、资本和企业家才能的服务,并支付工资、租金、利息和利润。货币的流向与它所支付的商品和生产要素相反。</p>
      <p><b>政府</b>也加入循环:它征收<b>税收</b>,在产品市场购买商品和服务(<i>G</i>),并向家庭支付<b>转移支付</b>,如社会保障金和失业救济金。转移支付是家庭的收入,但并不购买产出,所以不属于 <i>G</i>,也不属于 GDP。</p>
      <p><b>国外部门</b>购买我们的<b>出口</b>(<i>X</i>),并向我们出售<b>进口</b>(<i>M</i>)。外国人对本国生产的商品的支出是流入循环的注入;我们对国外生产的商品的支出则是流出循环的漏出。储蓄(通过金融部门)也是漏出;投资支出则是注入。</p>
      <p>在一个假设的经济体中,家庭支出 $${E.C} 十亿,企业投资 $${E.I} 十亿,政府购买 $${E.G} 十亿,外国人购买 $${E.X} 十亿的出口,经济体进口 $${E.M} 十亿。它的 GDP 为 ${E.C} + ${E.I} + ${E.G} + (${E.X} − ${E.M}) = $${M.GDP} 十亿。</p>`,
    cam: { target: [ST.flow, 0, -2.4], az: -8, el: 54, dist: 52 }, lit: 'gov', look: { sectors: 1 }, scene: 'flow',
    fig: "政府和国外部门加入",
  },
  {
    kicker: '2.1', title: "GDP 的三种核算方法", sub: "支出、收入与增加值",
    body: `
      <p class="lede"><b>国内生产总值</b>是一国在一定时期内生产的所有<b>最终</b>商品和服务的市场价值。</p>
      <p><b>最终</b>指由最后的使用者购买。农民以 $${M.CHAIN[0][2]} 卖出小麦,磨坊把它加工成面粉,以 $${M.CHAIN[1][2]} 卖出,面包师再把面粉做成面包,以 $${M.CHAIN[2][2]} 卖出。把三笔销售额加起来($${M.ALL_SALES}),就会把小麦重复计算三次。小麦和面粉是<b>中间产品</b>,在制作面包时被消耗掉了。</p>
      <p>只计算每家企业的<b>增加值</b>,即其销售额减去从其他企业购买的部分:${M.VA.join(' + ')} = $${M.CHAIN[2][2]},正好等于最终产品的价格。这就是<b>增加值法</b>(生产法)。</p>
      <p><b>支出法</b>把对最终商品和服务的支出加总:<b>GDP = <i>C</i> + <i>I</i> + <i>G</i> + <i>X<sub>n</sub></i></b>,即消费加上私人总投资(新增资本、新住房和存货的增加)加上政府购买加上净出口(出口 − 进口)。</p>
      <p><b>收入法</b>把这些支出所支付出去的部分加总:工资、租金、利息和利润,再加上折旧和生产税。对于这个假设的经济体,两种方法得到的结果都是 $${M.GDP} 十亿。在美国,经济分析局(BEA)每个季度估算一次 GDP。</p>`,
    cam: { target: [ST.three - 0.6, 0.4, 0], az: -4, el: 6, dist: 55 }, lit: 'vastack', look: {}, scene: 'three',
    fig: "增加值、支出与收入",
  },
  {
    kicker: '2.2', title: "GDP 没有计入的内容", sub: "以及它无法告诉你的",
    body: `
      <p class="lede">GDP 只统计在市场上出售的新的最终产品和服务。许多交易通不过其中某一项检验。</p>
      <ul>
        <li><b>中间产品</b>:已经包含在最终产品的价格之中。</li>
        <li><b>二手商品</b>:在生产的那一年已经计入。(经销商转售二手商品的服务是新的,要计入。)</li>
        <li><b>金融交易</b>:买卖股票或债券只是用一种资产换另一种资产,并没有生产任何东西。(经纪人的佣金要计入。)</li>
        <li><b>转移支付</b>:社会保障金、失业救济金、福利。收入发生转移,并没有购买任何东西。</li>
        <li><b>非市场生产</b>:在家中无偿做饭、打扫和照看孩子。</li>
        <li><b>地下经济</b>:未申报的和非法的工作是真实的产出,但 GDP 统计不到。</li>
        <li><b>进口</b>:购买时已计入 <i>C</i>、<i>I</i> 或 <i>G</i>,又在 <i>M</i> 中减去,所以外国的产出永远不会计入我们的 GDP。</li>
      </ul>
      <p>GDP 衡量的是产出,而不是福祉。它忽略了闲暇、环境质量以及产出如何分配。人口增多也会使 GDP 增加,所以要比较生活水平,经济学家使用<b>人均实际 GDP</b>:实际 GDP 除以人口。</p>`,
    cam: { target: [ST.limits - 2.4, -1.0, 0], az: -8, el: 10, dist: 44 }, lit: 'bin', look: {}, scene: 'limits',
    fig: "计入,或不计入",
  },
  {
    kicker: '2.3', title: "谁算失业者", sub: "劳动力与失业率",
    body: `
      <p class="lede">只有同时满足没有工作、可以工作,并且在过去四周内积极寻找过工作(或处于临时解雇、等待被召回)这几个条件,才算<b>失业</b>。</p>
      <p>劳工统计局(BLS)每月通过对约 60,000 户家庭的当前人口调查来了解情况。调查从 16 岁及以上的非机构平民人口(不含军人、监狱和养老院中的人)出发,把每个成年人归入三类之一:</p>
      <ul><li><b>就业</b>:在调查周内做过任何有报酬的工作(哪怕只有一小时,所以兼职者也算),或有工作但暂时缺勤;</li>
      <li><b>失业</b>:如上所述;</li><li><b>非劳动力</b>:其他所有人,如全日制学生、退休人员和在家照料家人的人。</li></ul>
      <p><b>劳动力</b>是就业者加失业者。在一个假设的国家中,有 ${P.pop * P.per} 百万成年人(图中每个数字代表 ${P.per} 百万人),其中 ${P.emp * P.per} 百万人就业,${P.unemp * P.per} 百万人失业:</p>
      <p>失业率 = 失业人数 ÷ 劳动力 = ${P.unemp} ÷ ${B4.lf} = <b>${pc(B4.rate)}</b>;劳动力参与率 = 劳动力 ÷ 成年人口 = ${pc(B4.lfpr, 0)}。</p>
      <p>然后,有 ${P.gaveUp * P.per} 百万失业者认为没有工作可找而不再寻找。这些<b>丧失信心的工人</b>退出了劳动力,于是失业率<i>下降</i>到 ${P.unemp - P.gaveUp} ÷ ${A4.lf} = ${pc(A4.rate)},尽管没有人找到工作。官方失业率(BLS 的 U-3)还把想做全职工作的<b>不充分就业</b>兼职者算作就业者;范围更广的 U-6 则把他们、丧失信心的工人以及其他边缘依附的工人都加了回来。</p>`,
    cam: { target: [ST.labor, 0, -0.6], az: -4, el: 42, dist: 46 }, lit: 'unemployed', look: {}, scene: 'labor',
    fig: "成年人的分类",
  },
  {
    kicker: '2.3', title: "失业的类型", sub: "摩擦性失业、结构性失业、周期性失业与自然失业率",
    body: `
      <p class="lede">即使在健康的经济中,也总有一些失业;其余的失业则随经济周期起伏。</p>
      <p><b>摩擦性失业</b>:处于两份工作之间或刚进入劳动力市场的人,正在寻找合适的匹配。例如寻找第一份工作的毕业生,或辞职去找更好工作的工人。</p>
      <p><b>结构性失业</b>:工人的技能或所在地与现有的工作岗位不匹配,常常发生在技术或贸易改变了某个行业之后。它持续更久,解决办法是再培训或搬迁。</p>
      <p><b>周期性失业</b>:由衰退时总支出下降引起。产出下降时,企业需要的工人减少。</p>
      <p><b>自然失业率</b>是摩擦性失业加结构性失业:即周期性失业为零时的失业率。此时经济处于<b>充分就业</b>,生产着潜在产出,尽管失业率并不为零。在图中的假设经济里,自然失业率为 ${M.KIND.fric}% + ${M.KIND.struct}% = ${M.NATURAL.toFixed(1)}%。</p>
      <p>在衰退中,实际失业率升到自然失业率之上(周期性失业为正)。在繁荣时,它降到自然失业率之下:周期性失业为负,因为人们找到工作比平时更快。自然失业率本身也会随时间变化,受人口结构、失业保险等政策,以及工人与岗位匹配程度的影响。</p>`,
    cam: { target: [ST.types - 1.0, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'cyclical', look: {}, scene: 'types',
    fig: "周期中的失业",
  },
  {
    kicker: '2.4', title: "消费者价格指数", sub: "为一篮固定的商品定价",
    body: `
      <p class="lede"><b>价格指数</b>衡量某一年一篮子固定的<b>市场篮子</b>商品和服务的成本,相对于<b>基期</b>成本的比值。</p>
      <div class="eq">价格指数 = 本年篮子的成本 ÷ 基期成本 × 100</div>
      <p>基期的指数按定义为 100。下面是一个假设家庭每月的篮子,按三个年份的价格计算:</p>
      ${basketTable}
      <p>第 2 年的指数为 ${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}:这个篮子的成本比基期高 ${pc(M.INFL[1], 0)}。第 3 年的指数为 ${M.CPI[2].toFixed(0)}。</p>
      <p><b>消费者价格指数</b>(CPI)由 BLS 每月发布,衡量城市消费者购买的商品和服务的价格,这一群体占美国人口的 90% 以上。它的参照基期是 1982–84 = 100,篮子的权重来自家庭支出调查(自 2023 年起每年更新)。</p>
      <p><b>GDP 平减指数</b>(2.6)是另一种指数:它涵盖 GDP 中的一切,包括投资和政府购买,但不包括进口。</p>`,
    cam: { target: [ST.cpi - 1.4, 0, 0], az: -6, el: 6, dist: 38 }, lit: 'year3', look: {}, scene: 'cpi',
    fig: "一篮商品,三个年份",
  },
  {
    kicker: '2.4', title: "通货膨胀的度量", sub: "通货膨胀率、实际工资与 CPI 的偏差",
    body: `
      <p class="lede"><b>通货膨胀率</b>是价格指数从一个时期到下一个时期的百分比变化。</p>
      <div class="eq">通货膨胀率 = (本年指数 − 上年指数) ÷ 上年指数 × 100</div>
      <p>从第 2 年到第 3 年:(${M.CPI[2].toFixed(0)} − ${M.CPI[1].toFixed(0)}) ÷ ${M.CPI[1].toFixed(0)} × 100 = ${pc(M.INFL[2], 2)}。不是 4%:变化量要除以前一年的指数,而不是基期的指数。<b>通货紧缩</b>是价格水平下降(负的通货膨胀);<b>反通胀</b>是通货膨胀放缓但仍为正。</p>
      <p>价格指数把<b>名义</b>美元换算成<b>实际</b>美元(基期购买力的美元):实际值 = 名义值 ÷ 价格指数 × 100。一名工人第 1 年挣 $${$n(M.WAGE.y1)},第 3 年挣 $${$n(M.WAGE.y3)},涨了 ${pc(M.WAGE.y3 / M.WAGE.y1 - 1)},但按第 1 年的美元计算,第 3 年的工资是 ${$n(M.WAGE.y3)} ÷ ${M.CPI[2].toFixed(0)} × 100 = $${$n(M.REAL_WAGE)}:<b>实际工资</b>下降了。</p>
      <p>CPI 往往会<b>高估</b>生活费用的上涨:</p>
      <ul><li><b>替代偏差</b>:固定的篮子忽略了人们会少买变贵的东西;</li>
      <li><b>质量变化</b>:价格上涨的一部分可能买到了更好的产品;</li>
      <li><b>新商品</b>:新产品要延迟一段时间才会进入篮子。</li></ul>
      <p>BLS 对每一项都在改进,例如自 1999 年起使用一种允许在同一类商品内部替代(比如不同种类的苹果之间)的公式。</p>`,
    cam: { target: [ST.cpi + 0.4, 0.2, 0], az: 8, el: 8, dist: 32 }, lit: 'baseline', look: {}, scene: 'cpi',
    fig: "第2年到第3年",
  },
  {
    kicker: '2.5', title: "通货膨胀的成本", sub: "谁受益,谁受损",
    body: `
      <p class="lede">人们预期到的通货膨胀可以写进合同;<b>未预期到</b>的通货膨胀会把购买力从一些人转移给另一些人。</p>
      <p><b>实际利率</b>是贷款在购买力上的收益:<b>实际利率 = 名义利率 − 通货膨胀率</b>。一家银行以 ${L.i}% 的名义利率贷出 $${$n(L.amt)},双方都预期通货膨胀率为 ${L.pe}%,所以实际利率为 ${M.EXP_REAL}%。</p>
      <p>如果实际通货膨胀率是 ${L.hi}%,实际利率就是 ${sgn(M.realRate(L.hi))}%:偿还的 $${$n(L.amt * (1 + L.i / 100))} 只能买到相当于今天 $${$n(M.repaidReal(L.hi))} 的商品。<b>借款人受益</b>,<b>贷款人受损</b>。如果通货膨胀率是 ${L.lo}%,则贷款人受益。图中让实际通货膨胀率从 ${L.lo}% 变化到 ${L.hi}%。</p>
      <p>所以,未预期到的通货膨胀<b>损害</b>贷款人、储蓄者以及收入固定或工资固定的人,而<b>有利于</b>借款人和收入随物价上涨的人。未预期到的<b>通货紧缩</b>则相反,会加重债务的实际负担。社会保障金和一些债券与价格指数挂钩,以防范这种情况。</p>
      <p>即使是预期到的通货膨胀也有成本:<b>菜单成本</b>(调整价格)、<b>皮鞋成本</b>(为少持有现金而花费的精力)和<b>计价单位成本</b>(货币成为不太可靠的衡量标准,扭曲合同和税收)。</p>`,
    cam: { target: [ST.costs - 1.4, 0.4, 0], az: -6, el: 6, dist: 46 }, lit: 'seesaw', look: {}, scene: 'costs',
    fig: "一笔贷款与通货膨胀",
  },
  {
    kicker: '2.6', title: "实际 GDP 与名义 GDP", sub: "剔除价格上涨的影响",
    body: `      <p class="lede"><b>名义GDP</b>按产品生产当年的价格计算产出;<b>实际GDP</b>按基期的价格计算,因此只有产出变化时它才会变化。</p>
      <p><b>GDP平减指数</b>是把二者联系起来的价格指数:</p>
      <div class="eq">GDP平减指数 = 名义GDP ÷ 实际GDP × 100 &emsp; 因此 &emsp; 实际GDP = 名义GDP ÷ 平减指数 × 100</div>
      <p>一个假设的经济体,基期为${M.BASE + 1}(单位:十亿美元):</p>
      ${gdpTable}
      <p>在基期,平减指数为100,实际GDP等于名义GDP。基期之前价格较低,所以实际GDP<i>高于</i>名义GDP;基期之后则低于名义GDP。</p>
      <p>从第3年到第4年,名义GDP增长了${pc(G4)},但实际GDP却<i>下降</i>了${pc(-R4)}:增长全部来自价格上涨。经济增长要用实际值衡量:实际GDP增长率 = (本年 − 上年)÷ 上年。第4年按平减指数计算的通货膨胀率是${pc(M.DEFL[3] / M.DEFL[2] - 1)}。</p>
      <p>除以人口后,五年间人均实际GDP从每人$${$n(PCAP[0])}增加到每人$${$n(PCAP[4])}。</p>`,
    cam: { target: [ST.real - 0.2, 0.2, 0], az: -5, el: 5, dist: 40 }, lit: 'realgdp', look: {}, scene: 'real',
    fig: "名义 GDP 与实际 GDP",
  },
  {
    kicker: '2.7', title: "经济周期", sub: "扩张、顶峰、衰退、谷底",
    body: `      <p class="lede">实际GDP不会平稳增长。它围绕一条长期趋势——<b>潜在产出</b>——上下波动:潜在产出是经济在充分就业时的产出。</p>
      <p><b>经济周期</b>有四个阶段:</p>
      <ul><li><b>扩张</b>:实际GDP上升,失业率下降;</li>
      <li><b>峰值</b>:顶点,扩张在此结束;</li>
      <li><b>衰退</b>(收缩):实际GDP下降,失业率上升;</li>
      <li><b>谷底</b>:底部,复苏从此开始。</li></ul>
      <p>一条常用的经验法则是,实际GDP连续两个季度下降就算衰退。而美国的官方日期则由美国国家经济研究局(NBER)确定,它把衰退定义为“遍及整个经济、持续数月以上的经济活动显著下滑”,除了GDP,还会考察就业、收入和支出。它把2007–09年的衰退定为2007年12月至2009年6月(18个月),把COVID-19衰退定为2020年2月至4月(两个月)。</p>
      <p>在图中的假设经济体里,潜在产出每年增长${M.CY.trend};实际产出围绕它波动。衰退(阴影部分)比扩张短,这与二战以来美国的情况一致。</p>`,
    cam: { target: [ST.cycle - 0.3, -0.4, 0], az: -5, el: 5, dist: 46 }, lit: 'actual', look: {}, scene: 'cycle',
    fig: "围绕趋势的实际 GDP",
  },
  {
    kicker: '2.7', title: "产出缺口与失业", sub: "低于潜在产出,高于潜在产出",
    body: `      <p class="lede"><b>产出缺口</b>是实际GDP减去潜在产出。它的正负号告诉你经济处在周期的哪个位置。</p>
      <p><b>负缺口(衰退缺口)</b>:产出低于潜在产出,图中为红色。资源闲置:周期性失业为正,失业率高于自然失业率。图中谷底时,缺口为潜在产出的 −${pc(-gapAtTrough / 100)},失业率为${d1(uAtTrough)}%。</p>
      <p><b>正缺口(通胀缺口)</b>:产出高于潜在产出,图中为蓝色。劳动力和工厂被使用的强度超出了可持续的水平;失业率低于自然失业率(图中峰值时为${d1(uAtPeak)}%,缺口为 +${pc(gapAtPeak / 100)}),价格往往上涨得更快。</p>
      <p>在充分就业时,缺口为零,失业率等于自然失业率。图中缺口每变动一个百分点,失业率就反向变动${1 / M.OKUN}个百分点,这条粗略的经验法则称为奥肯定律。</p>
      <p>在生产可能性曲线上,存在衰退缺口的经济体位于曲线<b>之内</b>:用现有资源,它本可以生产更多的两种产品。潜在产出的增长(来自更多资源或更好的技术)会使曲线向外移动(第1章)。</p>`,
    cam: { target: [ST.cycle - 0.3, -1.6, 0], az: 5, el: 5, dist: 42 }, lit: 'unemp', look: {}, scene: 'cycle',
    fig: "缺口与失业",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const flowU = s => M.U(s, 'flow');
const lab = s => { const u = M.U(s, 'labor'); return u > M.LAB.quit[1] && u < M.LAB.back[0] ? A4 : B4; };
const tyNow = s => M.tyT(M.U(s, 'types'));
const piNow = s => M.piAt(M.U(s, 'costs'));
const cyNow = s => M.cyT(M.U(s, 'cycle'));
const item = s => { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1); return M.ITEMS[k]; };
export const PLATES = {
  households: { text: "家庭拥有生产要素(劳动、土地、资本、企业家才能)。他们在要素市场出售这些要素的服务,并在产品市场花掉所得收入。", facts: () => [["支出(C)", `$${E.C}十亿`], ["获得的收入", `$${M.INC_SUM}十亿`]] },
  firms: { text: "企业在要素市场雇用要素,并在产品市场出售所生产的东西。它们的收入以工资、租金、利息和利润的形式支付出去。", facts: () => [["最终销售收入", `$${M.GDP}十亿`]] },
  product: { text: "产品市场:向家庭、企业(投资)、政府和外国人出售的商品和服务。", facts: () => [["C + I + G + Xn", `$${M.GDP}十亿`]] },
  factor: { text: "要素(资源)市场:劳动获得工资,土地获得租金,资本获得利息,企业家才能获得利润。", facts: () => M.INCOME.slice(0, 4).map(r => [r[1], `$${r[2]}十亿`]) },
  money: { text: "货币流,沿顺时针方向:支出 → 企业收入 → 要素报酬 → 家庭收入 → 再次支出。", facts: s => [["本年度迄今的支出", `$${$n(flowU(s) * M.GDP)}十亿`], ["全年", `$${M.GDP}十亿`]] },
  real: { text: "实物流,方向相反:商品和服务从企业流向家庭;劳动、土地和资本从家庭流向企业。", facts: () => [["GDP,最终产出的价值", `$${M.GDP}十亿`]] },
  gov: { text: "政府征税、购买商品和服务(G,计入GDP),并支付转移支付(不计入GDP:没有买任何东西)。", facts: () => [['G', `$${E.G}十亿`], ['taxes', `$${M.TAX}十亿`], ['transfers', `$${M.TRANSFER}十亿`]] },
  world: { text: "世界其他地区:出口是外国人对我们产出的支出;进口是我们对他们产出的支出。", facts: () => [["出口 X", `$${E.X}十亿`], ["进口 M", `$${E.M}十亿`], ["净出口", `$${M.XN}十亿`]] },
  chain: { text: "每家企业的售价:灰色是从上一阶段买入的部分(中间产品);红色是它的增加值。", facts: () => M.CHAIN.map((c, i) => [`${c[0]} (${c[1]})`, `售出$${c[2]},增加$${M.VA[i]}`]) },
  vastack: { text: "红色板块叠在一起:各阶段的增加值之和等于最终产品的价格。把所有销售额加起来,会把小麦算上三次。", facts: () => [["增加值", `${M.VA.join(' + ')} = $${M.CHAIN[2][2]}`], ["全部销售额(重复计算)", `$${M.ALL_SALES}`]] },
  spend: { text: "支出法:GDP = C + I + G + (X − M)。", facts: () => [...M.SPEND.map(r => [`${r[0]} ${r[1]}`, `$${r[2]}十亿`]), ['GDP', `$${M.GDP}十亿`]] },
  income: { text: "收入法:支出所支付的各项收入,加上折旧和生产税。", facts: () => [...M.INCOME.map(r => [r[1], `$${r[2]}十亿`]), ['total', `$${M.INC_SUM}十亿`]] },
  belt: { text: "这一年的交易,逐笔来看。只有当一笔交易购买的是本年在本国生产的新的最终产品或服务时,GDP才会把它计入。", facts: s => [['now', item(s)[0]], ['verdict', item(s)[1] ? 'counted' : "不计入"]] },
  bin: { text: "计入GDP的:按市场价格计算的新的最终产品和服务,无论买方是谁:家庭(C)、企业(I)、政府(G)还是外国人(X)。", facts: () => M.ITEMS.filter(i => i[1]).map(i => [i[0], i[2]]) },
  left: { text: "GDP 不计入的内容,各有原因。", facts: () => M.ITEMS.filter(i => !i[1]).map(i => [i[0], i[2]]) },
  adults: { text: "16 岁及以上的非机构平民人口:即调查所分类的人群。每个小人代表 2 百万人(假设数据)。", facts: () => [['adults', `${P.pop * P.per} million`]] },
  nilf: { text: "非劳动力:没有工作,也没在找工作。包括学生、退休者、家庭主妇(夫)和丧失信心的工人。", facts: s => [['people', `${(P.pop - lab(s).lf) * P.per} million`]] },
  employed: { text: "就业者:在调查周内有偿工作至少一小时,或有工作但暂时缺勤。兼职工人也算就业。", facts: () => [['people', `${P.emp * P.per} million`]] },
  unemployed: { text: "失业者:没有工作、可以上班,并在过去四周内积极找过工作(或处于临时解雇状态)。不要求领取失业救济金。", facts: s => { const l = lab(s); return [['unemployed', `${l.lf - P.emp} of ${l.lf}`], ["失业率", pc(l.rate)], ["劳动参与率", pc(l.lfpr, 0)]]; } },
  kinds: { text: "摩擦性(深色):在两份工作之间,正在求职。结构性(浅色):技能或地点与岗位不匹配。二者合起来就是自然失业率。", facts: () => [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`]] },
  natural: { text: "自然失业率:摩擦性失业加结构性失业,即充分就业和潜在产出时的失业率。", facts: () => [["自然失业率", `${M.NATURAL.toFixed(1)}%`]] },
  cyclical: { text: "周期性失业:实际失业率减去自然失业率。衰退时为正(红色),繁荣时为负(蓝色)。", facts: s => { const t = tyNow(s); return [['year', t.toFixed(1)], ["失业率", `${M.urate(t).toFixed(1)}%`], ['cyclical', `${sgn(M.cyc(t), 1)} points`]]; } },
  stack: { text: "当前的失业率,以堆叠形式显示:摩擦性 + 结构性 + 周期性。周期性为负时,从顶部切掉一块(蓝色)。", facts: s => { const t = tyNow(s); return [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`], ['cyclical', `${sgn(M.cyc(t), 1)}%`], ['total', `${M.urate(t).toFixed(1)}%`]]; } },
  base: { text: "按基期价格计算的一篮子商品(蓝色)。它的成本就是衡量的标尺:指数为100。", facts: () => [...M.BASKET.map(b => [b[0], `$${$n(b[1][0])}`]), ['cost', `$${$n(M.COST[0])}`]] },
  year2: { text: "同一篮商品,按第2年的价格计算。", facts: () => [['cost', `$${$n(M.COST[1])}`], ['CPI', `${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}`], ["相对第1年的通货膨胀", pc(M.INFL[1])]] },
  year3: { text: "同一篮子商品按第3年的价格计算。汽油变便宜了,但整篮商品的价格并没有下降。", facts: () => [['cost', `$${$n(M.COST[2])}`], ['CPI', M.CPI[2].toFixed(0)], ["相对第2年的通货膨胀", pc(M.INFL[2], 2)]] },
  baseline: { text: "基期成本横向画出:每一年的指数都是该年成本除以这个成本,再 × 100。", facts: () => [["基期成本", `$${$n(M.COST[0])}`], ['index', '100']] },
  rline: { text: "这笔贷款的实际利率:名义利率减去实际通货膨胀率。通胀每高一个百分点,实际利率就减少一个百分点。", facts: s => { const p = piNow(s); return [["实际通货膨胀", `${p.toFixed(1)}%`], ["实际利率", `${sgn(M.realRate(p), 1)}%`], ["还款额,按今天的美元计", `$${$n(M.repaidReal(p))}`]]; } },
  zones: { text: "预期实际利率是横穿图中的那条线。通胀高于预期的2%时,实际利率低于该线(借款人受益,红色);低于2%时,实际利率高于该线(贷款人受益,蓝色)。", facts: () => [["预期实际利率", `${M.EXP_REAL}%`]] },
  seesaw: { text: "贷款人(蓝色)和借款人(红色):从通胀意外中获益的一方上升。", facts: s => { const p = piNow(s); return [["实际通胀 − 预期通胀", `${sgn(p - L.pe, 1)} points`], ['gains', Math.abs(p - L.pe) < 0.05 ? 'neither' : p > L.pe ? 'borrower' : 'lender']]; } },
  nominal: { text: "名义GDP:每年的产出按当年价格计算。它随产出和价格上升而上升。", facts: () => M.YEARS.map((y, i) => [`year ${y}`, `$${d1(M.NOM[i])}十亿`]) },
  realgdp: { text: "实际GDP:名义GDP ÷ 平减指数 × 100,即每年的产出按基期价格计算。", facts: () => M.YEARS.map((y, i) => [`year ${y}`, `$${M.REAL[i]}十亿(平减指数${M.DEFL[i]})`]) },
  baseyear: { text: "基期:平减指数为100,所以名义GDP和实际GDP相等。", facts: () => [["基期", `${M.BASE + 1}`], ['GDP', `$${M.REAL[M.BASE]}十亿`]] },
  potential: { text: "潜在产出:失业率处于自然失业率时的实际GDP。它随资源和技术的增长而增长。", facts: s => [['now', d1(M.potential(cyNow(s)))]] },
  actual: { text: "实际GDP,围绕趋势波动:扩张到峰值,衰退到谷底,然后再次扩张。", facts: s => { const t = cyNow(s); return [['year', t.toFixed(1)], ["实际 GDP", d1(M.actual(t))], ['phase', M.phaseAt(t)]]; } },
  gaps: { text: "产出缺口 = 实际产出 − 潜在产出。红色为负:衰退缺口。蓝色为正:通胀缺口。", facts: s => { const t = cyNow(s); return [['gap', `${M.gapPct(t) < 0 ? '−' : '+'}${Math.abs(M.gapPct(t)).toFixed(1)}%(占潜在产出)`]]; } },
  recessions: { text: "每次衰退从一个峰值持续到下一个谷底。", facts: () => [['peak', `year ${M.PEAK.t.toFixed(1)}`], ['trough', `year ${M.TROUGH.t.toFixed(1)}`]] },
  unemp: { text: "失业率与产出反向变动:产出低于潜在产出时,失业率高于自然失业率(灰线);产出高于潜在产出时,则低于自然失业率。", facts: s => { const t = cyNow(s); return [['unemployment', `${M.ucyc(t).toFixed(1)}%`], ["自然失业率", `${M.NATURAL.toFixed(1)}%`]]; } },
};
