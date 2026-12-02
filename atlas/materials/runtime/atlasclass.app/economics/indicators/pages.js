// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economies, baskets and people are hypothetical (the text says
// so). Real-world facts were checked against BEA, BLS and NBER (sources in the chapter's report).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 1) => `${(100 * x).toFixed(n)}%`;
const $n = v => Math.round(v).toLocaleString('en-US');
const d1 = v => v.toFixed(1);
const sgn = (v, n = 0) => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(n);
const E = M.EX, P = M.PEOPLE, B4 = M.BEFORE, A4 = M.AFTER, L = M.LOAN;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const basketTable = tbl(['item', 'year 1', 'year 2', 'year 3'], [...M.BASKET.map(b => [b[0], ...b[1].map(v => `$${$n(v)}`)]), ['<b>cost</b>', ...M.COST.map(v => `<b>$${$n(v)}</b>`)], ['CPI', ...M.CPI.map(v => v.toFixed(0))]]);
const gdpTable = tbl(['year', 'nominal GDP', 'deflator', 'real GDP'], M.YEARS.map((y, i) => [y, d1(M.NOM[i]), M.DEFL[i], M.REAL[i]]));
const G4 = M.growth(M.NOM, 3), R4 = M.growth(M.REAL, 3);
const PCAP = M.REAL.map((r, i) => 1000 * r / M.POPN[i]);    // real GDP per person, dollars ($ billions ÷ millions × 1000)
const gapAtTrough = M.gapPct(M.TROUGH.t), uAtTrough = M.ucyc(M.TROUGH.t), gapAtPeak = M.gapPct(M.PEAK.t), uAtPeak = M.ucyc(M.PEAK.t);

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Economic indicators and the business cycle', sub: 'measuring an economy',
    body: `
      <p class="lede">To steer an economy you first have to measure it: how much it produces, how many people want work and can’t find it, and how fast prices are rising.</p>
      <p>The figure is the <b>circular flow</b>. Households own the factors of production and sell their services to firms; firms use them to make goods and services and sell them back to households. Money (red) goes round one way; goods, services and factors (blue) go round the other.</p>
      <p>Every dollar spent on a final good is a dollar of some firm’s revenue, and every dollar of revenue is paid out as somebody’s income: wages, rent, interest or profit. So total spending, total income and the value of total output are three views of one number, <b>gross domestic product</b>.</p>
      <p>This chapter measures output (<b>GDP</b>, nominal and real), the labor market (the <b>unemployment rate</b>) and prices (the <b>consumer price index</b> and inflation), and then follows all three through the <b>business cycle</b>. On the AP exam this unit is 12–17% of the multiple choice.</p>`,
    cam: { target: [ST.flow, 0, -1.2], az: -10, el: 48, dist: 46 }, lit: 'money', look: {}, scene: 'flow',
    fig: 'The circular flow',
  },
  {
    kicker: '2.1', title: 'The circular flow', sub: 'households, firms, government and the rest of the world',
    body: `
      <p class="lede">The circular flow model shows who pays whom in an economy, and in exchange for what.</p>
      <p>There are two markets. In the <b>product market</b> households buy goods and services from firms. In the <b>factor market</b> (resource market) firms buy the services of labor, land, capital and entrepreneurship from households, paying wages, rent, interest and profit. Money flows opposite to the goods and factors it pays for.</p>
      <p><b>Government</b> joins the loop: it collects <b>taxes</b>, buys goods and services (<i>G</i>) in the product market, and pays <b>transfer payments</b> such as Social Security and unemployment benefits to households. Transfers are income for households but buy no output, so they are not part of <i>G</i> or of GDP.</p>
      <p>The <b>rest of the world</b> buys our <b>exports</b> (<i>X</i>) and sells us <b>imports</b> (<i>M</i>). Spending by foreigners on goods made here is an injection into the flow; our spending on goods made abroad leaks out of it. Saving (through the financial sector) is a leakage too; investment spending an injection.</p>
      <p>In a hypothetical economy, households spend $${E.C} billion, firms invest $${E.I} billion, government buys $${E.G} billion, foreigners buy $${E.X} billion of exports and the economy imports $${E.M} billion. Its GDP is ${E.C} + ${E.I} + ${E.G} + (${E.X} − ${E.M}) = $${M.GDP} billion.</p>`,
    cam: { target: [ST.flow, 0, -2.4], az: -8, el: 54, dist: 52 }, lit: 'gov', look: { sectors: 1 }, scene: 'flow',
    fig: 'Government and the rest of the world join',
  },
  {
    kicker: '2.1', title: 'GDP, counted three ways', sub: 'expenditure, income and value added',
    body: `
      <p class="lede"><b>Gross domestic product</b> is the market value of all <b>final</b> goods and services produced within a country in a given period.</p>
      <p><b>Final</b> means bought by the last user. A farmer sells wheat for $${M.CHAIN[0][2]}, a miller turns it into flour and sells it for $${M.CHAIN[1][2]}, and a baker turns that into bread sold for $${M.CHAIN[2][2]}. Adding all three sales ($${M.ALL_SALES}) would count the wheat three times. The wheat and flour are <b>intermediate goods</b>, used up in making the bread.</p>
      <p>Count only each firm’s <b>value added</b>, its sales minus what it bought from other firms: ${M.VA.join(' + ')} = $${M.CHAIN[2][2]}, exactly the price of the final good. That is the <b>value-added</b> (production) approach.</p>
      <p>The <b>expenditure approach</b> adds spending on final goods and services: <b>GDP = <i>C</i> + <i>I</i> + <i>G</i> + <i>X<sub>n</sub></i></b>, consumption plus gross private investment (new capital, new homes, and additions to inventories) plus government purchases plus net exports (exports − imports).</p>
      <p>The <b>income approach</b> adds what that spending pays out: wages, rent, interest and profits, plus depreciation and taxes on production. For the hypothetical economy, both give $${M.GDP} billion. In the United States the Bureau of Economic Analysis (BEA) estimates GDP each quarter.</p>`,
    cam: { target: [ST.three - 0.6, 0.4, 0], az: -4, el: 6, dist: 55 }, lit: 'vastack', look: {}, scene: 'three',
    fig: 'Value added, spending and income',
  },
  {
    kicker: '2.2', title: 'What GDP leaves out', sub: 'and what it cannot tell you',
    body: `
      <p class="lede">GDP counts only new, final goods and services sold in markets. Many transactions fail one of those tests.</p>
      <ul>
        <li><b>Intermediate goods</b>: already inside the final good’s price.</li>
        <li><b>Used goods</b>: counted the year they were made. (A dealer’s service in reselling them is new, and counts.)</li>
        <li><b>Financial transactions</b>: buying stocks or bonds swaps one asset for another; nothing is produced. (The broker’s fee counts.)</li>
        <li><b>Transfer payments</b>: Social Security, unemployment benefits, welfare. Income moves; nothing is bought.</li>
        <li><b>Nonmarket production</b>: cooking, cleaning and childcare done at home for no pay.</li>
        <li><b>The underground economy</b>: unreported and illegal work is real output that GDP misses.</li>
        <li><b>Imports</b>: they are in <i>C</i>, <i>I</i> or <i>G</i> when bought, and subtracted again in <i>M</i>, so foreign output never counts in our GDP.</li>
      </ul>
      <p>GDP measures output, not well-being. It ignores leisure, the quality of the environment, and how output is shared. A larger population also raises GDP, so to compare living standards economists use <b>real GDP per capita</b>: real GDP divided by population.</p>`,
    cam: { target: [ST.limits - 2.4, -1.0, 0], az: -8, el: 10, dist: 44 }, lit: 'bin', look: {}, scene: 'limits',
    fig: 'Counted, or left out',
  },
  {
    kicker: '2.3', title: 'Who counts as unemployed', sub: 'the labor force and the unemployment rate',
    body: `
      <p class="lede">You are <b>unemployed</b> only if you have no job, are available for work, and have actively looked for work in the past four weeks (or are on temporary layoff, waiting to be recalled).</p>
      <p>The Bureau of Labor Statistics (BLS) finds out each month from the Current Population Survey of about 60,000 households. It starts from the civilian noninstitutional population aged 16 and over (no one in the armed forces, prisons or nursing homes) and sorts each adult into one of three groups:</p>
      <ul><li><b>employed</b>: did any work for pay in the survey week (even one hour, so part-time workers count), or had a job and were temporarily absent;</li>
      <li><b>unemployed</b>: as above;</li><li><b>not in the labor force</b>: everyone else, such as full-time students, retirees and people caring for family at home.</li></ul>
      <p>The <b>labor force</b> is the employed plus the unemployed. In a hypothetical country of ${P.pop * P.per} million adults (each figure is ${P.per} million), ${P.emp * P.per} million are employed and ${P.unemp * P.per} million unemployed:</p>
      <p>unemployment rate = unemployed ÷ labor force = ${P.unemp} ÷ ${B4.lf} = <b>${pc(B4.rate)}</b>; labor-force participation rate = labor force ÷ adult population = ${pc(B4.lfpr, 0)}.</p>
      <p>Then ${P.gaveUp * P.per} million of the unemployed stop looking, believing no jobs are available. These <b>discouraged workers</b> leave the labor force, so the rate <i>falls</i>, to ${P.unemp - P.gaveUp} ÷ ${A4.lf} = ${pc(A4.rate)}, though no one found a job. The official rate (BLS’s U-3) also counts <b>underemployed</b> part-timers who want full-time work as employed; the broader U-6 adds them back in, with the discouraged and other marginally attached workers.</p>`,
    cam: { target: [ST.labor, 0, -0.6], az: -4, el: 42, dist: 46 }, lit: 'unemployed', look: {}, scene: 'labor',
    fig: 'Sorting the adults',
  },
  {
    kicker: '2.3', title: 'Kinds of unemployment', sub: 'frictional, structural, cyclical, and the natural rate',
    body: `
      <p class="lede">Some unemployment is always present, even in a healthy economy; the rest comes and goes with the business cycle.</p>
      <p><b>Frictional unemployment</b>: people between jobs or just entering the labor force, searching for a good match. A graduate looking for a first job, a worker who quit to find a better one.</p>
      <p><b>Structural unemployment</b>: a mismatch between workers’ skills or location and the jobs available, often after technology or trade changes an industry. It lasts longer, and retraining or moving is the cure.</p>
      <p><b>Cyclical unemployment</b>: caused by a fall in total spending in a recession. When output falls, firms need fewer workers.</p>
      <p>The <b>natural rate of unemployment</b> is frictional plus structural: the rate when cyclical unemployment is zero. The economy is then at <b>full employment</b>, producing its potential output, even though the unemployment rate is not zero. In the hypothetical economy of the figure the natural rate is ${M.KIND.fric}% + ${M.KIND.struct}% = ${M.NATURAL.toFixed(1)}%.</p>
      <p>In a recession the actual rate rises above the natural rate (cyclical unemployment is positive). In a boom it falls below it: cyclical unemployment is negative, because people find jobs faster than usual. The natural rate itself can change over time, with demographics, policies such as unemployment insurance, and how well workers and jobs are matched.</p>`,
    cam: { target: [ST.types - 1.0, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'cyclical', look: {}, scene: 'types',
    fig: 'Unemployment over a cycle',
  },
  {
    kicker: '2.4', title: 'The consumer price index', sub: 'pricing a fixed market basket',
    body: `
      <p class="lede">A <b>price index</b> measures the cost of a fixed <b>market basket</b> of goods and services in a given year relative to its cost in a <b>base year</b>.</p>
      <div class="eq">price index = cost of the basket this year ÷ cost in the base year × 100</div>
      <p>The base year’s index is 100 by definition. A hypothetical household’s monthly basket, priced in three years:</p>
      ${basketTable}
      <p>Year 2’s index is ${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}: the basket costs ${pc(M.INFL[1], 0)} more than in the base year. Year 3’s is ${M.CPI[2].toFixed(0)}.</p>
      <p>The <b>consumer price index</b> (CPI), published monthly by the BLS, prices the goods and services bought by urban consumers, a group making up over 90% of the US population. Its reference base is 1982–84 = 100, and its basket weights come from household spending surveys (updated every year since 2023).</p>
      <p>The <b>GDP deflator</b> (2.6) is a different index: it covers everything in GDP, including investment and government purchases, and not imports.</p>`,
    cam: { target: [ST.cpi - 1.4, 0, 0], az: -6, el: 6, dist: 38 }, lit: 'year3', look: {}, scene: 'cpi',
    fig: 'One basket, three years',
  },
  {
    kicker: '2.4', title: 'Inflation, measured', sub: 'the inflation rate, real wages, and the CPI’s biases',
    body: `
      <p class="lede">The <b>inflation rate</b> is the percentage change in a price index from one period to the next.</p>
      <div class="eq">inflation rate = (index this year − index last year) ÷ index last year × 100</div>
      <p>From year 2 to year 3: (${M.CPI[2].toFixed(0)} − ${M.CPI[1].toFixed(0)}) ÷ ${M.CPI[1].toFixed(0)} × 100 = ${pc(M.INFL[2], 2)}. Not 4%: the change is divided by the earlier year’s index, not the base year’s. <b>Deflation</b> is a falling price level (negative inflation); <b>disinflation</b> is inflation slowing but still positive.</p>
      <p>A price index turns <b>nominal</b> dollars into <b>real</b> ones (dollars of base-year buying power): real value = nominal value ÷ price index × 100. A worker earning $${$n(M.WAGE.y1)} in year 1 and $${$n(M.WAGE.y3)} in year 3 got a ${pc(M.WAGE.y3 / M.WAGE.y1 - 1)} raise, but in year-1 dollars year 3’s pay is ${$n(M.WAGE.y3)} ÷ ${M.CPI[2].toFixed(0)} × 100 = $${$n(M.REAL_WAGE)}: a <b>real wage</b> cut.</p>
      <p>The CPI tends to <b>overstate</b> the rise in the cost of living:</p>
      <ul><li><b>substitution bias</b>: a fixed basket ignores that people buy less of what gets dearer;</li>
      <li><b>quality changes</b>: part of a higher price may buy a better product;</li>
      <li><b>new goods</b>: new products enter the basket only with a delay.</li></ul>
      <p>The BLS works on each, for example by using, since 1999, a formula that allows substitution within item categories (between kinds of apples, say).</p>`,
    cam: { target: [ST.cpi + 0.4, 0.2, 0], az: 8, el: 8, dist: 32 }, lit: 'baseline', look: {}, scene: 'cpi',
    fig: 'Year 2 to year 3',
  },
  {
    kicker: '2.5', title: 'The costs of inflation', sub: 'who wins and who loses',
    body: `
      <p class="lede">Inflation that people expect can be built into contracts; <b>unexpected</b> inflation moves buying power from some people to others.</p>
      <p>The <b>real interest rate</b> is what a loan earns in buying power: <b>real rate = nominal rate − inflation</b>. A bank lends $${$n(L.amt)} at a nominal ${L.i}%, both sides expecting ${L.pe}% inflation, so a real rate of ${M.EXP_REAL}%.</p>
      <p>If inflation turns out at ${L.hi}%, the real rate is ${sgn(M.realRate(L.hi))}%: the $${$n(L.amt * (1 + L.i / 100))} repaid buys only $${$n(M.repaidReal(L.hi))} of today’s goods. The <b>borrower gains</b> and the <b>lender loses</b>. If inflation is ${L.lo}%, the lender gains. The figure sweeps actual inflation from ${L.lo}% to ${L.hi}%.</p>
      <p>So unexpected inflation <b>hurts</b> lenders, savers, and people on fixed incomes or with fixed wages, and <b>helps</b> borrowers and those whose incomes rise with prices. Unexpected <b>deflation</b> does the reverse, raising the real burden of debts. Social Security benefits and some bonds are indexed to a price index to protect against this.</p>
      <p>Even expected inflation has costs: <b>menu costs</b> (changing prices), <b>shoe-leather costs</b> (effort spent holding less cash), and <b>unit-of-account costs</b> (money becomes a less reliable measure, which distorts contracts and taxes).</p>`,
    cam: { target: [ST.costs - 1.4, 0.4, 0], az: -6, el: 6, dist: 46 }, lit: 'seesaw', look: {}, scene: 'costs',
    fig: 'A loan, and inflation',
  },
  {
    kicker: '2.6', title: 'Real and nominal GDP', sub: 'taking out the rise in prices',
    body: `
      <p class="lede"><b>Nominal GDP</b> values output at the prices of the year it was produced; <b>real GDP</b> values it at the prices of a base year, so it changes only when output does.</p>
      <p>The <b>GDP deflator</b> is the price index linking them:</p>
      <div class="eq">GDP deflator = nominal GDP ÷ real GDP × 100 &emsp; so &emsp; real GDP = nominal GDP ÷ deflator × 100</div>
      <p>A hypothetical economy, base year ${M.BASE + 1} ($ billions):</p>
      ${gdpTable}
      <p>In the base year the deflator is 100 and real equals nominal. Before it, prices were lower, so real GDP is <i>above</i> nominal; after it, below.</p>
      <p>From year 3 to year 4 nominal GDP rose ${pc(G4)}, but real GDP <i>fell</i> ${pc(-R4)}: all of the rise was higher prices. Growth is measured in real terms: the growth rate of real GDP = (this year − last year) ÷ last year. The inflation rate by the deflator in year 4 is ${pc(M.DEFL[3] / M.DEFL[2] - 1)}.</p>
      <p>Divided by population, real GDP per capita went from $${$n(PCAP[0])} to $${$n(PCAP[4])} per person over the five years.</p>`,
    cam: { target: [ST.real - 0.2, 0.2, 0], az: -5, el: 5, dist: 40 }, lit: 'realgdp', look: {}, scene: 'real',
    fig: 'Nominal and real GDP',
  },
  {
    kicker: '2.7', title: 'The business cycle', sub: 'expansion, peak, recession, trough',
    body: `
      <p class="lede">Real GDP does not grow smoothly. It rises and falls around a long-run trend, <b>potential output</b>: what the economy produces at full employment.</p>
      <p>A <b>business cycle</b> has four phases:</p>
      <ul><li><b>expansion</b>: real GDP rising, unemployment falling;</li>
      <li><b>peak</b>: the top, where expansion ends;</li>
      <li><b>recession</b> (contraction): real GDP falling, unemployment rising;</li>
      <li><b>trough</b>: the bottom, where recovery begins.</li></ul>
      <p>A common rule of thumb calls two consecutive quarters of falling real GDP a recession. The official US dates come instead from the National Bureau of Economic Research, which defines a recession as “a significant decline in economic activity that is spread across the economy” lasting more than a few months, and looks at jobs, income and spending as well as GDP. It dated the recession of 2007–09 from December 2007 to June 2009 (18 months) and the COVID-19 recession from February to April 2020 (two months).</p>
      <p>In the hypothetical economy of the figure, potential output grows ${M.CY.trend} a year; actual output swings around it. Recessions (shaded) are shorter than expansions, as they have been in the US since the Second World War.</p>`,
    cam: { target: [ST.cycle - 0.3, -0.4, 0], az: -5, el: 5, dist: 46 }, lit: 'actual', look: {}, scene: 'cycle',
    fig: 'Real GDP around its trend',
  },
  {
    kicker: '2.7', title: 'Output gaps and unemployment', sub: 'below potential, above potential',
    body: `
      <p class="lede">The <b>output gap</b> is actual real GDP minus potential output. Its sign tells you where the economy is in the cycle.</p>
      <p><b>Negative (recessionary) gap</b>: output below potential, red in the figure. Resources sit idle: cyclical unemployment is positive and the unemployment rate is above the natural rate. At the trough here the gap is −${pc(-gapAtTrough / 100)} of potential and unemployment ${d1(uAtTrough)}%.</p>
      <p><b>Positive (inflationary) gap</b>: output above potential, blue. Workers and factories are used more intensively than can last; unemployment is below the natural rate (${d1(uAtPeak)}% at the peak here, with a gap of +${pc(gapAtPeak / 100)}), and prices tend to rise faster.</p>
      <p>At full employment the gap is zero and unemployment equals the natural rate. In the figure each percentage point of gap moves unemployment ${1 / M.OKUN} point the other way, a rough rule of thumb known as Okun’s law.</p>
      <p>On a production possibilities curve, an economy with a recessionary gap is <b>inside</b> the curve: it could produce more of both goods with what it already has. Growth in potential output, from more resources or better technology, shifts the curve outward (Chapter 1).</p>`,
    cam: { target: [ST.cycle - 0.3, -1.6, 0], az: 5, el: 5, dist: 42 }, lit: 'unemp', look: {}, scene: 'cycle',
    fig: 'Gaps and unemployment',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const flowU = s => M.U(s, 'flow');
const lab = s => { const u = M.U(s, 'labor'); return u > M.LAB.quit[1] && u < M.LAB.back[0] ? A4 : B4; };
const tyNow = s => M.tyT(M.U(s, 'types'));
const piNow = s => M.piAt(M.U(s, 'costs'));
const cyNow = s => M.cyT(M.U(s, 'cycle'));
const item = s => { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1); return M.ITEMS[k]; };
export const PLATES = {
  households: { text: 'Households own the factors of production (labor, land, capital, entrepreneurship). They sell their services in the factor market and spend the income in the product market.', facts: () => [['spend (C)', `$${E.C} billion`], ['income received', `$${M.INC_SUM} billion`]] },
  firms: { text: 'Firms hire factors in the factor market and sell what they make in the product market. Their revenue is paid out as wages, rent, interest and profits.', facts: () => [['revenue from final sales', `$${M.GDP} billion`]] },
  product: { text: 'The product market: goods and services sold to households, firms (investment), government and foreigners.', facts: () => [['C + I + G + Xn', `$${M.GDP} billion`]] },
  factor: { text: 'The factor (resource) market: labor earns wages, land rent, capital interest, entrepreneurship profit.', facts: () => M.INCOME.slice(0, 4).map(r => [r[1], `$${r[2]} billion`]) },
  money: { text: 'The money flow, clockwise: spending → firms’ revenue → factor payments → households’ income → spending again.', facts: s => [['spending so far this year', `$${$n(flowU(s) * M.GDP)} billion`], ['for the year', `$${M.GDP} billion`]] },
  real: { text: 'The real flow, the other way: goods and services go from firms to households; labor, land and capital from households to firms.', facts: () => [['GDP, the value of final output', `$${M.GDP} billion`]] },
  gov: { text: 'Government takes in taxes, buys goods and services (G, part of GDP) and pays transfers (not part of GDP: nothing is bought).', facts: () => [['G', `$${E.G} billion`], ['taxes', `$${M.TAX} billion`], ['transfers', `$${M.TRANSFER} billion`]] },
  world: { text: 'The rest of the world: exports are spending on our output by foreigners; imports are our spending on theirs.', facts: () => [['exports X', `$${E.X} billion`], ['imports M', `$${E.M} billion`], ['net exports', `$${M.XN} billion`]] },
  chain: { text: 'Each firm’s sale price: gray, what it bought from the stage before (intermediate goods); red, its value added.', facts: () => M.CHAIN.map((c, i) => [`${c[0]} (${c[1]})`, `sells $${c[2]}, adds $${M.VA[i]}`]) },
  vastack: { text: 'The red slabs, stacked: the value added at every stage sums to the price of the final good. Adding all the sales would count the wheat three times.', facts: () => [['value added', `${M.VA.join(' + ')} = $${M.CHAIN[2][2]}`], ['all sales (double counting)', `$${M.ALL_SALES}`]] },
  spend: { text: 'The expenditure approach: GDP = C + I + G + (X − M).', facts: () => [...M.SPEND.map(r => [`${r[0]} ${r[1]}`, `$${r[2]} billion`]), ['GDP', `$${M.GDP} billion`]] },
  income: { text: 'The income approach: what the spending pays out, plus depreciation and taxes on production.', facts: () => [...M.INCOME.map(r => [r[1], `$${r[2]} billion`]), ['total', `$${M.INC_SUM} billion`]] },
  belt: { text: 'The year’s transactions, one at a time. GDP counts a transaction only if it buys a new final good or service, produced in the country this year.', facts: s => [['now', item(s)[0]], ['verdict', item(s)[1] ? 'counted' : 'not counted']] },
  bin: { text: 'Counted in GDP: new final goods and services at market prices, by whoever buys them: households (C), firms (I), government (G), foreigners (X).', facts: () => M.ITEMS.filter(i => i[1]).map(i => [i[0], i[2]]) },
  left: { text: 'Left out of GDP, each for a reason.', facts: () => M.ITEMS.filter(i => !i[1]).map(i => [i[0], i[2]]) },
  adults: { text: 'The civilian noninstitutional population aged 16 and over: the people the survey sorts. Each figure is 2 million people (hypothetical).', facts: () => [['adults', `${P.pop * P.per} million`]] },
  nilf: { text: 'Not in the labor force: no job and not looking. Students, retirees, homemakers, and discouraged workers.', facts: s => [['people', `${(P.pop - lab(s).lf) * P.per} million`]] },
  employed: { text: 'Employed: worked at least one hour for pay in the survey week, or had a job and were temporarily absent. Part-time workers count as employed.', facts: () => [['people', `${P.emp * P.per} million`]] },
  unemployed: { text: 'Unemployed: no job, available, and actively looked in the past four weeks (or on temporary layoff). Receiving unemployment benefits is not required.', facts: s => { const l = lab(s); return [['unemployed', `${l.lf - P.emp} of ${l.lf}`], ['unemployment rate', pc(l.rate)], ['participation rate', pc(l.lfpr, 0)]]; } },
  kinds: { text: 'Frictional (dark): between jobs, searching. Structural (light): skills or places that do not match the jobs. Together, the natural rate.', facts: () => [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`]] },
  natural: { text: 'The natural rate: frictional + structural unemployment, the rate at full employment and potential output.', facts: () => [['natural rate', `${M.NATURAL.toFixed(1)}%`]] },
  cyclical: { text: 'Cyclical unemployment: the actual rate minus the natural rate. Positive in a recession (red), negative in a boom (blue).', facts: s => { const t = tyNow(s); return [['year', t.toFixed(1)], ['unemployment rate', `${M.urate(t).toFixed(1)}%`], ['cyclical', `${sgn(M.cyc(t), 1)} points`]]; } },
  stack: { text: 'The rate now, as a stack: frictional + structural + cyclical. When cyclical is negative it is cut out of the top (blue).', facts: s => { const t = tyNow(s); return [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`], ['cyclical', `${sgn(M.cyc(t), 1)}%`], ['total', `${M.urate(t).toFixed(1)}%`]]; } },
  base: { text: 'The basket at base-year prices (blue). Its cost is the yardstick: the index is 100.', facts: () => [...M.BASKET.map(b => [b[0], `$${$n(b[1][0])}`]), ['cost', `$${$n(M.COST[0])}`]] },
  year2: { text: 'The same basket at year 2 prices.', facts: () => [['cost', `$${$n(M.COST[1])}`], ['CPI', `${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}`], ['inflation from year 1', pc(M.INFL[1])]] },
  year3: { text: 'The same basket at year 3 prices. Gasoline got cheaper; the basket as a whole did not.', facts: () => [['cost', `$${$n(M.COST[2])}`], ['CPI', M.CPI[2].toFixed(0)], ['inflation from year 2', pc(M.INFL[2], 2)]] },
  baseline: { text: 'The base-year cost, drawn across: every year’s index is that year’s cost over this one, × 100.', facts: () => [['base-year cost', `$${$n(M.COST[0])}`], ['index', '100']] },
  rline: { text: 'The real interest rate on the loan: the nominal rate minus actual inflation. Each point of inflation takes one point off.', facts: s => { const p = piNow(s); return [['actual inflation', `${p.toFixed(1)}%`], ['real rate', `${sgn(M.realRate(p), 1)}%`], ['repayment, in today’s dollars', `$${$n(M.repaidReal(p))}`]]; } },
  zones: { text: 'The expected real rate is the line across. Inflation above the expected 2% puts the real rate below it (the borrower gains, red); below 2%, above it (the lender gains, blue).', facts: () => [['expected real rate', `${M.EXP_REAL}%`]] },
  seesaw: { text: 'Lender (blue) and borrower (red): whoever gains from the surprise in inflation rises.', facts: s => { const p = piNow(s); return [['actual − expected inflation', `${sgn(p - L.pe, 1)} points`], ['gains', Math.abs(p - L.pe) < 0.05 ? 'neither' : p > L.pe ? 'borrower' : 'lender']]; } },
  nominal: { text: 'Nominal GDP: each year’s output at that year’s prices. It rises with output and with prices.', facts: () => M.YEARS.map((y, i) => [`year ${y}`, `$${d1(M.NOM[i])} billion`]) },
  realgdp: { text: 'Real GDP: nominal GDP ÷ deflator × 100, each year’s output at base-year prices.', facts: () => M.YEARS.map((y, i) => [`year ${y}`, `$${M.REAL[i]} billion (deflator ${M.DEFL[i]})`]) },
  baseyear: { text: 'The base year: the deflator is 100, so nominal and real GDP are equal.', facts: () => [['base year', `${M.BASE + 1}`], ['GDP', `$${M.REAL[M.BASE]} billion`]] },
  potential: { text: 'Potential output: real GDP when unemployment is at its natural rate. It grows with resources and technology.', facts: s => [['now', d1(M.potential(cyNow(s)))]] },
  actual: { text: 'Actual real GDP, moving round its trend: expansion to a peak, recession to a trough, and expansion again.', facts: s => { const t = cyNow(s); return [['year', t.toFixed(1)], ['real GDP', d1(M.actual(t))], ['phase', M.phaseAt(t)]]; } },
  gaps: { text: 'Output gap = actual − potential. Red, negative: a recessionary gap. Blue, positive: an inflationary gap.', facts: s => { const t = cyNow(s); return [['gap', `${M.gapPct(t) < 0 ? '−' : '+'}${Math.abs(M.gapPct(t)).toFixed(1)}% of potential`]]; } },
  recessions: { text: 'Each recession runs from a peak to the next trough.', facts: () => [['peak', `year ${M.PEAK.t.toFixed(1)}`], ['trough', `year ${M.TROUGH.t.toFixed(1)}`]] },
  unemp: { text: 'Unemployment moves against output: above the natural rate (gray line) when output is below potential, below it when output is above.', facts: s => { const t = cyNow(s); return [['unemployment', `${M.ucyc(t).toFixed(1)}%`], ['natural rate', `${M.NATURAL.toFixed(1)}%`]]; } },
};
