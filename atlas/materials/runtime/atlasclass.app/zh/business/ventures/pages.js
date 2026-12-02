// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js. Kestrel Bottles and every other business, town, survey and score here are
// hypothetical, made up to teach with.
import * as M from './model.js';
import { ST } from './world.js';

const $ = M.usd, pc = v => `${Math.round(100 * v)}%`, sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const K = M.CO;
const scoreTable = tbl(['factor', M.TOWNS[0], M.TOWNS[1]], [...M.SCORES.map(r => [r.f, `${sgn(r.a)} (${r.why[0]})`, `${sgn(r.b)} (${r.why[1]})`]), ["<b>合计</b>", `<b>${sgn(M.TOTAL[0])}</b>`, `<b>${sgn(M.TOTAL[1])}</b>`]]);
const orgTable = tbl(['', 'revenue', 'costs', "利润或盈余"], M.ORGS.map((o, i) => [`<b>${o.k}</b>`, $(o.rev), $(o.cost), $(M.PROFIT[i])]));
const ethicsTable = tbl(['stakeholder', ...M.OPTIONS.map((o, i) => (i ? "悄悄出售" : 'recall'))], [...M.STAKE.map((k, i) => [`${k.k} (${k.in ? 'internal' : 'external'})`, ...M.OPTIONS.map(o => sgn(o.v[i]))]), ["<b>合计</b>", ...M.NET.map(v => `<b>${sgn(v)}</b>`)]]);
const formTable = tbl(['', "谁做决定", "所有者承担个人责任吗？", "获得资金的渠道"], M.FORMS.map(f => [`<b>${f.k}</b>`, f.control, f.shield ? 'no' : 'yes', f.funding >= 5 ? 'greatest' : 'limited']));
const supplierTable = tbl(['', "每个瓶盖的价格", "次品率", "交货周期", "主要风险"], M.SUPPLIERS.map(s => [`<b>${s.k}</b>`, $(s.cost), `${s.defect}%`, `${s.lead} days`, s.risk]));
const makeTable = tbl(['', "每天的水瓶数", "每月", "每个水瓶的成本"], M.MAKE.map(m => [`<b>${m.k}</b>`, m.per.toLocaleString('en-US'), (m.per * M.DAYS).toLocaleString('en-US'), $(m.cost)]));
const SB = M.SCALE.before, SA = M.SCALE.after;

