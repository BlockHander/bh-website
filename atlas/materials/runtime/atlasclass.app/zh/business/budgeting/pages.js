// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const usd = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const usd0 = v => '$' + Math.round(v).toLocaleString('en-US');
const pc = (v, n = 1) => `${+(v * 100).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const camP = (key, el = 16, y = 0, dist = 28) => ({ target: [ST[key], y, 0], az: -6, el, dist });

const [A, Bp] = M.PLANS, [ana, ben] = M.SAVERS;
const stubTable = tbl(['line', "这份薪水", 'kind'], [["总收入", usd(M.GROSS), ''],
  ...M.STUB.map(([n, v, k]) => [n, `−${usd(v)}`, k === 'pre' ? "自愿，税前" : 'mandatory']), ["<b>净收入</b>", `<b>${usd(M.NET)}</b>`, '']]);
const bracketTable = tbl(["应税收入", "其中每一美元适用的税率"], M.BRACKETS.map(([lo, r], i) => [i + 1 < M.BRACKETS.length ? `${usd0(lo)} to ${usd0(M.BRACKETS[i + 1][0])}` : `over ${usd0(lo)}`, pc(r, 0)]));
const egTax = x => M.BRACKETS.map(([lo, r], i) => { const hi = i + 1 < M.BRACKETS.length ? M.BRACKETS[i + 1][0] : Infinity; return x > lo ? `${pc(r, 0)} × ${usd0(Math.min(x, hi) - lo)}` : null; }).filter(Boolean).join(' + ');
const [x1, x2] = M.BR_EG;
const budgetTable = tbl(['line', "每月 $", '', ''], [...M.BUDGET.map(([n, v, k, f]) => [n, usd0(v), k, f]), ['saving', usd(M.SAVE), '', ''], ["<b>净收入</b>", `<b>${usd(M.MONTH_NET)}</b>`, '', '']]);
const planTable = tbl(['', "每年的保费", 'deductible', "没有账单", `${usd0(M.DED_CROSS)} 的账单`, `${usd0(3000)} 的账单`],
  M.PLANS.map(p => [p.name, usd0(12 * p.prem), usd0(p.ded), usd0(M.planCost(p, 0)), usd0(M.planCost(p, M.DED_CROSS)), usd0(M.planCost(p, 3000))]));
const loanTable = tbl(['offer', "借 $400、14 天的成本", "折合成年利率"], M.LOANS.map(l => [l.name, usd(M.loanCost(l)), pc(M.loanApr(l), 0)]));
const collegeTable = tbl(["由谁支付", "每年 $"], [...M.COLLEGE.map(([n, v]) => [n, usd0(v)]), ["<b>一年的费用</b>", `<b>${usd0(M.COLLEGE_COST)}</b>`]]);
const mortTable = tbl(['', "月供", 'payments', "利息总额"], [[`${M.MORT.terms[0]} years`, usd(M.PAY30), 360, usd0(M.INT30)], [`${M.MORT.terms[1]} years`, usd(M.PAY15), 180, usd0(M.INT15)]]);
const assetTable = tbl(['asset', 'risk', "预期回报"], M.ASSETS.map(a => [a.name, a.insured ? "无：有保险" : `±${a.risk} 个百分点`, `${a.ret}%`]));
const pathTable = tbl(["第几年之后", ...[3, 10].map(String)], [['stocks', ...[3, 10].map(y => usd0(M.PATHS[0][y]))], ['bonds', ...[3, 10].map(y => usd0(M.PATHS[1][y]))], ["60/40 组合", ...[3, 10].map(y => usd0(M.PATHS[2][y]))]]);
const PCT_STOCK_FALL = 1 - M.PATHS[0][3] / M.PATHS[0][2], PCT_MIX_FALL = 1 - M.PATHS[2][3] / M.PATHS[2][2];

export const PAGES = [
  {
    kicker: "第 6 章", title: "个人目标、预算与投资", sub: "从一份薪水到一个计划",
    body: `
      <p class="lede">一个家庭的长期目标，如学位、住房、退休、赠与，都要靠薪水来支付：在缴税之后，在支出之后，在时间对储蓄发挥作用之后。</p>
      <p>这一章跟随一位假想的员工 Maya，从她的工资单走到她的计划。先看她拿到钱之前被扣掉的部分：所得税和工资税，以及她选择的福利。再看她如何处理剩下的钱：做预算，为自己承受不起的损失买保险，把储蓄投资出去，用于几十年后的目标。</p>
      <p>这幅图说明了为什么顺序很重要。${ana.name} 从 ${ana.from} 岁到 ${ana.to - 1} 岁每年存 ${usd0(M.CMP.per)}，然后停止；${ben.name} 从 ${ben.from} 岁到 ${ben.to - 1} 岁每年存同样的钱。按假想的每年 ${pc(M.CMP.rate, 0)}，${ana.name} 投入 ${usd0(M.PUT_IN[0])}，${M.CMP.end} 岁时有 ${usd0(M.AT65[0])}；${ben.name} 投入 ${usd0(M.PUT_IN[1])}，有 ${usd0(M.AT65[1])}。早期的十年胜过晚期的三十年。</p>
      <p>这是 AP Business with Personal Finance 的第 5 单元。它不在 AP 考试范围内，可以在考试之后再教。其中包含 <b>Financial Advisor Project</b>：学生扮演一个虚构家庭的顾问，分析它的收入、税款、支出、保险和投资，并为它的教育、住房、退休和捐赠目标提出计划。</p>
      <p>除非注明了来源，本章中的每个人、计划、利率和回报都是假想的。这里的内容不是关于买什么的建议。</p>`,
    cam: cam1('compound', -12, 8), lit: 'ana', look: {}, scene: 'compound',
    fig: "早期十年，晚期三十年",
  },
  {
    kicker: '5.1', title: "个人缴纳的税", sub: "所得税、资本利得税、工资税、财产税、销售税",
    body: `
      <p class="lede">个人向联邦、州和地方政府缴税。税的种类和金额因州而异。</p>
      <ul>
        <li><b>所得税</b>：按收入的一定百分比缴给政府。对雇员来说，每份薪水中有一部分被雇主<b>代扣</b>并上缴。每年一次，家庭提交<b>所得税申报表</b>：补缴仍欠的税款，或者如果代扣多了，就得到<b>退税</b>。自雇者没有雇主代扣，所以要自己缴税，通常按季度预缴。</li>
        <li><b>资本利得税</b>：针对<b>资本利得</b>，即股票或房子这类资产卖出价高于成本时的利润。它在同一份年度申报表上申报，税率通常低于收入的税率：持有超过一年的资产，联邦税率按收入不同为 ${M.LTCG.join('%, ')}%。</li>
        <li><b>工资税</b>：从工资中代扣，用来为特定的政府保险项目提供资金（见下一页）。</li>
        <li><b>财产税</b>：按房子、土地，在有些地方还有汽车的价值计征，由县或市开账单。一套 ${usd0(M.PROP.value)} 的房子按 ${pc(M.PROP.rate)} 征税，每年欠 ${usd0(M.PROP_TAX)}，可以一年一付、半年一付或每月一付（常常包含在抵押贷款还款里）。</li>
        <li><b>销售税</b>：按购买商品的价格计征，由商店代收并上缴州政府。税率 ${pc(M.SALES.rate, 0)} 时，一件 ${usd0(M.SALES.price)} 的夹克要花 ${usd(M.SALES.price + M.SALES_TAX)}。</li>
      </ul>
      <p>各州不同：有些州，如得克萨斯州和佛罗里达州，不对工资征税；少数州，如俄勒冈州和新罕布什尔州，没有州销售税。家庭住在哪里，会改变它缴多少税。</p>`,
    cam: camP('taxes', 14, 0, 27), lit: 'taxnow', look: {}, scene: 'taxes',
    fig: "五种税，五个收税人",
  },
  {
    kicker: '5.1', title: "工资税", sub: "社会保障和医疗保险",
    body: `
      <p class="lede">某些<b>工资税</b>为特定的政府保险项目提供资金。它们从每份薪水中代扣，雇主再配缴相同的一半。</p>
      <p>在美国，最大的是 FICA 税（IRS，2026 年）：</p>
      <ul>
        <li><b>社会保障</b>，支付退休、残疾和遗属福利：雇员缴工资的 ${pc(M.FICA.ss)}，雇主也缴 ${pc(M.FICA.ss)}，计税工资有年度上限（2026 年为 ${usd0(M.FICA.base2026)}）。</li>
        <li><b>医疗保险（Medicare）</b>，主要为 65 岁及以上的人提供健康保险：各缴 ${pc(M.FICA.med, 2)}，按全部工资计算（工资超过 ${usd0(M.FICA.addAt)} 的部分，雇员再多缴 ${pc(M.FICA.addMed)}）。</li>
      </ul>
      <p>所以雇员的工资被代扣 ${pc(M.FICA_EMP, 2)}，雇主另外再付 ${pc(M.FICA_EMP, 2)}。<b>失业保险</b>向失去工作的工人发放补助，资金来自雇主向联邦和州政府缴纳的工资税。</p>
      <p><b>自雇者</b>和独立承包商既是雇员又是雇主，所以两半都要自己缴：${pc(M.FICA.ss * 2)} + ${pc(M.FICA.med * 2)} = ${pc(M.FICA_SELF)}，按大部分净收入计算。一位报价与雇员薪水相同的承包商，到手的更少。</p>
      <p>在 Maya 的 ${usd0(M.GROSS)} 薪水中，社会保障和医疗保险分别拿走 ${usd(M.SS)} 和 ${usd(M.MED)}（是 ${usd0(M.FICA_W)} 的 ${pc(M.FICA_EMP, 2)}，而不是 ${usd0(M.GROSS)} 的：她的健康保险费免税，如工资单所示）。</p>`,
    cam: cam1('fica'), lit: 'ss', look: {}, scene: 'fica',
    fig: "她出一半，雇主出一半",
  },
  {
    kicker: '5.1', title: "累进所得税", sub: "边际税率和平均税率",
    body: `
      <p class="lede">美国联邦所得税和一些州的所得税是<b>累进</b>的：收入较高的家庭缴较高的税率。</p>
      <p>收入按<b>税级</b>征税。每个税率只适用于落在该税级内的那部分美元。图中用的是一张简化的假想税表（真实的联邦税表有七个税级，从 10% 到 37%，每年调整）：</p>
      ${bracketTable}
      <p>应税收入 ${usd0(x1)} 要缴 ${egTax(x1)} = ${usd0(M.taxOn(x1))}。应税收入 ${usd0(x2)} 要缴 ${egTax(x2)} = ${usd0(M.taxOn(x2))}。</p>
      <ul>
        <li><b>边际税率</b>是下一美元适用的税率：${usd0(x1)} 时为 ${pc(M.marginal(x1), 0)}，${usd0(x2)} 时为 ${pc(M.marginal(x2), 0)}。就是红色的台阶。</li>
        <li><b>平均税率</b>是总税额除以应税收入：${pc(M.avgRate(x1))} 和 ${pc(M.avgRate(x2))}。就是蓝色的曲线，始终在台阶下方。</li>
      </ul>
      <p>应缴税额是收入以内、台阶下方的红色面积。加薪跨入更高的税级，只会提高线以上那部分美元的税：多赚钱从不会让家庭在缴完所得税后反而拿到更少。</p>
      <p>一个家庭缴多少税，取决于它的收入，以及它的<b>扣除额</b>和<b>抵免额</b>（见下一页）。</p>`,
    cam: cam1('brackets'), lit: 'marg', look: {}, scene: 'brackets',
    fig: "每个税率只管自己那部分美元",
  },
  {
    kicker: '5.1', title: "扣除额和抵免额", sub: "为什么两份收入可能要缴不同的税",
    body: `
      <p class="lede"><b>税收扣除额</b>减少应税收入，从而减少应缴的税。<b>税收抵免额</b>直接减少应缴的税，一美元抵一美元。</p>
      <p>家庭可能符合条件的扣除项包括：住房抵押贷款的利息、向退休账户的缴款、慈善捐赠、已缴的州税和地方税，以及部分医疗费用。大多数家庭采用固定的<b>标准扣除额</b>，而不是逐项列出（逐项扣除）这些项目，除非逐项的总额更大。</p>
      <p>抵免额包括儿童税收抵免、儿童及被抚养人护理抵免、大学费用的教育抵免，以及政府想鼓励的特定购买的抵免。</p>
      <p>以简化税表上 ${usd0(M.CR.x)} 的应税收入为例：税额 ${usd0(M.taxOn(M.CR.x))}。</p>
      <ul>
        <li>一笔 ${usd0(M.CR.amt)} 的<b>扣除额</b>（蓝色）使她的应税收入降到 ${usd0(M.CR.x - M.CR.amt)}。这些美元本来会按她的边际税率 ${pc(M.marginal(M.CR.x), 0)} 征税，所以税额减少 ${pc(M.marginal(M.CR.x), 0)} × ${usd0(M.CR.amt)} = ${usd0(M.CR_DED)}。</li>
        <li>一笔 ${usd0(M.CR.amt)} 的<b>抵免额</b>（红色）不改变应税收入，而是直接从税额里减去 ${usd0(M.CR_CRED)}：${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR.amt)} = ${usd0(M.taxOn(M.CR.x) - M.CR.amt)}。</li>
      </ul>
      <p>同样大小的抵免额比扣除额更值钱，而扣除额对税级更高的家庭更值钱。所以收入相同的两个家庭，可能要缴相差很大的税。</p>`,
    cam: cam1('credits'), lit: 'cred', look: {}, scene: 'credits',
    fig: "沿着曲线下滑，或直线下落",
  },
  {
    kicker: '5.1', title: "工资单", sub: "总收入、扣除项、净收入",
    body: `
      <p class="lede">一张<b>工资单</b>列出<b>总收入</b>、从中扣掉的<b>扣除项</b>，以及<b>净收入</b>：这份薪水实际发放的金额。</p>
      <p><b>总收入</b>是这个发薪周期内赚到的全部。它可能来自按发薪周期分摊的年薪、工作小时数乘以小时工资、合同约定的金额，或佣金之类的其他方式。Maya 一年赚 ${usd0(M.PAY.salary)}，每两周发一次：${usd0(M.PAY.salary)} ÷ ${M.PAY.periods} = ${usd(M.GROSS)}。</p>
      ${stubTable}
      <ul>
        <li><b>强制扣除项</b>（红色）是法律要求、由雇主代扣的：联邦、州和地方的所得税，以及工资税。她的是：${usd(M.MANDATORY)}。</li>
        <li><b>自愿扣除项</b>（蓝色）用来支付她选择的福利：健康保险、健康或被抚养人护理的储蓄计划、人寿保险、退休储蓄、工会会费。她的是：${usd(M.VOLUNTARY)}。</li>
      </ul>
      <p>有些扣除项是<b>税前</b>的：这部分收入不计入应税收入。她缴的 ${usd0(M.K401)} 401(k) 现在不按收入征税，为她省下约 ${pc(M.marginal(M.YEAR_TAXABLE), 0)} 的联邦税加 ${pc(M.PAY.state, 0)} 的州税，共 ${usd(M.K401_SAVE)}：存下 ${usd0(M.K401)}，只让她的净收入减少 ${usd(M.K401 - M.K401_SAVE)}。这就是储蓄的激励。（她的健康保险费同样免缴社会保障和医疗保险税；401(k) 则不免。）</p>
      <p><b>净收入</b> ${usd(M.NET)}，是她总收入的 ${pc(M.NET / M.GROSS, 0)}。年底她的申报表结算：${M.PAY.periods} × ${usd0(M.FEDW)} = ${usd0(M.YEAR_WITHHELD)} 的代扣，对应 ${usd0(M.YEAR_TAXABLE)} 应税收入（扣除 ${usd0(M.STD)} 标准扣除额之后）应缴的 ${usd(M.YEAR_TAX)}，退税 ${usd(M.REFUND)}。</p>`,
    cam: cam1('stub'), lit: 'mand', look: {}, scene: 'stub',
    fig: "总收入，减到净收入",
  },
  {
    kicker: '5.1', title: "预算", sub: "规划一个月的净收入",
    body: `
      <p class="lede"><b>预算</b>用<b>净</b>收入来规划支出和储蓄，净收入是家庭实际拿到的钱，而不是它的总收入。</p>
      <p>Maya 的 ${M.PAY.periods} 份 ${usd(M.NET)} 的薪水合计每月 ${usd(M.MONTH_NET)}（${usd(M.NET)} × ${M.PAY.periods} ÷ 12）。她的计划：</p>
      ${budgetTable}
      <ul>
        <li><b>需要</b>（房租、食品、交通、保险、债务还款）排在最前；<b>欲望</b>可以削减。她的需要是 ${usd0(M.NEEDS)}，占净收入的 ${pc(M.NEEDS / M.MONTH_NET, 0)}；欲望是 ${usd0(M.WANTS)}。</li>
        <li><b>固定</b>支出（房租、保险、贷款还款：${usd0(M.FIXED)}）每月相同；<b>可变</b>支出会变动，也是预算通常削减的地方。</li>
        <li>剩下的 ${usd(M.SAVE)} 是<b>储蓄</b>，这还不包括每份薪水已经存入她 401(k) 的 ${usd0(M.K401)}。先储蓄，在发薪日自动转账，可以防止它被花掉。</li>
      </ul>
      <p>一条常见的经验法则 <b>50/30/20</b>，把净收入的 50% 用于需要，30% 用于欲望，20% 用于储蓄。Maya 光是房租就占她净收入的 ${pc(M.RENT_SHARE, 0)}，所以她的需要远超 50%：在生活成本高的城市，这条法则是用来比较的基准，而不是法律。</p>
      <p>储蓄是分层的：首先是<b>应急基金</b>，通常是 3 到 6 个月的必要开支（她需要 ${usd0(M.EMERGENCY[0])} 到 ${usd0(M.EMERGENCY[1])}），然后才是 5.3 的长期目标。</p>`,
    cam: { target: [ST.budget + 0.1, -0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'saving', look: {}, scene: 'budget',
    fig: "净收入，分配",
  },
  {
    kicker: '5.2', title: "可保风险", sub: "人身风险、财产风险和责任风险",
    body: `
      <p class="lede">个人面临财务和人身风险：一场造成昂贵损失的车祸，一场让人无法工作的疾病。保险花一笔钱，把其中一部分风险转移给保险公司。</p>
      <p><b>可保风险</b>是由偶然事件（如事故或风暴）造成的潜在损失，同时也是<b>可量化</b>、<b>在统计上可预测</b>的：保险公司可以估计损失发生的可能性有多大、会造成多少成本。（赌博或投资亏钱不可保：那是自己选择的，不是偶然的。）</p>
      <p>图中是一个由 ${M.POOL.n} 位司机组成的假想保险池。每人一年有 ${pc(M.POOL.p, 0)} 的概率遭受 ${usd0(M.POOL.loss)} 的损失，所以每位司机的预期损失是 ${pc(M.POOL.p, 0)} × ${usd0(M.POOL.loss)} = ${usd0(M.EXP_LOSS)}。没人知道哪些司机会出事故，但在 ${M.POOL.n} 人当中大约有 ${M.POOL.n * M.POOL.p} 人会。每人缴保费 ${usd0(M.POOL.premium)}：收入 ${usd0(M.POOL_IN)}，理赔支出 ${usd0(M.POOL_OUT)}，剩下 ${usd0(M.POOL_LEFT)} 用于保险公司的成本和利润。每位司机用一个确定的 ${usd0(M.POOL.premium)}，换掉一个不确定的 ${usd0(M.POOL.loss)}。</p>
      <p>可保风险有三种：</p>
      <ul>
        ${M.RISKS.map(([k, d]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}风险</b>：${d}。</li>`).join('')}
      </ul>
      <p>责任风险可能是最大的：鲁莽驾驶损坏了一辆停着的车或撞伤了行人，驾驶者就要为别人的损失负责。</p>`,
    cam: camP('pool', 22, -0.6, 27), lit: 'claims', look: {}, scene: 'pool',
    fig: "众人为少数人买单",
  },
  {
    kicker: '5.2', title: "保险的种类", sub: "保费、理赔和保障",
    body: `
      <p class="lede">保险为可保风险造成的经济损失提供保护。投保人为一份<b>保单</b>缴纳<b>保费</b>（按年、半年或按月），保单有选定的<b>保额</b>，发生损失后提出<b>理赔</b>申请，以获得补偿。</p>
      <ul>
        <li><b>健康保险</b>补偿医学上必要的医疗，在某些情况下也补偿预防保健。它常常是雇员福利，雇主支付部分或全部保费。</li>
        <li><b>汽车保险</b>承保投保人自己的车受到的损坏，并以责任险的形式承保驾驶者给他人造成的损坏和伤害。</li>
        <li><b>房主保险</b>和<b>租客保险</b>承保住宅或其中的物品，以及对他人受伤的责任，比如访客摔倒。</li>
        <li><b>人寿保险</b>在被保险人去世时向指定的<b>受益人</b>支付一笔钱，用来替代损失的收入、支付身后费用，或为被抚养人未来的需要提供资金。</li>
        <li>昂贵购买物（如汽车和家用电器）的<b>延长保修</b>和服务合同，相当于对那一件物品的一种保险。</li>
      </ul>
      <p>图中每份保单都显示它所覆盖的风险，用蓝色表示：人身、财产、责任。汽车保险是三种全覆盖的那一种。</p>
      <p>有些保险是<b>强制</b>的，规则因州和国家而异。美国大多数州要求有汽车责任险，发放抵押贷款的贷款机构要求房主为房产投保。</p>`,
    cam: camP('policies', 14, -0.2, 27), lit: 'polnow', look: {}, scene: 'policies',
    fig: "每份保单覆盖什么",
  },
  {
    kicker: '5.2', title: "选择保障", sub: "保费、免赔额和风险承受能力",
    body: `
      <p class="lede">一个家庭需要多少保险，取决于法律要求、它的<b>风险承受能力</b>，以及<b>被抚养人</b>的数量。大体上，这是在决定自己承担多少风险。</p>
      <p><b>免赔额</b>是在保险公司赔付之前，投保人要为损失自己支付的部分。免赔额越高，保费越低。两个假想的健康保险计划（已简化：超过免赔额之后，计划全部赔付）：</p>
      ${planTable}
      <p>没有账单时，高免赔额计划便宜 ${usd0(M.planCost(A, 0) - M.planCost(Bp, 0))}。账单很大时，低免赔额计划便宜 ${usd0(M.planCost(Bp, 3000) - M.planCost(A, 3000))}。账单为 ${usd0(M.DED_CROSS)} 时，两者花费相同。</p>
      <ul>
        <li><b>风险承受能力低</b>的人，可能以较高的保费购买更全面的保障，以避免日后出现意外的支出。</li>
        <li><b>风险承受能力较高</b>的人（并且有储蓄来应付）可能买较少的保障或较高的免赔额，同时知道紧急情况可能让自己自掏腰包更多。</li>
        <li>有被抚养人的家庭需要更多：家庭健康保障、更多需要投保的车、更多为他们提供生活保障的人寿保险。</li>
      </ul>
      <p>风险较低的行为会降低保费：良好的驾驶记录降低汽车保费；不吸烟降低人寿保险保费。而在申请表上撒谎或伪造理赔是<b>保险欺诈</b>，属于犯罪；保险销售人员歪曲保单或其福利也是。</p>`,
    cam: cam1('deduct'), lit: 'planB', look: {}, scene: 'deduct',
    fig: "现在付钱，或出事了再付",
  },
  {
    kicker: '5.2', title: "防范欺诈", sub: "掠夺性贷款、网络钓鱼、身份盗用",
    body: `
      <p class="lede">家庭面临来自<b>掠夺性贷款</b>（欺骗和强硬的推销手段）和<b>欺诈</b>（网络钓鱼、身份盗用和网络骗局）的个人和财务风险。</p>
      <p>掠夺性贷款会隐藏它的成本。借 ${usd0(M.LOAN.amt)}、为期 ${M.LOAN.days} 天的三种假想方式：</p>
      ${loanTable}
      <p>发薪日贷款的 ${usd0(M.LOANS[2].fee)} 费用看上去不多，但那是两周内的 ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)}：${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} × 365 ÷ ${M.LOAN.days} = ${pc(M.PAYDAY_APR, 0)} 一年。一次又一次展期，费用堆积的速度比贷款还清的速度更快。</p>
      <p>要防范掠夺性贷款：按年名义利率（APR）<b>比较多个来源的贷款条款</b>，<b>抵制催你尽快同意的压力</b>，并在签字之前听取<b>非营利信贷咨询师</b>的建议。</p>
      <p>要防范欺诈：</p>
      <ul>
        <li>判断一个报价是否可信：保证回报、需要先交费才能领的奖品、紧迫的截止时间，都是警示信号。</li>
        <li>不要因为一通你没有预料到的电话、短信或电子邮件而透露个人或财务信息（<b>网络钓鱼</b>）；通过你知道的号码联系该公司。</li>
        <li>在三家征信机构<b>冻结</b>你的信用（依法免费），这样就没有人能以你的名义开立账户：<b>身份盗用</b>。</li>
        <li>如果你被骗了，要举报，并寻求法律援助。</li>
      </ul>`,
    cam: cam1('fraud'), lit: 'payday', look: {}, scene: 'fraud',
    fig: "同样的 $400，三种价格",
  },
  {
    kicker: '5.3', title: "目标：教育和住房", sub: "支付大学费用、租房或买房",
    body: `
      <p class="lede">长期目标通常包括支付<b>中学后教育</b>（自己的或被抚养人的）、<b>买房</b>，以及为<b>退休</b>储蓄。提前规划，才让这些目标负担得起。</p>
      <p>去哪里学习、学什么，取决于职业目标和可用的资金。大学费用通常由储蓄、学生贷款、奖学金、助学金和勤工助学混合支付。一个假想的年度：</p>
      ${collegeTable}
      <p>助学金和奖学金不必偿还；贷款必须偿还，还要付利息。<b>联邦学生贷款</b>的利率可能比<b>私人</b>贷款更低，还款也更灵活，有些还是<b>有补贴</b>的：学生在校期间由政府支付利息。</p>
      <p>住在哪里、租房还是买房，取决于偏好和资金。买房要用储蓄（<b>首付款</b>）和一笔买家必须有资格获得的<b>抵押贷款</b>。每月还款额取决于贷款的大小、还款期限和利率，利率在贷款期内<b>固定</b>，或者是<b>可调整</b>的。一套 ${usd0(M.HOME.price)} 的房子，首付 ${pc(M.HOME.down, 0)}，借 ${usd0(M.LOAN_AMT)}，利率 ${pc(M.MORT.eg, 0)}：</p>
      ${mortTable}
      <p>15 年期贷款每月多花 ${usd0(M.PAY15 - M.PAY30)}，但总共少付 ${usd0(M.INT30 - M.INT15)} 利息。利率每变动一个点，30 年期贷款的月供大约变动 ${usd0((M.payment(M.LOAN_AMT, 0.07, 30) - M.payment(M.LOAN_AMT, 0.05, 30)) / 2)}。</p>`,
    cam: cam1('house'), lit: 'm30', look: {}, scene: 'house',
    fig: "还款额与利率",
  },
  {
    kicker: '5.3', title: "目标：退休和捐赠", sub: "退休收入的来源、自动储蓄、慈善",
    body: `
      <p class="lede">什么时候退休、退休后住在哪里，取决于偏好、健康和可用的资金。退休收入通常同时来自几个来源。</p>
      <ul>
        <li><b>社会保障</b>（在美国）：从 62 岁起每月发放的福利，推迟领取得越久越多，最晚到 70 岁。</li>
        <li><b>雇主赞助的计划</b>，如 401(k)，通过工资扣款出资，雇主常常配套缴款。</li>
        <li><b>个人投资</b>，如个人退休账户（IRA）。</li>
        <li>兼职工作的<b>持续收入</b>。</li>
      </ul>
      <p>图中假想的夫妇领取 ${M.RETIRE.map(([n, v]) => `${usd0(v)} from ${n.replace(/ \(.*\)/, '')}`).join(', ')}：每月共 ${usd0(M.RET_TOTAL)}，而支出是 ${usd0(M.RET_NEED)}。如果没有这些储蓄层，仅靠社会保障只能覆盖 ${pc(M.RETIRE[0][1] / M.RET_NEED, 0)}。</p>
      <p>靠意志力很难做到储蓄。<b>金融科技</b>把决定拿掉了：把<b>工资扣款</b>存入退休计划，或者每个发薪日<b>自动转账</b>，比如 ${usd0(M.AUTO.per)} 存入储蓄（一年 ${usd0(M.AUTO.per * M.AUTO.periods)}，不知不觉）。</p>
      <p>把财务合在一起的夫妻，在钱用到长期目标之前先讨论并就目标达成一致，可以避免冲突。</p>
      <p><b>慈善捐赠</b>也是一个目标。支持哪些组织、以什么方式（一次性捐赠、定期捐款，或在遗嘱中留下的<b>遗产</b>捐赠），取决于非营利组织的使命和影响力与捐赠者的价值观是否契合。向符合条件的慈善机构捐赠也可能可以抵税。</p>`,
    cam: { target: [ST.retire + 0.3, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'r401', look: {}, scene: 'retire',
    fig: "来自四个来源的收入",
  },
  {
    kicker: '5.3', title: "金融资产", sub: "风险与预期收益",
    body: `
      <p class="lede">为长期目标存下的钱可以放在许多<b>金融资产</b>里，它们在亏损风险和预期回报上各不相同。想要更多的预期回报，只能承担更多的风险。</p>
      <ul>
        <li><b>储蓄账户</b>和<b>定期存单</b>（CD）：风险低。存款由联邦政府提供保险（银行由 FDIC，信用合作社由 NCUA），每位存款人在每家机构最高 ${usd0(M.FDIC)}，定期存单在固定期限内支付固定利率。回报低。</li>
        <li><b>债券</b>：借给政府或公司的贷款，支付利息。政府债券是最安全的之一。</li>
        <li><b>股票</b>：一家公司的所有权份额。股票的价值取决于企业的成败，所以风险更高，预期回报也更高。</li>
        <li><b>共同基金</b>：汇集许多投资者的钱，投资于许多股票和/或债券。</li>
      </ul>
      ${assetTable}
      <p>这些数字只是示意，不是数据：真实的是它们的顺序。有保险的储蓄（蓝色）风险为零，回报最低；一家公司的股票波动最大。由许多股票组成的基金，预期回报与一只股票几乎相同，波动却不到一半，这是分散投资的第一个迹象（5.3，最后一页）。</p>
      <p>买股票或债券需要<b>经纪人</b>。<b>折扣经纪公司</b>收费较低，给的建议也较少，而<b>全方位服务</b>的公司则相反。</p>`,
    cam: cam1('assets'), lit: 'asnow', look: {}, scene: 'assets',
    fig: "风险与回报",
  },
  {
    kicker: '5.3', title: "复利", sub: "为什么早开始的人赢",
    body: `
      <p class="lede">从年轻时开始储蓄并长期持有资产的人赚得更多，这是因为<b>复利</b>：每一年的回报，都是在此前每一年回报的基础上赚到的。</p>
      <p>按假想的每年 ${pc(M.CMP.rate, 0)}，余额每年增长为 1.07 倍：${usd0(1000)} 在 10 年后变成 ${usd0(1000 * 1.07 ** 10)}，在 30 年后变成 ${usd0(1000 * 1.07 ** 30)}。增长起初很慢，到最后很快。</p>
      ${tbl(['', 'saves', "投入", `${M.CMP.end} 岁时拥有`], M.SAVERS.map((s, i) => [s.name, `每年 ${usd0(M.CMP.per)}，从 ${s.from} 岁到 ${s.to - 1} 岁`, usd0(M.PUT_IN[i]), usd0(M.AT65[i])]))}
      <p>${ana.name} 在 ${ana.to} 岁时停止，手里有 ${usd0(M.balance(ana, ana.to))}，不再追加。它复利增长 ${M.CMP.end - ana.to} 年：${usd0(M.balance(ana, ana.to))} × 1.07<sup>${M.CMP.end - ana.to}</sup> = ${usd0(M.AT65[0])}。${ben.name} 投入的是她的三倍，最后却落后 ${usd0(M.AT65[0] - M.AT65[1])}：他的钱增长的时间更短。</p>
      <p>快速验算：年回报率为 <i>r</i>% 时，钱大约在 72 ÷ <i>r</i> 年后翻倍（<b>72 法则</b>）：7% 时，大约每 ${+(72 / 7).toFixed(1)} 年翻一倍。</p>
      <p>复利对借款人同样起作用：债务上没还的利息也会产生利息。</p>`,
    cam: cam1('compound'), lit: 'ana', look: {}, scene: 'compound',
    fig: "时间在做功",
  },
  {
    kicker: '5.3', title: "什么会减少回报", sub: "费用、税款、通货膨胀和偏差",
    body: `
      <p class="lede"><b>名义</b>回报并不是投资者实际留下的。费用、税款和通货膨胀各拿走一部分，投资者自己的偏差还可能拿走更多。</p>
      <ul>
        <li><b>费用</b>：买卖的交易费、基金的管理费、专业建议的费用。它们每年都要扣，所以也会复利。${usd0(M.DRAG.P)} 按 ${pc(M.DRAG.ret, 0)} 投资 ${M.DRAG.years} 年，每年 ${pc(M.DRAG.fee, 0)} 的费用会让 ${usd0(M.D30[0])} 减少到 ${usd0(M.D30[1])}。</li>
        <li>利息、股息和资本利得的<b>税款</b>。投资者会比较一项资产的回报是否要缴税、税率是多少：利息按收入征税；长期资本利得按 ${M.LTCG.join(', ')}% 征税；有些账户（如 401(k) 或 IRA）推迟或免除税款。</li>
        <li><b>通货膨胀</b>降低货币的购买力。<b>实际</b>（扣除通胀）回报大约是名义回报减去通胀：(1.0${Math.round((M.DRAG.ret - M.DRAG.fee) * 100)} ÷ 1.0${Math.round(M.DRAG.infl * 100)}) − 1 = ${pc(M.REAL_RATE, 2)}。扣除费用并计入 ${pc(M.DRAG.infl, 0)} 的通胀之后，这 ${usd0(M.D30[1])} 只能买到今天 ${usd0(M.D30[2])} 能买到的东西（红色）。</li>
      </ul>
      <p>投资者在选择资产时，既看名义回报，也看实际回报。</p>
      <p>常见的<b>行为偏差</b>也会损害回报。<b>过度自信</b>使投资者承担不必要的风险，比如重仓押在一只股票上。<b>损失厌恶</b>，即对损失的感受强于同等大小的收益，使他们在下跌时卖出，把损失固定下来。</p>`,
    cam: cam1('drag'), lit: 'real', look: {}, scene: 'drag',
    fig: "名义回报、扣费后、实际回报",
  },
  {
    kicker: '5.3', title: "储蓄和投资计划", sub: "时间跨度、风险承受能力、分散投资",
    body: `
      <p class="lede">为了实现长期目标，家庭要决定如何把钱分配到各种金融资产中。它要权衡每个目标要花多少钱、每个发薪周期能存多少、它的<b>时间跨度</b>、它的<b>风险承受能力</b>，以及每种资产的预期回报。</p>
      <p>图中让 ${usd0(10000)} 按假想的回报走 10 年，第 3 年出现一次崩盘：</p>
      ${pathTable}
      <ul>
        <li><b>长时间跨度</b>可以持有风险更高、回报更高的资产，因为有时间等它们在下跌后恢复：10 年后，股票基金领先。</li>
        <li><b>短时间跨度</b>更适合更安全的资产。第 ${M.MIX.need} 年需要用的钱，就得在股票刚跌了 ${pc(PCT_STOCK_FALL, 0)} 之后卖出。</li>
        <li>风险承受能力低，意味着选择有保险的储蓄和定期存单，回报较低；承受能力较高，则选择股票和共同基金。</li>
      </ul>
      <p><b>分散投资</b>把钱分散到风险和预期回报各不相同的资产上。${pc(M.MIX_W, 0)}/${pc(1 - M.MIX_W, 0)} 的组合在崩盘中只下跌了 ${pc(PCT_MIX_FALL, 0)}，仍然增长到 ${usd0(M.PATHS[2][10])}：长期回报更高，又没有过度的风险。</p>
      <p>投资者把自己的结果与<b>基准</b>比较，例如股票指数（S&amp;P 500，由 500 家美国大公司组成）或债券指数。想要帮助的人，按执照、资格认证（如 Certified Financial Planner）、学历、经验和费用来选择<b>财务顾问</b>。</p>`,
    cam: cam1('mix'), lit: 'mixp', look: {}, scene: 'mix',
    fig: "经历一次崩盘",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tx = s => M.TAXES[M.taxesAt(M.clk(s, 'taxes')).k];
const brx = s => M.brX(M.clk(s, 'brackets'));
const dl = s => M.dedL(M.clk(s, 'deduct'));
const mr = s => M.mortRate(M.clk(s, 'house'));
const age = s => M.cmpAge(M.clk(s, 'compound'));
const dt = s => M.dragT(M.clk(s, 'drag'));
const mt = s => M.mixT(M.clk(s, 'mix'));
const asset = s => M.ASSETS[M.assetAt(M.clk(s, 'assets')).k];
const pol = s => M.POLICIES[M.polAt(M.clk(s, 'policies')).k];
const taxFacts = { income: () => [["Maya 一年的代扣", usd0(M.YEAR_WITHHELD)], ['owed', usd(M.YEAR_TAX)], ['refund', usd(M.REFUND)]],
  gains: () => [["长期联邦税率", `${M.LTCG.join(', ')}%`], ["短期收益", "按收入征税"]],
  payroll: () => [['employee', pc(M.FICA_EMP, 2)], ['employer', pc(M.FICA_EMP, 2)], ['self-employed', pc(M.FICA_SELF)]],
  property: () => [["评估价值", usd0(M.PROP.value)], ['rate', pc(M.PROP.rate)], ["一年", usd0(M.PROP_TAX)]],
  sales: () => [['price', usd(M.SALES.price)], ['rate', pc(M.SALES.rate, 0)], ['tax', usd(M.SALES_TAX)]] };
export const PLATES = {
  ...Object.fromEntries(M.TAXES.map(t => [`tx-${t.k}`, { text: `${t.name}：对 ${t.on}；${t.who}。`, facts: taxFacts[t.k] }])),
  taxnow: { text: "轮到的那种税，从底座上被举起。", facts: s => [['tax', tx(s).name], ['on', tx(s).on], ['collected', tx(s).who]] },
  ss: { text: `社会保障：雇员缴工资的 ${pc(M.FICA.ss)}，雇主缴同样的比例，直到工资上限；自雇者缴 ${pc(2 * M.FICA.ss)}。`, facts: () => [["在 Maya 的薪水上", usd(M.SS)], ["工资上限，2026 年", usd0(M.FICA.base2026)]] },
  med: { text: `医疗保险：双方各缴全部工资的 ${pc(M.FICA.med, 2)}；自雇者缴 ${pc(2 * M.FICA.med)}。`, facts: () => [["在 Maya 的薪水上", usd(M.MED)], ["超出部分，高于 " + usd0(M.FICA.addAt), pc(M.FICA.addMed)]] },
  marg: { text: "边际税率：应税收入的下一美元所适用的税率。每个税率只适用于它的税级之内。", facts: s => [['income', usd0(brx(s))], ["边际税率", pc(M.marginal(brx(s)), 0)]] },
  avg: { text: "平均税率：总税额除以应税收入。它随收入上升，但始终低于所缴的最高边际税率。", facts: s => [['income', usd0(brx(s))], ["平均变化率", pc(M.avgRate(brx(s)))]] },
  taxarea: { text: "应缴税额：边际税率台阶下方的面积，一个税级一个税级地累加。", facts: s => [["应税收入", usd0(brx(s))], ['tax', usd0(M.taxOn(brx(s)))]] },
  income: { text: "应税收入：扣除税前扣除项以及标准扣除额或逐项扣除额之后的收入。", facts: s => [['now', usd0(brx(s))]] },
  taxcurve: { text: "按简化税表计算的应缴税额。它的斜率就是边际税率。", facts: () => [[usd0(M.CR.x), usd0(M.taxOn(M.CR.x))], [usd0(M.CR.x - M.CR.amt), usd0(M.taxOn(M.CR.x - M.CR.amt))]] },
  ded: { text: `一笔 ${usd0(M.CR.amt)} 的扣除额：应税收入减少 ${usd0(M.CR.amt)}，所以税额减少这笔钱乘以边际税率。`, facts: () => [["边际税率", pc(M.marginal(M.CR.x), 0)], ["节省的税款", usd0(M.CR_DED)]] },
  cred: { text: `一笔 ${usd0(M.CR.amt)} 的抵免额：税额本身减少 ${usd0(M.CR.amt)}。`, facts: () => [["之前的税", usd0(M.taxOn(M.CR.x))], ["之后的税", usd0(M.taxOn(M.CR.x) - M.CR.amt)]] },
  crball: { text: "她的应税收入和她的税，之前与之后。", facts: () => [["应税收入", usd0(M.CR.x)], ['tax', usd0(M.taxOn(M.CR.x))]] },
  gross: { text: "总收入：这个发薪周期内赚到的全部，任何扣除之前。", facts: () => [['salary', usd0(M.PAY.salary)], ["发薪周期", M.PAY.periods], ["总收入", usd(M.GROSS)]] },
  pre: { text: "她选择的自愿扣除项，都是税前的：不计入要征税的收入。", facts: () => [['401(k)', usd(M.K401)], ["健康保险", usd(M.HEALTH)], ["它们节省的所得税", usd(r(M.VOLUNTARY * (M.marginal(M.YEAR_TAXABLE) + M.PAY.state)))]] },
  mand: { text: "强制扣除项，依法代扣：所得税和工资税。", facts: () => M.STUB.filter(l => l[2] === 'tax').map(([n, v]) => [n, usd(v)]) },
  net: { text: "净收入：扣除所有项目之后剩下的钱，即这份薪水的金额。", facts: () => [["净收入", usd(M.NET)], ["占税前工资的比例", pc(M.NET / M.GROSS, 0)], ["每月", usd(M.MONTH_NET)]] },
  plan: { text: "Maya 一个月净收入的计划，逐项列出：需要用灰色，欲望用蓝色。", facts: () => M.BUDGET.map(([n, v]) => [n, usd0(v)]) },
  saving: { text: "储蓄：支出之后剩下的，以及经验法则会留出的部分。", facts: () => [["她的计划", usd(M.SAVE)], ["净收入的 20%", usd0(M.RULE[2] * M.MONTH_NET)]] },
  rule: { text: "把 50/30/20 经验法则用在她的净收入上。", facts: () => [["需要，50%", usd0(M.RULE[0] * M.MONTH_NET)], ["欲望，30%", usd0(M.RULE[1] * M.MONTH_NET)], ["储蓄，20%", usd0(M.RULE[2] * M.MONTH_NET)]] },
  drivers: { text: `${M.POOL.n} 位司机，每人面对同样小的、遭受大额损失的概率。`, facts: () => [["发生损失的可能性", pc(M.POOL.p, 0)], ["损失的大小", usd0(M.POOL.loss)], ["每人的预期损失", usd0(M.EXP_LOSS)], ['premium', usd0(M.POOL.premium)]] },
  claims: { text: "今年发生损失的司机。保险池支付他们的理赔。", facts: () => [['claims', M.HIT.length], ["赔付", usd0(M.POOL_OUT)]] },
  pool: { text: "保险公司的保险池：保费来自所有人，理赔给少数人。剩下的用来支付成本和利润。", facts: () => [["收入的保费", usd0(M.POOL_IN)], ["支出的理赔", usd0(M.POOL_OUT)], ['left', usd0(M.POOL_LEFT)]] },
  ...Object.fromEntries(M.POLICIES.map((p, i) => [`pol-${i}`, { text: `${p.name}保险：${p.what}。${p.note[0].toUpperCase() + p.note.slice(1)}。`, facts: () => M.RISKS.map(([r], j) => [`${r} risk`, p.covers[j] ? 'covered' : '–']) }])),
  polnow: { text: "轮到的那份保单。", facts: s => [['policy', pol(s).name], ['covers', M.RISKS.filter((_, j) => pol(s).covers[j]).map(r => r[0]).join(', ')]] },
  planA: { text: `低免赔额：每月保费 ${usd0(A.prem)}；账单的头 ${usd0(A.ded)} 由她自己支付。`, facts: s => [['bills', usd0(dl(s))], ["她的一年", usd0(M.planCost(A, dl(s)))]] },
  planB: { text: `高免赔额：每月 ${usd0(Bp.prem)}；账单的头 ${usd0(Bp.ded)} 由她自己支付。`, facts: s => [['bills', usd0(dl(s))], ["她的一年", usd0(M.planCost(Bp, dl(s)))]] },
  cross: { text: "两个计划花费相同的位置。在它之下高免赔额更便宜；在它之上低免赔额更便宜。", facts: () => [['bills', usd0(M.DED_CROSS)], ["任一计划", usd0(M.planCost(A, M.DED_CROSS))]] },
  loss: { text: "今年的医疗账单，从没有变到很大。", facts: s => [['bills', usd0(dl(s))], ["更便宜的计划", M.planCost(A, dl(s)) < M.planCost(Bp, dl(s)) ? A.name : Bp.name]] },
  ...Object.fromEntries(['cu', 'card', 'payday'].map((k, i) => [k, { text: `${M.LOANS[i].name[0].toUpperCase() + M.LOANS[i].name.slice(1)}: ${M.LOANS[i].fee ? `两周固定收取 ${usd0(M.LOANS[i].fee)} 的费用` : `每年 ${pc(M.LOANS[i].apr, 0)}`}.`, facts: () => [["借 $400、14 天的成本", usd(M.loanCost(M.LOANS[i]))], ["折合成年利率", pc(M.loanApr(M.LOANS[i]), 0)]] }])),
  m30: { text: `一笔 ${usd0(M.LOAN_AMT)} 房子的 ${M.MORT.terms[0]} 年期固定利率抵押贷款。`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 30))], ["利息总额", usd0(M.payment(M.LOAN_AMT, mr(s), 30) * 360 - M.LOAN_AMT)]] },
  m15: { text: `一笔 ${usd0(M.LOAN_AMT)} 房子的 ${M.MORT.terms[1]} 年期固定利率抵押贷款。`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 15))], ["利息总额", usd0(M.payment(M.LOAN_AMT, mr(s), 15) * 180 - M.LOAN_AMT)]] },
  rate: { text: "这笔贷款的利率：利率越高，每一期还款就越大。", facts: s => [['rate', pc(mr(s), 2)]] },
  ...Object.fromEntries(['rss', 'r401', 'rira', 'rwork'].map((k, i) => [k, { text: `${M.RETIRE[i][0][0].toUpperCase() + M.RETIRE[i][0].slice(1)}：这对夫妇退休收入的一个来源。`, facts: () => [["每月", usd0(M.RETIRE[i][1])], ["占收入的比例", pc(M.RETIRE[i][1] / M.RET_TOTAL, 0)]] }])),
  rneed: { text: "这对夫妇预计退休后每月的支出。", facts: () => [['spending', usd0(M.RET_NEED)], ['income', usd0(M.RET_TOTAL)], ["还有结余", usd0(M.RET_TOTAL - M.RET_NEED)]] },
  ...Object.fromEntries(M.ASSETS.map((a, i) => [`as-${i}`, { text: `${a.name[0].toUpperCase() + a.name.slice(1)}${a.insured ? `：保险额度最高 ${usd0(M.FDIC)}` : ''}. Illustrative numbers.`, facts: () => [['risk', a.insured ? 'none' : `±${a.risk} 个百分点`], ["预期回报", `${a.ret}%`]] }])),
  asnow: { text: "轮到的那项资产。", facts: s => [['asset', asset(s).name], ["预期回报", `${asset(s).ret}%`]] },
  ana: { text: `${ana.name} 从 ${ana.from} 岁到 ${ana.to - 1} 岁每年存 ${usd0(M.CMP.per)}，然后让它增长。`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ana, age(s)))], ["投入", usd0(M.PUT_IN[0])]] },
  ben: { text: `${ben.name} 从 ${ben.from} 岁到 ${ben.to - 1} 岁每年存 ${usd0(M.CMP.per)}。`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ben, age(s)))], ["投入", usd0(M.PUT_IN[1])]] },
  years: { text: "每个人存款的年份。", facts: () => M.SAVERS.map(sv => [sv.name, `${sv.from} to ${sv.to - 1}`]) },
  nom: { text: `名义回报：每年 ${pc(M.DRAG.ret, 0)}。`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growNom(dt(s)))]] },
  fee: { text: `扣除每年 ${pc(M.DRAG.fee, 0)} 的费用之后：每年 ${pc(M.DRAG.ret - M.DRAG.fee, 0)}。`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growFee(dt(s)))]] },
  real: { text: `扣除费用和 ${pc(M.DRAG.infl, 0)} 的通胀之后，以今天的美元计：每年 ${pc(M.REAL_RATE, 2)}。`, facts: s => [['year', dt(s).toFixed(0)], ["相当于今天这笔钱能买到的东西", usd0(M.growReal(dt(s)))]] },
  stock: { text: "一只股票基金，按假想的回报，在第 3 年下跌 30%。", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(0, mt(s)))]] },
  bond: { text: "一只债券基金，按假想的回报：更低，更平稳。", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(1, mt(s)))]] },
  mixp: { text: `${pc(M.MIX_W, 0)} 股票和 ${pc(1 - M.MIX_W, 0)} 债券，每年再平衡：一个分散投资的组合。`, facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(2, mt(s)))]] },
  need3: { text: `一个短时间跨度：这笔钱在第 ${M.MIX.need} 年之后要用，正好在下跌之后。`, facts: () => [['stocks', usd0(M.PATHS[0][3])], ['bonds', usd0(M.PATHS[1][3])], ['mix', usd0(M.PATHS[2][3])]] },
};
function r(x) { return M.r2(x); }
