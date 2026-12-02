// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; Juniper Coffee and all its figures are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pc } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const F0 = M.FIN[0], F1 = M.FIN[1];
const finTable = tbl(['', F0.yr, F1.yr], [
  ['revenue', usd(F0.rev), usd(F1.rev)],
  ["销货成本（COGS）", usd(F0.cogs), usd(F1.cogs)],
  ["<b>毛利润</b>", usd(F0.gp), usd(F1.gp)],
  ["毛利率", pc(F0.gpm), pc(F1.gpm)],
  ["营业费用", usd(F0.opex), usd(F1.opex)],
  ["<b>营业利润</b>", usd(F0.op), usd(F1.op)],
  ["营业利润率", pc(F0.opm), pc(F1.opm)],
  ["现金流（现金的变化）", `+${usd(F0.cash)}`, `−${usd(-F1.cash)}`],
]);
const benchTable = tbl(['KPI', "今年", "去年", 'industry'], M.BENCH.map(b => [b.k, b.fmt(b.v), b.fmt(b.last), b.fmt(b.ind)]));
const payTable = tbl(['scheme', "薪酬如何确定", `${M.CROSS} 件的报酬`], [
  ["小时工资", `每小时 $${M.PAY.wage} × ${M.PAY.hours} 小时`, usd(M.payHourly())],
  ["年薪", `每年 ${usd(M.PAY.salary)} ÷ ${M.PAY.weeks} 周`, usd(M.paySalary())],
  ["计件工资", `每生产一件 $${M.PAY.piece}`, usd(M.payPiece(M.CROSS))],
  ['commission', `底薪 $${M.PAY.base} + 每售出一件 $${M.PAY.comm}`, usd(M.payComm(M.CROSS))],
]);
const compTable = tbl(['', "一年"], [...M.COMP.map(c => [c.k, usd(c.v)]), ["<b>总薪酬</b>", `<b>${usd(M.COMP_TOTAL)}</b>`]]);
const roiTable = tbl(['', "投资成本", "每年增加的利润", 'ROI'], M.ALT.map(a => [`<b>${a.k}</b>: ${a.name}`, usd(a.cost), usd(a.profit), pc(a.roi)]));
const matTable = tbl(['criterion', 'weight', "A：咖啡馆", "B：应用"], [...M.CRIT.map((c, i) => [c, M.W0[i].toFixed(1), `${M.SCORE.A[i]}`, `${M.SCORE.B[i]}`]),
  ["<b>加权总分</b>", '1.0', `<b>${M.TOT0.A.toFixed(1)}</b>`, `<b>${M.TOT0.B.toFixed(1)}</b>`]]);
const forceTable = tbl(['force', "强的情况", "弱的情况"], M.FORCES.map(f => [f.k, f.strong, f.weak]));
const swotTable = tbl(['', 'helpful', 'harmful'], [
  ["<b>内部</b>", `<b>优势</b>：${M.SWOT.filter(f => f.q === 0).map(f => f.k).join('; ')}`, `<b>劣势</b>：${M.SWOT.filter(f => f.q === 1).map(f => f.k).join('; ')}`],
  ["<b>外部</b>", `<b>机会</b>：${M.SWOT.filter(f => f.q === 2).map(f => f.k).join('; ')}`, `<b>威胁</b>：${M.SWOT.filter(f => f.q === 3).map(f => f.k).join('; ')}`],
]);

