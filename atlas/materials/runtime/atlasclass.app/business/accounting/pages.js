// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js, where the hypothetical company's books are built and checked.
import * as M from './model.js';
import { ST } from './world.js';

const $ = v => (v < -0.5 ? '−' : '') + '$' + Math.round(Math.abs(v)).toLocaleString('en-US');
const $2 = v => '$' + v.toFixed(2);
const pc = (v, n = 1) => `${(v * 100).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (key, { dx = 0, dy = 0.4, az = -4, el = 4, dist = 31 } = {}) => ({ target: [ST[key] + dx, dy, 0], az, el, dist });
const { Y1, Y2, Y3, BS1, BS2, CF2, HH } = M;
const N = M.NAME;
const L = (a, k) => a.find(r => r[0] === k)?.[1];

const startTable = tbl(['startup cost', 'kind', 'amount'], M.STARTUP.map(s => [s.what, s.kind === 'one' ? 'one-time' : 'initial expense', $(s.v)]).concat([['<b>total</b>', '', `<b>${$(M.STARTUP_TOTAL)}</b>`]]));
const costTable = tbl(['', 'fixed', 'variable'], [
  ['<b>direct</b> (cost of goods sold)', `workshop rent ${$(M.RENT)} a month`, `${M.VAR.map(([n, v]) => `${n} ${$(v)}`).join(', ')}: ${$(M.VC)} a mug`],
  ['<b>indirect</b> (operating expenses)', `${M.OPEX_M.map(([n, v]) => `${n} ${$(v)}`).join(', ')}: ${$(M.OPEX)} a month`, 'few: shipping and card fees, at most'],
]);
const isRow = (n, k, b) => [b ? `<b>${n}</b>` : n, ...[Y1, Y2].map(y => (b ? `<b>${$(y[k])}</b>` : $(y[k])))];
const isTable = tbl(['', 'Year 1', 'Year 2'], [
  isRow('Revenue', 'rev', 1), isRow('Cost of goods sold', 'cogs'), isRow('Gross profit', 'gp', 1),
  ...Y2.opex.map(([n], i) => [`&nbsp;&nbsp;${n}`, $(Y1.opex[i][1]), $(Y2.opex[i][1])]), ['&nbsp;&nbsp;startup fees (nonrecurring)', $(Y1.fees), $(Y2.fees)],
  isRow('Operating expenses', 'opexT'), isRow('Operating profit', 'op', 1), isRow('Interest expense', 'interest'), isRow('Pretax income', 'pretax', 1),
  isRow(`Taxes (${pc(M.TAX, 0)})`, 'tax'), isRow('Net profit', 'net', 1)]);
const mTable = tbl(['', 'Year 1', 'Year 2', 'change'], [['gross profit margin', 'gpm'], ['operating profit margin', 'opm'], ['net profit margin', 'npm']].map(([n, k]) => [n, pc(Y1[k]), pc(Y2[k]), `${((Y2[k] - Y1[k]) * 100).toFixed(1)} points`]));
const projTable = tbl(['', 'Year 2 actual', 'Year 3 projected', 'basis'], [
  ['mugs sold', Y2.mugs.toLocaleString('en-US'), Y3.mugs.toLocaleString('en-US'), 'market research: two new wholesale shops'],
  ['price', $(M.PRICE), $(M.PRICE3), 'pricing strategy'], ['revenue', $(Y2.rev), $(Y3.rev), ''],
  ['cost of goods sold', $(Y2.cogs), $(Y3.cogs), `supplier quotes: ${$(Y3.vc)} a mug; rent unchanged`],
  ['operating expenses', $(Y2.opexT), $(Y3.opexT), 'planned salaries, marketing, R&D'],
  ['interest', $(Y2.interest), $(Y3.interest), 'a smaller loan balance'], ['net profit', $(Y2.net), $(Y3.net), `taxes at ${pc(M.TAX, 0)}`]]);
const budgetTable = tbl(['monthly budget', 'amount'], [['<b>expected net pay</b>', `<b>${$(M.NETPAY)}</b>`], ...M.BUDGET.map(([n, v]) => [n, $(v)])]);
const bsRows = (h, k) => [`<b>${h}</b>`, `<b>${$(BS1[k])}</b>`, `<b>${$(BS2[k])}</b>`];
const line = (a, b) => a.map(([n, v], i) => [`&nbsp;&nbsp;${n}`, $(v), $(b[i][1])]);
const bsTable = tbl(['', 'end of Year 1', 'end of Year 2'], [
  bsRows('Current assets', 'CA'), ...line(BS1.ca, BS2.ca), bsRows('Long-term assets', 'LA'), ...line(BS1.la, BS2.la), bsRows('Intangible assets', 'IA'), ...line(BS1.ia, BS2.ia),
  bsRows('Total assets', 'A'),
  bsRows('Current liabilities', 'CL'), ...line(BS1.cl, BS2.cl), bsRows('Long-term liabilities', 'LL'), ...line(BS1.ll, BS2.ll), bsRows('Total liabilities', 'L'),
  bsRows('Owners’ equity', 'EQ'), ...line(BS1.eq, BS2.eq), ['<b>Liabilities + owners’ equity</b>', `<b>${$(BS1.L + BS1.EQ)}</b>`, `<b>${$(BS2.L + BS2.EQ)}</b>`]]);
const nwTable = tbl(['assets', '', 'liabilities', ''], Array.from({ length: Math.max(M.HH_A.length, M.HH_L.length) }, (_, i) => [M.HH_A[i]?.[0] ?? '', M.HH_A[i] ? $(M.HH_A[i][1]) : '', M.HH_L[i]?.[0] ?? '', M.HH_L[i] ? $(M.HH_L[i][1]) : ''])
  .concat([['<b>total</b>', `<b>${$(HH.A)}</b>`, '<b>total</b>', `<b>${$(HH.L)}</b>`]]));
const cfTable = tbl(['Year 2', 'cash in (+) or out (−)'], [['<b>cash at the start of the year</b>', `<b>${$(M.CASH1)}</b>`], ...M.CFS.map(([n, v]) => [n, (v > 0 ? '+' : '') + $(v)]),
  ['<b>net cash flow</b>', `<b>${$(CF2.net)}</b>`], ['<b>cash at the end of the year</b>', `<b>${$(M.CASH2)}</b>`]]);
const bridgeTable = tbl(['from net profit to the change in cash', 'Year 2'], M.BRIDGE.map(([n, v], i) => [n, (v > 0 && i ? '+' : '') + $(v)]).concat([['<b>change in cash</b>', `<b>${$(CF2.net)}</b>`]]));
const S = M.SHARE, Bd = M.BOND;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Business finance and accounting', sub: 'costs, capital and the three statements',
    body: `
      <p class="lede">Every business runs on numbers it writes down. Three financial statements say whether it is making money, what it is worth, and whether it can pay its bills.</p>
      <p>This chapter follows one hypothetical business from its first dollar: <b>${N}</b>, a two-person studio that makes handmade mugs and sells them for ${$(M.PRICE)} each. We add up what it cost to open, how the founder paid for it, and what its first two years earned, owned, owed and spent.</p>
      <p>The figure shows its three statements for Year 2, one stepping forward at a time:</p>
      <ul>
        <li>the <b>income statement</b>, revenue less costs over a period: ${N} earned a net profit of ${$(Y2.net)};</li>
        <li>the <b>balance sheet</b>, a snapshot of what it owns against what it owes: assets of ${$(BS2.A)}, equal to liabilities of ${$(BS2.L)} plus owners’ equity of ${$(BS2.EQ)};</li>
        <li>the <b>cash flow statement</b>, money in and out over the period: its cash fell by ${$(-CF2.net)} in the year it earned that profit.</li>
      </ul>
      <p>That last line is the chapter’s warning: profit and cash are not the same thing. Along the way come the costs of starting and running a business, break-even, where financial capital comes from and what lenders and investors earn, profit margins, budgets and net worth for households, and why honest books matter.</p>
      <p>This is Unit 3, Part 2, of AP Business with Personal Finance. Unit 3 as a whole is 25–35% of the multiple-choice section, and the exam’s Business Decision free-response question asks you to apply financial criteria from these statements.</p>`,
    cam: cam('cover', { dy: 0.2, dist: 64, el: 6 }), lit: 'is', look: {}, scene: 'cover',
    fig: 'Three statements, one business',
  },
  {
    kicker: '3.3', title: 'Why businesses track money', sub: 'transactions and the accounting equation',
    body: `
      <p class="lede">Businesses buy resources, receive payments from customers, distribute profits to owners, save and borrow. Every one of these <b>financial transactions</b> changes what the business owns, what it owes, or what it is worth to its owners.</p>
      <ul>
        <li><b>Assets</b>: everything of value the business owns, from cash to a kiln.</li>
        <li><b>Liabilities</b>: what it owes to others, such as a loan or an unpaid bill.</li>
        <li><b>Owners’ equity</b>: the value of the business to its owners, what would be left if every asset were sold and every debt paid.</li>
      </ul>
      <p>The three are tied together: <b>assets = liabilities + owners’ equity</b>. The figure records ${N}’s first transactions. Shares sold to the founder and an investor raise cash and equity together; a loan raises cash and liabilities; buying equipment for cash swaps one asset for another; clay bought on credit adds inventory and a debt to the supplier; a profitable month adds cash and equity. After each one the two sides stand level, ending at ${$(M.LEDGER.at(-1)[0])} = ${$(M.LEDGER.at(-1)[1])} + ${$(M.LEDGER.at(-1)[2])}.</p>
      <p>Businesses record <b>all</b> their transactions and summarize them in reports and financial statements. These are used to monitor the business’s financial health, guide decisions, give accurate information to shareholders, investors and lenders, and comply with laws and reporting rules. <b>Generally accepted accounting principles (GAAP)</b> require corporations that sell shares to the public to disclose all positive and negative financial information consistently, for each reporting period: typically every quarter (three months) or every year.</p>
      <p>Consumers make transactions too (receiving income, buying, saving, borrowing) that change their own assets, liabilities and <b>net worth</b>. No one requires them to record these, but an organized system, such as a <b>budget</b>, helps them monitor their finances and make decisions that fit their goals.</p>`,
    cam: cam('ledger', { dx: -0.6, dy: 0.8, dist: 44 }), lit: 'equals', look: {}, scene: 'ledger',
    fig: 'Assets = liabilities + owners’ equity',
  },
  {
    kicker: '3.3', title: 'Accounting and finance departments', sub: 'who prepares the numbers, and who uses them',
    body: `
      <p class="lede">The <b>accounting department</b> identifies and records every financial transaction during a period and prepares the financial statements. Its work serves two audiences.</p>
      <ul>
        <li><b>Managerial accountants</b> give financial information and analysis to managers and other <b>internal</b> stakeholders, for planning and decisions: what each product costs to make, which line is profitable, how this month compares with the budget.</li>
        <li><b>Financial accountants</b> give financial information and analysis mainly to <b>external</b> stakeholders: shareholders, investors and lenders, who see the published statements.</li>
      </ul>
      <p>The <b>finance department</b> analyzes the data the accountants compile and recommends strategies to keep or improve the business’s financial performance: how to fund growth, how much cash to hold, which costs to cut. Accounting looks back at what happened; finance uses it to plan what comes next.</p>
      <p>At a two-person studio like ${N} one owner does all of this, with a bookkeeper or an outside accountant at tax time. A large corporation has whole departments for each.</p>
      <p>Households have the same need on a smaller scale. Consumers may hire <b>financial advisors</b> or <b>accountants</b> to help with financial planning and decisions and to prepare their taxes.</p>`,
    cam: cam('depts', { dx: -1.8, dy: -0.4, dist: 58 }), lit: 'acct', look: {}, scene: 'depts',
    fig: 'From transactions to statements to users',
  },
  {
    kicker: '3.4', title: 'Startup costs', sub: 'what it takes to open',
    body: `
      <p class="lede"><b>Startup costs</b> are the one-time expenditures of launching a new business or product, plus the initial expenses of establishing it.</p>
      <ul>
        <li><b>One-time expenditures</b> include legal fees, incorporation and licensing fees, and in some cases equipment purchases (red in the figure).</li>
        <li><b>Initial expenses</b> include occupancy (rent), research and development, marketing, insurance, and producing or buying the first inventory (blue). All of these become <b>ongoing</b> costs once the business begins to operate.</li>
      </ul>
      <p>${N}’s founder listed hers before she signed a lease:</p>
      ${startTable}
      <p>That is ${$(M.ONE_TIME)} of one-time expenditures and ${$(M.INITIAL)} of initial expenses: ${$(M.STARTUP_TOTAL)} before the first mug is sold. Some of it buys things the studio keeps (the kiln, the trademark, the clay on the shelf), which will appear on its balance sheet as assets; the rest is spent and becomes part of the first year’s expenses.</p>`,
    cam: cam('startup', { dy: 0.5, dist: 50 }), lit: 'onetime', look: {}, scene: 'startup',
    fig: 'Startup costs, added up',
  },
  {
    kicker: '3.4', title: 'Recurring costs', sub: 'direct or indirect, fixed or variable',
    body: `
      <p class="lede">Once open, a business pays <b>recurring costs</b>, and sorts them two ways.</p>
      <ul>
        <li><b>Direct costs</b> are tied to producing or delivering specific goods or services. <b>Indirect costs</b>, also called <b>operating expenses</b>, are the costs of running the business.</li>
        <li><b>Fixed costs</b> do not change with the level of production or service. <b>Variable costs</b> rise as production or service rises.</li>
      </ul>
      <p>A business that makes goods calls its direct costs the <b>cost of goods sold (COGS)</b>: raw materials, production supplies, production wages and benefits, and the cost of running the production facility. COGS can be fixed or variable: rent for a factory is fixed, raw materials are variable. A business that provides services calls its direct costs the <b>cost of sales</b>: direct labor, travel, and materials used to deliver the service.</p>
      ${costTable}
      <p>Operating expenses (occupancy, office and sales salaries and benefits, marketing and advertising, supplies, utilities, maintenance, insurance) are typically fixed. In the figure ${N}’s fixed costs stay at ${$(M.FIXED)} a month while its total costs climb by ${$(M.VC)} with every mug.</p>
      <p><b>Insurance</b> protects businesses and consumers against financial losses from accidents, injuries or property damage. Some insurance is required, such as <b>workers’ compensation</b>, which state laws require of most employers; much of it is optional. Businesses and consumers differ in how much risk they are willing to accept and how much they will pay to reduce it.</p>`,
    cam: cam('costs', { dx: 0.4, dy: 0.1, dist: 54 }), lit: 'tc', look: {}, scene: 'costs',
    fig: 'Fixed and variable costs',
  },
  {
    kicker: '3.5', title: 'Breaking even', sub: 'and why a new business seeks capital',
    body: `
      <p class="lede">Many entrepreneurs first pay for a startup by <b>bootstrapping</b> (their own savings), personal bank loans or personal credit. Whether that is enough depends on two numbers: the startup costs, and how long it will take to <b>break even</b>.</p>
      <p>A business breaks even when it sells just enough in a period to cover all its costs for that period. Each mug sells for ${$(M.PRICE)} and costs ${$(M.VC)} in variable costs, so it leaves ${$(M.CM)} toward the fixed costs of ${$(M.FIXED)} a month:</p>
      <p class="eq">break-even quantity = fixed costs ÷ (price − variable cost per unit) = ${$(M.FIXED)} ÷ ${$(M.CM)} = <b>${M.BE} mugs a month</b></p>
      <p>Below ${M.BE} mugs the studio loses money (red in the figure); above it, each extra mug adds ${$(M.CM)} of profit (blue).</p>
      <p>An entrepreneur compares personal funds with the business’s initial needs, and seeks <b>external financial capital</b> (cash from others) if she cannot pay the startup costs and the operating costs for long enough to reach break-even. ${N}’s founder had ${$(M.OWNER)} of savings against ${$(M.STARTUP_TOTAL)} of startup costs, ${$(M.SHORT)} short before a single month of operating.</p>
      <p><b>Established</b> businesses seek capital too: to develop new products, replace fixed assets, and increase sales volume and revenue. New and established businesses alike borrow to manage <b>cash flow</b>, because revenue can arrive irregularly while expenses must always be paid.</p>`,
    cam: cam('breakeven', { dx: 0.4, dy: 0.1, dist: 54 }), lit: 'be', look: {}, scene: 'breakeven',
    fig: 'Revenue meets total costs',
  },
  {
    kicker: '3.5', title: 'Loans and equity', sub: 'where financial capital comes from',
    body: `
      <p class="lede">Most financial capital is either a <b>loan</b> or <b>equity financing</b>.</p>
      <ul>
        <li>A <b>business loan</b>, like a personal loan, must be repaid with interest. Interest is a business expense, and a higher rate or a larger loan raises the cost of borrowing.</li>
        <li><b>Equity financing</b> means issuing (selling) ownership <b>shares</b>. The business gives up some control over decisions and a portion of future profits to investors, who become part owners.</li>
      </ul>
      <p>Who can supply which depends on the business’s age:</p>
      <ul>
        <li><b>New businesses</b>, typically under two years old, often borrow from the owners’ friends and family, or sell shares to friends, family or outside investors.</li>
        <li><b>Established businesses</b>, typically at least two years old, with proven revenue and capacity to repay, can obtain business bank loans.</li>
        <li><b>Corporations</b> can issue <b>bonds</b> or <b>stock</b>. A bond is a loan from an investor to the business. A share of stock is a piece of ownership, which can be sold privately or publicly.</li>
      </ul>
      <p>${N} needed ${$(M.NEED)}: ${$(M.STARTUP_TOTAL)} of startup costs and a ${$(M.RESERVE)} cash reserve to carry it until sales passed break-even. The founder put in her ${$(M.OWNER)} of savings for shares; an angel investor paid ${$(M.INVESTOR)} for ${pc(M.STAKE, 0)} of the shares; and the founder’s aunt lent ${$(M.LOAN)} at ${pc(M.RATE, 0)} a year, ${$(M.REPAY)} of it to be repaid at the end of each year. A bank was not an option yet: the studio had no record of revenue.</p>`,
    cam: cam('capital', { dy: 0.4, dist: 50 }), lit: 'investor', look: {}, scene: 'capital',
    fig: 'What the start needs, and who paid',
  },
  {
    kicker: '3.5', title: 'What lenders and investors get', sub: 'income, capital gains, rate of return and risk',
    body: `
      <p class="lede">In exchange for their capital, lenders and investors get <b>financial assets</b>: loans (including bonds) or shares of stock. These can be resold to others in a <b>secondary market</b>.</p>
      <ul>
        <li><b>Lenders</b> earn interest. A bond pays interest to whoever holds it; a consumer who buys a corporate bond in the secondary market becomes a lender to the business.</li>
        <li><b>Investors</b> may receive <b>dividends</b>, their share of the profits, though some corporations reinvest their earnings instead of paying dividends. A consumer who buys a share in the secondary market becomes a shareholder.</li>
        <li>Selling an asset for more than was paid earns a <b>capital gain</b>. Bond and stock prices move with the business’s performance, investor demand and PESTEL forces.</li>
      </ul>
      <p class="eq">annual rate of return = (income + capital gain) ÷ price paid</p>
      <p>A share bought for ${$2(S.buy)} pays a ${$2(S.div)} dividend and is sold a year later for ${$2(S.sell)} (the figure, hypothetical): (${$2(S.div)} + ${$2(S.gain)}) ÷ ${$2(S.buy)} = <b>${pc(S.ret)}</b>. A ${$(Bd.face)} bond paying ${pc(Bd.coupon, 0)} interest, bought for ${$(Bd.buy)} and sold for ${$(Bd.sell)}: (${$(Bd.int)} + ${$(Bd.gain)}) ÷ ${$(Bd.buy)} = <b>${pc(Bd.ret)}</b>. A share bought for ${$2(M.SHARE_LOSS.buy)} that pays nothing and falls to ${$2(M.SHARE_LOSS.sell)} returns <b>${pc(M.SHARE_LOSS.ret)}</b>.</p>
      <p>Both risk loss if the business does poorly. Lenders lose if it cannot pay interest or repay; investors lose dividends and share value when profits fall, and may lose their whole stake if it shuts down. People differ in <b>risk tolerance</b>: some fund risky, unproven ideas, others are cautious. Everyone expects a <b>higher rate of return for a riskier asset</b>, which is why equity in a startup must promise far more than a loan to an established firm.</p>`,
    cam: cam('returns', { dx: -2.2, dy: 0.2, dist: 70 }), lit: 'rets', look: {}, scene: 'returns',
    fig: 'A year’s return on a share',
  },
  {
    kicker: '3.5', title: 'The pitch', sub: 'persuading lenders and investors',
    body: `
      <p class="lede">Lenders and investors usually ask for a <b>business plan</b> before they fund: the value proposition, market research, marketing strategy, and financial projections that justify a specific request, rate of return and level of risk. The owner then condenses it into a polished <b>pitch</b>.</p>
      <p>A request is more likely to succeed when the business shows evidence of <b>product-market fit</b> (customers want what it makes) and a basis for its projections. Funders prefer lower risk and higher projected returns. They also weigh the qualifications of the leadership team and whether the business’s value proposition and mission fit their own goals.</p>
      <p>For an <b>established</b> business, lenders and investors rely on its financial reports and projections, along with outside industry data, to estimate an <b>economic valuation</b>: what the business, and so a share of it, is worth, and whether it can repay a loan.</p>
      <p>${N}’s investor paid ${$(M.INVESTOR)} for ${pc(M.STAKE, 0)} of the shares. That price values the whole studio, after the investment, at ${$(M.INVESTOR)} ÷ ${pc(M.STAKE, 0)} = <b>${$(M.POST)}</b>, far more than the ${$(M.STOCK)} paid in for shares. The difference is what the investor believed the founder’s skill, designs and early customers would be worth.</p>`,
    cam: cam('pitch', { dx: -1.8, dist: 64 }), lit: 'stake', look: {}, scene: 'pitch',
    fig: 'The plan, and what the stake implies',
  },
  {
    kicker: '3.6', title: 'The income statement', sub: 'revenue, costs and the bottom line',
    body: `
      <p class="lede">An <b>income statement</b>, or <b>statement of profit and loss</b>, compares a business’s total revenue with its total costs over a period to find its net profit or loss. It usually shows several periods side by side for comparison.</p>
      ${isTable}
      <ul>
        <li><b>Revenue</b>: income from the business’s core activities, its sales of goods and services.</li>
        <li><b>Gross profit</b> = revenue − cost of goods sold: the profit after only the direct costs of production.</li>
        <li><b>Operating expenses</b> are the indirect costs, grouped as selling expenses (advertising, salespeople’s salaries) and general and administrative expenses (office salaries, office rent, insurance). Research and development is included too.</li>
        <li><b>Operating profit</b> = gross profit − operating expenses: income before interest and taxes.</li>
        <li><b>Interest expense</b> is the cost of borrowing, through loans or bonds. <b>Pretax income</b> = operating profit − interest expense.</li>
        <li>If pretax income is positive, the business owes <b>taxes</b> on it (an assumed ${pc(M.TAX, 0)} here).</li>
        <li><b>Net profit</b> (income after taxes) = pretax income − taxes: the <b>bottom line</b>, what the owners earned for the period.</li>
      </ul>
      <p>The statement also flags interest, taxes and <b>nonrecurring</b> expenses, such as ${N}’s ${$(M.FEES)} of startup fees in Year 1, which will not come again.</p>`,
    cam: cam('income', { dx: 0.6, dy: 0.3, dist: 52 }), lit: 'net', look: {}, scene: 'income',
    fig: 'From revenue to the bottom line',
  },
  {
    kicker: '3.6', title: 'Profit margins', sub: 'judging performance from the income statement',
    body: `
      <p class="lede">Managers, owners, lenders and investors use the income statement to follow trends in revenue and costs, judge profitability, and decide how to improve it. Three margins put each kind of profit over revenue.</p>
      <ul>
        <li><b>Gross profit margin</b> = gross profit ÷ revenue: how well the business sets prices and manages its direct costs.</li>
        <li><b>Operating profit margin</b> = operating profit ÷ revenue: how well it markets and sells, runs its administration, and controls operating expenses.</li>
        <li><b>Net profit margin</b> = net profit ÷ revenue: overall profitability, the share of revenue that flows to the owners as income.</li>
      </ul>
      ${mTable}
      <p>Year 2’s gross margin rose although clay cost ${$(Y2.vc - Y1.vc)} more a mug, because the fixed workshop rent was spread over more mugs. The net margin rose from ${pc(Y1.npm)} to ${pc(Y2.npm)}, helped by the end of the one-time startup fees. Margins are <b>benchmarked</b> against projections, past performance and competitors, to judge whether the business is meeting expectations.</p>
      <p>Any change can be measured with the <b>percent change</b>:</p>
      <p class="eq">percent change = (current value − initial value) ÷ initial value × 100</p>
      <p>${N}’s revenue rose (${$(Y2.rev)} − ${$(Y1.rev)}) ÷ ${$(Y1.rev)} × 100 = <b>${M.CHG.rev.toFixed(1)}%</b>; its net profit rose ${M.CHG.net.toFixed(0)}%, from ${$(Y1.net)} to ${$(Y2.net)}.</p>`,
    cam: cam('margins', { dx: -0.4, dy: 0.2, dist: 46 }), lit: 'my2', look: {}, scene: 'margins',
    fig: 'Three margins, two years',
  },
  {
    kicker: '3.6', title: 'Budgets and projections', sub: 'planning for income and expenses',
    body: `
      <p class="lede">Businesses and consumers face financial uncertainty: income and expenses move with changing needs and wants, competition and PESTEL forces. Planning helps both meet their goals.</p>
      <p>Businesses build <b>projected income statements</b> and <b>budgets</b>: estimates of every expense and of revenue for a period, given planned production and sales. They help a business plan for expected costs, spot when it will need funding, and keep enough cash to meet its obligations. To build one:</p>
      <ul>
        <li><b>revenue</b> is estimated from planned pricing and from market research on customer demand and industry trends;</li>
        <li><b>COGS and operating expenses</b> from planned production processes, the cost of supply-chain inputs, and other expected costs: occupancy, marketing, office and sales salaries, planned research and development;</li>
        <li><b>taxes</b> are estimated on the projected pretax income.</li>
      </ul>
      ${projTable}
      <p>A <b>consumer budget</b> sets out expected <b>net pay</b> (income after taxes and other deductions) for a month or a year, and every planned saving and expense, debt payments included. It shows spending patterns and whether the household is meeting its goals: managing debt, saving for future expenses, giving to causes it supports. A hypothetical one:</p>
      ${budgetTable}`,
    cam: cam('plan', { dx: -0.2, dy: 0.2, dist: 47 }), lit: 'proj', look: {}, scene: 'plan',
    fig: 'Year 2 actual, Year 3 projected',
  },
  {
    kicker: '3.7', title: 'The balance sheet', sub: 'what a business owns, owes and is worth',
    body: `
      <p class="lede">A <b>balance sheet</b> compares a business’s assets with its liabilities and owners’ equity at a specific point in time. By the <b>balance sheet equation</b> (the fundamental accounting equation), assets = liabilities + owners’ equity.</p>
      <p><b>Assets</b> are grouped by <b>liquidity</b>, how easily each can be turned into cash:</p>
      <ul>
        <li><b>current assets</b> (cash, short-term investments, <b>accounts receivable</b> (money customers owe), inventory) are highly liquid and fund day-to-day operations;</li>
        <li><b>long-term assets</b> (fixed assets such as equipment and plants, and long-term investments) are less liquid;</li>
        <li><b>intangible assets</b> (patents, brand names, trademarks) are not physical but have value because they represent potential revenue.</li>
      </ul>
      <p><b>Liabilities</b> are grouped by when they fall due. <b>Current liabilities</b> must be paid within a year: <b>accounts payable</b> (money owed to suppliers), short-term debt, this year’s payments on long-term debt, and accrued (unpaid) operating expenses. <b>Long-term liabilities</b> (mortgages, bank loans, long-term bonds) are due beyond a year.</p>
      <p><b>Owners’ equity</b>, the net worth of the business, is assets minus liabilities: usually stock plus <b>retained earnings</b>, the profits kept rather than paid out as dividends. ${N}’s retained earnings grew by Year 2’s net profit of ${$(Y2.net)} less its ${$(Y2.div)} dividend.</p>
      ${bsTable}`,
    cam: cam('balance', { dy: 0.6, dist: 50 }), lit: 'bsequal', look: {}, scene: 'balance',
    fig: 'Assets = liabilities + owners’ equity',
  },
  {
    kicker: '3.7', title: 'Reading a balance sheet', sub: 'net worth, working capital and debt',
    body: `
      <p class="lede">Managers and owners inside the business, and lenders and investors outside it, read the balance sheet to judge its financial condition at a point in time, such as the end of a year or quarter. Comparing it with the same date in earlier years shows the trend.</p>
      <p>A balance sheet shows:</p>
      <ul>
        <li>whether the business has a <b>positive net worth</b> (owners’ equity above zero): ${N}’s rose from ${$(BS1.EQ)} to ${$(BS2.EQ)};</li>
        <li>whether it has enough <b>working capital</b> to fund day-to-day operations, meaning current assets meet or exceed current liabilities: ${N}’s was ${$(BS1.CA)} − ${$(BS1.CL)} = ${$(BS1.WC)} at the end of Year 1 and ${$(BS2.WC)} at the end of Year 2;</li>
        <li>whether its <b>debt</b> is in line with similar businesses: its liabilities were ${$(BS2.L)}, about ${BS2.DE.toFixed(2)} dollars for each dollar of owners’ equity.</li>
      </ul>
      <p>The figure’s third case is a hypothetical rival studio with ${$(M.DISTRESS.CA)} of current assets against ${$(M.DISTRESS.CL)} of current liabilities: working capital of ${$(M.DISTRESS.WC)}. It cannot pay the bills due this year from what it can turn into cash this year.</p>
      <p>When a business cannot reach enough current assets to fund operations, its owners may shut it down or pursue <b>bankruptcy</b>: a legal process through which a business can liquidate assets, eliminate or repay debts, and either close or reorganize under legal supervision. (In the United States, Chapter 7 of the Bankruptcy Code covers liquidation and Chapter 11 reorganization.)</p>`,
    cam: cam('wc', { dy: 0.6, dist: 42 }), lit: 'cl', look: {}, scene: 'wc',
    fig: 'Working capital',
  },
  {
    kicker: '3.7', title: 'Personal net worth', sub: 'a balance sheet for a household',
    body: `
      <p class="lede">A household has a balance sheet too. <b>Personal net worth</b> adds up all the household’s assets (savings and investments, property, personal possessions) and subtracts all its liabilities. It is usually calculated for a household, which may include more than one person.</p>
      ${nwTable}
      <p>This hypothetical household’s net worth is ${$(HH.A)} − ${$(HH.L)} = <b>${$(HH.NW)}</b>. Paying off the ${$(L(M.HH_L, 'credit card balance'))} credit card balance from savings would not change it (cash and debt both fall by the same amount); saving more of each paycheck, or a rise in the retirement account’s value, would.</p>
      <p>Net worth matters at two moments in particular:</p>
      <ul>
        <li><b>Borrowing</b>: lenders may ask for a household’s net worth as part of a loan application, as a sign that it could repay.</li>
        <li><b>Retiring</b>: consumers and financial planners use net worth to judge whether someone has saved enough to stop working.</li>
      </ul>`,
    cam: cam('networth', { dy: 0.5, dist: 48 }), lit: 'nw', look: {}, scene: 'networth',
    fig: 'Assets less liabilities',
  },
  {
    kicker: '3.8', title: 'The cash flow statement', sub: 'cash in, cash out, over a period',
    body: `
      <p class="lede">A <b>cash flow statement</b> shows how cash coming in and going out changed the business’s cash balance over a reporting period. Businesses watch their cash closely, to be sure they can pay recurring expenses (payroll, rent), repay lenders, and meet the unexpected.</p>
      <ul>
        <li><b>Cash inflows</b> raise the balance: payments from customers, interest or dividends earned on investments, money from selling the business’s assets, and new financial capital, such as a new loan.</li>
        <li><b>Cash outflows</b> lower it: payments to employees and suppliers, interest on loans, taxes, purchases of assets, debt repayments, and dividends.</li>
      </ul>
      ${cfTable}
      <p>Statements usually group the lines in three: <b>operating</b> (the day-to-day business: ${$(CF2.operating)}), <b>investing</b> (buying or selling long-term assets: ${$(CF2.investing)}) and <b>financing</b> (loans, shares and dividends: ${$(CF2.financing)}). The net cash flow ties the two balance sheets together: ${$(M.CASH1)} + (${$(CF2.net)}) = ${$(M.CASH2)}, the cash on the balance sheet at the end of Year 2.</p>
      <p>Cash flow can be positive or negative for a period. ${N}’s was negative in Year 2.</p>`,
    cam: cam('cash', { dx: 0.2, dy: 0.2, dist: 46 }), lit: 'cfo', look: {}, scene: 'cash',
    fig: 'Year 2’s cash, start to end',
  },
  {
    kicker: '3.8', title: 'Profit is not cash', sub: 'how stakeholders use the cash flow statement',
    body: `
      <p class="lede">The cash flow statement tells stakeholders whether a business can meet its obligations: pay its employees, its suppliers, its creditors and its shareholders. A profitable business can still run out of cash.</p>
      <p>${N} earned ${$(Y2.net)} in Year 2, yet its cash fell by ${$(-CF2.net)}. The figure walks from one to the other:</p>
      ${bridgeTable}
      <p>Sales made on credit count as revenue before the cash arrives; clay bought for the shelf costs cash before it is a cost of goods sold; a kiln is paid for at once but is not an operating expense; and loan principal and dividends leave the bank account without touching the income statement.</p>
      <p><b>Negative cash flow</b> may signal that a business cannot pay its current expenses, and it can lead to shutdown or bankruptcy <b>even if net income is positive</b>. To keep operating, the business may need to raise more funds, collect its accounts receivable faster, or get better terms from suppliers and lenders. ${N} could ask its wholesale customers to pay in 15 days rather than 30, or ask the clay supplier for longer to pay.</p>`,
    cam: cam('bridge', { dx: 0.2, dy: 0.0, dist: 48 }), lit: 'bnet', look: {}, scene: 'bridge',
    fig: 'From net profit to the change in cash',
  },
  {
    kicker: '3.9', title: 'Ethics and financial reporting', sub: 'why fraud tempts, and what stops it',
    body: `
      <p class="lede">Unethical financial practices include the <b>misuse of funds</b>, <b>tax evasion</b>, <b>embezzlement</b> (stealing money one is trusted to manage), <b>bribery</b>, <b>lack of transparency</b>, and <b>fraud</b>, which can include falsifying financial statements.</p>
      <p>Why would anyone? Access to large sums of a business’s cash tempts people to embezzle, misuse funds or falsify records for personal gain. And a business or its financial managers may try to influence its stock price, win better loan terms, or avoid taxes by portraying its finances to stakeholders and the government as better or worse than they are. In the figure, ${$(M.FAKE)} of invented sales would lift ${N}’s reported net profit from ${$(Y2.net)} to ${$(M.COOKED.net)} (hypothetical), until an audit finds customers who do not exist.</p>
      <p>What encourages honesty:</p>
      <ul>
        <li><b>Laws.</b> Misusing funds, tax evasion, embezzlement, bribery and fraud are illegal in most countries, though laws and punishments vary. Under U.S. law, publicly held corporations must have their financial records <b>audited every year by independent accounting firms</b>. Financial market regulations aim to give investors accurate information and protect them from fraud. After the frauds at Enron (bankrupt in 2001) and WorldCom (2002), Congress passed the Sarbanes-Oxley Act of 2002, which makes top executives certify their companies’ financial reports.</li>
        <li><b>Professional codes.</b> Organizations for accountants and financial managers keep ethics codes that stress honesty, integrity, transparency, objectivity and confidentiality.</li>
        <li><b>Internal controls.</b> Businesses set codes of conduct, audit requirements and cash-handling rules, such as having two people count the cash and keeping the person who records payments apart from the one who makes them.</li>
      </ul>`,
    cam: cam('ethics', { dx: 1.2, dy: 0.2, dist: 60 }), lit: 'controls', look: {}, scene: 'ethics',
    fig: 'True profit and reported profit',
  },
];

export const PLATES = {
  is: { text: 'The income statement: revenue less costs over a period, down to net profit.', facts: () => [['revenue, Year 2', $(Y2.rev)], ['net profit', $(Y2.net)], ['net profit margin', pc(Y2.npm)]] },
  bs: { text: 'The balance sheet: a snapshot of assets, liabilities and owners’ equity at one date.', facts: () => [['assets', $(BS2.A)], ['liabilities', $(BS2.L)], ['owners’ equity', $(BS2.EQ)]] },
  cfs: { text: 'The cash flow statement: cash in and out over a period, from the opening balance to the closing one.', facts: () => [['start of Year 2', $(M.CASH1)], ['net cash flow', $(CF2.net)], ['end of Year 2', $(M.CASH2)]] },
  ledgerbase: { text: 'The books: every transaction is recorded so that both sides of the equation change together.', facts: () => [['transactions shown', `${M.TXNS.length}`]] },
  assets: { text: 'Assets: everything of value the business owns, here mostly cash at first, then the kiln, the trademark and clay.', facts: s => [['assets now', $(M.LEDGER[M.txNow(M.clk(s)).k][0])]] },
  liabilities: { text: 'Liabilities: what the business owes, here the loan and the supplier’s bill.', facts: s => [['liabilities now', $(M.LEDGER[M.txNow(M.clk(s)).k][1])]] },
  equity: { text: 'Owners’ equity: the value of the business to its owners, raised by selling shares and by profits.', facts: s => [['equity now', $(M.LEDGER[M.txNow(M.clk(s)).k][2])]] },
  equals: { text: 'Assets = liabilities + owners’ equity, after every transaction.', facts: s => { const [A, L2, E] = M.LEDGER[M.txNow(M.clk(s)).k]; return [['assets', $(A)], ['liabilities + equity', `${$(L2)} + ${$(E)}`]]; } },
  records: { text: 'Financial transactions: buying resources, customers’ payments, profits paid to owners, saving and borrowing.', facts: () => [] },
  acct: { text: 'The accounting department identifies and records every transaction in a period and prepares the financial statements.', facts: () => [['serves', 'managers (managerial accountants) and outsiders (financial accountants)']] },
  statements: { text: 'The financial statements: the income statement, the balance sheet and the cash flow statement.', facts: () => [['public companies report', 'quarterly or annually (GAAP)']] },
  finance: { text: 'The finance department analyzes the accountants’ data and recommends strategies to maintain or improve performance.', facts: () => [] },
  internal: { text: 'Internal stakeholders, managers and owners, use managerial accounting to plan and decide.', facts: () => [] },
  external: { text: 'External stakeholders, shareholders, investors and lenders, rely on financial accounting.', facts: () => [] },
  startbase: { text: `${N}’s startup costs, before the first mug was sold.`, facts: () => [['one-time', $(M.ONE_TIME)], ['initial expenses', $(M.INITIAL)], ['total', $(M.STARTUP_TOTAL)]] },
  onetime: { text: 'One-time expenditures: legal fees, incorporation and licensing fees, and equipment.', facts: () => M.STARTUP.filter(s => s.kind === 'one').map(s => [s.what, $(s.v)]) },
  initial: { text: 'Initial expenses, which become ongoing once the business operates.', facts: () => M.STARTUP.filter(s => s.kind === 'init').map(s => [s.what, $(s.v)]) },
  fc: { text: 'Fixed costs do not change with output: the workshop rent (direct) and the operating expenses (indirect).', facts: () => [['workshop rent', $(M.RENT)], ['operating expenses', $(M.OPEX)], ['fixed costs a month', $(M.FIXED)]] },
  tc: { text: `Total costs = fixed costs + variable cost per mug × mugs.`, facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], ['total costs', $(M.tc(q))]]; } },
  vc: { text: 'This month’s costs, split into the fixed part and the variable part, which grows with every mug.', facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['fixed', $(M.FIXED)], ['variable', `${q} × ${$(M.VC)} = ${$(q * M.VC)}`]]; } },
  tr: { text: 'Revenue = price × mugs sold.', facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], ['revenue', $(M.tr(q))]]; } },
  tc2: { text: 'Total costs: fixed costs plus variable costs.', facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['total costs', $(M.tc(q))]]; } },
  be: { text: 'Break-even: the quantity at which revenue just covers all costs for the period.', facts: () => [['fixed costs ÷ (price − variable cost)', `${$(M.FIXED)} ÷ ${$(M.CM)}`], ['break-even', `${M.BE} mugs a month`]] },
  gap: { text: 'Profit (blue) or loss (red): revenue minus total costs at this output.', facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], [q < M.BE ? 'loss' : 'profit', $(Math.abs(M.tr(q) - M.tc(q)))]]; } },
  capbase: { text: 'Financial capital: the cash a business raises to start and to run until it breaks even.', facts: () => [['needed', $(M.NEED)], ['raised', $(M.RAISED)]] },
  need: { text: 'What the start needed: the startup costs plus a cash reserve to cover operating costs until sales pass break-even.', facts: () => [['startup costs', $(M.STARTUP_TOTAL)], ['cash reserve', $(M.RESERVE)]] },
  owner: { text: 'Bootstrapping: the founder’s own savings, put in for shares.', facts: () => [['savings', $(M.OWNER)], ['ownership', pc(1 - M.STAKE, 0)]] },
  investor: { text: 'Equity financing: the investor becomes a part owner, sharing future profits and some control.', facts: () => [['paid', $(M.INVESTOR)], ['shares', pc(M.STAKE, 0)]] },
  loan: { text: 'A loan from family: repaid with interest, which is a business expense.', facts: () => [['principal', $(M.LOAN)], ['interest', `${pc(M.RATE, 0)} a year`], ['repaid', `${$(M.REPAY)} a year`]] },
  price: { text: 'A share’s price over the year it is held (hypothetical). Prices move with performance, investor demand and PESTEL forces.', facts: s => { const m = M.monthAt(M.clk(s)); return [['month', m.toFixed(1)], ['price', $2(M.priceAt(m))]]; } },
  rets: { text: 'Annual rate of return = (income + capital gain) ÷ price paid.', facts: () => [['share', `(${$2(S.div)} + ${$2(S.gain)}) ÷ ${$2(S.buy)} = ${pc(S.ret)}`], ['bond', `(${$(Bd.int)} + ${$(Bd.gain)}) ÷ ${$(Bd.buy)} = ${pc(Bd.ret)}`], ['share that fell', pc(M.SHARE_LOSS.ret)]] },
  plan: { text: 'The business plan: value proposition, market research, marketing strategy, financial projections, and the team behind it.', facts: () => [] },
  stake: { text: 'Ownership after the investment. The investor’s price implies a valuation of the whole studio.', facts: () => [['founder', pc(1 - M.STAKE, 0)], ['investor', pc(M.STAKE, 0)], ['valuation', `${$(M.INVESTOR)} ÷ ${pc(M.STAKE, 0)} = ${$(M.POST)}`]] },
  isbars: { text: 'What is left at each stage: revenue, gross profit, operating profit.', facts: () => [['gross profit, Year 2', $(Y2.gp)], ['operating profit, Year 2', $(Y2.op)]] },
  isded: { text: 'What each cost takes: cost of goods sold, operating expenses, interest, taxes.', facts: () => [['COGS, Year 2', $(Y2.cogs)], ['operating expenses', $(Y2.opexT)], ['interest', $(Y2.interest)], ['taxes', $(Y2.tax)]] },
  net: { text: 'Net profit, the bottom line: pretax income less taxes.', facts: () => [['Year 1', $(Y1.net)], ['Year 2', $(Y2.net)]] },
  my1: { text: 'Year 1’s margins.', facts: () => [['gross', pc(Y1.gpm)], ['operating', pc(Y1.opm)], ['net', pc(Y1.npm)]] },
  my2: { text: 'Year 2’s margins: every one higher.', facts: () => [['gross', pc(Y2.gpm)], ['operating', pc(Y2.opm)], ['net', pc(Y2.npm)]] },
  actual: { text: 'Year 2 as it happened.', facts: () => [['revenue', $(Y2.rev)], ['net profit', $(Y2.net)]] },
  proj: { text: 'The projected Year 3: estimates from pricing plans, market research and planned costs.', facts: () => [['revenue', $(Y3.rev)], ['net profit', $(Y3.net)], ['net profit margin', pc(Y3.npm)]] },
  bsbase: { text: `${N}’s balance sheet at the end of Year 1 and Year 2.`, facts: () => [['total assets', `${$(BS1.A)} → ${$(BS2.A)}`]] },
  bsa: { text: 'Assets by liquidity: current (cash, receivables, inventory), long-term (equipment), intangible (the trademark).', facts: () => [['current', $(BS2.CA)], ['long-term', $(BS2.LA)], ['intangible', $(BS2.IA)]] },
  bsl: { text: 'Liabilities by due date: current (within a year) and long-term.', facts: () => [['current', $(BS2.CL)], ['long-term', $(BS2.LL)]] },
  bse: { text: 'Owners’ equity: stock plus retained earnings.', facts: () => [['stock', $(L(BS2.eq, 'stock (owners’ shares)'))], ['retained earnings', $(M.RE2)]] },
  bsequal: { text: 'The balance sheet equation holds at every date.', facts: () => [['end of Year 1', `${$(BS1.A)} = ${$(BS1.L)} + ${$(BS1.EQ)}`], ['end of Year 2', `${$(BS2.A)} = ${$(BS2.L)} + ${$(BS2.EQ)}`]] },
  wcbase: { text: 'Working capital = current assets − current liabilities.', facts: () => M.WC_CASES.map(([n, a, b]) => [n, $(a - b)]) },
  ca: { text: 'Current assets: cash and what turns into cash within a year.', facts: () => M.WC_CASES.map(([n, a]) => [n, $(a)]) },
  cl: { text: 'Current liabilities: what must be paid within a year.', facts: () => M.WC_CASES.map(([n, , b]) => [n, $(b)]) },
  hhbase: { text: 'A hypothetical household’s statement of net worth.', facts: () => [['net worth', $(HH.NW)]] },
  hha: { text: 'The household’s assets: savings and investments, property, possessions.', facts: () => M.HH_A.map(([n, v]) => [n, $(v)]) },
  hhl: { text: 'The household’s liabilities.', facts: () => M.HH_L.map(([n, v]) => [n, $(v)]) },
  nw: { text: 'Net worth = total assets − total liabilities.', facts: () => [['assets', $(HH.A)], ['liabilities', $(HH.L)], ['net worth', $(HH.NW)]] },
  cashbal: { text: 'The cash balance at the start and the end of Year 2: the same figures as the two balance sheets.', facts: () => [['start', $(M.CASH1)], ['end', $(M.CASH2)]] },
  cfo: { text: 'Operating cash flow: cash from customers less cash paid to run the business.', facts: () => [['customers', $(CF2.customers)], ['suppliers and employees', $(-CF2.supEmp)], ['interest and taxes', $(-CF2.interest - CF2.tax)], ['operating', $(CF2.operating)]] },
  cfi: { text: 'Investing cash flow: buying or selling long-term assets.', facts: () => [['second kiln', $(CF2.investing)]] },
  cff: { text: 'Financing cash flow: loans, shares and dividends.', facts: () => [['loan principal', $(-M.REPAY)], ['dividend', $(-Y2.div)]] },
  bni: { text: 'Net profit from the income statement: where the bridge starts.', facts: () => [['net profit', $(Y2.net)]] },
  badj: { text: 'Profit tied up in working capital: credit sales not yet collected, inventory not yet sold, less bills not yet paid.', facts: () => M.BRIDGE.slice(1, 4).map(([n, v]) => [n, $(v)]) },
  bother: { text: 'Cash that leaves without passing through the income statement.', facts: () => M.BRIDGE.slice(4).map(([n, v]) => [n, $(v)]) },
  bnet: { text: 'The change in cash: negative in a profitable year.', facts: () => [['operating cash flow', $(CF2.operating)], ['net cash flow', $(CF2.net)]] },
  truth: { text: 'True net profit, from real sales.', facts: () => [['net profit', $(Y2.net)], ['net profit margin', pc(Y2.npm)]] },
  cooked: { text: 'Reported net profit with invented sales: fraud by falsifying the statements (hypothetical).', facts: s => [['invented sales', $(M.FAKE * M.fakeAt(M.clk(s)))], ['net profit as reported', $(Y2.net + (M.COOKED.net - Y2.net) * M.fakeAt(M.clk(s)))]] },
  controls: { text: 'Internal controls and outside checks that keep the books honest.', facts: () => M.CONTROLS.map((c, i) => [`${i + 1}`, c]) },
};
