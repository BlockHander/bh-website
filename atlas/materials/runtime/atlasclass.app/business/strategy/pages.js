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
  ['cost of goods sold (COGS)', usd(F0.cogs), usd(F1.cogs)],
  ['<b>gross profit</b>', usd(F0.gp), usd(F1.gp)],
  ['gross profit margin', pc(F0.gpm), pc(F1.gpm)],
  ['operating expenses', usd(F0.opex), usd(F1.opex)],
  ['<b>operating profit</b>', usd(F0.op), usd(F1.op)],
  ['operating profit margin', pc(F0.opm), pc(F1.opm)],
  ['cash flow (change in cash)', `+${usd(F0.cash)}`, `−${usd(-F1.cash)}`],
]);
const benchTable = tbl(['KPI', 'this year', 'last year', 'industry'], M.BENCH.map(b => [b.k, b.fmt(b.v), b.fmt(b.last), b.fmt(b.ind)]));
const payTable = tbl(['scheme', 'how pay is set', `pay at ${M.CROSS} units`], [
  ['hourly wage', `$${M.PAY.wage} an hour × ${M.PAY.hours} hours`, usd(M.payHourly())],
  ['annual salary', `${usd(M.PAY.salary)} a year ÷ ${M.PAY.weeks} weeks`, usd(M.paySalary())],
  ['piece rate', `$${M.PAY.piece} a unit made`, usd(M.payPiece(M.CROSS))],
  ['commission', `$${M.PAY.base} base + $${M.PAY.comm} a unit sold`, usd(M.payComm(M.CROSS))],
]);
const compTable = tbl(['', 'a year'], [...M.COMP.map(c => [c.k, usd(c.v)]), ['<b>total compensation</b>', `<b>${usd(M.COMP_TOTAL)}</b>`]]);
const roiTable = tbl(['', 'cost of the investment', 'added profit a year', 'ROI'], M.ALT.map(a => [`<b>${a.k}</b>: ${a.name}`, usd(a.cost), usd(a.profit), pc(a.roi)]));
const matTable = tbl(['criterion', 'weight', 'A: café', 'B: app'], [...M.CRIT.map((c, i) => [c, M.W0[i].toFixed(1), `${M.SCORE.A[i]}`, `${M.SCORE.B[i]}`]),
  ['<b>weighted total</b>', '1.0', `<b>${M.TOT0.A.toFixed(1)}</b>`, `<b>${M.TOT0.B.toFixed(1)}</b>`]]);