export const PAGES = [
  {
    kicker: "第 5 章", title: "管理与战略", sub: "领导、衡量、决策",
    body: `
      <p class="lede">创办企业只是开始。企业运转起来之后，领导者必须管理它：组织做事的人，衡量经营状况，并决定下一步该往哪里走。</p>
      <p>本章跟随一家企业走完全过程：${M.BIZ}，一家假设的区域性烘焙商，有 ${M.CAFES} 家咖啡馆，还有一条向写字楼送货的咖啡业务。图中展示了每位经理都在运行的循环，从计划到评估，再回到计划。</p>
      <p>本章分为四部分，顺序与 AP 课程一致：经理如何领导、招聘、付酬和留住员工（4.1）；关键绩效指标（KPI）和基准如何显示企业是否步入正轨（4.2）；如何选择战略，以及如何用 PACED 模型做出决策（4.3）；以及两个判断市场及企业在其中位置的框架，波特五力和 SWOT 分析（4.4）。</p>`,
    cam: { target: [ST.cycle, 0.6, 0.4], az: 0, el: 50, dist: 46 }, lit: 'work', look: {}, scene: 'cycle',
    fig: "管理循环",
  },
  {
    kicker: '4.1', title: "管理的职能", sub: "计划、组织、领导、评估",
    body: `
      <p class="lede"><b>管理</b>是计划、组织、领导和评估企业如何使用其<b>人力、财力和物力资源</b>以实现目标和宗旨的过程。</p>
      <ul>${M.FUNCS.map(f => `<li><b>${cap(f.k)}</b>：${f.what}。在 ${M.BIZ}：${f.eg}。</li>`).join('')}</ul>
      <p>管理不是某一个人的工作。它包括<b>各个层级</b>经理的决策、行动和领导：为整个企业确定方向的高层领导，负责各部门的经理，以及指导日常工作的主管。</p>
      <p>领导<b>专业部门</b>（运营、营销、财务、人力资源）的经理协调员工的工作，使其始终与企业的<b>愿景和使命</b>保持一致。图中，一条指令以红色沿着一个部门向下传达，一份报告以蓝色向上返回，而每个部门都为同一个使命服务。</p>`,
    cam: { target: [ST.org - 1.2, 4.6, 0], az: 0, el: 6, dist: 60 }, lit: 'heads', look: {}, scene: 'org',
    fig: "组织结构图",
  },
  {
    kicker: '4.1', title: "领导力与沟通", sub: "团队、冲突、激励、反馈",
    body: `
      <p class="lede">领导者和经理把大量时间花在与他人交谈上：${M.STAKE.slice(0, -1).join(', ')}和${M.STAKE.at(-1)}。这就是企业重视领导力和沟通技能的原因。</p>
      <p>主要的<b>领导技能</b>包括：</p>
      <ul>${M.LEAD_SKILLS.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>激励很重要，因为<b>受到激励的员工</b>生产率更高，更可能留下来，也更可能与顾客、同事和团队建立牢固的关系。这一切都会体现在企业的业绩上。</p>
      <p>对领导者、经理和员工来说，主要的<b>沟通技能</b>包括${M.TALK_SKILLS.slice(0, -1).join(', ')}，以及${M.TALK_SKILLS.at(-1)}。图中，经理依次向每个利益相关者发出信息（红色），并收回他们的反馈（蓝色）：沟通是双向的。</p>`,
    cam: { target: [ST.talk, 1.0, 0.4], az: 0, el: 40, dist: 40 }, lit: 'manager', look: {}, scene: 'talk',
    fig: "一位经理和利益相关者",
  },
  {
    kicker: '4.1', title: "按核心竞争力招聘", sub: "谁来做事，以及他们如何学习",
    body: `
      <p class="lede">领导者和经理招聘员工来做企业的<b>日常工作</b>：生产和提供产品、向顾客做营销、进行销售以及管理财务。</p>
      <p>因为任务不同，企业需要具有<b>各种核心竞争力</b>、经历和背景的员工。${M.BIZ}需要能控制质量的烘焙师、能服务顾客的咖啡师、能与写字楼谈判的销售代表。有些任务可以<b>外包</b>给其他公司，尤其是那些不属于企业核心竞争力或运营活动的任务：图中，薪资和送货驾驶位于围墙之外。</p>
      <p>招聘或培养熟练的员工对<b>企业的生存能力</b>至关重要。缺乏技能或培训的员工可能做出有缺陷的产品或提供糟糕的服务，企业就可能失去顾客、品牌声誉和收入。有些技能很稀缺，或需要长时间培训，因此很难招到人。</p>
      <p>培训可以来自${M.TRAINING.slice(0, -1).join(', ')}或${M.TRAINING.at(-1)}。</p>`,
    cam: { target: [ST.skills + 1.4, 0.5, 0.8], az: 0, el: 46, dist: 50 }, lit: 'tasks', look: {}, scene: 'skills',
    fig: "内部与外部的工作",
  },
  {
    kicker: '4.1', title: "给员工付酬", sub: "用工安排与薪酬方案",
    body: `
      <p class="lede">企业雇用一些<b>全职</b>员工，另一些<b>兼职</b>，或作为<b>临时</b>员工，或按<b>合同</b>雇用，并以不同的方式给他们付酬。</p>
      ${payTable}
      <p>图中画的是一个假设的一周。时薪和薪水不随产出变化；<b>计件工资</b>（每生产一件给固定金额）和<b>佣金</b>（员工销售额的一部分）则随产出上升，所以它们奖励努力，但在淡季的一周付得很少。按这些数字，时薪、计件工资和佣金在 ${M.CROSS} 件时都付 ${usd(M.payHourly())}。<b>利润分享</b>把企业利润的一部分发给员工：${M.BIZ}的 ${usd(F1.op)} 营业利润中的 ${pc(M.SHARE.pct)}，分给 ${M.SHARE.staff} 名员工，每人是 ${usd(M.SHARE.pct * F1.op / M.SHARE.staff)}。</p>
      <p>企业采用哪种方案，取决于行业、岗位、法律规定（联邦最低工资自 2009 年起为每小时 $${M.MIN_WAGE.toFixed(2)}；许多州定得更高），以及它要在多大程度上<b>出价高于对手</b>来吸引好员工。雇主通常通过权衡<b>学历、技能和生产率</b>来定薪酬。</p>`,
    cam: { target: [ST.pay, 0.6, 0], az: 0, el: 4, dist: 54 }, lit: 'piece', look: {}, scene: 'pay',
    fig: "每周报酬与产出",
  },
  {
    kicker: '4.1', title: "福利与留任", sub: "总报酬，以及为什么留住人划算",
    body: `
      <p class="lede">报酬不只是工资或薪水。薪酬可以包括<b>福利</b>：缴纳的医疗保险、退休储蓄计划和健康储蓄计划、伤残保险、教育费用报销以及带薪休假。</p>
      ${compTable}
      <p>对这位假设的门店经理来说，福利在 ${usd(M.COMP[0].v)} 的薪水之上增加 ${usd(M.BENEFITS)}，另加 ${M.PTO_DAYS} 天带薪休假。</p>
      <p>企业用<b>激励措施</b>，如加薪、晋升和奖金，来激励和留住员工，因为留住一名好员工的成本通常比招聘和培训新人低。图中，替换一位经理要花 ${usd(M.REPLACE_TOTAL)}（${M.REPLACE.map(r => `${r.k} ${usd(r.v)}`).join(', ')}），而 ${M.KEEP[0].k.match(/\d+%/)[0]} 的加薪加一笔奖金只花 ${usd(M.KEEP_TOTAL)}。</p>
      <p>并非每种奖励都是金钱。企业还用${M.INTANGIBLE.slice(0, -1).join(', ')}以及${M.INTANGIBLE.at(-1)}来激励和留住员工。</p>`,
    cam: { target: [ST.benefits + 0.6, 3.4, 0], az: -6, el: 10, dist: 40 }, lit: 'comp', look: {}, scene: 'benefits',
    fig: "总报酬；替换与留住对比",
  },
  {
    kicker: '4.2', title: "关键绩效指标", sub: "衡量目标进展的数据",
    body: `
      <p class="lede"><b>关键绩效指标</b>（KPI）是用来衡量企业业绩的数据点：衡量它在短期和长期目标上的进展，以及战略的效果如何。</p>
      <p>经理选择的 KPI 要与<b>使命和目标</b>、<b>盈利能力</b>以及长期保持<b>竞争力和生存能力</b>相关联。所以 KPI 因企业、因行业而异：咖啡烘焙商追踪杯数和送货次数，软件公司则追踪订阅用户和停机时间。</p>
      <p>图中是${M.BIZ}的仪表盘：每一类目标有一个 KPI，并对照其目标值。蓝色仪表达标；红色的未达标。</p>
      ${tbl(['goal', 'KPI', 'result', 'target'], M.DASH.map(d => [d.k, d.kpi, d.fmt(d.v), d.fmt(d.target)]))}
      <p>KPI 只有在每次都用同样的方法衡量、并且有人据此行动时才有用：未达标是要管理层回答的问题，而不只是一个数字。</p>`,
    cam: { target: [ST.dash, 2.7, 0], az: 0, el: 6, dist: 54 }, lit: 'dashboard', look: {}, scene: 'dash',
    fig: "KPI 仪表盘",
  },
  {
    kicker: '4.2', title: "财务 KPI", sub: "收入、利润率、现金流",
    body: `
      <p class="lede">企业用 KPI 监控自己的<b>财务健康状况</b>，例如收入、销货成本（COGS）、毛利润和毛利率、营业费用、营业利润和营业利润率，以及现金流。</p>
      ${finTable}
      <p><b>毛利润</b> = 收入 − COGS；<b>毛利率</b>是毛利润除以收入：${usd(F1.gp)} ÷ ${usd(F1.rev)} = ${pc(F1.gpm)}。<b>营业利润</b>还要再减去营业费用（工资、租金、营销）：${usd(F1.gp)} − ${usd(F1.opex)} = ${usd(F1.op)}，<b>营业利润率</b>为 ${pc(F1.opm)}。</p>
      <p>今年两个利润率都上升了，所以每一美元销售额留下的利润更多。但<b>现金流</b>变成了负数，因为${M.BIZ}用 ${usd(M.ROASTER)} 现金买了第二台烘焙机。盈利的企业仍然可能现金短缺，这就是经理要同时追踪两者的原因。</p>`,
    cam: { target: [ST.fin - 0.6, 0.7, 0], az: 0, el: 4, dist: 42 }, lit: 'opprofit', look: {}, scene: 'fin',
    fig: "两年的收入，分解",
  },
  {
    kicker: '4.2', title: "客户与运营 KPI", sub: "获客成本、终身价值、准时送达",
    body: `
      <p class="lede">企业用 KPI 衡量<b>营销和销售</b>目标的进展，例如客户获取成本、客户终身价值、满意度评分、留存率、总销售额和市场份额。</p>
      <ul>
        <li><b>客户获取成本</b>（CAC）：营销支出 ÷ 新客户数 = ${usd(M.CUST.spend)} ÷ ${M.CUST.newCust.toLocaleString('en-US')} = ${usd(M.CAC)}。</li>
        <li><b>客户终身价值</b>（CLV）：预期一位客户在整个合作关系中的消费，每单 $${M.CUST.order} × 每年 ${M.CUST.visits} 单 × ${M.CUST.years} 年 = ${usd(M.CLV)}。CLV 远高于 CAC，说明每位新客户都值得争取。</li>
        <li><b>留存率</b>：${M.CUST.start.toLocaleString('en-US')} 位忠诚会员中有 ${M.CUST.kept} 位一年后仍在购买，即 ${pc(M.RETAIN)}；<b>满意度</b> ${M.CUST.sat.toFixed(1)}，满分 5 分。</li>
        <li><b>市场份额</b>：在 ${usd(M.MKT.size)} 的本地市场中占 ${usd(F1.rev)}，即 ${pc(M.SHARE_MKT)}。</li>
      </ul>
      <p><b>运营</b>目标有自己的 KPI：<b>单位成本</b>（COGS ÷ 杯数 = 每杯 ${M.usd2(M.UNIT_COST)}）、<b>配送成本</b>（每次配送 ${M.usd2(M.DELIV_EACH)}）、<b>订单准确率</b>（${M.OPS.orders.toLocaleString('en-US')} 单中有 ${M.OPS.right.toLocaleString('en-US')} 单正确，${pc(M.ACCURACY)}）以及<b>准时送达的百分比</b>（${pc(M.ON_TIME)}：图中每 ${M.GRID} 单有 ${M.LATE} 单迟到）。</p>`,
    cam: { target: [ST.cust - 0.2, 1.6, 0.4], az: 0, el: 32, dist: 44 }, lit: 'clv', look: {}, scene: 'cust',
    fig: "一位客户的成本与价值；五十次配送",
  },
  {
    kicker: '4.2', title: "基准", sub: "与过去比，与行业比",
    body: `
      <p class="lede"><b>基准</b>是用来把数据与某个标准做比较的参照点。它可以是<b>内部</b>的，来自企业自己的历史；也可以是<b>外部</b>的，来自行业标准。</p>
      ${benchTable}
      <p>企业把 KPI 与基准比较，对照已知标准来判断业绩，而这两种基准可能得出不同的结论。${M.BIZ}的毛利率超过了去年（${pc(F0.gpm)}），但落后于行业的 ${pc(M.BENCH[0].ind)}；它的准时率比去年有所下滑，但仍然好于行业。图中，墨色刻度线是去年，蓝色刻度线是行业，红色条表示低于行业基准。</p>
      <p>方向很重要：对大多数 KPI 来说越高越好，但对客户获取成本这类成本来说越低越好，所以 ${usd(M.CAC)} 对比行业的 ${usd(M.BENCH[3].ind)} 是个好结果，尽管它比 ${usd(M.BENCH[3].last)} 上升了。</p>`,
    cam: { target: [ST.bench, 0.4, 0], az: 0, el: 4, dist: 48 }, lit: 'kpis', look: {}, scene: 'bench',
    fig: "四个 KPI 对照两个基准",
  },
  {
    kicker: '4.3', title: "战略与战术", sub: "实现目标的计划",
    body: `
      <p class="lede"><b>战略</b>是实现目标的计划或方法。企业战略描述企业将如何达成诸如<b>竞争优势</b>、履行使命、增加收入、降低成本或增加利润等目标。</p>
      <p>企业采取不同的战略，因为它们的能力、竞争格局和所处行业各不相同。${M.BIZ}的目标是在 ${M.GOAL.years} 年内把营业利润率从 ${pc(M.GOAL.from)} 提高到 ${pc(M.GOAL.to)}；它的战略是${M.STRAT}。</p>
      <p>清晰的战略让企业能把资源<b>动员并聚焦</b>于一个目标或挑战，从而更可能成功。战略随后指导决策和<b>战术</b>的选择，战术就是推进战略的行动：</p>
      <ul>${M.TACTICS.map(t => `<li>${t}</li>`).join('')}</ul>
      <p>为了确定战略、判断它是否有效并加以调整，企业要识别、收集和追踪关于${M.DATA.slice(0, -1).join(', ')}和${M.DATA.at(-1)}的<b>数据</b>。图中，结果从每项战术经由数据流回战略。</p>`,
    cam: { target: [ST.strat + 1.0, 3.8, 0], az: 0, el: 12, dist: 52 }, lit: 'tactics', look: {}, scene: 'strat',
    fig: "目标、战略、战术、数据",
  },
  {
    kicker: '4.3', title: "PACED 模型", sub: "一种审慎的决策方式",
    body: `
      <p class="lede">经理和个人在做重大决定时，常常采用<b>审慎的流程</b>：界定问题，提出备选方案，设定标准，并评估各备选方案以决定最佳选择。<b>PACED 模型</b>命名了它的五个步骤。</p>
      <ul>${M.PACED.map(p => `<li><b>${p.k}</b>: ${p.what}</li>`).join('')}</ul>
      <p>顺序很重要。<b>先定标准</b>再评估，可以避免经理先做选择、事后再找理由；至少列出两个真正的<b>备选方案</b>，可以避免决策变成只对第一个想法说“是”或“否”。</p>
      <p>AP 考试中的商业决策题遵循同样的步骤：题目给出一家企业、一个问题或机会和两个备选方案，要求你给出标准、有依据的比较和建议。</p>`,
    cam: { target: [ST.paced, 0.6, 1.6], az: 0, el: 34, dist: 62 }, lit: 'choice', look: {}, scene: 'paced',
    fig: "问题、备选方案、标准、评估、决策",
  },
  {
    kicker: '4.3', title: "决策标准与 ROI", sub: "可量化和无形的成本与收益",
    body: `
      <p class="lede"><b>决策标准</b>是决策时要权衡的主要成本和收益。有些是<b>可量化的</b>，例如对生产成本、总销售额和利润的影响；有些是<b>无形的</b>，例如对声誉、使命和核心价值观的影响。</p>
      <p>标准通常包括一项财务标准：哪个方案带来最高的<b>投资回报率</b>（ROI），即投资产生的额外利润除以投资成本。</p>
      ${roiTable}
      <p>A 的 ROI 为 ${usd(M.ALT[0].profit)} ÷ ${usd(M.ALT[0].cost)} = ${pc(M.ALT[0].roi)}；B 的为 ${usd(M.ALT[1].profit)} ÷ ${usd(M.ALT[1].cost)} = ${pc(M.ALT[1].roi)}。A 增加的利润金额更多，但 B 每投入一美元的收益更高。</p>
      <p>其他标准有：</p>
      <ul>${M.CRIT_KINDS.map(([k, v]) => `<li><b>${k}</b>: ${v}</li>`).join('')}</ul>`,
    cam: { target: [ST.roi - 1.4, 0.6, 0], az: 0, el: 4, dist: 52 }, lit: 'roi', look: {}, scene: 'roi',
    fig: "成本、增加的利润与 ROI",
  },
  {
    kicker: '4.3', title: "权衡备选方案", sub: "战略框架、取舍和不完整的数据",
    body: `
      <p class="lede">经理使用<b>战略框架</b>来评估备选方案：框架让企业能够对照长期目标和战略，系统地权衡每个方案的内部和外部变量。加权决策矩阵是最简单的一种。</p>
      ${matTable}
      <p>每个得分乘以该标准的权重，再把乘积相加：A 得 ${M.SCORE.A.map((v, i) => `${M.W0[i].toFixed(1)}×${v}`).join(' + ')} = ${M.TOT0.A.toFixed(1)}，B 得 ${M.TOT0.B.toFixed(1)}。B 以微弱优势胜出。</p>
      <p>但是各项标准会<b>相互冲突</b>，必须有人决定每项标准占多大分量。在图中，品牌与使命的权重升到 ${M.W1[1].toFixed(1)}，ROI 的权重降到 ${M.W1[0].toFixed(1)}：A 的总分升到 ${M.TOT1.A.toFixed(1)}，B 的降到 ${M.TOT1.B.toFixed(1)}。结果大约在横向三分之一处翻转。</p>
      <p>经理常常要在<b>数据有限或不完整</b>的情况下，对相互冲突的标准排出优先次序，这里就是预测的利润和估计的得分，所以即使是谨慎的决策也可能出错。好的流程会让推理过程清晰可见，这样随着数据的到来，就可以检查和修正。</p>`,
    cam: { target: [ST.matrix + 0.6, 2.9, 0], az: 0, el: 6, dist: 50 }, lit: 'weights', look: {}, scene: 'matrix',
    fig: "加权决策矩阵",
  },
  {
    kicker: '4.4', title: "波特五力", sub: "一个市场有多难盈利",
    body: `
      <p class="lede"><b>波特五力</b>由哈佛商学院的迈克尔·波特（Michael Porter）于 1979 年在《哈佛商业评论》（<i>Harvard Business Review</i>）上提出，是一个用来判断市场竞争强度、吸引力和潜在盈利能力的框架。企业可以用它来决定进入哪个新市场，或采用哪种定价策略。</p>
      <p>每种力量描述一个群体的力量如何可能威胁企业的竞争能力：</p>
      <ul>
        <li><b>行业内竞争</b>：现有企业竞争的激烈程度，由竞争对手的数量、产品的差异化程度和定价能力决定。它通常是最强的力量。</li>
        <li><b>新进入者的威胁</b>：新企业进入的难易程度，由<b>进入壁垒</b>决定。</li>
        <li><b>替代品的威胁</b>：满足相同顾客需求但不是直接竞争对手的产品，比如在家自己冲咖啡对咖啡馆而言就是替代品。</li>
        <li><b>顾客议价能力</b>：买方压低价格的能力，取决于顾客的数量、获客成本和<b>转换成本</b>，即更换产品或品牌所花的金钱和心理成本。</li>
        <li><b>供应商议价能力</b>：资源提供者提高投入成本（原材料和零部件价格）的能力。资源市场的竞争程度决定供应商的议价能力有多大。</li>
      </ul>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 0, el: 52, dist: 56 }, lit: 'f-0', look: {}, scene: 'forces',
    fig: "围绕市场的五种力量",
  },
  {
    kicker: '4.4', title: "解读五力", sub: "力量强，市场吸引力就低",
    body: `
      <p class="lede">当竞争力量强时，市场<b>吸引力较低</b>，因为它们会削减潜在利润；当竞争力量弱时，市场<b>吸引力较高</b>。</p>
      ${forceTable}
      <p>要判断每种力量，企业要问：有多少直接竞争对手，他们的产品有多相似？进入壁垒有多高？顾客用别的方式满足需求有多容易？有多少顾客，每位占多大份额，更换要花他们多少成本？它可以选用多少供应商，更换要花多少成本？</p>
      <p>${M.BIZ}的本地咖啡市场得分：${M.FORCES.map(f => `${f.short} ${f.v}`).join(', ')}，每项满分 5 分：共 ${M.FORCE_SUM} 分，满分 25 分。竞争、进入和替代品较强；顾客数量多而且单个规模小，所以较弱；供应商居中。图中，每种力量依次从弱扫到强，随着各种力量叠加，中间那块（剩下可以获得的部分）不断缩小。</p>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 18, el: 40, dist: 52 }, lit: 'potential', look: { read: 1 }, scene: 'forces',
    fig: "每种力量，从弱到强",
  },
  {
    kicker: '4.4', title: "SWOT 分析", sub: "优势、劣势、机会、威胁",
    body: `
      <p class="lede"><b>SWOT 分析</b>是一个用来评估影响企业实现目标和保持竞争力的内部和外部因素的框架。</p>
      <ul>
        <li><b>优势</b>是内部的有利条件：核心竞争力、品牌知名度、知识产权、产品质量、充足的资金、技术熟练的员工、高效的供应链。</li>
        <li><b>劣势</b>是内部的不利条件：缺少核心竞争力、品牌知名度低、产品缺陷、资金有限、难以招到熟练员工、客户服务差、技术过时、供应链风险。</li>
        <li><b>机会</b>是企业无法控制、但可能对它有利的外部因素：市场增长、竞争减少、新技术、政府监管出现有利的变化。</li>
        <li><b>威胁</b>是企业无法控制、可能对它不利的外部因素：投入成本上升、自然灾害、不利的监管，以及改变顾客满足需求方式的<b>颠覆性创新</b>。</li>
      </ul>
      <p>判断一个因素归入哪一类，要问两个问题：它在企业内部还是外部，它是有利还是有害？图中把${M.BIZ}的各个因素逐一放进这个格子里。</p>`,
    cam: { target: [ST.swot, 0.4, 1.2], az: 0, el: 58, dist: 44 }, lit: 'factors', look: {}, scene: 'swot',
    fig: "SWOT 格子",
  },
  {
    kicker: '4.4', title: "应用 SWOT", sub: "从格子到战略",
    body: `
      <p class="lede">SWOT 分析考察企业的<b>内部能力</b>（财务、实物和人力资源，以及品牌知名度、声誉和知识产权等无形资产），并通过与竞争对手、行业基准、过去的业绩和外部环境比较，判断每一项是优势还是劣势。</p>
      <p>它评估<b>外部因素</b>（市场的潜在规模、顾客偏好、<b>PESTEL</b> 因素，即${M.PESTEL.slice(0, -1).join(', ')}和${M.PESTEL.at(-1)}，以及波特五力），以判断环境是否有利。</p>
      ${swotTable}
      <p>分析结果推动战略决策：<b>发挥</b>优势、<b>解决</b>劣势、<b>抓住</b>机会、<b>应对</b>威胁。对${M.BIZ}来说：</p>
      <ul>${M.QUAD.map((Q, q) => `<li>${cap(Q.act)} ${Q.k.toLowerCase()}: ${M.ACTIONS[q]}.</li>`).join('')}</ul>`,
    cam: { target: [ST.swot, 0.4, 0.8], az: 0, el: 62, dist: 78 }, lit: 'actions', look: { act: 1 }, scene: 'swot',
    fig: "从 SWOT 到行动",
  },
];

