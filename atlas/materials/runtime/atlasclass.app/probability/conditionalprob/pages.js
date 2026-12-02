// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WX, T = M.TEST, R = M.RUIN;
const MG = M.GAMES.length;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Conditional probability', sub: 'updating on what you learn',
    body: `
      <p class="lede">A car is behind one of three doors and goats are behind the other two. You pick a door. The host, who knows where the car is, opens another door and shows a goat. Should you switch?</p>
      <p>Most people say it can’t matter: two doors are left, so it must be 50–50. When Marilyn vos Savant answered in a magazine column in 1990 that switching wins 2/3 of the time, thousands of readers wrote in to say she was wrong. She was right.</p>
      <p>The figure plays the game over and over. Staying wins only when the first pick was right, which happens 1/3 of the time. In these ${MG} games, staying won ${M.winsSoFar(MG - 1, 'stayWins')} and switching won ${M.winsSoFar(MG - 1, 'switchWins')}.</p>
      <p>The host’s choice carries information, and <b>conditional probability</b> is how information changes probabilities. This chapter defines it, then builds its two great tools, the <b>law of total probability</b> and <b>Bayes’ rule</b>, and uses them on screening tests, the meaning of independence, and a gambler’s chance of going broke.</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: -6, el: 5, dist: 39 }, lit: 'tally', look: {}, scene: 'monty',
    fig: 'Stay or switch?',
  },
  {
    kicker: '2.1', title: 'The definition', sub: 'the probability of A, given B',
    body: `
      <p class="lede">If P(B) > 0, the <b>conditional probability</b> of A given B is</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`)}</div>
      <p>Learning that B happened rules out every outcome outside B. What is left of A is A ∩ B, and dividing by P(B) makes the probabilities in B add to 1 again. P(· | B) is a probability function in its own right: it satisfies all three axioms.</p>
      <p><b>Two children.</b> A family has two children, each a girl or a boy with probability 1/2, independently. The four outcomes (elder, younger) BB, BG, GB, GG are equally likely.</p>
      <p>Given that <i>at least one</i> is a girl, three outcomes are left (BG, GB, GG), and</p>
      <div class="eq">${tex(String.raw`P(\text{both girls} \mid \text{at least one girl}) = \frac{1/4}{3/4} = \frac{1}{3}`)}</div>
      <p>Given that the <i>elder</i> is a girl, only GB and GG are left, and the answer is 1/2. The two pieces of news sound alike but they condition on different events. The figure draws families at random and keeps both shares; they settle near 1/3 and 1/2.</p>
      <p><b>The multiplication rule.</b> Rearranged, the definition says P(A ∩ B) = P(B) P(A | B). For more events, P(A<sub>1</sub> ∩ A<sub>2</sub> ∩ A<sub>3</sub>) = P(A<sub>1</sub>) P(A<sub>2</sub> | A<sub>1</sub>) P(A<sub>3</sub> | A<sub>1</sub> ∩ A<sub>2</sub>). Drawing two aces from a deck: (4/52)(3/51) = 1/221.</p>`,
    cam: { target: [ST.kids, 3.0, 0], az: 0, el: 3, dist: 31 }, lit: 'gg', look: {}, scene: 'kids',
    fig: 'Given what?',
  },
  {
    kicker: '2.2', title: 'The law of total probability', sub: 'split the problem into cases',
    body: `
      <p class="lede">If B<sub>1</sub>, …, B<sub><i>n</i></sub> partition S (they are disjoint and one of them must happen), then any probability can be found case by case:</p>
      <div class="eq">${tex(String.raw`P(A) = \sum_{i=1}^n P(A \mid B_i)\, P(B_i)`)}</div>
      <p>Each term is P(A ∩ B<sub><i>i</i></sub>), the part of A in the <i>i</i>-th case, and the cases don’t overlap.</p>
      <p><b>Example.</b> On a commuter’s mornings the weather is clear, rain or snow with probabilities ${W.p.join(', ')}. She is late with probability ${W.late.join(', ')} in each.</p>
      ${tbl(['weather', ...W.names], [['P(weather)', ...W.p], ['P(late | weather)', ...W.late], ['P(late ∩ weather)', ...M.JOINT.map(j => f(j, 3))]])}
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{late}) &= ${W.p.map((p, i) => `(${p})(${W.late[i]})`).join(' + ')} \\ &= ${M.JOINT.map(j => f(j, 3)).join(' + ')} = ${f(M.P_LATE, 3)}\end{aligned}`)}</div>
      <p>In the figure the unit square is split into strips as wide as each P(weather), and each red block is as tall as P(late | weather). Its area is the product, so the total red area is P(late). Days land in the square at random; the share that land in red approaches ${f(M.P_LATE, 3)}.</p>
      <p>Conditioning is the main way hard probabilities get computed: find the right thing to condition on, and each case becomes easy.</p>`,
    cam: { target: [ST.mosaic + 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'late', look: {}, scene: 'mosaic',
    fig: 'Case by case',
  },
  {
    kicker: '2.3', title: 'Bayes’ rule', sub: 'turning P(B | A) into P(A | B)',
    body: `
      <p class="lede">P(A | B) and P(B | A) are different numbers. <b>Bayes’ rule</b> converts one into the other:</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`)}</div>
      <p>The denominator usually comes from the law of total probability. On the late commuter’s mornings, P(snow | late) = ${f(M.JOINT[2], 3)}/${f(M.P_LATE, 3)} = ${f(M.POST[2], 3)}: snow comes on only ${f(100 * W.p[2], 0)}% of mornings but on ${f(100 * M.POST[2], 0)}% of late ones.</p>
      <p><b>A screening test.</b> ${f(100 * T.prev, 0)}% of people have a disease. A test finds ${f(100 * T.sens, 0)}% of cases (its sensitivity) and correctly clears ${f(100 * T.spec, 0)}% of healthy people (its specificity). Someone tests positive. How likely is it they are sick?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(D \mid +) &= \frac{(${T.sens})(${T.prev})}{(${T.sens})(${T.prev}) + (${f(1 - T.spec)})(${f(1 - T.prev)})} \\ &= \frac{${f(T.sens * T.prev, 4)}}{${f(M.P_POS, 4)}} \approx ${f(M.PPV, 3)}\end{aligned}`)}</div>
      <p>Only about 1 in 6. In the figure’s ${T.people.toLocaleString('en-US')} people, ${M.SICK} are sick and ${M.TP} of them test positive; but ${M.FP} of the ${T.people - M.SICK} healthy people do too. The positives who are sick: ${M.TP}/${M.TP + M.FP}. When a condition is rare, false positives outnumber true ones. Mixing up P(+ | D) = ${T.sens} with P(D | +) is called the <b>prosecutor’s fallacy</b> when it happens in court.</p>
      <p><b>Odds form.</b> Posterior odds = prior odds × likelihood ratio. The prior odds are 1 : ${Math.round(1 / M.PRIOR_ODDS)}; a positive has likelihood ratio ${T.sens}/${f(1 - T.spec)} = ${Math.round(M.LR)}, so the odds become ${Math.round(M.LR)} : ${Math.round(1 / M.PRIOR_ODDS)}, which is ${f(M.PPV, 3)}. A second positive on an independent test multiplies by ${Math.round(M.LR)} again: P(D) rises to ${f(M.PPV2, 3)}.</p>`,
    cam: { target: [ST.screen + 1.6, 1.3, 0], az: 0, el: 3, dist: 48 }, lit: 'tp', look: {}, scene: 'screen',
    fig: 'Two thousand people',
  },
  {
    kicker: '2.4', title: 'Independence', sub: 'when knowing B tells you nothing about A',
    body: `
      <p class="lede">Events A and B are <b>independent</b> if P(A ∩ B) = P(A) P(B). When P(B) > 0 this is the same as P(A | B) = P(A): learning B doesn’t change the chance of A.</p>
      <p>Independence is not the same as being disjoint. Disjoint events with positive probabilities are as dependent as can be: if one happens, the other can’t.</p>
      <p>If A and B are independent, so are A and B<sup>c</sup>, A<sup>c</sup> and B, and A<sup>c</sup> and B<sup>c</sup>.</p>
      <p><b>Three events</b> are independent only if every pair is <i>and</i> P(A ∩ B ∩ C) = P(A) P(B) P(C). Pairs are not enough. Toss a fair coin twice. Let A be “the first is heads”, B “the second is heads” and C “the two tosses agree”. Each has probability 1/2, and each pair meets only in HH, with probability 1/4 = (1/2)(1/2). So the events are pairwise independent. But all three happen only in HH:</p>
      <div class="eq">${tex(String.raw`P(A \cap B \cap C) = \tfrac14 \neq \tfrac18 = P(A)\,P(B)\,P(C)`)}</div>
      <p>Knowing A and B together settles C. The figure lights each event in turn.</p>
      <p><b>Conditional independence.</b> A and B can be independent given C but not unconditionally, or the reverse. Two screening tests on the same person are often modeled as independent <i>given</i> whether the person is sick (that was the second positive in 2.3). Without that condition they are dependent: a positive on one makes a positive on the other more likely, because it makes sickness more likely.</p>`,
    cam: { target: [ST.indep + 1.6, 3.4, 0], az: 0, el: 3, dist: 31 }, lit: 'evC', look: {}, scene: 'indep',
    fig: 'Pairwise is not enough',
  },
  {
    kicker: '2.5', title: 'The Monty Hall problem', sub: 'what the host’s choice tells you',
    body: `
      <p class="lede">Three doors, one car. You pick door 1. The host, who knows where the car is, always opens a door you didn’t pick with a goat behind it, choosing at random if he can open either. Should you switch?</p>
      <p><b>By the law of total probability,</b> conditioning on where the car is (each door 1/3):</p>
      ${tbl(['car behind', 'host opens', 'staying', 'switching'], [['door 1 (your pick)', '2 or 3', 'wins', 'loses'], ['door 2', '3', 'loses', 'wins'], ['door 3', '2', 'loses', 'wins']])}
      <div class="eq">${tex(String.raw`P(\text{win by switching}) = 0 \cdot \tfrac13 + 1 \cdot \tfrac13 + 1 \cdot \tfrac13 = \tfrac23`)}</div>
      <p><b>By Bayes’ rule,</b> say the host opens door 3. If the car is behind door 1 he opens 3 with probability 1/2; if it is behind door 2 he must open 3. So P(host opens 3) = (1/2)(1/3) + (1)(1/3) + 0 = 1/2, and</p>
      <div class="eq">${tex(String.raw`P(\text{car behind 2} \mid \text{opens 3}) = \frac{1 \cdot \frac13}{\frac12} = \frac23`)}</div>
      <p>Your first pick was right with probability 1/3, and nothing the host does changes that, because he can always open a goat door. The other 2/3 is concentrated on the one door he left shut.</p>
      <p>The answer depends on the rules. If the host opened a door at random and happened to show a goat, switching would win only 1/2 of the time. In the figure’s ${MG} games, switching won ${M.winsSoFar(MG - 1, 'switchWins')} (${f(M.winsSoFar(MG - 1, 'switchWins') / MG, 3)}).</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: 0, el: 3, dist: 38 }, lit: 'pick', look: {}, scene: 'monty',
    fig: 'Three doors',
  },
  {
    kicker: '2.6', title: 'First-step analysis: the gambler’s ruin', sub: 'condition on what happens first',
    body: `
      <p class="lede">A gambler with $<i>i</i> bets $1 at a time, winning each bet with probability <i>p</i>, and stops on reaching $<i>N</i> or $0. What is the chance of reaching $<i>N</i>?</p>
      <p>Call it <i>p</i><sub><i>i</i></sub>. Condition on the first bet: it is won (probability <i>p</i>) or lost (<i>q</i> = 1 − <i>p</i>), and after it the game starts over from $<i>i</i> + 1 or $<i>i</i> − 1:</p>
      <div class="eq">${tex(String.raw`p_i = p\,p_{i+1} + q\,p_{i-1}, \qquad p_0 = 0,\; p_N = 1`)}</div>
      <p>This is a difference equation, and its solution is</p>
      <div class="eq">${tex(String.raw`p_i = \begin{cases} \dfrac{i}{N} & p = \tfrac12 \\[2ex] \dfrac{1 - (q/p)^i}{1 - (q/p)^N} & p \neq \tfrac12 \end{cases}`)}</div>
      <p><b>Roulette.</b> A bet on red wins with probability 18/38 on an American wheel (18 red pockets of 38). Starting with $${R.i} and aiming for $${R.N}, the chance of reaching the goal is ${f(M.P_RED, 3)}, against ${f(M.P_FAIR, 2)} for a fair coin. A small edge per bet becomes a large one over many bets. In the figure, ${M.WALKS.filter(w => w.at(-1) === R.N).length} of the ${R.paths} gamblers reach $${R.N}.</p>
      <p>Even a fair game takes a while: the expected number of bets is <i>i</i>(<i>N</i> − <i>i</i>) = ${M.DUR_FAIR}. And against an opponent with unlimited money (<i>N</i> → ∞), a gambler in a fair game is ruined with probability 1.</p>`,
    cam: { target: [ST.ruin - 1.3, 3.4, 0], az: 0, el: 3, dist: 41 }, lit: 'walks', look: {}, scene: 'ruin',
    fig: 'Red at roulette',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kn = s => M.kidsN(M.clk(s, 'kids'));
export const PLATES = {
  // kids
  gg: { text: 'Both children girls: one of the four equally likely families.', facts: () => [['P(GG)', '1/4'], ['P(GG | at least one G)', '1/3'], ['P(GG | elder G)', '1/2']] },
  given1: { text: 'Given at least one girl: BB is ruled out, three families remain, GG is one of them.', facts: s => { const [a, b] = M.share(kn(s), M.atLeastOne); return [['families meeting it', `${b}`], ['GG among them', `${a}`], ['exact', '1/3']]; } },
  given2: { text: 'Given that the elder is a girl: only GB and GG remain.', facts: s => { const [a, b] = M.share(kn(s), M.elderGirl); return [['families meeting it', `${b}`], ['GG among them', `${a}`], ['exact', '1/2']]; } },
  family: { text: 'A family drawn at random, marked in both panels.', facts: s => [['family', `${kn(s)}`], ['children', M.famWord(M.FAM[M.FAMS[kn(s) - 1]])]] },
  // mosaic
  strips: { text: 'The weather partitions the mornings: exactly one of clear, rain and snow happens.', facts: () => W.names.map((n, i) => [`P(${n})`, `${W.p[i]}`]) },
  late: { text: 'Each red block is P(late | weather) tall and P(weather) wide; its area is P(late ∩ weather).', facts: () => [...W.names.map((n, i) => [`late ∩ ${n}`, f(M.JOINT[i], 3)]), ['P(late)', f(M.P_LATE, 3)]] },
  days: { text: 'Mornings as random points in the square. The share that land in red estimates P(late).', facts: s => { const n = M.daysN(M.clk(s, 'mosaic')); return [['mornings', `${n}`], ['late', `${M.lateSoFar(n)}`], ['late and snow', `${M.snowLateSoFar(n)}`]]; } },
  // screen
  tp: { text: 'Sick people who test positive: the true positives.', facts: () => [['count', `${M.TP}`], ['P(+ | D)', `${T.sens}`]] },
  fn: { text: 'Sick people the test misses: false negatives.', facts: () => [['count', `${M.FN}`]] },
  fp: { text: 'Healthy people who test positive. Rare per person, but there are many healthy people.', facts: () => [['count', `${M.FP}`], ['P(+ | healthy)', f(1 - T.spec)]] },
  tn: { text: 'Healthy people who test negative.', facts: () => [['count', `${M.TN}`]] },
  // indep
  outcomesTwo: { text: 'Two tosses of a fair coin: HH, HT, TH, TT, each 1/4.', facts: () => [['outcomes', '4']] },
  evA: { text: 'A: the first toss is heads.', facts: () => [['P(A)', '1/2'], ['P(A ∩ B)', '1/4'], ['P(A ∩ C)', '1/4']] },
  evB: { text: 'B: the second toss is heads.', facts: () => [['P(B)', '1/2'], ['P(B ∩ C)', '1/4']] },
  evC: { text: 'C: the two tosses agree (HH or TT). Independent of A, and of B, but not of both together.', facts: () => [['P(C)', '1/2'], ['P(C | A ∩ B)', '1']] },
  // monty
  doors: { text: 'Three doors; behind one a car, behind the others goats.', facts: s => { const k = M.gameIdx(M.clk(s, 'monty')), g = M.GAMES[k]; return [['game', `${k + 1}`], ['host opens', `door ${g.open + 1}`]]; } },
  car: { text: 'The car is placed at random: each door 1/3.', facts: s => [['car behind', `door ${M.GAMES[M.gameIdx(M.clk(s, 'monty'))].car + 1}`]] },
  pick: { text: 'The first pick is right with probability 1/3. The host’s goat door doesn’t change that.', facts: s => { const g = M.GAMES[M.gameIdx(M.clk(s, 'monty'))]; return [['pick', `door ${g.pick + 1}`], ['switch to', `door ${g.other + 1}`]]; } },
  tally: { text: 'The share of games won by staying and by switching, so far.', facts: s => { const k = M.gameIdx(M.clk(s, 'monty')); return [['games', `${k + 1}`], ['stay wins', `${M.winsSoFar(k, 'stayWins')}`], ['switch wins', `${M.winsSoFar(k, 'switchWins')}`]]; } },
  // ruin
  bounds: { text: `The game ends at $0 (ruin) or at $${R.N} (the goal).`, facts: () => [['start', `$${R.i}`], ['goal', `$${R.N}`]] },
  walks: { text: 'Each gambler’s fortune, bet by bet: up $1 with probability 18/38, down $1 otherwise.', facts: () => [['P(goal), red', f(M.P_RED, 4)], ['P(goal), fair', f(M.P_FAIR, 2)], ['reached the goal', `${M.WALKS.filter(w => w.at(-1) === R.N).length} of ${R.paths}`]] },
};
