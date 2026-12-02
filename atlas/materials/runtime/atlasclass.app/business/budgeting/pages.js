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
const stubTable = tbl(['line', 'this paycheck', 'kind'], [['gross pay', usd(M.GROSS), ''],
  ...M.STUB.map(([n, v, k]) => [n, `−${usd(v)}`, k === 'pre' ? 'voluntary, pretax' : 'mandatory']), ['<b>net pay</b>', `<b>${usd(M.NET)}</b>`, '']]);
const bracketTable = tbl(['taxable income', 'rate on the dollars in it'], M.BRACKETS.map(([lo, r], i) => [i + 1 < M.BRACKETS.length ? `${usd0(lo)} to ${usd0(M.BRACKETS[i + 1][0])}` : `over ${usd0(lo)}`, pc(r, 0)]));
const egTax = x => M.BRACKETS.map(([lo, r], i) => { const hi = i + 1 < M.BRACKETS.length ? M.BRACKETS[i + 1][0] : Infinity; return x > lo ? `${pc(r, 0)} × ${usd0(Math.min(x, hi) - lo)}` : null; }).filter(Boolean).join(' + ');
const [x1, x2] = M.BR_EG;
const budgetTable = tbl(['line', '$ a month', '', ''], [...M.BUDGET.map(([n, v, k, f]) => [n, usd0(v), k, f]), ['saving', usd(M.SAVE), '', ''], ['<b>net pay</b>', `<b>${usd(M.MONTH_NET)}</b>`, '', '']]);
const planTable = tbl(['', 'premiums a year', 'deductible', 'no bills', `${usd0(M.DED_CROSS)} of bills`, `${usd0(3000)} of bills`],
  M.PLANS.map(p => [p.name, usd0(12 * p.prem), usd0(p.ded), usd0(M.planCost(p, 0)), usd0(M.planCost(p, M.DED_CROSS)), usd0(M.planCost(p, 3000))]));