const forceTable = tbl(['force', 'strong when', 'weak when'], M.FORCES.map(f => [f.k, f.strong, f.weak]));
const swotTable = tbl(['', 'helpful', 'harmful'], [
  ['<b>internal</b>', `<b>Strengths</b>: ${M.SWOT.filter(f => f.q === 0).map(f => f.k).join('; ')}`, `<b>Weaknesses</b>: ${M.SWOT.filter(f => f.q === 1).map(f => f.k).join('; ')}`],
  ['<b>external</b>', `<b>Opportunities</b>: ${M.SWOT.filter(f => f.q === 2).map(f => f.k).join('; ')}`, `<b>Threats</b>: ${M.SWOT.filter(f => f.q === 3).map(f => f.k).join('; ')}`],
]);

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Management and strategy', sub: 'leading, measuring, deciding',
    body: `
      <p class="lede">Launching a business is only the start. Once it is running, its leaders have to manage it: organize the people who do the work, measure how it is doing, and decide where to take it next.</p>
      <p>This chapter follows one business through all of it: ${M.BIZ}, a hypothetical regional roaster with ${M.CAFES} cafés and a line of coffee delivered to offices. The figure shows the cycle every manager runs, from planning to evaluating and back to planning.</p>
      <p>The chapter has four parts, in the order of the AP course: how managers lead, hire, pay and keep employees (4.1); how key performance indicators and benchmarks show whether a business is on track (4.2); how a strategy is chosen and a decision made with the PACED model (4.3); and two frameworks for judging a market and a business’s place in it, Porter’s Five Forces and SWOT analysis (4.4).</p>`,
    cam: { target: [ST.cycle, 0.6, 0.4], az: 0, el: 50, dist: 46 }, lit: 'work', look: {}, scene: 'cycle',
    fig: 'The cycle of management',
  },
  {
    kicker: '4.1', title: 'The function of management', sub: 'planning, organizing, leading, evaluating',
    body: `
      <p class="lede"><b>Management</b> is the process of planning, organizing, leading and evaluating how a business uses its <b>human, financial and physical resources</b> to meet its goals and objectives.</p>
      <ul>${M.FUNCS.map(f => `<li><b>${cap(f.k)}</b>: ${f.what}. At ${M.BIZ}: ${f.eg}.</li>`).join('')}</ul>
      <p>Management is not one person’s job. It includes the decisions, actions and leadership of managers at <b>every level</b>: the executive leaders who set the direction of the whole business, the managers who run its departments, and the supervisors who direct the day-to-day work.</p>
      <p>Managers who lead <b>specialized departments</b> (operations, marketing, finance, human resources) coordinate their employees’ work so that it stays aligned with the business’s <b>vision and mission</b>. In the figure, a directive runs down one department in red and a report comes back up in blue, under the mission that every department serves.</p>`,
    cam: { target: [ST.org - 1.2, 4.6, 0], az: 0, el: 6, dist: 60 }, lit: 'heads', look: {}, scene: 'org',
    fig: 'An organization chart',
  },
  {
    kicker: '4.1', title: 'Leadership and communication', sub: 'teams, conflict, motivation, feedback',
    body: `
      <p class="lede">Leaders and managers spend much of their time talking with others: ${M.STAKE.slice(0, -1).join(', ')} and ${M.STAKE.at(-1)}. That is why business values leadership and communication skills.</p>
      <p>Key <b>leadership skills</b> include:</p>
      <ul>${M.LEAD_SKILLS.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>Motivation matters because <b>motivated employees</b> are more productive, more likely to stay, and more likely to build strong relationships with customers, coworkers and teams. All of that shows up in the business’s performance.</p>
      <p>Key <b>communication skills</b>, for leaders, managers and employees alike, include ${M.TALK_SKILLS.slice(0, -1).join(', ')}, and ${M.TALK_SKILLS.at(-1)}. In the figure the manager sends a message to each stakeholder in turn (red) and takes their feedback back (blue): communication runs both ways.</p>`,
    cam: { target: [ST.talk, 1.0, 0.4], az: 0, el: 40, dist: 40 }, lit: 'manager', look: {}, scene: 'talk',
    fig: 'A manager and the stakeholders',
  },
  {
    kicker: '4.1', title: 'Hiring for core competencies', sub: 'who does the work, and how they learn it',
    body: `
      <p class="lede">Leaders and managers hire employees to do the <b>day-to-day work</b> of a business: producing and providing its products, marketing to customers, making sales and managing its finances.</p>
      <p>Because the tasks differ, a business needs employees with a <b>variety of core competencies</b>, experiences and backgrounds. ${M.BIZ} needs roasters who can control quality, baristas who can serve, a sales representative who can negotiate with offices. Some tasks can be <b>outsourced</b> to other firms, especially those outside the business’s core competencies or operating activities: in the figure, payroll and delivery driving sit outside the walls.</p>
      <p>Hiring or developing skilled employees is essential to <b>viability</b>. Employees who lack skills or training may make flawed products or give poor service, and the business can lose customers, brand reputation and revenue. Some skills are rare or take long training, so they are hard to hire.</p>
      <p>Training can come from ${M.TRAINING.slice(0, -1).join(', ')} or ${M.TRAINING.at(-1)}.</p>`,
    cam: { target: [ST.skills + 1.4, 0.5, 0.8], az: 0, el: 46, dist: 50 }, lit: 'tasks', look: {}, scene: 'skills',
    fig: 'The work, inside and outside',
  },
  {
    kicker: '4.1', title: 'Paying employees', sub: 'work arrangements and compensation schemes',
    body: `
      <p class="lede">Businesses hire some employees <b>full time</b> and others <b>part time</b>, as <b>temporary</b> employees, or on <b>contract</b>, and pay them in different ways.</p>
      ${payTable}
      <p>The figure plots a hypothetical week. Hourly and salary pay do not change with output; <b>piece-rate</b> pay (a set amount for each unit made) and <b>commission</b> (a share of what the employee sells) rise with it, so they reward effort, but pay little in a slow week. With these numbers hourly, piece rate and commission all pay ${usd(M.payHourly())} at ${M.CROSS} units. <b>Profit sharing</b> pays employees a part of the business’s profit: ${pc(M.SHARE.pct)} of ${M.BIZ}’s ${usd(F1.op)} operating profit, split over ${M.SHARE.staff} staff, would be ${usd(M.SHARE.pct * F1.op / M.SHARE.staff)} each.</p>
      <p>Which scheme a business uses depends on the industry, the role, legal rules (the federal minimum wage has been $${M.MIN_WAGE.toFixed(2)} an hour since 2009; many states set higher ones) and how far it must <b>outbid rivals</b> for good employees. Employers generally set pay by weighing <b>education, skills and productivity</b>.</p>`,
    cam: { target: [ST.pay, 0.6, 0], az: 0, el: 4, dist: 54 }, lit: 'piece', look: {}, scene: 'pay',
    fig: 'Weekly pay against output',
  },
  {
    kicker: '4.1', title: 'Benefits and retention', sub: 'total compensation, and why keeping people pays',
    body: `
      <p class="lede">Pay is more than a wage or salary. Compensation may include <b>benefits</b>: contributions to health insurance, retirement savings plans and health savings plans, disability insurance, educational reimbursement and paid time off.</p>
      ${compTable}
      <p>For this hypothetical store manager, benefits add ${usd(M.BENEFITS)} to a ${usd(M.COMP[0].v)} salary, plus ${M.PTO_DAYS} days of paid time off.</p>
      <p>Businesses use <b>incentives</b> such as raises, promotions and bonuses to motivate and keep employees, because keeping a good employee usually costs less than recruiting and training a new one. In the figure, replacing a manager costs ${usd(M.REPLACE_TOTAL)} (${M.REPLACE.map(r => `${r.k} ${usd(r.v)}`).join(', ')}), while a ${M.KEEP[0].k.match(/\d+%/)[0]} raise and a bonus cost ${usd(M.KEEP_TOTAL)}.</p>
      <p>Not every reward is money. Businesses also motivate and retain employees with ${M.INTANGIBLE.slice(0, -1).join(', ')}, and ${M.INTANGIBLE.at(-1)}.</p>`,
    cam: { target: [ST.benefits + 0.6, 3.4, 0], az: -6, el: 10, dist: 40 }, lit: 'comp', look: {}, scene: 'benefits',
    fig: 'Total compensation; replacing against keeping',
  },
  {
    kicker: '4.2', title: 'Key performance indicators', sub: 'data that measure progress toward goals',
    body: `
      <p class="lede">A <b>key performance indicator</b> (KPI) is a data point used to measure a business’s performance: its progress toward short- and long-term goals, and how well its strategy is working.</p>
      <p>Managers choose KPIs that connect to their <b>mission and goals</b>, to <b>profitability</b>, and to staying <b>competitive and viable</b> over the long term. So KPIs differ from business to business and industry to industry: a coffee roaster tracks cups and deliveries, a software firm subscribers and downtime.</p>
      <p>The figure is ${M.BIZ}’s dashboard: one KPI for each kind of goal, against its target. Blue gauges meet the target; red ones fall short.</p>
      ${tbl(['goal', 'KPI', 'result', 'target'], M.DASH.map(d => [d.k, d.kpi, d.fmt(d.v), d.fmt(d.target)]))}
      <p>A KPI is only useful if it is measured the same way each time and someone acts on it: a missed target is a question for management, not just a number.</p>`,
    cam: { target: [ST.dash, 2.7, 0], az: 0, el: 6, dist: 54 }, lit: 'dashboard', look: {}, scene: 'dash',
    fig: 'A KPI dashboard',
  },
  {
    kicker: '4.2', title: 'Financial KPIs', sub: 'revenue, margins, cash flow',
    body: `
      <p class="lede">Businesses monitor their <b>financial health</b> with KPIs such as revenue, cost of goods sold (COGS), gross profit and gross profit margin, operating expenses, operating profit and operating profit margin, and cash flow.</p>
      ${finTable}
      <p><b>Gross profit</b> = revenue − COGS; the <b>gross profit margin</b> divides it by revenue: ${usd(F1.gp)} ÷ ${usd(F1.rev)} = ${pc(F1.gpm)}. <b>Operating profit</b> also takes away operating expenses (wages, rent, marketing): ${usd(F1.gp)} − ${usd(F1.opex)} = ${usd(F1.op)}, an <b>operating profit margin</b> of ${pc(F1.opm)}.</p>
      <p>Both margins rose this year, so each dollar of sales kept more profit. But <b>cash flow</b> turned negative, because ${M.BIZ} paid ${usd(M.ROASTER)} in cash for a second roaster. A profitable business can still run short of cash, which is why managers track both.</p>`,
    cam: { target: [ST.fin - 0.6, 0.7, 0], az: 0, el: 4, dist: 42 }, lit: 'opprofit', look: {}, scene: 'fin',
    fig: 'Two years of revenue, divided',
  },
  {
    kicker: '4.2', title: 'Customer and operations KPIs', sub: 'acquisition cost, lifetime value, on-time delivery',
    body: `
      <p class="lede">Businesses measure progress toward <b>marketing and sales</b> goals with KPIs such as customer acquisition cost, customer lifetime value, satisfaction ratings, retention, total sales and market share.</p>
      <ul>
        <li><b>Customer acquisition cost</b> (CAC): marketing spending ÷ new customers = ${usd(M.CUST.spend)} ÷ ${M.CUST.newCust.toLocaleString('en-US')} = ${usd(M.CAC)}.</li>
        <li><b>Customer lifetime value</b> (CLV): what a customer is expected to spend over the relationship, $${M.CUST.order} an order × ${M.CUST.visits} orders a year × ${M.CUST.years} years = ${usd(M.CLV)}. A CLV far above the CAC means each new customer is worth winning.</li>
        <li><b>Retention</b>: ${M.CUST.kept} of ${M.CUST.start.toLocaleString('en-US')} loyalty members still buying a year later, ${pc(M.RETAIN)}; <b>satisfaction</b> ${M.CUST.sat.toFixed(1)} of 5.</li>
        <li><b>Market share</b>: ${usd(F1.rev)} of a ${usd(M.MKT.size)} local market, ${pc(M.SHARE_MKT)}.</li>
      </ul>
      <p><b>Operations</b> goals have their own KPIs: <b>per-unit cost</b> (COGS ÷ cups = ${M.usd2(M.UNIT_COST)} a cup), <b>delivery cost</b> (${M.usd2(M.DELIV_EACH)} a delivery), <b>order accuracy</b> (${M.OPS.right.toLocaleString('en-US')} of ${M.OPS.orders.toLocaleString('en-US')} right, ${pc(M.ACCURACY)}) and the <b>percentage of deliveries on time</b> (${pc(M.ON_TIME)}: in the figure, ${M.LATE} of every ${M.GRID} are late).</p>`,
    cam: { target: [ST.cust - 0.2, 1.6, 0.4], az: 0, el: 32, dist: 44 }, lit: 'clv', look: {}, scene: 'cust',
    fig: 'A customer’s cost and value; fifty deliveries',
  },
  {
    kicker: '4.2', title: 'Benchmarks', sub: 'against the past, against the industry',
    body: `
      <p class="lede">A <b>benchmark</b> is a reference point used to compare data to a standard. It can be <b>internal</b>, from the business’s own history, or <b>external</b>, from industry standards.</p>
      ${benchTable}
      <p>Businesses compare KPIs to benchmarks to judge performance against a known standard, and the two kinds can disagree. ${M.BIZ}’s gross margin beat last year’s (${pc(F0.gpm)}) but trails the industry’s ${pc(M.BENCH[0].ind)}; its on-time rate slipped from last year but still beats the industry. In the figure the ink tick is last year, the blue tick the industry, and a red bar is below the industry benchmark.</p>
      <p>Direction matters: for most KPIs higher is better, but for a cost such as customer acquisition cost, lower is better, so ${usd(M.CAC)} against an industry ${usd(M.BENCH[3].ind)} is a good result even though it rose from ${usd(M.BENCH[3].last)}.</p>`,
    cam: { target: [ST.bench, 0.4, 0], az: 0, el: 4, dist: 48 }, lit: 'kpis', look: {}, scene: 'bench',
    fig: 'Four KPIs against two benchmarks',
  },
  {
    kicker: '4.3', title: 'Strategy and tactics', sub: 'a plan to reach a goal',
    body: `
      <p class="lede">A <b>strategy</b> is a plan or approach to achieving a goal. Business strategy describes how a business will reach goals such as <b>competitive advantage</b>, fulfilling its mission, increasing revenue, reducing costs or increasing profit.</p>
      <p>Businesses pursue different strategies because they differ in their capabilities, their competitive landscape and their industry. ${M.BIZ}’s goal is to raise its operating profit margin from ${pc(M.GOAL.from)} to ${pc(M.GOAL.to)} in ${M.GOAL.years} years; its strategy is to ${M.STRAT}.</p>
      <p>A clear strategy lets a business <b>mobilize and align its resources</b> on one goal or challenge, which makes success more likely. The strategy then guides decisions and the choice of <b>tactics</b>, the actions that advance it:</p>
      <ul>${M.TACTICS.map(t => `<li>${t}</li>`).join('')}</ul>
      <p>To define a strategy, judge whether it is working and change it, businesses identify, gather and track <b>data</b> on ${M.DATA.slice(0, -1).join(', ')} and ${M.DATA.at(-1)}. In the figure, results flow back from each tactic through the data to the strategy.</p>`,
    cam: { target: [ST.strat + 1.0, 3.8, 0], az: 0, el: 12, dist: 52 }, lit: 'tactics', look: {}, scene: 'strat',
    fig: 'Goal, strategy, tactics, data',
  },
  {
    kicker: '4.3', title: 'The PACED model', sub: 'a deliberative way to decide',
    body: `
      <p class="lede">Managers, and individuals, often use a <b>deliberative process</b> for major decisions: define the problem, develop alternatives, set criteria, and evaluate the alternatives to decide on the best. The <b>PACED model</b> names its five steps.</p>
      <ul>${M.PACED.map(p => `<li><b>${p.k}</b>: ${p.what}</li>`).join('')}</ul>
      <p>The order matters. Setting the <b>criteria before</b> evaluating keeps a manager from choosing first and finding reasons later, and listing at least two real <b>alternatives</b> keeps the decision from being a yes or no on the first idea.</p>
      <p>The AP exam’s Business Decision question follows the same steps: it gives a business, a problem or opportunity and two alternatives, and asks for criteria, a comparison with evidence, and a recommendation.</p>`,
    cam: { target: [ST.paced, 0.6, 1.6], az: 0, el: 34, dist: 62 }, lit: 'choice', look: {}, scene: 'paced',
    fig: 'Problem, alternatives, criteria, evaluation, decision',
  },
  {
    kicker: '4.3', title: 'Decision criteria and ROI', sub: 'quantifiable and intangible costs and benefits',
    body: `
      <p class="lede"><b>Decision-making criteria</b> are the key costs and benefits weighed in a decision. Some are <b>quantifiable</b>, such as the effect on production costs, total sales and profit; some are <b>intangible</b>, such as the effect on reputation, mission and core values.</p>
      <p>Criteria usually include a financial one: which option gives the greatest <b>return on investment</b> (ROI), the additional profit an investment generates divided by its cost.</p>
      ${roiTable}
      <p>A’s ROI is ${usd(M.ALT[0].profit)} ÷ ${usd(M.ALT[0].cost)} = ${pc(M.ALT[0].roi)}; B’s is ${usd(M.ALT[1].profit)} ÷ ${usd(M.ALT[1].cost)} = ${pc(M.ALT[1].roi)}. A adds more profit in dollars, but B earns more on each dollar invested.</p>
      <p>Other criteria are:</p>
      <ul>${M.CRIT_KINDS.map(([k, v]) => `<li><b>${k}</b>: ${v}</li>`).join('')}</ul>`,
    cam: { target: [ST.roi - 1.4, 0.6, 0], az: 0, el: 4, dist: 52 }, lit: 'roi', look: {}, scene: 'roi',
    fig: 'Cost, added profit, and ROI',
  },
  {
    kicker: '4.3', title: 'Weighing the alternatives', sub: 'frameworks, trade-offs and imperfect data',
    body: `
      <p class="lede">Managers use <b>strategic frameworks</b> to evaluate alternatives: they let a business systematically weigh the internal and external variables of each option against its long-term goals and strategy. A weighted decision matrix is one of the simplest.</p>
      ${matTable}
      <p>Each score is multiplied by its criterion’s weight and the products are added: A gets ${M.SCORE.A.map((v, i) => `${M.W0[i].toFixed(1)}×${v}`).join(' + ')} = ${M.TOT0.A.toFixed(1)}, and B gets ${M.TOT0.B.toFixed(1)}. B wins, narrowly.</p>
      <p>But the criteria <b>conflict</b>, and someone has to decide how much each counts. In the figure the weight on brand and mission rises to ${M.W1[1].toFixed(1)} and the weight on ROI falls to ${M.W1[0].toFixed(1)}: A’s total climbs to ${M.TOT1.A.toFixed(1)} and B’s falls to ${M.TOT1.B.toFixed(1)}. The answer flips about a third of the way across.</p>
      <p>Managers often have to prioritize conflicting criteria with <b>limited or imperfect data</b>, here projected profits and guessed scores, so even a careful decision can turn out wrong. A good process makes the reasoning visible, so it can be checked and revised as the data come in.</p>`,
    cam: { target: [ST.matrix + 0.6, 2.9, 0], az: 0, el: 6, dist: 50 }, lit: 'weights', look: {}, scene: 'matrix',
    fig: 'A weighted decision matrix',
  },
  {
    kicker: '4.4', title: 'Porter’s Five Forces', sub: 'how hard a market is to profit in',
    body: `
      <p class="lede"><b>Porter’s Five Forces</b>, set out by Harvard Business School’s Michael Porter in the <i>Harvard Business Review</i> in 1979, is a framework for judging the competitive intensity, attractiveness and potential profitability of a market. A business may use it to decide which new market to enter, or which pricing strategy to adopt.</p>
      <p>Each force describes how the power of one group could threaten a business’s ability to compete:</p>
      <ul>
        <li><b>Competitive rivalry</b>: how intensely existing businesses compete, set by the number of rivals, how differentiated their products are, and how much pricing power they have. It is usually the strongest force.</li>
        <li><b>Threat of new entrants</b>: how easily new businesses can enter, set by <b>barriers to entry</b>.</li>
        <li><b>Threat of substitutes</b>: products that meet the same customer need but are not direct competitors, as home brewing is for a café.</li>
        <li><b>Customer power</b>: buyers’ power to drive prices down, shaped by how many customers there are, acquisition costs, and <b>switching costs</b>, the money and psychological costs of changing product or brand.</li>
        <li><b>Supplier power</b>: resource providers’ ability to raise input costs, the prices of raw materials and parts. How competitive the resource market is sets how much power suppliers have.</li>
      </ul>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 0, el: 52, dist: 56 }, lit: 'f-0', look: {}, scene: 'forces',
    fig: 'Five forces round a market',
  },
  {
    kicker: '4.4', title: 'Reading the five forces', sub: 'strong forces, a less attractive market',
    body: `
      <p class="lede">A market is <b>less attractive</b> when the competitive forces are strong, since they cut potential profit, and <b>more attractive</b> when they are weak.</p>
      ${forceTable}
      <p>To judge each force, a business asks: how many direct competitors are there, and how alike are their products? How high are the barriers to entry? How easily can customers meet the need another way? How many customers are there, how large a share is each, and what does it cost them to switch? How many suppliers could it use, and what would switching cost?</p>
      <p>${M.BIZ}’s local coffee market scores ${M.FORCES.map(f => `${f.short} ${f.v}`).join(', ')}, out of 5 each: ${M.FORCE_SUM} of 25. Rivalry, entry and substitutes are strong; customers are many and small, so they are weak; suppliers sit between. In the figure each force sweeps from weak to strong in turn, and the block in the middle, what is left to be made, shrinks as the forces add up.</p>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 18, el: 40, dist: 52 }, lit: 'potential', look: { read: 1 }, scene: 'forces',
    fig: 'Each force, weak to strong',
  },
  {
    kicker: '4.4', title: 'SWOT analysis', sub: 'strengths, weaknesses, opportunities, threats',
    body: `
      <p class="lede"><b>SWOT analysis</b> is a framework for evaluating the internal and external factors that affect a business’s ability to accomplish its goals and stay competitive.</p>
      <ul>
        <li><b>Strengths</b> are internal advantages: core competencies, brand recognition, intellectual property, product quality, ample funds, skilled employees, an efficient supply chain.</li>
        <li><b>Weaknesses</b> are internal disadvantages: missing core competencies, low brand recognition, product flaws, limited funds, trouble hiring skilled staff, poor customer service, outdated technology, supply chain risks.</li>
        <li><b>Opportunities</b> are external factors beyond the business’s control that may help it: market growth, reduced competition, new technology, favorable changes in government regulation.</li>
        <li><b>Threats</b> are external factors beyond its control that may hurt it: rising input costs, natural disasters, unfavorable regulation, and <b>disruptive innovation</b> that changes how customers meet their needs.</li>
      </ul>
      <p>The test for sorting a factor is two questions: is it inside the business or outside it, and does it help or harm? The figure sorts ${M.BIZ}’s factors into the grid one at a time.</p>`,
    cam: { target: [ST.swot, 0.4, 1.2], az: 0, el: 58, dist: 44 }, lit: 'factors', look: {}, scene: 'swot',
    fig: 'A SWOT grid',
  },
  {
    kicker: '4.4', title: 'Applying SWOT', sub: 'from the grid to a strategy',
    body: `
      <p class="lede">A SWOT analysis looks at a business’s <b>internal capabilities</b> (financial, physical and human resources, and intangible assets such as brand recognition, reputation and intellectual property) and decides whether each is a strength or a weakness by comparing it with rivals, industry benchmarks, past performance and the outside world.</p>
      <p>It judges <b>external factors</b> (the potential size of the market, customer preferences, <b>PESTEL</b> factors, that is ${M.PESTEL.slice(0, -1).join(', ')} and ${M.PESTEL.at(-1)}, and Porter’s Five Forces) to decide whether the climate is favorable.</p>
      ${swotTable}
      <p>The results drive strategic decisions: <b>build on</b> strengths, <b>address</b> weaknesses, <b>capitalize on</b> opportunities and <b>respond to</b> threats. For ${M.BIZ}:</p>
      <ul>${M.QUAD.map((Q, q) => `<li>${cap(Q.act)} ${Q.k.toLowerCase()}: ${M.ACTIONS[q]}.</li>`).join('')}</ul>`,
    cam: { target: [ST.swot, 0.4, 0.8], az: 0, el: 62, dist: 78 }, lit: 'actions', look: { act: 1 }, scene: 'swot',
    fig: 'From SWOT to action',
  },
];

