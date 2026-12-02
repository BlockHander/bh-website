// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 1.33
const usd = v => `$${v.toFixed(2)}`, $ = v => `$${g(v)}`;
const pc = v => `${g(Math.abs(v) * 100).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E0 = M.E0, MK = M.MK, G = M.GRP;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cam2 = (key, az = -3, el = 3) => ({ target: [ST[key], 0.2, 0], az, el, dist: 37 });

const sumP = [2, 4, 6, 8];
const sumTable = tbl(['price', ...sumP.map(usd)], [[G[0].name, ...sumP.map(p => M.qg(0, p))], [G[1].name, ...sumP.map(p => M.qg(1, p))], ['market', ...sumP.map(p => M.qd(p))]]);
const supP = [2, 3, 4, 5, 6];
const supTable = tbl(['price', ...supP.map(usd)], [['quantity supplied', ...supP.map(p => M.qs(p))]]);
const trP = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const trTable = tbl(['<i>P</i>', ...trP.map(p => `$${p}`)], [['<i>Q</i><sub>d</sub>', ...trP.map(p => M.qd(p))], ['TR', ...trP.map(p => M.TR(p))]]);
const [[a1, a2], [m1, m2], [b1, b2]] = M.PED.cases;
const UP = M.UP, CE = M.CEIL, FL = M.FLOOR, TX = M.TX, SB = M.SB, QT = M.QT, FR = M.FREE, TF = M.TARIFF, EX = M.EXPORT;
const tariffP = M.TRD.pw + M.TRD.tariff;
const dwlMake = (tariffP - M.TRD.pw) * (M.qs(tariffP) - M.qs(M.TRD.pw)) / 2, dwlBuy = (tariffP - M.TRD.pw) * (M.qd(M.TRD.pw) - M.qd(tariffP)) / 2;
const incTable = tbl(['good', `quantity demanded when income rises ${M.INC.dI}%`, 'income elasticity', ''], M.INC.goods.map(([n, q], i) => [n, `${q > 0 ? '+' : '−'}${Math.abs(q)}%`, g(M.INC_E[i]).toString().replace('-', '−'), M.INC_E[i] < 0 ? 'inferior' : M.INC_E[i] > 1 ? 'normal, a luxury' : 'normal, a necessity']));
const crossTable = tbl(['good', `quantity demanded when ${M.CROSS.of} rises ${M.CROSS.dP}%`, 'cross-price elasticity', ''], M.CROSS.goods.map(([n, q], i) => [n, q ? `${q > 0 ? '+' : '−'}${Math.abs(q)}%` : '0%', g(M.CROSS_E[i]).toString().replace('-', '−'), M.CROSS_E[i] > 0 ? 'substitute' : M.CROSS_E[i] < 0 ? 'complement' : 'unrelated']));
const surpTable = (rows) => tbl(['', 'consumer surplus', 'producer surplus', 'government', 'deadweight loss'], rows.map(r => r.map((c, i) => i ? (typeof c === 'number' ? `$${g(c)}` : c) : c)));

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Supply and demand', sub: 'prices, elasticity and surplus',
    body: `
      <p class="lede">A market price is set by no one, and yet it answers who gets the good and who makes it.</p>
      <p>The figure is a hypothetical market for pizza slices in a college town: the price in dollars a slice, the quantity in thousands of slices a week. Buyers’ demand slopes down, sellers’ supply slopes up, and they cross at ${usd(E0.P)} and ${E0.Q} thousand slices.</p>
      <p>Walk along the slices from the first to the ${E0.Q} thousandth. Each was worth more to some buyer than the ${usd(E0.P)} paid (red: <b>consumer surplus</b>), and cost some seller less to make than the ${usd(E0.P)} received (blue: <b>producer surplus</b>). The two areas are what the market is worth to the people in it.</p>
      <p>This chapter builds that picture and then uses it: how far buyers and sellers respond to a price (<b>elasticity</b>), what moves the equilibrium, and what taxes, price controls, subsidies, quotas and tariffs do to the two areas. Most of the answers come down to one shape: a triangle of <b>deadweight loss</b>.</p>
      <p>This is Unit 2 of AP Microeconomics, 20–25% of the multiple-choice section, and the graph on which most free-response questions are drawn.</p>`,
    cam: cam1('surplus', -14, 8), lit: 'cs', look: {}, scene: 'surplus',
    fig: 'What the market is worth',
  },
  {
    kicker: '2.1', title: 'Demand', sub: 'the law of demand, and market demand',
    body: `
      <p class="lede"><b>Demand</b> is the quantity buyers are willing and able to buy at each price, other things equal. The <b>law of demand</b>: a change in a good’s own price changes the quantity demanded the opposite way.</p>
      <p>Buyers respond to <b>incentives</b>, such as prices, within <b>constraints</b>: their income, their time, and the law and regulations. And markets need <b>property rights</b>: no one pays for a slice the seller has no right to sell, or a buyer no right to keep.</p>
      <p>Why the demand curve slopes down:</p>
      <ul>
        <li><b>Substitution effect</b>: a dearer slice makes burgers and sandwiches relatively cheaper, so buyers switch.</li>
        <li><b>Income effect</b>: a dearer slice makes the same income buy less.</li>
        <li><b>Diminishing marginal utility</b>: each extra slice adds less satisfaction than the last, so a buyer pays less for more. That is why the demand curve is also a <b>marginal benefit</b> curve.</li>
      </ul>
      <p>A change in price moves buyers <b>along</b> the curve: a change in quantity demanded, never a shift.</p>
      <p><b>Market demand</b> is the sum of every buyer’s demand: at each price, add the quantities across. The figure adds two groups (red and blue) at each price:</p>
      ${sumTable}`,
    cam: cam1('demand'), lit: 'sum', look: {}, scene: 'demand',
    fig: 'Market demand, added across',
  },
  {
    kicker: '2.1', title: 'Shifts in demand', sub: 'the determinants of demand',
    body: `
      <p class="lede">A change in anything but the good’s own price shifts the whole demand curve: an <b>increase in demand</b> (right) or a <b>decrease</b> (left).</p>
      <p>The <b>determinants of demand</b>:</p>
      <ul>
        <li><b>Tastes</b> and preferences.</li>
        <li><b>Income</b>: more income raises demand for a <b>normal good</b> and lowers it for an <b>inferior good</b> (store brands, bus rides).</li>
        <li><b>Prices of related goods</b>: a dearer <b>substitute</b> raises demand; a dearer <b>complement</b> lowers it.</li>
        <li><b>Expectations</b> of future prices or income.</li>
        <li><b>Number of buyers</b>.</li>
      </ul>
      <p>In the figure the price stays at ${usd(E0.P)} while the curve moves ${M.DSH.by} thousand slices one way or the other: the quantity demanded at ${usd(E0.P)} goes from ${E0.Q} to ${M.qd(E0.P, M.DSH.by)} or to ${M.qd(E0.P, -M.DSH.by)}. The figure names the cause each time.</p>
      <p>‘Demand’ is the whole curve; ‘quantity demanded’ is one point on it. Keep them apart in every answer: a determinant changes demand; the price changes quantity demanded.</p>`,
    cam: cam1('dshift'), lit: 'd1', look: {}, scene: 'dshift',
    fig: 'The curve itself moves',
  },
  {
    kicker: '2.2', title: 'Supply', sub: 'the law of supply, and what shifts it',
    body: `
      <p class="lede"><b>Supply</b> is the quantity sellers are willing and able to sell at each price. The <b>law of supply</b>: a change in own price changes quantity supplied the same way, a movement along the supply curve.</p>
      ${supTable}
      <p>A higher price makes more output worth producing, even as each extra slice costs more to make. <b>Market supply</b> is the sum of every seller’s supply at each price, added across like demand, and it slopes up.</p>
      <p>Sellers respond to incentives and technology. The <b>determinants of supply</b> shift the curve:</p>
      <ul>
        <li><b>Input prices</b>: dearer cheese or higher wages shift supply left.</li>
        <li><b>Technology</b> and productivity: a faster oven shifts it right.</li>
        <li><b>Number of sellers</b>.</li>
        <li><b>Taxes and subsidies</b> on each unit, and regulation (2.8).</li>
        <li><b>Prices of other goods</b> the seller could make with the same resources.</li>
        <li><b>Expectations</b> of future prices.</li>
      </ul>
      <p>In the figure the price moves first (along S), then the curve shifts ${M.SUP.shift} thousand slices each way at ${usd(E0.P)}. An increase in supply is a shift right, which on the graph also looks like a shift down: each quantity is offered at a lower price.</p>`,
    cam: cam1('supply'), lit: 's1', look: {}, scene: 'supply',
    fig: 'Along, then shifted',
  },
  {
    kicker: '2.3', title: 'Price elasticity of demand', sub: 'the midpoint formula',
    body: `
      <p class="lede"><b>Price elasticity of demand</b> measures how strongly quantity demanded responds to price: the percentage change in quantity demanded divided by the percentage change in price.</p>
      <p>To get the same answer whichever way the price moves, AP uses the <b>midpoint formula</b>: each change is taken as a percentage of the average of the two values.</p>
      <div class="eq"><i>E</i><sub>d</sub> = %Δ<i>Q</i><sub>d</sub> ÷ %Δ<i>P</i></div>
      <p>From $${b1} to $${b2}, quantity demanded falls from ${M.qd(b1)} to ${M.qd(b2)}: −${M.qd(b1) - M.qd(b2)} ÷ ${(M.qd(b1) + M.qd(b2)) / 2} = −${pc(M.pct(M.qd(b1), M.qd(b2)))}, against a price rise of 1 ÷ ${(b1 + b2) / 2} = ${pc(M.pct(b1, b2))}. |<i>E</i><sub>d</sub>| = ${g(M.PED_E[2])}. The same $1 rise from $${a1} to $${a2} gives ${g(M.PED_E[0])}.</p>
      <p>Elasticity is negative for demand; it is read by its size. Greater than 1: <b>elastic</b>; less than 1: <b>inelastic</b>; exactly 1: <b>unit elastic</b>, price and quantity changing in proportion. 0 is <b>perfectly inelastic</b> (a vertical curve); infinite, <b>perfectly elastic</b> (horizontal).</p>
      <p><b>Slope is not elasticity.</b> The line falls $1 for every ${MK.b} thousand slices all along, yet the top half is elastic and the bottom half inelastic: high on the line a $1 change is a small percentage of the price and a ${MK.b}-thousand change a large percentage of a small quantity. At its midpoint, ${usd(M.PUNIT)}, it is unit elastic.</p>
      <p>Demand is more elastic when there are more <b>close substitutes</b>, when the good takes a larger share of the budget, when it is a luxury rather than a necessity, and over a longer time to adjust.</p>`,
    cam: cam1('ped'), lit: 'step', look: {}, scene: 'ped',
    fig: 'Elastic above, inelastic below',
  },
  {
    kicker: '2.3', title: 'The total revenue test', sub: 'what a price change does to spending',
    body: `
      <p class="lede"><b>Total revenue</b> is price × quantity: what sellers take in, and what buyers spend (<b>total expenditure</b>). Which way it moves when the price changes depends on the elasticity of demand.</p>
      ${trTable}
      <ul>
        <li><b>Inelastic</b> demand: price and total revenue move the <b>same</b> way. From $${a1} to $${a2}, the quantity falls proportionally less than the price rises, and TR goes from $${M.TRT[0][0]} to $${M.TRT[0][1]} thousand.</li>
        <li><b>Elastic</b> demand: they move <b>opposite</b> ways. From $${b1} to $${b2}, TR goes from $${M.TRT[2][0]} to $${M.TRT[2][1]} thousand.</li>
        <li><b>Unit elastic</b>: a small price change leaves TR unchanged, at its maximum: $${M.TRMAX} thousand at ${usd(M.PUNIT)}.</li>
      </ul>
      <p>The red rectangle in the figure is TR: its height the price, its width the quantity. Raising the price adds height and takes away width; which wins is the elasticity. On the right, TR rises while the slices sold climb through the elastic stretch, peaks where demand is unit elastic, and falls through the inelastic stretch.</p>
      <p>So a seller facing inelastic demand earns more by raising the price; one facing elastic demand, by cutting it. It is also why a bumper harvest can leave farmers worse off: demand for food is inelastic.</p>`,
    cam: cam2('tr'), lit: 'trrect', look: {}, scene: 'tr',
    fig: 'Price × quantity',
  },
  {
    kicker: '2.4', title: 'Price elasticity of supply', sub: 'how far sellers respond',
    body: `
      <p class="lede"><b>Price elasticity of supply</b> is the percentage change in quantity supplied divided by the percentage change in price. It is positive, since supply slopes up.</p>
      <p>The same benchmark of 1: above it supply is <b>elastic</b>, below it <b>inelastic</b>, at it <b>unit elastic</b>. In the pizza market a rise from ${usd(M.PES_STEP[0])} to ${usd(M.PES_STEP[1])} lifts quantity supplied from ${M.qs(M.PES_STEP[0])} to ${M.qs(M.PES_STEP[1])}: by the midpoint formula ${pc(M.pct(M.qs(M.PES_STEP[0]), M.qs(M.PES_STEP[1])))} ÷ ${pc(M.pct(...M.PES_STEP))} = ${g(M.PES_MID)}, elastic.</p>
      <p>The figure turns a supply line through (${E0.Q}, ${usd(E0.P)}). Vertical, the quantity cannot change at all: <b>perfectly inelastic</b> (the seats in a stadium tonight). Horizontal, sellers supply any amount at that price and none below: <b>perfectly elastic</b>. Between, a straight supply line is unit elastic if it runs through the origin, elastic if it meets the price axis, inelastic if it meets the quantity axis.</p>
      <p>Supply is more elastic when sellers can switch inputs and output easily:</p>
      <ul>
        <li>when the <b>inputs</b> it needs are available, and can be drawn from other uses without bidding up their price;</li>
        <li>over a <b>longer time</b>: in a week a pizzeria can add shifts; in a year, ovens and whole new pizzerias;</li>
        <li>when there is spare capacity, or the good can be stored.</li>
      </ul>`,
    cam: cam1('pes'), lit: 'pivot', look: {}, scene: 'pes',
    fig: 'From vertical to horizontal',
  },
  {
    kicker: '2.5', title: 'Other elasticities', sub: 'income and cross-price',
    body: `
      <p class="lede">Elasticity can be measured for any determinant of demand or supply, not just the good’s own price. Two matter most.</p>
      <p><b>Income elasticity of demand</b> = % change in quantity demanded ÷ % change in income. Its sign tells normal from inferior goods: positive, a <b>normal good</b>; negative, an <b>inferior good</b>. Above 1, demand grows faster than income: a luxury. A hypothetical survey, after incomes rise ${M.INC.dI}%:</p>
      ${incTable}
      <p><b>Cross-price elasticity of demand</b> = % change in quantity demanded of one good ÷ % change in the price of another. Positive: <b>substitutes</b> (the dearer good sends buyers to this one). Negative: <b>complements</b> (used together, so a dearer one cuts demand for both). Zero: <b>unrelated</b>. When ${M.CROSS.of} rises ${M.CROSS.dP}%:</p>
      ${crossTable}
      <p>With these, as with price elasticity, divide the percentage change in the <i>quantity</i> by the percentage change in the <i>cause</i>. Only the sign is kept here: it is the answer.</p>`,
    cam: { target: [ST.other, 0.1, 0], az: -2, el: 2, dist: 32 }, lit: 'income', look: {}, scene: 'other',
    fig: 'The signs sort the goods',
  },
  {
    kicker: '2.6', title: 'Consumer and producer surplus', sub: 'equilibrium, and what trade is worth',
    body: `
      <p class="lede">At the <b>equilibrium</b> price, quantity demanded equals quantity supplied: buyers want to buy exactly what sellers want to sell, and the market clears.</p>
      <p>Here <i>P</i>* = ${usd(E0.P)} and <i>Q</i>* = ${E0.Q} thousand: ${MK.a} − ${MK.b}(${E0.P}) = ${E0.Q} = ${MK.c < 0 ? '−' : ''}${Math.abs(MK.c)} + ${MK.d}(${E0.P}). The price carries information: a rising price tells sellers to make more and buyers to economize, steering resources to where they are valued most.</p>
      <p><b>Consumer surplus</b> is what buyers would have been willing to pay minus what they pay: the area under demand and above the price. The figure walks the slices: each red line is one buyer’s surplus, the height of demand (the most they would pay) above ${usd(E0.P)}.</p>
      <div class="eq">CS = ½ × ${E0.Q} × (${g(M.CHOKE)} − ${E0.P}) = $${M.CS0} thousand</div>
      <p><b>Producer surplus</b> is what sellers receive minus the least they would accept: the area above supply and below the price.</p>
      <div class="eq">PS = ½ × ${E0.Q} × (${E0.P} − ${g(M.FLOOR0)}) = $${M.PS0} thousand</div>
      <p>The quantity is in thousands of slices a week, so the areas are in thousands of dollars a week. Read each triangle’s height off the price axis: from the price to where the curve meets that axis.</p>`,
    cam: cam1('surplus'), lit: 'ps', look: {}, scene: 'surplus',
    fig: 'Surplus, slice by slice',
  },
  {
    kicker: '2.6', title: 'Equilibrium is efficient', sub: 'total surplus, and deadweight loss',
    body: `
      <p class="lede"><b>Total surplus</b>, consumer plus producer, is greatest at the competitive equilibrium. In the absence of market failures, a perfectly competitive market is <b>efficient</b>.</p>
      <p>Read demand as the <b>marginal benefit</b> of each slice and supply as its <b>marginal cost</b>. Every slice up to <i>Q</i>* is worth more to a buyer than it costs to make, and each adds the gap between the curves to total surplus. Past <i>Q</i>*, each slice costs more than it is worth.</p>
      <ul>
        <li>At <i>Q</i>* = ${E0.Q}: total surplus $${M.TS0} thousand, the most possible.</li>
        <li>At ${M.EFF_LO}, too few: $${g(M.tsAt(M.EFF_LO))} thousand. The slices from ${M.EFF_LO} to ${E0.Q} that would have been worth making are not.</li>
        <li>At ${M.EFF_HI}, too many: also $${g(M.tsAt(M.EFF_HI))} thousand. The extra slices destroy value.</li>
      </ul>
      <p>The surplus lost either way, $${g(M.TS0 - M.tsAt(M.EFF_LO))} thousand here, is the <b>deadweight loss</b>: the red triangle between the curves. It goes to no one. That one triangle is how the rest of this chapter measures what a policy costs.</p>
      <p>Efficiency here means <b>allocative efficiency</b>: the quantity at which marginal benefit equals marginal cost. It says nothing about whether the split between buyers and sellers is fair.</p>`,
    cam: cam1('eff'), lit: 'dwl', look: {}, scene: 'eff',
    fig: 'Too few or too many',
  },
  {
    kicker: '2.7', title: 'Disequilibrium and changes in equilibrium', sub: 'shortages, surpluses, and elasticity',
    body: `
      <p class="lede">Away from equilibrium the market is in <b>disequilibrium</b>, and market forces push the price back. A change in a determinant moves the equilibrium itself.</p>
      <ul>
        <li>A <b>shortage</b>: at a price below equilibrium, quantity demanded exceeds quantity supplied. Buyers bid the price up.</li>
        <li>A <b>surplus</b>: at a price above it, quantity supplied exceeds quantity demanded. Sellers cut the price.</li>
      </ul>
      <p>In the figure demand rises by ${M.CHG.by} thousand slices at every price in two markets. At the old ${usd(E0.P)} each now has a shortage of ${M.CHG.by}, and the price climbs until it is gone. How far it climbs depends on supply:</p>
      <ul>
        <li><b>Elastic</b> supply (left): sellers expand output easily. The price rises only to ${usd(M.CHG_EQ[0].P)}; quantity grows to ${g(M.CHG_EQ[0].Q)}.</li>
        <li><b>Inelastic</b> supply (right): the price rises to ${usd(M.CHG_EQ[1].P)}; quantity only to ${g(M.CHG_EQ[1].Q)}.</li>
      </ul>
      <p>A shift changes consumer and producer surplus too. If demand for pizza itself rises by ${M.CHG.by}, the equilibrium moves to ${usd(UP.P)} and ${UP.Q} thousand: consumer surplus goes from $${M.CS0} to $${g(M.CS_UP)} thousand (measured under the new demand curve) and producer surplus from $${M.PS0} to $${g(M.PS_UP)} thousand.</p>
      <p>On every graph: shift the curve, label the old and new price and quantity, and read the change off the axes. The size of the change depends on the elasticities of demand and supply.</p>`,
    cam: cam2('change'), lit: 'shortage', look: {}, scene: 'change',
    fig: 'The same shift, two supplies',
  },
  {
    kicker: '2.8', title: 'Price ceilings and price floors', sub: 'a legal price, and what it costs',
    body: `
      <p class="lede">A <b>price ceiling</b> is a legal maximum price; a <b>price floor</b>, a legal minimum. Each matters only if it is <b>binding</b>: a ceiling below the equilibrium price, a floor above it.</p>
      <p>A ceiling of ${usd(M.CTL.ceil)} (rent control is one): quantity demanded ${CE.Qd}, quantity supplied ${CE.Qs}, a <b>shortage</b> of ${CE.Qd - CE.Qs}. Only ${CE.Q} thousand slices are sold, since sellers cannot be made to sell more.</p>
      <p>A floor of ${usd(M.CTL.floor)} (a minimum wage is one, in the market for labor): quantity supplied ${FL.Qs}, quantity demanded ${FL.Qd}, a <b>surplus</b> of ${FL.Qs - FL.Qd}. Only ${FL.Q} thousand are bought.</p>
      ${surpTable([['no control', M.CS0, M.PS0, '–', 0], [`ceiling ${usd(M.CTL.ceil)}`, CE.cs, CE.ps, '–', CE.dwl], [`floor ${usd(M.CTL.floor)}`, FL.cs, FL.ps, '–', FL.dwl]])}
      <p>The ceiling helps the buyers who still get a slice (consumer surplus rises from $${M.CS0} to $${g(CE.cs)} thousand) at sellers’ expense, and the slices between ${CE.Q} and ${E0.Q} thousand are lost: a deadweight loss of $${g(CE.dwl)} thousand. The floor moves surplus the other way, and loses $${g(FL.dwl)} thousand. (The table assumes the slices go to the buyers who value them most; queues and luck make a ceiling cost more.)</p>
      <p>Set on a market already producing the efficient quantity, a price control, a quantity control, a tax or a subsidy can only <b>reduce</b> allocative efficiency. The deadweight loss is that loss, borne by buyers and sellers together.</p>`,
    cam: cam1('control'), lit: 'ctlgap', look: {}, scene: 'control',
    fig: 'A ceiling, then a floor',
  },
  {
    kicker: '2.8', title: 'Taxes', sub: 'a per-unit tax and its deadweight loss',
    body: `
      <p class="lede">A <b>per-unit</b> (excise) <b>tax</b> drives a wedge between the price buyers pay and the price sellers keep. Taxes change incentives: here they shift supply.</p>
      <p>Put a tax of ${usd(M.TAX.t)} a slice on sellers. To supply any quantity they now need ${usd(M.TAX.t)} more, so supply shifts <b>up</b> by the tax. The new equilibrium is where the shifted curve meets demand:</p>
      <ul>
        <li>quantity falls from ${E0.Q} to ${g(TX.Q)} thousand;</li>
        <li>buyers pay <i>P</i><sub>b</sub> = ${usd(TX.Pb)}, read off demand;</li>
        <li>sellers keep <i>P</i><sub>s</sub> = ${usd(TX.Pb)} − ${usd(M.TAX.t)} = ${usd(TX.Ps)}, read off the original supply.</li>
      </ul>
      <p><b>Tax revenue</b> = tax × quantity = ${usd(M.TAX.t)} × ${g(TX.Q)} thousand = $${g(TX.gov)} thousand, the rectangle between the two prices. The red triangle is the deadweight loss: ½ × ${M.TAX.t} × (${E0.Q} − ${g(TX.Q)}) = $${g(TX.dwl)} thousand.</p>
      ${surpTable([['no tax', M.CS0, M.PS0, '–', 0], [`tax ${usd(M.TAX.t)}`, TX.cs, TX.ps, `+$${g(TX.gov)}`, TX.dwl]])}
      <p>Check it: ${g(TX.cs)} + ${g(TX.ps)} + ${g(TX.gov)} + ${g(TX.dwl)} = ${g(TX.cs + TX.ps + TX.gov + TX.dwl)}, the old total surplus. Buyers and sellers lose more than the government collects.</p>
      <p>A tax on buyers instead shifts demand down by ${usd(M.TAX.t)} and gives the same quantity, the same two prices and the same areas. Who writes the check does not decide who pays.</p>`,
    cam: cam1('tax'), lit: 'taxs', look: {}, scene: 'tax',
    fig: 'The wedge',
  },
  {
    kicker: '2.8', title: 'Tax incidence', sub: 'the less elastic side pays more',
    body: `
      <p class="lede">The <b>incidence</b> of a tax, who bears it, depends on the elasticities of demand and supply. The side that responds less to price, the less elastic one, bears more of the tax.</p>
      <p>In the pizza market, of the ${usd(M.TAX.t)} tax buyers pay ${usd(TX.Pb - E0.P)} more (${usd(E0.P)} → ${usd(TX.Pb)}) and sellers keep ${usd(E0.P - TX.Ps)} less (${usd(E0.P)} → ${usd(TX.Ps)}). Here supply is the flatter, more elastic curve, so buyers bear the larger share.</p>
      <p>The figure puts the same ${usd(M.INCID.t)} tax on two markets that start at the same point:</p>
      <ul>
        <li><b>Inelastic demand</b> (left): buyers have few substitutes and keep buying. They pay ${usd(M.INC_EQ[0].Pb - E0.P)} of it; sellers ${usd(E0.P - M.INC_EQ[0].Ps)}.</li>
        <li><b>Elastic demand</b> (right): buyers switch away easily, and sellers, who cannot, absorb ${usd(E0.P - M.INC_EQ[1].Ps)}; buyers pay ${usd(M.INC_EQ[1].Pb - E0.P)}.</li>
      </ul>
      <p>At the extremes, perfectly inelastic demand puts the whole tax on buyers, and perfectly inelastic supply the whole tax on sellers; in both, quantity does not fall and there is <b>no deadweight loss</b>. That is why governments tax goods like gasoline and cigarettes: inelastic demand raises revenue with little lost trade.</p>
      <p>Subsidies divide the same way: the less elastic side gets more of the benefit.</p>`,
    cam: { target: [ST.incid - 0.7, 0.2, 0], az: -3, el: 3, dist: 37 }, lit: 'shares', look: {}, scene: 'incid',
    fig: 'The same tax, split two ways',
  },
  {
    kicker: '2.8', title: 'Subsidies and quotas', sub: 'too much, and too little',
    body: `
      <p class="lede">A <b>per-unit subsidy</b> pays sellers for each unit, shifting supply down (right) by the subsidy. A <b>quota</b> caps the quantity that may be sold.</p>
      <p>A subsidy of ${usd(M.SUBQ.s)} a slice: quantity rises to ${g(SB.Q)} thousand, buyers pay ${usd(SB.Pb)} and sellers receive ${usd(SB.Ps)}. It costs the government ${usd(M.SUBQ.s)} × ${g(SB.Q)} = $${g(-SB.gov)} thousand, a cost of the policy as tax revenue was a gain.</p>
      <p>Consumer surplus rises to $${g(SB.cs)} and producer surplus to $${g(SB.ps)} thousand: together $${g(SB.cs + SB.ps - M.TS0)} thousand more, less than the $${g(-SB.gov)} thousand spent. The gap, $${g(SB.dwl)} thousand, is the deadweight loss: the slices past ${E0.Q} cost more to make than buyers value them.</p>
      <p>A quota of ${M.SUBQ.quota} thousand slices: buyers bid the price up to ${usd(QT.Pb)}, the price at which they want only ${QT.Q}; sellers would supply that many for ${usd(QT.Ps)}. The gap times the quantity, $${g(QT.rent)} thousand, goes to whoever holds the right to sell, as <b>quota rent</b>. The deadweight loss is $${g(QT.dwl)} thousand, the same as the ${usd(M.TAX.t)} tax’s, since it cuts the same slices.</p>
      ${surpTable([['subsidy', SB.cs, SB.ps, `−$${g(-SB.gov)}`, SB.dwl], ['quota', QT.cs, QT.ps, '–', QT.dwl]])}
      <p>AP asks what a quota does to quantity, price and surplus; it does not ask you to graph one.</p>`,
    cam: cam1('subq'), lit: 'sub', look: {}, scene: 'subq',
    fig: 'A subsidy, then a quota',
  },
  {
    kicker: '2.9', title: 'International trade', sub: 'the world price, imports and exports',
    body: `
      <p class="lede">Opened to trade, a small country takes the <b>world price</b> as given: it can buy or sell any amount at that price. The gap between domestic quantity demanded and supplied is filled by trade.</p>
      <p>Closed to trade the pizza market settles at ${usd(E0.P)}. Now a world price of ${usd(M.TRD.pw)}, below it: the domestic price falls to ${usd(M.TRD.pw)}. Buyers want ${FR.Qd} thousand, domestic sellers make only ${FR.Qs}, and the <b>imports</b> are ${FR.imp} thousand.</p>
      <p>With a world price of ${usd(M.TRD.hi)}, above ${usd(E0.P)}, the price rises to it: domestic sellers make ${EX.Qs}, buyers take ${EX.Qd}, and the country <b>exports</b> ${-EX.imp}.</p>
      ${surpTable([['closed', M.CS0, M.PS0, '–', '–'], [`imports at ${usd(M.TRD.pw)}`, FR.cs, FR.ps, '–', '–'], [`exports at ${usd(M.TRD.hi)}`, EX.cs, EX.ps, '–', '–']])}
      <p>Importing, buyers gain more than domestic sellers lose: total surplus rises from $${M.TS0} to $${g(FR.ts)} thousand. Exporting, sellers gain more than buyers lose: $${g(EX.ts)} thousand. Either way the country as a whole gains, though one side of the market loses. That is why trade policy is fought over.</p>`,
    cam: cam1('trade'), lit: 'imports', look: {}, scene: 'trade',
    fig: 'Imports, a tariff, exports',
  },
  {
    kicker: '2.9', title: 'Tariffs and quotas', sub: 'protecting domestic sellers, at a cost',
    body: `
      <p class="lede">A <b>tariff</b> is a tax on imports; an import <b>quota</b> is a limit on their quantity. Both raise the domestic price, help domestic sellers, and cost buyers more than they help.</p>
      <p>A tariff of ${usd(M.TRD.tariff)} on the world price of ${usd(M.TRD.pw)} raises the domestic price to ${usd(tariffP)}. Domestic production rises from ${FR.Qs} to ${TF.Qs}; consumption falls from ${FR.Qd} to ${TF.Qd}; imports fall from ${FR.imp} to ${TF.imp}.</p>
      ${surpTable([['free trade', FR.cs, FR.ps, '–', '–'], [`tariff ${usd(M.TRD.tariff)}`, TF.cs, TF.ps, `+$${g(TF.gov)}`, M.TARIFF_DWL]])}
      <ul>
        <li>Consumer surplus falls by $${g(FR.cs - TF.cs)} thousand.</li>
        <li>Producer surplus rises by $${g(TF.ps - FR.ps)} thousand.</li>
        <li>The government collects ${usd(M.TRD.tariff)} × ${TF.imp} imports = $${g(TF.gov)} thousand.</li>
        <li>The two red triangles are lost: $${g(dwlMake)} thousand from making at home slices that cost more than the world price, and $${g(dwlBuy)} thousand from slices buyers no longer buy. Deadweight loss $${g(M.TARIFF_DWL)} thousand.</li>
      </ul>
      <p>An import quota of ${TF.imp} thousand would raise the price to the same ${usd(tariffP)}, with the same change in quantities and in consumer and total surplus. The difference: the $${g(TF.gov)} thousand rectangle goes not to the government but to whoever holds the import licenses.</p>`,
    cam: cam1('trade', 4, 5), lit: 'tariff', look: {}, scene: 'trade',
    fig: 'What a tariff costs',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const demP = s => M.demP(M.clk(s, 'demand'));
const sup = s => M.supAt(M.clk(s, 'supply'));
const ped = s => M.pedAt(M.clk(s, 'ped'));
const trp = s => M.trP(M.clk(s, 'tr'));
const sq = s => M.surpQ(M.clk(s, 'surplus'));
const eq = s => M.effQ(M.clk(s, 'eff'));
const ctl = s => M.control(M.ctlAt(M.clk(s, 'control')).P);
const tw = s => M.wedge(M.TAX.t * M.taxG(M.clk(s, 'tax')));
const trd = s => { const t = M.trdAt(M.clk(s, 'trade')); return M.open(t.P, t.pw); };
const chgFacts = i => s => { const e = M.chgAt(M.clk(s, 'change'), i); return [['supply elasticity at P*', g(M.CHG_PES[i])], ['price now', usd(e.P)], ['ends at', `${usd(M.CHG_EQ[i].P)}, ${g(M.CHG_EQ[i].Q)} thousand`]]; };
export const PLATES = {
  groups: { text: `Two groups of buyers, each with its own demand: ${G[0].name} (Qd = ${G[0].a} − ${G[0].b}P) and ${G[1].name} (Qd = ${G[1].a} − ${G[1].b}P).`, facts: s => G.map((x, i) => [x.name, `${M.qg(i, demP(s)).toFixed(0)} thousand`]) },
  mdemand: { text: `Market demand: at each price, the sum of the groups’ quantities. Qd = ${MK.a} − ${MK.b}P.`, facts: s => [['price', usd(demP(s))], ['quantity demanded', `${M.qd(demP(s)).toFixed(0)} thousand`]] },
  sum: { text: 'Horizontal summation: hold the price, add the quantities across. Red is the students’ quantity, blue the office workers’.', facts: s => [['price', usd(demP(s))], ['sum', `${M.qg(0, demP(s)).toFixed(0)} + ${M.qg(1, demP(s)).toFixed(0)} = ${M.qd(demP(s)).toFixed(0)}`]] },
  d0: { text: 'The original demand for pizza slices.', facts: () => [[`at ${usd(E0.P)}`, `${E0.Q} thousand`]] },
  d1: { text: 'Demand after a determinant changes: tastes, income, prices of related goods, expectations or the number of buyers.', facts: s => { const e = M.dshAt(M.clk(s, 'dshift')); return [['cause', M.DSH.cases[e.k][1]], ['shifted by', `${e.sh.toFixed(0)} thousand`]]; } },
  atp: { text: `The quantity demanded at ${usd(E0.P)}: the price has not changed; demand has.`, facts: s => [[`at ${usd(E0.P)}`, `${M.qd(E0.P, M.dshAt(M.clk(s, 'dshift')).sh).toFixed(0)} thousand`]] },
  s0: { text: `The original supply: Qs = ${MK.d}P − ${-MK.c}.`, facts: () => supP.map(p => [usd(p), `${M.qs(p)} thousand`]) },
  s1: { text: 'Supply after a determinant changes: input prices, technology, the number of sellers, taxes and subsidies, other goods’ prices or expectations.', facts: s => [['shifted by', `${sup(s).shift.toFixed(0)} thousand`]] },
  spt: { text: 'Price and quantity supplied: one point on the supply curve.', facts: s => [['price', usd(sup(s).P)], ['quantity supplied', `${M.qs(sup(s).P, sup(s).shift).toFixed(0)} thousand`]] },
  elastic: { text: `The upper half of a straight demand line: above ${usd(M.PUNIT)} demand is elastic.`, facts: () => [[`$${b1} → $${b2}`, `|E| = ${g(M.PED_E[2])}`]] },
  inelastic: { text: `The lower half: below ${usd(M.PUNIT)} demand is inelastic, though the slope is the same.`, facts: () => [[`$${a1} → $${a2}`, `|E| = ${g(M.PED_E[0])}`]] },
  unit: { text: 'The midpoint of a straight demand line, where demand is unit elastic and total revenue is at its maximum.', facts: () => [['price', usd(M.PUNIT)], ['quantity', `${M.qd(M.PUNIT)} thousand`], ['total revenue', `$${M.TRMAX} thousand`]] },
  step: { text: 'A $1 price rise, measured by the midpoint formula: the change in quantity over the average quantity, divided by the change in price over the average price.', facts: s => { const e = ped(s); return [['price', `$${e.P1} → $${e.P2}`], ['quantity', `${M.qd(e.P1)} → ${M.qd(e.P2)}`], ['|E|', `${g(M.PED_E[e.k])}: ${M.ELAS(M.PED_E[e.k])}`]]; } },
  trd: { text: `The demand for pizza slices: Qd = ${MK.a} − ${MK.b}P.`, facts: s => [['price', usd(trp(s))], ['quantity', `${M.qd(trp(s)).toFixed(0)} thousand`]] },
  trrect: { text: 'Total revenue, the rectangle under the price out to the quantity sold: price × quantity.', facts: s => [['P × Q', `${usd(trp(s))} × ${M.qd(trp(s)).toFixed(0)}`], ['TR', `$${M.TR(trp(s)).toFixed(0)} thousand`]] },
  trcurve: { text: 'Total revenue at each quantity: it rises through the elastic stretch, peaks where demand is unit elastic, and falls through the inelastic stretch.', facts: s => [['TR now', `$${M.TR(trp(s)).toFixed(0)} thousand`], ['maximum', `$${M.TRMAX} thousand at ${usd(M.PUNIT)}`]] },
  unitray: { text: 'A straight line through the origin: along it, quantity supplied changes in proportion to price. Unit elastic everywhere.', facts: () => [['elasticity', '1']] },
  pivot: { text: 'A supply line through one point, turning. Steeper is less elastic at that point; vertical is perfectly inelastic, horizontal perfectly elastic.', facts: s => { const e = M.pesAt(M.clk(s, 'pes')).e; return [['Es at the point', e === Infinity ? '∞' : g(e)]]; } },
  pespt: { text: 'The point where each supply line’s elasticity is measured.', facts: () => [['Q', `${E0.Q} thousand`], ['P', usd(E0.P)], ['the pizza market’s own supply here', g(M.PES_MKT)]] },
  income: { text: `Income elasticities from a hypothetical survey after a ${M.INC.dI}% rise in income. Positive: normal. Negative: inferior. Above 1: a luxury.`, facts: () => M.INC.goods.map(([n], i) => [n, g(M.INC_E[i])]) },
  cross: { text: `Cross-price elasticities with ${M.CROSS.of}, after its price rises ${M.CROSS.dP}%. Positive: substitutes. Negative: complements. Zero: unrelated.`, facts: () => M.CROSS.goods.map(([n], i) => [n, g(M.CROSS_E[i])]) },
  mkt: { text: `Demand (Qd = ${MK.a} − ${MK.b}P) and supply (Qs = ${MK.d}P − ${-MK.c}) for pizza slices.`, facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  cs: { text: 'Consumer surplus: for each slice, the most a buyer would pay (the height of demand) less the price. The red line is one slice’s.', facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ['worth to its buyer', usd(M.pd(sq(s)))], ['CS so far', `$${M.csAt(sq(s), E0.P).toFixed(0)} thousand`], ['in all', `$${M.CS0} thousand`]] },
  ps: { text: 'Producer surplus: for each slice, the price less the least a seller would accept (the height of supply). The blue line is one slice’s.', facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ['cost to its seller', usd(M.ps(sq(s)))], ['PS so far', `$${M.psAt(sq(s), E0.P).toFixed(0)} thousand`], ['in all', `$${M.PS0} thousand`]] },
  eqpt: { text: 'Equilibrium: quantity demanded equals quantity supplied, and the market clears.', facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  effmkt: { text: 'Demand read as marginal benefit, supply as marginal cost.', facts: () => [['MB = MC at', `${E0.Q} thousand`]] },
  ts: { text: 'Total surplus: consumer plus producer surplus, the gap between the curves over every slice traded.', facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ['total surplus', `$${M.tsAt(eq(s)).toFixed(0)} thousand`], ['most possible', `$${M.TS0} thousand`]] },
  dwl: { text: 'Deadweight loss: surplus no one gets, from trading fewer slices than Q* (left of it) or more (right).', facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ['deadweight loss', `$${(M.TS0 - M.tsAt(eq(s))).toFixed(0)} thousand`]] },
  qline: { text: 'The quantity traded, moved away from the equilibrium and back.', facts: s => [['Q', `${eq(s).toFixed(0)} thousand`]] },
  shortage: { text: `After demand rises by ${M.CHG.by} thousand, the shortage at the price before it closes: buyers bid the price up.`, facts: s => [0, 1].map(i => { const e = M.chgAt(M.clk(s, 'change'), i); return [i ? 'inelastic supply' : 'elastic supply', `shortage ${Math.max(0, e.Qd - e.Qs).toFixed(0)} at ${usd(e.P)}`]; }) },
  chg0: { text: 'A market with elastic supply: sellers expand output easily, so a rise in demand raises quantity a lot and price a little.', facts: chgFacts(0) },
  chg1: { text: 'A market with inelastic supply: output is hard to expand, so a rise in demand raises price a lot and quantity a little.', facts: chgFacts(1) },
  ctlmkt: { text: 'Demand and supply for pizza slices.', facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  ctlsurp: { text: 'Consumer (blue) and producer (gray) surplus on the slices still traded at the legal price.', facts: s => [['CS', `$${g(ctl(s).cs)} thousand`], ['PS', `$${g(ctl(s).ps)} thousand`]] },
  ctldwl: { text: 'Deadweight loss: slices buyers value above their cost that the legal price stops being traded.', facts: s => [['DWL', `$${g(ctl(s).dwl)} thousand`]] },
  ctl: { text: 'The legal price: a ceiling below P* (binding), then a floor above it (binding).', facts: s => [['price', usd(ctl(s).P)], ['quantity demanded', g(ctl(s).Qd)], ['quantity supplied', g(ctl(s).Qs)]] },
  ctlgap: { text: 'The gap the legal price keeps open: a shortage under a ceiling, a surplus over a floor. The price cannot move to close it.', facts: s => { const c = ctl(s), d = c.Qd - c.Qs; return [[d > 0 ? 'shortage' : d < 0 ? 'surplus' : 'gap', `${g(Math.abs(d))} thousand`]]; } },
  taxmkt: { text: 'Demand and supply before the tax.', facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  taxs: { text: `Supply plus the tax: the price sellers need to supply each quantity, plus ${usd(M.TAX.t)}.`, facts: s => { const w = tw(s); return [['tax now', usd(w.t)], ['buyers pay', usd(w.Pb)], ['sellers keep', usd(w.Ps)], ['quantity', `${g(w.Q)} thousand`]]; } },
  taxsurp: { text: 'What buyers (blue) and sellers (gray) keep after the tax.', facts: s => [['CS', `$${g(tw(s).cs)} thousand`], ['PS', `$${g(tw(s).ps)} thousand`]] },
  taxrev: { text: 'Tax revenue: the tax times the quantity still sold, between the price buyers pay and the price sellers keep.', facts: s => [['revenue', `$${g(tw(s).gov)} thousand`]] },
  taxdwl: { text: 'Deadweight loss: the trades the tax stops, worth more to buyers than they cost sellers.', facts: s => [['DWL', `$${g(tw(s).dwl)} thousand`]] },
  shares: { text: 'The tax splits into the rise in what buyers pay (red) and the fall in what sellers keep (blue). The less elastic side bears more.', facts: () => M.INCID.cases.map((c, i) => [c.name, `buyers ${usd(M.INC_EQ[i].Pb - E0.P)}, sellers ${usd(E0.P - M.INC_EQ[i].Ps)}`]) },
  inc0: { text: 'Steep demand: buyers barely cut back when the price rises.', facts: () => [['buyers pay', usd(M.INC_EQ[0].Pb)], ['sellers keep', usd(M.INC_EQ[0].Ps)]] },
  inc1: { text: 'Flat demand: buyers cut back sharply, so the price they pay hardly rises.', facts: () => [['buyers pay', usd(M.INC_EQ[1].Pb)], ['sellers keep', usd(M.INC_EQ[1].Ps)]] },
  sqmkt: { text: 'Demand and supply for pizza slices.', facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  sub: { text: `A ${usd(M.SUBQ.s)} subsidy per slice: supply moves down by it. The dark rectangle is what the government pays.`, facts: () => [['quantity', `${g(SB.Q)} thousand`], ['buyers pay', usd(SB.Pb)], ['sellers get', usd(SB.Ps)], ['cost', `$${g(-SB.gov)} thousand`]] },
  quota: { text: `A quota of ${M.SUBQ.quota} thousand slices. The dark rectangle is the quota rent, to whoever may sell.`, facts: () => [['buyers pay', usd(QT.Pb)], ['sellers would accept', usd(QT.Ps)], ['quota rent', `$${g(QT.rent)} thousand`]] },
  sqdwl: { text: 'Deadweight loss: with the subsidy, slices that cost more than buyers value them; with the quota, slices worth making that are not made.', facts: () => [['subsidy', `$${g(SB.dwl)} thousand`], ['quota', `$${g(QT.dwl)} thousand`]] },
  trdmkt: { text: 'Domestic demand and supply, as before trade.', facts: () => [['P* closed', usd(E0.P)], ['Q* closed', `${E0.Q} thousand`]] },
  world: { text: 'The world price: a small country takes it as given. With a tariff, the domestic price is the world price plus the tariff.', facts: s => { const t = M.trdAt(M.clk(s, 'trade')); return [['world price', usd(t.pw)], ['domestic price', usd(t.P)]]; } },
  tsurp: { text: 'Domestic consumer (blue) and producer (gray) surplus at the price now.', facts: s => [['CS', `$${g(trd(s).cs)} thousand`], ['PS', `$${g(trd(s).ps)} thousand`]] },
  imports: { text: 'At the world price, the gap between domestic quantity demanded and supplied: imports below the closed-market price, exports above it.', facts: s => { const o = trd(s); return [['quantity demanded', g(o.Qd)], ['quantity supplied', g(o.Qs)], [o.imp >= 0 ? 'imports' : 'exports', g(Math.abs(o.imp))]]; } },
  tariff: { text: 'The tariff’s rectangle of revenue, and its two triangles of deadweight loss.', facts: () => [['revenue', `$${g(TF.gov)} thousand`], ['DWL, production', `$${g(dwlMake)} thousand`], ['DWL, consumption', `$${g(dwlBuy)} thousand`]] },
};
