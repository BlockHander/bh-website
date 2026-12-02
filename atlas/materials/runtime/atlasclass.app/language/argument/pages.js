// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from Project Gutenberg texts fetched for
// this chapter (URL beside each); prompts, theses, paragraphs and the sample essay are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

const bq = (t, who) => `<blockquote>${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
const row = k => M.ROWS.find(r => r.key === k);
const E = M.EXAM, P = M.PLAN;
// https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “Where I Lived, and What I Lived For”)
const THOREAU = '“Our life is frittered away by detail. … Simplify, simplify.”';
// https://www.gutenberg.org/cache/epub/2944/pg2944.txt (Essays, First Series, “Self-Reliance”)
const EMERSON = '“A foolish consistency is the hobgoblin of little minds.”';
const PROMPT_T = `In <i>Walden</i> (1854), Henry David Thoreau writes, ${THOREAU} ${M.STABLE} ${M.PROMPTS[0].subject}.`;
const PROMPT_E = `In “Self-Reliance” (1841), Ralph Waldo Emerson writes, ${EMERSON} ${M.STABLE} the value of consistency.`;
const rubric = `<table class="data"><tr><th>row</th><th>what it scores</th><th>points</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>0–${r.max}</td></tr>`).join('')}<tr><td></td><td>total</td><td>${M.MAX}</td></tr></table>`;
const bands = `<table class="data"><tr><th>points</th><th>evidence</th><th>commentary</th></tr>${M.BANDS.map(b => `<tr><td>${b.pts}</td><td>${b.evidence}</td><td>${b.commentary}</td></tr>`).join('')}</table>`;
const planTable = `<table class="data"><tr><th>minutes</th><th>do</th></tr><tr><td>0–1</td><td>${M.planStep(0.5)}</td></tr><tr><td>1–2</td><td>${M.planStep(1.5)}</td></tr><tr><td>2–4</td><td>${M.planStep(3)}</td></tr><tr><td>4–${P[0].min}</td><td>${M.planStep(4.5)}</td></tr><tr><td>${P[0].min}–${P[0].min + P[1].min}</td><td>${M.planStep(20)}</td></tr><tr><td>${P[0].min + P[1].min}–${M.PLAN_MIN}</td><td>${M.planStep(38)}</td></tr></table>`;

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'The argument essay', sub: 'Question 3: a position, defended',
    body: `
      <p class="lede">The last essay on the exam gives you an idea and asks what you think of it. No sources, no passage: the evidence comes from what you know.</p>
      <p>The figure is the whole chapter in one picture. An argument is a building on the ground of the prompt. The <b>thesis</b> is the roof: your position. It rests on columns, the <b>claims</b>, one for each body paragraph. Each column stands on a footing of <b>evidence</b>. When a counterargument pushes on the building, a rebuttal braces it, and it stands stronger for the test.</p>
      <p>Question 3 is one of ${E.essays} essays in Section II, which lasts 2 hours 15 minutes (${E.minutes} minutes, a ${E.reading}-minute reading period included) and is ${E.share}% of your score. About ${E.per} minutes per essay is the recommendation. Each essay is scored out of ${E.points} on three rows:</p>
      ${rubric}
      <p>This chapter follows the essay in the order you write it: the prompt, its terms, a position, evidence, a plan, the paragraphs, the counterargument, then each rubric row with a sample, and a full essay scored row by row.</p>`,
    cam: { target: [ST.building - 3, 4.0, 0], az: -10, el: 10, dist: 62 }, lit: 'thesis', look: {}, scene: 'building',
    fig: 'An argument, built',
  },
  {
    kicker: 'Q3 · the prompt', title: 'The prompt and its stable wording', sub: 'an idea, then one sentence that never changes',
    body: `
      <p class="lede">Every Question 3 prompt has the same shape: an introduction, then the same task sentence with a new subject in it.</p>
      <p>The introduction may be a quotation with a line about its author, a concept, or background on an issue. The CED’s sample quotes the aviator Anne Morrow Lindbergh and asks about the value of exploring the unknown. Then comes the <b>stable wording</b>, the sentence that is the same every year:</p>
      ${bq(`${M.STABLE} [specific subject from the introduction].`, 'CED stable prompt wording, Question 3')}
      <p>The bracketed part is the <b>specific subject</b>. It is what your thesis must take a position on. The figure slides three Atlas-written subjects into the same slot: ${M.PROMPTS.map(p => `<i>${p.subject}</i>`).join('; ')}.</p>
      <p>The task verb is <i>argue your position</i>, which the CED defines as “Formulate a claim and support it with evidence.” Not analyze, not summarize. You are not asked to explain the quotation or the author’s view. You may agree, disagree, or take a qualified middle position, but it must be <i>your</i> position, defended.</p>
      <p>The question assesses four things: a thesis with a defensible position, evidence for your line of reasoning, commentary explaining how the evidence supports it, and an understanding of the rhetorical situation. Grammar and punctuation count only where errors get in the way of meaning.</p>`,
    cam: { target: [ST.prompt, 4.6, 0], az: -6, el: 6, dist: 52 }, lit: 'slot', look: {}, scene: 'prompt',
    fig: 'One sentence, a new subject',
  },
  {
    kicker: 'Q3 · reading the prompt', title: 'Reading the prompt’s idea', sub: 'the subject, its terms and its limits',
    body: `
      <p class="lede">Spend your first minute on the subject, not on the quotation’s author. Mark its key terms: the words your position has to define.</p>
      <p>Take an Atlas prompt built on a line from Thoreau:</p>
      ${bq(PROMPT_T, 'an Atlas prompt; the quotation is from Walden, “Where I Lived, and What I Lived For”')}
      <p>The subject is <i>${M.PROMPTS[0].subject}</i>. Its key terms are <i>value</i> and <i>simplifying</i>. The figure lifts each one and opens it into the questions it raises:</p>
      <ul>
        <li><b>value</b>: ${M.OPEN.value.join(' ')} Value for the person simplifying, or for the people who depend on them?</li>
        <li><b>simplifying</b>: ${M.OPEN.simplifying.join(' ')} Cutting possessions, commitments, choices, distractions?</li>
      </ul>
      <p>Your answers to those questions are your position. A writer who decides that simplifying is valuable when it is chosen, and cuts what is habit rather than duty, already has a thesis and its limits.</p>
      <p>Then think about the <b>rhetorical situation</b>: you are writing for an educated reader who does not yet agree with you and who knows nothing about your life. That reader needs your terms defined and your evidence spelled out. Definition is itself a method of development: it relates the characteristics of an idea, often with examples.</p>`,
    cam: { target: [ST.terms, 3.2, 0], az: -4, el: 10, dist: 46 }, lit: 'terms', look: {}, scene: 'terms',
    fig: 'Open the key terms',
  },
  {
    kicker: 'Q3 · rubric row A', title: 'A defensible position', sub: 'one side, stated so it needs a defense',
    body: `
      <p class="lede">Row A is one point: “Responds to the prompt with a thesis that presents a defensible position.” Three common tries miss it.</p>
      <p>The figure drops four Atlas-written theses on the same columns:</p>
      <table class="data"><tr><th>thesis</th><th>Row A</th></tr>${M.THESES.map(t => `<tr><td>“${t.text}”</td><td>${t.verdict}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Restating the prompt</b> falls straight through: it says what the prompt says and takes no position.</li>
        <li><b>“Both sides”</b> splits down the middle. The decision rules say the thesis must clearly take a position “rather than just stating that there are pros/cons.”</li>
        <li><b>An obvious fact</b> needs no columns: it states something no one disputes. Effective claims “require a defense, rather than simply stating an obvious, known fact”.</li>
      </ul>
      <p>A <b>defensible position</b> is one a reasonable reader could argue against, and one you can support. It can be qualified: “worth it only when …” is still a position. A qualified thesis is not “both sides”: it takes one side and states where that side stops.</p>
      <p>Scoring notes: the thesis may be more than one sentence if they are close together, and it may be anywhere in the essay, though the introduction is the safe place. It may preview the line of reasoning, but it does not have to. And a thesis that meets the criteria earns the point even if the rest of the essay does not support it well.</p>`,
    cam: { target: [ST.roofs, 4.4, 0], az: -8, el: 8, dist: 46 }, lit: 'candidate', look: {}, scene: 'roofs',
    fig: 'Only a position stays up',
  },
  {
    kicker: 'Q3 · finding evidence', title: 'Where evidence comes from', sub: 'reading, history, current events, observation, experience',
    body: `
      <p class="lede">Question 3 gives you no sources. Your evidence is whatever you know, and the CED counts all of it.</p>
      <p>“Types of evidence may include facts, anecdotes, analogies, statistics, examples, details, illustrations, expert opinions, personal observations, personal experiences, testimonies, or experiments”. For an essay written in forty minutes, open five drawers. The figure opens them in turn, with one example each for the Thoreau prompt:</p>
      <table class="data"><tr><th>drawer</th><th>for “${M.PROMPTS[0].subject}”</th></tr>${M.SOURCES.map(s => `<tr><td>${s.name}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Reading</b>: books and essays from class, including the course’s nonfiction. Name the author and title.</li>
        <li><b>History</b>: events, people and dates you know accurately.</li>
        <li><b>Current events</b>: a recent law, a court decision, a news story, with enough detail to show you know it.</li>
        <li><b>Observation</b>: what you have seen happen to others, described exactly.</li>
        <li><b>Personal experience</b>: one moment, told briefly, with the detail that proves the point. Developed as narration, it gives details about a real experience and reflects on its significance.</li>
      </ul>
      <p>Choose evidence on purpose: to illustrate, clarify, exemplify or amplify a point. Evidence is <b>sufficient</b> when its quantity and quality give apt support. Mixing kinds helps: a historical case and a personal one show the claim holds in more than one place. Never invent a statistic or a study: a reader who doubts one fact doubts the rest.</p>`,
    cam: { target: [ST.sources - 0.5, 2.4, 0], az: -6, el: 14, dist: 54 }, lit: 'drawers', look: {}, scene: 'sources',
    fig: 'Five drawers of evidence',
  },
  {
    kicker: 'Q3 · specific evidence', title: 'Specific beats general', sub: 'a footing that holds, and one that cracks',
    body: `
      <p class="lede">The rubric’s dividing line between a weak and a strong essay is the word <i>specific</i>.</p>
      <p>The figure puts the same claim on two footings under the same load, the reader’s doubt. One holds; one is hollow and cracks.</p>
      <table class="data cols"><tr><th>general (hollow)</th><th>specific (solid)</th></tr><tr><td>${M.SPEC.general}.</td><td>${M.SPEC.specific}.</td></tr></table>
      <p><b>General evidence</b> (“many people”, “throughout history”, “society today”) cannot be checked, so it cannot persuade. Row B’s 1-point band “tend[s] to focus on summary of evidence rather than specific details.” <b>Specific evidence</b> names a person, a place, a date, a number, a moment, a quoted phrase. The 3- and 4-point bands “focus on the importance of specific details to build an argument.”</p>
      <p>The Walden detail is real. Thoreau wrote that near the end of his first summer at the pond he was “seized and put into jail, because, as I have elsewhere related, I did not pay a tax to, or recognize the authority of, the state which buys and sells men, women, and children, like cattle at the door of its senate-house.”<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “The Village”) --></p>
      <p>To make evidence specific, ask four questions: who exactly? when? what happened, in one concrete detail? what number or words? One specific example, explained, outweighs three general ones listed. Accuracy matters too: a wrong date or a misattributed quotation weakens the footing you meant to build.</p>`,
    cam: { target: [ST.footing, 3.4, 0], az: -6, el: 10, dist: 42 }, lit: 'hollow', look: {}, scene: 'footing',
    fig: 'The same load, two footings',
  },
  {
    kicker: 'Q3 · planning', title: 'Five minutes of planning', sub: 'a line of reasoning before you write',
    body: `
      <p class="lede">The recommended ${E.per} minutes split roughly into ${P.map(p => `${p.min} to ${p.name}`).join(', ')}. The five minutes of planning decide the score more than any others.</p>
      ${planTable}
      <p>The plan is a <b>line of reasoning</b>: claims in an order that builds toward the thesis. Writers “may express a claim and then develop a line of reasoning to justify the claim”, and “the sequence of paragraphs in a text reveals the argument’s line of reasoning”. Order claims so each one depends on, or goes further than, the one before: from a case that sets up the idea, to one that tests it, to one that extends it. The figure lays the thesis bar, three claim stones joined by the line, and one evidence chip under each.</p>
      <p>Choose a <b>method of development</b> that suits the thesis: cause-effect (simplifying causes …), comparison-contrast (Thoreau’s simplicity against Franklin’s), definition (what counts as simplifying), narration (one experience, reflected on).</p>
      <p>A line of reasoning with a flaw, such as a claim that does not follow or evidence that proves something else, “may render an argument specious or illogical”. Five minutes of planning is where that gets caught. Before you write, read your three claims in order: do they add up to the thesis, and does each have evidence?</p>`,
    cam: { target: [ST.plan + 1, 2.8, 0], az: -8, el: 16, dist: 54 }, lit: 'plan', look: {}, scene: 'plan',
    fig: 'Forty minutes, five to plan',
  },
  {
    kicker: 'Q3 · a body paragraph', title: 'The body paragraph', sub: 'claim, specific evidence, commentary',
    body: `
      <p class="lede">“The body paragraphs of a written argument make claims, support them with evidence, and provide commentary that explains how the paragraph contributes to the reasoning of the argument”.</p>
      <p>The figure builds one paragraph as one column: a footing of specific evidence, a claim above it, and the <b>commentary</b> (red) that rises to join them. Until the shaft reaches the claim, the paragraph carries nothing. Beside it stands the paragraph most students write under time: evidence and a claim, with nothing between them.</p>
      <ol>
        <li><b>Claim</b>: one sentence, a reason the thesis is true. Not a fact, not a topic.</li>
        <li><b>Evidence</b>: the specific example, introduced in a sentence or two.</li>
        <li><b>Commentary</b>: two or more sentences on how and why this evidence proves the claim, and what the claim adds to the thesis.</li>
      </ol>
      <p>Commentary “explains the significance and relevance of evidence in relation to the line of reasoning”; it “establish[es] a logical relationship between the evidence and the claim it supports”. Useful openings: <i>This matters because …</i>, <i>What the example shows is not … but …</i>, <i>If that is true, then …</i>.</p>
      <p>Commentary is not summary. “Thoreau went to jail for not paying a tax” retells the evidence. “His simple life made the refusal possible: a man who needs little cannot easily be threatened with losing it” explains it. Aim for at least as many sentences of commentary as of evidence.</p>`,
    cam: { target: [ST.column - 0.8, 3.6, 0], az: -6, el: 8, dist: 42 }, lit: 'commentary', look: {}, scene: 'column',
    fig: 'Commentary joins the two',
  },
  {
    kicker: 'Q3 · counterargument', title: 'Counterargument and rebuttal', sub: 'concede, rebut, refute',
    body: `
      <p class="lede">A thesis that survives the strongest objection is more convincing than one that never meets it. “Writers enhance their credibility when they refute, rebut, or concede opposing arguments and contradictory evidence”.</p>
      <p>The figure sends a <b>counterargument</b> (blue) against the building. It leans; a buttress, the rebuttal, slides in, and it stands. Three moves answer an objection:</p>
      <ul>
        <li><b>Concede</b>: accept all or part of the competing claim as correct, agree it holds “under a different set of circumstances,” or acknowledge the limits of your own argument.</li>
        <li><b>Rebut</b>: “offer a contrasting perspective on an argument and its evidence or provide alternative evidence” to show that all or part of it is invalid.</li>
        <li><b>Refute</b>: “demonstrate, using evidence, that all or a portion of a competing position or claim is invalid”.</li>
      </ul>
      <p>A strong pattern concedes what is true, then rebuts the rest: <i>Some will say simplicity is valuable for its own sake, that calm needs no further purpose. There is truth in this: rest is itself something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</i></p>
      <p>Transitions announce the turn: <i>Some argue …</i>, <i>Granted, …</i>, <i>It is true that …, but …</i>. Not every argument has to address a counterargument, and no row requires one. But a one-line “Some people may disagree” that is never answered earns nothing: Row C’s decision rules name it.</p>`,
    cam: { target: [ST.building - 5, 4.2, 0], az: 14, el: 8, dist: 66 }, lit: 'rebuttal', look: {}, scene: 'building',
    fig: 'Pushed, and braced',
  },
  {
    kicker: 'Q3 · qualifying the thesis', title: 'A qualified thesis', sub: 'a roof trimmed to fit its columns',
    body: `
      <p class="lede">An absolute claim promises more than any forty-minute essay can hold up. Qualifying it makes it stronger, not weaker.</p>
      <p>The figure gives the roof an overhang (“always”, “everyone”) wider than its columns. It sags at the ends, where no evidence holds it. Trimmed with modifiers, it fits.</p>
      <table class="data"><tr><th>absolute</th><td>${M.QUAL.absolute}</td></tr><tr><th>qualified</th><td>${M.QUAL.qualified}</td></tr></table>
      <p>“Because arguments are usually part of ongoing discourse, effective arguments often avoid expressing claims, reasoning, and evidence in absolute terms”. Writers “use words, phrases, and clauses as <b>modifiers</b> to qualify or limit the scope of an argument”: <i>most</i>, <i>often</i>, <i>usually</i>, <i>for students</i>, <i>when …</i>, <i>unless …</i>, <i>only if …</i>.</p>
      <p>Qualify by scope (who, when, under what conditions), not by hedging every sentence. <i>Perhaps it may sometimes be possible</i> is not a qualification; it is a retreat. The qualified thesis above still takes a side and still needs a defense: it is a defensible position, and it tells the reader exactly where the essay’s claims will go.</p>
      <p>A thesis also stays open to revision. “Consideration and use of new evidence may require revision of the thesis statement and/or changes to the line of reasoning”. If your best evidence turns out to support a narrower claim, narrow the thesis to match, and leave yourself room in the introduction to do it.</p>`,
    cam: { target: [ST.trim, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'qthesis', look: {}, scene: 'trim',
    fig: 'Trimmed to fit',
  },
  {
    kicker: 'Q3 · rubric row B', title: 'Evidence and commentary, 0 to 4', sub: 'the five bands',
    body: `
      <p class="lede">Row B is four of the six points, and it reads the whole essay: the evidence, the commentary, and whether they build a line of reasoning.</p>
      ${bands}
      <p>The figure draws each band as a building. With no evidence the thesis lies on the ground. With general evidence the footings are hollow and the shafts stubs. At 2 points one claim is well made and the others are not, so the roof tilts. At 3 every footing is solid but one claim’s commentary falls short. At 4 every column reaches.</p>
      <p>The decision rules say what separates the bands:</p>
      <ul>
        <li><b>2 points</b>: a mix of specific evidence and broad generalities; explanations that are simplistic, inaccurate or repetitive; one point made well but not several; connections between claims not explained, so “a line of reasoning is not clearly established.”</li>
        <li><b>3 points</b>: evidence uniformly supports the claims, and the argument is organized as a line of reasoning of multiple supporting claims, but the commentary may fail to integrate some evidence or fail to support a key claim.</li>
        <li><b>4 points</b>: the same, with each claim’s evidence “clearly explained.”</li>
      </ul>
      <p>One more rule: writing whose grammatical or mechanical errors interfere with communication cannot earn the fourth point.</p>`,
    cam: { target: [ST.bands, 2.0, 0], az: -4, el: 12, dist: 78 }, lit: 'marker', look: {}, scene: 'bands',
    fig: 'Row B, band by band',
  },
  {
    kicker: 'Q3 · rubric row B', title: 'One paragraph, from 1 to 4', sub: 'a sample paragraph improved step by step',
    body: `
      <p class="lede">Row B scores the whole essay, not one paragraph. But the moves that raise the score happen paragraph by paragraph. Here is one Atlas-written body paragraph on an Atlas prompt, revised three times.</p>
      ${bq(PROMPT_E, 'an Atlas prompt; the quotation is from “Self-Reliance”')}
      <p>Thesis: <i>Changing your mind is a strength when you stay consistent about how you decide, not about what you decided.</i></p>
      ${bq('Many inventors changed their ideas and became successful. People in history were not always consistent. This shows that consistency is not always good.', 'like the 1-point band: general evidence, summary')}
      ${bq('The Wright brothers changed their minds. In 1901 their glider did not fly the way they expected, so they built a wind tunnel. This shows that changing your mind can lead to success. Many scientists also change their theories.', 'like the 2-point band: some specific evidence, a simplistic explanation, a generality')}
      ${bq('The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. Their inconsistency led to success.', 'like the 3-point band: specific evidence; commentary thin')}
      ${bq('The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. What carried them was not loyalty to a plan but loyalty to a method: they were consistent about testing and inconsistent about results. Emerson’s “foolish” consistency is the second kind, holding a conclusion after the evidence has turned against it. The useful kind is a commitment to how you decide, which is why stubbornness is not the same as principle.', 'like the 4-point band: specific evidence, consistently explained, tied to the line of reasoning')}
      <p>Each revision does one thing: replace the general with the specific, then cut the summary, then explain what the evidence proves and how it moves the thesis forward.</p>`,
    cam: { target: [ST.bands + 9.15, 2.0, 0], az: -10, el: 12, dist: 40 }, lit: 'band4', look: {}, scene: 'bands',
    fig: 'Revised to reach',
  },
  {
    kicker: 'Q3 · rubric row C', title: 'Sophistication', sub: 'complexity, context, and style that does work',
    body: `
      <p class="lede">Row C is one point: “Demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.” It is the hardest point on the rubric, and the decision rules list four ways to earn it.</p>
      <ol>${M.ROUTES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>The figure shows the first two. The argument’s ground widens into a <b>broader context</b>, and other positions rise around it. Then two pulls act on the roof from opposite sides, and it holds them: a <b>tension</b>, explored rather than ignored.</p>
      <p>What does <i>not</i> earn it, in the rules’ own examples:</p>
      <ul>
        <li>sweeping generalizations offered as context: “In a world where …”, “Since the beginning of time …”;</li>
        <li>only hinting at other arguments: “While some may argue that …”, “Some people say …”;</li>
        <li>complicated sentences or vocabulary that do not enhance the argument.</li>
      </ul>
      <p>And the point is “awarded only if the sophistication of thought or complex understanding is part of the student’s argument, not merely a phrase or reference.” One clever sentence in the conclusion is not enough. Plan for it: choose a thesis with a real tension in it (simplicity frees us, yet some obligations cannot be cut), let each body paragraph test it, and end on what the argument implies beyond the prompt, or where it stops being true.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 18, dist: 52 }, lit: 'context', look: {}, scene: 'context',
    fig: 'The argument in its context',
  },
  {
    kicker: 'Q3 · introductions and conclusions', title: 'Introductions and conclusions', sub: 'getting in and getting out, under time',
    body: `
      <p class="lede">Under time, the introduction’s job is to put the thesis where the reader sees it; the conclusion’s is to say why it matters. Neither needs more than a few sentences.</p>
      <p>An <b>introduction</b> “introduces the subject … to the audience” and “may present the argument’s thesis,” orienting the reader with “quotations, intriguing statements, anecdotes, questions, statistics, data, contextualized information, or a scenario”. For Question 3: one or two sentences that frame the prompt’s idea in your own terms (not a restatement), then the thesis.</p>
      <p>A <b>conclusion</b> “brings the argument to a unified end” and may explain “the significance of the argument within a broader context,” make connections, call the audience to act, propose a solution, explain implications, or connect to the introduction. Summary alone wastes it. The question to answer is <i>so what?</i></p>
      <p>The figure lays the essay out as five sheets: a short introduction carrying the thesis (red), three body paragraphs joined by the line of reasoning, and a conclusion that returns to the thesis and points outward (blue).</p>
      <ul>
        <li>Skip the dictionary definition and “Since the dawn of time.”</li>
        <li>If time runs short, write a one-sentence conclusion rather than leave the last body paragraph unfinished: Row B rewards evidence and commentary, not length of conclusion.</li>
        <li>Transitions between paragraphs show how each claim follows from the last: <i>Even so</i>, <i>The same is true</i>, <i>More telling still</i>.</li>
      </ul>`,
    cam: { target: [ST.essay + 0.5, 2.8, 0], az: -8, el: 10, dist: 46 }, lit: 'intro', look: {}, scene: 'essay',
    fig: 'In, through, and out',
  },
  {
    kicker: 'Q3 · a sample essay', title: 'A full sample essay', sub: 'on Thoreau’s “Simplify, simplify”',
    body: `
      <p class="lede">An Atlas-written essay of the kind a strong student can write in forty minutes, on the prompt from this chapter.</p>
      ${bq(PROMPT_T, 'the prompt (Atlas-written)')}
      <blockquote>
        <p>Thoreau went to Walden Pond to front what he called “only the essential facts of life,” and the advice he brought back, “Simplify, simplify,” sounds like a call to own less and do less. But the people who have simplified well did not end up with emptier lives; they ended up with fuller attention. Simplifying is worth it only when what we cut makes room for something that matters more, a test that many of our simplifications fail.</p>
        <p>Thoreau’s own experiment shows that simplicity was a means, not an end. He lived at the pond, by his own count, “two years and two months,” and then returned to town. Even in the woods he could not escape obligation: near the end of his first summer he was jailed for refusing to pay a tax to a state that, he wrote, “buys and sells men, women, and children.” Clearing away a hundred small details did not free him from the one large one; it let him see it. A man who needs little cannot easily be threatened with losing it, so his simple life made his refusal possible.</p>
        <p>Benjamin Franklin simplified the other way, by adding rather than removing, and his example shows that the test is purpose, not quantity. In his <i>Autobiography</i> he describes “a little book” with a page for each of thirteen virtues, ruled in red ink into a column for each day, and he gave “a week’s strict attention” to one virtue at a time. That is more detail, not less. Yet it simplified his days, because it turned a vague ambition, to be good, into one task a week. What makes an act simplifying is not how much it removes but whether it points attention at what matters.</p>
        <p>The same test explains why so many modern simplifications fail. Last spring I deleted every app on my phone except messages and a calendar, and for two weeks I felt lighter. Then I noticed I was spending the saved hours on the same feeds in a browser. I had cut the icons, not the habit, and nothing had filled the space. When I later quit one of my two clubs to take a weekend job my family needed, the cut held, because it had a purpose. Some will say that calm is valuable for its own sake. There is truth in that: rest is something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</p>
        <p>“Simplify, simplify” is half of an instruction. The other half, which Thoreau’s life supplies and his slogan leaves out, is <i>for the sake of what?</i> The question matters more now that simplicity is sold to us as another app or a tidier planner. Each promises less; the honest test is whether it gives us more of what we would choose to attend to.</p>
      </blockquote>
      <p>Its quotations are verbatim: Walden’s opening chapter, “Economy,” gives the two years and two months, and “The Village” the jailing; Franklin’s book of virtues and its weekly plan are in his <i>Autobiography</i>.<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt · https://www.gutenberg.org/cache/epub/20203/pg20203.txt --></p>`,
    cam: { target: [ST.essay + 0.5, 2.6, 0], az: 10, el: 14, dist: 48 }, lit: 'body', look: {}, scene: 'essay',
    fig: 'A whole essay',
  },
  {
    kicker: 'Q3 · scoring the sample', title: 'The sample, scored row by row', sub: 'thesis, evidence and commentary, sophistication',
    body: `
      <p class="lede">The sample earns ${M.SAMPLE_TOTAL} of ${M.MAX}. The figure adds its points one row at a time.</p>
      <p><b>Row A, ${M.SAMPLE.A} of ${row('A').max}.</b> The last sentence of the introduction takes a defensible, qualified position: simplifying is worth it <i>only when</i> what is cut makes room for something that matters more. It is not a restatement, not both sides, and not an obvious fact. A reasonable reader could disagree.</p>
      <p><b>Row B, ${M.SAMPLE.B} of ${row('B').max}.</b> Every claim has specific evidence: Thoreau’s two years and two months and his night in jail (history and reading), Franklin’s book of thirteen virtues (reading), the deleted apps and the dropped club (personal experience). The commentary consistently explains what each example proves (“a man who needs little cannot easily be threatened with losing it”; “not how much it removes but whether it points attention at what matters”). The claims form a line of reasoning: simplicity as a means (Thoreau), the test is purpose (Franklin), the test explains failures (experience). Each paragraph opens by tying back to the one before.</p>
      <p><b>Row C, ${M.SAMPLE.C} of ${row('C').max}.</b> The essay explores a tension throughout rather than once: Thoreau and Franklin simplify in opposite directions, and the essay resolves them with a single test. It concedes and rebuts a real objection (calm for its own sake) instead of only hinting at one. And the conclusion situates the argument in a broader context, simplicity sold as a product, which is an implication, not a sweeping generalization. The sophistication is part of the argument, not one phrase.</p>
      <p>What would cost points: drop the Franklin paragraph’s commentary and Row B falls to 3; replace the thesis with “Simplifying has pros and cons” and Row A is 0, though Row B is still scored; cut the concession and the Franklin contrast and Row C is unlikely.</p>`,
    cam: { target: [ST.score, 3.0, 0], az: -6, el: 10, dist: 40 }, lit: 'rowB', look: {}, scene: 'score',
    fig: 'Six of six, row by row',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bandFacts = b => () => [['points', `${b.pts} of 4`], ['evidence', b.evidence], ['commentary', b.commentary]];
const BP = Object.fromEntries(M.BANDS.map((b, i) => [`band${i}`, { text: `Row B at ${b.pts}: ${b.pts === 0 ? 'the thesis lies on the ground; nothing holds it up' : b.pts === 1 ? 'hollow footings, stub shafts: general evidence, summarized' : b.pts === 2 ? 'one claim well made, the others not: the roof tilts' : b.pts === 3 ? 'solid footings everywhere, one claim’s commentary short' : 'every claim on specific evidence, every column reaching'}.`, facts: bandFacts(b) }]));
const rowFacts = k => s => { const n = M.scoreN(M.U(s, 'score')), r = row(k); const before = k === 'A' ? 0 : k === 'B' ? M.SAMPLE.A : M.SAMPLE.A + M.SAMPLE.B; return [['row', `${r.key}: ${r.name}`], ['skills', r.skills], ['sample earns', `${Math.min(Math.max(n - before, 0), M.SAMPLE[k])} of ${r.max}`]]; };
export const PLATES = {
  ground: { text: 'The prompt: its specific subject is the ground the whole argument stands on. Build off it and the essay does not respond to the prompt.', facts: () => [['stable wording', `${M.STABLE} …`]] },
  evidence: { text: 'Evidence: the footings. Specific facts, examples, details, experiences, each one under a claim.', facts: () => [['kinds', 'reading, history, current events, observation, experience']] },
  claims: { text: 'Claims: the columns, one per body paragraph. Each is a reason the thesis is true, and each needs its own evidence.', facts: () => [['typical', 'three']] },
  thesis: { text: 'The thesis: the roof, the position the whole essay defends. Row A asks only that it be defensible and respond to the prompt.', facts: () => [['Row A', `0–${row('A').max}`]] },
  counter: { text: 'A counterargument: the strongest case against the thesis, pushing on it from one side.', facts: s => [['now', M.windStep(M.U(s, 'building'))]] },
  rebuttal: { text: 'The rebuttal: it concedes what is true in the objection and answers the rest, bracing the thesis.', facts: () => [['moves', 'concede · rebut · refute']] },
  sheet: { text: 'The prompt: an introduction, then the one task sentence.', facts: () => [['task', 'argue your position: a claim, supported with evidence']] },
  pintro: { text: 'The introduction changes every year: a quotation and its author, a concept, or background on an issue.', facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].kind]] },
  stable: { text: 'The stable wording, the same in every Question 3 prompt.', facts: () => [['text', `${M.STABLE} [specific subject].`]] },
  slot: { text: 'The specific subject: the bracketed part, and what the thesis must take a position on.', facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject]] },
  subject: { text: 'The subject, word by word. Most of its words need no defining.', facts: () => [['subject', M.WORDS.join(' ')]] },
  terms: { text: 'The key terms: the words whose meaning your position decides.', facts: () => Object.keys(M.OPEN).map(k => [k, M.OPEN[k].join(' ')]) },
  questions: { text: 'The questions a key term raises. Your answers become the thesis and its limits.', facts: () => Object.values(M.OPEN).flat().map(q => ['', q]) },
  claimsA: { text: 'Claims on their evidence, ready to hold up a thesis, if there is one.', facts: () => [['claims', '3']] },
  candidate: { text: 'The thesis being tried. Only a defensible position stays on the columns.', facts: s => { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return [['thesis', `“${t.text}”`], ['Row A', t.verdict]]; } },
  drawers: { text: 'Five drawers of evidence. Question 3 has no sources: these are yours.', facts: s => { const sc = M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k]; return [['drawer', sc.name], ['example', sc.ex]]; } },
  pile: { text: 'Your evidence, gathered before you write: enough for three claims, of more than one kind.', facts: s => [['gathered', `${Math.min(M.turn(s, 'sources', M.SOURCES.length).k + 1, M.SOURCES.length)} of ${M.SOURCES.length}`]] },
  solid: { text: 'Specific evidence: it can be checked, so it holds.', facts: () => [['example', M.SPEC.specific]] },
  hollow: { text: 'General evidence: it cannot be checked, so under the reader’s doubt it cracks.', facts: () => [['example', M.SPEC.general]] },
  claimL: { text: 'A claim on specific evidence.', facts: () => [['holds', 'yes']] },
  claimR: { text: 'The same claim on general evidence.', facts: s => [['holds', M.footU(M.U(s, 'footing')).crack > 0.5 ? 'no: it sinks' : 'not yet loaded']] },
  load: { text: 'The reader’s doubt: the load every claim must carry. The AP reader is educated, fair and unconvinced.', facts: () => [['reader', 'skeptical, not hostile']] },
  clock: { text: `About ${E.per} minutes per essay, split roughly ${P.map(p => `${p.min} ${p.name}`).join(' · ')}.`, facts: s => { const m = M.planMin(M.U(s, 'plan')); return [['minute', `${m.toFixed(1)} of ${M.PLAN_MIN}`], ['now', M.planStep(m)]]; } },
  plan: { text: 'The plan: a thesis, three claims in an order that builds, one piece of evidence under each.', facts: () => [['time', `${P[0].min} minutes`]] },
  draft: { text: 'The essay, written from the plan: introduction, three body paragraphs, conclusion; then a reread.', facts: () => [['paragraphs', `${M.PARTS.length}`]] },
  evid: { text: 'The paragraph’s evidence: one specific example.', facts: () => [['example', M.SPEC.specific]] },
  claim: { text: 'The claim: the paragraph’s first sentence, one reason the thesis holds.', facts: () => [['not', 'a fact, a topic, or a summary']] },
  commentary: { text: 'Commentary: how and why the evidence proves the claim, and what the claim adds to the thesis.', facts: s => [['now', M.colStep(M.U(s, 'column'))]] },
  share: { text: 'The paragraph’s share of the thesis: what it carries once its commentary is in place.', facts: () => [['carried by', 'the commentary']] },
  nocomment: { text: 'Evidence and a claim with no commentary between them: the reader is left to make the connection, and usually does not.', facts: () => [['Row B', 'summary, not explanation']] },
  claimsQ: { text: 'The claims: what the evidence can actually support.', facts: () => [['claims', '3']] },
  qthesis: { text: 'The thesis, as wide as its claims: qualified with modifiers of scope and condition.', facts: () => [['qualified', M.QUAL.qualified]] },
  overhang: { text: 'The overreach: absolute words that promise more than the evidence holds.', facts: () => [['absolute', M.QUAL.absolute]] },
  marker: { text: 'The band being read. Row B scores the whole essay, from 0 to 4.', facts: s => { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return [['points', `${b.pts}`], ['evidence', b.evidence], ['commentary', b.commentary]]; } },
  ...BP,
  context: { text: 'The broader context: what the argument implies beyond the prompt, and where its limits are.', facts: () => [['Row C', `0–${row('C').max}`]] },
  yours: { text: 'Your argument: the thesis on its claims, now one voice among others.', facts: () => [['claims', '3']] },
  others: { text: 'Other positions: “effectively entering into an ongoing conversation about a subject means engaging the positions that have already been considered and argued about”.', facts: () => [['engage', 'concede, rebut, refute']] },
  tension: { text: 'A tension: two things both true, pulling against each other, explored through the essay rather than named once.', facts: () => [['example', 'simplicity frees us; some obligations cannot be cut']] },
  intro: { text: 'The introduction: frame the idea in your own terms, then state the thesis.', facts: () => [['length', 'two to four sentences']] },
  body: { text: 'The body paragraphs: claim, specific evidence, commentary, each building on the last.', facts: () => [['count', '3, typically']] },
  conclusion: { text: 'The conclusion: the thesis, extended, and why it matters beyond the prompt.', facts: () => [['answers', 'so what?']] },
  links: { text: 'The line of reasoning: transitions that show how each claim follows from the one before.', facts: () => [['examples', 'even so · the same is true · more telling still']] },
  rowA: { text: 'Row A: a thesis that responds to the prompt with a defensible position.', facts: rowFacts('A') },
  rowB: { text: 'Row B: specific evidence for every claim, consistently explained, in a line of reasoning.', facts: rowFacts('B') },
  rowC: { text: 'Row C: sophistication of thought or a complex understanding of the rhetorical situation.', facts: rowFacts('C') },
};