export const PLATES = {
  functions: { text: 'The four functions of management, as stations on one loop: evaluating leads back to planning.', facts: s => { const f = M.FUNCS[M.funcNow(M.clk(s)).k]; return [['now', f.k], ['what', f.what]]; } },
  resources: { text: 'What management directs: human resources (employees), financial resources (money) and physical resources (equipment, buildings).', facts: () => M.RESOURCES.map(r => [r, r === 'human' ? 'employees' : r === 'financial' ? 'money, credit' : 'roasters, cafés, vans']) },
  work: { text: 'Management at work, going round the cycle.', facts: s => [['function', M.FUNCS[M.funcNow(M.clk(s)).k].k]] },
  ceo: { text: 'The chief executive leads the whole business and answers to its owners.', facts: () => [['level', 'executive']] },
  mission: { text: 'The vision and mission that every department’s work is aligned to.', facts: () => [['mission', M.ORG.mission]] },
  heads: { text: 'Department managers lead specialized departments and coordinate their employees’ work.', facts: s => { const d = M.ORG.depts[M.deptNow(M.clk(s)).k]; return [['department', d.k], ['manager', d.head], ['supervises', d.sup.join(', ')]]; } },
  supervisors: { text: 'Supervisors direct the day-to-day work of the employees who report to them.', facts: () => [['level', 'front line']] },
  links: { text: 'Reporting lines: each person reports to one manager above.', facts: () => [] },
  flow: { text: 'A directive runs down a department (red); a report comes back up (blue).', facts: s => [['department', M.ORG.depts[M.deptNow(M.clk(s)).k].k]] },
  manager: { text: 'A leader communicates with every stakeholder: speaking clearly and persuasively, listening, and acting on feedback.', facts: () => M.LEAD_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  stakeholders: { text: 'The people a business’s leaders deal with.', facts: s => [['now', M.STAKE[M.stakeNow(M.clk(s)).k]]] },
  messages: { text: 'A message out (red) and feedback back (blue).', facts: () => M.TALK_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  firm: { text: `${M.BIZ}: the work it does itself is where its core competencies lie.`, facts: () => [['tasks inside', `${M.TASKS.filter(t => !t.out).length}`], ['outsourced', `${M.TASKS.filter(t => t.out).length}`]] },
  tasks: { text: 'The day-to-day work, each task needing a competency.', facts: s => { const t = M.TASKS[M.taskNow(M.clk(s)).k]; return [['task', t.k], ['done by', t.who], ['competency', t.comp]]; } },
  staff: { text: 'Employees hired for, or trained in, the competency each task needs.', facts: () => M.TRAINING.map((k, i) => [i ? '' : 'training', k]) },
  outsourced: { text: 'Work outside the core competencies, bought from other firms.', facts: () => M.TASKS.filter(t => t.out).map(t => [t.k, t.who]) },
  paylines: { text: 'Hourly (ink), salary (gray) and commission (blue) pay for a hypothetical week.', facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['hourly', usd(M.payHourly())], ['salary', usd(M.paySalary())], ['commission', usd(M.payComm(q))]]; } },
  piece: { text: `Piece-rate pay: $${M.PAY.piece} for each unit made. It pays most in a busy week and least in a slow one.`, facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['pay', usd(M.payPiece(q))]]; } },
  week: { text: 'The week’s output, from slow to busy.', facts: s => [['output', `${Math.round(M.payQ(M.clk(s)))} units`]] },
  comp: { text: 'Total compensation: salary plus benefits. Hypothetical.', facts: () => M.COMP.map(c => [c.k, usd(c.v)]) },
  replace: { text: 'What it costs to replace a manager who leaves. Hypothetical.', facts: () => M.REPLACE.map(c => [c.k, usd(c.v)]) },
  keep: { text: 'What it costs to keep one: a raise and a bonus. Hypothetical.', facts: () => M.KEEP.map(c => [c.k, usd(c.v)]) },
  dashboard: { text: `${M.BIZ}’s KPIs, one for each kind of goal.`, facts: () => M.DASH.map(d => [d.k, `${d.fmt(d.v)} (target ${d.fmt(d.target)})`]) },
  ...Object.fromEntries(M.DASH.map(d => [`g-${d.k}`, { text: `A ${d.k} goal, measured by ${d.kpi}. ${M.met(d) ? 'Target met.' : 'Target missed.'}`, facts: () => [['KPI', d.kpi], ['result', d.fmt(d.v)], ['target', d.fmt(d.target)]] }])),
  stacks: { text: 'Each year’s revenue split into COGS, operating expenses and operating profit.', facts: () => M.FIN.map(y => [y.yr, `revenue ${usd(y.rev)}, COGS ${usd(y.cogs)}, operating expenses ${usd(y.opex)}`]) },
  opprofit: { text: 'Operating profit: revenue − COGS − operating expenses.', facts: () => M.FIN.map(y => [y.yr, `${usd(y.op)}, margin ${pc(y.opm)}`]) },
  cash: { text: 'Cash flow: the change in cash over the year. Profit and cash are not the same thing.', facts: () => M.FIN.map(y => [y.yr, `${y.cash < 0 ? '−' : '+'}${usd(Math.abs(y.cash))}`]) },
  cac: { text: 'Customer acquisition cost: marketing spending ÷ new customers.', facts: () => [['spending', usd(M.CUST.spend)], ['new customers', M.CUST.newCust.toLocaleString('en-US')], ['CAC', usd(M.CAC)]] },
  clv: { text: 'Customer lifetime value: average order × orders a year × years, built here year by year.', facts: () => [['order', `$${M.CUST.order}`], ['a year', `${M.CUST.visits}`], ['years', `${M.CUST.years}`], ['CLV', usd(M.CLV)]] },
  deliveries: { text: `Deliveries on time, ${M.GRID} at a time: red the late ones.`, facts: () => [['on time', pc(M.ON_TIME)], ['order accuracy', pc(M.ACCURACY)], ['cost a delivery', M.usd2(M.DELIV_EACH)]] },
  kpis: { text: 'This year’s KPIs, each against its own scale.', facts: s => { const b = M.BENCH[M.benchNow(M.clk(s)).k]; return [['KPI', b.k], ['this year', b.fmt(b.v)], ['vs last year', M.beats(b, b.last) ? 'better' : 'worse'], ['vs industry', M.beats(b, b.ind) ? 'better' : 'worse']]; } },
  internal: { text: 'An internal benchmark: the business’s own past.', facts: () => M.BENCH.map(b => [b.k, b.fmt(b.last)]) },
  external: { text: 'An external benchmark: the industry standard.', facts: () => M.BENCH.map(b => [b.k, b.fmt(b.ind)]) },
  goalflag: { text: 'The goal the strategy serves.', facts: () => [['now', pc(M.GOAL.from)], ['target', pc(M.GOAL.to)], ['within', `${M.GOAL.years} years`]] },
  strategy: { text: 'The strategy: how the business will reach the goal.', facts: () => [['strategy', M.STRAT]] },
  tactics: { text: 'Tactics: the actions that carry the strategy out.', facts: s => [['now', M.TACTICS[M.tacNow(M.clk(s)).k]]] },
  data: { text: 'The data that define, evaluate and modify the strategy.', facts: () => M.DATA.map((d, i) => [i ? '' : 'on', d]) },
  paced: { text: 'The PACED model: five steps of a deliberative decision.', facts: () => M.PACED.map(p => [p.k, p.what]) },
  alts: { text: 'The two alternatives on the table.', facts: () => M.ALT.map(a => [a.k, a.name]) },
  choice: { text: 'The decision, moving through the steps.', facts: s => { const i = Math.min(Math.floor(M.pacedAt(M.clk(s))), 4); return [['step', M.PACED[i].k]]; } },
  costs: { text: 'What each alternative costs up front.', facts: () => M.ALT.map(a => [a.k, usd(a.cost)]) },
  profits: { text: 'The additional profit each is projected to add each year.', facts: () => M.ALT.map(a => [a.k, usd(a.profit)]) },
  roi: { text: 'Return on investment: additional profit ÷ cost of the investment.', facts: () => M.ALT.map(a => [a.k, `${usd(a.profit)} ÷ ${usd(a.cost)} = ${pc(a.roi)}`]) },
  grid: { text: 'Each alternative scored 1–5 on each criterion; 5 is best (for risk, 5 is least risky).', facts: () => M.CRIT.map((c, i) => [c, `A ${M.SCORE.A[i]}, B ${M.SCORE.B[i]}`]) },
  weights: { text: 'How much each criterion counts. Moving weight from ROI to brand flips the decision.', facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return M.CRIT.map((c, i) => [c, w[i].toFixed(2)]); } },
  totals: { text: 'The weighted totals: the higher one (red) wins.', facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return [['A', M.total('A', w).toFixed(2)], ['B', M.total('B', w).toFixed(2)]]; } },
  market: { text: `${M.BIZ}’s local coffee market: Juniper (blue) and its rivals.`, facts: () => [] },
  potential: { text: 'The profit the forces leave to be made: it shrinks as they strengthen.', facts: () => [['forces', `${M.FORCE_SUM} of 25`]] },
  ...Object.fromEntries(M.FORCES.map((f, i) => [`f-${i}`, { text: `${cap(f.k)}: ${f.why}.`, facts: () => [['rating', `${f.v} of 5`], ['strong when', f.strong], ['weak when', f.weak]] }])),
  swotboard: { text: 'SWOT: rows inside and outside the business, columns helpful and harmful.', facts: () => M.QUAD.map(Q => [Q.k, `${Q.side}, ${Q.help ? 'helpful' : 'harmful'}`]) },
  factors: { text: `${M.BIZ}’s factors, each sorted into its quadrant.`, facts: s => { const f = M.SWOT[M.swotNow(M.clk(s)).k]; return [['factor', f.k], ['quadrant', M.QUAD[f.q].k]]; } },
  actions: { text: 'What to do with each quadrant.', facts: () => M.QUAD.map((Q, q) => [Q.act, M.ACTIONS[q]]) },
};
