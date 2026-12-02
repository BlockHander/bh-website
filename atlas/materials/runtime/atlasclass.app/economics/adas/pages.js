// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.E, YF = E.YF, P0 = E.P0;
const n0 = v => Math.abs(v) < 1e-9 ? '0' : (v < 0 ? '−' : '') + Math.abs(v).toFixed(0);
const n1 = v => (v < 0 ? '−' : '') + (+Math.abs(v).toFixed(1)).toString();
const LO = M.LOW, HI = M.HIGH, ST2 = M.STAG, BOON = M.BOON, LR2 = M.LR2, B2 = M.BOOM2;
const KS = M.KS.toFixed(0), KT = n0(M.KT), MPC = M.MPC.toFixed(1), MPS = M.MPS.toFixed(1);
const D = p => M.demand(p);
// real GDP demanded at three price levels, part by part
const demandTable = `<table class="data"><tr><th>price level</th><th>C</th><th>I</th><th>G</th><th>NX</th><th>real GDP demanded</th></tr>
  ${[M.WHY.lo, P0, M.WHY.hi].map(p => `<tr><td>${p}</td><td>${D(p).C.toFixed(0)}</td><td>${D(p).I.toFixed(0)}</td><td>${D(p).G}</td><td>${D(p).NX.toFixed(1)}</td><td>${M.yOf(p).toFixed(0)}</td></tr>`).join('')}</table>`;
