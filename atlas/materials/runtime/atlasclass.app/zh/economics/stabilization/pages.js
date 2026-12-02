// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economy is hypothetical throughout.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const d = v => `$${n0(v)}十亿`;
const pc = (v, n = 0) => `${v.toFixed(n)}%`;
const EC = M.EC, CH = M.CH, R = M.RECESS, B = M.BOOM, P = M.PTS, LF0 = M.LF0, LF1 = M.LF1;
const TAXM = CH.mpc / (1 - CH.mpc);                      // the tax multiplier, in size
const DG = M.AD_SHIFT / M.MULT, DT = M.AD_SHIFT / TAXM;  // the spending rise, or tax cut, that moves AD far enough
const ph = M.philAt(0.25), pl = M.philAt(0.75);           // the swing's two ends
const Q = M.QT, QS = M.qtmAt(0.4);
const D = M.DEBT, SUR = D.def.findIndex(v => v < 0);
const G1 = M.growthOf(0), G2 = M.growthOf(M.LF.bMax), Y20a = M.pathY(0, M.LF.years), Y20b = M.pathY(M.LF.bMax, M.LF.years);
const KMAX = 1 + M.GR.each * M.GR.steps.length;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "稳定政策的长期后果", sub: "政策现在做了什么,又留下了什么",
    body: `
      <p class="lede">财政政策和货币政策能让经济走出衰退,也能给过热的经济降温。本章跟随每一种政策走出短期,看它对通货膨胀、国债和长期增长有什么影响。</p>
      <p>这幅图把一项政策演示为一条由联动图表组成的传导链:上方是货币市场和投资,下方是总需求和总供给。一个假设的经济正处于衰退:实际 GDP 为 ${d(R.y)},低于充分就业产出 ${d(EC.yf)}。中央银行买入债券,于是货币供给增加(红色),利率下降(蓝色)。借贷变便宜,投资增加,总需求右移,直到缺口消除。</p>
      <p>本单元的每道考题都是这样的一条链:一个原因,一条移动的曲线,以及它对下一幅图的影响。画出每幅图,标出坐标轴和曲线,并表明每个变化的方向。</p>
      <p>然后是长期。<b>菲利普斯曲线</b>只在预期赶上之前,才能用通胀换取失业。从长期看,货币增长只会推高物价。赤字会增加<b>国债</b>,还可能<b>挤出</b>用于形成资本的私人投资,进而影响未来的增长。最后几页探讨什么能让经济增长,以及政策能做些什么。</p>`,
    cam: { target: [ST.chain - 0.6, 0.5, 0], az: -8, el: 5, dist: 47 }, lit: 'ad', look: {}, scene: 'chain',
    fig: "一项政策,三张图",
  },
  {
    kicker: '5.1', title: "短期内的政策行动", sub: "从政策工具到产出和价格水平",
    body: `
      <p class="lede">在短期内,财政政策和货币政策都是通过移动<b>总需求</b>来起作用的。</p>
      <p><b>扩张性货币政策</b>在图中的步骤如下:</p>
      <ol>
        <li>中央银行购买政府债券(<b>公开市场买入</b>)。银行准备金增加,货币供给从 ${d(CH.m0)} 增加到 ${d(CH.m1)}:<i>MS</i> 右移。</li>
        <li>在货币市场上,名义利率从 ${pc(CH.i0)} 降至 ${pc(M.I1)}。</li>
        <li>对利率敏感的投资从 ${d(CH.inv0)} 增加到 ${d(M.INV1)}。</li>
        <li>边际消费倾向为 ${CH.mpc} 时,支出乘数为 1/(1 − ${CH.mpc}) = ${M.MULT},因此 AD 右移 ${M.DINV} × ${M.MULT} = ${d(M.AD_SHIFT)}。</li>
        <li>实际 GDP 从 ${d(R.y)} 增加到 ${d(EC.yf)},失业率下降,价格水平从 ${R.p} 上升到 ${EC.p0}。</li>
      </ol>
      <p>产出的增加小于 AD 的移动量(${n0(EC.yf - R.y)},而不是 ${n0(M.AD_SHIFT)}),因为 SRAS 向右上方倾斜:额外支出中有一部分变成了更高的物价。</p>
      <p>其他工具会产生同样的传导链:降低<b>贴现率</b>,或降低<b>准备金利率</b>。美联储自 2008 年起对准备金支付利息,自 2019 年起实行<b>充足准备金</b>框架:它主要通过自己设定的利率,尤其是准备金余额利率,来引导短期利率,而不是通过改变准备金的数量。<b>法定准备金率</b>自 2020 年 3 月 26 日起为 0%。<b>紧缩性</b>政策(卖出债券、提高这些利率)则使每一步都朝相反方向运行。</p>
      <p><b>财政政策</b>直接移动 AD:增加政府购买(<i>G</i>)、减税或增加转移支付会使 AD 上升;反之则使其下降。</p>`,
    cam: { target: [ST.chain - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'ms', look: {}, scene: 'chain',
    fig: "货币、利率、投资、产出",
  },
  {
    kicker: '5.1', title: "缩小缺口", sub: "用哪种政策、力度多大、见效多快",
    body: `
      <p class="lede">政策依缺口而定:衰退缺口用扩张性政策,通胀缺口用紧缩性政策。</p>
      <p>左图中,产出为 ${d(R.y)},低于充分就业产出 ${d(EC.yf)}:这是大小为 ${d(EC.yf - R.y)} 的<b>衰退缺口</b>,失业率高于自然失业率。要弥补它,需要 AD 移动 ${d(M.AD_SHIFT)},比缺口更大,因为价格水平会随之上升。在 MPC 为 ${CH.mpc} 时,这相当于增加 ${d(DG)} 的政府购买(× ${M.MULT}),或减税 ${d(DT)}(× ${TAXM},即税收乘数,它较小,因为减税所得的一部分会被储蓄)。</p>
      <p>右图中,产出为 ${d(B.y)}:这是<b>通胀缺口</b>。紧缩性政策(减少 <i>G</i>、提高税收、公开市场卖出)使 AD 左移,价格水平从 ${B.p} 降至 ${EC.p0}。</p>
      <p><b>政策组合。</b>两种政策可以结合使用。两者都是扩张性的:AD 一定上升,但利率变化不确定(财政扩张提高货币需求和利率;货币扩张则降低利率)。扩张性财政政策加紧缩性货币政策:利率一定上升,而 AD 的变化不确定。</p>
      <p><b>时滞。</b>政策起效较晚。从数据中发现问题需要时间(<b>认识时滞</b>),决定并通过政策也需要时间(国会行动缓慢;联邦公开市场委员会每年开会八次),支出做出反应也需要时间。刺激措施如果在经济已经复苏之后才到来,就会把经济推入通胀缺口。<b>自动稳定器</b>(所得税、失业保险)不存在决策时滞。</p>`,
    cam: { target: [ST.gap - 0.4, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'gapL', look: {}, scene: 'gap',
    fig: "把 AD 移到充分就业水平",
  },
  {
    kicker: '5.2', title: "菲利普斯曲线", sub: "通货膨胀与失业之间的短期权衡",
    body: `
      <p class="lede"><b>短期菲利普斯曲线</b>(SRPC)表示通货膨胀率与失业率之间的负相关关系。</p>
      <p>这是从另一个角度看 AD–AS 模型。左图中,AD 在不动的 SRAS 上左右移动。右图中,同一个经济体被画成失业率对通货膨胀率的关系。</p>
      <ul>
        <li>AD 右移:实际 GDP 增加到 ${d(ph.y)},企业雇用更多工人,失业率降至 ${pc(ph.u, 1)},物价上涨加快:通货膨胀率为 ${pc(ph.pi, 1)}。这是沿着 SRPC <b>向左上方移动</b>。</li>
        <li>AD 左移:产出为 ${d(pl.y)},失业率为 ${pc(pl.u, 1)},通货膨胀率为 ${pc(pl.pi, 1)}。这是沿着 SRPC <b>向右下方移动</b>。</li>
      </ul>
      <p>因此,<b>AD 的变化是沿着 SRPC 的移动</b>。在短期内,扩张性政策以更高的通货膨胀换取更低的失业率。</p>
      <p><b>长期菲利普斯曲线</b>(LRPC)在<b>自然失业率</b>处垂直,这里是 ${pc(EC.un)}:即摩擦性失业加结构性失业,也就是充分就业产出时的失业率。它相当于这张图中的 LRAS。SRPC 与它相交的地方,通货膨胀率等于人们预期的通货膨胀率(这里是 ${pc(EC.pe)})。</p>
      <p>在考试中,要标出坐标轴(失业率、通货膨胀率)、曲线(SRPC、LRPC)以及横轴上的自然失业率。</p>`,
    cam: { target: [ST.phil - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'philSRPC', look: {}, scene: 'phil',
    fig: "AD 移动;经济沿着 SRPC 滑动",
  },
  {
    kicker: '5.2', title: "预期与长期", sub: "为什么这种取舍不能持久",
    body: `
      <p class="lede">当<b>预期通货膨胀</b>改变,或总供给受到冲击时,SRPC 会移动。从长期看,经济会回到自然失业率,而通货膨胀则停在人们已经形成的预期水平上。</p>
      <p>图中分四步演示,两张图的步骤相同:</p>
      ${tbl(['', "实际 GDP", "价格水平", 'unemployment', 'inflation'], Object.entries(P).map(([k, q]) => [k, d(q.y).replace(' billion', ' bn'), q.p, pc(q.u), pc(q.pi)]))}
      <ul>
        <li><b>A → B</b>:扩张性政策使 AD 右移。沿着 SRPC<sub>1</sub>,失业率降至 ${pc(P.B.u)},通货膨胀率升至 ${pc(P.B.pi)}。</li>
        <li><b>B → C</b>:工人开始预期 ${pc(M.EXP.pe1)} 的通货膨胀,并争取到更高的名义工资。SRAS 左移,在更高的价格水平上回到充分就业;SRPC 上移(右移)到 SRPC<sub>2</sub>。失业率回到 ${pc(EC.un)},通货膨胀率仍为 ${pc(P.C.pi)}。</li>
        <li><b>C → D</b>:紧缩性政策使 AD 移回。沿着 SRPC<sub>2</sub>,失业率升至 ${pc(P.D.u)},通货膨胀率降至 ${pc(P.D.pi)}:<b>反通胀</b>要付出衰退的代价。</li>
        <li><b>D → A</b>:预期下降,SRAS 右移,SRPC 移回下方。</li>
      </ul>
      <p>所以 LRPC 是垂直的:从长期看,移动 AD 的政策只改变通货膨胀,不改变失业率。</p>
      <p><b>负向供给冲击</b>(如油价飙升)使 SRAS 左移、SRPC 右移:通货膨胀和失业同时上升,即<b>滞胀</b>,就像 1973–74 年和 1978–79 年的石油冲击那样。自然失业率本身的变化(例如职位匹配改善)会使 LRPC 移动。</p>`,
    cam: { target: [ST.expect - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'expectSRPC', look: {}, scene: 'expect',
    fig: "A → B → C → D → A",
  },
  {
    kicker: '5.3', title: "货币增长与通货膨胀", sub: "货币数量论",
    body: `
      <p class="lede">从长期看,通货膨胀是由货币供给增长快于实际产出增长引起的。</p>
      <div class="eq">${tex(String.raw`M \times V = P \times Q`)}</div>
      <p><i>M</i> 是货币供给;<i>V</i> 是<b>货币流通速度</b>,即每一美元每年用于购买最终产品的次数;<i>P</i> 是价格水平;<i>Q</i> 是实际产出,所以 <i>P</i> × <i>Q</i> 是名义 GDP。这个等式按定义成立:流通速度就是按名义 GDP ÷ <i>M</i> 来衡量的。在一个假想的经济中,${d(Q.m0)} 的货币量和 ${d(Q.m0 * Q.v)} 的名义 GDP 得出 <i>V</i> = ${Q.v}。</p>
      <p><b>货币数量论</b>增加了两个假设:流通速度稳定;从长期看,实际产出由劳动、资本、技术等实际因素在充分就业水平上决定,而不是由货币决定。于是 <i>P</i> 必然随 <i>M</i> 变动。</p>
      <p>图中货币供给翻倍,达到 ${d(2 * Q.m0)}。蓝色板块(<i>M</i> × <i>V</i>)的面积翻倍,所以红色板块(<i>P</i> × <i>Q</i>)也必须翻倍。一段时间内,产出上升到潜在产出之上(${d(QS.q)},价格水平 ${QS.p.toFixed(2)}):货币在短期内不是中性的。随后产出回到 ${d(Q.q0)},只有价格水平发生了变化:从 ${Q.p0.toFixed(2)} 变为 ${(2 * Q.p0).toFixed(2)}。</p>
      <p>这就是<b>长期货币中性</b>:货币供给的变化只改变名义变量(价格、名义工资、名义 GDP),不改变实际变量(实际 GDP、失业率、实际利率)。</p>`,
    cam: { target: [ST.qtm - 2.0, 0.6, 0], az: -8, el: 7, dist: 40 }, lit: 'pq', look: {}, scene: 'qtm',
    fig: "M 翻倍,长期内 P 也翻倍",
  },
  {
    kicker: '5.3', title: "以增长率表示的货币增长", sub: "从货币数量论到通货膨胀率",
    body: `
      <p class="lede">用增长率来写,数量方程就能说明一定的货币增长率会带来多高的通货膨胀。</p>
      <div class="eq">${tex(String.raw`\%\Delta M + \%\Delta V \approx \%\Delta P + \%\Delta Y`)}</div>
      <p>右侧的柱形:如果货币供给每年增长 ${pc(M.RATES.m)},流通速度不变(${pc(M.RATES.v)}),实际 GDP 增长 ${pc(M.RATES.y)},那么通货膨胀率约为 ${M.RATES.m} + ${M.RATES.v} − ${M.RATES.y} = ${pc(M.RATES.p)}。货币增长与实际增长一致,物价大致稳定;超出实际增长的货币增长就是通货膨胀。</p>
      <p><b>恶性通货膨胀</b>,即每年数百或数千个百分点的通货膨胀,总是伴随着政府在税收和借款都不够用时靠印钞来支付开支。</p>
      <p>预期通货膨胀也会进入利率:名义利率约等于实际利率加预期通货膨胀率。从长期看,货币增长越快,名义利率越高,而不是越低;短期内利率的下降(5.1)不会持续。</p>
      <p>有两点要注意。流通速度在实践中并不固定;它会随金融技术和利率而变化,所以货币与物价之间的联系在逐年之间比较松散。这一理论讲的是长期。</p>`,
    cam: { target: [ST.qtm + 3.0, 0.4, 0], az: 3, el: 4, dist: 44 }, lit: 'rates', look: {}, scene: 'qtm',
    fig: "货币增长率减去产出增长率",
  },
  {
    kicker: '5.4', title: "政府赤字与国债", sub: "流量,以及它所积累成的存量",
    body: `
      <p class="lede"><b>预算赤字</b>是政府一年内支出超过税收收入的部分。<b>国债</b>是政府欠下的总额:过去所有赤字之和,减去所有盈余。</p>
      ${tbl(['', "一年", "随时间变化"], [["赤字或盈余", "<b>流量</b>:按年计算", "增加或减少债务"], ["国债", "<b>存量</b>:在某一时点", "借款的累积"]])}
      <p>图中,一个假设的政府起初债务为 ${d(D.d0)}。每年的赤字是倒入水箱的红色方块;第 ${SUR + 1} 年出现<b>盈余</b> ${d(-D.def[SUR])}(蓝色),债务随之下降。经过 ${D.def.length} 年,债务为 ${d(M.DEBT_END)}:即 ${d(D.d0)} 加上各年赤字之和,再减去盈余。</p>
      <p>赤字靠借款来弥补:财政部向公众、银行和外国买家出售债券(国债券)。债务就是尚未偿还的这些债券,它带有<b>利息</b>,而利息本身也是政府支出。注意:美国联邦政府上一次出现盈余是在 2001 年,此后每年都是赤字。</p>
      <p>衰退时,赤字会在没有任何新法律的情况下扩大:税收收入下降,转移支付上升(自动稳定器)。<b>结构性</b>赤字,即在充分就业时依然存在的赤字,会使债务增长快于经济增长。衡量负担的关键,是债务与需要承担它的经济之比,即债务与 GDP 之比,以及借来的钱用在了什么地方。</p>`,
    cam: { target: [ST.debt - 1.8, 0.6, 0], az: -4, el: 5, dist: 38 }, lit: 'stock', look: {}, scene: 'debt',
    fig: "赤字积累成债务",
  },
  {
    kicker: '5.5', title: "挤出效应", sub: "政府借款与实际利率",
    body: `
      <p class="lede"><b>挤出效应</b>:政府借款推高实际利率,私人投资随之减少。</p>
      <p>政府在<b>可贷资金市场</b>上为赤字融资。图中它借入 ${d(M.LF.bMax)}:</p>
      <ol>
        <li>可贷资金需求向右移动 ${d(M.LF.bMax)}(左上)。</li>
        <li>实际利率从 ${pc(LF0.r, 1)} 上升到 ${pc(LF1.r, 1)}(蓝色)。</li>
        <li>借出的资金量从 ${d(LF0.q)} 增加到 ${d(LF1.q)}:更高的利率吸引出更多储蓄。</li>
        <li>但面对更高利率,私人借款者会削减借款:私人投资从 ${d(LF0.inv)} 降到 ${d(LF1.inv)}(右上)。有 ${d(LF0.inv - LF1.inv)} 的投资被挤出。</li>
      </ol>
      <p>同样的结果也常用另一种方式来画:赤字是负的公共储蓄,所以国民储蓄下降,可贷资金的<b>供给</b>向左移动。两种图都显示实际利率上升、私人投资减少;按题目的描述来画,并保持一致。</p>
      <p>实际利率上升还会吸引外国资金流入,使本币升值,净出口减少(第 6 章)。</p>
      <p>挤出效应会部分抵消扩张性财政政策:AD 的移动幅度小于仅按乘数计算的结果。在深度衰退中它很小,因为私人借款疲弱、储蓄闲置;在接近充分就业时它最大。</p>`,
    cam: { target: [ST.crowd - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'lf', look: {}, scene: 'crowd',
    fig: "借款推高实际利率",
  },
  {
    kicker: '5.5', title: "挤出效应的长期代价", sub: "资本减少,增长放缓",
    body: `
      <p class="lede">投资构筑资本存量。今天的挤出效应意味着以后资本更少、产出更少。</p>
      <p>沿着这条链条走到底:赤字 → 实际利率上升 → 私人投资减少 → 实物资本存量变小 → 潜在产出增长放缓:LRAS 向右移动得比原来更慢。</p>
      <p>下图仅为示意。没有赤字时,潜在产出每年增长 ${pc(G1, 1)},经过 ${M.LF.years} 年达到 ${d(Y20a)}。如果 ${d(LF0.inv - LF1.inv)} 的投资被挤出,使增速降到 ${pc(G2, 1)},则只能达到 ${d(Y20b)}:从那时起每年都少 ${d(Y20a - Y20b)}。增长率的微小差异会不断累积(5.6)。</p>
      <p>有三点可能改变这一结论:</p>
      <ul>
        <li><b>借款买了什么。</b>用于公共资本(道路、研究)或人力资本(教育)的支出,可以大幅提高生产率,足以抵消损失的私人资本。</li>
        <li><b>经济所处的状态。</b>资源闲置时,挤出效应很小;借款可以增加产出,而不会挤掉多少投资。</li>
        <li><b>利息负担。</b>债务越大,利息支付越多,这由未来的纳税人承担,也让未来的预算空间更小。</li>
      </ul>`,
    cam: { target: [ST.crowd - 0.6, 0.4, 0], az: 3, el: 3, dist: 47 }, lit: 'paths', look: {}, scene: 'crowd',
    fig: "投资减少,增长路径更低",
  },
  {
    kicker: '5.6', title: "经济增长", sub: "产能增加:PPC 与 LRAS 向外移动",
    body: `
      <p class="lede"><b>经济增长</b>是人均实际 GDP 的持续上升,源于经济生产能力的提高。</p>
      <p>其来源是经济的资源,以及对这些资源的利用程度:</p>
      <ul>
        <li><b>物质资本</b>:机器、建筑、道路,以及工人使用的工具。</li>
        <li><b>人力资本</b>:工人的知识和技能,来自教育和培训。</li>
        <li><b>技术</b>:结合投入的更好方式,来自研究和发明。</li>
        <li>此外还有自然资源和劳动力规模。</li>
      </ul>
      <p><b>生产率</b>,即每名工人(或每工作小时)的产出,是关键:每名工人拥有更多资本、更高技能和更好技术,都会提高它,也正是它让人均实际 GDP 得以增长。</p>
      <p>增长体现在两张图上。<b>生产可能性曲线</b>向外移动。<b>LRAS 向右移动</b>:图中,三种来源各增加 ${pc(100 * M.GR.each)} 的产能,潜在产出从 ${d(EC.yf)} 增加到 ${d(EC.yf * KMAX)}。</p>
      <p>要把增长和经济周期区分开。从衰退中复苏,是让经济从 PPC 内部回到其边缘,并回到 LRAS 附近;而增长移动的是 PPC 和 LRAS 本身。</p>
      <p>现在的选择会推动增长:一个经济今天生产更多资本品(在 PPC 上的位置更高),现在就要放弃消费,但以后它的 PPC 会更靠外。</p>`,
    cam: { target: [ST.growth - 0.6, -0.9, 0], az: -3, el: 4, dist: 44 }, lit: 'ppc', look: {}, scene: 'growth',
    fig: "PPC 和 LRAS 向外移动",
  },
  {
    kicker: '5.6', title: "增长率的复利效应", sub: "70 法则",
    body: `
      <p class="lede">增长会产生复利:每年的增长都建立在更大的基数上。增长率的微小差异,会变成生活水平的巨大差异。</p>
      <p>人均实际 GDP 的<b>增长率</b>是它逐年的百分比变化。人均实际 GDP 的增速大致等于实际 GDP 增速减去人口增速。</p>
      <p><b>70 法则</b>可估算一个量翻一番所需的时间:</p>
      <div class="eq">${tex(String.raw`\text{years to double} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      ${tbl(["每年的增长率", "70 法则", 'exactly', `${M.R70.years} 年后`], M.R70.g.map(g => [pc(g, g % 1 ? 1 : 0), `${M.rule70(g).toFixed(0)} years`, `${M.doubling(g).toFixed(1)} years`, `× ${((1 + g / 100) ** M.R70.years).toFixed(1)}`]))}
      <p>图中画出了这三种情形在 ${M.R70.years} 年内的变化,每次翻番处有一个小球。在 ${pc(M.R70.g[0])} 下,人均实际 GDP 一生中只翻一番;在 ${pc(M.R70.g[2], 1)} 下,则翻三番甚至更多。</p>
      <p>这条法则也适用于任何以稳定速率增长的量:以稳定通货膨胀率上涨的物价(在 7% 时,物价水平约 ${M.rule70(7).toFixed(0)} 年翻一番),或以稳定利率增长的储蓄。</p>`,
    cam: { target: [ST.rule70 - 0.4, 0.2, 0], az: -2, el: 3, dist: 29 }, lit: 'fast', look: {}, scene: 'rule70',
    fig: "翻倍,再翻倍",
  },
  {
    kicker: '5.7', title: "公共政策与经济增长", sub: "提高生产能力的政策",
    body: `
      <p class="lede">提高生产率,或提高工作、储蓄和投资激励的政策,会使 LRAS 向右移动。它们常被称为<b>供给侧</b>政策。</p>
      <ul>
        <li><b>人力资本投资</b>:公共教育、职业培训、学生资助。</li>
        <li><b>基础设施</b>:道路、港口、宽带、电网:让私人资本更有生产率的公共资本。</li>
        <li><b>研究与开发</b>:公共研究,以及对私人研究的补贴或税收抵免。</li>
        <li><b>储蓄与投资激励</b>:降低储蓄或投资的税收,实行<b>投资税收抵免</b>;降低收入的边际税率,以提高工作的回报(这些效应有多大尚有争议)。</li>
        <li><b>制度</b>:有保障的产权、可执行的合同和稳定的规则,使长期投资有价值。</li>
      </ul>
      <p>这类政策对模型的两侧都有作用。图中,支出本身首先提高 AD(蓝色):产出升至 ${d(M.POL1.y)},物价水平升至 ${M.POL1.p},高于充分就业水平。随着新的资本、技能和技术投入使用,LRAS 和 SRAS 向右移动 ${d(M.POL.dyf)},经济稳定在 ${d(M.POL2.y)},物价水平回到 ${M.POL2.p}。</p>
      <p>这就是它与需求侧政策的区别:只移动 AD,短期内提高产出,长期内只提高物价。移动 LRAS 则能使产出持久增加,并且可以不引起通货膨胀。</p>
      <p>政策是有成本的:现在要用税收来支付,或者借款,而借款可能挤出私人投资(5.5)。一项政策总体上是否能促进增长,取决于它所支付的项目有多大生产率。</p>`,
    cam: { target: [ST.policy - 0.3, 0.3, 0], az: -3, el: 3, dist: 34 }, lit: 'polAS', look: {}, scene: 'policy',
    fig: "先管需求,再管产能",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ch = s => M.chainAt(M.uOf(s, 'chain'));
const ex = s => M.expectAt(M.uOf(s, 'expect'));
const pp = s => M.philAt(M.uOf(s, 'phil'));
const cr = s => M.crowdAt(M.uOf(s, 'crowd'));
const qt = s => M.qtmAt(M.uOf(s, 'qtm'));
const db = s => M.debtAt(M.uOf(s, 'debt'));
const gr = s => M.growthAt(M.uOf(s, 'growth'));
const po = s => M.policyAt(M.uOf(s, 'policy'));
const gp = s => M.gapAt(M.uOf(s, 'gap'));
const eqFacts = q => [["实际 GDP", d(q.y)], ["价格水平", q.p.toFixed(1)], ["产出缺口", d(q.y - EC.yf)]];
const ppFacts = p => [['unemployment', pc(p.u, 1)], ['inflation', pc(p.pi, 1)], ["预期通货膨胀率", pc(p.pe, 1)]];
const asText = "SRAS 向上倾斜:名义工资在一段时间内固定,物价上涨使更多产出有利可图。LRAS 在充分就业产出处是垂直的:长期中,产出由资源和技术决定。";
export const PLATES = {
  ms: { text: "货币供给,由中央银行决定。公开市场买入债券会向银行增加准备金,货币供给上升:MS 向右移动。", facts: s => { const c = ch(s); return [["货币供给", d(c.m)], ["利率", pc(c.i, 2)]]; } },
  md: { text: "货币需求:人们想持有的货币量。名义利率越高,持有货币的成本越高,因此持有的货币越少。", facts: () => [['at ' + d(CH.m0), pc(CH.i0)], ['at ' + d(CH.m1), pc(M.I1)]] },
  inv: { text: "投资需求:企业会投资于收益高于利率的项目。利率越低,值得投资的项目越多。", facts: s => { const c = ch(s); return [["所面对的利率", pc(c.ib, 2)], ['investment', d(c.inv)], ['change', d(c.inv - CH.inv0)]]; } },
  rate: { text: "货币市场上确定的利率,就是企业为投资而借款时面对的利率:它把货币政策传导到支出。", facts: s => [["利率", pc(ch(s).i, 2)]] },
  ad: { text: "总需求。更多投资经消费的乘数作用,使 AD 右移,移动幅度等于支出变化量乘以乘数。", facts: s => { const c = ch(s); return [['multiplier', `${M.MULT}`], ["完全移动", d(M.AD_SHIFT)], ...eqFacts(c)]; } },
  as1: { text: asText, facts: () => [["充分就业产出", d(EC.yf)]] },
  gapL: { text: "衰退缺口:产出低于充分就业水平。扩张性财政政策或货币政策使 AD 右移。", facts: s => eqFacts(gp(s).left) },
  gapLS: { text: asText, facts: () => [["充分就业产出", d(EC.yf)]] },
  gapR: { text: "通胀缺口:产出高于充分就业水平,物价上涨。紧缩性政策使 AD 左移。", facts: s => eqFacts(gp(s).right) },
  gapRS: { text: asText, facts: () => [["充分就业产出", d(EC.yf)]] },
  philAD: { text: "AD 左右移动:这是扩张性政策和紧缩性政策在短期内的作用。", facts: s => eqFacts(pp(s)) },
  philAS: { text: asText, facts: () => [["充分就业产出", d(EC.yf)]] },
  philSRPC: { text: "短期菲利普斯曲线,对应给定的预期通货膨胀率。AD 的变化使经济沿着这条曲线移动。", facts: s => ppFacts(pp(s)) },
  philLRPC: { text: "长期菲利普斯曲线:在自然失业率处垂直,此时经济处于充分就业产出。", facts: () => [["自然失业率", pc(EC.un)]] },
  expectAD: { text: "AD:从 A 右移到 B,再从 C 移回 D。", facts: s => [['point', ex(s).at], ...eqFacts(ex(s))] },
  expectAS: { text: "随着工人和企业预期物价上涨,SRAS 左移(B → C);预期下降时,SRAS 又右移(D → A)。灰线是起始位置。", facts: s => [['point', ex(s).at], ["价格水平", ex(s).p.toFixed(1)]] },
  expectSRPC: { text: "预期通货膨胀率上升时,SRPC 上移;下降时,SRPC 下移。它与 LRPC 相交于预期通货膨胀率处。", facts: s => [['point', ex(s).at], ...ppFacts(ex(s))] },
  expectLRPC: { text: "在自然失业率处垂直:长期中,无论通货膨胀率是多少,失业率都会回到这里。", facts: () => [["自然失业率", pc(EC.un)]] },
  mv: { text: "货币量乘以流通速度:一年中用于购买最终产品的总支出。宽为 M,高为 V。", facts: s => { const q = qt(s); return [['M', d(q.m)], ['V', `${q.v}`], ["M × V", d(q.m * q.v)]]; } },
  pq: { text: "物价水平乘以实际产出:名义 GDP。宽为 Q,高为 P。它的面积始终等于 M × V。", facts: s => { const q = qt(s); return [['P', q.p.toFixed(3)], ['Q', d(q.q)], ["P × Q", d(q.p * q.q)]]; } },
  rates: { text: "用增长率表示的数量方程:%ΔM + %ΔV ≈ %ΔP + %ΔY。", facts: () => [["货币增长", pc(M.RATES.m)], ['velocity', pc(M.RATES.v)], ["实际增长", pc(M.RATES.y)], ['inflation', pc(M.RATES.p)]] },
  flow: { text: "每年的预算差额:赤字(支出大于收入),或者在某一年出现盈余。这是流量,按年计量。", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], [D.def[a.k] > 0 ? 'deficit' : 'surplus', d(Math.abs(D.def[a.k]))]] : [["赤字,所有年份", d(D.def.filter(v => v > 0).reduce((x, y) => x + y, 0))], ['surplus', d(-D.def[SUR])]]; } },
  stock: { text: "国债:未偿还的政府债券存量,等于历年赤字减去盈余的总和。", facts: s => [["当前债务", d(db(s).debt)], ["起初", d(D.d0)], ["8 年后", d(M.DEBT_END)]] },
  year: { text: "本年度的借款,会加到债务中。盈余则会偿还一部分债务。", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], ['balance', d(-D.def[a.k])]] : [['', "包含所有年份"]]; } },
  lf: { text: "可贷资金需求:私人借款者,加上出现赤字时的政府。政府借款使需求右移。", facts: s => { const c = cr(s); return [["政府借款", d(c.b)], ["实际利率", pc(c.r, 2)], ["借出的资金", d(c.q)]]; } },
  lfS: { text: "可贷资金的供给:储蓄。实际利率越高,储蓄和贷出的资金越多。", facts: s => [['saving', d(cr(s).saving)]] },
  pinv: { text: "私人投资需求。实际利率升高后,企业借款减少:投资被挤出。", facts: s => { const c = cr(s); return [["私人投资", d(c.inv)], ["被挤出", d(LF0.inv - c.inv)]]; } },
  rrate: { text: "实际利率,市场上所有借款者面对的利率相同。", facts: s => [["实际利率", pc(cr(s).r, 2)]] },
  paths: { text: "20 年间的潜在产出(示意):灰色为没有赤字的情形,红色为考虑被挤出的投资后的情形。", facts: s => { const c = cr(s); return [['growth', pc(M.growthOf(c.b), 2)], [`${M.LF.years} 年后`, d(M.pathY(c.b, M.LF.years))], ["没有赤字时", d(Y20a)]]; } },
  ppc: { text: "生产可能性曲线:经济最多能生产的资本品和消费品组合。增长使它向外移动。", facts: s => [['capacity', `× ${gr(s).k.toFixed(2)}`]] },
  sources: { text: "增长的三个来源,依次叠加:实物资本、人力资本、技术。", facts: s => M.GR.steps.map((n, i) => [n, `+${(100 * M.GR.each * gr(s).st[i]).toFixed(0)}%`]) },
  lras: { text: "长期总供给,在潜在产出处垂直。增长使它右移。", facts: s => [["潜在产出", d(EC.yf * gr(s).k)]] },
  slow: { text: `每年增长 ${M.R70.g[0]}%:约 ${M.rule70(M.R70.g[0]).toFixed(0)} 年翻一番。`, facts: () => [['exactly', `${M.doubling(M.R70.g[0]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[0] / 100) ** M.R70.years).toFixed(2)}`]] },
  mid: { text: `每年增长 ${M.R70.g[1]}%:约 ${M.rule70(M.R70.g[1]).toFixed(0)} 年翻一番。`, facts: () => [['exactly', `${M.doubling(M.R70.g[1]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[1] / 100) ** M.R70.years).toFixed(2)}`]] },
  fast: { text: `每年增长 ${M.R70.g[2]}%:约 ${M.rule70(M.R70.g[2]).toFixed(0)} 年翻一番。`, facts: () => [['exactly', `${M.doubling(M.R70.g[2]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[2] / 100) ** M.R70.years).toFixed(2)}`]] },
  cursor: { text: "到目前为止的各年:每条曲线表示人均实际 GDP,以起始水平的倍数表示。", facts: s => { const t = M.r70At(M.uOf(s, 'rule70')); return [['year', t.toFixed(0)], ...M.R70.g.map(g => [`${g}%`, `× ${((1 + g / 100) ** t).toFixed(2)}`])]; } },
  polAD: { text: "AD 先因道路、学校和研究方面的支出而上升。", facts: s => eqFacts(po(s)) },
  polAS: { text: "随着新增的资本、技能和技术提高产能,LRAS 和 SRAS 右移。灰线是起始位置。", facts: s => { const p = po(s); return [["潜在产出", d(p.yf)], ["实际 GDP", d(p.y)], ["价格水平", p.p.toFixed(1)]]; } },
};