const loanTable = tbl(['offer', 'cost of $400 for 14 days', 'as a yearly rate'], M.LOANS.map(l => [l.name, usd(M.loanCost(l)), pc(M.loanApr(l), 0)]));
const collegeTable = tbl(['paid for by', '$ a year'], [...M.COLLEGE.map(([n, v]) => [n, usd0(v)]), ['<b>cost of a year</b>', `<b>${usd0(M.COLLEGE_COST)}</b>`]]);
const mortTable = tbl(['', 'monthly payment', 'payments', 'total interest'], [[`${M.MORT.terms[0]} years`, usd(M.PAY30), 360, usd0(M.INT30)], [`${M.MORT.terms[1]} years`, usd(M.PAY15), 180, usd0(M.INT15)]]);
const assetTable = tbl(['asset', 'risk', 'expected return'], M.ASSETS.map(a => [a.name, a.insured ? 'none: insured' : `±${a.risk} points`, `${a.ret}%`]));
const pathTable = tbl(['after year', ...[3, 10].map(String)], [['stocks', ...[3, 10].map(y => usd0(M.PATHS[0][y]))], ['bonds', ...[3, 10].map(y => usd0(M.PATHS[1][y]))], ['60/40 mix', ...[3, 10].map(y => usd0(M.PATHS[2][y]))]]);
const PCT_STOCK_FALL = 1 - M.PATHS[0][3] / M.PATHS[0][2], PCT_MIX_FALL = 1 - M.PATHS[2][3] / M.PATHS[2][2];

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Personal goals, budgeting, and investing', sub: 'from a paycheck to a plan',
    body: `
      <p class="lede">A household’s long-term goals, a degree, a home, a retirement, a gift, are paid for out of paychecks: after taxes, after spending, and after time has done its work on what is saved.</p>
      <p>This chapter follows one hypothetical worker, Maya, from her pay stub to her plan. First what comes out of her pay before she sees it: income and payroll taxes, and the benefits she chooses. Then what she does with the rest: a budget, insurance against the losses she could not absorb, and savings invested for goals decades away.</p>
      <p>The figure shows why the order matters. ${ana.name} saves ${usd0(M.CMP.per)} a year from ${ana.from} to ${ana.to - 1} and then stops; ${ben.name} saves the same from ${ben.from} to ${ben.to - 1}. At a hypothetical ${pc(M.CMP.rate, 0)} a year, ${ana.name} puts in ${usd0(M.PUT_IN[0])} and has ${usd0(M.AT65[0])} at ${M.CMP.end}; ${ben.name} puts in ${usd0(M.PUT_IN[1])} and has ${usd0(M.AT65[1])}. Ten early years beat thirty late ones.</p>
      <p>This is Unit 5 of AP Business with Personal Finance. It is not on the AP Exam and may be taught after it. It holds the <b>Financial Advisor Project</b>: acting as advisors to a fictional household, students analyze its income, taxes, spending, insurance and investments, and recommend a plan for its education, housing, retirement and giving goals.</p>
      <p>Every person, plan, rate and return in this chapter is hypothetical unless a source is named. Nothing here is advice about what to buy.</p>`,
    cam: cam1('compound', -12, 8), lit: 'ana', look: {}, scene: 'compound',
    fig: 'Ten early years, thirty late',
  },
  {
    kicker: '5.1', title: 'The taxes individuals pay', sub: 'income, capital gains, payroll, property, sales',
    body: `
      <p class="lede">Individuals pay taxes to federal, state and local governments. The kinds, and how much, vary from state to state.</p>
      <ul>
        <li><b>Income tax</b>: a percentage of income paid to the government. For an employee, part of each paycheck is <b>withheld</b> and sent in by the employer. Once a year the household files an <b>income tax return</b>: it pays what it still owes or, if too much was withheld, gets a <b>refund</b>. The self-employed have no employer to withhold, so they send in their own tax, usually in quarterly estimated payments.</li>
        <li><b>Capital gains tax</b>: on a <b>capital gain</b>, the profit when an asset such as a stock or a house is sold for more than it cost. It is reported on the same yearly return, typically at a lower rate than income: federal rates on assets held over a year are ${M.LTCG.join('%, ')}% depending on income.</li>
        <li><b>Payroll taxes</b>: withheld from wages to fund specific government insurance programs (next page).</li>
        <li><b>Property tax</b>: on the value of a house, land or, in some places, a car, billed by a county or city. A ${usd0(M.PROP.value)} home taxed at ${pc(M.PROP.rate)} owes ${usd0(M.PROP_TAX)} a year, paid yearly, twice a year or monthly (often through the mortgage payment).</li>
        <li><b>Sales tax</b>: on the price of things bought, collected by the store and sent on to the state. At ${pc(M.SALES.rate, 0)}, an ${usd0(M.SALES.price)} jacket costs ${usd(M.SALES.price + M.SALES_TAX)}.</li>
      </ul>
      <p>States differ: some, such as Texas and Florida, have no tax on wages; a few, such as Oregon and New Hampshire, have no state sales tax. Where a household lives changes what it pays.</p>`,
    cam: camP('taxes', 14, 0, 27), lit: 'taxnow', look: {}, scene: 'taxes',
    fig: 'Five taxes, five collectors',
  },
  {
    kicker: '5.1', title: 'Payroll taxes', sub: 'Social Security and Medicare',
    body: `
      <p class="lede">Certain <b>payroll taxes</b> fund specific government insurance programs. They are withheld from every paycheck, and the employer pays a matching half.</p>
      <p>In the U.S. the largest are the FICA taxes (IRS, 2026):</p>
      <ul>
        <li><b>Social Security</b>, which pays retirement, disability and survivors’ benefits: ${pc(M.FICA.ss)} of wages from the employee and ${pc(M.FICA.ss)} from the employer, on wages up to a yearly limit (${usd0(M.FICA.base2026)} in 2026).</li>
        <li><b>Medicare</b>, health insurance mainly for people 65 and older: ${pc(M.FICA.med, 2)} from each, on all wages (plus ${pc(M.FICA.addMed)} more from the employee on wages above ${usd0(M.FICA.addAt)}).</li>
      </ul>
      <p>So an employee sees ${pc(M.FICA_EMP, 2)} of wages withheld, and the employer pays another ${pc(M.FICA_EMP, 2)} on top. <b>Unemployment insurance</b>, which pays workers who lose their jobs, is funded by payroll taxes that employers pay to the federal and state governments.</p>
      <p>The <b>self-employed</b> and independent contractors are both employee and employer, so they pay both halves themselves: ${pc(M.FICA.ss * 2)} + ${pc(M.FICA.med * 2)} = ${pc(M.FICA_SELF)}, on most of their net earnings. A contractor quoted the same pay as an employee takes home less.</p>
      <p>On Maya’s ${usd0(M.GROSS)} paycheck, Social Security and Medicare take ${usd(M.SS)} and ${usd(M.MED)} (${pc(M.FICA_EMP, 2)} of ${usd0(M.FICA_W)}, not of ${usd0(M.GROSS)}: her health premium is exempt, as the pay stub shows).</p>`,
    cam: cam1('fica'), lit: 'ss', look: {}, scene: 'fica',
    fig: 'Half from her, half from her employer',
  },
  {
    kicker: '5.1', title: 'A progressive income tax', sub: 'marginal and average rates',
    body: `
      <p class="lede">The U.S. federal income tax, and some state income taxes, are <b>progressive</b>: households with higher incomes pay higher tax rates.</p>
      <p>Income is taxed in <b>brackets</b>. Each rate applies only to the dollars inside its bracket. The figure uses a simplified, hypothetical schedule (the real federal one has seven brackets, from 10% to 37%, and is adjusted every year):</p>
      ${bracketTable}
      <p>A taxable income of ${usd0(x1)} owes ${egTax(x1)} = ${usd0(M.taxOn(x1))}. One of ${usd0(x2)} owes ${egTax(x2)} = ${usd0(M.taxOn(x2))}.</p>
      <ul>
        <li>The <b>marginal rate</b> is the rate on the next dollar: ${pc(M.marginal(x1), 0)} at ${usd0(x1)}, ${pc(M.marginal(x2), 0)} at ${usd0(x2)}. The red steps.</li>
        <li>The <b>average rate</b> is the total tax divided by taxable income: ${pc(M.avgRate(x1))} and ${pc(M.avgRate(x2))}. The blue curve, always under the steps.</li>
      </ul>
      <p>The tax owed is the red area under the steps up to the income. A raise that crosses into a higher bracket raises the tax only on the dollars above the line: earning more never leaves a household with less after income tax.</p>
      <p>How much a household pays depends on its income and on its <b>deductions</b> and <b>credits</b> (next page).</p>`,
    cam: cam1('brackets'), lit: 'marg', look: {}, scene: 'brackets',
    fig: 'Each rate on its own dollars',
  },
  {
    kicker: '5.1', title: 'Deductions and credits', sub: 'why two incomes can owe different taxes',
    body: `
      <p class="lede">A <b>tax deduction</b> reduces taxable income, and so the tax owed. A <b>tax credit</b> reduces the tax owed directly, dollar for dollar.</p>
      <p>Deductions a household may qualify for include interest on a home mortgage, contributions to retirement accounts, gifts to charity, state and local taxes paid, and some medical expenses. Most households take a flat <b>standard deduction</b> instead of listing (itemizing) these, unless their total is larger.</p>
      <p>Credits include the child tax credit, the child and dependent care credit, education credits for college costs, and credits for specific purchases the government wants to encourage.</p>
      <p>Take a taxable income of ${usd0(M.CR.x)} on the simplified schedule: tax ${usd0(M.taxOn(M.CR.x))}.</p>
      <ul>
        <li>A ${usd0(M.CR.amt)} <b>deduction</b> (blue) moves her to ${usd0(M.CR.x - M.CR.amt)} of taxable income. Those dollars would have been taxed at her marginal rate, ${pc(M.marginal(M.CR.x), 0)}, so the tax falls by ${pc(M.marginal(M.CR.x), 0)} × ${usd0(M.CR.amt)} = ${usd0(M.CR_DED)}.</li>
        <li>A ${usd0(M.CR.amt)} <b>credit</b> (red) leaves taxable income alone and takes ${usd0(M.CR_CRED)} straight off the tax: ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR.amt)} = ${usd0(M.taxOn(M.CR.x) - M.CR.amt)}.</li>
      </ul>
      <p>A credit of a given size is worth more than a deduction of the same size, and a deduction is worth more to a household in a higher bracket. So two households with the same income can owe very different taxes.</p>`,
    cam: cam1('credits'), lit: 'cred', look: {}, scene: 'credits',
    fig: 'Along the curve, or straight down',
  },
  {
    kicker: '5.1', title: 'The pay stub', sub: 'gross pay, deductions, net pay',
    body: `
      <p class="lede">A <b>pay stub</b> lists <b>gross pay</b>, the <b>deductions</b> taken from it, and <b>net pay</b>: the amount the paycheck is for.</p>
      <p><b>Gross pay</b> is everything earned in the pay period. It may come from a yearly salary divided into pay periods, hours worked times an hourly rate, a contracted amount, or another scheme such as commission. Maya earns ${usd0(M.PAY.salary)} a year, paid every two weeks: ${usd0(M.PAY.salary)} ÷ ${M.PAY.periods} = ${usd(M.GROSS)}.</p>
      ${stubTable}
      <ul>
        <li><b>Mandatory deductions</b> (red) are required by law and withheld by the employer: federal, state and local income taxes, and payroll taxes. Hers: ${usd(M.MANDATORY)}.</li>
        <li><b>Voluntary deductions</b> (blue) pay for benefits she chose: health insurance, savings plans for health or dependent care, life insurance, retirement savings, union dues. Hers: ${usd(M.VOLUNTARY)}.</li>
      </ul>
      <p>Some deductions are <b>pretax</b>: that income is left out of taxable income. Her ${usd0(M.K401)} 401(k) contribution is not taxed as income now, which saves her about ${pc(M.marginal(M.YEAR_TAXABLE), 0)} federal plus ${pc(M.PAY.state, 0)} state on it, ${usd(M.K401_SAVE)}: putting ${usd0(M.K401)} aside lowers her net pay by only ${usd(M.K401 - M.K401_SAVE)}. That is the incentive to save. (Her health premium is also exempt from Social Security and Medicare; the 401(k) is not.)</p>
      <p><b>Net pay</b>, ${usd(M.NET)}, is ${pc(M.NET / M.GROSS, 0)} of her gross. At the year’s end her return settles up: ${M.PAY.periods} × ${usd0(M.FEDW)} = ${usd0(M.YEAR_WITHHELD)} withheld against ${usd(M.YEAR_TAX)} owed on ${usd0(M.YEAR_TAXABLE)} of taxable income (after a ${usd0(M.STD)} standard deduction), a refund of ${usd(M.REFUND)}.</p>`,
    cam: cam1('stub'), lit: 'mand', look: {}, scene: 'stub',
    fig: 'Gross pay, falling to net',
  },
  {
    kicker: '5.1', title: 'A budget', sub: 'planning a month of net pay',
    body: `
      <p class="lede">A <b>budget</b> plans spending and saving out of <b>net</b> income, the money a household actually receives, not its gross pay.</p>
      <p>Maya’s ${M.PAY.periods} paychecks of ${usd(M.NET)} come to ${usd(M.MONTH_NET)} a month (${usd(M.NET)} × ${M.PAY.periods} ÷ 12). Her plan:</p>
      ${budgetTable}
      <ul>
        <li><b>Needs</b> (rent, food, transportation, insurance, debt payments) come first; <b>wants</b> can be cut. Her needs are ${usd0(M.NEEDS)}, ${pc(M.NEEDS / M.MONTH_NET, 0)} of net pay; her wants ${usd0(M.WANTS)}.</li>
        <li><b>Fixed</b> expenses (rent, insurance, loan payments: ${usd0(M.FIXED)}) are the same each month; <b>variable</b> ones move, and are where a budget is usually trimmed.</li>
        <li>What is left, ${usd(M.SAVE)}, is <b>saving</b>, on top of the ${usd0(M.K401)} a paycheck already going to her 401(k). Saving first, by automatic transfer on payday, keeps it from being spent.</li>
      </ul>
      <p>A common rule of thumb, <b>50/30/20</b>, puts 50% of net pay to needs, 30% to wants and 20% to saving. Maya’s rent alone is ${pc(M.RENT_SHARE, 0)} of her net pay, so her needs run well past 50%: in a high-cost city the rule is a benchmark to compare against, not a law.</p>
      <p>Savings come in layers: first an <b>emergency fund</b>, often 3 to 6 months of needs (${usd0(M.EMERGENCY[0])} to ${usd0(M.EMERGENCY[1])} for her), then the long-term goals of 5.3.</p>`,
    cam: { target: [ST.budget + 0.1, -0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'saving', look: {}, scene: 'budget',
    fig: 'Net pay, divided',
  },
  {
    kicker: '5.2', title: 'Insurable risk', sub: 'personal, property and liability risk',
    body: `
      <p class="lede">Individuals face financial and physical risks: a car accident that causes expensive damage, an illness that keeps them from working. Insurance moves some of that risk to an insurer, for a price.</p>
      <p>An <b>insurable risk</b> is a potential loss due to chance, such as an accident or a storm, that is also <b>quantifiable</b> and <b>statistically predictable</b>: an insurer can estimate how likely a loss is and how much it would cost. (Losing money on a bet or an investment is not insurable: it is chosen, not chance.)</p>
      <p>The figure is a hypothetical pool of ${M.POOL.n} drivers. Each has a ${pc(M.POOL.p, 0)} chance of a ${usd0(M.POOL.loss)} loss in a year, so the expected loss per driver is ${pc(M.POOL.p, 0)} × ${usd0(M.POOL.loss)} = ${usd0(M.EXP_LOSS)}. No one knows which drivers will crash, but across ${M.POOL.n} of them about ${M.POOL.n * M.POOL.p} will. Each pays a premium of ${usd0(M.POOL.premium)}: ${usd0(M.POOL_IN)} in, ${usd0(M.POOL_OUT)} paid out in claims, ${usd0(M.POOL_LEFT)} left for the insurer’s costs and profit. Each driver swaps an uncertain ${usd0(M.POOL.loss)} for a certain ${usd0(M.POOL.premium)}.</p>
      <p>Insurable risks come in three kinds:</p>
      <ul>
        ${M.RISKS.map(([k, d]) => `<li><b>${k[0].toUpperCase() + k.slice(1)} risk</b>: ${d}.</li>`).join('')}
      </ul>
      <p>Liability risk can be the largest: reckless driving that damages a parked car or injures a pedestrian makes the driver responsible for someone else’s loss.</p>`,
    cam: camP('pool', 22, -0.6, 27), lit: 'claims', look: {}, scene: 'pool',
    fig: 'The many pay for the few',
  },
  {
    kicker: '5.2', title: 'Kinds of insurance', sub: 'premiums, claims and coverage',
    body: `
      <p class="lede">Insurance protects against financial loss from insurable risks. The buyer pays a <b>premium</b> (yearly, twice a year or monthly) for a <b>policy</b> with a chosen amount of <b>coverage</b>, and files a <b>claim</b> to be reimbursed after a loss.</p>
      <ul>
        <li><b>Health insurance</b> reimburses medically necessary care, and in some cases preventive care. It is often an employee benefit, the employer paying some or all of the premium.</li>
        <li><b>Auto insurance</b> covers damage to the policyholder’s car and, as liability coverage, the damage and injuries the driver causes others.</li>
        <li><b>Homeowner’s</b> and <b>renter’s insurance</b> cover the home or the belongings in it, and liability for injuries to others, such as a visitor’s fall.</li>
        <li><b>Life insurance</b> pays a sum to named <b>beneficiaries</b> when the insured person dies, to replace lost income, pay end-of-life expenses or fund dependents’ future needs.</li>
        <li><b>Extended warranties</b> and service contracts on costly purchases, such as cars and appliances, act as a kind of insurance on that one item.</li>
      </ul>
      <p>In the figure each policy shows the risks it covers, blue: personal, property, liability. Auto is the one that covers all three.</p>
      <p>Some insurance is <b>required</b>, and the rules vary by state and nation. Most U.S. states require auto liability insurance, and a lender making a mortgage requires the homeowner to insure the property.</p>`,
    cam: camP('policies', 14, -0.2, 27), lit: 'polnow', look: {}, scene: 'policies',
    fig: 'What each policy covers',
  },
  {
    kicker: '5.2', title: 'Choosing coverage', sub: 'premiums, deductibles and risk tolerance',
    body: `
      <p class="lede">How much insurance a household needs depends on legal requirements, its <b>risk tolerance</b>, and its number of <b>dependents</b>. Mostly, it decides how much risk to bear itself.</p>
      <p>The <b>deductible</b> is what the policyholder pays toward a loss before the insurer pays. A higher deductible means a lower premium. Two hypothetical health plans (simplified: past the deductible, the plan pays everything):</p>
      ${planTable}
      <p>With no bills the high-deductible plan is ${usd0(M.planCost(A, 0) - M.planCost(Bp, 0))} cheaper. With large bills the low-deductible plan is ${usd0(M.planCost(Bp, 3000) - M.planCost(A, 3000))} cheaper. They cost the same at ${usd0(M.DED_CROSS)} of bills.</p>
      <ul>
        <li>Someone with <b>low risk tolerance</b> may buy more complete coverage at a higher premium to avoid surprise costs later.</li>
        <li>Someone with <b>higher risk tolerance</b> (and savings to cover it) may buy less coverage or a higher deductible, knowing an emergency could cost more out of pocket.</li>
        <li>A household with dependents needs more: family health coverage, more cars to insure, more life insurance to provide for them.</li>
      </ul>
      <p>Premiums fall with less risky behavior: a clean driving record lowers auto premiums; not smoking lowers life premiums. And lying on an application or faking a claim is <b>insurance fraud</b>, a crime; so is an insurance seller misrepresenting a policy or its benefits.</p>`,
    cam: cam1('deduct'), lit: 'planB', look: {}, scene: 'deduct',
    fig: 'Pay now, or pay if it happens',
  },
  {
    kicker: '5.2', title: 'Protecting against fraud', sub: 'predatory lending, phishing, identity theft',
    body: `
      <p class="lede">Households face personal and financial risk from <b>predatory lending</b> (deception and aggressive sales tactics) and from <b>fraud</b>: phishing, identity theft and online scams.</p>
      <p>A predatory loan hides its cost. Three hypothetical ways to borrow ${usd0(M.LOAN.amt)} for ${M.LOAN.days} days:</p>
      ${loanTable}
      <p>The payday loan’s ${usd0(M.LOANS[2].fee)} fee looks small, but it is ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} for two weeks: ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} × 365 ÷ ${M.LOAN.days} = ${pc(M.PAYDAY_APR, 0)} a year. Rolled over again and again, fees pile up faster than the loan is repaid.</p>
      <p>To protect against predatory lending: <b>compare loan terms</b> from several sources by their annual percentage rate (APR), <b>resist pressure</b> to agree quickly, and get advice from a <b>nonprofit credit counselor</b> before signing.</p>
      <p>To protect against fraud:</p>
      <ul>
        <li>Judge whether an offer is credible: guaranteed returns, prizes that need a fee, and urgent deadlines are warning signs.</li>
        <li>Don’t share personal or financial information in response to a call, text or email you did not expect (<b>phishing</b>); contact the company through a number you know.</li>
        <li><b>Freeze</b> your credit at the three credit bureaus (free by law), so no one can open an account in your name: <b>identity theft</b>.</li>
        <li>If you are scammed, report it and seek legal aid.</li>
      </ul>`,
    cam: cam1('fraud'), lit: 'payday', look: {}, scene: 'fraud',
    fig: 'The same $400, three prices',
  },
  {
    kicker: '5.3', title: 'Goals: education and a home', sub: 'paying for college, renting or buying',
    body: `
      <p class="lede">Long-term goals often include paying for <b>postsecondary education</b> (one’s own or a dependent’s), <b>buying a home</b>, and saving for <b>retirement</b>. Planning ahead is what makes them affordable.</p>
      <p>Where to study and what depends on career goals and the money available. College is usually paid for with a mix of savings, student loans, scholarships, grants and work-study. A hypothetical year:</p>
      ${collegeTable}
      <p>Grants and scholarships need not be repaid; loans must be, with interest. <b>Federal student loans</b> may have lower interest rates and more flexible repayment than <b>private</b> loans, and some are <b>subsidized</b>: the government pays the interest while the student is in school.</p>
      <p>Where to live, and whether to rent or buy, depends on preferences and money. A home is bought with savings (the <b>down payment</b>) and a <b>mortgage</b> loan the buyer must qualify for. The monthly payment depends on the size of the loan, the repayment period and the interest rate, which is <b>fixed</b> for the life of the loan or <b>adjustable</b>. On a ${usd0(M.HOME.price)} home with ${pc(M.HOME.down, 0)} down, ${usd0(M.LOAN_AMT)} borrowed at ${pc(M.MORT.eg, 0)}:</p>
      ${mortTable}
      <p>The 15-year loan costs ${usd0(M.PAY15 - M.PAY30)} more a month and ${usd0(M.INT30 - M.INT15)} less interest in all. Each point on the rate changes the payment by about ${usd0((M.payment(M.LOAN_AMT, 0.07, 30) - M.payment(M.LOAN_AMT, 0.05, 30)) / 2)} a month on the 30-year loan.</p>`,
    cam: cam1('house'), lit: 'm30', look: {}, scene: 'house',
    fig: 'The payment and the rate',
  },
  {
    kicker: '5.3', title: 'Goals: retirement and giving', sub: 'sources of retirement income, automatic saving, charity',
    body: `
      <p class="lede">When to retire, and where to live then, depends on preferences, health and the money available. Retirement income usually comes from several sources at once.</p>
      <ul>
        <li><b>Social Security</b> (in the U.S.): a monthly benefit from age 62, larger the longer it is delayed, up to age 70.</li>
        <li><b>Employer-sponsored plans</b> such as a 401(k), funded by payroll deduction, often with a matching contribution from the employer.</li>
        <li><b>Personal investments</b>, such as an individual retirement account (IRA).</li>
        <li><b>Continued earnings</b> from part-time work.</li>
      </ul>
      <p>The figure’s hypothetical couple draws ${M.RETIRE.map(([n, v]) => `${usd0(v)} from ${n.replace(/ \(.*\)/, '')}`).join(', ')}: ${usd0(M.RET_TOTAL)} a month against ${usd0(M.RET_NEED)} of spending. Without the savings layers, Social Security alone would cover ${pc(M.RETIRE[0][1] / M.RET_NEED, 0)}.</p>
      <p>Saving is hard to do by willpower. <b>Financial technology</b> removes the decision: <b>payroll deduction</b> into a retirement plan, or an <b>automatic transfer</b> of, say, ${usd0(M.AUTO.per)} every payday into savings (${usd0(M.AUTO.per * M.AUTO.periods)} a year, unnoticed).</p>
      <p>Couples who combine their finances avoid conflict by discussing and agreeing on long-term goals before money is committed to them.</p>
      <p><b>Charitable giving</b> is a goal too. Which organizations to support, and how (one-time gifts, recurring donations, or <b>legacy</b> gifts left in a will), depends on how a nonprofit’s mission and impact fit the giver’s values. Gifts to qualifying charities may also be tax-deductible.</p>`,
    cam: { target: [ST.retire + 0.3, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'r401', look: {}, scene: 'retire',
    fig: 'Income from four sources',
  },
  {
    kicker: '5.3', title: 'Financial assets', sub: 'risk and expected return',
    body: `
      <p class="lede">Money saved for long-term goals can be held in many <b>financial assets</b>, and they differ in their risk of loss and in their expected return. More expected return comes only with more risk.</p>
      <ul>
        <li><b>Savings accounts</b> and <b>certificates of deposit</b> (CDs): low risk. Deposits are insured by the federal government (FDIC at banks, NCUA at credit unions) up to ${usd0(M.FDIC)} per depositor per institution, and a CD pays a fixed rate for a fixed term. Low returns.</li>
        <li><b>Bonds</b>: loans to a government or company that pay interest. Government bonds are among the safest.</li>
        <li><b>Stocks</b>: shares of ownership in a company. A stock’s value rides on the success of the business, so it is higher risk, with a higher expected return.</li>
        <li><b>Mutual funds</b>: pooled money from many investors, invested in many stocks and/or bonds.</li>
      </ul>
      ${assetTable}
      <p>The numbers are illustrative, not data: what is real is the order. Insured savings (blue) sit at zero risk and the lowest returns; one company’s stock swings most. A fund of many stocks expects almost the same return as one stock with less than half the swing, the first sign of diversification (5.3, last page).</p>
      <p>Buying stocks or bonds needs a <b>broker</b>. <b>Discount brokerages</b> charge lower fees and give less advice than <b>full-service</b> firms.</p>`,
    cam: cam1('assets'), lit: 'asnow', look: {}, scene: 'assets',
    fig: 'Risk against return',
  },
  {
    kicker: '5.3', title: 'Compounding', sub: 'why starting early wins',
    body: `
      <p class="lede">Savers who begin young and hold their assets a long time earn more, because of <b>compounding</b>: each year’s return is earned on the returns of every year before.</p>
      <p>At a hypothetical ${pc(M.CMP.rate, 0)} a year, a balance grows by a factor of 1.07 each year: ${usd0(1000)} becomes ${usd0(1000 * 1.07 ** 10)} in 10 years and ${usd0(1000 * 1.07 ** 30)} in 30. The growth is slow at first and fast at the end.</p>
      ${tbl(['', 'saves', 'puts in', `has at ${M.CMP.end}`], M.SAVERS.map((s, i) => [s.name, `${usd0(M.CMP.per)} a year, age ${s.from} to ${s.to - 1}`, usd0(M.PUT_IN[i]), usd0(M.AT65[i])]))}
      <p>${ana.name} stops at ${ana.to}, with ${usd0(M.balance(ana, ana.to))}, and adds nothing more. It compounds for ${M.CMP.end - ana.to} years: ${usd0(M.balance(ana, ana.to))} × 1.07<sup>${M.CMP.end - ana.to}</sup> = ${usd0(M.AT65[0])}. ${ben.name} puts in three times as much and ends ${usd0(M.AT65[0] - M.AT65[1])} behind: his money has less time to grow.</p>
      <p>A quick check: at a rate of <i>r</i>% a year, money doubles in about 72 ÷ <i>r</i> years (the <b>rule of 72</b>): at 7%, about every ${+(72 / 7).toFixed(1)} years.</p>
      <p>Compounding works against borrowers the same way: unpaid interest on a debt earns interest too.</p>`,
    cam: cam1('compound'), lit: 'ana', look: {}, scene: 'compound',
    fig: 'Time does the work',
  },
  {
    kicker: '5.3', title: 'What reduces a return', sub: 'fees, taxes, inflation and biases',
    body: `
      <p class="lede">A <b>nominal</b> return is not what an investor keeps. Fees, taxes and inflation each take a share, and the investor’s own biases can take more.</p>
      <ul>
        <li><b>Fees</b>: transaction fees to buy and sell, management fees on funds, fees for professional advice. They come out every year, so they compound too. On ${usd0(M.DRAG.P)} at ${pc(M.DRAG.ret, 0)} for ${M.DRAG.years} years, a ${pc(M.DRAG.fee, 0)} yearly fee cuts ${usd0(M.D30[0])} to ${usd0(M.D30[1])}.</li>
        <li><b>Taxes</b> on interest, dividends and capital gains. Investors compare whether an asset’s return is taxed, and at what rate: interest is taxed as income; long-term capital gains at ${M.LTCG.join(', ')}%; some accounts (such as a 401(k) or IRA) delay or avoid the tax.</li>
        <li><b>Inflation</b> reduces the purchasing power of money. The <b>real</b> (inflation-adjusted) return is about the nominal return minus inflation: (1.0${Math.round((M.DRAG.ret - M.DRAG.fee) * 100)} ÷ 1.0${Math.round(M.DRAG.infl * 100)}) − 1 = ${pc(M.REAL_RATE, 2)}. After the fee and ${pc(M.DRAG.infl, 0)} inflation, the ${usd0(M.D30[1])} buys what ${usd0(M.D30[2])} buys today (red).</li>
      </ul>
      <p>Investors look at both nominal and real returns when choosing assets.</p>
      <p>Common <b>behavioral biases</b> hurt returns too. <b>Overconfidence</b> leads investors to take unnecessary risks, such as betting heavily on one stock. <b>Loss aversion</b>, feeling a loss more than an equal gain, leads them to sell in a downturn, locking in the loss.</p>`,
    cam: cam1('drag'), lit: 'real', look: {}, scene: 'drag',
    fig: 'Nominal, after fees, real',
  },
  {
    kicker: '5.3', title: 'A saving and investing plan', sub: 'time horizon, risk tolerance, diversification',
    body: `
      <p class="lede">To pursue long-term goals, a household decides how to divide its money among financial assets. It weighs how much each goal will cost, how much it can save each pay period, its <b>time horizon</b>, its <b>risk tolerance</b>, and each asset’s expected return.</p>
      <p>The figure follows ${usd0(10000)} for 10 years along hypothetical returns, with a crash in year 3:</p>
      ${pathTable}
      <ul>
        <li>A <b>long time horizon</b> can hold riskier, higher-return assets, because there is time to wait for them to recover after a downturn: after 10 years the stock fund is ahead.</li>
        <li>A <b>short time horizon</b> favors safer assets. Money needed in year ${M.MIX.need} would have to be sold just after a ${pc(PCT_STOCK_FALL, 0)} fall in stocks.</li>
        <li>Low risk tolerance points to insured savings and CDs at a lower return; higher tolerance to stocks and mutual funds.</li>
      </ul>
      <p><b>Diversification</b> spreads money across assets with different risks and expected returns. The ${pc(M.MIX_W, 0)}/${pc(1 - M.MIX_W, 0)} mix fell only ${pc(PCT_MIX_FALL, 0)} in the crash and still grew to ${usd0(M.PATHS[2][10])}: higher long-term returns without excessive risk.</p>
      <p>Investors compare their results with a <b>benchmark</b>, such as a stock index (the S&amp;P 500, of 500 large U.S. companies) or a bond index. Those who want help choose a <b>financial advisor</b> by licensing, certifications (such as Certified Financial Planner), education, experience and cost.</p>`,
    cam: cam1('mix'), lit: 'mixp', look: {}, scene: 'mix',
    fig: 'Through a crash',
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
const taxFacts = { income: () => [['Maya withheld a year', usd0(M.YEAR_WITHHELD)], ['owed', usd(M.YEAR_TAX)], ['refund', usd(M.REFUND)]],
  gains: () => [['long-term federal rates', `${M.LTCG.join(', ')}%`], ['short-term gains', 'taxed as income']],
  payroll: () => [['employee', pc(M.FICA_EMP, 2)], ['employer', pc(M.FICA_EMP, 2)], ['self-employed', pc(M.FICA_SELF)]],
  property: () => [['assessed value', usd0(M.PROP.value)], ['rate', pc(M.PROP.rate)], ['a year', usd0(M.PROP_TAX)]],
  sales: () => [['price', usd(M.SALES.price)], ['rate', pc(M.SALES.rate, 0)], ['tax', usd(M.SALES_TAX)]] };
export const PLATES = {
  ...Object.fromEntries(M.TAXES.map(t => [`tx-${t.k}`, { text: `${t.name}: on ${t.on}; ${t.who}.`, facts: taxFacts[t.k] }])),
  taxnow: { text: 'The tax whose turn it is, lifted off its plinth.', facts: s => [['tax', tx(s).name], ['on', tx(s).on], ['collected', tx(s).who]] },
  ss: { text: `Social Security: ${pc(M.FICA.ss)} of wages from the employee and the same from the employer, up to the wage base; ${pc(2 * M.FICA.ss)} from the self-employed.`, facts: () => [['on Maya’s paycheck', usd(M.SS)], ['wage base, 2026', usd0(M.FICA.base2026)]] },
  med: { text: `Medicare: ${pc(M.FICA.med, 2)} from each side on all wages; ${pc(2 * M.FICA.med)} from the self-employed.`, facts: () => [['on Maya’s paycheck', usd(M.MED)], ['extra above ' + usd0(M.FICA.addAt), pc(M.FICA.addMed)]] },
  marg: { text: 'The marginal rate: the rate on each next dollar of taxable income. Each rate applies only inside its bracket.', facts: s => [['income', usd0(brx(s))], ['marginal rate', pc(M.marginal(brx(s)), 0)]] },
  avg: { text: 'The average rate: total tax divided by taxable income. It rises with income, but stays under the top marginal rate paid.', facts: s => [['income', usd0(brx(s))], ['average rate', pc(M.avgRate(brx(s)))]] },
  taxarea: { text: 'The tax owed: the area under the marginal-rate steps, bracket by bracket.', facts: s => [['taxable income', usd0(brx(s))], ['tax', usd0(M.taxOn(brx(s)))]] },
  income: { text: 'Taxable income: income after pretax deductions and the standard or itemized deduction.', facts: s => [['now', usd0(brx(s))]] },
  taxcurve: { text: 'Tax owed on the simplified schedule. Its slope is the marginal rate.', facts: () => [[usd0(M.CR.x), usd0(M.taxOn(M.CR.x))], [usd0(M.CR.x - M.CR.amt), usd0(M.taxOn(M.CR.x - M.CR.amt))]] },
  ded: { text: `A ${usd0(M.CR.amt)} deduction: taxable income falls ${usd0(M.CR.amt)}, so the tax falls by the marginal rate times it.`, facts: () => [['marginal rate', pc(M.marginal(M.CR.x), 0)], ['tax saved', usd0(M.CR_DED)]] },
  cred: { text: `A ${usd0(M.CR.amt)} credit: the tax itself falls ${usd0(M.CR.amt)}.`, facts: () => [['tax before', usd0(M.taxOn(M.CR.x))], ['tax after', usd0(M.taxOn(M.CR.x) - M.CR.amt)]] },
  crball: { text: 'Her taxable income and her tax, before and after.', facts: () => [['taxable income', usd0(M.CR.x)], ['tax', usd0(M.taxOn(M.CR.x))]] },
  gross: { text: 'Gross pay: everything earned in the pay period, before any deduction.', facts: () => [['salary', usd0(M.PAY.salary)], ['pay periods', M.PAY.periods], ['gross pay', usd(M.GROSS)]] },
  pre: { text: 'Voluntary deductions she chose, both pretax: left out of the income that is taxed.', facts: () => [['401(k)', usd(M.K401)], ['health insurance', usd(M.HEALTH)], ['income tax they save', usd(r(M.VOLUNTARY * (M.marginal(M.YEAR_TAXABLE) + M.PAY.state)))]] },
  mand: { text: 'Mandatory deductions, withheld by law: income taxes and payroll taxes.', facts: () => M.STUB.filter(l => l[2] === 'tax').map(([n, v]) => [n, usd(v)]) },
  net: { text: 'Net pay: what is left after every deduction, the amount of the paycheck.', facts: () => [['net pay', usd(M.NET)], ['share of gross', pc(M.NET / M.GROSS, 0)], ['a month', usd(M.MONTH_NET)]] },
  plan: { text: 'Maya’s plan for a month of net pay, line by line: needs in gray, wants in blue.', facts: () => M.BUDGET.map(([n, v]) => [n, usd0(v)]) },
  saving: { text: 'Saving: what is left after spending, and what the rule of thumb would set aside.', facts: () => [['her plan', usd(M.SAVE)], ['20% of net pay', usd0(M.RULE[2] * M.MONTH_NET)]] },
  rule: { text: 'The 50/30/20 rule of thumb applied to her net pay.', facts: () => [['needs, 50%', usd0(M.RULE[0] * M.MONTH_NET)], ['wants, 30%', usd0(M.RULE[1] * M.MONTH_NET)], ['saving, 20%', usd0(M.RULE[2] * M.MONTH_NET)]] },
  drivers: { text: `${M.POOL.n} drivers, each facing the same small chance of a large loss.`, facts: () => [['chance of a loss', pc(M.POOL.p, 0)], ['size of a loss', usd0(M.POOL.loss)], ['expected loss each', usd0(M.EXP_LOSS)], ['premium', usd0(M.POOL.premium)]] },
  claims: { text: 'The drivers who have a loss this year. The pool pays their claims.', facts: () => [['claims', M.HIT.length], ['paid out', usd0(M.POOL_OUT)]] },
  pool: { text: 'The insurer’s pool: premiums from all, claims to the few. What is left covers costs and profit.', facts: () => [['premiums in', usd0(M.POOL_IN)], ['claims out', usd0(M.POOL_OUT)], ['left', usd0(M.POOL_LEFT)]] },
  ...Object.fromEntries(M.POLICIES.map((p, i) => [`pol-${i}`, { text: `${p.name} insurance: ${p.what}. ${p.note[0].toUpperCase() + p.note.slice(1)}.`, facts: () => M.RISKS.map(([r], j) => [`${r} risk`, p.covers[j] ? 'covered' : '–']) }])),
  polnow: { text: 'The policy whose turn it is.', facts: s => [['policy', pol(s).name], ['covers', M.RISKS.filter((_, j) => pol(s).covers[j]).map(r => r[0]).join(', ')]] },
  planA: { text: `Low deductible: ${usd0(A.prem)} a month in premiums; she pays the first ${usd0(A.ded)} of bills.`, facts: s => [['bills', usd0(dl(s))], ['her year', usd0(M.planCost(A, dl(s)))]] },
  planB: { text: `High deductible: ${usd0(Bp.prem)} a month; she pays the first ${usd0(Bp.ded)} of bills.`, facts: s => [['bills', usd0(dl(s))], ['her year', usd0(M.planCost(Bp, dl(s)))]] },
  cross: { text: 'Where the two plans cost the same. Below it the high deductible is cheaper; above it the low deductible.', facts: () => [['bills', usd0(M.DED_CROSS)], ['either plan', usd0(M.planCost(A, M.DED_CROSS))]] },
  loss: { text: 'This year’s medical bills, moved from none to large.', facts: s => [['bills', usd0(dl(s))], ['cheaper plan', M.planCost(A, dl(s)) < M.planCost(Bp, dl(s)) ? A.name : Bp.name]] },
  ...Object.fromEntries(['cu', 'card', 'payday'].map((k, i) => [k, { text: `${M.LOANS[i].name[0].toUpperCase() + M.LOANS[i].name.slice(1)}: ${M.LOANS[i].fee ? `a flat ${usd0(M.LOANS[i].fee)} fee for two weeks` : `${pc(M.LOANS[i].apr, 0)} a year`}.`, facts: () => [['cost of $400, 14 days', usd(M.loanCost(M.LOANS[i]))], ['as a yearly rate', pc(M.loanApr(M.LOANS[i]), 0)]] }])),
  m30: { text: `A ${M.MORT.terms[0]}-year fixed-rate mortgage on ${usd0(M.LOAN_AMT)}.`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 30))], ['total interest', usd0(M.payment(M.LOAN_AMT, mr(s), 30) * 360 - M.LOAN_AMT)]] },
  m15: { text: `A ${M.MORT.terms[1]}-year fixed-rate mortgage on ${usd0(M.LOAN_AMT)}.`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 15))], ['total interest', usd0(M.payment(M.LOAN_AMT, mr(s), 15) * 180 - M.LOAN_AMT)]] },
  rate: { text: 'The interest rate on the loan: the higher it is, the larger every payment.', facts: s => [['rate', pc(mr(s), 2)]] },
  ...Object.fromEntries(['rss', 'r401', 'rira', 'rwork'].map((k, i) => [k, { text: `${M.RETIRE[i][0][0].toUpperCase() + M.RETIRE[i][0].slice(1)}: one source of the couple’s retirement income.`, facts: () => [['a month', usd0(M.RETIRE[i][1])], ['share of income', pc(M.RETIRE[i][1] / M.RET_TOTAL, 0)]] }])),
  rneed: { text: 'What the couple expects to spend each month in retirement.', facts: () => [['spending', usd0(M.RET_NEED)], ['income', usd0(M.RET_TOTAL)], ['to spare', usd0(M.RET_TOTAL - M.RET_NEED)]] },
  ...Object.fromEntries(M.ASSETS.map((a, i) => [`as-${i}`, { text: `${a.name[0].toUpperCase() + a.name.slice(1)}${a.insured ? `: insured up to ${usd0(M.FDIC)}` : ''}. Illustrative numbers.`, facts: () => [['risk', a.insured ? 'none' : `±${a.risk} points`], ['expected return', `${a.ret}%`]] }])),
  asnow: { text: 'The asset whose turn it is.', facts: s => [['asset', asset(s).name], ['expected return', `${asset(s).ret}%`]] },
  ana: { text: `${ana.name} saves ${usd0(M.CMP.per)} a year from ${ana.from} to ${ana.to - 1}, then lets it grow.`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ana, age(s)))], ['put in', usd0(M.PUT_IN[0])]] },
  ben: { text: `${ben.name} saves ${usd0(M.CMP.per)} a year from ${ben.from} to ${ben.to - 1}.`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ben, age(s)))], ['put in', usd0(M.PUT_IN[1])]] },
  years: { text: 'The years each one makes deposits.', facts: () => M.SAVERS.map(sv => [sv.name, `${sv.from} to ${sv.to - 1}`]) },
  nom: { text: `The nominal return: ${pc(M.DRAG.ret, 0)} a year.`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growNom(dt(s)))]] },
  fee: { text: `After a ${pc(M.DRAG.fee, 0)} yearly fee: ${pc(M.DRAG.ret - M.DRAG.fee, 0)} a year.`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growFee(dt(s)))]] },
  real: { text: `After the fee and ${pc(M.DRAG.infl, 0)} inflation, in today’s dollars: ${pc(M.REAL_RATE, 2)} a year.`, facts: s => [['year', dt(s).toFixed(0)], ['buys what this buys today', usd0(M.growReal(dt(s)))]] },
  stock: { text: 'A stock fund on hypothetical returns, with a 30% fall in year 3.', facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(0, mt(s)))]] },
  bond: { text: 'A bond fund on hypothetical returns: lower, steadier.', facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(1, mt(s)))]] },
  mixp: { text: `${pc(M.MIX_W, 0)} stocks and ${pc(1 - M.MIX_W, 0)} bonds, rebalanced each year: a diversified mix.`, facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(2, mt(s)))]] },
  need3: { text: `A short time horizon: the money is needed after year ${M.MIX.need}, just after the fall.`, facts: () => [['stocks', usd0(M.PATHS[0][3])], ['bonds', usd0(M.PATHS[1][3])], ['mix', usd0(M.PATHS[2][3])]] },
};
function r(x) { return M.r2(x); }
