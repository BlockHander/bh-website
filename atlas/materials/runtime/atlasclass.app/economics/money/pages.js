// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const $ = (v, n = 0) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: n, maximumFractionDigits: n });
const pc = (v, n = 0) => (v < -1e-9 ? '−' : '') + (Math.abs(v) * 100).toFixed(n) + '%';
const p2 = v => v.toFixed(2) + '%';
const C = M.CHAIN, T = M.TACCT, Bd = M.BOND, R = M.REAL, S = M.MSTOCK, MM = M.MM, RS = M.RS, LF = M.LF;
const bn = v => `$${v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} billion`;
const P8 = M.bondPrice(0.08), P2 = M.bondPrice(0.02);
const I_LO = M.md(MM.q0 + MM.sh);
const LFq = q => $(q * 100, Number.isInteger(Math.round(q * 1000) / 10) ? 0 : 1), lfr = r => `${r.toFixed(2)}%`;
const mstockTable = `<table class="data"><tr><th></th><th>$ billion</th></tr>
  <tr><th>currency</th><td>${S.cur.toFixed(1)}</td></tr><tr><th>demand deposits</th><td>${S.dd.toFixed(1)}</td></tr>
  <tr><th>other liquid deposits (incl. savings)</th><td>${S.old.toFixed(1)}</td></tr><tr><th>M1</th><td>${S.m1.toFixed(1)}</td></tr>
  <tr><th>small time deposits, retail money funds (net)</th><td>${S.rest.toFixed(1)}</td></tr><tr><th>M2</th><td>${S.m2.toFixed(1)}</td></tr></table>`;
