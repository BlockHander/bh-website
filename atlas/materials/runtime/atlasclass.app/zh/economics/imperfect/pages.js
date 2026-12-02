// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => `${+x.toFixed(2)}`;                   // a number as short as it can be: 0.5, 2, 7.17
const usd = v => `$${v.toFixed(2)}`;
const k = v => `$${g(v)} 千`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const T = M.TABLE.slice(3, 10);
const mrTable = tbl(["<i>Q</i>（千）", ...T.map(r => r.Q)], [["<i>P</i>（$）", ...T.map(r => r.P)], ["TR（千美元）", ...T.map(r => r.TR)], ['MR', ...T.map(r => r.MR)]]);
const S5 = M.step(5);
const structTable = tbl(['', 'firms', 'product', 'entry', "长期利润"], [
  ["完全竞争", 'many', 'identical', 'free', 'zero'], ["垄断竞争", 'many', 'differentiated', 'easy', 'zero'],
  ['oligopoly', "少数", "相同或有差异", "高壁垒", "可以持续"], ['monopoly', 'one', "没有相近的替代品", 'blocked', "可以持续"]]);
const welTable = tbl(["千美元", 'competitive', 'monopoly'], [
  ["<i>Q</i>，<i>P</i>", `${M.QC}, ${usd(M.PC)}`, `${M.QM}, ${usd(M.PM)}`], ["消费者剩余", g(M.CS_C), g(M.CS_M)], ["生产者剩余", g(M.PS_C), g(M.PS_M)],
  ["无谓损失", 0, g(M.DWL)], ["总剩余", g(M.TS), g(M.CS_M + M.PS_M)]]);
const [NU, NF, NO] = M.NSTOPS;
const natTable = tbl(['', "<i>Q</i>", "<i>P</i>", 'ATC', "利润（千美元）"], M.NSTOPS.map(s => [s.name, g(s.Q), usd(s.P), usd(s.ATC), g(s.profit).replace('-', '−')]));
const pdTable = tbl(["千美元", "单一价格", "完全价格歧视"], [
  ["<i>Q</i>", M.QM, M.QC], ["消费者剩余", g(M.CS_M), 0], ["无谓损失", g(M.DWL), 0], ['profit', g(M.PROFIT), g(M.PROFIT_PD)]]);
const SR = M.SR, LR = M.LR, L = M.SRL;
const P = M.PAY, OS = M.OSTOPS;
const pay = (a, b) => `${P[a][b][0]}, ${P[a][b][1]}`;
const gameTable = tbl(['', "B 串通", "B 作弊"], [["<b>A 串通</b>", pay(0, 0), pay(0, 1)], ["<b>A 作弊</b>", pay(1, 0), pay(1, 1)]]);
const [N0, N1] = M.NEED;

