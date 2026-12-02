// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const usd = v => `$${v.toFixed(2)}`;
const T = M.TABLE, TR = M.TR, E0 = M.E0;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the island's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["鱼(千吨)", ...T.map(p => p.fish)], ['boats', ...T.map(p => p.boats)], ["放弃的船数", '–', ...M.OC]]);
const outTable = tbl(['', 'wheat', 'cloth'], [["A 国", TR.A.wheat, TR.A.cloth], ["B 国", TR.B.wheat, TR.B.cloth]]);
const inTable = tbl(["生产一单位所需小时数", 'wheat', 'cloth'], [["A 国", g(M.HRS.A.wheat), g(M.HRS.A.cloth)], ["B 国", g(M.HRS.B.wheat), g(M.HRS.B.cloth)]]);
const ocTable = tbl(["机会成本", "1 单位小麦的", "1 单位布的"], [["A 国", `${g(M.OCW.A)} cloth`, `${g(M.OCC.A)} wheat`], ["B 国", `${g(M.OCW.B)} cloth`, `${g(M.OCC.B)} wheat`]]);
const gainTable = tbl(['', "无贸易时", "有贸易时", 'gain'], [
  ["A 国", `${TR.aut.A[0]} 小麦,${TR.aut.A[1]} 布`, `${M.CONS.A[0]} 小麦,${M.CONS.A[1]} 布`, `+${M.CONS.A[0] - TR.aut.A[0]} 小麦,+${M.CONS.A[1] - TR.aut.A[1]} 布`],
  ["B 国", `${TR.aut.B[0]} 小麦,${TR.aut.B[1]} 布`, `${M.CONS.B[0]} 小麦,${M.CONS.B[1]} 布`, `+${M.CONS.B[0] - TR.aut.B[0]} 小麦,+${M.CONS.B[1] - TR.aut.B[1]} 布`]]);
const mktTable = tbl(["价格($/杯)", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => p.toFixed(2))], [["需求量", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qd(p))], ["供给量", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qs(p))]]);
const HI = E0.P + 1, LO = E0.P - 1;
const SE = M.SHIFT_END, DE = M.DBL_END;
const dblTable = tbl(["两者都移动", 'P', 'Q'], [["需求 ↑,供给 ↑", '?', '↑'], ["需求 ↓,供给 ↓", '?', '↓'], ["需求 ↑,供给 ↓", '↑', '?'], ["需求 ↓,供给 ↑", '↓', '?']]);

