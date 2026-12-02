// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 1.33
const usd = v => `$${v.toFixed(2)}`, $ = v => `$${g(v)}`;
const pc = v => `${g(Math.abs(v) * 100).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E0 = M.E0, MK = M.MK, G = M.GRP;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cam2 = (key, az = -3, el = 3) => ({ target: [ST[key], 0.2, 0], az, el, dist: 37 });

const sumP = [2, 4, 6, 8];
const sumTable = tbl(['price', ...sumP.map(usd)], [[G[0].name, ...sumP.map(p => M.qg(0, p))], [G[1].name, ...sumP.map(p => M.qg(1, p))], ['market', ...sumP.map(p => M.qd(p))]]);
const supP = [2, 3, 4, 5, 6];
const supTable = tbl(['price', ...supP.map(usd)], [["供给量", ...supP.map(p => M.qs(p))]]);
const trP = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const trTable = tbl(["<i>P</i>", ...trP.map(p => `$${p}`)], [["<i>Q</i><sub>d</sub>", ...trP.map(p => M.qd(p))], ['TR', ...trP.map(p => M.TR(p))]]);
const [[a1, a2], [m1, m2], [b1, b2]] = M.PED.cases;
const UP = M.UP, CE = M.CEIL, FL = M.FLOOR, TX = M.TX, SB = M.SB, QT = M.QT, FR = M.FREE, TF = M.TARIFF, EX = M.EXPORT;
const tariffP = M.TRD.pw + M.TRD.tariff;
const dwlMake = (tariffP - M.TRD.pw) * (M.qs(tariffP) - M.qs(M.TRD.pw)) / 2, dwlBuy = (tariffP - M.TRD.pw) * (M.qd(M.TRD.pw) - M.qd(tariffP)) / 2;
const incTable = tbl(['good', `收入上升 ${M.INC.dI}% 时的需求量`, "收入弹性", ''], M.INC.goods.map(([n, q], i) => [n, `${q > 0 ? '+' : '−'}${Math.abs(q)}%`, g(M.INC_E[i]).toString().replace('-', '−'), M.INC_E[i] < 0 ? 'inferior' : M.INC_E[i] > 1 ? "正常品，奢侈品" : "正常品，必需品"]));
const crossTable = tbl(['good', `${M.CROSS.of}上升 ${M.CROSS.dP}% 时的需求量`, "交叉价格弹性", ''], M.CROSS.goods.map(([n, q], i) => [n, q ? `${q > 0 ? '+' : '−'}${Math.abs(q)}%` : '0%', g(M.CROSS_E[i]).toString().replace('-', '−'), M.CROSS_E[i] > 0 ? 'substitute' : M.CROSS_E[i] < 0 ? 'complement' : 'unrelated']));
const surpTable = (rows) => tbl(['', "消费者剩余", "生产者剩余", 'government', "无谓损失"], rows.map(r => r.map((c, i) => i ? (typeof c === 'number' ? `$${g(c)}` : c) : c)));

export const PAGES = [
  {
    kicker: "第 2 章", title: "供给与需求", sub: "价格、弹性与剩余",
    body: `
      <p class="lede">市场价格不是任何人定的，却回答了谁得到商品、谁来生产它的问题。</p>
      <p>图中是一个大学城里假想的披萨片市场：价格以美元/片计，数量以每周千片计。买者的需求向下倾斜，卖者的供给向上倾斜，它们相交于 ${usd(E0.P)} 和 ${E0.Q} 千片。</p>
      <p>沿着披萨片从第一片走到第 ${E0.Q} 千片。每一片对某个买者的价值都高于所付的 ${usd(E0.P)}（红色：<b>消费者剩余</b>），也比某个卖者所收的 ${usd(E0.P)} 生产成本更低（蓝色：<b>生产者剩余</b>）。这两块面积就是市场对其中的人所值的价值。</p>
      <p>本章先建立这幅图景，然后加以运用：买者和卖者对价格的反应有多大（<b>弹性</b>），什么会使均衡移动，以及税收、价格控制、补贴、配额和关税对这两块面积有什么影响。大多数答案归结为一个形状：<b>无谓损失</b>的三角形。</p>
      <p>这是 AP 微观经济学的第 2 单元，占选择题部分的 20–25%，也是大多数主观题所画的那种图。</p>`,
    cam: cam1('surplus', -14, 8), lit: 'cs', look: {}, scene: 'surplus',
    fig: "市场的价值",
  },
  {
    kicker: '2.1', title: "诉求", sub: "需求定律与市场需求",
    body: `
      <p class="lede"><b>需求</b>是在其他条件不变时，买者在每个价格下愿意并且有能力购买的数量。<b>需求定律</b>：商品自身价格的变化，使需求量向相反方向变化。</p>
      <p>买者在<b>约束</b>之内对价格等<b>激励</b>做出反应：他们的收入、时间，以及法律和规章。而且市场需要<b>产权</b>：没有人会为卖者无权出售的一片披萨付钱，或为买者无权保留的一片披萨付钱。</p>
      <p>需求曲线为什么向下倾斜：</p>
      <ul>
        <li><b>替代效应</b>：披萨片变贵，使汉堡和三明治相对更便宜，所以买者转向它们。</li>
        <li><b>收入效应</b>：披萨片变贵，使同样的收入买到的更少。</li>
        <li><b>边际效用递减</b>：多吃一片带来的满足比上一片少，所以买者为更多的东西付得更少。这就是需求曲线同时也是<b>边际效益</b>曲线的原因。</li>
      </ul>
      <p>价格的变化使买者<b>沿着</b>曲线移动：这是需求量的变化，绝不是移动。</p>
      <p><b>市场需求</b>是每个买者需求之和：在每个价格下，把数量横向相加。图中在每个价格下把两组（红色和蓝色）相加：</p>
      ${sumTable}`,
    cam: cam1('demand'), lit: 'sum', look: {}, scene: 'demand',
    fig: "市场需求，横向相加",
  },
  {
    kicker: '2.1', title: "需求的移动", sub: "需求的决定因素",
    body: `
      <p class="lede">除商品自身价格之外，任何因素的变化都会使整条需求曲线移动：<b>需求增加</b>（右移）或<b>需求减少</b>（左移）。</p>
      <p><b>需求的决定因素</b>：</p>
      <ul>
        <li><b>偏好</b>和喜好。</li>
        <li><b>收入</b>：收入增加会提高对<b>正常品</b>的需求，降低对<b>低档品</b>（自有品牌商品、公交出行）的需求。</li>
        <li><b>相关商品的价格</b>：<b>替代品</b>变贵会提高需求；<b>互补品</b>变贵会降低需求。</li>
        <li>对未来价格或收入的<b>预期</b>。</li>
        <li><b>买者数量</b>。</li>
      </ul>
      <p>图中价格保持在 ${usd(E0.P)}，而曲线向一侧或另一侧移动 ${M.DSH.by} 千片：${usd(E0.P)} 时的需求量从 ${E0.Q} 变为 ${M.qd(E0.P, M.DSH.by)} 或 ${M.qd(E0.P, -M.DSH.by)}。图每次都指出原因。</p>
      <p>“需求”是整条曲线；“需求量”是曲线上的一个点。每个答案里都要把它们分开：决定因素改变需求；价格改变需求量。</p>`,
    cam: cam1('dshift'), lit: 'd1', look: {}, scene: 'dshift',
    fig: "曲线本身移动",
  },
  {
    kicker: '2.2', title: "供给", sub: "供给定律及其移动因素",
    body: `
      <p class="lede"><b>供给</b>是卖者在每个价格下愿意并且有能力出售的数量。<b>供给定律</b>：自身价格的变化使供给量向同一方向变化，也就是沿着供给曲线移动。</p>
      ${supTable}
      <p>更高的价格使生产更多值得，尽管每多生产一片成本也更高。<b>市场供给</b>是每个卖者在每个价格下的供给之和，像需求一样横向相加，它向上倾斜。</p>
      <p>卖者对激励和技术做出反应。<b>供给的决定因素</b>使曲线移动：</p>
      <ul>
        <li><b>投入品价格</b>：奶酪变贵或工资上升使供给左移。</li>
        <li><b>技术</b>和生产率：更快的烤炉使它右移。</li>
        <li><b>卖者数量</b>。</li>
        <li>对每个单位的<b>税收和补贴</b>，以及管制（2.8）。</li>
        <li>卖者用同样资源可以生产的<b>其他商品的价格</b>。</li>
        <li>对未来价格的<b>预期</b>。</li>
      </ul>
      <p>图中价格先移动（沿着 S），然后在 ${usd(E0.P)} 处曲线向两侧各移动 ${M.SUP.shift} 千片。供给增加是右移，在图上看也像是下移：每个数量都以更低的价格供应。</p>`,
    cam: cam1('supply'), lit: 's1', look: {}, scene: 'supply',
    fig: "先沿着，再移动",
  },
  {
    kicker: '2.3', title: "需求价格弹性", sub: "中点公式",
    body: `
      <p class="lede"><b>需求价格弹性</b>衡量需求量对价格的反应有多强烈：需求量变化的百分比除以价格变化的百分比。</p>
      <p>为了不论价格向哪个方向变动都得到同样的答案，AP 使用<b>中点公式</b>：每个变化都取为两个值平均数的百分比。</p>
      <div class="eq"><i>E</i><sub>d</sub> = %Δ<i>Q</i><sub>d</sub> ÷ %Δ<i>P</i></div>
      <p>价格从 $${b1} 到 $${b2}，需求量从 ${M.qd(b1)} 降到 ${M.qd(b2)}：−${M.qd(b1) - M.qd(b2)} ÷ ${(M.qd(b1) + M.qd(b2)) / 2} = −${pc(M.pct(M.qd(b1), M.qd(b2)))}，而价格上升为 1 ÷ ${(b1 + b2) / 2} = ${pc(M.pct(b1, b2))}。|<i>E</i><sub>d</sub>| = ${g(M.PED_E[2])}。从 $${a1} 到 $${a2} 同样上涨 $1，得到 ${g(M.PED_E[0])}。</p>
      <p>需求的弹性为负；按其大小来读。大于 1：<b>有弹性</b>；小于 1：<b>缺乏弹性</b>；恰好为 1：<b>单位弹性</b>，价格和数量按比例变化。0 是<b>完全无弹性</b>（垂直的曲线）；无穷大是<b>完全有弹性</b>（水平的）。</p>
      <p><b>斜率不是弹性。</b>这条线每下降 $1，数量处处增加 ${MK.b} 千片，然而上半部分有弹性，下半部分缺乏弹性：在线的高处，$1 的变化占价格的百分比小，而 ${MK.b} 千的变化占一个小数量的百分比大。在它的中点 ${usd(M.PUNIT)}，它是单位弹性。</p>
      <p>当有更多<b>相近的替代品</b>时、当商品在预算中占的份额更大时、当它是奢侈品而不是必需品时，以及调整的时间越长时，需求越有弹性。</p>`,
    cam: cam1('ped'), lit: 'step', look: {}, scene: 'ped',
    fig: "上方有弹性，下方缺乏弹性",
  },
  {
    kicker: '2.3', title: "总收益检验", sub: "价格变化对支出有什么影响",
    body: `
      <p class="lede"><b>总收益</b>是价格 × 数量：卖者的收入，也是买者的支出（<b>总支出</b>）。价格变化时它向哪个方向变动，取决于需求的弹性。</p>
      ${trTable}
      <ul>
        <li><b>缺乏弹性</b>的需求：价格和总收益向<b>同一</b>方向变动。从 $${a1} 到 $${a2}，数量下降的比例小于价格上升的比例，TR 从 $${M.TRT[0][0]} 变为 $${M.TRT[0][1]} 千。</li>
        <li><b>有弹性</b>的需求：它们向<b>相反</b>方向变动。从 $${b1} 到 $${b2}，TR 从 $${M.TRT[2][0]} 变为 $${M.TRT[2][1]} 千。</li>
        <li><b>单位弹性</b>：价格的小幅变化使 TR 不变，处于它的最大值：${usd(M.PUNIT)} 时为 $${M.TRMAX} 千。</li>
      </ul>
      <p>图中的红色矩形是 TR：高是价格，宽是数量。提高价格增加高度、减少宽度；哪一个胜出，取决于弹性。在右边，当售出的披萨片数量爬过有弹性的区段时，TR 上升，在需求为单位弹性处达到顶点，并在缺乏弹性的区段下降。</p>
      <p>所以面对缺乏弹性需求的卖者，提价赚得更多；面对有弹性需求的卖者，降价赚得更多。这也是大丰收可能使农民境况更差的原因：对粮食的需求缺乏弹性。</p>`,
    cam: cam2('tr'), lit: 'trrect', look: {}, scene: 'tr',
    fig: "价格 × 数量",
  },
  {
    kicker: '2.4', title: "供给价格弹性", sub: "卖者的反应有多大",
    body: `
      <p class="lede"><b>供给价格弹性</b>是供给量变化的百分比除以价格变化的百分比。它为正，因为供给向上倾斜。</p>
      <p>基准同样是 1：高于它，供给<b>有弹性</b>；低于它，<b>缺乏弹性</b>；等于它，<b>单位弹性</b>。在披萨市场上，价格从 ${usd(M.PES_STEP[0])} 升到 ${usd(M.PES_STEP[1])}，供给量从 ${M.qs(M.PES_STEP[0])} 增加到 ${M.qs(M.PES_STEP[1])}：按中点公式，${pc(M.pct(M.qs(M.PES_STEP[0]), M.qs(M.PES_STEP[1])))} ÷ ${pc(M.pct(...M.PES_STEP))} = ${g(M.PES_MID)}，有弹性。</p>
      <p>图中让一条供给线绕着 (${E0.Q}, ${usd(E0.P)}) 转动。垂直时，数量完全不能变化：<b>完全无弹性</b>（今晚体育场的座位）。水平时，卖者在那个价格下供应任意数量，低于它则不供应：<b>完全有弹性</b>。在两者之间，一条直线形供给线，如果经过原点就是单位弹性，如果与价格轴相交就有弹性，如果与数量轴相交就缺乏弹性。</p>
      <p>当卖者能轻易转换投入和产出时，供给更有弹性：</p>
      <ul>
        <li>当它所需的<b>投入品</b>充足，并且可以从其他用途调来而不抬高价格时；</li>
        <li>在<b>更长的时间</b>内：一周内披萨店可以增加班次；一年内可以增加烤炉乃至整家新披萨店；</li>
        <li>当有闲置产能，或者商品可以储存时。</li>
      </ul>`,
    cam: cam1('pes'), lit: 'pivot', look: {}, scene: 'pes',
    fig: "从垂直到水平",
  },
  {
    kicker: '2.5', title: "其他弹性", sub: "收入弹性与交叉价格弹性",
    body: `
      <p class="lede">弹性可以针对需求或供给的任何决定因素来衡量，而不仅仅是商品自身价格。最重要的有两个。</p>
      <p><b>需求收入弹性</b> = 需求量变化的百分比 ÷ 收入变化的百分比。它的符号区分正常品和低档品：为正，是<b>正常品</b>；为负，是<b>低档品</b>。大于 1，需求增长快于收入：奢侈品。一项假想的调查，收入上升 ${M.INC.dI}% 之后：</p>
      ${incTable}
      <p><b>需求交叉价格弹性</b> = 一种商品需求量变化的百分比 ÷ 另一种商品价格变化的百分比。为正：<b>替代品</b>（更贵的商品把买者送到这种商品）。为负：<b>互补品</b>（一起使用，所以其中一个变贵会减少对两者的需求）。为零：<b>无关</b>。当${M.CROSS.of}上升 ${M.CROSS.dP}% 时：</p>
      ${crossTable}
      <p>对这些弹性，和价格弹性一样，用<i>数量</i>变化的百分比除以<i>原因</i>变化的百分比。这里只保留符号：它就是答案。</p>`,
    cam: { target: [ST.other, 0.1, 0], az: -2, el: 2, dist: 32 }, lit: 'income', look: {}, scene: 'other',
    fig: "符号把商品分类",
  },
  {
    kicker: '2.6', title: "消费者剩余与生产者剩余", sub: "均衡，以及交易的价值",
    body: `
      <p class="lede">在<b>均衡</b>价格下，需求量等于供给量：买者想买的恰好是卖者想卖的，市场出清。</p>
      <p>这里 <i>P</i>* = ${usd(E0.P)}，<i>Q</i>* = ${E0.Q} 千：${MK.a} − ${MK.b}(${E0.P}) = ${E0.Q} = ${MK.c < 0 ? '−' : ''}${Math.abs(MK.c)} + ${MK.d}(${E0.P})。价格传递信息：价格上升告诉卖者多生产、告诉买者节约，把资源引导到最被看重的地方。</p>
      <p><b>消费者剩余</b>是买者本愿意支付的减去他们实际支付的：需求之下、价格之上的面积。图中沿着披萨片走过去：每一条红线是一个买者的剩余，即需求的高度（他们愿意付的最高价）在 ${usd(E0.P)} 之上的部分。</p>
      <div class="eq">CS = ½ × ${E0.Q} × (${g(M.CHOKE)} − ${E0.P}) = $${M.CS0} 千</div>
      <p><b>生产者剩余</b>是卖者所得减去他们愿意接受的最低价：供给之上、价格之下的面积。</p>
      <div class="eq">PS = ½ × ${E0.Q} × (${E0.P} − ${g(M.FLOOR0)}) = $${M.PS0} 千</div>
      <p>数量以每周千片计，所以面积以每周千美元计。每个三角形的高要从价格轴上读：从价格到曲线与该轴相交处。</p>`,
    cam: cam1('surplus'), lit: 'ps', look: {}, scene: 'surplus',
    fig: "剩余，一片一片地看",
  },
  {
    kicker: '2.6', title: "均衡是有效率的", sub: "总剩余与无谓损失",
    body: `
      <p class="lede">消费者剩余与生产者剩余之和，即<b>总剩余</b>，在竞争性均衡处最大。在没有市场失灵的情况下，完全竞争市场是<b>有效率</b>的。</p>
      <p>把需求看作每片的<b>边际效益</b>，把供给看作它的<b>边际成本</b>。直到 <i>Q</i>* 的每一片，对买者的价值都高于生产成本，每一片都把两条曲线之间的差额加到总剩余上。越过 <i>Q</i>*，每一片的成本都超过它的价值。</p>
      <ul>
        <li>在 <i>Q</i>* = ${E0.Q} 时：总剩余 $${M.TS0} 千，是可能的最大值。</li>
        <li>在 ${M.EFF_LO} 时，太少：$${g(M.tsAt(M.EFF_LO))} 千。从 ${M.EFF_LO} 到 ${E0.Q} 的那些本来值得生产的披萨片没有生产。</li>
        <li>在 ${M.EFF_HI} 时，太多：同样是 $${g(M.tsAt(M.EFF_HI))} 千。多出来的披萨片破坏了价值。</li>
      </ul>
      <p>无论哪种情况损失的剩余，这里是 $${g(M.TS0 - M.tsAt(M.EFF_LO))} 千，就是<b>无谓损失</b>：两条曲线之间的红色三角形。它谁也没得到。本章其余部分正是用这一个三角形来衡量一项政策的代价。</p>
      <p>这里的效率指<b>配置效率</b>：边际效益等于边际成本时的数量。它并没有说明买者与卖者之间的分配是否公平。</p>`,
    cam: cam1('eff'), lit: 'dwl', look: {}, scene: 'eff',
    fig: "太少或太多",
  },
  {
    kicker: '2.7', title: "失衡与均衡的变化", sub: "短缺、过剩与弹性",
    body: `
      <p class="lede">偏离均衡时，市场处于<b>失衡</b>，市场力量会把价格推回去。某个决定因素的变化会使均衡本身移动。</p>
      <ul>
        <li><b>短缺</b>：在低于均衡的价格下，需求量超过供给量。买者抬高价格。</li>
        <li><b>过剩</b>：在高于均衡的价格下，供给量超过需求量。卖者降低价格。</li>
      </ul>
      <p>图中，在两个市场中，每个价格下的需求都增加 ${M.CHG.by} 千片。在原来的 ${usd(E0.P)}，每个市场现在都有 ${M.CHG.by} 的短缺，价格一路攀升，直到短缺消失。攀升多远取决于供给：</p>
      <ul>
        <li><b>有弹性</b>的供给（左）：卖者很容易扩大产出。价格只升到 ${usd(M.CHG_EQ[0].P)}；数量增加到 ${g(M.CHG_EQ[0].Q)}。</li>
        <li><b>缺乏弹性</b>的供给（右）：价格升到 ${usd(M.CHG_EQ[1].P)}；数量只增加到 ${g(M.CHG_EQ[1].Q)}。</li>
      </ul>
      <p>移动也会改变消费者剩余和生产者剩余。如果对披萨本身的需求增加 ${M.CHG.by}，均衡移到 ${usd(UP.P)} 和 ${UP.Q} 千：消费者剩余从 $${M.CS0} 千变为 $${g(M.CS_UP)} 千（在新的需求曲线下度量），生产者剩余从 $${M.PS0} 千变为 $${g(M.PS_UP)} 千。</p>
      <p>在每幅图上：移动曲线，标出旧的和新的价格与数量，并从坐标轴上读出变化。变化的大小取决于需求和供给的弹性。</p>`,
    cam: cam2('change'), lit: 'shortage', look: {}, scene: 'change',
    fig: "同样的移动，两种供给",
  },
  {
    kicker: '2.8', title: "价格上限与价格下限", sub: "法定价格，及其代价",
    body: `
      <p class="lede"><b>价格上限</b>是法定的最高价格；<b>价格下限</b>是法定的最低价格。只有当它们<b>起约束作用</b>时才有意义：上限低于均衡价格，下限高于均衡价格。</p>
      <p>上限为 ${usd(M.CTL.ceil)}（租金管制就是一例）：需求量 ${CE.Qd}，供给量 ${CE.Qs}，<b>短缺</b> ${CE.Qd - CE.Qs}。只能售出 ${CE.Q} 千片，因为不能强迫卖者多卖。</p>
      <p>下限为 ${usd(M.CTL.floor)}（最低工资就是一例，在劳动市场上）：供给量 ${FL.Qs}，需求量 ${FL.Qd}，<b>过剩</b> ${FL.Qs - FL.Qd}。只买了 ${FL.Q} 千。</p>
      ${surpTable([["没有控制", M.CS0, M.PS0, '–', 0], [`ceiling ${usd(M.CTL.ceil)}`, CE.cs, CE.ps, '–', CE.dwl], [`floor ${usd(M.CTL.floor)}`, FL.cs, FL.ps, '–', FL.dwl]])}
      <p>上限使仍然买到披萨的买者受益（消费者剩余从 $${M.CS0} 千上升到 $${g(CE.cs)} 千），代价由卖者承担，而 ${CE.Q} 与 ${E0.Q} 千之间的披萨片丧失了：无谓损失 $${g(CE.dwl)} 千。下限使剩余向相反方向转移，并损失 $${g(FL.dwl)} 千。（表格假设披萨片给了评价最高的买者；排队和运气会使上限的代价更高。）</p>
      <p>在已经生产有效率数量的市场上，价格控制、数量控制、税收或补贴只会<b>降低</b>配置效率。无谓损失就是这种损失，由买者和卖者共同承担。</p>`,
    cam: cam1('control'), lit: 'ctlgap', look: {}, scene: 'control',
    fig: "先是上限，再是下限",
  },
  {
    kicker: '2.8', title: "税收", sub: "从量税及其无谓损失",
    body: `
      <p class="lede"><b>从量</b>（消费）<b>税</b>在买者支付的价格与卖者所得的价格之间打入一个楔子。税收改变激励：这里它们使供给移动。</p>
      <p>对卖者每片征税 ${usd(M.TAX.t)}。要供应任何数量，他们现在都多需要 ${usd(M.TAX.t)}，所以供给按税额<b>上</b>移。新的均衡在移动后的曲线与需求相交处：</p>
      <ul>
        <li>数量从 ${E0.Q} 降到 ${g(TX.Q)} 千；</li>
        <li>买者支付 <i>P</i><sub>b</sub> = ${usd(TX.Pb)}，从需求上读出；</li>
        <li>卖者所得 <i>P</i><sub>s</sub> = ${usd(TX.Pb)} − ${usd(M.TAX.t)} = ${usd(TX.Ps)}，从原来的供给上读出。</li>
      </ul>
      <p><b>税收收入</b> = 税 × 数量 = ${usd(M.TAX.t)} × ${g(TX.Q)} 千 = $${g(TX.gov)} 千，即两个价格之间的矩形。红色三角形是无谓损失：½ × ${M.TAX.t} × (${E0.Q} − ${g(TX.Q)}) = $${g(TX.dwl)} 千。</p>
      ${surpTable([["不征税", M.CS0, M.PS0, '–', 0], [`tax ${usd(M.TAX.t)}`, TX.cs, TX.ps, `+$${g(TX.gov)}`, TX.dwl]])}
      <p>验证一下：${g(TX.cs)} + ${g(TX.ps)} + ${g(TX.gov)} + ${g(TX.dwl)} = ${g(TX.cs + TX.ps + TX.gov + TX.dwl)}，即原来的总剩余。买者和卖者的损失多于政府所收。</p>
      <p>如果改为对买者征税，则需求下移 ${usd(M.TAX.t)}，数量相同、两个价格相同、各块面积也相同。谁来开支票，并不决定谁来付钱。</p>`,
    cam: cam1('tax'), lit: 'taxs', look: {}, scene: 'tax',
    fig: "楔子",
  },
  {
    kicker: '2.8', title: "税负归宿", sub: "弹性较小的一方付得更多",
    body: `
      <p class="lede">税的<b>归宿</b>，即由谁承担，取决于需求和供给的弹性。对价格反应较小的一方，即弹性较小的一方，承担更多的税。</p>
      <p>在披萨市场上，对于 ${usd(M.TAX.t)} 的税，买者多付 ${usd(TX.Pb - E0.P)}（${usd(E0.P)} → ${usd(TX.Pb)}），卖者少得 ${usd(E0.P - TX.Ps)}（${usd(E0.P)} → ${usd(TX.Ps)}）。这里供给是更平缓、弹性更大的曲线，所以买者承担更大的份额。</p>
      <p>图中对从同一点出发的两个市场征收同样的 ${usd(M.INCID.t)} 税：</p>
      <ul>
        <li><b>缺乏弹性的需求</b>（左）：买者几乎没有替代品，继续购买。他们承担其中的 ${usd(M.INC_EQ[0].Pb - E0.P)}；卖者承担 ${usd(E0.P - M.INC_EQ[0].Ps)}。</li>
        <li><b>有弹性的需求</b>（右）：买者很容易转向别处，而无法转向的卖者承担 ${usd(E0.P - M.INC_EQ[1].Ps)}；买者承担 ${usd(M.INC_EQ[1].Pb - E0.P)}。</li>
      </ul>
      <p>在极端情况下，完全无弹性的需求把全部税负放在买者身上，完全无弹性的供给把全部税负放在卖者身上；两种情形下数量都不下降，<b>没有无谓损失</b>。这就是政府对汽油和香烟这样的商品征税的原因：缺乏弹性的需求使收入增加而损失的交易很少。</p>
      <p>补贴的分配方式相同：弹性较小的一方得到更多的好处。</p>`,
    cam: { target: [ST.incid - 0.7, 0.2, 0], az: -3, el: 3, dist: 37 }, lit: 'shares', look: {}, scene: 'incid',
    fig: "同样的税，两种分摊方式",
  },
  {
    kicker: '2.8', title: "补贴与配额", sub: "太多，和太少",
    body: `
      <p class="lede"><b>从量补贴</b>对每个单位向卖者付款，使供给按补贴额下移（右移）。<b>配额</b>限制可以出售的数量。</p>
      <p>每片补贴 ${usd(M.SUBQ.s)}：数量上升到 ${g(SB.Q)} 千，买者支付 ${usd(SB.Pb)}，卖者收到 ${usd(SB.Ps)}。政府花费 ${usd(M.SUBQ.s)} × ${g(SB.Q)} = $${g(-SB.gov)} 千，这是政策的成本，就像税收收入是收益一样。</p>
      <p>消费者剩余上升到 $${g(SB.cs)}，生产者剩余上升到 $${g(SB.ps)} 千：合计多了 $${g(SB.cs + SB.ps - M.TS0)} 千，少于花掉的 $${g(-SB.gov)} 千。差额 $${g(SB.dwl)} 千就是无谓损失：${E0.Q} 之外的披萨片，生产成本高于买者对它们的评价。</p>
      <p>配额为 ${M.SUBQ.quota} 千片：买者把价格抬到 ${usd(QT.Pb)}，在这个价格下他们只想要 ${QT.Q}；卖者愿意以 ${usd(QT.Ps)} 供应那么多。差额乘以数量，$${g(QT.rent)} 千，作为<b>配额租金</b>归持有出售权的人。无谓损失是 $${g(QT.dwl)} 千，与 ${usd(M.TAX.t)} 税的相同，因为它削减的是同样的披萨片。</p>
      ${surpTable([['subsidy', SB.cs, SB.ps, `−$${g(-SB.gov)}`, SB.dwl], ['quota', QT.cs, QT.ps, '–', QT.dwl]])}
      <p>AP 考试会问配额对数量、价格和剩余有什么影响；不要求你画出它的图。</p>`,
    cam: cam1('subq'), lit: 'sub', look: {}, scene: 'subq',
    fig: "先是补贴，再是配额",
  },
  {
    kicker: '2.9', title: "国际贸易", sub: "世界价格、进口与出口",
    body: `
      <p class="lede">向贸易开放后，一个小国把<b>世界价格</b>当作既定：它可以按这个价格买卖任意数量。国内需求量与供给量之间的缺口由贸易填补。</p>
      <p>在封闭的情况下，披萨市场稳定在 ${usd(E0.P)}。现在世界价格是 ${usd(M.TRD.pw)}，低于它：国内价格降到 ${usd(M.TRD.pw)}。买者想要 ${FR.Qd} 千，国内卖者只生产 ${FR.Qs}，<b>进口</b>为 ${FR.imp} 千。</p>
      <p>如果世界价格是 ${usd(M.TRD.hi)}，高于 ${usd(E0.P)}，价格升到那个水平：国内卖者生产 ${EX.Qs}，买者买 ${EX.Qd}，这个国家<b>出口</b> ${-EX.imp}。</p>
      ${surpTable([['closed', M.CS0, M.PS0, '–', '–'], [`${usd(M.TRD.pw)} 时的进口`, FR.cs, FR.ps, '–', '–'], [`${usd(M.TRD.hi)} 时的出口`, EX.cs, EX.ps, '–', '–']])}
      <p>进口时，买者的所得多于国内卖者的损失：总剩余从 $${M.TS0} 千升到 $${g(FR.ts)} 千。出口时，卖者的所得多于买者的损失：$${g(EX.ts)} 千。无论哪种情况，作为整体的国家都获益，尽管市场的一方受损。这就是贸易政策引发争论的原因。</p>`,
    cam: cam1('trade'), lit: 'imports', look: {}, scene: 'trade',
    fig: "进口、关税、出口",
  },
  {
    kicker: '2.9', title: "关税与配额", sub: "保护国内卖者，代价高昂",
    body: `
      <p class="lede"><b>关税</b>是对进口品征的税；进口<b>配额</b>是对进口数量的限制。两者都抬高国内价格，帮助国内卖者，而使买者付出的代价大于帮助。</p>
      <p>对 ${usd(M.TRD.pw)} 的世界价格征收 ${usd(M.TRD.tariff)} 的关税，使国内价格升到 ${usd(tariffP)}。国内产量从 ${FR.Qs} 增加到 ${TF.Qs}；消费量从 ${FR.Qd} 降到 ${TF.Qd}；进口从 ${FR.imp} 降到 ${TF.imp}。</p>
      ${surpTable([["自由贸易", FR.cs, FR.ps, '–', '–'], [`tariff ${usd(M.TRD.tariff)}`, TF.cs, TF.ps, `+$${g(TF.gov)}`, M.TARIFF_DWL]])}
      <ul>
        <li>消费者剩余减少 $${g(FR.cs - TF.cs)} 千。</li>
        <li>生产者剩余增加 $${g(TF.ps - FR.ps)} 千。</li>
        <li>政府收取 ${usd(M.TRD.tariff)} × ${TF.imp} 进口 = $${g(TF.gov)} 千。</li>
        <li>两个红色三角形丢失了：$${g(dwlMake)} 千来自在国内生产成本高于世界价格的披萨片，$${g(dwlBuy)} 千来自买者不再购买的披萨片。无谓损失 $${g(M.TARIFF_DWL)} 千。</li>
      </ul>
      <p>${TF.imp} 千的进口配额会把价格抬高到同样的 ${usd(tariffP)}，数量以及消费者剩余和总剩余的变化也相同。区别是：$${g(TF.gov)} 千的矩形不归政府，而归持有进口许可证的人。</p>`,
    cam: cam1('trade', 4, 5), lit: 'tariff', look: {}, scene: 'trade',
    fig: "关税的代价",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const demP = s => M.demP(M.clk(s, 'demand'));
const sup = s => M.supAt(M.clk(s, 'supply'));
const ped = s => M.pedAt(M.clk(s, 'ped'));
const trp = s => M.trP(M.clk(s, 'tr'));
const sq = s => M.surpQ(M.clk(s, 'surplus'));
const eq = s => M.effQ(M.clk(s, 'eff'));
const ctl = s => M.control(M.ctlAt(M.clk(s, 'control')).P);
const tw = s => M.wedge(M.TAX.t * M.taxG(M.clk(s, 'tax')));
const trd = s => { const t = M.trdAt(M.clk(s, 'trade')); return M.open(t.P, t.pw); };
const chgFacts = i => s => { const e = M.chgAt(M.clk(s, 'change'), i); return [["P* 处的供给弹性", g(M.CHG_PES[i])], ["现在的价格", usd(e.P)], ["终于", `${usd(M.CHG_EQ[i].P)}，${g(M.CHG_EQ[i].Q)} 千`]]; };
export const PLATES = {
  groups: { text: `两组买者，各有自己的需求：${G[0].name}（Qd = ${G[0].a} − ${G[0].b}P）和 ${G[1].name}（Qd = ${G[1].a} − ${G[1].b}P）。`, facts: s => G.map((x, i) => [x.name, `${M.qg(i, demP(s)).toFixed(0)} thousand`]) },
  mdemand: { text: `市场需求：在每个价格下，各组数量之和。Qd = ${MK.a} − ${MK.b}P。`, facts: s => [['price', usd(demP(s))], ["需求量", `${M.qd(demP(s)).toFixed(0)} thousand`]] },
  sum: { text: "横向加总：固定价格，把数量横向相加。红色是学生的数量，蓝色是上班族的。", facts: s => [['price', usd(demP(s))], ['sum', `${M.qg(0, demP(s)).toFixed(0)} + ${M.qg(1, demP(s)).toFixed(0)} = ${M.qd(demP(s)).toFixed(0)}`]] },
  d0: { text: "披萨片的原始需求。", facts: () => [[`at ${usd(E0.P)}`, `${E0.Q} thousand`]] },
  d1: { text: "决定因素变化后的需求：偏好、收入、相关商品的价格、预期或买者数量。", facts: s => { const e = M.dshAt(M.clk(s, 'dshift')); return [['cause', M.DSH.cases[e.k][1]], ["移动了", `${e.sh.toFixed(0)} thousand`]]; } },
  atp: { text: `${usd(E0.P)} 时的需求量：价格没有变；是需求变了。`, facts: s => [[`at ${usd(E0.P)}`, `${M.qd(E0.P, M.dshAt(M.clk(s, 'dshift')).sh).toFixed(0)} thousand`]] },
  s0: { text: `原始供给：Qs = ${MK.d}P − ${-MK.c}。`, facts: () => supP.map(p => [usd(p), `${M.qs(p)} thousand`]) },
  s1: { text: "决定因素变化后的供给：投入品价格、技术、卖者数量、税收和补贴、其他商品的价格或预期。", facts: s => [["移动了", `${sup(s).shift.toFixed(0)} thousand`]] },
  spt: { text: "价格与供给量:供给曲线上的一个点。", facts: s => [['price', usd(sup(s).P)], ["供给量", `${M.qs(sup(s).P, sup(s).shift).toFixed(0)} thousand`]] },
  elastic: { text: `一条直线形需求线的上半部分：在 ${usd(M.PUNIT)} 之上，需求有弹性。`, facts: () => [[`$${b1} → $${b2}`, `|E| = ${g(M.PED_E[2])}`]] },
  inelastic: { text: `下半部分：在 ${usd(M.PUNIT)} 之下，需求缺乏弹性，尽管斜率相同。`, facts: () => [[`$${a1} → $${a2}`, `|E| = ${g(M.PED_E[0])}`]] },
  unit: { text: "一条直线形需求线的中点，那里需求是单位弹性，总收益最大。", facts: () => [['price', usd(M.PUNIT)], ['quantity', `${M.qd(M.PUNIT)} thousand`], ["总收益", `$${M.TRMAX} 千`]] },
  step: { text: "价格上涨 $1，用中点公式度量：数量的变化除以平均数量，再除以价格的变化除以平均价格。", facts: s => { const e = ped(s); return [['price', `$${e.P1} → $${e.P2}`], ['quantity', `${M.qd(e.P1)} → ${M.qd(e.P2)}`], ['|E|', `${g(M.PED_E[e.k])}: ${M.ELAS(M.PED_E[e.k])}`]]; } },
  trd: { text: `披萨片的需求：Qd = ${MK.a} − ${MK.b}P。`, facts: s => [['price', usd(trp(s))], ['quantity', `${M.qd(trp(s)).toFixed(0)} thousand`]] },
  trrect: { text: "总收益，价格之下延伸到售出数量的矩形：价格 × 数量。", facts: s => [["P × Q", `${usd(trp(s))} × ${M.qd(trp(s)).toFixed(0)}`], ['TR', `$${M.TR(trp(s)).toFixed(0)} 千`]] },
  trcurve: { text: "每个数量下的总收益：在有弹性的区段上升，在需求为单位弹性处达到顶点，在缺乏弹性的区段下降。", facts: s => [["现在的 TR", `$${M.TR(trp(s)).toFixed(0)} 千`], ['maximum', `${usd(M.PUNIT)} 时 $${M.TRMAX} 千`]] },
  unitray: { text: "过原点的一条直线：沿着它，供给量与价格成比例变化。处处是单位弹性。", facts: () => [['elasticity', '1']] },
  pivot: { text: "绕一点转动的供给线。越陡，在该点的弹性越小；垂直是完全无弹性，水平是完全有弹性。", facts: s => { const e = M.pesAt(M.clk(s, 'pes')).e; return [["该点的 Es", e === Infinity ? '∞' : g(e)]]; } },
  pespt: { text: "测量每条供给线弹性的那个点。", facts: () => [['Q', `${E0.Q} thousand`], ['P', usd(E0.P)], ["这里披萨市场自己的供给", g(M.PES_MKT)]] },
  income: { text: `一项假想调查中，收入上升 ${M.INC.dI}% 之后的收入弹性。为正：正常品。为负：低档品。大于 1：奢侈品。`, facts: () => M.INC.goods.map(([n], i) => [n, g(M.INC_E[i])]) },
  cross: { text: `${M.CROSS.of}价格上涨 ${M.CROSS.dP}% 之后的交叉价格弹性。为正：替代品。为负：互补品。为零：无关。`, facts: () => M.CROSS.goods.map(([n], i) => [n, g(M.CROSS_E[i])]) },
  mkt: { text: `披萨片的需求（Qd = ${MK.a} − ${MK.b}P）和供给（Qs = ${MK.d}P − ${-MK.c}）。`, facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  cs: { text: "消费者剩余：对每一片，买者愿意付的最高价（需求的高度）减去价格。红线是一片的。", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["对买者的价值", usd(M.pd(sq(s)))], ["到目前为止的 CS", `$${M.csAt(sq(s), E0.P).toFixed(0)} 千`], ["总共", `$${M.CS0} 千`]] },
  ps: { text: "生产者剩余：对每一片，价格减去卖者愿意接受的最低价（供给的高度）。蓝线是一片的。", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["对卖者的成本", usd(M.ps(sq(s)))], ["到目前为止的 PS", `$${M.psAt(sq(s), E0.P).toFixed(0)} 千`], ["总共", `$${M.PS0} 千`]] },
  eqpt: { text: "均衡：需求量等于供给量，市场出清。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  effmkt: { text: "把需求看作边际效益，把供给看作边际成本。", facts: () => [["MB = MC 在", `${E0.Q} thousand`]] },
  ts: { text: "总剩余：消费者剩余加生产者剩余，即所有成交的披萨片上两条曲线之间的差额。", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["总剩余", `$${M.tsAt(eq(s)).toFixed(0)} 千`], ["可能的最大值", `$${M.TS0} 千`]] },
  dwl: { text: "无谓损失：没有人得到的剩余，来自成交的披萨片少于 Q*（在它左侧）或多于 Q*（在右侧）。", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["无谓损失", `$${(M.TS0 - M.tsAt(eq(s))).toFixed(0)} 千`]] },
  qline: { text: "成交数量，从均衡处移开再移回。", facts: s => [['Q', `${eq(s).toFixed(0)} thousand`]] },
  shortage: { text: `需求增加 ${M.CHG.by} 千之后，此前价格下的短缺：买者抬高价格而使短缺消失。`, facts: s => [0, 1].map(i => { const e = M.chgAt(M.clk(s, 'change'), i); return [i ? "缺乏弹性的供给" : "有弹性的供给", `${usd(e.P)} 时短缺 ${Math.max(0, e.Qd - e.Qs).toFixed(0)}`]; }) },
  chg0: { text: "供给有弹性的市场：卖者很容易扩大产出，所以需求上升使数量大增、价格小涨。", facts: chgFacts(0) },
  chg1: { text: "供给缺乏弹性的市场：产出很难扩大，所以需求上升使价格大涨、数量小增。", facts: chgFacts(1) },
  ctlmkt: { text: "披萨片的需求和供给。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  ctlsurp: { text: "在法定价格下仍然成交的披萨片上的消费者（蓝色）剩余和生产者（灰色）剩余。", facts: s => [['CS', `$${g(ctl(s).cs)} 千`], ['PS', `$${g(ctl(s).ps)} 千`]] },
  ctldwl: { text: "无谓损失：买者评价高于成本、却因法定价格而无法成交的披萨片。", facts: s => [['DWL', `$${g(ctl(s).dwl)} 千`]] },
  ctl: { text: "法定价格：先是低于 P* 的上限（起约束作用），再是高于它的下限（起约束作用）。", facts: s => [['price', usd(ctl(s).P)], ["需求量", g(ctl(s).Qd)], ["供给量", g(ctl(s).Qs)]] },
  ctlgap: { text: "法定价格使之持续存在的缺口：上限下是短缺，下限上是过剩。价格无法移动来弥合它。", facts: s => { const c = ctl(s), d = c.Qd - c.Qs; return [[d > 0 ? 'shortage' : d < 0 ? 'surplus' : 'gap', `${g(Math.abs(d))} thousand`]]; } },
  taxmkt: { text: "征税之前的需求和供给。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  taxs: { text: `供给加上税：卖者供应每个数量所需的价格，再加 ${usd(M.TAX.t)}。`, facts: s => { const w = tw(s); return [["现在的税", usd(w.t)], ["买者支付", usd(w.Pb)], ["卖者所得", usd(w.Ps)], ['quantity', `${g(w.Q)} thousand`]]; } },
  taxsurp: { text: "征税之后买者（蓝色）和卖者（灰色）保留的部分。", facts: s => [['CS', `$${g(tw(s).cs)} 千`], ['PS', `$${g(tw(s).ps)} 千`]] },
  taxrev: { text: "税收收入：税乘以仍然售出的数量，位于买者支付的价格和卖者所得的价格之间。", facts: s => [['revenue', `$${g(tw(s).gov)} 千`]] },
  taxdwl: { text: "无谓损失：被税阻止的交易，对买者的价值高于对卖者的成本。", facts: s => [['DWL', `$${g(tw(s).dwl)} 千`]] },
  shares: { text: "税分为买者支付的上升（红色）和卖者所得的下降（蓝色）。弹性较小的一方承担更多。", facts: () => M.INCID.cases.map((c, i) => [c.name, `买者 ${usd(M.INC_EQ[i].Pb - E0.P)}，卖者 ${usd(E0.P - M.INC_EQ[i].Ps)}`]) },
  inc0: { text: "陡峭的需求：价格上升时买者几乎不减少购买。", facts: () => [["买者支付", usd(M.INC_EQ[0].Pb)], ["卖者所得", usd(M.INC_EQ[0].Ps)]] },
  inc1: { text: "平缓的需求：买者大幅减少购买，所以他们支付的价格几乎不上升。", facts: () => [["买者支付", usd(M.INC_EQ[1].Pb)], ["卖者所得", usd(M.INC_EQ[1].Ps)]] },
  sqmkt: { text: "披萨片的需求和供给。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  sub: { text: `每片补贴 ${usd(M.SUBQ.s)}：供给按此下移。深色矩形是政府支付的数额。`, facts: () => [['quantity', `${g(SB.Q)} thousand`], ["买者支付", usd(SB.Pb)], ["卖者所得", usd(SB.Ps)], ['cost', `$${g(-SB.gov)} 千`]] },
  quota: { text: `${M.SUBQ.quota} 千片的配额。深色矩形是配额租金，归有权出售的人。`, facts: () => [["买者支付", usd(QT.Pb)], ["卖者愿意接受", usd(QT.Ps)], ["配额租金", `$${g(QT.rent)} 千`]] },
  sqdwl: { text: "无谓损失：有补贴时，是生产成本高于买者评价的披萨片；有配额时，是值得生产却没有生产的披萨片。", facts: () => [['subsidy', `$${g(SB.dwl)} 千`], ['quota', `$${g(QT.dwl)} 千`]] },
  trdmkt: { text: "贸易之前的国内需求和供给。", facts: () => [["封闭时的 P*", usd(E0.P)], ["封闭时的 Q*", `${E0.Q} thousand`]] },
  world: { text: "世界价格：小国把它当作既定。有关税时，国内价格是世界价格加关税。", facts: s => { const t = M.trdAt(M.clk(s, 'trade')); return [["世界价格", usd(t.pw)], ["国内价格", usd(t.P)]]; } },
  tsurp: { text: "现价下国内消费者（蓝色）和生产者（灰色）剩余。", facts: s => [['CS', `$${g(trd(s).cs)} 千`], ['PS', `$${g(trd(s).ps)} 千`]] },
  imports: { text: "在世界价格下，国内需求量与供给量之间的缺口：低于封闭市场价格时是进口，高于它时是出口。", facts: s => { const o = trd(s); return [["需求量", g(o.Qd)], ["供给量", g(o.Qs)], [o.imp >= 0 ? 'imports' : 'exports', g(Math.abs(o.imp))]]; } },
  tariff: { text: "关税收入的矩形，以及它的两个无谓损失三角形。", facts: () => [['revenue', `$${g(TF.gov)} 千`], ["DWL，生产", `$${g(dwlMake)} 千`], ["DWL，消费", `$${g(dwlBuy)} 千`]] },
};
