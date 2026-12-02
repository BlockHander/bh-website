// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; Home and all its numbers are hypothetical.
import * as M from './model.js';
import { ST, NOW } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v));
const b = v => `$${Math.abs(v)}十亿`;
const pc = (x, n = 0) => `${(100 * Math.abs(x)).toFixed(n)}%`;
const V = M.BOPV, E0 = M.E0, ED = M.ED, ES = M.ES;
const eu = e => `€${e.toFixed(2)}`, us = v => `$${v.toFixed(2)}`;
// the ledger as a table
const bopTable = `<table class="data"><tr><th>本国,一年(十亿美元)</th><th>贷方 +</th><th>借方 −</th></tr>
  ${M.BOP.map(e => `<tr><td>${e.name}</td><td>${e.v > 0 ? e.v : ''}</td><td>${e.v < 0 ? -e.v : ''}</td></tr>`).join('')}
  <tr><th>经常账户(CA)</th><td colspan="2">${sg(M.CA)}</td></tr><tr><th>资本与金融账户(CFA)</th><td colspan="2">${sg(M.CFA)}</td></tr></table>`;
const Qs1 = M.Qs(M.DISEQ.hi), Qd1 = M.Qd(M.DISEQ.hi), Qs2 = M.Qs(M.DISEQ.lo), Qd2 = M.Qd(M.DISEQ.lo);
const xa = M.exportsAt, ma = M.importsAt, nx = M.nxAt;
const AD_DOWN = M.adEq(M.MULT * nx(ED.e));

