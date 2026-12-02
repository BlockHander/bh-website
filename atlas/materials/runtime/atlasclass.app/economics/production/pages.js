// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 61.44, 24, 0.5
const usd = v => `${v < -1e-9 ? '−' : ''}$${g(Math.abs(v))}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK, C = M.COST, K = M.CASES, [PR, BE, LO, SH] = K;
const n0 = M.MK.n0 * 1000, n1 = M.MK.n1 * 1000, farms = n => n.toLocaleString('en-US');
// the bakery's table, the farm's cost tables, and the profit table at the high price
const workTable = tbl(['workers <i>L</i>', ...W.map(r => r.L)], [['total product', ...W.map(r => r.tp)], ['marginal product', '–', ...W.slice(1).map(r => f(r.mp, 0))], ['average product', '–', ...W.slice(1).map(r => g(r.ap))]]);
const totTable = tbl(['<i>Q</i> (crates)', 'TFC', 'TVC', 'TC'], C.map(r => [r.q, r.fc, r.vc, r.tc]));
const avgTable = tbl(['<i>Q</i>', 'MC', 'AFC', 'AVC', 'ATC'], C.slice(1).map(r => [r.q, r.mc, g(r.afc), g(r.avc), g(r.atc)]));
const maxRows = C.slice(5).map(r => [r.q, M.MAXP * r.q, r.tc, M.MAXP * r.q - r.tc, M.MAXP, r.mc]);
const maxTable = tbl(['<i>Q</i>', 'TR', 'TC', 'profit', 'MR', 'MC'], maxRows);
const profTable = tbl(['price', `$${PR.P}`, `$${g(BE.P)}`, `$${LO.P}`], [['output', PR.q, BE.q, LO.q], ['total revenue', PR.tr, BE.tr, LO.tr], ['explicit costs', PR.explicit, BE.explicit, LO.explicit], ['implicit costs', M.IMP, M.IMP, M.IMP],
  ['accounting profit', f(PR.acct, 0), f(BE.acct, 0), f(LO.acct, 0)], ['economic profit', f(PR.profit, 0), f(BE.profit, 0), f(LO.profit, 0)]]);
const mcw = L => M.PF.wage / W[L].mp;                 // the bakery's marginal cost of a loaf, hiring worker L

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Production, cost, and the perfect competition model', sub: 'costs and the competitive firm',
    body: `
      <p class="lede">A firm turns inputs into output, pays for them, and chooses how much to make. In a perfectly competitive market it does not choose its price: the market sets it.</p>
      <p>The figure shows a hypothetical market for strawberries on the left and one of its ${farms(n0)} identical farms on the right. The market’s supply and demand set the price, ${usd(BE.P)} a crate; the dashed blue line carries it across to the farm, which can sell as many crates as it likes at that price and not one at a higher price. The farm makes ${BE.q} crates a day, where the price meets its marginal cost (red).</p>
      <p>Then demand rises. The price jumps to ${usd(PR.P)}, the farm makes more, and earns an economic profit (the red rectangle). The profit draws new farms in, supply shifts right, and the price falls back to ${usd(BE.P)}, the lowest point of the farm’s average total cost. When demand falls, losses push farms out until the price returns again.</p>
      <p>This chapter builds that picture from the ground up: what one more worker adds to output (3.1), what output costs in the short run (3.2) and the long run (3.3), what economists mean by profit (3.4), how a firm picks its output (3.5), when it shuts down or leaves (3.6), and why a perfectly competitive market ends up efficient (3.7). Every cost on these pages comes from one farm’s cost schedule, so the numbers agree from page to page. This is Unit 3 of AP Microeconomics, 22–25% of the multiple-choice section, the largest unit on the exam.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -4, el: 4, dist: 49 }, lit: 'frect', look: {}, scene: 'side',
    fig: 'The market sets the price; the farm takes it',
  },
  {
    kicker: '3.1', title: 'The production function', sub: 'inputs in, output out',
    body: `
      <p class="lede">A <b>production function</b> says how much output a firm gets from each combination of inputs.</p>
      <p>Economists split time by what a firm can change:</p>
      <ul>
        <li>In the <b>short run</b> at least one input is <b>fixed</b>, usually capital: the building, the machines. The firm changes output by changing its <b>variable</b> inputs, such as labor.</li>
        <li>In the <b>long run</b> every input is variable: the firm can build a bigger plant, or close one. There is no fixed input.</li>
      </ul>
      <p>The short run is not a number of months. A food truck can double its kitchen in a week; a steel mill needs years.</p>
      <p>A hypothetical bakery has one kitchen and its ovens (fixed) and hires bakers (variable). <b>Total product</b> (TP) is its output for each number of workers:</p>
      ${workTable}
      <p>The figure walks along TP, hiring one worker at a time (the red step is what that worker adds). Output rises steeply at first, then more slowly, peaks at ${M.TPMAX.tp} loaves with ${M.TPMAX.L} workers, and falls when a ${M.TPMAX.L + 1}th worker crowds the kitchen.</p>`,
    cam: { target: [ST.prod + 0.2, -0.4, 0], az: -4, el: 4, dist: 35 }, lit: 'tp', look: {}, scene: 'prod',
    fig: 'Total product as workers are hired',
  },
  {
    kicker: '3.1', title: 'Marginal and average product', sub: 'diminishing marginal returns',
    body: `
      <p class="lede"><b>Marginal product</b> (MP) is the extra output from one more unit of an input: MP = ΔTP ÷ ΔL. <b>Average product</b> (AP) is output per unit of input: AP = TP ÷ L.</p>
      <p>The bakery’s 1st worker adds ${W[1].mp} loaves, the 2nd ${W[2].mp}, the 3rd ${W[3].mp}: MP rises while workers <b>specialize</b>, one mixing, one shaping, one at the ovens. The ${M.DMR}th adds only ${W[M.DMR].mp}, then ${W[M.DMR + 1].mp}, ${W[M.DMR + 2].mp} and ${f(W[M.DMR + 3].mp, 0)}.</p>
      <p>That fall is <b>diminishing marginal returns</b>: as a firm adds more of one input while holding the others fixed, each extra unit eventually adds less output than the one before. The workers share the same kitchen and ovens. It is a short-run idea; in the long run the bakery could build a second kitchen.</p>
      <p>On the lower graph MP (red) is plotted halfway between the numbers of workers, since each worker’s MP is the change between them. Three things to read off it:</p>
      <ul>
        <li>While MP is positive, TP rises; TP is highest where MP reaches zero; a negative MP (the ${M.PF.n}th worker, ${f(W[M.PF.n].mp, 0)}) makes TP fall.</li>
        <li>When MP is above AP it pulls the average up; below, down. So <b>MP crosses AP at AP’s maximum</b>: ${g(M.APMAX.ap)} loaves a worker with ${M.APMAX.L} workers.</li>
        <li>Diminishing marginal returns begins where MP peaks, not where it turns negative.</li>
      </ul>`,
    cam: { target: [ST.prod + 0.2, -0.6, 0], az: 3, el: 3, dist: 35 }, lit: 'mp', look: {}, scene: 'prod',
    fig: 'MP rises, then diminishes, and crosses AP at its peak',
  },
  {
    kicker: '3.2', title: 'Fixed, variable and total cost', sub: 'what output costs in the short run',
    body: `
      <p class="lede">In the short run a firm’s <b>total cost</b> is its <b>fixed cost</b> plus its <b>variable cost</b>: TC = TFC + TVC.</p>
      <ul>
        <li><b>Fixed costs</b> do not change with output: rent on land, insurance, the loan on the packing shed. They are the same at every output, <i>including zero</i>: a farm that picks nothing still pays them.</li>
        <li><b>Variable costs</b> rise with output: pickers’ wages, crates, fuel. Zero output, zero variable cost.</li>
      </ul>
      <p>From here on, a hypothetical strawberry farm. Its daily costs:</p>
      ${totTable}
      <p>TFC is a flat line at ${usd(M.C.fc)}. TVC starts at zero and rises, slowly at first, then faster. TC is TVC lifted by ${usd(M.C.fc)}: the two curves have the same shape and the same slope at every output, and the gap between them is always TFC. The bar in the figure stacks the two parts at the output the farm is making.</p>
      <p>In the long run there are no fixed costs: every cost is variable (3.3).</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: -4, el: 4, dist: 49 }, lit: 'totals', look: {}, scene: 'costs',
    fig: 'TC is TVC lifted by TFC',
  },
  {
    kicker: '3.2', title: 'Average and marginal cost', sub: 'MC crosses AVC and ATC at their lowest points',
    body: `
      <p class="lede"><b>Marginal cost</b> is the extra cost of one more unit: MC = ΔTC ÷ ΔQ. The <b>average costs</b> are costs per unit: AFC = TFC ÷ Q, AVC = TVC ÷ Q, ATC = TC ÷ Q = AFC + AVC.</p>
      ${avgTable}
      <p>Since TFC never changes, MC is also ΔTVC ÷ ΔQ: going from ${C[7].q} to ${C[8].q} crates, TC rises ${C[7].tc} → ${C[8].tc} and TVC ${C[7].vc} → ${C[8].vc}, both by ${C[8].mc}.</p>
      <ul>
        <li><b>AFC</b> falls at every output: the same ${usd(M.C.fc)} spread over more crates.</li>
        <li><b>MC</b> falls, then rises: its lowest point is at ${M.MCMIN.q} crates (${usd(M.MCMIN.c)} on the curve). The red dots are the table’s MC, plotted halfway between the outputs.</li>
        <li><b>AVC</b> and <b>ATC</b> are U-shaped. The gap between them is AFC, so it narrows as output grows.</li>
      </ul>
      <p>The marginal pulls the average. While MC is below an average, it drags the average down; once MC is above it, it pulls it up. So <b>MC crosses AVC and ATC at their minimums</b>: AVC’s at ${M.SHUT.q} crates, ${usd(M.SHUT.c)}; ATC’s at ${M.BE.q} crates, ${usd(M.BE.c)}. Draw it that way on the exam: MC rising through the bottom of each U, AVC’s bottom to the left of and below ATC’s.</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: 3, el: 3, dist: 49 }, lit: 'mc', look: {}, scene: 'costs',
    fig: 'MC through the bottoms of AVC and ATC',
  },
  {
    kicker: '3.2', title: 'Why marginal cost rises', sub: 'and what shifts the cost curves',
    body: `
      <p class="lede">Marginal cost is the mirror image of marginal product. Diminishing marginal returns make the MC curve slope upward.</p>
      <p>Back at the bakery, each worker costs ${usd(M.PF.wage)} a day. The extra cost of a loaf is the wage divided by the loaves that worker adds, MC = <i>w</i> ÷ MP:</p>
      <ul>
        <li>hiring the 3rd worker (MP ${W[3].mp}): ${M.PF.wage} ÷ ${W[3].mp} = ${usd(mcw(3))} a loaf;</li>
        <li>the 5th (MP ${W[5].mp}): ${M.PF.wage} ÷ ${W[5].mp} = ${usd(mcw(5))};</li>
        <li>the 6th (MP ${W[6].mp}): ${M.PF.wage} ÷ ${W[6].mp} = ${usd(mcw(6))}.</li>
      </ul>
      <p>When MP rises, MC falls: that is the falling part of MC, from <b>specialization and the division of labor</b>, workers each doing one task well. When MP diminishes, MC rises.</p>
      <p>Cost curves shift when the cost of an input or its productivity changes. The figure runs three cases against the farm’s curves (gray):</p>
      <ul>
        <li><b>A variable input costs more</b> (wages up ${f(100 * (M.SHIFTS.cases[0].k - 1), 0)}%): MC, AVC and ATC shift up. AFC does not move.</li>
        <li><b>A fixed cost rises</b> (rent up ${usd(M.SHIFTS.cases[1].df)} a day): only AFC and ATC shift up. MC and AVC do not move, since they count only variable cost.</li>
        <li><b>Productivity rises</b> (better technology, more skilled workers): each crate takes less input, so MC, AVC and ATC shift down.</li>
      </ul>
      <p>The second case is an AP favorite: a lump-sum tax or a license fee is a fixed cost, so it leaves MC, and so the profit-maximizing output (3.5), unchanged.</p>`,
    cam: { target: [ST.shift + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'shifted', look: {}, scene: 'shift',
    fig: 'Wages, rent, technology',
  },
  {
    kicker: '3.3', title: 'Long-run costs', sub: 'economies of scale and minimum efficient scale',
    body: `
      <p class="lede">In the long run a firm can change every input, so all costs are variable. It chooses the size of its plant.</p>
      <p>Each plant size has its own short-run ATC curve (gray). The <b>long-run average total cost</b> curve (LRATC, red) is the lowest cost per unit at each output when the firm can pick any size: it runs along under all of them, touching each.</p>
      <p>Its shape comes from <b>returns to scale</b>, what happens to output when every input grows in the same proportion:</p>
      <ul>
        <li><b>Increasing returns to scale</b>: double every input, output more than doubles. Cost per unit falls: <b>economies of scale</b>. Larger firms can specialize workers and managers, use bigger, more efficient machines, and buy inputs in bulk.</li>
        <li><b>Constant returns to scale</b>: output doubles; LRATC is flat.</li>
        <li><b>Decreasing returns to scale</b>: output less than doubles. Cost per unit rises: <b>diseconomies of scale</b>. A very large firm is hard to coordinate; managers lose track of what is happening below them.</li>
      </ul>
      <p>The smallest output at which LRATC reaches its lowest point is the <b>minimum efficient scale</b> (MES): here ${M.LR.mes} crates a day, at ${usd(M.LR.min)} a crate. The farm’s own plant (blue, from its cost schedule) touches LRATC right there.</p>
      <p>MES helps set how many firms a market holds. Buyers want ${M.E0.Q.toFixed(0)} thousand crates a day at ${usd(M.LR.min)}, enough for ${farms(n0)} farms at minimum efficient scale: many small firms, as perfect competition needs. Where MES is large compared with the whole market’s demand, as in making aircraft, only a few firms can produce at low cost, and the market is concentrated (Chapter 4).</p>`,
    cam: { target: [ST.long + 0.2, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'lratc', look: {}, scene: 'long',
    fig: 'LRATC under every plant size',
  },
  {
    kicker: '3.4', title: 'Types of profit', sub: 'accounting, economic and normal',
    body: `
      <p class="lede">Profit is revenue minus cost, but which costs? Accountants subtract <b>explicit costs</b>, the money paid out. Economists also subtract <b>implicit costs</b>: the opportunity cost of resources the owner already has.</p>
      <ul>
        <li><b>Accounting profit</b> = total revenue − explicit costs.</li>
        <li><b>Economic profit</b> = total revenue − explicit costs − implicit costs = accounting profit − implicit costs.</li>
      </ul>
      <p>The farm’s owner works the farm herself, giving up a ${usd(M.IMPLICIT.wage)} a day job elsewhere, and keeps savings in it that would earn ${usd(M.IMPLICIT.interest)} a day in interest. Her implicit costs, ${usd(M.IMP)} a day, are part of the farm’s fixed cost. At three prices:</p>
      ${profTable}
      <p>At ${usd(BE.P)} the farm’s accounting profit, ${usd(BE.acct)}, exactly pays its implicit costs: economic profit is zero. That is <b>normal profit</b>, the return that just keeps the owner in this business rather than her next best one. A firm earning zero economic profit is doing as well as it could anywhere else.</p>
      <p>Firms respond to <b>economic</b> profit, not accounting profit. At ${usd(LO.P)} the farm shows an accounting loss of ${usd(-LO.acct)}, but its economic loss, ${usd(-LO.profit)}, is what tells the owner she would do better elsewhere. A business can show an accounting profit and still lose money in the economic sense; its owners will leave it in the long run (3.6).</p>`,
    cam: { target: [ST.profit, 0.5, 0], az: -3, el: 3, dist: 27 }, lit: 'econ', look: {}, scene: 'profit',
    fig: 'Revenue, costs and two kinds of profit',
  },
  {
    kicker: '3.5', title: 'Profit maximization', sub: 'produce where MR = MC',
    body: `
      <p class="lede">A firm makes the most profit at the output where <b>marginal revenue equals marginal cost</b>: MR = MC.</p>
      <p><b>Marginal revenue</b> is the extra revenue from one more unit, ΔTR ÷ ΔQ. A farm in a competitive market sells every crate at the market price, so its MR is the price, here ${usd(M.MAXP)}.</p>
      <p>Think one crate at a time. If the next crate adds more to revenue than to cost (MR &gt; MC), making it raises profit: produce it. If it adds more to cost (MR &lt; MC), it lowers profit: don’t. So expand until MR = MC.</p>
      ${maxTable}
      <p>The ${C[9].q}th crate costs ${usd(C[9].mc)} and brings ${usd(M.MAXP)}: make it. The ${C[10].q}th costs ${usd(C[10].mc)}: profit falls from ${usd(maxRows[4][3])} to ${usd(maxRows[5][3])}. With a table, produce the last unit for which MR ≥ MC.</p>
      <p>The left graph shows the same answer in totals: profit is the gap between TR and TC (red), largest at ${PR.q} crates, where the two curves are parallel: the slope of TR is MR, the slope of TC is MC.</p>
      <p>MR = MC finds the <i>best</i> output; it does not promise a profit. The best can be a loss, if the price is low (3.6). And MR = MC holds where MC is rising: where MC is falling through MR, one more unit still adds profit.</p>`,
    cam: { target: [ST.max + 0.5, 0, 0], az: -3, el: 3, dist: 48 }, lit: 'mprobe', look: {}, scene: 'max',
    fig: 'The widest gap is where MR = MC',
  },
  {
    kicker: '3.6', title: 'Produce or shut down', sub: 'the short-run decision',
    body: `
      <p class="lede">In the short run a firm keeps producing as long as the price covers its average variable cost. If the price falls below minimum AVC, it shuts down.</p>
      <p>A firm that <b>shuts down</b> produces nothing but still pays its fixed costs: its loss is TFC. So the question is whether producing loses less than that. It does whenever revenue covers variable cost (TR ≥ TVC, or P ≥ AVC): every dollar above AVC goes toward the fixed cost.</p>
      <ul>
        <li><b>P &gt; ATC</b> (${usd(PR.P)}): economic profit. Produce ${PR.q} crates.</li>
        <li><b>P = min ATC</b> (${usd(BE.P)}): the <b>break-even point</b>, ${BE.q} crates. Normal profit, zero economic profit.</li>
        <li><b>min AVC ≤ P &lt; ATC</b> (${usd(LO.P)}): a loss, but keep producing. At ${LO.q} crates revenue is ${usd(LO.tr)} against variable cost ${usd(C[LO.q].vc)}, leaving ${usd(LO.tr - C[LO.q].vc)} toward the ${usd(M.C.fc)} fixed cost. The loss, ${usd(-LO.profit)}, beats shutting down’s ${usd(M.C.fc)}.</li>
        <li><b>P &lt; min AVC</b> (${usd(SH.P)}): <b>shut down</b>. No output covers variable cost; every crate deepens the loss. Lose the ${usd(M.C.fc)} and no more.</li>
      </ul>
      <p>The <b>shutdown point</b> is the minimum of AVC, (${M.SHUT.q} crates, ${usd(M.SHUT.c)}). So the firm’s <b>short-run supply curve</b> is its MC curve above minimum AVC: at each price it supplies where P = MC, and nothing below ${usd(M.SHUT.c)}. Adding up every farm’s MC gives the market’s supply curve.</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'kpoints', look: {}, scene: 'firm',
    fig: 'Profit, break-even, loss, shutdown',
  },
  {
    kicker: '3.6', title: 'Enter or exit', sub: 'the long-run decision',
    body: `
      <p class="lede">In the long run, with no barriers to entry or exit, firms enter a market where there is economic profit and leave one where they expect economic losses.</p>
      <p>Watch the figure’s loop, with every farm the same as ours:</p>
      <ol>
        <li>The market starts in long-run equilibrium: ${farms(n0)} farms, price ${usd(M.E0.P)}, ${M.E0.Q.toFixed(0)} thousand crates a day. Each farm breaks even.</li>
        <li>Demand rises by ${M.MK.s} thousand crates at every price. In the short run the number of farms is fixed, so the price rises to ${usd(M.ESR.P)} and each farm makes ${PR.q} crates for an economic profit of ${usd(PR.profit)} a day.</li>
        <li>That profit is a signal: resources earn more here than elsewhere. New farms <b>enter</b>, market supply shifts right, and the price falls, until it is back at ${usd(M.ELR.P)}, the minimum of ATC, and the profit is gone. Now ${farms(n1)} farms make ${M.ELR.Q.toFixed(0)} thousand crates.</li>
        <li>Demand falls back. With the larger industry, the price drops to ${usd(M.ELO.P)}: each farm loses ${usd(-LO.profit)} a day, but covers AVC, so it keeps producing for now.</li>
        <li>In the long run, losses push farms to <b>exit</b>. Supply shifts left until the price is ${usd(M.E0.P)} again.</li>
      </ol>
      <p>Entry and exit move the <b>market supply curve</b>; each firm just slides along its own MC. They stop only when economic profit is zero, so a competitive firm earns only normal profit in the long run.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: 3, el: 5, dist: 49 }, lit: 'msup', look: {}, scene: 'side',
    fig: 'Profit draws entry; losses drive exit',
  },
  {
    kicker: '3.7', title: 'Perfect competition', sub: 'price takers: P = MR = AR = D',
    body: `
      <p class="lede">A <b>perfectly competitive</b> market has many small firms selling an identical product, with no barriers to entry or exit. No single firm has any market power.</p>
      <ul>
        <li><b>Many sellers</b>, each too small to change the market price; and many buyers.</li>
        <li>An <b>identical (standardized) product</b>: one farm’s strawberries are as good as another’s.</li>
        <li><b>Free entry and exit</b>, and buyers and sellers who know the price.</li>
      </ul>
      <p>So each firm is a <b>price taker</b>. It can sell all it wants at the market price, and nothing above it: buyers would go to the farm next door. Its demand curve is <b>perfectly elastic</b>, a horizontal line at the market price.</p>
      <p>Every crate sells for the same price, so each one adds that price to revenue (MR = P) and revenue per crate is that price too (AR = TR ÷ Q = P). For a competitive firm, <b>P = MR = AR = D</b>: one line.</p>
      <p>The AP exam asks for this as <b>side-by-side graphs</b>, as in the figure. The market (left) has a downward demand and an upward supply; their crossing sets the price. Carry that price across to the firm (right) as the horizontal MR = D line, then mark the output where it meets MC. Label the market’s quantity <i>Q</i><sub>M</sub> and the firm’s <i>Q</i><sub>F</sub>: the farm’s ${BE.q} crates are a tiny share of the market’s ${M.E0.Q.toFixed(0)} thousand.</p>
      <p>Prices pass information: the market price tells each farm what buyers value one more crate at, and the farm produces until its marginal cost reaches it. No farm needs to know anything else.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -2, el: 3, dist: 49 }, lit: 'fprice', look: {}, scene: 'side',
    fig: 'Side-by-side: market and firm',
  },
  {
    kicker: '3.7', title: 'Profit and loss on the graph', sub: 'a rectangle: (P − ATC) × Q',
    body: `
      <p class="lede">On the firm graph, economic profit or loss is a rectangle: its height is the gap between price and ATC at the chosen output, its width the output.</p>
      <p>Profit = TR − TC = (P × Q) − (ATC × Q) = <b>(P − ATC) × Q</b>. To shade it: find Q where MR = MC; go up to ATC at that Q; the rectangle runs between the price line and that ATC, from zero to Q.</p>
      <ul>
        <li>At ${usd(PR.P)}: ${PR.q} crates, ATC ${usd(PR.atc)}. Profit (${usd(PR.P)} − ${usd(PR.atc)}) × ${PR.q} = ${usd(PR.profit)}, the same as TR − TC = ${PR.tr} − ${PR.tc}. The rectangle lies above ATC, below the price.</li>
        <li>At ${usd(BE.P)}: ${BE.q} crates, ATC ${usd(BE.atc)}. No rectangle: zero economic profit.</li>
        <li>At ${usd(LO.P)}: ${LO.q} crates, ATC ${usd(LO.atc)}. Loss (${usd(LO.atc)} − ${usd(LO.P)}) × ${LO.q} = ${usd(-LO.profit)}. The rectangle lies below ATC, above the price.</li>
      </ul>
      <p>The common slips: using the output where P = ATC or where ATC is lowest (the firm produces where MR = MC); measuring the height to AVC instead of ATC; or reading ATC at the wrong output.</p>
      <p>With a loss, the farm still produces when P ≥ AVC. At ${usd(LO.P)}, AVC at ${LO.q} crates is ${usd(LO.avc)}, below the price, so producing loses ${usd(-LO.profit)} where shutting down would lose ${usd(M.C.fc)}.</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: 3, el: 3, dist: 28 }, lit: 'krect', look: {}, scene: 'firm',
    fig: 'The profit or loss rectangle',
  },
  {
    kicker: '3.7', title: 'Long-run equilibrium and efficiency', sub: 'P = MC = min ATC',
    body: `
      <p class="lede">In long-run equilibrium, a perfectly competitive market is both <b>allocatively</b> and <b>productively efficient</b>, and every firm earns zero economic profit.</p>
      <ul>
        <li><b>Allocative efficiency</b>: the market makes the quantity society values most, where the marginal benefit of the last unit equals its marginal cost. Demand measures buyers’ marginal benefit; supply, firms’ marginal cost. At equilibrium the price equals both: <b>P = MB = MC</b>, here ${usd(M.E0.P)} at ${M.E0.Q.toFixed(0)} thousand crates. Away from it, the red bar is the gap: past equilibrium a crate costs more than it is worth to buyers; short of it, a crate worth more than its cost goes unmade.</li>
        <li><b>Productive efficiency</b>: goods made at the lowest possible cost, at the minimum of ATC. In the long run entry and exit force the price to minimum ATC, and each firm produces there: <b>P = min ATC</b>, ${BE.q} crates at ${usd(BE.atc)}. At any other output (the red bar on the farm) each crate would cost more.</li>
        <li><b>Zero economic profit</b>: P = ATC. Normal profit only.</li>
      </ul>
      <p>All three hold together at one point: <b>P = MR = MC = min ATC</b>. Allocative efficiency holds in short-run equilibrium too, since every firm already produces where P = MC; productive efficiency waits for the long run, when entry and exit bring the price to minimum ATC.</p>`,
    cam: { target: [ST.eff + 0.6, 0.2, 0], az: -3, el: 3, dist: 49 }, lit: 'elost', look: {}, scene: 'eff',
    fig: 'P = MB = MC = min ATC',
  },
  {
    kicker: '3.7', title: 'Constant, increasing and decreasing cost', sub: 'the long-run supply curve',
    body: `
      <p class="lede">Where the price settles after entry depends on whether the industry’s growth changes its firms’ costs. The <b>long-run supply curve</b> (LRS) joins the long-run equilibria.</p>
      <p>In the figure demand rises from D<sub>0</sub> to D<sub>1</sub>. The price first jumps along short-run supply to ${usd(M.ESR.P)}; then firms enter. Where it ends depends on the industry:</p>
      <ul>
        <li><b>Constant-cost industry</b>: entry does not change input prices, so each firm’s ATC stays put and the price returns to ${usd(M.LRS.P[0])}. LRS is <b>horizontal</b>; output rises to ${M.LRS_Q[0].toFixed(0)} thousand crates.</li>
        <li><b>Increasing-cost industry</b>: new firms bid up scarce inputs (farmland, pickers), shifting every firm’s cost curves up. The new long-run price is higher, ${usd(M.LRS.P[1])}. LRS <b>slopes up</b>; output ${M.LRS_Q[1].toFixed(0)} thousand.</li>
        <li><b>Decreasing-cost industry</b>: a bigger industry lowers its firms’ costs, for example as suppliers of specialized inputs grow and get cheaper. The new price is lower, ${usd(M.LRS.P[2])}. LRS <b>slopes down</b>; output ${M.LRS_Q[2].toFixed(0)} thousand.</li>
      </ul>
      <p>In each case the firms end at the minimum of their (new) ATC with zero economic profit: the long-run price is set by where on its long-run costs the industry operates. Most of this chapter assumed constant cost; many industries that use a scarce input are increasing-cost.</p>`,
    cam: { target: [ST.lrs + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'lrs', look: {}, scene: 'lrs',
    fig: 'Horizontal, rising, falling',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.clk(s, 'side'));
const firmP = s => M.firmP(M.clk(s, 'firm'));
const out = (P) => { const q = M.qStar(P); return [['price', usd(P)], ['output', `${f(q, 1)} crates`], ['profit', usd(M.profitAt(P, q))]]; };
const firmPlates = (K, P) => ({
  [`${K}cost`]: { text: `The farm’s cost curves, from its cost schedule. MC (red) crosses AVC at its minimum (${M.SHUT.q} crates, ${usd(M.SHUT.c)}) and ATC at its minimum (${M.BE.q} crates, ${usd(M.BE.c)}).`, facts: () => [['min AVC', usd(M.SHUT.c)], ['min ATC', usd(M.BE.c)], ['fixed cost', usd(M.C.fc)]] },
  [`${K}price`]: { text: 'The price the farm takes from the market: its demand, marginal revenue and average revenue, one horizontal line. It produces where the line meets MC.', facts: s => out(P(s)) },
  [`${K}rect`]: { text: 'Economic profit or loss: (P − ATC) × Q at the output where P = MC. Above ATC it is a profit; below, a loss.', facts: s => { const p = P(s), q = M.qStar(p); return [['P − ATC', q ? usd(p - M.atc(q)) : '–'], ['× Q', f(q, 1)], ['= profit', usd(M.profitAt(p, q))]]; } },
});
export const PLATES = {
  ...firmPlates('f', s => side(s).P), ...firmPlates('k', firmP), ...firmPlates('g', () => M.BE.c),
  mdem: { text: `Market demand for strawberries: Qd = ${M.MK.A} − P, in thousand crates a day, shifted when tastes, incomes or other determinants change.`, facts: s => [['shifted by', `${f(side(s).s, 0)} thousand crates`]] },
  msup: { text: 'Short-run market supply: each farm’s MC above minimum AVC, times the number of farms. Entry shifts it right; exit, left.', facts: s => { const a = side(s); return [['farms', farms(Math.round(a.n * 1000))], ['each makes', `${f(a.q, 1)} crates`]]; } },
  meq: { text: 'The market equilibrium: the price every farm takes.', facts: s => { const a = side(s); return [['price', usd(a.P)], ['quantity', `${f(a.Q, 0)} thousand crates`], ['now', a.phase]]; } },
  edem: { text: 'Market demand: what buyers will pay for one more crate, their marginal benefit.', facts: () => [['at equilibrium', usd(M.E0.P)]] },
  esup: { text: `Market supply: the ${farms(n0)} farms’ marginal costs added up.`, facts: () => [['at equilibrium', usd(M.E0.P)]] },
  eeq: { text: 'Long-run equilibrium: P = MB = MC, the allocatively efficient quantity.', facts: () => [['price', usd(M.E0.P)], ['quantity', `${M.E0.Q.toFixed(0)} thousand crates`]] },
  elost: { text: 'A probe away from equilibrium. In the market, the gap between marginal benefit and marginal cost; at the farm, how far ATC is above its minimum.', facts: s => { const u = M.effU(M.clk(s, 'eff')), Q = M.E0.Q + M.EFF.dQ * u, q = M.BE.q + M.EFF.dq * u; return [['market Q', f(Q, 0)], ['MB − MC', usd((M.MK.A - Q) - M.pS(Q, M.MK.n0))], ['farm Q', f(q, 1)], ['ATC', usd(M.atc(q))]]; } },
  tp: { text: 'Total product: the bakery’s output for each number of workers, with its kitchen fixed.', facts: () => W.slice(1).map(r => [`${r.L} worker${r.L > 1 ? 's' : ''}`, `${r.tp} loaves`]) },
  mp: { text: 'Marginal product: the extra loaves from one more worker. It rises, then diminishes, and goes negative.', facts: () => W.slice(1).map(r => [`worker ${r.L}`, f(r.mp, 0)]) },
  ap: { text: 'Average product: loaves per worker. MP crosses it at its peak.', facts: () => [['highest AP', `${g(M.APMAX.ap)} at ${M.APMAX.L} workers`]] },
  workers: { text: 'The variable input: bakers, hired one at a time into a kitchen of fixed size.', facts: s => [['workers', f(M.prodL(M.clk(s, 'prod')), 1)], ['wage', `${usd(M.PF.wage)} a day`]] },
  totals: { text: `Total fixed, variable and total cost. TC and TVC are the same shape, ${usd(M.C.fc)} apart.`, facts: () => [['TFC', usd(M.C.fc)], ['TVC at 8', usd(C[8].vc)], ['TC at 8', usd(C[8].tc)]] },
  stack: { text: 'Total cost at the current output: variable cost (blue) under fixed cost (gray).', facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['TVC', usd(M.vc(q))], ['TFC', usd(M.C.fc)], ['TC', usd(M.tc(q))]]; } },
  mc: { text: 'Marginal cost: the slope of TC (and of TVC). Red dots: the table’s MC, halfway between outputs.', facts: () => [['lowest MC', `${usd(M.MCMIN.c)} at ${M.MCMIN.q} crates`], ['crosses AVC', `${M.SHUT.q} crates`], ['crosses ATC', `${M.BE.q} crates`]] },
  avgs: { text: 'ATC (ink), AVC (blue) and AFC (gray). The gap between ATC and AVC is AFC.', facts: s => { const q = Math.max(M.costQ(M.clk(s, 'costs')), 1); return [['Q', f(q, 1)], ['ATC', usd(M.atc(q))], ['AVC', usd(M.avc(q))], ['AFC', usd(M.afc(q))]]; } },
  mins: { text: 'MC crosses AVC and ATC at their lowest points.', facts: () => [['min AVC', `${usd(M.SHUT.c)} at ${M.SHUT.q}`], ['min ATC', `${usd(M.BE.c)} at ${M.BE.q}`]] },
  probe: { text: 'Every per-unit cost at the output now.', facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['MC', usd(M.mc(q))]]; } },
  ghost: { text: 'The farm’s cost curves before any change.', facts: () => [['min AVC', usd(M.SHUT.c)], ['min ATC', usd(M.BE.c)]] },
  shifted: { text: 'The cost curves after the change. A variable input’s price moves MC, AVC and ATC; a fixed cost moves only AFC and ATC.', facts: s => { const a = M.shiftAt(M.clk(s, 'shift')); return [['now', M.SHIFTS.cases[a.i].name], ['MC at 8 crates', usd(M.mc(8, a.k))], ['ATC at 8 crates', usd(M.atc(8, a.k, a.df))]]; } },
  lratc: { text: 'Long-run average total cost: the lowest cost per crate at each output when every input can change.', facts: () => [['lowest', usd(M.LR.min)], ['from', `${M.LR.mes} crates (MES)`], ['to', `${M.LR.flat} crates`]] },
  plants: { text: 'The short-run ATC curves of other plant sizes. LRATC touches each from below.', facts: () => [['plants drawn', M.LR.plants.join(', ')]] },
  farmplant: { text: 'This farm’s short-run ATC, from its cost schedule: its bottom touches LRATC at the minimum efficient scale.', facts: () => [['min ATC', `${usd(M.BE.c)} at ${M.BE.q} crates`]] },
  mes: { text: 'Minimum efficient scale: the smallest output with the lowest long-run average cost.', facts: () => [['MES', `${M.LR.mes} crates a day`], ['cost', usd(M.LR.min)]] },
  lrwalk: { text: 'A firm size moving along LRATC: economies of scale, then constant returns, then diseconomies.', facts: s => { const q = M.lrQ(M.clk(s, 'long')); return [['output', f(q, 1)], ['LRATC', usd(M.lratc(q))], ['', M.scaleOf(q)]]; } },
  revenue: { text: 'Total revenue: price × quantity.', facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.tr)]) },
  costbars: { text: 'Economic costs: explicit costs paid out, plus implicit costs (the owner’s forgone wage and interest).', facts: () => [['implicit', usd(M.IMP)], ['explicit at $87', usd(PR.explicit)]] },
  acct: { text: 'Accounting profit: revenue minus explicit costs only.', facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.acct)]) },
  econ: { text: 'Economic profit: revenue minus explicit and implicit costs. Zero is normal profit.', facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.profit)]) },
  trtc: { text: `Total revenue (a straight line, slope ${usd(M.MAXP)}) and total cost.`, facts: () => [['TR at 9', usd(PR.tr)], ['TC at 9', usd(PR.tc)]] },
  gap: { text: 'Profit: the vertical gap between TR and TC, widest where their slopes, MR and MC, are equal.', facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['profit', usd(M.profitAt(M.MAXP, q))]]; } },
  mrmc: { text: 'Marginal revenue (the price) and marginal cost. Produce where they meet, on rising MC.', facts: () => [['MR', usd(M.MAXP)], ['MC = MR at', `${PR.q} crates`]] },
  mprobe: { text: 'One more crate: worth making while MR ≥ MC.', facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['MR', usd(M.MAXP)], ['MC', usd(M.mc(q))]]; } },
  kpoints: { text: 'The break-even point (min ATC) and the shutdown point (min AVC).', facts: () => [['break-even', `${usd(M.BE.c)}, ${M.BE.q} crates`], ['shutdown', `${usd(M.SHUT.c)}, ${M.SHUT.q} crates`]] },
  ldem: { text: 'Market demand before and after it rises.', facts: () => [['shift', `${M.MK.s} thousand crates`]] },
  lsup: { text: 'Short-run supply with the original farms. Demand rising along it takes the price up first.', facts: () => [['short-run price', usd(M.ESR.P)]] },
  lrs: { text: 'Long-run supply: through the long-run equilibria before and after entry.', facts: s => { const a = M.lrsAt(M.clk(s, 'lrs')); return [['now', M.LRS.name[a.i]], ['long-run price', usd(M.LRS.P[a.i])], ['output', `${M.LRS_Q[a.i]} thousand`]]; } },
};
