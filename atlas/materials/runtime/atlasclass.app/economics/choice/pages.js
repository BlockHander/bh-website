// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const T = M.TABLE, TR = M.TR, G = M.GIG, B = M.BEST;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = v => (v < 0 ? '−' : '') + Math.abs(v);
// the town's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [['bicycles (hundreds)', ...T.map(p => p.bikes)], ['bread (thousand loaves)', ...T.map(p => p.bread)], ['bread given up', '–', ...M.OC]]);
const shapeTable = tbl(['bread given up for each 100 bicycles', '1st', '2nd', '3rd', '4th', '5th'], M.SHAPES.map(s => [s.name, ...s.oc]));
const outTable = tbl(['tons, all resources on one good', 'corn', 'steel'], [['Alta', TR.Alta.corn, TR.Alta.steel], ['Bora', TR.Bora.corn, TR.Bora.steel]]);
const ocTable = tbl(['opportunity cost', 'of 1 ton of corn', 'of 1 ton of steel'], [['Alta', `${g(M.OCC.Alta)} steel`, `${g(M.OCS.Alta)} corn`], ['Bora', `${g(M.OCC.Bora)} steel`, `${g(M.OCS.Bora)} corn`]]);
const gainTable = tbl(['', 'without trade', 'with trade', 'gain'], [['Alta', TR.aut.Alta, M.CONS.Alta], ['Bora', TR.aut.Bora, M.CONS.Bora]].map(([k, a, c]) => [k, `${a[0]} corn, ${a[1]} steel`, `${c[0]} corn, ${c[1]} steel`, `+${c[0] - a[0]} corn, +${c[1] - a[1]} steel`]));
const crewTable = tbl(['crews', ...M.TB.map((_, i) => i)], [['total benefit', ...M.TB], ['total cost', ...M.TC], ['net benefit', ...M.NB.map(sg)]]);
const margTable = tbl(['crew', ...M.MB.map((_, i) => i + 1)], [['marginal benefit', ...M.MB], ['marginal cost', ...M.MC]]);
const tacoTable = tbl(['tacos', ...M.TUX.map((_, i) => i)], [['total utility', ...M.TUX], ['marginal utility', '–', ...M.MUX.map(sg)]]);
const muTable = tbl(['unit', 1, 2, 3, 4, 5, 6], [['MU of tacos', ...M.MUX.slice(0, M.NX)], [`MU per $ (÷ ${M.PX})`, ...M.MUPX], ['MU of smoothies', ...M.MUY], [`MU per $ (÷ ${M.PY})`, ...M.MUPY]]);
const name = b => b.g === 'x' ? `taco ${b.k}` : `smoothie ${b.k}`;
const buyList = M.BUYS.map((b, i) => `${name(b)} (${b.mup}, $${b.spent})`).join(', ');
const NBF = M.NB.map(v => v - M.FIXED);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Basic economic concepts', sub: 'scarcity, choice and the margin',
    body: `
      <p class="lede">There is never enough of everything, so every choice gives something up. Microeconomics studies those choices: how people, firms and markets decide what to do with what they have.</p>
      <p>The figure shows the tool this whole course runs on. A hypothetical town is deciding how many litter crews to hire. Each extra crew adds less to the town than the last (blue: ${M.MB.join(', ')} thousand dollars a month) and costs more (red: ${M.MC.join(', ')}). Take them one at a time: hire while the extra benefit covers the extra cost. That means ${M.QSTAR} crews. The ${M.QSTAR + 1}th would add $${M.MB[M.QSTAR]} thousand and cost $${M.MC[M.QSTAR]} thousand.</p>
      <p>The chapter builds up to that idea. Resources are <b>scarce</b>, so choosing one thing has an <b>opportunity cost</b>, drawn as a <b>production possibilities curve</b>. Different producers have different opportunity costs, so they gain by <b>specializing and trading</b>. And a rational decision weighs costs against benefits, <b>at the margin</b>: one more crew, one more taco, one more dollar.</p>
      <p>This is Unit 1 of AP Microeconomics, 12–15% of the multiple-choice section. Every later unit uses its marginal rule: firms produce where marginal revenue equals marginal cost (Units 3 and 4), hire where the marginal revenue product of a worker equals the marginal resource cost (Unit 5), and society is best off where marginal social benefit equals marginal social cost (Unit 6).</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -14, el: 9, dist: 26 }, lit: 'stop', look: {}, scene: 'margin',
    fig: 'One more crew, or not',
  },
  {
    kicker: '1.1', title: 'Scarcity', sub: 'limited resources, unlimited wants',
    body: `
      <p class="lede"><b>Scarcity</b>: society’s wants and needs are greater than the resources available to meet them. Because resources are scarce, using them one way means not using them another. Every choice is a <b>trade-off</b>.</p>
      <p>Resources are the <b>factors of production</b>, each paid its own kind of income:</p>
      <ul>
        <li><b>Land</b>: natural resources, from farmland to water and minerals. Paid <b>rent</b>.</li>
        <li><b>Labor</b>: human effort, physical and mental. Paid <b>wages</b>. Workers’ skills and training are <b>human capital</b>.</li>
        <li><b>Capital</b>: goods made to make other goods: ovens, machines, buildings. Paid <b>interest</b>. Money is not capital here; it buys capital.</li>
        <li><b>Entrepreneurship</b>: combining the others and taking the risk of a business. Paid <b>profit</b>.</li>
      </ul>
      <p>The figure gives a hypothetical town ${M.RES.n} units of resources. Each unit works at the bakery or the bike works, never both: move one to bicycles (red) and bread falls. Whatever the split, output never reaches what people want (gray): ${M.WANT.bread} thousand loaves and ${M.WANT.bikes} hundred bicycles, when the most the town can make is ${M.MAXY} and ${M.MAXX}.</p>
      <p>Most factors are scarce, but not every resource is. The recipe for bread is <b>established knowledge</b>: the bakery using it leaves all of it for the bike works and everyone else. Knowledge is <b>non-rival</b>, so it need not be scarce. The blue sheet sits in both shops at once.</p>`,
    cam: { target: [ST.scarce - 0.4, -0.7, 0], az: -10, el: 9, dist: 33 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: 'Resources split two ways',
  },
  {
    kicker: '1.2', title: 'Resource allocation and economic systems', sub: 'what, how and for whom',
    body: `
      <p class="lede">Scarce resources have to be allocated. Every society answers three questions: <b>what</b> goods and services to produce, <b>how</b> to produce them, and <b>who</b> consumes them.</p>
      <p>The answers depend on its <b>economic system</b>. Each system has its own institutions, and its own way of coordinating who does what with the resources and who gets the output:</p>
      <ul>
        <li><b>Command economy</b>: the government owns most resources and decides through a central plan. In the Soviet Union, a planning agency, Gosplan, set output targets for factories. The plan coordinates.</li>
        <li><b>Market economy</b>: individuals and firms decide, with private property and voluntary exchange. Prices coordinate: a rising price tells producers to make more and buyers to use less. No one has to plan it.</li>
        <li><b>Mixed economy</b>: markets decide most things, and government provides some goods, sets rules and redistributes income. Every real economy is mixed; they differ in the mix.</li>
      </ul>
      <p>In the figure, each bar is one of the three questions: gray where a plan answers it, blue where prices do. The red marker moves from command to market. In the mixed economy the bars differ: a government that redistributes income keeps more of ‘for whom’ for itself than ‘how’.</p>
      <p>The rest of this course studies how markets answer the three questions, and when they answer them badly (Unit 6).</p>`,
    cam: { target: [ST.systems + 0.6, 0, 0], az: -8, el: 8, dist: 26 }, lit: 'pointer', look: {}, scene: 'systems',
    fig: 'Plan or prices',
  },
  {
    kicker: '1.3', title: 'The production possibilities curve', sub: 'opportunity cost, drawn',
    body: `
      <p class="lede">The <b>opportunity cost</b> of a choice is the value of the next best alternative given up. A <b>production possibilities curve</b> (PPC) shows the trade-off between two goods.</p>
      <p>The PPC shows the most an economy can make of two goods when all its resources are used, with its resources and technology fixed. The town’s, in hundreds of bicycles and thousands of loaves a week:</p>
      ${ppcTable}
      <p>Moving from C to D gains 1 hundred bicycles and costs ${T[2].bread} − ${T[3].bread} = ${M.OC[2]} thousand loaves. That bread is the opportunity cost of the bicycles. Going back from D to C, each thousand loaves costs 1/${M.OC[2]} of a hundred bicycles, that is ${g(100 / M.OC[2])} bicycles. Each opportunity cost is the reciprocal of the other.</p>
      <p>The figure draws each step: blue, one hundred more bicycles; red, the bread given up. Between two points the opportunity cost is the slope of the curve, without its minus sign: the change on the vertical axis per unit on the horizontal.</p>
      <p>Opportunity cost need not be money. Choosing more of one good means having less of the other, so even a free choice has a cost. Points on the curve show <b>scarcity</b>: the town can’t have more of both.</p>`,
    cam: { target: [ST.ppc + 0.2, 0.1, 0], az: -4, el: 3, dist: 25 }, lit: 'steps', look: {}, scene: 'ppc',
    fig: 'Bread given up per hundred bicycles',
  },
  {
    kicker: '1.3', title: 'Efficient and inefficient', sub: 'on, inside and outside the curve',
    body: `
      <p class="lede">Where a point lies against the PPC says how well the economy uses its resources.</p>
      <ul>
        <li><b>On</b> the curve: <b>productively efficient</b>. Every resource is in use, so more of one good means less of the other.</li>
        <li><b>Inside</b> it: <b>inefficient</b>. Resources are <b>underutilized</b>: unemployed, or used where they do worst. At (${M.STOPS[0].bikes}, ${M.STOPS[0].bread}) the town could bake ${M.STOPS[1].bread - M.STOPS[0].bread} thousand more loaves without giving up a single bicycle. Inside the curve, more of one good has no opportunity cost.</li>
        <li><b>Outside</b> it: <b>unattainable</b> with the town’s resources and technology, such as (${M.STOPS[2].bikes}, ${M.STOPS[2].bread}). With ${M.STOPS[2].bikes} hundred bicycles it can make only ${M.bread(M.STOPS[2].bikes)} thousand loaves. Growth (1.3) or trade (1.4) can take it there.</li>
      </ul>
      <p>Points on the curve are all productively efficient, but not equally wanted. The point that makes the combination society values most is <b>allocatively efficient</b>. The PPC alone can’t say which one that is: that takes what people want, which markets reveal (Unit 2).</p>
      <p>A rise in unemployment moves the economy inside its PPC; it does not shift the curve. The resources are still there, just idle.</p>`,
    cam: { target: [ST.eff + 0.2, 0.3, 0], az: -4, el: 3, dist: 25 }, lit: 'mover', look: {}, scene: 'eff',
    fig: 'Attainable and not',
  },
  {
    kicker: '1.3', title: 'The shape of the curve', sub: 'constant, increasing or decreasing cost',
    body: `
      <p class="lede">The shape of a PPC shows how its opportunity costs change: constant, increasing or decreasing.</p>
      <p>The figure draws three economies that can each make ${M.MAXY} thousand loaves or ${M.MAXX} hundred bicycles, and every point is walked one step at a time:</p>
      ${shapeTable}
      <ul>
        <li><b>Constant opportunity cost</b>: a straight line. Each hundred bicycles always costs ${M.SHAPES[0].oc[0]} thousand loaves, the slope of the line. The resources are equally good at both goods. Comparative advantage questions (1.4) use straight PPCs.</li>
        <li><b>Increasing opportunity cost</b>: bowed out, <i>concave</i> to the origin, the usual case. The first resources moved into bicycles are the ones best at bicycles and worst at baking; the last are master bakers who build few bicycles and leave much bread unbaked. Resources are <b>not equally suited</b> to both goods.</li>
        <li><b>Decreasing opportunity cost</b>: bowed in, <i>convex</i> to the origin. Each extra unit costs less than the last, as when making more of a good makes its producers better at it. It is rare in practice, but the exam can draw it.</li>
      </ul>
      <p>To read the shape, compute the opportunity cost of each step from the table. If the steps are equal, the PPC is straight; if they grow, it bows out; if they shrink, it bows in.</p>`,
    cam: { target: [ST.shapes - 0.6, 0.2, 0], az: -3, el: 3, dist: 34 }, lit: 'increasing', look: {}, scene: 'shapes',
    fig: 'Straight, bowed out, bowed in',
  },
  {
    kicker: '1.3', title: 'Growth and contraction', sub: 'shifting the curve',
    body: `
      <p class="lede"><b>Economic growth</b> is an outward shift of the PPC: the economy can make more of both goods. A shift inward is a <b>contraction</b>.</p>
      <p>The PPC is drawn for given factors of production and technology, so only a change in them shifts it:</p>
      <ul>
        <li><b>Out</b>: more resources (a larger labor force, more capital, new land or minerals), more human capital, or better productivity and technology for both goods.</li>
        <li><b>Pivot out</b>: better technology for one good. A faster frame welder moves the bicycle end out; the bread end stays, since an all-bread town makes no more bread. Still, the town can now have more of both: its bicycles take fewer resources, which leaves more for baking.</li>
        <li><b>Pivot in</b>: a loss that hits one good, as when a flood ruins farmland and only the bread end moves in.</li>
        <li><b>In</b>: resources lost across the board, to war, disaster or emigration.</li>
      </ul>
      <p>Not shifters: unemployment (a point inside the curve), and a change in what people want (a move along it).</p>
      <p>Today’s choice moves tomorrow’s curve. An economy that makes more <b>capital goods</b> (machines, tools, buildings) and fewer <b>consumer goods</b> now gives up some consumption today, but its PPC shifts out further later.</p>`,
    cam: { target: [ST.grow + 0.2, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: 'Out, pivot, in',
  },
  {
    kicker: '1.4', title: 'Absolute and comparative advantage', sub: 'who should make what',
    body: `
      <p class="lede">A producer has an <b>absolute advantage</b> in a good when it can make more of it than another producer with the same resources. It has a <b>comparative advantage</b> when it can make the good at a lower opportunity cost.</p>
      <p>Two hypothetical countries, each with the same quantity of resources, put all of them into one good (an <b>output</b> table):</p>
      ${outTable}
      <p>Alta has the absolute advantage in both: ${TR.Alta.corn} tons of corn to Bora’s ${TR.Bora.corn}, and ${TR.Alta.steel} of steel to ${TR.Bora.steel}. That does not settle who should make what. Opportunity costs do. Alta gives up ${TR.Alta.steel} steel for ${TR.Alta.corn} corn, so 1 ton of corn costs it ${TR.Alta.steel}/${TR.Alta.corn} = ${g(M.OCC.Alta)} ton of steel. With output numbers, divide the <i>other</i> good by the good you are pricing.</p>
      ${ocTable}
      <p>Corn is cheaper in Alta (${g(M.OCC.Alta)} steel against ${g(M.OCC.Bora)}): Alta has the comparative advantage in corn. Steel is cheaper in Bora (${g(M.OCS.Bora)} corn against ${g(M.OCS.Alta)}): Bora has it in steel, even though Alta makes more steel. The two opportunity costs of a country are reciprocals, so unless their costs are equal, each country has the comparative advantage in one good.</p>
      <p>When a table gives <b>inputs</b> instead (hours or workers to make one unit), fewer hours is the absolute advantage, and the opportunity cost of a good is its own hours divided by the other good’s hours.</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 52 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: 'Absolute and comparative',
  },
  {
    kicker: '1.4', title: 'Gains from trade', sub: 'specialize, trade, and consume beyond the curve',
    body: `
      <p class="lede">When each producer specializes in the good of its comparative advantage, and they trade on terms between their opportunity costs, both can consume beyond their own PPC.</p>
      <p>Without trade, each country consumes what it makes, a point on its own PPC: Alta (${TR.aut.Alta.join(', ')}) and Bora (${TR.aut.Bora.join(', ')}), corn first. Together: ${TR.aut.Alta[0] + TR.aut.Bora[0]} tons of corn and ${TR.aut.Alta[1] + TR.aut.Bora[1]} of steel.</p>
      <p>Now Alta makes only corn (${TR.Alta.corn}) and Bora only steel (${TR.Bora.steel}): more of both in total. Alta ships ${TR.sent} tons of corn and gets ${M.GOT} tons of steel back, ${TR.terms} steel per ton of corn.</p>
      ${gainTable}
      <p>Both end beyond their own PPC. With ${M.CONS.Alta[1]} tons of steel, Alta on its own could have had only ${M.onPPC(TR.Alta, M.CONS.Alta[1])} tons of corn, not ${M.CONS.Alta[0]}. With ${M.CONS.Bora[1]} steel, Bora could have had ${M.onPPC(TR.Bora, M.CONS.Bora[1])} corn, not ${M.CONS.Bora[0]}.</p>
      <p>The <b>terms of trade</b> must lie between the two opportunity costs, here between ${g(M.OCC.Alta)} and ${g(M.OCC.Bora)} ton of steel per ton of corn. At ${TR.terms}, Alta gets more steel for its corn than the ${g(M.OCC.Alta)} it would have given up to make that steel, and Bora pays less than the ${g(M.OCC.Bora)} it would have given up to grow the corn. Outside that range, one side would rather make the good itself, and there is no deal.</p>`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 52 }, lit: 'consume', look: {}, scene: 'trade',
    fig: 'Both consume beyond their curves',
  },
  {
    kicker: '1.5', title: 'Explicit and implicit costs', sub: 'the full opportunity cost of a choice',
    body: `
      <p class="lede">The economic cost of a choice is its whole opportunity cost: the <b>explicit</b> costs paid in money, plus the <b>implicit</b> costs of what is given up, though no money changes hands.</p>
      <p>Sam, a hypothetical student, is deciding whether to go to a concert. The ticket is $${G.ticket} and the ride there and back $${G.travel}: $${M.EXPLICIT} of explicit costs. To go, he would also have to skip a shift at work that pays $${G.shift}. That pay is an implicit cost: he never hands it over, but he gives it up all the same.</p>
      <p>The concert is worth $${G.worth} to him: the most he would pay to go.</p>
      <ul>
        <li>Counting money only: $${G.worth} of benefit against $${M.EXPLICIT}, so go.</li>
        <li>Counting the whole opportunity cost: $${G.worth} against $${M.EXPLICIT} + $${G.shift} = $${M.ECON}, so stay and work. That is the rational choice.</li>
      </ul>
      <p>A rational decision maker counts both kinds of cost. A firm’s implicit costs include the salary its owner gives up to run it and the interest its owner’s own money could earn elsewhere.</p>
      <p>On the benefit side, a consumer’s total benefit is measured as <b>utility</b>, the satisfaction from consuming (1.6). A firm’s is its <b>total revenue</b>.</p>`,
    cam: { target: [ST.cost, 0, 0], az: -10, el: 8, dist: 24 }, lit: 'implicit', look: {}, scene: 'cost',
    fig: 'The cost no one pays in cash',
  },
  {
    kicker: '1.5', title: 'Total benefit and total cost', sub: 'the optimal choice maximizes net benefit',
    body: `
      <p class="lede">The best choice makes <b>total net benefit</b>, total benefit minus total cost, as large as it can be.</p>
      <p>The town’s litter crews again, in thousands of dollars a month:</p>
      ${crewTable}
      <p>Net benefit rises to $${M.NB[M.QSTAR]} thousand at ${M.QSTAR} crews and then falls: at ${M.QSTAR + 1} crews the benefit is larger (${M.TB[M.QSTAR + 1]}), but the cost has grown more. ${M.QSTAR} crews is the optimal choice. It is not the choice with the largest total benefit (that is ${M.NC} crews), nor the one with the lowest cost (none).</p>
      <p>In the figure, blue is total benefit, red total cost; the black rod is the gap between them, and the bars on the right are that gap at each number of crews.</p>
      <p>Hiring can be done a crew at a time, so the same answer comes from comparing one crew at a time (1.6). Some decisions can’t be split into increments: a bridge is built or it is not. Then compare totals. A bridge worth $${M.BRIDGE.tb} thousand to the town that costs $${M.BRIDGE.tc} thousand should be built: net benefit $${M.BRIDGE.tb - M.BRIDGE.tc} thousand.</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: -3, el: 3, dist: 40 }, lit: 'nb', look: {}, scene: 'net',
    fig: 'The widest gap',
  },
  {
    kicker: '1.6', title: 'Total and marginal utility', sub: 'diminishing marginal utility',
    body: `
      <p class="lede"><b>Utility</b> is the satisfaction a consumer gets from consuming. <b>Total utility</b> (TU) is from all the units; <b>marginal utility</b> (MU) is the extra from one more unit: MU = ΔTU ÷ ΔQ.</p>
      <p>Jo, a hypothetical consumer, eats tacos. Utility is counted in made-up units, utils:</p>
      ${tacoTable}
      <p>Each taco adds less than the one before: <b>diminishing marginal utility</b>. The first, eaten hungry, adds ${M.MUX[0]} utils; the fourth, ${M.MUX[3]}. That holds for almost everything people consume, and it is one reason a demand curve slopes down: buyers pay less for more.</p>
      <p>Total utility keeps rising as long as MU is positive, just more slowly each time, as the steps in the figure show. It reaches its top, ${M.TUMAX}, at ${M.SATED} tacos; the ${M.SATED + 1}th adds ${M.MUX[M.SATED]}, and the ${M.SATED + 2}th takes ${-M.MUX[M.SATED + 1]} away (red). Total utility is greatest where marginal utility falls to zero.</p>
      <p>So if tacos were free, Jo would stop at ${M.SATED}. They aren’t free: each costs money that could buy something else. The next two pages put a price on them.</p>`,
    cam: { target: [ST.utility - 0.2, 0.2, 0], az: -3, el: 3, dist: 38 }, lit: 'mu', look: {}, scene: 'utility',
    fig: 'Each taco adds less',
  },
  {
    kicker: '1.6', title: 'Spending a budget', sub: 'marginal utility per dollar',
    body: `
      <p class="lede">A consumer with limited income gets the most utility by spending each dollar where it adds the most: on the good with the highest <b>marginal utility per dollar</b>, MU ÷ P.</p>
      <p>The theory of consumer choice assumes consumers are rational: they aim to make their total utility as large as possible, given constraints they can’t change, their income and the prices they face. And their marginal utility diminishes.</p>
      <p>Jo has $${M.INCOME}. Tacos cost $${M.PX}, smoothies $${M.PY}:</p>
      ${muTable}
      <p>Comparing marginal utilities alone would be a mistake: the first smoothie gives ${M.MUY[0]} utils, but it costs twice as much as a taco. Per dollar, it gives ${M.MUPY[0]}.</p>
      <p>So Jo spends unit by unit, always on the higher MU per dollar: ${buyList}. Each step is drawn in the figure; the red bar is the budget spent. After the ${M.BUYS.length}th purchase the $${M.INCOME} is gone, at ${B.x} tacos and ${B.y} smoothies.</p>
      <p>The first taco comes second, though its ${M.MUX[0]} utils are fewer than the second smoothie’s ${M.MUY[1]}: per dollar, ${M.MUPX[0]} beats ${M.MUPY[1]}.</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: -3, el: 3, dist: 36 }, lit: 'wallet', look: {}, scene: 'budget',
    fig: 'Each dollar where it adds most',
  },
  {
    kicker: '1.6', title: 'The utility-maximizing rule', sub: 'MU per dollar equal across goods',
    body: `
      <p class="lede">Total utility is greatest when all income is spent and the marginal utility per dollar of the last unit is the same for every good:</p>
      <p><b>MU<sub>x</sub> / P<sub>x</sub> = MU<sub>y</sub> / P<sub>y</sub></b>, with P<sub>x</sub> × Q<sub>x</sub> + P<sub>y</sub> × Q<sub>y</sub> = income.</p>
      <p>Jo ends at ${B.x} tacos and ${B.y} smoothies. The last taco: ${M.MUX[B.x - 1]} ÷ ${M.PX} = ${M.MUPX[B.x - 1]}. The last smoothie: ${M.MUY[B.y - 1]} ÷ ${M.PY} = ${M.MUPY[B.y - 1]}. Equal (the black line in the figure). Spending: ${B.x} × $${M.PX} + ${B.y} × $${M.PY} = $${B.x * M.PX + B.y * M.PY}, all of it. Total utility: ${M.TUX[B.x]} + ${M.TUY[B.y]} = ${M.TU(B.x, B.y)}.</p>
      <p>Every other way of spending exactly $${M.INCOME} gives less. ${M.ALT[0][0]} tacos and ${M.ALT[0][1]} smoothies give ${M.TU(...M.ALT[0])}; ${M.ALT[1][0]} tacos and ${M.ALT[1][1]} smoothies give ${M.TU(...M.ALT[1])}.</p>
      <p>When the ratios are not equal, move spending toward the good with the higher MU per dollar. At ${M.ALT[1][0]} tacos and ${M.ALT[1][1]} smoothies, the last taco gives ${M.MUPX[M.ALT[1][0] - 1]} per dollar and the last smoothie ${M.MUPY[M.ALT[1][1] - 1]}. Giving up that smoothie loses ${M.MUY[M.ALT[1][1] - 1]} utils and frees $${M.PY}, enough for two more tacos worth ${M.MUX[2]} + ${M.MUX[3]} = ${M.MUX[2] + M.MUX[3]}. Buying more tacos lowers their MU; buying fewer smoothies raises theirs, until the two are equal.</p>
      <p>If MU<sub>x</sub>/P<sub>x</sub> &gt; MU<sub>y</sub>/P<sub>y</sub>: buy more x and less y. The rule also gives the law of demand: a lower price of tacos raises their MU per dollar, so Jo buys more of them.</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: 4, el: 5, dist: 36 }, lit: 'level', look: {}, scene: 'budget',
    fig: 'The last dollars, equal',
  },
  {
    kicker: '1.6', title: 'Marginal analysis', sub: 'marginal benefit and marginal cost',
    body: `
      <p class="lede"><b>Marginal analysis</b> compares the extra benefit of doing a little more of something with the extra cost. Do more while <b>marginal benefit</b> (MB) is greater than <b>marginal cost</b> (MC); do less if MB is less than MC; stop where they are equal.</p>
      ${margTable}
      <p>Crew 1 adds $${M.MB[0]} thousand of benefit for $${M.MC[0]} thousand of cost: hire. Crews 2 and 3 also cover their cost. Crew ${M.QSTAR + 1} would add $${M.MB[M.QSTAR]} thousand for $${M.MC[M.QSTAR]} thousand: it lowers net benefit by $${M.MC[M.QSTAR] - M.MB[M.QSTAR]} thousand. So stop at ${M.QSTAR}, the same answer as the totals gave (1.5), where net benefit was greatest.</p>
      <p>With smooth curves the optimum is where MB = MC exactly. In a table, take every unit whose MB is at least its MC and stop before the first that fails.</p>
      <p>Each step’s MB is the change in total benefit, and each MC the change in total cost: ${M.TB[M.QSTAR]} − ${M.TB[M.QSTAR - 1]} = ${M.MB[M.QSTAR - 1]}, ${M.TC[M.QSTAR]} − ${M.TC[M.QSTAR - 1]} = ${M.MC[M.QSTAR - 1]}. When something costs nothing at the margin, MC = 0, so the rule says go on until MB = 0, where total benefit is greatest, as with Jo’s free tacos.</p>
      <p>This is how a rational person, firm or government decides whether to increase, decrease or keep an activity where it is.</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -3, el: 3, dist: 24 }, lit: 'mc', look: {}, scene: 'margin',
    fig: 'Hire while MB covers MC',
  },
  {
    kicker: '1.6', title: 'Sunk costs', sub: 'what is already spent doesn’t change the margin',
    body: `
      <p class="lede">The optimal quantity does not depend on <b>sunk costs</b>, fixed costs already paid that no choice now can change, or on fixed benefits already decided by past choices.</p>
      <p>Suppose the town has already bought a truck for the crews, $${M.FIXED} thousand, and can’t get the money back. Every total cost in the table rises by $${M.FIXED} thousand, and every net benefit falls by the same amount:</p>
      ${tbl(['crews', ...M.NB.map((_, i) => i)], [['net benefit before', ...M.NB.map(sg)], ['after the truck', ...NBF.map(sg)]])}
      <p>The best number of crews is still ${M.QSTAR}. The truck adds nothing to the cost of one more crew, so no marginal cost changes, and no marginal benefit either. In the figure the total-cost line lifts by $${M.FIXED} thousand, parallel to itself; the bars all sink, and the tallest is still at ${M.QSTAR}.</p>
      <p>The <b>sunk cost fallacy</b> is letting money already spent drive a decision: staying through a bad movie because the ticket was paid for, or a firm pouring more into a failing project because so much has gone in already. The ticket is gone either way; only what comes next can change.</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: 4, el: 5, dist: 40 }, lit: 'tc', look: { fixed: 1 }, scene: 'net',
    fig: 'The whole cost line lifts',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mq = s => Math.min(M.NC, Math.max(1, Math.round(M.margQ(M.clk(s, 'margin')) + 0.4)));
const rn = s => M.resN(M.clk(s, 'scarce'));
const px = s => M.ppcX(M.clk(s, 'ppc'));
const nq = s => M.netQ(M.clk(s, 'net'));
const lin = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - i); };
const eat = s => Math.min(M.MUX.length, Math.max(1, Math.round(M.eatN(M.clk(s, 'utility')))));
const bought = s => { const n = Math.floor(M.buyN(M.clk(s, 'budget'))); return n ? M.BUYS[Math.min(n, M.BUYS.length) - 1] : null; };
const cases = M.SHAPES.map(sh => [sh.key, { text: { constant: 'Constant opportunity cost: every hundred bicycles costs the same bread. A straight line.', increasing: 'Increasing opportunity cost: each hundred bicycles costs more bread than the last. Bowed out (concave to the origin).', decreasing: 'Decreasing opportunity cost: each hundred bicycles costs less bread than the last. Bowed in (convex to the origin).' }[sh.key],
  facts: () => sh.oc.map((h, k) => [`${k + 1}${['st', 'nd', 'rd', 'th', 'th'][k]} hundred`, `${h} thousand loaves`]) }]);
export const PLATES = {
  mb: { text: 'The marginal benefit of each crew: what it adds to the town’s total benefit. Each adds less than the last, as the dirtiest streets are cleaned first.', facts: () => M.MB.map((v, i) => [`crew ${i + 1}`, `$${v} thousand`]) },
  mc: { text: 'The marginal cost of each crew: what it adds to total cost. Each costs more than the last. Faded bars are crews not worth hiring.', facts: () => M.MC.map((v, i) => [`crew ${i + 1}`, `$${v} thousand`]) },
  stop: { text: 'The optimal number of crews: hire every crew whose marginal benefit covers its marginal cost, and stop before the first that doesn’t.', facts: s => { const k = mq(s); return [['optimal', `${M.QSTAR} crews`], [`crew ${k}`, `MB ${M.MB[k - 1]}, MC ${M.MC[k - 1]}`], ['net benefit at optimum', `$${M.NB[M.QSTAR]} thousand`]]; } },
  shops: { text: 'The two uses of the town’s resources. Each unit works in one or the other: to make more bicycles, take resources from the bakery.', facts: s => [['at the bike works', `${Math.floor(rn(s))} of ${M.RES.n}`], ['at the bakery', `${M.RES.n - Math.floor(rn(s))} of ${M.RES.n}`]] },
  factors: { text: 'The factors of production: land (tiles), labor (cylinders), capital (cubes) and entrepreneurship (cones). The one moving is red.', facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  knowhow: { text: 'Established knowledge, such as a recipe or a method. Using it in one place does not use it up elsewhere: it is non-rival, so it need not be scarce.', facts: () => [['used by', 'both shops at once'], ['used up', 'never']] },
  outputs: { text: 'What the resources make: bread from those at the bakery, bicycles from those at the bike works. More of one means less of the other.', facts: s => { const x = M.bikesOf(rn(s)); return [['bread', `${x ? (M.bread(x)).toFixed(1) : M.MAXY} thousand loaves`], ['bicycles', `${x.toFixed(1)} hundred`]]; } },
  wants: { text: 'What the townspeople want. No split of the resources reaches it: wants outrun resources. That is scarcity.', facts: () => [['bread wanted', `${M.WANT.bread} (most possible ${M.MAXY})`], ['bicycles wanted', `${M.WANT.bikes} (most possible ${M.MAXX})`]] },
  plan: { text: 'Gray: the share of each question answered by a government plan.', facts: () => [['coordinated by', 'a central plan'], ['resources owned by', 'mostly the government']] },
  prices: { text: 'Blue: the share of each question answered by markets, through prices.', facts: () => [['coordinated by', 'prices'], ['rests on', 'private property, voluntary exchange']] },
  spectrum: { text: 'Economic systems, from command (everything planned) to market (everything left to prices). Real economies are all mixed.', facts: () => M.SYS.names.map((n, i) => [['left', 'middle', 'right'][i], n]) },
  pointer: { text: 'The economy shown: command, mixed or market. In the mixed economy each question is answered partly by plan and partly by prices.', facts: s => [['now', M.SYS.names[M.sysAt(M.clk(s, 'systems')).k]]] },
  frontier: { text: 'The production possibilities curve: the most bread the town can bake for each number of bicycles, with all its resources in use and its technology fixed.', facts: () => M.TABLE.map(p => [p.name, `${p.bikes} hundred bicycles, ${p.bread} thousand loaves`]) },
  steps: { text: 'Between each pair of points: one hundred more bicycles (blue) and the bread given up for them (red), the opportunity cost.', facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} thousand loaves`]) },
  walker: { text: 'The mix the town chooses, moving along the curve. Every point on it is productively efficient.', facts: s => [['bicycles', `${px(s).toFixed(1)} hundred`], ['bread', `${M.bread(px(s)).toFixed(1)} thousand loaves`]] },
  effcurve: { text: 'The PPC, and the attainable combinations on or inside it (shaded). Outside is unattainable with today’s resources and technology.', facts: () => [['all bread', `${M.MAXY} thousand loaves`], ['all bicycles', `${M.MAXX} hundred`]] },
  mover: { text: 'A point of production. Inside: resources idle or misused. On: productively efficient. Outside: unattainable for now.', facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['bicycles', a.bikes.toFixed(1)], ['bread', a.bread.toFixed(1)], ['', M.STOPS[a.k].kind]]; } },
  waste: { text: 'From a point inside the curve, the bread the idle resources could add without giving up any bicycles.', facts: () => [['at', `(${M.STOPS[0].bikes}, ${M.STOPS[0].bread})`], ['could add', `${M.bread(M.STOPS[0].bikes) - M.STOPS[0].bread} thousand loaves`]] },
  ...Object.fromEntries(cases),
  ppc0: { text: 'The PPC with today’s resources and technology.', facts: () => [['all bread', `${M.MAXY}`], ['all bicycles', `${M.MAXX}`]] },
  ppc1: { text: 'The PPC after a change in resources or technology. Out: growth. A pivot: a change for one good. In: contraction.', facts: s => { const c = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[c.k].name], ['all bicycles', (M.MAXX * c.kx).toFixed(1)], ['all bread', (M.MAXY * c.ky).toFixed(1)]]; } },
  ppcA: { text: `Alta’s straight PPC: ${TR.Alta.corn} tons of corn or ${TR.Alta.steel} of steel. It has the absolute advantage in both, the comparative advantage in corn.`, facts: () => [['1 corn costs', `${g(M.OCC.Alta)} steel`], ['1 steel costs', `${g(M.OCS.Alta)} corn`]] },
  ppcB: { text: `Bora’s straight PPC: ${TR.Bora.corn} tons of corn or ${TR.Bora.steel} of steel. Its comparative advantage is steel.`, facts: () => [['1 corn costs', `${g(M.OCC.Bora)} steel`], ['1 steel costs', `${g(M.OCS.Bora)} corn`]] },
  consume: { text: 'What each country consumes. Gray: without trade, on its own PPC. Black: after specializing and trading, beyond it.', facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ['Alta', `${t.Alta[0].toFixed(0)} corn, ${t.Alta[1].toFixed(0)} steel`], ['Bora', `${t.Bora[0].toFixed(0)} corn, ${t.Bora[1].toFixed(0)} steel`]]; } },
  crates: { text: `The trade: Alta ships ${TR.sent} tons of corn; Bora ships ${M.GOT} tons of steel back.`, facts: () => [['terms', `${TR.terms} steel per corn`], ['Alta sends', `${TR.sent} corn`], ['Bora sends', `${M.GOT} steel`]] },
  terms: { text: 'Terms of trade both countries accept: between their opportunity costs of corn. The dot is the price they agree.', facts: () => [['Alta’s cost of corn', `${g(M.OCC.Alta)} steel`], ['Bora’s cost of corn', `${g(M.OCC.Bora)} steel`], ['agreed', `${TR.terms} steel`]] },
  explicit: { text: 'Explicit costs: money Sam actually pays to go.', facts: () => [['ticket', `$${G.ticket}`], ['travel', `$${G.travel}`], ['explicit total', `$${M.EXPLICIT}`]] },
  implicit: { text: 'The implicit cost: the pay from the shift Sam gives up. No money changes hands, but it is part of the opportunity cost.', facts: () => [['shift given up', `$${G.shift}`], ['economic cost', `$${M.ECON}`]] },
  benefit: { text: 'What the concert is worth to Sam: the most he would pay to go.', facts: () => [['benefit', `$${G.worth}`], ['against explicit cost', `+$${G.worth - M.EXPLICIT}`], ['against economic cost', `−$${M.ECON - G.worth}`]] },
  tb: { text: 'Total benefit of the crews to the town: it rises, ever more slowly.', facts: () => M.TB.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} thousand`]) },
  tc: { text: 'Total cost of the crews: it rises ever faster. A sunk cost lifts the whole line by the same amount.', facts: () => M.TC.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} thousand`]) },
  tc0: { text: 'Total cost before the sunk truck. Every point is lower by the same amount, so every step, every marginal cost, is the same.', facts: () => [['sunk cost', `$${M.FIXED} thousand`]] },
  nb: { text: 'Net benefit, total benefit minus total cost, at each number of crews. The tallest bar is the optimal choice.', facts: () => M.NB.map((v, i) => [`${i} crews`, `$${sg(v)} thousand`]) },
  cursor: { text: 'A number of crews, and the gap between total benefit and total cost there.', facts: s => { const q = nq(s); return [['crews', q.toFixed(1)], ['total benefit', lin(M.TB, q).toFixed(0)], ['total cost', lin(M.TC, q).toFixed(0)]]; } },
  tu: { text: 'Jo’s total utility, taco by taco: each new block is the marginal utility of that taco, stacked on all before it.', facts: s => { const k = eat(s); return [['tacos', `${k}`], ['total utility', `${M.TUX[k]}`]]; } },
  mu: { text: 'Marginal utility of each taco: falling, diminishing marginal utility. Below zero, one more taco makes Jo worse off.', facts: s => { const k = eat(s); return [['taco', `${k}`], ['marginal utility', sg(M.MUX[k - 1])]]; } },
  tacos: { text: `Tacos at $${M.PX}: marginal utility per dollar of each. Blue once bought.`, facts: () => M.MUPX.map((v, i) => [`taco ${i + 1}`, `${M.MUX[i]} ÷ ${M.PX} = ${v}`]) },
  smoothies: { text: `Smoothies at $${M.PY}: marginal utility per dollar of each. Blue once bought.`, facts: () => M.MUPY.map((v, i) => [`smoothie ${i + 1}`, `${M.MUY[i]} ÷ ${M.PY} = ${v}`]) },
  wallet: { text: `Jo’s $${M.INCOME}, filling red as it is spent.`, facts: s => { const b = bought(s); return [['spent', `$${b ? b.spent : 0}`], ['bought', b ? `${b.x} tacos, ${b.y} smoothies` : 'nothing yet']]; } },
  level: { text: 'The marginal utility per dollar of the latest purchase, drawn across both goods. At the end it meets the last taco and the last smoothie at the same height.', facts: () => [['last taco', `${M.MUPX[B.x - 1]} per $`], ['last smoothie', `${M.MUPY[B.y - 1]} per $`], ['total utility', `${M.TU(B.x, B.y)}`]] },
};
