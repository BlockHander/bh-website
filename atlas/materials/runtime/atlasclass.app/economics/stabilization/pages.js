// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economy is hypothetical throughout.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const d = v => `$${n0(v)} billion`;
const pc = (v, n = 0) => `${v.toFixed(n)}%`;
const EC = M.EC, CH = M.CH, R = M.RECESS, B = M.BOOM, P = M.PTS, LF0 = M.LF0, LF1 = M.LF1;
const TAXM = CH.mpc / (1 - CH.mpc);                      // the tax multiplier, in size
const DG = M.AD_SHIFT / M.MULT, DT = M.AD_SHIFT / TAXM;  // the spending rise, or tax cut, that moves AD far enough
const ph = M.philAt(0.25), pl = M.philAt(0.75);           // the swing's two ends
const Q = M.QT, QS = M.qtmAt(0.4);
const D = M.DEBT, SUR = D.def.findIndex(v => v < 0);
const G1 = M.growthOf(0), G2 = M.growthOf(M.LF.bMax), Y20a = M.pathY(0, M.LF.years), Y20b = M.pathY(M.LF.bMax, M.LF.years);
const KMAX = 1 + M.GR.each * M.GR.steps.length;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Long-run consequences of stabilization policies', sub: 'what policy does now, and what it leaves behind',
    body: `
      <p class="lede">Fiscal and monetary policy can pull an economy out of a recession or cool a boom. This chapter follows each policy past the short run, to what it does to inflation, to the national debt and to long-run growth.</p>
      <p>The figure plays one policy as a chain of linked graphs: the money market and investment above, aggregate demand and supply below. A hypothetical economy is in a recession: real GDP is ${d(R.y)}, below its full-employment output of ${d(EC.yf)}. The central bank buys bonds, so the money supply rises (red) and the interest rate falls (blue). Cheaper borrowing raises investment, and aggregate demand moves right until the gap closes.</p>
      <p>Every exam question in this unit is a chain like this one: a cause, a curve that shifts, and its effect on the next graph. Draw each graph, label the axes and curves, and show the direction of every change.</p>
      <p>Then the long run. The <b>Phillips curve</b> trades inflation for unemployment only until expectations catch up. Money growth, in the long run, only raises prices. Deficits add to the <b>national debt</b> and can <b>crowd out</b> the private investment that builds capital, and with it future growth. The last pages ask what makes an economy grow, and what policy can do about it.</p>`,
    cam: { target: [ST.chain - 0.6, 0.5, 0], az: -8, el: 5, dist: 47 }, lit: 'ad', look: {}, scene: 'chain',
    fig: 'One policy, three graphs',
  },
  {
    kicker: '5.1', title: 'Policy actions in the short run', sub: 'from the policy tool to output and the price level',
    body: `
      <p class="lede">In the short run, both fiscal and monetary policy work by shifting <b>aggregate demand</b>.</p>
      <p><b>Expansionary monetary policy</b>, step by step, in the figure:</p>
      <ol>
        <li>The central bank buys government bonds (an <b>open-market purchase</b>). Bank reserves rise and the money supply grows from ${d(CH.m0)} to ${d(CH.m1)}: <i>MS</i> shifts right.</li>
        <li>In the money market the nominal interest rate falls from ${pc(CH.i0)} to ${pc(M.I1)}.</li>
        <li>Investment, which is sensitive to the interest rate, rises from ${d(CH.inv0)} to ${d(M.INV1)}.</li>
        <li>With a marginal propensity to consume of ${CH.mpc}, the spending multiplier is 1/(1 − ${CH.mpc}) = ${M.MULT}, so AD shifts right by ${M.DINV} × ${M.MULT} = ${d(M.AD_SHIFT)}.</li>
        <li>Real GDP rises from ${d(R.y)} to ${d(EC.yf)}, unemployment falls, and the price level rises from ${R.p} to ${EC.p0}.</li>
      </ol>
      <p>Output rises by less than the AD shift (${n0(EC.yf - R.y)}, not ${n0(M.AD_SHIFT)}) because SRAS slopes upward: part of the extra spending goes into higher prices.</p>
      <p>The other tools give the same chain: a lower <b>discount rate</b>, or a lower <b>interest rate on reserves</b>. The Federal Reserve has paid interest on reserves since 2008, and since 2019 it has run an <b>ample-reserves</b> framework: it steers short-term rates mainly through the rates it sets itself, chiefly the interest rate on reserve balances, rather than by changing the quantity of reserves. The <b>reserve requirement</b> has been 0% since March 26, 2020. <b>Contractionary</b> policy (selling bonds, raising those rates) runs every arrow the other way.</p>
      <p><b>Fiscal policy</b> shifts AD directly: more government purchases (<i>G</i>), lower taxes or more transfers raise it; the opposite lowers it.</p>`,
    cam: { target: [ST.chain - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'ms', look: {}, scene: 'chain',
    fig: 'Money, interest, investment, output',
  },
  {
    kicker: '5.1', title: 'Closing a gap', sub: 'which policy, how much, and how fast',
    body: `
      <p class="lede">Policy is chosen by the gap: expansionary for a recessionary gap, contractionary for an inflationary one.</p>
      <p>On the left, output is ${d(R.y)}, below full employment at ${d(EC.yf)}: a <b>recessionary gap</b> of ${d(EC.yf - R.y)}, with unemployment above its natural rate. Closing it takes an AD shift of ${d(M.AD_SHIFT)}, more than the gap, because the price level rises along the way. With MPC ${CH.mpc}, that is ${d(DG)} more government purchases (× ${M.MULT}), or a tax cut of ${d(DT)} (× ${TAXM}, the tax multiplier, which is smaller because part of a tax cut is saved).</p>
      <p>On the right, output is ${d(B.y)}: an <b>inflationary gap</b>. Contractionary policy (lower <i>G</i>, higher taxes, an open-market sale) moves AD left, and the price level falls from ${B.p} to ${EC.p0}.</p>
      <p><b>Policy mixes.</b> The two can be combined. Both expansionary: AD rises for certain, but the interest rate is uncertain (fiscal expansion raises money demand and the rate; monetary expansion lowers it). Expansionary fiscal with contractionary monetary: the interest rate rises for certain, and AD’s change is uncertain.</p>
      <p><b>Lags.</b> Policy acts late. It takes time to see a problem in the data (a <b>recognition lag</b>), to decide and pass a policy (Congress is slow; the Federal Open Market Committee meets eight times a year), and for spending to respond. A stimulus that arrives after the economy has recovered pushes it into an inflationary gap. <b>Automatic stabilizers</b> (income taxes, unemployment insurance) act with no decision lag.</p>`,
    cam: { target: [ST.gap - 0.4, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'gapL', look: {}, scene: 'gap',
    fig: 'Moving AD to full employment',
  },
  {
    kicker: '5.2', title: 'The Phillips curve', sub: 'the short-run trade-off between inflation and unemployment',
    body: `
      <p class="lede">The <b>short-run Phillips curve</b> (SRPC) shows a negative relationship between the inflation rate and the unemployment rate.</p>
      <p>It is the AD–AS model seen another way. On the left, AD swings right and left along an unmoved SRAS. On the right, the same economy is plotted as unemployment against inflation.</p>
      <ul>
        <li>AD moves right: real GDP rises to ${d(ph.y)}, firms hire, unemployment falls to ${pc(ph.u, 1)}, and prices rise faster: inflation ${pc(ph.pi, 1)}. A move <b>up and left along</b> the SRPC.</li>
        <li>AD moves left: output ${d(pl.y)}, unemployment ${pc(pl.u, 1)}, inflation ${pc(pl.pi, 1)}. A move <b>down and right along</b> it.</li>
      </ul>
      <p>So a <b>change in AD is a movement along the SRPC</b>. Expansionary policy buys lower unemployment with higher inflation, in the short run.</p>
      <p>The <b>long-run Phillips curve</b> (LRPC) is vertical at the <b>natural rate of unemployment</b>, here ${pc(EC.un)}: frictional plus structural unemployment, the rate at full-employment output. It is the LRAS of this graph. Where the SRPC crosses it, inflation equals the inflation people expect (${pc(EC.pe)} here).</p>
      <p>On the exam, label the axes (unemployment rate, inflation rate), the curves (SRPC, LRPC) and the natural rate on the horizontal axis.</p>`,
    cam: { target: [ST.phil - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'philSRPC', look: {}, scene: 'phil',
    fig: 'AD moves; the economy slides along the SRPC',
  },
  {
    kicker: '5.2', title: 'Expectations and the long run', sub: 'why the trade-off does not last',
    body: `
      <p class="lede">The SRPC shifts when <b>expected inflation</b> changes, or when aggregate supply is shocked. In the long run the economy returns to the natural rate, at whatever inflation people have come to expect.</p>
      <p>The figure plays four steps, the same on both graphs:</p>
      ${tbl(['', 'real GDP', 'price level', 'unemployment', 'inflation'], Object.entries(P).map(([k, q]) => [k, d(q.y).replace(' billion', ' bn'), q.p, pc(q.u), pc(q.pi)]))}
      <ul>
        <li><b>A → B</b>: expansionary policy moves AD right. Along SRPC<sub>1</sub> unemployment falls to ${pc(P.B.u)} and inflation rises to ${pc(P.B.pi)}.</li>
        <li><b>B → C</b>: workers come to expect ${pc(M.EXP.pe1)} inflation and win higher nominal wages. SRAS shifts left, back to full employment at a higher price level; the SRPC shifts up (right) to SRPC<sub>2</sub>. Unemployment is back at ${pc(EC.un)}, inflation stays ${pc(P.C.pi)}.</li>
        <li><b>C → D</b>: contractionary policy moves AD back. Along SRPC<sub>2</sub> unemployment rises to ${pc(P.D.u)} while inflation falls to ${pc(P.D.pi)}: <b>disinflation</b> costs a recession.</li>
        <li><b>D → A</b>: expectations fall, SRAS shifts right, the SRPC shifts back down.</li>
      </ul>
      <p>So the LRPC is vertical: in the long run, policy that shifts AD changes only inflation, not unemployment.</p>
      <p>A <b>negative supply shock</b> (a jump in oil prices) shifts SRAS left and the SRPC right: higher inflation and higher unemployment at once, <b>stagflation</b>, as in the oil shocks of 1973–74 and 1978–79. A change in the natural rate itself (better job matching, say) shifts the LRPC.</p>`,
    cam: { target: [ST.expect - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'expectSRPC', look: {}, scene: 'expect',
    fig: 'A → B → C → D → A',
  },
  {
    kicker: '5.3', title: 'Money growth and inflation', sub: 'the quantity theory of money',
    body: `
      <p class="lede">In the long run, inflation is caused by the money supply growing faster than real output.</p>
      <div class="eq">${tex(String.raw`M \times V = P \times Q`)}</div>
      <p><i>M</i> is the money supply; <i>V</i>, the <b>velocity of money</b>, is how many times a year each dollar is spent on final goods; <i>P</i> is the price level; <i>Q</i> is real output, so <i>P</i> × <i>Q</i> is nominal GDP. The equation is true by definition: velocity is measured as nominal GDP ÷ <i>M</i>. In a hypothetical economy, ${d(Q.m0)} of money and nominal GDP of ${d(Q.m0 * Q.v)} give <i>V</i> = ${Q.v}.</p>
      <p>The <b>quantity theory of money</b> adds two assumptions: velocity is stable, and in the long run real output is set by real things (labor, capital, technology) at full employment, not by money. Then <i>P</i> must move with <i>M</i>.</p>
      <p>In the figure the money supply doubles to ${d(2 * Q.m0)}. The blue slab (<i>M</i> × <i>V</i>) doubles in area, so the red one (<i>P</i> × <i>Q</i>) must too. For a while output rises above potential (${d(QS.q)}, price level ${QS.p.toFixed(2)}): money is not neutral in the short run. Then output returns to ${d(Q.q0)} and only the price level has changed: from ${Q.p0.toFixed(2)} to ${(2 * Q.p0).toFixed(2)}.</p>
      <p>That is <b>long-run money neutrality</b>: changes in the money supply change nominal variables (prices, nominal wages, nominal GDP) but not real ones (real GDP, unemployment, the real interest rate).</p>`,
    cam: { target: [ST.qtm - 2.0, 0.6, 0], az: -8, el: 7, dist: 40 }, lit: 'pq', look: {}, scene: 'qtm',
    fig: 'Double M, and in the long run P doubles',
  },
  {
    kicker: '5.3', title: 'Money growth, in rates', sub: 'from the quantity theory to the inflation rate',
    body: `
      <p class="lede">Written in growth rates, the quantity equation says what inflation a given rate of money growth will bring.</p>
      <div class="eq">${tex(String.raw`\%\Delta M + \%\Delta V \approx \%\Delta P + \%\Delta Y`)}</div>
      <p>The bars on the right: if the money supply grows ${pc(M.RATES.m)} a year, velocity is constant (${pc(M.RATES.v)}) and real GDP grows ${pc(M.RATES.y)}, then inflation is about ${M.RATES.m} + ${M.RATES.v} − ${M.RATES.y} = ${pc(M.RATES.p)}. Money growth in line with real growth keeps prices roughly stable; money growth beyond it is inflation.</p>
      <p><b>Hyperinflation</b>, inflation of hundreds or thousands of percent a year, has always come with a government printing money to pay for its spending when it cannot tax or borrow enough.</p>
      <p>Expected inflation enters interest rates too: the nominal interest rate is about the real rate plus expected inflation. In the long run faster money growth means higher nominal interest rates, not lower ones; the short-run fall in rates (5.1) does not last.</p>
      <p>Two cautions. Velocity is not fixed in practice; it changes with financial technology and with interest rates, so the link between money and prices is loose from year to year. The theory is about the long run.</p>`,
    cam: { target: [ST.qtm + 3.0, 0.4, 0], az: 3, el: 4, dist: 44 }, lit: 'rates', look: {}, scene: 'qtm',
    fig: 'Money growth less output growth',
  },
  {
    kicker: '5.4', title: 'Government deficits and the national debt', sub: 'a flow, and the stock it fills',
    body: `
      <p class="lede">A <b>budget deficit</b> is the amount by which a government’s spending exceeds its tax revenue in one year. The <b>national debt</b> is the total it owes: all past deficits, less any surpluses.</p>
      ${tbl(['', 'one year', 'over time'], [['deficit or surplus', 'a <b>flow</b>: per year', 'adds to or subtracts from the debt'], ['national debt', 'a <b>stock</b>: at a moment', 'the accumulation of borrowing']])}
      <p>In the figure a hypothetical government starts with a debt of ${d(D.d0)}. Each year’s deficit is a red block poured into the tank; in year ${SUR + 1} it runs a <b>surplus</b> of ${d(-D.def[SUR])} (blue), and the debt falls. After ${D.def.length} years the debt is ${d(M.DEBT_END)}: ${d(D.d0)} plus the sum of the deficits less the surplus.</p>
      <p>A deficit is financed by borrowing: the Treasury sells bonds (Treasury securities) to the public, to banks, to foreign buyers. The debt is those bonds outstanding, and it carries <b>interest</b>, which is itself government spending. Note: the U.S. federal government last ran a surplus in 2001 and has run a deficit every year since.</p>
      <p>Deficits widen in recessions without any new law: tax revenue falls and transfers rise (automatic stabilizers). A <b>structural</b> deficit, one that remains at full employment, is the kind that keeps the debt rising faster than the economy. What matters for the burden is the debt compared with the economy that must carry it, the debt-to-GDP ratio, and what the borrowing paid for.</p>`,
    cam: { target: [ST.debt - 1.8, 0.6, 0], az: -4, el: 5, dist: 38 }, lit: 'stock', look: {}, scene: 'debt',
    fig: 'Deficits fill the debt',
  },
  {
    kicker: '5.5', title: 'Crowding out', sub: 'government borrowing and the real interest rate',
    body: `
      <p class="lede"><b>Crowding out</b>: government borrowing raises the real interest rate, and private investment falls.</p>
      <p>The government finances its deficit in the <b>market for loanable funds</b>. In the figure it borrows ${d(M.LF.bMax)}:</p>
      <ol>
        <li>The demand for loanable funds shifts right by ${d(M.LF.bMax)} (top left).</li>
        <li>The real interest rate rises from ${pc(LF0.r, 1)} to ${pc(LF1.r, 1)} (blue).</li>
        <li>The quantity of funds lent rises from ${d(LF0.q)} to ${d(LF1.q)}: the higher rate draws out more saving.</li>
        <li>But private borrowers, facing the higher rate, cut back: private investment falls from ${d(LF0.inv)} to ${d(LF1.inv)} (top right). ${d(LF0.inv - LF1.inv)} of investment is crowded out.</li>
      </ol>
      <p>The same result is often drawn another way: a deficit is negative public saving, so national saving falls and the <b>supply</b> of loanable funds shifts left. Either graph shows a higher real interest rate and less private investment; draw whichever the question describes and be consistent.</p>
      <p>A rise in the real interest rate also draws foreign funds in, which appreciates the currency and reduces net exports (Chapter 6).</p>
      <p>Crowding out partly offsets an expansionary fiscal policy: the AD shift is smaller than the multiplier alone would give. It is small in a deep recession, when private borrowing is weak and saving is idle; it is largest near full employment.</p>`,
    cam: { target: [ST.crowd - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'lf', look: {}, scene: 'crowd',
    fig: 'Borrowing raises the real rate',
  },
  {
    kicker: '5.5', title: 'The long-run cost of crowding out', sub: 'less capital, slower growth',
    body: `
      <p class="lede">Investment is what builds the capital stock. Crowding out today means less capital, and less output, later.</p>
      <p>Follow the chain to its end: a deficit → higher real interest rate → less private investment → a smaller stock of physical capital → slower growth of potential output: LRAS shifts right more slowly than it would have.</p>
      <p>The lower graph is illustrative. Without the deficit, potential output grows ${pc(G1, 1)} a year and reaches ${d(Y20a)} after ${M.LF.years} years. If the ${d(LF0.inv - LF1.inv)} of crowded-out investment slows growth to ${pc(G2, 1)}, it reaches ${d(Y20b)}: ${d(Y20a - Y20b)} less, every year from then on. Small differences in growth rates compound (5.6).</p>
      <p>Three things can change that verdict:</p>
      <ul>
        <li><b>What the borrowing buys.</b> Spending on public capital (roads, research) or human capital (education) can raise productivity enough to outweigh the private capital lost.</li>
        <li><b>The state of the economy.</b> With idle resources, crowding out is small; borrowing can raise output without displacing much investment.</li>
        <li><b>The interest burden.</b> A larger debt means larger interest payments, which future taxpayers fund, and which leave less room in future budgets.</li>
      </ul>`,
    cam: { target: [ST.crowd - 0.6, 0.4, 0], az: 3, el: 3, dist: 47 }, lit: 'paths', look: {}, scene: 'crowd',
    fig: 'Less investment, a lower path',
  },
  {
    kicker: '5.6', title: 'Economic growth', sub: 'more capacity: the PPC and LRAS move out',
    body: `
      <p class="lede"><b>Economic growth</b> is a sustained rise in real GDP per person, as the economy’s capacity to produce increases.</p>
      <p>Its sources are the economy’s resources and how well it uses them:</p>
      <ul>
        <li><b>Physical capital</b>: machines, buildings, roads, the tools workers use.</li>
        <li><b>Human capital</b>: the knowledge and skills of workers, from education and training.</li>
        <li><b>Technology</b>: better ways of combining inputs, from research and invention.</li>
        <li>Also natural resources, and the size of the labor force.</li>
      </ul>
      <p><b>Productivity</b>, output per worker (or per hour worked), is the key: more capital per worker, more skill and better technology all raise it, and it is what lets real GDP per person grow.</p>
      <p>Growth shows on two graphs. The <b>production possibilities curve</b> shifts outward. <b>LRAS shifts right</b>: in the figure, each of the three sources adds ${pc(100 * M.GR.each)} of capacity, and potential output goes from ${d(EC.yf)} to ${d(EC.yf * KMAX)}.</p>
      <p>Keep growth and the business cycle apart. A recovery from a recession moves the economy from inside the PPC to its edge, and back toward LRAS; growth moves the PPC and LRAS themselves.</p>
      <p>Choices made now drive growth: an economy that produces more capital goods today (a point higher on its PPC) gives up consumption now and has a PPC further out later.</p>`,
    cam: { target: [ST.growth - 0.6, -0.9, 0], az: -3, el: 4, dist: 44 }, lit: 'ppc', look: {}, scene: 'growth',
    fig: 'The PPC and LRAS move out',
  },
  {
    kicker: '5.6', title: 'Growth rates compound', sub: 'the rule of 70',
    body: `
      <p class="lede">Growth compounds: each year’s growth is applied to a larger base. Small differences in growth rates become large differences in living standards.</p>
      <p>The <b>growth rate</b> of real GDP per person is its percentage change from one year to the next. Real GDP per person grows at roughly the growth rate of real GDP minus the growth rate of the population.</p>
      <p>The <b>rule of 70</b> estimates how long a quantity takes to double:</p>
      <div class="eq">${tex(String.raw`\text{years to double} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      ${tbl(['growth a year', 'rule of 70', 'exactly', `after ${M.R70.years} years`], M.R70.g.map(g => [pc(g, g % 1 ? 1 : 0), `${M.rule70(g).toFixed(0)} years`, `${M.doubling(g).toFixed(1)} years`, `× ${((1 + g / 100) ** M.R70.years).toFixed(1)}`]))}
      <p>The figure draws all three over ${M.R70.years} years, a ball at each doubling. At ${pc(M.R70.g[0])}, real GDP per person doubles once in a lifetime; at ${pc(M.R70.g[2], 1)}, it doubles three times and more.</p>
      <p>The rule also works for anything else growing at a steady rate: prices at a steady inflation rate (at 7%, the price level doubles in about ${M.rule70(7).toFixed(0)} years), or savings at a steady interest rate.</p>`,
    cam: { target: [ST.rule70 - 0.4, 0.2, 0], az: -2, el: 3, dist: 29 }, lit: 'fast', look: {}, scene: 'rule70',
    fig: 'Doubling, and doubling again',
  },
  {
    kicker: '5.7', title: 'Public policy and economic growth', sub: 'policies that raise capacity',
    body: `
      <p class="lede">Policies that raise productivity, or the incentives to work, save and invest, shift LRAS to the right. They are often called <b>supply-side</b> policies.</p>
      <ul>
        <li><b>Investment in human capital</b>: public education, job training, student aid.</li>
        <li><b>Infrastructure</b>: roads, ports, broadband, power grids: public capital that makes private capital more productive.</li>
        <li><b>Research and development</b>: public research, and subsidies or tax credits for private research.</li>
        <li><b>Incentives to save and invest</b>: lower taxes on saving or investment, an <b>investment tax credit</b>; lower marginal tax rates on income, to raise the reward for working (how large these effects are is debated).</li>
        <li><b>Institutions</b>: secure property rights, enforceable contracts and stable rules, which make long-term investment worthwhile.</li>
      </ul>
      <p>Such policies act on both sides of the model. In the figure, the spending itself raises AD first (blue): output rises to ${d(M.POL1.y)} and the price level to ${M.POL1.p}, above full employment. As the new capital, skills and technology come into use, LRAS and SRAS shift right by ${d(M.POL.dyf)}, and the economy settles at ${d(M.POL2.y)} with the price level back at ${M.POL2.p}.</p>
      <p>That is the contrast with demand-side policy: shifting only AD raises output in the short run and only prices in the long run. Shifting LRAS raises output for good, and can do it without inflation.</p>
      <p>Policies cost something: taxes to pay for them now, or borrowing that may crowd out private investment (5.5). Whether a policy raises growth on balance depends on how productive the thing it pays for is.</p>`,
    cam: { target: [ST.policy - 0.3, 0.3, 0], az: -3, el: 3, dist: 34 }, lit: 'polAS', look: {}, scene: 'policy',
    fig: 'Demand first, then capacity',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ch = s => M.chainAt(M.uOf(s, 'chain'));
const ex = s => M.expectAt(M.uOf(s, 'expect'));
const pp = s => M.philAt(M.uOf(s, 'phil'));
const cr = s => M.crowdAt(M.uOf(s, 'crowd'));
const qt = s => M.qtmAt(M.uOf(s, 'qtm'));
const db = s => M.debtAt(M.uOf(s, 'debt'));
const gr = s => M.growthAt(M.uOf(s, 'growth'));
const po = s => M.policyAt(M.uOf(s, 'policy'));
const gp = s => M.gapAt(M.uOf(s, 'gap'));
const eqFacts = q => [['real GDP', d(q.y)], ['price level', q.p.toFixed(1)], ['output gap', d(q.y - EC.yf)]];
const ppFacts = p => [['unemployment', pc(p.u, 1)], ['inflation', pc(p.pi, 1)], ['expected inflation', pc(p.pe, 1)]];
const asText = 'SRAS slopes up: with nominal wages fixed for a while, higher prices make more output profitable. LRAS is vertical at full-employment output: in the long run, output is set by resources and technology.';
export const PLATES = {
  ms: { text: 'The money supply, set by the central bank. An open-market purchase of bonds adds reserves to banks, and the money supply rises: MS shifts right.', facts: s => { const c = ch(s); return [['money supply', d(c.m)], ['interest rate', pc(c.i, 2)]]; } },
  md: { text: 'Money demand: the quantity of money people want to hold. A higher nominal interest rate makes holding money costlier, so less is held.', facts: () => [['at ' + d(CH.m0), pc(CH.i0)], ['at ' + d(CH.m1), pc(M.I1)]] },
  inv: { text: 'Investment demand: firms invest in projects that earn more than the interest rate. A lower rate makes more projects worth it.', facts: s => { const c = ch(s); return [['rate faced', pc(c.ib, 2)], ['investment', d(c.inv)], ['change', d(c.inv - CH.inv0)]]; } },
  rate: { text: 'The interest rate set in the money market is the rate firms face when they borrow to invest: it carries monetary policy to spending.', facts: s => [['interest rate', pc(ch(s).i, 2)]] },
  ad: { text: 'Aggregate demand. More investment, multiplied through consumption, shifts AD right by the change in spending times the multiplier.', facts: s => { const c = ch(s); return [['multiplier', `${M.MULT}`], ['full shift', d(M.AD_SHIFT)], ...eqFacts(c)]; } },
  as1: { text: asText, facts: () => [['full-employment output', d(EC.yf)]] },
  gapL: { text: 'A recessionary gap: output below full employment. Expansionary fiscal or monetary policy shifts AD right.', facts: s => eqFacts(gp(s).left) },
  gapLS: { text: asText, facts: () => [['full-employment output', d(EC.yf)]] },
  gapR: { text: 'An inflationary gap: output above full employment, prices rising. Contractionary policy shifts AD left.', facts: s => eqFacts(gp(s).right) },
  gapRS: { text: asText, facts: () => [['full-employment output', d(EC.yf)]] },
  philAD: { text: 'AD swinging right and left: what expansionary and contractionary policy do in the short run.', facts: s => eqFacts(pp(s)) },
  philAS: { text: asText, facts: () => [['full-employment output', d(EC.yf)]] },
  philSRPC: { text: 'The short-run Phillips curve, for a given expected inflation rate. Changes in AD move the economy along it.', facts: s => ppFacts(pp(s)) },
  philLRPC: { text: 'The long-run Phillips curve: vertical at the natural rate of unemployment, where the economy is at full-employment output.', facts: () => [['natural rate', pc(EC.un)]] },
  expectAD: { text: 'AD: right from A to B, back from C to D.', facts: s => [['point', ex(s).at], ...eqFacts(ex(s))] },
  expectAS: { text: 'SRAS shifts left as workers and firms come to expect higher prices (B → C), and back right as expectations fall (D → A). The gray line is where it started.', facts: s => [['point', ex(s).at], ['price level', ex(s).p.toFixed(1)]] },
  expectSRPC: { text: 'The SRPC shifts up when expected inflation rises and down when it falls. It crosses the LRPC at the expected inflation rate.', facts: s => [['point', ex(s).at], ...ppFacts(ex(s))] },
  expectLRPC: { text: 'Vertical at the natural rate: in the long run, unemployment returns here whatever the inflation rate.', facts: () => [['natural rate', pc(EC.un)]] },
  mv: { text: 'Money times velocity: the total spent on final goods in a year. Width M, height V.', facts: s => { const q = qt(s); return [['M', d(q.m)], ['V', `${q.v}`], ['M × V', d(q.m * q.v)]]; } },
  pq: { text: 'The price level times real output: nominal GDP. Width Q, height P. Its area always equals M × V.', facts: s => { const q = qt(s); return [['P', q.p.toFixed(3)], ['Q', d(q.q)], ['P × Q', d(q.p * q.q)]]; } },
  rates: { text: 'The quantity equation in growth rates: %ΔM + %ΔV ≈ %ΔP + %ΔY.', facts: () => [['money growth', pc(M.RATES.m)], ['velocity', pc(M.RATES.v)], ['real growth', pc(M.RATES.y)], ['inflation', pc(M.RATES.p)]] },
  flow: { text: 'Each year’s budget balance: a deficit (spending over revenue) or, in one year, a surplus. A flow, measured per year.', facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], [D.def[a.k] > 0 ? 'deficit' : 'surplus', d(Math.abs(D.def[a.k]))]] : [['deficits, all years', d(D.def.filter(v => v > 0).reduce((x, y) => x + y, 0))], ['surplus', d(-D.def[SUR])]]; } },
  stock: { text: 'The national debt: the stock of government bonds outstanding, the sum of past deficits less surpluses.', facts: s => [['debt now', d(db(s).debt)], ['at the start', d(D.d0)], ['after 8 years', d(M.DEBT_END)]] },
  year: { text: 'This year’s borrowing, added to the debt. A surplus pays some of it back.', facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], ['balance', d(-D.def[a.k])]] : [['', 'all years in']]; } },
  lf: { text: 'Demand for loanable funds: private borrowers, plus the government when it runs a deficit. Its borrowing shifts demand right.', facts: s => { const c = cr(s); return [['government borrowing', d(c.b)], ['real interest rate', pc(c.r, 2)], ['funds lent', d(c.q)]]; } },
  lfS: { text: 'The supply of loanable funds: saving. More is saved and lent at a higher real interest rate.', facts: s => [['saving', d(cr(s).saving)]] },
  pinv: { text: 'Private investment demand. At the higher real rate firms borrow less: investment is crowded out.', facts: s => { const c = cr(s); return [['private investment', d(c.inv)], ['crowded out', d(LF0.inv - c.inv)]]; } },
  rrate: { text: 'The real interest rate, the same for every borrower in the market.', facts: s => [['real rate', pc(cr(s).r, 2)]] },
  paths: { text: 'Potential output over 20 years, illustrative: gray without the deficit, red with the investment it crowds out.', facts: s => { const c = cr(s); return [['growth', pc(M.growthOf(c.b), 2)], [`after ${M.LF.years} years`, d(M.pathY(c.b, M.LF.years))], ['without the deficit', d(Y20a)]]; } },
  ppc: { text: 'The production possibilities curve: the most the economy can make of capital and consumer goods. Growth pushes it out.', facts: s => [['capacity', `× ${gr(s).k.toFixed(2)}`]] },
  sources: { text: 'Three sources of growth, added one after another: physical capital, human capital, technology.', facts: s => M.GR.steps.map((n, i) => [n, `+${(100 * M.GR.each * gr(s).st[i]).toFixed(0)}%`]) },
  lras: { text: 'Long-run aggregate supply, vertical at potential output. Growth shifts it right.', facts: s => [['potential output', d(EC.yf * gr(s).k)]] },
  slow: { text: `Growth of ${M.R70.g[0]}% a year: doubles in about ${M.rule70(M.R70.g[0]).toFixed(0)} years.`, facts: () => [['exactly', `${M.doubling(M.R70.g[0]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[0] / 100) ** M.R70.years).toFixed(2)}`]] },
  mid: { text: `Growth of ${M.R70.g[1]}% a year: doubles in about ${M.rule70(M.R70.g[1]).toFixed(0)} years.`, facts: () => [['exactly', `${M.doubling(M.R70.g[1]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[1] / 100) ** M.R70.years).toFixed(2)}`]] },
  fast: { text: `Growth of ${M.R70.g[2]}% a year: doubles in about ${M.rule70(M.R70.g[2]).toFixed(0)} years.`, facts: () => [['exactly', `${M.doubling(M.R70.g[2]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[2] / 100) ** M.R70.years).toFixed(2)}`]] },
  cursor: { text: 'The years so far: each curve is real GDP per person, as a multiple of where it started.', facts: s => { const t = M.r70At(M.uOf(s, 'rule70')); return [['year', t.toFixed(0)], ...M.R70.g.map(g => [`${g}%`, `× ${((1 + g / 100) ** t).toFixed(2)}`])]; } },
  polAD: { text: 'AD, raised first by the spending on roads, schools and research.', facts: s => eqFacts(po(s)) },
  polAS: { text: 'LRAS and SRAS, shifted right as the new capital, skills and technology raise capacity. The gray lines are where they started.', facts: s => { const p = po(s); return [['potential output', d(p.yf)], ['real GDP', d(p.y)], ['price level', p.p.toFixed(1)]]; } },
};
