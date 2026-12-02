// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const usd = v => `$${v.toFixed(2)}`;
const T = M.TABLE, TR = M.TR, E0 = M.E0;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the island's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [['fish (thousand t)', ...T.map(p => p.fish)], ['boats', ...T.map(p => p.boats)], ['boats given up', '–', ...M.OC]]);
const outTable = tbl(['', 'wheat', 'cloth'], [['Country A', TR.A.wheat, TR.A.cloth], ['Country B', TR.B.wheat, TR.B.cloth]]);
const inTable = tbl(['hours for one unit', 'wheat', 'cloth'], [['Country A', g(M.HRS.A.wheat), g(M.HRS.A.cloth)], ['Country B', g(M.HRS.B.wheat), g(M.HRS.B.cloth)]]);
const ocTable = tbl(['opportunity cost', 'of 1 wheat', 'of 1 cloth'], [['Country A', `${g(M.OCW.A)} cloth`, `${g(M.OCC.A)} wheat`], ['Country B', `${g(M.OCW.B)} cloth`, `${g(M.OCC.B)} wheat`]]);
const gainTable = tbl(['', 'without trade', 'with trade', 'gain'], [
  ['Country A', `${TR.aut.A[0]} wheat, ${TR.aut.A[1]} cloth`, `${M.CONS.A[0]} wheat, ${M.CONS.A[1]} cloth`, `+${M.CONS.A[0] - TR.aut.A[0]} wheat, +${M.CONS.A[1] - TR.aut.A[1]} cloth`],
  ['Country B', `${TR.aut.B[0]} wheat, ${TR.aut.B[1]} cloth`, `${M.CONS.B[0]} wheat, ${M.CONS.B[1]} cloth`, `+${M.CONS.B[0] - TR.aut.B[0]} wheat, +${M.CONS.B[1] - TR.aut.B[1]} cloth`]]);
