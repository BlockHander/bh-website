// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const { money, pc } = M;
const m2 = v => money(v, 2);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cap = s => s[0].toUpperCase() + s.slice(1);
const P = M.PAY, S = M.SI, I = M.INC, L = M.LIFE, F = M.INF, G = M.GOAL, LN = M.LOAN, C = M.CARD;

const apyTable = tbl(['compounded', ...M.FREQ.map(([n]) => n)], [["APR 为 6% 时的 APY", ...M.APYS.map(a => pc(a, 3))]]);
const dblTable = tbl(['rate', ...M.DBL.map(r => pc(r, 0))], [["72 法则", ...M.DBL72.map(y => `${y} years`)], ['exactly', ...M.DBL.map(r => `${M.dblExact(r).toFixed(1)} years`)]]);
const vehTable = tbl(['', ...M.VEH.map(v => v.name)], [
  ['APY', ...M.VEH.map(v => pc(v.apy, 2))],
  ["最低开户金额", ...M.VEH.map(v => money(v.min))],
  ["月费", ...M.VEH.map(v => v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none')],
  ['access', "随时取款", "随时取款，可开少量支票", `锁定 ${M.VEH[2].lock} 个月；提前取款有罚金`],
  [`${money(M.VEH_BIG)} 一年`, ...M.VEH.map(v => `${money(M.vehNet(v, M.VEH_BIG), 2)}`)],
  [`${money(M.VEH_SMALL)} 一年`, ...M.VEH.map(v => `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${money(Math.abs(M.vehNet(v, M.VEH_SMALL)), 2)}`)]]);
const kindTable = tbl(['loan', 'APR', `${money(M.KIND_PRINC)} 第一年的利息`], M.KINDS.map(([n, r, s]) => [`${n} (${s ? 'secured' : 'unsecured'})`, pc(r, 1), money(M.kindInt(r))]));
const tierTable = tbl(["FICO 分数", ...M.TIERS.map(t => `${t[0]}–${t[1] - 1}`)], [['range', ...M.TIERS.map(t => t[2])], ["提供的 APR", ...M.TIERS.map(t => pc(t[3], 0))]]);
const termTable = tbl(['term', "月供", "利息总额"], M.TERMS.map(t => [`${t.n} months`, m2(t.pay), m2(t.int)]));
const cardTable = tbl(['paying', "第一次还款额", "还清所需月数", "利息总额"], [
  [`最低还款额（${pc(C.minPct, 0)}，至少 ${money(C.floor)}）`, m2(M.CARD_M1), `${M.CARD_MIN.months}（${Math.floor(M.CARD_MIN.months / 12)} 年 ${M.CARD_MIN.months % 12} 个月）`, m2(M.CARD_MIN.interest)],
  [`每月 ${money(C.fixed)}`, m2(C.fixed), `${M.CARD_FIX.months}`, m2(M.CARD_FIX.interest)]]);
const carTable = tbl(['', "首付款", 'borrowed', 'APR', "月供", "利息总额"], M.CAR_CASES.map(c => [c.name, money(c.down), money(c.P), pc(c.r, 0), m2(c.pay), m2(c.int)]));

export const PAGES = [
  {
    kicker: "第 3 章", title: "个人储蓄与借款", sub: "赚到的利息，付出的利息",
    body: `
      <p class="lede">利息是金钱随时间产生的价格。储蓄者得到它，借款者支付它。同样的算术两头都适用。</p>
      <p>图中每月向一个年利率 ${pc(M.OPEN.apr, 0)}、按月复利的账户存入 ${money(M.OPEN.d)}，持续 ${M.OPEN.years} 年。存款合计 ${money(M.OPEN_IN)}（蓝色）。余额达到 ${money(M.OPEN_END)}：其余 ${money(M.OPEN_INT)} 是利息（红色），其中大部分是在之前的利息上赚到的利息。</p>
      <p>反过来看，年利率 ${pc(C.apr, 0)} 的信用卡余额以同样的方式对借款人不利地增长：${money(C.B)} 只还最低还款额，要花 ${Math.floor(M.CARD_MIN.months / 12)} 年，利息共 ${money(M.CARD_MIN.interest)}。</p>
      <p>本章跟着一位消费者走过金融体系：先作为<b>储蓄者</b>，选择存多少、存在哪里；然后作为<b>借款人</b>，选择贷款、建立信用、管理债务。</p>
      <p>这是 AP Business with Personal Finance 第 3 单元的第 1 部分。第 3 单元的第 1、2 部分合起来占选择题部分的 25–35%，Personal Finance 自由问答题要求你读懂一个家庭的数字，并建议它如何实现目标。</p>`,
    cam: cam1('open', -10, 6), lit: 'interest', look: {}, scene: 'open',
    fig: "存款，以及存款上的利息",
  },
  {
    kicker: '3.1', title: "人们为什么储蓄", sub: "收入、支出与目标",
    body: `
      <p class="lede">大多数消费者通过为某个组织工作来<b>获得收入</b>：企业、非营利组织或政府。另一些人的收入来自自营职业、出租房产、政府项目、投资或退休账户。</p>
      <p>收入花在能解决问题、满足需要和欲望的产品上，没花掉的可以<b>储蓄</b>。图中把一个假想月份的净收入 ${money(P.net)} 分成：花掉 ${money(P.spend)}，存下 ${money(M.SAVE)}，占 ${pc(M.SAVE_RATE, 0)}。</p>
      <p>人们为这些而储蓄：</p>
      <ul>
        <li><b>未来的大额购买</b>：汽车、住房、大学学费；</li>
        <li><b>紧急情况</b>：失业、生病、修车；</li>
        <li><b>退休</b>：停止工作后的一项收入来源。</li>
      </ul>
      <p>这 ${money(M.SAVE)} 每月分给这三项：${P.goals.map(([n, a]) => `${money(a)} 到 ${n}`).join(', ')}。${P.months} 个月后分别是 ${P.goals.map(([n, a]) => `${money(a * P.months)}`).join(', ')}。</p>
      <p>带着目标储蓄，比把剩下的存起来更容易：目标给出一个金额、一个日期和一个坚持下去的理由。</p>`,
    cam: { target: [ST.save - 0.4, 0, 0], az: -8, el: 14, dist: 40 }, lit: 'saving', look: {}, scene: 'save',
    fig: "一个月的薪水，三个目标",
  },
  {
    kicker: '3.1', title: "单利与复利", sub: "储蓄形成一项会生息的资产",
    body: `
      <p class="lede">存下来的钱是一项个人<b>资产</b>，它可以赚取<b>利息</b>：银行或信用合作社为使用这笔钱而支付的款项，是当前或未来的一项收入来源。</p>
      <p>储蓄者赚到的利息取决于<b>利率</b>、<b>储蓄金额</b>、<b>储蓄工具的类型</b>（本章后面会讲）以及<b>经济状况</b>，经济状况使利率上下波动。</p>
      <p><b>单利</b>只对本金支付：${money(S.P)} 按 ${pc(S.r, 0)} 每年赚 ${money(S.P * S.r)}，${S.years} 年后共 ${money(M.SI_SIMPLE)}。</p>
      <p><b>复利</b>对整个余额支付，包括已经赚到的利息。第一年 ${money(S.P)} 赚 ${money(S.P * S.r)}，变成 ${m2(M.SI_Y1)}；第二年赚 ${m2(M.SI_Y1 * S.r)}，变成 ${m2(M.SI_Y2)}。${S.years} 年后：</p>
      <div class="eq">${money(S.P)} × (1 + ${S.r})<sup>${S.years}</sup> = ${m2(M.SI_COMP)}</div>
      <p>一般地，<i>A</i> = <i>P</i>(1 + <i>r</i>/<i>n</i>)<sup><i>nt</i></sup>，其中 <i>P</i> 是本金，<i>r</i> 是年利率，<i>n</i> 是每年的复利次数，<i>t</i> 是年数。红色的带是利息的利息：到第 ${S.years} 年为 ${m2(M.SI_COMP - M.SI_SIMPLE)}。时间承担了大部分工作，这就是为什么早点开始很重要。</p>`,
    cam: cam1('interest'), lit: 'compound', look: {}, scene: 'interest',
    fig: "单利与复利的对比",
  },
  {
    kicker: '3.1', title: "APR、APY 与时间", sub: "利息多久复利一次，以及钱要多久翻倍",
    body: `
      <p class="lede">账户的利率有两种报法。<b>APR</b>（年名义利率，annual percentage rate）是复利之前的年利率。<b>APY</b>（年化收益率，annual percentage yield）是余额一年实际赚到的，包括复利。</p>
      <div class="eq">APY = (1 + APR/<i>n</i>)<sup><i>n</i></sup> − 1</div>
      ${apyTable}
      <p>利息复利得越频繁，同样的 APR 对应的 APY 就越高。储蓄账户和定期存单（CD）宣传的是 APY，所以可以直接比较各种方案；贷款和信用卡则按 APR 报价。</p>
      <p><b>72 法则</b>估算钱要多久翻倍：用 72 除以以百分数表示的年利率。图中让 ${money(S.P)} 在三种利率下增长：</p>
      ${dblTable}
      <p>利率翻倍，翻倍所需的时间大致减半。在整个工作生涯中，差别很大：利率 ${pc(M.DBL[1], 0)} 时，钱在 ${4 * M.DBL72[1]} 年里大约翻四次，是起始金额的十六倍；利率 ${pc(M.DBL[0], 0)} 时，只翻两次。</p>`,
    cam: cam1('apy'), lit: 'r1', look: {}, scene: 'apy',
    fig: "在 3%、6% 和 9% 下翻倍",
  },
  {
    kicker: '3.1', title: "储蓄的激励", sub: "自动计划、退休计划、健康储蓄账户",
    body: `
      <p class="lede">有些计划能让储蓄更容易，或更划算。</p>
      <ul>
        <li><b>自动储蓄计划</b>在每个发薪期，把一笔固定的收入转入储蓄，让它没机会被花掉。</li>
        <li><b>退休储蓄计划</b>，例如雇主的 401(k) 或 IRA，让个人在为退休储蓄时节省税款。许多雇主还会添加<b>配套缴款</b>。</li>
        <li><b>健康储蓄账户</b>（HSA）让个人为健康相关支出而存的钱节省税款。</li>
      </ul>
      <p>假设一位员工每份薪水中拿出 ${money(I.contrib)} 存入税前退休计划。这 ${money(I.contrib)} 不征收 ${pc(I.tax, 0)} 的所得税，所以实发工资只减少 ${money(M.INC_TAKE)}：${money(I.contrib)} − ${pc(I.tax, 0)} × ${money(I.contrib)}。</p>
      <p>雇主按缴款的 ${pc(I.match, 0)} 配套，即 ${money(M.INC_MATCH)}。于是 ${money(M.INC_TOTAL)} 进入储蓄，而实发工资只少了 ${money(M.INC_TAKE)}：每放弃 1 美元，近乎存下 ${(M.INC_TOTAL / M.INC_TAKE).toFixed(1)} 美元。</p>
      <p>没有拿到的配套缴款，就是白白放在桌上的钱，所以预算还有余地的家庭，通常至少缴到足以拿满配套缴款。</p>`,
    cam: cam1('incent'), lit: 'match', look: {}, scene: 'incent',
    fig: "一笔 $200 的缴款",
  },
  {
    kicker: '3.1', title: "储蓄的障碍", sub: "收入、支出与心理",
    body: `
      <p class="lede">有些储蓄的障碍与钱有关：<b>收入不稳定</b>（季节性工作、零工、佣金），或<b>经常性支出超过收入</b>，使人没有钱可存。</p>
      <p>另一些是心理上的：</p>
      <ul>
        <li><b>即时满足</b>：现在的奖励感觉比以后更大的奖励更大。</li>
        <li><b>冲动消费</b>：计划外的购买挤掉了计划。</li>
        <li><b>生活方式膨胀</b>：收入上升，支出也随之上升，所以加薪永远变不成储蓄。</li>
      </ul>
      <p>图中跟踪一位假想的员工，年收入 ${money(L.inc0)}，每年加薪 ${pc(L.g, 0)}。支出从 ${money(L.spend0)} 开始。如果支出与收入同步增长（红色），这位员工第一年存 ${money(L.inc0 - L.spend0)}，${L.years} 年共存 ${money(M.LIFE_SAVED_A)}。如果把支出的增长控制在 ${pc(L.held, 0)}（蓝色），大致与物价同步，每次加薪的大部分都会存下来：同样的 ${L.years} 年共存 ${money(M.LIFE_SAVED_B)}。</p>
      <p>自动储蓄、设定目标，以及在计划外购买前先等一等，都能对抗这些力量。</p>`,
    cam: cam1('barrier'), lit: 'lifestyle', look: {}, scene: 'barrier',
    fig: "生活方式膨胀",
  },
  {
    kicker: '3.1', title: "PESTEL 因素与储蓄", sub: "经济、通货膨胀、税收与法律",
    body: `
      <p class="lede">家庭之外的因素，既改变储蓄的价值，也改变储蓄的难度。</p>
      <p><b>经济（Economic）。</b>经济的稳定性和表现影响收入和生活成本。经济疲软时，人们可能失去收入；经济强劲时，生活成本可能上涨。无论哪种情况，都可能让支付必要开支之后剩下的钱更少。</p>
      <p><b>通货膨胀</b>，即商品和服务价格的上涨，侵蚀储蓄的<b>购买力</b>：同样的钱以后能买到的更少。图中把 ${money(F.P)} 存在年利率 ${pc(F.rate, 0)} 的账户里，而物价每年上涨 ${pc(F.infl, 0)}。${F.years} 年后，余额是 ${money(M.INF_NOM)}（蓝色），但它只能买到今天 ${money(M.INF_REAL)} 能买到的东西（红色）。预期的损失可能使人不愿储蓄，或促使储蓄者转向回报更高的工具。</p>
      <p><b>政治（Political）。</b>政府的税收政策可以鼓励储蓄：个人存入为退休、医疗、育儿或其他用途指定的账户的钱，可以不计入应税收入。</p>
      <p><b>法律（Legal）。</b>政府机构监管商业银行和信用合作社等金融机构，以保护消费者并保持机构稳定。FDIC 为银行的存款提供保险，NCUA 为信用合作社的存款提供保险，Consumer Financial Protection Bureau 则执行消费金融法律。</p>`,
    cam: cam1('pestel'), lit: 'real', look: {}, scene: 'pestel',
    fig: "美元，以及它们能买到什么",
  },
  {
    kicker: '3.1', title: "储蓄计划", sub: "存多少，为了什么，到何时",
    body: `
      <p class="lede">消费者存多少，取决于个人和财务<b>目标</b>，以及当前的<b>收入和支出</b>。有明确目标、障碍更少的人，往往存得更多。</p>
      <p>计划把目标变成每月的金额。一位假想的储蓄者想在 ${G.months} 个月内攒下 ${money(G.amt)} 作为买车的首付，账户年利率 ${pc(G.apr, 0)}、按月复利。每月利息按 ${pc(G.apr, 0)} ÷ 12 计算，则每月的存款是</p>
      <div class="eq">${money(G.amt)} × <i>i</i> ÷ ((1 + <i>i</i>)<sup>${G.months}</sup> − 1) = ${m2(M.GOAL_DEP)}</div>
      <p>存款合计 ${m2(M.GOAL_IN)}（蓝色）；利息增加 ${m2(M.GOAL_INT)}（红色）。没有利息的话，每月需要 ${m2(G.amt / G.months)}。时间很短，利息起不了多少作用：短期目标的大部分是储蓄者自己的存款。</p>
      <p><b>应急基金</b>通常排在第一位。常见的经验法则是 ${M.EMERG.lo} 到 ${M.EMERG.hi} 个月的必要开支：必要开支每月 ${money(M.EMERG.essentials)}，就是 ${money(M.EMERG.lo * M.EMERG.essentials)} 到 ${money(M.EMERG.hi * M.EMERG.essentials)}，放在能快速、安全取用的地方。</p>
      <p>然后计划要核对预算：每月 ${m2(M.GOAL_DEP)} 能不能从扣除开支后的收入里拿出来？如果不能，就必须改变目标的金额、日期或支出。</p>`,
    cam: cam1('plan'), lit: 'pdep', look: {}, scene: 'plan',
    fig: "为一个目标存款",
  },
  {
    kicker: '3.1', title: "储蓄工具", sub: "储蓄账户、货币市场账户和定期存单",
    body: `
      <p class="lede">消费者根据存多少、目标、时间范围、PESTEL 因素，以及银行和信用合作社提供的<b>储蓄工具</b>的好处和成本，来选择如何存、存在哪里。</p>
      <ul>
        <li><b>储蓄账户</b>是一种通常付息的存款账户。它可能收取月费。</li>
        <li><b>货币市场账户</b>与之相似，但可能要求更高的最低存款额，收取更高的月费，利率更高，取现也更方便。</li>
        <li><b>定期存单</b>（CD）通常是三者中利率最高的，不收月费，但资金在一段固定时间内被锁定，通常为一个月到五年，而且一般要求更高的最低存款额。</li>
      </ul>
      <p>某家银行的假想条款：</p>
      ${vehTable}
      <p>取舍：更高的利息伴随着更高的最低额或更不便的取用。有 ${money(M.VEH_BIG)} 时，定期存单赚得最多。只有 ${money(M.VEH_SMALL)}，低于货币市场账户的最低额，它的费用会超过它的利息，除非这笔钱可以锁起来，否则储蓄账户胜出。</p>
      <p>消费者还会权衡风险、地点、便利和声誉。三者都有<b>联邦保险</b>：银行倒闭时，存款人不会损失存款，每位存款人在每家银行的每种所有权类别下最高保到 ${money(M.FDIC.limit)}。在一家银行一个名下有 ${money(M.FDIC.bal)} 的人，有 ${money(M.FDIC_OVER)} 不受保险保护。</p>`,
    cam: cam1('vehicles'), lit: 'v-mma', look: {}, scene: 'vehicles',
    fig: "一年的利息，减去费用",
  },
  {
    kicker: '3.1', title: "支票账户、支付应用和加密货币", sub: "其余的钱放在哪里",
    body: `
      <p class="lede">没有储蓄的钱可能以<b>现金</b>的形式持有，或存在<b>支票账户</b>里，这也是一种有联邦保险的存款账户。</p>
      <p>支票账户是为频繁的交易而设计的：存款、取款、借记卡消费和支付。它们通常只付很少的利息或不付利息，还可能收费，例如月度维护费，以及花得超过余额时的<b>透支费</b>。消费者根据费用、取用方式（ATM、网上银行）以及日常消费的便利性来选择。</p>
      <p>有些人把储蓄放在：</p>
      <ul>
        <li><b>移动支付账户</b>里，花钱很方便；</li>
        <li><b>加密货币账户</b>里，用户希望它作为一种资产升值，不过它的价格也可能大幅下跌。</li>
      </ul>
      <p>除非由有保险的金融机构提供，否则这些<b>没有联邦保险</b>，通常也不付息。</p>
      <p>图中按取用的方便程度和付息的多少绘出钱可以放在哪里：蓝色有保险，红色没有。没有哪种工具两方面都最好：取用越方便，利息越少。家庭通常把钱分开放：支票账户用来消费，储蓄账户放应急基金，定期存单或货币市场账户放暂时用不到的钱。</p>`,
    cam: cam1('access'), lit: 'uninsured', look: {}, scene: 'access',
    fig: "取用方便与利息的对比",
  },
  {
    kicker: '3.2', title: "人们为什么借款，谁来放贷", sub: "银行、信用合作社和其他贷款机构",
    body: `
      <p class="lede">消费者通常借款，是为了购买花费超出当前收入和储蓄的商品或服务：汽车、房子、大学学费。他们也可能借款来应对紧急情况，在购买时保住自己的储蓄，或者图方便。</p>
      <p><b>商业银行</b>和<b>信用合作社</b>用从储蓄者那里收到的存款，向消费者、企业、非营利组织和政府放贷。图中，存款从储蓄者流入（蓝色），再作为贷款流向借款人（红色）。借款人连本带息偿还；银行向储蓄者支付较低的利率，并留下差额。</p>
      <p>把 ${money(M.BANK.amt)} 存款贷出去，一家假想的银行付 ${pc(M.BANK.dep, 0)}、收 ${pc(M.BANK.loan, 0)}，每年付给储蓄者 ${money(M.BANK_PAYS)}，收进 ${money(M.BANK_EARNS)}：${money(M.BANK_SPREAD)} 的利差，用来覆盖它的成本、未偿还贷款的损失和它的利润。</p>
      <p>其他贷款机构：</p>
      <ul>
        <li><b>信用卡公司</b>；</li>
        <li><b>零售商店</b>，提供店铺卡和结账时的分期付款；</li>
        <li><b>抵押贷款机构</b>，用于购房；</li>
        <li><b>另类金融服务</b>：发薪日贷款、支票兑现服务和即时退税，它们以高昂的成本预付资金。</li>
      </ul>`,
    cam: { target: [ST.lend, 0.4, -1], az: -6, el: 30, dist: 42 }, lit: 'bank', look: {}, scene: 'lend',
    fig: "存款变成贷款",
  },
  {
    kicker: '3.2', title: "有担保债务与无担保债务", sub: "负债、利息与抵押品",
    body: `
      <p class="lede">借款产生一项个人<b>负债</b>，即债务。贷款必须连本带息偿还。</p>
      <p>利率和还款条件随以下因素而不同：</p>
      <ul>
        <li><b>贷款机构</b>；</li>
        <li><b>贷款类型</b>；</li>
        <li><b>借款金额</b>；</li>
        <li>借款人的<b>信用记录</b>。</li>
      </ul>
      <p>为可以作为<b>抵押品</b>的东西（例如汽车和房子）发放的贷款是<b>有担保贷款</b>：如果借款人不还款，贷款机构可以收走汽车或房子。贷款机构的风险较小，所以有担保贷款的利率通常低于一般的消费贷款，后者是<b>无担保</b>的。</p>
      <p>同一位信用良好的借款人的假想 APR：</p>
      ${kindTable}
      <p>同样的 ${money(M.KIND_PRINC)}，作为抵押贷款一年花 ${money(M.kindInt(M.KINDS[0][1]))}，作为信用卡余额一年花 ${money(M.kindInt(M.KINDS[3][1]))}。这个差距就是为什么用信用卡付大额消费并带着余额不还，是最昂贵的借款方式之一。</p>`,
    cam: cam1('secured'), lit: 'secured', look: {}, scene: 'secured',
    fig: "各类贷款的 APR",
  },
  {
    kicker: '3.2', title: "消费者保护", sub: "条款清晰、催收公平、机会平等",
    body: `
      <p class="lede">消费者保护法要求贷款机构清楚、明确地说明信贷条款，规范债务的催收方式，并禁止歧视性放贷。</p>
      <ul>
        <li><b>《诚实借贷法》</b>（Truth in Lending Act，1968 年）要求贷款机构在借款人签字之前，用一个标准表格披露信贷成本。以一笔假想的 ${money(LN.P)}、${pc(LN.apr, 0)}、${LN.n} 个月的汽车贷款为例，图中展示了它：<b>APR</b> ${pc(LN.apr, 2)}，<b>融资费用</b> ${m2(M.LOAN_INT)}，<b>融资金额</b> ${m2(LN.P)}，<b>还款总额</b> ${m2(M.LOAN_TOTAL)}。</li>
        <li><b>《公平债务催收作业法》</b>（Fair Debt Collection Practices Act，1977 年）限制债务催收人可以做的事：不得骚扰、威胁或作虚假陈述，也不得在不合理的时间打电话。</li>
        <li><b>《平等信贷机会法》</b>（Equal Credit Opportunity Act，1974 年，1976 年扩大适用范围）禁止贷款机构因种族、肤色、宗教、国籍、性别、婚姻状况或年龄，或因收入来自公共援助而歧视借款人。</li>
      </ul>
      <p>这种披露使报价可以比较：两笔同样金额的贷款，无论费用和条款如何，都可以按各自的 APR 和融资费用并排比较。</p>`,
    cam: { target: [ST.protect, -0.4, 0], az: -4, el: 14, dist: 37 }, lit: 'apr', look: {}, scene: 'protect',
    fig: "Truth in Lending 表格",
  },
  {
    kicker: '3.2', title: "信用度", sub: "贷款机构如何判断违约风险",
    body: `
      <p class="lede">贷款机构面临借款人<b>违约</b>的风险：不偿还贷款。所以贷款机构更愿意借给风险较小的人：现有债务少、收入和储蓄高、有按时还款的记录。</p>
      <p>为了判断借款人的<b>信用度</b>，贷款机构收集有关收入、储蓄和现有债务的信息，并查看借款人的<b>信用报告</b>，即过去使用信贷的记录。</p>
      <p>一项衡量指标是<b>债务收入比</b>：每月债务还款额除以每月税前收入。一位每月还债 ${money(M.DTI.debt)}、月收入 ${money(M.DTI.gross)} 的借款人，比率是 ${pc(M.DTI_R, 0)}。比率越低，借款人承担新还款的余地就越大。</p>
      <p>愿意借给风险较高的借款人的贷款机构，收取更高的利率。图中按 FICO 的分数区间显示假想的汽车贷款利率：</p>
      ${tierTable}
      <p>另类金融服务借钱给风险最高的借款人，成本也最高。一笔发薪日贷款，每借 ${money(M.PAYDAY.per)}、${M.PAYDAY.days} 天收 ${money(M.PAYDAY.fee)} 的费用，APR 为 ${M.PAYDAY.fee} ÷ ${M.PAYDAY.per} × 365 ÷ ${M.PAYDAY.days} = ${pc(M.PAYDAY_APR, 0)}。</p>`,
    cam: cam1('credit'), lit: 'you', look: {}, scene: 'credit',
    fig: "分数更高，利率更低",
  },
  {
    kicker: '3.2', title: "信用报告与信用分数", sub: "征信机构记录什么，谁能看到",
    body: `
      <p class="lede"><b>征信机构</b>（信用报告机构）制作信用报告。美国的三大全国性征信机构是 Equifax、Experian 和 TransUnion。</p>
      <p>每当消费者与金融机构打交道，它们就会收集信息：开立账户、办理银行贷款、申请信用卡、还款（或漏还）。报告列出消费者的账户、余额、信用额度、还款记录和最近的信贷申请。</p>
      <p>报告包含<b>信用分数</b>，或是它的依据，信用分数概括了消费者过去使用信贷的情况。使用最广泛的是 FICO 分数，范围从 300 到 850。FICO 对五个因素的一般权重：</p>
      <ul>${M.FICO.map(([n, w]) => `<li><b>${n}</b>: ${pc(w, 0)}</li>`).join('')}</ul>
      <p>“欠款金额”包括<b>信用使用率</b>：余额占信用额度的比例。额度 ${money(M.UTIL.limit)} 的卡上有 ${money(M.UTIL.bal)} 余额，使用率为 ${pc(M.UTIL_R, 0)}；还掉一部分会降低这个比率，往往还会提高分数。</p>
      <p>报告可以提供给潜在的<b>贷款机构</b>、<b>雇主</b>、<b>房东</b>、<b>保险公司</b>和<b>政府机构</b>。消费者可以在 AnnualCreditReport.com 从每家征信机构免费获取自己的报告（最频繁可每周一次），并对其中的错误提出异议。</p>`,
    cam: { target: [ST.score, 0.2, 0], az: -3, el: 4, dist: 31 }, lit: 'f0', look: {}, scene: 'score',
    fig: "FICO 分数由什么构成",
  },
  {
    kicker: '3.2', title: "贷款还款", sub: "分期摊还，以及债务的分量",
    body: `
      <p class="lede"><b>分期摊还</b>的贷款按相等的月供偿还。每期还款先支付当月对未还余额的利息；剩下的用来偿还本金。</p>
      <div class="eq">月供 = <i>P</i> × <i>i</i> ÷ (1 − (1 + <i>i</i>)<sup>−<i>n</i></sup>)</div>
      <p>其中 <i>P</i> 是借款金额，<i>i</i> 是 APR ÷ 12，<i>n</i> 是月数。${money(LN.P)}、${pc(LN.apr, 0)}、${LN.n} 个月的贷款，月供是 ${m2(M.LOAN_PAY)}。第一个月的利息是 ${money(LN.P)} × ${pc(LN.apr, 0)} ÷ 12 = ${m2(M.LOAN_FIRST.int)}，所以只有 ${m2(M.LOAN_FIRST.prin)} 用来减少余额；到最后一期，利息是 ${m2(M.LOAN_LAST.int)}。借款人一共还 ${m2(M.LOAN_TOTAL)}，其中 ${m2(M.LOAN_INT)} 是利息。</p>
      <p><b>更大的债务和更高的利率，要求更高的月供</b>：贷款额翻倍，月供 ${m2(M.LOAN_X2)}；同样的贷款利率 ${pc(M.LOAN_HI.apr, 0)}，月供 ${m2(M.LOAN_HI.pay)}。期限更长会降低月供，但会提高利息总额：</p>
      ${termTable}
      <p>高额债务会损害家庭的财务：还款占去了本可以储蓄或用于其他开支的收入。借款人在失去收入，或者还款额超出自己的承受能力时，可能难以还款。</p>`,
    cam: { target: [ST.loan + 0.1, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'lint', look: {}, scene: 'loan',
    fig: "每期还款，以及余额",
  },
  {
    kicker: '3.2', title: "信用卡", sub: "最低还款额，以及先还高利率的债务",
    body: `
      <p class="lede">信用卡是一种循环贷款：持卡人可以在额度内借款、还款，再借。超过到期日仍未还清的余额要收利息，通常是高利率、无担保的。</p>
      <p>信用卡只要求一笔<b>最低还款额</b>。以一笔假想的 ${money(C.B)} 余额、APR ${pc(C.apr, 0)}（每月 ${pc(M.CARD_I, 0)}）为例，最低还款额为余额的 ${pc(C.minPct, 0)} 或 ${money(C.floor)}，取较大者，并且没有新的消费：</p>
      ${cardTable}
      <p>第一个月的利息是 ${money(M.CARD_INT1)}，所以 ${m2(M.CARD_M1)} 的最低还款额大部分用来付利息，而随着余额下降，最低还款额也随之下降。每月还 ${money(C.fixed)}，${M.CARD_FIX.months} 个月还清，可省下 ${m2(M.CARD_MIN.interest - M.CARD_FIX.interest)} 的利息。</p>
      <p>借款人管理债务影响的办法是：保持较高的信用分数，争取更好的条件，并且<b>偿还高利息债务</b>，例如信用卡余额，<b>越快越好</b>。有几笔债务时，把多余的钱先放在利率最高的那笔上（<b>雪崩法</b>），花的利息最少。</p>`,
    cam: cam1('card'), lit: 'minpay', look: {}, scene: 'card',
    fig: "最低还款额与每月 $150 的对比",
  },
  {
    kicker: '3.2', title: "更好的条件，以及一条出路", sub: "信用分数、首付款、债务减免",
    body: `
      <p class="lede">消费者可以通过<b>按时付账</b>、<b>还清现有债务</b>和<b>少用信用卡</b>来提高信用分数。</p>
      <p>更好的条件（更低的利率和费用）来自更高的分数，来自对几家贷款机构的<b>报价比较</b>，也来自为汽车或房子等大宗购买支付的<b>首付款</b>：用收入或储蓄支付一部分价款，借得更少，贷款机构的风险也更小。一辆假想的 ${money(M.CAR.price)} 汽车，${M.CAR.n} 个月：</p>
      ${carTable}
      <p>更高的分数省下 ${money(M.CAR_CASES[0].int - M.CAR_CASES[1].int)} 的利息；再加上 ${pc(M.CAR.down, 0)} 的首付款，又省下 ${money(M.CAR_CASES[1].int - M.CAR_CASES[2].int)}，月供减少 ${m2(M.CAR_CASES[1].pay - M.CAR_CASES[2].pay)}。</p>
      <p>无法承受的债务会带来后果：滞纳金、被催收、分数下降，以及财产被扣押，例如汽车被收回。借款人可以寻求<b>债务管理协助</b>，例如找非营利的信用咨询机构，由它安排一笔每月还款，有时利率更低。</p>
      <p>作为最后的手段，<b>破产</b>是一种法律程序，免除一部分债务，并为另一部分债务制定还款计划：第 7 章出售部分资产并免除大部分剩余债务；第 13 章制定三到五年的还款计划。有些债务，例如大多数学生贷款和子女抚养费，通常不会被免除，而且破产记录最多可以在信用报告上保留十年。</p>`,
    cam: cam1('terms'), lit: 'tint', look: {}, scene: 'terms',
    fig: "一辆车的成本",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const c = s => M.clk(s);
const yrOf = (s, n, a = 0.04, b = 0.8) => n * M.grow(c(s), a, b);
export const PLATES = {
  deposits: { text: `每月存入 ${money(M.OPEN.d)}：一年 ${money(M.OPEN.d * 12)}。每根柱子是每 ${M.OPEN.step} 年一段结束时的余额，蓝色是其中的存款。`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['year', y.toFixed(1)], ["已存入", money(M.openIn(y))]]; } },
  interest: { text: "利息：对存款以及已经赚到的利息支付。大约 25 年后，它超过存款。", facts: s => { const y = yrOf(s, M.OPEN.years); return [["到目前的利息", money(M.openBal(y) - M.openIn(y))], [`${M.OPEN.years} 年后`, money(M.OPEN_INT)]]; } },
  balance: { text: `余额：存款加利息，APR ${pc(M.OPEN.apr, 0)}、按月复利。`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['balance', money(M.openBal(y))], [`${M.OPEN.years} 年后`, money(M.OPEN_END)]]; } },
  pay: { text: "净收入：收入扣除税款和其他扣减后剩下的部分。", facts: () => [["每月", money(P.net)]] },
  spend: { text: "花在需要和欲望上。没花掉的都可以储蓄。", facts: () => [["每月", money(P.spend)], ['share', pc(P.spend / P.net, 0)]] },
  saving: { text: "每月薪水中留出的部分，分给三个目标。", facts: () => [["每月", money(M.SAVE)], ["占净收入的比例", pc(M.SAVE_RATE, 0)], ...P.goals.map(([n, a]) => [n, money(a)])] },
  ...Object.fromEntries(P.goals.map(([n, a], i) => [`g${i}`, { text: `为 ${n} 存的钱，逐月增长。玻璃杯代表一年的储蓄。`, facts: s => { const m = Math.min(P.months, Math.floor(P.months * M.grow(c(s), 0.03, 0.85) + 1e-6)); return [["每月", money(a)], ["累计储蓄", money(a * m)], [`${P.months} 个月后`, money(a * P.months)]]; } }])),
  simple: { text: `单利：每年是原始 ${money(S.P)} 的 ${pc(S.r, 0)}，从不对利息计息。`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.simple(S.P, S.r, y))]]; } },
  compound: { text: `复利：每年是整个余额的 ${pc(S.r, 0)}，包括利息。`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.fv(S.P, S.r, 1, y))]]; } },
  ioi: { text: "在之前的利息上赚到的利息：复利与单利之间的差距。", facts: s => { const y = yrOf(s, S.years); return [["当前的差距", m2(M.fv(S.P, S.r, 1, y) - M.simple(S.P, S.r, y))], [`到第 ${S.years} 年`, m2(M.SI_COMP - M.SI_SIMPLE)]]; } },
  ...Object.fromEntries(M.DBL.map((r, i) => [`r${i}`, { text: `${money(S.P)} 以每年 ${pc(r, 0)} 增长，按年复利。`, facts: () => [["72 法则", `${M.DBL72[i]} years`], ["精确的翻倍时间", `${M.dblExact(r).toFixed(2)} years`], ["24 年后", m2(S.P * (1 + r) ** 24)]] }])),
  take: { text: "员工自己出的钱：缴款减去它所节省的所得税。这就是实发工资减少的数额。", facts: () => [['contribution', money(I.contrib)], ["实发工资减少", money(M.INC_TAKE)]] },
  taxsave: { text: `没有缴的所得税：缴款不计入应税收入，税率 ${pc(I.tax, 0)}。`, facts: () => [["节省的税款", money(M.INC_TAXSAVE)]] },
  match: { text: `雇主的配套缴款：员工存入金额的 ${pc(I.match, 0)}。`, facts: () => [['match', money(M.INC_MATCH)], ["储蓄总额", money(M.INC_TOTAL)], ["每放弃 $1 所存下的", `$${(M.INC_TOTAL / M.INC_TAKE).toFixed(2)}`]] },
  income: { text: `收入：每年 ${money(L.inc0)}，每年增长 ${pc(L.g, 0)}。`, facts: s => { const y = yrOf(s, L.years); return [['year', y.toFixed(1)], ['income', money(M.lifeInc(y))]]; } },
  lifestyle: { text: "随每次加薪而上升的支出：生活方式膨胀。红色的带是存下的部分。", facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeA(y))], ["今年的储蓄", money(M.lifeInc(y) - M.lifeA(y))], [`${L.years} 年共存`, money(M.LIFE_SAVED_A)]]; } },
  held: { text: `把支出的增长控制在 ${pc(L.held, 0)}。蓝色的带是加薪给储蓄增加的部分。`, facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeB(y))], ["今年的储蓄", money(M.lifeInc(y) - M.lifeB(y))], [`${L.years} 年共存`, money(M.LIFE_SAVED_B)]]; } },
  nominal: { text: `以美元计的余额：${money(F.P)}，每年赚 ${pc(F.rate, 0)}。`, facts: s => { const y = yrOf(s, F.years); return [['year', y.toFixed(1)], ['balance', money(M.infNom(y))]]; } },
  real: { text: `余额按今天的美元能买到什么，物价每年上涨 ${pc(F.infl, 0)}。`, facts: s => { const y = yrOf(s, F.years); return [["购买力", money(M.infReal(y))], [`${F.years} 年后`, money(M.INF_REAL)]]; } },
  lost: { text: "损失的购买力：物价上涨快于所赚的利息。", facts: s => { const y = yrOf(s, F.years); return [["累计损失", money(M.infNom(y) - M.infReal(y))]]; } },
  pdep: { text: "储蓄者自己的存款，每月一笔。", facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [['deposit', m2(M.GOAL_DEP)], ["已存入", m2(M.GOAL_DEP * m)]]; } },
  pint: { text: `对余额按 ${pc(G.apr, 0)} APR、按月复利计算的利息。`, facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [["到目前的利息", m2(M.goalBal(m) - M.GOAL_DEP * m)], [`${G.months} 个月后`, m2(M.GOAL_INT)]]; } },
  goal: { text: "目标：一辆车的首付款。", facts: () => [['amount', money(G.amt)], ['time', `${G.months} months`], ["所需存款", `每月 ${m2(M.GOAL_DEP)}`]] },
  ...Object.fromEntries(M.VEH.map(v => [`v-${v.key}`, { text: `${v.name}：一年的利息，减去费用，分别按 ${money(M.VEH_BIG)} 和 ${money(M.VEH_SMALL)} 计算。`, facts: () => [['APY', pc(v.apy, 2)], ["最低开户金额", money(v.min)], ["月费", v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none'], [`on ${money(M.VEH_BIG)}`, m2(M.vehNet(v, M.VEH_BIG))], [`on ${money(M.VEH_SMALL)}`, `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${m2(Math.abs(M.vehNet(v, M.VEH_SMALL)))}`]] }])),
  insured: { text: `有联邦保险的存款：在有保险的银行或信用合作社的支票账户、储蓄账户、货币市场账户或定期存单，每位存款人在每家机构的每种所有权类别下最高 ${money(M.FDIC.limit)}。`, facts: () => M.SPOTS.filter(p => p.ins).map(p => [p.name, 'insured']) },
  uninsured: { text: "没有联邦保险，通常也不付息：现金、移动支付账户和加密货币中的余额，除非存放在有保险的机构。", facts: () => M.SPOTS.filter(p => !p.ins).map(p => [p.name, "无保险"]) },
  savers: { text: "储蓄者存钱，并就存款得到利息。", facts: () => [["支付的利率", pc(M.BANK.dep, 0)], [`${money(M.BANK.amt)} 一年`, money(M.BANK_PAYS)]] },
  borrowers: { text: "借款人得到贷款，并连本带息偿还。", facts: () => [["收取的利率", pc(M.BANK.loan, 0)], [`${money(M.BANK.amt)} 一年`, money(M.BANK_EARNS)]] },
  bank: { text: "银行或信用合作社把收到的存款贷出去。利率之间的利差覆盖它的成本、损失和利润。", facts: () => [['spread', money(M.BANK_SPREAD)], ["存款", money(M.BANK.amt)]] },
  others: { text: "其他贷款机构：信用卡公司、零售商店、抵押贷款机构，以及另类金融服务（发薪日贷款、支票兑现、即时退税），用灰色表示。", facts: () => M.LENDERS.map(n => [n, '']) },
  secured: { text: "有担保贷款，以抵押品作保：如果贷款没有偿还，贷款机构可以收走房子或汽车。", facts: () => M.KINDS.filter(k => k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  unsecured: { text: "无担保贷款，只以借款人的承诺作保，所以收费更高。", facts: () => M.KINDS.filter(k => !k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  apr: { text: "年名义利率：以年利率表示的信贷成本，包括费用。比较报价时看的数字。", facts: () => [['APR', pc(LN.apr, 2)]] },
  fincharge: { text: "融资费用：信贷将花费的美元金额，包括所有利息和费用。", facts: () => [["融资费用", m2(M.LOAN_INT)]] },
  financed: { text: "融资金额：实际提供的信贷。", facts: () => [["融资金额", m2(LN.P)]] },
  totalpay: { text: "还款总额：借款人在每一期预定还款之后将共付的钱。", facts: () => [['payments', `${LN.n} × ${m2(M.LOAN_PAY)}`], ['total', m2(M.LOAN_TOTAL)]] },
  laws: { text: "联邦消费信贷法律：《诚实借贷法》（1968 年）、《平等信贷机会法》（1974 年）和《公平债务催收作业法》（1977 年）。", facts: () => [["披露条款", "《诚实借贷法》"], ["公平催收", "《公平债务催收作业法》"], ["不得歧视", "《平等信贷机会法》"]] },
  tiers: { text: "FICO 五个分数区间对应的假想汽车贷款 APR：借款人风险越高，利率越高。", facts: () => M.TIERS.map(t => [`${t[2]} (${t[0]}–${t[1] - 1})`, pc(t[3], 0)]) },
  you: { text: "一位借款人在分数区间中向上移动。", facts: s => { const sc = 300 + 549 * M.grow(c(s), 0.04, 0.8), t = M.TIERS.find(x => sc < x[1]) || M.TIERS.at(-1); return [['score', `${Math.round(sc)}`], ['range', t[2]], ["提供的 APR", pc(t[3], 0)]]; } },
  ...Object.fromEntries(M.FICO.map(([n, w], i) => [`f${i}`, { text: `${cap(n)}: ${["过去的账单是否按时支付；逾期还款、被催收和破产都对它不利", "欠了多少，以及用了多少可用的信贷", "账户已经开立多久", "最近开立或申请了多少账户", "信贷的种类：信用卡、分期贷款、抵押贷款"][i]}.`, facts: () => [['weight', pc(w, 0)]] }])),
  lprin: { text: "每期还款中用来减少余额的部分。起初很小，随着利息减少而增大。", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['principal', m2(r.prin)]]; } },
  lint: { text: `利息：APR ÷ 12 乘以未还余额，每月 ${pc(M.LOAN_I, 3)}。`, facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['interest', m2(r.int)], ["总共", m2(M.LOAN_INT)]]; } },
  lbal: { text: "欠下的余额，起初下降得慢，随着每期还款中更多用于本金而下降得更快。", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [["第几个月之后", `${r.k}`], ['balance', m2(r.bal)]]; } },
  minpay: { text: `只还最低还款额：余额的 ${pc(C.minPct, 0)}，至少 ${money(C.floor)}。随着余额下降，还款额也下降。`, facts: () => [['months', `${M.CARD_MIN.months}`], ["利息总额", m2(M.CARD_MIN.interest)]] },
  fixpay: { text: `每月还 ${money(C.fixed)}。`, facts: () => [['months', `${M.CARD_FIX.months}`], ["利息总额", m2(M.CARD_FIX.interest)]] },
  down: { text: "用储蓄支付首付款：要借的更少，利息也更少。", facts: () => M.CAR_CASES.map(k => [k.name, money(k.down)]) },
  borrowed: { text: "借款金额：价格减去首付款。", facts: () => M.CAR_CASES.map(k => [k.name, money(k.P)]) },
  tint: { text: `${M.CAR.n} 个月内付出的利息。`, facts: () => M.CAR_CASES.map(k => [k.name, `${m2(k.int)} at ${pc(k.r, 0)}`]) },
};
