// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 61.44, 24, 0.5
const usd = v => `${v < -1e-9 ? '−' : ''}$${g(Math.abs(v))}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK, C = M.COST, K = M.CASES, [PR, BE, LO, SH] = K;
const n0 = M.MK.n0 * 1000, n1 = M.MK.n1 * 1000, farms = n => n.toLocaleString('en-US');
// the bakery's table, the farm's cost tables, and the profit table at the high price
const workTable = tbl(["工人 <i>L</i>", ...W.map(r => r.L)], [["总产量", ...W.map(r => r.tp)], ["边际产量", '–', ...W.slice(1).map(r => f(r.mp, 0))], ["平均产量", '–', ...W.slice(1).map(r => g(r.ap))]]);
const totTable = tbl(["<i>Q</i>（箱）", 'TFC', 'TVC', 'TC'], C.map(r => [r.q, r.fc, r.vc, r.tc]));
const avgTable = tbl(["<i>Q</i>", 'MC', 'AFC', 'AVC', 'ATC'], C.slice(1).map(r => [r.q, r.mc, g(r.afc), g(r.avc), g(r.atc)]));
const maxRows = C.slice(5).map(r => [r.q, M.MAXP * r.q, r.tc, M.MAXP * r.q - r.tc, M.MAXP, r.mc]);
const maxTable = tbl(["<i>Q</i>", 'TR', 'TC', 'profit', 'MR', 'MC'], maxRows);
const profTable = tbl(['price', `$${PR.P}`, `$${g(BE.P)}`, `$${LO.P}`], [['output', PR.q, BE.q, LO.q], ["总收益", PR.tr, BE.tr, LO.tr], ["显性成本", PR.explicit, BE.explicit, LO.explicit], ["隐性成本", M.IMP, M.IMP, M.IMP],
  ["会计利润", f(PR.acct, 0), f(BE.acct, 0), f(LO.acct, 0)], ["经济利润", f(PR.profit, 0), f(BE.profit, 0), f(LO.profit, 0)]]);
const mcw = L => M.PF.wage / W[L].mp;                 // the bakery's marginal cost of a loaf, hiring worker L

export const PAGES = [
  {
    kicker: "第 3 章", title: "生产、成本与完全竞争模型", sub: "成本与竞争性厂商",
    body: `
      <p class="lede">厂商把投入变成产出，为投入付费，并选择生产多少。在完全竞争的市场上，它不选择自己的价格：由市场来定。</p>
      <p>图中左边是一个假想的草莓市场，右边是其中 ${farms(n0)} 家相同的农场之一。市场的供给和需求决定价格，每箱 ${usd(BE.P)}；蓝色虚线把它延伸到农场，农场在这个价格下想卖多少箱就能卖多少箱，而按更高的价格一箱也卖不出去。农场每天生产 ${BE.q} 箱，即价格与它的边际成本（红色）相交处。</p>
      <p>然后需求上升。价格跳到 ${usd(PR.P)}，农场多生产，并获得经济利润（红色矩形）。利润吸引新农场进入，供给右移，价格回落到 ${usd(BE.P)}，即农场平均总成本的最低点。需求下降时，亏损迫使农场退出，直到价格再次回到那里。</p>
      <p>本章从头开始建立这幅图景：多一名工人增加多少产出（3.1），短期内产出的成本是多少（3.2）和长期内是多少（3.3），经济学家所说的利润是什么意思（3.4），厂商如何选择产量（3.5），它何时停产或退出（3.6），以及为什么完全竞争的市场最终是有效率的（3.7）。这些页面上的每一项成本都来自一家农场的成本表，所以各页的数字一致。这是 AP 微观经济学的第 3 单元，占选择题部分的 22–25%，是考试中最大的单元。</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -4, el: 4, dist: 49 }, lit: 'frect', look: {}, scene: 'side',
    fig: "市场决定价格；农场接受它",
  },
  {
    kicker: '3.1', title: "生产函数", sub: "投入进去，产出出来",
    body: `
      <p class="lede"><b>生产函数</b>说明厂商从每种投入组合中得到多少产出。</p>
      <p>经济学家按厂商能改变什么来划分时间：</p>
      <ul>
        <li>在<b>短期</b>，至少有一种投入是<b>固定的</b>，通常是资本：建筑、机器。厂商通过改变<b>可变</b>投入，比如劳动，来改变产出。</li>
        <li>在<b>长期</b>，每种投入都是可变的：厂商可以建更大的工厂，或关闭一家。没有固定投入。</li>
      </ul>
      <p>短期不是一个月数。快餐车一周内就能把厨房扩大一倍；钢铁厂则需要数年。</p>
      <p>一家假想的面包房有一间厨房和几台烤炉（固定的），并雇用面包师（可变的）。<b>总产量</b>（TP）是每个工人数下它的产出：</p>
      ${workTable}
      <p>图中沿着 TP 走，一次雇一名工人（红色台阶是该工人增加的量）。产出起初上升得很快，然后变慢，在 ${M.TPMAX.L} 名工人时达到 ${M.TPMAX.tp} 个面包的顶点，第 ${M.TPMAX.L + 1} 名工人挤进厨房时下降。</p>`,
    cam: { target: [ST.prod + 0.2, -0.4, 0], az: -4, el: 4, dist: 35 }, lit: 'tp', look: {}, scene: 'prod',
    fig: "随着雇用工人的总产量",
  },
  {
    kicker: '3.1', title: "边际产量与平均产量", sub: "边际报酬递减",
    body: `
      <p class="lede"><b>边际产量</b>（MP）是多投入一个单位带来的额外产出：MP = ΔTP ÷ ΔL。<b>平均产量</b>（AP）是每单位投入的产出：AP = TP ÷ L。</p>
      <p>面包房的第 1 名工人增加 ${W[1].mp} 个面包，第 2 名 ${W[2].mp}，第 3 名 ${W[3].mp}：工人们<b>分工</b>时，一个和面，一个整形，一个守着烤炉，MP 上升。第 ${M.DMR} 名只增加 ${W[M.DMR].mp}，然后是 ${W[M.DMR + 1].mp}、${W[M.DMR + 2].mp} 和 ${f(W[M.DMR + 3].mp, 0)}。</p>
      <p>这种下降就是<b>边际报酬递减</b>：当厂商增加某种投入而保持其他投入固定时，每多一个单位最终增加的产出比上一个少。工人们共用同一间厨房和同样的烤炉。这是个短期概念；在长期，面包房可以再建一间厨房。</p>
      <p>在下方的图上，MP（红色）画在工人数之间的中点，因为每名工人的 MP 是两者之间的变化。从中可以读出三点：</p>
      <ul>
        <li>MP 为正时，TP 上升；TP 在 MP 降到零处最高；负的 MP（第 ${M.PF.n} 名工人，${f(W[M.PF.n].mp, 0)}）使 TP 下降。</li>
        <li>MP 高于 AP 时把平均数拉高；低于时拉低。所以<b>MP 在 AP 的最大值处与 AP 相交</b>：${M.APMAX.L} 名工人时每名工人 ${g(M.APMAX.ap)} 个面包。</li>
        <li>边际报酬递减从 MP 的峰值处开始，而不是从它变负处开始。</li>
      </ul>`,
    cam: { target: [ST.prod + 0.2, -0.6, 0], az: 3, el: 3, dist: 35 }, lit: 'mp', look: {}, scene: 'prod',
    fig: "MP 先上升，然后递减，并在 AP 的峰值处与之相交",
  },
  {
    kicker: '3.2', title: "固定成本、可变成本与总成本", sub: "短期内产出的成本",
    body: `
      <p class="lede">在短期，厂商的<b>总成本</b>是它的<b>固定成本</b>加<b>可变成本</b>：TC = TFC + TVC。</p>
      <ul>
        <li><b>固定成本</b>不随产出变化：土地租金、保险、包装棚的贷款。它们在每个产出上都相同，<i>包括零产出</i>：一家什么也不采摘的农场也要付它们。</li>
        <li><b>可变成本</b>随产出上升：采摘工的工资、箱子、燃料。零产出，零可变成本。</li>
      </ul>
      <p>从这里开始，用一家假想的草莓农场。它每天的成本：</p>
      ${totTable}
      <p>TFC 是 ${usd(M.C.fc)} 处的一条水平线。TVC 从零开始上升，起初慢，然后更快。TC 是 TVC 抬高 ${usd(M.C.fc)}：两条曲线形状相同，在每个产出上斜率也相同，它们之间的差距永远是 TFC。图中的柱把这两部分堆叠在农场目前的产量上。</p>
      <p>在长期没有固定成本：每项成本都是可变的（3.3）。</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: -4, el: 4, dist: 49 }, lit: 'totals', look: {}, scene: 'costs',
    fig: "TC 是 TVC 抬高 TFC",
  },
  {
    kicker: '3.2', title: "平均成本与边际成本", sub: "MC 在 AVC 和 ATC 的最低点与之相交",
    body: `
      <p class="lede"><b>边际成本</b>是多生产一个单位的额外成本：MC = ΔTC ÷ ΔQ。<b>平均成本</b>是每单位成本：AFC = TFC ÷ Q，AVC = TVC ÷ Q，ATC = TC ÷ Q = AFC + AVC。</p>
      ${avgTable}
      <p>由于 TFC 从不变化，MC 也等于 ΔTVC ÷ ΔQ：从 ${C[7].q} 到 ${C[8].q} 箱，TC 从 ${C[7].tc} 升到 ${C[8].tc}，TVC 从 ${C[7].vc} 升到 ${C[8].vc}，都增加了 ${C[8].mc}。</p>
      <ul>
        <li><b>AFC</b> 在每个产出上都下降：同样的 ${usd(M.C.fc)} 分摊到更多箱上。</li>
        <li><b>MC</b> 先降后升：它的最低点在 ${M.MCMIN.q} 箱（曲线上为 ${usd(M.MCMIN.c)}）。红点是表中的 MC，画在各产出之间的中点。</li>
        <li><b>AVC</b> 和 <b>ATC</b> 是 U 形的。它们之间的差距是 AFC，所以随着产出增加而缩小。</li>
      </ul>
      <p>边际量牵引平均量。MC 低于某个平均成本时，把平均成本拉低；一旦 MC 高于它，就把它拉高。所以<b>MC 在 AVC 和 ATC 的最小值处与它们相交</b>：AVC 的在 ${M.SHUT.q} 箱，${usd(M.SHUT.c)}；ATC 的在 ${M.BE.q} 箱，${usd(M.BE.c)}。考试时就这样画：MC 上升，穿过每个 U 的底部，AVC 的底部在 ATC 的左下方。</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: 3, el: 3, dist: 49 }, lit: 'mc', look: {}, scene: 'costs',
    fig: "MC 穿过 AVC 和 ATC 的底部",
  },
  {
    kicker: '3.2', title: "边际成本为什么上升", sub: "以及什么使成本曲线移动",
    body: `
      <p class="lede">边际成本是边际产量的镜像。边际报酬递减使 MC 曲线向上倾斜。</p>
      <p>回到面包房，每名工人每天花费 ${usd(M.PF.wage)}。多一个面包的额外成本是工资除以该工人增加的面包数，MC = <i>w</i> ÷ MP：</p>
      <ul>
        <li>雇第 3 名工人（MP ${W[3].mp}）：${M.PF.wage} ÷ ${W[3].mp} = 每个面包 ${usd(mcw(3))}；</li>
        <li>第 5 名（MP ${W[5].mp}）：${M.PF.wage} ÷ ${W[5].mp} = ${usd(mcw(5))}；</li>
        <li>第 6 名（MP ${W[6].mp}）：${M.PF.wage} ÷ ${W[6].mp} = ${usd(mcw(6))}。</li>
      </ul>
      <p>MP 上升时，MC 下降：这是 MC 的下降部分，来自<b>专业化和劳动分工</b>，每名工人把一项任务做好。MP 递减时，MC 上升。</p>
      <p>当投入的成本或生产率变化时，成本曲线移动。图中针对农场的曲线（灰色）演示了三种情形：</p>
      <ul>
        <li><b>可变投入更贵</b>（工资上涨 ${f(100 * (M.SHIFTS.cases[0].k - 1), 0)}%）：MC、AVC 和 ATC 上移。AFC 不动。</li>
        <li><b>固定成本上升</b>（租金每天上涨 ${usd(M.SHIFTS.cases[1].df)}）：只有 AFC 和 ATC 上移。MC 和 AVC 不动，因为它们只计可变成本。</li>
        <li><b>生产率提高</b>（更好的技术、更熟练的工人）：每箱所需的投入更少，所以 MC、AVC 和 ATC 下移。</li>
      </ul>
      <p>第二种情形是 AP 的最爱：一次性总额税或许可费是固定成本，所以它不改变 MC，因而也不改变利润最大化的产量（3.5）。</p>`,
    cam: { target: [ST.shift + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'shifted', look: {}, scene: 'shift',
    fig: "工资、租金、技术",
  },
  {
    kicker: '3.3', title: "长期成本", sub: "规模经济与最小有效规模",
    body: `
      <p class="lede">在长期，厂商可以改变每种投入，所以所有成本都是可变的。它选择工厂的规模。</p>
      <p>每种工厂规模都有自己的短期 ATC 曲线（灰色）。<b>长期平均总成本</b>曲线（LRATC，红色）是厂商可以选择任何规模时，每个产出上最低的单位成本：它在所有这些曲线下方延伸，与每一条相切。</p>
      <p>它的形状来自<b>规模报酬</b>，即当每种投入按相同比例增长时产出会怎样：</p>
      <ul>
        <li><b>规模报酬递增</b>：每种投入加倍，产出增加不止一倍。单位成本下降：<b>规模经济</b>。较大的厂商可以让工人和管理者分工，使用更大、更有效率的机器，并成批购买投入品。</li>
        <li><b>规模报酬不变</b>：产出翻倍；LRATC 是平的。</li>
        <li><b>规模报酬递减</b>：产出增加不到一倍。单位成本上升：<b>规模不经济</b>。非常大的厂商很难协调；管理者搞不清下面发生了什么。</li>
      </ul>
      <p>LRATC 到达最低点的最小产出就是<b>最小有效规模</b>（MES）：这里是每天 ${M.LR.mes} 箱，每箱 ${usd(M.LR.min)}。农场自己的工厂（蓝色，来自它的成本表）恰好在那里与 LRATC 相切。</p>
      <p>MES 有助于决定一个市场容纳多少家厂商。买者每天想要 ${M.E0.Q.toFixed(0)} 千箱，价格 ${usd(M.LR.min)}，足够 ${farms(n0)} 家农场按最小有效规模生产：许多小厂商，正如完全竞争所需要的。如果 MES 相对于整个市场的需求很大，比如制造飞机，则只有少数厂商能以低成本生产，市场是集中的（第 4 章）。</p>`,
    cam: { target: [ST.long + 0.2, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'lratc', look: {}, scene: 'long',
    fig: "每种工厂规模下的 LRATC",
  },
  {
    kicker: '3.4', title: "利润的类型", sub: "会计利润、经济利润与正常利润",
    body: `
      <p class="lede">利润是收益减成本，但是减哪些成本？会计师减去<b>显性成本</b>，即支付出去的货币。经济学家还减去<b>隐性成本</b>：所有者已有资源的机会成本。</p>
      <ul>
        <li><b>会计利润</b> = 总收益 − 显性成本。</li>
        <li><b>经济利润</b> = 总收益 − 显性成本 − 隐性成本 = 会计利润 − 隐性成本。</li>
      </ul>
      <p>农场主亲自经营农场，放弃了别处每天 ${usd(M.IMPLICIT.wage)} 的工作，并且把储蓄投在这里，本来每天可以赚 ${usd(M.IMPLICIT.interest)} 的利息。她的隐性成本，每天 ${usd(M.IMP)}，是农场固定成本的一部分。在三个价格下：</p>
      ${profTable}
      <p>在 ${usd(BE.P)} 时，农场的会计利润 ${usd(BE.acct)} 恰好付清它的隐性成本：经济利润为零。这就是<b>正常利润</b>，即恰好使所有者留在这个行业、而不去做她的次优选择的回报。赚零经济利润的厂商，做得和在别处能做到的一样好。</p>
      <p>厂商对<b>经济</b>利润做出反应，而不是对会计利润。在 ${usd(LO.P)} 时，农场显示会计亏损 ${usd(-LO.acct)}，但它的经济亏损 ${usd(-LO.profit)} 才告诉所有者，她在别处会做得更好。一家企业可以有会计利润，而在经济意义上仍然亏钱；它的所有者会在长期离开（3.6）。</p>`,
    cam: { target: [ST.profit, 0.5, 0], az: -3, el: 3, dist: 27 }, lit: 'econ', look: {}, scene: 'profit',
    fig: "收益、成本与两种利润",
  },
  {
    kicker: '3.5', title: "利润最大化", sub: "在 MR = MC 处生产",
    body: `
      <p class="lede">厂商在<b>边际收益等于边际成本</b>的产量上利润最大：MR = MC。</p>
      <p><b>边际收益</b>是多卖一个单位的额外收益，ΔTR ÷ ΔQ。竞争性市场上的农场按市场价格卖每一箱，所以它的 MR 就是价格，这里是 ${usd(M.MAXP)}。</p>
      <p>一次想一箱。如果下一箱增加的收益多于增加的成本（MR &gt; MC），生产它会提高利润：生产它。如果它增加的成本更多（MR &lt; MC），它会降低利润：不要生产。所以一直扩大到 MR = MC。</p>
      ${maxTable}
      <p>第 ${C[9].q} 箱的成本是 ${usd(C[9].mc)}，带来 ${usd(M.MAXP)}：生产它。第 ${C[10].q} 箱的成本是 ${usd(C[10].mc)}：利润从 ${usd(maxRows[4][3])} 降到 ${usd(maxRows[5][3])}。对于表格，生产最后一个满足 MR ≥ MC 的单位。</p>
      <p>左边的图用总量显示同样的答案：利润是 TR 与 TC 之间的差距（红色），在 ${PR.q} 箱处最大，那里两条曲线平行：TR 的斜率是 MR，TC 的斜率是 MC。</p>
      <p>MR = MC 找到的是<i>最佳</i>产量；它并不保证有利润。最佳结果也可能是亏损，如果价格低（3.6）。而且 MR = MC 要在 MC 上升处成立：在 MC 下降着穿过 MR 的地方，多生产一个单位仍然增加利润。</p>`,
    cam: { target: [ST.max + 0.5, 0, 0], az: -3, el: 3, dist: 48 }, lit: 'mprobe', look: {}, scene: 'max',
    fig: "最宽的差距在 MR = MC 处",
  },
  {
    kicker: '3.6', title: "生产还是停产", sub: "短期决策",
    body: `
      <p class="lede">在短期，只要价格能覆盖平均可变成本，厂商就继续生产。如果价格降到最低 AVC 之下，它就停产。</p>
      <p>一家<b>停产</b>的厂商什么也不生产，但仍要支付固定成本：它的亏损就是 TFC。所以问题是生产是否比这损失更少。只要收益能覆盖可变成本（TR ≥ TVC，或 P ≥ AVC），就是这样：高于 AVC 的每一美元都用来抵偿固定成本。</p>
      <ul>
        <li><b>P &gt; ATC</b>（${usd(PR.P)}）：有经济利润。生产 ${PR.q} 箱。</li>
        <li><b>P = 最低 ATC</b>（${usd(BE.P)}）：<b>盈亏平衡点</b>，${BE.q} 箱。正常利润，经济利润为零。</li>
        <li><b>最低 AVC ≤ P &lt; ATC</b>（${usd(LO.P)}）：亏损，但继续生产。在 ${LO.q} 箱时，收益是 ${usd(LO.tr)}，可变成本是 ${usd(C[LO.q].vc)}，剩下 ${usd(LO.tr - C[LO.q].vc)} 用于抵偿 ${usd(M.C.fc)} 的固定成本。亏损 ${usd(-LO.profit)}，好于停产时的 ${usd(M.C.fc)}。</li>
        <li><b>P &lt; 最低 AVC</b>（${usd(SH.P)}）：<b>停产</b>。没有哪个产量能覆盖可变成本；每多一箱都使亏损加深。损失 ${usd(M.C.fc)}，不会更多。</li>
      </ul>
      <p><b>停产点</b>是 AVC 的最小值，（${M.SHUT.q} 箱，${usd(M.SHUT.c)}）。所以厂商的<b>短期供给曲线</b>是 MC 曲线在最低 AVC 之上的部分：在每个价格下，它在 P = MC 处供应，低于 ${usd(M.SHUT.c)} 则不供应。把每家农场的 MC 加起来，就得到市场的供给曲线。</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'kpoints', look: {}, scene: 'firm',
    fig: "利润、盈亏平衡、亏损、停产",
  },
  {
    kicker: '3.6', title: "进入还是退出", sub: "长期决策",
    body: `
      <p class="lede">在长期，没有进入或退出壁垒时，厂商进入有经济利润的市场，离开预期有经济亏损的市场。</p>
      <p>观察图中的循环，每家农场都和我们的相同：</p>
      <ol>
        <li>市场从长期均衡开始：${farms(n0)} 家农场，价格 ${usd(M.E0.P)}，每天 ${M.E0.Q.toFixed(0)} 千箱。每家农场盈亏平衡。</li>
        <li>在每个价格下需求增加 ${M.MK.s} 千箱。短期内农场数量固定，所以价格升到 ${usd(M.ESR.P)}，每家农场生产 ${PR.q} 箱，每天经济利润 ${usd(PR.profit)}。</li>
        <li>这笔利润是个信号：资源在这里比别处赚得更多。新农场<b>进入</b>，市场供给右移，价格下降，直到回到 ${usd(M.ELR.P)}，即 ATC 的最小值，利润消失。现在 ${farms(n1)} 家农场生产 ${M.ELR.Q.toFixed(0)} 千箱。</li>
        <li>需求回落。行业变大后，价格降到 ${usd(M.ELO.P)}：每家农场每天亏 ${usd(-LO.profit)}，但能覆盖 AVC，所以暂时继续生产。</li>
        <li>在长期，亏损迫使农场<b>退出</b>。供给左移，直到价格再次回到 ${usd(M.E0.P)}。</li>
      </ol>
      <p>进入和退出使<b>市场供给曲线</b>移动；每家厂商只是沿着自己的 MC 滑动。只有当经济利润为零时它们才停止，所以竞争性厂商在长期只赚正常利润。</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: 3, el: 5, dist: 49 }, lit: 'msup', look: {}, scene: 'side',
    fig: "利润吸引进入；亏损驱使退出",
  },
  {
    kicker: '3.7', title: "完全竞争", sub: "价格接受者：P = MR = AR = D",
    body: `
      <p class="lede"><b>完全竞争</b>的市场有许多销售相同产品的小厂商，没有进入或退出壁垒。没有哪一家厂商有任何市场势力。</p>
      <ul>
        <li><b>许多卖者</b>，每个都小到无法改变市场价格；以及许多买者。</li>
        <li><b>相同（标准化）的产品</b>：一家农场的草莓和另一家的一样好。</li>
        <li><b>自由进入和退出</b>，以及知道价格的买者和卖者。</li>
      </ul>
      <p>所以每家厂商都是<b>价格接受者</b>。它在市场价格下想卖多少就能卖多少，而高于市场价格一箱也卖不出去：买者会去隔壁的农场。它的需求曲线是<b>完全有弹性</b>的，是市场价格处的一条水平线。</p>
      <p>每一箱都按同一价格卖出，所以每一箱给收益增加的都是这个价格（MR = P），每箱的收益也是这个价格（AR = TR ÷ Q = P）。对竞争性厂商，<b>P = MR = AR = D</b>：一条线。</p>
      <p>AP 考试要求把它画成<b>并排的两幅图</b>，如图所示。市场（左）有向下的需求和向上的供给；它们的交点决定价格。把这个价格延伸到厂商（右），作为水平的 MR = D 线，然后标出它与 MC 相交处的产量。把市场的数量标为 <i>Q</i><sub>M</sub>，厂商的标为 <i>Q</i><sub>F</sub>：农场的 ${BE.q} 箱只占市场 ${M.E0.Q.toFixed(0)} 千箱的极小份额。</p>
      <p>价格传递信息：市场价格告诉每家农场买者对多一箱的评价是多少，而农场一直生产到它的边际成本达到这个价格。农场不需要知道别的任何事情。</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -2, el: 3, dist: 49 }, lit: 'fprice', look: {}, scene: 'side',
    fig: "并排：市场与厂商",
  },
  {
    kicker: '3.7', title: "图上的利润与亏损", sub: "一个矩形：(P − ATC) × Q",
    body: `
      <p class="lede">在厂商图上，经济利润或亏损是一个矩形：它的高是所选产量处价格与 ATC 之间的差，宽是产量。</p>
      <p>利润 = TR − TC = (P × Q) − (ATC × Q) = <b>(P − ATC) × Q</b>。要涂出它：找到 MR = MC 处的 Q；向上到该 Q 处的 ATC；矩形在价格线与那个 ATC 之间，从零延伸到 Q。</p>
      <ul>
        <li>在 ${usd(PR.P)}：${PR.q} 箱，ATC ${usd(PR.atc)}。利润 (${usd(PR.P)} − ${usd(PR.atc)}) × ${PR.q} = ${usd(PR.profit)}，与 TR − TC = ${PR.tr} − ${PR.tc} 相同。矩形位于 ATC 之上、价格之下。</li>
        <li>在 ${usd(BE.P)}：${BE.q} 箱，ATC ${usd(BE.atc)}。没有矩形：经济利润为零。</li>
        <li>在 ${usd(LO.P)}：${LO.q} 箱，ATC ${usd(LO.atc)}。亏损 (${usd(LO.atc)} − ${usd(LO.P)}) × ${LO.q} = ${usd(-LO.profit)}。矩形位于 ATC 之下、价格之上。</li>
      </ul>
      <p>常见的失误：用 P = ATC 处或 ATC 最低处的产量（厂商在 MR = MC 处生产）；量高度时量到 AVC 而不是 ATC；或者在错误的产量上读 ATC。</p>
      <p>有亏损时，只要 P ≥ AVC，农场仍然生产。在 ${usd(LO.P)} 时，${LO.q} 箱处的 AVC 是 ${usd(LO.avc)}，低于价格，所以生产亏 ${usd(-LO.profit)}，而停产会亏 ${usd(M.C.fc)}。</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: 3, el: 3, dist: 28 }, lit: 'krect', look: {}, scene: 'firm',
    fig: "利润或亏损的矩形",
  },
  {
    kicker: '3.7', title: "长期均衡与效率", sub: "P = MC = 最低 ATC",
    body: `
      <p class="lede">在长期均衡中，完全竞争的市场既是<b>配置有效率</b>的，也是<b>生产有效率</b>的，并且每家厂商的经济利润为零。</p>
      <ul>
        <li><b>配置效率</b>：市场生产社会最看重的数量，即最后一单位的边际效益等于它的边际成本。需求度量买者的边际效益；供给度量厂商的边际成本。在均衡处，价格等于两者：<b>P = MB = MC</b>，这里是 ${M.E0.Q.toFixed(0)} 千箱时的 ${usd(M.E0.P)}。偏离均衡时，红色的柱是缺口：越过均衡，一箱的成本高于它对买者的价值；不到均衡，价值超过成本的一箱没有生产。</li>
        <li><b>生产效率</b>：以尽可能低的成本生产，即在 ATC 的最小值处。在长期，进入和退出迫使价格降到最低 ATC，每家厂商都在那里生产：<b>P = 最低 ATC</b>，${usd(BE.atc)} 时 ${BE.q} 箱。在任何其他产量上（农场上的红色柱），每一箱的成本都更高。</li>
        <li><b>经济利润为零</b>：P = ATC。只有正常利润。</li>
      </ul>
      <p>三者同时在一点成立：<b>P = MR = MC = 最低 ATC</b>。配置效率在短期均衡中也成立，因为每家厂商已经在 P = MC 处生产；生产效率要等到长期，那时进入和退出把价格带到最低 ATC。</p>`,
    cam: { target: [ST.eff + 0.6, 0.2, 0], az: -3, el: 3, dist: 49 }, lit: 'elost', look: {}, scene: 'eff',
    fig: "P = MB = MC = 最低 ATC",
  },
  {
    kicker: '3.7', title: "成本不变、递增和递减", sub: "长期供给曲线",
    body: `
      <p class="lede">进入之后价格稳定在哪里，取决于行业的增长是否改变其厂商的成本。<b>长期供给曲线</b>（LRS）连接各个长期均衡。</p>
      <p>图中需求从 D<sub>0</sub> 上升到 D<sub>1</sub>。价格先沿着短期供给跳到 ${usd(M.ESR.P)}；然后厂商进入。最终落在哪里取决于行业：</p>
      <ul>
        <li><b>成本不变行业</b>：进入不改变投入品价格，所以每家厂商的 ATC 保持不变，价格回到 ${usd(M.LRS.P[0])}。LRS 是<b>水平</b>的；产出上升到 ${M.LRS_Q[0].toFixed(0)} 千箱。</li>
        <li><b>成本递增行业</b>：新厂商抬高稀缺投入品（农田、采摘工）的价格，使每家厂商的成本曲线上移。新的长期价格更高，${usd(M.LRS.P[1])}。LRS <b>向上倾斜</b>；产出 ${M.LRS_Q[1].toFixed(0)} 千。</li>
        <li><b>成本递减行业</b>：更大的行业降低其厂商的成本，例如专门投入品的供应商壮大并变便宜。新价格更低，${usd(M.LRS.P[2])}。LRS <b>向下倾斜</b>；产出 ${M.LRS_Q[2].toFixed(0)} 千。</li>
      </ul>
      <p>在每种情形下，厂商最终都落在（新的）ATC 的最小值处，经济利润为零：长期价格由行业在其长期成本上的运行位置决定。本章大部分假设成本不变；许多使用稀缺投入品的行业是成本递增的。</p>`,
    cam: { target: [ST.lrs + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'lrs', look: {}, scene: 'lrs',
    fig: "水平、上升、下降",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.clk(s, 'side'));
const firmP = s => M.firmP(M.clk(s, 'firm'));
const out = (P) => { const q = M.qStar(P); return [['price', usd(P)], ['output', `${f(q, 1)} crates`], ['profit', usd(M.profitAt(P, q))]]; };
const firmPlates = (K, P) => ({
  [`${K}cost`]: { text: `农场的成本曲线，来自它的成本表。MC（红色）在 AVC 的最低点（${M.SHUT.q} 箱，${usd(M.SHUT.c)}）和 ATC 的最低点（${M.BE.q} 箱，${usd(M.BE.c)}）与它们相交。`, facts: () => [["最低 AVC", usd(M.SHUT.c)], ["最低 ATC", usd(M.BE.c)], ["固定成本", usd(M.C.fc)]] },
  [`${K}price`]: { text: "农场从市场接受的价格：它的需求、边际收益和平均收益，一条水平线。它在这条线与 MC 相交处生产。", facts: s => out(P(s)) },
  [`${K}rect`]: { text: "经济利润或亏损：P = MC 处产量上的 (P − ATC) × Q。在 ATC 之上是利润；之下是亏损。", facts: s => { const p = P(s), q = M.qStar(p); return [["P − ATC", q ? usd(p - M.atc(q)) : '–'], ["× Q", f(q, 1)], ["= 利润", usd(M.profitAt(p, q))]]; } },
});
export const PLATES = {
  ...firmPlates('f', s => side(s).P), ...firmPlates('k', firmP), ...firmPlates('g', () => M.BE.c),
  mdem: { text: `草莓的市场需求：Qd = ${M.MK.A} − P，以每天千箱计，在偏好、收入或其他决定因素变化时移动。`, facts: s => [["移动了", `${f(side(s).s, 0)} 千箱`]] },
  msup: { text: "短期市场供给：每家农场高于最低 AVC 的 MC，乘以农场数量。进入使它右移；退出使它左移。", facts: s => { const a = side(s); return [['farms', farms(Math.round(a.n * 1000))], ["各自生产", `${f(a.q, 1)} crates`]]; } },
  meq: { text: "市场均衡：每家农场接受的价格。", facts: s => { const a = side(s); return [['price', usd(a.P)], ['quantity', `${f(a.Q, 0)} 千箱`], ['now', a.phase]]; } },
  edem: { text: "市场需求：买者愿意为多一箱支付的价格，即他们的边际效益。", facts: () => [["平衡时", usd(M.E0.P)]] },
  esup: { text: `市场供给：${farms(n0)} 家农场的边际成本之和。`, facts: () => [["平衡时", usd(M.E0.P)]] },
  eeq: { text: "长期均衡：P = MB = MC，配置有效率的数量。", facts: () => [['price', usd(M.E0.P)], ['quantity', `${M.E0.Q.toFixed(0)} 千箱`]] },
  elost: { text: "偏离均衡的探测。在市场上，是边际效益与边际成本之间的缺口；在农场上，是 ATC 高于其最小值的程度。", facts: s => { const u = M.effU(M.clk(s, 'eff')), Q = M.E0.Q + M.EFF.dQ * u, q = M.BE.q + M.EFF.dq * u; return [["市场 Q", f(Q, 0)], ["MB − MC", usd((M.MK.A - Q) - M.pS(Q, M.MK.n0))], ["农场 Q", f(q, 1)], ['ATC', usd(M.atc(q))]]; } },
  tp: { text: "总产量：面包房在厨房固定时，每个工人数下的产出。", facts: () => W.slice(1).map(r => [`${r.L} worker${r.L > 1 ? 's' : ''}`, `${r.tp} loaves`]) },
  mp: { text: "边际产量：多一名工人带来的额外面包。它先上升，然后递减，并变为负。", facts: () => W.slice(1).map(r => [`worker ${r.L}`, f(r.mp, 0)]) },
  ap: { text: "平均产量：每名工人的面包数。MP 在它的峰值处与之相交。", facts: () => [["最高 AP", `${M.APMAX.L} 名工人时 ${g(M.APMAX.ap)}`]] },
  workers: { text: "可变投入：面包师，一个一个地雇进规模固定的厨房。", facts: s => [['workers', f(M.prodL(M.clk(s, 'prod')), 1)], ['wage', `每天 ${usd(M.PF.wage)}`]] },
  totals: { text: `总固定成本、总可变成本和总成本。TC 与 TVC 形状相同，相差 ${usd(M.C.fc)}。`, facts: () => [['TFC', usd(M.C.fc)], ["8 时的 TVC", usd(C[8].vc)], ["8 时的 TC", usd(C[8].tc)]] },
  stack: { text: "当前产量处的总成本：可变成本（蓝色）在固定成本（灰色）之下。", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['TVC', usd(M.vc(q))], ['TFC', usd(M.C.fc)], ['TC', usd(M.tc(q))]]; } },
  mc: { text: "边际成本：TC（以及 TVC）的斜率。红点：表中的 MC，位于各产出之间的中点。", facts: () => [["最低 MC", `${M.MCMIN.q} 箱时 ${usd(M.MCMIN.c)}`], ["穿过 AVC", `${M.SHUT.q} crates`], ["穿过 ATC", `${M.BE.q} crates`]] },
  avgs: { text: "ATC（黑色）、AVC（蓝色）和 AFC（灰色）。ATC 与 AVC 之间的差距是 AFC。", facts: s => { const q = Math.max(M.costQ(M.clk(s, 'costs')), 1); return [['Q', f(q, 1)], ['ATC', usd(M.atc(q))], ['AVC', usd(M.avc(q))], ['AFC', usd(M.afc(q))]]; } },
  mins: { text: "MC 在 AVC 和 ATC 的最低点与它们相交。", facts: () => [["最低 AVC", `${usd(M.SHUT.c)} at ${M.SHUT.q}`], ["最低 ATC", `${usd(M.BE.c)} at ${M.BE.q}`]] },
  probe: { text: "现在产量处的每项单位成本。", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['MC', usd(M.mc(q))]]; } },
  ghost: { text: "变化之前农场的成本曲线。", facts: () => [["最低 AVC", usd(M.SHUT.c)], ["最低 ATC", usd(M.BE.c)]] },
  shifted: { text: "变化之后的成本曲线。可变投入的价格使 MC、AVC 和 ATC 移动；固定成本只使 AFC 和 ATC 移动。", facts: s => { const a = M.shiftAt(M.clk(s, 'shift')); return [['now', M.SHIFTS.cases[a.i].name], ["8 箱时的 MC", usd(M.mc(8, a.k))], ["8 箱时的 ATC", usd(M.atc(8, a.k, a.df))]]; } },
  lratc: { text: "长期平均总成本：每种投入都可改变时，每个产量上每箱的最低成本。", facts: () => [['lowest', usd(M.LR.min)], ['from', `${M.LR.mes} 箱（MES）`], ['to', `${M.LR.flat} crates`]] },
  plants: { text: "其他工厂规模的短期 ATC 曲线。LRATC 从下方与每一条相切。", facts: () => [["画出的工厂", M.LR.plants.join(', ')]] },
  farmplant: { text: "这家农场的短期 ATC，来自它的成本表：它的底部在最小有效规模处与 LRATC 相切。", facts: () => [["最低 ATC", `${M.BE.q} 箱时 ${usd(M.BE.c)}`]] },
  mes: { text: "最小有效规模：长期平均成本最低的最小产出。", facts: () => [['MES', `每天 ${M.LR.mes} 箱`], ['cost', usd(M.LR.min)]] },
  lrwalk: { text: "沿着 LRATC 移动的厂商规模：规模经济，然后规模报酬不变，然后规模不经济。", facts: s => { const q = M.lrQ(M.clk(s, 'long')); return [['output', f(q, 1)], ['LRATC', usd(M.lratc(q))], ['', M.scaleOf(q)]]; } },
  revenue: { text: "总收益：价格 × 数量。", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.tr)]) },
  costbars: { text: "经济成本：支付的显性成本，加上隐性成本（所有者放弃的工资和利息）。", facts: () => [['implicit', usd(M.IMP)], ["$87 时的显性成本", usd(PR.explicit)]] },
  acct: { text: "会计利润：收益只减去显性成本。", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.acct)]) },
  econ: { text: "经济利润：收益减去显性成本和隐性成本。零就是正常利润。", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.profit)]) },
  trtc: { text: `总收益（一条直线，斜率 ${usd(M.MAXP)}）和总成本。`, facts: () => [["9 时的 TR", usd(PR.tr)], ["9 时的 TC", usd(PR.tc)]] },
  gap: { text: "利润：TR 与 TC 之间的垂直差距，在它们的斜率 MR 和 MC 相等处最宽。", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['profit', usd(M.profitAt(M.MAXP, q))]]; } },
  mrmc: { text: "边际收益（价格）和边际成本。在它们相交处、MC 上升的部分生产。", facts: () => [['MR', usd(M.MAXP)], ["MC = MR 在", `${PR.q} crates`]] },
  mprobe: { text: "多一箱：只要 MR ≥ MC，就值得生产。", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['MR', usd(M.MAXP)], ['MC', usd(M.mc(q))]]; } },
  kpoints: { text: "盈亏平衡点（最低 ATC）和停产点（最低 AVC）。", facts: () => [['break-even', `${M.BE.q} 箱，${usd(M.BE.c)}`], ['shutdown', `${M.SHUT.q} 箱，${usd(M.SHUT.c)}`]] },
  ldem: { text: "需求上升之前和之后的市场需求。", facts: () => [['shift', `${M.MK.s} 千箱`]] },
  lsup: { text: "原有农场的短期供给。需求沿着它上升，首先使价格上升。", facts: () => [["短期价格", usd(M.ESR.P)]] },
  lrs: { text: "长期供给：穿过进入之前和之后的长期均衡。", facts: s => { const a = M.lrsAt(M.clk(s, 'lrs')); return [['now', M.LRS.name[a.i]], ["长期价格", usd(M.LRS.P[a.i])], ['output', `${M.LRS_Q[a.i]} thousand`]]; } },
};