export const PAGES = [
  {
    kicker: "第1章", title: "基本经济概念", sub: "稀缺、选择、贸易与市场",
    body: `
      <p class="lede">任何东西都不可能样样充足。经济学研究的是人们如何选择怎样使用自己拥有的东西。</p>
      <p>图中是一个假设的岛屿,它可以用同样的工人、土地和工具来捕鱼或造船。这条曲线是它能生产的所有最佳组合。从 A 沿曲线走到 F:每多捕一千吨鱼就要放弃一些船,而且每次放弃的船都比上一次更多。右侧的红色柱子就是这些成本,${M.OC.join(', ')}:它们不断上升。</p>
      <p>这一幅图就包含了本章的要点。资源是<b>稀缺</b>的,所以选择一样东西就意味着放弃另一样东西:这就是它的<b>机会成本</b>。不同的人和国家有不同的机会成本,所以通过<b>专业化分工和贸易</b>可以获益。在市场中,买方和卖方的选择汇聚为<b>需求</b>和<b>供给</b>,并确定一个价格。</p>
      <p>这是 AP Macroeconomics 的第 1 单元,占选择题部分的 5–10%。内容不长,但之后每个单元都要用到它:总需求与总供给(第 3 单元)、货币市场(第 4 单元)和外汇市场(第 6 单元),都是按照本章画图和移动市场曲线的方式来绘制和移动的。</p>`,
    cam: { target: [ST.ppc - 1.4, 0.1, 0], az: -16, el: 9, dist: 38 }, lit: 'ocbars', look: {}, scene: 'ppc',
    fig: "每多得一条鱼,要放弃更多的船",
  },
  {
    kicker: '1.1', title: "稀缺", sub: "资源有限,欲望无限",
    body: `
      <p class="lede"><b>稀缺</b>是指欲望无限,而满足欲望的资源有限。这就是每一次选择都有成本的原因。</p>
      <p>经济学家把资源分为四种<b>生产要素</b>,每种都有各自的报酬:</p>
      <ul>
        <li><b>土地</b>:自然资源,从农田到渔业资源和石油。报酬是<b>地租</b>。</li>
        <li><b>劳动</b>:人的体力和脑力付出。报酬是<b>工资</b>。技能和教育构成<b>人力资本</b>。</li>
        <li><b>资本</b>:为生产其他物品而制造的物品:工具、机器、建筑。报酬是<b>利息</b>。货币在这个意义上不是资本;它用来购买资本。</li>
        <li><b>企业家才能</b>:组织其他三种要素,并承担创办新企业的风险。报酬是<b>利润</b>。</li>
      </ul>
      <p>图中的小岛有 ${M.TOK.n} 单位资源。每单位资源只能用于捕鱼或造船,不能兼顾。把一单位资源转到捕鱼(红色),鱼会增多,船会减少。无论怎样分配,产出都达不到岛民的需求(灰色):${M.WANT.fish} 千吨鱼和 ${M.WANT.boats} 艘船。这个差距永远无法消除。这就是稀缺。</p>
      <p>稀缺不等于贫穷:富裕的国家同样面临稀缺,因为它的欲望会随能力一同增长。稀缺也不是短缺,短缺是市场在某一价格下暂时出现的缺口(1.6)。</p>`,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: -10, el: 10, dist: 37 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "资源的两种分配",
  },
  {
    kicker: '1.1', title: "谁来决定", sub: "经济体制,以及经济学家如何论证",
    body: `
      <p class="lede">由于资源稀缺，每个社会都要回答3个问题：<b>生产什么</b>、<b>怎样生产</b>，以及<b>为谁生产</b>。</p>
      <ul>
        <li>在<b>市场经济</b>中，个人和企业通过价格来回答这些问题，实行私有财产和自愿交换。亚当·斯密的《<i>国富论</i>》（1776年）认为，人们在市场中追求自己的利益，就像被一只<b>看不见的手</b>引导着，去服务他人。</li>
        <li>在<b>计划经济</b>中，由政府决定：它拥有资源，并规划产出。</li>
        <li>每个现实的经济都是<b>混合经济</b>：以市场为主，政府提供一些物品、制定规则并再分配收入。各经济体的差别在于混合的比例。</li>
      </ul>
      <p><b>微观经济学</b>研究单个家庭、企业和市场的选择；<b>宏观经济学</b>，也就是本课程，研究整体经济：总产出、失业、通货膨胀、增长。</p>
      <p><b>实证</b>陈述说明事实是什么，可以检验：‘提高最低工资会减少青少年就业。’<b>规范</b>陈述说明应当是什么：‘应当提高最低工资。’像<i>应该</i>、<i>公平</i>或<i>太多</i>这样的词，标志着这是规范陈述。</p>
      <p>经济模型还要保持其他条件不变，即<b>ceteris paribus</b>，以便一次只看一个原因。本章中的每条曲线都是这样画出的。</p>`,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: 7, el: 6, dist: 37 }, lit: 'trays', look: {}, scene: 'scarce',
    fig: "生产什么、如何生产、为谁生产",
  },
  {
    kicker: '1.2', title: "机会成本", sub: "生产可能性曲线",
    body: `
      <p class="lede">一项选择的<b>机会成本</b>,是所放弃的次优选择的价值。</p>
      <p><b>生产可能性曲线</b>(PPC)表示在资源和技术既定且被充分利用时,一个经济体最多能生产的两种物品的组合。小岛的曲线:</p>
      ${ppcTable}
      <p>从 C 到 D,多得 1 千吨鱼,要放弃 ${T[2].boats} − ${T[3].boats} = ${M.OC[2]} 艘船。这些鱼的机会成本是 ${M.OC[2]} 艘船。反过来,从 D 回到 C,这 ${M.OC[2]} 艘船中每一艘的机会成本是 1/${M.OC[2]} 千吨鱼:两者互为倒数。</p>
      <p>图中画出了每一步:蓝色表示多得一单位鱼;红色表示放弃的船。在两点之间,机会成本就是曲线的斜率(不计符号):横轴上每增加一单位,纵轴上减少多少。</p>
      <p>红色的阶梯越来越大,${M.OC.join(', ')}:这就是<b>机会成本递增</b>。最先转去捕鱼的资源最擅长捕鱼、最不擅长造船;最后转去的是熟练的造船工,他们捕不了多少鱼,却让许多船没有造成。由于资源并不同样适合生产两种物品,PPC 是<b>向外凸</b>的(凹向原点)。</p>`,
    cam: { target: [ST.ppc - 1.0, 0.1, 0], az: -3, el: 3, dist: 37 }, lit: 'stairs', look: {}, scene: 'ppc',
    fig: "每条鱼放弃的船数",
  },
  {
    kicker: '1.2', title: "曲线上、曲线内与曲线外", sub: "效率与不变成本",
    body: `
      <p class="lede">一个点相对于 PPC 的位置,说明经济对资源的利用程度如何。</p>
      <ul>
        <li>在曲线<b>上</b>:<b>生产有效率</b>。多生产一种物品,就必须少生产另一种。</li>
        <li>在曲线<b>内</b>:<b>无效率</b>,或资源<b>未被充分利用</b>。在 (${M.STOPS[0].fish}, ${M.STOPS[0].boats}) 处,这个岛可以多生产 ${M.STOPS[1].boats - M.STOPS[0].boats} 艘船,而不减少鱼的产量。衰退会使经济处于这里;它不会使曲线移动。</li>
        <li>在曲线<b>外</b>:以现有资源和技术<b>无法实现</b>,例如 (${M.STOPS[2].fish}, ${M.STOPS[2].boats})。增长或贸易(1.3)可以达到。</li>
      </ul>
      <p>曲线上的每个点都是生产有效率的,但并不是同样好。其中能生产出社会最看重的组合的那个点,是<b>配置有效率</b>的。</p>
      <p>当资源生产两种物品的能力相同时,每一步的机会成本都相同,PPC 是一条<b>直线</b>:<b>机会成本不变</b>。在小图上,每单位鱼总是要花费 ${M.LIN_OC} 艘船,即这条直线的斜率。AP 题目用直线型 PPC 考比较优势(1.3);用弯曲的 PPC 考机会成本递增。</p>
    `,
    cam: { target: [ST.eff - 0.9, 0.3, 0], az: -3, el: 3, dist: 38 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "可达到与不可达到",
  },
  {
    kicker: '1.2', title: "移动曲线", sub: "经济增长",
    body: `
      <p class="lede"><b>经济增长</b>是 PPC 向外移动:经济体能生产更多的两种物品。</p>
      <p>PPC 是在资源和技术既定的条件下画出的,所以只有它们的变化才会使曲线移动:</p>
      <ul>
        <li><b>向外移</b>:资源增加(劳动力增多、资本增加、发现新的自然资源)、人力资本提高,或技术进步。</li>
        <li><b>转向</b>:只有一种物品的技术进步。更好的渔网使鱼的一端向外移;船的一端不变,因为全部造船的产出没有变。即便如此,小岛现在也能有更多的船:捕鱼用的资源更少,留给造船的更多。</li>
        <li><b>向内移</b>:资源因战争、自然灾害或人口外迁而被毁或流失。</li>
      </ul>
      <p>不会使曲线移动的:失业和衰退(点落在曲线内侧),以及人们需求的变化(沿曲线移动)。</p>
      <p>今天的选择会改变明天的曲线。船是<b>资本品</b>;鱼是<b>消费品</b>。现在多造船的小岛,眼下吃得少,但有了更多的船,它的 PPC 以后会向外移得更远。选择更多资本品的经济体增长更快。</p>`,
    cam: { target: [ST.grow - 0.4, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "外移、转动、内移",
  },
  {
    kicker: '1.3', title: "比较优势", sub: "谁该生产什么",
    body: `
      <p class="lede">如果一个生产者生产某种物品的机会成本低于另一个生产者,它就在该物品上具有<b>比较优势</b>。贸易遵循比较优势,而不是绝对优势。</p>
      <p>两个假设的国家,各自用尽全部资源(一张<b>产出</b>表):</p>
      ${outTable}
      <p>A 国在两种物品上都有<b>绝对优势</b>:用它的资源,每种都能生产得更多。但这并不能决定谁该生产什么。机会成本才能决定。A 国放弃 ${TR.A.cloth} 布来换 ${TR.A.wheat} 小麦,所以 1 单位小麦的成本是 ${TR.A.cloth}/${TR.A.wheat} = ${g(M.OCW.A)} 布。已知产出数据时,用<i>另一种</i>物品除以你要计算成本的那种物品(“别的除以它”)。</p>
      ${ocTable}
      <p>A 国生产小麦更便宜(${g(M.OCW.A)} 对 ${g(M.OCW.B)} 布):A 国在小麦上有比较优势。B 国生产布更便宜(${g(M.OCC.B)} 对 ${g(M.OCC.A)} 小麦):B 国在布上有比较优势。机会成本互为倒数,所以每个国家总在一种物品上有比较优势(除非两国的成本相等)。</p>
      <p>同样的事实,换成<b>投入</b>表,即各国生产一单位所需的小时数(设有 ${TR.hours} 小时的劳动):</p>
      ${inTable}
      <p>小时数更少就是绝对优势。现在用该物品自己的小时数除以另一种物品的小时数(“投入:自己除以别的”):1 单位小麦使 A 国付出 ${g(M.HRS.A.wheat)}/${g(M.HRS.A.cloth)} = ${g(M.OCW.A)} 布。答案相同。</p>
      <p>大卫·李嘉图在 1817 年用同样的巧妙道理阐明了这一点:葡萄牙生产葡萄酒和布所需的人手都比英国少,但当葡萄牙生产葡萄酒、英国生产布时,两国都获益了。</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "绝对优势与比较优势",
  },
  {
    kicker: '1.3', title: "贸易所得", sub: "专业化分工、贸易,以及在曲线之外消费",
    body: `
      <p class="lede">当每个国家专门生产自己具有比较优势的商品并进行贸易时,双方都能消费到各自 PPC 之外的组合。</p>
      <p>没有贸易时,每个国家消费自己生产的产品,即各自 PPC 上的一点:A 在 (${TR.aut.A.join(', ')}),B 在 (${TR.aut.B.join(', ')}),先写小麦。合计:${TR.aut.A[0] + TR.aut.B[0]} 小麦和 ${TR.aut.A[1] + TR.aut.B[1]} 布。</p>
      <p>现在 A 只生产小麦(${TR.A.wheat}),B 只生产布(${TR.B.cloth})。合计:${TR.A.wheat} 小麦和 ${TR.B.cloth} 布,两种都更多。A 向 B 提供 ${TR.sent} 小麦,换取 ${M.GOT} 布:每单位小麦换 ${TR.terms} 布。</p>
      ${gainTable}
      <p>每个红点都在其所属国家的 PPC 之外。A 靠自己只能生产 ${M.onPPC('A', M.CONS.A[1])} 小麦和 ${M.CONS.A[1]} 布;B 只能生产 ${M.onPPC('B', M.CONS.B[1])}。</p>
      <p><b>贸易条件</b>,即一种商品以另一种商品表示的价格,必须介于两国的机会成本之间,这里是每单位小麦 ${g(M.OCW.A)} 到 ${g(M.OCW.B)} 布。在 ${TR.terms} 时,A 用小麦换到的布多于自己生产布所要放弃的 ${g(M.OCW.A)},B 付出的则少于这些小麦在本国所需的 ${g(M.OCW.B)} 布。超出这个范围,就会有一方宁可自己生产这种商品。</p>
    `,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "双方的消费都超出各自的曲线",
  },
  {
    kicker: '1.4', title: "诉求", sub: "需求定律",
    body: `
      <p class="lede"><b>需求</b>是在其他条件不变时,买者在每个价格下愿意并且有能力购买的数量。<b>需求定律</b>:价格上升,需求量下降。</p>
      <p>一个假想的咖啡市场,数量单位为千杯/天:</p>
      ${mktTable}
      <p>需求曲线向下倾斜,有三个原因:</p>
      <ul>
        <li><b>替代效应</b>:价格上升使其他商品相对更便宜,买者转而购买它们。</li>
        <li><b>收入效应</b>:价格上升使同样的收入能买到的更少。</li>
        <li><b>边际效用递减</b>:每多一杯带来的满足感比上一杯少,所以买者愿意为更多的量支付更低的价格。</li>
      </ul>
      <p>图中价格先从 ${usd(LO)} 变为 ${usd(HI)}:点<b>沿着</b>曲线滑动。这是<b>需求量的变化</b>,从 ${M.qd(LO)} 变为 ${M.qd(HI)}。商品自身价格的变化绝不会使它的需求曲线移动。</p>
    `,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'demandpt', look: {}, scene: 'demand',
    fig: "沿曲线移动,然后曲线移动",
  },
  {
    kicker: '1.4', title: "需求的移动", sub: "需求的变动",
    body: `
      <p class="lede"><b>需求的变化</b>会使整条曲线移动:在每个价格下,买者想买的更多(右移)或更少(左移)。只有商品自身价格以外的因素变化才会这样。</p>
      <p><b>需求的决定因素</b>:</p>
      <ul>
        <li><b>偏好</b>:有报道称咖啡有益健康,会使需求右移。</li>
        <li><b>收入</b>:对<b>正常品</b>,收入增加会使需求上升;对<b>低档品</b>(公交出行、自有品牌商品),收入增加会使需求下降。</li>
        <li><b>相关商品的价格</b>:<b>替代品</b>(茶)价格上升,咖啡需求上升;<b>互补品</b>(糕点、咖啡机)价格上升,咖啡需求下降。</li>
        <li><b>预期</b>:预期价格或收入将上升的买者,现在会买得更多。</li>
        <li><b>买者数量</b>:市场上人越多,需求越大。</li>
      </ul>
      <p>图中价格保持在 ${usd(E0.P)},曲线本身移动,先右移 ${M.ALONG.shift} 千杯,再左移:${usd(E0.P)} 时的数量从 ${E0.Q} 变为 ${M.qd(E0.P, M.ALONG.shift)},再变为 ${M.qd(E0.P, -M.ALONG.shift)}。</p>
      <p>要分清这些词。“需求”是整条曲线;“需求量”是曲线上的一个点。价格变化引起需求量的变化;决定因素引起需求的变化。</p>
    `,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: 4, el: 5, dist: 29 }, lit: 'demand1', look: {}, scene: 'demand',
    fig: "曲线本身移动",
  },
  {
    kicker: '1.5', title: "供给", sub: "供给定律及其移动因素",
    body: `
      <p class="lede"><b>供给</b>是在其他条件不变时,卖者在每个价格下愿意并且能够出售的数量。<b>供给定律</b>:价格上升,供给量增加。</p>
      <p>价格越高,每杯的利润越高,也能弥补多生产所增加的成本:多生产产出通常每单位成本更高(边际成本递增),正如向外弯曲的 PPC 所示。所以供给曲线向上倾斜。图中价格从 ${usd(LO)} 上升到 ${usd(HI)},供给量从 ${M.qs(LO)} 增加到 ${M.qs(HI)}:这是沿着曲线的移动。</p>
      <p><b>供给的决定因素</b>会使整条曲线移动:</p>
      <ul>
        <li><b>投入品价格</b>:咖啡豆更贵或工资更高,使供给左移。</li>
        <li><b>技术</b>与生产率:更快的机器使供给右移。</li>
        <li><b>卖者数量</b>:咖啡馆越多,供给越多。</li>
        <li><b>税收与补贴</b>:对每单位征税使供给左移;补贴使供给右移。提高成本的管制也是如此(左移)。</li>
        <li>卖者的<b>预期</b>:如果预期以后价格更高,他们现在可能会压着不卖。</li>
        <li>卖者可以生产的<b>其他商品的价格</b>:如果茶赚得更多,咖啡馆就会少供应咖啡。</li>
      </ul>
      <p>曲线右移是<b>供给增加</b>:在每个价格下提供的更多。在图上这也是<i>向下</i>:每个数量现在以更低的价格提供。为避免混淆,只说“右”和“左”,不要说“上”。</p>
    `,
    cam: { target: [ST.supply + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'supply1', look: {}, scene: 'supply',
    fig: "供给:沿曲线移动与曲线移动",
  },
  {
    kicker: '1.6', title: "市场均衡", sub: "短缺、过剩,以及使市场出清的价格",
    body: `
      <p class="lede">在使需求量等于供给量的价格上,市场处于<b>均衡</b>。此时市场出清。</p>
      <p>在咖啡市场中,<i>P</i>* = ${usd(E0.P)},<i>Q</i>* = ${E0.Q} 千杯:在表中 ${usd(E0.P)} 处,两者都是 ${E0.Q}。</p>
      <p>价格若固定在其他任何位置,市场就处于<b>失衡</b>:</p>
      <ul>
        <li>在均衡<b>之上</b>,价格为 ${usd(HI)}:卖者提供 ${M.qs(HI)},但买者只买 ${M.qd(HI)}。出现 ${M.qs(HI) - M.qd(HI)} 的<b>过剩</b>:咖啡卖不出去。卖者降价。</li>
        <li>在均衡<b>之下</b>,价格为 ${usd(LO)}:买者想买 ${M.qd(LO)},但卖者只提供 ${M.qs(LO)}。出现 ${M.qd(LO) - M.qs(LO)} 的<b>短缺</b>:排队,货架空空。买者抬高价格。</li>
      </ul>
      <p>红色条是缺口,沿水平方向度量,以数量表示;箭头表示对价格的压力。无论哪种情况,价格都被推向 ${usd(E0.P)},缺口随之消失。低于均衡价格的法定最高价(<b>价格上限</b>)会使短缺持续;高于均衡价格的法定最低价(<b>价格下限</b>)会使过剩持续。</p>
      <p>实际成交的数量是两者中较小的一个:在 ${usd(HI)} 时只买到 ${M.qd(HI)},在 ${usd(LO)} 时只卖出 ${M.qs(LO)}。</p>
    `,
    cam: { target: [ST.eq + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'gap', look: {}, scene: 'eq',
    fig: "价格被固定在均衡之外",
  },
  {
    kicker: '1.6', title: "均衡的变化", sub: "一条曲线移动",
    body: `
      <p class="lede">当需求或供给发生移动时,均衡点沿着另一条曲线移到新的价格和数量。</p>
      <p>分三步来做,并画出图:(1)哪条曲线移动,为什么;(2)向哪个方向;(3)把新的交点与旧的比较。把坐标轴标为 <i>P</i> 和 <i>Q</i>,曲线标为 D 和 S,旧均衡标为 <i>P</i><sub>1</sub>、<i>Q</i><sub>1</sub>,新均衡标为 <i>P</i><sub>2</sub>、<i>Q</i><sub>2</sub>,并用箭头表示移动。</p>
      <ul>
        <li>需求<b>增加</b>(右移):<i>P</i> ↑,<i>Q</i> ↑。这里 ${M.SHIFT.by} 千杯:${usd(E0.P)} → ${usd(SE[0].P)},${E0.Q} → ${SE[0].Q}。</li>
        <li>需求<b>减少</b>(左移):<i>P</i> ↓,<i>Q</i> ↓:${usd(SE[1].P)},${SE[1].Q}。</li>
        <li>供给<b>增加</b>(右移):<i>P</i> ↓,<i>Q</i> ↑:${usd(SE[2].P)},${SE[2].Q}。</li>
        <li>供给<b>减少</b>(左移):<i>P</i> ↑,<i>Q</i> ↓:${usd(SE[3].P)},${SE[3].Q}。</li>
      </ul>
      <p>需求移动使价格和数量<i>同向</i>变化;供给移动使它们<i>反向</i>变化。</p>
      <p>小心这个陷阱:需求上升时,价格上升,卖者供给更多。这是<i>沿着</i>供给曲线的移动,是供给量的增加,而不是供给的增加。供给曲线并没有移动。</p>
    `,
    cam: { target: [ST.shift + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'neweq', look: {}, scene: 'shift',
    fig: "均衡点随之滑动",
  },
  {
    kicker: '1.6', title: "两条曲线都移动时", sub: "一个变化是确定的,另一个不确定",
    body: `
      <p class="lede">当需求和供给同时移动时,价格和数量中有一个的方向是确定的;另一个取决于哪个移动幅度更大,在不知道幅度时是<b>不确定的</b>。</p>
      ${dblTable}
      <p>先分别看每个移动。需求上升使 <i>P</i> 和 <i>Q</i> 上升;供给上升使 <i>P</i> 下降、<i>Q</i> 上升。两者都使 <i>Q</i> 上升,所以 <i>Q</i> 一定上升。它们对 <i>P</i> 的作用方向相反,所以 <i>P</i> 可能向任一方向变化。</p>
      <p>图中把每种情形运行两次。需求移动 ${M.DBL.big},供给移动 ${M.DBL.small},然后反过来。在第一种情形中,<i>Q</i> 两次都升到 ${DE[0][0].Q},但 <i>P</i> 先到 ${usd(DE[0][0].P)},再到 ${usd(DE[0][1].P)}:先上升,后下降。</p>
      <p>考试时,对不确定的变量给出确定变化的答案是错的。如果题目没有给出幅度,正确答案应说“不确定”或“无法确定”。</p>
    `,
    cam: { target: [ST.double - 0.25, 0, 0], az: -3, el: 3, dist: 38 }, lit: 'dbl0', look: {}, scene: 'double',
    fig: "四种双重移动",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const px = s => M.ppcX(M.clk(s, 'ppc'));
const tok = s => M.tokN(M.clk(s, 'scarce'));
const alongFacts = (key, isD) => s => { const a = M.alongAt(M.clk(s, key)), q = isD ? M.qd(a.P, a.shift) : M.qs(a.P, a.shift); return [['price', usd(a.P)], [isD ? "需求量" : "供给量", q.toFixed(0)], ["曲线移动了", `${f(a.shift, 0)} 千杯`]]; };
const held = s => M.heldP(M.clk(s, 'eq'));
const sh = s => M.shiftAt(M.clk(s, 'shift'));
export const PLATES = {
  frontier: { text: "生产可能性曲线:在资源和技术固定且被充分利用时,岛上每捕获一定量的鱼,最多能造多少条船。曲线向外弯曲,因为每多捕一条鱼,要放弃的船更多。", facts: () => M.TABLE.map(p => [p.name, `${p.fish} 鱼,${p.boats} 船`]) },
  stairs: { text: "表中每两点之间:多捕一单位鱼(蓝色),以及为此放弃的船(红色)。红色的台阶越来越长:机会成本递增。", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} boat${b > 1 ? 's' : ''}`]) },
  walker: { text: "岛上选择的组合,沿着曲线移动。曲线上的每一点都是生产有效率的:鱼越多,船越少。", facts: s => [['fish', `${f(px(s), 1)} 千吨`], ['boats', f(M.boats(px(s)), 1)]] },
  ocbars: { text: "每多捕一千吨鱼的机会成本,以船计。每一个都比前一个更高:最后转移的资源最不擅长捕鱼。", facts: () => M.OC.map((b, k) => [`unit ${k + 1}`, `${b} boats`]) },
  trays: { text: "岛上资源的两种用途。每一单位资源只能用于其中一种:要多生产一种,就得从另一种那里调走资源。", facts: s => [["捕鱼方面", `${Math.floor(tok(s))} of ${M.TOK.n}`], ["造船方面", `${M.TOK.n - Math.floor(tok(s))} of ${M.TOK.n}`]] },
  factors: { text: "四种生产要素:土地(方块砖)、劳动(圆柱)、资本(立方体)和企业家才能(圆锥)。红色的是正在移动的那一个。", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  outputs: { text: "这些资源生产什么:捕鱼的资源生产鱼,其余的资源造船。多生产一种,另一种就一定减少。", facts: s => [['fish', `${f(M.fishOf(tok(s)), 1)} 千吨`], ['boats', f(M.boats(M.fishOf(tok(s))), 1)]] },
  wants: { text: "岛民想要的东西。任何一种资源分配都达不到:欲望超过资源。这就是稀缺。", facts: () => [["想要的鱼", `${M.WANT.fish} 千吨(最多可达 ${M.MAXF})`], ["想要的船", `${M.WANT.boats}(最多可达 ${M.MAXB})`]] },
  effcurve: { text: "生产可能性曲线(PPC)以及曲线上和曲线内的可实现组合(阴影部分)。曲线外以现有资源和技术无法实现。", facts: () => [["全部生产鱼", `${M.MAXF} 千吨`], ["全部生产船", `${M.MAXB}`]] },
  mover: { text: "一个生产点。在曲线内:资源闲置或使用不当。在曲线上:有效率。在曲线外:目前无法实现。", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['fish', f(a.fish, 1)], ['boats', f(a.boats, 1)], ['', M.STOPS[a.k].kind]]; } },
  constant: { text: "一条直线形的 PPC:资源在两种产品上的生产能力相同,所以每多生产一单位鱼,放弃的船数相同。", facts: () => [["1 条鱼的机会成本", `${M.LIN_OC} boats`], ["1 艘船的", `${g(1 / M.LIN_OC)} fish`]] },
  ppc0: { text: "以现有资源和技术得到的 PPC。", facts: () => [["全部生产鱼", `${M.MAXF}`], ["全部生产船", `${M.MAXB}`]] },
  ppc1: { text: "资源或技术变化后的 PPC。向外移:增长。绕轴转动:一种产品的技术进步。向内移:资源减少。", facts: s => { const g0 = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[g0.k].name], ["全部生产鱼", f(M.MAXF * g0.kx, 1)], ["全部生产船", f(M.MAXB * g0.ky, 1)]]; } },
  ppcA: { text: `A 国的直线形 PPC:${TR.A.wheat} 小麦或 ${TR.A.cloth} 布。它在两种产品上都有绝对优势,在小麦上有比较优势。`, facts: () => [["1 单位小麦的成本", `${g(M.OCW.A)} cloth`], ["1 单位布的成本", `${g(M.OCC.A)} wheat`]] },
  ppcB: { text: `B 国的直线形 PPC:${TR.B.wheat} 小麦或 ${TR.B.cloth} 布。它的比较优势是布。`, facts: () => [["1 单位小麦的成本", `${g(M.OCW.B)} cloth`], ["1 单位布的成本", `${g(M.OCC.B)} wheat`]] },
  consume: { text: "各国的消费量。灰色:不贸易,在自己的 PPC 上。红色:专业化生产后进行贸易,最终落在 PPC 之外。", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ['A', `${t.A[0].toFixed(0)} 小麦,${t.A[1].toFixed(0)} 布`], ['B', `${t.B[0].toFixed(0)} 小麦,${t.B[1].toFixed(0)} 布`]]; } },
  crates: { text: `这笔贸易:A 运出 ${TR.sent} 小麦;B 运回 ${M.GOT} 布。`, facts: () => [['terms', `每单位小麦换 ${TR.terms} 布`], ["A 送出", `${TR.sent} wheat`], ["B 送出", `${M.GOT} cloth`]] },
  terms: { text: "双方都接受的贸易条件范围:介于两国小麦的机会成本之间。红点是双方商定的价格。", facts: () => [["A 的小麦成本", `${g(M.OCW.A)} cloth`], ["B 的小麦成本", `${g(M.OCW.B)} cloth`], ['agreed', `${TR.terms} cloth`]] },
  demand0: { text: `咖啡的原始需求:Qd = ${M.MK.d0} − ${M.MK.dp}P。`, facts: () => [["价格为 $2 时", `${M.qd(2)}`], ["价格为 $4 时", `${M.qd(4)}`]] },
  demand1: { text: "现在的需求。决定因素(偏好、收入、相关商品价格、预期、买者数量)变化会使需求曲线移动;价格变化则不会。", facts: alongFacts('demand', true) },
  demandpt: { text: "价格与需求量:需求曲线上的一个点。", facts: alongFacts('demand', true) },
  supply0: { text: `咖啡的原始供给:Qs = ${M.MK.sp}P − ${-M.MK.s0}。`, facts: () => [["价格为 $2 时", `${M.qs(2)}`], ["价格为 $4 时", `${M.qs(4)}`]] },
  supply1: { text: "现在的供给。投入品价格、技术、卖者数量、税收或补贴、预期或其他商品价格的变化会使供给曲线移动。", facts: alongFacts('supply', false) },
  supplypt: { text: "价格与供给量:供给曲线上的一个点。", facts: alongFacts('supply', false) },
  mkt: { text: "咖啡市场中的需求与供给。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} 千杯`]] },
  eqpt: { text: "均衡:需求量等于供给量时的唯一价格。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q}`]] },
  gap: { text: "在给定价格下,需求量与供给量之间的差距:高于均衡价格时为过剩,低于均衡价格时为短缺。箭头表示价格所受的压力。", facts: s => { const P = held(s), d = M.qs(P) - M.qd(P); return [['price', usd(P)], ["Qd", M.qd(P).toFixed(0)], ["Qs", M.qs(P).toFixed(0)], [d > 0 ? 'surplus' : 'shortage', Math.abs(d).toFixed(0)]]; } },
  pline: { text: "给定的价格,以及它与两条曲线的交点:需求量和供给量。", facts: s => [['price', usd(held(s))]] },
  ghosts: { text: "移动之前的曲线和均衡。", facts: () => [['P₁', usd(E0.P)], ['Q₁', `${E0.Q}`]] },
  dshift: { text: "需求:移动时显示为红色。", facts: s => [["移动了", `${f(sh(s).a, 0)} 千杯`]] },
  sshift: { text: "供给:移动时显示为红色。", facts: s => [["移动了", `${f(sh(s).b, 0)} 千杯`]] },
  neweq: { text: "均衡点沿着没有移动的那条曲线滑动,到达两条曲线现在的交点。", facts: s => { const e = sh(s); return [['P₂', usd(e.P)], ['Q₂', e.Q.toFixed(1)], ["P₁, Q₁", `${usd(E0.P)}, ${E0.Q}`]]; } },
  ...Object.fromEntries(M.DBL.cases.map((_, i) => [`dbl${i}`, { text: `${M.dblNames[i]}:${M.dblSure[i]} 需求为红色,供给为蓝色;每种移动各演示两次,先是需求移动幅度更大,然后是供给。`, facts: s => { const e = M.dblAt(M.clk(s, 'double'), i); return [['P', `${usd(E0.P)} → ${usd(e.P)}`], ['Q', `${E0.Q} → ${e.Q.toFixed(0)}`], ["需求终点", `${usd(DE[i][0].P)}, ${DE[i][0].Q}`], ["供给终点", `${usd(DE[i][1].P)}, ${DE[i][1].Q}`]]; } }])),
};
