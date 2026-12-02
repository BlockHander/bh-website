// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.43
const usd = (v, n = 0) => (v < -1e-9 ? '−' : '') + `$${Math.abs(v).toFixed(n)}`;
const pc = (v, n = 0) => `${(100 * v).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const N = M.NEG, P = M.POS, NM = M.NEG_M, NO = M.NEG_O, PM = M.POS_M, PO = M.POS_O;
const [q1, q2] = M.EFF_AT;
const PE = M.PIG_END, SE = M.SUB_END, PT = M.PT, P0 = M.PT_0, PTE = M.PT_END, PTS = M.PT_START;
const MO = M.MONO, M0 = M.MONO_0, MU = M.MONO_UNIT, ML = M.MONO_LUMP;
const R = M.REG, RM = M.REG_M, RF = M.REG_FAIR, RE = M.REG_EFF;
const goodsTable = tbl(['', 'rival', 'non-rival'], [['<b>excludable</b>', 'private goods', 'club goods'], ['<b>non-excludable</b>', 'common resources', 'public goods']]);
const effTable = tbl(['quantity', 'MSB of the last unit', 'MSC of the last unit', 'deadweight loss'], [q1, NM.Q, q2].map(q => [q, usd(N.D(q)), usd(N.S(q)), `${usd(M.effDWL(q))}k`]));
const ptTable = tbl(['', 'no tax', `tax ${usd(PT.t, 2)}`], [['quantity (thousand)', P0.Q, PTE.Q], ['buyers pay', usd(PTS.Pb, 2), usd(PTE.Pb, 2)], ['sellers keep', usd(PTS.Ps, 2), usd(PTE.Ps, 2)],
  ['consumer surplus', `${usd(PTS.cs, 1)}k`, `${usd(PTE.cs, 1)}k`], ['producer surplus', `${usd(PTS.ps, 1)}k`, `${usd(PTE.ps, 1)}k`], ['tax revenue', '–', `${usd(PTE.rev, 1)}k`], ['deadweight loss', '–', `${usd(PTE.dwl, 1)}k`]]);
const monoTable = tbl(['', 'no tax', `per-unit tax ${usd(MO.t)}`, `lump-sum tax ${usd(MO.T)}k`], [['MC', 'unchanged', 'up by the tax', 'unchanged'], ['quantity', M0.Q, MU.Q, ML.Q], ['price', usd(M0.P), usd(MU.P), usd(ML.P)], ['ATC at that quantity', usd(M0.atc, 2), usd(MU.atc, 2), usd(ML.atc, 2)], ['profit', `${usd(M0.profit)}k`, `${usd(MU.profit, 1)}k`, `${usd(ML.profit)}k`]]);
const regTable = tbl(['price', 'rule', 'homes (thousand)', 'profit', 'deadweight loss'], [
  [usd(RM.P), 'unregulated: MR = MC', RM.Q, `${usd(M.regProfit(RM.P))}k`, `${usd(M.regDWL(RM.P))}k`],
  [usd(RF.P), 'fair return: P = ATC', RF.Q, `${usd(M.regProfit(RF.P))}k`, `${usd(M.regDWL(RF.P))}k`],
  [usd(RE.P), 'socially optimal: P = MC', RE.Q, `${usd(M.regProfit(RE.P))}k`, '$0']]);
const Q0 = M.quintiles(M.LOR.k0), Q1 = M.quintiles(M.LOR.k1);
const lorTable = tbl(['share of income going to', 'poorest fifth', '2nd', '3rd', '4th', 'richest fifth'], [['market income', ...Q0.map(v => `${v.toFixed(1)}%`)], ['after taxes and transfers', ...Q1.map(v => `${v.toFixed(1)}%`)]]);
const T = M.TAX;
const taxTable = tbl(['income', ...T.kinds.map(k => k.name)], T.inc.map((y, i) => [`${usd(y)}k`, ...T.kinds.map(k => `${usd(k.paid[i], 1)}k (${pc(k.rates[i])})`)]));
const C = M.COM, F = M.FREE, W = M.WAGE;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Market failure and the role of government', sub: 'externalities, public goods and inequality',
    body: `
      <p class="lede">A competitive market makes the quantity at which buyers’ benefit from the last unit equals sellers’ cost of it. That is the best quantity for society only when the buyers and sellers bear every benefit and every cost.</p>
      <p>The figure shows a hypothetical chemical. Its makers pay for their workers and materials, so supply is their <b>marginal private cost</b>. The smoke from their factory costs the town downwind ${usd(N.mec)} for every barrel, a cost no buyer or seller pays. Add it on and the red curve, <b>marginal social cost</b>, sits above supply. The market makes ${NM.Q} thousand barrels a week; society would be best off with ${NO.Q}. The red triangle is what the extra barrels waste.</p>
      <p>That is a <b>market failure</b>: the market’s own outcome is not the efficient one. This chapter finds where markets fail (externalities, public goods, common resources, market power), what governments can do about each (taxes, subsidies, regulation, price controls, antitrust), and how markets distribute income, and how unequally.</p>
      <p>This is Unit 6 of AP Microeconomics, 8–13% of the multiple-choice section. It draws on everything before it: surplus and taxes from Unit 2, costs from Unit 3, monopoly from Unit 4 and factor payments from Unit 5.</p>`,
    cam: { target: [ST.neg + 0.2, 0.1, 0], az: -16, el: 9, dist: 33 }, lit: 'dwl', look: {}, scene: 'neg',
    fig: 'The cost the market leaves out',
  },
  {
    kicker: '6.1', title: 'Socially efficient outcomes', sub: 'where marginal social benefit equals marginal social cost',
    body: `
      <p class="lede">The <b>socially optimal</b> (allocatively efficient) quantity is where the <b>marginal social benefit</b> of the last unit equals its <b>marginal social cost</b>: MSB = MSC. There, total economic surplus is as large as it can be.</p>
      <p>Suppose the chemical caused no harm. Then the demand curve is the marginal benefit to society of each barrel and the supply curve its marginal cost to society. They cross at ${NM.Q} thousand barrels and ${usd(NM.P)}, and the total surplus (consumer plus producer surplus, blue) is ${usd(M.TS)}k.</p>
      <p>The figure sweeps the quantity either side of that:</p>
      ${effTable}
      <ul>
        <li>At ${q1}, the next barrel is worth ${usd(N.D(q1))} to someone and costs only ${usd(N.S(q1))} to make. Every barrel up to ${NM.Q} adds surplus, and leaving them unmade loses it.</li>
        <li>At ${q2}, the last barrels cost more to make than anyone values them: ${usd(N.S(q2))} against ${usd(N.D(q2))}. Each one destroys surplus.</li>
      </ul>
      <p>The surplus lost at any quantity other than the efficient one is <b>deadweight loss</b> (red). In a perfectly competitive market with no externalities, buyers pay the price where their marginal benefit equals sellers’ marginal cost, so the market lands on MSB = MSC by itself: the market equilibrium is the socially optimal quantity. That is why economists call such markets <b>socially efficient</b>.</p>`,
    cam: { target: [ST.eff, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'effdwl', look: {}, scene: 'eff',
    fig: 'Surplus is largest at MSB = MSC',
  },
  {
    kicker: '6.1', title: 'Why markets fail', sub: 'private incentives and deadweight loss',
    body: `
      <p class="lede">Rational buyers and sellers equate <i>private</i> marginal benefit with <i>private</i> marginal cost. When those differ from the social ones, or when someone has market power, the market’s choice is not the efficient one.</p>
      <p>The market equilibrium equals the socially optimal quantity only when all social benefits and costs are borne (<b>internalized</b>) by the people in the market. It departs from it when there is:</p>
      <ul>
        <li><b>market power</b>: a monopoly, an oligopoly or a monopolistically competitive firm restricts output to raise its price, so P &gt; MC at the quantity it makes (Unit 4);</li>
        <li><b>externalities</b>, negative or positive, in production or consumption (6.2);</li>
        <li><b>asymmetric information</b>: one side knows more than the other (a used car’s seller, an insurance buyer), so some trades worth making never happen;</li>
        <li><b>public goods</b>, which markets make too few of, or none (6.3).</li>
      </ul>
      <p>Making any quantity other than the efficient one causes deadweight loss. On a graph it is a triangle between MSB and MSC, from the quantity made to the efficient quantity, so its area is ½ × base × height. At ${q2} thousand barrels above: ½ × (${q2} − ${NM.Q}) × (${usd(N.S(q2))} − ${usd(N.D(q2))}) = ${usd(M.effDWL(q2))}k a week.</p>
      <p>Policymakers weigh fixes with <b>cost-benefit analysis</b>: a policy is worth it when what it gains exceeds what it costs. A well-designed policy removes the inefficiency by making the market’s choice land where MSB = MSC.</p>`,
    cam: { target: [ST.eff + 0.4, 0.2, 0], az: 6, el: 6, dist: 27 }, lit: 'qline', look: {}, scene: 'eff',
    fig: 'Any other quantity wastes surplus',
  },
  {
    kicker: '6.2', title: 'Negative externalities', sub: 'marginal social cost above marginal private cost',
    body: `
      <p class="lede">An <b>externality</b> is a cost or benefit of a market transaction that falls on someone outside it. A <b>negative externality</b> is an external cost: pollution, noise, congestion.</p>
      <p>The chemical makers respond to their own costs, not the town’s. Supply is <b>marginal private cost</b> (MPC). The <b>marginal external cost</b> (MEC, blue arrow) is ${usd(N.mec)} a barrel, so</p>
      <p style="text-align:center">MSC = MPC + MEC</p>
      <p>and the red MSC curve lies ${usd(N.mec)} above supply. Nothing harms buyers beyond their own purchase, so demand is both <b>marginal private benefit</b> and marginal social benefit.</p>
      <ul>
        <li>The market: MPB = MPC at ${NM.Q} thousand barrels and ${usd(NM.P)}.</li>
        <li>The social optimum: MSB = MSC at ${NO.Q} thousand barrels and ${usd(NO.P)}.</li>
      </ul>
      <p>A negative externality leads to <b>overproduction</b>, at too low a price. Each barrel from ${NO.Q} to ${NM.Q} costs society more than it is worth. The deadweight loss is the triangle between MSC and demand over those barrels, pointing back toward the optimum: ½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k a week.</p>
      <p>Draw it the way the exam does: label MPC (= S), MSC above it, D = MPB = MSB, the market quantity <i>Q</i><sub>m</sub> where D meets MPC and the socially optimal <i>Q</i>* where D meets MSC, and shade the triangle between them.</p>`,
    cam: { target: [ST.neg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msc', look: {}, scene: 'neg',
    fig: 'Too much is made',
  },
  {
    kicker: '6.2', title: 'Positive externalities', sub: 'marginal social benefit above marginal private benefit',
    body: `
      <p class="lede">A <b>positive externality</b> is an external benefit: a flu shot also protects the people you would have infected; education, research and a well-kept garden help others too.</p>
      <p>In a hypothetical city, buyers of flu shots weigh only their own protection, so demand is <b>marginal private benefit</b> (MPB). Each shot also gives others a <b>marginal external benefit</b> (MEB) of ${usd(P.meb)}:</p>
      <p style="text-align:center">MSB = MPB + MEB</p>
      <ul>
        <li>The market: MPB = MPC at ${PM.Q} thousand shots and ${usd(PM.P)}.</li>
        <li>The social optimum: MSB = MSC at ${PO.Q} thousand shots, where MSC is ${usd(PO.P)}.</li>
      </ul>
      <p>A positive externality leads to <b>underproduction</b>: the shots from ${PM.Q} to ${PO.Q} thousand are worth more to society than they cost, but nobody buys them. The deadweight loss is the triangle between MSB and supply over those shots, pointing out toward the optimum: ½ × ${PO.Q - PM.Q} × ${usd(P.meb)} = ${usd(M.POS_DWL)}k.</p>
      <p>Externalities arise because <b>property rights</b> are not well defined (no one owns the air the smoke goes into), or because <b>transaction costs</b> are too high for the people affected to bargain with the people causing them (a whole city cannot pay each person to get a shot). Rational agents respond to private costs and benefits, not external ones.</p>
      <p>The same idea runs through a public good: when a good is non-excludable, people have the incentive to <b>free ride</b>, enjoying it without paying (6.3).</p>`,
    cam: { target: [ST.pos, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msb', look: {}, scene: 'pos',
    fig: 'Too little is bought',
  },
  {
    kicker: '6.2', title: 'Correcting a negative externality', sub: 'a Pigouvian tax, regulation, property rights',
    body: `
      <p class="lede">A per-unit tax equal to the marginal external cost, a <b>Pigouvian tax</b>, makes producers pay the full social cost of each unit, and the market then chooses the socially optimal quantity.</p>
      <p>Tax each barrel ${usd(N.mec)}. Supply rises by the tax, onto MSC. The new equilibrium:</p>
      <ul>
        <li>quantity falls from ${NM.Q} to ${PE.Q} thousand barrels, the socially optimal quantity;</li>
        <li>buyers pay ${usd(PE.Pb)}; sellers keep ${usd(PE.Ps)} after the tax;</li>
        <li>the government collects ${usd(N.mec)} × ${PE.Q} = ${usd(PE.rev)}k a week (blue);</li>
        <li>the deadweight loss of ${usd(M.NEG_DWL)}k is gone. The externality has been <b>internalized</b>.</li>
      </ul>
      <p>A tax here <i>removes</i> deadweight loss, where in a market with no externality it creates it (6.4). The difference is what the tax corrects.</p>
      <p>Other policies for negative externalities:</p>
      <ul>
        <li><b>Environmental regulation</b>: a limit on emissions, or a required technology.</li>
        <li><b>Assigning property rights</b>: if the town owns clean air, the factory must pay it to pollute.</li>
        <li><b>Reassigning rights through private transactions</b>: tradable pollution permits, bought and sold, let the firms that can cut pollution most cheaply do the cutting. When transaction costs are low, the parties can bargain to the efficient outcome themselves (the Coase theorem).</li>
      </ul>`,
    cam: { target: [ST.pigou, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'taxS', look: {}, scene: 'pigou',
    fig: 'A tax equal to the external cost',
  },
  {
    kicker: '6.2', title: 'Correcting a positive externality', sub: 'a Pigouvian subsidy, public provision',
    body: `
      <p class="lede">A per-unit subsidy equal to the marginal external benefit, a <b>Pigouvian subsidy</b>, makes buyers count the benefit to others, and the market chooses the socially optimal quantity.</p>
      <p>Pay each buyer of a flu shot ${usd(P.meb)}. What buyers are willing to pay rises by the subsidy: demand moves up onto MSB. The new equilibrium:</p>
      <ul>
        <li>quantity rises from ${PM.Q} to ${SE.Q} thousand shots, the socially optimal quantity;</li>
        <li>sellers receive ${usd(SE.Ps)} a shot; buyers pay ${usd(SE.Ps)} − ${usd(P.meb)} = ${usd(SE.Pb)} after the subsidy;</li>
        <li>the subsidy costs the government ${usd(P.meb)} × ${SE.Q} = ${usd(SE.cost)}k (blue);</li>
        <li>the deadweight loss of ${usd(M.POS_DWL)}k is gone.</li>
      </ul>
      <p>The subsidy could go to sellers instead: supply would fall by ${usd(P.meb)} and the market would reach the same ${SE.Q} thousand shots at the same prices. Who receives a per-unit tax or subsidy does not change who ends up bearing or gaining it.</p>
      <p>Other policies for positive externalities: <b>public provision</b> (free shots at public clinics, public schools), and rules that require the good (school vaccination requirements).</p>`,
    cam: { target: [ST.subsidy, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'subD', look: {}, scene: 'subsidy',
    fig: 'A subsidy equal to the external benefit',
  },
  {
    kicker: '6.3', title: 'Private and public goods', sub: 'rival or not, excludable or not',
    body: `
      <p class="lede">Two questions sort every good. Is it <b>rival</b>: does one person’s use leave less for others? Is it <b>excludable</b>: can people who do not pay be kept from using it?</p>
      ${goodsTable}
      <ul>
        <li><b>Private goods</b> are rival and excludable: ${M.GOODS[0].eg}. Markets provide them well.</li>
        <li><b>Public goods</b> are non-rival and non-excludable: ${M.GOODS[3].eg}. One more person protected costs nothing extra, and no one can be left out.</li>
        <li><b>Common resources</b> (open-access resources) are rival but non-excludable: ${M.GOODS[2].eg}.</li>
        <li><b>Club goods</b> are non-rival (up to crowding) but excludable: ${M.GOODS[1].eg}.</li>
      </ul>
      <p>The kind of good changes how people behave. A firm can sell a private good because it can refuse it to anyone who will not pay. It cannot do that with a public good, so it can rarely sell one at all.</p>
      <p>Governments also sometimes produce <i>private</i> goods and give free access to them, such as public education: a seat in a classroom is rival and excludable, but the government chooses to provide it to everyone.</p>`,
    cam: { target: [ST.goods - 0.8, 0.4, 0], az: -3, el: 4, dist: 33 }, lit: 'public', look: {}, scene: 'goods',
    fig: 'Rival and excludable, or not',
  },
  {
    kicker: '6.3', title: 'The free-rider problem', sub: 'why markets underprovide public goods',
    body: `
      <p class="lede">A <b>free rider</b> enjoys a good without paying for it. When a good is non-excludable, everyone has that incentive, so private individuals usually lack the incentive to produce public goods.</p>
      <p>A hypothetical street of three houses could put up a streetlight for ${usd(F.cost)}. It would be worth ${F.vals.map((v, i) => `${usd(v)} to ${F.who[i]}`).join(', ')}.</p>
      <ul>
        <li>The light is non-rival: all three enjoy all of it. So its value to the street is the <i>sum</i>: ${F.vals.map(v => usd(v)).join(' + ')} = ${usd(M.FREE_SUM)}, more than its cost. It should be built.</li>
        <li>No one will build it alone: the most anyone gains is ${usd(Math.max(...F.vals))}, less than ${usd(F.cost)}.</li>
        <li>Nor will they easily share the cost: the light is non-excludable, so each hopes the others pay and they enjoy it free. Each understates what it is worth to them.</li>
      </ul>
      <p>So a market provides too little of a public good, or none: a market failure. That leaves <b>government</b> as the usual producer, paying with taxes everyone must pay, which ends free riding. National defense, flood defenses and basic research are provided this way.</p>`,
    cam: { target: [ST.free + 0.2, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'together', look: {}, scene: 'free',
    fig: 'Worth it together, to no one alone',
  },
  {
    kicker: '6.3', title: 'Common resources', sub: 'the tragedy of the commons',
    body: `
      <p class="lede">A <b>common resource</b> is rival but non-excludable. Each user takes what they want and ignores what that leaves for others, so private individuals overuse it: the <b>tragedy of the commons</b>.</p>
      <p>On a hypothetical lake, each boat lands ${C.a} − <i>n</i> tonnes a week when <i>n</i> boats fish it: the more boats, the fewer fish each. Running a boat for a week costs the worth of ${C.cost} tonnes.</p>
      <ul>
        <li>A new boat compares <i>its own</i> catch with its cost. It joins while catch per boat is above ${C.cost} tonnes, so boats keep coming until there are ${M.N_OPEN}, each catching ${M.avgCatch(M.N_OPEN)} tonnes, just its cost. The lake yields nothing above what the boats cost.</li>
        <li>But each new boat also lowers every other boat’s catch: an external cost. What one more boat adds to the lake’s total (blue) is its own catch minus what it takes from the others. That equals the cost at ${M.N_EFF} boats, the best number: ${M.N_EFF} boats land ${M.total(M.N_EFF)} tonnes for a cost of ${C.cost * M.N_EFF}, a gain of ${M.rent(M.N_EFF)} tonnes a week.</li>
      </ul>
      <p>Open access brings twice as many boats, a smaller net gain (none), and a fish stock fished down. The same logic overgrazes shared pasture, overpumps groundwater and fills the air with carbon.</p>
      <p>Fixes make the resource behave as if someone owned it: fishing licenses or catch quotas, a fee per boat, or property rights (a tradable share of the catch).</p>`,
    cam: { target: [ST.commons + 1, 0, 0], az: -3, el: 3, dist: 35 }, lit: 'boats', look: {}, scene: 'commons',
    fig: 'Boats crowd in until nothing is left over',
  },
  {
    kicker: '6.4', title: 'Per-unit taxes and subsidies', sub: 'who pays, who loses, what is lost',
    body: `
      <p class="lede">A per-unit tax drives a wedge between what buyers pay and what sellers keep. In a competitive market with no externality, it shrinks the quantity and creates deadweight loss.</p>
      <p>A hypothetical competitive market, before and after a tax of ${usd(PT.t, 2)} a unit on sellers (supply rises by the tax):</p>
      ${ptTable}
      <p>Consumer surplus falls by ${usd(PTS.cs - PTE.cs, 1)}k and producer surplus by ${usd(PTS.ps - PTE.ps, 1)}k: ${usd(PTS.cs - PTE.cs + PTS.ps - PTE.ps, 1)}k in all. The government gets ${usd(PTE.rev, 1)}k of it. The rest, ${usd(PTE.dwl, 1)}k, goes to no one: the deadweight loss, the trades between ${PTE.Q} and ${P0.Q} thousand units that the tax stops.</p>
      <p>Who bears the tax depends on <b>price elasticity</b>, not on who sends the money. Here buyers pay ${usd(PTE.Pb - P0.P, 2)} more and sellers keep ${usd(P0.P - PTE.Ps, 2)} less: buyers bear ${pc(M.PT_BUY)}, because demand is the more inelastic (steeper) side. Swap the slopes and buyers would bear ${pc(PT.ss / (PT.ss - PT.ds))}. The more inelastic side bears more of the tax; and the more elastic demand or supply is, the more the quantity falls and the larger the deadweight loss.</p>
      <p>A per-unit <b>subsidy</b> works in reverse: supply moves down by the subsidy, quantity rises past the efficient one, buyers pay less and sellers receive more, and the government’s cost exceeds the gain to buyers and sellers by a deadweight loss.</p>`,
    cam: { target: [ST.pertax, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ptdwl', look: {}, scene: 'pertax',
    fig: 'The wedge of a tax',
  },
  {
    kicker: '6.4', title: 'Taxing a monopoly', sub: 'lump-sum or per unit',
    body: `
      <p class="lede">A <b>lump-sum tax</b> (a fixed amount, however much is sold) changes only fixed cost. It leaves marginal cost alone, so a firm’s price and quantity do not change. A <b>per-unit tax</b> raises marginal cost, so the firm makes less and charges more.</p>
      <p>A hypothetical drug maker with a patent is a monopoly. It makes the quantity where MR = MC and charges the price on the demand curve above it:</p>
      ${monoTable}
      <ul>
        <li><b>Per-unit tax</b> of ${usd(MO.t)} a dose: MC and ATC both rise by ${usd(MO.t)}. MR = MC at a smaller quantity, ${MU.Q} thousand, and the price rises to ${usd(MU.P)}. Consumers pay ${usd(MU.P - M0.P)} of the ${usd(MO.t)} tax; the deadweight loss of the monopoly grows.</li>
        <li><b>Lump-sum tax</b> of ${usd(MO.T)}k: only ATC rises. MC is unchanged, so MR = MC at the same ${ML.Q} thousand doses and ${usd(ML.P)}. Profit falls by exactly the tax, from ${usd(M0.profit)}k to ${usd(ML.profit)}k; nothing else changes. The same holds for a lump-sum subsidy, or a license fee.</li>
      </ul>
      <p>So a lump-sum tax takes some of a monopoly’s profit without making its inefficiency worse; a per-unit tax worsens it. The rule is the same for every market structure: only a change in marginal cost or marginal benefit changes the quantity.</p>`,
    cam: { target: [ST.mono, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'monotax', look: {}, scene: 'mono',
    fig: 'MC moves, or only ATC does',
  },
  {
    kicker: '6.4', title: 'Regulating a monopoly', sub: 'price ceilings, a natural monopoly’s subsidy, and antitrust',
    body: `
      <p class="lede">A price ceiling on a monopoly can <i>raise</i> its output. Below the monopoly price, the ceiling becomes the firm’s marginal revenue, so it sells every unit buyers want at that price.</p>
      <p>A hypothetical water utility is a <b>natural monopoly</b>: its pipes cost ${usd(R.F)}k a month however many homes it serves, and each extra home costs ${usd(R.mc)}, so ATC falls across the whole market. The figure lowers a ceiling from the monopoly price:</p>
      ${regTable}
      <ul>
        <li><b>Unregulated</b>, it charges ${usd(RM.P)}, serves ${RM.Q} thousand homes and earns ${usd(M.regProfit(RM.P))}k.</li>
        <li><b>Fair-return price</b>, P = ATC = ${usd(RF.P)}: it serves ${RF.Q} thousand homes and earns a normal profit. More efficient, but some deadweight loss remains.</li>
        <li><b>Socially optimal price</b>, P = MC = ${usd(RE.P)}: it serves ${RE.Q} thousand homes, the allocatively efficient quantity, with no deadweight loss. But ATC there is ${usd(M.rATC(RE.Q))}, so it loses ${usd(-M.regProfit(RE.P))}k a month, its whole fixed cost. To stay open at the efficient quantity, a natural monopoly needs a <b>lump-sum subsidy</b> of that size.</li>
      </ul>
      <p>Price controls act differently by market structure. In perfect competition a binding ceiling cuts the quantity and causes a shortage; on a monopoly, a ceiling between MC and the monopoly price raises the quantity. A ceiling below where MC meets demand causes a shortage in either. Likewise a minimum wage set in a monopsony labor market can raise employment (Unit 5), where in a competitive one it lowers it.</p>
      <p><b>Antitrust policy</b> tries to make markets more competitive: blocking mergers that would create market power, breaking up monopolies, and banning price-fixing by colluding firms (in the US, the Sherman Act of 1890 and the Clayton Act of 1914).</p>`,
    cam: { target: [ST.reg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ceiling', look: {}, scene: 'reg',
    fig: 'A ceiling down to P = MC',
  },
  {
    kicker: '6.5', title: 'Measuring inequality', sub: 'the Lorenz curve and the Gini coefficient',
    body: `
      <p class="lede">A <b>Lorenz curve</b> shows what share of all income goes to the poorest 20%, 40%, 60% … of households. The further it sags below the line of equality, the more unequal the distribution.</p>
      <p>If every household had the same income, the poorest 40% would get 40% of it: the 45° <b>line of equality</b>. Real Lorenz curves bow below it. A hypothetical country’s, by fifths of households:</p>
      ${lorTable}
      <p>The <b>Gini coefficient</b> sums the curve up in one number: the area between the line of equality and the Lorenz curve (<i>A</i>) as a share of the whole triangle under the line (<i>A</i> + <i>B</i>). It runs from 0 (perfect equality) to 1 (one household gets everything). Here it falls from ${g(M.gini(M.LOR.k0))} for market income to ${g(M.gini(M.LOR.k1))} after taxes and transfers. A higher Gini means more inequality.</p>
      <p>Lorenz curves and Gini coefficients compare distributions across countries, across policies (before and after taxes, as here) and over time. Income levels and poverty rates also vary greatly within a country, across groups by age, gender and race. The AP exam asks you to read and compare these measures, not to draw a Lorenz curve or calculate a Gini.</p>
      <p>Income is a flow (earnings in a year); <b>wealth</b> is a stock (what a household owns, less what it owes). Wealth is usually distributed far more unequally than income.</p>`,
    cam: { target: [ST.lorenz, 0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'lorenz', look: {}, scene: 'lorenz',
    fig: 'Bowed below the line of equality',
  },
  {
    kicker: '6.5', title: 'Sources of inequality', sub: 'marginal products, and what shapes them',
    body: `
      <p class="lede">In factor markets, each factor of production is paid the value of its marginal product. Different people bring different amounts and kinds of factors, so markets produce different incomes.</p>
      <p>Three hypothetical workers at the same firm, whose output sells for ${usd(W.P)} a unit. One more hour of each makes ${W.mp.join(', ')} units, so the firm will pay each the value of that hour: ${W.mp.map((m, i) => `${m} × ${usd(W.P)} = ${usd(M.WAGES[i])}`).join('; ')}. Their incomes differ ${M.WAGES.at(-1) / M.WAGES[0]}-fold because their marginal products do.</p>
      <p>Sources of income and wealth inequality include:</p>
      <ul>
        <li><b>Human capital</b>: education, training and skill raise marginal product.</li>
        <li><b>Social capital</b>: networks and connections that open jobs and opportunities.</li>
        <li><b>Inheritance</b>: wealth passed on earns income (rent, interest, profit) without work.</li>
        <li><b>Discrimination</b>, which pays some groups less than their marginal product or keeps them from some jobs.</li>
        <li><b>Access to financial markets</b>: those who can borrow can invest in education or a business.</li>
        <li><b>Mobility</b>: whether people can move to where their work is worth most.</li>
        <li><b>Bargaining power</b> within firms, labor unions and families.</li>
        <li><b>Tax structures</b>: progressive and regressive taxes (next page).</li>
      </ul>`,
    cam: { target: [ST.wages, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'wage', look: {}, scene: 'wages',
    fig: 'Paid the value of the marginal product',
  },
  {
    kicker: '6.5', title: 'Taxes and transfers', sub: 'progressive, proportional and regressive',
    body: `
      <p class="lede">A tax is judged by its <b>average tax rate</b>, the tax paid as a share of income, across incomes. <b>Progressive</b>: the rate rises with income. <b>Proportional</b> (a flat tax): it stays the same. <b>Regressive</b>: it falls.</p>
      <p>Three hypothetical taxes at four incomes (thousand dollars a year), tax paid and average rate:</p>
      ${taxTable}
      <p>Under the regressive tax, the ${usd(T.inc[3])}k household still pays more dollars (${usd(T.kinds[2].paid[3], 1)}k against ${usd(T.kinds[2].paid[0], 1)}k) but a smaller <i>share</i> of its income: ${pc(T.kinds[2].rates[3])} against ${pc(T.kinds[2].rates[0])}. Judge by the rate, not the amount.</p>
      <ul>
        <li>The US federal income tax is progressive: higher brackets of income are taxed at higher marginal rates.</li>
        <li>Sales taxes are usually regressive: poorer households spend a larger share of their income, so pay a larger share of it in sales tax.</li>
        <li>A payroll tax with an earnings cap, like the US Social Security tax, is regressive above the cap.</li>
      </ul>
      <p><b>Transfer payments</b> are payments from the government for which no good or service is given in return: unemployment benefits, food assistance, Social Security. Progressive taxes and transfers move the Lorenz curve toward the line of equality and lower the Gini coefficient, as on the page before. Regressive taxes widen inequality.</p>`,
    cam: { target: [ST.taxes, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'rates', look: {}, scene: 'taxes',
    fig: 'The rate rises, holds, or falls',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ne = s => { const e = M.negE(M.clk(s, 'neg')); return { e, o: N.eq(0, e) }; };
const po = s => { const e = M.posE(M.clk(s, 'pos')); return { e, o: P.eq(e, 0) }; };
const eq = s => M.effQ(M.clk(s, 'eff'));
const pg = s => M.pigAt(M.pigT(M.clk(s, 'pigou')));
const sb = s => M.subAt(M.subS(M.clk(s, 'subsidy')));
const pt = s => M.ptAt(M.ptT(M.clk(s, 'pertax')));
const mo = s => { const x = M.monoTax(M.clk(s, 'mono')); return { x, e: M.monoAt(x.t, x.T) }; };
const rp = s => M.regP(M.clk(s, 'reg'));
const goodPlate = G => ({ text: `${G.name}: ${G.rival ? 'rival' : 'non-rival'} and ${G.excl ? 'excludable' : 'non-excludable'}. ${G.key === 'public' ? 'Markets underprovide them because of free riders; governments usually provide them.' : G.key === 'common' ? 'Open to all but used up by use, so overused.' : G.key === 'club' ? 'Sold to members; one more user costs nothing until it is crowded.' : 'Markets provide them efficiently.'}`, facts: () => [['examples', G.eg]] });
export const PLATES = {
  market: { text: 'The market for the chemical: demand is buyers’ marginal benefit, private and social; supply is the firms’ marginal private cost.', facts: () => [['demand', `P = ${N.d0} − Q`], ['supply (MPC)', `P = ${N.s0} + Q`]] },
  meq: { text: 'Where demand meets supply: what the market makes when buyers and sellers weigh only their own costs and benefits.', facts: () => [['Qm', `${NM.Q} thousand barrels`], ['price', usd(NM.P)]] },
  msc: { text: 'Marginal social cost: the firms’ cost of a barrel plus the external cost of its smoke to the town. The blue arrow is the external cost per barrel.', facts: s => [['MEC', usd(ne(s).e)], ['MSC', 'MPC + MEC']] },
  opt: { text: 'The social optimum, where marginal social benefit equals marginal social cost.', facts: s => [['Q*', `${ne(s).o.Q.toFixed(1)} thousand barrels`], ['price', usd(ne(s).o.P, 1)]] },
  dwl: { text: 'Deadweight loss: the barrels from Q* to Qm, each costing society more than it is worth. Overproduction.', facts: s => { const { e, o } = ne(s); return [['units too many', (NM.Q - o.Q).toFixed(1)], ['area', `${usd((NM.Q - o.Q) * e / 2)}k a week`], ['at full MEC', `½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k`]]; } },
  effmkt: { text: 'A market with no externality: demand is marginal social benefit and supply marginal social cost, so the equilibrium is the efficient quantity.', facts: () => [['Q*', `${NM.Q}`], ['P*', usd(NM.P)], ['most total surplus', `${usd(M.TS)}k`]] },
  surplus: { text: 'Total surplus on the units made: what they are worth to buyers minus what they cost sellers.', facts: s => [['quantity', eq(s).toFixed(1)], ['total surplus', `${usd(M.surplusAt(eq(s)))}k`]] },
  effdwl: { text: 'Deadweight loss: the surplus lost at a quantity other than the efficient one, by making too little or too much.', facts: s => [['quantity', eq(s).toFixed(1)], ['deadweight loss', `${usd(M.effDWL(eq(s)))}k`]] },
  qline: { text: 'The quantity made, and the marginal benefit and marginal cost of the last unit: MSB on demand, MSC on supply.', facts: s => { const q = eq(s); return [['MSB', usd(N.D(q), 1)], ['MSC', usd(N.S(q), 1)], ['', N.D(q) > N.S(q) + 0.5 ? 'MSB > MSC: make more' : N.S(q) > N.D(q) + 0.5 ? 'MSC > MSB: make less' : 'MSB = MSC']]; } },
  posmkt: { text: 'The market for flu shots: demand is buyers’ marginal private benefit; supply is the marginal cost, private and social.', facts: () => [['demand (MPB)', `P = ${P.d0} − Q`], ['supply', `P = ${P.s0} + Q`], ['market', `${PM.Q} thousand at ${usd(PM.P)}`]] },
  msb: { text: 'Marginal social benefit: the buyer’s own benefit plus the protection the shot gives others. The blue arrow is the external benefit per shot.', facts: s => [['MEB', usd(po(s).e)], ['MSB', 'MPB + MEB']] },
  posopt: { text: 'The social optimum, where marginal social benefit equals marginal social cost.', facts: s => [['Q*', `${po(s).o.Q.toFixed(1)} thousand shots`]] },
  posdwl: { text: 'Deadweight loss: shots from Qm to Q* worth more to society than they cost, not bought. Underproduction.', facts: s => { const { e, o } = po(s); return [['units too few', (o.Q - PM.Q).toFixed(1)], ['area', `${usd((o.Q - PM.Q) * e / 2)}k`]]; } },
  pigmkt: { text: 'The chemical market: demand, supply before the tax (MPC) and marginal social cost.', facts: () => [['MEC', usd(N.mec)], ['Q*', `${NO.Q}`]] },
  taxS: { text: 'Supply with a per-unit tax on sellers: their marginal cost plus the tax. At a tax equal to the external cost, it lies on MSC.', facts: s => [['tax', usd(pg(s).t)], ['full Pigouvian tax', usd(N.mec)]] },
  pigeq: { text: 'The equilibrium with the tax. Buyers pay Pb; sellers keep Ps = Pb − tax.', facts: s => { const a = pg(s); return [['Q', a.Q.toFixed(1)], ['Pb', usd(a.Pb, 1)], ['Ps', usd(a.Ps, 1)]]; } },
  pigrev: { text: 'Tax revenue: the tax per barrel times the barrels sold.', facts: s => [['revenue', `${usd(pg(s).rev)}k`]] },
  pigdwl: { text: 'The deadweight loss left: barrels still made beyond Q*. It vanishes when the tax equals the external cost.', facts: s => [['deadweight loss', `${usd(pg(s).dwl, 1)}k`]] },
  submkt: { text: 'The flu-shot market: demand before the subsidy (MPB), marginal social benefit, and supply.', facts: () => [['MEB', usd(P.meb)], ['Q*', `${PO.Q}`]] },
  subD: { text: 'Demand with a per-unit subsidy to buyers: their own benefit plus the subsidy. At a subsidy equal to the external benefit, it lies on MSB.', facts: s => [['subsidy', usd(sb(s).s)], ['full Pigouvian subsidy', usd(P.meb)]] },
  subeq: { text: 'The equilibrium with the subsidy. Sellers receive Ps; buyers pay Pb = Ps − subsidy.', facts: s => { const a = sb(s); return [['Q', a.Q.toFixed(1)], ['Ps', usd(a.Ps, 1)], ['Pb', usd(a.Pb, 1)]]; } },
  subcost: { text: 'The cost of the subsidy to the government: the subsidy per shot times the shots bought.', facts: s => [['cost', `${usd(sb(s).cost)}k`]] },
  subdwl: { text: 'The deadweight loss left: shots between the quantity bought and Q*.', facts: s => [['deadweight loss', `${usd(sb(s).dwl, 1)}k`]] },
  ...Object.fromEntries(M.GOODS.map(G => [G.key, goodPlate(G)])),
  values: { text: 'What the streetlight is worth to each neighbor on their own. Each is less than its cost.', facts: () => F.vals.map((v, i) => [F.who[i], usd(v)]) },
  together: { text: 'The light is non-rival, so its value to the street is the sum of the three benefits.', facts: () => [['sum', `${usd(M.FREE_SUM)}`], ['cost', usd(F.cost)]] },
  cost: { text: 'The cost of the streetlight. Above any one benefit, below their sum: worth building, but no one buys it alone.', facts: () => [['cost', usd(F.cost)]] },
  catch: { text: 'Catch per boat: each boat’s own weekly catch, falling as more boats share the lake.', facts: () => [['with n boats', `${C.a} − n tonnes`]] },
  marg: { text: 'What one more boat adds to the lake’s total catch: its own catch minus what it takes from all the others.', facts: () => [['with n boats', `${C.a} − 2n tonnes`], ['equals the cost at', `${M.N_EFF} boats`]] },
  boatcost: { text: 'What it costs to run a boat for a week, in tonnes of fish.', facts: () => [['cost', `${C.cost} tonnes`]] },
  boats: { text: 'The boats fishing the lake. Each joins while its own catch beats its cost, so they come until catch per boat equals cost.', facts: s => { const n = M.comN(M.clk(s, 'commons')); return [['boats', `${Math.round(n)}`], ['catch per boat', `${M.avgCatch(n).toFixed(1)} t`], ['net gain', `${M.rent(n).toFixed(1)} t`], ['open access / best', `${M.N_OPEN} / ${M.N_EFF}`]]; } },
  ptmkt: { text: 'A competitive market with no externality, before the tax.', facts: () => [['Q', `${P0.Q} thousand`], ['P', usd(P0.P, 2)]] },
  ptS: { text: 'Supply with a per-unit tax on sellers: raised by the tax at every quantity.', facts: s => [['tax', usd(pt(s).t, 2)]] },
  pteq: { text: 'The market with the tax: buyers pay Pb, sellers keep Ps, and the quantity falls.', facts: s => { const a = pt(s); return [['Q', a.Q.toFixed(1)], ['Pb', usd(a.Pb, 2)], ['Ps', usd(a.Ps, 2)]]; } },
  ptrev: { text: 'Tax revenue: the tax times the quantity sold, taken from consumer and producer surplus.', facts: s => [['revenue', `${usd(pt(s).rev, 1)}k`]] },
  ptdwl: { text: 'Deadweight loss: trades worth more to buyers than they cost sellers, that the tax stops.', facts: s => [['deadweight loss', `${usd(pt(s).dwl, 1)}k`], ['buyers bear', pc(M.PT_BUY)]] },
  monomkt: { text: 'The monopoly’s demand and marginal revenue. MR falls twice as fast as demand.', facts: () => [['demand', `P = ${MO.a} − Q`], ['MR', `${MO.a} − 2Q`]] },
  monocost: { text: 'Marginal cost and average total cost before any tax.', facts: () => [['MC', `${MO.c} + Q`], ['fixed cost', `${usd(MO.F)}k`]] },
  monotax: { text: 'Costs with the tax. A per-unit tax lifts MC and ATC; a lump-sum tax lifts ATC only, so MR = MC where it was.', facts: s => { const { x } = mo(s); return [['now', x.half ? `lump-sum ${usd(x.T)}k` : `per-unit ${usd(x.t)}`]]; } },
  monoprofit: { text: 'The monopoly’s profit: (P − ATC) × Q.', facts: s => [['profit', `${usd(mo(s).e.profit)}k`]] },
  monopt: { text: 'The quantity where MR = MC, and the price read up on the demand curve.', facts: s => { const { e } = mo(s); return [['Q', e.Q.toFixed(1)], ['P', usd(e.P, 1)], ['ATC', usd(e.atc, 1)]]; } },
  regmkt: { text: 'The water utility: a natural monopoly. Fixed costs are so large that ATC falls over the whole market.', facts: () => [['fixed cost', `${usd(R.F)}k`], ['MC', usd(R.mc)]] },
  regpts: { text: 'Three prices: unregulated (MR = MC), fair return (P = ATC) and socially optimal (P = MC).', facts: () => [['unregulated', `${usd(RM.P)}, ${RM.Q}`], ['fair return', `${usd(RF.P)}, ${RF.Q}`], ['P = MC', `${usd(RE.P)}, ${RE.Q}`]] },
  ceiling: { text: 'A price ceiling. Below the monopoly price it is the firm’s marginal revenue up to the demand curve, so the firm serves every home that will pay it.', facts: s => [['ceiling', usd(rp(s), 1)], ['homes', `${M.rQ(rp(s)).toFixed(1)} thousand`]] },
  regprofit: { text: 'Profit (above ATC) or loss (below it): (P − ATC) × Q. At P = MC the loss is the whole fixed cost.', facts: s => [['profit', `${usd(M.regProfit(rp(s)))}k`]] },
  regdwl: { text: 'Deadweight loss: homes that value water above its marginal cost, not served.', facts: s => [['deadweight loss', `${usd(M.regDWL(rp(s)))}k`]] },
  equality: { text: 'The line of equality: each share of households gets the same share of income.', facts: () => [['Gini', '0']] },
  lorenz0: { text: 'The Lorenz curve of market income, before taxes and transfers.', facts: () => [['Gini', g(M.gini(M.LOR.k0)).toString()]] },
  lorenz: { text: 'The Lorenz curve now: the share of income received by the poorest share of households. Taxes and transfers move it toward the line of equality.', facts: s => [['Gini', M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniA: { text: 'Area A, between the line of equality and the Lorenz curve. The Gini coefficient is A ÷ (A + B).', facts: s => [['Gini', M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniB: { text: 'Area B, under the Lorenz curve. A + B is the whole triangle under the line of equality.', facts: () => [['A + B', 'half the square']] },
  output: { text: 'What one more hour of each worker makes: her marginal product.', facts: () => W.mp.map((m, i) => [W.who[i], `${m} units`]) },
  wage: { text: 'Each wage: the value of the marginal product, the output price times the marginal product.', facts: () => W.mp.map((m, i) => [W.who[i], `${usd(M.WAGES[i])} an hour`]) },
  rates: { text: 'The average tax rate at each income: tax paid ÷ income. Rising: progressive; flat: proportional; falling: regressive.', facts: s => { const x = M.taxAt(M.clk(s, 'taxes')); return [['now', T.kinds[x.k].name], ...T.inc.map((y, i) => [`${usd(y)}k`, `${(100 * x.rates[i]).toFixed(0)}%`])]; } },
};
