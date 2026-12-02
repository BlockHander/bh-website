// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.35, 4, 4.77
const usd = v => `$${g(v)}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WAGE, P = M.PRICE, H = M.HIRE, E0 = M.E0, SE = M.SHIFT_END, MO = M.MONO, CO = M.COMP, B = M.BEST;
const Ls = M.TP.map((_, L) => L);
// the hiring table: every page reads it
const hireTable = tbl(['workers', 'total product', 'MP', 'total revenue', 'MRP'], Ls.map(L => [L, M.TP[L], L ? M.MP[L - 1] : '–', `$${M.TR[L]}`, L ? `$${M.MRP[L - 1]}` : '–']));
const mrTable = tbl(['workers', 'MP', 'MR on those crates', 'MRP = MP × MR', 'MP × P'], M.MP.map((m, i) => [i + 1, m, usd(M.MR[i]), `$${M.MRP_MR[i]}`, `$${M.MRP[i]}`]));
const costTable = tbl(['workers', 'MP<sub>L</sub>', 'MP<sub>L</sub>/<i>W</i>', '', 'machines', 'MP<sub>K</sub>', 'MP<sub>K</sub>/<i>r</i>'],
  M.MP.map((m, i) => [i + 1, m, g(M.perL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? M.MPK[i] : '', i < M.MPK.length ? g(M.perK[i]) : '']));
const profitTable = tbl(['workers', 'MRP<sub>L</sub>', 'MRP<sub>L</sub>/<i>W</i>', '', 'machines', 'MRP<sub>K</sub>', 'MRP<sub>K</sub>/<i>r</i>'],
  M.MP.map((m, i) => [i + 1, `$${M.MRP[i]}`, g(M.revL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? `$${M.MRPK[i]}` : '', i < M.MPK.length ? g(M.revK[i]) : '']));
const monoTable = tbl(['workers', 'wage (supply)', 'total cost', 'MRC', 'MRP'], M.MRC.map((c, i) => [i + 1, `$${M.sW(i + 1)}`, `$${M.TC[i + 1]}`, `$${c}`, `$${M.MRP[i]}`]));
const F1 = M.FLOOR_END[1], F2 = M.FLOOR_END[2];

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Factor markets', sub: 'wages and the demand for labor',
    body: `
      <p class="lede">Firms sell goods, but they also buy: workers, machines, land. Those purchases happen in <b>factor markets</b>, and their prices are wages, interest and rent.</p>
      <p>The figure is a hypothetical market for strawberry pickers and one of the ${M.FIRMS} farms that hire in it. On the left, the demand for and supply of labor set the wage, ${usd(E0.W)} a day. On the right the farm takes that wage as given: to it, labor is supplied at ${usd(E0.W)}, as many workers as it likes. It hires until the next worker would bring in less than the wage: ${H} workers. When more people want farm work, the market supply shifts right, the wage falls, and the farm hires more.</p>
      <p>That pair of graphs is the chapter. A worker is worth his <b>marginal revenue product</b>: the extra output he makes, times what it sells for. A firm hires until that equals what the worker costs, the <b>marginal resource cost</b>. In a competitive labor market that cost is the wage; when one firm is the only employer, a <b>monopsony</b>, it is more than the wage, and the firm hires fewer workers and pays them less.</p>
      <p>This is Unit 5 of AP Microeconomics, 10–13% of the multiple-choice section. It runs on the cost curves and the marginal thinking of Unit 3, with one change: the firm is now the buyer.</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -8, el: 6, dist: 42 }, lit: 'firmwage', look: {}, scene: 'side',
    fig: 'The market sets the wage; the farm takes it',
  },
  {
    kicker: '5.1', title: 'Factor markets', sub: 'derived demand, and who pays whom',
    body: `
      <p class="lede">In a factor market the roles of the product market reverse: <b>households sell</b> the factors of production and <b>firms buy</b> them.</p>
      <p>Each factor earns its own price: <b>labor</b> is paid <b>wages</b>, <b>capital</b> <b>interest</b>, and <b>land</b> <b>rent</b>. Those prices are signals. A high wage for nurses tells students to train as nurses; a high rent tells landowners to put land to that use.</p>
      <p>A firm wants a worker not for himself but for what he makes. Its demand for labor is a <b>derived demand</b>: derived from the demand for its product. Nobody wants strawberry pickers unless people want strawberries. A firm’s decision to hire depends on three things: how productive the worker is, the price of what he makes, and what he costs.</p>
      <p>As in any market, other things equal:</p>
      <ul>
        <li>the quantity of labor <b>demanded</b> falls as the wage rises: each worker must now earn the firm more to be worth hiring;</li>
        <li>the quantity of labor <b>supplied</b> rises with the wage: a higher wage draws people from other jobs and from leisure.</li>
      </ul>
      <p>The figure holds the wage off its equilibrium, ${usd(E0.W)}. Above it, more people want work than farms want to hire: a surplus of labor, which is unemployment. Below it, farms are short of workers. Either way the gap pushes the wage back.</p>`,
    cam: { target: [ST.labor + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'lgap', look: {}, scene: 'labor',
    fig: 'Labor demanded and supplied',
  },
  {
    kicker: '5.1', title: 'Total and marginal product', sub: 'what each worker adds',
    body: `
      <p class="lede">The <b>marginal product of labor</b> (MP) is the change in total product from hiring one more worker, with every other input fixed.</p>
      <p>The farm has a fixed field and fixed equipment. Its hiring table:</p>
      ${hireTable}
      <p>The first worker picks ${M.MP[0]} crates a day. The second adds ${M.MP[1]}: total product goes from ${M.TP[1]} to ${M.TP[2]}. Each worker after adds fewer, ${M.MP.join(', ')}. That is <b>diminishing marginal returns</b> (Unit 3): with the field fixed, each new picker has less room and fewer plants to work.</p>
      <p>The figure walks along total product a worker at a time. Blue: one more worker. Red: the crates that worker adds, each step shorter than the last. On the right those steps stand as bars: the marginal product falls, and its fall is what will make the demand for labor slope down.</p>
      <p>The last two columns put prices on it, the subject of the next page.</p>`,
    cam: { target: [ST.tp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'tpsteps', look: {}, scene: 'tp',
    fig: 'Each worker adds less',
  },
  {
    kicker: '5.1', title: 'Marginal revenue product', sub: 'MRP = MP × P',
    body: `
      <p class="lede">A worker’s <b>marginal revenue product</b> (MRP) is the change in total revenue from hiring him: MRP = ΔTR ÷ ΔL. It equals his marginal product times marginal revenue, MRP = MP × MR.</p>
      <p>The farm sells in a perfectly competitive market, at ${usd(P)} a crate however many it sells, so its marginal revenue is the price, and MRP = MP × P. (This is also called the <b>value of the marginal product</b>, VMP<sub>L</sub> = MP<sub>L</sub> × P.)</p>
      <p>The second worker adds ${M.MP[1]} crates: ${M.MP[1]} × ${usd(P)} = ${usd(M.MRP[1])}. From the table, total revenue rises from ${usd(M.TR[1])} to ${usd(M.TR[2])}: the same ${usd(M.MRP[1])}. Each worker’s MRP: ${M.MRP.map(v => usd(v)).join(', ')}.</p>
      <p>The figure turns the blue bars of marginal product (crates) into red bars of MRP (dollars) by multiplying by the price. Same shape, new units: MRP falls because MP does.</p>
      <p>The MRP curve is the firm’s <b>demand curve for labor</b>: it says how much each worker is worth to the firm, so how many it will hire at each wage. A higher price for strawberries, or more productive workers, raises every bar.</p>`,
    cam: { target: [ST.mrp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'mrpb', look: { mr: 0 }, scene: 'mrp',
    fig: 'MP times the price',
  },
  {
    kicker: '5.1', title: 'Marginal resource cost', sub: 'what one more worker costs',
    body: `
      <p class="lede">The <b>marginal resource cost</b> (MRC, also called marginal factor cost, MFC) is the change in total cost from hiring one more unit of a factor: MRC = ΔTC ÷ ΔL.</p>
      <p>The farm is one of ${M.FIRMS} hiring pickers. It is too small to move the wage: it can hire one worker or seven at ${usd(W)} a day. So every worker adds exactly ${usd(W)} to its costs: MRC = <i>W</i>.</p>
      <p>Compare them, a worker at a time. The figure points at each worker in turn:</p>
      <ul>
        <li>worker 1: MRP ${usd(M.MRP[0])}, MRC ${usd(W)}. He adds ${usd(M.MRP[0] - W)} to profit: hire;</li>
        <li>worker ${H}: MRP ${usd(M.MRP[H - 1])} = MRC. Hiring him changes profit by nothing; by convention the firm hires him, the last worker where MRP ≥ MRC;</li>
        <li>worker ${H + 1}: MRP ${usd(M.MRP[H])} &lt; ${usd(W)}. He would lose the farm ${usd(W - M.MRP[H])}: stop.</li>
      </ul>
      <p>Each hired bar splits in two. Blue, up to the wage: what the worker is paid. Red, above it: what he adds to profit beyond his wage, ${M.MRP.slice(0, H).map(v => usd(v - W)).join(' + ')} = ${usd(M.GAIN)} a day in all.</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -3, el: 3, dist: 29 }, lit: 'hcheck', look: { sweep: 0 }, scene: 'hire',
    fig: 'MRP against MRC, worker by worker',
  },
  {
    kicker: '5.2', title: 'Shifts in labor demand', sub: 'output prices and productivity',
    body: `
      <p class="lede">A change in the wage moves a firm <b>along</b> its demand curve for labor. A change in anything that changes MRP at every wage <b>shifts</b> it.</p>
      <p>MRP = MP × P, so demand for labor shifts when either part changes:</p>
      <ul>
        <li><b>The price of the output.</b> Demand for labor is derived from demand for the product. If strawberries sell for more, every picker’s MRP rises: demand for pickers shifts right. If they sell for less, it shifts left.</li>
        <li><b>Productivity.</b> Better tools, more capital to work with, more training: each worker makes more, so MP and MRP rise and demand shifts right.</li>
        <li><b>The prices of other inputs.</b> If a machine that replaces pickers gets cheaper, farms use more machines and fewer pickers (a substitute). If a machine that pickers work with gets cheaper, farms use more of both (a complement).</li>
        <li><b>The number of firms</b> hiring in the market.</li>
      </ul>
      <p>In the figure demand moves ${M.SH * 100} workers at every wage. Right: the wage rises to ${usd(SE.dUp.W)} and employment to ${SE.dUp.L * 100}. Left: the wage falls to ${usd(SE.dDown.W)} and employment to ${SE.dDown.L * 100}. When demand shifts, the wage and employment move the <b>same</b> way.</p>`,
    cam: { target: [ST.ld + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ld1', look: {}, scene: 'ld',
    fig: 'Demand for labor shifts',
  },
  {
    kicker: '5.2', title: 'Shifts in labor supply', sub: 'who wants this work',
    body: `
      <p class="lede">Labor supply <b>shifts</b> when the number of people willing to do a job at each wage changes. Its determinants:</p>
      <ul>
        <li><b>Immigration</b> and the size of the population of working age; its <b>age distribution</b> (a wave of retirements shifts supply left).</li>
        <li><b>Education and training</b>: more nurses trained shifts the supply of nurses right.</li>
        <li><b>Working conditions</b>: a safer or more pleasant job draws more people at the same wage.</li>
        <li><b>Alternative options</b>: if wages in other jobs workers could do rise, supply to this one shifts left.</li>
        <li><b>Preferences for leisure</b>, and <b>cultural expectations</b> about who works and at what.</li>
      </ul>
      <p>In the figure supply moves ${M.SH * 100} workers at every wage. Right, as when more people want farm work: the wage falls to ${usd(SE.sUp.W)} and employment rises to ${SE.sUp.L * 100}. Left: the wage rises to ${usd(SE.sDown.W)} and employment falls to ${SE.sDown.L * 100}. When supply shifts, the wage and employment move <b>opposite</b> ways.</p>
      <p>A change in the wage itself does neither: it is a movement along supply, a change in the quantity of labor supplied.</p>`,
    cam: { target: [ST.ls + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ls1', look: {}, scene: 'ls',
    fig: 'Supply of labor shifts',
  },
  {
    kicker: '5.3', title: 'A perfectly competitive labor market', sub: 'the market sets the wage; the firm takes it',
    body: `
      <p class="lede">In a <b>perfectly competitive labor market</b> many firms hire the same kind of worker and many workers offer it. No one firm can move the wage: each is a <b>wage taker</b>.</p>
      <p>The AP exam draws it as two graphs side by side. On the left, the market: downward demand <i>D</i><sub>L</sub>, upward supply <i>S</i><sub>L</sub>, crossing at the wage <i>W</i>* = ${usd(E0.W)} and ${E0.L * 100} workers. On the right, one firm: at that wage it can hire as many as it wants, so the supply of labor to the firm is <b>horizontal</b> at <i>W</i>*, and it is also the firm’s MRC. The label is <i>S</i> = MRC = <i>W</i>.</p>
      <p>The firm hires where its demand, MRP, meets that line: <b>MRP = MRC = <i>W</i></b>. That is ${H} workers; the ${M.FIRMS} farms together hire ${M.FIRMS * H}, the market’s quantity.</p>
      <p>In the figure the market supply shifts right: the wage falls to ${usd(SE.sUp.W)}, the farm’s red line drops with it, and the farm hires ${M.lOf(SE.sUp.W)}. Shifted left, the wage rises to ${usd(SE.sDown.W)} and it hires ${M.lOf(SE.sDown.W)}. The market changes the wage; the firm changes how many it hires.</p>
      <p>A firm can take the wage in its labor market even when it sets its price in its output market: a local monopoly can still hire cashiers at the going wage.</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -3, el: 3, dist: 42 }, lit: 'market', look: {}, scene: 'side',
    fig: 'Market and firm side by side',
  },
  {
    kicker: '5.3', title: 'How many to hire', sub: 'MRP is the firm’s demand for labor',
    body: `
      <p class="lede">A firm in a perfectly competitive labor market hires workers as long as the marginal revenue product of labor is at least the market wage, and stops where MRP = <i>W</i>.</p>
      <p>The figure varies the wage and lets the farm choose:</p>
      ${tbl(['wage', ...M.HIRE_STOPS.map(w => usd(w))], [['workers hired', ...M.HIRE_STOPS.map(w => M.hires(w))]])}
      <p>At each wage the farm hires down its MRP bars to the last one at or above the wage. So the number hired at each wage is read off the MRP curve: <b>MRP is the firm’s demand curve for labor</b>, and it slopes down because marginal product falls.</p>
      <p>Hiring one fewer worker than this gives up a worker whose MRP exceeds the wage: profit lost. Hiring one more adds a worker whose MRP is below it: profit lost again. The profit-maximizing rule in a factor market is the same marginal rule as MR = MC in a product market (Unit 3), seen from the side of the input.</p>
      <p>On an exam: find the last worker whose MRP is at least the wage. For a wage of ${usd(W)} that is worker ${H}, whose MRP is ${usd(M.MRP[H - 1])}; worker ${H + 1}’s is ${usd(M.MRP[H])}.</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -4, el: 4, dist: 29 }, lit: 'hgain', look: { sweep: 1 }, scene: 'hire',
    fig: 'The wage falls; the farm hires more',
  },
  {
    kicker: '5.3', title: 'When the firm sets its price', sub: 'MRP = MP × MR',
    body: `
      <p class="lede">If a firm must cut its price to sell more, its marginal revenue is below its price, and its MRP is MP × MR: lower, and falling faster, than MP × P.</p>
      <p>Suppose (hypothetically) the farm were the only seller of its kind of berry, and had to cut its price to sell more crates. Its workers would pick just as many, but each crate added would bring in less:</p>
      ${mrTable}
      <p>The red bars are MP × MR; the gray ghosts, MP × P from before. At the market wage of ${usd(W)} the farm now hires only ${M.HIRE_MR} workers (MRP ${usd(M.MRP_MR[M.HIRE_MR - 1])}) instead of ${H}. The price it gets on all it sells falls as it hires more, from ${usd(M.TR_MR[1] / M.TP[1])} to ${usd(M.TR_MR[M.HIRE_MR] / M.TP[M.HIRE_MR])} a crate at ${M.HIRE_MR} workers.</p>
      <p>The rule does not change: hire where MRP = MRC. Only MRP is computed with MR. This firm is still a wage taker: it is imperfectly competitive in its <b>output</b> market and perfectly competitive in its <b>labor</b> market, and the two are separate questions.</p>`,
    cam: { target: [ST.mrp + 4.2, 0.3, 0], az: -3, el: 3, dist: 29 }, lit: 'mrb', look: { mr: 1 }, scene: 'mrp',
    fig: 'MP times MR',
  },
  {
    kicker: '5.3', title: 'The least-cost combination', sub: 'MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>',
    body: `
      <p class="lede">To produce at the lowest cost, a firm uses inputs so that the last dollar spent on each brings the same marginal product: MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>.</p>
      <p>Now the farm can also rent picking machines, at <i>r</i> = ${usd(M.RENT)} a day. Each input’s marginal product, and its marginal product per dollar (as AP tables list them, each on its own):</p>
      ${costTable}
      <p>Why equal? Suppose MP<sub>L</sub>/<i>W</i> were ${g(M.perL[0])} and MP<sub>K</sub>/<i>r</i> ${g(M.perK[2])}. A dollar moved from machines to workers would gain more crates than it lost: same output, lower cost. Only when the last dollar on each buys the same output is there nothing left to gain by switching.</p>
      <p>The figure lowers a level across both inputs, and uses each down to it. At ${g(M.COST_STOPS[0])} crates a dollar: ${M.useAt(M.perL, M.COST_STOPS[0])} workers and ${M.useAt(M.perK, M.COST_STOPS[0])} machines. At ${g(M.COST_STOPS[1])}: ${M.useAt(M.perL, M.COST_STOPS[1])} and ${M.useAt(M.perK, M.COST_STOPS[1])}. At ${g(M.COST_STOPS[2])}: ${M.useAt(M.perL, M.COST_STOPS[2])} and ${M.useAt(M.perK, M.COST_STOPS[2])}. Each is the least-cost way to make its output. Which one is best depends on the price of the crates: the next page.</p>`,
    cam: { target: [ST.cost - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'costline', look: {}, scene: 'cost',
    fig: 'The last dollar on each input',
  },
  {
    kicker: '5.3', title: 'The profit-maximizing combination', sub: 'MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1',
    body: `
      <p class="lede">To maximize profit, a firm uses each input until its MRP equals its price: MRP<sub>L</sub> = <i>W</i> and MRP<sub>K</sub> = <i>r</i>. Divided through, MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1.</p>
      <p>Multiply each marginal product by the price of a crate, ${usd(P)}:</p>
      ${profitTable}
      <p>A ratio above 1 means the last dollar spent on that input brought back more than a dollar: use more. Below 1, less. The farm stops at 1 on both: <b>${B.L} workers</b> (MRP ${usd(M.MRP[B.L - 1])} = the wage) and <b>${B.K} machines</b> (MRP ${usd(M.MRPK[B.K - 1])} = the rent).</p>
      <p>Every profit-maximizing combination is least-cost: at ${B.L} workers and ${B.K} machines, MP<sub>L</sub>/<i>W</i> = ${M.MP[B.L - 1]}/${W} = ${g(M.perL[B.L - 1])} and MP<sub>K</sub>/<i>r</i> = ${M.MPK[B.K - 1]}/${M.RENT} = ${g(M.perK[B.K - 1])}. But not every least-cost combination maximizes profit. At ${M.useAt(M.perL, M.COST_STOPS[0])} workers and ${M.useAt(M.perK, M.COST_STOPS[0])} machines the ratios are equal, at ${g(M.PROFIT_STOPS[0])}: each input still returns more than it costs, so the farm should grow.</p>`,
    cam: { target: [ST.profit - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'profitline', look: {}, scene: 'profit',
    fig: 'Every input to a ratio of 1',
  },
  {
    kicker: '5.4', title: 'Monopsony', sub: 'one buyer of labor',
    body: `
      <p class="lede">A <b>monopsony</b> is a market with a single buyer: here, the one employer in a town. It faces the whole upward-sloping supply of labor, so to hire one more worker it must raise the wage, for everyone.</p>
      <p>The town’s labor supply, hypothetical: to attract <i>L</i> workers the employer must pay ${usd(M.SUP.a)} + ${usd(M.SUP.b)} × <i>L</i> a day, to all of them.</p>
      ${monoTable}
      <p>The fourth worker needs ${usd(M.sW(4))}, and the three already there must be raised from ${usd(M.sW(3))} to ${usd(M.sW(4))} too. Total cost goes from ${usd(M.TC[3])} to ${usd(M.TC[4])}: the MRC of the fourth worker is ${usd(M.MRC[3])}, his wage plus 3 × ${usd(M.SUP.b)} in raises.</p>
      <p>The figure builds each bar that way: blue, the new worker’s wage off the supply curve; red on top, the raises for everyone else. The tops trace the <b>MRC curve</b>, which lies <b>above</b> the supply curve and rises twice as fast. For a monopsony, the marginal resource cost of a worker is greater than his wage.</p>
      <p>(For the first worker they are equal: there is no one else to raise.)</p>`,
    cam: { target: [ST.mono + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'mraise', look: {}, scene: 'mono',
    fig: 'The wage, plus everyone’s raise',
  },
  {
    kicker: '5.4', title: 'Fewer workers, lower wage', sub: 'the monopsony outcome',
    body: `
      <p class="lede">A monopsonist hires where <b>MRP = MRC</b>, then pays the lowest wage that attracts that many workers, read down to the <b>supply curve</b>.</p>
      <p>From the table on the last page (MRP is the farm’s from before):</p>
      <ul>
        <li>hire while MRP ≥ MRC: worker ${MO.L} has MRP ${usd(M.MRP[MO.L - 1])} and MRC ${usd(MO.mrc)}; worker ${MO.L + 1}, MRP ${usd(M.MRP[MO.L])} but MRC ${usd(M.MRC[MO.L])}. So <i>Q</i><sub>m</sub> = ${MO.L};</li>
        <li>the wage: ${MO.L} workers come for ${usd(MO.W)}, so <i>W</i><sub>m</sub> = ${usd(MO.W)}, not ${usd(MO.mrc)}.</li>
      </ul>
      <p>A competitive labor market facing the same supply would settle where MRP meets supply: ${CO.L} workers at ${usd(CO.W)}. The monopsony hires <b>fewer workers</b> (${MO.L} against ${CO.L}) at a <b>lower wage</b> (${usd(MO.W)} against ${usd(CO.W)}). The ${MO.L}th worker brings in ${usd(M.MRP[MO.L - 1])} and is paid ${usd(MO.W)}.</p>
      <p>Drawing it: MRP slopes down; supply slopes up; MRC starts with supply and climbs above it. Mark <i>Q</i><sub>m</sub> under MRP = MRC, then drop straight down to supply for <i>W</i><sub>m</sub>. The most common mistake is to read the wage off MRC or MRP.</p>`,
    cam: { target: [ST.monoeq + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'qmono', look: {}, scene: 'monoeq',
    fig: 'MRP = MRC, wage off supply',
  },
  {
    kicker: '5.4', title: 'A minimum wage', sub: 'in a monopsony, and in a competitive market',
    body: `
      <p class="lede">A minimum wage above the monopsony wage changes the monopsonist’s MRC: up to the number willing to work at the minimum, every worker costs just the minimum. Set well, it raises both the wage <b>and</b> employment.</p>
      <p>With a minimum of ${usd(M.FLOORS[1])}, the employer can hire up to ${F1.willing} workers without raising anyone’s pay: MRC is flat at ${usd(M.FLOORS[1])} that far. It hires where MRP meets it: <b>${F1.L} workers at ${usd(F1.W)}</b>, more than the ${MO.L} at ${usd(MO.W)} without it. That is the competitive outcome.</p>
      <p>Set too high, the floor cuts jobs. At ${usd(M.FLOORS[2])}, ${F2.willing} people want to work but MRP falls below ${usd(M.FLOORS[2])} after worker ${F2.L}: ${F2.L} are hired and ${F2.willing - F2.L} are left without a job. No more are hired than with no floor at all, though they are paid more; a minimum higher still would mean fewer jobs than the monopsony gave. Employment is greatest with the minimum at the wage where MRP meets supply, ${usd(CO.W)}.</p>
      <p>In a <b>perfectly competitive</b> labor market there is no such range. A binding minimum wage, above the equilibrium (5.1), raises the quantity of labor supplied and lowers the quantity demanded: fewer jobs, and a surplus of labor, unemployment.</p>`,
    cam: { target: [ST.minw + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'ffloor', look: {}, scene: 'minw',
    fig: 'A floor under the wage',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.U(s, 'side'));
const shiftFacts = (key, isD) => s => { const sh = M.shiftAt(M.U(s, key)), a = M.SH * sh.g * sh.sgn, e = isD ? M.mkt(a, 0) : M.mkt(0, a); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ['shifted by', `${g(a * 100)} workers`]]; };
const hireW = (s, sweep) => sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : W;
const lv = (s, key, stops) => M.stepThrough(M.U(s, key), stops).x;
export const PLATES = {
  market: { text: 'The market for strawberry pickers: demand is the sum of the farms’ MRP curves; supply is the people willing to pick at each wage. Where they cross sets the wage every farm pays.', facts: s => { const e = side(s); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ['supply shifted by', `${g(e.b * 100)} workers`]]; } },
  firmwage: { text: 'The wage the farm takes: horizontal, because the farm can hire as many as it wants at the market wage. It is the supply of labor to the farm and its marginal resource cost.', facts: s => [['S = MRC = W', usd(side(s).W)]] },
  firmmrp: { text: 'The farm’s demand for labor: each worker’s marginal revenue product, MP × P. It slopes down because marginal product falls.', facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  firmhire: { text: 'The farm hires where MRP = MRC = W.', facts: s => [['wage', usd(side(s).W)], ['workers hired', g(side(s).l)]] },
  lmkt: { text: 'Demand for labor slopes down: a higher wage must be earned back by each worker’s MRP. Supply slopes up: a higher wage draws more people to the work.', facts: () => [['equilibrium wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  lgap: { text: 'At a wage held above equilibrium, more want work than are hired: a surplus of labor (unemployment). Below it, firms are short of workers. The arrow is the pressure on the wage.', facts: s => { const w = M.heldW(M.U(s, 'labor')); return [['wage', usd(w)], ['labor demanded', `${g(M.qD(w) * 100)}`], ['labor supplied', `${g(M.qS(w) * 100)}`]]; } },
  lwage: { text: 'The wage, held off equilibrium, and where it meets each curve.', facts: s => [['wage', usd(M.heldW(M.U(s, 'labor')))]] },
  tpcurve: { text: 'Total product: crates a day picked by each number of workers on a fixed field. It rises, ever more slowly.', facts: () => M.TP.map((q, L) => [`${L} workers`, `${q} crates`]) },
  tpsteps: { text: 'Between each pair of points: one more worker (blue) and the crates that worker adds (red), his marginal product. The red steps shorten: diminishing marginal returns.', facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `+${m} crates`]) },
  tpwalker: { text: 'The farm’s workforce and output, a worker at a time.', facts: s => { const x = M.tpX(M.U(s, 'tp')); return [['workers', g(x)], ['crates a day', g(M.tpOf(x))]]; } },
  mpbars: { text: 'The marginal product of each worker, in crates a day: falling.', facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mpb: { text: 'Marginal product: the crates each worker adds.', facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mrpb: { text: `Marginal revenue product: each worker’s marginal product times the price of a crate, $${P}. The change in total revenue from hiring him.`, facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × $${P} = ${usd(v)}`]) },
  mrpghost: { text: 'MP × P, as when the farm sold at a price that never falls.', facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  mrb: { text: 'MRP when the farm must cut its price to sell more: MP × MR, below MP × P.', facts: () => M.MRP_MR.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × ${usd(M.MR[i])} = ${usd(v)}`]) },
  mrwage: { text: 'The market wage: hire while MRP is at least this.', facts: () => [['wage', usd(W)], ['hired, MP × P', `${H}`], ['hired, MP × MR', `${M.HIRE_MR}`]] },
  hmrp: { text: 'The MRP curve: the most the farm would pay each worker, so its demand curve for labor.', facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hgain: { text: 'For each worker hired, the part of his MRP above the wage: what he adds to the farm’s profit.', facts: s => { const w = hireW(s, true), n = M.hires(w); return [['wage', usd(w)], ['hired', `${n}`], ['added beyond wages', usd(M.MRP.slice(0, n).reduce((a, v) => a + v - w, 0))]]; } },
  hpaid: { text: 'For each worker hired, the part of his MRP paid to him as the wage.', facts: () => [['MRC = W', 'the market wage, for every worker']] },
  hghost: { text: 'Workers not hired: their MRP is below the wage.', facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hwage: { text: 'The wage: in a competitive labor market, the marginal resource cost of every worker.', facts: () => [['MRC', '= W']] },
  hcheck: { text: 'The worker being weighed: hire him if his MRP is at least his MRC.', facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${usd(v)} ${v >= W ? '≥' : '<'} ${usd(W)}`]) },
  ld0: { text: 'Demand, supply and equilibrium before the shift.', facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ld1: { text: 'Demand for labor: shifts with the price of the output, productivity, the prices of other inputs and the number of firms.', facts: shiftFacts('ld', true) },
  ldeq: { text: 'The new equilibrium: after a demand shift, the wage and employment move the same way.', facts: shiftFacts('ld', true) },
  ls0: { text: 'Demand, supply and equilibrium before the shift.', facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ls1: { text: 'Supply of labor: shifts with immigration, education, working conditions, age distribution, other options, preferences for leisure and cultural expectations.', facts: shiftFacts('ls', false) },
  lseq: { text: 'The new equilibrium: after a supply shift, the wage and employment move opposite ways.', facts: shiftFacts('ls', false) },
  costL: { text: `Each worker’s marginal product per dollar of wage ($${W}). Red: workers used at this level.`, facts: () => M.perL.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]}/${W} = ${g(v)}`]) },
  costK: { text: `Each machine’s marginal product per dollar of rent ($${M.RENT}). Blue: machines used at this level.`, facts: () => M.perK.map((v, i) => [`machine ${i + 1}`, `${M.MPK[i]}/${M.RENT} = ${g(v)}`]) },
  costline: { text: 'The marginal product of the last dollar, the same for both inputs: the least-cost rule.', facts: s => { const l = lv(s, 'cost', M.COST_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.perL, l)}`], ['machines', `${M.useAt(M.perK, l)}`]]; } },
  profitL: { text: `Each worker’s MRP per dollar of wage ($${W}). Above 1, he earns back more than he costs.`, facts: () => M.revL.map((v, i) => [`worker ${i + 1}`, `${M.MRP[i]}/${W} = ${g(v)}`]) },
  profitK: { text: `Each machine’s MRP per dollar of rent ($${M.RENT}).`, facts: () => M.revK.map((v, i) => [`machine ${i + 1}`, `${M.MRPK[i]}/${M.RENT} = ${g(v)}`]) },
  profitline: { text: 'The revenue from the last dollar spent on each input. Profit is greatest where it is 1 for both.', facts: s => { const l = lv(s, 'profit', M.PROFIT_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.revL, l)}`], ['machines', `${M.useAt(M.revK, l)}`]]; } },
  msup: { text: `The supply of labor to the town’s one employer: to attract L workers it must pay $${M.SUP.a} + $${M.SUP.b}L a day, to all of them.`, facts: () => M.MRC.map((_, i) => [`${i + 1} workers`, usd(M.sW(i + 1))]) },
  mmrc: { text: 'Marginal resource cost: the change in the wage bill from one more worker. Above supply, because each hire raises everyone’s wage.', facts: () => M.MRC.map((c, i) => [`worker ${i + 1}`, usd(c)]) },
  mwage: { text: 'The new worker’s wage, read off the supply curve.', facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ['his wage', usd(M.sW(n))]]; } },
  mraise: { text: 'The raises paid to everyone already working when one more is hired. The wage plus these is MRC.', facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ['raises', `${n - 1} × $${M.SUP.b} = ${usd((n - 1) * M.SUP.b)}`], ['MRC', usd(M.MRC[n - 1])]]; } },
  qcurves: { text: 'The farm’s MRP (its demand for labor) and the town’s supply of labor.', facts: () => [['MRP meets supply', `${CO.L} workers, ${usd(CO.W)}`]] },
  qmrc: { text: 'MRC: above supply. The monopsonist hires where it meets MRP.', facts: () => [['MRP = MRC', `${MO.L} workers, ${usd(MO.mrc)}`]] },
  qmono: { text: 'The monopsony hires where MRP = MRC and pays the wage off supply.', facts: () => [['workers', `${MO.L}`], ['wage', usd(MO.W)], ['MRP of the last', usd(M.MRP[MO.L - 1])]] },
  qcomp: { text: 'The competitive outcome with the same supply: where MRP meets supply.', facts: () => [['workers', `${CO.L}`], ['wage', usd(CO.W)]] },
  qmove: { text: 'From the competitive outcome to the monopsony: fewer workers at a lower wage.', facts: () => [['workers', `${CO.L} → ${MO.L}`], ['wage', `${usd(CO.W)} → ${usd(MO.W)}`]] },
  fcurves: { text: 'The monopsony’s MRP, labor supply and, without a floor, MRC.', facts: () => [['no floor', `${MO.L} workers at ${usd(MO.W)}`]] },
  ffloor: { text: 'The minimum wage. Up to where it meets supply, each worker costs just the minimum: the new MRC.', facts: () => M.FLOORS.slice(1).map((w, i) => [`minimum ${usd(w)}`, `${g(M.FLOOR_END[i + 1].L)} hired`]) },
  fgap: { text: 'People willing to work at the minimum wage whom the employer will not hire: MRP is below the minimum for them.', facts: () => [[`at ${usd(M.FLOORS[2])}`, `${g(F2.willing - F2.L)} without a job`]] },
  fpt: { text: 'Employment and the wage paid, where MRP meets the new MRC.', facts: s => { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return [['hired', g(o.L)], ['wage', usd(o.W)]]; } },
};