export const PAGES = [
  {
    kicker: "第1章", title: "企业、竞争与新点子", sub: "从一个问题到一家企业",
    body: `
      <p class="lede">每一家企业，从街角小店到跨国公司，都始于一个想法，只有通过销售能解决顾客问题、满足顾客需要或欲望的产品才能生存下去。</p>
      <p>本章沿着这条路径展开：什么是企业，它如何创造价值；市场如何运作，企业如何在其中竞争；使市场有吸引力或有风险的外部力量；新想法从哪里来，如何检验；指导决策的愿景、目标和道德规范；企业如何组织；以及它如何制造和交付产品。</p>
      <p>课程的<b>商业画布项目</b>（Business Canvas Project）贯穿第 1–4 单元，要求你围绕六个组成部分开发自己的产品创意：${M.CANVAS.slice(0, -1).join(', ').toLowerCase()}和${M.CANVAS.at(-1).toLowerCase()}。图中把第 1 单元的七项成果逐一放到画布上。考试当天，第一道自由回答题要求你推介这个产品，并用自己的证据为它辩护。</p>
      <p>一个贯穿全章的例子：<b>${K}</b>，一家假设的初创公司，为学生制造防漏的保温水瓶。</p>`,
    cam: { target: [ST.canvas, 0, 0.8], az: 0, el: 58, dist: 60 }, lit: 'cards', look: {}, scene: 'canvas',
    fig: "商业画布，第 1 单元",
  },
  {
    kicker: '1.1', title: "什么是企业？", sub: "顾客、消费者与问题—方案匹配",
    body: `
      <p class="lede"><b>企业</b>是生产和分销<b>产品</b>的组织：产品可以是商品、服务，或两者兼有。它可以是任何规模，按地理覆盖范围、员工人数或收入来衡量，既可以面对面服务顾客，也可以通过线上服务。</p>
      <p><b>顾客</b>是购买商品或服务的个人或企业。<b>消费者</b>是使用它的个人，不论是否由他购买。图中，${M.BUYER.customer}买了一个 ${K} 水瓶，${M.BUYER.consumer}把它带去学校：家长是顾客，孩子是消费者。</p>
      <p>企业寻找顾客的问题、需要和欲望，称为<b>市场机会</b>，并开发商品和服务来满足它们。能回应这一机会的产品就实现了<b>问题—方案匹配</b>。</p>
      <p>没有哪家企业能满足所有潜在顾客。它必须选择聚焦哪些问题、需要和欲望，以及服务哪些顾客。${K}权衡了 3 个群体：</p>
      <ul>${M.GROUPS.map(g => `<li><b>${g.k}</b>: ${g.need}${g.served ? "（它选择的群体）" : ''};</li>`).join('')}</ul>
      <p>它选了第一个群体，因为它的防漏瓶盖能解决这个群体的问题，其余的留给竞争对手。</p>`,
    cam: { target: [ST.fit - 0.4, 1.2, 0.6], az: 0, el: 20, dist: 82 }, lit: 'target', look: {}, scene: 'fit',
    fig: "选择服务谁",
  },
  {
    kicker: '1.1', title: "价值创造与价值获取", sub: "价值、价格与成本",
    body: `
      <p class="lede"><b>价值</b>是产品对顾客的价值或益处。创造价值和获取价值是两回事。</p>
      <p>当企业提供的产品回应了顾客的问题、需要和欲望时，就发生了<b>价值创造</b>。书本保持干燥的学生得到了值得付钱的东西。</p>
      <p>当企业能向顾客收取高于生产成本的价格时，就发生了<b>价值获取</b>。图中叠放了一个 ${K} 水瓶（假设数据）：</p>
      <ul>
        <li>生产成本为 ${$(M.VAL.cost)}（灰色）；</li>
        <li>售价为 ${$(M.VAL.price)}，所以企业每个水瓶获取 ${$(M.VAL.price)} − ${$(M.VAL.cost)} = <b>${$(M.CAPTURE)}</b>（红色）；</li>
        <li>一位典型顾客认为它值 ${$(M.VAL.worth)}，所以顾客保留了高于价格的价值 ${$(M.VAL.worth)} − ${$(M.VAL.price)} = ${$(M.KEEP)}（蓝色）。</li>
      </ul>
      <p>企业可能创造了价值却没能获取价值：一款顾客喜爱、但制造成本高于顾客愿意支付的价格的产品，创造了价值，却没有获取任何价值。提价能获取更多，但只有在顾客仍然认为产品的价值高于其付出时才行。</p>`,
    cam: { target: [ST.value + 1.6, 4.4, 0], az: -8, el: 8, dist: 40 }, lit: 'capture', look: {}, scene: 'value',
    fig: "一个水瓶的价值",
  },
  {
    kicker: '1.2', title: "市场与市场价格", sub: "买卖双方的自愿交换",
    body: `
      <p class="lede">企业在<b>市场</b>中运作，市场可以是本地的、区域的或全球的。市场是企业（卖方）与顾客（买方）互动的任何实体或虚拟空间。</p>
      <p>市场中的交换是<b>自愿的</b>：没有人必须买或卖。每笔交易为卖方带来<b>收入</b>，也为买方创造价值，买方得到了他们需要或想要的产品。</p>
      <p>卖方追求更高的价格以赚取利润；买方追求更低的价格以节省开支。在<b>竞争性市场</b>中，这两种压力相遇，往往会形成<b>通行的市场价格</b>。</p>
      <p>图中是一个假设的农贸市场，卖草莓，一品脱一盒。卖方开价 ${M.ASKS.map(a => $(a)).join(', ')}；买方出价 ${M.OFFERS.map(a => $(a)).join(', ')}。开价远高于其他人的卖方一件也卖不出去，出价远低于其他人的买方什么也买不到，所以要价下降、出价上升，直到交易大约在 <b>${$(M.PRICE)}</b> 成交。</p>
      <p>经济学把这种相遇画成供给曲线和需求曲线；画这些图超出了本考试的范围，考试要求你用文字解释这种相互作用。</p>`,
    cam: { target: [ST.market + 0.6, 3.9, 0], az: 0, el: 8, dist: 48 }, lit: 'price', look: {}, scene: 'market',
    fig: "价格的形成",
  },
  {
    kicker: '1.2', title: "竞争优势", sub: "市场的竞争程度，以及企业如何在其中取胜",
    body: `
      <p class="lede"><b>竞争优势</b>是胜过<b>竞争对手</b>（同一市场中的其他企业）的能力。它带来更大的<b>市场份额</b>，并可能带来更大的利润。</p>
      <p>各市场的竞争程度不同，取决于竞争企业和产品的数量、企业在多大程度上创造<b>差异化产品</b>（具有显著特征），以及竞争对手以更低的价格提供相同或类似产品有多容易。这种竞争程度决定了企业采用哪些战略。图中让一家新公司闯入 4 个市场：</p>
      <ul>
        <li><b>大宗商品。</b>许多农产品和其他大宗商品的市场往往竞争激烈：小麦就是小麦。那里的企业通过尽可能高效地生产来寻求优势，以便收取尽可能低的价格。</li>
        <li><b>差异化的对手。</b>当产品各不相同时，企业向顾客表明自己的产品更优越：质量更高、功能独特、客户服务更好、价格更低或营销更有效。</li>
        <li><b>进入壁垒。</b>企业可以设置或加强障碍，使新公司难以竞争：${M.BARRIERS.slice(0, -1).join(', ')}和${M.BARRIERS.at(-1)}。例如，美国实用专利通常自申请日起有效 ${M.PATENT_YEARS} 年。</li>
        <li><b>垄断。</b>只有一家企业生产独特商品或服务的市场没有竞争。垄断者不必为争夺顾客而竞争，还可能通过维持进入壁垒来保护自己的地位。</li>
      </ul>`,
    cam: { target: [ST.compete, 1.0, 1.2], az: 0, el: 32, dist: 92 }, lit: 'entrant', look: {}, scene: 'compete',
    fig: "四个市场，一个进入者",
  },
  {
    kicker: '1.3', title: "PESTEL 因素", sub: "作用于每家企业的 6 种外部力量",
    body: `
      <p class="lede"><b>PESTEL 因素</b>是政治、经济、社会、技术、环境和法律方面的力量，它们塑造商业格局，并决定在某个市场中哪几类企业能够生存。图中依次对${K}施加每一种力量，蓝色代表机会，红色代表威胁。</p>
      <ul>
        <li><b>政治</b>：政策和政治动态，例如贸易政策、税收和补贴、强制要求、禁令和政治稳定性。它们鼓励某些活动，抑制另一些：补贴和强制要求支持某项活动，禁令限制它，税收为政府提供资金，也可能限制被征税的事物。（${cap(M.PESTEL[0].ex)}。）</li>
        <li><b>经济</b>：经济稳定性、家庭收入、通货膨胀、失业和利率。经济的稳定性和表现决定消费者、企业和政府花多少钱、花在哪里。大多数企业在强劲、稳定的经济中表现最好，但有些企业通过满足疲软经济中的需求而兴旺，比如折扣店和维修店。（${cap(M.PESTEL[1].ex)}。）</li>
        <li><b>社会</b>：社会和文化的趋势，例如人口结构、文化规范、生活方式趋势和人口增长。消费型企业靠满足由这些趋势塑造的需要和欲望而生存。（${cap(M.PESTEL[2].ex)}。）</li>
        <li><b>技术</b>：互联网接入、自动化生产和创新的速度。生产、分销以及与顾客沟通的系统取决于可用的技术。（${cap(M.PESTEL[3].ex)}。）</li>
        <li><b>环境</b>：地理、获取可再生和不可再生资源的途径、废弃物管理政策以及消费者的环境观念。气候、资源和自然灾害会制约生产和分销，顾客的观念则影响他们买什么。（${cap(M.PESTEL[4].ex)}。）</li>
        <li><b>法律</b>：就业、消费者保护、健康与安全、环境、知识产权和反垄断方面的法律。它们改变运营成本，并决定某些经营活动是否合法。（${cap(M.PESTEL[5].ex)}。）</li>
      </ul>`,
    cam: { target: [ST.pestel, 0.5, 1.0], az: 0, el: 50, dist: 50 }, lit: 'factors', look: {}, scene: 'pestel',
    fig: "作用于一家企业的六种力量",
  },
  {
    kicker: '1.3', title: "用 PESTEL 评估市场", sub: "吸引力、风险与职业",
    body: `
      <p class="lede">企业用 <b>PESTEL 框架</b>评估市场机会：找出对其产品或想法重要的因素，并评估每个因素如何使市场更有吸引力或风险更大。</p>
      <p>如果一个市场的 PESTEL 因素与企业的商业模式相符，企业就更可能进入：商业模式包括它的资源、生产流程以及潜在顾客。科技企业寻找廉价的高速互联网和电力；从农场到餐桌的餐厅寻找看重本地种植食物的顾客。图中为这样一家餐厅给两个假设的小镇打分，从 −2（风险）到 +2（有吸引力）：</p>
      ${scoreTable}
      <p>${M.TOWNS[0]}得 ${sgn(M.TOTAL[0])}，${M.TOWNS[1]}得 ${sgn(M.TOTAL[1])}：对这家餐厅来说，${M.TOWNS[1]}更富裕的顾客不如附近的农场和想吃本地食物的食客重要。换一家企业，对这两个小镇的权衡会不同。</p>
      <p>这些因素也影响<b>职业</b>。一个地方有哪些工作，取决于那里有哪些企业能够生存。当 PESTEL 因素变化时，格局和工作也随之变化：经济衰退时，有些员工会被裁员。变化还可能搞垮已在市场中的企业，方式是改变顾客的需要、欲望或购买能力，改变它所依赖的生产和分销系统，或改变它获取资源的途径。</p>`,
    cam: { target: [ST.score - 0.4, 1.0, 0], az: 0, el: 4, dist: 40 }, lit: 'totals', look: {}, scene: 'score',
    fig: "PESTEL 评分卡",
  },
  {
    kicker: '1.4', title: "商业创意从哪里来", sub: "创业者、风险与回报",
    body: `
      <p class="lede"><b>创业者</b>是开创新企业并承担其风险和潜在回报的人。</p>
      <p>创业者和现有企业通过几种方式产生新产品创意：观察、访谈和调查潜在顾客以发现需要；投资于市场和技术研究以发现市场空白；以及通过实验开发新能力。</p>
      <p>把新产品推向市场是<b>有风险的</b>。它需要财力、物力和人力资源，这些都要花钱，而且没有任何保证产品能带来足够的收入来覆盖这些成本，更不用说利润了。${K}的启动（假设数据）需要：</p>
      <ul>${M.LAUNCH.map(r => `<li><b>${r.k}</b>资源：${r.what}，${$(r.v)}；</li>`).join('')}</ul>
      <p>这样在第一笔销售之前就要 ${$(M.FIXED)}。每个以 ${$(M.VAL.price)} 卖出的水瓶，扣除 ${$(M.VAL.cost)} 的生产成本后剩 ${$(M.MARGIN)}，所以必须卖出 ${M.COVER} 个水瓶才能覆盖启动成本。图中演示了两个第一年：卖出 ${M.CASES[0].units} 个水瓶赚得 ${$(M.result(M.CASES[0].units))} 的利润；卖出 ${M.CASES[1].units} 个则让企业亏欠 ${$(-M.result(M.CASES[1].units))}。</p>
      <p>为什么要冒这个风险？为了赚取${M.INCENTIVES[0]}的潜力、${M.INCENTIVES[1]}，或${M.INCENTIVES[2]}。</p>`,
    cam: { target: [ST.risk + 1.0, 3.6, 0], az: 0, el: 4, dist: 36 }, lit: 'gap', look: {}, scene: 'risk',
    fig: "启动成本对比销售额",
  },
  {
    kicker: '1.4', title: "设计思维", sub: "先验证问题，再验证产品",
    body: `
      <p class="lede"><b>创业设计思维流程</b>从顾客出发，而不是从产品出发。图中的标记沿循环走一圈。</p>
      <ol>
        <li><b>识别并验证问题。</b>观察、访谈或调查潜在顾客。这里的验证是指收集证据，证明这个问题、需要或欲望确实存在，可以被清楚地界定，而且被多位潜在顾客所经历。${K}的创始人访谈了 ${M.INTERVIEW.n} 名把水瓶放在书包里的学生；其中 ${M.INTERVIEW.yes} 人（${pc(M.share(M.INTERVIEW))}）在过去一个月里漏过一次水，高于她的假设所要求的 ${pc(M.INTERVIEW.bar)}。</li>
        <li><b>开发解决方案。</b>头脑风暴、画草图并制作产品创意的原型。</li>
        <li><b>验证创意</b>，方法是收集对<b>最小可行产品</b>（MVP）的早期反馈：MVP 是创意最简单的版本，只含核心功能。它可以是一张草图、一段描述或一个模型。Kestrel 向 ${M.MVP.n} 名学生展示了${M.MVP.what}；其中 ${M.MVP.yes} 人（${pc(M.share(M.MVP))}）表示愿意以 ${$(M.VAL.price)} 购买，高于它所希望的 ${pc(M.MVP.bar)}。</li>
      </ol>
      <p>每一步都是一次<b>假设检验</b>：一个主张、收集到的证据和一项决定。如果报告漏水的学生少于 ${pc(M.INTERVIEW.bar)}，这个问题就没有得到验证，创始人就得回到循环的起点。商业画布项目要求同样的证据，考试也要求你解释它。</p>`,
    cam: { target: [ST.design, 0.8, 0.6], az: 0, el: 44, dist: 44 }, lit: 'loop', look: {}, scene: 'design',
    fig: "设计思维循环",
  },
  {
    kicker: '1.5', title: "价值观、核心竞争力、愿景与使命", sub: "什么在指引企业的选择",
    body: `
      <p class="lede"><b>核心价值观</b>是指引个人或企业行动的决定性信念和原则：例如${M.VALUES.join(', ')}。企业传达这些价值观，使员工与共同的目标保持一致，并引导决策者选择与这些信念相符的行动方案。</p>
      <p><b>核心竞争力</b>是使个人或企业胜过对手并取得竞争优势的能力、技能和专长：例如${M.COMPETENCIES.join(', ')}。企业在决定追求哪些机会、如何分配资源来满足顾客需要时会考虑它们。图中，${K}擅长${M.COMPETENCIES[M.OWN[0]]}和${M.COMPETENCIES[M.OWN[1]]}，打开了依托这些优势的门，而放弃了${M.OPPS[1].k}。</p>
      <p>个人也一样：你自己的价值观和核心竞争力会影响你追求什么样的教育、职业和工作。</p>
      <p><b>愿景声明</b>是对企业核心价值观和期望的简明描述。<b>使命声明</b>描述企业做什么，以及如何实现其长期目标。Kestrel 的（假设）：</p>
      <ul><li>愿景：“${M.VISION}”</li><li>使命：“${M.MISSION}”</li></ul>
      <p>这两条声明告诉员工和经理，应当指引他们决策的长期目标和价值观，使他们有共同的目标感。它们也告诉潜在顾客和投资者，这家企业代表什么。</p>`,
    cam: { target: [ST.values - 1.0, 1.0, 3.2], az: 0, el: 42, dist: 56 }, lit: 'opps', look: {}, scene: 'values',
    fig: "价值观、核心竞争力、机会",
  },
  {
    kicker: '1.5', title: "目标：利润与宗旨", sub: "企业、社会企业、非营利组织",
    body: `
      <p class="lede">企业力求获得并增加利润，履行其既定的使命和目标，并在长期内保持竞争力和生存能力。利润是收入减去成本，所以企业可以通过提高收入、降低成本或两者兼施来改善利润。</p>
      <p>图中比较了 3 个组织一年的情况（假设数据）：</p>
      ${orgTable}
      <ul>
        <li><b>企业</b>把利润留给所有者。当${K}把成本削减 ${$(M.LIFT)} 时，它的利润从 ${$(M.PROFIT[0])} 升到 ${$(M.PROFIT[0] + M.LIFT)}；把收入提高同样的金额，效果也一样。</li>
        <li><b>社会企业</b>在获取利润的同时追求一个社会目标。它对某个社会挑战的影响可以通过其产品、运营或财务模式实现：这里是${M.ORGS[1].who}。</li>
        <li><b>非营利组织</b>服务于公共利益，而不是为所有者赚取利润。依法，任何盈余（超过成本的收入）都必须再投资于该组织。非营利组织往往依靠拨款和捐款：${M.NP_SOURCES.map(([k, v]) => `${$(v)} in ${k}`).join(', ')}构成了这家食物银行的 ${$(M.ORGS[2].rev)}。</li>
      </ul>`,
    cam: { target: [ST.goals + 0.2, 4.2, 0], az: 0, el: 4, dist: 46 }, lit: 'profit', look: {}, scene: 'goals',
    fig: "三类目标",
  },
  {
    kicker: '1.6', title: "商业道德", sub: "鼓励道德行为；面对两难处境",
    body: `
      <p class="lede">不道德的行为，例如伪造或隐瞒信息、滥用公司财产，或伤害员工或顾客，可能发生在企业的每个层级。<b>激励结构</b>可能诱使人们不道德地为自己谋取利益：只按销售额发放的奖金，可能奖励隐瞒产品缺陷的行为。</p>
      <p>企业通过<b>行为准则</b>、道德准则培训、对违反道德行为的内部后果以及以身作则的领导者来鼓励道德行为。道德的做法还能吸引顾客和员工，建立品牌忠诚度，而企业如何应对不道德行为或两难处境，会影响它与顾客和员工的关系、公众形象和利润。</p>
      <p>当透明、公平或同理心等核心价值观与另一种价值观或企业目标发生冲突时，就出现了<b>道德两难</b>。${K}（假设）发现一批 ${M.LIDS.n.toLocaleString('en-US')} 个瓶盖中有 1/${1 / M.LIDS.bad} 有缺陷：大约 ${M.BAD} 个水瓶会漏水。更换每一个瓶盖要花 ${$(M.RECALL)}。</p>
      <p>领导者要权衡每种应对方式对<b>内部利益相关者</b>（直接参与企业运营、决策和结果的人：所有者、经理、员工）和<b>外部利益相关者</b>（企业之外、与其决策有切身利益关系的人：顾客、政府机构、社区成员）的影响，以及对其声誉和文化的影响。一种方法是权衡每个群体的收益和成本，选择总收益最大或总伤害最小的应对方式：</p>
      ${ethicsTable}
      <p>另一种方法是选择与企业的愿景和目标最一致的应对方式。在这里，两种方法都指向召回。</p>`,
    cam: { target: [ST.ethics - 2.4, 2.0, 0], az: 0, el: 12, dist: 66 }, lit: 'weigh', look: {}, scene: 'ethics',
    fig: "权衡一个两难处境",
  },
  {
    kicker: '1.7', title: "企业组织形式", sub: "控制权、责任与资金",
    body: `
      <p class="lede">企业组织的主要类型有<b>独资企业</b>、<b>合伙企业</b>、<b>有限责任公司</b>（LLC）和<b>公司</b>。</p>
      ${formTable}
      <ul>
        <li>以独资企业、合伙企业或 LLC 的形式组织时，所有者保有对决策和利润的控制权。但这些企业获得资金的渠道较少，这可能限制它们的发展规模。</li>
        <li>独资经营者和合伙人要对企业的所有债务和义务承担<b>个人责任</b>：债权人可以追索他们自己的储蓄和财产。以 LLC 形式组织则可以避免这种个人责任。图中，一笔债务（红色）会波及所有者，除非有限责任的屏障（蓝色）将它挡住。</li>
        <li>当企业成为公司时，其所有者把决策控制权交给<b>股东</b>和选举产生的<b>董事会</b>。公司通常获得资金的渠道最多，发展空间最大，而且控制利润并对债务负责的是公司本身，而不是各个所有者。</li>
      </ul>
      <p>独资企业、合伙企业或 LLC 的所有者从企业的利润中获得收入，因此也承担其风险。</p>`,
    cam: { target: [ST.forms + 0.6, 1.0, 1.0], az: 0, el: 30, dist: 90 }, lit: 'shield', look: {}, scene: 'forms',
    fig: "谁承担责任",
  },
  {
    kicker: '1.7', title: "角色与部门", sub: "从身兼数职到组织结构图",
    body: `
      <p class="lede"><b>独资经营者</b>对企业的每个部分负主要责任，可能扮演许多角色：${M.HATS.join(', ')}。<b>合伙人</b>分担这份责任，也扮演许多角色，通常按每位合伙人的长处和兴趣来分工。</p>
      <p>随着企业成长，它需要更多具备特定技能的员工，许多企业把角色组织成<b>专业部门</b>（或团队）。<b>高层管理者</b>，如首席执行官，负责整体愿景、运营、战略和业绩；<b>经理</b>领导各部门并向他们汇报；在公司中，高层管理者向董事会和股东汇报。各部门在自己的职能领域积累专长，这有助于企业高效而有效地满足顾客的需要：</p>
      <ul>${M.DEPTS.map(d => `<li><b>${cap(d.k)}</b>: ${d.does}.</li>`).join('')}</ul>
      <p>更确切地说，销售与营销吸引并留住顾客；研发进行创新，以更好地满足他们的需要；运营负责制造商品或开发服务并把它们送到顾客手中的技术流程；会计监控财务健康状况；财务建议改善业绩的战略；人力资源确保员工队伍具备生产、营销、销售产品和管理资金所需的知识、技能和能力。</p>
      <p>当外包某项职能可能提高效率或降低成本时，企业可以把它<b>外包</b>给另一家企业，例如当它缺少具备合适技能的员工，或者自己的人工成本很高时。${K}${M.OUTSOURCE}。</p>`,
    cam: { target: [ST.org - 0.8, 3.0, 0], az: 0, el: 8, dist: 70 }, lit: 'depts', look: {}, scene: 'org',
    fig: "组织在成长",
  },
  {
    kicker: '1.8', title: "生产流程", sub: "手工生产还是大规模生产",
    body: `
      <p class="lede">企业为生产和分销其商品和服务建立流程。制造商品的企业在两大类流程中做选择。</p>
      <ul>
        <li><b>手工流程</b>需要熟练的劳动力和对细节的关注。</li>
        <li><b>大规模生产流程</b>通常使用技术、装配线和机器来生产更大数量的商品。</li>
      </ul>
      <p>图中把这两种流程并排放在一起，以${K}为例（假设数据，每月 ${M.DAYS} 个工作日）：</p>
      ${makeTable}
      <p>在选择流程时，企业要权衡顾客的优先考虑（质量、价格、定制）、自己的核心竞争力以及竞争格局。想要刻字的、独一无二的礼物的顾客，可能愿意为手工水瓶付 ${$(M.MAKE[0].cost)} 或更多；在网上比价的学生想要的是大规模生产才使之成为可能的 ${$(M.VAL.price)} 水瓶，每个成本 ${$(M.MAKE[1].cost)}。</p>`,
    cam: { target: [ST.make + 0.5, 1.2, 0], az: 0, el: 22, dist: 70 }, lit: 'line', look: {}, scene: 'make',
    fig: "手工与大规模生产",
  },
  {
    kicker: '1.8', title: "供应链", sub: "从原材料到顾客",
    body: `
      <p class="lede"><b>供应链</b>连接生产和分销一件产品所涉及的每一个人，从获取原材料到把它交给最终顾客。它可以是本地的、区域的或全球的。</p>
      <p>对<b>商品</b>来说，原材料和零部件（如电脑芯片，或 Kestrel 的钢材和瓶盖）被获取并运送到制造工厂，由工人和设备把它们制成成品。这些成品可能送到仓库，然后是配送中心或零售店，再送到顾客手中。图中的这笔订单需要 ${M.TRANSIT} 天（假设数据）。对<b>服务</b>来说，企业要获得当面或线上提供服务所需的员工、资源和交付系统。</p>
      <p>在选择供应商时，企业要权衡成本、质量、效率、便利性和风险。自然灾害、政治不稳定、资源短缺、生产失误以及供应商的声誉，都可能延误交货或提高成本，威胁竞争优势和利润：图中，${M.DELAY.what}，使时间增加了 ${M.DELAY.days} 天。</p>
      ${supplierTable}
      <p>企业的竞争优势战略决定了它的供应链：</p>
      <ul>
        <li><b>低价</b>：大规模生产和为降低成本而建的供应链，使用更便宜的资源和更高效的流程。有些企业会<b>扩大规模</b>，建立新的、产能更高或更高效的供应链，使收入的增长超过成本的增长。Kestrel 的新生产线使收入从 ${$(SB.rev)} 增至 ${$(SA.rev)}（增加 ${$(SA.rev - SB.rev)}），而成本增加 ${$(SA.cost - SB.cost)}。</li>
        <li><b>高质量</b>，通过手工或大规模生产实现：高质量的资源和生产方法，例如供应商 B 较低的次品率。</li>
        <li><b>进入壁垒</b>：排他或限制性协议，例如不得把该零件卖给竞争对手的供应商，或不得陈列竞争对手产品的零售商。</li>
      </ul>`,
    cam: { target: [ST.chain, 1.4, 1.0], az: 0, el: 24, dist: 84 }, lit: 'parcel', look: {}, scene: 'chain',
    fig: "商品的供应链",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const C = s => M.clk(s);
export const PLATES = {
  canvas: { text: "商业画布项目的六个组成部分。课程的第 1–4 单元逐单元填写它们。", facts: () => M.CANVAS.map((k, i) => [`${i + 1}`, k]) },
  cards: { text: "第 1 单元的成果，各自放在对应的组成部分上。", facts: s => { const d = M.DELIV[M.delivNow(s.reduced ? M.CANVAS_STILL : s.c).k]; return [['now', d.k], ['component', M.CANVAS[d.on]], ['topic', d.topic]]; } },
  groups: { text: "企业没有选择服务的潜在顾客，各有各的问题。", facts: () => M.GROUPS.slice(1).map(g => [g.k, g.need]) },
  target: { text: "企业选择的顾客：他们的问题正是其产品要解决的问题。", facts: () => [['who', M.GROUPS[0].k], ['problem', M.GROUPS[0].need]] },
  bottle: { text: `${M.CO}的产品：一款防漏保温水瓶（假设）。`, facts: () => [['price', $(M.VAL.price)], ["生产成本", $(M.VAL.cost)]] },
  buyer: { text: "顾客购买；消费者使用。这里他们是不同的人。", facts: () => [['customer', M.BUYER.customer], ['consumer', M.BUYER.consumer]] },
  cost: { text: "企业生产一个水瓶要花的成本。", facts: () => [['cost', $(M.VAL.cost)]] },
  capture: { text: "获取的价值：高于生产成本的那部分价格。", facts: () => [['price', $(M.VAL.price)], ['cost', $(M.VAL.cost)], ['captured', $(M.CAPTURE)]] },
  keep: { text: "顾客在所付之外得到的价值。", facts: () => [['worth', $(M.VAL.worth)], ['price', $(M.VAL.price)], ['kept', $(M.KEEP)]] },
  scale: { text: "每个水瓶的美元数，在成本、价格和价值处标刻度。", facts: () => [['cost', $(M.VAL.cost)], ['price', $(M.VAL.price)], ['worth', $(M.VAL.worth)]] },
  ladder: { text: "一品脱草莓的价格，每格 1 美元（假设数据）。", facts: () => [] },
  sellers: { text: "卖方追求更高的价格，以获取利润。", facts: s => M.ASKS.map((a, i) => [`seller ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  buyers: { text: "买方追求更低的价格，以节省开支。", facts: s => M.OFFERS.map((a, i) => [`buyer ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  price: { text: "通行的市场价格，买卖双方的压力在这里相遇。", facts: () => [['price', $(M.PRICE)]] },
  markets: { text: "四个市场，竞争从最激烈到最不激烈。", facts: () => M.MARKETS.map(m => [m.k, m.eg]) },
  walls: { text: "进入壁垒：使新公司难以竞争的障碍。", facts: () => M.BARRIERS.map((b, i) => [`${i + 1}`, b]) },
  entrant: { text: "一家试图进入的新公司。", facts: s => { const m = M.MARKETS[M.mktNow(C(s)).k]; return [['market', m.k], ["进入者", m.entry], ["企业如何取胜", m.how]]; } },
  firm: { text: `${M.CO}，处在其商业环境之中（假设）。`, facts: () => [] },
  factors: { text: "PESTEL 的六个因素，每个都是来自企业外部的力量。", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['example', p.ex], ['effect', p.s > 0 ? "一个机会" : "一个威胁"]]; } },
  push: { text: "该因素的推力：蓝色是机会，红色是威胁。", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['effect', p.s > 0 ? 'opportunity' : 'threat']]; } },
  scorecard: { text: "一家从农场到餐桌的餐厅对两个小镇的 PESTEL 评分，从 −2 到 +2（假设数据）。", facts: s => { const r = M.SCORES[M.scoreNow(C(s)).k]; return [['factor', r.f], [M.TOWNS[0], `${sgn(r.a)}: ${r.why[0]}`], [M.TOWNS[1], `${sgn(r.b)}: ${r.why[1]}`]]; } },
  totals: { text: "每个小镇六项评分之和。", facts: () => M.TOWNS.map((t, i) => [t, sgn(M.TOTAL[i])]) },
  costs: { text: "在第一笔销售之前，启动所需的：财力、物力和人力资源。", facts: () => [...M.LAUNCH.map(r => [r.k, `${r.what}, ${$(r.v)}`]), ['total', $(M.FIXED)]] },
  margin: { text: `每卖出一个水瓶，就为启动成本贡献 ${$(M.MARGIN)}。`, facts: s => { const c = M.CASES[M.caseNow(C(s)).k]; return [['case', c.k], ['bottles', `${c.units}`], ["带来", $(c.units * M.MARGIN)]]; } },
  gap: { text: "差额：如果销售额覆盖成本则是利润，否则是亏空。", facts: () => M.CASES.map(c => [c.k, $(M.result(c.units))]) },
  loop: { text: "设计思维流程：验证问题，开发解决方案，用 MVP 验证它，如果证据显示需要，就再来一轮。", facts: () => M.STAGES.map((k, i) => [`${i + 1}`, k]) },
  token: { text: "创意，沿着流程前进。", facts: s => [['stage', M.STAGES[Math.min(Math.floor(M.stageAt(C(s))), M.STAGES.length - 1)]]] },
  evidence: { text: "每次检验的结果，对比其假设所要求的比例（假设数据）。", facts: () => [['problem', `${M.INTERVIEW.n} 中的 ${M.INTERVIEW.yes}（${pc(M.share(M.INTERVIEW))}）；标准 ${pc(M.INTERVIEW.bar)}`], ['MVP', `${M.MVP.n} 中的 ${M.MVP.yes}（${pc(M.share(M.MVP))}）；标准 ${pc(M.MVP.bar)}`]] },
  values: { text: "核心价值观：指引行动的信念和原则。", facts: () => M.VALUES.map((v, i) => [`${i + 1}`, v]) },
  competencies: { text: "核心竞争力：使企业胜过对手的能力。蓝色：Kestrel 自己的。", facts: () => M.OWN.map(i => ["Kestrel", M.COMPETENCIES[i]]) },
  opps: { text: "企业权衡的机会。", facts: s => { const o = M.OPPS[M.oppNow(C(s)).k]; return [['opportunity', o.k], ["依托", o.uses >= 0 ? M.COMPETENCIES[o.uses] : "不依托它的任何一项竞争力"]]; } },
  pointer: { text: "选择：追求一个用到企业最擅长之事的机会。", facts: () => [] },
  revenue: { text: "全年的收入（假设数据）。", facts: () => M.ORGS.map(o => [o.k, $(o.rev)]) },
  spend: { text: "全年的成本（假设数据）。", facts: () => M.ORGS.map(o => [o.k, $(o.cost)]) },
  profit: { text: "超过成本的收入：所有者的利润，或非营利组织的盈余，依法再投资。", facts: () => M.ORGS.map((o, i) => [o.k, `${$(M.PROFIT[i])}，到 ${o.to}`]) },
  firm2: { text: `${M.CO}，面对一批有缺陷的瓶盖（假设）。`, facts: () => [['lids', M.LIDS.n.toLocaleString('en-US')], ['faulty', `about ${M.BAD}`], ["召回成本", $(M.RECALL)]] },
  internal: { text: "内部利益相关者：直接参与企业运营、决策和结果。", facts: () => M.STAKE.filter(k => k.in).map(k => ['', k.k]) },
  external: { text: "外部利益相关者：在企业之外，与其决策有切身利益关系。", facts: () => M.STAKE.filter(k => !k.in).map(k => ['', k.k]) },
  weigh: { text: "每种应对方式对每个利益相关者群体的利弊：一种判断，从 −3 到 +3。", facts: s => { const o = M.OPTIONS[M.optNow(C(s)).k]; return M.STAKE.map((k, i) => [k.k, sgn(o.v[i])]); } },
  net: { text: "各利益相关者的总和：按这种方法，总收益最大或总伤害最小者胜出。", facts: () => M.OPTIONS.map((o, i) => [o.k, sgn(M.NET[i])]) },
  forms: { text: "企业组织的四种主要类型。", facts: () => M.FORMS.map(f => [f.k, `control: ${f.control}`]) },
  owners: { text: "所有者：一位独资经营者、合伙人、LLC 成员，或众多股东。", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ['decides', f.control]]; } },
  shield: { text: "有限责任：由企业而不是其所有者对其债务负责（LLC 和公司）。", facts: () => M.FORMS.map(f => [f.k, f.shield ? "有限责任" : "承担个人责任"]) },
  funding: { text: "获得资金的渠道：公司最多（高度仅作示意）。", facts: () => [] },
  debt: { text: "企业欠下的一笔债务，以及债权人的追索范围有多远。", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ["波及所有者", f.shield ? 'no' : 'yes']]; } },
  founder: { text: "独资经营者身兼数职。", facts: () => M.HATS.map((h, i) => [`${i + 1}`, h]) },
  exec: { text: "高层管理：首席执行官，向董事会和股东负责。", facts: () => [] },
  depts: { text: "专业部门，各由一位向高层管理者汇报的经理领导。", facts: s => { const d = M.DEPTS[M.deptNow(C(s)).k]; return [['department', d.k], ['does', d.does]]; } },
  outsource: { text: "为了效率或更低成本而交给另一家企业的一项职能。", facts: () => [['outsourced', M.OUTSOURCE]] },
  artisan: { text: "手工流程：熟练的劳动力和对细节的关注（假设数据）。", facts: () => [["每天", `${M.MAKE[0].per}`], ["每个水瓶的成本", $(M.MAKE[0].cost)]] },
  line: { text: "大规模生产：技术、装配线和机器（假设数据）。", facts: () => [["每天", M.MAKE[1].per.toLocaleString('en-US')], ["每个水瓶的成本", $(M.MAKE[1].cost)]] },
  stations: { text: "一件商品的供应链，从原材料到顾客（假设天数）。", facts: () => M.LEG_DAYS.map((d, i) => [`${M.CHAIN[i]} → ${M.CHAIN[i + 1]}`, `${d} days`]) },
  parcel: { text: "一笔订单沿供应链移动。", facts: s => { const p = M.parcelAt(C(s)); return [['at', M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]], ['trip', p.k ? `被中断：${M.TRANSIT + M.DELAY.days} 天` : `${M.TRANSIT} days`]]; } },
  disrupt: { text: "一项供应链风险：延误和成本。", facts: () => [['event', M.DELAY.what], ['delay', `${M.DELAY.days} days`]] },
};
