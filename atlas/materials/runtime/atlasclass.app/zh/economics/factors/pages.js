// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.35, 4, 4.77
const usd = v => `$${g(v)}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WAGE, P = M.PRICE, H = M.HIRE, E0 = M.E0, SE = M.SHIFT_END, MO = M.MONO, CO = M.COMP, B = M.BEST;
const Ls = M.TP.map((_, L) => L);
// the hiring table: every page reads it
const hireTable = tbl(['workers', "总产量", 'MP', "总收益", 'MRP'], Ls.map(L => [L, M.TP[L], L ? M.MP[L - 1] : '–', `$${M.TR[L]}`, L ? `$${M.MRP[L - 1]}` : '–']));
const mrTable = tbl(['workers', 'MP', "这些箱子的 MR", "MRP = MP × MR", "MP × P"], M.MP.map((m, i) => [i + 1, m, usd(M.MR[i]), `$${M.MRP_MR[i]}`, `$${M.MRP[i]}`]));
const costTable = tbl(['workers', "MP<sub>L</sub>", "MP<sub>L</sub>/<i>W</i>", '', 'machines', "MP<sub>K</sub>", "MP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, m, g(M.perL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? M.MPK[i] : '', i < M.MPK.length ? g(M.perK[i]) : '']));
const profitTable = tbl(['workers', "MRP<sub>L</sub>", "MRP<sub>L</sub>/<i>W</i>", '', 'machines', "MRP<sub>K</sub>", "MRP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, `$${M.MRP[i]}`, g(M.revL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? `$${M.MRPK[i]}` : '', i < M.MPK.length ? g(M.revK[i]) : '']));
const monoTable = tbl(['workers', "工资（供给）", "总成本", 'MRC', 'MRP'], M.MRC.map((c, i) => [i + 1, `$${M.sW(i + 1)}`, `$${M.TC[i + 1]}`, `$${c}`, `$${M.MRP[i]}`]));
const F1 = M.FLOOR_END[1], F2 = M.FLOOR_END[2];

export const PAGES = [
  {
    kicker: "第 5 章", title: "要素市场", sub: "工资与劳动需求",
    body: `
      <p class="lede">厂商出售商品，但也要购买：工人、机器、土地。这些购买发生在<b>要素市场</b>，它们的价格就是工资、利息和地租。</p>
      <p>图中是一个假想的草莓采摘工市场，以及在其中雇人的 ${M.FIRMS} 家农场之一。左边，劳动的需求与供给决定了工资，每天 ${usd(E0.W)}。右边，农场把这个工资当作既定：对它来说，劳动按 ${usd(E0.W)} 供给，想要多少工人都有。它一直雇到下一个工人带来的收入低于工资为止：${H} 名工人。当更多人想做农活时，市场供给右移，工资下降，农场雇得更多。</p>
      <p>这一对图就是本章的核心。一个工人值多少钱，取决于他的<b>边际收益产品</b>：他多生产的产出，乘以这些产出的售价。厂商一直雇到这个数额等于工人的成本，即<b>边际资源成本</b>为止。在竞争性的劳动市场上，这个成本就是工资；当一家厂商是唯一的雇主，即<b>买方垄断</b>时，这个成本高于工资，厂商雇的工人更少，付的工资也更低。</p>
      <p>这是 AP 微观经济学的第 5 单元，占选择题部分的 10–13%。它依靠第 3 单元的成本曲线和边际思维，只有一处不同：现在厂商是买方。</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -8, el: 6, dist: 42 }, lit: 'firmwage', look: {}, scene: 'side',
    fig: "市场决定工资；农场接受它",
  },
  {
    kicker: '5.1', title: "要素市场", sub: "派生需求，以及谁付钱给谁",
    body: `
      <p class="lede">在要素市场上，产品市场里的角色颠倒过来：<b>家庭出售</b>生产要素，<b>厂商购买</b>它们。</p>
      <p>每种要素都有自己的价格：<b>劳动</b>得到<b>工资</b>，<b>资本</b>得到<b>利息</b>，<b>土地</b>得到<b>地租</b>。这些价格是信号。护士的高工资告诉学生去学护理；高地租告诉地主把土地用在那个用途上。</p>
      <p>厂商需要工人，不是为了工人本身，而是为了他生产的东西。它对劳动的需求是<b>派生需求</b>：由对其产品的需求派生而来。除非人们想要草莓，否则没人需要草莓采摘工。厂商是否雇人取决于三件事：工人的生产率、他所生产产品的价格，以及他的成本。</p>
      <p>和任何市场一样，其他条件不变：</p>
      <ul>
        <li>劳动的<b>需求量</b>随工资上升而减少：现在每个工人必须为厂商多赚一些，才值得雇用；</li>
        <li>劳动的<b>供给量</b>随工资上升而增加：更高的工资把人们从其他工作和闲暇中吸引过来。</li>
      </ul>
      <p>图中让工资偏离均衡，为 ${usd(E0.W)}。高于均衡时，想工作的人比农场想雇的多：劳动过剩，也就是失业。低于均衡时，农场缺工人。无论哪种情况，缺口都会把工资推回均衡。</p>`,
    cam: { target: [ST.labor + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'lgap', look: {}, scene: 'labor',
    fig: "劳动的需求量与供给量",
  },
  {
    kicker: '5.1', title: "总产量与边际产量", sub: "每个工人增加的量",
    body: `
      <p class="lede">在其他投入都固定时，多雇一个工人使总产量发生的变化，就是<b>劳动的边际产量</b>（MP）。</p>
      <p>农场的田地和设备是固定的。它的雇用表：</p>
      ${hireTable}
      <p>第一名工人每天采摘 ${M.MP[0]} 箱。第二名增加 ${M.MP[1]}：总产量从 ${M.TP[1]} 增加到 ${M.TP[2]}。之后每名工人增加的都更少，${M.MP.join(', ')}。这就是<b>边际报酬递减</b>（第 3 单元）：田地固定，每名新采摘工的活动空间更小，可采的植株更少。</p>
      <p>图中沿着总产量一个工人一个工人地走。蓝色：多一名工人。红色：该工人增加的箱数，每一步都比上一步短。右边这些台阶变成柱：边际产量下降，而它的下降将使劳动需求向下倾斜。</p>
      <p>最后两列标上了价格，这是下一页的主题。</p>`,
    cam: { target: [ST.tp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'tpsteps', look: {}, scene: 'tp',
    fig: "每个工人增加的更少",
  },
  {
    kicker: '5.1', title: "边际收益产品", sub: "MRP = MP × P",
    body: `
      <p class="lede">一名工人的<b>边际收益产品</b>（MRP）是雇用他使总收益发生的变化：MRP = ΔTR ÷ ΔL。它等于他的边际产量乘以边际收益，即 MRP = MP × MR。</p>
      <p>农场在完全竞争市场上销售，不论卖多少，每箱都是 ${usd(P)}，所以它的边际收益就是价格，MRP = MP × P。（这也叫<b>边际产量价值</b>，VMP<sub>L</sub> = MP<sub>L</sub> × P。）</p>
      <p>第二名工人增加 ${M.MP[1]} 箱：${M.MP[1]} × ${usd(P)} = ${usd(M.MRP[1])}。从表中看，总收益从 ${usd(M.TR[1])} 增加到 ${usd(M.TR[2])}：同样是 ${usd(M.MRP[1])}。每名工人的 MRP：${M.MRP.map(v => usd(v)).join(', ')}。</p>
      <p>图中把边际产量的蓝色柱（箱）乘以价格，变成 MRP 的红色柱（美元）。形状相同，单位不同：MRP 下降，因为 MP 下降。</p>
      <p>MRP 曲线就是厂商的<b>劳动需求曲线</b>：它说明每名工人对厂商值多少钱，因而在每个工资下会雇多少人。草莓价格更高，或者工人生产率更高，都会使每根柱升高。</p>`,
    cam: { target: [ST.mrp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'mrpb', look: { mr: 0 }, scene: 'mrp',
    fig: "MP 乘以价格",
  },
  {
    kicker: '5.1', title: "边际资源成本", sub: "多一名工人的成本",
    body: `
      <p class="lede"><b>边际资源成本</b>（MRC，也叫边际要素成本，MFC）是多雇一个单位某种要素使总成本发生的变化：MRC = ΔTC ÷ ΔL。</p>
      <p>农场是 ${M.FIRMS} 家雇用采摘工的农场之一。它太小，无法影响工资：每天 ${usd(W)}，它可以雇一名工人，也可以雇七名。所以每名工人恰好给它的成本增加 ${usd(W)}：MRC = <i>W</i>。</p>
      <p>一个工人一个工人地比较。图中依次指向每名工人：</p>
      <ul>
        <li>第 1 名工人：MRP ${usd(M.MRP[0])}，MRC ${usd(W)}。他给利润增加 ${usd(M.MRP[0] - W)}：雇用；</li>
        <li>第 ${H} 名工人：MRP ${usd(M.MRP[H - 1])} = MRC。雇用他不改变利润；按惯例厂商会雇他，他是 MRP ≥ MRC 的最后一名工人；</li>
        <li>第 ${H + 1} 名工人：MRP ${usd(M.MRP[H])} &lt; ${usd(W)}。他会使农场损失 ${usd(W - M.MRP[H])}：停止。</li>
      </ul>
      <p>每根被雇用的柱分成两部分。蓝色，到工资为止：付给工人的报酬。红色，在工资之上：他在工资之外给利润增加的部分，${M.MRP.slice(0, H).map(v => usd(v - W)).join(' + ')} = 每天共 ${usd(M.GAIN)}。</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -3, el: 3, dist: 29 }, lit: 'hcheck', look: { sweep: 0 }, scene: 'hire',
    fig: "MRP 与 MRC，逐个工人比较",
  },
  {
    kicker: '5.2', title: "劳动需求的移动", sub: "产品价格与生产率",
    body: `
      <p class="lede">工资的变化使厂商<b>沿着</b>它的劳动需求曲线移动。任何在每个工资下改变 MRP 的因素的变化，都会使需求曲线<b>移动</b>。</p>
      <p>MRP = MP × P，所以任何一部分变化，劳动需求都会移动：</p>
      <ul>
        <li><b>产品的价格。</b>劳动需求派生于对产品的需求。如果草莓卖得更贵，每名采摘工的 MRP 都上升：采摘工的需求右移。如果卖得更便宜，则左移。</li>
        <li><b>生产率。</b>更好的工具、更多可配合使用的资本、更多培训：每名工人生产得更多，所以 MP 和 MRP 上升，需求右移。</li>
        <li><b>其他投入的价格。</b>如果替代采摘工的机器变便宜了，农场会多用机器、少用采摘工（替代品）。如果采摘工配合使用的机器变便宜了，农场会两者都多用（互补品）。</li>
        <li>在市场上雇人的<b>厂商数量</b>。</li>
      </ul>
      <p>图中，在每个工资下需求移动 ${M.SH * 100} 名工人。右移：工资上升到 ${usd(SE.dUp.W)}，就业上升到 ${SE.dUp.L * 100}。左移：工资下降到 ${usd(SE.dDown.W)}，就业下降到 ${SE.dDown.L * 100}。当需求移动时，工资和就业向<b>同一</b>方向变化。</p>`,
    cam: { target: [ST.ld + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ld1', look: {}, scene: 'ld',
    fig: "劳动需求移动",
  },
  {
    kicker: '5.2', title: "劳动供给的移动", sub: "谁想做这份工作",
    body: `
      <p class="lede">当每个工资下愿意做某项工作的人数发生变化时，劳动供给<b>移动</b>。它的决定因素：</p>
      <ul>
        <li><b>移民</b>和适龄劳动人口的规模；以及其<b>年龄分布</b>（一波退休潮使供给左移）。</li>
        <li><b>教育和培训</b>：培养更多护士，使护士的供给右移。</li>
        <li><b>工作条件</b>：更安全或更愉快的工作，在同样工资下吸引更多人。</li>
        <li><b>其他选择</b>：如果工人能做的其他工作的工资上升，对这份工作的供给左移。</li>
        <li>对<b>闲暇的偏好</b>，以及关于谁来工作、做什么工作的<b>文化期望</b>。</li>
      </ul>
      <p>图中，在每个工资下供给移动 ${M.SH * 100} 名工人。右移，就像更多人想做农活时：工资下降到 ${usd(SE.sUp.W)}，就业上升到 ${SE.sUp.L * 100}。左移：工资上升到 ${usd(SE.sDown.W)}，就业下降到 ${SE.sDown.L * 100}。当供给移动时，工资和就业向<b>相反</b>方向变化。</p>
      <p>工资本身的变化两者都不是：它是沿着供给曲线的移动，即劳动供给量的变化。</p>`,
    cam: { target: [ST.ls + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ls1', look: {}, scene: 'ls',
    fig: "劳动供给移动",
  },
  {
    kicker: '5.3', title: "完全竞争的劳动市场", sub: "市场决定工资；厂商接受它",
    body: `
      <p class="lede">在<b>完全竞争的劳动市场</b>上，许多厂商雇用同一种工人，许多工人提供这种劳动。没有哪家厂商能影响工资：每家都是<b>工资接受者</b>。</p>
      <p>AP 考试把它画成并排的两幅图。左边是市场：向下的需求 <i>D</i><sub>L</sub>，向上的供给 <i>S</i><sub>L</sub>，相交于工资 <i>W</i>* = ${usd(E0.W)}，工人 ${E0.L * 100} 名。右边是一家厂商：在这个工资下，它想雇多少就能雇多少，所以对厂商的劳动供给在 <i>W</i>* 处是<b>水平的</b>，它同时也是厂商的 MRC。标注为 <i>S</i> = MRC = <i>W</i>。</p>
      <p>厂商在它的需求 MRP 与这条线相交处雇用：<b>MRP = MRC = <i>W</i></b>。即 ${H} 名工人；${M.FIRMS} 家农场合起来雇 ${M.FIRMS * H} 名，即市场的数量。</p>
      <p>图中市场供给右移：工资下降到 ${usd(SE.sUp.W)}，农场的红线随之下移，农场雇 ${M.lOf(SE.sUp.W)} 名。左移时，工资上升到 ${usd(SE.sDown.W)}，它雇 ${M.lOf(SE.sDown.W)} 名。市场改变工资；厂商改变雇多少人。</p>
      <p>即使厂商在产品市场上自己定价，它在劳动市场上也可以是工资接受者：一个本地垄断者仍然可以按通行工资雇收银员。</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -3, el: 3, dist: 42 }, lit: 'market', look: {}, scene: 'side',
    fig: "市场与厂商并排",
  },
  {
    kicker: '5.3', title: "雇多少人", sub: "MRP 是厂商的劳动需求",
    body: `
      <p class="lede">完全竞争劳动市场上的厂商，只要劳动的边际收益产品不低于市场工资，就继续雇人，并在 MRP = <i>W</i> 处停下。</p>
      <p>图中改变工资，让农场自己选择：</p>
      ${tbl(['wage', ...M.HIRE_STOPS.map(w => usd(w))], [["雇用的工人数", ...M.HIRE_STOPS.map(w => M.hires(w))]])}
      <p>在每个工资下，农场沿着 MRP 柱往下雇，直到最后一根不低于工资的柱。所以每个工资下的雇用人数可以从 MRP 曲线上读出：<b>MRP 就是厂商的劳动需求曲线</b>，它向下倾斜，因为边际产量下降。</p>
      <p>比这少雇一名工人，就放弃了一个 MRP 超过工资的工人：利润减少。多雇一名，就增加了一个 MRP 低于工资的工人：利润又减少。要素市场上的利润最大化法则，与产品市场上的 MR = MC（第 3 单元）是同一个边际法则，只是从投入的一侧来看。</p>
      <p>考试时：找出最后一名 MRP 不低于工资的工人。工资为 ${usd(W)} 时，那是第 ${H} 名工人，他的 MRP 是 ${usd(M.MRP[H - 1])}；第 ${H + 1} 名的是 ${usd(M.MRP[H])}。</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -4, el: 4, dist: 29 }, lit: 'hgain', look: { sweep: 1 }, scene: 'hire',
    fig: "工资下降；农场雇得更多",
  },
  {
    kicker: '5.3', title: "当厂商自己定价时", sub: "MRP = MP × MR",
    body: `
      <p class="lede">如果厂商必须降价才能多卖，它的边际收益就低于价格，它的 MRP 是 MP × MR：比 MP × P 更低，下降也更快。</p>
      <p>假设（纯属假想）农场是这种浆果的唯一卖家，必须降价才能多卖几箱。它的工人采得一样多，但每多出一箱带来的收入更少：</p>
      ${mrTable}
      <p>红色柱是 MP × MR；灰色的虚影是先前的 MP × P。在 ${usd(W)} 的市场工资下，农场现在只雇 ${M.HIRE_MR} 名工人（MRP ${usd(M.MRP_MR[M.HIRE_MR - 1])}），而不是 ${H} 名。它所有销量的售价随着雇人增多而下降，雇 ${M.HIRE_MR} 名工人时从每箱 ${usd(M.TR_MR[1] / M.TP[1])} 降到 ${usd(M.TR_MR[M.HIRE_MR] / M.TP[M.HIRE_MR])}。</p>
      <p>法则没有变：在 MRP = MRC 处雇用。只是 MRP 要用 MR 来算。这家厂商仍然是工资接受者：它在<b>产出</b>市场上是不完全竞争的，在<b>劳动</b>市场上是完全竞争的，这是两个独立的问题。</p>`,
    cam: { target: [ST.mrp + 4.2, 0.3, 0], az: -3, el: 3, dist: 29 }, lit: 'mrb', look: { mr: 1 }, scene: 'mrp',
    fig: "MP 乘以 MR",
  },
  {
    kicker: '5.3', title: "成本最小的组合", sub: "MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>",
    body: `
      <p class="lede">要以最低成本生产，厂商使用各种投入的方式，要使花在每种投入上的最后一美元带来相同的边际产量：MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>。</p>
      <p>现在农场还可以租用采摘机器，每天 <i>r</i> = ${usd(M.RENT)}。每种投入的边际产量，以及每美元的边际产量（AP 表格就是这样各列一项）：</p>
      ${costTable}
      <p>为什么要相等？假设 MP<sub>L</sub>/<i>W</i> 是 ${g(M.perL[0])}，而 MP<sub>K</sub>/<i>r</i> 是 ${g(M.perK[2])}。把一美元从机器移到工人身上，得到的箱数比损失的更多：产出相同，成本更低。只有当花在每种投入上的最后一美元买到同样多的产出时，转换才没有任何好处。</p>
      <p>图中对两种投入同时降低一个水平线，并把每种投入用到这条线为止。每美元 ${g(M.COST_STOPS[0])} 箱时：${M.useAt(M.perL, M.COST_STOPS[0])} 名工人和 ${M.useAt(M.perK, M.COST_STOPS[0])} 台机器。${g(M.COST_STOPS[1])} 时：${M.useAt(M.perL, M.COST_STOPS[1])} 和 ${M.useAt(M.perK, M.COST_STOPS[1])}。${g(M.COST_STOPS[2])} 时：${M.useAt(M.perL, M.COST_STOPS[2])} 和 ${M.useAt(M.perK, M.COST_STOPS[2])}。每一个都是生产其产出的成本最低方式。哪一个最好取决于箱子的价格：见下一页。</p>`,
    cam: { target: [ST.cost - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'costline', look: {}, scene: 'cost',
    fig: "每种投入的最后一美元",
  },
  {
    kicker: '5.3', title: "利润最大化的组合", sub: "MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1",
    body: `
      <p class="lede">要使利润最大化，厂商使用每种投入，直到它的 MRP 等于它的价格：MRP<sub>L</sub> = <i>W</i> 且 MRP<sub>K</sub> = <i>r</i>。两边同除，MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1。</p>
      <p>把每个边际产量乘以一箱的价格 ${usd(P)}：</p>
      ${profitTable}
      <p>比值大于 1，说明花在该投入上的最后一美元带回的多于一美元：多用。小于 1，则少用。农场在两者都为 1 处停下：<b>${B.L} 名工人</b>（MRP ${usd(M.MRP[B.L - 1])} = 工资）和 <b>${B.K} 台机器</b>（MRP ${usd(M.MRPK[B.K - 1])} = 租金）。</p>
      <p>每个利润最大化的组合都是成本最低的：在 ${B.L} 名工人和 ${B.K} 台机器时，MP<sub>L</sub>/<i>W</i> = ${M.MP[B.L - 1]}/${W} = ${g(M.perL[B.L - 1])}，MP<sub>K</sub>/<i>r</i> = ${M.MPK[B.K - 1]}/${M.RENT} = ${g(M.perK[B.K - 1])}。但并非每个成本最低的组合都使利润最大。在 ${M.useAt(M.perL, M.COST_STOPS[0])} 名工人和 ${M.useAt(M.perK, M.COST_STOPS[0])} 台机器时，比值相等，为 ${g(M.PROFIT_STOPS[0])}：每种投入带来的回报仍然高于它的成本，所以农场应该扩大。</p>`,
    cam: { target: [ST.profit - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'profitline', look: {}, scene: 'profit',
    fig: "每种投入都到比值为 1",
  },
  {
    kicker: '5.4', title: "买方垄断", sub: "劳动的唯一买者",
    body: `
      <p class="lede"><b>买方垄断</b>是只有一个买者的市场：这里指镇上唯一的雇主。它面对整条向上倾斜的劳动供给曲线，所以要多雇一名工人，就必须提高工资，而且是给所有人。</p>
      <p>小镇的劳动供给（假想的）：要吸引 <i>L</i> 名工人，雇主必须向他们所有人每天支付 ${usd(M.SUP.a)} + ${usd(M.SUP.b)} × <i>L</i>。</p>
      ${monoTable}
      <p>第四名工人需要 ${usd(M.sW(4))}，已有的三个人也必须从 ${usd(M.sW(3))} 加到 ${usd(M.sW(4))}。总成本从 ${usd(M.TC[3])} 变为 ${usd(M.TC[4])}：第四名工人的 MRC 是 ${usd(M.MRC[3])}，即他的工资加上 3 × ${usd(M.SUP.b)} 的加薪。</p>
      <p>图中每根柱都是这样构成的：蓝色，是从供给曲线读出的新工人的工资；上面的红色，是给其他所有人的加薪。柱顶描出<b>MRC 曲线</b>，它位于供给曲线<b>上方</b>，上升的速度是供给曲线的两倍。对买方垄断者来说，一名工人的边际资源成本大于他的工资。</p>
      <p>（对第一名工人，两者相等：没有别人需要加薪。）</p>`,
    cam: { target: [ST.mono + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'mraise', look: {}, scene: 'mono',
    fig: "工资，加上所有人的加薪",
  },
  {
    kicker: '5.4', title: "工人更少，工资更低", sub: "买方垄断的结果",
    body: `
      <p class="lede">买方垄断者在<b>MRP = MRC</b> 处雇用，然后支付吸引那么多工人所需的最低工资，沿着往下读到<b>供给曲线</b>。</p>
      <p>根据上一页的表（MRP 是前面农场的）：</p>
      <ul>
        <li>MRP ≥ MRC 就雇：第 ${MO.L} 名工人的 MRP 是 ${usd(M.MRP[MO.L - 1])}，MRC 是 ${usd(MO.mrc)}；第 ${MO.L + 1} 名工人，MRP ${usd(M.MRP[MO.L])} 但 MRC ${usd(M.MRC[MO.L])}。所以 <i>Q</i><sub>m</sub> = ${MO.L}；</li>
        <li>工资：${MO.L} 名工人愿意为 ${usd(MO.W)} 前来，所以 <i>W</i><sub>m</sub> = ${usd(MO.W)}，而不是 ${usd(MO.mrc)}。</li>
      </ul>
      <p>面对同样供给的竞争性劳动市场，会稳定在 MRP 与供给相交处：${CO.L} 名工人，工资 ${usd(CO.W)}。买方垄断者雇<b>更少的工人</b>（${MO.L}，对 ${CO.L}），付<b>更低的工资</b>（${usd(MO.W)}，对 ${usd(CO.W)}）。第 ${MO.L} 名工人带来 ${usd(M.MRP[MO.L - 1])}，却只拿到 ${usd(MO.W)}。</p>
      <p>作图：MRP 向下倾斜；供给向上倾斜；MRC 从供给的起点出发，攀升到它的上方。在 MRP = MRC 之下标出 <i>Q</i><sub>m</sub>，然后一直向下取到供给曲线，得到 <i>W</i><sub>m</sub>。最常见的错误是从 MRC 或 MRP 上读工资。</p>`,
    cam: { target: [ST.monoeq + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'qmono', look: {}, scene: 'monoeq',
    fig: "MRP = MRC，工资取自供给",
  },
  {
    kicker: '5.4', title: "最低工资", sub: "在买方垄断和竞争性市场中",
    body: `
      <p class="lede">高于买方垄断工资的最低工资会改变买方垄断者的 MRC：在愿意按最低工资工作的人数以内，每名工人的成本恰好就是最低工资。定得合适，它能同时提高工资<b>和</b>就业。</p>
      <p>最低工资为 ${usd(M.FLOORS[1])} 时，雇主最多可以雇 ${F1.willing} 名工人而不提高任何人的工资：在这个范围内，MRC 平坦地保持在 ${usd(M.FLOORS[1])}。它在 MRP 与之相交处雇用：<b>${usd(F1.W)} 时雇 ${F1.L} 名工人</b>，比没有最低工资时 ${usd(MO.W)} 的 ${MO.L} 名更多。这就是竞争性的结果。</p>
      <p>定得太高，下限就会减少工作岗位。在 ${usd(M.FLOORS[2])} 时，有 ${F2.willing} 人想工作，但第 ${F2.L} 名工人之后 MRP 低于 ${usd(M.FLOORS[2])}：雇了 ${F2.L} 人，${F2.willing - F2.L} 人没有工作。雇的人不会比完全没有下限时更多，尽管他们拿得更多；再高的最低工资，岗位会比买方垄断时更少。最低工资定在 MRP 与供给相交的工资 ${usd(CO.W)} 时，就业最多。</p>
      <p>在<b>完全竞争</b>的劳动市场上没有这样的区间。高于均衡（5.1）、起约束作用的最低工资，会增加劳动供给量、减少劳动需求量：岗位更少，并出现劳动过剩，即失业。</p>`,
    cam: { target: [ST.minw + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'ffloor', look: {}, scene: 'minw',
    fig: "工资的下限",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.U(s, 'side'));
const shiftFacts = (key, isD) => s => { const sh = M.shiftAt(M.U(s, key)), a = M.SH * sh.g * sh.sgn, e = isD ? M.mkt(a, 0) : M.mkt(0, a); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["移动了", `${g(a * 100)} workers`]]; };
const hireW = (s, sweep) => sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : W;
const lv = (s, key, stops) => M.stepThrough(M.U(s, key), stops).x;
export const PLATES = {
  market: { text: "草莓采摘工的市场：需求是各农场 MRP 曲线之和；供给是每个工资下愿意采摘的人。两者相交决定了每家农场支付的工资。", facts: s => { const e = side(s); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["供给移动了", `${g(e.b * 100)} workers`]]; } },
  firmwage: { text: "农场接受的工资：水平线，因为按市场工资，农场想雇多少就能雇多少。它是对农场的劳动供给，也是它的边际资源成本。", facts: s => [["S = MRC = W", usd(side(s).W)]] },
  firmmrp: { text: "农场的劳动需求：每名工人的边际收益产品，MP × P。它向下倾斜，因为边际产量下降。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  firmhire: { text: "农场在 MRP = MRC = W 处雇用。", facts: s => [['wage', usd(side(s).W)], ["雇用的工人数", g(side(s).l)]] },
  lmkt: { text: "劳动需求向下倾斜：更高的工资必须由每名工人的 MRP 赚回来。供给向上倾斜：更高的工资吸引更多人来做这份工作。", facts: () => [["均衡工资", usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  lgap: { text: "工资高于均衡时，想工作的人多于被雇的人：劳动过剩（失业）。低于均衡时，厂商缺工人。箭头是对工资的压力。", facts: s => { const w = M.heldW(M.U(s, 'labor')); return [['wage', usd(w)], ["劳动需求量", `${g(M.qD(w) * 100)}`], ["劳动供给量", `${g(M.qS(w) * 100)}`]]; } },
  lwage: { text: "偏离均衡的工资，以及它与每条曲线相交的位置。", facts: s => [['wage', usd(M.heldW(M.U(s, 'labor')))]] },
  tpcurve: { text: "总产量：固定田地上，每个工人数所采摘的每天箱数。它上升，但越来越慢。", facts: () => M.TP.map((q, L) => [`${L} workers`, `${q} crates`]) },
  tpsteps: { text: "每相邻两点之间：多一名工人（蓝色）和该工人增加的箱数（红色），即他的边际产量。红色台阶变短：边际报酬递减。", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `+${m} 箱`]) },
  tpwalker: { text: "农场的劳动力和产出，一个工人一个工人地看。", facts: s => { const x = M.tpX(M.U(s, 'tp')); return [['workers', g(x)], ["每天箱数", g(M.tpOf(x))]]; } },
  mpbars: { text: "每名工人的边际产量，以每天箱数计：下降。", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mpb: { text: "边际产量：每名工人增加的箱数。", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mrpb: { text: `边际收益产品：每名工人的边际产量乘以一箱的价格 $${P}。即雇用他使总收益发生的变化。`, facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × $${P} = ${usd(v)}`]) },
  mrpghost: { text: "MP × P，即农场按永不下降的价格销售时。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  mrb: { text: "农场必须降价才能多卖时的 MRP：MP × MR，低于 MP × P。", facts: () => M.MRP_MR.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × ${usd(M.MR[i])} = ${usd(v)}`]) },
  mrwage: { text: "市场工资：只要 MRP 不低于它，就雇用。", facts: () => [['wage', usd(W)], ["已雇用，MP × P", `${H}`], ["已雇用，MP × MR", `${M.HIRE_MR}`]] },
  hmrp: { text: "MRP 曲线：农场愿意付给每名工人的最高数额，因此是它的劳动需求曲线。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hgain: { text: "对每名被雇用的工人，他的 MRP 中高出工资的部分：他给农场利润增加的量。", facts: s => { const w = hireW(s, true), n = M.hires(w); return [['wage', usd(w)], ['hired', `${n}`], ["工资之外增加的部分", usd(M.MRP.slice(0, n).reduce((a, v) => a + v - w, 0))]]; } },
  hpaid: { text: "对每名被雇用的工人，他的 MRP 中作为工资付给他的部分。", facts: () => [["MRC = W", "市场工资，对每名工人都一样"]] },
  hghost: { text: "未被雇用的工人：他们的 MRP 低于工资。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hwage: { text: "工资：在竞争性劳动市场上，每名工人的边际资源成本。", facts: () => [['MRC', "= W"]] },
  hcheck: { text: "正在权衡的工人：如果他的 MRP 不低于他的 MRC，就雇用他。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${usd(v)} ${v >= W ? '≥' : '<'} ${usd(W)}`]) },
  ld0: { text: "移动之前的需求、供给和均衡。", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ld1: { text: "劳动需求：随产品价格、生产率、其他投入的价格和厂商数量而移动。", facts: shiftFacts('ld', true) },
  ldeq: { text: "新的均衡：需求移动之后，工资和就业向同一方向变化。", facts: shiftFacts('ld', true) },
  ls0: { text: "移动之前的需求、供给和均衡。", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ls1: { text: "劳动供给：随移民、教育、工作条件、年龄分布、其他选择、闲暇偏好和文化期望而移动。", facts: shiftFacts('ls', false) },
  lseq: { text: "新的均衡：供给移动之后，工资和就业向相反方向变化。", facts: shiftFacts('ls', false) },
  costL: { text: `每名工人每美元工资（$${W}）的边际产量。红色：在这一水平上使用的工人。`, facts: () => M.perL.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]}/${W} = ${g(v)}`]) },
  costK: { text: `每台机器每美元租金（$${M.RENT}）的边际产量。蓝色：在这一水平上使用的机器。`, facts: () => M.perK.map((v, i) => [`machine ${i + 1}`, `${M.MPK[i]}/${M.RENT} = ${g(v)}`]) },
  costline: { text: "最后一美元的边际产量，两种投入相同：成本最小法则。", facts: s => { const l = lv(s, 'cost', M.COST_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.perL, l)}`], ['machines', `${M.useAt(M.perK, l)}`]]; } },
  profitL: { text: `每名工人每美元工资（$${W}）的 MRP。高于 1，他赚回的比他的成本多。`, facts: () => M.revL.map((v, i) => [`worker ${i + 1}`, `${M.MRP[i]}/${W} = ${g(v)}`]) },
  profitK: { text: `每台机器每美元租金（$${M.RENT}）的 MRP。`, facts: () => M.revK.map((v, i) => [`machine ${i + 1}`, `${M.MRPK[i]}/${M.RENT} = ${g(v)}`]) },
  profitline: { text: "花在每种投入上的最后一美元带来的收入。两者都为 1 处利润最大。", facts: s => { const l = lv(s, 'profit', M.PROFIT_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.revL, l)}`], ['machines', `${M.useAt(M.revK, l)}`]]; } },
  msup: { text: `对镇上唯一雇主的劳动供给：要吸引 L 名工人，它必须向他们所有人每天支付 $${M.SUP.a} + $${M.SUP.b}L。`, facts: () => M.MRC.map((_, i) => [`${i + 1} workers`, usd(M.sW(i + 1))]) },
  mmrc: { text: "边际资源成本：多雇一名工人使工资总额发生的变化。在供给之上，因为每多雇一人都会提高所有人的工资。", facts: () => M.MRC.map((c, i) => [`worker ${i + 1}`, usd(c)]) },
  mwage: { text: "新工人的工资，从供给曲线上读出。", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ["他的工资", usd(M.sW(n))]]; } },
  mraise: { text: "多雇一人时，付给已在工作的所有人的加薪。工资加上这些就是 MRC。", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ['raises', `${n - 1} × $${M.SUP.b} = ${usd((n - 1) * M.SUP.b)}`], ['MRC', usd(M.MRC[n - 1])]]; } },
  qcurves: { text: "农场的 MRP（它的劳动需求）和小镇的劳动供给。", facts: () => [["MRP 与供给相交", `${CO.L} workers, ${usd(CO.W)}`]] },
  qmrc: { text: "MRC：在供给之上。买方垄断者在它与 MRP 相交处雇用。", facts: () => [["MRP = MRC", `${MO.L} workers, ${usd(MO.mrc)}`]] },
  qmono: { text: "买方垄断者在 MRP = MRC 处雇用，并按供给曲线上的工资支付。", facts: () => [['workers', `${MO.L}`], ['wage', usd(MO.W)], ["最后一名工人的 MRP", usd(M.MRP[MO.L - 1])]] },
  qcomp: { text: "同样供给下的竞争性结果：MRP 与供给相交处。", facts: () => [['workers', `${CO.L}`], ['wage', usd(CO.W)]] },
  qmove: { text: "从竞争性结果到买方垄断：工人更少，工资更低。", facts: () => [['workers', `${CO.L} → ${MO.L}`], ['wage', `${usd(CO.W)} → ${usd(MO.W)}`]] },
  fcurves: { text: "买方垄断者的 MRP、劳动供给，以及没有下限时的 MRC。", facts: () => [["没有下限", `${MO.L} 名工人，工资 ${usd(MO.W)}`]] },
  ffloor: { text: "最低工资。到它与供给相交处为止，每名工人的成本恰好是最低工资：这是新的 MRC。", facts: () => M.FLOORS.slice(1).map((w, i) => [`minimum ${usd(w)}`, `${g(M.FLOOR_END[i + 1].L)} hired`]) },
  fgap: { text: "愿意按最低工资工作、但雇主不会雇用的人：对他们来说，MRP 低于最低工资。", facts: () => [[`at ${usd(M.FLOORS[2])}`, `${g(F2.willing - F2.L)} 人没有工作`]] },
  fpt: { text: "就业和支付的工资，在 MRP 与新 MRC 相交处。", facts: s => { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return [['hired', g(o.L)], ['wage', usd(o.W)]]; } },
};
