// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.E, YF = E.YF, P0 = E.P0;
const n0 = v => Math.abs(v) < 1e-9 ? '0' : (v < 0 ? '−' : '') + Math.abs(v).toFixed(0);
const n1 = v => (v < 0 ? '−' : '') + (+Math.abs(v).toFixed(1)).toString();
const LO = M.LOW, HI = M.HIGH, ST2 = M.STAG, BOON = M.BOON, LR2 = M.LR2, B2 = M.BOOM2;
const KS = M.KS.toFixed(0), KT = n0(M.KT), MPC = M.MPC.toFixed(1), MPS = M.MPS.toFixed(1);
const D = p => M.demand(p);
// real GDP demanded at three price levels, part by part
const demandTable = `<table class="data"><tr><th>价格水平</th><th>C</th><th>I</th><th>G</th><th>NX</th><th>需求的实际 GDP</th></tr>
  ${[M.WHY.lo, P0, M.WHY.hi].map(p => `<tr><td>${p}</td><td>${D(p).C.toFixed(0)}</td><td>${D(p).I.toFixed(0)}</td><td>${D(p).G}</td><td>${D(p).NX.toFixed(1)}</td><td>${M.yOf(p).toFixed(0)}</td></tr>`).join('')}</table>`;
const rounds = (r, k) => Array.from({ length: k }, (_, i) => n1(r(i))).join(' + ');

