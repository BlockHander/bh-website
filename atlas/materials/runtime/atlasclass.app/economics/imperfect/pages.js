// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => `${+x.toFixed(2)}`;                   // a number as short as it can be: 0.5, 2, 7.17
const usd = v => `$${v.toFixed(2)}`;
const k = v => `$${g(v)} thousand`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const T = M.TABLE.slice(3, 10);
const mrTable = tbl(['<i>Q</i> (thousand)', ...T.map(r => r.Q)], [['<i>P</i> ($)', ...T.map(r => r.P)], ['TR ($ thousand)', ...T.map(r => r.TR)], ['MR', ...T.map(r => r.MR)]]);
const S5 = M.step(5);
const structTable = tbl(['', 'firms', 'product', 'entry', 'long-run profit'], [
  ['perfect competition', 'many', 'identical', 'free', 'zero'], ['monopolistic competition', 'many', 'differentiated', 'easy', 'zero'],
  ['oligopoly', 'a few', 'identical or differentiated', 'high barriers', 'can last'], ['monopoly', 'one', 'no close substitutes', 'blocked', 'can last']]);
const welTable = tbl(['$ thousand', 'competitive', 'monopoly'], [
  ['<i>Q</i>, <i>P</i>', `${M.QC}, ${usd(M.PC)}`, `${M.QM}, ${usd(M.PM)}`], ['consumer surplus', g(M.CS_C), g(M.CS_M)], ['producer surplus', g(M.PS_C), g(M.PS_M)],
  ['deadweight loss', 0, g(M.DWL)], ['total surplus', g(M.TS), g(M.CS_M + M.PS_M)]]);
const [NU, NF, NO] = M.NSTOPS;
const natTable = tbl(['', '<i>Q</i>', '<i>P</i>', 'ATC', 'profit ($ thousand)'], M.NSTOPS.map(s => [s.name, g(s.Q), usd(s.P), usd(s.ATC), g(s.profit).replace('-', '−')]));
const pdTable = tbl(['$ thousand', 'one price', 'perfect discrimination'], [
  ['<i>Q</i>', M.QM, M.QC], ['consumer surplus', g(M.CS_M), 0], ['deadweight loss', g(M.DWL), 0], ['profit', g(M.PROFIT), g(M.PROFIT_PD)]]);