const tacctTable = `<table class="data"><tr><th>Assets</th><th></th><th>Liabilities</th><th></th></tr>
  <tr><td>required reserves</td><td>+${$(T.req)}</td><td>demand deposits</td><td>+${$(T.dep)}</td></tr>
  <tr><td>excess reserves</td><td>+${$(T.exc)}</td><td></td><td></td></tr></table>`;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'The financial sector', sub: 'money, banks and the Fed',
    body: `
      <p class="lede">Money is mostly not coins and notes. It is bank deposits, and banks create it when they lend.</p>
      <p>Suppose the central bank buys ${$(C.d0)} of bonds and pays with a new deposit at Bank 1 (a hypothetical example, with every bank keeping ${pc(C.rr)} of its deposits as reserves). Bank 1 keeps ${$(C.rr * C.d0)} (blue) and lends ${$((1 - C.rr) * C.d0)} (red). The borrower spends it, the seller deposits it at Bank 2, and Bank 2 does the same. Each deposit is ${pc(1 - C.rr)} of the one before.</p>
      <p>After ${C.n} banks the new deposits add up to ${$(M.SUM_N)}; carried on forever they reach ${$(C.d0)} × 1/${C.rr} = ${$(M.MAXD)}, while the reserves kept add up to the original ${$(C.d0)}.</p>
      <p>This chapter is AP Macroeconomics Unit 4: the assets people hold and the interest rates they earn (4.1–4.2), what money is and how it is counted (4.3), how banks expand it (4.4), the money market and how the Federal Reserve sets interest rates (4.5–4.6), and the market for loanable funds that links saving to investment (4.7).</p>`,
    cam: { target: [ST.chain - 2.8, -0.4, 0], az: -16, el: 9, dist: 42 }, lit: 'banks', look: {}, scene: 'chain',
    fig: 'Deposits, lent and redeposited',
  },
  {
    kicker: '4.1', title: 'Financial assets', sub: 'liquidity, return and risk',
    body: `
      <p class="lede">A <b>financial asset</b> is a claim on future income or value: money, a bank deposit, a bond, a share of stock.</p>
      <p><b>Liquidity</b> is how easily an asset can be turned into money to spend, without losing value. Money is the most liquid asset there is. A deposit is nearly as liquid. A bond or a share can be sold, but its price may have moved by the time you sell.</p>
      <p>The <b>rate of return</b> is what the asset earns, as a percentage of its price. <b>Risk</b> is how uncertain that return is. People hold riskier assets only if they expect a higher return, and give up return to hold liquid ones. The figure ranks four assets (a ranking, not data): liquidity falls as risk and expected return rise.</p>
      <p>A <b>bond</b> is a loan: the buyer lends to a firm or a government, which promises fixed interest payments and the face value back at maturity. A <b>stock</b> is ownership: a share of a firm’s profits, with no promised payment at all.</p>
      <p>Cash earns no interest. So the <b>interest rate is the opportunity cost of holding money</b>: what you give up by keeping wealth as money instead of in an interest-bearing asset. That is why people hold less money when rates are high (4.5).</p>`,
    cam: { target: [ST.assets, -0.4, 0], az: -10, el: 12, dist: 40 }, lit: 'assetbars', look: {}, scene: 'assets',
    fig: 'Four assets, ranked',
  },
  {
    kicker: '4.1', title: 'Bond prices and interest rates', sub: 'a seesaw',
    body: `
      <p class="lede">When market interest rates rise, the prices of existing bonds fall; when rates fall, bond prices rise.</p>
      <p>Take a hypothetical one-year bond, issued for ${$(Bd.face)} when the market rate was ${pc(Bd.coupon / Bd.face)}: in a year it pays back ${$(Bd.face)} plus ${$(Bd.coupon)} interest, ${$(Bd.face + Bd.coupon)} in all.</p>
      <p>Now market rates rise to 8%. A new ${$(Bd.face)} bond pays ${$(Bd.face * 0.08)}, so no one will pay ${$(Bd.face)} for the old one. Its price falls until it too earns 8%: ${$(Bd.face + Bd.coupon)} ÷ 1.08 = ${$(P8, 2)}. If rates fall to 2% instead, the old bond is worth more: ${$(Bd.face + Bd.coupon)} ÷ 1.02 = ${$(P2, 2)}.</p>
      <p>The figure sweeps the market rate from ${pc(Bd.lo)} to ${pc(Bd.hi)}: the price slides down the curve, and the seesaw tips. The bond’s promised payments never change; only what people will pay for them does.</p>
      <p>The same link runs the other way. When many buyers bid for bonds, bond prices rise and the interest rate they earn falls. That is how the Fed’s bond purchases push interest rates down (4.6).</p>`,
    cam: { target: [ST.bond, -0.8, 0], az: -8, el: 6, dist: 36 }, lit: 'bondnow', look: {}, scene: 'bond',
    fig: 'Bond price against the interest rate',
  },
  {
    kicker: '4.2', title: 'Nominal and real interest rates', sub: 'what inflation takes back',
    body: `
      <p class="lede">The <b>nominal interest rate</b> is the rate stated on a loan, in dollars. The <b>real interest rate</b> is what it buys after inflation: real = nominal − inflation.</p>
      <p>A hypothetical loan is written at ${pc(R.i)}. Lender and borrower both expect ${pc(R.pe)} inflation, so they expect a real rate of ${pc(R.i)} − ${pc(R.pe)} = ${pc(M.REAL_EXP)}. Lenders build expected inflation into the nominal rates they ask.</p>
      <p>The figure lets actual inflation vary. At ${pc(R.pe)} the real rate is the ${pc(M.REAL_EXP)} both expected. At 6% it is ${pc(M.realRate(R.i, 0.06))}; at 9% it is ${pc(M.realRate(R.i, 0.09))}: the lender is repaid in dollars that buy less than it lent.</p>
      <p>So <b>unexpected inflation</b> moves purchasing power from lenders to borrowers when the nominal rate is fixed: <b>borrowers gain, lenders lose</b>. Inflation lower than expected does the opposite. Inflation that was fully expected harms neither, because it was priced in.</p>
      <p>The money market (4.5) sets a nominal rate; the loanable funds market (4.7), and investment decisions, depend on the real rate.</p>`,
    cam: { target: [ST.real - 0.1, 0.9, 0], az: -10, el: 6, dist: 32 }, lit: 'realrate', look: {}, scene: 'real',
    fig: 'Nominal, inflation, real',
  },
  {
    kicker: '4.3', title: 'What money is', sub: 'its functions, and M1 and M2',
    body: `
      <p class="lede"><b>Money</b> is any asset people generally accept in payment. It does three jobs: a <b>medium of exchange</b>, a <b>unit of account</b>, and a <b>store of value</b>.</p>
      <p>As a medium of exchange it ends barter’s need for a double coincidence of wants. As a unit of account it is the measure in which prices are quoted. As a store of value it carries purchasing power into the future, though inflation erodes it.</p>
      <p><b>Commodity money</b> has value of its own, like gold. <b>Fiat money</b> has value because the government declares it legal tender and people accept it; US dollars are fiat money.</p>
      <p>The Federal Reserve counts the money supply two ways. <b>M1</b> is currency held by the public, demand deposits (checking accounts), and other liquid deposits. <b>M2</b> is M1 plus small time deposits (under $100,000) and retail money market funds: <b>near-money</b>, less liquid but quickly turned into M1.</p>
      <p>Since ${M.FED.savingsInM1} the Fed counts <b>savings deposits in M1</b>, after it removed the limit on monthly withdrawals that set them apart; many older books list them under M2 only. Either way they are in M2. Credit cards are not money: a card purchase is a loan, repaid with money.</p>
      ${mstockTable}
      <p>Federal Reserve H.6 release of ${S.released}, figures for ${S.month}, seasonally adjusted: M1 was ${pc(M.M1_SHARE)} of M2.</p>`,
    cam: { target: [ST.mstock - 0.3, 0.2, 0], az: -14, el: 8, dist: 38 }, lit: 'm1', look: {}, scene: 'mstock',
    fig: 'M1 inside M2',
  },
  {
    kicker: '4.4', title: 'A bank’s balance sheet', sub: 'the T-account, and fractional reserves',
    body: `
      <p class="lede">A bank’s <b>T-account</b> lists its <b>assets</b> (what it owns or is owed) on the left and its <b>liabilities</b> (what it owes) and owner’s equity on the right.</p>
      <p>A bank’s assets are its <b>reserves</b> (cash in its vault and its deposits at the Fed), its loans, and the bonds it holds. Its main liability is its customers’ deposits: money it owes them on demand.</p>
      <p>Banks keep only a fraction of deposits as reserves: <b>fractional reserve banking</b>. <b>Required reserves</b> = reserve ratio × deposits. Reserves above that are <b>excess reserves</b>, and a single bank can lend out its excess reserves.</p>
      <p>A customer deposits ${$(T.dep)} in cash, with a hypothetical reserve ratio of ${pc(T.rr)}:</p>
      ${tacctTable}
      <p>The bank lends its ${$(T.exc)} of excess reserves. The deposit itself did not change the money supply: ${$(T.dep)} of currency became ${$(T.dep)} of deposits, both in M1. The ${$(T.exc)} loan is new money.</p>
      <p>In the United States the Fed reduced reserve requirement ratios to <b>0% effective ${M.FED.rrSince}</b>, so no bank now has required reserves. The AP exam still asks about reserve requirements, with hypothetical ratios like this one, because the logic of the multiplier (next page) rests on them.</p>`,
    cam: { target: [ST.tacct - 0.4, 0, 0], az: -10, el: 8, dist: 40 }, lit: 'resv', look: {}, scene: 'tacct',
    fig: 'A $1,000 deposit on the T-account',
  },
  {
    kicker: '4.4', title: 'How banks expand the money supply', sub: 'the money multiplier',
    body: `
      <p class="lede">One bank’s loan becomes another bank’s deposit, so the banking system can turn new reserves into a multiple of themselves in deposits.</p>
      <p>The Fed buys ${$(C.d0)} of bonds from a dealer, who deposits the payment at Bank 1. That ${$(C.d0)} deposit is new money. With a reserve ratio of ${pc(C.rr)}, Bank 1 keeps ${$(C.rr * C.d0)} and lends ${$((1 - C.rr) * C.d0)}, which becomes Bank 2’s deposit, and so on: ${$(C.d0)} + ${$(M.dep(1))} + ${$(M.dep(2))} + …</p>
      <p>The sum is ${$(C.d0)} × 1/${C.rr}. The <b>money multiplier</b> is 1 ÷ reserve ratio = ${M.MULT}. In the figure the bars shrink by ${pc(1 - C.rr)} each time; the total climbs toward ${$(M.MAXD)} while all the reserves kept add up to the ${$(C.d0)} the Fed put in.</p>
      <p><b>Maximum change in deposits</b> = excess reserves × money multiplier. Watch where the first dollars sit:</p>
      <p>Fed buys bonds from the public: deposits rise ${$(C.d0)} at once, plus ${$((1 - C.rr) * C.d0)} × ${M.MULT} = ${$((1 - C.rr) * C.d0 * M.MULT)} more: up to ${$(M.MAXD)}. Fed buys bonds from a bank: its reserves rise ${$(C.d0)}, all excess: up to ${$(C.d0 * M.MULT)}. Someone deposits ${$(C.d0)} of cash: the money supply is unchanged at first, and loans can add up to ${$((1 - C.rr) * C.d0 * M.MULT)}.</p>
      <p>That is a maximum. When banks hold excess reserves or borrowers keep some cash, less is redeposited and the actual multiplier is smaller. With no reserve requirement since 2020, the simple multiplier does not describe the US today; it remains the exam’s model.</p>`,
    cam: { target: [ST.chain - 2.8, -0.4, 0], az: -4, el: 4, dist: 42 }, lit: 'totals', look: {}, scene: 'chain',
    fig: 'The money multiplier',
  },
  {
    kicker: '4.5', title: 'The money market', sub: 'the nominal interest rate',
    body: `
      <p class="lede">In the <b>money market</b>, the demand for money and the supply of money set the <b>nominal interest rate</b>.</p>
      <p><b>Money demand</b> (<i>MD</i>) slopes down. People hold money for <b>transactions</b> and as an <b>asset</b>. The interest rate is the opportunity cost of holding it: at higher rates people hold less money and more bonds.</p>
      <p><b>Money supply</b> (<i>MS</i>) is vertical: the central bank sets it, whatever the interest rate.</p>
      <p>Where they cross is the equilibrium rate, here ${p2(M.MM_I0)} (hypothetical numbers). Below it, people want more money than there is; they sell bonds, bond prices fall, and the rate rises back. Above it, they buy bonds, and the rate falls.</p>
      <p>The figure shifts <i>MS</i> right, as when the Fed buys bonds: the rate falls to ${p2(I_LO)}. Shift it left (the Fed sells bonds) and the rate rises.</p>`,
    cam: { target: [ST.mm - 0.2, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'ms', look: { md: 0 }, scene: 'mm',
    fig: 'The money market',
  },
  {
    kicker: '4.5', title: 'When money demand shifts', sub: 'prices, output and the rate',
    body: `
      <p class="lede">Money demand shifts when people need more or less money for the same interest rate.</p>
      <p>The transactions demand for money depends on <b>nominal GDP</b>. A higher <b>price level</b> or higher <b>real GDP</b> means more spending to pay for, so <i>MD</i> shifts right; with the money supply fixed, the nominal interest rate rises (here to ${p2(M.MM_IHI)}). A fall in either shifts <i>MD</i> left and the rate falls.</p>
      <p>Changes in how people pay matter too: when it is easier to hold wealth in other assets and switch quickly (online transfers, cards), people hold less money, and <i>MD</i> shifts left.</p>
      <p>A change in the interest rate itself is a movement along <i>MD</i>, not a shift.</p>
      <p>Read the graph by asking what moved: <i>MS</i> right or <i>MD</i> left lowers the rate; <i>MS</i> left or <i>MD</i> right raises it.</p>`,
    cam: { target: [ST.mm - 0.2, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'md', look: { md: 1 }, scene: 'mm',
    fig: 'Money demand shifts',
  },
  {
    kicker: '4.6', title: 'Monetary policy', sub: 'from the money market to aggregate demand',
    body: `
      <p class="lede"><b>Monetary policy</b> is the central bank’s use of interest rates and the money supply to stabilize prices and output. In the US it is set by the Federal Reserve’s Federal Open Market Committee.</p>
      <p>The Fed’s policy rate is the <b>federal funds rate</b>, the rate banks charge each other for overnight loans of reserves; the Committee sets a target range for it.</p>
      <p>In a recession, <b>expansionary</b> policy: the Fed buys bonds, the money supply rises, the nominal rate falls (here ${p2(M.MM_I0)} → ${p2(I_LO)}). Cheaper borrowing raises investment (here ${M.inv(M.MM_I0).toFixed(1)} → ${M.inv(I_LO).toFixed(1)}, in $ billions) and interest-sensitive consumption. <b>AD shifts right</b>: real GDP rises toward full employment, and the price level rises.</p>
      <p>Against inflation, <b>contractionary</b> policy runs the chain backward: sell bonds, rates up, investment down, AD left.</p>
      <p>On the exam, write the whole chain: tool → money supply (or the rate) → interest rate → investment → AD → real GDP and price level.</p>`,
    cam: { target: [ST.policy + 0.2, -0.2, 0], az: -4, el: 4, dist: 42 }, lit: 'pinv', look: {}, scene: 'policy',
    fig: 'Rates, investment, aggregate demand',
  },
  {
    kicker: '4.6', title: 'Policy with limited reserves', sub: 'three tools',
    body: `
      <p class="lede">When reserves are scarce, the Fed moves the federal funds rate by changing the quantity of reserves.</p>
      <p>In the <b>market for reserves</b>, banks’ demand for reserves slopes down. With limited reserves, the Fed keeps the supply on the sloping part, so small changes in supply move the rate. The figure moves the supply right (the rate falls to ${p2(M.RS_LIM[1])}) and left (it rises to ${p2(M.RS_LIM[2])}), with hypothetical numbers.</p>
      <p>Three tools change the money supply this way.</p>
      <p><b>Open market operations</b>: the Fed buys government bonds to add reserves (expansionary) or sells them to drain reserves (contractionary). The Fed used this most.</p>
      <p><b>The discount rate</b>: the rate the Fed charges banks for loans of reserves (today its primary credit rate). Lowering it makes reserves cheaper to borrow: expansionary.</p>
      <p><b>The reserve requirement</b>: lowering it turns required reserves into excess reserves and raises the money multiplier: expansionary. Raising it is contractionary. (In the US it has been 0% since ${M.FED.rrSince}.)</p>`,
    cam: { target: [ST.reserves + 0.2, -0.3, 0], az: -6, el: 4, dist: 32 }, lit: 'rsupply', look: { ample: 0 }, scene: 'reserves',
    fig: 'The market for reserves: limited',
  },
  {
    kicker: '4.6', title: 'Policy with ample reserves', sub: 'administered rates',
    body: `
      <p class="lede">Since the 2008 financial crisis the Fed has supplied reserves in abundance, and steers the rate by what it pays, not by how many reserves there are.</p>
      <p>The Fed pays <b>interest on reserve balances</b> (IORB). No bank will lend reserves overnight for less than the Fed pays it to hold them, so the demand for reserves goes flat at the IORB rate. In 2019 the Committee said it would keep implementing policy with an <b>ample</b> supply of reserves.</p>
      <p>With ample reserves the supply sits far out on the flat part. The figure moves it right and back: the federal funds rate does not change. Open market operations no longer set the rate day to day.</p>
      <p>Instead the Fed uses <b>administered rates</b>. It moves the IORB rate, the flat part moves, and the federal funds rate moves with it (here, with hypothetical rates, ${p2(RS.iorb)} → ${p2(RS.iorb - RS.cut)}). The <b>overnight reverse repurchase agreement</b> (ON RRP) facility, open to lenders such as money market funds that cannot earn IORB, sets a floor under rates. The discount (primary credit) rate, what the Fed charges banks to borrow, has been set at the top of the target range since March 2020: if market rates rose above it, banks could borrow from the Fed instead, so it helps keep rates from rising past the range.</p>
      <p>The single IORB rate took effect ${M.FED.iorbSince}, replacing separate rates on required and excess reserves. The policy chain from the rate to AD (4.6) is the same either way.</p>`,
    cam: { target: [ST.reserves + 0.2, -0.3, 0], az: -6, el: 4, dist: 32 }, lit: 'admin', look: { ample: 1 }, scene: 'reserves',
    fig: 'The market for reserves: ample',
  },
  {
    kicker: '4.7', title: 'The loanable funds market', sub: 'saving, borrowing and the real interest rate',
    body: `
      <p class="lede">In the <b>loanable funds market</b>, savers supply funds and borrowers demand them, and the <b>real interest rate</b> sets the two equal.</p>
      <p><b>Supply</b> is saving: by households, by firms, by governments running surpluses, and by foreigners lending here. It slopes up: a higher real rate draws more saving. <b>Demand</b> is borrowing: firms for investment, and governments to cover deficits. It slopes down: fewer projects pay at higher rates.</p>
      <p>A government that runs a deficit borrows more: <b>demand increases</b>. In the figure (hypothetical numbers, $ billions) the real rate rises from ${lfr(M.LF0.r)} to ${lfr(M.LF1.r)}, and lending rises from ${LFq(M.LF0.q)} to ${LFq(M.LF1.q)}. Private borrowing at the higher rate falls from ${LFq(M.LF0.q)} to ${LFq(M.LF_PRIV)}: ${LFq(M.LF0.q - M.LF_PRIV)} of investment is <b>crowded out</b>. Less investment now means less capital, and slower growth, later.</p>
      <p>Some books draw the deficit as less public saving, a fall in supply; the real rate rises either way. More private saving, or a capital inflow, shifts supply right and lowers the rate; an investment tax credit, or optimism about profits, shifts demand right and raises it.</p>
      <p>The money market sets the nominal rate in the short run; loanable funds sets the real rate that saving and investment respond to.</p>`,
    cam: { target: [ST.lf - 0.3, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'lfd', look: {}, scene: 'lf',
    fig: 'Loanable funds and a deficit',
  },
];

const chainN = s => M.chainN(M.U(s, 'chain'));
export const PLATES = {
  banks: { text: `Each bank keeps ${pc(C.rr)} of its new deposit as reserves (blue) and lends the rest (red), which is spent and deposited at the next bank. Each bar is ${pc(1 - C.rr)} of the one before.`, facts: s => [['banks so far', `${Math.min(C.n, Math.floor(chainN(s)))} of ${C.n}`], ['first deposit', $(C.d0)], ['reserve ratio', pc(C.rr)]] },
  loan: { text: 'The loan leaves one bank as spending and arrives at the next as a deposit. Money is created when it is lent, not when it is printed.', facts: () => [['loan from Bank 1', $(M.dep(1))], ['loan from Bank 2', $(M.dep(2))]] },
  totals: { text: `All the new deposits so far (red), heading for ${$(C.d0)} × 1/${C.rr}, and all the reserves kept (blue), heading for the ${$(C.d0)} first put in.`, facts: s => [['deposits so far', $(M.depSoFar(chainN(s)))], ['reserves so far', $(C.rr * M.depSoFar(chainN(s)))], ['money multiplier', `1/${C.rr} = ${M.MULT}`], ['limit', $(M.MAXD)]] },
  shelf: { text: 'Four financial assets, from the most liquid to the least. A ranking to show the trade-off, not measured data.', facts: () => M.ASSETS.map((a, i) => [`${i + 1}`, a.name]) },
  assetbars: { text: 'Blue: liquidity, how easily the asset becomes spendable money without loss. Red: risk and expected return. To earn more, people accept less liquidity and more risk.', facts: () => [['most liquid', M.ASSETS[0].name], ['highest expected return', M.ASSETS[3].name]] },
  pick: { text: 'The asset the figure is looking at.', facts: s => { const k = M.assetsAt(M.U(s, 'assets')).k; return [['asset', k >= 0 ? M.ASSETS[k].name : '—']]; } },
  pricecurve: { text: `What a bond paying ${$(Bd.face + Bd.coupon)} in a year is worth today at each market rate: ${$(Bd.face + Bd.coupon)} ÷ (1 + rate). It falls as the rate rises.`, facts: () => [['at 2%', $(P2, 2)], ['at 5%', $(Bd.face)], ['at 8%', $(P8, 2)]] },
  bondnow: { text: 'The old bond’s price at today’s market rate. Its price adjusts until it earns the market rate, like any new bond.', facts: s => { const i = M.bondI(M.U(s, 'bond')); return [['market rate', pc(i, 1)], ['price', $(M.bondPrice(i), 2)], ['its yield', pc(M.bondYield(M.bondPrice(i)), 1)]]; } },
  seesaw: { text: 'Interest rates and bond prices on a seesaw: when one goes up, the other goes down.', facts: s => { const i = M.bondI(M.U(s, 'bond')); return [['rate', pc(i, 1)], ['price', $(M.bondPrice(i), 2)]]; } },
  nominal: { text: 'The nominal rate written into the loan: fixed in dollars, whatever inflation turns out to be.', facts: () => [['nominal rate', pc(R.i)]] },
  inflation: { text: 'Actual inflation, varying; the line marks the inflation both sides expected when they agreed the loan.', facts: s => [['actual', pc(M.realPi(M.U(s, 'real')), 1)], ['expected', pc(R.pe)]] },
  realrate: { text: 'The real rate: nominal minus actual inflation. Below the expected line, the lender is losing and the borrower gaining; above it, the reverse.', facts: s => { const pi = M.realPi(M.U(s, 'real')); return [['real rate', pc(M.realRate(R.i, pi), 1)], ['expected real rate', pc(M.REAL_EXP)]]; } },
  mbase: { text: `The US money stock, from the Federal Reserve’s H.6 release of ${S.released}: ${S.month}, seasonally adjusted.`, facts: () => [['M1', bn(S.m1)], ['M2', bn(S.m2)]] },
  m1: { text: `M1: currency held by the public, demand deposits, and other liquid deposits, which since ${M.FED.savingsInM1} include savings deposits.`, facts: () => [['currency', bn(S.cur)], ['demand deposits', bn(S.dd)], ['other liquid deposits', bn(S.old)], ['M1', bn(S.m1)]] },
  m2: { text: 'M2: all of M1 (red), plus small time deposits and retail money market funds, net of retirement accounts (blue): near-money.', facts: () => [['M1', bn(S.m1)], ['added in M2', bn(S.rest)], ['M2', bn(S.m2)], ['M1 share', pc(M.M1_SHARE, 1)]] },
  tframe: { text: 'A T-account: assets on the left, liabilities and owner’s equity on the right. Here, only the changes from one deposit.', facts: () => [['deposit', $(T.dep)], ['reserve ratio', pc(T.rr)]] },
  liab: { text: 'The customer’s deposit is a liability: the bank owes it back on demand.', facts: () => [['demand deposits', `+${$(T.dep)}`]] },
  resv: { text: 'The cash becomes reserves. The required part stays; the excess can be lent, and when it is, it becomes a loan, an asset of the bank.', facts: s => { const a = M.tacctAt(M.U(s, 'tacct')); return [['required', $(T.req)], ['excess', a.lend > 0.5 ? '$0 (lent)' : $(T.exc)], ['loans', a.lend > 0.5 ? $(T.exc) : '$0']]; } },
  mmghost: { text: 'The curves before the shift.', facts: () => [['rate before', p2(M.MM_I0)]] },
  ms: { text: 'Money supply: vertical, because the central bank sets the quantity whatever the interest rate. It shifts right when the Fed buys bonds.', facts: () => [['rate after MS right', p2(I_LO)]] },
  md: { text: 'Money demand: transactions plus asset demand. It slopes down because the interest rate is the opportunity cost of holding money; it shifts with the price level and real GDP.', facts: () => [['rate after MD right', p2(M.MM_IHI)]] },
  mmeq: { text: 'Equilibrium: the nominal interest rate at which people want to hold exactly the money there is.', facts: s => { const sh = MM.sh * M.mmShift(M.U(s, 'mm')); return [['MS or MD shifted by', sh.toFixed(2)]]; } },
  pmm: { text: 'The Fed buys bonds: the money supply shifts right and the nominal interest rate falls.', facts: s => { const q = MM.q0 + MM.sh * M.policyAt(M.U(s, 'policy')).ms; return [['interest rate', p2(M.md(q))]]; } },
  pinv: { text: 'Investment demand: at a lower interest rate more projects are worth borrowing for. A movement along the curve, from the rate set in the money market.', facts: () => [['at ' + p2(M.MM_I0), `$${M.inv(M.MM_I0).toFixed(1)} billion`], ['at ' + p2(I_LO), `$${M.inv(I_LO).toFixed(1)} billion`]] },
  pad: { text: 'More investment (and interest-sensitive consumption) shifts AD right: real GDP rises toward full employment, and the price level rises.', facts: s => { const y = M.eqY(M.AS.s0 * (1 - M.policyAt(M.U(s, 'policy')).ad)); return [['real GDP', `${y.toFixed(1)} (full employment ${M.AS.yf})`], ['price level', M.srasP(y).toFixed(1)]]; } },
  rdemand: { text: 'Banks’ demand for reserves: steep where reserves are scarce, flat at the IORB rate where they are ample.', facts: () => [['IORB rate', p2(RS.iorb)], ['after a cut', p2(RS.iorb - RS.cut)]] },
  rsupply: { text: 'The supply of reserves: set by the Fed, mostly by buying and selling securities. Vertical.', facts: () => [['limited: rate before', p2(M.RS_LIM[0])]] },
  admin: { text: 'With ample reserves, the Fed sets the rate by its administered rates: interest on reserve balances (IORB), and the overnight reverse repo (ON RRP) rate as a floor, inside the target range (shaded).', facts: () => [['target range', `${p2(RS.rrp)}–${p2(RS.top)}`], ['IORB', p2(RS.iorb)], ['ON RRP', p2(RS.rrp)], ['after a cut', `−${RS.cut.toFixed(2)} each`]] },
  ffr: { text: 'The federal funds rate: where the supply of reserves meets the demand.', facts: () => [['limited reserves', `${p2(M.RS_LIM[2])} to ${p2(M.RS_LIM[1])}`], ['ample reserves', `${p2(RS.iorb)}, or ${p2(RS.iorb - RS.cut)} after the cut`]] },
  lfs: { text: 'Supply of loanable funds: saving. Rises with the real interest rate.', facts: () => [['equilibrium before', `${lfr(M.LF0.r)}, ${LFq(M.LF0.q)} bn`]] },
  lfd: { text: 'Demand for loanable funds: borrowing for investment, and by a government running a deficit. A deficit shifts it right.', facts: () => [['deficit borrowing', `${LFq(LF.def)} bn`], ['equilibrium after', `${lfr(M.LF1.r)}, ${LFq(M.LF1.q)} bn`]] },
  lfeq: { text: 'Equilibrium: the real interest rate at which saving equals borrowing.', facts: s => { const e = M.lfEq(LF.def * M.lfShift(M.U(s, 'lf'))); return [['real rate', lfr(e.r)], ['quantity', `${LFq(e.q)} bn`]]; } },
  crowd: { text: 'Crowding out: the private investment given up because government borrowing raised the real interest rate.', facts: () => [['private borrowing before', `${LFq(M.LF0.q)} bn`], ['after', `${LFq(M.LF_PRIV)} bn`], ['crowded out', `${LFq(M.LF0.q - M.LF_PRIV)} bn`]] },
};