export const PAGES = [
  {
    kicker: "第 4 章", title: "不完全竞争", sub: "垄断、寡头与博弈",
    body: `
      <p class="lede">大多数厂商不是价格接受者。能自己定价的厂商，卖得更少，收费更高，并在买者愿意支付的价格与最后一单位的成本之间留下一个缺口。</p>
      <p>图中是一种有专利的假想药品。竞争性市场会在价格等于边际成本处出售：${M.QC} 千剂，价格 ${usd(M.PC)}。被允许出售它的唯一厂商选择 ${M.QM} 千剂，价格 ${usd(M.PM)}。买者失去剩余，厂商得到其中一部分，而红色三角形，每月价值 ${k(M.DWL)}，谁也没得到：买者评价高于成本、却从未生产出来的药剂。</p>
      <p>这个三角形就是本章的主题。这里的每种市场结构，<b>垄断</b>、<b>垄断竞争</b>和<b>寡头</b>，都像竞争性厂商那样，在边际收益等于边际成本处使利润最大。但因为每一种都面对向下倾斜的需求曲线，它的价格最终高于边际成本，市场是<b>无效率</b>的。</p>
      <p>这是 AP 微观经济学的第 4 单元，占选择题部分的 15–22%，也是主观题部分的常客：预计会让你画一个垄断者或垄断竞争厂商，涂出利润和无谓损失，并读一张收益矩阵。</p>`,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -14, el: 8, dist: 31 }, lit: 'dwl', look: {}, scene: 'welfare',
    fig: "垄断所破坏的剩余",
  },
  {
    kicker: '4.1', title: "不完全竞争的市场", sub: "卖者少，以及进入壁垒",
    body: `
      <p class="lede">当厂商对价格有一定控制力时，市场是<b>不完全竞争</b>的。在产品市场上有三种这样的结构：<b>垄断</b>、<b>寡头</b>和<b>垄断竞争</b>。在要素市场上有<b>买方垄断</b>，即劳动的唯一买者（第 5 章）。</p>
      ${structTable}
      <p>维持市场势力的是<b>进入壁垒</b>，即使利润很高，它也把新厂商挡在门外：</p>
      <ul>
        <li><b>高额的固定成本或启动成本</b>：钢铁厂、电网或一架新客机，在第一笔销售之前就要花数十亿。</li>
        <li><b>法律壁垒</b>：专利、版权、许可证和政府特许经营权。美国专利自申请起有效 20 年。</li>
        <li><b>对关键资源的独占</b>：拥有某种矿物唯一矿山的厂商。</li>
      </ul>
      <p>图中，一家新厂商（红色）依次尝试每个市场。它能走进前两个；壁垒把它挡在后两个之外。在它能进入的地方，进入会在长期把利润竞争掉；在它被挡在外面的地方，利润可以持续。</p>
      <p>有两个结果贯穿本章其余部分。这些厂商都必须<b>降价才能多卖</b>（4.1，下一页）。而且它们最终收取的是<b>高于边际成本的价格</b>：评价高于生产成本的买者买不到，所以市场的配置是无效率的。</p>`,
    cam: { target: [ST.spectrum, -0.3, 0], az: -4, el: 6, dist: 43 }, lit: 'barriers', look: {}, scene: 'spectrum',
    fig: "四种市场结构",
  },
  {
    kicker: '4.1', title: "边际收益", sub: "为什么它在需求之下",
    body: `
      <p class="lede">面对向下倾斜需求曲线的厂商，必须降价才能多卖一个单位，并且（对所有人收取同一价格时）它对每一个单位都降价。所以多一个单位带来的额外收入，即<b>边际收益</b>，低于它的价格。</p>
      <p>这种药的需求是 <i>P</i> = ${M.D.a} − <i>Q</i>（千剂，美元/剂）：</p>
      ${mrTable}
      <p>从 5 千剂到 6 千剂，价格从 ${usd(M.pd(5))} 降到 ${usd(M.pd(6))}。厂商从新增的一千剂得到 ${k(S5.gain)}，但原来卖的 5 千剂每剂损失 $1，共 ${k(S5.loss)}：MR = ${S5.gain} − ${S5.loss} = ${S5.mr} 千美元，对应这一千剂，即每剂 ${usd(S5.mr)}，而价格是 ${usd(M.pd(6))}。图中一次添加一个单位：蓝色是新增单位的收入，红色是对其余所有单位降价造成的损失。</p>
      <p>对直线形需求曲线 <i>P</i> = <i>a</i> − <i>bQ</i>，MR 曲线从同一价格出发，下降得<b>陡一倍</b>：MR = <i>a</i> − 2<i>bQ</i>，这里是 ${M.D.a} − 2<i>Q</i>。它与数量轴相交于需求截距的一半处。（表中每个 MR 位于两个数量之间：第 6 个单位的 MR ${S5.mr} 是这条线在 5.5 处的值。）</p>
      <p>完全竞争厂商是例外：它按市场价格想卖多少就能卖多少，所以它的需求曲线是水平的，MR = <i>P</i>。</p>`,
    cam: { target: [ST.mr + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'loss', look: {}, scene: 'mr',
    fig: "对每个单位都降价",
  },
  {
    kicker: '4.2', title: "垄断", sub: "MR = MC 处的产量，价格取自需求",
    body: `
      <p class="lede"><b>垄断者</b>是没有相近替代品的某种商品的唯一卖者，受进入壁垒保护。它就是整个市场，所以它面对整条市场需求曲线。</p>
      <p>和每家厂商一样，它在 <b>MR = MC</b> 的数量上使利润最大。低于这个数量，多一个单位增加的收入大于增加的成本（MR &gt; MC）：生产它。高于这个数量，最后一个单位的成本超过它带来的收入（MR &lt; MC）：不要生产。图中尝试两侧的数量，并在红色缺口闭合处稳定下来。</p>
      <p>对这种药，MC = ${M.COST.c} + <i>Q</i>。令 ${M.D.a} − 2<i>Q</i> = ${M.COST.c} + <i>Q</i>，得 <i>Q</i> = ${M.QM} 千剂。然后是学生容易漏掉的一步：<b>价格取自需求曲线</b>，从该数量垂直向上，而不是取自 MR = MC 那一点。买者会为 ${M.QM} 千剂支付 <i>P</i> = ${M.D.a} − ${M.QM} = ${usd(M.PM)}。</p>
      <p>所以对垄断者，<b><i>P</i> &gt; MR = MC</b>：这里是 ${usd(M.PM)} 对 ${usd(M.MCM)}。垄断者没有供给曲线：它不是接受价格再选数量，而是在需求上挑出它最喜欢的那一点。</p>
      <p>在考试的图上：标出 D、MR、MC 和 ATC；在 MR 与 MC 相交处标出 <i>Q</i><sub>m</sub>；向上到 D，再横向到价格轴，得到 <i>P</i><sub>m</sub>。</p>`,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'tryq', look: {}, scene: 'mono',
    fig: "MR = MC，再向上到需求",
  },
  {
    kicker: '4.2', title: "垄断利润", sub: "矩形 (P − ATC) × Q",
    body: `
      <p class="lede">利润是价格减平均总成本，再乘以数量：在图上，是从 ATC 到 <i>P</i> 的一个<b>矩形</b>，宽度为 <i>Q</i>。</p>
      <p>在 ${M.QM} 千剂时，ATC = ${M.COST.F}/${M.QM} + ${M.COST.c} + ${M.QM}/2 = 每剂 ${usd(M.ATCM)}。利润是 (${usd(M.PM)} − ${usd(M.ATCM)}) × ${M.QM} 千 = 每月 ${k(M.PROFIT)}。或者用笨办法：总收益 ${usd(M.PM)} × ${M.QM} = ${k(M.TRM)}，总成本 ${usd(M.ATCM)} × ${M.QM} = ${k(M.TCM)}。</p>
      <p>因为壁垒把对手挡在外面，这种<b>经济利润可以在长期持续</b>，不像完全竞争或垄断竞争。</p>
      <p>垄断者并不保证有利润。如果需求弱到在每个数量上 ATC 都位于需求之上，它能做到的最好结果也是亏钱；亏损是同样的矩形，只是 ATC 在 <i>P</i> 之上。在短期，只要价格能覆盖平均可变成本，它就像竞争性厂商一样继续生产，否则就停产。</p>
      <p>当心两个陷阱。每单位的利润是 <i>P</i> − ATC，要在所选的数量上读，而不是在 ATC 曲线的最低点读。而且垄断者并不收取它能收取的最高价格：它可以在 ${usd(M.pd(1))} 卖出 1 千剂，但它的利润在 ${usd(M.PM)} 时最高。</p>`,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'profit', look: { prof: 1 }, scene: 'mono',
    fig: "利润：(P − ATC) × Q",
  },
  {
    kicker: '4.2', title: "垄断与效率", sub: "消费者剩余、生产者剩余与无谓损失",
    body: `
      <p class="lede">与成本相同的竞争性市场相比，垄断者生产得更少，收费更高，并造成<b>无谓损失</b>。</p>
      <p>如果这种药由许多竞争性厂商生产，MC 曲线就是市场供给，市场会稳定在 <i>P</i> = MC 处：${M.QC} 千剂，价格 ${usd(M.PC)}。图中从这里移向垄断者的 ${M.QM}，价格 ${usd(M.PM)}：</p>
      ${welTable}
      <ul>
        <li><b>消费者剩余</b>（蓝色），即需求之下、价格之上的三角形，从 ${g(M.CS_C)} 缩小到 ½ × ${M.QM} × (${M.D.a} − ${M.PM}) = ${g(M.CS_M)}。</li>
        <li><b>生产者剩余</b>（灰色），在 MC 之上、价格之下，从 ${g(M.PS_C)} 增加到 ${g(M.PS_M)}：其中一部分是更高的价格从买者那里拿来的。</li>
        <li><b>无谓损失</b>（红色）是从 ${M.QM} 到 ${M.QC} 之间需求与 MC 之间的三角形：½ × (${M.QC} − ${M.QM}) × (${M.PM} − ${M.MCM}) = ${g(M.DWL)}。这些药剂对买者的价值高于生产成本，但垄断者不生产它们。</li>
      </ul>
      <p>垄断者是<b>配置无效率</b>的（<i>P</i> &gt; MC），通常也是<b>生产无效率</b>的：它不一定在 ATC 的最低点生产。这就是政府用反垄断法限制垄断的原因（在美国，从 1890 年的《谢尔曼法》开始），也是故意制造垄断以奖励发明的专利会到期的原因。</p>`,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cs', look: {}, scene: 'welfare',
    fig: "剩余，之前与之后",
  },
  {
    kicker: '4.2', title: "弹性区间", sub: "垄断者在需求曲线上的哪里销售",
    body: `
      <p class="lede">追求利润最大化的垄断者总是在需求<b>有弹性</b>的地方生产，因为只有在那里边际收益才为正。</p>
      <p>沿着这种药的需求曲线向下走，观察它下方的总收益。在上半部分，降价使数量增加的百分比更大：需求有弹性，总收益上升，MR &gt; 0。在中点，<i>Q</i> = ${M.QU}，<i>P</i> = ${usd(M.PU)}，需求是单位弹性，MR = 0，总收益达到顶点 ${k(M.TRMAX)}。中点以下，需求缺乏弹性：降价使总收益下降，MR &lt; 0。</p>
      <p>这又是总收益检验：沿着直线形需求曲线向下，弹性不断下降，尽管斜率保持不变。</p>
      <p>边际成本从不为负，所以 MR = MC 只能发生在 MR &gt; 0 之处：弹性区间。这家药品垄断者卖 ${M.QM} 千剂，远低于 ${M.QU}，那里 |<i>E</i><sub>d</sub>| = ${g(M.elast(M.QM))}。在缺乏弹性的区间销售是个错误：在那里涨价会带来更多收入，还能节省成本，因为生产的单位更少。</p>
      <p>想要最多<i>收益</i>、而不是最多利润的厂商，会在 MR = 0 处销售。只有边际成本为零的厂商才会选同一点。</p>`,
    cam: { target: [ST.elastic + 0.2, 0.1, 0], az: -3, el: 3, dist: 33 }, lit: 'edemand', look: {}, scene: 'elastic',
    fig: "沿需求曲线的收益",
  },
  {
    kicker: '4.2', title: "自然垄断", sub: "一家厂商成本最低，以及如何管制它",
    body: `
      <p class="lede">在<b>自然垄断</b>中，单个厂商的长期规模经济在整个市场需求范围内持续：在需求与数量轴相交处，平均总成本仍在下降，所以一家厂商供应市场比两家或更多家都便宜。</p>
      <p>自来水、配电和天然气管道是典型例子：网络是巨大的固定成本，而每多一个客户成本很低。对于这家假想的自来水公司，MC = ${usd(M.NAT.c)}，ATC = ${M.NAT.F}/<i>Q</i> + ${M.NAT.c}。一家厂商生产 ${g(NF.Q)}，ATC 为 ${usd(NF.ATC)}；两家厂商各生产 ${g(NF.Q / 2)}，ATC 会是 ${usd(M.NTWO)}。</p>
      ${natTable}
      <p>图中依次经过三个价格：</p>
      <ul>
        <li><b>不受管制</b>：MR = MC 在 ${g(NU.Q)}，价格在需求曲线上为 ${usd(NU.P)}：每天利润 ${k(NU.profit)}，并有无谓损失。</li>
        <li><b>合理回报价格</b>，<i>P</i> = ATC：${g(NF.Q)} 的价格为 ${usd(NF.P)}。经济利润为零（正常回报），产量更多，价格更低，但仍有 <i>P</i> &gt; MC。</li>
        <li><b>社会最优价格</b>，<i>P</i> = MC：${g(NO.Q)} 的价格为 ${usd(NO.P)}。配置有效率，但那里的 ATC 是 ${usd(NO.ATC)}，高于价格：亏损 ${k(-NO.profit)}。除非政府支付<b>补贴</b>来弥补，否则这家厂商会退出。</li>
      </ul>
      <p>因为在 ATC 下降的地方，MC 都位于 ATC 之下，所以按 MC 定价对自然垄断者总是意味着亏损。监管者通常选择合理回报。</p>`,
    cam: { target: [ST.natural + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'nreg', look: {}, scene: 'natural',
    fig: "三种管制价格",
  },
  {
    kicker: '4.3', title: "价格歧视", sub: "同一种商品的不同价格",
    body: `
      <p class="lede"><b>价格歧视</b>是出于与成本无关的理由，对不同的买者收取同一种商品的不同价格。有市场势力的厂商用它来获取消费者剩余，从而提高利润。</p>
      <p>它只在三个条件下有效：</p>
      <ul>
        <li>厂商有<b>市场势力</b>：向下倾斜的需求曲线。价格接受者不能向任何人收取高于市场价格的价钱。</li>
        <li>它能<b>识别并区分买者</b>，他们的支付意愿不同（弹性不同）：按年龄、按预订时间、按购买量。</li>
        <li>它能<b>防止转售</b>。如果买便宜价的人可以转卖给买贵价的人，所有人都会按低价购买。</li>
      </ul>
      <p>例子：学生票和老人票、随起飞临近而上涨的机票、优惠券，以及数量折扣。无法转售的服务，最容易这样定价。需求弹性更大的买者群体得到较低的价格。</p>
      <p>图中，单一价格的垄断者对所有人收取 ${usd(M.PM)}。红色台阶用对每一组买者各自的价格取而代之，每个价格都是那一组愿意支付的最高价。每个台阶都增加收入，而单一价格会把这些收入作为消费者剩余留给买者；${M.QM} 千剂之外的台阶，则卖给了被单一价格挡在外面的买者。</p>`,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'stairs', look: {}, scene: 'pd',
    fig: "每个买者一个价格",
  },
  {
    kicker: '4.3', title: "完全价格歧视", sub: "每个单位都按买者的最高价格出售",
    body: `
      <p class="lede"><b>完全价格歧视</b>的垄断者向每个买者恰好收取他们愿意支付的最高价。它像竞争性市场一样，在价格等于边际成本处生产，但拿走全部剩余。</p>
      <p>多卖一个单位不再意味着对其他单位降价，所以每个新单位的价格就是它的边际收益：<b>MR 曲线就是需求曲线</b>。厂商在需求与 MC 相交处令 MR = MC：${M.QC} 千剂，即竞争性数量，最后一剂卖 ${usd(M.PC)}。</p>
      ${pdTable}
      <ul>
        <li><b>消费者剩余为零</b>：每个买者都付出他们的全部支付意愿。</li>
        <li><b>无谓损失为零</b>：每一剂价值超过成本的药都被生产出来。结果是配置有效率的。</li>
        <li>边际成本之上的全部剩余 ${k(M.TS)} 归厂商：它的利润从 ${k(M.PROFIT)} 增加到 ${k(M.PROFIT_PD)}。</li>
      </ul>
      <p>有效率不等于公平：市场生产了有效率的数量，但买者没有保留任何收益。现实中的厂商只能通过把买者分成几组来接近完全歧视。</p>`,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'pdend', look: {}, scene: 'pd',
    fig: "MR 就是需求曲线",
  },
  {
    kicker: '4.4', title: "垄断竞争", sub: "许多厂商，有差异的产品",
    body: `
      <p class="lede">在<b>垄断竞争</b>中，许多厂商销售<b>有差异的产品</b>，进入和退出都很容易。餐馆、美发店、服装品牌和咖啡店都是例子。</p>
      <p>每家厂商的产品在质量、位置、风格或品牌形象上都略有不同，所以每家对自己的那个版本有一点垄断，并面对向下倾斜的需求曲线。相近的替代品使这个需求相当有弹性。厂商的竞争不只在价格：<b>广告</b>和品牌试图让产品显得更不同，提高需求并使之弹性更小。</p>
      <p>短期内，厂商可以有利润、亏损或零利润。它令 MR = MC，并按需求曲线上的价格收费，与垄断者完全一样。这家假想的咖啡店，需求为 <i>P</i> = ${SR.A} − <i>Q</i>，每天卖 ${g(SR.Q)} 百杯，价格 ${usd(SR.P)}；那里的 ATC 是 ${usd(SR.ATC)}，所以它的利润是 (${usd(SR.P)} − ${usd(SR.ATC)}) × ${g(SR.Q)} = 每天 $${g(SR.profit)} 百。</p>
      <p>然后是进入。利润吸引新店进入这座城镇；每家都抢走这家店的一些顾客，它的需求左移，直到利润消失。如果需求反而降到 <i>P</i> = ${L.A} − <i>Q</i>，它每天会亏 $${g(-L.profit)} 百；一些店会关门，幸存者的需求会右移。图中两种情况都运行了一遍。</p>`,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cdemand', look: {}, scene: 'mcomp',
    fig: "进入和退出使需求移动",
  },
  {
    kicker: '4.4', title: "长期", sub: "零利润与过剩产能",
    body: `
      <p class="lede">自由进入和退出使垄断竞争厂商的经济利润在<b>长期降为零</b>，此时它的需求曲线与其 ATC 曲线<b>相切</b>。</p>
      <p>这家咖啡店最终的需求为 <i>P</i> = ${LR.A} − <i>Q</i>。MR = MC 在 ${LR.Q} 百杯处（都是 ${usd(LR.MC)}），价格是 ${usd(LR.P)}，而那里的 ATC 也是 ${usd(LR.ATC)}：需求曲线刚好碰到 ATC，在其他每个数量上 ATC 都位于需求之上。<i>P</i> = ATC：经济利润为零，正常回报。</p>
      <p>但相切点在 ATC <b>向下倾斜</b>的部分，所以仍有两种低效率：</p>
      <ul>
        <li><b>过剩产能</b>：这家店生产 ${LR.Q} 百杯，而 ATC 在 ${g(M.QMIN)} 百杯时最低，为 ${usd(M.ATCMIN)}。多生产本可以降低它的平均成本，所以它<b>不是生产有效率</b>的。这个缺口，${g(M.QMIN - LR.Q)} 百杯，就是过剩产能（红色）。</li>
        <li><b>价格高于边际成本</b>：${usd(LR.P)} 对 ${usd(LR.MC)}，所以它<b>不是配置有效率</b>的。</li>
      </ul>
      <p>对比完全竞争的长期：<i>P</i> = MC = 最低 ATC，两者都有效率。过剩产能是多样性的代价：许多略有不同的咖啡店，每家都略嫌太小。</p>`,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'excess', look: { lr: 1 }, scene: 'mcomp',
    fig: "相切与过剩产能",
  },
  {
    kicker: '4.5', title: "寡头", sub: "少数相互依存的厂商，以及卡特尔",
    body: `
      <p class="lede"><b>寡头</b>是一个由少数厂商组成、进入壁垒很高的市场，它们的选择是<b>相互依存</b>的：每家厂商的最佳价格或产量取决于对手怎么做。只有两家的市场是<b>双头垄断</b>。</p>
      <p>商用喷气客机制造商、无线通信运营商和软饮料都是寡头。它们的产品可以相同（钢铁、石油），也可以有差异（汽车）。</p>
      <p>这些厂商有<b>串通</b>的激励：约定限制产量、抬高价格，像一个垄断者那样共同行动。正式的协议是<b>卡特尔</b>；为成员规定石油产量配额的欧佩克（OPEC）是最著名的。在美国，对价格或产量的串通根据反垄断法是非法的。</p>
      <p>在这个假想的双头垄断中，两家厂商卖石油，MC = ATC = ${usd(M.OL.c)}。作为卡特尔，它们像垄断者那样行动：MR = MC 在 ${M.CARTEL.Q} 千桶，每家 ${M.OL.collude}，价格 ${usd(M.CARTEL.P)}。但每家厂商悄悄多生产都有好处。如果 A 生产 ${M.OL.cheat}，价格降到 ${usd(OS[1].P)}；如果两家都这样，降到 ${usd(OS[2].P)}。</p>
      <p>所以卡特尔往往会瓦解，寡头的结果落在垄断和竞争之间（蓝色）：<b>价格高于、产量低于完全竞争</b>（这里是 ${usd(M.COMP.P)} 和 ${M.COMP.Q}），但价格通常低于垄断者会收取的价格。接下来几页用博弈论解释这种瓦解。</p>`,
    cam: { target: [ST.olig + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'opoint', look: {}, scene: 'olig',
    fig: "介于垄断和竞争之间",
  },
  {
    kicker: '4.5', title: "博弈", sub: "收益矩阵、占优策略与纳什均衡",
    body: `
      <p class="lede"><b>博弈</b>是这样一种情形：每个参与者的收益既取决于自己的选择，也取决于他人的选择。寡头厂商就是博弈的参与者。</p>
      <p><b>策略</b>是一套完整的行动计划。博弈的<b>标准式</b>是<b>收益矩阵</b>：一个参与者的每种策略占一行，另一个参与者的每种策略占一列，每个格子里写双方的收益，行参与者的在前。双头垄断的矩阵，以每天利润的千美元计，价格取自上一页：</p>
      ${gameTable}
      <p>要求解，每次取一个参与者，并固定另一方的选择。如果 B 串通，A 串通得 ${P[0][0][0]}，作弊得 ${P[1][0][0]}：作弊。如果 B 作弊，A 得 ${P[0][1][0]} 或 ${P[1][1][0]}：仍然作弊。<i>无论 B 怎么做</i>，作弊对 A 都更好：这是一个<b>占优策略</b>。这个博弈是对称的，所以作弊也是 B 的占优策略。图中用棋子标出每个最优反应：红色代表 A，蓝色代表 B。</p>
      <p><b>纳什均衡</b>是这样一组选择：给定他人的选择，没有参与者能仅靠改变自己的选择而提高收益。找到它的办法是标出每个最优反应：双方收益都被标出的格子就是纳什均衡。这里它是（作弊，作弊），${pay(1, 1)}。当双方都有占优策略时，采用它们就是纳什均衡；但即使参与者没有占优策略，博弈也可以有纳什均衡。</p>
      <p>AP 考试只用两个参与者、每人两种策略、同时选择的博弈。</p>`,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: -3, el: 4, dist: 30 }, lit: 'gbest', look: {}, scene: 'game',
    fig: "一张收益矩阵",
  },
  {
    kicker: '4.5', title: "囚徒困境", sub: "卡特尔为何瓦解",
    body: `
      <p class="lede">在<b>囚徒困境</b>中，每个参与者的占优策略导致的结果，对双方都比他们合作时更糟。</p>
      <p>这个名字来自两名被分开审讯的嫌疑人。每人被告知，坦白可以减刑；无论另一人怎么做，坦白都更好；所以两人都坦白，两人都比双方保持沉默时服刑更久。</p>
      <p>双头垄断是同样的博弈。如果双方串通，各得 ${P[0][0][0]}。但作弊是占优的，所以双方都作弊，各得 ${P[1][1][0]}。每个参与者都在给定对方选择的情况下做了自己能做的最好选择，结果双方都变得更差：纳什均衡（图中升起的那格）不是合作的结果。</p>
      <p>他们为什么不能直接约定呢？因为在（串通，串通）时，每一方都有违约的激励：单独作弊得 ${P[1][0][0]}，多于 ${P[0][0][0]}。当违约有利可图时，串通的承诺是不可信的，而卡特尔协议又无法在法庭上强制执行。这就是寡头厂商很难实现垄断结果的原因，也是寡头市场的价格通常低于垄断价格、但高于竞争价格的原因。</p>
      <p>同样的逻辑也出现在市场之外：两家厂商都做广告、却谁也没争取到顾客的广告战，军备竞赛，或者对共用湖泊的过度捕捞。</p>`,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: 6, el: 6, dist: 29 }, lit: 'gnash', look: { nash: 1 }, scene: 'game',
    fig: "双方都作弊，双方都受损",
  },
  {
    kicker: '4.5', title: "改变激励", sub: "要改变占优策略需要多大的收益",
    body: `
      <p class="lede">当收益变化足够大时，占优策略就会改变。所需的激励，是它必须在<i>每一</i>列中弥合的缺口的大小。</p>
      <p>假设双头垄断的厂商可以对被抓到作弊的成员罚款（或者作弊者预期以后会受到惩罚）。罚款 <i>x</i> 使每家厂商作弊的收益减少 <i>x</i>，而不影响串通的收益。对 A 来说：</p>
      <ul>
        <li>如果 B 串通，作弊比串通多 ${P[1][0][0]} − ${P[0][0][0]} = ${N0}。一旦 <i>x</i> &gt; ${N0}，串通就是 A 更好的反应。</li>
        <li>如果 B 作弊，作弊比串通多 ${P[1][1][0]} − ${P[0][1][0]} = ${N1}。一旦 <i>x</i> &gt; ${N1}，串通更好。</li>
      </ul>
      <p>要使串通成为 A 的<b>占优</b>策略，它必须在两列中都获胜：罚款必须超过较大的缺口，$${g(M.FINE.need)} 千。图中把罚款提高到 $${M.FINE.max} 千，再降回去。在 ${N1} 与 ${N0} 之间，两家厂商都没有占优策略（每家做与对方相反的事最好），并且有两个纳什均衡。超过 ${N0}，串通对双方都是占优的，（串通，串通）成为唯一的纳什均衡。</p>
      <p>在考试中，“什么是改变占优策略所需的最低罚款（或奖金）”就是这个计算：对另一个参与者的每种选择，求出激励必须弥合的缺口，然后取较大的一个。对串通的奖金同理，只是加到串通的收益上。</p>`,
    cam: { target: [ST.change + 0.4, 0, 0], az: -3, el: 4, dist: 32 }, lit: 'fine', look: {}, scene: 'change',
    fig: "对作弊的罚款",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wel = s => M.welAt(M.clk(s, 'welfare'));
const mono = s => M.monoAt(M.clk(s, 'mono')).q;
const nat = s => M.natAt(M.clk(s, 'natural'));
const comp = s => M.mcAt(M.clk(s, 'mcomp'));
const fine = s => M.fineAt(M.clk(s, 'change'));
const gfacts = () => [[`A 串通，B 串通`, pay(0, 0)], ["A 串通，B 作弊", pay(0, 1)], ["A 作弊，B 串通", pay(1, 0)], ["A 作弊，B 作弊", pay(1, 1)]];
export const PLATES = {
  wcurves: { text: `药品市场。需求 P = ${M.D.a} − Q；边际收益下降速度是需求的两倍；边际成本 MC = ${M.COST.c} + Q。`, facts: () => [['competitive', `${M.QC} at ${usd(M.PC)}`], ['monopoly', `${M.QM} at ${usd(M.PM)}`]] },
  cs: { text: "消费者剩余：买者本愿意为每剂支付的价格，减去他们实际支付的价格。随着价格上升，它缩小。", facts: s => { const w = wel(s); return [['price', usd(w.P)], ["消费者剩余", k(w.Q * (M.D.a - w.P) / 2)]]; } },
  ps: { text: "生产者剩余：价格减去每剂的边际成本。垄断者在这里拿走了一部分消费者剩余。", facts: s => { const w = wel(s); return [["生产者剩余", k((w.P - M.COST.c) * w.Q - M.COST.k * w.Q * w.Q / 2)]]; } },
  dwl: { text: "无谓损失：买者评价高于边际成本、垄断者却不生产的药剂。没有人得到的剩余。", facts: () => [["在垄断产量处", k(M.DWL)], ["未生产的单位", `${M.QC - M.QM} thousand`]] },
  wpoint: { text: "市场结果：竞争性的在 P = MC 处（灰色），垄断者的在 MR = MC 处、价格取自需求（红色）。", facts: s => { const w = wel(s); return [['Q', g(w.Q)], ['P', usd(w.P)], ['MC', usd(M.mc(w.Q))]]; } },
  markets: { text: "四种市场结构，从许多价格接受厂商到一个。", facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  firms: { text: "每个市场中的厂商：许多相同的小厂商，许多各有自己品种的厂商，少数大厂商，一个厂商。", facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  barriers: { text: "进入壁垒：高额的固定成本或启动成本，法律壁垒（专利、许可证），对关键资源的独占控制。它们使利润得以持续。", facts: () => M.KINDS.map(K => [K.name, K.barrier]) },
  entrant: { text: "一个被利润吸引的潜在进入者。在它能进入的地方，进入会在长期把利润竞争到零。", facts: s => { const K = M.KINDS[M.specAt(M.clk(s, 'spectrum')).k]; return [['trying', K.name], ["进入", K.enters ? 'yes' : 'no']]; } },
  mrcurves: { text: `需求 P = ${M.D.a} − Q 和边际收益 MR = ${M.D.a} − 2Q：截距相同，斜率是两倍。`, facts: () => [["MR = 0 在", `Q = ${M.QU}`], ["需求与 Q 轴相交于", `${M.D.a / M.D.b}`]] },
  revenue: { text: "已售单位上的总收益：价格 × 数量。", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [['Q', q], ['TR', k(M.tr(q))]]; } },
  gain: { text: "多卖一个单位所得：它的价格。", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [["新单位的售价", usd(M.step(q).gain)]]; } },
  loss: { text: "多卖一个单位所失：对已售的每一个单位降价。", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [["已售单位", q], ['lost', usd(M.step(q).loss)]]; } },
  mrdot: { text: "边际收益：所得减所失。画在这个单位的中间位置，它落在 MR 线上。", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6), st = M.step(q); return [['MR', `${st.gain} − ${st.loss} = ${st.mr}`]]; } },
  dmr: { text: "垄断者的需求，即整个市场的需求，以及其下方的边际收益。", facts: () => [['demand', `P = ${M.D.a} − Q`], ['MR', `${M.D.a} − 2Q`]] },
  costs: { text: `边际成本 MC = ${M.COST.c} + Q 在平均总成本的最低点与之相交。固定成本每月 $${M.COST.F} 千。`, facts: () => [[`Q = ${M.QM} 时的 ATC`, usd(M.ATCM)], [`Q = ${M.QM} 时的 MC`, usd(M.MCM)]] },
  tryq: { text: "试一个产量。MR 在 MC 之上：多一个单位增加利润。在其下：少一个单位增加利润。红色缺口在 MR = MC 处闭合。", facts: s => { const q = mono(s); return [['Q', g(q)], ['MR', usd(M.mr(q))], ['MC', usd(M.mc(q))]]; } },
  mpoint: { text: "垄断者的选择：MR = MC 处的数量，以及正上方需求曲线上的价格。", facts: () => [['Q', `${M.QM} thousand`], ['P', usd(M.PM)], ['MC', usd(M.MCM)]] },
  profit: { text: "利润：(P − ATC) × Q。进入壁垒使它在长期得以持续。", facts: () => [["P − ATC", usd(M.PM - M.ATCM)], ["× Q", M.QM], ['profit', k(M.PROFIT)]] },
  edemand: { text: "需求在中点之上有弹性（红色），在中点是单位弹性，在其下缺乏弹性。只有在弹性区间 MR 才为正。", facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['Q', g(Q)], ['|Ed|', M.elast(Q).toFixed(2)], ['MR', usd(M.mr(Q))]]; } },
  trcurve: { text: "总收益 P × Q。需求有弹性时它上升，缺乏弹性后下降。", facts: () => [['highest', `Q = ${M.QU} 时 ${k(M.TRMAX)}`]] },
  ewalk: { text: "沿着需求曲线向下走的一个点，以及该价格下的总收益。", facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['P', usd(M.pd(Q))], ['TR', k(M.tr(Q))]]; } },
  emono: { text: "垄断者销售的位置：在弹性区间，因为那里 MR = MC > 0。", facts: () => [['Q', M.QM], ['|Ed|', g(M.elast(M.QM))]] },
  ncurves: { text: `自来水市场：需求 P = ${M.NAT.a} − Q 及其边际收益。`, facts: () => [["MR = MC 在", `Q = ${g(NU.Q)}`]] },
  ncosts: { text: `ATC = ${M.NAT.F}/Q + ${M.NAT.c} 在整个需求范围内下降：单个厂商在整个市场上的规模经济。MC 平坦地保持在 ${usd(M.NAT.c)}。`, facts: () => [["一家厂商，Q = " + g(NF.Q), usd(NF.ATC)], ["两家厂商，" + g(NF.Q / 2) + ' each', usd(M.NTWO)]] },
  nreg: { text: "所收取的价格：不受管制（MR = MC）、合理回报（P = ATC）、社会最优价格（P = MC）。", facts: s => { const n = nat(s); return [['now', M.NSTOPS[n.k].name], ['Q', g(n.Q)], ['P', usd(n.P)]]; } },
  npl: { text: "利润或亏损，(P − ATC) × Q。在 P = MC 时，公用事业公司亏损，需要补贴才能维持。", facts: () => M.NSTOPS.map(s => [s.name, k(s.profit).replace('$-', '−$')]) },
  pcurves: { text: "药品市场：需求、边际成本，以及（灰色）单一价格的垄断者所面对的 MR。", facts: () => [["单一价格", `${M.QM} at ${usd(M.PM)}`]] },
  oneprice: { text: `对所有人一个价格：买者保留消费者剩余（蓝色）；${M.QM} 千剂之外的药剂是无谓损失（灰色）。`, facts: () => [["消费者剩余", k(M.CS_M)], ["无谓损失", k(M.DWL)]] },
  stairs: { text: "对每一组买者各一个价格，即他们愿意付的最高价。每个台阶都是厂商拿走的收入。", facts: s => { const n = M.pdAt(M.clk(s, 'pd')).n; return [["已定价的单位", `${g(n)} thousand`]]; } },
  pdend: { text: "完全价格歧视在需求与 MC 相交处结束：竞争性数量，没有消费者剩余，没有无谓损失。", facts: () => [['Q', `${M.QC} thousand`], ["最后的价格", usd(M.PC)], ['profit', k(M.PROFIT_PD)]] },
  ccosts: { text: `咖啡店的成本：MC = ${M.MC4.c} + ${g(2 * M.MC4.k)}Q，以及 ATC，在 Q = ${g(M.QMIN)} 时最低。`, facts: () => [["最低 ATC", usd(M.ATCMIN)], ["在 Q", g(M.QMIN)]] },
  cdemand: { text: "这家店自己的需求。进入使它左移；退出使它右移；它最终稳定在与 ATC 相切。", facts: s => [['demand', `P = ${g(comp(s).A)} − Q`]] },
  cpoint: { text: "这家店的产量（MR = MC）和价格（取自它的需求）。", facts: s => { const f = comp(s); return [['Q', g(f.Q)], ['P', usd(f.P)], ['ATC', usd(f.ATC)]]; } },
  cprofit: { text: "利润（蓝色）或亏损（红色）：(P − ATC) × Q。任何一种都会使进入或退出开始。", facts: s => { const f = comp(s); return [['profit', `$${g(f.profit)} 百/天`]]; } },
  excess: { text: "过剩产能：长期产量，低于 ATC 最低处的产量。", facts: () => [["长期 Q", g(M.LR.Q)], ["最低 ATC 处的 Q", g(M.QMIN)], ["过剩产能", g(M.QMIN - M.LR.Q)]] },
  ocurves: { text: `双头垄断者的石油的市场需求，P = ${M.OL.a} − Q，MC = ATC = ${usd(M.OL.c)}。灰色 MR：卡特尔的，像一个垄断者那样行动。`, facts: () => [['cartel', `${M.CARTEL.Q} at ${usd(M.CARTEL.P)}`], ['competitive', `${M.COMP.Q} at ${usd(M.COMP.P)}`]] },
  orange: { text: "寡头结果落在哪里：价格高于竞争水平，通常低于垄断水平。", facts: () => [["垄断（卡特尔）价格", usd(M.CARTEL.P)], ["竞争价格", usd(M.COMP.P)]] },
  opoint: { text: "价格，由两家厂商的产量之和决定。", facts: s => OS.map(o => [o.name, `${o.Q} at ${usd(o.P)}`]) },
  oshares: { text: `每家厂商的产量：遵守协议则为 ${M.OL.collude}，作弊则为 ${M.OL.cheat}（红色）。`, facts: s => { const o = OS[M.olAt(M.clk(s, 'olig')).k]; return [['A', o.a ? 'cheats' : 'colludes'], ['B', o.b ? 'cheats' : 'colludes']]; } },
  gcells: { text: "收益矩阵：每一对选择下的利润，以千美元/天计，厂商 A 的在前。", facts: gfacts },
  gnash: { text: "纳什均衡：双方都作弊。谁也无法单独改变而获益，然而双方串通都会更好。", facts: () => [["各得", k(P[1][1][0])], ["串通的收益是", k(P[0][0][0])]] },
  gbest: { text: "最优反应：红色，A 对 B 每种选择的最佳选择；蓝色，B 对 A 每种选择的最佳选择。每次都是作弊获胜：占优策略。", facts: () => [["A 的占优策略", M.ACTS[M.bestA(0)]], ["B 的占优策略", M.ACTS[M.bestB(0)]]] },
  gfocus: { text: "另一家厂商的选择，在一家厂商比较自己的两种收益时保持固定。", facts: () => [] },
  ccells: { text: "同一个矩阵，但每家厂商作弊的收益要减去罚款。", facts: s => { const x = fine(s); return [0, 1].flatMap(a => [0, 1].map(b => [`A ${M.ACTS[a]}，B ${M.ACTS[b]}`, M.payoff(a, b, x).map(v => g(v)).join(', ')])); } },
  cnash: { text: "升起的那一格是所示罚款下的纳什均衡。", facts: s => [['equilibria', M.nash(fine(s)).map(([a, b]) => `(${M.ACTS[a]}, ${M.ACTS[b]})`).join(', ')]] },
  cbest: { text: "每家厂商对另一方每种选择的最优反应，加上罚款。", facts: s => { const x = fine(s); return [["B 串通时的 A", M.ACTS[M.bestA(0, x)]], ["B 作弊时的 A", M.ACTS[M.bestA(1, x)]]]; } },
  fine: { text: `对作弊者的罚款。超过 $${N1} 千，当另一方作弊时，串通是更好的反应；超过 $${N0} 千，则无论如何串通都更好：占优。`, facts: s => [['fine', k(fine(s))], ['needed', `超过 ${k(M.FINE.need)}`]] },
};
