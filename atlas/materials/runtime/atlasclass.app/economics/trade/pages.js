// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; Home and all its numbers are hypothetical.
import * as M from './model.js';
import { ST, NOW } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v));
const b = v => `$${Math.abs(v)} billion`;
const pc = (x, n = 0) => `${(100 * Math.abs(x)).toFixed(n)}%`;
const V = M.BOPV, E0 = M.E0, ED = M.ED, ES = M.ES;
const eu = e => `€${e.toFixed(2)}`, us = v => `$${v.toFixed(2)}`;
// the ledger as a table
const bopTable = `<table class="data"><tr><th>Home, one year (billions of dollars)</th><th>credit +</th><th>debit −</th></tr>
  ${M.BOP.map(e => `<tr><td>${e.name}</td><td>${e.v > 0 ? e.v : ''}</td><td>${e.v < 0 ? -e.v : ''}</td></tr>`).join('')}
  <tr><th>current account (CA)</th><td colspan="2">${sg(M.CA)}</td></tr><tr><th>capital and financial account (CFA)</th><td colspan="2">${sg(M.CFA)}</td></tr></table>`;
const Qs1 = M.Qs(M.DISEQ.hi), Qd1 = M.Qd(M.DISEQ.hi), Qs2 = M.Qs(M.DISEQ.lo), Qd2 = M.Qd(M.DISEQ.lo);
const xa = M.exportsAt, ma = M.importsAt, nx = M.nxAt;
const AD_DOWN = M.adEq(M.MULT * nx(ED.e));

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Open economy: international trade and finance', sub: 'the balance of payments, exchange rates and capital flows',
    body: `
      <p class="lede">No economy is closed. It sells to the rest of the world, buys from it, borrows from it and lends to it, and every one of those payments crosses from one currency into another.</p>
      <p>The figure is the record of one year of those payments for <b>Home</b>, a hypothetical economy whose currency is the dollar. Money flowing in is a credit, to the right; money flowing out is a debit, to the left. Home spends more abroad on goods, services and transfers than it earns there: a current-account deficit of ${b(M.CA)}, red. It pays for the gap by selling assets to foreigners: a capital and financial account surplus of ${b(M.CFA)}, blue. The two add to zero, every year, for every country.</p>
      <p>The chapter follows the money: the <b>balance of payments</b> (6.1), the <b>exchange rate</b> that prices one currency in another (6.2), the market that sets it (6.3), what moves that market (6.4), what a dearer or cheaper currency does to net exports and aggregate demand (6.5), and how a change in real interest rates sends financial capital across borders and sets the whole chain moving (6.6).</p>
      <p>This unit is 10–13% of the AP Macroeconomics exam. Its graph, the foreign exchange market, is one you must be able to draw.</p>`,
    cam: { target: [ST.bop + 0.4, 0, 0], az: -8, el: 6, dist: 46 }, lit: 'cabar', look: {}, scene: 'bop',
    fig: 'Every payment, in and out',
  },
  {
    kicker: '6.1', title: 'The current account', sub: 'trade, income and transfers',
    body: `
      <p class="lede">The <b>balance of payments</b> (BOP) records all of a country’s transactions with the rest of the world over a period, usually a year. It has two parts: the current account and the capital and financial account.</p>
      <p>Any transaction that brings money into the country is a <b>credit</b> (+); any that sends money out is a <b>debit</b> (−).</p>
      <p>The <b>current account</b> (CA) records three things:</p>
      <ul>
        <li><b>Net exports</b> of goods and services, the <b>balance of trade</b>: exports (credits) minus imports (debits). Home: ${V.x} − ${-V.m} = ${sg(M.NX0)}, a trade deficit.</li>
        <li><b>Net income from abroad</b>: interest, dividends and wages Home’s residents earn abroad, minus what foreigners earn in Home. Home: ${sg(V.inc)}.</li>
        <li><b>Net unilateral transfers</b>: one-way payments with nothing bought, such as money workers send to family abroad, gifts and foreign aid. Home: ${sg(V.tr)}.</li>
      </ul>
      <p>So Home’s current account is ${sg(M.NX0)} ${V.inc >= 0 ? '+' : '−'} ${Math.abs(V.inc)} ${V.tr >= 0 ? '+' : '−'} ${Math.abs(V.tr)} = <b>${sg(M.CA)}</b>, a deficit. The balance of trade is only part of the current account, and either one can be in surplus or deficit.</p>
      <p>Classify by where the money goes. A French shop buying Home’s jeans: a CA credit (an export). A Home family buying a German car: a CA debit (an import). A Home worker sending money to her parents in Mexico: a CA debit (a transfer).</p>`,
    cam: { target: [ST.bop - 0.2, 1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'caentries', look: {}, scene: 'bop',
    fig: 'Trade, income, transfers',
  },
  {
    kicker: '6.1', title: 'The capital and financial account', sub: 'assets bought and sold across the border',
    body: `
      <p class="lede">The <b>capital and financial account</b> (CFA) records financial capital transfers and the purchases and sales of assets between countries.</p>
      <p>The assets are stocks, bonds, bank deposits, real estate and whole businesses (a foreign firm building a factory is <b>foreign direct investment</b>). No good crosses the border, but money does, so the same rule applies:</p>
      <ul>
        <li>A foreigner buys a Home asset: money flows in, a <b>credit</b>, a <b>financial capital inflow</b>. A Japanese bank buying Home’s government bonds is one.</li>
        <li>A Home resident buys a foreign asset: money flows out, a <b>debit</b>, a <b>financial capital outflow</b>. A Home firm buying a factory in Mexico is one.</li>
      </ul>
      <p>Home sold ${b(V.in)} of assets to foreigners and bought ${b(V.out)} of foreign assets: its CFA is ${V.in} − ${-V.out} = <b>${sg(M.CFA)}</b>, a surplus, a net capital inflow. A CFA deficit is a net outflow.</p>
      <p>Keep an asset apart from what it earns. Buying a foreign bond is a CFA debit; the interest it pays each year after is a CA credit (income from abroad).</p>
      <p>A central bank’s purchases and sales of foreign currency (official reserves) are also asset transactions: the U.S. Bureau of Economic Analysis (BEA) records them in its financial account, and in the AP course, whose balance of payments has only the CA and the CFA, they belong to the CFA. The BEA reports a small separate capital account and a financial account; the AP course combines them as one.</p>`,
    cam: { target: [ST.bop - 0.2, -1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'cfaentries', look: {}, scene: 'bop',
    fig: 'Assets sold, assets bought',
  },
  {
    kicker: '6.1', title: 'Why the accounts balance', sub: 'CA + CFA = 0',
    body: `
      <p class="lede">The sum of all credits matches the sum of all debits. A current-account deficit is always matched by a capital and financial account surplus of the same size, and the other way round.</p>
      ${bopTable}
      <p>Home’s credits total ${M.CREDITS} and its debits ${M.DEBITS}: CA + CFA = ${sg(M.CA)} + ${M.CFA} = 0. In the figure the running total, carried down row by row, ends where it began, at zero.</p>
      <p>Why it must: Home paid ${b(V.m)} for imports. The foreigners who received those dollars must do something with them. They buy Home’s exports (a CA credit), or Home’s assets (a CFA credit). Dollars spent on Home’s assets are dollars not spent on its goods, so the more Home borrows and sells assets abroad, the more it can import beyond its exports.</p>
      <p>To calculate: CA = net exports + net income from abroad + net transfers. Since CA + CFA = 0, if a question gives the CA, the CFA is its negative. Measured data never add exactly to zero: the BEA reports a statistical discrepancy for what it misses.</p>
      <p>A real case: the United States has run a current-account deficit every year since ${M.US.lastSurplus + 1}; in 2024 it was about $${(M.US.deficit2024 / 1000).toFixed(1)} trillion (BEA). It is matched by a net financial inflow: foreigners buying U.S. assets, such as Treasury bonds and stocks, on net.</p>`,
    cam: { target: [ST.bop + 0.4, -0.2, 0], az: -5, el: 5, dist: 45 }, lit: 'sum', look: {}, scene: 'bop',
    fig: 'Back to zero',
  },
  {
    kicker: '6.2', title: 'Exchange rates', sub: 'the price of one currency in another',
    body: `
      <p class="lede">In the foreign exchange market one currency is exchanged for another. The price of one currency in terms of the other is the <b>exchange rate</b>.</p>
      <p>If a dollar trades for ${eu(M.EX.e1)}, the exchange rate is ${M.EX.e1.toFixed(2)} <b>euros per dollar</b>: the price of a dollar, in euros. The same rate turned over is the price of a euro in dollars: 1 ÷ ${M.EX.e1.toFixed(2)} = ${us(1 / M.EX.e1)} per euro. Read the units: the currency after <i>per</i> is the one being priced.</p>
      <p>A currency <b>appreciates</b> when it becomes more valuable in terms of the other: it buys more of it. It <b>depreciates</b> when it buys less.</p>
      <p>The figure follows a hypothetical year. Above, the price of a dollar rises from ${eu(M.eAtMonth(0))} to ${eu(M.eAtMonth(6))} and falls back: while it rises, the dollar appreciates. Below, the price of a euro in dollars moves the opposite way: while the dollar appreciates, the euro depreciates. One currency cannot appreciate against another without the other depreciating against it.</p>
      <p>Where both currencies float, as the dollar and the euro do, these prices are set by demand and supply in the foreign exchange market (6.3), and change from minute to minute.</p>`,
    cam: { target: [ST.rate - 0.6, -0.2, 0], az: -4, el: 4, dist: 38 }, lit: 'eur', look: {}, scene: 'rate',
    fig: 'The dollar in euros, the euro in dollars',
  },
  {
    kicker: '6.2', title: 'Calculating with exchange rates', sub: 'prices across the border, and how much a currency moved',
    body: `
      <p class="lede">To price a good in the other currency, multiply or divide by the exchange rate, whichever the units call for.</p>
      <p>Home’s jeans cost $${M.TAGS.usGood}. To a European, at ${eu(M.EX.e1)} per dollar, they cost $${M.TAGS.usGood} × ${M.EX.e1.toFixed(2)} €/$ = ${eu(M.inEuros(M.TAGS.usGood, M.EX.e1))}. If the dollar appreciates to ${eu(M.EX.e2)}, the same jeans cost ${eu(M.inEuros(M.TAGS.usGood, M.EX.e2))}.</p>
      <p>A European cheese costs €${M.TAGS.euGood}. To a Home buyer, at ${eu(M.EX.e1)} per dollar, it costs €${M.TAGS.euGood} ÷ ${M.EX.e1.toFixed(2)} €/$ = ${us(M.inDollars(M.TAGS.euGood, M.EX.e1))}; after the dollar appreciates, ${us(M.inDollars(M.TAGS.euGood, M.EX.e2))}.</p>
      <p>So an appreciating dollar makes Home’s goods dearer abroad and foreign goods cheaper in Home: the red tag rises while the blue one falls. That is the whole of 6.5 in one line.</p>
      <p><b>How much did it move?</b> The dollar went from ${eu(M.EX.e1)} to ${eu(M.EX.e2)}: it appreciated by (${M.EX.e2.toFixed(2)} − ${M.EX.e1.toFixed(2)}) ÷ ${M.EX.e1.toFixed(2)} = ${pc(M.pctChange(M.EX.e1, M.EX.e2))}. The euro went from ${us(1 / M.EX.e1)} to ${us(1 / M.EX.e2)}: it depreciated by ${pc(M.pctChange(1 / M.EX.e1, 1 / M.EX.e2))}. The two percentages differ, because each is measured from its own starting price.</p>`,
    cam: { target: [ST.rate + 0.8, -0.6, 0], az: 6, el: 5, dist: 40 }, lit: 'tags', look: {}, scene: 'rate',
    fig: 'Two price tags',
  },
  {
    kicker: '6.3', title: 'The foreign exchange market', sub: 'demand for and supply of a currency',
    body: `
      <p class="lede">The <b>foreign exchange market</b> is where currencies are traded. Graph the market for one currency like any other market, with its price, in the other currency, on the vertical axis.</p>
      <p>The market for dollars: the vertical axis is the price of a dollar, <b>euros per dollar</b>; the horizontal axis is the <b>quantity of dollars</b>.</p>
      <ul>
        <li>The <b>demand for dollars</b> arises from the demand for Home’s goods, services and financial assets. A European buying Home’s jeans or bonds must first buy dollars. It slopes down: the cheaper the dollar, the cheaper Home’s goods and assets are to Europeans, and the more dollars they want.</li>
        <li>The <b>supply of dollars</b> arises from Home residents making payments in other currencies. To buy a European cheese or a European bond, a Home buyer sells dollars for euros. It slopes up: the dearer the dollar, the cheaper European goods are to Home, and the more dollars are offered.</li>
      </ul>
      <p>For Home the two cross at <i>e</i>* = ${eu(E0.e)} per dollar, with ${b(E0.q)} traded.</p>
      <p>On the exam, label everything: both axes (naming both currencies), <i>D</i><sub>$</sub> and <i>S</i><sub>$</sub>, and the equilibrium rate and quantity, <i>e</i><sub>1</sub> and <i>Q</i><sub>1</sub>. The College Board’s own example draws the market for euros: dollars per euro against the quantity of euros.</p>`,
    cam: { target: [ST.fx, 0, 0], az: -4, el: 4, dist: 31 }, lit: 'dd', look: {}, scene: 'fx',
    fig: 'The market for dollars',
  },
  {
    kicker: '6.3', title: 'Equilibrium in the foreign exchange market', sub: 'surpluses and shortages of a currency',
    body: `
      <p class="lede">At the <b>equilibrium exchange rate</b> the quantity of a currency demanded equals the quantity supplied. At any other rate there is a surplus or a shortage, and the rate moves until it is gone.</p>
      <p>Suppose the dollar traded at ${eu(M.DISEQ.hi)}. Home residents would offer ${b(Qs1)} for euros, but Europeans would want only ${b(Qd1)}: a <b>surplus</b> of ${b(Qs1 - Qd1)}, the red gap. Sellers of dollars accept fewer euros for each, and the rate falls to ${eu(E0.e)}.</p>
      <p>At ${eu(M.DISEQ.lo)}, Europeans would want ${b(Qd2)} but only ${b(Qs2)} would be offered: a <b>shortage</b> of ${b(Qd2 - Qs2)}. Buyers bid the dollar up, back to ${eu(E0.e)}.</p>
      <p>This is a <b>flexible</b> (floating) exchange rate: market forces drive it toward equilibrium, as in any market. A government that wants to hold its currency at another rate must itself buy or sell the currency to fill the gap, using its reserves.</p>`,
    cam: { target: [ST.fx + 0.6, 0, 0], az: 3, el: 4, dist: 31 }, lit: 'gap', look: {}, scene: 'fx',
    fig: 'Too dear, too cheap',
  },
  {
    kicker: '6.4', title: 'Changes in the demand for a currency', sub: 'and its mirror in the other currency’s market',
    body: `
      <p class="lede">Anything that changes how much of a country’s goods, services or assets foreigners want shifts the demand for its currency, and changes the equilibrium exchange rate.</p>
      <p>The demand for dollars <b>increases</b> (shifts right) when:</p>
      <ul>
        <li>Europeans’ <b>tastes</b> turn toward Home’s goods;</li>
        <li>Europe’s <b>incomes</b> rise, so Europeans buy more imports, including Home’s goods;</li>
        <li>Home’s <b>price level</b> rises more slowly than Europe’s, so Home’s goods become relatively cheaper;</li>
        <li>Home’s <b>real interest rate</b> rises relative to Europe’s, so Home’s bonds pay relatively more (6.6);</li>
        <li>traders <b>expect</b> the dollar to appreciate, and buy it now.</li>
      </ul>
      <p>In the figure the demand for dollars rises by ${b(M.FX.shift)} at every rate. The dollar <b>appreciates</b> from ${eu(E0.e)} to ${eu(ED.e)}, and the quantity traded rises from ${b(E0.q)} to ${b(ED.q)}.</p>
      <p>The market for euros below tells the same story from the other side. To buy dollars, Europeans sell euros: the <b>supply of euros</b> increases, and the euro <b>depreciates</b>, from ${us(1 / E0.e)} to ${us(1 / ED.e)}. When a question asks about both markets, draw both: an increase in the demand for one currency is an increase in the supply of the other.</p>`,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 0 }, scene: 'shift',
    fig: 'More demand for dollars',
  },
  {
    kicker: '6.4', title: 'Changes in the supply of a currency', sub: 'when Home wants more from abroad',
    body: `
      <p class="lede">Anything that changes how much of other countries’ goods, services or assets a country’s residents want shifts the supply of its currency.</p>
      <p>The supply of dollars <b>increases</b> (shifts right) when Home residents want more from Europe:</p>
      <ul>
        <li>Home’s <b>incomes</b> rise, so Home buys more imports;</li>
        <li>Home’s tastes turn toward European goods;</li>
        <li>Home’s price level rises faster than Europe’s, so European goods become relatively cheaper (the demand for dollars falls too);</li>
        <li>Europe’s real interest rate rises relative to Home’s, so Home’s savers buy European bonds.</li>
      </ul>
      <p>In the figure the supply of dollars rises by ${b(M.FX.shift)}: the dollar <b>depreciates</b> from ${eu(E0.e)} to ${eu(ES.e)}. In the mirror, Home’s buyers demand more euros: the demand for euros increases and the euro appreciates, from ${us(1 / E0.e)} to ${us(1 / ES.e)}.</p>
      <p><b>Tariffs and quotas.</b> If Home puts a tariff or a quota on European goods, Home buys fewer of them, so it supplies fewer dollars: the supply of dollars <b>decreases</b> (shifts left) and the dollar appreciates.</p>
      <p>Decide each case in two steps: who now wants to buy or sell which currency, and then which curve that is.</p>`,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 1 }, scene: 'shift',
    fig: 'More supply of dollars',
  },
  {
    kicker: '6.4', title: 'Policy and the exchange rate', sub: 'monetary and fiscal policy move currencies too',
    body: `
      <p class="lede">Fiscal and monetary policy change aggregate demand, output, the price level and interest rates, and through them the exchange rate.</p>
      <p><b>Monetary policy.</b> A contractionary policy (the central bank raises its policy rate, or sells bonds) raises interest rates in the short run. Home’s assets pay more, so foreigners buy more of them: the demand for dollars increases (and Home savers send less abroad, so the supply of dollars decreases). The dollar appreciates. An expansionary policy lowers interest rates, and the dollar depreciates.</p>
      <p><b>Fiscal policy.</b> Expansionary fiscal policy financed by borrowing raises the demand for loanable funds and the real interest rate: foreign savers buy Home’s bonds, the demand for dollars increases, and the dollar appreciates (followed through in 6.6). Contractionary fiscal policy works the other way.</p>
      <table class="data"><tr><th>in Home</th><th>dollars</th><th>the dollar</th></tr>
        <tr><td>real interest rate rises</td><td>demand ↑ (supply ↓)</td><td>appreciates</td></tr>
        <tr><td>price level rises faster than abroad</td><td>demand ↓, supply ↑</td><td>depreciates</td></tr>
        <tr><td>income rises</td><td>supply ↑</td><td>depreciates</td></tr>
        <tr><td>tariff on imports</td><td>supply ↓</td><td>appreciates</td></tr>
        <tr><td>foreign incomes rise</td><td>demand ↑</td><td>appreciates</td></tr></table>
      <p>An expansion also raises Home’s income and so its imports, a pull the other way. Unless a question points to that channel, follow the interest rate.</p>`,
    cam: { target: [ST.shift + 0.2, -3.7, 0], az: -4, el: 4, dist: 28 }, lit: 'emkt', look: { supply: 0 }, scene: 'shift',
    fig: 'The same move, seen in euros',
  },
  {
    kicker: '6.5', title: 'Exchange rates and net exports', sub: 'a dearer currency sells less abroad',
    body: `
      <p class="lede">When a currency appreciates, the country’s exports fall and its imports rise, so its net exports fall. When it depreciates, net exports rise.</p>
      <p>A dearer dollar makes Home’s goods dearer to Europeans (the jeans in 6.2) and European goods cheaper to Home buyers. Europeans buy fewer of Home’s goods; Home buys more of Europe’s.</p>
      <table class="data"><tr><th>euros per dollar</th><th>exports</th><th>imports</th><th>net exports</th></tr>
        ${[M.NXRANGE.lo, M.TRADE.e0, M.NXRANGE.hi].map(e => `<tr><td>${e.toFixed(2)}</td><td>${xa(e)}</td><td>${ma(e)}</td><td>${sg(nx(e))}</td></tr>`).join('')}</table>
      <p>(Billions of dollars a year, hypothetical.) As the rate in the figure swings between ${eu(M.NXRANGE.lo)} and ${eu(M.NXRANGE.hi)}, Home’s net exports swing between ${sg(nx(M.NXRANGE.lo))} and ${sg(nx(M.NXRANGE.hi))}.</p>
      <p>Put it together with 6.4: anything that makes a currency appreciate lowers net exports, and anything that makes it depreciate raises them. A rise in foreign incomes is an exception to watch: it raises demand for Home’s exports directly, even as the dollar appreciates.</p>`,
    cam: { target: [ST.nx - 1.6, 0, 0], az: -4, el: 5, dist: 36 }, lit: 'nxbar', look: {}, scene: 'nx',
    fig: 'A dearer dollar sells less',
  },
  {
    kicker: '6.5', title: 'Net exports and aggregate demand', sub: 'the exchange rate reaches output and prices',
    body: `
      <p class="lede">Net exports are part of aggregate demand (<i>C</i> + <i>I</i> + <i>G</i> + <i>X</i><sub>n</sub>). A fall in net exports shifts AD left; a rise shifts it right.</p>
      <p>The shift is larger than the change in net exports: lost export sales are lost incomes, and those cut spending in turn. With a marginal propensity to consume of ${M.MPC}, the spending multiplier is 1 ÷ (1 − ${M.MPC}) = ${M.MULT}.</p>
      <p>When the dollar appreciates to ${eu(M.NXRANGE.hi)}, Home’s net exports fall by ${b(nx(M.NXRANGE.hi))}, and AD shifts left by ${M.MULT} × ${Math.abs(nx(M.NXRANGE.hi))} = ${b(M.MULT * nx(M.NXRANGE.hi))} at every price level. In the short run real GDP falls (to ${AD_DOWN.y.toFixed(0)} from ${M.ADAS.yf} in the figure), the price level falls (to ${AD_DOWN.p.toFixed(1)} from ${M.ADAS.p0}), and unemployment rises.</p>
      <p>A depreciation does the opposite: net exports rise, AD shifts right, and output and the price level rise. A country in a recession gets help from a weaker currency; one near full employment gets inflationary pressure.</p>
      <p>On the exam, carry the chain to the end the question asks for: currency → net exports → AD → real output, price level and unemployment.</p>`,
    cam: { target: [ST.nx + 0.2, 0, 0], az: 3, el: 4, dist: 38 }, lit: 'adshift', look: {}, scene: 'nx',
    fig: 'Net exports move AD',
  },
  {
    kicker: '6.6', title: 'Real interest rates and capital flows', sub: 'savings go where they earn more',
    body: `
      <p class="lede">Financial capital flows toward the country with the relatively higher real interest rate.</p>
      <p>In an open economy, savers can buy assets anywhere. A difference in real interest rates across countries changes the relative value of domestic and foreign assets: when Home’s real rate rises from ${M.R0.r}% to ${M.R1.r}% while Europe’s stays put, Home’s bonds become the better buy.</p>
      <p>European savers buy them, a <b>financial capital inflow</b> to Home: a credit in Home’s capital and financial account. To pay, they must first buy dollars, so the <b>demand for dollars increases</b> and the dollar <b>appreciates</b>, here from ${eu(E0.e)} to ${eu(ED.e)}. (Home savers also keep more of their savings at home, so the supply of dollars falls, which pushes the same way.)</p>
      <p>A fall in Home’s relative real rate does the reverse: capital flows out, the demand for dollars falls, and the dollar depreciates.</p>
      <p>Central banks can influence the domestic interest rate in the short run, and so the net capital inflow. When the Fed raises its policy rate, U.S. interest rates rise relative to other countries’ and the dollar tends to appreciate.</p>`,
    cam: { target: [ST.chain + 0.8, 0.6, 0], az: -3, el: 5, dist: 56 }, lit: 'inflow', look: {}, scene: 'chain',
    fig: 'Capital flows in',
  },
  {
    kicker: '6.6', title: 'Loanable funds in an open economy', sub: 'an inflow adds to the supply of funds',
    body: `
      <p class="lede">A capital inflow is foreign saving lent in Home: it increases the supply of loanable funds there. An outflow decreases it.</p>
      <p>On the loanable funds graph (real interest rate against the quantity of loanable funds), Home’s government borrows ${b(M.LF.borrow)} more: the demand for loanable funds shifts right, and the real interest rate rises from ${M.R0.r}% to ${M.R1.r}%.</p>
      <p>The higher rate draws in ${b(M.LF.inflow)} of foreign saving: the supply of loanable funds shifts right, blue. The rate settles at ${M.R2.r}%, lower than it would be in a closed economy, and the quantity of funds lent rises from ${b(M.R0.q)} to ${b(M.R2.q)}.</p>
      <p>The capital came from abroad, so Europe’s supply of loanable funds falls and its real interest rate rises a little. Flows continue until the gap that started them narrows.</p>
      <p>A question may ask you to show any of these: the loanable funds market (the rate), the foreign exchange market (the currency), or both. Name the shifter on each: here government borrowing shifts demand for loanable funds; the inflow shifts supply of loanable funds and demand for dollars.</p>`,
    cam: { target: [ST.chain - 4.0, 2.8, 0], az: -4, el: 5, dist: 23 }, lit: 'lf', look: {}, scene: 'chain',
    fig: 'Foreign saving lent in Home',
  },
  {
    kicker: '6.6', title: 'The whole chain', sub: 'from the interest rate to aggregate demand',
    body: `
      <p class="lede">One change, four graphs. AP questions often ask you to follow it all the way.</p>
      <ol>
        <li><b>Loanable funds.</b> Home’s government spends ${b(M.SPEND)} more and borrows to pay for it: the demand for loanable funds rises, and the real interest rate rises from ${M.R0.r}% (to ${M.R2.r}% once foreign saving arrives).</li>
        <li><b>The market for dollars.</b> Financial capital flows in; foreigners buy dollars to buy Home’s bonds. The demand for dollars rises, and the dollar appreciates from ${eu(E0.e)} to ${eu(ED.e)}.</li>
        <li><b>Net exports.</b> Exports fall from ${xa(E0.e)} to ${xa(ED.e)} and imports rise from ${ma(E0.e)} to ${ma(ED.e)}: net exports fall by ${b(M.NXC)}.</li>
        <li><b>Aggregate demand.</b> The spending pushes AD right by ${M.MULT} × ${M.SPEND} = ${b(M.PUSH)}; the fall in net exports pulls it back by ${M.MULT} × ${Math.abs(M.NXC)} = ${b(M.DROP)}. AD ends ${b(M.PUSH + M.DROP)} right of where it began.</li>
      </ol>
      <p>Part of the fiscal expansion leaks away through the stronger dollar: net exports are crowded out, as private investment is by the higher interest rate (which the figure leaves out, to show net exports alone).</p>
      <p>Expansionary monetary policy runs the chain the other way and reinforces itself: lower interest rates, capital outflow, a weaker dollar, higher net exports, and AD shifts further right.</p>`,
    cam: { target: [ST.chain + 0.6, -0.2, 0], az: -3, el: 4, dist: 55 }, lit: 'adc', look: {}, scene: 'chain',
    fig: 'Rate, capital, currency, trade, output',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bopA = s => M.bopAt(M.uOf(s, 'bop'));
const fxE = s => M.fxRate(M.uOf(s, 'fx'));
const shiftNow = s => { const u = M.shiftU(M.uOf(s, 'shift')), w = NOW.supply; return M.fxEq(u * (1 - w), u * w); };
const chain = s => M.chainVals(M.chainAt(M.uOf(s, 'chain')));
export const PLATES = {
  caentries: { text: 'The current account’s entries, in the order they drop in: exports (a credit), imports (a debit), net income from abroad, net unilateral transfers. Each starts where the last ended: the running total.', facts: () => [['exports', `+${V.x}`], ['imports', `${sg(V.m)}`], ['net income', sg(V.inc)], ['net transfers', sg(V.tr)]] },
  cfaentries: { text: 'Assets sold to foreigners bring money in, a credit (an inflow); assets bought abroad send money out, a debit (an outflow).', facts: () => [['foreign purchases of Home assets', `+${V.in}`], ['Home purchases of foreign assets', sg(V.out)]] },
  cabar: { text: 'The current account balance: net exports + net income from abroad + net transfers. Below zero, a deficit.', facts: () => [['balance of trade', sg(M.NX0)], ['current account', sg(M.CA)]] },
  cfabar: { text: 'The capital and financial account balance: a surplus, a net inflow of financial capital, exactly as large as the current-account deficit.', facts: () => [['CFA', sg(M.CFA)], ['CA', sg(M.CA)]] },
  sum: { text: 'The balance of payments: every credit is matched by a debit, so CA + CFA = 0. The running total returns to zero.', facts: s => { const a = bopA(s); return [['entries in', `${M.bopShown(M.uOf(s, 'bop'))} of ${M.BOP.length}`], ['credits', `${M.CREDITS}`], ['debits', `${M.DEBITS}`], ['CA + CFA', a.sum > 0.5 ? '0' : '…']]; } },
  eur: { text: 'The price of a dollar in euros over a hypothetical year. Rising: the dollar appreciates. Falling: it depreciates.', facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [['euros per dollar', e.toFixed(3)]]; } },
  usd: { text: 'The price of a euro in dollars: the reciprocal of euros per dollar. It always moves the other way.', facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [['dollars per euro', (1 / e).toFixed(3)], ['product of the two', '1']]; } },
  tags: { text: `Home’s $${M.TAGS.usGood} jeans priced in euros (× euros per dollar), and Europe’s €${M.TAGS.euGood} cheese priced in dollars (÷ euros per dollar).`, facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [['jeans in euros', eu(M.inEuros(M.TAGS.usGood, e))], ['cheese in dollars', us(M.inDollars(M.TAGS.euGood, e))]]; } },
  dd: { text: 'Demand for dollars: Europeans who want Home’s goods, services and assets must buy dollars. It slopes down: a cheaper dollar makes all of those cheaper to them.', facts: () => [['Qd', `${M.FX.d0} − ${M.FX.ds}e`], ['at e*', `${E0.q}`]] },
  ss: { text: 'Supply of dollars: Home residents sell dollars for euros to buy European goods, services and assets. It slopes up: a dearer dollar makes European things cheaper to them.', facts: () => [['Qs', `${M.FX.s0} + ${M.FX.ss}e`], ['at e*', `${E0.q}`]] },
  gap: { text: 'At a rate above equilibrium more dollars are offered than wanted, a surplus, and the rate falls; below it, a shortage, and the rate rises.', facts: s => { const e = fxE(s); return [['rate now', eu(e)], ['quantity demanded', M.Qd(e).toFixed(0)], ['quantity supplied', M.Qs(e).toFixed(0)], ['gap', f(M.Qs(e) - M.Qd(e), 0)]]; } },
  eq: { text: 'Where demand and supply cross: the equilibrium exchange rate and the quantity of dollars traded.', facts: () => [['e*', eu(E0.e)], ['Q*', b(E0.q)]] },
  dmkt: { text: 'The market for dollars before the change: demand D$1 and supply S$1 cross at e1.', facts: () => [['e1', eu(E0.e)], ['Q1', `${E0.q}`]] },
  dmove: { text: 'The curve that shifts, red. More demand for dollars raises their price: the dollar appreciates. More supply lowers it: the dollar depreciates.', facts: s => { const q = shiftNow(s); return [['euros per dollar', q.e.toFixed(3)], ['quantity of dollars', q.q.toFixed(0)]]; } },
  apprec: { text: 'The arrow on the price axis: how far the dollar’s price in euros has moved.', facts: s => { const q = shiftNow(s); return [['from', eu(E0.e)], ['to', eu(q.e)], ['change', `${q.e >= E0.e ? '+' : '−'}${pc(M.pctChange(E0.e, q.e), 1)}`]]; } },
  emkt: { text: 'The market for euros, priced in dollars per euro: the mirror of the market for dollars. Europeans buying dollars supply euros; Home residents buying euros demand them. Its price is always 1 ÷ (euros per dollar).', facts: s => { const q = shiftNow(s); return [['dollars per euro', (1 / q.e).toFixed(3)], ['before', (1 / E0.e).toFixed(3)]]; } },
  gauge: { text: 'The exchange rate, swinging between a weak and a strong dollar.', facts: s => [['euros per dollar', M.nxRate(s).toFixed(3)]] },
  trade: { text: 'Home’s exports fall as the dollar gets dearer; its imports rise.', facts: s => { const e = M.nxRate(s); return [['exports', xa(e).toFixed(0)], ['imports', ma(e).toFixed(0)]]; } },
  nxbar: { text: 'Net exports: exports minus imports. They fall when the dollar appreciates, rise when it depreciates.', facts: s => [['net exports', sg(nx(M.nxRate(s)))]] },
  adas: { text: 'Home’s aggregate demand and supply. AD1 is where AD would be with net exports at zero.', facts: () => [['full-employment output', `${M.ADAS.yf}`], ['price level at AD1', `${M.ADAS.p0}`]] },
  adshift: { text: 'AD now: shifted by the change in net exports times the spending multiplier.', facts: s => { const n = nx(M.nxRate(s)), q = M.adEq(M.MULT * n); return [['change in net exports', sg(n)], ['AD shift', sg(M.MULT * n)], ['real GDP', q.y.toFixed(0)], ['price level', q.p.toFixed(1)]]; } },
  lf: { text: 'Loanable funds in Home. Government borrowing shifts demand right (red); the capital inflow shifts supply right (blue).', facts: s => { const v = chain(s); return [['real interest rate', `${v.r.toFixed(2)}%`], ['funds lent', v.q.toFixed(0)]]; } },
  inflow: { text: 'Foreign saving drawn to Home’s higher real interest rate: a financial capital inflow, a credit in Home’s CFA.', facts: () => [['inflow', b(M.LF.inflow)], ['Home rate', `${M.R0.r}% → ${M.R1.r}%`]] },
  fxc: { text: 'Foreigners buying Home’s bonds must buy dollars: the demand for dollars rises and the dollar appreciates.', facts: s => [['euros per dollar', chain(s).e.toFixed(3)]] },
  nxc: { text: 'The dearer dollar: exports fall, imports rise, net exports fall.', facts: s => { const v = chain(s); return [['exports', v.x.toFixed(0)], ['imports', v.m.toFixed(0)], ['net exports', sg(v.nx)]]; } },
  adc: { text: 'AD is pushed right by the spending and pulled part of the way back by the fall in net exports.', facts: s => { const v = chain(s), q = M.adEq(v.shift); return [['AD shift', sg(v.shift)], ['real GDP', q.y.toFixed(0)], ['price level', q.p.toFixed(1)]]; } },
};
