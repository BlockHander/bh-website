// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Writing arguments', sub: 'a claim, its support, and the other side',
    body: `
      <p class="lede">In chapter 5 you tested other people’s arguments. Now you build one.</p>
      <p>An argument essay states a <b>claim</b>, supports it with <b>reasons</b> and <b>evidence</b>, answers the other side, and closes by reminding the reader why the claim matters. This chapter writes one, on a question every student has an opinion about: when should school start?</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: 0, el: 8, dist: 57 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: 'A topic, narrowed to a claim',
  },
  {
    kicker: '6.1 · Grade 6', title: 'A claim you can argue', sub: 'from a topic to a thesis',
    body: `
      <p class="lede">A strong claim is <b>arguable</b> (someone could disagree), <b>specific</b>, and comes with a <b>reason</b>.</p>
      <p>Start with a topic and narrow it: ${M.FUNNEL.slice(0, 3).join(' → ')} → a claim:</p>
      ${q(M.CLAIM)}
      <p>Some sentences look like claims but are not. ${M.TESTS.map(t => `“${t.not}” is ${t.why}.`).join(' ')}</p>
      <p>Your claim usually goes at the end of your introduction, after a sentence or two that shows the reader why the question matters.</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: -8, el: 8, dist: 55 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: 'Narrowing to a claim',
  },
  {
    kicker: '6.2 · Grade 6', title: 'Body paragraphs', sub: 'a point, evidence, and an explanation',
    body: `
      <p class="lede">Each body paragraph proves one reason. A reliable pattern: make a <b>point</b>, give <b>evidence</b>, then <b>explain</b> how the evidence proves the point.</p>
      ${M.BODY.map(b => q(`<b>${b.part}:</b> ${b.text}`)).join('')}
      <p>The explanation is the part writers most often skip, and it matters most: evidence does not speak for itself. Say what it shows and how it connects to your claim. Credit your sources (“The American Academy of Pediatrics recommended…”) so readers can trust them.</p>`,
    cam: { target: [ST.body, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'writing', look: {}, scene: 'body',
    fig: 'Point, evidence, explanation',
  },
  {
    kicker: '6.3 · Grade 7', title: 'Counterclaims and rebuttals', sub: 'answering the other side',
    body: `
      <p class="lede">A <b>counterclaim</b> is the strongest point on the other side. A <b>rebuttal</b> answers it.</p>
      ${q(M.COUNTER)}${q(M.REBUT)}
      <p>Naming the other side does not weaken your argument; it strengthens it. It shows you have thought the question through, and it answers the reader’s doubts before they harden. State the counterclaim fairly, then show why your claim still holds.</p>`,
    cam: { target: [ST.counter, -0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'rebuttal', look: {}, scene: 'counter',
    fig: 'A push, and a push back',
  },
  {
    kicker: '6.4 · Grade 6', title: 'Transitions', sub: 'words that link the parts',
    body: `
      <p class="lede"><b>Transitions</b> show how each part of an essay connects to the next.</p>
      <table class="data"><tr><th>transition</th><th>it signals</th></tr>${M.JOINS.map((j, i) => `<tr><td><i>${j}</i></td><td>${M.JOIN_KIND[i]}</td></tr>`).join('')}</table>
      <p>Without them, an essay reads like a list of separate thoughts. With them, the reader always knows where the argument is going. Choose the transition that names the real relationship: <i>however</i> for a contrast, <i>as a result</i> for an effect, <i>for example</i> for an example.</p>`,
    cam: { target: [ST.transitions, -0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'joins', look: {}, scene: 'transitions',
    fig: 'Six parts, five joins',
  },
  {
    kicker: '6.5 · Grade 7', title: 'Formal style and the conclusion', sub: 'sounding like someone to take seriously',
    body: `
      <p class="lede">Arguments use a <b>formal style</b>: no slang, exact words, a calm tone, and no “you know what I mean.”</p>
      ${M.STYLES.map(s => q(`<b>${s.level}:</b> ${s.text}`)).join('')}
      <p>The <b>conclusion</b> follows from the argument. Restate the claim in new words, sum up the reasons, and leave the reader with why it matters: “A later start would let students arrive rested and ready to learn, which is the whole point of school.”</p>`,
    cam: { target: [ST.style, -1, 0], az: 0, el: 8, dist: 52 }, lit: 'version', look: {}, scene: 'style',
    fig: 'Casual to formal',
  },
];

export const PLATES = {
  topics: { text: 'The topic, narrowed step by step.', facts: () => M.FUNNEL.slice(0, 3).map((t, i) => [`step ${i + 1}`, t]) },
  claim: { text: 'The claim: arguable, specific, with a reason.', facts: () => [['claim', M.CLAIM]] },
  idea: { text: 'The writer’s idea, narrowing as it falls.', facts: s => [['step', `${Math.min(4, Math.floor(M.funnelAt(M.U(s, 'funnel'))) + 1)} of 4`]] },
  paragraph: { text: 'A body paragraph in three parts.', facts: () => M.BODY.map(b => [b.part, b.text]) },
  writing: { text: 'The part being written now.', facts: s => [['part', M.BODY[Math.min(2, Math.floor(M.bodyAt(M.U(s, 'body'))))].part]] },
  link: { text: 'The explanation ties the evidence back to the point.', facts: () => [] },
  own: { text: 'Your claim, standing its ground.', facts: () => [] },
  counterclaim: { text: 'The counterclaim: the other side’s strongest point.', facts: () => [['counterclaim', M.COUNTER]] },
  rebuttal: { text: 'The rebuttal: your answer to the counterclaim.', facts: () => [['rebuttal', M.REBUT]] },
  parts: { text: 'The parts of an argument essay, in order.', facts: () => M.PARTS.map((p, i) => [`${i + 1}`, p]) },
  joins: { text: 'Transitions joining each part to the next.', facts: () => M.JOINS.map((j, i) => [j, M.JOIN_KIND[i]]) },
  steps: { text: 'The same idea, from casual to formal.', facts: () => M.STYLES.map(s => [s.level, s.text]) },
  version: { text: 'Your sentence, climbing to a formal style.', facts: s => [['now', M.STYLES[Math.min(2, Math.round(M.climb(M.U(s, 'style'))))].level]] },
};
