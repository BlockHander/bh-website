// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The passage is Roosevelt's own words (source in model.js); the
// prompt, theses, paragraphs and the sample essay are written for Atlas and the pages say so. Rubric wording is the
// College Board's scoring rubric for Question 2 (effective Fall 2019) and the CED (effective Fall 2024).
import * as M from './model.js';
import { ST } from './world.js';

const { EXAM, ROWS, SENT, CHOICES, MOVES, BODIES, THESES, CHAIN, BANDS, ESSAY, SCORE, TRAPS } = M;
// a quotation set off like an equation, with its source
const q = (t, who) => `<blockquote style="border-left: 1px solid var(--mid); margin: 0 0 14px; padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
// a student's (Atlas-written) writing, set as a draft
const draft = (t, who = 'written for Atlas') => `<div style="border: 1px dashed var(--faint); border-radius: 8px; padding: 10px 14px; margin: 0 0 14px; font: 16px/1.5 var(--serif); color: var(--strong)">${t}<br><span style="font: 11px var(--mono); color: var(--muted)">${who}</span></div>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const stable = M.PROMPT_STABLE.replace(/\[[^\]]+\]/g, m => `<i>${m}</i>`);
const tasks = `<ul>${M.PROMPT_TASKS.map(t => `<li>${t}</li>`).join('')}</ul>`;
const passage = `<ol class="passage">${SENT.map((s, i) => `<li${i && s.p !== SENT[i - 1].p ? ' class="pp"' : ''}>${s.text}</li>`).join('')}</ol>`;
const prompt = `${q(`${M.BACKGROUND} ${M.TASK}`, 'a Question 2 prompt written for Atlas')}<p>In your response you should do the following:</p>${tasks}`;
const range = m => `${m.a}–${m.b}`;
const pts = n => `${n} ${n === 1 ? 'point' : 'points'}`;
const B = k => BANDS[k];
const pace = M.PACE.reduce((a, p) => a + p[1], 0);

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'The rhetorical analysis essay', sub: 'Question 2: what a writer does, and why',
    body: `
      <p class="lede">Question 2 hands you a passage of nonfiction, ${EXAM.words[0]} to ${EXAM.words[1]} words long, and asks what choices its writer made and why those choices work on the people the writer was addressing.</p>
      <p>The figure lays a whole passage on the table: the opening of Franklin D. Roosevelt’s first inaugural address, ${M.WORDS} words in ${SENT.length} sentences, one grey bar for each stretch of a line. A reader’s highlighter lights one choice at a time in red. Then two blue threads run from it, one to the writer’s purpose and one to the audience.</p>
      <p>A <b>rhetorical analysis</b> is an essay about those threads. Highlighting is only where it starts. The points come from explaining how each choice serves the writer’s purpose with that audience.</p>
      ${tbl(['row', 'scores', 'points'], ROWS.map(r => [r.key, r.name.toLowerCase(), `0–${r.max}`]))}
      <p>The essay is worth ${EXAM.points} points. The three essays of Section II share ${EXAM.section}, including a ${EXAM.reading}-minute reading period, and make up ${EXAM.weight}% of the exam score. About ${EXAM.minutes} minutes per essay is the recommended pace.</p>
      <p>This chapter follows the essay in the order you write it: the prompt, the situation, the choices, a thesis, a plan, evidence and commentary, each rubric row, and a full sample essay on the Roosevelt passage, scored row by row. It puts to work the skills of Chapters 1 to 4: the rhetorical situation, introductions and conclusions, claims and theses, the line of reasoning and commentary, and style.</p>`,
    cam: { target: [ST.strip + 3.2, 0.6, 0.4], az: -12, el: 44, dist: 64 }, lit: 'choice', look: {}, scene: 'strip',
    fig: 'A choice, and what it is for',
  },
  {
    kicker: 'Q2 · the prompt', title: 'The prompt', sub: 'stable wording, and the line before it',
    body: `
      <p class="lede">Every Question 2 prompt uses the same words. Only the parts in brackets change from year to year.</p>
      ${q(`<i>[Background on the rhetorical situation].</i> ${stable}`, 'stable prompt wording, AP English Language CED')}
      <p>Under it come five tasks, the same every year:</p>
      ${tasks}
      <p>The line before “Read the passage carefully” is the <b>background</b>: a sentence or two on who wrote the passage, when, for whom, and on what occasion. Treat it as evidence. It hands you the rhetorical situation before you read a word of the passage, and you are expected to use it. Here is a prompt for this chapter’s passage:</p>
      ${q(`${M.BACKGROUND} ${M.TASK}`, 'a Question 2 prompt written for Atlas')}
      ${tbl(['from the background', ''], M.FACTS.map(f => [f.name, f.val]))}
      <p>Read the end of the task sentence closely too. “To convey his message about the crisis” tells you what every choice has to be tied to. Some prompts name the message outright, as the CED’s sample does: “to convey her message that perseverance can make a difference.” A thesis that only repeats that phrase restates the prompt. Yours has to say how the writer gets there.</p>
      <p>One way to spend the ${pace} minutes:</p>
      ${tbl(['step', 'minutes'], M.PACE.map(p => [p[0], p[1]]))}
      <p>The figure lights the background line in red. Its four facts lift off the card one at a time and settle on the board of the rhetorical situation.</p>`,
    cam: { target: [ST.prompt + 1.2, 0.4, 0.2], az: -6, el: 50, dist: 46 }, lit: 'background', look: {}, scene: 'prompt',
    fig: 'The background line, read as evidence',
  },
  {
    kicker: 'Q2 · the rhetorical situation', title: 'Reading for the situation', sub: 'exigence, audience, purpose, context',
    body: `
      <p class="lede">Before you look for choices, read the passage once for its situation. A choice can only be explained against it.</p>
      <p>The <b>rhetorical situation</b> of a text is its exigence, purpose, audience, writer, context and message, taken together.</p>
      <ul>
        <li>The <b>exigence</b> is what prompts the writer to write, and to write now.</li>
        <li>The <b>purpose</b> is what the writer hopes to accomplish. A text may have more than one.</li>
        <li>The <b>audience</b> has shared and individual beliefs, values, needs and backgrounds.</li>
        <li>The <b>context</b> is the time, place and occasion.</li>
      </ul>
      ${tbl(['', 'Roosevelt, 1933'], [['writer', M.SITUATION.writer], ['audience', M.SITUATION.audience], ['exigence', M.SITUATION.exigence], ['purpose', M.SITUATION.purpose], ['context', M.SITUATION.context]])}
      <p>Look for the purpose in the passage itself, not only in the prompt. Roosevelt states his twice. He is “convinced that you will again give that support to leadership” (sentence 7), and he ends: “This Nation asks for action, and action now” (sentence ${SENT.length}). Everything in between can be read as preparing that request.</p>
      <p>Then ask what this audience believes, fears and needs. Writers choose with that picture in mind. Roosevelt’s listeners had lost savings and jobs, distrusted the banks, and had heard leaders promise recovery before. They needed honesty before they could accept hope. That one sentence about the audience will explain almost every choice in the passage.</p>
      <p>In the figure the exigence rises in red from the ground of the context. The writer answers with a message, and when it reaches the audience the purpose appears above them in blue.</p>`,
    cam: { target: [ST.situation, 1.2, 0.2], az: -10, el: 26, dist: 44 }, lit: 'exigence', look: {}, scene: 'situation',
    fig: 'Who, to whom, why now',
  },
  {
    kicker: 'Q2 · choices', title: 'Choices, not devices', sub: 'name what the writer does, and why',
    body: `
      <p class="lede">A <b>rhetorical choice</b> is any decision a writer makes to reach an audience: what to include, in what order, in what words, and in what kind of sentence. Your essay says what the writer does, and why.</p>
      <ul>
        <li><b>Evidence and examples</b>: facts, anecdotes, a catalog of details, an allusion to a text the audience knows.</li>
        <li><b>Comparisons</b>: similes, metaphors, analogies and anecdotes, which work only if the audience shares and understands them.</li>
        <li><b>Diction and syntax</b>: word choice and sentence structure, which shape how the audience sees the writer.</li>
        <li><b>Methods of development</b>: narration, cause and effect, comparison and contrast, definition, description.</li>
        <li><b>Arrangement</b>: what comes first, what is held back, where the passage turns.</li>
      </ul>
      <p>The common mistake is device hunting: “Roosevelt uses anaphora, metaphor and pathos.” A label explains nothing on its own. The rubric’s description of a 1-point essay is one that mentions “rhetorical choices with little or no explanation.” Name a device if you know its name, but build your sentence on a verb that says what the writer does.</p>
      ${tbl(['sentence', 'Roosevelt…', 'a label, if you want one', 'why it works'], CHOICES.map(c => [c.n, c.name, c.device, c.why]))}
      <p>Verbs that describe choices: concedes, catalogs, contrasts, redefines, blames, alludes, delays, repeats, praises, mocks, warns, invites. Each one leads straight to a “why.”</p>
      <p>The figure runs the five choices in turn. Each highlight lifts a red tag naming what Roosevelt does, and the blue threads tie it to his purpose and his listeners.</p>`,
    cam: { target: [ST.strip + 1.6, 0.4, -0.6], az: -6, el: 52, dist: 50 }, lit: 'choice', look: {}, scene: 'strip',
    fig: 'Five choices, one at a time',
  },
  {
    kicker: 'Q2 · rubric row A', title: 'A thesis that analyzes choices', sub: 'Row A: one point, and what earns it',
    body: `
      <p class="lede">Row A is worth one point, for a response that “responds to the prompt with a defensible thesis that analyzes the writer’s rhetorical choices.”</p>
      <p>The rubric’s decision rules say a thesis does not earn the point if it:</p>
      <ul>
        <li>only restates the prompt;</li>
        <li>fails to address the rhetorical choices the writer makes;</li>
        <li>describes or repeats the passage rather than making a claim that requires a defense.</li>
      </ul>
      <p>And it is generous about everything else. The thesis may be more than one sentence, if the sentences are close together. It may appear anywhere in the essay. It needs to be defensible: the passage must hold at least some evidence that could support it. It does not have to preview the essay’s structure or list its points, and it earns the point even if the rest of the essay does not support it well.</p>
      ${tbl(['thesis (written for Atlas)', 'Row A'], [...THESES.map(t => [t.text, t.ok ? `1: ${t.why}` : `0: ${t.why}`]), ['Roosevelt uses ethos, pathos, and logos to convey his message.', '0: names categories, but not what Roosevelt does or why']])}
      <p>The thesis that earns the point does three things: it names what the writer does (admits losses, then moves the blame), it names the purpose those choices serve (trust, then support), and it names the audience (a frightened nation). A practical shape: <i>By [doing what], [the writer] [achieves what] with [whom].</i></p>
      <p>In the figure a thesis must rest on two posts, a choice and a purpose. The restatement rests on neither and drops. The summary reaches only the purpose and tips off. The analytic thesis spans both and stands.</p>`,
    cam: { target: [ST.thesis, 2.8, 0], az: -6, el: 14, dist: 40 }, lit: 'thesisplank', look: {}, scene: 'thesis',
    fig: 'A thesis rests on a choice and a purpose',
  },
  {
    kicker: 'Q2 · organization', title: 'Organizing the essay', sub: 'by the passage’s movement, or by choice',
    body: `
      <p class="lede">Two plans work well. Choose one before you write your first body paragraph.</p>
      <p><b>By the passage’s movement.</b> Follow the passage in order, one body paragraph for each stage, and explain why each step prepares the next. The Roosevelt passage moves in five stages:</p>
      ${tbl(['sentences', 'Roosevelt'], MOVES.map(m => [range(m), m.name]))}
      <p>This plan makes the line of reasoning visible, because the essay’s order mirrors the passage’s own. Transitions almost write themselves: “Having admitted the losses, Roosevelt next explains who caused them.”</p>
      <p><b>By choice.</b> Give each paragraph one choice and gather its instances from across the passage: ${BODIES.choice.map(b => `${b.name} (sentences ${b.s.join(', ')})`).join('; ')}. The rubric allows this; a response may trace “multiple instances of the same rhetorical choice if each instance further contributes to the argument, purpose, or message.” The risk is a list of devices with no line of reasoning between them. End each paragraph by connecting its choice to the next.</p>
      <p>Either way, each body paragraph makes a claim about a choice, supports it with evidence, and explains it with commentary. Use transitions to show how one claim leads to the next, not just that it comes next: “Having shown…”, “Only then…”, “That trust lets him…”, rather than “Secondly.”</p>
      <p>The figure ties three body paragraphs to the sentences they quote. Organized by movement, the threads run in order. Organized by choice, they fan out across the passage.</p>`,
    cam: { target: [ST.organize + 0.8, 0.6, 0], az: -4, el: 52, dist: 56 }, lit: 'bodies', look: {}, scene: 'organize',
    fig: 'Two plans for three paragraphs',
  },
  {
    kicker: 'Q2 · evidence', title: 'Evidence: short, embedded quotations', sub: 'a claim, and the words that prove it',
    body: `
      <p class="lede">In Question 2 your evidence is the passage’s own words. Quote briefly and build each quotation into your own sentence.</p>
      <ul>
        <li><b>Quote the words that carry the choice</b>: a few words, a phrase, at most a clause. Long quotations crowd out commentary, and commentary is where the points are.</li>
        <li><b>Embed</b> the quotation so it is part of your sentence’s grammar, as writers do when they work source material into their own ideas.</li>
        <li><b>Quote exactly.</b> Mark words you leave out with an ellipsis ( … ) and words you change with brackets [ ].</li>
        <li><b>Say where</b> if it helps your reader: “in sentence 10,” “in the second paragraph.”</li>
      </ul>
      ${draft('Roosevelt says this: “We are stricken by no plague of locusts.” This is a metaphor.', 'a dropped quotation (written for Atlas)')}
      ${draft('By insisting that the nation is “stricken by no plague of locusts,” Roosevelt rules out the idea that the Depression is a natural disaster, one his listeners could only wait out.', 'an embedded quotation (written for Atlas)')}
      <p>The first sentence stops at the quotation and adds a label. The second chooses ${M.EMBED_WORDS} words, keeps the sentence its own, and is already halfway to commentary.</p>
      <p>Specific evidence is evidence whose wording matters. The rubric’s 3- and 4-point essays “focus on the importance of specific words and details from the passage.” Quote “withered leaves” or “money changers,” not a whole paragraph, and then say why those words.</p>
      <p>In the figure a short red quotation drops into a gap in your sentence and the words close around it. A long one lands beside the sentence and stops it.</p>`,
    cam: { target: [ST.evidence, 0.8, -0.6], az: -8, el: 34, dist: 36 }, lit: 'embed', look: {}, scene: 'evidence',
    fig: 'A quotation inside your sentence',
  },
  {
    kicker: 'Q2 · commentary', title: 'Commentary', sub: 'choice, effect, purpose, audience',
    body: `
      <p class="lede"><b>Commentary</b> is your reasoning: it explains how a piece of evidence supports your claim, and why it matters to your line of reasoning. In rhetorical analysis that reasoning runs along four links.</p>
      ${tbl(['link', 'ask', 'Roosevelt'], CHAIN.map(c => [c.name, c.ask, c.ex]))}
      <p>Put together, the links make one sentence of analysis (written for Atlas):</p>
      ${draft('When Roosevelt insists that the nation is “stricken by no plague of locusts,” he rules out a disaster sent by nature, so that the crisis becomes a human failure that human action can repair: a hope his frightened, angry listeners can act on.')}
      <p>Weak commentary stops at the first link:</p>
      <ul>
        <li>“This shows that things were bad.” It repeats the quotation in other words.</li>
        <li>“This appeals to pathos.” It labels the effect without saying what feeling, in whom, to what end.</li>
        <li>“This makes the reader want to keep reading.” It fits any text ever written.</li>
      </ul>
      <p>Words that carry reasoning: <i>so that, because, which lets him, by …ing, in order to, only after</i>. If a sentence of yours could be moved to an essay about a different passage, it is not yet commentary on this one.</p>
      <p>In the figure a blue thread is drawn from the choice to its effect, to the purpose, and to the listeners. Each station asks its question as the thread arrives.</p>`,
    cam: { target: [ST.chain, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'cpurpose', look: {}, scene: 'chain',
    fig: 'Four links of commentary',
  },
  {
    kicker: 'Q2 · rubric row B', title: 'Row B: evidence and commentary', sub: 'four points, one paragraph improved band by band',
    body: `
      <p class="lede">Row B is worth up to ${ROWS[1].max} points, the most on the rubric. It scores the whole essay; here one paragraph stands in for it, rewritten up the bands (all written for Atlas).</p>
      ${tbl(['', 'evidence', 'commentary'], [['0', 'restates the thesis, repeats provided information, or is irrelevant', ''], ['1', 'mostly general', 'summarizes the evidence; does not explain how it supports the argument'], ['2', 'some specific, relevant evidence', 'explains some of it, but no line of reasoning, or a faulty one'], ['3', 'specific evidence for all claims in a line of reasoning', 'explains some of it; explains how at least one choice contributes to the purpose'], ['4', 'specific evidence for all claims in a line of reasoning', 'consistently explains it; explains how multiple choices contribute to the purpose']])}
      ${draft(B(0).text, `${pts(B(0).pts)}: no evidence, no choice`)}
      ${draft(B(1).text, `${pts(B(1).pts)}: summary and a label; the evidence is general`)}
      ${draft(B(2).text, `${pts(B(2).pts)}: specific quotations, but “pathos” and “emotional” explain little`)}
      ${draft(B(3).text, `${pts(B(3).pts)}: one choice tied to the purpose, in a line of reasoning`)}
      ${draft(B(4).text, `${pts(B(4).pts)}: the choice explained through its details and order, and linked to the next claim`)}
      <p>Two notes from the rubric. Writing with grammatical or mechanical errors that interfere with communication cannot earn the fourth point. And the fourth point needs multiple choices, but they may be several instances of the same choice, if each adds to the purpose.</p>
      <p>The figure builds the paragraph block by block: grey restatement, summary, red quotations, explanation, a blue tie to the purpose, a blue link onward. The red column counts the points.</p>`,
    cam: { target: [ST.bands - 0.4, 1.4, 0], az: -8, el: 26, dist: 40 }, lit: 'para', look: {}, scene: 'bands',
    fig: 'One paragraph, five bands',
  },
  {
    kicker: 'Q2 · rubric row C', title: 'Row C: sophistication', sub: 'complexity, context, and a vivid style',
    body: `
      <p class="lede">Row C is one point, for a response that “demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.”</p>
      <p>The rubric names three ways to earn it:</p>
      <ol>
        <li>explaining the significance or relevance of the writer’s rhetorical choices, given the rhetorical situation;</li>
        <li>explaining a purpose or function of the passage’s complexities or tensions;</li>
        <li>employing a style that is consistently vivid and persuasive.</li>
      </ol>
      <p>It does not go to an essay that only gestures. Sweeping openings (“Since the beginning of time…”) do not count. Neither do hints at other views (“While some may argue…”), choices examined one by one without their relationships, oversimplified complexities, or complicated language that does not help the analysis. The sophistication has to be part of the argument, not a phrase or a reference.</p>
      <p>The Roosevelt passage holds a real <b>tension</b>. He must admit “${M.TENSION.candor}” without feeding the fear he calls the nation’s true enemy. He resolves it with one claim, that the distress “comes from ${M.TENSION.hinge}”: the bad news is also good news, because a failure of people can be repaired by people. An essay that explains how the choices work together to hold that balance has done the first two things on the list.</p>
      <p>Wider context helps when it explains a choice. The excerpt prepares the request Roosevelt makes near the end of the address, for “${M.LATER.power}”. A listener who has accepted that the crisis is an emergency caused by people is ready to grant that power.</p>
      <p>Style is the hardest route to plan. Precise verbs and clear sentences that carry the analysis are worth more than borrowed vocabulary.</p>
      <p>In the figure candor and confidence hang from one beam. It rocks, then settles level on its hinge, lit red: “${M.TENSION.hinge}.”</p>`,
    cam: { target: [ST.tension, 2.4, 0], az: -6, el: 14, dist: 36 }, lit: 'fulcrum', look: {}, scene: 'tension',
    fig: 'A tension, held',
  },
  {
    kicker: 'Q2 · introduction and conclusion', title: 'Introduction and conclusion', sub: 'frame the analysis, then widen it',
    body: `
      <p class="lede">The introduction places the passage in its situation and states the thesis. The conclusion says why the choices mattered.</p>
      <p>An <b>introduction</b> introduces the subject and writer to the audience, may present the thesis, and may orient the reader with context. In Question 2 that means two or three sentences, not a paragraph of history:</p>
      <ol>
        <li>the situation, from the background and the passage: who, when, to whom, under what pressure;</li>
        <li>what made the task hard (here: the audience had heard promises before);</li>
        <li>the thesis.</li>
      </ol>
      <p>Skip openings that could start any essay: dictionary definitions, “Throughout history…”, “In this essay I will…”.</p>
      <p>A <b>conclusion</b> brings the argument to a unified end. It may explain the significance of the argument in a broader context, make connections, or explain implications. A summary of your body paragraphs adds nothing a reader has not just read. Use the conclusion to step back: what do the choices, together, accomplish, and why did this situation require them? That is often where a Row C idea is finished.</p>
      ${draft(ESSAY[0].text, 'the sample essay’s introduction (written for Atlas)')}
      <p>The sample’s introduction gives the date, the audience’s state and the difficulty in two sentences, then its thesis. Its conclusion, on the next pages, explains the tension the choices resolve.</p>
      <p>The figure lifts the sample essay’s paragraphs one at a time. The introduction and conclusion frame the body, and their threads reach back to the passage too.</p>`,
    cam: { target: [ST.essay + 1.4, 0.4, 0], az: -8, el: 48, dist: 58 }, lit: 'frame', look: {}, scene: 'essay',
    fig: 'The frame around the body',
  },
  {
    kicker: 'Q2 · the passage', title: 'The passage', sub: 'Roosevelt, 1933: a prompt, and the text',
    body: `
      <p class="lede">Here is a full Question 2 task for this chapter. The prompt is written for Atlas; the passage is the opening of Roosevelt’s first inaugural address, ${M.WORDS} words in ${M.PARAS} paragraphs, numbered by sentence.</p>
      ${prompt}
      ${passage}
      <p style="font: 12px var(--mono); color: var(--muted)">Franklin D. Roosevelt, First Inaugural Address, March 4, 1933, from Inaugural Addresses of the Presidents of the United States (Senate Document 101-10), via the Avalon Project, Yale Law School.</p>
      <p>Before you read the sample essay, try it yourself: read the passage twice, mark three choices, and write a thesis.</p>`,
    cam: { target: [ST.strip + 1.8, 0.2, 0], az: 0, el: 62, dist: 66 }, lit: 'choice', look: {}, scene: 'strip',
    fig: 'The passage, line by line',
  },
  {
    kicker: 'Q2 · a sample essay', title: 'A sample essay', sub: 'the Roosevelt passage, analyzed',
    body: `
      <p class="lede">A full response to the prompt on the previous page, written for Atlas: ${M.ESSAY_WORDS} words, an introduction, three body paragraphs that follow the passage’s movement, and a conclusion.</p>
      ${ESSAY.map(p => `<p style="font: 17px/1.5 var(--serif); color: var(--strong)">${p.text}</p>`).join('')}
      <p style="font: 11px var(--mono); color: var(--muted)">sample essay written for Atlas</p>
      <p>Notice what each body paragraph does first: it states a claim about what Roosevelt does (“begins by promising candor,” “turns to its cause,” “widens the blame into a moral lesson”). The quotations are short and inside the essay’s own sentences. Every paragraph ends by saying what the choice does for his purpose with his audience.</p>
      <p>In the figure each paragraph in turn lifts off the stack, and its threads run back to the sentences it quotes.</p>`,
    cam: { target: [ST.essay + 0.2, 0.4, 0], az: -4, el: 52, dist: 60 }, lit: 'body', look: {}, scene: 'essay',
    fig: 'Every quotation has a thread',
  },
  {
    kicker: 'Q2 · the sample scored', title: 'The sample, scored', sub: `row by row: ${SCORE.map(r => r.pts).join(' + ')} = ${M.TOTAL}`,
    body: `
      <p class="lede">The sample earns ${M.TOTAL} of ${EXAM.points} points. Here is why, row by row, in the rubric’s terms.</p>
      ${tbl(['row', 'points', 'why'], SCORE.map(r => [r.row, `${r.pts} of ${ROWS.find(x => x.key === r.row).max}`, r.why]))}
      <p><b>Row A.</b> The last sentence of the introduction names two choices (admitting the losses, moving their cause from nature to the bankers), their purpose (a crisis the audience “can correct”) and the response it seeks (support for “action, and action now”). It is defensible from the passage and does not restate the prompt.</p>
      <p><b>Row B.</b> Every claim has specific evidence: the ${M.LOSSES}-clause catalog of losses, the “plague of locusts,” the “money changers.” The commentary is consistent: each quotation is followed by what it does (“rules out” a natural disaster, “separates himself from the optimists”) and why that matters to this audience. The body paragraphs form a line of reasoning, because each one opens from the last (“Having admitted the damage…”, “Roosevelt then widens the blame…”). Multiple choices are explained, so the fourth point is earned.</p>
      <p><b>Row C.</b> The conclusion explains a tension in the passage, honesty against reassurance, and how the choices resolve it. The idea is not a closing flourish: the body paragraphs build it, from candor to blame to restoration.</p>
      <p>What would lower it? Replace the commentary with labels (“This is a metaphor”) and Row B drops to 1 or 2. Cut the conclusion’s tension and Row C is likely lost, though Rows A and B would still score.</p>
      <p>The figure drops the six points into their rows.</p>`,
    cam: { target: [ST.score + 0.4, 0.4, 0], az: -6, el: 46, dist: 42 }, lit: 'rowB', look: {}, scene: 'score',
    fig: 'Six points, row by row',
  },
  {
    kicker: 'Q2 · traps', title: 'Common traps', sub: 'and the fix for each',
    body: `
      <p class="lede">Most low scores on Question 2 come from a handful of habits. Each one looks like analysis and is not.</p>
      ${tbl(['trap', 'fix'], TRAPS.map(t => [t.name, t.fix]))}
      <ul>
        <li><b>Summary drift</b>: a paragraph that retells the passage in order (“Then he says…”) without saying what the retold part does. Start every body paragraph with a verb for the writer’s choice.</li>
        <li><b>Device hunting</b>: three paragraphs on three terms. Readers reward the function of a choice, not its name.</li>
        <li><b>The generic effect</b>: “makes the reader think,” “grabs attention,” “creates an emotional appeal.” Name the audience and what the choice makes them believe or do.</li>
        <li><b>The dropped quotation</b>: a sentence of the passage set down with nothing of yours around it. Embed a few words.</li>
        <li><b>The appeals essay</b>: one paragraph each on ethos, pathos and logos. The appeals are effects of choices, not a plan for the essay.</li>
        <li>Also: arguing whether the writer is right (Question 2 asks how the passage works, not whether you agree); ignoring the background line; and running out of time before the last paragraph. A finished essay with three short body paragraphs beats an unfinished one with a long first paragraph.</li>
      </ul>
      <p>The figure lays the line of reasoning as stepping stones from the passage to the thesis. One at a time a trap stone turns red and sinks.</p>`,
    cam: { target: [ST.traps, 0.6, 0], az: -6, el: 26, dist: 42 }, lit: 'trap', look: {}, scene: 'traps',
    fig: 'Stones that look like steps',
  },
];

// live state for plates: the beat each scene is on
const ch = s => CHOICES[M.beat(s, 'strip', CHOICES.length).k];
const band = s => BANDS[M.beat(s, 'bands', BANDS.length).k];
const th = s => THESES[M.beat(s, 'thesis', 3).k];
const ep = s => ESSAY[M.beat(s, 'essay', ESSAY.length).k];
const tr = s => TRAPS[M.beat(s, 'traps', TRAPS.length).k];

export const PLATES = {
  passage: { text: `The opening of Roosevelt’s first inaugural address: ${M.WORDS} words in ${SENT.length} sentences and ${M.PARAS} paragraphs, laid out line by line. Each grey bar is a stretch of one line of text.`, facts: () => [['delivered', 'March 4, 1933'], ['length', `${M.WORDS} words`], ['Question 2 passages', `${EXAM.words[0]}–${EXAM.words[1]} words`]] },
  choice: { text: 'The choice now highlighted: what Roosevelt does, and the words that do it.', facts: s => { const c = ch(s); return [['sentence', `${c.n}`], ['Roosevelt', c.name], ['the words', `“${c.quote}”`], ['why', c.why]]; } },
  purpose: { text: 'The purpose: what the writer hopes to accomplish. Every choice in your essay is tied to it.', facts: () => [['Roosevelt’s', M.SITUATION.purpose]] },
  audience: { text: 'The audience: the listeners whose beliefs, fears and needs the writer has in mind.', facts: () => [['Roosevelt’s', M.SITUATION.audience]] },
  promptcard: { text: 'The prompt card. The task sentence and the five bullet points are the same every year; the bracketed slots, the writer and the message, change.', facts: () => [['task', 'analyze the rhetorical choices'], ['changes', 'background, writer, message']] },
  background: { text: 'The background line: who, when, to whom and on what occasion. It is the rhetorical situation, handed to you before the passage.', facts: s => { const k = Math.min(M.FACTS.length - 1, Math.floor((M.U(s, 'prompt') - 0.06) / 0.16)); return M.FACTS.map((f, i) => [f.name, i <= k ? f.val : '…']); } },
  situationboard: { text: 'The rhetorical situation, filled in from the background before you read the passage.', facts: () => M.FACTS.map(f => [f.name, f.val]) },
  context: { text: 'The context: the time, place and occasion in which the text was written or delivered.', facts: () => [['Roosevelt', M.SITUATION.context]] },
  writer: { text: 'The writer: who is speaking, and from what position. Roosevelt speaks as a new president, on the day he takes office.', facts: () => [['Roosevelt', M.SITUATION.writer]] },
  exigence: { text: 'The exigence: what prompts the writer to write, and to write now.', facts: () => [['Roosevelt', M.SITUATION.exigence]] },
  crowd: { text: 'The audience: shared and individual beliefs, values, needs and backgrounds, which the writer’s choices answer.', facts: () => [['Roosevelt', M.SITUATION.audience]] },
  message: { text: 'The message: what the text says to its audience.', facts: () => [['Roosevelt', 'the crisis is real, human-made, and can be undone by action']] },
  aim: { text: 'The purpose: what the writer hopes the text will accomplish. A text may have more than one.', facts: () => [['Roosevelt', M.SITUATION.purpose]] },
  posts: { text: 'What a Row A thesis rests on: at least one rhetorical choice the writer makes, and the purpose or effect it serves.', facts: () => [['earns the point', 'a defensible thesis that analyzes the writer’s rhetorical choices']] },
  thesisplank: { text: 'The thesis now being tried against the rubric.', facts: s => { const t = th(s); return [['thesis', t.text], ['Row A', t.ok ? '1 point' : '0 points'], ['because it', t.why]]; } },
  movements: { text: 'The passage’s movement: five stages, in order. An essay can follow them, a paragraph per stage.', facts: () => MOVES.map(m => [`sentences ${range(m)}`, m.name]) },
  bodies: { text: 'Three body paragraphs and the sentences each one quotes.', facts: s => { const w = M.orgW(M.U(s, 'organize')), o = w < 0.5 ? BODIES.movement : BODIES.choice; return [['organized', w < 0.5 ? 'by movement' : 'by choice'], ...o.map((b, i) => [`paragraph ${i + 1}`, `${b.name}: sentences ${b.s.join(', ')}`])]; } },
  sentence: { text: 'Your sentence. Your words make the claim and the commentary; the quotation sits inside them.', facts: () => [['your words', 'the claim and the commentary'], ['the writer’s', 'a few, quoted exactly']] },
  embed: { text: 'A short quotation embedded in your sentence: only the words whose choice you will explain.', facts: () => [['quoted', `“${M.EMBED.quote}”`], ['from', `sentence ${M.EMBED.n}`], ['length', `${M.EMBED_WORDS} words`]] },
  blockquote: { text: 'A dropped quotation: a long stretch of the passage with nothing of yours around it. It takes space commentary needs.', facts: () => [['instead', 'quote a few words, and explain them']] },
  cchoice: { text: `${CHAIN[0].name}: ${CHAIN[0].ask}`, facts: () => [['Roosevelt', CHAIN[0].ex]] },
  ceffect: { text: `${CHAIN[1].name}: ${CHAIN[1].ask}`, facts: () => [['Roosevelt', CHAIN[1].ex]] },
  cpurpose: { text: `${CHAIN[2].name}: ${CHAIN[2].ask}`, facts: () => [['Roosevelt', CHAIN[2].ex]] },
  caudience: { text: `${CHAIN[3].name}: ${CHAIN[3].ask}`, facts: () => [['Roosevelt', CHAIN[3].ex]] },
  gauge: { text: 'Row B: evidence and commentary, scored 0 to 4 for the whole essay.', facts: s => [['this paragraph', pts(band(s).pts)]] },
  para: { text: 'The paragraph at the band now shown, built from what it contains.', facts: s => { const b = band(s); return [['band', pts(b.pts)], ['text', b.text]]; } },
  fulcrum: { text: `The hinge of the passage: the distress comes from “${M.TENSION.hinge}.” A crisis caused by people can be undone by people.`, facts: () => [['sentence', '13'], ['resolves', 'candor against confidence']] },
  beam: { text: 'The tension Roosevelt must hold: honest about the crisis, without feeding the fear.', facts: () => [['Row C', 'explain a purpose or function of the passage’s complexities or tensions']] },
  candor: { text: `Candor: “Only a foolish optimist can deny ${M.TENSION.candor}.”`, facts: () => [['sentence', '12'], ['also', 'the catalog of losses, sentence 10']] },
  confidence: { text: `Confidence: “${M.TENSION.hope}.”`, facts: () => [['sentence', '5'], ['also', '“This great Nation will endure,” sentence 4']] },
  essaystrip: { text: 'The passage, small: each thread from the essay ends on a sentence it quotes.', facts: s => [['now quoted', `sentences ${ep(s).s.join(', ')}`]] },
  frame: { text: 'The introduction and the conclusion: the situation and thesis at one end, the significance at the other.', facts: () => [['introduction', 'situation, difficulty, thesis'], ['conclusion', 'the tension the choices resolve']] },
  body: { text: 'The body paragraphs: one claim about one stage of the passage each, with its evidence and commentary.', facts: s => { const p = ep(s); return [['paragraph', p.key], ['quotes sentences', p.s.join(', ')]]; } },
  rowA: { text: 'Row A, thesis: 0 or 1.', facts: () => [['the sample', `${SCORE[0].pts}: ${SCORE[0].why}`]] },
  rowB: { text: 'Row B, evidence and commentary: 0 to 4.', facts: () => [['the sample', `${SCORE[1].pts}: ${SCORE[1].why}`]] },
  rowC: { text: 'Row C, sophistication: 0 or 1.', facts: () => [['the sample', `${SCORE[2].pts}: ${SCORE[2].why}`]] },
  path: { text: 'The line of reasoning: claims that lead, one by one, from the passage to the thesis.', facts: () => [['each step', 'a claim, its evidence, its commentary']] },
  trap: { text: 'A trap: a step that looks like analysis and isn’t.', facts: s => { const t = tr(s); return [['trap', t.name], ['fix', t.fix]]; } },
};
