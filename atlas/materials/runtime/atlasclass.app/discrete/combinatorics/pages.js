// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const O = M.OUTFIT.map(([, xs]) => xs.length);

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Counting', sub: 'how many, without listing them all',
    body: `
      <p class="lede">A four-digit lock has ${M.DIGITS} choices on each of its ${M.WHEELS} wheels. How many codes are there? Not 10 + 10 + 10 + 10. Each choice multiplies the possibilities: ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} = ${n0(M.CODES)}.</p>
      <p>Counting without listing is <b>combinatorics</b>. It decides how strong a password is, how many tests a program needs, how likely a poker hand is, and how long an algorithm takes, since running time is often a count of steps.</p>
      <p>This chapter builds the toolkit: the sum and product rules (4.1), permutations (4.2) and combinations (4.3), Pascal’s triangle and the binomial theorem (4.4), the pigeonhole principle (4.5), inclusion–exclusion (4.6), and recurrence relations (4.7).</p>`,
    cam: cam('open'), lit: 'lock', look: {}, scene: 'open',
    fig: 'Ten thousand codes',
  },
  {
    kicker: '4.1', title: 'The sum and product rules', sub: 'or adds, and then multiplies',
    body: `
      <p class="lede">Two rules underlie all counting.</p>
      <p><b>Product rule.</b> If a task is a sequence of steps, with <i>m</i> ways to do the first and <i>n</i> ways to do the second (whatever the first was), there are ${t('m \\cdot n')} ways to do both.</p>
      <p>In the figure an outfit is a shirt (${O[0]} choices), then pants (${O[1]}), then shoes (${O[2]}). The <b>tree diagram</b> branches at each step, and every path from the root to a leaf is one outfit: ${O.join(' × ')} = ${M.OUTFITS}.</p>
      <p><b>Sum rule.</b> If a task can be done in one of two <i>separate</i> ways, with <i>m</i> options for the first and <i>n</i> for the second and no overlap, there are ${t('m + n')} ways. Choosing one item from ${M.SUMRULE[0]} soups <i>or</i> ${M.SUMRULE[1]} salads gives ${M.SUMRULE[0]} + ${M.SUMRULE[1]} = ${M.SUMRULE[0] + M.SUMRULE[1]} choices; a soup <i>and</i> a salad gives ${M.SUMRULE[0]} × ${M.SUMRULE[1]} = ${M.SUMRULE[0] * M.SUMRULE[1]}.</p>
      <p>Together they count things like passwords. With 26 lowercase letters and 10 digits, a 6-character password has ${t('36^6')} = ${n0(36 ** 6)} possibilities; the number with <i>at least one digit</i> is all of them minus those with none, ${t('36^6 - 26^6')} = ${n0(36 ** 6 - 26 ** 6)}. Counting the complement is often the easy way in.</p>`,
    cam: cam('tree'), lit: 'outfitTree', look: {}, scene: 'tree',
    fig: 'A tree of outfits',
  },
  {
    kicker: '4.2', title: 'Permutations', sub: 'arrangements, where order matters',
    body: `
      <p class="lede">A <b>permutation</b> is an ordered arrangement. How many ways can gold, silver and bronze go to ${M.RUNNERS} runners?</p>
      <p>By the product rule: ${M.RUNNERS} choices for gold, then ${M.RUNNERS - 1} left for silver, then ${M.RUNNERS - 2} for bronze: ${M.RUNNERS} × ${M.RUNNERS - 1} × ${M.RUNNERS - 2} = ${M.PODIUMS}.</p>
      <p>The number of ordered arrangements of <i>k</i> objects chosen from <i>n</i> is</p>
      <div class="eq">${tex('P(n, k) = n(n-1)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}')}</div>
      <p>where ${t('n! = n(n-1)\\cdots 2 \\cdot 1')} (“<i>n</i> factorial”), and 0! = 1. Arranging all <i>n</i> gives ${t('n!')}: the ${M.RUNNERS} runners can finish in ${n0(M.fact(M.RUNNERS))} orders.</p>
      <p>Factorials grow fast. A deck of 52 cards can be shuffled into ${t('52!')} ≈ ${(M.fact(52)).toExponential(1).replace('e+', ' × 10<sup>')}</sup> orders, so a well-shuffled deck is almost certainly in an order no deck has been in before.</p>
      <p><b>With repetition</b>, the count is different: a sequence of length <i>k</i> from <i>n</i> symbols, repeats allowed, has ${t('n^k')} possibilities (the lock’s ${M.DIGITS}<sup>${M.WHEELS}</sup>).</p>`,
    cam: cam('perm'), lit: 'podium', look: {}, scene: 'perm',
    fig: 'Gold, silver, bronze',
  },
  {
    kicker: '4.3', title: 'Combinations', sub: 'selections, where order does not matter',
    body: `
      <p class="lede">A <b>combination</b> is a selection without regard to order. When ${M.PEOPLE} people all shake hands, each handshake is a <i>pair</i>, and the pair {Ann, Ben} is the same as {Ben, Ann}.</p>
      <p>Count ordered pairs first: ${M.PEOPLE} × ${M.PEOPLE - 1} = ${M.P(M.PEOPLE, 2)}. Each handshake was counted twice, once in each order, so there are ${M.P(M.PEOPLE, 2)} / 2 = ${M.SHAKES}. In the figure they are the ${M.SHAKES} edges joining ${M.PEOPLE} dots.</p>
      <p>In general each set of <i>k</i> objects appears in ${t('k!')} orders, so the number of <i>k</i>-element subsets of an <i>n</i>-element set is</p>
      <div class="eq">${tex('\\binom{n}{k} = C(n, k) = \\frac{P(n,k)}{k!} = \\frac{n!}{k!\\,(n-k)!}')}</div>
      <p>read “<i>n</i> choose <i>k</i>.” A 5-card hand from a 52-card deck: ${t('\\binom{52}{5}')} = ${n0(M.C(52, 5))}. Choosing which <i>k</i> to take is the same as choosing which ${t('n - k')} to leave, so ${t('\\binom{n}{k} = \\binom{n}{n-k}')}.</p>
      ${tbl(['', 'order matters', 'order does not matter'], [['no repetition', `<i>P</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>n</i> − <i>k</i>)!`, `<i>C</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>k</i>!(<i>n</i> − <i>k</i>)!)`], ['repetition allowed', `<i>n</i><sup><i>k</i></sup>`, `<i>C</i>(<i>n</i> + <i>k</i> − 1, <i>k</i>)`]])}
      <p>The last entry, “stars and bars,” counts selections with repetition: 3 scoops from 5 flavors, repeats allowed, is ${t('\\binom{7}{3}')} = ${M.C(7, 3)}.</p>`,
    cam: cam('comb'), lit: 'shakes', look: {}, scene: 'comb',
    fig: 'Fifteen handshakes',
  },
  {
    kicker: '4.4', title: 'Pascal’s triangle and the binomial theorem', sub: 'each entry the sum of the two above it',
    body: `
      <p class="lede">Write the numbers ${t('\\binom{n}{k}')} in rows, <i>n</i> = 0, 1, 2, … Each entry is the sum of the two above it: <b>Pascal’s identity</b>,</p>
      <div class="eq">${tex('\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}.')}</div>
      <p>Why: fix one element of the <i>n</i>. A <i>k</i>-subset either contains it (choose the other ${t('k - 1')} from ${t('n - 1')}) or does not (choose all <i>k</i> from ${t('n - 1')}).</p>
      <p>The rows are the coefficients of powers of a sum. The <b>binomial theorem</b>:</p>
      <div class="eq">${tex('(x+y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^{k}')}</div>
      <p>since each term picks <i>y</i> from <i>k</i> of the <i>n</i> factors. For example ${t('(x+y)^4')} = ${M.binom(4)}.</p>
      <p>Setting <i>x</i> = <i>y</i> = 1 gives ${t('\\sum_k \\binom{n}{k} = 2^n')}: row 6 sums to ${M.rowSum(6)} = 2<sup>6</sup>, the number of subsets of a 6-element set, as in 3.1.</p>
      <p>The triangle is named for Blaise Pascal’s treatise of 1654, but it appears centuries earlier in China (Yang Hui, 1261), Persia and India.</p>`,
    cam: cam('pascal'), lit: 'triangle', look: {}, scene: 'pascal',
    fig: 'Pascal’s triangle',
  },
  {
    kicker: '4.5', title: 'The pigeonhole principle', sub: 'more pigeons than holes',
    body: `
      <p class="lede">If more than <i>k</i> objects go into <i>k</i> boxes, some box gets at least two. Obvious, and surprisingly powerful.</p>
      <p>Among any ${M.PIGEONS} people, two share a birth month: ${M.HOLES} months are the boxes, and ${M.PIGEONS} &gt; ${M.HOLES}. The figure drops them in; the ${M.PIGEONS}th has nowhere new to go. The principle does not say <i>which</i> month, only that one must repeat.</p>
      <p><b>Generalized:</b> if <i>N</i> objects go into <i>k</i> boxes, some box holds at least ${t('\\lceil N/k \\rceil')}. Among 100 people, at least ${t('\\lceil 100/12 \\rceil')} = ${M.ceilDiv(100, 12)} share a birth month.</p>
      <p>Three more:</p>
      <ul>
        <li>Pick any 6 integers from 1 to 10: two of them sum to 11. (The boxes are the 5 pairs {1, 10}, {2, 9}, {3, 8}, {4, 7}, {5, 6}.)</li>
        <li>In any group of people, two have the same number of friends in the group. (With <i>n</i> people the counts run 0 to <i>n</i> − 1, but 0 and <i>n</i> − 1 cannot both occur.)</li>
        <li>A function from a larger finite set to a smaller one cannot be one-to-one (Chapter 3).</li>
      </ul>`,
    cam: cam('pigeon'), lit: 'people13', look: {}, scene: 'pigeon',
    fig: 'Thirteen birthdays, twelve months',
  },
  {
    kicker: '4.6', title: 'Inclusion–exclusion', sub: 'add, subtract the overlaps, add back',
    body: `
      <p class="lede">How many of the numbers 1 to ${M.N100} are divisible by 2 or by 3?</p>
      <p>${M.BY2} are divisible by 2 and ${M.BY3} by 3. But ${M.BY2} + ${M.BY3} counts the multiples of 6 twice, and there are ${M.BY6} of those (${t('\\lfloor 100/6 \\rfloor')}). Subtract them once:</p>
      <div class="eq">${tex(`|A \\cup B| = |A| + |B| - |A \\cap B| = ${M.BY2} + ${M.BY3} - ${M.BY6} = ${M.BY2OR3}.`)}</div>
      <p>In the figure the blue tiles are multiples of 2, the red ones multiples of 3, and the dark ones both. ${M.N100 - M.BY2OR3} numbers are neither.</p>
      <p>With three sets, add the singles, subtract the pairs, and add back the triple, which was added three times and subtracted three times:</p>
      <div class="eq">${tex('|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|')}</div>
      <p>Divisible by 2, 3 or 5: ${M.by(2)} + ${M.by(3)} + ${M.by(5)} − ${M.by(6)} − ${M.by(10)} − ${M.by(15)} + ${M.by(30)} = ${M.BY235}. The pattern continues for any number of sets, alternating signs.</p>`,
    cam: cam('incl', { dx: 1 }), lit: 'hundred', look: {}, scene: 'incl',
    fig: 'Divisible by 2 or 3',
  },
  {
    kicker: '4.7', title: 'Recurrence relations', sub: 'counting by building on smaller cases',
    body: `
      <p class="lede">Sometimes the count for <i>n</i> is easiest to describe through the counts for smaller <i>n</i>. That description is a <b>recurrence relation</b>.</p>
      <p><b>The Tower of Hanoi.</b> Move a stack of discs from peg A to peg C, one disc at a time, never putting a larger disc on a smaller one. To move <i>n</i> discs: move the top ${t('n - 1')} to B, move the largest to C, then move the ${t('n - 1')} onto it. So the number of moves satisfies</p>
      <div class="eq">${tex('T(n) = 2\\,T(n-1) + 1, \\qquad T(1) = 1.')}</div>
      <p>That gives 1, 3, 7, 15, …, and induction (Chapter 2) proves ${t('T(n) = 2^n - 1')}. The figure solves ${M.DISCS} discs in ${M.hanoiMoves(M.DISCS)} moves. The legend’s ${M.LEGEND} discs would take ${t('2^{64} - 1')} ≈ ${M.LEGEND_MOVES.toExponential(1).replace('e+', ' × 10<sup>')}</sup> moves: at one per second, about ${Math.round(M.LEGEND_YEARS / 1e9)} billion years.</p>
      <p><b>Fibonacci numbers</b> are defined by ${t('F_n = F_{n-1} + F_{n-2}')} with ${t('F_1 = F_2 = 1')}: ${M.FIB.join(', ')}, … They count, for example, the ways to climb <i>n</i> − 1 stairs taking 1 or 2 steps at a time: the last step is a 1 or a 2, which splits the count into the two smaller cases.</p>
      <p>Recurrences describe the running time of recursive algorithms: merge sort’s ${t('T(n) = 2T(n/2) + n')} solves to about ${t('n \\log_2 n')}.</p>`,
    cam: cam('hanoi'), lit: 'discs', look: {}, scene: 'hanoi',
    fig: 'The Tower of Hanoi',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  lock: { text: `A four-wheel lock: ${M.DIGITS} choices on each wheel, chosen independently.`, facts: s => [['code', M.openAt(at(s, 'open')).code], ['codes', n0(M.CODES)]] },
  outfitTree: { text: 'The tree of choices. Each level is one step; each path from the root to a leaf is one outfit.', facts: () => [['outfits', `${O.join(' × ')} = ${M.OUTFITS}`]] },
  runners: { text: `${M.RUNNERS} runners, any of whom can win.`, facts: () => [['all finishing orders', n0(M.fact(M.RUNNERS))]] },
  podium: { text: 'Gold, silver, bronze: the order matters, and no runner takes two places.', facts: () => [['ways', `${M.RUNNERS}·${M.RUNNERS - 1}·${M.RUNNERS - 2} = ${M.PODIUMS}`]] },
  shakes: { text: 'One handshake for each pair of people. A pair has no order.', facts: s => [['drawn', M.combAt(at(s, 'comb')).k], ['total', `C(${M.PEOPLE}, 2) = ${M.SHAKES}`]] },
  people: { text: `${M.PEOPLE} people, each shaking hands with the other ${M.PEOPLE - 1}.`, facts: () => [['ordered pairs', M.P(M.PEOPLE, 2)], ['handshakes', M.SHAKES]] },
  triangle: { text: 'Pascal’s triangle: row n holds C(n, 0) … C(n, n), each the sum of the two above it.', facts: s => { const n = M.pascalAt(at(s, 'pascal')).n; return [['row', n], ['sum', `${M.rowSum(n)} = 2^${n}`]]; } },
  months: { text: 'The twelve months: the boxes.', facts: () => [['boxes', M.HOLES]] },
  people13: { text: `${M.PIGEONS} people dropped into their birth months. The ${M.PIGEONS}th must share.`, facts: s => [['placed', Math.min(M.pigeonAt(at(s, 'pigeon')).k, M.PIGEONS)]] },
  hundred: { text: 'The numbers 1 to 100 in rows of ten. Blue: divisible by 2. Red: by 3. Dark: by both, that is by 6.', facts: () => [['by 2', M.BY2], ['by 3', M.BY3], ['by 6', M.BY6], ['by 2 or 3', M.BY2OR3]] },
  pegs: { text: 'Three pegs. Only the top disc of a peg can move, and never onto a smaller one.', facts: () => [['pegs', 3]] },
  discs: { text: `${M.DISCS} discs, moved in ${M.hanoiMoves(M.DISCS)} moves: T(n) = 2T(n − 1) + 1 = 2ⁿ − 1.`, facts: s => [['move', `${M.hanoiAt(at(s, 'hanoi')).k} of ${M.MOVES.length}`]] },
};
