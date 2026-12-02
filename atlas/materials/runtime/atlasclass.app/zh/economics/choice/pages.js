// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const T = M.TABLE, TR = M.TR, G = M.GIG, B = M.BEST;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = v => (v < 0 ? '−' : '') + Math.abs(v);
// the town's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["自行车（百辆）", ...T.map(p => p.bikes)], ["面包（千个）", ...T.map(p => p.bread)], ["放弃的面包", '–', ...M.OC]]);
const shapeTable = tbl(["每 100 辆自行车放弃的面包", '1st', '2nd', '3rd', '4th', '5th'], M.SHAPES.map(s => [s.name, ...s.oc]));
const outTable = tbl(["吨，所有资源都用于一种商品", 'corn', 'steel'], [["Alta", TR.Alta.corn, TR.Alta.steel], ["Bora", TR.Bora.corn, TR.Bora.steel]]);
const ocTable = tbl(["机会成本", "每 1 吨玉米", "每 1 吨钢铁"], [["Alta", `${g(M.OCC.Alta)} steel`, `${g(M.OCS.Alta)} corn`], ["Bora", `${g(M.OCC.Bora)} steel`, `${g(M.OCS.Bora)} corn`]]);
const gainTable = tbl(['', "无贸易时", "有贸易时", 'gain'], [["Alta", TR.aut.Alta, M.CONS.Alta], ["Bora", TR.aut.Bora, M.CONS.Bora]].map(([k, a, c]) => [k, `${a[0]} 玉米，${a[1]} 钢铁`, `${c[0]} 玉米，${c[1]} 钢铁`, `+${c[0] - a[0]} 玉米，+${c[1] - a[1]} 钢铁`]));
const crewTable = tbl(['crews', ...M.TB.map((_, i) => i)], [["总效益", ...M.TB], ["总成本", ...M.TC], ["净效益", ...M.NB.map(sg)]]);
const margTable = tbl(['crew', ...M.MB.map((_, i) => i + 1)], [["边际效益", ...M.MB], ["边际成本", ...M.MC]]);
const tacoTable = tbl(['tacos', ...M.TUX.map((_, i) => i)], [["总效用", ...M.TUX], ["边际效用", '–', ...M.MUX.map(sg)]]);
const muTable = tbl(['unit', 1, 2, 3, 4, 5, 6], [["玉米卷的 MU", ...M.MUX.slice(0, M.NX)], [`每美元 MU（÷ ${M.PX}）`, ...M.MUPX], ["奶昔的 MU", ...M.MUY], [`每美元 MU（÷ ${M.PY}）`, ...M.MUPY]]);
const name = b => b.g === 'x' ? `taco ${b.k}` : `smoothie ${b.k}`;
const buyList = M.BUYS.map((b, i) => `${name(b)} (${b.mup}, $${b.spent})`).join(', ');
const NBF = M.NB.map(v => v - M.FIXED);

