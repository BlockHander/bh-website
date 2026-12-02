// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from public-domain texts fetched for this
// chapter (the URL is beside each); the school-start-time argument and its evidence are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off, with its source
const q = (t, who) => `<blockquote>${t}<cite>${who}</cite></blockquote>`;
const N = M.EVIDENCE.length;
const evTable = `<table class="data"><tr><th>kind</th><th>for the claim ‘${M.TOPIC}’</th></tr>${M.EVIDENCE.map(e => `<tr><td>${e.name}</td><td>${e.eg}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Claims and evidence', sub: 'theses, evidence and qualification',
    body: `
      <p class="lede">An argument is a structure. It stands only if every part rests on something.</p>
      <p>The figure builds one from the ground up. Pieces of <b>evidence</b> go down first, each kind its own shape. On them stand <b>claims</b>, the reasons the writer gives. On the claims rests the <b>thesis</b> (red), the one main position the whole argument exists to defend.</p>
      <p>The College Board puts the idea in one sentence: writers make claims about subjects, rely on evidence that supports the reasoning that justifies the claim, and often acknowledge or respond to other, possibly opposing, arguments. This chapter takes each part of that sentence in turn:</p>
      <ul>
        <li>what a claim is, the ${N} kinds of evidence the course names, and when evidence is enough;</li>
        <li>the thesis, and how it can preview an argument’s structure;</li>
        <li>qualifying a claim with modifiers, counterarguments and alternative perspectives.</li>
      </ul>
      <p>These skills carry real weight. On the multiple-choice section, claims-and-evidence questions are ${M.WEIGHT.read} (reading) and ${M.WEIGHT.write} (writing). In all three essays, Row A of the rubric is the thesis point, and Row B, worth ${M.RUBRIC.rowB} of the ${M.RUBRIC.total} points, scores your evidence and commentary.</p>`,
    cam: { target: [ST.arch, 2.6, 0], az: -14, el: 14, dist: 46 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: 'An argument, built from the ground up',
  },
  {
    kicker: '3.A · claims', title: 'Claims and evidence', sub: 'a position that requires a defense, and what defends it',
    body: `
      <p class="lede">A claim is a position a reader could reasonably doubt. Evidence is what makes the doubt go away.</p>
      <p>Writers convey their positions through one or more claims that require a defense, and they defend those claims with evidence and/or reasoning. Two tests separate a claim from everything else in a text:</p>
      <ul>
        <li><b>A claim can be argued with.</b> ‘The first bell rings at 7:25’ is a fact: check the schedule and the matter is closed. ‘The first bell rings too early’ is a claim: someone could disagree, so it needs support.</li>
        <li><b>A claim needs defense.</b> Effective claims provoke interest and require a defense, rather than simply stating an obvious, known fact that requires no defense or justification.</li>
      </ul>
      <p>In the figure, the red pillar is a claim with nothing under it: an opinion, swaying. Then two blocks of evidence slide in, and it stands.</p>
      <p>A writer’s claims come in sizes. The thesis is the largest: the main, overarching claim. Under it sit the supporting claims, often the topic sentences of body paragraphs. And a single sentence can carry a small claim of its own. Reading questions ask you to find claims at all three sizes, and to tell them from the evidence offered for them.</p>
      <p>One more distinction: <b>reasoning</b> is the thinking that connects evidence to a claim (‘because the body clock shifts later in the teenage years, an earlier bell cuts sleep’). Evidence without reasoning is a pile of facts; reasoning without evidence is an opinion with a logical shape.</p>`,
    cam: { target: [ST.pillar, 2.6, 0], az: -12, el: 12, dist: 30 }, lit: 'claim1', look: {}, scene: 'pillar',
    fig: 'A claim, and what it stands on',
  },
  {
    kicker: '3.A · kinds of evidence', title: 'Kinds of evidence', sub: 'facts, anecdotes, statistics, testimony …',
    body: `
      <p class="lede">The course names ${N} kinds of evidence. Each is a different shape in the figure; each in turn rises.</p>
      <p>Types of evidence may include facts, anecdotes, analogies, statistics, examples, details, illustrations, expert opinions, personal observations, personal experiences, testimonies, or experiments. Here is one of each for the same claim, ‘${M.TOPIC}’ (all written for Atlas; the people and numbers are hypothetical):</p>
      ${evTable}
      <p>A few pairs are easy to confuse:</p>
      <ul>
        <li>An <b>anecdote</b> is a story with a sequence of events; an <b>example</b> is one case of a general point, with or without a story.</li>
        <li><b>Personal observation</b> is what the writer saw happen to others; <b>personal experience</b> is what happened to the writer.</li>
        <li><b>Testimony</b> is a witness’s account; <b>expert opinion</b> is a judgment from training. The nurse who counts headache visits testifies; the sleep researcher who explains why gives an opinion.</li>
        <li>An <b>analogy</b> proves nothing alone. It explains by comparison, and it is only as good as the likeness it claims.</li>
      </ul>
      <p>On the exam you will be asked to name what kind of evidence a passage uses, and, more often, what it does there.</p>`,
    cam: { target: [ST.kinds, 0.4, 0.6], az: -6, el: 46, dist: 44 }, lit: 'ev_statistic', look: {}, scene: 'kinds',
    fig: 'Twelve kinds of evidence',
  },
  {
    kicker: '3.A · the work evidence does', title: 'Evidence with a purpose', sub: 'to illustrate, clarify, set a mood, exemplify, associate or amplify',
    body: `
      <p class="lede">Writers choose evidence for a job. Ask of every piece: what is it doing here?</p>
      <p>Writers use evidence strategically and purposefully to <b>illustrate</b>, <b>clarify</b>, <b>set a mood</b>, <b>exemplify</b>, <b>associate</b>, or <b>amplify</b> a point. Strategically selected evidence does three things at once: it strengthens the validity and reasoning of the argument, it relates to an audience’s emotions and values, and it increases a writer’s credibility.</p>
      <p>Jacob Riis, arguing in 1890 that New York’s tenements were killing their tenants, uses three kinds of evidence in a few sentences:</p>
      ${q('In this block between Bayard, Park, Mulberry, and Baxter Streets, “the Bend” proper, the late Tenement House Commission counted 155 deaths of children in a specimen year (1882). Their per centage of the total mortality in the block was 68.28, while for the whole city the proportion was only 46.20. The infant mortality in any city or place as compared with the whole number of deaths is justly considered a good barometer of its general sanitary condition.', 'Jacob Riis, <i>How the Other Half Lives</i> (1890), ch. 5 (a footnote marker omitted)')}
      ${/* https://www.gutenberg.org/cache/epub/45502/pg45502.txt */ ''}
      <ul>
        <li><b>Statistics</b> amplify: 68.28 against 46.20 turns ‘many children die here’ into a measured, comparable excess.</li>
        <li>The source, a government commission, builds credibility: the numbers are not the writer’s guess.</li>
        <li>The third sentence is reasoning, not evidence: it tells the reader why child deaths measure a neighborhood’s health.</li>
      </ul>
      ${q('These figures speak for themselves, when it is shown that in the model tenement across the way at Nos. 48 and 50, where the same class of people live in greater swarms (161, according to the record), but under good management, and in decent quarters, the hearse called that year only twice, once for a baby.', 'Riis, ch. 5')}
      <p>The comparison is chosen with care: ‘the same class of people’, more crowded, in better buildings. It answers the reader who would blame the tenants, and it pins the cause on the housing. The hearse calling ‘only twice’ is a detail that sets a mood the statistics alone could not.</p>`,
    cam: { target: [ST.kinds + 1.7, 0.8, 0], az: 16, el: 26, dist: 26 }, lit: 'ev_expert', look: {}, scene: 'kinds',
    fig: 'What each kind is for',
  },
  {
    kicker: '4.A · sufficient evidence', title: 'Enough, and on the point', sub: 'relevant, specific, sufficient',
    body: `
      <p class="lede">An effective argument contains sufficient evidence; evidence is sufficient when its quantity and quality provide apt support for the argument.</p>
      <p>Quantity and quality both count. Three weak pieces do not add up to one strong one. Test each piece of evidence with four questions:</p>
      <ul>
        <li><b>Relevant</b>: does it bear on this claim, or on something next to it? In the figure, claim 2 is ‘${M.SAG.claim}’ One of its blocks (red) is ‘${M.SAG.weak}’ True, perhaps, but about money, not roads. A careful reader sets it aside, as the figure pulls it out, and the claim is left on too little: it sags, and the thesis tips with it.</li>
        <li><b>Specific</b>: does it name a time, a place, a number, a person? ‘Many students are tired’ is general; ‘in a survey of our ${M.SURVEY.n.toLocaleString('en-US')} students, ${Math.round(100 * M.SURVEY.under7)}% sleep under seven hours’ is specific.</li>
        <li><b>Accurate and credible</b>: is it true, and is its source in a position to know?</li>
        <li><b>Representative</b>: is it typical, or one striking case dressed up as a pattern? One crash is an anecdote, not a trend.</li>
      </ul>
      <p>The essay rubric (Row B) uses the same scale. Evidence that is ‘mostly general’ earns ${M.RUBRIC.general} point of ${M.RUBRIC.rowB}; ‘specific evidence to support all claims in a line of reasoning’ is needed for ${M.RUBRIC.specific} or ${M.RUBRIC.rowB}.</p>
      <p>Then a relevant, specific block slides in (blue), and claim 2 stands level again.</p>`,
    cam: { target: [ST.sag + 1, 2.6, 0], az: -18, el: 14, dist: 40 }, lit: 'weak', look: {}, scene: 'sag',
    fig: 'Pull out the irrelevant block',
  },
  {
    kicker: '3.B · the thesis', title: 'The thesis', sub: 'the main, overarching claim',
    body: `
      <p class="lede">A thesis is the main, overarching claim a writer is seeking to defend or prove by using reasoning supported by evidence.</p>
      <p>Every argument has a thesis, but not every argument states it in one sentence. A writer’s thesis is not necessarily a single sentence or an explicit statement and may require a thorough reading of the text to identify; when it is directly expressed, it is called a <b>thesis statement</b>.</p>
      <p>Henry David Thoreau’s ‘Civil Disobedience’ (1849) opens with a famous motto, but the motto is not quite his thesis:</p>
      ${q('I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” and when men are prepared for it, that will be the kind of government which they will have.', 'Henry David Thoreau, ‘Civil Disobedience’ (1849)')}
      ${/* https://www.gutenberg.org/cache/epub/71/pg71.txt */ ''}
      <p>A few paragraphs later he narrows it to what he will actually argue for:</p>
      ${q('But, to speak practically and as a citizen, unlike those who call themselves no-government men, I ask for, not at once no government, but <i>at once</i> a better government.', 'Thoreau')}
      <p>To find a thesis, ask: what does everything else in this text exist to prove? The thesis is often in the introduction, but it may come late, be spread over two sentences, or be implied. A thesis is also not the subject (government) or the topic (how much government we need); it is the writer’s position on it.</p>`,
    cam: { target: [ST.arch, 4.0, 0], az: 10, el: 8, dist: 38 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: 'The thesis rests on its claims',
  },
  {
    kicker: '3.B · previewing structure', title: 'A thesis that previews', sub: 'the claims to come, in order',
    body: `
      <p class="lede">A thesis statement may preview the line of reasoning of an argument: the claims to come, and their order.</p>
      <p>In the figure the thesis carries three ghost pillars before any claim exists: promises. Then the claims rise into them, first, then, finally.</p>
      <p>Mary Wollstonecraft tells her readers how her book will be built:</p>
      ${q('This discussion naturally divides the subject. I shall first consider women in the grand light of human creatures, who, in common with men, are placed on this earth to unfold their faculties; and afterwards I shall more particularly point out their peculiar designation.', 'Mary Wollstonecraft, <i>A Vindication of the Rights of Woman</i> (1792), Introduction')}
      ${/* https://www.gutenberg.org/cache/epub/3420/pg3420.txt */ ''}
      <p>John Stuart Mill does the same at the start of a chapter, and states his position in the same breath:</p>
      ${q('It is necessary to consider separately these two hypotheses, each of which has a distinct branch of the argument corresponding to it. We can never be sure that the opinion we are endeavouring to stifle is a false opinion; and if we were sure, stifling it would be an evil still.', 'John Stuart Mill, <i>On Liberty</i> (1859), ch. 2')}
      ${/* https://www.gutenberg.org/cache/epub/34901/pg34901.txt */ ''}
      <p>The two hypotheses are that the silenced opinion may be true, and that even if false, silencing it does harm. Each becomes a branch of the chapter.</p>
      <p>A preview is allowed, not required. The CED is explicit: this is not to say that a thesis statement must list the points of an argument, aspects to be analyzed, or specific evidence to be used. A thesis that only lists (‘This essay will discuss X, Y and Z’) previews without taking a position, and earns nothing.</p>`,
    cam: { target: [ST.preview, 3.0, 0], az: -10, el: 12, dist: 42 }, lit: 'pthesis', look: {}, scene: 'preview',
    fig: 'The thesis promises its claims',
  },
  {
    kicker: '4.B · a defensible thesis', title: 'A thesis that requires defense', sub: 'not a fact, not the prompt, not both sides',
    body: `
      <p class="lede">On every essay, Row A of the rubric is one point: a thesis that presents a defensible position in response to the prompt.</p>
      <p>The figure tries four would-be theses for one prompt, ‘${M.PROMPT}’ Only one needs claims under it:</p>
      <ul>
        ${M.THESES.map(t => `<li>‘${t.text}’ <i>${t.kind}</i>.</li>`).join('')}
      </ul>
      <p>The rubric’s decision rules name the ways to miss the point: the thesis only restates the prompt; it takes no position, or the position is vague or must be inferred; it states an obvious fact rather than making a claim that requires a defense; or it just says there are pros and cons.</p>
      <p>To write one that earns the point:</p>
      <ul>
        <li><b>Answer the question the prompt asks</b>, in your own words, with a side.</li>
        <li><b>Make it arguable</b>: a reasonable reader could disagree.</li>
        <li><b>Add a reason</b> (‘because …’) if you can. A thesis may establish a line of reasoning, but it needn’t do so to earn the point.</li>
        <li><b>Place it where a reader will find it</b>. It may be anywhere, and may be more than one sentence if the sentences are close together, but the end of the introduction is the safe place.</li>
      </ul>
      <p>A thesis can be complex without sitting on the fence: ‘Later start times help most students, but only if bus routes are redrawn to match’ takes a position and qualifies it.</p>`,
    cam: { target: [ST.defend, 4.2, 0], az: -10, el: 12, dist: 44 }, lit: 'candidate', look: {}, scene: 'defend',
    fig: 'Only one needs holding up',
  },
  {
    kicker: '4.A · claim, evidence, commentary', title: 'The body paragraph', sub: 'claim, evidence and the commentary that joins them',
    body: `
      <p class="lede">Effective use of evidence uses commentary to establish a logical relationship between the evidence and the claim it supports.</p>
      <p>A body paragraph has three working parts, and the figure stacks them: the claim on top, the evidence below, and <b>commentary</b> (red) in between. Without commentary the claim floats over its evidence, unattached. Commentary is what ties them.</p>
      <ol class="passage">
        <li><b>Claim.</b> ${M.PARA.claim}</li>
        <li><b>Evidence.</b> ${M.PARA.evidence} (a hypothetical district)</li>
        <li><b>Commentary.</b> ${M.PARA.commentary}</li>
      </ol>
      <p>Commentary is not a summary of the evidence (‘This shows that crashes went down’). It answers <i>so what</i>: why this evidence proves this claim, what it rules out, what the reader should now believe. A useful test: cover the evidence; if the remaining sentence still explains something the evidence alone did not say, it is commentary.</p>
      <p>Row B scores this directly. A response that ‘summarizes the evidence but does not explain how the evidence supports the argument’ earns ${M.RUBRIC.general} point; one that ‘consistently explains how the evidence supports a line of reasoning’ earns ${M.RUBRIC.rowB}.</p>
      <p>A rough ratio for a body paragraph: one claim, one or two pieces of evidence, and at least as much commentary as evidence.</p>`,
    cam: { target: [ST.para, 2.4, 0], az: -14, el: 12, dist: 30 }, lit: 'commentary', look: {}, scene: 'para',
    fig: 'Commentary ties evidence to claim',
  },
  {
    kicker: '4.A · using sources', title: 'Sources, embedded and cited', sub: 'quote, paraphrase, summarize; attribute every one',
    body: `
      <p class="lede">Writers relate source material to their own argument by syntactically embedding quoted, paraphrased, or summarized information from one or more sources into their own ideas.</p>
      <p>In the figure, three hypothetical sources each send a thread (red) into the argument, and each thread ends in a citation. Three ways to bring a source in:</p>
      <ul>
        <li><b>Quotation</b>: the source’s exact words, inside your sentence: Crash records show that the change ‘coincided with a decline’ (Source A).</li>
        <li><b>Paraphrase</b>: one passage restated in your words, about as long as the original.</li>
        <li><b>Summary</b>: the source’s main point, much shorter.</li>
      </ul>
      <p>Whichever you use, writers introduce source material by using commentary to properly integrate it into their line of reasoning, and must acknowledge words, ideas, images, texts, and other intellectual property of others through <b>attribution</b>, citation, or reference.</p>
      <p>Choosing among sources (the synthesis essay, Chapter 5, works this out in full):</p>
      <ul>
        <li>Some sources are more reliable or credible than others. Ask who wrote it, what they know, and what they stand to gain.</li>
        <li>A <b>position</b> and a <b>perspective</b> are different. Two sources may take the same position from different perspectives: a traffic-safety researcher and a parent who drives a bus can both favor later start times for different reasons.</li>
        <li>The strongest arguments recognize the biases and limitations of their material and account for them. The degree to which a source does or does not consider other positions reflects the degree to which it is biased.</li>
        <li><b>Synthesis</b> requires consideration, explanation and integration of others’ arguments into one’s own: select the most relevant information and combine apt, specific source material as part of your argument, not a tour of the sources one by one.</li>
      </ul>`,
    cam: { target: [ST.sources, 1.6, 0], az: -8, el: 22, dist: 42 }, lit: 'cite', look: {}, scene: 'sources',
    fig: 'Every source threaded and tagged',
  },
  {
    kicker: '3.C · qualifying a claim', title: 'Qualifying with modifiers', sub: 'trimming a claim to what the evidence can bear',
    body: `
      <p class="lede">Because arguments are usually part of ongoing discourse, effective arguments often avoid expressing claims, reasoning, and evidence in absolute terms.</p>
      <p>A lack of understanding of the complexities of a subject or an issue can lead to <b>oversimplification</b> or <b>generalizations</b>. In the figure, the claim ‘${M.QUALIFY.absolute}’ reaches past its support on both sides, and the overreach (red) droops. Modifiers trim it to what the pillars can hold: ‘${M.QUALIFY.qualified}’</p>
      <p>Writers may strategically use words, phrases, and clauses as <b>modifiers</b> to qualify or limit the scope of an argument:</p>
      <table class="data">
        <tr><th>words</th><td>${M.MODIFIERS.words.join(', ')}</td></tr>
        <tr><th>phrases</th><td>${M.MODIFIERS.phrases.join('; ')}</td></tr>
        <tr><th>clauses</th><td>${M.MODIFIERS.clauses.join('; ')}</td></tr>
      </table>
      <p>Thoreau, a few lines into ‘Civil Disobedience’, qualifies with precision:</p>
      ${q('Government is at best but an expedient; but most governments are usually, and all governments are sometimes, inexpedient.', 'Thoreau, ‘Civil Disobedience’ (1849)')}
      ${/* https://www.gutenberg.org/cache/epub/71/pg71.txt */ ''}
      <p>‘At best’, ‘most … usually’, ‘all … sometimes’: each modifier sets the size of the claim exactly. ‘All governments are inexpedient’ would be easy to refute; ‘all governments are sometimes inexpedient’ is hard to deny.</p>
      <p>Qualifying is not weakening. A qualified claim is one the writer can fully defend; an absolute one invites the single counterexample that topples it. Over-qualifying (‘it might perhaps sometimes be possible’) is the opposite failure: a claim too small to matter.</p>`,
    cam: { target: [ST.qualify, 3.6, 0], az: -10, el: 10, dist: 42 }, lit: 'overreach', look: {}, scene: 'qualify',
    fig: 'Trimmed to fit its support',
  },
  {
    kicker: '3.C · counterarguments', title: 'Counterargument, concession, rebuttal', sub: 'answering the other side',
    body: `
      <p class="lede">Writers enhance their credibility when they refute, rebut, or concede opposing arguments and contradictory evidence.</p>
      <p>A <b>counterargument</b> is an opposing claim, or evidence against yours. In the figure it pushes from the side (red). The writer can answer it three ways, and the CED defines each:</p>
      <ul>
        <li><b>Concede</b>: accept all or a portion of a competing position or claim as correct, agree that it is correct under a different set of circumstances, or acknowledge the limitations of one’s own argument. The figure gives up a piece.</li>
        <li><b>Rebut</b>: offer a contrasting perspective on an argument and its evidence, or provide alternative evidence, to propose that all or a portion of a competing claim is invalid. The figure braces.</li>
        <li><b>Refute</b>: demonstrate, using evidence, that all or a portion of a competing position or claim is invalid. A rebuttal answers; a refutation proves.</li>
      </ul>
      <p>Thomas Paine, arguing for American independence in 1776, does all three in two paragraphs:</p>
      ${q('I have heard it asserted by some, that as America hath flourished under her former connexion with Great-Britain, that the same connexion is necessary towards her future happiness, and will always have the same effect. Nothing can be more fallacious than this kind of argument. We may as well assert that because a child has thrived upon milk, that it is never to have meat, or that the first twenty years of our lives is to become a precedent for the next twenty.', 'Thomas Paine, <i>Common Sense</i> (1776)')}
      ${q('But she has protected us, say some. That she has engrossed us is true, and defended the continent at our expence as well as her own is admitted, and she would have defended Turkey from the same motive, viz. the sake of trade and dominion.', 'Paine')}
      ${/* https://www.gutenberg.org/cache/epub/147/pg147.txt */ ''}
      <p>‘I have heard it asserted by some’ and ‘say some’ introduce the counterarguments; ‘Nothing can be more fallacious’ and the milk-and-meat analogy rebut the first. ‘Is true … is admitted’ concedes the fact of protection, and the turn (‘from the same motive’) rebuts what it was taken to prove: Britain protected her trade, not America.</p>
      <p>Transitions may be used to introduce counterarguments: <i>some argue</i>, <i>critics claim</i>, <i>admittedly</i>, <i>granted</i>, <i>of course</i>, <i>it is true that</i>, followed by the turn: <i>but</i>, <i>yet</i>, <i>however</i>, <i>even so</i>. Not all arguments explicitly address a counterargument.</p>`,
    cam: { target: [ST.counter - 2.5, 3.0, 0], az: -12, el: 12, dist: 46 }, lit: 'push', look: {}, scene: 'counter',
    fig: 'A push, a piece given up, a brace',
  },
  {
    kicker: '4.C · qualifying your own claim', title: 'Conceding in your own writing', sub: 'granting a point, then turning it',
    body: `
      <p class="lede">The exam asks you to qualify a claim using modifiers, counterarguments, or alternative perspectives. The most useful sentence shape for it is the concession followed by a turn.</p>
      <p>Dwight Eisenhower’s farewell address (1961) concedes and turns in two short sentences, about a defense industry he had helped build:</p>
      ${q('We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.', 'Dwight D. Eisenhower, Farewell Address, January 17, 1961')}
      ${q('In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.', 'Eisenhower')}
      ${/* https://www.presidency.ucsb.edu/documents/farewell-radio-and-television-address-the-american-people */ ''}
      <p>The concession (‘imperative need’) costs him nothing he needs: he never argued against having a defense industry. The turn (‘Yet’) carries his real claim. And the modifiers in the second sentence set its size: not all influence, but ‘unwarranted influence’; not only influence someone seeks, but ‘whether sought or unsought’.</p>
      <p>Three moves for your own essays:</p>
      <ul>
        <li><b>Concede, then turn</b>: <i>Although</i> early start times let students work afternoon jobs, <i>the</i> lost sleep costs more than the extra hours earn.</li>
        <li><b>Set conditions</b>: Later start times help most, <i>provided</i> bus routes are redrawn.</li>
        <li><b>Name a perspective</b>: <i>For a student who drives to school</i>, the change is a matter of safety, not comfort.</li>
      </ul>
      <p>In the figure the rebuttal (blue) braces the structure after the concession has been given up. A concession you cannot answer is not a concession; it is the other side’s win. Concede only what you can afford, and always turn.</p>`,
    cam: { target: [ST.counter - 4, 2.8, 0], az: 18, el: 10, dist: 36 }, lit: 'brace', look: {}, scene: 'counter',
    fig: 'Concede what you can afford, then brace',
  },
  {
    kicker: '3.C · alternative perspectives', title: 'An ongoing conversation', sub: 'evidence that supports, complements or contradicts',
    body: `
      <p class="lede">Effectively entering into an ongoing conversation about a subject means engaging the positions that have already been considered and argued about.</p>
      <p>Mill makes the case for knowing the other side better than most writers since:</p>
      ${q('He who knows only his own side of the case, knows little of that. His reasons may be good, and no one may have been able to refute them. But if he is equally unable to refute the reasons on the opposite side; if he does not so much as know what they are, he has no ground for preferring either opinion.', 'John Stuart Mill, <i>On Liberty</i> (1859), ch. 2')}
      ${/* https://www.gutenberg.org/cache/epub/34901/pg34901.txt */ ''}
      <p>Evidence and sources will either <b>support</b>, <b>complement</b>, or <b>contradict</b> a writer’s thesis. In the figure three new blocks arrive:</p>
      <ul>
        ${M.NEWEV.map(e => `<li><b>${e.name}</b>: ${e.text}.</li>`).join('')}
      </ul>
      <p>Support adds weight to a claim already made; a complement adds a new reason; a contradiction lands under the part of the thesis that claimed too much (red), and it droops. Consideration and use of new evidence may require revision of the thesis statement and/or changes to the line of reasoning. So ‘${M.REVISED.before}’ becomes ‘${M.REVISED.after}’</p>
      <p>An <b>alternative perspective</b> is a different way of seeing the issue (the bus driver’s, the coach’s, the night-shift parent’s), not only the opposite position. Naming one and showing where your claim still holds, or where it doesn’t, is a way to qualify a claim, and it is one of the moves the sophistication point (Row C) rewards: ‘identifying and exploring complexities or tensions’.</p>`,
    cam: { target: [ST.revise + 1.5, 3.0, 0], az: -14, el: 14, dist: 44 }, lit: 'rcontradict', look: {}, scene: 'revise',
    fig: 'New evidence, and a revised thesis',
  },
  {
    kicker: '3.A · reading questions', title: 'Reading questions on claims', sub: 'the claim, the evidence, and what it serves to do',
    body: `
      <p class="lede">About half of Section I is reading questions on two passages. Questions on claims and evidence come in a few recognizable shapes.</p>
      <ul>
        <li><b>Identify the claim</b>: ‘Which of the following best states the writer’s claim in lines 12–18?’ or ‘the writer’s position on …’. Pick the choice that states a position the passage defends, not one detail or the topic.</li>
        <li><b>The function of evidence</b>: ‘The example in the third paragraph serves primarily to …’. The answer names what the evidence does for a claim (illustrates, supports, refutes, qualifies), not only what it says.</li>
        <li><b>Kind of evidence</b>: ‘In lines 20–24 the writer relies chiefly on …’ (anecdote, statistics, expert testimony, analogy).</li>
        <li><b>The thesis and its preview</b>: ‘Which of the following best describes the overarching thesis?’ or ‘The first paragraph prepares the reader for …’.</li>
        <li><b>Qualification</b>: ‘The writer qualifies the claim in line 9 by …’, or ‘the phrase “at best” serves to …’ (limit, concede, acknowledge).</li>
        <li><b>Counterargument</b>: ‘In lines 30–35 the writer addresses the objection that …’; ‘the writer concedes that … but argues …’.</li>
      </ul>
      <p>Habits that help:</p>
      <ul>
        <li>Before reading the choices, say in your own words what the lines are doing in the argument.</li>
        <li>A choice can be true of the passage and still wrong for the question: it describes a different paragraph, or what the evidence says rather than what it does.</li>
        <li>Watch the verbs and the size. ‘Proves’, ‘always’, ‘rejects entirely’ are usually stronger than the passage; ‘suggests’, ‘acknowledges’, ‘qualifies’ often match a careful writer.</li>
      </ul>`,
    cam: { target: [ST.arch, 2.4, 0], az: 24, el: 22, dist: 44 }, lit: 'claims', look: {}, scene: 'arch',
    fig: 'Find each part and what it holds',
  },
  {
    kicker: '4.A · writing questions', title: 'Writing questions on evidence', sub: 'which evidence best supports the claim',
    body: `
      <p class="lede">Writing questions give you a student’s draft with numbered sentences and ask you to revise it as the writer intends. The claims-and-evidence ones are among the most common.</p>
      <ul>
        <li><b>Best supports</b>: ‘The writer wants to add evidence to support the claim in sentence 4. Which of the following best accomplishes this goal?’ The answer is specific and relevant to that claim, not the paper’s topic in general.</li>
        <li><b>Best establishes the position</b>: ‘Which version of sentence 3 best establishes the writer’s position on the main argument?’ Read the whole draft first: the right version states the claim the rest of the draft defends.</li>
        <li><b>Expand on a concession</b> or <b>introduce a counterargument</b>: the answer states the other side’s claim fairly, on the same issue.</li>
        <li><b>Qualify a claim</b>: the answer limits its scope with a modifier that the draft’s evidence justifies.</li>
      </ul>
      <p>In the figure, three choices are offered to the gap under a claim (red), ‘${M.SAG.claim}’:</p>
      <ul>
        ${M.CHOICES.map(c => `<li><b>${c.name}</b>: ‘${c.text}’</li>`).join('')}
      </ul>
      <p>The too-general block is on the topic but does not reach the claim: tired is not the same as unsafe. The off-the-claim block is about a different benefit. Only the third is about teen drivers and safety, and specific enough to count.</p>
      <p>The traps repeat: a choice that is true but off the claim; one that is relevant but vague; one that is vivid but unrepresentative; one that supports the opposite position; one that only repeats the claim in new words.</p>`,
    cam: { target: [ST.choose + 3, 2.8, 0], az: -12, el: 14, dist: 36 }, lit: 'fit', look: {}, scene: 'choose',
    fig: 'Which block fits the claim?',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kind = s => M.EVIDENCE[M.turn(s, 'kinds', N).k];
const evPlate = e => ({ text: `${e.name}: ${e.def}.`, facts: () => [['often used to', e.use], ['for example', e.eg]] });
export const PLATES = {
  evidence: { text: 'Evidence: what the claims stand on. Each kind has its own shape here; under these three claims, six pieces of six kinds.', facts: () => [['kinds here', M.ARCH.flat().map(k => M.EV[k].name.toLowerCase()).join(', ')]] },
  claims: { text: 'Claims: the reasons the thesis is true, each a position that needs its own defense. In an essay, often the topic sentence of a body paragraph.', facts: () => [['claims', `${M.ARCH.length}`], ['each on', '2 pieces of evidence']] },
  thesis: { text: 'The thesis: the main, overarching claim the whole argument exists to defend. It rests on the claims, not directly on the evidence.', facts: s => [['now', M.archStep(M.U(s, 'arch')) || 'coming down']] },
  claim1: { text: 'A claim: a position a reader could doubt. Without evidence it is only an opinion.', facts: s => [['now', M.pillarStep(M.U(s, 'pillar'))]] },
  support: { text: 'Its evidence: here statistics and an expert’s opinion. Evidence and/or reasoning are what defend a claim.', facts: () => [['kinds', 'statistics, expert opinion']] },
  kinds: { text: `The ${N} kinds of evidence the CED lists, one per tile. Each in turn rises.`, facts: s => [['now', kind(s).name], ['', kind(s).def]] },
  ...Object.fromEntries(M.EVIDENCE.map(e => [`ev_${e.key}`, evPlate(e)])),
  held: { text: 'Relevant evidence: it bears on the claim it stands under.', facts: () => [['claim', M.SAG.claim]] },
  weak: { text: 'Irrelevant evidence: perhaps true, but about something other than this claim. Taking it away changes nothing the claim needs, and shows what was really holding it up.', facts: () => [['it says', M.SAG.weak], ['the claim is about', 'road safety, not money']] },
  strong: { text: 'Relevant, specific evidence: about this claim, with a time, place or number. What the claim needed all along.', facts: () => [['sufficient', 'quantity and quality together']] },
  sagclaim: { text: 'Two claims under part of a thesis. A claim is only as level as its weakest support, and the thesis tips with it.', facts: s => [['now', M.sagStep(M.U(s, 'sag'))]] },
  pthesis: { text: 'A thesis that previews: its ghost pillars are the claims it promises, in the order it names them.', facts: () => [['order', M.PREVIEW.join(', ')], ['required?', 'no: a thesis may preview, not must']] },
  ppillars: { text: 'The claims, each rising into the place the thesis promised. The line of reasoning follows the preview.', facts: s => [['in place', `${M.previewU(M.U(s, 'preview')).filter(v => v > 0.9).length} of ${M.PREVIEW.length}`]] },
  prompt: { text: 'The prompt. A thesis must respond to it, in a position of its own, not restate it.', facts: () => [['prompt', M.PROMPT]] },
  dpillars: { text: 'Claims and evidence: only a defensible thesis needs them. A fact rests on the ground already.', facts: () => [['needed by', 'a position someone could dispute']] },
  candidate: { text: 'A would-be thesis, tested against Row A.', facts: s => { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return [['thesis', t.text], ['verdict', t.kind]]; } },
  pclaim: { text: 'The claim: the topic sentence, a position this paragraph will prove.', facts: () => [['', M.PARA.claim]] },
  pevidence: { text: 'The evidence: specific, relevant support (here a hypothetical district’s crash records).', facts: () => [['', M.PARA.evidence]] },
  commentary: { text: 'Commentary: the writer’s explanation of how and why the evidence proves the claim. Without it, the claim floats.', facts: () => [['', M.PARA.commentary]] },
  essay: { text: 'Your argument: the sources are used in it, not instead of it.', facts: () => [['sources cited', `${M.SOURCES.length}`]] },
  ...Object.fromEntries(M.SOURCES.map(sr => [`src${sr.key}`, { text: `${sr.name}: ${sr.what} (hypothetical).`, facts: () => [['brought in by', sr.mode], ['perspective', sr.perspective]] }])),
  cite: { text: 'Citation: every quotation, paraphrase or summary attributed to its source. In the synthesis essay, (Source A) or the source’s description.', facts: s => [['cited', `${Math.min(3, Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05))} of ${M.SOURCES.length}`]] },
  gap: { text: 'A claim missing one support, leaning toward the gap.', facts: () => [['claim', M.SAG.claim]] },
  ...Object.fromEntries(M.CHOICES.map(c => [c.key, { text: `${c.name}: ‘${c.text}’`, facts: () => [['does it fit?', c.key === 'fit' ? 'yes: on the claim and specific' : c.key === 'general' ? 'no: on the topic, too vague to reach the claim' : 'no: about another benefit']] }])),
  qpillars: { text: 'The support: two claims on their evidence. A claim may be as wide as this, and no wider.', facts: () => [['evidence', '4 pieces']] },
  qslab: { text: 'The qualified claim, trimmed by modifiers to what the evidence holds.', facts: () => [['qualified', M.QUALIFY.qualified]] },
  overreach: { text: 'The overreach: an absolute claim reaching past its support. One counterexample would bring it down.', facts: () => [['absolute', M.QUALIFY.absolute], ['trim with', M.MODIFIERS.words.slice(0, 5).join(', ')]] },
  cstruct: { text: 'An argument: two claims under a thesis.', facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  push: { text: 'A counterargument: an opposing claim, or contradictory evidence, pressing on the thesis.', facts: () => [['introduced by', 'some argue, critics claim, it is said']] },
  concede: { text: 'A concession: accepting part of the other side as correct, or correct in other circumstances, or admitting a limit of one’s own argument.', facts: () => [['signals', 'admittedly, granted, it is true that']] },
  brace: { text: 'A rebuttal: a contrasting perspective or alternative evidence that shows the competing claim, or part of it, invalid. With evidence that proves it, a refutation.', facts: () => [['signals', 'but, yet, however, even so']] },
  rthesis: { text: 'The thesis, before and after the new evidence.', facts: s => { const p = M.reviseU(M.U(s, 'revise')); return [['now', p.fix > 0.5 && p.back < 0.5 ? M.REVISED.after : M.REVISED.before]]; } },
  rcut: { text: 'What the thesis claimed too much: “every” high school. The contradicting evidence shows where it does not hold.', facts: () => [['before', M.REVISED.before], ['after', M.REVISED.after]] },
  ...Object.fromEntries(M.NEWEV.map(e => [`r${e.key}`, { text: `New evidence that ${e.name.toLowerCase()} the thesis.`, facts: () => [['', e.text]] }])),
};