export const PAGES = [
  {
    kicker: "第 6 章", title: "开放经济:国际贸易与金融", sub: "国际收支、汇率与资本流动",
    body: `
      <p class="lede">没有哪个经济体是封闭的。它向世界其他地方出售商品,也从那里购买,向其借款,也向其放贷,而每一笔付款都要从一种货币换成另一种货币。</p>
      <p>这幅图记录了<b>本国</b>一年中的这些付款。本国是一个假想的经济体,货币是美元。流入的钱是贷方,在右边;流出的钱是借方,在左边。本国在国外购买商品、服务和转移支付的花费,多于它在那里的收入:经常账户赤字 ${b(M.CA)},红色。它靠向外国人出售资产来弥补这一缺口:资本与金融账户盈余 ${b(M.CFA)},蓝色。两者之和每年都为零,每个国家都是如此。</p>
      <p>本章顺着资金的流向展开:<b>国际收支</b>(6.1),用一种货币给另一种货币标价的<b>汇率</b>(6.2),决定汇率的市场(6.3),使这个市场发生变动的因素(6.4),货币升值或贬值对净出口和总需求的影响(6.5),以及实际利率的变化如何使金融资本跨境流动、并带动整条传导链(6.6)。</p>
      <p>本单元占 AP Macroeconomics 考试的 10–13%。它的图形,即外汇市场图,是你必须会画的。</p>
    `,
    cam: { target: [ST.bop + 0.4, 0, 0], az: -8, el: 6, dist: 46 }, lit: 'cabar', look: {}, scene: 'bop',
    fig: "每一笔收付款,流入与流出",
  },
  {
    kicker: '6.1', title: "经常账户", sub: "贸易、收入与转移",
    body: `
      <p class="lede"><b>国际收支</b>(BOP)记录一国在一段时期(通常为一年)内与世界其他地方的所有交易。它分为两部分:经常账户和资本与金融账户。</p>
      <p>任何使资金流入本国的交易是<b>贷方</b>(+);任何使资金流出本国的交易是<b>借方</b>(−)。</p>
      <p><b>经常账户</b>(CA)记录三项内容:</p>
      <ul>
        <li>商品和服务的<b>净出口</b>,即<b>贸易差额</b>:出口(贷方)减进口(借方)。本国:${V.x} − ${-V.m} = ${sg(M.NX0)},贸易逆差。</li>
        <li><b>来自国外的净收入</b>:本国居民在国外赚得的利息、股息和工资,减去外国人在本国赚得的部分。本国:${sg(V.inc)}。</li>
        <li><b>净单方向转移</b>:没有购买任何东西的单向付款,例如工人寄给国外家人的钱、赠礼和对外援助。本国:${sg(V.tr)}。</li>
      </ul>
      <p>所以本国的经常账户是 ${sg(M.NX0)} ${V.inc >= 0 ? '+' : '−'} ${Math.abs(V.inc)} ${V.tr >= 0 ? '+' : '−'} ${Math.abs(V.tr)} = <b>${sg(M.CA)}</b>,是赤字。贸易差额只是经常账户的一部分,二者都可能是盈余或赤字。</p>
      <p>按资金的去向来分类。一家法国商店购买本国的牛仔裤:CA 贷方(出口)。一个本国家庭购买德国汽车:CA 借方(进口)。一名本国工人给墨西哥的父母汇钱:CA 借方(转移支付)。</p>
    `,
    cam: { target: [ST.bop - 0.2, 1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'caentries', look: {}, scene: 'bop',
    fig: "贸易、收入、转移",
  },
  {
    kicker: '6.1', title: "资本与金融账户", sub: "跨境买卖的资产",
    body: `
      <p class="lede"><b>资本与金融账户</b>(CFA)记录各国之间的金融资本转移,以及资产的买入和卖出。</p>
      <p>这里的资产包括股票、债券、银行存款、房地产和整家企业(外国公司在本国建厂属于<b>外国直接投资</b>)。没有商品越过国境,但资金越过了国境,所以规则相同:</p>
      <ul>
        <li>外国人购买本国资产:资金流入,记为<b>贷方</b>,即<b>金融资本流入</b>。日本银行购买本国政府债券就是一例。</li>
        <li>本国居民购买外国资产:资金流出,记为<b>借方</b>,即<b>金融资本流出</b>。本国公司在墨西哥购买工厂就是一例。</li>
      </ul>
      <p>本国向外国人出售了 ${b(V.in)} 的资产,并购买了 ${b(V.out)} 的外国资产:其 CFA 为 ${V.in} − ${-V.out} = <b>${sg(M.CFA)}</b>,是顺差,即资本净流入。CFA 逆差则是净流出。</p>
      <p>要把资产和它的收益分开。购买外国债券是 CFA 借方;此后每年它支付的利息则是经常账户(CA)贷方(来自国外的收入)。</p>
      <p>中央银行买卖外汇(官方储备)也属于资产交易:美国经济分析局(BEA)把它们记入金融账户;在 AP 课程中,国际收支只有 CA 和 CFA 两部分,所以它们归入 CFA。BEA 报告的是一个很小的独立资本账户和一个金融账户;AP 课程把两者合为一个。</p>
      `,
    cam: { target: [ST.bop - 0.2, -1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'cfaentries', look: {}, scene: 'bop',
    fig: "资产卖出,资产买入",
  },
  {
    kicker: '6.1', title: "为什么账户会平衡", sub: "CA + CFA = 0",
    body: `
      <p class="lede">所有贷方之和等于所有借方之和。经常账户逆差总是由等额的资本与金融账户顺差抵消,反之亦然。</p>
      ${bopTable}
      <p>本国的贷方合计 ${M.CREDITS},借方合计 ${M.DEBITS}:CA + CFA = ${sg(M.CA)} + ${M.CFA} = 0。在图中,逐行累计的总和最终回到起点,即零。</p>
      <p>原因如下:本国为进口支付了 ${b(V.m)}。收到这些美元的外国人必须用掉它们。他们要么购买本国的出口品(CA 贷方),要么购买本国的资产(CFA 贷方)。花在本国资产上的美元就不会花在本国商品上,所以本国向国外借款、出售的资产越多,进口就越能超过出口。</p>
      <p>计算方法:CA = 净出口 + 来自国外的净收入 + 净转移支付。因为 CA + CFA = 0,如果题目给出 CA,CFA 就是它的相反数。实际测得的数据从不会恰好相加为零:BEA 会报告一项统计误差,用来反映遗漏的部分。</p>
      <p>一个真实的例子:自 ${M.US.lastSurplus + 1} 年以来,美国每年都有经常账户逆差;2024 年约为 $${(M.US.deficit2024 / 1000).toFixed(1)} 万亿(BEA)。它由净金融流入抵消:外国人净买入美国资产,例如美国国债和股票。</p>
      `,
    cam: { target: [ST.bop + 0.4, -0.2, 0], az: -5, el: 5, dist: 45 }, lit: 'sum', look: {}, scene: 'bop',
    fig: "回到零",
  },
  {
    kicker: '6.2', title: "汇率", sub: "一种货币以另一种货币表示的价格",
    body: `
      <p class="lede">在外汇市场上,一种货币被兑换成另一种货币。一种货币以另一种货币表示的价格就是<b>汇率</b>。</p>
      <p>如果 1 美元可兑换 ${eu(M.EX.e1)},则汇率为每美元 ${M.EX.e1.toFixed(2)} <b>欧元</b>:即美元以欧元表示的价格。把同一汇率倒过来,就是欧元以美元表示的价格:1 ÷ ${M.EX.e1.toFixed(2)} = 每欧元 ${us(1 / M.EX.e1)}。要读清单位:<i>每</i>字后面的货币是被定价的那一种。</p>
      <p>一种货币<b>升值</b>,是指它以另一种货币衡量变得更值钱:能买到更多的另一种货币。<b>贬值</b>则是能买到的更少。</p>
      <p>图中展示了一个假设的年份。上图中,美元的价格从 ${eu(M.eAtMonth(0))} 升到 ${eu(M.eAtMonth(6))},然后回落:上升期间,美元升值。下图中,欧元以美元表示的价格朝相反方向变动:美元升值时,欧元贬值。一种货币不可能对另一种货币升值而另一种不贬值。</p>
      <p>在两种货币都浮动的情况下,比如美元和欧元,这些价格由外汇市场上的需求和供给决定(6.3),并且每分钟都在变化。</p>
      `,
    cam: { target: [ST.rate - 0.6, -0.2, 0], az: -4, el: 4, dist: 38 }, lit: 'eur', look: {}, scene: 'rate',
    fig: "美元兑欧元,欧元兑美元",
  },
  {
    kicker: '6.2', title: "用汇率计算", sub: "跨境价格,以及一种货币变动了多少",
    body: `
      <p class="lede">要用另一种货币给商品定价,就乘以或除以汇率,看单位需要哪一种。</p>
      <p>本国的牛仔裤售价 $${M.TAGS.usGood}。对欧洲人来说,汇率为每美元 ${eu(M.EX.e1)} 时,价格是 $${M.TAGS.usGood} × ${M.EX.e1.toFixed(2)} €/$ = ${eu(M.inEuros(M.TAGS.usGood, M.EX.e1))}。如果美元升值到 ${eu(M.EX.e2)},同样的牛仔裤就要 ${eu(M.inEuros(M.TAGS.usGood, M.EX.e2))}。</p>
      <p>一块欧洲奶酪售价 €${M.TAGS.euGood}。对本国买家来说,汇率为每美元 ${eu(M.EX.e1)} 时,价格是 €${M.TAGS.euGood} ÷ ${M.EX.e1.toFixed(2)} €/$ = ${us(M.inDollars(M.TAGS.euGood, M.EX.e1))};美元升值后是 ${us(M.inDollars(M.TAGS.euGood, M.EX.e2))}。</p>
      <p>所以美元升值会使本国商品在国外更贵,外国商品在本国更便宜:红色标签上升,蓝色标签下降。这就是 6.5 的全部内容,一句话概括。</p>
      <p><b>变动了多少?</b>美元从 ${eu(M.EX.e1)} 变为 ${eu(M.EX.e2)}:升值了 (${M.EX.e2.toFixed(2)} − ${M.EX.e1.toFixed(2)}) ÷ ${M.EX.e1.toFixed(2)} = ${pc(M.pctChange(M.EX.e1, M.EX.e2))}。欧元从 ${us(1 / M.EX.e1)} 变为 ${us(1 / M.EX.e2)}:贬值了 ${pc(M.pctChange(1 / M.EX.e1, 1 / M.EX.e2))}。两个百分比不同,因为各自都是从自己的起始价格算起的。</p>
      `,
    cam: { target: [ST.rate + 0.8, -0.6, 0], az: 6, el: 5, dist: 40 }, lit: 'tags', look: {}, scene: 'rate',
    fig: "两种标价",
  },
  {
    kicker: '6.3', title: "外汇市场", sub: "一种货币的需求与供给",
    body: `
      <p class="lede"><b>外汇市场</b>是买卖货币的地方。像画其他市场一样画一种货币的市场,纵轴是以另一种货币表示的价格。</p>
      <p>美元市场:纵轴是美元的价格,即<b>每美元兑多少欧元</b>;横轴是<b>美元的数量</b>。</p>
      <ul>
        <li><b>美元需求</b>来自对本国商品、服务和金融资产的需求。欧洲人购买本国的牛仔裤或债券,必须先买美元。需求曲线向下倾斜:美元越便宜,本国的商品和资产对欧洲人就越便宜,他们想要的美元就越多。</li>
        <li><b>美元供给</b>来自本国居民用其他货币进行支付。要买欧洲奶酪或欧洲债券,本国买家要卖出美元换成欧元。供给曲线向上倾斜:美元越贵,欧洲商品对本国就越便宜,提供的美元就越多。</li>
      </ul>
      <p>对本国而言,两条曲线相交于 <i>e</i>* = 每美元 ${eu(E0.e)},成交量为 ${b(E0.q)}。</p>
      <p>考试时,所有内容都要标注:两条坐标轴(写明两种货币)、<i>D</i><sub>$</sub> 和 <i>S</i><sub>$</sub>,以及均衡汇率和数量 <i>e</i><sub>1</sub> 和 <i>Q</i><sub>1</sub>。College Board 自己的例子画的是欧元市场:每欧元兑多少美元,对欧元的数量。</p>
      `,
    cam: { target: [ST.fx, 0, 0], az: -4, el: 4, dist: 31 }, lit: 'dd', look: {}, scene: 'fx',
    fig: "美元市场",
  },
  {
    kicker: '6.3', title: "外汇市场的均衡", sub: "货币的过剩与短缺",
    body: `
      <p class="lede">在<b>均衡汇率</b>下,某种货币的需求量等于供给量。在其他任何汇率下都会出现过剩或短缺,汇率会不断变动,直到差额消失。</p>
      <p>假设美元的汇率为 ${eu(M.DISEQ.hi)}。本国居民会提供 ${b(Qs1)} 去换欧元,但欧洲人只想要 ${b(Qd1)}:出现 ${b(Qs1 - Qd1)} 的<b>过剩</b>,即红色间隔。美元的卖方愿意为每美元接受更少的欧元,汇率下降到 ${eu(E0.e)}。</p>
      <p>在 ${eu(M.DISEQ.lo)} 时,欧洲人想要 ${b(Qd2)},但只有 ${b(Qs2)} 被提供:出现 ${b(Qd2 - Qs2)} 的<b>短缺</b>。买方抬高美元价格,回到 ${eu(E0.e)}。</p>
      <p>这是<b>浮动</b>汇率:和其他任何市场一样,市场力量推动它趋向均衡。如果政府想把本国货币维持在另一个汇率上,就必须自己买入或卖出该货币来填补差额,动用其储备。</p>
    `,
    cam: { target: [ST.fx + 0.6, 0, 0], az: 3, el: 4, dist: 31 }, lit: 'gap', look: {}, scene: 'fx',
    fig: "太贵,太便宜",
  },
  {
    kicker: '6.4', title: "货币需求的变动", sub: "以及它在另一种货币市场中的镜像",
    body: `
      <p class="lede">任何改变外国人对一国商品、服务或资产需求量的因素,都会使该国货币的需求移动,并改变均衡汇率。</p>
      <p>在以下情况下,美元需求<b>增加</b>(向右移动):</p>
      <ul>
        <li>欧洲人的<b>偏好</b>转向本国商品;</li>
        <li>欧洲的<b>收入</b>上升,于是欧洲人购买更多进口品,包括本国商品;</li>
        <li>本国的<b>价格水平</b>上涨得比欧洲慢,使本国商品相对更便宜;</li>
        <li>本国的<b>实际利率</b>相对于欧洲上升,使本国债券的相对收益更高(6.6);</li>
        <li>交易者<b>预期</b>美元会升值,于是现在就买入。</li>
      </ul>
      <p>在图中,在每个汇率下美元需求都增加了 ${b(M.FX.shift)}。美元<b>升值</b>,从 ${eu(E0.e)} 升到 ${eu(ED.e)},成交量从 ${b(E0.q)} 增加到 ${b(ED.q)}。</p>
      <p>下方的欧元市场从另一面讲述了同样的故事。为了买美元,欧洲人卖出欧元:<b>欧元供给</b>增加,欧元<b>贬值</b>,从 ${us(1 / E0.e)} 降到 ${us(1 / ED.e)}。当题目问到两个市场时,两个都要画:一种货币的需求增加,就是另一种货币的供给增加。</p>
      `,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 0 }, scene: 'shift',
    fig: "美元需求增加",
  },
  {
    kicker: '6.4', title: "货币供给的变动", sub: "当本国想从国外买入更多",
    body: `
      <p class="lede">凡是改变一国居民对他国商品、服务或资产需求量的因素,都会使该国货币的供给发生移动。</p>
      <p>当本国居民想从欧洲购买更多时,美元的供给<b>增加</b>(右移):</p>
      <ul>
        <li>本国<b>收入</b>上升,于是本国购买更多进口品;</li>
        <li>本国的偏好转向欧洲商品;</li>
        <li>本国物价水平上涨快于欧洲,欧洲商品相对变得更便宜(美元的需求也会下降);</li>
        <li>欧洲的实际利率相对本国上升,于是本国的储蓄者购买欧洲债券。</li>
      </ul>
      <p>在图中,美元的供给增加了 ${b(M.FX.shift)}:美元从 ${eu(E0.e)} <b>贬值</b>到 ${eu(ES.e)}。反过来看,本国买家需要更多欧元:欧元的需求增加,欧元升值,从 ${us(1 / E0.e)} 升到 ${us(1 / ES.e)}。</p>
      <p><b>关税和配额。</b>如果本国对欧洲商品征收关税或设置配额,本国就会少买这些商品,因此供给的美元减少:美元的供给<b>减少</b>(左移),美元升值。</p>
      <p>每种情形分两步判断:谁现在想买入或卖出哪种货币,然后看这对应哪条曲线。</p>
    `,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 1 }, scene: 'shift',
    fig: "美元供给增加",
  },
  {
    kicker: '6.4', title: "政策与汇率", sub: "货币政策和财政政策也会使货币升值或贬值",
    body: `
      <p class="lede">财政政策和货币政策会改变总需求、产出、价格水平和利率,并通过它们影响汇率。</p>
      <p><b>货币政策。</b>紧缩性政策(央行提高政策利率,或出售债券)会在短期内推高利率。本国资产回报更高,外国人会购买更多:美元的需求增加(同时本国储蓄者向国外投放减少,美元的供给减少)。美元升值。扩张性政策会降低利率,美元贬值。</p>
      <p><b>财政政策。</b>靠借款融资的扩张性财政政策会提高可贷资金的需求和实际利率:外国储蓄者购买本国债券,美元的需求增加,美元升值(详见 6.6)。紧缩性财政政策的作用则相反。</p>
      <table class="data"><tr><th>在本国</th><th>美元</th><th>美元币值</th></tr>
        <tr><td>实际利率上升</td><td>需求 ↑(供给 ↓)</td><td>升值</td></tr>
        <tr><td>物价水平上涨快于国外</td><td>需求 ↓,供给 ↑</td><td>贬值</td></tr>
        <tr><td>收入上升</td><td>供给 ↑</td><td>贬值</td></tr>
        <tr><td>对进口品征收关税</td><td>供给 ↓</td><td>升值</td></tr>
        <tr><td>外国收入上升</td><td>需求 ↑</td><td>升值</td></tr></table>
      <p>经济扩张也会提高本国收入,从而增加进口,这是反方向的拉力。除非题目指向这一渠道,否则按利率来判断。</p>
    `,
    cam: { target: [ST.shift + 0.2, -3.7, 0], az: -4, el: 4, dist: 28 }, lit: 'emkt', look: { supply: 0 }, scene: 'shift',
    fig: "同一变动,以欧元来看",
  },
  {
    kicker: '6.5', title: "汇率与净出口", sub: "货币升值,在国外卖得更少",
    body: `
      <p class="lede">一种货币升值时,该国出口下降、进口上升,因此净出口下降。货币贬值时,净出口上升。</p>
      <p>美元升值使本国商品对欧洲人更贵(如 6.2 中的牛仔裤),使欧洲商品对本国买家更便宜。欧洲人少买本国商品;本国多买欧洲商品。</p>
      <table class="data"><tr><th>每美元兑换的欧元</th><th>出口</th><th>进口</th><th>净出口</th></tr>
        ${[M.NXRANGE.lo, M.TRADE.e0, M.NXRANGE.hi].map(e => `<tr><td>${e.toFixed(2)}</td><td>${xa(e)}</td><td>${ma(e)}</td><td>${sg(nx(e))}</td></tr>`).join('')}</table>
      <p>(单位:十亿美元/年,数据为假设。)图中汇率在 ${eu(M.NXRANGE.lo)} 和 ${eu(M.NXRANGE.hi)} 之间变动时,本国净出口在 ${sg(nx(M.NXRANGE.lo))} 和 ${sg(nx(M.NXRANGE.hi))} 之间变动。</p>
      <p>结合 6.4 来看:凡是使一种货币升值的因素都会降低净出口,凡是使其贬值的因素都会提高净出口。要留意一个例外:外国收入上升会直接提高对本国出口的需求,即使美元同时升值。</p>
    `,
    cam: { target: [ST.nx - 1.6, 0, 0], az: -4, el: 5, dist: 36 }, lit: 'nxbar', look: {}, scene: 'nx',
    fig: "美元升值,卖得更少",
  },
  {
    kicker: '6.5', title: "净出口与总需求", sub: "汇率如何影响产出和物价",
    body: `
      <p class="lede">净出口是总需求的一部分(<i>C</i> + <i>I</i> + <i>G</i> + <i>X</i><sub>n</sub>)。净出口下降使 AD 左移;净出口上升使 AD 右移。</p>
      <p>移动的幅度大于净出口的变化:损失的出口销售就是损失的收入,这些收入又会进一步减少支出。边际消费倾向为 ${M.MPC} 时,支出乘数为 1 ÷ (1 − ${M.MPC}) = ${M.MULT}。</p>
      <p>当美元升值到 ${eu(M.NXRANGE.hi)} 时,本国净出口减少 ${b(nx(M.NXRANGE.hi))},在每个价格水平上 AD 左移 ${M.MULT} × ${Math.abs(nx(M.NXRANGE.hi))} = ${b(M.MULT * nx(M.NXRANGE.hi))}。短期内实际 GDP 下降(图中从 ${M.ADAS.yf} 降到 ${AD_DOWN.y.toFixed(0)}),价格水平下降(从 ${M.ADAS.p0} 降到 ${AD_DOWN.p.toFixed(1)}),失业上升。</p>
      <p>贬值的效果相反:净出口上升,AD 右移,产出和价格水平上升。处于衰退中的国家能从较弱的货币中获益;接近充分就业的国家则会面临通胀压力。</p>
      <p>考试时,要把传导链写到题目要求的终点:货币 → 净出口 → AD → 实际产出、价格水平和失业。</p>
    `,
    cam: { target: [ST.nx + 0.2, 0, 0], az: 3, el: 4, dist: 38 }, lit: 'adshift', look: {}, scene: 'nx',
    fig: "净出口使 AD 移动",
  },
  {
    kicker: '6.6', title: "实际利率与资本流动", sub: "储蓄流向收益更高的地方",
    body: `
      <p class="lede">金融资本流向实际利率相对较高的国家。</p>
      <p>在开放经济中,储蓄者可以在任何地方购买资产。各国实际利率的差异会改变国内外资产的相对价值:当本国实际利率从 ${M.R0.r}% 升到 ${M.R1.r}%,而欧洲保持不变时,本国债券成为更划算的选择。</p>
      <p>欧洲储蓄者购买本国债券,这是流入本国的<b>金融资本流入</b>:记入本国资本与金融账户的贷方。要付款,他们必须先买美元,因此<b>美元的需求增加</b>,美元<b>升值</b>,这里从 ${eu(E0.e)} 升到 ${eu(ED.e)}。(本国储蓄者也会把更多储蓄留在国内,因此美元的供给下降,推动方向相同。)</p>
      <p>本国相对实际利率下降则相反:资本流出,美元的需求下降,美元贬值。</p>
      <p>中央银行可以在短期内影响国内利率,进而影响净资本流入。当美联储提高政策利率时,美国利率相对其他国家上升,美元往往升值。</p>
    `,
    cam: { target: [ST.chain + 0.8, 0.6, 0], az: -3, el: 5, dist: 56 }, lit: 'inflow', look: {}, scene: 'chain',
    fig: "资本流入",
  },
  {
    kicker: '6.6', title: "开放经济中的可贷资金", sub: "资本流入增加资金供给",
    body: `
      <p class="lede">资本流入是在本国借出的外国储蓄:它增加本国可贷资金的供给。资本流出则使其减少。</p>
      <p>在可贷资金图(实际利率对可贷资金数量)上,本国政府多借 ${b(M.LF.borrow)}:可贷资金的需求右移,实际利率从 ${M.R0.r}% 升到 ${M.R1.r}%。</p>
      <p>较高的利率吸引了 ${b(M.LF.inflow)} 的外国储蓄:可贷资金的供给右移,即蓝色曲线。利率最终稳定在 ${M.R2.r}%,低于封闭经济下的水平,借出的资金数量从 ${b(M.R0.q)} 增加到 ${b(M.R2.q)}。</p>
      <p>资本来自国外,所以欧洲的可贷资金供给减少,其实际利率略有上升。资本流动会持续到引发它的差距缩小为止。</p>
      <p>题目可能要求你展示其中任何一项:可贷资金市场(利率)、外汇市场(汇率),或两者。要写明每个市场中的移动因素:这里政府借款使可贷资金的需求移动;资本流入使可贷资金的供给和美元的需求移动。</p>
    `,
    cam: { target: [ST.chain - 4.0, 2.8, 0], az: -4, el: 5, dist: 23 }, lit: 'lf', look: {}, scene: 'chain',
    fig: "外国储蓄借给本国",
  },
  {
    kicker: '6.6', title: "完整的传导链", sub: "从利率到总需求",
    body: `
      <p class="lede">一个变化,四张图。AP 题目常要求你一路追踪到底。</p>
      <ol>
        <li><b>可贷资金。</b>本国政府多支出 ${b(M.SPEND)},并靠借款支付:可贷资金的需求上升,实际利率从 ${M.R0.r}% 上升(外国储蓄到来后升至 ${M.R2.r}%)。</li>
        <li><b>美元市场。</b>金融资本流入;外国人为购买本国债券而买入美元。美元的需求上升,美元从 ${eu(E0.e)} 升值到 ${eu(ED.e)}。</li>
        <li><b>净出口。</b>出口从 ${xa(E0.e)} 降到 ${xa(ED.e)},进口从 ${ma(E0.e)} 升到 ${ma(ED.e)}:净出口减少 ${b(M.NXC)}。</li>
        <li><b>总需求。</b>支出使 AD 右移 ${M.MULT} × ${M.SPEND} = ${b(M.PUSH)};净出口的下降又把它拉回 ${M.MULT} × ${Math.abs(M.NXC)} = ${b(M.DROP)}。AD 最终比起点右移 ${b(M.PUSH + M.DROP)}。</li>
      </ol>
      <p>财政扩张的一部分通过美元走强而流失:净出口被挤出,就像私人投资被较高的利率挤出一样(图中略去了这一点,以便只显示净出口)。</p>
      <p>扩张性货币政策沿着这条链反向运行,并且自我强化:利率降低、资本流出、美元走弱、净出口上升,AD 进一步右移。</p>
    `,
    cam: { target: [ST.chain + 0.6, -0.2, 0], az: -3, el: 4, dist: 55 }, lit: 'adc', look: {}, scene: 'chain',
    fig: "利率、资本、货币、贸易、产出",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bopA = s => M.bopAt(M.uOf(s, 'bop'));
const fxE = s => M.fxRate(M.uOf(s, 'fx'));
const shiftNow = s => { const u = M.shiftU(M.uOf(s, 'shift')), w = NOW.supply; return M.fxEq(u * (1 - w), u * w); };
const chain = s => M.chainVals(M.chainAt(M.uOf(s, 'chain')));
export const PLATES = {
  caentries: { text: "经常账户的各项,按它们落下的顺序:出口(贷方)、进口(借方)、来自国外的净收入、净单方面转移。每一项都从上一项结束处开始:即累计总额。", facts: () => [['exports', `+${V.x}`], ['imports', `${sg(V.m)}`], ["净收入", sg(V.inc)], ["净转移", sg(V.tr)]] },
  cfaentries: { text: "向外国人出售资产会带来资金流入,记为贷方(流入);在国外购买资产会使资金流出,记为借方(流出)。", facts: () => [["外国对本国资产的购买", `+${V.in}`], ["本国对外国资产的购买", sg(V.out)]] },
  cabar: { text: "经常账户余额:净出口 + 来自国外的净收入 + 净转移支付。低于零,即为逆差。", facts: () => [["贸易差额", sg(M.NX0)], ["经常账户", sg(M.CA)]] },
  cfabar: { text: "资本与金融账户余额:顺差,即金融资本净流入,恰好与经常账户逆差一样大。", facts: () => [['CFA', sg(M.CFA)], ['CA', sg(M.CA)]] },
  sum: { text: "国际收支:每一笔贷方都有一笔借方与之对应,所以 CA + CFA = 0。累计总额回到零。", facts: s => { const a = bopA(s); return [["计入", `${M.bopShown(M.uOf(s, 'bop'))} of ${M.BOP.length}`], ['credits', `${M.CREDITS}`], ['debits', `${M.DEBITS}`], ["CA + CFA", a.sum > 0.5 ? '0' : '…']]; } },
  eur: { text: "假设一年中,1 美元的欧元价格。上升:美元升值。下降:美元贬值。", facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["每美元兑欧元数", e.toFixed(3)]]; } },
  usd: { text: "1 欧元的美元价格:每美元兑欧元数的倒数。它总是朝相反方向变动。", facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["每欧元兑美元数", (1 / e).toFixed(3)], ["两者的乘积", '1']]; } },
  tags: { text: `本国价值 $${M.TAGS.usGood} 的牛仔裤按欧元标价(× 每美元兑欧元数),欧洲价值 €${M.TAGS.euGood} 的奶酪按美元标价(÷ 每美元兑欧元数)。`, facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["以欧元计价的牛仔裤", eu(M.inEuros(M.TAGS.usGood, e))], ["以美元计价的奶酪", us(M.inDollars(M.TAGS.euGood, e))]]; } },
  dd: { text: "美元需求:想买本国商品、服务和资产的欧洲人必须购买美元。需求曲线向下倾斜:美元变便宜,这些东西对他们来说都变便宜。", facts: () => [["Qd", `${M.FX.d0} − ${M.FX.ds}e`], ["在 e*", `${E0.q}`]] },
  ss: { text: "美元供给:本国居民卖出美元换取欧元,以购买欧洲的商品、服务和资产。供给曲线向上倾斜:美元变贵,欧洲的东西对他们来说就变便宜。", facts: () => [["Qs", `${M.FX.s0} + ${M.FX.ss}e`], ["在 e*", `${E0.q}`]] },
  gap: { text: "汇率高于均衡水平时,供给的美元多于需求的美元,出现过剩,汇率下降;低于均衡水平时,出现短缺,汇率上升。", facts: s => { const e = fxE(s); return [["当前汇率", eu(e)], ["需求量", M.Qd(e).toFixed(0)], ["供给量", M.Qs(e).toFixed(0)], ['gap', f(M.Qs(e) - M.Qd(e), 0)]]; } },
  eq: { text: "需求与供给相交之处:均衡汇率和美元的交易量。", facts: () => [['e*', eu(E0.e)], ['Q*', b(E0.q)]] },
  dmkt: { text: "变动前的美元市场:需求 D$1 与供给 S$1 相交于 e1。", facts: () => [['e1', eu(E0.e)], ['Q1', `${E0.q}`]] },
  dmove: { text: "发生移动的曲线用红色表示。美元需求增加会抬高美元的价格:美元升值。供给增加则压低其价格:美元贬值。", facts: s => { const q = shiftNow(s); return [["每美元兑欧元数", q.e.toFixed(3)], ["美元数量", q.q.toFixed(0)]]; } },
  apprec: { text: "价格轴上的箭头:美元的欧元价格变动了多少。", facts: s => { const q = shiftNow(s); return [['from', eu(E0.e)], ['to', eu(q.e)], ['change', `${q.e >= E0.e ? '+' : '−'}${pc(M.pctChange(E0.e, q.e), 1)}`]]; } },
  emkt: { text: "欧元市场,以每欧元的美元数标价:它是美元市场的镜像。欧洲人买美元就是供给欧元;本国居民买欧元就是需求欧元。它的价格始终是 1 ÷(每美元兑欧元数)。", facts: s => { const q = shiftNow(s); return [["每欧元兑美元数", (1 / q.e).toFixed(3)], ['before', (1 / E0.e).toFixed(3)]]; } },
  gauge: { text: "汇率在弱美元与强美元之间摆动。", facts: s => [["每美元兑欧元数", M.nxRate(s).toFixed(3)]] },
  trade: { text: "美元变贵时,本国出口下降,进口上升。", facts: s => { const e = M.nxRate(s); return [['exports', xa(e).toFixed(0)], ['imports', ma(e).toFixed(0)]]; } },
  nxbar: { text: "净出口:出口减进口。美元升值时下降,贬值时上升。", facts: s => [["净出口", sg(nx(M.nxRate(s)))]] },
  adas: { text: "本国的总需求与总供给。AD1 是净出口为零时 AD 的位置。", facts: () => [["充分就业产出", `${M.ADAS.yf}`], ["AD1 处的价格水平", `${M.ADAS.p0}`]] },
  adshift: { text: "现在的 AD:移动幅度为净出口的变化量乘以支出乘数。", facts: s => { const n = nx(M.nxRate(s)), q = M.adEq(M.MULT * n); return [["净出口的变化", sg(n)], ["AD 移动", sg(M.MULT * n)], ["实际 GDP", q.y.toFixed(0)], ["价格水平", q.p.toFixed(1)]]; } },
  lf: { text: "本国的可贷资金。政府借款使需求右移(红色);资本流入使供给右移(蓝色)。", facts: s => { const v = chain(s); return [["实际利率", `${v.r.toFixed(2)}%`], ["借出的资金", v.q.toFixed(0)]]; } },
  inflow: { text: "外国储蓄被本国较高的实际利率吸引:金融资本流入,记入本国 CFA 的贷方。", facts: () => [['inflow', b(M.LF.inflow)], ["本国汇率", `${M.R0.r}% → ${M.R1.r}%`]] },
  fxc: { text: "外国人购买本国债券必须购买美元:美元需求上升,美元升值。", facts: s => [["每美元兑欧元数", chain(s).e.toFixed(3)]] },
  nxc: { text: "美元变贵:出口下降,进口上升,净出口下降。", facts: s => { const v = chain(s); return [['exports', v.x.toFixed(0)], ['imports', v.m.toFixed(0)], ["净出口", sg(v.nx)]]; } },
  adc: { text: "AD 被支出推向右方,又因净出口下降被拉回一部分。", facts: s => { const v = chain(s), q = M.adEq(v.shift); return [["AD 移动", sg(v.shift)], ["实际 GDP", q.y.toFixed(0)], ["价格水平", q.p.toFixed(1)]]; } },
};