const SR = M.SR, LR = M.LR, L = M.SRL;
const P = M.PAY, OS = M.OSTOPS;
const pay = (a, b) => `${P[a][b][0]}, ${P[a][b][1]}`;
const gameTable = tbl(['', 'B colludes', 'B cheats'], [['<b>A colludes</b>', pay(0, 0), pay(0, 1)], ['<b>A cheats</b>', pay(1, 0), pay(1, 1)]]);
const [N0, N1] = M.NEED;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Imperfect competition', sub: 'monopoly, oligopoly and games',
    body: `
      <p class="lede">Most firms are not price takers. A firm that can set its price sells less, charges more, and leaves a gap between what buyers would pay and what the last unit costs.</p>
      <p>The figure is a hypothetical drug under patent. A competitive market would sell where price equals marginal cost: ${M.QC} thousand doses at ${usd(M.PC)}. The one firm allowed to sell it chooses ${M.QM} thousand doses at ${usd(M.PM)}. Buyers lose surplus, the firm gains some of it, and the red triangle, worth ${k(M.DWL)} a month, goes to no one: doses that buyers value above their cost, never made.</p>
      <p>That triangle is the chapter’s theme. Every market structure here, <b>monopoly</b>, <b>monopolistic competition</b> and <b>oligopoly</b>, maximizes profit where marginal revenue equals marginal cost, as a competitive firm does. But because each faces a downward-sloping demand curve, its price ends up above marginal cost, and the market is <b>inefficient</b>.</p>
      <p>This is Unit 4 of AP Microeconomics, 15–22% of the multiple-choice section, and a staple of the free-response section: expect to draw a monopoly or a monopolistic competitor, shade profit and deadweight loss, and read a payoff matrix.</p>`,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -14, el: 8, dist: 31 }, lit: 'dwl', look: {}, scene: 'welfare',
    fig: 'The surplus a monopoly destroys',
  },
  {
    kicker: '4.1', title: 'Imperfectly competitive markets', sub: 'few sellers, and barriers to entry',
    body: `
      <p class="lede">A market is <b>imperfectly competitive</b> when firms have some power over price. In product markets there are three such structures: <b>monopoly</b>, <b>oligopoly</b> and <b>monopolistic competition</b>. In factor markets there is <b>monopsony</b>, a single buyer of labor (Chapter 5).</p>
      ${structTable}
      <p>What sustains the market power is <b>barriers to entry</b>, which keep new firms out even when profits are high:</p>
      <ul>
        <li><b>High fixed or start-up costs</b>: a steel mill, a power grid or a new jetliner costs billions before the first sale.</li>
        <li><b>Legal barriers</b>: patents, copyrights, licenses and government franchises. A US patent lasts 20 years from filing.</li>
        <li><b>Exclusive ownership of a key resource</b>: a firm that owns the only mine of a mineral.</li>
      </ul>
      <p>In the figure a new firm (red) tries each market in turn. It walks into the first two; the barriers turn it away from the last two. Where it gets in, entry competes profit away in the long run; where it is kept out, profit can last.</p>
      <p>Two consequences run through the rest of the chapter. Each of these firms must <b>lower its price to sell more</b> (4.1, next). And it ends up charging a <b>price above marginal cost</b>: buyers who value a unit at more than it costs to make go without, so the market is allocatively inefficient.</p>`,
    cam: { target: [ST.spectrum, -0.3, 0], az: -4, el: 6, dist: 43 }, lit: 'barriers', look: {}, scene: 'spectrum',
    fig: 'Four market structures',
  },
  {
    kicker: '4.1', title: 'Marginal revenue', sub: 'why it lies below demand',
    body: `
      <p class="lede">A firm facing a downward-sloping demand curve must lower its price to sell another unit, and (charging everyone one price) it lowers it on every unit. So the extra revenue from one more unit, <b>marginal revenue</b>, is less than its price.</p>
      <p>The drug’s demand is <i>P</i> = ${M.D.a} − <i>Q</i> (thousands of doses, dollars a dose):</p>
      ${mrTable}
      <p>Going from 5 to 6 thousand doses, the price falls from ${usd(M.pd(5))} to ${usd(M.pd(6))}. The firm gains ${k(S5.gain)} from the new thousand doses, but loses $1 on each of the 5 thousand doses it was already selling, ${k(S5.loss)}: MR = ${S5.gain} − ${S5.loss} = ${S5.mr} thousand dollars for the thousand doses, ${usd(S5.mr)} a dose, against a price of ${usd(M.pd(6))}. The figure adds the units one at a time: blue the new unit’s revenue, red the price cut on all the rest.</p>
      <p>For a straight-line demand curve <i>P</i> = <i>a</i> − <i>bQ</i>, the MR curve starts at the same price and falls <b>twice as steeply</b>: MR = <i>a</i> − 2<i>bQ</i>, here ${M.D.a} − 2<i>Q</i>. It meets the quantity axis halfway to demand’s intercept. (In the table, each MR sits between two quantities: the 6th unit’s MR of ${S5.mr} is the line’s value at 5.5.)</p>
      <p>A perfectly competitive firm is the exception: it can sell all it wants at the market price, so its demand curve is flat and MR = <i>P</i>.</p>`,
    cam: { target: [ST.mr + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'loss', look: {}, scene: 'mr',
    fig: 'A price cut on every unit',
  },
  {
    kicker: '4.2', title: 'Monopoly', sub: 'output where MR = MC, price from demand',
    body: `
      <p class="lede">A <b>monopoly</b> is the only seller of a good with no close substitutes, protected by barriers to entry. It is the market, so it faces the whole market demand curve.</p>
      <p>Like every firm, it maximizes profit at the quantity where <b>MR = MC</b>. Below that quantity, one more unit adds more to revenue than to cost (MR &gt; MC): make it. Above it, the last unit cost more than it brought in (MR &lt; MC): don’t. The figure tries quantities on either side and settles where the red gap closes.</p>
      <p>For the drug, MC = ${M.COST.c} + <i>Q</i>. Setting ${M.D.a} − 2<i>Q</i> = ${M.COST.c} + <i>Q</i> gives <i>Q</i> = ${M.QM} thousand doses. Then, the step students miss: the <b>price comes from the demand curve</b>, straight up from that quantity, not from the MR = MC point. Buyers will pay <i>P</i> = ${M.D.a} − ${M.QM} = ${usd(M.PM)} for ${M.QM} thousand doses.</p>
      <p>So for a monopoly <b><i>P</i> &gt; MR = MC</b>: here ${usd(M.PM)} against ${usd(M.MCM)}. A monopoly has no supply curve: it does not take a price and choose a quantity, it picks the point on demand it likes best.</p>
      <p>On an exam graph: label D, MR, MC and ATC; mark <i>Q</i><sub>m</sub> where MR crosses MC; go up to D and across to the price axis for <i>P</i><sub>m</sub>.</p>`,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'tryq', look: {}, scene: 'mono',
    fig: 'MR = MC, then up to demand',
  },
  {
    kicker: '4.2', title: 'Monopoly profit', sub: 'the rectangle (P − ATC) × Q',
    body: `
      <p class="lede">Profit is price minus average total cost, times quantity: on the graph, a <b>rectangle</b> from ATC up to <i>P</i>, as wide as <i>Q</i>.</p>
      <p>At ${M.QM} thousand doses, ATC = ${M.COST.F}/${M.QM} + ${M.COST.c} + ${M.QM}/2 = ${usd(M.ATCM)} a dose. Profit is (${usd(M.PM)} − ${usd(M.ATCM)}) × ${M.QM} thousand = ${k(M.PROFIT)} a month. Or, the long way: total revenue ${usd(M.PM)} × ${M.QM} = ${k(M.TRM)}, total cost ${usd(M.ATCM)} × ${M.QM} = ${k(M.TCM)}.</p>
      <p>Because barriers keep rivals out, this <b>economic profit can last in the long run</b>, unlike in perfect or monopolistic competition.</p>
      <p>A monopoly is not guaranteed a profit. If demand is weak enough that ATC lies above demand at every quantity, the best it can do still loses money; the loss is the same rectangle, with ATC above <i>P</i>. In the short run it keeps producing as long as price covers average variable cost, exactly as a competitive firm does, and shuts down if it does not.</p>
      <p>Mind two traps. Profit per unit is <i>P</i> − ATC, read at the chosen quantity, not at the bottom of the ATC curve. And a monopoly does not charge the highest price it could: it could sell 1 thousand doses at ${usd(M.pd(1))}, but its profit is highest at ${usd(M.PM)}.</p>`,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'profit', look: { prof: 1 }, scene: 'mono',
    fig: 'Profit: (P − ATC) × Q',
  },
  {
    kicker: '4.2', title: 'Monopoly and efficiency', sub: 'consumer surplus, producer surplus and deadweight loss',
    body: `
      <p class="lede">Compared with a competitive market with the same costs, a monopoly produces less, charges more, and creates a <b>deadweight loss</b>.</p>
      <p>If the drug were made by many competitive firms, the MC curve would be the market supply and the market would settle where <i>P</i> = MC: ${M.QC} thousand doses at ${usd(M.PC)}. The figure moves from there to the monopoly’s ${M.QM} at ${usd(M.PM)}:</p>
      ${welTable}
      <ul>
        <li><b>Consumer surplus</b> (blue), the triangle under demand and above the price, shrinks from ${g(M.CS_C)} to ½ × ${M.QM} × (${M.D.a} − ${M.PM}) = ${g(M.CS_M)}.</li>
        <li><b>Producer surplus</b> (gray), above MC and below the price, grows from ${g(M.PS_C)} to ${g(M.PS_M)}: part of it taken from buyers by the higher price.</li>
        <li>The <b>deadweight loss</b> (red) is the triangle between demand and MC from ${M.QM} to ${M.QC}: ½ × (${M.QC} − ${M.QM}) × (${M.PM} − ${M.MCM}) = ${g(M.DWL)}. Those doses are worth more to buyers than they cost to make, but the monopoly does not make them.</li>
      </ul>
      <p>The monopoly is <b>allocatively inefficient</b> (<i>P</i> &gt; MC) and generally <b>productively inefficient</b> too: it need not produce at the minimum of ATC. This is why governments limit monopoly with antitrust law (in the US, starting with the Sherman Act of 1890), and why patents, which create monopolies on purpose to reward invention, expire.</p>`,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cs', look: {}, scene: 'welfare',
    fig: 'Surplus, before and after',
  },
  {
    kicker: '4.2', title: 'The elastic range', sub: 'where on demand a monopoly sells',
    body: `
      <p class="lede">A profit-maximizing monopoly always produces where demand is <b>elastic</b>, because only there is marginal revenue positive.</p>
      <p>Walk down the drug’s demand curve and watch total revenue below it. In the upper part, a price cut raises quantity by a larger percentage: demand is elastic, total revenue rises, MR &gt; 0. At the midpoint, <i>Q</i> = ${M.QU}, <i>P</i> = ${usd(M.PU)}, demand is unit elastic, MR = 0, and total revenue reaches its top, ${k(M.TRMAX)}. Below the midpoint demand is inelastic: a price cut lowers total revenue and MR &lt; 0.</p>
      <p>This is the total revenue test again: along a straight-line demand curve, elasticity falls as you move down it, though the slope stays the same.</p>
      <p>Marginal cost is never negative, so MR = MC can only happen where MR &gt; 0: in the elastic range. The drug monopoly sells ${M.QM} thousand doses, well short of ${M.QU}, where |<i>E</i><sub>d</sub>| = ${g(M.elast(M.QM))}. Selling in the inelastic range would be a mistake: raising the price there would bring in more revenue and save costs, since fewer units are made.</p>
      <p>A firm that wanted the most <i>revenue</i>, not profit, would sell where MR = 0. Only a firm with zero marginal cost would choose the same point.</p>`,
    cam: { target: [ST.elastic + 0.2, 0.1, 0], az: -3, el: 3, dist: 33 }, lit: 'edemand', look: {}, scene: 'elastic',
    fig: 'Revenue along demand',
  },
  {
    kicker: '4.2', title: 'Natural monopoly', sub: 'one firm is cheapest, and how to regulate it',
    body: `
      <p class="lede">In a <b>natural monopoly</b>, long-run economies of scale for a single firm last across the whole range of market demand: average total cost is still falling where demand meets the quantity axis, so one firm can supply the market more cheaply than two or more.</p>
      <p>Water, electricity distribution and gas pipelines are the classic cases: the network is a huge fixed cost, and each extra customer costs little. For the hypothetical water utility, MC = ${usd(M.NAT.c)} and ATC = ${M.NAT.F}/<i>Q</i> + ${M.NAT.c}. One firm making ${g(NF.Q)} has ATC ${usd(NF.ATC)}; two firms making ${g(NF.Q / 2)} each would have ATC ${usd(M.NTWO)}.</p>
      ${natTable}
      <p>The figure visits three prices:</p>
      <ul>
        <li><b>Unregulated</b>: MR = MC at ${g(NU.Q)}, with the price on demand, ${usd(NU.P)}: a profit of ${k(NU.profit)} a day, and a deadweight loss.</li>
        <li><b>Fair-return price</b>, <i>P</i> = ATC: ${usd(NF.P)} for ${g(NF.Q)}. Zero economic profit (a normal return), more output, a lower price, but still <i>P</i> &gt; MC.</li>
        <li><b>Socially optimal price</b>, <i>P</i> = MC: ${usd(NO.P)} for ${g(NO.Q)}. Allocatively efficient, but ATC there is ${usd(NO.ATC)}, above the price: a loss of ${k(-NO.profit)}. The firm would leave unless the government pays a <b>subsidy</b> to cover it.</li>
      </ul>
      <p>Because MC lies below ATC wherever ATC is falling, pricing at MC always means a loss for a natural monopoly. Regulators usually choose the fair return.</p>`,
    cam: { target: [ST.natural + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'nreg', look: {}, scene: 'natural',
    fig: 'Three regulated prices',
  },
  {
    kicker: '4.3', title: 'Price discrimination', sub: 'different prices for the same good',
    body: `
      <p class="lede"><b>Price discrimination</b> is charging different buyers different prices for the same good, for reasons unrelated to cost. A firm with market power uses it to raise its profit by capturing consumer surplus.</p>
      <p>It works only under three conditions:</p>
      <ul>
        <li>The firm has <b>market power</b>: a downward-sloping demand curve. A price taker cannot charge anyone more than the market price.</li>
        <li>It can <b>identify and separate buyers</b> with different willingness to pay (different elasticities): by age, by when they book, by how much they buy.</li>
        <li>It can <b>prevent resale</b>. If cheap buyers could resell to dear ones, everyone would buy at the low price.</li>
      </ul>
      <p>Examples: student and senior tickets, airline fares that rise as the flight nears, coupons, and quantity discounts. Services, which cannot be resold, are the easiest to price this way. A buyer group with more elastic demand gets the lower price.</p>
      <p>In the figure, the single-price monopoly charges ${usd(M.PM)} to everyone. The red steps replace it with a price for each block of buyers, each the most that block will pay. Every step adds revenue that one price left with buyers as consumer surplus, and steps past ${M.QM} thousand doses sell to buyers the single price shut out.</p>`,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'stairs', look: {}, scene: 'pd',
    fig: 'A price for every buyer',
  },
  {
    kicker: '4.3', title: 'Perfect price discrimination', sub: 'every unit at its buyer’s top price',
    body: `
      <p class="lede">A <b>perfectly price-discriminating</b> monopoly charges each buyer exactly the most they will pay. It produces where price equals marginal cost, just as a competitive market would, but takes all the surplus.</p>
      <p>Selling one more unit no longer means cutting the price on the others, so the price of each new unit is its marginal revenue: <b>the MR curve is the demand curve</b>. The firm sets MR = MC where demand meets MC: ${M.QC} thousand doses, the competitive quantity, with the last dose sold at ${usd(M.PC)}.</p>
      ${pdTable}
      <ul>
        <li><b>Consumer surplus is zero</b>: every buyer pays their whole willingness to pay.</li>
        <li><b>Deadweight loss is zero</b>: every dose worth more than its cost is made. The outcome is allocatively efficient.</li>
        <li>All the surplus, ${k(M.TS)} above marginal cost, goes to the firm: its profit rises from ${k(M.PROFIT)} to ${k(M.PROFIT_PD)}.</li>
      </ul>
      <p>Efficient is not the same as fair: the market makes the efficient quantity, but buyers keep none of the gain. Real firms only approach perfect discrimination, by sorting buyers into a few groups.</p>`,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'pdend', look: {}, scene: 'pd',
    fig: 'MR is the demand curve',
  },
  {
    kicker: '4.4', title: 'Monopolistic competition', sub: 'many firms, differentiated products',
    body: `
      <p class="lede">In <b>monopolistic competition</b>, many firms sell <b>differentiated products</b>, and entry and exit are easy. Restaurants, hair salons, clothing brands and coffee shops are examples.</p>
      <p>Each firm’s product is a little different, in quality, location, style or brand image, so each has a small monopoly over its own version and a downward-sloping demand curve. Close substitutes make that demand fairly elastic. Firms compete on more than price: <b>advertising</b> and branding try to make the product seem more different, raising demand and making it less elastic.</p>
      <p>In the short run a firm can earn a profit, a loss, or zero. It sets MR = MC and charges the price on its demand curve, exactly like a monopoly. The hypothetical coffee shop, with demand <i>P</i> = ${SR.A} − <i>Q</i>, sells ${g(SR.Q)} hundred cups a day at ${usd(SR.P)}; ATC there is ${usd(SR.ATC)}, so its profit is (${usd(SR.P)} − ${usd(SR.ATC)}) × ${g(SR.Q)} = $${g(SR.profit)} hundred a day.</p>
      <p>Then entry. The profit draws new shops into town; each takes some of this shop’s customers, and its demand shifts left until the profit is gone. If instead demand fell to <i>P</i> = ${L.A} − <i>Q</i>, it would lose $${g(-L.profit)} hundred a day; some shops would close, and the survivors’ demand would shift right. The figure runs both.</p>`,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cdemand', look: {}, scene: 'mcomp',
    fig: 'Entry and exit move demand',
  },
  {
    kicker: '4.4', title: 'The long run', sub: 'zero profit and excess capacity',
    body: `
      <p class="lede">Free entry and exit drive a monopolistically competitive firm’s economic profit to <b>zero in the long run</b>, where its demand curve is <b>tangent</b> to its ATC curve.</p>
      <p>The coffee shop ends with demand <i>P</i> = ${LR.A} − <i>Q</i>. MR = MC at ${LR.Q} hundred cups (both ${usd(LR.MC)}), the price is ${usd(LR.P)}, and ATC there is also ${usd(LR.ATC)}: the demand curve just touches ATC, and at every other quantity ATC lies above demand. <i>P</i> = ATC: zero economic profit, a normal return.</p>
      <p>But the tangency is on the <b>downward-sloping</b> part of ATC, so two inefficiencies remain:</p>
      <ul>
        <li><b>Excess capacity</b>: the shop makes ${LR.Q} hundred cups, while ATC is lowest, ${usd(M.ATCMIN)}, at ${g(M.QMIN)} hundred. It could cut its average cost by producing more, so it is <b>not productively efficient</b>. The gap, ${g(M.QMIN - LR.Q)} hundred cups, is the excess capacity (red).</li>
        <li><b>Price above marginal cost</b>: ${usd(LR.P)} against ${usd(LR.MC)}, so it is <b>not allocatively efficient</b>.</li>
      </ul>
      <p>Compare the long run in perfect competition: <i>P</i> = MC = minimum ATC, both efficient. The excess capacity is the cost of variety: many slightly different coffee shops, each a little too small.</p>`,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'excess', look: { lr: 1 }, scene: 'mcomp',
    fig: 'Tangency and excess capacity',
  },
  {
    kicker: '4.5', title: 'Oligopoly', sub: 'a few interdependent firms, and cartels',
    body: `
      <p class="lede">An <b>oligopoly</b> is a market of a few firms behind high barriers to entry, whose choices are <b>interdependent</b>: each firm’s best price or output depends on what its rivals do. A market of two is a <b>duopoly</b>.</p>
      <p>Commercial jet makers, wireless carriers and soft drinks are oligopolies. Their products may be identical (steel, oil) or differentiated (cars).</p>
      <p>The firms have an incentive to <b>collude</b>: agree to restrict output and raise the price, acting together as one monopoly. A formal agreement is a <b>cartel</b>; OPEC, which sets oil output quotas for its members, is the best known. In the US, collusion on price or output is illegal under antitrust law.</p>
      <p>In the hypothetical duopoly, two firms sell oil with MC = ATC = ${usd(M.OL.c)}. As a cartel they act as a monopoly: MR = MC at ${M.CARTEL.Q} thousand barrels, ${M.OL.collude} each, at ${usd(M.CARTEL.P)}. But each firm gains by quietly producing more. If A makes ${M.OL.cheat}, the price falls to ${usd(OS[1].P)}; if both do, to ${usd(OS[2].P)}.</p>
      <p>So cartels tend to break down, and oligopoly outcomes land between monopoly and competition (blue): <b>prices higher and output lower than in perfect competition</b> (${usd(M.COMP.P)} and ${M.COMP.Q} here), but often lower prices than a monopoly would charge. The next pages explain the breakdown with game theory.</p>`,
    cam: { target: [ST.olig + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'opoint', look: {}, scene: 'olig',
    fig: 'Between monopoly and competition',
  },
  {
    kicker: '4.5', title: 'Games', sub: 'payoff matrices, dominant strategies and Nash equilibrium',
    body: `
      <p class="lede">A <b>game</b> is a situation in which each player’s payoff depends on both their own choice and the choices of others. Oligopolists are players in a game.</p>
      <p>A <b>strategy</b> is a complete plan of action. The <b>normal form</b> of a game is a <b>payoff matrix</b>: one row per strategy of one player, one column per strategy of the other, and in each cell the payoffs to both, the row player’s first. The duopoly’s, in thousands of dollars of profit a day, from the prices on the last page:</p>
      ${gameTable}
      <p>To solve it, take one player at a time and hold the other’s choice fixed. If B colludes, A earns ${P[0][0][0]} colluding or ${P[1][0][0]} cheating: cheat. If B cheats, A earns ${P[0][1][0]} or ${P[1][1][0]}: cheat again. Cheating is better for A <i>whatever B does</i>: a <b>dominant strategy</b>. The game is symmetric, so cheating is B’s dominant strategy too. The figure marks each best reply with a token: red for A, blue for B.</p>
      <p>A <b>Nash equilibrium</b> is a set of choices in which no player can raise its payoff by changing its own choice alone, given the others’. Find it by marking every best reply: a cell where both players’ payoffs are marked is a Nash equilibrium. Here it is (cheat, cheat), ${pay(1, 1)}. When both players have a dominant strategy, playing them is the Nash equilibrium; but a game can have a Nash equilibrium even when a player has no dominant strategy.</p>
      <p>The AP exam uses only games of two players with two strategies each, chosen at the same time.</p>`,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: -3, el: 4, dist: 30 }, lit: 'gbest', look: {}, scene: 'game',
    fig: 'A payoff matrix',
  },
  {
    kicker: '4.5', title: 'The prisoner’s dilemma', sub: 'why cartels break down',
    body: `
      <p class="lede">In a <b>prisoner’s dilemma</b>, each player’s dominant strategy leads to an outcome that is worse for both than if they had cooperated.</p>
      <p>The name comes from two suspects questioned apart. Each is offered a lighter sentence for confessing; whatever the other does, confessing is better; so both confess, and both serve longer than if both had kept quiet.</p>
      <p>The duopoly is the same game. If both collude, each earns ${P[0][0][0]}. But cheating is dominant, so both cheat and each earns ${P[1][1][0]}. Every player does the best it can given the other, and both end up worse off: the Nash equilibrium (raised in the figure) is not the cooperative outcome.</p>
      <p>Why can’t they just agree? Because at (collude, collude) each has an incentive to break the deal: cheating alone earns ${P[1][0][0]}, more than ${P[0][0][0]}. A promise to collude is not credible when breaking it pays, and a cartel agreement cannot be enforced in court. This is why oligopolists have difficulty achieving the monopoly outcome, and why prices in oligopoly are usually below the monopoly price, though above the competitive one.</p>
      <p>The same logic appears outside markets: an advertising war in which both firms advertise and neither gains customers, an arms race, or overfishing a shared lake.</p>`,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: 6, el: 6, dist: 29 }, lit: 'gnash', look: { nash: 1 }, scene: 'game',
    fig: 'Both cheat, both lose',
  },
  {
    kicker: '4.5', title: 'Changing the incentives', sub: 'how large a payoff it takes to change a dominant strategy',
    body: `
      <p class="lede">A dominant strategy changes when the payoffs change enough. The incentive needed is the size of the gap it must close, in <i>every</i> column.</p>
      <p>Suppose the duopoly’s firms could fine any member caught cheating (or the cheater expects to be punished later). A fine <i>x</i> lowers each firm’s payoffs from cheating by <i>x</i> and leaves colluding untouched. For A:</p>
      <ul>
        <li>If B colludes, cheating beats colluding by ${P[1][0][0]} − ${P[0][0][0]} = ${N0}. Colluding is A’s better reply once <i>x</i> &gt; ${N0}.</li>
        <li>If B cheats, cheating beats colluding by ${P[1][1][0]} − ${P[0][1][0]} = ${N1}. Colluding is better once <i>x</i> &gt; ${N1}.</li>
      </ul>
      <p>For colluding to be A’s <b>dominant</b> strategy, it must win in both columns: the fine must exceed the larger gap, $${g(M.FINE.need)} thousand. The figure raises the fine to $${M.FINE.max} thousand and back. Between ${N1} and ${N0}, neither firm has a dominant strategy (each does best doing the opposite of the other), and there are two Nash equilibria. Above ${N0}, colluding is dominant for both, and (collude, collude) becomes the only Nash equilibrium.</p>
      <p>On the exam, ‘what is the minimum fine (or bonus) that would change the dominant strategy’ is this calculation: find the gap the incentive must close for each of the other player’s choices, and take the larger. A bonus for colluding works the same way, added to the colluding payoffs instead.</p>`,
    cam: { target: [ST.change + 0.4, 0, 0], az: -3, el: 4, dist: 32 }, lit: 'fine', look: {}, scene: 'change',
    fig: 'A fine on cheating',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wel = s => M.welAt(M.clk(s, 'welfare'));
const mono = s => M.monoAt(M.clk(s, 'mono')).q;
const nat = s => M.natAt(M.clk(s, 'natural'));
const comp = s => M.mcAt(M.clk(s, 'mcomp'));
const fine = s => M.fineAt(M.clk(s, 'change'));
const gfacts = () => [[`A colludes, B colludes`, pay(0, 0)], ['A colludes, B cheats', pay(0, 1)], ['A cheats, B colludes', pay(1, 0)], ['A cheats, B cheats', pay(1, 1)]];
export const PLATES = {
  wcurves: { text: `The drug market. Demand P = ${M.D.a} − Q; marginal revenue falls twice as fast; marginal cost MC = ${M.COST.c} + Q.`, facts: () => [['competitive', `${M.QC} at ${usd(M.PC)}`], ['monopoly', `${M.QM} at ${usd(M.PM)}`]] },
  cs: { text: 'Consumer surplus: what buyers would have paid for each dose, less the price they pay. It shrinks as the price rises.', facts: s => { const w = wel(s); return [['price', usd(w.P)], ['consumer surplus', k(w.Q * (M.D.a - w.P) / 2)]]; } },
  ps: { text: 'Producer surplus: the price, less the marginal cost of each dose. A monopoly takes part of consumer surplus here.', facts: s => { const w = wel(s); return [['producer surplus', k((w.P - M.COST.c) * w.Q - M.COST.k * w.Q * w.Q / 2)]]; } },
  dwl: { text: 'Deadweight loss: doses buyers value above their marginal cost that the monopoly does not make. Surplus no one gets.', facts: () => [['at the monopoly output', k(M.DWL)], ['units not made', `${M.QC - M.QM} thousand`]] },
  wpoint: { text: 'The market outcome: competitive where P = MC (gray), the monopoly’s where MR = MC with the price on demand (red).', facts: s => { const w = wel(s); return [['Q', g(w.Q)], ['P', usd(w.P)], ['MC', usd(M.mc(w.Q))]]; } },
  markets: { text: 'The four market structures, from many price-taking firms to one.', facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  firms: { text: 'The firms in each market: many small identical ones, many with their own varieties, a few large ones, one.', facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  barriers: { text: 'Barriers to entry: high fixed or start-up costs, legal barriers (patents, licenses), exclusive control of a key resource. They let profit last.', facts: () => M.KINDS.map(K => [K.name, K.barrier]) },
  entrant: { text: 'A would-be entrant, drawn by profit. Where it gets in, entry competes profit down to zero in the long run.', facts: s => { const K = M.KINDS[M.specAt(M.clk(s, 'spectrum')).k]; return [['trying', K.name], ['gets in', K.enters ? 'yes' : 'no']]; } },
  mrcurves: { text: `Demand P = ${M.D.a} − Q and marginal revenue MR = ${M.D.a} − 2Q: the same intercept, twice the slope.`, facts: () => [['MR = 0 at', `Q = ${M.QU}`], ['demand meets Q axis at', `${M.D.a / M.D.b}`]] },
  revenue: { text: 'Total revenue on the units already sold: price × quantity.', facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [['Q', q], ['TR', k(M.tr(q))]]; } },
  gain: { text: 'Gained by selling one more unit: its price.', facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [['new unit sells for', usd(M.step(q).gain)]]; } },
  loss: { text: 'Lost by selling one more unit: the price cut, on every unit already sold.', facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [['units already sold', q], ['lost', usd(M.step(q).loss)]]; } },
  mrdot: { text: 'Marginal revenue: gain less loss. Plotted halfway across the unit, it lies on the MR line.', facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6), st = M.step(q); return [['MR', `${st.gain} − ${st.loss} = ${st.mr}`]]; } },
  dmr: { text: 'The monopoly’s demand, the whole market’s, and its marginal revenue, below it.', facts: () => [['demand', `P = ${M.D.a} − Q`], ['MR', `${M.D.a} − 2Q`]] },
  costs: { text: `Marginal cost MC = ${M.COST.c} + Q crosses average total cost at its minimum. Fixed cost $${M.COST.F} thousand a month.`, facts: () => [[`ATC at Q = ${M.QM}`, usd(M.ATCM)], [`MC at Q = ${M.QM}`, usd(M.MCM)]] },
  tryq: { text: 'Trying an output. MR above MC: one more unit adds profit. Below: one fewer does. The red gap closes at MR = MC.', facts: s => { const q = mono(s); return [['Q', g(q)], ['MR', usd(M.mr(q))], ['MC', usd(M.mc(q))]]; } },
  mpoint: { text: 'The monopoly’s choice: the quantity where MR = MC, and the price on the demand curve straight above it.', facts: () => [['Q', `${M.QM} thousand`], ['P', usd(M.PM)], ['MC', usd(M.MCM)]] },
  profit: { text: 'Profit: (P − ATC) × Q. Barriers to entry let it last in the long run.', facts: () => [['P − ATC', usd(M.PM - M.ATCM)], ['× Q', M.QM], ['profit', k(M.PROFIT)]] },
  edemand: { text: 'Demand is elastic above its midpoint (red), unit elastic at it, inelastic below. MR is positive only in the elastic range.', facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['Q', g(Q)], ['|Ed|', M.elast(Q).toFixed(2)], ['MR', usd(M.mr(Q))]]; } },
  trcurve: { text: 'Total revenue P × Q. It rises while demand is elastic and falls once it is inelastic.', facts: () => [['highest', `${k(M.TRMAX)} at Q = ${M.QU}`]] },
  ewalk: { text: 'A point walking down demand, and the total revenue at that price.', facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['P', usd(M.pd(Q))], ['TR', k(M.tr(Q))]]; } },
  emono: { text: 'Where the monopoly sells: in the elastic range, since MR = MC > 0 there.', facts: () => [['Q', M.QM], ['|Ed|', g(M.elast(M.QM))]] },
  ncurves: { text: `The water market: demand P = ${M.NAT.a} − Q and its marginal revenue.`, facts: () => [['MR = MC at', `Q = ${g(NU.Q)}`]] },
  ncosts: { text: `ATC = ${M.NAT.F}/Q + ${M.NAT.c} falls over all of demand: economies of scale for one firm across the whole market. MC is flat at ${usd(M.NAT.c)}.`, facts: () => [['one firm, Q = ' + g(NF.Q), usd(NF.ATC)], ['two firms, ' + g(NF.Q / 2) + ' each', usd(M.NTWO)]] },
  nreg: { text: 'The price charged: unregulated (MR = MC), the fair return (P = ATC), the socially optimal price (P = MC).', facts: s => { const n = nat(s); return [['now', M.NSTOPS[n.k].name], ['Q', g(n.Q)], ['P', usd(n.P)]]; } },
  npl: { text: 'Profit or loss, (P − ATC) × Q. At P = MC the utility loses money and needs a subsidy to stay.', facts: () => M.NSTOPS.map(s => [s.name, k(s.profit).replace('$-', '−$')]) },
  pcurves: { text: 'The drug market: demand, marginal cost, and (gray) the MR a single-price monopoly faces.', facts: () => [['single price', `${M.QM} at ${usd(M.PM)}`]] },
  oneprice: { text: `One price for everyone: buyers keep consumer surplus (blue); the doses beyond ${M.QM} thousand are a deadweight loss (gray).`, facts: () => [['consumer surplus', k(M.CS_M)], ['deadweight loss', k(M.DWL)]] },
  stairs: { text: 'A price for each block of buyers, the most they will pay. Each step is revenue the firm takes.', facts: s => { const n = M.pdAt(M.clk(s, 'pd')).n; return [['units priced', `${g(n)} thousand`]]; } },
  pdend: { text: 'Perfect price discrimination ends where demand meets MC: the competitive quantity, no consumer surplus, no deadweight loss.', facts: () => [['Q', `${M.QC} thousand`], ['last price', usd(M.PC)], ['profit', k(M.PROFIT_PD)]] },
  ccosts: { text: `The coffee shop’s costs: MC = ${M.MC4.c} + ${g(2 * M.MC4.k)}Q, and ATC, lowest at Q = ${g(M.QMIN)}.`, facts: () => [['minimum ATC', usd(M.ATCMIN)], ['at Q', g(M.QMIN)]] },
  cdemand: { text: 'The shop’s own demand. Entry shifts it left; exit shifts it right; it settles touching ATC.', facts: s => [['demand', `P = ${g(comp(s).A)} − Q`]] },
  cpoint: { text: 'The shop’s output (MR = MC) and price (on its demand).', facts: s => { const f = comp(s); return [['Q', g(f.Q)], ['P', usd(f.P)], ['ATC', usd(f.ATC)]]; } },
  cprofit: { text: 'Profit (blue) or loss (red): (P − ATC) × Q. Either one sets entry or exit going.', facts: s => { const f = comp(s); return [['profit', `$${g(f.profit)} hundred a day`]]; } },
  excess: { text: 'Excess capacity: the long-run output, short of the output where ATC is lowest.', facts: () => [['long-run Q', g(M.LR.Q)], ['minimum-ATC Q', g(M.QMIN)], ['excess capacity', g(M.QMIN - M.LR.Q)]] },
  ocurves: { text: `Market demand for the duopoly’s oil, P = ${M.OL.a} − Q, with MC = ATC = ${usd(M.OL.c)}. Gray MR: the cartel’s, acting as one monopoly.`, facts: () => [['cartel', `${M.CARTEL.Q} at ${usd(M.CARTEL.P)}`], ['competitive', `${M.COMP.Q} at ${usd(M.COMP.P)}`]] },
  orange: { text: 'Where oligopoly outcomes fall: price above the competitive level, often below the monopoly level.', facts: () => [['monopoly (cartel) price', usd(M.CARTEL.P)], ['competitive price', usd(M.COMP.P)]] },
  opoint: { text: 'The price, set by the two firms’ combined output.', facts: s => OS.map(o => [o.name, `${o.Q} at ${usd(o.P)}`]) },
  oshares: { text: `Each firm’s output: ${M.OL.collude} if it keeps to the deal, ${M.OL.cheat} if it cheats (red).`, facts: s => { const o = OS[M.olAt(M.clk(s, 'olig')).k]; return [['A', o.a ? 'cheats' : 'colludes'], ['B', o.b ? 'cheats' : 'colludes']]; } },
  gcells: { text: 'The payoff matrix: profit in $ thousand a day for each pair of choices, Firm A’s first.', facts: gfacts },
  gnash: { text: 'The Nash equilibrium: both cheat. Neither can gain by changing alone, yet both would be better off colluding.', facts: () => [['each earns', k(P[1][1][0])], ['colluding would pay', k(P[0][0][0])]] },
  gbest: { text: 'Best replies: red, A’s best choice for each of B’s; blue, B’s for each of A’s. Cheating wins every time: a dominant strategy.', facts: () => [['A’s dominant strategy', M.ACTS[M.bestA(0)]], ['B’s dominant strategy', M.ACTS[M.bestB(0)]]] },
  gfocus: { text: 'The other firm’s choice, held fixed while one firm compares its two payoffs.', facts: () => [] },
  ccells: { text: 'The same matrix, less a fine on each firm’s payoffs from cheating.', facts: s => { const x = fine(s); return [0, 1].flatMap(a => [0, 1].map(b => [`A ${M.ACTS[a]}s, B ${M.ACTS[b]}s`, M.payoff(a, b, x).map(v => g(v)).join(', ')])); } },
  cnash: { text: 'The cell raised is a Nash equilibrium for the fine shown.', facts: s => [['equilibria', M.nash(fine(s)).map(([a, b]) => `(${M.ACTS[a]}, ${M.ACTS[b]})`).join(', ')]] },
  cbest: { text: 'Each firm’s best reply to each choice of the other, with the fine.', facts: s => { const x = fine(s); return [['A if B colludes', M.ACTS[M.bestA(0, x)]], ['A if B cheats', M.ACTS[M.bestA(1, x)]]]; } },
  fine: { text: `The fine on a cheater. Above $${N1} thousand, colluding is the better reply when the other cheats; above $${N0} thousand, it is better either way: dominant.`, facts: s => [['fine', k(fine(s))], ['needed', `more than ${k(M.FINE.need)}`]] },
};