export const PAGES = [
  {
    kicker: "第1章", title: "基本经济概念", sub: "稀缺、选择与边际",
    body: `
      <p class="lede">任何东西都不可能多到够用，所以每一次选择都要放弃一些东西。微观经济学研究的就是这些选择：个人、厂商和市场如何决定怎样使用手中的资源。</p>
      <p>这幅图展示了整门课都要用到的工具。一个假想的小镇正在决定雇用多少支清洁队。每多一支队伍，给小镇增加的收益就比上一支少（蓝色：每月 ${M.MB.join(', ')} 千美元），而成本却更高（红色：${M.MC.join(', ')}）。一支一支地看：只要多出来的收益能够抵偿多出来的成本，就继续雇用。这意味着雇用 ${M.QSTAR} 支队伍。第 ${M.QSTAR + 1} 支会增加 $${M.MB[M.QSTAR]} 千的收益，却要花 $${M.MC[M.QSTAR]} 千的成本。</p>
      <p>本章围绕这个思想展开。资源是<b>稀缺</b>的，所以选择一样东西就有<b>机会成本</b>，可以画成<b>生产可能性曲线</b>。不同的生产者有不同的机会成本，因此通过<b>专业化分工和贸易</b>可以获益。而理性的决策要<b>在边际上</b>权衡成本与收益：多一支队伍、多一个玉米卷、多一美元。</p>
      <p>这是 AP 微观经济学的第 1 单元，占选择题部分的 12–15%。后面每个单元都要用到它的边际法则：厂商在边际收益等于边际成本处生产（第 3、4 单元），在工人的边际收益产品等于边际资源成本处雇用（第 5 单元），而社会在边际社会效益等于边际社会成本处最优（第 6 单元）。</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -14, el: 9, dist: 26 }, lit: 'stop', look: {}, scene: 'margin',
    fig: "多一支队伍，还是不要",
  },
  {
    kicker: '1.1', title: "稀缺", sub: "资源有限,欲望无限",
    body: `
      <p class="lede"><b>稀缺</b>：社会的欲望和需要多于可用来满足它们的资源。因为资源稀缺，把它们用在一处，就意味着不能用在别处。每一次选择都是一次<b>取舍</b>。</p>
      <p>资源就是<b>生产要素</b>，每一种都有自己的收入形式：</p>
      <ul>
        <li><b>土地</b>：自然资源，从农田到水和矿产。报酬是<b>地租</b>。</li>
        <li><b>劳动</b>：人的体力和脑力付出。报酬是<b>工资</b>。工人的技能和培训是<b>人力资本</b>。</li>
        <li><b>资本</b>：为生产其他商品而制造的商品：烤炉、机器、建筑。报酬是<b>利息</b>。这里的货币不是资本；它用来购买资本。</li>
        <li><b>企业家才能</b>：把其他要素组合起来并承担经营风险。报酬是<b>利润</b>。</li>
      </ul>
      <p>图中假想的小镇有 ${M.RES.n} 单位资源。每个单位要么在面包房干活，要么在自行车厂干活，不能两处兼顾：把一个单位转到自行车（红色），面包就减少。不论怎么分配，产出都达不到人们想要的水平（灰色）：${M.WANT.bread} 千个面包和 ${M.WANT.bikes} 百辆自行车，而小镇最多只能生产 ${M.MAXY} 和 ${M.MAXX}。</p>
      <p>大多数要素是稀缺的，但并非每种资源都稀缺。面包的配方是<b>既有的知识</b>：面包房使用它，并不会减少自行车厂和其他人能用的部分。知识是<b>非竞争性</b>的，所以不必稀缺。蓝色的那张纸同时放在两家店里。</p>`,
    cam: { target: [ST.scarce - 0.4, -0.7, 0], az: -10, el: 9, dist: 33 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "资源的两种分配",
  },
  {
    kicker: '1.2', title: "资源配置与经济体制", sub: "生产什么、如何生产、为谁生产",
    body: `
      <p class="lede">稀缺的资源必须被配置。每个社会都要回答三个问题：生产<b>什么</b>商品和服务，<b>如何</b>生产它们，以及<b>谁</b>来消费它们。</p>
      <p>答案取决于它的<b>经济体制</b>。每种体制都有自己的制度，以及自己协调谁用资源做什么、谁得到产出的方式：</p>
      <ul>
        <li><b>命令经济</b>：政府拥有大部分资源，并通过中央计划做决定。在苏联，计划机构国家计划委员会（Gosplan）为工厂制定产出目标。由计划来协调。</li>
        <li><b>市场经济</b>：个人和厂商做决定，实行私有财产和自愿交换。由价格来协调：价格上升告诉生产者多生产，告诉买者少使用。不需要任何人来计划。</li>
        <li><b>混合经济</b>：市场决定大部分事情，政府提供一些商品、制定规则并再分配收入。现实中的经济都是混合的；区别在于混合的比例。</li>
      </ul>
      <p>图中，每根柱代表三个问题之一：由计划回答的部分是灰色，由价格回答的部分是蓝色。红色标记从命令经济移向市场经济。在混合经济中各根柱并不相同：再分配收入的政府，把“为谁生产”留给自己的部分比“如何生产”更多。</p>
      <p>本课程接下来研究市场如何回答这三个问题，以及它们何时回答得不好（第 6 单元）。</p>`,
    cam: { target: [ST.systems + 0.6, 0, 0], az: -8, el: 8, dist: 26 }, lit: 'pointer', look: {}, scene: 'systems',
    fig: "计划还是价格",
  },
  {
    kicker: '1.3', title: "生产可能性曲线", sub: "机会成本，画出来",
    body: `
      <p class="lede">一项选择的<b>机会成本</b>，是所放弃的次优选择的价值。<b>生产可能性曲线</b>（PPC）表示两种商品之间的取舍。</p>
      <p>在资源和技术不变、所有资源都被利用时，PPC 表示一个经济体最多能生产的两种商品的组合。小镇每周的情况，以百辆自行车和千个面包计：</p>
      ${ppcTable}
      <p>从 C 到 D，多得 1 百辆自行车，代价是 ${T[2].bread} − ${T[3].bread} = ${M.OC[2]} 千个面包。这些面包就是这些自行车的机会成本。反过来从 D 回到 C，每千个面包要放弃 1/${M.OC[2]} 百辆自行车，即 ${g(100 / M.OC[2])} 辆自行车。两种机会成本互为倒数。</p>
      <p>图中画出了每一步：蓝色表示多 1 百辆自行车，红色表示放弃的面包。在两点之间，机会成本就是曲线的斜率去掉负号：纵轴的变化量除以横轴每一单位。</p>
      <p>机会成本不一定是货币。多选一种商品就意味着另一种变少，所以即使选择本身免费，也有成本。曲线上的点体现了<b>稀缺</b>：小镇不可能两样都多得。</p>`,
    cam: { target: [ST.ppc + 0.2, 0.1, 0], az: -4, el: 3, dist: 25 }, lit: 'steps', look: {}, scene: 'ppc',
    fig: "每百辆自行车放弃的面包",
  },
  {
    kicker: '1.3', title: "有效率与无效率", sub: "在曲线上、内侧和外侧",
    body: `
      <p class="lede">一个点相对于 PPC 的位置，说明了经济体如何利用资源。</p>
      <ul>
        <li><b>在曲线上</b>：<b>生产有效率</b>。所有资源都在使用，所以多生产一种商品就意味着少生产另一种。</li>
        <li><b>在曲线内侧</b>：<b>无效率</b>。资源<b>未被充分利用</b>：失业，或者用在了效果最差的地方。在（${M.STOPS[0].bikes}，${M.STOPS[0].bread}）处，小镇不必放弃一辆自行车，就能多烤 ${M.STOPS[1].bread - M.STOPS[0].bread} 千个面包。在曲线内侧，多生产一种商品没有机会成本。</li>
        <li><b>在曲线外侧</b>：以小镇的资源和技术<b>无法达到</b>，例如（${M.STOPS[2].bikes}，${M.STOPS[2].bread}）。有 ${M.STOPS[2].bikes} 百辆自行车时，它只能生产 ${M.bread(M.STOPS[2].bikes)} 千个面包。增长（1.3）或贸易（1.4）可以把它带到那里。</li>
      </ul>
      <p>曲线上的点都是生产有效率的，但人们想要的程度并不相同。能使社会最看重的那个组合出现的点是<b>配置有效率</b>的。仅凭 PPC 说不出是哪一个：这需要知道人们想要什么，而这由市场揭示（第 2 单元）。</p>
      <p>失业上升会使经济体移到 PPC 内侧；它不会使曲线移动。资源仍然在那里，只是闲置了。</p>`,
    cam: { target: [ST.eff + 0.2, 0.3, 0], az: -4, el: 3, dist: 25 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "可达到与不可达到",
  },
  {
    kicker: '1.3', title: "曲线的形状", sub: "成本不变、递增或递减",
    body: `
      <p class="lede">PPC 的形状表明它的机会成本如何变化：不变、递增或递减。</p>
      <p>图中画了三个经济体，每个都能生产 ${M.MAXY} 千个面包或 ${M.MAXX} 百辆自行车，每个点都一步一步地走过：</p>
      ${shapeTable}
      <ul>
        <li><b>机会成本不变</b>：一条直线。每百辆自行车永远花费 ${M.SHAPES[0].oc[0]} 千个面包，即直线的斜率。资源生产两种商品的能力相同。比较优势的题目（1.4）用的是直线形 PPC。</li>
        <li><b>机会成本递增</b>：外凸，对原点来说是<i>凹</i>的，这是通常的情形。最先转去生产自行车的资源，是最擅长造自行车、最不擅长烤面包的；最后转去的是烤面包的高手，他们造不了几辆自行车，却留下大量没烤的面包。资源对两种商品<b>并非同样适合</b>。</li>
        <li><b>机会成本递减</b>：内凹，对原点来说是<i>凸</i>的。每多一个单位，成本都比上一个低，比如多生产一种商品使生产者更擅长生产它的情形。这在实践中很少见，但考试可能会画。</li>
      </ul>
      <p>要读出形状，就根据表格计算每一步的机会成本。如果各步相等，PPC 是直线；如果越来越大，它外凸；如果越来越小，它内凹。</p>`,
    cam: { target: [ST.shapes - 0.6, 0.2, 0], az: -3, el: 3, dist: 34 }, lit: 'increasing', look: {}, scene: 'shapes',
    fig: "直线、外凸、内凹",
  },
  {
    kicker: '1.3', title: "增长与收缩", sub: "曲线的移动",
    body: `
      <p class="lede"><b>经济增长</b>是 PPC 的向外移动：经济体能生产更多的两种商品。向内移动是<b>收缩</b>。</p>
      <p>PPC 是在给定生产要素和技术的条件下画出的，所以只有它们的变化才会使曲线移动：</p>
      <ul>
        <li><b>向外</b>：资源增加（更多劳动力、更多资本、新的土地或矿产）、更多人力资本，或者两种商品的生产率和技术提高。</li>
        <li><b>向外转动</b>：只有一种商品的技术提高。更快的车架焊工使自行车一端向外移动；面包一端不动，因为全部生产面包的小镇并不会多出面包。不过，小镇现在可以两样都多得：自行车占用的资源更少，留给烤面包的更多。</li>
        <li><b>向内转动</b>：只对一种商品造成的损失，比如洪水毁掉农田，只有面包一端向内移动。</li>
        <li><b>向内</b>：战争、灾害或人口外迁使资源全面减少。</li>
      </ul>
      <p>不是移动因素的有：失业（曲线内侧的一个点），以及人们想要的东西发生变化（沿曲线移动）。</p>
      <p>今天的选择会改变明天的曲线。一个经济体现在多生产<b>资本品</b>（机器、工具、建筑）而少生产<b>消费品</b>，就是今天放弃了一些消费，但它的 PPC 以后会向外移得更远。</p>`,
    cam: { target: [ST.grow + 0.2, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "外移、转动、内移",
  },
  {
    kicker: '1.4', title: "绝对优势与比较优势", sub: "谁该生产什么",
    body: `
      <p class="lede">如果一个生产者用相同的资源能比另一个生产者生产更多某种商品，它就在这种商品上具有<b>绝对优势</b>。如果它生产这种商品的机会成本更低，它就具有<b>比较优势</b>。</p>
      <p>两个假想的国家，资源数量相同，各自把全部资源投入一种商品（一张<b>产出</b>表）：</p>
      ${outTable}
      <p>Alta 在两种商品上都有绝对优势：玉米 ${TR.Alta.corn} 吨，而 Bora 为 ${TR.Bora.corn}；钢铁 ${TR.Alta.steel}，而 Bora 为 ${TR.Bora.steel}。但这并不能决定谁该生产什么。机会成本才能决定。Alta 为得到 ${TR.Alta.corn} 玉米而放弃 ${TR.Alta.steel} 钢铁，所以 1 吨玉米的成本是 ${TR.Alta.steel}/${TR.Alta.corn} = ${g(M.OCC.Alta)} 吨钢铁。给出的是产出数字时，用<i>另一种</i>商品除以你要定价的那种商品。</p>
      ${ocTable}
      <p>玉米在 Alta 更便宜（${g(M.OCC.Alta)} 钢铁，对 ${g(M.OCC.Bora)}）：Alta 在玉米上有比较优势。钢铁在 Bora 更便宜（${g(M.OCS.Bora)} 玉米，对 ${g(M.OCS.Alta)}）：Bora 在钢铁上有比较优势，尽管 Alta 的钢铁产量更多。一个国家的两种机会成本互为倒数，所以除非成本相等，每个国家都在一种商品上有比较优势。</p>
      <p>如果表格给出的是<b>投入</b>（生产一个单位所需的小时数或工人数），则小时数更少的一方有绝对优势，一种商品的机会成本是它自己的小时数除以另一种商品的小时数。</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 52 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "绝对优势与比较优势",
  },
  {
    kicker: '1.4', title: "贸易所得", sub: "专业化分工、贸易,以及在曲线之外消费",
    body: `
      <p class="lede">当每个生产者都专门生产自己具有比较优势的商品，并按介于各自机会成本之间的条件进行贸易时，双方的消费都可以超出自己的 PPC。</p>
      <p>没有贸易时，各国消费自己生产的东西，也就是自己 PPC 上的一个点：Alta（${TR.aut.Alta.join(', ')}）和 Bora（${TR.aut.Bora.join(', ')}），先写玉米。合计：${TR.aut.Alta[0] + TR.aut.Bora[0]} 吨玉米和 ${TR.aut.Alta[1] + TR.aut.Bora[1]} 吨钢铁。</p>
      <p>现在 Alta 只生产玉米（${TR.Alta.corn}），Bora 只生产钢铁（${TR.Bora.steel}）：两种商品的总量都增加。Alta 运出 ${TR.sent} 吨玉米，换回 ${M.GOT} 吨钢铁，每吨玉米换 ${TR.terms} 钢铁。</p>
      ${gainTable}
      <p>双方最终都超出了自己的 PPC。有 ${M.CONS.Alta[1]} 吨钢铁时，Alta 自己最多只能有 ${M.onPPC(TR.Alta, M.CONS.Alta[1])} 吨玉米，而不是 ${M.CONS.Alta[0]}。有 ${M.CONS.Bora[1]} 钢铁时，Bora 自己最多只能有 ${M.onPPC(TR.Bora, M.CONS.Bora[1])} 玉米，而不是 ${M.CONS.Bora[0]}。</p>
      <p><b>贸易条件</b>必须介于两个机会成本之间，这里是每吨玉米换 ${g(M.OCC.Alta)} 与 ${g(M.OCC.Bora)} 吨钢铁之间。在 ${TR.terms} 时，Alta 用玉米换到的钢铁，比它自己造这些钢铁所要放弃的 ${g(M.OCC.Alta)} 更多，而 Bora 付出的比它自己种这些玉米所要放弃的 ${g(M.OCC.Bora)} 更少。超出这个范围，就有一方宁可自己生产，交易也就做不成。</p>`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 52 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "双方的消费都超出各自的曲线",
  },
  {
    kicker: '1.5', title: "显性成本与隐性成本", sub: "一项选择的完整机会成本",
    body: `
      <p class="lede">一项选择的经济成本是它的全部机会成本：用货币支付的<b>显性</b>成本，加上所放弃东西的<b>隐性</b>成本，尽管没有货币易手。</p>
      <p>山姆是一位假想的学生，正在决定要不要去听演唱会。票价是 $${G.ticket}，往返路费 $${G.travel}：显性成本共 $${M.EXPLICIT}。要去的话，他还得请假不上一个班，那个班的报酬是 $${G.shift}。这笔报酬是隐性成本：他从没有交出去，却同样放弃了。</p>
      <p>这场演唱会对他值 $${G.worth}：这是他愿意为去听而付的最高价格。</p>
      <ul>
        <li>只算货币：收益 $${G.worth}，对成本 $${M.EXPLICIT}，所以去。</li>
        <li>算上全部机会成本：$${G.worth} 对 $${M.EXPLICIT} + $${G.shift} = $${M.ECON}，所以留下来工作。这才是理性的选择。</li>
      </ul>
      <p>理性的决策者会把两种成本都算进去。厂商的隐性成本包括所有者为经营它而放弃的薪水，以及所有者自己的钱投到别处本可赚到的利息。</p>
      <p>在收益方面，消费者的总效益用<b>效用</b>来衡量，即消费带来的满足感（1.6）。厂商的总效益则是它的<b>总收益</b>。</p>`,
    cam: { target: [ST.cost, 0, 0], az: -10, el: 8, dist: 24 }, lit: 'implicit', look: {}, scene: 'cost',
    fig: "没人用现金付的成本",
  },
  {
    kicker: '1.5', title: "总效益与总成本", sub: "最优选择使净效益最大",
    body: `
      <p class="lede">最好的选择使<b>总净效益</b>，即总效益减总成本，尽可能大。</p>
      <p>再看小镇的清洁队，单位为每月千美元：</p>
      ${crewTable}
      <p>净效益上升到 $${M.NB[M.QSTAR]} 千，出现在 ${M.QSTAR} 支队伍时，然后下降：${M.QSTAR + 1} 支队伍时效益更大（${M.TB[M.QSTAR + 1]}），但成本增加得更多。${M.QSTAR} 支队伍是最优选择。它不是总效益最大的选择（那是 ${M.NC} 支队伍），也不是成本最低的选择（没有队伍）。</p>
      <p>图中，蓝色是总效益，红色是总成本；黑色的杆表示两者之间的差距，右边的柱是每种队伍数下的这一差距。</p>
      <p>雇用可以一支队伍一支队伍地进行，所以逐队比较也会得出同样的答案（1.6）。有些决策不能分成小份：一座桥要么建，要么不建。这时就比较总量。一座对小镇值 $${M.BRIDGE.tb} 千、花费 $${M.BRIDGE.tc} 千的桥应当建：净效益 $${M.BRIDGE.tb - M.BRIDGE.tc} 千。</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: -3, el: 3, dist: 40 }, lit: 'nb', look: {}, scene: 'net',
    fig: "最宽的差距",
  },
  {
    kicker: '1.6', title: "总效用与边际效用", sub: "边际效用递减",
    body: `
      <p class="lede"><b>效用</b>是消费者从消费中得到的满足。<b>总效用</b>（TU）来自所有各单位；<b>边际效用</b>（MU）是多消费一个单位带来的增量：MU = ΔTU ÷ ΔQ。</p>
      <p>乔是一位假想的消费者，他在吃玉米卷。效用用虚构的单位“效用单位”（util）来计量：</p>
      ${tacoTable}
      <p>每多吃一个玉米卷，增加的都比上一个少：这就是<b>边际效用递减</b>。饿着肚子吃的第一个增加 ${M.MUX[0]} 个效用单位；第四个增加 ${M.MUX[3]}。几乎所有人们消费的东西都是如此，这也是需求曲线向下倾斜的一个原因：买得越多，愿意付的价钱越低。</p>
      <p>只要 MU 为正，总效用就一直上升，只是每次上升得更慢，如图中的台阶所示。它在 ${M.SATED} 个玉米卷时达到顶点 ${M.TUMAX}；第 ${M.SATED + 1} 个增加 ${M.MUX[M.SATED]}，而第 ${M.SATED + 2} 个反而减少 ${-M.MUX[M.SATED + 1]}（红色）。总效用在边际效用降到零处最大。</p>
      <p>所以，如果玉米卷是免费的，乔会在 ${M.SATED} 个时停下。但它们不免费：每个都要花钱，而这些钱本可以买别的东西。接下来两页给它们标上价格。</p>`,
    cam: { target: [ST.utility - 0.2, 0.2, 0], az: -3, el: 3, dist: 38 }, lit: 'mu', look: {}, scene: 'utility',
    fig: "每个玉米卷增加的更少",
  },
  {
    kicker: '1.6', title: "花预算", sub: "每美元的边际效用",
    body: `
      <p class="lede">收入有限的消费者，把每一美元花在增加效用最多的地方，就能获得最大效用：也就是花在<b>每美元边际效用</b>最高的商品上，即 MU ÷ P。</p>
      <p>消费者选择理论假定消费者是理性的：在无法改变的约束，即收入和所面对的价格之下，他们的目标是使总效用尽可能大。而且他们的边际效用是递减的。</p>
      <p>乔有 $${M.INCOME}。玉米卷每个 $${M.PX}，奶昔每杯 $${M.PY}：</p>
      ${muTable}
      <p>只比较边际效用会出错：第一杯奶昔带来 ${M.MUY[0]} 个效用单位，但它的价钱是一个玉米卷的两倍。按每美元算，它带来 ${M.MUPY[0]}。</p>
      <p>所以乔一个单位一个单位地花，每次都花在每美元 MU 更高的那一项上：${buyList}。每一步都画在图中；红色的柱表示已花掉的预算。第 ${M.BUYS.length} 次购买之后，$${M.INCOME} 花完了，买了 ${B.x} 个玉米卷和 ${B.y} 杯奶昔。</p>
      <p>第一个玉米卷排在第二位购买，尽管它的 ${M.MUX[0]} 个效用单位少于第二杯奶昔的 ${M.MUY[1]}：按每美元算，${M.MUPX[0]} 胜过 ${M.MUPY[1]}。</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: -3, el: 3, dist: 36 }, lit: 'wallet', look: {}, scene: 'budget',
    fig: "每一美元花在增加最多处",
  },
  {
    kicker: '1.6', title: "效用最大化法则", sub: "各商品每美元的 MU 相等",
    body: `
      <p class="lede">当全部收入都花光，并且最后一个单位的每美元边际效用对每种商品都相同时，总效用最大：</p>
      <p><b>MU<sub>x</sub> / P<sub>x</sub> = MU<sub>y</sub> / P<sub>y</sub></b>，且 P<sub>x</sub> × Q<sub>x</sub> + P<sub>y</sub> × Q<sub>y</sub> = 收入。</p>
      <p>乔最后买了 ${B.x} 个玉米卷和 ${B.y} 杯奶昔。最后一个玉米卷：${M.MUX[B.x - 1]} ÷ ${M.PX} = ${M.MUPX[B.x - 1]}。最后一杯奶昔：${M.MUY[B.y - 1]} ÷ ${M.PY} = ${M.MUPY[B.y - 1]}。两者相等（图中的黑线）。花费：${B.x} × $${M.PX} + ${B.y} × $${M.PY} = $${B.x * M.PX + B.y * M.PY}，全部花完。总效用：${M.TUX[B.x]} + ${M.TUY[B.y]} = ${M.TU(B.x, B.y)}。</p>
      <p>恰好花 $${M.INCOME} 的其他任何花法，得到的都更少。${M.ALT[0][0]} 个玉米卷和 ${M.ALT[0][1]} 杯奶昔得到 ${M.TU(...M.ALT[0])}；${M.ALT[1][0]} 个玉米卷和 ${M.ALT[1][1]} 杯奶昔得到 ${M.TU(...M.ALT[1])}。</p>
      <p>当两个比值不相等时，就把花费转向每美元 MU 更高的商品。在 ${M.ALT[1][0]} 个玉米卷和 ${M.ALT[1][1]} 杯奶昔时，最后一个玉米卷每美元带来 ${M.MUPX[M.ALT[1][0] - 1]}，最后一杯奶昔带来 ${M.MUPY[M.ALT[1][1] - 1]}。放弃那杯奶昔，损失 ${M.MUY[M.ALT[1][1] - 1]} 个效用单位，腾出 $${M.PY}，足够再买两个玉米卷，价值 ${M.MUX[2]} + ${M.MUX[3]} = ${M.MUX[2] + M.MUX[3]}。多买玉米卷会降低它们的 MU；少买奶昔会提高它们的 MU，直到两者相等。</p>
      <p>如果 MU<sub>x</sub>/P<sub>x</sub> &gt; MU<sub>y</sub>/P<sub>y</sub>：多买 x，少买 y。这条法则也推出需求定律：玉米卷价格下降会提高它们的每美元 MU，所以乔会多买。</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: 4, el: 5, dist: 36 }, lit: 'level', look: {}, scene: 'budget',
    fig: "最后几美元，相等",
  },
  {
    kicker: '1.6', title: "边际分析", sub: "边际效益与边际成本",
    body: `
      <p class="lede"><b>边际分析</b>比较多做一点某件事的额外收益与额外成本。当<b>边际效益</b>（MB）大于<b>边际成本</b>（MC）时就多做；MB 小于 MC 时就少做；在两者相等处停下。</p>
      ${margTable}
      <p>第 1 队增加 $${M.MB[0]} 千的收益，成本为 $${M.MC[0]} 千：雇用。第 2、3 队也能抵偿成本。第 ${M.QSTAR + 1} 队会增加 $${M.MB[M.QSTAR]} 千，成本为 $${M.MC[M.QSTAR]} 千：它使净效益减少 $${M.MC[M.QSTAR] - M.MB[M.QSTAR]} 千。所以在 ${M.QSTAR} 处停下，这与按总量得出的答案（1.5）相同，那里净效益最大。</p>
      <p>曲线光滑时，最优点恰好在 MB = MC 处。在表格里，取所有 MB 不低于 MC 的单位，并在第一个不满足的单位之前停下。</p>
      <p>每一步的 MB 是总效益的变化，MC 是总成本的变化：${M.TB[M.QSTAR]} − ${M.TB[M.QSTAR - 1]} = ${M.MB[M.QSTAR - 1]}，${M.TC[M.QSTAR]} − ${M.TC[M.QSTAR - 1]} = ${M.MC[M.QSTAR - 1]}。如果某物在边际上不花任何成本，MC = 0，则法则说要一直做到 MB = 0，此时总效益最大，就像乔的免费玉米卷。</p>
      <p>理性的个人、厂商或政府，就是这样决定一项活动是增加、减少还是保持不变的。</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -3, el: 3, dist: 24 }, lit: 'mc', look: {}, scene: 'margin',
    fig: "MB 抵得上 MC 就继续雇用",
  },
  {
    kicker: '1.6', title: "沉没成本", sub: "已经花掉的不改变边际",
    body: `
      <p class="lede">最优数量不取决于<b>沉没成本</b>，即已经支付、现在任何选择都无法改变的固定成本，也不取决于由过去选择已定下的固定收益。</p>
      <p>假设小镇已经为清洁队买了一辆卡车，花了 $${M.FIXED} 千，钱要不回来。表中每个总成本都上升 $${M.FIXED} 千，每个净效益都下降同样的数额：</p>
      ${tbl(['crews', ...M.NB.map((_, i) => i)], [["此前的净效益", ...M.NB.map(sg)], ["买卡车之后", ...NBF.map(sg)]])}
      <p>最佳的队伍数仍然是 ${M.QSTAR}。卡车并没有给多一支队伍增加任何成本，所以边际成本没有变，边际效益也没有变。图中总成本线向上平移了 $${M.FIXED} 千，与原来平行；柱全都下沉，而最高的仍然在 ${M.QSTAR} 处。</p>
      <p><b>沉没成本谬误</b>是让已经花掉的钱左右决策：因为票已经买了，就把一部好烂的电影看完；或者因为已经投入太多，厂商就继续往一个失败的项目里砸钱。无论如何票钱都已经没了；只有接下来的事才能改变。</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: 4, el: 5, dist: 40 }, lit: 'tc', look: { fixed: 1 }, scene: 'net',
    fig: "整条成本线上移",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mq = s => Math.min(M.NC, Math.max(1, Math.round(M.margQ(M.clk(s, 'margin')) + 0.4)));
const rn = s => M.resN(M.clk(s, 'scarce'));
const px = s => M.ppcX(M.clk(s, 'ppc'));
const nq = s => M.netQ(M.clk(s, 'net'));
const lin = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - i); };
const eat = s => Math.min(M.MUX.length, Math.max(1, Math.round(M.eatN(M.clk(s, 'utility')))));
const bought = s => { const n = Math.floor(M.buyN(M.clk(s, 'budget'))); return n ? M.BUYS[Math.min(n, M.BUYS.length) - 1] : null; };
const cases = M.SHAPES.map(sh => [sh.key, { text: { constant: "机会成本不变：每百辆自行车花费同样多的面包。一条直线。", increasing: "机会成本递增：每百辆自行车花费的面包比上一百辆多。外凸（对原点是凹的）。", decreasing: "机会成本递减：每百辆自行车花费的面包比上一百辆少。内凹（对原点是凸的）。" }[sh.key],
  facts: () => sh.oc.map((h, k) => [`${k + 1}${['st', 'nd', 'rd', 'th', 'th'][k]} hundred`, `${h} 千个面包`]) }]);
export const PLATES = {
  mb: { text: "每支队伍的边际效益：它给小镇总效益增加的量。每支都比上一支增加得少，因为最脏的街道最先被打扫。", facts: () => M.MB.map((v, i) => [`crew ${i + 1}`, `$${v} 千`]) },
  mc: { text: "每支队伍的边际成本：它给总成本增加的量。每支都比上一支花得多。颜色变淡的柱是不值得雇用的队伍。", facts: () => M.MC.map((v, i) => [`crew ${i + 1}`, `$${v} 千`]) },
  stop: { text: "最优的队伍数：雇用边际效益抵得上边际成本的每一支队伍，并在第一支抵不上的之前停下。", facts: s => { const k = mq(s); return [['optimal', `${M.QSTAR} crews`], [`crew ${k}`, `MB ${M.MB[k - 1]}，MC ${M.MC[k - 1]}`], ["最优时的净效益", `$${M.NB[M.QSTAR]} 千`]]; } },
  shops: { text: "小镇资源的两种用途。每个单位只能做其中一种：要多造自行车，就得从面包房调资源。", facts: s => [["在自行车厂", `${Math.floor(rn(s))} of ${M.RES.n}`], ["在面包房", `${M.RES.n - Math.floor(rn(s))} of ${M.RES.n}`]] },
  factors: { text: "生产要素：土地（方块）、劳动（圆柱）、资本（立方体）和企业家才能（圆锥）。红色的是正在移动的那个。", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  knowhow: { text: "既有的知识，比如配方或方法。在一处使用它，并不会在别处把它用掉：它是非竞争性的，所以不必稀缺。", facts: () => [["使用者", "同时在两家店"], ["用完", 'never']] },
  outputs: { text: "资源生产的东西：面包房的资源生产面包，自行车厂的资源生产自行车。一种多了，另一种就少了。", facts: s => { const x = M.bikesOf(rn(s)); return [['bread', `${x ? (M.bread(x)).toFixed(1) : M.MAXY} 千个面包`], ['bicycles', `${x.toFixed(1)} hundred`]]; } },
  wants: { text: "镇上居民想要的东西。资源无论怎么分配都达不到它：欲望超过了资源。这就是稀缺。", facts: () => [["想要的面包", `${M.WANT.bread}(最多可达 ${M.MAXY})`], ["想要的自行车", `${M.WANT.bikes}(最多可达 ${M.MAXX})`]] },
  plan: { text: "灰色：每个问题中由政府计划回答的份额。", facts: () => [["协调者", "中央计划"], ["资源的所有者", "主要是政府"]] },
  prices: { text: "蓝色：每个问题中由市场通过价格回答的份额。", facts: () => [["协调者", 'prices'], ["基于", "私有财产、自愿交换"]] },
  spectrum: { text: "经济体制，从命令经济（一切都由计划安排）到市场经济（一切都交给价格）。现实中的经济都是混合的。", facts: () => M.SYS.names.map((n, i) => [['left', 'middle', 'right'][i], n]) },
  pointer: { text: "所展示的经济体：命令、混合或市场。在混合经济中，每个问题一部分由计划回答，一部分由价格回答。", facts: s => [['now', M.SYS.names[M.sysAt(M.clk(s, 'systems')).k]]] },
  frontier: { text: "生产可能性曲线：在所有资源都被利用、技术不变时，对应每个自行车数量，小镇最多能烤出的面包。", facts: () => M.TABLE.map(p => [p.name, `${p.bikes} 百辆自行车，${p.bread} 千个面包`]) },
  steps: { text: "每相邻两点之间：多 1 百辆自行车（蓝色）和为此放弃的面包（红色），即机会成本。", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} 千个面包`]) },
  walker: { text: "小镇选择的组合，沿曲线移动。曲线上的每个点都是生产有效率的。", facts: s => [['bicycles', `${px(s).toFixed(1)} hundred`], ['bread', `${M.bread(px(s)).toFixed(1)} 千个面包`]] },
  effcurve: { text: "PPC，以及在曲线上或曲线内侧可以达到的组合（阴影部分）。外侧以今天的资源和技术是无法达到的。", facts: () => [["全部是面包", `${M.MAXY} 千个面包`], ["全部是自行车", `${M.MAXX} hundred`]] },
  mover: { text: "一个生产点。内侧：资源闲置或使用不当。曲线上：生产有效率。外侧：目前无法达到。", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['bicycles', a.bikes.toFixed(1)], ['bread', a.bread.toFixed(1)], ['', M.STOPS[a.k].kind]]; } },
  waste: { text: "从曲线内侧的一点出发，闲置资源在不放弃任何自行车的情况下可以多生产的面包。", facts: () => [['at', `(${M.STOPS[0].bikes}, ${M.STOPS[0].bread})`], ["可增加", `${M.bread(M.STOPS[0].bikes) - M.STOPS[0].bread} 千个面包`]] },
  ...Object.fromEntries(cases),
  ppc0: { text: "以现有资源和技术得到的 PPC。", facts: () => [["全部是面包", `${M.MAXY}`], ["全部是自行车", `${M.MAXX}`]] },
  ppc1: { text: "资源或技术变化后的 PPC。向外：增长。转动：只涉及一种商品的变化。向内：收缩。", facts: s => { const c = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[c.k].name], ["全部是自行车", (M.MAXX * c.kx).toFixed(1)], ["全部是面包", (M.MAXY * c.ky).toFixed(1)]]; } },
  ppcA: { text: `Alta 的直线形 PPC：${TR.Alta.corn} 吨玉米或 ${TR.Alta.steel} 吨钢铁。它在两种商品上都有绝对优势，在玉米上有比较优势。`, facts: () => [["1 吨玉米的成本", `${g(M.OCC.Alta)} steel`], ["1 吨钢铁的成本", `${g(M.OCS.Alta)} corn`]] },
  ppcB: { text: `Bora 的直线形 PPC：${TR.Bora.corn} 吨玉米或 ${TR.Bora.steel} 吨钢铁。它的比较优势是钢铁。`, facts: () => [["1 吨玉米的成本", `${g(M.OCC.Bora)} steel`], ["1 吨钢铁的成本", `${g(M.OCS.Bora)} corn`]] },
  consume: { text: "每个国家的消费量。灰色：没有贸易，在自己的 PPC 上。黑色：专业化并贸易之后，超出了 PPC。", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ["Alta", `${t.Alta[0].toFixed(0)} 玉米，${t.Alta[1].toFixed(0)} 钢铁`], ["Bora", `${t.Bora[0].toFixed(0)} 玉米，${t.Bora[1].toFixed(0)} 钢铁`]]; } },
  crates: { text: `贸易：Alta 运出 ${TR.sent} 吨玉米；Bora 运回 ${M.GOT} 吨钢铁。`, facts: () => [['terms', `每吨玉米换 ${TR.terms} 钢铁`], ["Alta 运出", `${TR.sent} corn`], ["Bora 运出", `${M.GOT} steel`]] },
  terms: { text: "两国都接受的贸易条件：介于它们各自的玉米机会成本之间。圆点是它们商定的价格。", facts: () => [["Alta 的玉米成本", `${g(M.OCC.Alta)} steel`], ["Bora 的玉米成本", `${g(M.OCC.Bora)} steel`], ['agreed', `${TR.terms} steel`]] },
  explicit: { text: "显性成本：山姆去听演唱会实际要付的钱。", facts: () => [['ticket', `$${G.ticket}`], ['travel', `$${G.travel}`], ["显性成本合计", `$${M.EXPLICIT}`]] },
  implicit: { text: "隐性成本：山姆放弃的那个班次的报酬。没有货币易手，但它是机会成本的一部分。", facts: () => [["放弃的班次", `$${G.shift}`], ["经济成本", `$${M.ECON}`]] },
  benefit: { text: "这场演唱会对山姆的价值：他愿意为去听而付的最高价格。", facts: () => [['benefit', `$${G.worth}`], ["对显性成本", `+$${G.worth - M.EXPLICIT}`], ["对经济成本", `−$${M.ECON - G.worth}`]] },
  tb: { text: "这些队伍给小镇带来的总效益：它上升，但越来越慢。", facts: () => M.TB.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} 千`]) },
  tc: { text: "这些队伍的总成本：它上升得越来越快。沉没成本使整条线上移同样的数额。", facts: () => M.TC.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} 千`]) },
  tc0: { text: "买卡车这笔沉没成本之前的总成本。每个点都低同样的量，所以每一步，即每个边际成本，都相同。", facts: () => [["沉没成本", `$${M.FIXED} 千`]] },
  nb: { text: "每个队伍数下的净效益，即总效益减总成本。最高的柱是最优选择。", facts: () => M.NB.map((v, i) => [`${i} crews`, `$${sg(v)} 千`]) },
  cursor: { text: "一个队伍数，以及该处总效益与总成本之间的差距。", facts: s => { const q = nq(s); return [['crews', q.toFixed(1)], ["总效益", lin(M.TB, q).toFixed(0)], ["总成本", lin(M.TC, q).toFixed(0)]]; } },
  tu: { text: "乔的总效用，一个玉米卷一个玉米卷地看：每个新方块是那个玉米卷的边际效用，叠在之前所有的上面。", facts: s => { const k = eat(s); return [['tacos', `${k}`], ["总效用", `${M.TUX[k]}`]]; } },
  mu: { text: "每个玉米卷的边际效用：下降，即边际效用递减。降到零以下，多吃一个玉米卷会让乔的境况更差。", facts: s => { const k = eat(s); return [['taco', `${k}`], ["边际效用", sg(M.MUX[k - 1])]]; } },
  tacos: { text: `玉米卷每个 $${M.PX}：各自的每美元边际效用。买了之后变蓝。`, facts: () => M.MUPX.map((v, i) => [`taco ${i + 1}`, `${M.MUX[i]} ÷ ${M.PX} = ${v}`]) },
  smoothies: { text: `奶昔每杯 $${M.PY}：各自的每美元边际效用。买了之后变蓝。`, facts: () => M.MUPY.map((v, i) => [`smoothie ${i + 1}`, `${M.MUY[i]} ÷ ${M.PY} = ${v}`]) },
  wallet: { text: `乔的 $${M.INCOME}，花掉的部分变红。`, facts: s => { const b = bought(s); return [['spent', `$${b ? b.spent : 0}`], ['bought', b ? `${b.x} 个玉米卷，${b.y} 杯奶昔` : "还没有"]]; } },
  level: { text: "最近一次购买的每美元边际效用，横跨两种商品画出。到最后，它与最后一个玉米卷和最后一杯奶昔处在同一高度。", facts: () => [["最后一个玉米卷", `每美元 ${M.MUPX[B.x - 1]}`], ["最后一杯奶昔", `每美元 ${M.MUPY[B.y - 1]}`], ["总效用", `${M.TU(B.x, B.y)}`]] },
};