const mktTable = tbl(['price ($ a cup)', ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => p.toFixed(2))], [['quantity demanded', ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qd(p))], ['quantity supplied', ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qs(p))]]);
const HI = E0.P + 1, LO = E0.P - 1;
const SE = M.SHIFT_END, DE = M.DBL_END;
const dblTable = tbl(['both shift', 'P', 'Q'], [['demand ↑, supply ↑', '?', '↑'], ['demand ↓, supply ↓', '?', '↓'], ['demand ↑, supply ↓', '↑', '?'], ['demand ↓, supply ↑', '↓', '?']]);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Basic economic concepts', sub: 'scarcity, choice, trade and markets',
    body: `
      <p class="lede">There is never enough of everything. Economics is the study of how people choose what to do with what they have.</p>
      <p>The figure shows a hypothetical island that can catch fish or build boats with the same workers, land and tools. The curve is every best combination it can make. Walk along it from A to F: each extra thousand tonnes of fish costs boats, and each costs more boats than the last. The red bars on the right are those costs, ${M.OC.join(', ')}: they rise.</p>
      <p>That one picture holds the chapter. Resources are <b>scarce</b>, so choosing one thing means giving up another: its <b>opportunity cost</b>. Different people and countries have different opportunity costs, so they gain by <b>specializing and trading</b>. And in a market, the choices of buyers and sellers meet as <b>demand</b> and <b>supply</b>, and settle on a price.</p>
      <p>This is Unit 1 of AP Macroeconomics, 5–10% of the multiple-choice section. It is short, but every later unit leans on it: aggregate demand and supply (Unit 3), the money market (Unit 4) and the foreign exchange market (Unit 6) are all drawn and shifted the way this chapter draws and shifts a market.</p>`,
    cam: { target: [ST.ppc - 1.4, 0.1, 0], az: -16, el: 9, dist: 38 }, lit: 'ocbars', look: {}, scene: 'ppc',
    fig: 'Each fish costs more boats',
  },
  {
    kicker: '1.1', title: 'Scarcity', sub: 'limited resources, unlimited wants',
    body: `
      <p class="lede"><b>Scarcity</b> means that wants are unlimited but the resources to satisfy them are limited. It is why every choice has a cost.</p>
      <p>Economists sort resources into four <b>factors of production</b>, each with its own payment:</p>
      <ul>
        <li><b>Land</b>: natural resources, from fields to fish stocks and oil. Paid <b>rent</b>.</li>
        <li><b>Labor</b>: human effort, physical and mental. Paid <b>wages</b>. Skills and education are <b>human capital</b>.</li>
        <li><b>Capital</b>: things made to make other things: tools, machines, buildings. Paid <b>interest</b>. Money is not capital in this sense; it buys capital.</li>
        <li><b>Entrepreneurship</b>: organizing the other three and taking the risk of a new business. Paid <b>profit</b>.</li>
      </ul>
      <p>The figure gives the island ${M.TOK.n} units of resources. Each works at fishing or at boatbuilding, not both. Moving one unit to fishing (red) makes more fish and fewer boats. Whatever the split, the outputs never reach what the islanders want (gray): ${M.WANT.fish} thousand tonnes of fish and ${M.WANT.boats} boats. That gap never closes. It is scarcity.</p>
      <p>Scarcity is not poverty: a rich country faces it too, because its wants grow with its means. And it is not a shortage, which is a market’s temporary gap at one price (1.6).</p>`,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: -10, el: 10, dist: 37 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: 'Resources split two ways',
  },
  {
    kicker: '1.1', title: 'Who decides', sub: 'economic systems, and how economists argue',
    body: `
      <p class="lede">Because resources are scarce, every society answers three questions: <b>what</b> to produce, <b>how</b> to produce it, and <b>for whom</b>.</p>
      <ul>
        <li>In a <b>market economy</b> individuals and firms answer them, through prices, with private property and voluntary exchange. Adam Smith’s <i>Wealth of Nations</i> (1776) argued that people pursuing their own interest in markets are led, as if by an <b>invisible hand</b>, to serve others.</li>
        <li>In a <b>command economy</b> the government decides: it owns the resources and plans the output.</li>
        <li>Every real economy is a <b>mixed economy</b>: mostly markets, with government providing some goods, setting rules and redistributing income. Economies differ in the mix.</li>
      </ul>
      <p><b>Microeconomics</b> studies the choices of single households, firms and markets; <b>macroeconomics</b>, this course, studies the economy as a whole: total output, unemployment, inflation, growth.</p>
      <p>A <b>positive</b> statement says what is, and can be tested: ‘a higher minimum wage reduces teenage employment.’ A <b>normative</b> statement says what ought to be: ‘the minimum wage should be raised.’ Words like <i>should</i>, <i>fair</i> or <i>too much</i> mark a normative one.</p>
      <p>Economic models also hold everything else constant, <b>ceteris paribus</b>, to see one cause at a time. Every curve in this chapter is drawn that way.</p>`,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: 7, el: 6, dist: 37 }, lit: 'trays', look: {}, scene: 'scarce',
    fig: 'What, how, for whom',
  },
  {
    kicker: '1.2', title: 'Opportunity cost', sub: 'the production possibilities curve',
    body: `
      <p class="lede">The <b>opportunity cost</b> of a choice is the value of the next best alternative given up.</p>
      <p>A <b>production possibilities curve</b> (PPC) shows the most an economy can make of two goods, with its resources and technology fixed and fully used. The island’s:</p>
      ${ppcTable}
      <p>Moving from C to D gains 1 thousand tonnes of fish and costs ${T[2].boats} − ${T[3].boats} = ${M.OC[2]} boats. The opportunity cost of that fish is ${M.OC[2]} boats. Going back, from D to C, the opportunity cost of each of those ${M.OC[2]} boats is 1/${M.OC[2]} thousand tonnes of fish: one is the reciprocal of the other.</p>
      <p>The figure draws each step: blue, one more unit of fish; red, the boats given up. Between two points, opportunity cost is the slope of the curve (ignoring its sign): what falls on the vertical axis per unit gained on the horizontal.</p>
      <p>The red steps grow, ${M.OC.join(', ')}: <b>increasing opportunity cost</b>. The first resources moved to fishing are the ones best at it and worst at boatbuilding; the last are skilled shipwrights, who catch few fish and leave many boats unbuilt. Because resources are not equally suited to both goods, the PPC is <b>bowed out</b> (concave to the origin).</p>`,
    cam: { target: [ST.ppc - 1.0, 0.1, 0], az: -3, el: 3, dist: 37 }, lit: 'stairs', look: {}, scene: 'ppc',
    fig: 'Boats given up per fish',
  },
  {
    kicker: '1.2', title: 'On, inside and outside the curve', sub: 'efficiency, and constant cost',
    body: `
      <p class="lede">Where a point lies against the PPC says how well the economy uses its resources.</p>
      <ul>
        <li><b>On</b> the curve: <b>productively efficient</b>. Making more of one good means making less of the other.</li>
        <li><b>Inside</b> it: <b>inefficient</b>, or resources <b>unemployed</b>. At (${M.STOPS[0].fish}, ${M.STOPS[0].boats}) the island could make ${M.STOPS[1].boats - M.STOPS[0].boats} more boats at no cost in fish. A recession puts an economy here; it does not shift the curve.</li>
        <li><b>Outside</b> it: <b>unattainable</b> with today’s resources and technology, such as (${M.STOPS[2].fish}, ${M.STOPS[2].boats}). Growth or trade (1.3) can reach it.</li>
      </ul>
      <p>Every point on the curve is productively efficient, but they are not equally good. The one point that makes the mix society values most is <b>allocatively efficient</b>.</p>
      <p>When resources are equally good at both goods, the opportunity cost is the same at every step and the PPC is a <b>straight line</b>: <b>constant opportunity cost</b>. On the small graph, each unit of fish always costs ${M.LIN_OC} boats, the slope of the line. AP questions use straight-line PPCs for comparative advantage (1.3); curved ones for increasing cost.</p>`,
    cam: { target: [ST.eff - 0.9, 0.3, 0], az: -3, el: 3, dist: 38 }, lit: 'mover', look: {}, scene: 'eff',
    fig: 'Attainable and not',
  },
  {
    kicker: '1.2', title: 'Shifting the curve', sub: 'economic growth',
    body: `
      <p class="lede"><b>Economic growth</b> is an outward shift of the PPC: the economy can make more of both goods.</p>
      <p>The PPC is drawn for given resources and technology, so only a change in them shifts it:</p>
      <ul>
        <li><b>Out</b>: more resources (a larger labor force, more capital, new natural resources), more human capital, or better technology.</li>
        <li><b>Pivot</b>: better technology for one good only. Better nets move the fish end out; the boat end stays where it was, since all-boats output has not changed. Even so the island can now have more boats too: making its fish takes fewer resources, leaving more for boats.</li>
        <li><b>In</b>: resources destroyed or lost, by a war, a natural disaster or emigration.</li>
      </ul>
      <p>Not shifters: unemployment and recessions (a point inside the curve), and changes in what people want (a move along it).</p>
      <p>Today’s choice moves tomorrow’s curve. Boats are <b>capital goods</b>; fish are <b>consumer goods</b>. An island that builds more boats now eats less now, but with more boats its PPC shifts out further later. An economy that chooses more capital goods grows faster.</p>`,
    cam: { target: [ST.grow - 0.4, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: 'Out, pivot, in',
  },
  {
    kicker: '1.3', title: 'Comparative advantage', sub: 'who should make what',
    body: `
      <p class="lede">A producer has a <b>comparative advantage</b> in a good when it can make it at a lower opportunity cost than another producer. Trade follows comparative advantage, not absolute advantage.</p>
      <p>Two hypothetical countries, each using all its resources (an <b>output</b> table):</p>
      ${outTable}
      <p>Country A has an <b>absolute advantage</b> in both goods: with its resources it makes more of each. That does not settle who should make what. Opportunity costs do. A gives up ${TR.A.cloth} cloth for ${TR.A.wheat} wheat, so 1 wheat costs it ${TR.A.cloth}/${TR.A.wheat} = ${g(M.OCW.A)} cloth. With output figures, divide the <i>other</i> good by the good you are costing (‘other over’).</p>
      ${ocTable}
      <p>A makes wheat more cheaply (${g(M.OCW.A)} against ${g(M.OCW.B)} cloth): A has the comparative advantage in wheat. B makes cloth more cheaply (${g(M.OCC.B)} against ${g(M.OCC.A)} wheat): B has it in cloth. Opportunity costs are reciprocals, so each country always has a comparative advantage in one good (unless their costs are equal).</p>
      <p>The same facts as an <b>input</b> table, the hours each needs for one unit (given ${TR.hours} hours of work):</p>
      ${inTable}
      <p>Fewer hours is the absolute advantage. Now divide the good’s own hours by the other’s (‘input: own over’): 1 wheat costs A ${g(M.HRS.A.wheat)}/${g(M.HRS.A.cloth)} = ${g(M.OCW.A)} cloth. The same answers.</p>
      <p>David Ricardo made the case in 1817 with the same twist: Portugal needed fewer men than England for both wine and cloth, yet both gained when Portugal made wine and England cloth.</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: 'Absolute and comparative',
  },
  {
    kicker: '1.3', title: 'Gains from trade', sub: 'specialize, trade, and consume beyond the curve',
    body: `
      <p class="lede">When each country specializes in the good of its comparative advantage and they trade, both can consume a combination outside their own PPC.</p>
      <p>Without trade each country consumes what it makes, a point on its own PPC: A at (${TR.aut.A.join(', ')}), B at (${TR.aut.B.join(', ')}), wheat first. Together: ${TR.aut.A[0] + TR.aut.B[0]} wheat and ${TR.aut.A[1] + TR.aut.B[1]} cloth.</p>
      <p>Now A makes only wheat (${TR.A.wheat}) and B only cloth (${TR.B.cloth}). Together: ${TR.A.wheat} wheat and ${TR.B.cloth} cloth, more of both. A sends B ${TR.sent} wheat for ${M.GOT} cloth: ${TR.terms} cloth per wheat.</p>
      ${gainTable}
      <p>Each red point leaves its country’s PPC. A could make only ${M.onPPC('A', M.CONS.A[1])} wheat with ${M.CONS.A[1]} cloth on its own; B only ${M.onPPC('B', M.CONS.B[1])}.</p>
      <p>The <b>terms of trade</b>, the price of one good in the other, must lie between the two opportunity costs, here between ${g(M.OCW.A)} and ${g(M.OCW.B)} cloth per wheat. At ${TR.terms}, A gets more cloth for its wheat than the ${g(M.OCW.A)} it would give up making cloth itself, and B pays less than the ${g(M.OCW.B)} cloth that wheat would cost it at home. Outside that range one country would rather make the good itself.</p>`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'consume', look: {}, scene: 'trade',
    fig: 'Both consume beyond their curves',
  },
  {
    kicker: '1.4', title: 'Demand', sub: 'the law of demand',
    body: `
      <p class="lede"><b>Demand</b> is how much buyers are willing and able to buy at each price, other things equal. The <b>law of demand</b>: as price rises, quantity demanded falls.</p>
      <p>A hypothetical market for coffee, quantity in thousands of cups a day:</p>
      ${mktTable}
      <p>The demand curve slopes down for three reasons:</p>
      <ul>
        <li><b>Substitution effect</b>: a higher price makes other goods relatively cheaper, so buyers switch to them.</li>
        <li><b>Income effect</b>: a higher price makes the same income buy less.</li>
        <li><b>Diminishing marginal utility</b>: each extra cup adds less satisfaction than the last, so buyers pay less for more.</li>
      </ul>
      <p>In the figure the price first moves, from ${usd(LO)} to ${usd(HI)}: the point slides <b>along</b> the curve. That is a <b>change in quantity demanded</b>, from ${M.qd(LO)} to ${M.qd(HI)}. A change in the good’s own price never shifts its demand curve.</p>`,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'demandpt', look: {}, scene: 'demand',
    fig: 'Along the curve, then shifted',
  },
  {
    kicker: '1.4', title: 'Shifting demand', sub: 'a change in demand',
    body: `
      <p class="lede">A <b>change in demand</b> shifts the whole curve: at every price, buyers want more (right) or less (left). Only a change in something other than the good’s own price does that.</p>
      <p>The <b>determinants of demand</b>:</p>
      <ul>
        <li><b>Tastes</b> and preferences: a report that coffee is healthy shifts demand right.</li>
        <li><b>Income</b>: for a <b>normal good</b>, more income raises demand; for an <b>inferior good</b> (bus rides, store brands), more income lowers it.</li>
        <li><b>Prices of related goods</b>: a rise in the price of a <b>substitute</b> (tea) raises demand for coffee; a rise in the price of a <b>complement</b> (pastries, coffee makers) lowers it.</li>
        <li><b>Expectations</b>: buyers who expect prices or their incomes to rise buy more now.</li>
        <li><b>Number of buyers</b>: more people in the market, more demand.</li>
      </ul>
      <p>In the figure the price stays at ${usd(E0.P)} and the curve itself moves, ${M.ALONG.shift} thousand cups right, then left: the quantity at ${usd(E0.P)} goes from ${E0.Q} to ${M.qd(E0.P, M.ALONG.shift)}, then to ${M.qd(E0.P, -M.ALONG.shift)}.</p>
      <p>Keep the words apart. ‘Demand’ is the whole curve; ‘quantity demanded’ is one point on it. A price change causes a change in quantity demanded; a determinant causes a change in demand.</p>`,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: 4, el: 5, dist: 29 }, lit: 'demand1', look: {}, scene: 'demand',
    fig: 'The curve itself moves',
  },
  {
    kicker: '1.5', title: 'Supply', sub: 'the law of supply, and what shifts it',
    body: `
      <p class="lede"><b>Supply</b> is how much sellers are willing and able to sell at each price, other things equal. The <b>law of supply</b>: as price rises, quantity supplied rises.</p>
      <p>A higher price makes each cup more profitable, and covers the higher cost of making more: producing extra output usually costs more per unit (increasing marginal cost), as the bowed-out PPC showed. So the supply curve slopes up. In the figure, a price rise from ${usd(LO)} to ${usd(HI)} raises quantity supplied from ${M.qs(LO)} to ${M.qs(HI)}: a movement along the curve.</p>
      <p>The <b>determinants of supply</b> shift the whole curve:</p>
      <ul>
        <li><b>Input prices</b>: dearer coffee beans or higher wages shift supply left.</li>
        <li><b>Technology</b> and productivity: a faster machine shifts it right.</li>
        <li><b>Number of sellers</b>: more cafés, more supply.</li>
        <li><b>Taxes and subsidies</b>: a tax on each unit shifts supply left; a subsidy right. So does regulation, which raises costs.</li>
        <li><b>Expectations</b> of sellers: if they expect a higher price later, they may hold back supply now.</li>
        <li><b>Prices of other goods</b> the seller could make: if tea pays better, a café supplies less coffee.</li>
      </ul>
      <p>A rightward shift is an <b>increase in supply</b>: more is offered at every price. On the graph that is also <i>down</i>: each quantity is now offered at a lower price. Say ‘right’ and ‘left’, never ‘up’, to avoid confusion.</p>`,
    cam: { target: [ST.supply + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'supply1', look: {}, scene: 'supply',
    fig: 'Supply, along and shifted',
  },
  {
    kicker: '1.6', title: 'Market equilibrium', sub: 'shortage, surplus, and the price that clears',
    body: `
      <p class="lede">A market is in <b>equilibrium</b> at the price where quantity demanded equals quantity supplied. There, the market clears.</p>
      <p>In the coffee market that is <i>P</i>* = ${usd(E0.P)} and <i>Q</i>* = ${E0.Q} thousand cups: in the table at ${usd(E0.P)}, both are ${E0.Q}.</p>
      <p>Hold the price anywhere else and the market is in <b>disequilibrium</b>:</p>
      <ul>
        <li><b>Above</b> equilibrium, at ${usd(HI)}: sellers offer ${M.qs(HI)} but buyers take ${M.qd(HI)}. A <b>surplus</b> of ${M.qs(HI) - M.qd(HI)}: unsold coffee. Sellers cut the price.</li>
        <li><b>Below</b> it, at ${usd(LO)}: buyers want ${M.qd(LO)} but sellers offer ${M.qs(LO)}. A <b>shortage</b> of ${M.qd(LO) - M.qs(LO)}: queues and empty shelves. Buyers bid the price up.</li>
      </ul>
      <p>The red bar is the gap, measured across, in quantity; the arrow is the pressure on price. Either way the price is pushed toward ${usd(E0.P)}, and the gap closes. A legal maximum price set below equilibrium (a <b>price ceiling</b>) keeps a shortage; a legal minimum above it (a <b>price floor</b>) keeps a surplus.</p>
      <p>Quantity actually sold is the smaller of the two: at ${usd(HI)} only ${M.qd(HI)} are bought, at ${usd(LO)} only ${M.qs(LO)} are sold.</p>`,
    cam: { target: [ST.eq + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'gap', look: {}, scene: 'eq',
    fig: 'The price held off equilibrium',
  },
  {
    kicker: '1.6', title: 'Changes in equilibrium', sub: 'one curve shifts',
    body: `
      <p class="lede">When demand or supply shifts, the equilibrium moves along the other curve to a new price and quantity.</p>
      <p>Work it in three steps, and draw it: (1) which curve shifts, and why; (2) which way; (3) read the new intersection against the old. Label the axes <i>P</i> and <i>Q</i>, the curves D and S, the old equilibrium <i>P</i><sub>1</sub>, <i>Q</i><sub>1</sub> and the new <i>P</i><sub>2</sub>, <i>Q</i><sub>2</sub>, with an arrow for the shift.</p>
      <ul>
        <li>Demand <b>increases</b> (right): <i>P</i> ↑, <i>Q</i> ↑. Here ${M.SHIFT.by} thousand cups: ${usd(E0.P)} → ${usd(SE[0].P)}, ${E0.Q} → ${SE[0].Q}.</li>
        <li>Demand <b>decreases</b> (left): <i>P</i> ↓, <i>Q</i> ↓: ${usd(SE[1].P)}, ${SE[1].Q}.</li>
        <li>Supply <b>increases</b> (right): <i>P</i> ↓, <i>Q</i> ↑: ${usd(SE[2].P)}, ${SE[2].Q}.</li>
        <li>Supply <b>decreases</b> (left): <i>P</i> ↑, <i>Q</i> ↓: ${usd(SE[3].P)}, ${SE[3].Q}.</li>
      </ul>
      <p>Demand shifts move price and quantity the <i>same</i> way; supply shifts move them <i>opposite</i> ways.</p>
      <p>Mind the trap: when demand rises, the price rises, and sellers supply more. That is a movement <i>along</i> the supply curve, an increase in quantity supplied, not an increase in supply. The supply curve has not moved.</p>`,
    cam: { target: [ST.shift + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'neweq', look: {}, scene: 'shift',
    fig: 'The equilibrium slides',
  },
  {
    kicker: '1.6', title: 'When both curves shift', sub: 'one change is certain, the other indeterminate',
    body: `
      <p class="lede">When demand and supply shift together, one of price and quantity has a certain direction; the other depends on which shift is larger, and is <b>indeterminate</b> without the sizes.</p>
      ${dblTable}
      <p>Take each shift on its own. Demand up raises <i>P</i> and <i>Q</i>; supply up lowers <i>P</i> and raises <i>Q</i>. Both push <i>Q</i> up, so <i>Q</i> rises for sure. They pull <i>P</i> opposite ways, so <i>P</i> could go either way.</p>
      <p>The figure runs each case twice. With demand shifting ${M.DBL.big} and supply ${M.DBL.small}, then the other way round. In the first case, <i>Q</i> rises to ${DE[0][0].Q} both times, but <i>P</i> goes to ${usd(DE[0][0].P)} then ${usd(DE[0][1].P)}: up, then down.</p>
      <p>On an exam, an answer that states a definite change in the indeterminate variable is wrong. If the question gives no sizes, the right answer says it is ‘indeterminate’ or ‘cannot be determined’.</p>`,
    cam: { target: [ST.double - 0.25, 0, 0], az: -3, el: 3, dist: 38 }, lit: 'dbl0', look: {}, scene: 'double',
    fig: 'Four double shifts',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const px = s => M.ppcX(M.clk(s, 'ppc'));
const tok = s => M.tokN(M.clk(s, 'scarce'));
const alongFacts = (key, isD) => s => { const a = M.alongAt(M.clk(s, key)), q = isD ? M.qd(a.P, a.shift) : M.qs(a.P, a.shift); return [['price', usd(a.P)], [isD ? 'quantity demanded' : 'quantity supplied', q.toFixed(0)], ['curve shifted by', `${f(a.shift, 0)} thousand cups`]]; };
const held = s => M.heldP(M.clk(s, 'eq'));
const sh = s => M.shiftAt(M.clk(s, 'shift'));
export const PLATES = {
  frontier: { text: 'The production possibilities curve: the most boats the island can build for each catch of fish, with its resources and technology fixed and fully employed. Bowed out, because each extra fish costs more boats.', facts: () => M.TABLE.map(p => [p.name, `${p.fish} fish, ${p.boats} boats`]) },
  stairs: { text: 'Between each pair of points in the table: one more unit of fish (blue) and the boats given up for it (red). The red steps lengthen: increasing opportunity cost.', facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} boat${b > 1 ? 's' : ''}`]) },
  walker: { text: 'The mix the island chooses, moving along the curve. Every point on it is productively efficient: more fish means fewer boats.', facts: s => [['fish', `${f(px(s), 1)} thousand t`], ['boats', f(M.boats(px(s)), 1)]] },
  ocbars: { text: 'The opportunity cost of each extra thousand tonnes of fish, in boats. Each is higher than the last: the resources moved last are the worst at fishing.', facts: () => M.OC.map((b, k) => [`unit ${k + 1}`, `${b} boats`]) },
  trays: { text: 'The two uses the island’s resources can be put to. Every unit works at one or the other: to do more of one, take resources from the other.', facts: s => [['at fishing', `${Math.floor(tok(s))} of ${M.TOK.n}`], ['at boatbuilding', `${M.TOK.n - Math.floor(tok(s))} of ${M.TOK.n}`]] },
  factors: { text: 'The four factors of production: land (tiles), labor (cylinders), capital (cubes) and entrepreneurship (cones). The one moving is red.', facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  outputs: { text: 'What the resources make: fish from those at fishing, boats from the rest. More of one always means less of the other.', facts: s => [['fish', `${f(M.fishOf(tok(s)), 1)} thousand t`], ['boats', f(M.boats(M.fishOf(tok(s))), 1)]] },
  wants: { text: 'What the islanders would like. No split of the resources reaches it: wants outrun resources. That is scarcity.', facts: () => [['fish wanted', `${M.WANT.fish} thousand t (most possible ${M.MAXF})`], ['boats wanted', `${M.WANT.boats} (most possible ${M.MAXB})`]] },
  effcurve: { text: 'The PPC and the attainable combinations on or inside it (shaded). Outside is unattainable with today’s resources and technology.', facts: () => [['all fish', `${M.MAXF} thousand t`], ['all boats', `${M.MAXB}`]] },
  mover: { text: 'A point of production. Inside: resources idle or misused. On: efficient. Outside: unattainable for now.', facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['fish', f(a.fish, 1)], ['boats', f(a.boats, 1)], ['', M.STOPS[a.k].kind]]; } },
  constant: { text: 'A straight PPC: resources equally good at both goods, so each unit of fish costs the same number of boats.', facts: () => [['opportunity cost of 1 fish', `${M.LIN_OC} boats`], ['of 1 boat', `${g(1 / M.LIN_OC)} fish`]] },
  ppc0: { text: 'The PPC with today’s resources and technology.', facts: () => [['all fish', `${M.MAXF}`], ['all boats', `${M.MAXB}`]] },
  ppc1: { text: 'The PPC after a change in resources or technology. Out: growth. A pivot: technology for one good. In: resources lost.', facts: s => { const g0 = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[g0.k].name], ['all fish', f(M.MAXF * g0.kx, 1)], ['all boats', f(M.MAXB * g0.ky, 1)]]; } },
  ppcA: { text: `Country A’s straight PPC: ${TR.A.wheat} wheat or ${TR.A.cloth} cloth. It has the absolute advantage in both, and the comparative advantage in wheat.`, facts: () => [['1 wheat costs', `${g(M.OCW.A)} cloth`], ['1 cloth costs', `${g(M.OCC.A)} wheat`]] },
  ppcB: { text: `Country B’s straight PPC: ${TR.B.wheat} wheat or ${TR.B.cloth} cloth. Its comparative advantage is cloth.`, facts: () => [['1 wheat costs', `${g(M.OCW.B)} cloth`], ['1 cloth costs', `${g(M.OCC.B)} wheat`]] },
  consume: { text: 'What each country consumes. Gray: without trade, on its own PPC. Red: specializing, then trading, it ends beyond its PPC.', facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ['A', `${t.A[0].toFixed(0)} wheat, ${t.A[1].toFixed(0)} cloth`], ['B', `${t.B[0].toFixed(0)} wheat, ${t.B[1].toFixed(0)} cloth`]]; } },
  crates: { text: `The trade: A ships ${TR.sent} wheat; B ships ${M.GOT} cloth back.`, facts: () => [['terms', `${TR.terms} cloth per wheat`], ['A sends', `${TR.sent} wheat`], ['B sends', `${M.GOT} cloth`]] },
  terms: { text: 'The range of terms of trade both accept: between the two countries’ opportunity costs of wheat. The red dot is the price they agree.', facts: () => [['A’s cost of wheat', `${g(M.OCW.A)} cloth`], ['B’s cost of wheat', `${g(M.OCW.B)} cloth`], ['agreed', `${TR.terms} cloth`]] },
  demand0: { text: `The original demand for coffee: Qd = ${M.MK.d0} − ${M.MK.dp}P.`, facts: () => [['at $2', `${M.qd(2)}`], ['at $4', `${M.qd(4)}`]] },
  demand1: { text: 'Demand now. A change in a determinant (tastes, income, related prices, expectations, number of buyers) shifts it; a change in price does not.', facts: alongFacts('demand', true) },
  demandpt: { text: 'Price and quantity demanded: one point on the demand curve.', facts: alongFacts('demand', true) },
  supply0: { text: `The original supply of coffee: Qs = ${M.MK.sp}P − ${-M.MK.s0}.`, facts: () => [['at $2', `${M.qs(2)}`], ['at $4', `${M.qs(4)}`]] },
  supply1: { text: 'Supply now. A change in input prices, technology, number of sellers, taxes or subsidies, expectations or other goods’ prices shifts it.', facts: alongFacts('supply', false) },
  supplypt: { text: 'Price and quantity supplied: one point on the supply curve.', facts: alongFacts('supply', false) },
  mkt: { text: 'Demand and supply in the coffee market.', facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand cups`]] },
  eqpt: { text: 'Equilibrium: the one price at which quantity demanded equals quantity supplied.', facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q}`]] },
  gap: { text: 'At the price held, the gap between quantity demanded and quantity supplied: a surplus above equilibrium, a shortage below. The arrow is the pressure on price.', facts: s => { const P = held(s), d = M.qs(P) - M.qd(P); return [['price', usd(P)], ['Qd', M.qd(P).toFixed(0)], ['Qs', M.qs(P).toFixed(0)], [d > 0 ? 'surplus' : 'shortage', Math.abs(d).toFixed(0)]]; } },
  pline: { text: 'The price held, and where it meets each curve: quantity demanded and quantity supplied.', facts: s => [['price', usd(held(s))]] },
  ghosts: { text: 'The curves and equilibrium before the shift.', facts: () => [['P₁', usd(E0.P)], ['Q₁', `${E0.Q}`]] },
  dshift: { text: 'Demand: red while it shifts.', facts: s => [['shifted by', `${f(sh(s).a, 0)} thousand cups`]] },
  sshift: { text: 'Supply: red while it shifts.', facts: s => [['shifted by', `${f(sh(s).b, 0)} thousand cups`]] },
  neweq: { text: 'The equilibrium, sliding along the curve that did not shift to where the two cross now.', facts: s => { const e = sh(s); return [['P₂', usd(e.P)], ['Q₂', e.Q.toFixed(1)], ['P₁, Q₁', `${usd(E0.P)}, ${E0.Q}`]]; } },
  ...Object.fromEntries(M.DBL.cases.map((_, i) => [`dbl${i}`, { text: `${M.dblNames[i]}: ${M.dblSure[i]} Demand red, supply blue; each shift is run twice, with demand shifting more and then supply.`, facts: s => { const e = M.dblAt(M.clk(s, 'double'), i); return [['P', `${usd(E0.P)} → ${usd(e.P)}`], ['Q', `${E0.Q} → ${e.Q.toFixed(0)}`], ['demand ends', `${usd(DE[i][0].P)}, ${DE[i][0].Q}`], ['supply ends', `${usd(DE[i][1].P)}, ${DE[i][1].Q}`]]; } }])),
};
