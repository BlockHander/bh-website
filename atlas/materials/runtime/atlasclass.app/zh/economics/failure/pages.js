// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.43
const usd = (v, n = 0) => (v < -1e-9 ? '−' : '') + `$${Math.abs(v).toFixed(n)}`;
const pc = (v, n = 0) => `${(100 * v).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const N = M.NEG, P = M.POS, NM = M.NEG_M, NO = M.NEG_O, PM = M.POS_M, PO = M.POS_O;
const [q1, q2] = M.EFF_AT;
const PE = M.PIG_END, SE = M.SUB_END, PT = M.PT, P0 = M.PT_0, PTE = M.PT_END, PTS = M.PT_START;
const MO = M.MONO, M0 = M.MONO_0, MU = M.MONO_UNIT, ML = M.MONO_LUMP;
const R = M.REG, RM = M.REG_M, RF = M.REG_FAIR, RE = M.REG_EFF;
const goodsTable = tbl(['', 'rival', 'non-rival'], [["<b>排他性</b>", "私人物品", "俱乐部物品"], ["<b>非排他性</b>", "公共资源", "公共物品"]]);
const effTable = tbl(['quantity', "最后一单位的 MSB", "最后一单位的 MSC", "无谓损失"], [q1, NM.Q, q2].map(q => [q, usd(N.D(q)), usd(N.S(q)), `${usd(M.effDWL(q))}k`]));
const ptTable = tbl(['', "不征税", `tax ${usd(PT.t, 2)}`], [["数量（千）", P0.Q, PTE.Q], ["买者支付", usd(PTS.Pb, 2), usd(PTE.Pb, 2)], ["卖者所得", usd(PTS.Ps, 2), usd(PTE.Ps, 2)],
  ["消费者剩余", `${usd(PTS.cs, 1)}k`, `${usd(PTE.cs, 1)}k`], ["生产者剩余", `${usd(PTS.ps, 1)}k`, `${usd(PTE.ps, 1)}k`], ["税收收入", '–', `${usd(PTE.rev, 1)}k`], ["无谓损失", '–', `${usd(PTE.dwl, 1)}k`]]);
const monoTable = tbl(['', "不征税", `从量税 ${usd(MO.t)}`, `一次性总额税 ${usd(MO.T)}k`], [['MC', 'unchanged', "因税而上升", 'unchanged'], ['quantity', M0.Q, MU.Q, ML.Q], ['price', usd(M0.P), usd(MU.P), usd(ML.P)], ["该数量处的 ATC", usd(M0.atc, 2), usd(MU.atc, 2), usd(ML.atc, 2)], ['profit', `${usd(M0.profit)}k`, `${usd(MU.profit, 1)}k`, `${usd(ML.profit)}k`]]);
const regTable = tbl(['price', 'rule', "住房（千套）", 'profit', "无谓损失"], [
  [usd(RM.P), "不受管制：MR = MC", RM.Q, `${usd(M.regProfit(RM.P))}k`, `${usd(M.regDWL(RM.P))}k`],
  [usd(RF.P), "合理回报：P = ATC", RF.Q, `${usd(M.regProfit(RF.P))}k`, `${usd(M.regDWL(RF.P))}k`],
  [usd(RE.P), "社会最优：P = MC", RE.Q, `${usd(M.regProfit(RE.P))}k`, '$0']]);
const Q0 = M.quintiles(M.LOR.k0), Q1 = M.quintiles(M.LOR.k1);
const lorTable = tbl(["收入份额，归于", "最穷的五分之一", '2nd', '3rd', '4th', "最富的五分之一"], [["市场收入", ...Q0.map(v => `${v.toFixed(1)}%`)], ["税收和转移支付后", ...Q1.map(v => `${v.toFixed(1)}%`)]]);
const T = M.TAX;
const taxTable = tbl(['income', ...T.kinds.map(k => k.name)], T.inc.map((y, i) => [`${usd(y)}k`, ...T.kinds.map(k => `${usd(k.paid[i], 1)}k（${pc(k.rates[i])}）`)]));
const C = M.COM, F = M.FREE, W = M.WAGE;

export const PAGES = [
  {
    kicker: "第 6 章", title: "市场失灵与政府的作用", sub: "外部性、公共物品与不平等",
    body: `
      <p class="lede">竞争性市场使买者从最后一单位得到的效益等于卖者为它付出的成本。只有当买者和卖者承担了全部效益和全部成本时，这个数量才是对社会最好的数量。</p>
      <p>图中是一种假想的化学品。它的生产者要为工人和原料付钱，所以供给就是他们的<b>边际私人成本</b>。工厂排出的烟雾，使下风向的小镇每桶要付出 ${usd(N.mec)} 的代价，而这个成本没有任何买者或卖者承担。把它加上去，红色曲线，即<b>边际社会成本</b>，就位于供给之上。市场每周生产 ${NM.Q} 千桶；社会的最佳数量是 ${NO.Q}。红色三角形就是多生产的那些桶所浪费的东西。</p>
      <p>这就是<b>市场失灵</b>：市场自身的结果不是有效率的结果。本章要找出市场在哪里失灵（外部性、公共物品、公共资源、市场势力），政府对每种情形能做什么（税收、补贴、管制、价格控制、反垄断），以及市场如何分配收入，分配得多不平等。</p>
      <p>这是 AP 微观经济学的第 6 单元，占选择题部分的 8–13%。它用到此前的所有内容：第 2 单元的剩余和税收，第 3 单元的成本，第 4 单元的垄断，以及第 5 单元的要素报酬。</p>`,
    cam: { target: [ST.neg + 0.2, 0.1, 0], az: -16, el: 9, dist: 33 }, lit: 'dwl', look: {}, scene: 'neg',
    fig: "市场遗漏的成本",
  },
  {
    kicker: '6.1', title: "社会有效率的结果", sub: "边际社会效益等于边际社会成本处",
    body: `
      <p class="lede"><b>社会最优</b>（配置有效率）数量，是最后一单位的<b>边际社会效益</b>等于它的<b>边际社会成本</b>处：MSB = MSC。在那里，经济总剩余尽可能大。</p>
      <p>假设这种化学品不造成任何危害。那么需求曲线就是每桶对社会的边际效益，供给曲线就是每桶对社会的边际成本。它们相交于 ${NM.Q} 千桶和 ${usd(NM.P)}，总剩余（消费者剩余加生产者剩余，蓝色）是 ${usd(M.TS)}k。</p>
      <p>图中让数量在这一点两侧扫过：</p>
      ${effTable}
      <ul>
        <li>在 ${q1} 时，下一桶对某人值 ${usd(N.D(q1))}，生产只花 ${usd(N.S(q1))}。直到 ${NM.Q} 的每一桶都增加剩余，不生产它们就会损失剩余。</li>
        <li>在 ${q2} 时，最后几桶的生产成本高于任何人对它们的评价：${usd(N.S(q2))} 对 ${usd(N.D(q2))}。每一桶都在破坏剩余。</li>
      </ul>
      <p>在效率数量以外的任何数量上损失的剩余就是<b>无谓损失</b>（红色）。在没有外部性的完全竞争市场上，买者支付的价格使他们的边际效益等于卖者的边际成本，所以市场自己就落在 MSB = MSC 上：市场均衡就是社会最优数量。这就是经济学家把这样的市场称为<b>社会有效率</b>的原因。</p>`,
    cam: { target: [ST.eff, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'effdwl', look: {}, scene: 'eff',
    fig: "剩余在 MSB = MSC 处最大",
  },
  {
    kicker: '6.1', title: "市场为什么会失灵", sub: "私人激励与无谓损失",
    body: `
      <p class="lede">理性的买者和卖者使<i>私人</i>边际效益等于<i>私人</i>边际成本。当这些与社会的不一致，或者有人拥有市场势力时，市场的选择就不是有效率的选择。</p>
      <p>只有当所有社会效益和成本都由市场中的人承担（<b>内部化</b>）时，市场均衡才等于社会最优数量。以下情形会使它偏离：</p>
      <ul>
        <li><b>市场势力</b>：垄断者、寡头或垄断竞争厂商限制产量以抬高价格，所以在它生产的数量上 P &gt; MC（第 4 单元）；</li>
        <li><b>外部性</b>，负的或正的，在生产或消费中（6.2）；</li>
        <li><b>信息不对称</b>：一方比另一方知道得多（二手车的卖者、保险的买者），于是一些值得做的交易没有发生；</li>
        <li><b>公共物品</b>，市场生产得太少，或者根本不生产（6.3）。</li>
      </ul>
      <p>生产效率数量以外的任何数量都会造成无谓损失。在图上，它是 MSB 与 MSC 之间的三角形，从所生产的数量到效率数量，所以它的面积是 ½ × 底 × 高。以上面的 ${q2} 千桶为例：½ × (${q2} − ${NM.Q}) × (${usd(N.S(q2))} − ${usd(N.D(q2))}) = 每周 ${usd(M.effDWL(q2))}k。</p>
      <p>决策者用<b>成本收益分析</b>来权衡对策：一项政策所得超过其成本时，就值得实施。设计良好的政策能消除低效率，使市场的选择落在 MSB = MSC 处。</p>`,
    cam: { target: [ST.eff + 0.4, 0.2, 0], az: 6, el: 6, dist: 27 }, lit: 'qline', look: {}, scene: 'eff',
    fig: "任何其他数量都会浪费剩余",
  },
  {
    kicker: '6.2', title: "负外部性", sub: "边际社会成本高于边际私人成本",
    body: `
      <p class="lede"><b>外部性</b>是市场交易中落到交易之外的人身上的成本或效益。<b>负外部性</b>是外部成本：污染、噪音、拥堵。</p>
      <p>化学品的生产者只对自己的成本做出反应，而不管小镇的成本。供给就是<b>边际私人成本</b>（MPC）。<b>边际外部成本</b>（MEC，蓝色箭头）是每桶 ${usd(N.mec)}，所以</p>
      <p style="text-align:center">MSC = MPC + MEC</p>
      <p>红色的 MSC 曲线比供给高 ${usd(N.mec)}。买者除自己购买的东西之外，不受任何损害，所以需求既是<b>边际私人效益</b>，也是边际社会效益。</p>
      <ul>
        <li>市场：MPB = MPC 处，${NM.Q} 千桶，${usd(NM.P)}。</li>
        <li>社会最优：MSB = MSC 处，${NO.Q} 千桶，${usd(NO.P)}。</li>
      </ul>
      <p>负外部性导致<b>生产过多</b>，价格过低。从 ${NO.Q} 到 ${NM.Q} 的每一桶对社会的成本都高于它的价值。无谓损失就是这些桶上 MSC 与需求之间的三角形，尖端指向最优点：½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = 每周 ${usd(M.NEG_DWL)}k。</p>
      <p>按考试的画法来画：标出 MPC（= S），其上的 MSC，D = MPB = MSB，D 与 MPC 相交处的市场数量 <i>Q</i><sub>m</sub>，以及 D 与 MSC 相交处的社会最优 <i>Q</i>*，并把两者之间的三角形涂上阴影。</p>`,
    cam: { target: [ST.neg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msc', look: {}, scene: 'neg',
    fig: "生产太多",
  },
  {
    kicker: '6.2', title: "正外部性", sub: "边际社会效益高于边际私人效益",
    body: `
      <p class="lede"><b>正外部性</b>是外部效益：打流感疫苗也保护了你本来可能传染的人；教育、研究和一座打理得好的花园也会帮助别人。</p>
      <p>在一座假想的城市，流感疫苗的买者只权衡自己得到的保护，所以需求是<b>边际私人效益</b>（MPB）。每一针还给别人带来 ${usd(P.meb)} 的<b>边际外部效益</b>（MEB）：</p>
      <p style="text-align:center">MSB = MPB + MEB</p>
      <ul>
        <li>市场：MPB = MPC 处，${PM.Q} 千针，${usd(PM.P)}。</li>
        <li>社会最优：MSB = MSC 处，${PO.Q} 千针，此时 MSC 是 ${usd(PO.P)}。</li>
      </ul>
      <p>正外部性导致<b>生产不足</b>：从 ${PM.Q} 到 ${PO.Q} 千针对社会的价值超过其成本，却没人买。无谓损失就是这些针上 MSB 与供给之间的三角形，尖端指向最优点：½ × ${PO.Q - PM.Q} × ${usd(P.meb)} = ${usd(M.POS_DWL)}k。</p>
      <p>外部性的产生，是因为<b>产权</b>没有界定清楚（没有人拥有烟雾排入的空气），或者因为<b>交易成本</b>太高，受影响的人无法与造成影响的人讨价还价（整座城市无法付钱让每个人去打针）。理性的主体对私人成本和效益做出反应，而不对外部成本和效益做出反应。</p>
      <p>同样的思路也适用于公共物品：当一种物品是非排他性的，人们就有<b>搭便车</b>的激励，不付费而享用（6.3）。</p>`,
    cam: { target: [ST.pos, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msb', look: {}, scene: 'pos',
    fig: "买得太少",
  },
  {
    kicker: '6.2', title: "纠正负外部性", sub: "庇古税、管制、产权",
    body: `
      <p class="lede">等于边际外部成本的从量税，即<b>庇古税</b>，让生产者承担每单位的全部社会成本，于是市场自己选择社会最优数量。</p>
      <p>对每桶征税 ${usd(N.mec)}。供给按税额上移，落到 MSC 上。新的均衡：</p>
      <ul>
        <li>数量从 ${NM.Q} 降到 ${PE.Q} 千桶，即社会最优数量；</li>
        <li>买者支付 ${usd(PE.Pb)}；卖者纳税后所得 ${usd(PE.Ps)}；</li>
        <li>政府每周征收 ${usd(N.mec)} × ${PE.Q} = ${usd(PE.rev)}k（蓝色）；</li>
        <li>${usd(M.NEG_DWL)}k 的无谓损失消失了。外部性已被<b>内部化</b>。</li>
      </ul>
      <p>在这里，税<i>消除</i>了无谓损失，而在没有外部性的市场上它却造成无谓损失（6.4）。区别在于税纠正的是什么。</p>
      <p>针对负外部性的其他政策：</p>
      <ul>
        <li><b>环境管制</b>：排放上限，或要求采用某种技术。</li>
        <li><b>界定产权</b>：如果小镇拥有清洁空气，工厂要排污就必须向小镇付费。</li>
        <li><b>通过私人交易重新分配权利</b>：可交易的排污许可证，可买可卖，让能以最低成本减少污染的厂商去减排。当交易成本低时，各方可以自己讨价还价达到有效率的结果（科斯定理）。</li>
      </ul>`,
    cam: { target: [ST.pigou, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'taxS', look: {}, scene: 'pigou',
    fig: "等于外部成本的税",
  },
  {
    kicker: '6.2', title: "纠正正外部性", sub: "庇古补贴、公共提供",
    body: `
      <p class="lede">等于边际外部效益的从量补贴，即<b>庇古补贴</b>，让买者把对别人的效益也算进去，于是市场选择社会最优数量。</p>
      <p>给每位流感疫苗的买者补贴 ${usd(P.meb)}。买者愿意支付的价格按补贴额上升：需求上移，落到 MSB 上。新的均衡：</p>
      <ul>
        <li>数量从 ${PM.Q} 升到 ${SE.Q} 千针，即社会最优数量；</li>
        <li>卖者每针收到 ${usd(SE.Ps)}；买者补贴后支付 ${usd(SE.Ps)} − ${usd(P.meb)} = ${usd(SE.Pb)}；</li>
        <li>补贴使政府花费 ${usd(P.meb)} × ${SE.Q} = ${usd(SE.cost)}k（蓝色）；</li>
        <li>${usd(M.POS_DWL)}k 的无谓损失消失了。</li>
      </ul>
      <p>补贴也可以给卖者：供给下移 ${usd(P.meb)}，市场会在相同的价格上达到同样的 ${SE.Q} 千针。从量税或补贴由谁收取或领取，并不改变最终由谁负担或获益。</p>
      <p>针对正外部性的其他政策：<b>公共提供</b>（公立诊所免费接种、公立学校），以及要求使用该物品的规定（学校的疫苗接种要求）。</p>`,
    cam: { target: [ST.subsidy, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'subD', look: {}, scene: 'subsidy',
    fig: "等于外部效益的补贴",
  },
  {
    kicker: '6.3', title: "私人物品与公共物品", sub: "竞争性与否，排他性与否",
    body: `
      <p class="lede">两个问题可以给每种物品分类。它是<b>竞争性</b>的吗：一个人使用会让别人可用的变少吗？它是<b>排他性</b>的吗：能阻止不付费的人使用吗？</p>
      ${goodsTable}
      <ul>
        <li><b>私人物品</b>具有竞争性和排他性：${M.GOODS[0].eg}。市场能很好地提供它们。</li>
        <li><b>公共物品</b>非竞争性、非排他性：${M.GOODS[3].eg}。多保护一个人不需要额外成本，也无法把任何人排除在外。</li>
        <li><b>公共资源</b>（开放获取的资源）具有竞争性但非排他性：${M.GOODS[2].eg}。</li>
        <li><b>俱乐部物品</b>非竞争性（在拥挤之前）但具有排他性：${M.GOODS[1].eg}。</li>
      </ul>
      <p>物品的类型会改变人们的行为。厂商可以出售私人物品，因为它可以拒绝不付钱的人。对公共物品它做不到，所以几乎不可能出售。</p>
      <p>政府有时也生产<i>私人</i>物品并免费提供，比如公共教育：教室里的一个座位是竞争性、排他性的，但政府选择向所有人提供。</p>`,
    cam: { target: [ST.goods - 0.8, 0.4, 0], az: -3, el: 4, dist: 33 }, lit: 'public', look: {}, scene: 'goods',
    fig: "竞争性与排他性，或没有",
  },
  {
    kicker: '6.3', title: "搭便车问题", sub: "为什么市场对公共物品提供不足",
    body: `
      <p class="lede"><b>搭便车者</b>不付费而享用一种物品。当一种物品是非排他性的，每个人都有这种激励，所以私人通常缺乏生产公共物品的激励。</p>
      <p>一条假想的有三户人家的街道，可以花 ${usd(F.cost)} 安一盏路灯。它的价值是 ${F.vals.map((v, i) => `${usd(v)} to ${F.who[i]}`).join(', ')}。</p>
      <ul>
        <li>路灯是非竞争性的：三户都享受全部。所以它对这条街的价值是<i>总和</i>：${F.vals.map(v => usd(v)).join(' + ')} = ${usd(M.FREE_SUM)}，高于它的成本。应该建。</li>
        <li>没有人会独自建它：任何人得到的最多是 ${usd(Math.max(...F.vals))}，低于 ${usd(F.cost)}。</li>
        <li>他们也不容易分摊成本：路灯是非排他性的，所以每个人都希望别人付钱，自己免费享用。每个人都会低报它对自己的价值。</li>
      </ul>
      <p>所以市场对公共物品提供得太少，或者根本不提供：这是市场失灵。这就使<b>政府</b>成为通常的生产者，用每个人都必须缴纳的税来付费，从而终结搭便车。国防、防洪设施和基础研究就是这样提供的。</p>`,
    cam: { target: [ST.free + 0.2, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'together', look: {}, scene: 'free',
    fig: "合起来值得，单独谁都不值得",
  },
  {
    kicker: '6.3', title: "公共资源", sub: "公地悲剧",
    body: `
      <p class="lede"><b>公共资源</b>具有竞争性但非排他性。每个使用者想取多少就取多少，而不顾这样给别人留下的变少，所以私人会过度使用它：这就是<b>公地悲剧</b>。</p>
      <p>在一个假想的湖上，当有 <i>n</i> 条船捕鱼时，每条船每周捕获 ${C.a} − <i>n</i> 吨：船越多，每条船捕得越少。开一周船的成本相当于 ${C.cost} 吨。</p>
      <ul>
        <li>新来的船拿<i>自己的</i>渔获与成本相比。只要每条船的渔获高于 ${C.cost} 吨，它就加入，所以船会一直增加到 ${M.N_OPEN} 条，每条捕获 ${M.avgCatch(M.N_OPEN)} 吨，恰好等于成本。湖泊产出的东西没有超过船的成本。</li>
        <li>但每条新船也会降低其他每条船的渔获：这是外部成本。再多一条船给湖泊总量增加的数额（蓝色）是它自己的渔获减去它从其他船拿走的部分。这在 ${M.N_EFF} 条船时等于成本，那是最佳的数量：${M.N_EFF} 条船捕获 ${M.total(M.N_EFF)} 吨，成本为 ${C.cost * M.N_EFF}，每周净得 ${M.rent(M.N_EFF)} 吨。</li>
      </ul>
      <p>开放获取带来两倍的船、更小的净收益（没有），以及被捕捞殆尽的鱼群。同样的逻辑也导致公共牧场过度放牧、地下水过度抽取，以及空气中充满碳。</p>
      <p>补救办法是让这种资源表现得好像有人拥有它：捕鱼许可证或渔获配额，按船收费，或产权（可交易的渔获份额）。</p>`,
    cam: { target: [ST.commons + 1, 0, 0], az: -3, el: 3, dist: 35 }, lit: 'boats', look: {}, scene: 'commons',
    fig: "船不断涌入，直到什么都不剩",
  },
  {
    kicker: '6.4', title: "从量税与补贴", sub: "谁支付，谁受损，损失了什么",
    body: `
      <p class="lede">从量税在买者支付的价格与卖者所得的价格之间打入一个楔子。在没有外部性的竞争性市场上，它缩减数量并造成无谓损失。</p>
      <p>一个假想的竞争性市场，在对卖者每单位征税 ${usd(PT.t, 2)} 之前和之后（供给按税额上移）：</p>
      ${ptTable}
      <p>消费者剩余减少 ${usd(PTS.cs - PTE.cs, 1)}k，生产者剩余减少 ${usd(PTS.ps - PTE.ps, 1)}k：共 ${usd(PTS.cs - PTE.cs + PTS.ps - PTE.ps, 1)}k。政府得到其中的 ${usd(PTE.rev, 1)}k。其余的 ${usd(PTE.dwl, 1)}k 谁也没有得到：这就是无谓损失，即 ${PTE.Q} 到 ${P0.Q} 千单位之间被税阻止的交易。</p>
      <p>谁承担税负取决于<b>价格弹性</b>，而不取决于谁把钱交上去。这里买者多付 ${usd(PTE.Pb - P0.P, 2)}，卖者少得 ${usd(P0.P - PTE.Ps, 2)}：买者承担 ${pc(M.PT_BUY)}，因为需求是更缺乏弹性（更陡）的一方。把斜率对调，买者就会承担 ${pc(PT.ss / (PT.ss - PT.ds))}。更缺乏弹性的一方承担更多的税；而需求或供给的弹性越大，数量下降得越多，无谓损失也越大。</p>
      <p>从量<b>补贴</b>的作用相反：供给按补贴额下移，数量上升到有效率的数量之上，买者付得更少，卖者收得更多，政府的成本超过买者和卖者所得的部分，形成无谓损失。</p>`,
    cam: { target: [ST.pertax, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ptdwl', look: {}, scene: 'pertax',
    fig: "税的楔子",
  },
  {
    kicker: '6.4', title: "对垄断者征税", sub: "总额税或从量税",
    body: `
      <p class="lede"><b>一次性总额税</b>（无论卖多少都是固定金额）只改变固定成本。它不影响边际成本，所以厂商的价格和数量不变。<b>从量税</b>提高边际成本，所以厂商生产更少、定价更高。</p>
      <p>一家持有专利的假想制药厂是垄断者。它在 MR = MC 处决定产量，并按其上方需求曲线上的价格定价：</p>
      ${monoTable}
      <ul>
        <li>每剂 ${usd(MO.t)} 的<b>从量税</b>：MC 和 ATC 都上升 ${usd(MO.t)}。MR = MC 出现在更小的数量，${MU.Q} 千，价格升到 ${usd(MU.P)}。消费者承担 ${usd(MO.t)} 税额中的 ${usd(MU.P - M0.P)}；垄断造成的无谓损失增大。</li>
        <li>${usd(MO.T)}k 的<b>一次性总额税</b>：只有 ATC 上升。MC 不变，所以 MR = MC 仍在同样的 ${ML.Q} 千剂和 ${usd(ML.P)}。利润恰好减少税额，从 ${usd(M0.profit)}k 降到 ${usd(ML.profit)}k；其他一切不变。一次性总额补贴或许可费也是如此。</li>
      </ul>
      <p>所以一次性总额税拿走垄断者的一部分利润，而不会使它的低效率变得更糟；从量税则使之更糟。对每种市场结构规则都一样：只有边际成本或边际效益的变化才会改变数量。</p>`,
    cam: { target: [ST.mono, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'monotax', look: {}, scene: 'mono',
    fig: "MC 移动，还是只有 ATC 移动",
  },
  {
    kicker: '6.4', title: "管制垄断", sub: "价格上限、对自然垄断的补贴与反垄断",
    body: `
      <p class="lede">对垄断者的价格上限可以<i>增加</i>它的产出。在垄断价格以下，价格上限成为厂商的边际收益，所以它按该价格卖出买者想要的每一单位。</p>
      <p>一家假想的自来水公司是<b>自然垄断</b>：不论服务多少户，它的管道每月成本都是 ${usd(R.F)}k，而每多一户的成本是 ${usd(R.mc)}，所以 ATC 在整个市场上都下降。图中从垄断价格开始降低价格上限：</p>
      ${regTable}
      <ul>
        <li><b>不受管制</b>时，它定价 ${usd(RM.P)}，服务 ${RM.Q} 千户，赚 ${usd(M.regProfit(RM.P))}k。</li>
        <li><b>合理回报价格</b>，P = ATC = ${usd(RF.P)}：它服务 ${RF.Q} 千户，赚正常利润。效率更高，但仍有一些无谓损失。</li>
        <li><b>社会最优价格</b>，P = MC = ${usd(RE.P)}：它服务 ${RE.Q} 千户，即配置有效率的数量，没有无谓损失。但那里的 ATC 是 ${usd(M.rATC(RE.Q))}，所以它每月亏损 ${usd(-M.regProfit(RE.P))}k，正好是它的全部固定成本。要在有效率的数量上维持营业，自然垄断者需要同等规模的<b>一次性总额补贴</b>。</li>
      </ul>
      <p>价格管制在不同市场结构下作用不同。在完全竞争中，起约束作用的价格上限会减少数量并造成短缺；对垄断者，介于 MC 与垄断价格之间的价格上限会增加数量。低于 MC 与需求相交点的价格上限，在两种情形中都会造成短缺。同样，在买方垄断的劳动市场上规定的最低工资可以增加就业（第 5 单元），而在竞争性市场上则会减少就业。</p>
      <p><b>反垄断政策</b>试图让市场更具竞争性：阻止会产生市场势力的并购，拆分垄断企业，禁止串通厂商操纵价格（在美国，有 1890 年的《谢尔曼法》和 1914 年的《克莱顿法》）。</p>`,
    cam: { target: [ST.reg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ceiling', look: {}, scene: 'reg',
    fig: "价格上限降到 P = MC",
  },
  {
    kicker: '6.5', title: "衡量不平等", sub: "洛伦兹曲线与基尼系数",
    body: `
      <p class="lede"><b>洛伦兹曲线</b>显示全部收入中有多大份额归最穷的 20%、40%、60% …… 的家庭。它在平等线之下凹陷得越深，分配越不平等。</p>
      <p>如果每个家庭的收入都相同，最穷的 40% 就会得到 40% 的收入：这就是 45° 的<b>平等线</b>。现实中的洛伦兹曲线向下弯曲在它之下。一个假想国家的曲线，按家庭五等分：</p>
      ${lorTable}
      <p><b>基尼系数</b>用一个数字概括这条曲线：平等线与洛伦兹曲线之间的面积（<i>A</i>）占平等线下方整个三角形（<i>A</i> + <i>B</i>）的比例。它的取值从 0（完全平等）到 1（一个家庭拿走一切）。这里它从市场收入的 ${g(M.gini(M.LOR.k0))} 降到税收和转移支付后的 ${g(M.gini(M.LOR.k1))}。基尼系数越高，不平等越严重。</p>
      <p>洛伦兹曲线和基尼系数用来比较不同国家、不同政策（像这里一样，税前与税后）以及不同时期的分配。一个国家内部，收入水平和贫困率也因年龄、性别和种族的不同群体而差别很大。AP 考试要求你读懂并比较这些衡量指标，而不是画洛伦兹曲线或计算基尼系数。</p>
      <p>收入是流量（一年的收入）；<b>财富</b>是存量（一个家庭拥有的东西减去所欠的）。财富的分配通常比收入的分配不平等得多。</p>`,
    cam: { target: [ST.lorenz, 0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'lorenz', look: {}, scene: 'lorenz',
    fig: "凹陷在平等线之下",
  },
  {
    kicker: '6.5', title: "不平等的来源", sub: "边际产量，以及塑造它的因素",
    body: `
      <p class="lede">在要素市场上，每种生产要素得到其边际产量的价值作为报酬。不同的人带来的要素数量和种类不同，所以市场产生不同的收入。</p>
      <p>同一家厂商里的三位假想工人，他们产出的产品每单位售价 ${usd(W.P)}。每人再多干一小时生产 ${W.mp.join(', ')} 单位，所以厂商会付给每人这一小时的价值：${W.mp.map((m, i) => `${m} × ${usd(W.P)} = ${usd(M.WAGES[i])}`).join('; ')}。他们的收入相差 ${M.WAGES.at(-1) / M.WAGES[0]} 倍，因为他们的边际产量不同。</p>
      <p>收入和财富不平等的来源包括：</p>
      <ul>
        <li><b>人力资本</b>：教育、培训和技能提高边际产量。</li>
        <li><b>社会资本</b>：带来工作和机会的人脉与关系。</li>
        <li><b>继承</b>：传下来的财富不必工作就能带来收入（租金、利息、利润）。</li>
        <li><b>歧视</b>：使某些群体拿到的报酬低于其边际产量，或使他们无法从事某些工作。</li>
        <li><b>获得金融市场的机会</b>：能借到钱的人可以投资于教育或事业。</li>
        <li><b>流动性</b>：人们能否迁到他们的工作最值钱的地方。</li>
        <li>厂商、工会和家庭内部的<b>议价能力</b>。</li>
        <li><b>税收结构</b>：累进税和累退税（见下一页）。</li>
      </ul>`,
    cam: { target: [ST.wages, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'wage', look: {}, scene: 'wages',
    fig: "按边际产量的价值支付",
  },
  {
    kicker: '6.5', title: "税收与转移支付", sub: "累进、比例与累退",
    body: `
      <p class="lede">一种税要通过它的<b>平均税率</b>来评判，即所缴税款占收入的比例，在各种收入水平上看。<b>累进</b>：税率随收入上升。<b>比例</b>（统一税）：保持不变。<b>累退</b>：下降。</p>
      <p>三种假想的税，在四种收入（千美元/年）下，所缴税额和平均税率：</p>
      ${taxTable}
      <p>在累退税下，${usd(T.inc[3])}k 的家庭缴的美元仍然更多（${usd(T.kinds[2].paid[3], 1)}k 对 ${usd(T.kinds[2].paid[0], 1)}k），但占收入的<i>比例</i>更小：${pc(T.kinds[2].rates[3])} 对 ${pc(T.kinds[2].rates[0])}。要看税率，而不是金额。</p>
      <ul>
        <li>美国联邦所得税是累进的：更高的收入档按更高的边际税率征税。</li>
        <li>销售税通常是累退的：较穷的家庭把更大比例的收入花掉，所以缴的销售税占收入的比例更大。</li>
        <li>带有收入上限的工薪税，比如美国的社会保障税，在上限以上是累退的。</li>
      </ul>
      <p><b>转移支付</b>是政府不要求任何商品或服务作为回报的支付：失业救济、食品援助、社会保障。累进税和转移支付使洛伦兹曲线向平等线靠拢，并降低基尼系数，就像前一页那样。累退税则扩大不平等。</p>`,
    cam: { target: [ST.taxes, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'rates', look: {}, scene: 'taxes',
    fig: "税率上升、不变或下降",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ne = s => { const e = M.negE(M.clk(s, 'neg')); return { e, o: N.eq(0, e) }; };
const po = s => { const e = M.posE(M.clk(s, 'pos')); return { e, o: P.eq(e, 0) }; };
const eq = s => M.effQ(M.clk(s, 'eff'));
const pg = s => M.pigAt(M.pigT(M.clk(s, 'pigou')));
const sb = s => M.subAt(M.subS(M.clk(s, 'subsidy')));
const pt = s => M.ptAt(M.ptT(M.clk(s, 'pertax')));
const mo = s => { const x = M.monoTax(M.clk(s, 'mono')); return { x, e: M.monoAt(x.t, x.T) }; };
const rp = s => M.regP(M.clk(s, 'reg'));
const goodPlate = G => ({ text: `${G.name}：${G.rival ? 'rival' : 'non-rival'}且${G.excl ? 'excludable' : 'non-excludable'}。${G.key === 'public' ? "由于搭便车者，市场对它们提供不足；通常由政府提供。" : G.key === 'common' ? "对所有人开放，但用了就少，所以被过度使用。" : G.key === 'club' ? "卖给会员；多一个使用者不增加成本，直到拥挤为止。" : "市场能有效率地提供它们。"}`, facts: () => [['examples', G.eg]] });
export const PLATES = {
  market: { text: "化学品市场：需求是买者的边际效益，私人的和社会的；供给是厂商的边际私人成本。", facts: () => [['demand', `P = ${N.d0} − Q`], ["供给（MPC）", `P = ${N.s0} + Q`]] },
  meq: { text: "需求与供给相交处：当买者和卖者只权衡自己的成本和效益时，市场生产的数量。", facts: () => [["Qm", `${NM.Q} 千桶`], ['price', usd(NM.P)]] },
  msc: { text: "边际社会成本：厂商每桶的成本，加上烟雾对小镇的外部成本。蓝色箭头是每桶的外部成本。", facts: s => [['MEC', usd(ne(s).e)], ['MSC', "MPC + MEC"]] },
  opt: { text: "社会最优，即边际社会效益等于边际社会成本处。", facts: s => [['Q*', `${ne(s).o.Q.toFixed(1)} 千桶`], ['price', usd(ne(s).o.P, 1)]] },
  dwl: { text: "无谓损失：从 Q* 到 Qm 的那些桶，每一桶对社会的成本都高于它的价值。生产过多。", facts: s => { const { e, o } = ne(s); return [["多生产的单位", (NM.Q - o.Q).toFixed(1)], ['area', `每周 ${usd((NM.Q - o.Q) * e / 2)}k`], ["按完整的 MEC", `½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k`]]; } },
  effmkt: { text: "没有外部性的市场：需求是边际社会效益，供给是边际社会成本，所以均衡就是效率数量。", facts: () => [['Q*', `${NM.Q}`], ['P*', usd(NM.P)], ["总剩余最大", `${usd(M.TS)}k`]] },
  surplus: { text: "所生产单位上的总剩余：它们对买者的价值减去它们对卖者的成本。", facts: s => [['quantity', eq(s).toFixed(1)], ["总剩余", `${usd(M.surplusAt(eq(s)))}k`]] },
  effdwl: { text: "无谓损失：在效率数量以外的数量上损失的剩余，生产太少或太多都会如此。", facts: s => [['quantity', eq(s).toFixed(1)], ["无谓损失", `${usd(M.effDWL(eq(s)))}k`]] },
  qline: { text: "所生产的数量，以及最后一单位的边际效益和边际成本：MSB 在需求上，MSC 在供给上。", facts: s => { const q = eq(s); return [['MSB', usd(N.D(q), 1)], ['MSC', usd(N.S(q), 1)], ['', N.D(q) > N.S(q) + 0.5 ? "MSB > MSC：多生产" : N.S(q) > N.D(q) + 0.5 ? "MSC > MSB：少生产" : "MSB = MSC"]]; } },
  posmkt: { text: "流感疫苗市场：需求是买者的边际私人效益；供给是边际成本，私人的和社会的。", facts: () => [["需求（MPB）", `P = ${P.d0} − Q`], ['supply', `P = ${P.s0} + Q`], ['market', `${PM.Q} 千，${usd(PM.P)}`]] },
  msb: { text: "边际社会效益：买者自己的效益，加上这一针给别人的保护。蓝色箭头是每针的外部效益。", facts: s => [['MEB', usd(po(s).e)], ['MSB', "MPB + MEB"]] },
  posopt: { text: "社会最优，即边际社会效益等于边际社会成本处。", facts: s => [['Q*', `${po(s).o.Q.toFixed(1)} 千针`]] },
  posdwl: { text: "无谓损失：从 Qm 到 Q* 的那些针对社会的价值超过其成本，却没人买。生产不足。", facts: s => { const { e, o } = po(s); return [["少生产的单位", (o.Q - PM.Q).toFixed(1)], ['area', `${usd((o.Q - PM.Q) * e / 2)}k`]]; } },
  pigmkt: { text: "化学品市场：需求、征税前的供给（MPC）和边际社会成本。", facts: () => [['MEC', usd(N.mec)], ['Q*', `${NO.Q}`]] },
  taxS: { text: "对卖者征从量税后的供给：他们的边际成本加上税。当税等于外部成本时，它落在 MSC 上。", facts: s => [['tax', usd(pg(s).t)], ["完全的庇古税", usd(N.mec)]] },
  pigeq: { text: "征税后的均衡。买者支付 Pb；卖者所得 Ps = Pb − 税。", facts: s => { const a = pg(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 1)], ["Ps", usd(a.Ps, 1)]]; } },
  pigrev: { text: "税收收入：每桶的税乘以售出的桶数。", facts: s => [['revenue', `${usd(pg(s).rev)}k`]] },
  pigdwl: { text: "剩下的无谓损失：仍然生产的、超出 Q* 的那些桶。当税等于外部成本时，它消失。", facts: s => [["无谓损失", `${usd(pg(s).dwl, 1)}k`]] },
  submkt: { text: "流感疫苗市场：补贴前的需求（MPB）、边际社会效益和供给。", facts: () => [['MEB', usd(P.meb)], ['Q*', `${PO.Q}`]] },
  subD: { text: "对买者给予从量补贴后的需求：他们自己的效益加上补贴。当补贴等于外部效益时，它落在 MSB 上。", facts: s => [['subsidy', usd(sb(s).s)], ["完全的庇古补贴", usd(P.meb)]] },
  subeq: { text: "补贴后的均衡。卖者收到 Ps；买者支付 Pb = Ps − 补贴。", facts: s => { const a = sb(s); return [['Q', a.Q.toFixed(1)], ["Ps", usd(a.Ps, 1)], ["Pb", usd(a.Pb, 1)]]; } },
  subcost: { text: "补贴给政府带来的成本：每针的补贴乘以购买的针数。", facts: s => [['cost', `${usd(sb(s).cost)}k`]] },
  subdwl: { text: "剩下的无谓损失：所购数量与 Q* 之间的那些针。", facts: s => [["无谓损失", `${usd(sb(s).dwl, 1)}k`]] },
  ...Object.fromEntries(M.GOODS.map(G => [G.key, goodPlate(G)])),
  values: { text: "路灯对每位邻居单独来说的价值。每一个都低于它的成本。", facts: () => F.vals.map((v, i) => [F.who[i], usd(v)]) },
  together: { text: "路灯是非竞争性的，所以它对这条街的价值是三份效益之和。", facts: () => [['sum', `${usd(M.FREE_SUM)}`], ['cost', usd(F.cost)]] },
  cost: { text: "路灯的成本。高于任何一份效益，低于它们之和：值得建，但没人会独自买。", facts: () => [['cost', usd(F.cost)]] },
  catch: { text: "每条船的渔获：每条船自己每周的渔获，随着更多船共用这个湖而下降。", facts: () => [["有 n 条船时", `${C.a} − n 吨`]] },
  marg: { text: "再多一条船给湖泊总渔获增加的数额：它自己的渔获，减去它从所有其他船拿走的部分。", facts: () => [["有 n 条船时", `${C.a} − 2n 吨`], ["等于成本，在", `${M.N_EFF} boats`]] },
  boatcost: { text: "开一周船的成本，以鱼的吨数计。", facts: () => [['cost', `${C.cost} tonnes`]] },
  boats: { text: "在湖上捕鱼的船。只要自己的渔获高于成本，每条船就加入，所以船会一直增加到每条船的渔获等于成本为止。", facts: s => { const n = M.comN(M.clk(s, 'commons')); return [['boats', `${Math.round(n)}`], ["每条船的渔获", `${M.avgCatch(n).toFixed(1)} t`], ["净收益", `${M.rent(n).toFixed(1)} t`], ["开放获取 / 最佳", `${M.N_OPEN} / ${M.N_EFF}`]]; } },
  ptmkt: { text: "没有外部性的竞争性市场，征税之前。", facts: () => [['Q', `${P0.Q} thousand`], ['P', usd(P0.P, 2)]] },
  ptS: { text: "对卖者征从量税后的供给：在每个数量上都按税额上移。", facts: s => [['tax', usd(pt(s).t, 2)]] },
  pteq: { text: "征税后的市场：买者支付 Pb，卖者所得 Ps，数量下降。", facts: s => { const a = pt(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 2)], ["Ps", usd(a.Ps, 2)]]; } },
  ptrev: { text: "税收收入：税乘以售出的数量，取自消费者剩余和生产者剩余。", facts: s => [['revenue', `${usd(pt(s).rev, 1)}k`]] },
  ptdwl: { text: "无谓损失：对买者的价值高于对卖者成本、却被税阻止的交易。", facts: s => [["无谓损失", `${usd(pt(s).dwl, 1)}k`], ["买者承担", pc(M.PT_BUY)]] },
  monomkt: { text: "垄断者的需求和边际收益。MR 的下降速度是需求的两倍。", facts: () => [['demand', `P = ${MO.a} − Q`], ['MR', `${MO.a} − 2Q`]] },
  monocost: { text: "征税之前的边际成本和平均总成本。", facts: () => [['MC', `${MO.c} + Q`], ["固定成本", `${usd(MO.F)}k`]] },
  monotax: { text: "征税后的成本。从量税抬高 MC 和 ATC；一次性总额税只抬高 ATC，所以 MR = MC 仍在原处。", facts: s => { const { x } = mo(s); return [['now', x.half ? `总额税 ${usd(x.T)}k` : `per-unit ${usd(x.t)}`]]; } },
  monoprofit: { text: "垄断者的利润：(P − ATC) × Q。", facts: s => [['profit', `${usd(mo(s).e.profit)}k`]] },
  monopt: { text: "MR = MC 处的数量，以及沿需求曲线向上读出的价格。", facts: s => { const { e } = mo(s); return [['Q', e.Q.toFixed(1)], ['P', usd(e.P, 1)], ['ATC', usd(e.atc, 1)]]; } },
  regmkt: { text: "自来水公司：一个自然垄断者。固定成本如此之大，以致 ATC 在整个市场上都下降。", facts: () => [["固定成本", `${usd(R.F)}k`], ['MC', usd(R.mc)]] },
  regpts: { text: "三个价格：不受管制（MR = MC）、合理回报（P = ATC）和社会最优（P = MC）。", facts: () => [['unregulated', `${usd(RM.P)}, ${RM.Q}`], ["合理回报", `${usd(RF.P)}, ${RF.Q}`], ["P = MC", `${usd(RE.P)}, ${RE.Q}`]] },
  ceiling: { text: "价格上限。在垄断价格以下，它在到需求曲线为止的范围内就是厂商的边际收益，所以厂商服务每一户愿意按这个价格购买的家庭。", facts: s => [['ceiling', usd(rp(s), 1)], ['homes', `${M.rQ(rp(s)).toFixed(1)} thousand`]] },
  regprofit: { text: "利润（在 ATC 之上）或亏损（在其之下）：(P − ATC) × Q。在 P = MC 时，亏损就是全部固定成本。", facts: s => [['profit', `${usd(M.regProfit(rp(s)))}k`]] },
  regdwl: { text: "无谓损失：对水的评价高于其边际成本、却没有得到服务的家庭。", facts: s => [["无谓损失", `${usd(M.regDWL(rp(s)))}k`]] },
  equality: { text: "平等线：每一份家庭得到同样份额的收入。", facts: () => [["基尼系数", '0']] },
  lorenz0: { text: "市场收入的洛伦兹曲线，税收和转移支付之前。", facts: () => [["基尼系数", g(M.gini(M.LOR.k0)).toString()]] },
  lorenz: { text: "现在的洛伦兹曲线：最穷的那部分家庭所得的收入份额。税收和转移支付使它向平等线移动。", facts: s => [["基尼系数", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniA: { text: "面积 A，在平等线和洛伦兹曲线之间。基尼系数是 A ÷ (A + B)。", facts: s => [["基尼系数", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniB: { text: "面积 B，在洛伦兹曲线之下。A + B 是平等线下方的整个三角形。", facts: () => [["A + B", "正方形的一半"]] },
  output: { text: "每位工人再多干一小时生产的量：她的边际产量。", facts: () => W.mp.map((m, i) => [W.who[i], `${m} units`]) },
  wage: { text: "每份工资：边际产量的价值，即产品价格乘以边际产量。", facts: () => W.mp.map((m, i) => [W.who[i], `每小时 ${usd(M.WAGES[i])}`]) },
  rates: { text: "每种收入下的平均税率：所缴税款 ÷ 收入。上升：累进；持平：比例；下降：累退。", facts: s => { const x = M.taxAt(M.clk(s, 'taxes')); return [['now', T.kinds[x.k].name], ...T.inc.map((y, i) => [`${usd(y)}k`, `${(100 * x.rates[i]).toFixed(0)}%`])]; } },
};
