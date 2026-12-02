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

const apyTable = tbl(['compounded', ...M.FREQ.map(([n]) => n)], [['APY at a 6% APR', ...M.APYS.map(a => pc(a, 3))]]);
const dblTable = tbl(['rate', ...M.DBL.map(r => pc(r, 0))], [['rule of 72', ...M.DBL72.map(y => `${y} years`)], ['exactly', ...M.DBL.map(r => `${M.dblExact(r).toFixed(1)} years`)]]);
const vehTable = tbl(['', ...M.VEH.map(v => v.name)], [
  ['APY', ...M.VEH.map(v => pc(v.apy, 2))],
  ['minimum to open', ...M.VEH.map(v => money(v.min))],
  ['monthly fee', ...M.VEH.map(v => v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none')],
  ['access', 'withdraw any time', 'withdraw any time, some checks', `locked ${M.VEH[2].lock} months; early withdrawal penalty`],
  [`a year on ${money(M.VEH_BIG)}`, ...M.VEH.map(v => `${money(M.vehNet(v, M.VEH_BIG), 2)}`)],
  [`a year on ${money(M.VEH_SMALL)}`, ...M.VEH.map(v => `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${money(Math.abs(M.vehNet(v, M.VEH_SMALL)), 2)}`)]]);
const kindTable = tbl(['loan', 'APR', `interest in the first year on ${money(M.KIND_PRINC)}`], M.KINDS.map(([n, r, s]) => [`${n} (${s ? 'secured' : 'unsecured'})`, pc(r, 1), money(M.kindInt(r))]));
const tierTable = tbl(['FICO score', ...M.TIERS.map(t => `${t[0]}–${t[1] - 1}`)], [['range', ...M.TIERS.map(t => t[2])], ['APR offered', ...M.TIERS.map(t => pc(t[3], 0))]]);
const termTable = tbl(['term', 'monthly payment', 'total interest'], M.TERMS.map(t => [`${t.n} months`, m2(t.pay), m2(t.int)]));
const cardTable = tbl(['paying', 'first payment', 'months to pay off', 'total interest'], [
  [`the minimum (${pc(C.minPct, 0)}, at least ${money(C.floor)})`, m2(M.CARD_M1), `${M.CARD_MIN.months} (${Math.floor(M.CARD_MIN.months / 12)} years ${M.CARD_MIN.months % 12} months)`, m2(M.CARD_MIN.interest)],
  [`${money(C.fixed)} a month`, m2(C.fixed), `${M.CARD_FIX.months}`, m2(M.CARD_FIX.interest)]]);
const carTable = tbl(['', 'down payment', 'borrowed', 'APR', 'monthly payment', 'total interest'], M.CAR_CASES.map(c => [c.name, money(c.down), money(c.P), pc(c.r, 0), m2(c.pay), m2(c.int)]));

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Personal saving and borrowing', sub: 'interest earned, interest paid',
    body: `
      <p class="lede">Interest is the price of money over time. A saver is paid it; a borrower pays it. The same arithmetic runs both ways.</p>
      <p>The figure puts ${money(M.OPEN.d)} a month into an account paying ${pc(M.OPEN.apr, 0)} a year, compounded monthly, for ${M.OPEN.years} years. The deposits come to ${money(M.OPEN_IN)} (blue). The balance reaches ${money(M.OPEN_END)}: the other ${money(M.OPEN_INT)} is interest (red), most of it interest earned on earlier interest.</p>
      <p>Turn it around and a credit card balance at ${pc(C.apr, 0)} grows the same way against the borrower: paying only the minimum on ${money(C.B)} takes ${Math.floor(M.CARD_MIN.months / 12)} years and costs ${money(M.CARD_MIN.interest)} in interest.</p>
      <p>This chapter follows a consumer through the financial system: first as a <b>saver</b>, choosing how much to save and where to keep it; then as a <b>borrower</b>, choosing loans, building credit and managing debt.</p>
      <p>This is Unit 3, Part 1 of AP Business with Personal Finance. Units 3 Parts 1 and 2 together are 25–35% of the multiple-choice section, and the Personal Finance free-response question asks you to read a household’s numbers and recommend how it reaches its goals.</p>`,
    cam: cam1('open', -10, 6), lit: 'interest', look: {}, scene: 'open',
    fig: 'Deposits, and the interest on them',
  },
  {
    kicker: '3.1', title: 'Why people save', sub: 'income, spending and goals',
    body: `
      <p class="lede">Most consumers <b>earn income</b> by working for an organization: a business, a nonprofit or a government. Others earn it from self-employment, rental property, government programs, investments or retirement accounts.</p>
      <p>Income is spent on products that address problems, needs and wants, and what is not spent can be <b>saved</b>. The figure splits a hypothetical month’s net pay of ${money(P.net)}: ${money(P.spend)} spent and ${money(M.SAVE)} saved, ${pc(M.SAVE_RATE, 0)} of it.</p>
      <p>People save for:</p>
      <ul>
        <li><b>significant future purchases</b>: a car, a home, college tuition;</li>
        <li><b>emergencies</b>: losing a job, an illness, a car repair;</li>
        <li><b>retirement</b>: a source of income once they stop working.</li>
      </ul>
      <p>The ${money(M.SAVE)} is split between the three each month: ${P.goals.map(([n, a]) => `${money(a)} to the ${n}`).join(', ')}. After ${P.months} months that is ${P.goals.map(([n, a]) => `${money(a * P.months)}`).join(', ')}.</p>
      <p>Saving with a goal in mind is easier than saving whatever is left: the goal sets an amount, a date and a reason to keep going.</p>`,
    cam: { target: [ST.save - 0.4, 0, 0], az: -8, el: 14, dist: 40 }, lit: 'saving', look: {}, scene: 'save',
    fig: 'A month’s pay, and three goals',
  },
  {
    kicker: '3.1', title: 'Simple and compound interest', sub: 'saving builds an asset that earns',
    body: `
      <p class="lede">Money saved is a personal <b>asset</b>, and it may earn <b>interest</b>: a payment from the bank or credit union for the use of the money, and a source of current or future income.</p>
      <p>The interest a saver earns depends on the <b>interest rate</b>, the <b>amount saved</b>, the <b>type of savings vehicle</b> (later in this chapter), and <b>conditions in the economy</b>, which move rates up and down.</p>
      <p><b>Simple interest</b> is paid on the principal alone: ${money(S.P)} at ${pc(S.r, 0)} earns ${money(S.P * S.r)} every year, ${money(M.SI_SIMPLE)} after ${S.years} years.</p>
      <p><b>Compound interest</b> is paid on the whole balance, the interest already earned included. In year one ${money(S.P)} earns ${money(S.P * S.r)}, to ${m2(M.SI_Y1)}; in year two it earns ${m2(M.SI_Y1 * S.r)}, to ${m2(M.SI_Y2)}. After ${S.years} years:</p>
      <div class="eq">${money(S.P)} × (1 + ${S.r})<sup>${S.years}</sup> = ${m2(M.SI_COMP)}</div>
      <p>In general, <i>A</i> = <i>P</i>(1 + <i>r</i>/<i>n</i>)<sup><i>nt</i></sup>, where <i>P</i> is the principal, <i>r</i> the yearly rate, <i>n</i> the number of times a year interest is compounded and <i>t</i> the years. The red band is the interest on interest: ${m2(M.SI_COMP - M.SI_SIMPLE)} by year ${S.years}. Time does most of the work, which is why starting early matters.</p>`,
    cam: cam1('interest'), lit: 'compound', look: {}, scene: 'interest',
    fig: 'Simple against compound',
  },
  {
    kicker: '3.1', title: 'APR, APY and time', sub: 'how often interest compounds, and how long money takes to double',
    body: `
      <p class="lede">An account’s rate can be quoted two ways. The <b>APR</b> (annual percentage rate) is the yearly rate before compounding. The <b>APY</b> (annual percentage yield) is what the balance actually earns in a year, compounding included.</p>
      <div class="eq">APY = (1 + APR/<i>n</i>)<sup><i>n</i></sup> − 1</div>
      ${apyTable}
      <p>The more often interest compounds, the higher the APY for the same APR. Savings accounts and CDs advertise their APY, so offers can be compared directly; loans and credit cards are quoted by APR.</p>
      <p>The <b>rule of 72</b> estimates how long money takes to double: 72 divided by the yearly rate in percent. The figure grows ${money(S.P)} at three rates:</p>
      ${dblTable}
      <p>Doubling the rate roughly halves the time to double. Over a working life the difference is large: at ${pc(M.DBL[1], 0)} money doubles about four times in ${4 * M.DBL72[1]} years, sixteen times the start; at ${pc(M.DBL[0], 0)}, only twice.</p>`,
    cam: cam1('apy'), lit: 'r1', look: {}, scene: 'apy',
    fig: 'Doubling at 3, 6 and 9 percent',
  },
  {
    kicker: '3.1', title: 'Incentives to save', sub: 'automatic plans, retirement plans, health savings accounts',
    body: `
      <p class="lede">Programs can make saving easier, or cheaper.</p>
      <ul>
        <li><b>Automated savings plans</b> move a set amount of income to savings each pay period, before it can be spent.</li>
        <li><b>Retirement savings plans</b>, such as an employer’s 401(k) or an IRA, let individuals save on taxes when they save for retirement. Many employers add a <b>matching contribution</b>.</li>
        <li><b>Health savings accounts</b> (HSAs) let individuals save on taxes on money set aside for health-related expenses.</li>
      </ul>
      <p>In a hypothetical case, a worker puts ${money(I.contrib)} of each paycheck into a pre-tax retirement plan. Income tax at ${pc(I.tax, 0)} is not charged on that ${money(I.contrib)}, so take-home pay falls only ${money(M.INC_TAKE)}: ${money(I.contrib)} − ${pc(I.tax, 0)} × ${money(I.contrib)}.</p>
      <p>The employer matches ${pc(I.match, 0)} of the contribution, ${money(M.INC_MATCH)}. So ${money(M.INC_TOTAL)} goes into savings for ${money(M.INC_TAKE)} of take-home pay: almost ${(M.INC_TOTAL / M.INC_TAKE).toFixed(1)} dollars saved for each dollar given up.</p>
      <p>A match not taken is money left on the table, which is why a household with any room in its budget usually contributes at least enough to earn the full match.</p>`,
    cam: cam1('incent'), lit: 'match', look: {}, scene: 'incent',
    fig: 'A $200 contribution',
  },
  {
    kicker: '3.1', title: 'Barriers to saving', sub: 'income, expenses, and the mind',
    body: `
      <p class="lede">Some barriers to saving are about money: <b>inconsistent income</b> (seasonal work, gig work, commissions) or <b>recurring expenses that exceed income</b>, which leave nothing to save.</p>
      <p>Others are psychological:</p>
      <ul>
        <li><b>Instant gratification</b>: a reward now feels larger than a bigger one later.</li>
        <li><b>Impulse buying</b>: unplanned purchases that crowd out the plan.</li>
        <li><b>Lifestyle inflation</b>: spending rises as income rises, so a raise never becomes savings.</li>
      </ul>
      <p>The figure follows a hypothetical worker earning ${money(L.inc0)} a year, with raises of ${pc(L.g, 0)} a year. Spending starts at ${money(L.spend0)}. If spending keeps pace with income (red), the worker saves ${money(L.inc0 - L.spend0)} in the first year and ${money(M.LIFE_SAVED_A)} over ${L.years} years. If spending is held to ${pc(L.held, 0)} growth (blue), roughly the pace of prices, most of each raise is saved: ${money(M.LIFE_SAVED_B)} over the same ${L.years} years.</p>
      <p>Automating savings, setting goals and waiting before unplanned purchases all work against these forces.</p>`,
    cam: cam1('barrier'), lit: 'lifestyle', look: {}, scene: 'barrier',
    fig: 'Lifestyle inflation',
  },
  {
    kicker: '3.1', title: 'PESTEL factors and saving', sub: 'the economy, inflation, taxes and the law',
    body: `
      <p class="lede">Factors outside the household change both how much saving is worth and how hard it is.</p>
      <p><b>Economic.</b> The stability and performance of the economy affect incomes and the cost of living. In a weak economy people may lose income; in a strong one the cost of living may rise. Either can leave less after necessary expenses to save.</p>
      <p><b>Inflation</b>, a rise in the prices of goods and services, erodes the <b>purchasing power</b> of savings: the same dollars buy less later. The figure keeps ${money(F.P)} in an account paying ${pc(F.rate, 0)} while prices rise ${pc(F.infl, 0)} a year. After ${F.years} years the balance is ${money(M.INF_NOM)} (blue), but it buys what ${money(M.INF_REAL)} buys today (red). The expected loss can discourage saving, or push savers toward vehicles that pay more.</p>
      <p><b>Political.</b> Government tax policy can encourage saving: individuals may leave out of taxable income what they put in designated accounts for retirement, health care, childcare or other purposes.</p>
      <p><b>Legal.</b> Government agencies regulate financial institutions such as commercial banks and credit unions, to protect consumers and keep the institutions stable. The FDIC insures deposits at banks, the NCUA at credit unions, and the Consumer Financial Protection Bureau enforces consumer finance law.</p>`,
    cam: cam1('pestel'), lit: 'real', look: {}, scene: 'pestel',
    fig: 'Dollars, and what they buy',
  },
  {
    kicker: '3.1', title: 'A savings plan', sub: 'how much, for what, by when',
    body: `
      <p class="lede">How much a consumer saves depends on personal and financial <b>goals</b> and on current <b>income and expenses</b>. People with defined goals, and fewer barriers, are likely to save more.</p>
      <p>A plan turns a goal into a monthly amount. A hypothetical saver wants ${money(G.amt)} for a car’s down payment in ${G.months} months, in an account paying ${pc(G.apr, 0)} APR compounded monthly. With interest of ${pc(G.apr, 0)} ÷ 12 a month, the deposit each month is</p>
      <div class="eq">${money(G.amt)} × <i>i</i> ÷ ((1 + <i>i</i>)<sup>${G.months}</sup> − 1) = ${m2(M.GOAL_DEP)}</div>
      <p>The deposits total ${m2(M.GOAL_IN)} (blue); interest adds ${m2(M.GOAL_INT)} (red). Without interest it would take ${m2(G.amt / G.months)} a month. A short time frame leaves little for interest to do: most of a short-term goal is the saver’s own deposits.</p>
      <p>An <b>emergency fund</b> usually comes first. A common rule of thumb is ${M.EMERG.lo} to ${M.EMERG.hi} months of essential expenses: with ${money(M.EMERG.essentials)} a month of essentials, ${money(M.EMERG.lo * M.EMERG.essentials)} to ${money(M.EMERG.hi * M.EMERG.essentials)}, kept where it can be reached quickly and safely.</p>
      <p>A plan then checks the budget: can ${m2(M.GOAL_DEP)} a month come out of income after expenses? If not, the goal’s amount, its date or the spending has to change.</p>`,
    cam: cam1('plan'), lit: 'pdep', look: {}, scene: 'plan',
    fig: 'Deposits toward a goal',
  },
  {
    kicker: '3.1', title: 'Savings vehicles', sub: 'savings accounts, money market accounts and CDs',
    body: `
      <p class="lede">Consumers choose how and where to keep savings by how much they save, their goals, their time frame, PESTEL factors, and the benefits and costs of the <b>savings vehicles</b> banks and credit unions offer.</p>
      <ul>
        <li>A <b>savings account</b> is a deposit account that typically pays interest. It may charge a monthly fee.</li>
        <li>A <b>money market account</b> is similar, but may require a larger minimum deposit, charge higher monthly fees, pay a higher rate and give easier access to cash.</li>
        <li>A <b>certificate of deposit</b> (CD) typically pays the highest rate of the three and charges no monthly fee, but the money is locked for a set time, usually one month to five years, and a larger minimum deposit is typical.</li>
      </ul>
      <p>Hypothetical terms at one bank:</p>
      ${vehTable}
      <p>The tradeoff: higher interest comes with higher minimums or less access. With ${money(M.VEH_BIG)}, the CD earns most. With ${money(M.VEH_SMALL)}, below the money market’s minimum, its fees exceed its interest, and the savings account wins unless the money can be locked away.</p>
      <p>Consumers also weigh risk, location, convenience and reputation. All three are <b>federally insured</b>: if the bank fails, the depositor does not lose the deposit, up to ${money(M.FDIC.limit)} per depositor, per bank, per ownership category. Someone with ${money(M.FDIC.bal)} in one name at one bank has ${money(M.FDIC_OVER)} uninsured.</p>`,
    cam: cam1('vehicles'), lit: 'v-mma', look: {}, scene: 'vehicles',
    fig: 'A year’s interest, less fees',
  },
  {
    kicker: '3.1', title: 'Checking, payment apps and crypto', sub: 'where the rest of the money sits',
    body: `
      <p class="lede">Money that is not saved may be held as <b>cash</b> or in a <b>checking account</b>, a deposit account that is also federally insured.</p>
      <p>Checking accounts are built for frequent transactions: deposits, withdrawals, debit card purchases and payments. They typically pay little or no interest and may charge fees, such as monthly maintenance fees and <b>overdraft fees</b> for spending more than the balance. Consumers choose one by its fees, its access (ATMs, online banking) and its convenience for day-to-day spending.</p>
      <p>Some people keep savings in:</p>
      <ul>
        <li><b>mobile payment accounts</b>, which make the money easy to spend;</li>
        <li><b>cryptocurrency accounts</b>, which users hope will gain value as an asset, though its price can also fall sharply.</li>
      </ul>
      <p>Unless offered by an insured financial institution, these are <b>not federally insured</b> and typically pay no interest.</p>
      <p>The figure maps where money can sit by how easily it can be reached and how much interest it pays: blue insured, red not. No vehicle is best on both: the more access, the less interest. A household usually spreads its money: checking for spending, a savings account for the emergency fund, CDs or a money market account for money it will not need soon.</p>`,
    cam: cam1('access'), lit: 'uninsured', look: {}, scene: 'access',
    fig: 'Access against interest',
  },
  {
    kicker: '3.2', title: 'Why people borrow, and who lends', sub: 'banks, credit unions and other lenders',
    body: `
      <p class="lede">Consumers usually borrow to buy goods or services that cost more than their current income and savings: a car, a house, college tuition. They may also borrow to deal with an emergency, to keep their savings intact while they buy, or for convenience.</p>
      <p><b>Commercial banks</b> and <b>credit unions</b> lend to consumers, businesses, nonprofits and governments out of the deposits they receive from savers. In the figure, deposits flow in from savers (blue) and out as loans to borrowers (red). Borrowers repay with interest; the bank pays savers a lower rate and keeps the difference.</p>
      <p>On ${money(M.BANK.amt)} of deposits lent out, a hypothetical bank paying ${pc(M.BANK.dep, 0)} and charging ${pc(M.BANK.loan, 0)} pays savers ${money(M.BANK_PAYS)} a year and collects ${money(M.BANK_EARNS)}: a spread of ${money(M.BANK_SPREAD)} to cover its costs, its losses on loans not repaid, and its profit.</p>
      <p>Other lenders:</p>
      <ul>
        <li><b>credit card companies</b>;</li>
        <li><b>retail stores</b>, with store cards and financing at checkout;</li>
        <li><b>mortgage lenders</b>, for homes;</li>
        <li><b>alternative financial services</b>: payday loans, check-cashing services and instant tax refunds, which advance money at a high cost.</li>
      </ul>`,
    cam: { target: [ST.lend, 0.4, -1], az: -6, el: 30, dist: 42 }, lit: 'bank', look: {}, scene: 'lend',
    fig: 'Deposits become loans',
  },
  {
    kicker: '3.2', title: 'Secured and unsecured debt', sub: 'liability, interest and collateral',
    body: `
      <p class="lede">Borrowing creates a personal <b>liability</b>, or debt. The loan must be repaid with interest.</p>
      <p>The interest rate and the repayment terms vary with:</p>
      <ul>
        <li>the <b>lender</b>;</li>
        <li>the <b>type of loan</b>;</li>
        <li>the <b>amount borrowed</b>;</li>
        <li>the borrower’s <b>credit history</b>.</li>
      </ul>
      <p>Loans for things that can serve as <b>collateral</b>, such as cars and houses, are <b>secured loans</b>: if the borrower does not repay, the lender can take the car or the house. The lender risks less, so secured loans typically charge lower rates than general consumer loans, which are <b>unsecured</b>.</p>
      <p>Hypothetical APRs for one borrower with good credit:</p>
      ${kindTable}
      <p>The same ${money(M.KIND_PRINC)} costs ${money(M.kindInt(M.KINDS[0][1]))} a year as a mortgage and ${money(M.kindInt(M.KINDS[3][1]))} as a credit card balance. That gap is why paying for a big purchase with a card and carrying the balance is one of the most expensive ways to borrow.</p>`,
    cam: cam1('secured'), lit: 'secured', look: {}, scene: 'secured',
    fig: 'APR by kind of loan',
  },
  {
    kicker: '3.2', title: 'Consumer protection', sub: 'clear terms, fair collection, equal access',
    body: `
      <p class="lede">Consumer protection laws require lenders to state the terms of credit clearly and explicitly, govern how debts are collected, and prohibit discriminatory lending.</p>
      <ul>
        <li>The <b>Truth in Lending Act</b> (1968) requires lenders to disclose the cost of credit before the borrower signs, in a standard box. For a hypothetical car loan of ${money(LN.P)} at ${pc(LN.apr, 0)} for ${LN.n} months, the figure shows it: the <b>APR</b> ${pc(LN.apr, 2)}, the <b>finance charge</b> ${m2(M.LOAN_INT)}, the <b>amount financed</b> ${m2(LN.P)} and the <b>total of payments</b> ${m2(M.LOAN_TOTAL)}.</li>
        <li>The <b>Fair Debt Collection Practices Act</b> (1977) limits what debt collectors may do: no harassment, threats or false statements, and no calls at unreasonable hours.</li>
        <li>The <b>Equal Credit Opportunity Act</b> (1974, broadened in 1976) forbids lenders to discriminate on the basis of race, color, religion, national origin, sex, marital status or age, or because income comes from public assistance.</li>
      </ul>
      <p>The disclosure makes offers comparable: two loans for the same amount can be set side by side by their APRs and finance charges, whatever their fees and terms.</p>`,
    cam: { target: [ST.protect, -0.4, 0], az: -4, el: 14, dist: 37 }, lit: 'apr', look: {}, scene: 'protect',
    fig: 'The Truth in Lending box',
  },
  {
    kicker: '3.2', title: 'Creditworthiness', sub: 'how a lender judges the risk of default',
    body: `
      <p class="lede">A lender risks that the borrower will <b>default</b>: not repay the loan. So lenders prefer to lend to people who pose less risk: low existing debt, high income and savings, and a history of repaying loans on time.</p>
      <p>To judge a borrower’s <b>creditworthiness</b>, lenders collect information about income, savings and existing debt, and read the borrower’s <b>credit report</b>, the record of past use of credit.</p>
      <p>One measure is the <b>debt-to-income ratio</b>: monthly debt payments over gross monthly income. A borrower paying ${money(M.DTI.debt)} a month on debts with ${money(M.DTI.gross)} a month of income has a ratio of ${pc(M.DTI_R, 0)}. The lower it is, the more room the borrower has to take on a new payment.</p>
      <p>Lenders willing to lend to higher-risk borrowers charge higher rates. The figure shows hypothetical auto-loan rates over FICO’s score ranges:</p>
      ${tierTable}
      <p>Alternative financial services lend to the riskiest borrowers, at the highest cost. A payday loan with a fee of ${money(M.PAYDAY.fee)} for each ${money(M.PAYDAY.per)} borrowed for ${M.PAYDAY.days} days costs an APR of ${M.PAYDAY.fee} ÷ ${M.PAYDAY.per} × 365 ÷ ${M.PAYDAY.days} = ${pc(M.PAYDAY_APR, 0)}.</p>`,
    cam: cam1('credit'), lit: 'you', look: {}, scene: 'credit',
    fig: 'A better score, a lower rate',
  },
  {
    kicker: '3.2', title: 'Credit reports and scores', sub: 'what the bureaus record, and who sees it',
    body: `
      <p class="lede"><b>Credit bureaus</b> (credit reporting agencies) create credit reports. The three national bureaus are Equifax, Experian and TransUnion.</p>
      <p>They collect information each time a consumer deals with a financial institution: opening an account, taking out a bank loan, applying for a credit card, making a payment (or missing one). A report lists the consumer’s accounts, balances, credit limits, payment history and recent applications for credit.</p>
      <p>A report includes, or is the basis for, a <b>credit score</b> summing up the consumer’s past use of credit. The most widely used, the FICO score, runs from 300 to 850. FICO’s general weights for its five factors:</p>
      <ul>${M.FICO.map(([n, w]) => `<li><b>${n}</b>: ${pc(w, 0)}</li>`).join('')}</ul>
      <p>“Amounts owed” includes <b>credit utilization</b>: balances over credit limits. A ${money(M.UTIL.bal)} balance on a ${money(M.UTIL.limit)} limit is ${pc(M.UTIL_R, 0)} utilization; paying it down lowers the ratio and tends to raise the score.</p>
      <p>Reports can be shared with potential <b>lenders</b>, <b>employers</b>, <b>landlords</b>, <b>insurance companies</b> and <b>government agencies</b>. Consumers can get their own reports free from each bureau, as often as weekly, at AnnualCreditReport.com and dispute errors in them.</p>`,
    cam: { target: [ST.score, 0.2, 0], az: -3, el: 4, dist: 31 }, lit: 'f0', look: {}, scene: 'score',
    fig: 'What makes a FICO score',
  },
  {
    kicker: '3.2', title: 'Loan payments', sub: 'amortization, and the weight of debt',
    body: `
      <p class="lede">An <b>amortized</b> loan is repaid in equal monthly payments. Each payment first covers the month’s interest on the balance still owed; the rest pays down the principal.</p>
      <div class="eq">payment = <i>P</i> × <i>i</i> ÷ (1 − (1 + <i>i</i>)<sup>−<i>n</i></sup>)</div>
      <p>with <i>P</i> the amount borrowed, <i>i</i> the APR ÷ 12 and <i>n</i> the number of months. For ${money(LN.P)} at ${pc(LN.apr, 0)} over ${LN.n} months the payment is ${m2(M.LOAN_PAY)}. The first month’s interest is ${money(LN.P)} × ${pc(LN.apr, 0)} ÷ 12 = ${m2(M.LOAN_FIRST.int)}, so only ${m2(M.LOAN_FIRST.prin)} reduces the balance; by the last payment, interest is ${m2(M.LOAN_LAST.int)}. In all the borrower pays ${m2(M.LOAN_TOTAL)}, ${m2(M.LOAN_INT)} of it interest.</p>
      <p><b>Larger debts and higher rates require higher monthly payments</b>: twice the loan, ${m2(M.LOAN_X2)} a month; the same loan at ${pc(M.LOAN_HI.apr, 0)}, ${m2(M.LOAN_HI.pay)}. A longer term lowers the payment but raises the total interest:</p>
      ${termTable}
      <p>High levels of debt harm a household’s finances: payments take income that could be saved or spent on other expenses. Borrowers may struggle to repay when they lose income, or when the payments are more than they can afford.</p>`,
    cam: { target: [ST.loan + 0.1, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'lint', look: {}, scene: 'loan',
    fig: 'Each payment, and the balance',
  },
  {
    kicker: '3.2', title: 'Credit cards', sub: 'minimum payments, and paying high-rate debt first',
    body: `
      <p class="lede">A credit card is a revolving loan: the holder can borrow up to a limit, repay, and borrow again. A balance carried past the due date is charged interest, typically at a high, unsecured rate.</p>
      <p>The card asks only for a <b>minimum payment</b>. For a hypothetical ${money(C.B)} balance at ${pc(C.apr, 0)} APR (${pc(M.CARD_I, 0)} a month), with a minimum of ${pc(C.minPct, 0)} of the balance or ${money(C.floor)}, whichever is more, and no new purchases:</p>
      ${cardTable}
      <p>The first month’s interest is ${money(M.CARD_INT1)}, so most of a ${m2(M.CARD_M1)} minimum goes to interest, and as the balance falls so does the minimum. Paying ${money(C.fixed)} a month clears it in ${M.CARD_FIX.months} months and saves ${m2(M.CARD_MIN.interest - M.CARD_FIX.interest)} in interest.</p>
      <p>Borrowers manage the impact of debt by keeping a high credit score, seeking better terms, and <b>repaying high-interest debt</b>, such as credit card balances, <b>as quickly as possible</b>. With several debts, putting extra money on the highest rate first (the <b>avalanche</b> method) costs the least interest.</p>`,
    cam: cam1('card'), lit: 'minpay', look: {}, scene: 'card',
    fig: 'The minimum against $150 a month',
  },
  {
    kicker: '3.2', title: 'Better terms, and a way out', sub: 'credit scores, down payments, debt relief',
    body: `
      <p class="lede">A consumer can improve a credit score by <b>paying bills on time</b>, <b>paying off existing debt</b> and <b>using credit cards sparingly</b>.</p>
      <p>Better terms (lower rates and fees) come from a better score, from <b>comparing offers</b> from several lenders, and from a <b>down payment</b> on a major purchase like a car or a home: income or savings paid toward the price, so less is borrowed and the lender risks less. A hypothetical ${money(M.CAR.price)} car over ${M.CAR.n} months:</p>
      ${carTable}
      <p>A better score saves ${money(M.CAR_CASES[0].int - M.CAR_CASES[1].int)} in interest; a ${pc(M.CAR.down, 0)} down payment on top saves ${money(M.CAR_CASES[1].int - M.CAR_CASES[2].int)} more, and lowers the payment by ${m2(M.CAR_CASES[1].pay - M.CAR_CASES[2].pay)} a month.</p>
      <p>Unmanageable debt has consequences: late fees, collections, a falling score, and seized property, such as a repossessed car. Borrowers can seek <b>debt management assistance</b>, for example from a nonprofit credit counselor who arranges one monthly payment, sometimes at lower rates.</p>
      <p>As a last resort, <b>bankruptcy</b> is a legal process that eliminates some debts and sets up a repayment plan for others: Chapter 7 sells some assets and discharges most remaining debts; Chapter 13 sets a three- to five-year repayment plan. Some debts, such as most student loans and child support, usually survive it, and a bankruptcy can stay on a credit report for up to ten years.</p>`,
    cam: cam1('terms'), lit: 'tint', look: {}, scene: 'terms',
    fig: 'The cost of a car',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const c = s => M.clk(s);
const yrOf = (s, n, a = 0.04, b = 0.8) => n * M.grow(c(s), a, b);
export const PLATES = {
  deposits: { text: `${money(M.OPEN.d)} deposited every month: ${money(M.OPEN.d * 12)} a year. Each bar is the balance at the end of a ${M.OPEN.step}-year stretch, blue the deposits in it.`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['year', y.toFixed(1)], ['deposited so far', money(M.openIn(y))]]; } },
  interest: { text: 'Interest: paid on the deposits and on the interest already earned. After about 25 years it outgrows the deposits.', facts: s => { const y = yrOf(s, M.OPEN.years); return [['interest so far', money(M.openBal(y) - M.openIn(y))], [`after ${M.OPEN.years} years`, money(M.OPEN_INT)]]; } },
  balance: { text: `The balance: deposits plus interest, at ${pc(M.OPEN.apr, 0)} APR compounded monthly.`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['balance', money(M.openBal(y))], [`after ${M.OPEN.years} years`, money(M.OPEN_END)]]; } },
  pay: { text: 'Net pay: what is left of earnings after taxes and other deductions.', facts: () => [['a month', money(P.net)]] },
  spend: { text: 'Spending on needs and wants. Everything not spent can be saved.', facts: () => [['a month', money(P.spend)], ['share', pc(P.spend / P.net, 0)]] },
  saving: { text: 'The part of each month’s pay set aside, split between three goals.', facts: () => [['a month', money(M.SAVE)], ['share of net pay', pc(M.SAVE_RATE, 0)], ...P.goals.map(([n, a]) => [n, money(a)])] },
  ...Object.fromEntries(P.goals.map(([n, a], i) => [`g${i}`, { text: `Savings toward the ${n}, growing month by month. The glass is a year of saving.`, facts: s => { const m = Math.min(P.months, Math.floor(P.months * M.grow(c(s), 0.03, 0.85) + 1e-6)); return [['a month', money(a)], ['saved so far', money(a * m)], [`after ${P.months} months`, money(a * P.months)]]; } }])),
  simple: { text: `Simple interest: ${pc(S.r, 0)} of the original ${money(S.P)} each year, never of the interest.`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.simple(S.P, S.r, y))]]; } },
  compound: { text: `Compound interest: ${pc(S.r, 0)} of the whole balance each year, interest included.`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.fv(S.P, S.r, 1, y))]]; } },
  ioi: { text: 'Interest earned on earlier interest: the gap between compound and simple.', facts: s => { const y = yrOf(s, S.years); return [['gap now', m2(M.fv(S.P, S.r, 1, y) - M.simple(S.P, S.r, y))], [`by year ${S.years}`, m2(M.SI_COMP - M.SI_SIMPLE)]]; } },
  ...Object.fromEntries(M.DBL.map((r, i) => [`r${i}`, { text: `${money(S.P)} growing at ${pc(r, 0)} a year, compounded yearly.`, facts: () => [['rule of 72', `${M.DBL72[i]} years`], ['exact doubling time', `${M.dblExact(r).toFixed(2)} years`], ['after 24 years', m2(S.P * (1 + r) ** 24)]] }])),
  take: { text: 'The worker’s own money: the contribution less the income tax it saves. This is what take-home pay falls by.', facts: () => [['contribution', money(I.contrib)], ['take-home pay falls', money(M.INC_TAKE)]] },
  taxsave: { text: `Income tax not paid: the contribution is left out of taxable income, at a ${pc(I.tax, 0)} rate.`, facts: () => [['tax saved', money(M.INC_TAXSAVE)]] },
  match: { text: `The employer’s matching contribution: ${pc(I.match, 0)} of what the worker puts in.`, facts: () => [['match', money(M.INC_MATCH)], ['total saved', money(M.INC_TOTAL)], ['saved per $1 given up', `$${(M.INC_TOTAL / M.INC_TAKE).toFixed(2)}`]] },
  income: { text: `Income: ${money(L.inc0)} a year, rising ${pc(L.g, 0)} a year.`, facts: s => { const y = yrOf(s, L.years); return [['year', y.toFixed(1)], ['income', money(M.lifeInc(y))]]; } },
  lifestyle: { text: 'Spending that rises with every raise: lifestyle inflation. The red band is what is saved.', facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeA(y))], ['saving this year', money(M.lifeInc(y) - M.lifeA(y))], [`saved over ${L.years} years`, money(M.LIFE_SAVED_A)]]; } },
  held: { text: `Spending held to ${pc(L.held, 0)} growth. The blue band is what the raises add to savings.`, facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeB(y))], ['saving this year', money(M.lifeInc(y) - M.lifeB(y))], [`saved over ${L.years} years`, money(M.LIFE_SAVED_B)]]; } },
  nominal: { text: `The balance in dollars: ${money(F.P)} earning ${pc(F.rate, 0)} a year.`, facts: s => { const y = yrOf(s, F.years); return [['year', y.toFixed(1)], ['balance', money(M.infNom(y))]]; } },
  real: { text: `What the balance buys, in today’s dollars, with prices rising ${pc(F.infl, 0)} a year.`, facts: s => { const y = yrOf(s, F.years); return [['purchasing power', money(M.infReal(y))], [`after ${F.years} years`, money(M.INF_REAL)]]; } },
  lost: { text: 'Purchasing power lost: prices rising faster than the interest earned.', facts: s => { const y = yrOf(s, F.years); return [['lost so far', money(M.infNom(y) - M.infReal(y))]]; } },
  pdep: { text: 'The saver’s own deposits, one a month.', facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [['deposit', m2(M.GOAL_DEP)], ['deposited so far', m2(M.GOAL_DEP * m)]]; } },
  pint: { text: `Interest at ${pc(G.apr, 0)} APR, compounded monthly, on the balance.`, facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [['interest so far', m2(M.goalBal(m) - M.GOAL_DEP * m)], [`after ${G.months} months`, m2(M.GOAL_INT)]]; } },
  goal: { text: 'The goal: a down payment on a car.', facts: () => [['amount', money(G.amt)], ['time', `${G.months} months`], ['deposit needed', `${m2(M.GOAL_DEP)} a month`]] },
  ...Object.fromEntries(M.VEH.map(v => [`v-${v.key}`, { text: `A ${v.name}: a year’s interest less fees, on ${money(M.VEH_BIG)} and on ${money(M.VEH_SMALL)}.`, facts: () => [['APY', pc(v.apy, 2)], ['minimum to open', money(v.min)], ['monthly fee', v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none'], [`on ${money(M.VEH_BIG)}`, m2(M.vehNet(v, M.VEH_BIG))], [`on ${money(M.VEH_SMALL)}`, `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${m2(Math.abs(M.vehNet(v, M.VEH_SMALL)))}`]] }])),
  insured: { text: `Federally insured deposits: a checking account, savings account, money market account or CD at an insured bank or credit union, up to ${money(M.FDIC.limit)} per depositor, per institution, per ownership category.`, facts: () => M.SPOTS.filter(p => p.ins).map(p => [p.name, 'insured']) },
  uninsured: { text: 'Not federally insured, and usually paying no interest: cash, balances in mobile payment accounts and cryptocurrency, unless held at an insured institution.', facts: () => M.SPOTS.filter(p => !p.ins).map(p => [p.name, 'not insured']) },
  savers: { text: 'Savers deposit money and are paid interest on it.', facts: () => [['rate paid', pc(M.BANK.dep, 0)], [`a year on ${money(M.BANK.amt)}`, money(M.BANK_PAYS)]] },
  borrowers: { text: 'Borrowers receive loans and repay them with interest.', facts: () => [['rate charged', pc(M.BANK.loan, 0)], [`a year on ${money(M.BANK.amt)}`, money(M.BANK_EARNS)]] },
  bank: { text: 'A bank or credit union lends out the deposits it receives. The spread between the rates covers its costs, losses and profit.', facts: () => [['spread', money(M.BANK_SPREAD)], ['on deposits of', money(M.BANK.amt)]] },
  others: { text: 'Other lenders: credit card companies, retail stores, mortgage lenders, and alternative financial services (payday loans, check cashing, instant tax refunds), shown grey.', facts: () => M.LENDERS.map(n => [n, '']) },
  secured: { text: 'Secured loans, backed by collateral: the lender can take the house or the car if the loan is not repaid.', facts: () => M.KINDS.filter(k => k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  unsecured: { text: 'Unsecured loans, backed only by the borrower’s promise, so they charge more.', facts: () => M.KINDS.filter(k => !k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  apr: { text: 'Annual percentage rate: the cost of the credit as a yearly rate, fees included. The figure to compare offers by.', facts: () => [['APR', pc(LN.apr, 2)]] },
  fincharge: { text: 'Finance charge: the dollar amount the credit will cost, all interest and fees.', facts: () => [['finance charge', m2(M.LOAN_INT)]] },
  financed: { text: 'Amount financed: the credit actually provided.', facts: () => [['amount financed', m2(LN.P)]] },
  totalpay: { text: 'Total of payments: what the borrower will have paid after every scheduled payment.', facts: () => [['payments', `${LN.n} × ${m2(M.LOAN_PAY)}`], ['total', m2(M.LOAN_TOTAL)]] },
  laws: { text: 'Federal consumer credit laws: the Truth in Lending Act (1968), the Equal Credit Opportunity Act (1974) and the Fair Debt Collection Practices Act (1977).', facts: () => [['disclose terms', 'Truth in Lending Act'], ['collect fairly', 'Fair Debt Collection Practices Act'], ['no discrimination', 'Equal Credit Opportunity Act']] },
  tiers: { text: 'Hypothetical auto-loan APRs over FICO’s five score ranges: the riskier the borrower, the higher the rate.', facts: () => M.TIERS.map(t => [`${t[2]} (${t[0]}–${t[1] - 1})`, pc(t[3], 0)]) },
  you: { text: 'A borrower moving up the score ranges.', facts: s => { const sc = 300 + 549 * M.grow(c(s), 0.04, 0.8), t = M.TIERS.find(x => sc < x[1]) || M.TIERS.at(-1); return [['score', `${Math.round(sc)}`], ['range', t[2]], ['APR offered', pc(t[3], 0)]]; } },
  ...Object.fromEntries(M.FICO.map(([n, w], i) => [`f${i}`, { text: `${cap(n)}: ${['whether past bills were paid on time; late payments, collections and bankruptcies count against it', 'how much is owed, and how much of the available credit is used', 'how long the accounts have been open', 'how many accounts were opened or applied for recently', 'the variety of credit: cards, installment loans, a mortgage'][i]}.`, facts: () => [['weight', pc(w, 0)]] }])),
  lprin: { text: 'The part of each payment that reduces the balance. Small at first, it grows as the interest shrinks.', facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['principal', m2(r.prin)]]; } },
  lint: { text: `Interest: the APR ÷ 12 on the balance still owed, ${pc(M.LOAN_I, 3)} a month.`, facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['interest', m2(r.int)], ['in all', m2(M.LOAN_INT)]]; } },
  lbal: { text: 'The balance owed, falling slowly at first and faster as more of each payment goes to principal.', facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['after month', `${r.k}`], ['balance', m2(r.bal)]]; } },
  minpay: { text: `Paying only the minimum: ${pc(C.minPct, 0)} of the balance, at least ${money(C.floor)}. As the balance falls, so does the payment.`, facts: () => [['months', `${M.CARD_MIN.months}`], ['total interest', m2(M.CARD_MIN.interest)]] },
  fixpay: { text: `Paying ${money(C.fixed)} every month.`, facts: () => [['months', `${M.CARD_FIX.months}`], ['total interest', m2(M.CARD_FIX.interest)]] },
  down: { text: 'A down payment from savings: less to borrow, and less interest.', facts: () => M.CAR_CASES.map(k => [k.name, money(k.down)]) },
  borrowed: { text: 'The amount borrowed: the price less the down payment.', facts: () => M.CAR_CASES.map(k => [k.name, money(k.P)]) },
  tint: { text: `The interest paid over ${M.CAR.n} months.`, facts: () => M.CAR_CASES.map(k => [k.name, `${m2(k.int)} at ${pc(k.r, 0)}`]) },
};