export const PLATES = {
  functions: { text: "管理的四项职能，像一条环线上的站点：评估又回到计划。", facts: s => { const f = M.FUNCS[M.funcNow(M.clk(s)).k]; return [['now', f.k], ['what', f.what]]; } },
  resources: { text: "管理所指挥的对象：人力资源（员工）、财力资源（资金）和物力资源（设备、建筑物）。", facts: () => M.RESOURCES.map(r => [r, r === 'human' ? 'employees' : r === 'financial' ? "资金、信贷" : "烘焙机、咖啡馆、货车"]) },
  work: { text: "管理在运转，沿着循环转一圈。", facts: s => [['function', M.FUNCS[M.funcNow(M.clk(s)).k].k]] },
  ceo: { text: "首席执行官领导整个企业，并对所有者负责。", facts: () => [['level', 'executive']] },
  mission: { text: "每个部门的工作都要与之保持一致的愿景和使命。", facts: () => [['mission', M.ORG.mission]] },
  heads: { text: "部门经理领导专业部门，并协调员工的工作。", facts: s => { const d = M.ORG.depts[M.deptNow(M.clk(s)).k]; return [['department', d.k], ['manager', d.head], ['supervises', d.sup.join(', ')]]; } },
  supervisors: { text: "主管指导向其汇报的员工的日常工作。", facts: () => [['level', "一线"]] },
  links: { text: "汇报关系：每个人向上一级的一位经理汇报。", facts: () => [] },
  flow: { text: "一条指令沿部门向下传达（红色）；一份报告向上返回（蓝色）。", facts: s => [['department', M.ORG.depts[M.deptNow(M.clk(s)).k].k]] },
  manager: { text: "领导者与每个利益相关者沟通：清楚而有说服力地表达、倾听，并根据反馈采取行动。", facts: () => M.LEAD_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  stakeholders: { text: "企业领导者打交道的人。", facts: s => [['now', M.STAKE[M.stakeNow(M.clk(s)).k]]] },
  messages: { text: "信息发出（红色），反馈返回（蓝色）。", facts: () => M.TALK_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  firm: { text: `${M.BIZ}：它自己做的工作正是其核心竞争力所在。`, facts: () => [["内部任务", `${M.TASKS.filter(t => !t.out).length}`], ['outsourced', `${M.TASKS.filter(t => t.out).length}`]] },
  tasks: { text: "日常工作，每项任务都需要一种能力。", facts: s => { const t = M.TASKS[M.taskNow(M.clk(s)).k]; return [['task', t.k], ["承担者", t.who], ['competency', t.comp]]; } },
  staff: { text: "为每项任务所需的能力而招聘或培训的员工。", facts: () => M.TRAINING.map((k, i) => [i ? '' : 'training', k]) },
  outsourced: { text: "核心竞争力之外的工作，向其他公司购买。", facts: () => M.TASKS.filter(t => t.out).map(t => [t.k, t.who]) },
  paylines: { text: "假设一周内的时薪（墨色）、薪水（灰色）和佣金（蓝色）报酬。", facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['hourly', usd(M.payHourly())], ['salary', usd(M.paySalary())], ['commission', usd(M.payComm(q))]]; } },
  piece: { text: `计件工资：每生产一件 $${M.PAY.piece}。旺季的一周付得最多，淡季的一周最少。`, facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['pay', usd(M.payPiece(q))]]; } },
  week: { text: "这一周的产出，从淡到旺。", facts: s => [['output', `${Math.round(M.payQ(M.clk(s)))} units`]] },
  comp: { text: "总报酬：薪水加福利。假设数据。", facts: () => M.COMP.map(c => [c.k, usd(c.v)]) },
  replace: { text: "替换一位离职经理要花的成本。假设数据。", facts: () => M.REPLACE.map(c => [c.k, usd(c.v)]) },
  keep: { text: "留住一位经理要花的成本：一次加薪和一笔奖金。假设数据。", facts: () => M.KEEP.map(c => [c.k, usd(c.v)]) },
  dashboard: { text: `${M.BIZ}的 KPI，每类目标一个。`, facts: () => M.DASH.map(d => [d.k, `${d.fmt(d.v)}（目标 ${d.fmt(d.target)}）`]) },
  ...Object.fromEntries(M.DASH.map(d => [`g-${d.k}`, { text: `一项${d.k}目标，用${d.kpi}衡量。${M.met(d) ? "目标达成。" : "目标未达成。"}`, facts: () => [['KPI', d.kpi], ['result', d.fmt(d.v)], ['target', d.fmt(d.target)]] }])),
  stacks: { text: "每年的收入分解为 COGS、营业费用和营业利润。", facts: () => M.FIN.map(y => [y.yr, `收入 ${usd(y.rev)}，COGS ${usd(y.cogs)}，营业费用 ${usd(y.opex)}`]) },
  opprofit: { text: "营业利润：收入 − COGS − 营业费用。", facts: () => M.FIN.map(y => [y.yr, `${usd(y.op)}，利润率 ${pc(y.opm)}`]) },
  cash: { text: "现金流：这一年现金的变化。利润和现金不是一回事。", facts: () => M.FIN.map(y => [y.yr, `${y.cash < 0 ? '−' : '+'}${usd(Math.abs(y.cash))}`]) },
  cac: { text: "客户获取成本：营销支出 ÷ 新客户数。", facts: () => [['spending', usd(M.CUST.spend)], ["新顾客", M.CUST.newCust.toLocaleString('en-US')], ['CAC', usd(M.CAC)]] },
  clv: { text: "客户终身价值：平均订单额 × 每年订单数 × 年数，这里按年逐年累加。", facts: () => [['order', `$${M.CUST.order}`], ["一年", `${M.CUST.visits}`], ['years', `${M.CUST.years}`], ['CLV', usd(M.CLV)]] },
  deliveries: { text: `准时送达的订单，每次 ${M.GRID} 单：红色的是迟到的。`, facts: () => [["准时", pc(M.ON_TIME)], ["订单准确率", pc(M.ACCURACY)], ["每次配送成本", M.usd2(M.DELIV_EACH)]] },
  kpis: { text: "今年的 KPI，每项对照各自的刻度。", facts: s => { const b = M.BENCH[M.benchNow(M.clk(s)).k]; return [['KPI', b.k], ["今年", b.fmt(b.v)], ["对比去年", M.beats(b, b.last) ? 'better' : 'worse'], ["对比行业", M.beats(b, b.ind) ? 'better' : 'worse']]; } },
  internal: { text: "内部基准：企业自己的过去。", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.last)]) },
  external: { text: "外部基准：行业标准。", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.ind)]) },
  goalflag: { text: "战略所服务的目标。", facts: () => [['now', pc(M.GOAL.from)], ['target', pc(M.GOAL.to)], ['within', `${M.GOAL.years} years`]] },
  strategy: { text: "战略：企业将如何实现目标。", facts: () => [['strategy', M.STRAT]] },
  tactics: { text: "战术：落实战略的行动。", facts: s => [['now', M.TACTICS[M.tacNow(M.clk(s)).k]]] },
  data: { text: "用来界定、评估和调整战略的数据。", facts: () => M.DATA.map((d, i) => [i ? '' : 'on', d]) },
  paced: { text: "PACED 模型：审慎决策的五个步骤。", facts: () => M.PACED.map(p => [p.k, p.what]) },
  alts: { text: "摆在桌面上的两个备选方案。", facts: () => M.ALT.map(a => [a.k, a.name]) },
  choice: { text: "决策，依次走过各个步骤。", facts: s => { const i = Math.min(Math.floor(M.pacedAt(M.clk(s))), 4); return [['step', M.PACED[i].k]]; } },
  costs: { text: "每个备选方案前期要花多少成本。", facts: () => M.ALT.map(a => [a.k, usd(a.cost)]) },
  profits: { text: "预计每个方案每年增加的额外利润。", facts: () => M.ALT.map(a => [a.k, usd(a.profit)]) },
  roi: { text: "投资回报率：额外利润 ÷ 投资成本。", facts: () => M.ALT.map(a => [a.k, `${usd(a.profit)} ÷ ${usd(a.cost)} = ${pc(a.roi)}`]) },
  grid: { text: "每个备选方案在每条标准上按 1–5 分打分；5 分最好（对风险来说，5 分表示风险最小）。", facts: () => M.CRIT.map((c, i) => [c, `A ${M.SCORE.A[i]}，B ${M.SCORE.B[i]}`]) },
  weights: { text: "每条标准占多大分量。把权重从 ROI 移到品牌，决策就翻转了。", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return M.CRIT.map((c, i) => [c, w[i].toFixed(2)]); } },
  totals: { text: "加权总分：较高的一个（红色）胜出。", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return [['A', M.total('A', w).toFixed(2)], ['B', M.total('B', w).toFixed(2)]]; } },
  market: { text: `${M.BIZ}的本地咖啡市场：Juniper（蓝色）和它的竞争对手。`, facts: () => [] },
  potential: { text: "这些力量留下可获得的利润：力量越强，它越小。", facts: () => [['forces', `${M.FORCE_SUM} 分，满分 25 分`]] },
  ...Object.fromEntries(M.FORCES.map((f, i) => [`f-${i}`, { text: `${cap(f.k)}: ${f.why}.`, facts: () => [['rating', `5 个中的 ${f.v} 个`], ["强的情况", f.strong], ["弱的情况", f.weak]] }])),
  swotboard: { text: "SWOT：行为企业内部和外部，列为有利和有害。", facts: () => M.QUAD.map(Q => [Q.k, `${Q.side}, ${Q.help ? 'helpful' : 'harmful'}`]) },
  factors: { text: `${M.BIZ}的各个因素，各自归入所属的象限。`, facts: s => { const f = M.SWOT[M.swotNow(M.clk(s)).k]; return [['factor', f.k], ['quadrant', M.QUAD[f.q].k]]; } },
  actions: { text: "每个象限该怎么做。", facts: () => M.QUAD.map((Q, q) => [Q.act, M.ACTIONS[q]]) },
};
