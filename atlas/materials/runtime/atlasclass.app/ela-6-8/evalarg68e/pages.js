// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The argument, its facts and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [r1, r2, r3] = M.REASONS;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Evaluating arguments', sub: 'is the claim well supported?',
    body: `
      <p class="lede">An <b>argument</b> tries to convince you that a claim is true. Before you accept it, test how well it is built.</p>
      <p>This chapter weighs one argument, from a student’s letter to a school board: “${M.CLAIM}” The figure builds it like a building: the claim on top, reasons holding it up, evidence underneath.</p>`,
    cam: { target: [ST.build, -0.4, 0], az: 0, el: 8, dist: 53 }, lit: 'claim', look: {}, scene: 'build',
    fig: 'An argument, built',
  },
  {
    kicker: '5.1 · Grade 6', title: 'Claims, reasons and evidence', sub: 'the three parts of an argument',
    body: `
      <p class="lede">The <b>claim</b> is what the writer wants you to believe. <b>Reasons</b> say why it is true. <b>Evidence</b> (facts, numbers, examples, expert statements) shows that each reason is true.</p>
      <p>The letter gives three reasons. “${r1.reason}”: its evidence is that ${r1.evidence}. “${r2.reason}”: ${r2.evidence}.</p>
      <p>The third reason, “${r3.reason},” has no evidence at all, and it is not even true of everyone. In the figure it has nothing under it and leans. When you trace an argument, check every reason for evidence; a reason without it does not hold up the claim.</p>`,
    cam: { target: [ST.build, -0.4, 0], az: -10, el: 10, dist: 48 }, lit: 'reasons', look: {}, scene: 'build',
    fig: 'A reason with nothing under it',
  },
  {
    kicker: '5.2 · Grade 8', title: 'Relevant and sufficient evidence', sub: 'does it fit, and is there enough?',
    body: `
      <p class="lede">Good evidence is <b>relevant</b>: it is about the reason it supports. And it is <b>sufficient</b>: there is enough of it to be convincing.</p>
      <p>For the reason “${r1.reason},” three pieces are offered. ${M.OFFERED.map(o => `“${o.text}” is ${o.relevant ? 'relevant' : 'irrelevant'}.`).join(' ')}</p>
      <p>One relevant fact helps; two from different kinds of source (an expert finding and a local survey) make a much stronger case. Irrelevant evidence, however true, adds nothing: in the figure it falls away. Watch for it in arguments you read, because it can make an argument look longer and stronger than it is.</p>`,
    cam: { target: [ST.relevant + 1.4, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'offered', look: {}, scene: 'relevant',
    fig: 'Evidence that fits, and evidence that falls',
  },
  {
    kicker: '5.3 · Grade 6', title: 'Facts and opinions', sub: 'what can be checked, and what can be argued',
    body: `
      <p class="lede">A <b>fact</b> can be checked and proved true or false. An <b>opinion</b> is a belief or judgment that people can disagree about.</p>
      <p>${M.STATEMENTS.map(s => `“${s.text}” ${s.fact ? 'is a fact' : 'is an opinion'}.`).join(' ')}</p>
      <p>Opinion words give it away: <i>best, worst, should, amazing</i>. Arguments need both: the claim is usually an opinion, and the evidence should be facts. An argument whose “evidence” is more opinion is weak.</p>`,
    cam: { target: [ST.factop, 0, 0], az: 0, el: 8, dist: 53 }, lit: 'facts', look: {}, scene: 'factop',
    fig: 'Sorting facts from opinions',
  },
  {
    kicker: '5.4 · Grade 7', title: 'Point of view and bias', sub: 'what a writer leaves out',
    body: `
      <p class="lede">Every argument has a <b>point of view</b>. It is <b>biased</b> when it presents one side unfairly: leaving out the other side, or using loaded words.</p>
      <p>The case for a later start: ${M.FOR.join('; ')}. The case against: ${M.AGAINST.join('; ')}. A fair writer weighs both and still argues for one side. A biased one leaves the other side out, and the balance tips.</p>
      <p><b>Loaded language</b> is words chosen for their strong feeling: ${M.LOADED.map(w => `“${w.loaded}” for “${w.plain}”`).join(', ')}. Ask what the writer’s purpose is, what is missing, and whether the words are fair.</p>`,
    cam: { target: [ST.bias, 0.6, 0], az: 0, el: 6, dist: 48 }, lit: 'kept', look: {}, scene: 'bias',
    fig: 'A balance, tipped',
  },
  {
    kicker: '5.5 · Grade 8', title: 'Fallacies', sub: 'reasoning that only looks like support',
    body: `
      <p class="lede">A <b>fallacy</b> is a mistake in reasoning. It can sound convincing, but it does not prove the claim.</p>
      <table class="data"><tr><th>fallacy</th><th>example</th><th>the flaw</th></tr>${M.FALLACIES.map(f => `<tr><td>${f.name}</td><td>“${f.example}”</td><td>${f.flaw}</td></tr>`).join('')}</table>
      <p>Each one looks like a pillar under the claim, but none can carry weight. When you spot one, name it and explain the flaw.</p>`,
    cam: { target: [ST.fallacy, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'tested', look: {}, scene: 'fallacy',
    fig: 'Five pillars that give way',
  },
];

export const PLATES = {
  evidence: { text: 'Evidence: the facts under each reason.', facts: () => M.REASONS.filter(r => r.evidence).map(r => [r.reason, r.evidence]) },
  reasons: { text: 'Reasons: why the claim is true. One has no evidence under it.', facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ? 'supported' : 'no evidence']) },
  claim: { text: 'The claim: what the letter wants the board to believe.', facts: () => [['claim', M.CLAIM]] },
  reason: { text: 'One reason, waiting for support.', facts: () => [['reason', M.REASONS[0].reason]] },
  offered: { text: 'Evidence offered for the reason, one piece at a time.', facts: s => { const o = M.OFFERED[M.offerAt(M.U(s, 'relevant'))]; return [['this piece', o.relevant ? 'relevant' : 'irrelevant']]; } },
  facts: { text: 'Facts: statements that can be checked.', facts: () => [['facts', `${M.STATEMENTS.filter(s => s.fact).length}`]] },
  opinions: { text: 'Opinions: judgments people can disagree with.', facts: () => [['opinions', `${M.STATEMENTS.filter(s => !s.fact).length}`]] },
  statements: { text: 'Statements from letters about the start time.', facts: s => { const d = M.STATEMENTS[M.sortAt(M.U(s, 'factop'))]; return [['this one', d.fact ? 'fact' : 'opinion']]; } },
  stand: { text: 'The pivot of the balance.', facts: () => [] },
  beam: { text: 'The beam: level when both sides are weighed.', facts: s => [['tipped', M.omitU(M.U(s, 'bias')) > 0.5 ? 'yes' : 'no']] },
  kept: { text: 'The side the writer keeps.', facts: () => M.FOR.map((t, i) => [`point ${i + 1}`, t]) },
  omitted: { text: 'The side a biased writer leaves out.', facts: () => M.AGAINST.map((t, i) => [`point ${i + 1}`, t]) },
  fclaim: { text: 'The claim, resting on what looks like support.', facts: () => [] },
  fallacies: { text: 'Five common fallacies.', facts: () => M.FALLACIES.map(f => [f.name, f.flaw]) },
  tested: { text: 'The fallacy being tested: it gives way.', facts: s => { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return [['fallacy', f.name], ['flaw', f.flaw]]; } },
};