const rounds = (r, k) => Array.from({ length: k }, (_, i) => n1(r(i))).join(' + ');

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'National income and price determination', sub: 'aggregate demand and aggregate supply',
    body: `
      <p class="lede">What sets the economy’s total output and its price level, and what pulls them away from where they belong?</p>
      <p>The <b>AD–AS model</b> answers with three curves on one graph: the <b>price level</b> up the side, <b>real GDP</b> along the bottom. <b>Aggregate demand</b> (AD) is what everyone together wants to buy at each price level; <b>short-run aggregate supply</b> (SRAS) is what firms produce at each price level while wages are fixed; <b>long-run aggregate supply</b> (LRAS) stands at <b>full-employment output</b>.</p>
      <p>The figure is a hypothetical economy with full-employment output of $${YF} billion. Spending falls and AD shifts left: the equilibrium slides down SRAS to $${LO.y} billion, and the red span is a <b>recessionary gap</b> of $${n0(-LO.gap)} billion. Spending recovers, then overshoots: output rises past full employment to $${HI.y} billion, an <b>inflationary gap</b>.</p>
      <p>The chapter builds each curve (3.1–3.4), puts them together (3.5–3.6), shows how the economy closes a gap by itself in the long run (3.7), and how government spending and taxes can close it sooner (3.8–3.9). On the exam you will draw this graph more than any other.</p>`,
    cam: { target: [ST.open + 0.4, 0.1, 0], az: -16, el: 9, dist: 34 }, lit: 'gap', look: {}, scene: 'open',
    fig: 'Aggregate demand and supply',
  },
  {
    kicker: '3.1', title: 'Aggregate demand', sub: 'why the curve slopes down',
    body: `
      <p class="lede"><b>Aggregate demand</b> is the total quantity of real GDP that households, firms, government and foreigners want to buy at each price level: <i>C</i> + <i>I</i> + <i>G</i> + <i>NX</i>.</p>
      <p>AD slopes down, but not for the reason a single product’s demand does: there is no cheaper substitute for <i>everything</i>. Three effects make spending fall as the whole price level rises:</p>
      <ul>
        <li><b>Real wealth effect.</b> A higher price level shrinks what people’s money and savings can buy, so they consume less (<i>C</i> falls).</li>
        <li><b>Interest-rate effect.</b> At higher prices people need more money for the same purchases; they borrow more and lend less, so interest rates rise and interest-sensitive spending falls (mainly <i>I</i>).</li>
        <li><b>Exchange-rate effect</b> (foreign purchases effect). Home goods get dearer relative to foreign goods, so exports fall and imports rise (<i>NX</i> falls).</li>
      </ul>
      <p>In the hypothetical economy (in $ billions):</p>
      ${demandTable}
      <p>The red point slides along AD: a change in the price level is a <b>movement along</b> AD, never a shift of it.</p>`,
    cam: { target: [ST.why + 0.2, -0.6, 0], az: -8, el: 6, dist: 40 }, lit: 'spend', look: {}, scene: 'why',
    fig: 'Spending answers the price level',
  },
  {
    kicker: '3.1', title: 'What shifts aggregate demand', sub: 'a change in spending at every price level',
    body: `
      <p class="lede">AD <b>shifts</b> when <i>C</i>, <i>I</i>, <i>G</i> or <i>NX</i> changes for any reason other than the price level.</p>
      <ul>
        <li><b>Consumption</b>: household wealth (stock and house prices), consumer confidence and expectations, household debt, personal income taxes and transfer payments.</li>
        <li><b>Investment</b>: interest rates (set by the money market, Chapter 4), business confidence and expected profits, business taxes, new technology, how much spare capacity firms have.</li>
        <li><b>Government purchases</b>: spending on goods and services by every level of government.</li>
        <li><b>Net exports</b>: income abroad (richer trading partners buy more of our exports), exchange rates (a stronger dollar lowers <i>NX</i>), tastes.</li>
      </ul>
      <p>More spending at every price level moves AD <b>right</b>; less moves it <b>left</b>. In the figure AD moves $${M.SHIFT} billion each way: left, as when falling confidence cuts consumption and investment, and right, as in a spending boom.</p>
      <p>Watch the direction words: a stronger dollar is a <i>decrease</i> in AD; lower interest rates an <i>increase</i>.</p>`,
    cam: { target: [ST.open + 0.6, 0.1, 0], az: -4, el: 4, dist: 30 }, lit: 'ad', look: {}, scene: 'open',
    fig: 'AD shifts left, and right',
  },
  {
    kicker: '3.2', title: 'The spending multiplier', sub: 'one dollar of new spending becomes several of income',
    body: `
      <p class="lede">New spending is someone’s income. They spend part of it, which is someone else’s income, and so on: total spending rises by a multiple of the first change.</p>
      <p>The <b>marginal propensity to consume</b>, MPC = Δ<i>C</i>/Δ<i>DI</i>, is the share of each extra dollar of disposable income that is spent; the <b>marginal propensity to save</b>, MPS, is the share saved. Every extra dollar is one or the other, so MPC + MPS = 1.</p>
      <p>With MPC = ${MPC}, the government buys $${M.DG} billion more. The rounds of spending, in the figure as bars:</p>
      <p class="data">${rounds(M.roundG, 5)} + …</p>
      <p>Each is ${MPC} of the last. Stacked, they approach</p>
      <div class="eq">Δ real GDP = Δ<i>G</i> × 1/(1 − MPC) = ${M.DG} × ${KS} = ${M.DY_G.toFixed(0)}</div>
      <p>The <b>spending multiplier</b> is 1/(1 − MPC) = 1/MPS = ${KS}. It applies to any first change in spending: investment, consumption or net exports as well as <i>G</i>. A bigger MPC means bigger later rounds and a bigger multiplier.</p>
      <p>The multiplier gives the shift of AD: the change in real GDP if the price level stayed put. It is the <i>largest</i> change real GDP can have (3.8).</p>`,
    cam: { target: [ST.mult - 7.2, 0.2, 0], az: -6, el: 6, dist: 30 }, lit: 'gspend', look: {}, scene: 'mult',
    fig: 'Each round MPC times the last',
  },
  {
    kicker: '3.2', title: 'Tax and balanced-budget multipliers', sub: 'a tax change starts one round smaller',
    body: `
      <p class="lede">A tax cut raises disposable income, not spending. Households save part of it before the first round begins, so its multiplier is smaller.</p>
      <p>Cut taxes by $${M.DT} billion with MPC = ${MPC}: households spend ${MPC} × ${M.DT} = $${(M.MPC * M.DT).toFixed(0)} billion and save $${(M.MPS * M.DT).toFixed(0)} billion (gray). From there the rounds are as before, so the total is ${(M.MPC * M.DT).toFixed(0)} × ${KS} = $${M.DY_T.toFixed(0)} billion.</p>
      <div class="eq">tax multiplier = −MPC/(1 − MPC) = −MPC/MPS = −${MPC}/${MPS} = ${KT}</div>
      <p>It is negative: a tax <i>increase</i> lowers real GDP. Its size is always one less than the spending multiplier’s (${KS} against ${n0(-M.KT)}). A change in <b>transfer payments</b> (unemployment benefits, Social Security) works like a tax change with the sign reversed: transfers up $${M.DT} billion raise real GDP by $${M.DY_T.toFixed(0)} billion.</p>
      <p><b>Balanced budget.</b> Raise <i>G</i> and taxes by the same $${M.DG} billion: +${M.DY_G.toFixed(0)} from spending, −${M.DY_T.toFixed(0)} from taxes, so real GDP rises by $${M.DY_BB.toFixed(0)} billion, exactly the change in <i>G</i>. The <b>balanced-budget multiplier</b> is 1.</p>`,
    cam: { target: [ST.mult + 5.6, 0.2, 0], az: 3, el: 6, dist: 44 }, lit: 'taxcut', look: {}, scene: 'mult',
    fig: 'A tax cut, partly saved',
  },
  {
    kicker: '3.3', title: 'Short-run aggregate supply', sub: 'sticky wages make it slope up',
    body: `
      <p class="lede"><b>Short-run aggregate supply</b> is the quantity of real GDP firms produce at each price level, in a period when some input prices, above all nominal wages, are fixed.</p>
      <p>Wages are set by contracts and change slowly: they are <b>sticky</b>. When the price level rises from ${P0} to ${M.SR.hi}, firms sell for more while the nominal wage stays at ${M.W0}. Each unit is more profitable and labor is cheaper relative to what it produces (the <b>real wage</b> falls to ${M.realW(M.SR.hi).toFixed(1)}), so firms hire and produce more: $${M.srY(M.SR.hi).toFixed(0)} billion instead of $${YF} billion. When prices fall, the reverse.</p>
      <p>SRAS <b>shifts</b> when the cost of producing every level of output changes:</p>
      <ul>
        <li><b>Input prices</b>: nominal wages, energy, raw materials. Higher costs shift SRAS left.</li>
        <li><b>Productivity</b>: more output per worker lowers cost per unit; SRAS right.</li>
        <li><b>Inflation expectations</b>: if workers expect higher prices they bargain for higher wages; SRAS left.</li>
        <li><b>Government action on producers</b>: business taxes and regulation (left), subsidies (right).</li>
      </ul>
      <p>A sudden shift is a <b>supply shock</b> (3.6). A leftward shift is a <i>decrease</i> in SRAS, even though the curve looks higher.</p>`,
    cam: { target: [ST.sras + 0.2, 0.1, 0], az: -6, el: 6, dist: 42 }, lit: 'wages', look: {}, scene: 'sras',
    fig: 'Prices move; the wage is stuck',
  },
  {
    kicker: '3.4', title: 'Long-run aggregate supply', sub: 'vertical at full-employment output',
    body: `
      <p class="lede">In the long run every price, wages included, has time to adjust. Then the price level no longer changes how much is produced: <b>LRAS</b> is vertical.</p>
      <p>Its position is <b>full-employment output</b> (potential output, <i>Y</i><sub>F</sub>): what the economy produces with its resources and technology when unemployment is at its <b>natural rate</b>. Here $${YF} billion. Double every price and every wage, and firms have no reason to produce more.</p>
      <p>LRAS and the <b>production possibilities curve</b> (Chapter 1) say the same thing. A point on the PPC uses all resources fully: output at LRAS. A point inside the PPC leaves resources idle: output left of LRAS, a recessionary gap.</p>
      <p>What shifts the PPC outward shifts LRAS right: more or better <b>labor</b> (population, education and training: human capital), more <b>physical capital</b>, better <b>technology</b>, more <b>natural resources</b>. In the figure, potential output grows ${(100 * M.GROW).toFixed(0)}%, from $${YF} to $${M.YF2.toFixed(0)} billion. This is <b>economic growth</b>; Chapter 5 returns to what causes it.</p>
      <p>Changes in AD or in SRAS move short-run output; only changes in the economy’s capacity move LRAS.</p>`,
    cam: { target: [ST.lras - 0.2, 0.2, 0], az: -4, el: 5, dist: 50 }, lit: 'growth', look: {}, scene: 'lras',
    fig: 'Growth: the PPC out, LRAS right',
  },
  {
    kicker: '3.5', title: 'Equilibrium in the AD–AS model', sub: 'short run and long run, and the output gap',
    body: `
      <p class="lede">The <b>short-run equilibrium</b> is where AD crosses SRAS: it sets the price level and real GDP. When that point also lies on LRAS, the economy is in <b>long-run equilibrium</b>.</p>
      <p>The economy starts there: price level ${P0}, real GDP $${YF} billion, unemployment at its natural rate. Then:</p>
      <ul>
        <li>Equilibrium output <b>below</b> <i>Y</i><sub>F</sub>: a <b>recessionary</b> (negative) <b>output gap</b>. At $${LO.y} billion the gap is ${LO.y} − ${YF} = −$${n0(-LO.gap)} billion, ${n0(-100 * LO.gap / YF)}% of potential. Unemployment is above the natural rate.</li>
        <li>Equilibrium output <b>above</b> <i>Y</i><sub>F</sub>: an <b>inflationary</b> (positive) gap. At $${HI.y} billion, +$${n0(HI.gap)} billion. Unemployment is below the natural rate and prices are under upward pressure.</li>
      </ul>
      <p><b>Drawing it for the exam.</b> Label the axes (price level; real GDP or real output), the curves AD, SRAS and LRAS, and the equilibrium price level and output on the axes (PL<sub>1</sub>, <i>Y</i><sub>1</sub>), with <i>Y</i><sub>F</sub> under LRAS. A recessionary gap shows <i>Y</i><sub>1</sub> left of <i>Y</i><sub>F</sub>; an inflationary gap, right.</p>`,
    cam: { target: [ST.open - 0.2, -0.4, 0], az: 8, el: 12, dist: 32 }, lit: 'gap', look: {}, scene: 'open',
    fig: 'The gap to full employment',
  },
  {
    kicker: '3.6', title: 'Demand shocks', sub: 'AD moves; prices and output move together',
    body: `
      <p class="lede">When AD shifts, the equilibrium slides along SRAS: the price level and real GDP move in the <b>same</b> direction.</p>
      <table class="data"><tr><th></th><th>price level</th><th>real GDP</th><th>unemployment</th></tr>
        <tr><td>AD left (fall in spending)</td><td>${P0} → ${LO.p}</td><td>${YF} → ${LO.y}</td><td>rises</td></tr>
        <tr><td>AD right (rise in spending)</td><td>${P0} → ${HI.p}</td><td>${YF} → ${HI.y}</td><td>falls</td></tr></table>
      <p>An AD increase that pushes prices up is <b>demand-pull inflation</b>. Notice that AD moved $${M.SHIFT} billion but real GDP only $${n0(HI.gap)} billion: because SRAS slopes up, part of the extra spending goes into higher prices.</p>
      <p>Answer AD–AS questions as a chain: the event → which curve, which way → the new price level, real GDP and unemployment. A stock-market crash: wealth falls → consumption falls → AD left → price level down, real GDP down, unemployment up.</p>
      <p>In the short run inflation and unemployment move in opposite directions after a demand shock; Chapter 5 draws this as the short-run Phillips curve.</p>`,
    cam: { target: [ST.open + 0.2, 0, 0], az: -10, el: 5, dist: 31 }, lit: 'ad', look: {}, scene: 'open',
    fig: 'Prices and output, together',
  },
  {
    kicker: '3.6', title: 'Supply shocks', sub: 'SRAS moves; prices and output move apart',
    body: `
      <p class="lede">When SRAS shifts, the equilibrium slides along AD: the price level and real GDP move in <b>opposite</b> directions.</p>
      <p>A <b>negative supply shock</b>, such as a jump in oil prices, raises costs at every level of output: SRAS shifts left. In the figure the price level rises from ${P0} to ${ST2.p} while real GDP falls to $${ST2.y} billion. Rising prices and falling output together is <b>stagflation</b>; the inflation is <b>cost-push</b>.</p>
      <p>The best-known case: the Arab oil embargo against the United States began in October 1973, and by January 1974 oil cost nearly four times what it had. A recession ran from November 1973 to March 1975, with double-digit inflation in 1974; unemployment reached 9.0% in May 1975.</p>
      <p>A <b>positive supply shock</b> (cheaper energy, a jump in productivity) shifts SRAS right: lower prices <i>and</i> more output, here ${BOON.p} and $${BOON.y} billion.</p>
      <p><b>Both curves at once.</b> If AD shifts right while SRAS shifts left, the price level surely rises, but real GDP may rise or fall: it depends which shift is larger. When the two effects on a variable conflict, the change is <b>indeterminate</b> without more information.</p>`,
    cam: { target: [ST.shock + 0.3, 0.1, 0], az: -12, el: 7, dist: 33 }, lit: 'shsras', look: {}, scene: 'shock',
    fig: 'Stagflation',
  },
  {
    kicker: '3.7', title: 'Long-run self-adjustment', sub: 'wages adjust, and the economy returns to LRAS',
    body: `
      <p class="lede">Left alone, an economy in a gap returns to full-employment output, because in the long run nominal wages and other input prices adjust.</p>
      <p><b>A recessionary gap.</b> AD falls; output is $${LO.y} billion and unemployment is high. With many workers looking for jobs, nominal wages eventually fall. Lower costs shift SRAS right, until the equilibrium is back on LRAS: real GDP $${LR2.y} billion again, at a lower price level, ${LR2.p}.</p>
      <p><b>An inflationary gap.</b> Then AD recovers: from the new SRAS, output overshoots to $${B2.y} billion. Labor is scarce, so nominal wages rise; SRAS shifts left until output is back at $${YF} billion, with the price level at ${P0}.</p>
      <p>Either way the long run ends on LRAS. A demand shock changes the price level for good, but not real output.</p>
      <p>The catch is time. Wages are slow to fall: workers resist pay cuts and contracts run for years, so a recession can last a long time before it closes itself. That delay is the case for policy (3.8).</p>`,
    cam: { target: [ST.adj + 0.3, 0.1, 0], az: -8, el: 6, dist: 33 }, lit: 'adjsras', look: {}, scene: 'adj',
    fig: 'SRAS slides back to LRAS',
  },
  {
    kicker: '3.8', title: 'Fiscal policy', sub: 'government spending and taxes, aimed at the gap',
    body: `
      <p class="lede"><b>Fiscal policy</b> is the use of government purchases, taxes and transfer payments to shift AD. <b>Discretionary</b> fiscal policy is a deliberate change, made by new law: in the United States, by Congress and the President.</p>
      <ul>
        <li><b>Expansionary</b>, for a recessionary gap: raise <i>G</i>, cut taxes, raise transfers. AD shifts right: real GDP up, unemployment down, price level up.</li>
        <li><b>Contractionary</b>, for an inflationary gap: cut <i>G</i>, raise taxes, cut transfers. AD shifts left: the price level down (or inflation lower), real GDP down.</li>
      </ul>
      <p>In the figure the economy starts in a recessionary gap at $${LO.y} billion. Government purchases rise by $${M.POLICY_G.toFixed(0)} billion; with a multiplier of ${KS}, AD shifts right by ${KS} × ${M.POLICY_G.toFixed(0)} = $${M.SHIFT} billion, back to full employment. Later a boom opens an inflationary gap, and a cut in <i>G</i> of the same size closes it.</p>
      <p>Expansionary policy usually increases the government’s <b>budget deficit</b> (spending minus tax revenue) or shrinks a surplus; contractionary policy does the reverse.</p>`,
    cam: { target: [ST.fis - 0.8, 0.1, 0], az: -8, el: 6, dist: 40 }, lit: 'fisad', look: {}, scene: 'fis',
    fig: 'Policy shifts AD to LRAS',
  },
  {
    kicker: '3.8', title: 'How big a change?', sub: 'the gap divided by the multiplier',
    body: `
      <p class="lede">To close a gap, the change in spending or taxes is the gap divided by the right multiplier.</p>
      <p>A recessionary gap of $${n0(-LO.gap)} billion, MPC = ${MPC}:</p>
      <ul>
        <li><b>With <i>G</i></b>: ${n0(-LO.gap)} ÷ ${KS} = an increase of $${M.GAP_MIN.toFixed(0)} billion.</li>
        <li><b>With taxes</b>: ${n0(-LO.gap)} ÷ ${n0(-M.KT)} = a cut of $${(-LO.gap / -M.KT).toFixed(0)} billion. A larger change is needed, because part of a tax cut is saved.</li>
      </ul>
      <p>These are the answers the AP exam expects, and it often asks for the <b>minimum</b> change. That word matters: the multiplier assumes the price level stays put. On an upward-sloping SRAS part of AD’s shift raises prices instead of output, so the figure’s AD has to move $${M.SHIFT} billion (Δ<i>G</i> = $${M.POLICY_G.toFixed(0)} billion) to raise real GDP by $${n0(-LO.gap)} billion. For the same reason the multiplier gives the <b>maximum</b> change in real GDP from a change in spending.</p>
      <p><b>Lags</b> weaken discretionary policy: it takes time to see the gap, to pass a law, and for the spending to happen. By then the gap may have changed.</p>`,
    cam: { target: [ST.fis - 0.6, 0.1, 0], az: 6, el: 6, dist: 42 }, lit: 'gcol', look: {}, scene: 'fis',
    fig: 'ΔG and the shift it buys',
  },
  {
    kicker: '3.9', title: 'Automatic stabilizers', sub: 'fiscal policy that needs no new law',
    body: `
      <p class="lede"><b>Automatic stabilizers</b> are taxes and transfers that move against the business cycle by themselves, under laws already in place.</p>
      <ul>
        <li><b>Progressive income taxes.</b> As incomes rise, more of each extra dollar is taxed, so tax revenue rises faster than income in a boom and falls faster in a recession.</li>
        <li><b>Transfer payments</b> such as unemployment insurance and food assistance (SNAP): more people qualify in a recession, fewer in a boom.</li>
      </ul>
      <p>In a recession taxes fall and transfers rise, so disposable income, and the spending that depends on it, falls less than output. In a boom the reverse holds spending back. Each round of the multiplier leaks into taxes or comes back as transfers, so the multiplier is smaller and every swing is milder.</p>
      <p>In the figure, a hypothetical cycle: gray is how far real GDP would swing without the stabilizers, black how far it swings with them. As the economy falls below <i>Y</i><sub>F</sub>, taxes collected (red) drop and transfers (blue) rise.</p>
      <p>They act with no decision lag, but they only <b>soften</b> a gap; they do not close it. They also make the budget deficit grow in recessions and shrink in booms without any vote.</p>`,
    cam: { target: [ST.stab - 4.0, -0.4, 0], az: -6, el: 5, dist: 40 }, lit: 'stabilizers', look: {}, scene: 'stab',
    fig: 'Leaning against the cycle',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const eqFacts = q => [['real GDP', `$${q.y.toFixed(0)} bn`], ['price level', q.p.toFixed(1)], ['output gap', `${n0(q.gap)} ($ bn)`]];
const at = (s, key, a, b) => M.eq(a(M.clk(s, key)), b(M.clk(s, key)));
const open = s => at(s, 'open', M.openA, () => 0), shock = s => at(s, 'shock', () => 0, M.shockS), adj = s => at(s, 'adj', M.adjA, M.adjS), fis = s => at(s, 'fis', M.fisA, () => 0);
const lrasPlate = { text: `Long-run aggregate supply: vertical at full-employment output. In the long run wages and prices adjust fully, so output is set by resources and technology, not the price level.`, facts: () => [['Y_F', `$${YF} bn`], ['unemployment', 'at the natural rate']] };
const adPlate = sA => [['shift of AD', `${n0(sA / E.b)} ($ bn)`]];
const srPlate = sS => [['shift of SRAS', `${n0(-sS / E.d)} ($ bn)`]];
export const PLATES = {
  lras: lrasPlate, shlras: lrasPlate, adjlras: lrasPlate, fislras: lrasPlate,
  ad: { text: 'Aggregate demand. It shifts left when spending falls at every price level (lower wealth or confidence, a stronger dollar), right when it rises.', facts: s => adPlate(M.openA(M.clk(s, 'open'))) },
  sras: { text: 'Short-run aggregate supply, unchanged on this page: the shocks here are to demand.', facts: () => [['slope', `${E.d} per $ bn`]] },
  gap: { text: 'The short-run equilibrium (blue) where AD crosses SRAS; red, its distance from full-employment output: the output gap. The blue span on the price axis is the price level’s change from 100.', facts: s => eqFacts(open(s)) },
  adcurve: { text: 'Aggregate demand: the real GDP demanded at each price level. It slopes down because of the wealth, interest-rate and exchange-rate effects.', facts: () => [['at PL 100', `$${M.yOf(100).toFixed(0)} bn`], ['each point of PL', `−$${(1 / E.b).toFixed(0)} bn`]] },
  slide: { text: 'A movement along AD: only the price level has changed. A shift of AD needs a change in spending at every price level.', facts: s => { const p = M.whyP(M.clk(s, 'why')); return [['price level', p.toFixed(1)], ['real GDP demanded', `$${M.yOf(p).toFixed(0)} bn`]]; } },
  spend: { text: 'Real GDP demanded, part by part. G is fixed; C falls with the price level through the wealth effect, I through the interest-rate effect, NX through the exchange-rate effect.', facts: s => { const d = D(M.whyP(M.clk(s, 'why'))); return [['C', d.C.toFixed(0)], ['I', d.I.toFixed(0)], ['G', `${d.G}`], ['NX', d.NX.toFixed(1)]]; } },
  gspend: { text: `The government buys $${M.DG} billion more (red). That is income to someone, who spends ${MPC} of it; and so on, each round ${MPC} of the last. The stack approaches ${M.DG}/(1 − ${MPC}) = ${M.DY_G.toFixed(0)}.`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ['total so far', `$${M.sumG(Math.max(n, 0)).toFixed(1)} bn`], ['multiplier', KS]]; } },
  taxcut: { text: `A tax cut of $${M.DT} billion. Households save ${MPS} of it (gray) and spend ${(M.MPC * M.DT).toFixed(0)}; the rounds then follow as for spending. The stack approaches ${M.DY_T.toFixed(0)}.`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ['total so far', `$${M.sumT(Math.max(n, 0)).toFixed(1)} bn`], ['tax multiplier', KT]]; } },
  balanced: { text: `G and taxes both up $${M.DG} billion: the spending adds ${M.DY_G.toFixed(0)}, the taxes take away ${M.DY_T.toFixed(0)}. Real GDP rises by the change in G: a balanced-budget multiplier of 1.`, facts: () => [['from G', `+${M.DY_G.toFixed(0)}`], ['from taxes', `−${M.DY_T.toFixed(0)}`], ['net', `+${M.DY_BB.toFixed(0)}`]] },
  srcurve: { text: 'Short-run aggregate supply: upward, because nominal wages and some other input prices are fixed for a while.', facts: () => [['slope', `${E.d} per $ bn`], ['at PL 100', `$${YF} bn`]] },
  srlras: lrasPlate,
  srpoint: { text: 'A movement along SRAS: the price level changes while the nominal wage does not, so output changes.', facts: s => { const p = M.srP(M.clk(s, 'sras')); return [['price level', p.toFixed(1)], ['real GDP supplied', `$${M.srY(p).toFixed(0)} bn`]]; } },
  wages: { text: 'What firms sell for (blue) and what they pay their workers (gray). In the short run the wage is stuck, so the real wage, W/P, moves against the price level.', facts: s => { const p = M.srP(M.clk(s, 'sras')); return [['price level', p.toFixed(1)], ['nominal wage', `${M.W0}`], ['real wage', M.realW(p).toFixed(1)]]; } },
  ppc: { text: 'The production possibilities curve. A point on it uses every resource fully, the PPC’s version of output at LRAS.', facts: () => [['on the curve', 'full employment'], ['inside it', 'a recessionary gap']] },
  growth: { text: 'Growth: more labor, capital, human capital, natural resources or better technology push the PPC out and LRAS right together.', facts: s => { const u = M.lrU(M.clk(s, 'lras')); return [['potential output', `$${(YF + (M.YF2 - YF) * u).toFixed(0)} bn`], ['growth', `${(100 * M.GROW * u).toFixed(1)}%`]]; } },
  lrcurve: lrasPlate,
  shad: { text: 'Aggregate demand, unchanged: a supply shock moves the equilibrium along it.', facts: () => [['at PL 100', `$${YF} bn`]] },
  shsras: { text: 'SRAS, shifted by a supply shock: left when costs rise (an oil-price jump), right when they fall.', facts: s => srPlate(M.shockS(M.clk(s, 'shock'))) },
  sheq: { text: 'A negative supply shock: higher price level and lower output, stagflation. A positive one: lower price level and higher output.', facts: s => eqFacts(shock(s)) },
  adjad: { text: 'Aggregate demand: it falls, opening a recessionary gap; later it recovers, opening an inflationary one.', facts: s => adPlate(M.adjA(M.clk(s, 'adj'))) },
  adjsras: { text: 'SRAS moves as nominal wages adjust: right when unemployment is high and wages fall, left when labor is scarce and wages rise. It stops when output is back at full employment.', facts: s => srPlate(M.adjS(M.clk(s, 'adj'))) },
  adjeq: { text: 'The equilibrium. Every adjustment ends on LRAS; only the price level is left changed.', facts: s => eqFacts(adj(s)) },
  fisad: { text: `Aggregate demand, moved by policy: each $1 of G moves it $${KS}. Policy aims to put the equilibrium on LRAS.`, facts: s => adPlate(M.fisA(M.clk(s, 'fis'))) },
  fissras: { text: 'Short-run aggregate supply, unchanged by fiscal policy here.', facts: () => [['slope', `${E.d} per $ bn`]] },
  fiseq: { text: 'The equilibrium and its gap: fiscal policy shifts AD until the gap is closed.', facts: s => eqFacts(fis(s)) },
  gcol: { text: `The change in government purchases. +${M.POLICY_G.toFixed(0)} is expansionary, −${M.POLICY_G.toFixed(0)} contractionary.`, facts: s => [['ΔG', `${n0(M.fisG(M.clk(s, 'fis')))} ($ bn)`], ['now', M.fisPhase(M.clk(s, 'fis'))]] },
  cycle: { text: 'Real GDP over a hypothetical business cycle. Gray: the swings without automatic stabilizers. Black: with them, milder.', facts: () => [['swing without', `±$${M.STAB.amp} bn`], ['swing with', `±$${(M.STAB.amp * M.STAB.damp).toFixed(0)} bn`]] },
  now: { text: 'Where the economy is now in the cycle: its output gap drives the taxes and transfers.', facts: s => [['output gap', `${n0(M.gapAt(M.stabT(M.clk(s, 'stab'))))} ($ bn)`]] },
  stabilizers: { text: 'Taxes collected (red) and transfers paid (blue), as changes from full employment. In a recession taxes fall and transfers rise; in a boom the reverse. No new law is needed.', facts: s => { const g = M.gapAt(M.stabT(M.clk(s, 'stab'))); return [['taxes', `${n1(M.taxes(g) - M.taxes(0))} ($ bn)`], ['transfers', `${n1(M.transfers(g) - M.transfers(0))} ($ bn)`]]; } },
};