export const PAGES = [
  {
    kicker: "第 3 章", title: "国民收入与价格决定", sub: "总需求与总供给",
    body: `
      <p class="lede">是什么决定了一个经济体的总产出和价格水平?又是什么把它们拉离应处的位置?</p>
      <p><b>AD–AS 模型</b>用一张图上的三条曲线来回答:纵轴是<b>价格水平</b>,横轴是<b>实际 GDP</b>。<b>总需求</b>(AD)是在每个价格水平下所有人合在一起想购买的量;<b>短期总供给</b>(SRAS)是在工资固定时,企业在每个价格水平下的产量;<b>长期总供给</b>(LRAS)立在<b>充分就业产出</b>处。</p>
      <p>图中是一个假设的经济体,充分就业产出为 $${YF} 十亿。支出下降,AD 向左移动:均衡点沿 SRAS 下滑到 $${LO.y} 十亿,红色部分是 $${n0(-LO.gap)} 十亿的<b>衰退缺口</b>。支出回升后又过头:产出升过充分就业水平,达到 $${HI.y} 十亿,这是<b>通胀缺口</b>。</p>
      <p>本章先分别构建每条曲线(3.1–3.4),再把它们合在一起(3.5–3.6),说明经济如何在长期中自行弥合缺口(3.7),以及政府支出和税收如何能更快地弥合缺口(3.8–3.9)。考试中你画得最多的就是这张图。</p>`,
    cam: { target: [ST.open + 0.4, 0.1, 0], az: -16, el: 9, dist: 34 }, lit: 'gap', look: {}, scene: 'open',
    fig: "总需求与总供给",
  },
  {
    kicker: '3.1', title: "总需求", sub: "为什么曲线向下倾斜",
    body: `
      <p class="lede"><b>总需求</b>是在每个价格水平下,家庭、企业、政府和国外愿意购买的实际 GDP 的总量:<i>C</i> + <i>I</i> + <i>G</i> + <i>NX</i>。</p>
      <p>AD 向右下方倾斜,但原因与单个商品的需求不同:不存在<i>所有东西</i>的更便宜的替代品。有三种效应使整体价格水平上升时支出下降:</p>
      <ul>
        <li><b>实际财富效应。</b>价格水平上升,人们的货币和储蓄能买到的东西减少,于是消费减少(<i>C</i> 下降)。</li>
        <li><b>利率效应。</b>价格更高时,同样的购买需要更多货币;人们借入更多、贷出更少,利率上升,对利率敏感的支出下降(主要是 <i>I</i>)。</li>
        <li><b>汇率效应</b>(国外购买效应)。本国商品相对外国商品变贵,出口下降,进口上升(<i>NX</i> 下降)。</li>
      </ul>
      <p>在这个假设的经济中(单位:十亿美元):</p>
      ${demandTable}
      <p>红点沿着 AD 滑动:价格水平的变化是<b>沿着</b> AD 的移动,而不是 AD 的移动(平移)。</p>`,
    cam: { target: [ST.why + 0.2, -0.6, 0], az: -8, el: 6, dist: 40 }, lit: 'spend', look: {}, scene: 'why',
    fig: "支出随价格水平而变",
  },
  {
    kicker: '3.1', title: "什么会使总需求移动", sub: "每个价格水平下支出的变化",
    body: `
      <p class="lede">当 <i>C</i>、<i>I</i>、<i>G</i> 或 <i>NX</i> 因价格水平以外的任何原因变化时,AD 会<b>移动</b>。</p>
      <ul>
        <li><b>消费</b>:家庭财富(股票和房价)、消费者信心与预期、家庭债务、个人所得税和转移支付。</li>
        <li><b>投资</b>:利率(由货币市场决定,第 4 章)、企业信心与预期利润、企业税收、新技术、企业有多少闲置产能。</li>
        <li><b>政府购买</b>:各级政府在商品和服务上的支出。</li>
        <li><b>净出口</b>:国外收入(更富裕的贸易伙伴会购买我们更多的出口品)、汇率(美元走强会降低 <i>NX</i>)、偏好。</li>
      </ul>
      <p>在每个价格水平上支出增加,AD 向<b>右</b>移动;支出减少,则向<b>左</b>移动。图中 AD 向两边各移动 $${M.SHIFT} 十亿:向左,如信心下降削减了消费和投资;向右,如支出繁荣。</p>
      <p>注意方向用词:美元走强是 AD 的<i>减少</i>;利率降低是 AD 的<i>增加</i>。</p>
    `,
    cam: { target: [ST.open + 0.6, 0.1, 0], az: -4, el: 4, dist: 30 }, lit: 'ad', look: {}, scene: 'open',
    fig: "AD 向左移,也向右移",
  },
  {
    kicker: '3.2', title: "支出乘数", sub: "一美元的新支出变成若干美元的收入",
    body: `
      <p class="lede">新的支出就是某人的收入。他们花掉其中一部分,这又成为另一个人的收入,如此继续:总支出增加的量是最初变化的若干倍。</p>
      <p><b>边际消费倾向</b> MPC = Δ<i>C</i>/Δ<i>DI</i>,是每增加一美元可支配收入中用于支出的比例;<b>边际储蓄倾向</b> MPS 是用于储蓄的比例。每多出的一美元不是花掉就是存起来,所以 MPC + MPS = 1。</p>
      <p>设 MPC = ${MPC},政府多购买 $${M.DG} 十亿。各轮支出在图中用柱形表示:</p>
      <p class="data">${rounds(M.roundG, 5)} + …</p>
      <p>每一轮都是上一轮的 ${MPC}。全部叠加起来,总量趋近于</p>
      <div class="eq">Δ实际 GDP = Δ<i>G</i> × 1/(1 − MPC) = ${M.DG} × ${KS} = ${M.DY_G.toFixed(0)}</div>
      <p><b>支出乘数</b>为 1/(1 − MPC) = 1/MPS = ${KS}。它适用于任何最初的支出变化:投资、消费或净出口,而不只是 <i>G</i>。MPC 越大,后续各轮越大,乘数也越大。</p>
      <p>乘数给出 AD 的平移量:即价格水平不变时实际 GDP 的变化。它是实际 GDP 能发生的<i>最大</i>变化(3.8)。</p>`,
    cam: { target: [ST.mult - 7.2, 0.2, 0], az: -6, el: 6, dist: 30 }, lit: 'gspend', look: {}, scene: 'mult',
    fig: "每一轮是上一轮的 MPC 倍",
  },
  {
    kicker: '3.2', title: "税收乘数与平衡预算乘数", sub: "税收变动的起点要小一轮",
    body: `
      <p class="lede">减税提高的是可支配收入,而不是支出。家庭在第一轮开始前会先储蓄一部分,所以它的乘数较小。</p>
      <p>减税 $${M.DT} 十亿,MPC = ${MPC}:家庭支出 ${MPC} × ${M.DT} = $${(M.MPC * M.DT).toFixed(0)} 十亿,储蓄 $${(M.MPS * M.DT).toFixed(0)} 十亿(灰色)。此后各轮同前,所以总量为 ${(M.MPC * M.DT).toFixed(0)} × ${KS} = $${M.DY_T.toFixed(0)} 十亿。</p>
      <div class="eq">税收乘数 = −MPC/(1 − MPC) = −MPC/MPS = −${MPC}/${MPS} = ${KT}</div>
      <p>它是负数:<i>增税</i>会降低实际 GDP。它的绝对值总是比支出乘数小 1(${KS} 对 ${n0(-M.KT)})。<b>转移支付</b>(失业救济、社会保障)的变化与税收变化相似,只是符号相反:转移支付增加 $${M.DT} 十亿,使实际 GDP 增加 $${M.DY_T.toFixed(0)} 十亿。</p>
      <p><b>平衡预算。</b>同时将 <i>G</i> 和税收都增加 $${M.DG} 十亿:支出带来 +${M.DY_G.toFixed(0)},税收带来 −${M.DY_T.toFixed(0)},所以实际 GDP 增加 $${M.DY_BB.toFixed(0)} 十亿,恰好等于 <i>G</i> 的变化。<b>平衡预算乘数</b>为 1。</p>`,
    cam: { target: [ST.mult + 5.6, 0.2, 0], az: 3, el: 6, dist: 44 }, lit: 'taxcut', look: {}, scene: 'mult',
    fig: "减税,其中一部分被储蓄",
  },
  {
    kicker: '3.3', title: "短期总供给", sub: "工资粘性使曲线向上倾斜",
    body: `
      <p class="lede"><b>短期总供给</b>是在某些投入价格(尤其是名义工资)固定的时期内,企业在每个价格水平下生产的实际 GDP 的量。</p>
      <p>工资由合同确定,变化缓慢:它们具有<b>黏性</b>。当价格水平从 ${P0} 升至 ${M.SR.hi} 时,企业卖出的价格更高,而名义工资仍为 ${M.W0}。每单位产品利润更高,劳动力相对其产出也更便宜(<b>实际工资</b>降至 ${M.realW(M.SR.hi).toFixed(1)}),所以企业雇用更多工人、生产更多:$${M.srY(M.SR.hi).toFixed(0)} 十亿,而不是 $${YF} 十亿。价格下降时则相反。</p>
      <p>当生产每一产出水平的成本发生变化时,SRAS <b>平移</b>:</p>
      <ul>
        <li><b>投入价格</b>:名义工资、能源、原材料。成本上升使 SRAS 左移。</li>
        <li><b>生产率</b>:每个工人产出更多,单位成本降低;SRAS 右移。</li>
        <li><b>通胀预期</b>:如果工人预期价格上涨,就会要求更高的工资;SRAS 左移。</li>
        <li><b>政府对生产者的行动</b>:企业税和管制(左移),补贴(右移)。</li>
      </ul>
      <p>突然的移动是<b>供给冲击</b>(3.6)。曲线向左移动是 SRAS 的<i>减少</i>,尽管曲线看起来更高。</p>`,
    cam: { target: [ST.sras + 0.2, 0.1, 0], az: -6, el: 6, dist: 42 }, lit: 'wages', look: {}, scene: 'sras',
    fig: "价格在变,工资不动",
  },
  {
    kicker: '3.4', title: "长期总供给", sub: "在充分就业产出处垂直",
    body: `
      <p class="lede">在长期,包括工资在内的所有价格都有时间调整。此时价格水平不再改变产量:<b>LRAS</b> 是一条垂直线。</p>
      <p>它的位置是<b>充分就业产出</b>(潜在产出,<i>Y</i><sub>F</sub>):失业率处于<b>自然失业率</b>时,经济凭借其资源和技术所能生产的产出。这里是 $${YF} 十亿。把每种价格和每种工资都翻倍,企业也没有理由多生产。</p>
      <p>LRAS 与<b>生产可能性曲线</b>(第 1 章)说的是同一件事。PPC 上的点充分利用了所有资源:产出位于 LRAS 上。PPC 内部的点有资源闲置:产出在 LRAS 左侧,即衰退缺口。</p>
      <p>使 PPC 向外移动的因素也使 LRAS 右移:更多或更好的<b>劳动力</b>(人口、教育和培训:人力资本)、更多<b>实物资本</b>、更好的<b>技术</b>、更多<b>自然资源</b>。图中潜在产出增长 ${(100 * M.GROW).toFixed(0)}%,从 $${YF} 增至 $${M.YF2.toFixed(0)} 十亿。这就是<b>经济增长</b>;第 5 章会再讨论它的成因。</p>
      <p>AD 或 SRAS 的变化会改变短期产出;只有经济产能的变化才会使 LRAS 移动。</p>`,
    cam: { target: [ST.lras - 0.2, 0.2, 0], az: -4, el: 5, dist: 50 }, lit: 'growth', look: {}, scene: 'lras',
    fig: "增长:PPC 外移,LRAS 右移",
  },
  {
    kicker: '3.5', title: "AD–AS 模型中的均衡", sub: "短期与长期,以及产出缺口",
    body: `
      <p class="lede"><b>短期均衡</b>在 AD 与 SRAS 相交处:它决定价格水平和实际 GDP。当这一点同时位于 LRAS 上时,经济处于<b>长期均衡</b>。</p>
      <p>经济起初处于这一状态:价格水平 ${P0},实际 GDP $${YF} 十亿,失业率处于自然失业率。然后:</p>
      <ul>
        <li>均衡产出<b>低于</b> <i>Y</i><sub>F</sub>:<b>衰退性</b>(负)<b>产出缺口</b>。在 $${LO.y} 十亿时,缺口为 ${LO.y} − ${YF} = −$${n0(-LO.gap)} 十亿,占潜在产出的 ${n0(-100 * LO.gap / YF)}%。失业率高于自然失业率。</li>
        <li>均衡产出<b>高于</b> <i>Y</i><sub>F</sub>:<b>通胀性</b>(正)缺口。在 $${HI.y} 十亿时为 +$${n0(HI.gap)} 十亿。失业率低于自然失业率,价格面临上涨压力。</li>
      </ul>
      <p><b>考试中怎么画。</b>标出坐标轴(价格水平;实际 GDP 或实际产出)、曲线 AD、SRAS 和 LRAS,并在坐标轴上标出均衡价格水平和产出(PL<sub>1</sub>、<i>Y</i><sub>1</sub>),<i>Y</i><sub>F</sub> 标在 LRAS 下方。衰退缺口表现为 <i>Y</i><sub>1</sub> 在 <i>Y</i><sub>F</sub> 左侧;通胀缺口则在右侧。</p>`,
    cam: { target: [ST.open - 0.2, -0.4, 0], az: 8, el: 12, dist: 32 }, lit: 'gap', look: {}, scene: 'open',
    fig: "与充分就业之间的缺口",
  },
  {
    kicker: '3.6', title: "需求冲击", sub: "AD 移动;价格与产出同向变动",
    body: `
      <p class="lede">当 AD 移动时,均衡点沿 SRAS 滑动:价格水平和实际 GDP 向<b>同一</b>方向变动。</p>
      <table class="data"><tr><th></th><th>价格水平</th><th>实际 GDP</th><th>失业率</th></tr>
        <tr><td>AD 左移(支出下降)</td><td>${P0} → ${LO.p}</td><td>${YF} → ${LO.y}</td><td>上升</td></tr>
        <tr><td>AD 右移(支出增加)</td><td>${P0} → ${HI.p}</td><td>${YF} → ${HI.y}</td><td>下降</td></tr></table>
      <p>使价格上涨的 AD 增加称为<b>需求拉动型通货膨胀</b>。请注意,AD 移动了 $${M.SHIFT} billion,而实际 GDP 只增加了 $${n0(HI.gap)} billion:因为 SRAS 向右上方倾斜,多出来的支出有一部分变成了更高的价格。</p>
      <p>回答 AD–AS 题时,要按链条来写:事件 → 哪条曲线、向哪个方向移动 → 新的价格水平、实际 GDP 和失业率。股市崩盘:财富减少 → 消费下降 → AD 左移 → 价格水平下降,实际 GDP 下降,失业率上升。</p>
      <p>在短期内,需求冲击之后通货膨胀与失业向相反方向变动;第 5 章把这一关系画成短期菲利普斯曲线。</p>`,
    cam: { target: [ST.open + 0.2, 0, 0], az: -10, el: 5, dist: 31 }, lit: 'ad', look: {}, scene: 'open',
    fig: "价格与产出,同时变化",
  },
  {
    kicker: '3.6', title: "供给冲击", sub: "SRAS 移动;价格与产出反向变动",
    body: `
      <p class="lede">当 SRAS 移动时,均衡点沿 AD 滑动:价格水平和实际 GDP 向<b>相反</b>方向变动。</p>
      <p><b>负向供给冲击</b>,例如油价飙升,会使各产出水平上的成本上升:SRAS 左移。图中价格水平从 ${P0} 上升到 ${ST2.p},而实际 GDP 降至 $${ST2.y} billion。价格上涨与产出下降同时出现,称为<b>滞胀</b>;这种通货膨胀是<b>成本推动型</b>。</p>
      <p>最著名的例子:阿拉伯国家对美国的石油禁运始于 1973 年 10 月,到 1974 年 1 月,油价已接近原来的四倍。1973 年 11 月至 1975 年 3 月出现衰退,1974 年通货膨胀率达到两位数;1975 年 5 月失业率升至 9.0%。</p>
      <p><b>正向供给冲击</b>(能源更便宜、生产率大幅提高)使 SRAS 右移:价格更低,<i>而且</i>产出更多,这里分别是 ${BOON.p} 和 $${BOON.y} billion。</p>
      <p><b>两条曲线同时移动。</b>如果 AD 右移而 SRAS 左移,价格水平必然上升,但实际 GDP 可能上升也可能下降:取决于哪一个移动幅度更大。当两种效应对某个变量的作用相互冲突时,在没有更多信息的情况下,变化方向是<b>不确定的</b>。</p>`,
    cam: { target: [ST.shock + 0.3, 0.1, 0], az: -12, el: 7, dist: 33 }, lit: 'shsras', look: {}, scene: 'shock',
    fig: "滞胀",
  },
  {
    kicker: '3.7', title: "长期自我调整", sub: "工资调整,经济回到 LRAS",
    body: `
      <p class="lede">如果不加干预,处于缺口中的经济会回到充分就业产出,因为在长期中名义工资和其他投入品价格会调整。</p>
      <p><b>衰退缺口。</b>AD 下降;产出为 $${LO.y} billion,失业率很高。由于许多工人在找工作,名义工资最终会下降。成本降低使 SRAS 右移,直到均衡点回到 LRAS 上:实际 GDP 又回到 $${LR2.y} billion,价格水平更低,为 ${LR2.p}。</p>
      <p><b>通胀缺口。</b>之后 AD 回升:从新的 SRAS 出发,产出超过充分就业水平,达到 $${B2.y} billion。劳动力稀缺,名义工资上升;SRAS 左移,直到产出回到 $${YF} billion,价格水平为 ${P0}。</p>
      <p>无论哪种情况,长期都会落在 LRAS 上。需求冲击会永久改变价格水平,但不改变实际产出。</p>
      <p>问题在于时间。工资下降很慢:工人抵制减薪,合同又要持续数年,所以衰退可能持续很久才会自行结束。这种拖延正是政策干预的理由(3.8)。</p>`,
    cam: { target: [ST.adj + 0.3, 0.1, 0], az: -8, el: 6, dist: 33 }, lit: 'adjsras', look: {}, scene: 'adj',
    fig: "SRAS 滑回 LRAS",
  },
  {
    kicker: '3.8', title: "财政政策", sub: "政府支出与税收,针对缺口调节",
    body: `
      <p class="lede"><b>财政政策</b>是利用政府购买、税收和转移支付来移动 AD。<b>酌情</b>财政政策是通过新立法做出的有意调整:在美国,由国会和总统决定。</p>
      <ul>
        <li><b>扩张性</b>,用于衰退缺口:增加 <i>G</i>、减税、增加转移支付。AD 右移:实际 GDP 上升,失业率下降,价格水平上升。</li>
        <li><b>紧缩性</b>,用于通胀缺口:削减 <i>G</i>、加税、减少转移支付。AD 左移:价格水平下降(或通货膨胀率降低),实际 GDP 下降。</li>
      </ul>
      <p>图中经济起初处于衰退缺口,产出为 $${LO.y} billion。政府购买增加 $${M.POLICY_G.toFixed(0)} billion;乘数为 ${KS},AD 右移 ${KS} × ${M.POLICY_G.toFixed(0)} = $${M.SHIFT} billion,回到充分就业。之后经济繁荣,出现通胀缺口,同样幅度的 <i>G</i> 削减可以将其消除。</p>
      <p>扩张性政策通常会增加政府的<b>预算赤字</b>(支出减去税收收入),或减少盈余;紧缩性政策则相反。</p>`,
    cam: { target: [ST.fis - 0.8, 0.1, 0], az: -8, el: 6, dist: 40 }, lit: 'fisad', look: {}, scene: 'fis',
    fig: "政策使 AD 移到 LRAS",
  },
  {
    kicker: '3.8', title: "变动要多大?", sub: "缺口除以乘数",
    body: `
      <p class="lede">要消除缺口,支出或税收的变动量等于缺口除以相应的乘数。</p>
      <p>衰退缺口为 $${n0(-LO.gap)} billion,MPC = ${MPC}:</p>
      <ul>
        <li><b>用 <i>G</i></b>:${n0(-LO.gap)} ÷ ${KS} = 增加 $${M.GAP_MIN.toFixed(0)} billion。</li>
        <li><b>用税收</b>:${n0(-LO.gap)} ÷ ${n0(-M.KT)} = 减税 $${(-LO.gap / -M.KT).toFixed(0)} billion。需要更大的变动,因为减税中有一部分会被储蓄。</li>
      </ul>
      <p>这些是 AP 考试期望的答案,而且题目常常问<b>最小</b>变动量。这个词很关键:乘数假定价格水平不变。在向右上方倾斜的 SRAS 上,AD 移动的一部分会抬高价格而不是增加产出,所以图中的 AD 必须移动 $${M.SHIFT} billion(Δ<i>G</i> = $${M.POLICY_G.toFixed(0)} billion),才能使实际 GDP 增加 $${n0(-LO.gap)} billion。出于同样的原因,乘数给出的是支出变动引起的实际 GDP 变动的<b>最大</b>值。</p>
      <p><b>时滞</b>会削弱酌情政策的效果:看清缺口、通过法律、支出落实,都需要时间。到那时,缺口可能已经变了。</p>`,
    cam: { target: [ST.fis - 0.6, 0.1, 0], az: 6, el: 6, dist: 42 }, lit: 'gcol', look: {}, scene: 'fis',
    fig: "ΔG 及其带来的移动",
  },
  {
    kicker: '3.9', title: "自动稳定器", sub: "无需新立法的财政政策",
    body: `
      <p class="lede"><b>自动稳定器</b>是依据现行法律、自行逆着经济周期变动的税收和转移支付。</p>
      <ul>
        <li><b>累进所得税。</b>收入增加时,每多赚的一美元中被征税的部分更多,所以税收在繁荣时比收入增长得更快,在衰退时也下降得更快。</li>
        <li><b>转移支付</b>,如失业保险和食品援助(SNAP):衰退时符合条件的人更多,繁荣时更少。</li>
      </ul>
      <p>衰退时税收减少、转移支付增加,所以可支配收入以及依赖它的支出,下降幅度小于产出。繁荣时则相反,抑制了支出。乘数的每一轮都会漏入税收,或以转移支付的形式回流,因此乘数变小,每次波动也更温和。</p>
      <p>图中是一个假设的周期:灰色表示没有稳定器时实际 GDP 的波动幅度,黑色表示有稳定器时的波动幅度。当经济降到 <i>Y</i><sub>F</sub> 以下时,征收的税收(红色)减少,转移支付(蓝色)增加。</p>
      <p>它们的作用没有决策时滞,但只能<b>缓和</b>缺口,不能消除缺口。它们还会使预算赤字在衰退时扩大、在繁荣时缩小,而无需任何投票。</p>`,
    cam: { target: [ST.stab - 4.0, -0.4, 0], az: -6, el: 5, dist: 40 }, lit: 'stabilizers', look: {}, scene: 'stab',
    fig: "逆周期调节",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const eqFacts = q => [["实际 GDP", `$${q.y.toFixed(0)} bn`], ["价格水平", q.p.toFixed(1)], ["产出缺口", `${n0(q.gap)}($ bn)`]];
const at = (s, key, a, b) => M.eq(a(M.clk(s, key)), b(M.clk(s, key)));
const open = s => at(s, 'open', M.openA, () => 0), shock = s => at(s, 'shock', () => 0, M.shockS), adj = s => at(s, 'adj', M.adjA, M.adjS), fis = s => at(s, 'fis', M.fisA, () => 0);
const lrasPlate = { text: `长期总供给:在充分就业产出处是一条垂直线。长期中工资和价格完全调整,所以产出由资源和技术决定,而不是由价格水平决定。`, facts: () => [['Y_F', `$${YF} bn`], ['unemployment', "处于自然率水平"]] };
const adPlate = sA => [["AD 的移动", `${n0(sA / E.b)}($ bn)`]];
const srPlate = sS => [["SRAS 的移动", `${n0(-sS / E.d)}($ bn)`]];
export const PLATES = {
  lras: lrasPlate, shlras: lrasPlate, adjlras: lrasPlate, fislras: lrasPlate,
  ad: { text: "总需求。当各价格水平下的支出减少(财富或信心下降、美元走强)时,它左移;支出增加时,它右移。", facts: s => adPlate(M.openA(M.clk(s, 'open'))) },
  sras: { text: "短期总供给,在本页保持不变:这里的冲击来自需求。", facts: () => [['slope', `每 $ bn ${E.d}`]] },
  gap: { text: "短期均衡(蓝色)在 AD 与 SRAS 的交点;红色表示它与充分就业产出的距离:产出缺口。价格轴上的蓝色区间是价格水平相对于 100 的变化。", facts: s => eqFacts(open(s)) },
  adcurve: { text: "总需求:各价格水平下所需求的实际 GDP。它向右下方倾斜,原因是财富效应、利率效应和汇率效应。", facts: () => [["在价格水平 100 时", `$${M.yOf(100).toFixed(0)} bn`], ["价格水平每变动一点", `−$${(1 / E.b).toFixed(0)} bn`]] },
  slide: { text: "沿 AD 的移动:只有价格水平变了。AD 的移动则需要各价格水平下的支出发生变化。", facts: s => { const p = M.whyP(M.clk(s, 'why')); return [["价格水平", p.toFixed(1)], ["需求的实际 GDP", `$${M.yOf(p).toFixed(0)} bn`]]; } },
  spend: { text: "所需求的实际 GDP,按组成部分划分。G 固定;C 通过财富效应随价格水平下降,I 通过利率效应,NX 通过汇率效应。", facts: s => { const d = D(M.whyP(M.clk(s, 'why'))); return [['C', d.C.toFixed(0)], ['I', d.I.toFixed(0)], ['G', `${d.G}`], ['NX', d.NX.toFixed(1)]]; } },
  gspend: { text: `政府多购买 $${M.DG} billion(红色)。这对某些人来说是收入,他们会把其中的 ${MPC} 用于消费;如此继续,每一轮是上一轮的 ${MPC}。累积的总量趋近于 ${M.DG}/(1 − ${MPC}) = ${M.DY_G.toFixed(0)}。`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["累计总额", `$${M.sumG(Math.max(n, 0)).toFixed(1)} bn`], ['multiplier', KS]]; } },
  taxcut: { text: `减税 $${M.DT} billion。家庭把其中的 ${MPS} 储蓄起来(灰色),花掉 ${(M.MPC * M.DT).toFixed(0)};之后的各轮与支出的情形相同。累积的总量趋近于 ${M.DY_T.toFixed(0)}。`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["累计总额", `$${M.sumT(Math.max(n, 0)).toFixed(1)} bn`], ["税收乘数", KT]]; } },
  balanced: { text: `G 和税收都增加 $${M.DG} billion:支出增加 ${M.DY_G.toFixed(0)},税收减少 ${M.DY_T.toFixed(0)}。实际 GDP 增加的量等于 G 的变化量:平衡预算乘数为 1。`, facts: () => [["来自 G", `+${M.DY_G.toFixed(0)}`], ["来自税收", `−${M.DY_T.toFixed(0)}`], ['net', `+${M.DY_BB.toFixed(0)}`]] },
  srcurve: { text: "短期总供给:向右上方倾斜,因为名义工资和其他一些投入品价格在一段时间内是固定的。", facts: () => [['slope', `每 $ bn ${E.d}`], ["在价格水平 100 时", `$${YF} bn`]] },
  srlras: lrasPlate,
  srpoint: { text: "沿 SRAS 的移动:价格水平变化而名义工资不变,所以产出随之变化。", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["价格水平", p.toFixed(1)], ["供给的实际 GDP", `$${M.srY(p).toFixed(0)} bn`]]; } },
  wages: { text: "企业的销售价格(蓝色)和支付给工人的工资(灰色)。短期中工资是固定的,所以实际工资 W/P 与价格水平反向变动。", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["价格水平", p.toFixed(1)], ["名义工资", `${M.W0}`], ["实际工资", M.realW(p).toFixed(1)]]; } },
  ppc: { text: "生产可能性曲线。曲线上的点表示所有资源都得到充分利用,相当于 PPC 上与 LRAS 对应的产出。", facts: () => [["在曲线上", "充分就业"], ["在曲线以内", "衰退缺口"]] },
  growth: { text: "增长:更多的劳动、资本、人力资本、自然资源或更好的技术,会使 PPC 向外移动,LRAS 也同时向右移动。", facts: s => { const u = M.lrU(M.clk(s, 'lras')); return [["潜在产出", `$${(YF + (M.YF2 - YF) * u).toFixed(0)} bn`], ['growth', `${(100 * M.GROW * u).toFixed(1)}%`]]; } },
  lrcurve: lrasPlate,
  shad: { text: "总需求,保持不变:供给冲击使均衡点沿着它移动。", facts: () => [["在价格水平 100 时", `$${YF} bn`]] },
  shsras: { text: "SRAS,因供给冲击而移动:成本上升(如油价飙升)时左移,成本下降时右移。", facts: s => srPlate(M.shockS(M.clk(s, 'shock'))) },
  sheq: { text: "负向供给冲击:价格水平上升,产出下降,即滞胀。正向供给冲击:价格水平下降,产出增加。", facts: s => eqFacts(shock(s)) },
  adjad: { text: "总需求:先下降,出现衰退缺口;之后回升,出现通胀缺口。", facts: s => adPlate(M.adjA(M.clk(s, 'adj'))) },
  adjsras: { text: "SRAS 随名义工资的调整而移动:失业率高、工资下降时右移;劳动力稀缺、工资上升时左移。产出回到充分就业水平时停止移动。", facts: s => srPlate(M.adjS(M.clk(s, 'adj'))) },
  adjeq: { text: "均衡。每一次调整都终止于 LRAS;最终只有价格水平发生了变化。", facts: s => eqFacts(adj(s)) },
  fisad: { text: `总需求,由政策推动移动:每 $1 的 G 使它移动 $${KS}。政策的目标是让均衡点落在 LRAS 上。`, facts: s => adPlate(M.fisA(M.clk(s, 'fis'))) },
  fissras: { text: "短期总供给,在这里不受财政政策影响。", facts: () => [['slope', `每 $ bn ${E.d}`]] },
  fiseq: { text: "均衡及其缺口:财政政策使 AD 移动,直到缺口被消除。", facts: s => eqFacts(fis(s)) },
  gcol: { text: `政府购买的变化。+${M.POLICY_G.toFixed(0)} 为扩张性,−${M.POLICY_G.toFixed(0)} 为紧缩性。`, facts: s => [['ΔG', `${n0(M.fisG(M.clk(s, 'fis')))}($ bn)`], ['now', M.fisPhase(M.clk(s, 'fis'))]] },
  cycle: { text: "假设的经济周期中的实际 GDP。灰色:没有自动稳定器时的波动。黑色:有自动稳定器时,波动更平缓。", facts: () => [["无稳定器时的波动", `±$${M.STAB.amp} 十亿`], ["有稳定器时的波动", `±$${(M.STAB.amp * M.STAB.damp).toFixed(0)} 十亿`]] },
  now: { text: "经济目前处于周期的哪个位置:其产出缺口决定税收和转移支付。", facts: s => [["产出缺口", `${n0(M.gapAt(M.stabT(M.clk(s, 'stab'))))}($ bn)`]] },
  stabilizers: { text: "征收的税收(红色)和支付的转移支付(蓝色),以相对于充分就业时的变化表示。衰退时税收减少、转移支付增加;繁荣时则相反。无需出台新法律。", facts: s => { const g = M.gapAt(M.stabT(M.clk(s, 'stab'))); return [['taxes', `${n1(M.taxes(g) - M.taxes(0))}($ bn)`], ['transfers', `${n1(M.transfers(g) - M.transfers(0))}($ bn)`]]; } },
};
