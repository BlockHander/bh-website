// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const n0 = x => x.toLocaleString('en-US');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const H = M.HALF, P = M.PERM, S = M.STARS;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Sample spaces and counting', sub: 'probability as counting',
    body: `
      <p class="lede">How many people must be in a room before it is more likely than not that two of them share a birthday? With 365 days to go round, the answer is only ${H}.</p>
      <p>The curve in the figure is that probability, worked out exactly for every room size from 1 to ${M.BDAY.max}. It passes 1/2 at <i>n</i> = ${H} (${f(M.pMatch(H), 4)}) and 0.99 at <i>n</i> = ${M.N99}. The ring is one year, and the balls are a room of ${H} people on their birthdays.</p>
      <p>Intuition fails because the question is not about any one person. ${H} people make ${M.PAIRS(H)} pairs, and each pair is a chance for a match.</p>
      <p>This chapter builds probability from the ground up. It starts with the <b>sample space</b> and three axioms. When outcomes are equally likely, probability becomes counting, so the rest of the chapter is about counting well: the multiplication rule, permutations and combinations, inclusion–exclusion, and stars and bars.</p>
      <p>This subject is the core of a first university course in probability, the kind taken after a year of calculus by students of mathematics, statistics, engineering, computer science and economics.</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: -6, el: 5, dist: 46 }, lit: 'room', look: {}, scene: 'birthday',
    fig: 'Two people, one birthday',
  },
  {
    kicker: '1.1', title: 'Sample spaces and the axioms', sub: 'what probability is, in three rules',
    body: `
      <p class="lede">An experiment’s <b>sample space</b> S is the set of all its possible outcomes. An <b>event</b> is a subset of S. A probability function P assigns each event a number.</p>
      <p>Toss a coin three times. S has 2 × 2 × 2 = 8 outcomes, from HHH to TTT. The event A, “at least two heads”, is the subset {HHH, HHT, HTH, THH}. The event B, “the first toss is heads”, is {HHH, HHT, HTH, HTT}.</p>
      <p>Since events are sets, the language of sets is the language of events. A ∪ B (“A or B”) happens if at least one does; A ∩ B (“A and B”) if both do; A<sup>c</sup> if A does not.</p>
      <p><b>The axioms.</b> In 1933 Andrey Kolmogorov showed that all of probability follows from three rules:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&1.\ \ P(A) \ge 0 \text{ for every event } A \\ &2.\ \ P(S) = 1 \\ &3.\ \ P(A_1 \cup A_2 \cup \cdots) = P(A_1) + P(A_2) + \cdots \\ &\qquad \text{if } A_1, A_2, \ldots \text{ are disjoint}\end{aligned}`)}</div>
      <p>Everything else is a consequence. A and A<sup>c</sup> are disjoint and fill S, so P(A<sup>c</sup>) = 1 − P(A). If A ⊆ B, then P(A) ≤ P(B). Splitting A ∪ B into disjoint pieces gives the <b>addition rule</b>:</p>
      <div class="eq">${tex(String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B) = \tfrac{${M.NA}}{8} + \tfrac{${M.NB}}{8} - \tfrac{${M.NAB}}{8} = \tfrac{${M.NAorB}}{8}`)}</div>
      <p>The overlap HHH, HHT, HTH is counted once in P(A) and again in P(B), so it is subtracted once. In the figure the eight outcomes sit in their regions: ${M.NAorB} of them lie in A or B.</p>`,
    cam: { target: [ST.coins + 0.2, 3.3, 0], az: 0, el: 3, dist: 37 }, lit: 'eventA', look: {}, scene: 'coins',
    fig: 'Eight outcomes',
  },
  {
    kicker: '1.2', title: 'The naive definition and the multiplication rule', sub: 'when every outcome is equally likely',
    body: `
      <p class="lede">If S is finite and every outcome is equally likely, then the probability of an event is the fraction of outcomes in it:</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{|A|}{|S|} = \frac{\text{outcomes in } A}{\text{outcomes in } S}`)}</div>
      <p>This is the <b>naive definition</b>. It is how probability began: in 1654 Blaise Pascal and Pierre de Fermat worked out gamblers’ questions by counting equally likely outcomes. It needs symmetry, so it fails for a biased coin or for “will it rain tomorrow”, where outcomes are not equally likely.</p>
      <p><b>The multiplication rule.</b> If an experiment has stages, and stage 1 has <i>n</i><sub>1</sub> outcomes, then for each of them stage 2 has <i>n</i><sub>2</sub>, and so on, the whole experiment has <i>n</i><sub>1</sub><i>n</i><sub>2</sub>⋯ outcomes.</p>
      <p>Choosing an outfit from ${M.OUTFIT.stages[0]} shirts, ${M.OUTFIT.stages[1]} pairs of pants and ${M.OUTFIT.stages[2]} pairs of shoes is a tree with ${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES} leaves, one per outfit. Each path from the root is one outfit; the red one walks through all of them.</p>
      <p>The stages need not be independent; only the <i>number</i> of choices at each stage must not depend on earlier choices. The three tosses in 1.1 are a tree with 2 × 2 × 2 = 8 leaves.</p>
      <p><b>Sampling with replacement.</b> Choosing <i>k</i> times from <i>n</i> objects, with replacement and in order, gives <i>n</i><sup><i>k</i></sup> outcomes. A 4-digit PIN has 10<sup>4</sup> = ${n0(1e4)} possibilities, so a guess is right with probability 1/${n0(1e4)}.</p>`,
    cam: { target: [ST.tree - 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'path', look: {}, scene: 'tree',
    fig: 'Twenty-four outfits',
  },
  {
    kicker: '1.3', title: 'Permutations and combinations', sub: 'order matters, or it doesn’t',
    body: `
      <p class="lede">Choosing <i>k</i> of <i>n</i> distinct objects <b>without replacement</b>, there are <i>n</i>(<i>n</i> − 1)⋯(<i>n</i> − <i>k</i> + 1) ordered lists, and C(<i>n</i>, <i>k</i>) unordered sets:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\binom{n}{k} &= \frac{n(n-1)\cdots(n-k+1)}{k!} \\ &= \frac{n!}{k!\,(n-k)!}\end{aligned}`)}</div>
      <p>Every set of <i>k</i> can be put in order in <i>k</i>! ways, so dividing the ordered count by <i>k</i>! counts each set once. From ${P.n} people, a president, vice president and treasurer can be chosen in ${P.n} × ${P.n - 1} × ${P.n - 2} = ${M.P_NK} ways; a committee of ${P.k}, where order doesn’t matter, in ${M.P_NK}/${P.k}! = ${M.C_NK} ways.</p>
      ${tbl(['', 'order matters', 'order doesn’t'], [['with replacement', '<i>n</i><sup><i>k</i></sup>', 'C(<i>n</i> + <i>k</i> − 1, <i>k</i>) (1.6)'], ['without replacement', '<i>n</i>!/(<i>n</i> − <i>k</i>)!', 'C(<i>n</i>, <i>k</i>)']])}
      <p><b>Pascal’s triangle.</b> Row <i>n</i> lists C(<i>n</i>, 0) to C(<i>n</i>, <i>n</i>), and each number is the two above it, added. A <b>story proof</b> says why: to choose <i>k</i> of 8 people, either person 8 is chosen (choose <i>k</i> − 1 more from the other 7) or not (choose all <i>k</i> from the 7). So C(8, <i>k</i>) = C(7, <i>k</i> − 1) + C(7, <i>k</i>). Row 8 adds to 2<sup>8</sup> = ${2 ** 8}, the number of subsets of 8 people.</p>
      <p><b>Example: a full house.</b> A poker hand is 5 of 52 cards, all C(52, 5) = ${n0(M.HANDS)} hands equally likely. A full house is three of one rank and two of another: choose the rank of the three (13), which three of its 4 suits (C(4, 3) = 4), the rank of the pair (12 left) and its two suits (C(4, 2) = 6):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{full house}) &= \frac{13 \cdot 4 \cdot 12 \cdot 6}{${n0(M.HANDS).replace(/,/g, '{,}')}} \\ &= \frac{${n0(M.FULL).replace(/,/g, '{,}')}}{${n0(M.HANDS).replace(/,/g, '{,}')}} \approx ${f(M.P_FULL, 5)}\end{aligned}`)}</div>`,
    cam: { target: [ST.pascal + 0.4, 3.9, 0], az: 0, el: 3, dist: 33 }, lit: 'pascalRule', look: {}, scene: 'pascal',
    fig: 'Pascal’s triangle',
  },
  {
    kicker: '1.4', title: 'The birthday problem', sub: 'the complement, and a product',
    body: `
      <p class="lede">In a room of <i>n</i> people, what is the probability that at least two share a birthday? Take 365 equally likely birthdays and ignore February 29.</p>
      <p>“At least one match” has many cases. Its complement, “all different”, has one, so count that. The first person can have any of 365 days, the second any of the other 364, and so on (the multiplication rule):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{no match}) \\ &\quad = \frac{365 \cdot 364 \cdots (365 - n + 1)}{365^n}\end{aligned}`)}</div>
      <p>So P(at least one match) = 1 − P(no match). For <i>n</i> = ${H} it is ${f(M.pMatch(H), 4)}, just over 1/2. For <i>n</i> = 30 it is ${f(M.pMatch(30), 3)}, and for <i>n</i> = 50, ${f(M.pMatch(50), 3)}. With 366 people a match is certain, by the pigeonhole principle.</p>
      ${tbl(['<i>n</i>', 10, 20, H, 30, 40, 50, M.N99], [['P(match)', ...[10, 20, H, 30, 40, 50, M.N99].map(n => f(M.pMatch(n), 3))]])}
      <p><b>Why so few?</b> The count that matters is pairs, and C(<i>n</i>, 2) grows like <i>n</i><sup>2</sup>. ${H} people form C(${H}, 2) = ${M.PAIRS(H)} pairs, each matching with probability 1/365.</p>
      <p><b>Check by simulation.</b> In ${n0(M.SIMB.rooms)} random rooms of ${H}, ${M.SIM_HITS} had a shared birthday: ${f(M.SIM_HITS / M.SIMB.rooms, 3)}, close to the exact ${f(M.pMatch(H), 3)}.</p>
      <p>Real birthdays are not quite uniform (some times of year have more births than others). That only makes a match more likely: the uniform distribution gives the smallest chance of a match.</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: 0, el: 3, dist: 45 }, lit: 'half', look: {}, scene: 'birthday',
    fig: 'Better than even at 23',
  },
  {
    kicker: '1.5', title: 'Inclusion–exclusion and the matching problem', sub: 'add, subtract the overlaps, add back',
    body: `
      <p class="lede">For two events, P(A ∪ B) = P(A) + P(B) − P(A ∩ B). For <i>n</i> events, <b>inclusion–exclusion</b> alternates: add the singles, subtract the pairs, add the triples, and so on.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P\Big(\bigcup_{i=1}^n A_i\Big) &= \sum_i P(A_i) - \sum_{i<j} P(A_i \cap A_j) \\ &\quad + \sum_{i<j<k} P(A_i \cap A_j \cap A_k) - \cdots\end{aligned}`)}</div>
      <p><b>The matching problem</b> (Pierre de Montmort, 1708). <i>n</i> letters are put into <i>n</i> addressed envelopes at random. What is the probability that at least one letter is in its own envelope?</p>
      <p>Let A<sub><i>i</i></sub> be “letter <i>i</i> is in envelope <i>i</i>”. P(A<sub><i>i</i></sub>) = 1/<i>n</i>. Any <i>k</i> particular letters all match with probability (<i>n</i> − <i>k</i>)!/<i>n</i>!, and there are C(<i>n</i>, <i>k</i>) ways to pick them, so the <i>k</i>-th sum is C(<i>n</i>, <i>k</i>)(<i>n</i> − <i>k</i>)!/<i>n</i>! = 1/<i>k</i>!:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{at least one match}) \\ &\quad = 1 - \frac{1}{2!} + \frac{1}{3!} - \cdots + \frac{(-1)^{n+1}}{n!} \\ &\quad \longrightarrow 1 - \frac{1}{e} \approx ${f(M.LIMIT, 4)}\end{aligned}`)}</div>
      <p>The series is the Taylor series of 1 − <i>e</i><sup>−1</sup>. It settles fast: by <i>n</i> = 7 it agrees with the limit to 4 places, so the chance is about ${f(100 * M.LIMIT, 0)}% for 7 letters or 7 million.</p>
      <p>For ${M.MATCH.n} letters it is ${f(M.pAnyMatch(M.MATCH.n), 4)}: ${n0(M.DERANGE(M.MATCH.n))} of the ${M.MATCH.n}! = 720 orders have no match. In the figure, ${M.anySoFar(M.MATCH.perms - 1)} of ${M.MATCH.perms} shuffles had at least one.</p>`,
    cam: { target: [ST.match - 0.5, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'limit', look: {}, scene: 'match',
    fig: 'Letters in envelopes',
  },
  {
    kicker: '1.6', title: 'Stars and bars', sub: 'sampling with replacement, order not mattering',
    body: `
      <p class="lede">How many ways are there to put <i>k</i> identical balls into <i>n</i> distinguishable boxes? The answer is the fourth entry of the sampling table: C(<i>n</i> + <i>k</i> − 1, <i>k</i>).</p>
      <p><b>The code.</b> Write each way as a row of ${S.k} stars (the balls) and ${S.n - 1} bars (the walls between the ${S.n} boxes). ★★|★★★||★★ means 2, 3, 0 and 2. Every row of ${S.k} stars and ${S.n - 1} bars is exactly one way, so count the rows: choose which ${S.n - 1} of the ${S.n + S.k - 1} places hold bars.</p>
      <div class="eq">${tex(String.raw`\binom{n + k - 1}{n - 1} = \binom{${S.n + S.k - 1}}{${S.n - 1}} = ${M.WAYS}`)}</div>
      <p>If every box must get at least one ball, put one in each first, then place the other ${S.k - S.n} freely: C(${S.k - S.n} + ${S.n - 1}, ${S.n - 1}) = C(${S.k - 1}, ${S.n - 1}) = ${M.WAYS_POS} ways.</p>
      <p><b>A warning about probability.</b> These ${M.WAYS} ways are <i>not</i> equally likely if the balls are thrown in at random. All ${S.k} in box 1 can happen in one way, but 2, 2, 2, 1 can happen in 7!/(2! 2! 2! 1!) = ${M.fact(7) / 8} ways once the balls are told apart. The naive definition needs equally likely outcomes, so count with the balls labelled. Physicists call identical particles that really do follow this count bosons (Bose–Einstein statistics).</p>
      <p>Stars and bars also counts whole-number solutions: <i>x</i><sub>1</sub> + ⋯ + <i>x</i><sub>${S.n}</sub> = ${S.k} with every <i>x</i><sub><i>i</i></sub> ≥ 0 has ${M.WAYS} solutions.</p>`,
    cam: { target: [ST.stars, 0.9, 0], az: 0, el: 3, dist: 35 }, lit: 'code', look: {}, scene: 'stars',
    fig: 'Seven balls, four boxes',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // coins
  outcomes: { text: 'Three tosses of a fair coin: 8 outcomes, each with probability 1/8. Black is heads, white tails.', facts: () => [['outcomes', '8'], ['each', f(1 / 8, 3)]] },
  eventA: { text: 'A, at least two heads: the shaded rows, and the red disc. P(A) = 4/8.', facts: () => [['|A|', `${M.NA}`], ['P(A)', f(M.NA / 8, 3)], ['P(A ∪ B)', f(M.NAorB / 8, 3)]] },
  eventB: { text: 'B, the first toss is heads: the blue disc. It overlaps A in HHH, HHT and HTH.', facts: () => [['|B|', `${M.NB}`], ['|A ∩ B|', `${M.NAB}`], ['P(A ∩ B)', f(M.NAB / 8, 3)]] },
  toss: { text: 'One toss of three coins lands on one of the 8 outcomes at random. Over many tosses, half land in A.', facts: s => { const k = M.tossIdx(M.clk(s, 'coins')); return [['toss', `${k + 1}`], ['outcome', M.word(M.OUT[M.TOSSES[k]])], ['in A so far', `${M.hitsA(k)} of ${k + 1}`]]; } },
  // tree
  branches: { text: 'Each stage multiplies the number of paths: 3, then 12, then 24.', facts: () => [['shirts', '3'], ['× pants', '4'], ['× shoes', '2'], ['outfits', `${M.LEAVES}`]] },
  path: { text: 'One outfit is one path from the root to a leaf.', facts: s => { const j = M.leafIdx(M.clk(s, 'tree')), [a, b, c] = M.pathOf(j); return [['outfit', `${j + 1} of ${M.LEAVES}`], ['shirt', `${a + 1}`], ['pants', `${b + 1}`], ['shoes', `${c + 1}`]]; } },
  // pascal
  triangle: { text: 'Row n of Pascal’s triangle lists C(n, k), the number of ways to choose k things from n.', facts: () => [['rows shown', '0 to 8'], ['C(7, 3)', `${M.choose(7, 3)}`]] },
  row8: { text: 'Row 8: the ways to choose 0, 1, …, 8 people from 8. Together they count every subset.', facts: () => [...[0, 1, 2, 3, 4].map(k => [`C(8, ${k})`, `${M.choose(8, k)}`]), ['sum', `${2 ** 8}`]] },
  pascalRule: { text: 'Each entry is the sum of the two above it: person 8 is either in the chosen group or not.', facts: s => { const k = M.pascalK(M.clk(s, 'pascal')); return [[`C(8, ${k})`, `${M.choose(8, k)}`], [`C(7, ${k - 1})`, `${M.choose(7, k - 1)}`], [`C(7, ${k})`, `${M.choose(7, k)}`]]; } },
  // birthday
  curve: { text: 'P(at least two of n people share a birthday), for n from 1 to 60.', facts: s => { const n = M.bdayN(M.clk(s, 'birthday')); return [['n', `${n}`], ['P(match)', f(M.pMatch(n), 4)], ['pairs', `${M.PAIRS(n)}`]]; } },
  half: { text: `At n = ${H} the probability first passes 1/2.`, facts: () => [[`P(match), n = ${H - 1}`, f(M.pMatch(H - 1), 4)], [`P(match), n = ${H}`, f(M.pMatch(H), 4)]] },
  year: { text: 'The year as a ring of 365 days, a tick at the start of each month.', facts: () => [['days', '365'], ['P(a given day)', f(1 / 365, 5)]] },
  room: { text: `A room of ${H} people drawn at random, each on their birthday.`, facts: s => { const k = M.roomN(M.clk(s, 'birthday')); return [['people so far', `${k}`], ['pairs', `${M.PAIRS(k)}`]]; } },
  shared: { text: 'Two people born on the same day. In this room it happened on two different days.', facts: () => [['shared days', `${new Set(M.SHARED).size}`]] },
  // match
  pn: { text: 'The probability of at least one match with n letters, by inclusion–exclusion.', facts: () => [1, 2, 3, 4, 5, 6].map(n => [`n = ${n}`, f(M.pAnyMatch(n), 4)]) },
  limit: { text: 'As n grows, the probability settles on 1 − 1/e.', facts: () => [['1 − 1/e', f(M.LIMIT, 6)], ['n = 7', f(M.pAnyMatch(7), 6)]] },
  envelopes: { text: 'Six envelopes, addressed 1 to 6.', facts: () => [['orders', '720'], ['with no match', `${M.DERANGE(6)}`]] },
  letters: { text: 'Six letters shuffled into the envelopes; a letter in its own envelope turns red.', facts: s => { const k = M.permIdx(M.clk(s, 'match')); return [['shuffle', `${k + 1}`], ['matches', `${M.matchesOf(M.PERMS[k])}`], ['at least one, so far', `${M.anySoFar(k)} of ${k + 1}`]]; } },
  // stars
  boxes: { text: 'Four boxes that can be told apart.', facts: () => [['boxes', `${S.n}`]] },
  balls: { text: 'Seven balls that cannot: only the count in each box matters.', facts: s => { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return w.map((c, i) => [`box ${i + 1}`, `${c}`]); } },
  code: { text: 'Each way is a row of 7 stars and 3 bars. Choosing the bars’ 3 places out of 10 picks the way.', facts: () => [['places', `${S.n + S.k - 1}`], ['C(10, 3)', `${M.WAYS}`], ['no box empty', `${M.WAYS_POS}`]] },
};
