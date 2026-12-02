// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Exam facts are the CED's (Fall 2024) and the Question 1 rubric's (Fall 2019). The sample prompt, its
// six sources, every sample thesis, paragraph and the sample essay are written for Atlas and hypothetical; every number
// comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.EXAM, C = M.CHART, S = k => M.SOURCES.find(s => s.key === k);
// a quotation from the CED or the rubric, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
// an Atlas-written passage (a source, a sample paragraph), set off and labelled
const BQ = 'style="margin: 10px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 16px/1.45 var(--serif); color: var(--strong)"';
const ex = (t, label) => `<blockquote ${BQ}>${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${label}</span></blockquote>`;
const intro = s => `<i>Source ${s.key} (${s.short}). ${s.who[0].toUpperCase() + s.who.slice(1)}; ${s.where}.</i>`;
const chartTable = `<table class="data"><tr><th>average daily visitors</th>${C.cats.map(c => `<th>${c}</th>`).join('')}</tr><tr><td>before the closure</td>${C.before.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>during the closure</td>${C.during.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>change</td>${M.CH_DIFF.map((d, i) => `<td>+${M.n0(d)} (${M.pct(M.CH_PCT[i])})</td>`).join('')}</tr></table>`;
const rowB = `<table class="data"><tr><th>pts</th><th>evidence</th><th>commentary</th></tr>${M.ROWB.map(b => `<tr><td>${b.pts}</td><td>${b.evid}</td><td>${b.comm}</td></tr>`).join('')}</table>`;
const timeTable = `<table class="data"><tr><th>when</th><th>what</th><th>minutes</th></tr>${M.PLAN.map(p => `<tr><td>${p.when}</td><td>${p.name}</td><td>${p.min}</td></tr>`).join('')}</table>`;

// the six sources of Atlas's sample prompt (all hypothetical: invented people, a made-up town, invented numbers)
const TEXT = {
  A: 'I have sold hardware on Main Street for twenty-two years. My customers do not carry forty-pound bags of mulch three blocks to a parking garage. During the pilot closure, my sales fell by a fifth. The people strolling past with ice cream are pleasant to see, but they are not buying lumber. If the town makes the closure permanent, my customers will drive to the store by the highway, and they will not come back.',
  C: 'When a street closes to cars, restaurants and cafés gained the most in nearly every town I studied: their customers linger. Stores that sell bulky goods are another matter. Their customers need to load a car at the door, and in several towns those stores lost sales in the first year. The towns that kept them added short-term loading spaces on side streets and a carry-to-your-car service. A car-free street is not one decision but many.',
  D: 'Our drivers can serve a car-free Main Street. What we cannot do is carry a refrigerator two blocks from a legal space. If the town allows deliveries on Main Street before 10 a.m. and keeps loading zones on the side streets, our members will adjust their routes. Without those two things, deliveries will be slower and more expensive, and the shops will pay for it.',
  E: 'A photograph taken on a Saturday in July during the pilot: café tables in the roadway, people walking in the middle of the street, a bike rack, and a loading-zone sign at the corner of Elm Street.',
  F: 'I use a wheelchair, and for thirty years I have parked in front of the pharmacy on Main Street. During the pilot, the nearest accessible space was three blocks away, up the Elm Street hill. I am glad the street was lively. I could not get to it. If the town closes Main Street for good, it must keep accessible drop-off at each end and run a shuttle on market days. Otherwise a street “for people” will be a street for some people.',
};
const PROMPT = `${M.TOPICS[2].intro.replace(' …', '')}, turning them into space for people on foot and on bicycles. Supporters point to busier, safer streets; critics worry about shops, deliveries and residents who depend on cars.`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'The synthesis essay', sub: 'Question 1: six sources, your position',
    body: `
      <p class="lede">Question 1 hands you six sources on one debate and asks for your position on it. The sources are your evidence; the argument has to be yours.</p>
      <p>The figure is the essay in miniature. Six sources lie on the table as paper cards: four texts, one chart and one picture. Your <b>position</b> is the red pin. Each time you use a source to support it, a thread runs from that card to the pin. The rubric needs at least ${E.minSources} threads, and it needs each of them tied with your own explanation.</p>
      <p>The exam’s own description: six sources, ${E.visual} of them visual, at least one of those quantitative (a chart, a graph, a table), the text sources about ${E.words} words each. You must synthesize material from at least ${E.minSources}, and develop your own position. To <b>synthesize</b>, in the CED’s words, is to “combine different perspectives from sources to form a support of a coherent position.”</p>
      <p>The question is worth ${E.points} points, scored on three rows: Row A, the thesis (0–1); Row B, evidence and commentary (0–4); Row C, sophistication (0–1). The three essays together are ${Math.round(100 * E.weight)}% of the exam score.</p>
      <p>This chapter works through one Atlas-written prompt from first reading to a full essay, scored row by row: the prompt, the clock, reading and sorting the sources, a thesis, evidence with commentary, citing, a line of reasoning, a chart, sources that disagree, and the rubric’s three rows.</p>`,
    cam: { target: [ST.table + 0.6, 0.8, 0], az: -6, el: 36, dist: 56 }, lit: 'pin', look: {}, scene: 'table',
    fig: 'Six sources, one position',
  },
  {
    kicker: 'Q1 · the prompt', title: 'The prompt and its stable wording', sub: 'two slots change; everything else is the same every year',
    body: `
      <p class="lede">Every synthesis prompt is built from the same frame. Only two parts change: the subject introduction, and the specific subject you take a position on.</p>
      ${q(`[Subject introduction].<br>${M.STABLE[0]}<br>${M.STABLE[1]} [specific subject from the introduction].`, 'CED, stable prompt wording for Question 1')}
      <p>The CED’s own samples fill the slots with eminent domain (“develops your position on ${M.TOPICS[0].subject}”) and public libraries (“${M.TOPICS[1].subject}”). Beneath the frame, the prompt lists the same four tasks every year: a thesis with a defensible position; evidence from at least three sources, cited as Source A, Source B and so on, or by the description in parentheses; commentary explaining how the evidence supports your line of reasoning; and appropriate grammar and punctuation.</p>
      <p>Because the frame never changes, read it once now and spend your time on the slots. The second slot is your job: whatever follows “develops your position on” is what your thesis must answer. Here is Atlas’s sample prompt, which the rest of the chapter uses (it and its six sources are hypothetical):</p>
      ${ex(`${PROMPT}<br>${M.STABLE[0]} ${M.STABLE[1]} ${M.TOPICS[2].subject}.`, 'Atlas sample prompt')}
      <p>Notice what “develops your position on whether towns should close their main streets to cars” asks: a yes, a no, or a conditional yes or no, argued. It does not ask you to explain the debate.</p>`,
    cam: { target: [ST.prompt + 0.8, 5.6, 0], az: -8, el: 6, dist: 46 }, lit: 'slots', look: {}, scene: 'prompt',
    fig: 'The same frame, new slots',
  },
  {
    kicker: 'Q1 · the clock', title: 'Fifteen minutes to read, forty to write', sub: 'the reading period, and a plan for the essay',
    body: `
      <p class="lede">Section II is ${E.sectionMin / 60 | 0} hours ${E.sectionMin % 60} minutes for three essays, and that includes a ${E.readingMin}-minute <b>reading period</b>. The CED recommends about ${E.perEssay} minutes per essay.</p>
      <p>${E.readingMin} + ${E.essays} × ${E.perEssay} = ${E.readingMin + E.essays * E.perEssay} minutes: the section is exactly the reading period and three essays. Synthesis is the longest reading on the exam (four texts of about ${E.words} words, a chart and an image), so the reading period is the natural time to read its sources. The figure runs the section as one ribbon with a clock, and the plan for Question 1 beneath it:</p>
      ${timeTable}
      <p>This is Atlas’s suggested plan, not a rule; you manage your own time across the three essays. What it protects:</p>
      <ul>
        <li><b>Read with a pencil.</b> For each source, note its claim in a few words, its stance on the prompt, and one line or number you might use.</li>
        <li><b>Decide before you write.</b> Five minutes to choose a position and three reasons saves twenty minutes of an essay that changes its mind halfway.</li>
        <li><b>Reread for the rubric.</b> Did every body paragraph cite a source and explain it? Are at least three sources cited by letter or description?</li>
      </ul>
      <p>If time runs short, a finished paragraph with commentary is worth more than two more summaries.</p>`,
    cam: { target: [ST.timing, 1.2, 0.4], az: -4, el: 32, dist: 50 }, lit: 'plan', look: {}, scene: 'timing',
    fig: 'The section on one clock',
  },
  {
    kicker: 'Q1 · reading the sources', title: 'Six sources, read from the top', sub: 'the introductory line: who, where, and why',
    body: `
      <p class="lede">The prompt tells you to read “the introductory information for each source.” It is the first thing to read on every source, and the most underused.</p>
      <p>Each source opens with a line telling you who wrote or made it, where it appeared and when. That line is your evidence about the evidence. In the figure each card lifts in turn and its introductory line is read first. Atlas’s six (hypothetical):</p>
      <ul>${M.SOURCES.map(s => `<li>Source ${s.key} (${s.kind === 'text' ? 'text' : s.kind === 'chart' ? 'chart' : 'image'}): ${s.who}; ${s.where}.</li>`).join('')}</ul>
      <p>Read every one rhetorically: who is speaking, to whom, and with what interest in the outcome? The CED is direct about this.</p>
      <ul>
        <li>Some sources are more reliable or credible than others. A planner who studied many towns (Source C) knows more than one shop owner’s season (Source A); one owner knows her own shop better than anyone.</li>
        <li>The strongest arguments recognize and acknowledge the <b>biases and limitations</b> of their sources and account for them. The tourism office (Source E) wants the town to look good, and chose a summer Saturday; the Planning Office (Source B) ran the pilot it is reporting on.</li>
        <li>The degree to which a source considers other positions reflects its <b>bias</b>. Okafor (Source A) never mentions the visitors’ spending; Lin (Source C) weighs winners and losers.</li>
      </ul>
      <p>Bias is not a reason to throw a source out. It is a reason to say what it can and cannot show, which is a kind of commentary the rubric rewards.</p>
      ${ex(TEXT.A, intro(S('A')))}
      ${ex(TEXT.C, intro(S('C')))}
      ${ex(TEXT.D, intro(S('D')))}
      ${ex(TEXT.E, intro(S('E')))}
      ${ex(TEXT.F, intro(S('F')))}
      <p>Source B is a chart; its numbers are on the page about reading a quantitative source.</p>`,
    cam: { target: [ST.sources, 2.6, 0], az: -4, el: 8, dist: 60 }, lit: 'reading', look: {}, scene: 'sources',
    fig: 'Read the top line first',
  },
  {
    kicker: 'Q1 · sorting the sources', title: 'Supports, complicates, challenges', sub: 'where each source stands, and from where',
    body: `
      <p class="lede">Before you take a position, sort the sources against a tentative one. Evidence and sources will either support, complement, or contradict a thesis.</p>
      <p>Try the position “close Main Street.” In the figure the six cards slide into three piles:</p>
      <table class="data"><tr><th>pile</th><th>sources</th></tr>${['for', 'complicates', 'against'].map(st => `<tr><td>${M.STANCE[st]}</td><td>${M.SOURCES.filter(s => s.stance === st).map(s => `${s.key} (${s.short})`).join(', ')}</td></tr>`).join('')}</table>
      <p>The middle pile is the richest. Lin (Source C) and Hale (Source D) do not say yes or no; they say <i>yes, if</i>. Those conditions are where an essay finds something to say beyond “it is good” or “it is bad.”</p>
      <p>A <b>position</b> and a <b>perspective</b> are different. Okafor (Source A) and Abernathy (Source F) both challenge the closure, but from different perspectives: a shop owner worried about sales, and a resident who could not reach the street at all. Sources with the same position can give you two different reasons, and two different answers.</p>
      <p>The sorting also tests your tentative position. If the pile against you is heavier than you expected, change it: the CED notes that new evidence may require revising the thesis or the line of reasoning. An essay that enters the conversation engages the positions already argued, rather than ignoring the pile it disagrees with.</p>
      <p>There is no correct pile to argue from. A defensible essay can argue for closing, against it, or for closing with conditions, as long as the sources give it evidence.</p>`,
    cam: { target: [ST.sort, 0.4, 0.2], az: -4, el: 42, dist: 60 }, lit: 'sorted', look: {}, scene: 'sort',
    fig: 'Three piles',
  },
  {
    kicker: 'Q1 · rubric row A', title: 'Taking a position', sub: 'Row A, the thesis: one point',
    body: `
      <p class="lede">Row A gives one point for a thesis that “responds to the prompt with a thesis that presents a defensible position.” Most lost points here are lost the same three ways.</p>
      <p>The figure tries three intended theses on the same question. Only one makes the pin stand.</p>
      <ul>${M.THESES.map(t => `<li><i>${t.name}</i> (${t.pts} ${t.pts === 1 ? 'point' : 'points'}): “${t.text}”</li>`).join('')}</ul>
      <p>The rubric’s decision rules say a response does not earn the point if it:</p>
      <ul>
        <li>only restates the prompt;</li>
        <li>does not take a position, or the position is vague or must be inferred;</li>
        <li>equivocates or summarizes others’ arguments but not the student’s (“some people say it’s good, some people say it’s bad”);</li>
        <li>states an obvious fact rather than making a claim that requires a defense (“Millbrook closed Main Street for one summer.”).</li>
      </ul>
      <p>A <b>defensible</b> thesis is one a reasonable reader could disagree with, and one the sources give at least minimal evidence for. You need not cite that evidence in the thesis itself.</p>
      <p>The rubric’s other notes, worth knowing exactly:</p>
      <ul>
        <li>The thesis may be more than one sentence, if the sentences are close together, and it may be anywhere in the response. Put it at the end of the first paragraph anyway, where the reader looks.</li>
        <li>It may preview the line of reasoning, but it does not have to; a thesis need not list the points to come.</li>
        <li>The point is awarded for the thesis, whether or not the rest of the essay supports it.</li>
      </ul>
      <p>A qualified position (“close it, but only once …”) is still a position, and often a stronger one. A position with no side at all is not.</p>`,
    cam: { target: [ST.pin, 1.6, 0], az: -10, el: 24, dist: 30 }, lit: 'thesis', look: {}, scene: 'pin',
    fig: 'A pin that stands',
  },
  {
    kicker: 'Q1 · evidence and commentary', title: 'Evidence, not summary', sub: 'a source holds only when you tie it to your claim',
    body: `
      <p class="lede">A source is not an argument. It becomes evidence when you explain what it shows and why that supports your claim. That explanation is <b>commentary</b>.</p>
      <p>In the figure the thread from Source B hangs loose under the fallen claim: that is a summary. Then commentary (the red knot) ties it on, and the claim stands. The CED: effective use of evidence uses commentary to establish a logical relationship between the evidence and the claim it supports. Writers introduce source material by using commentary to integrate it into their line of reasoning.</p>
      ${ex('Source B is a chart from the Planning Office. It shows visitors on Main Street before and during the closure. On weekends, there were more visitors during the closure.', 'a student draft, summary (Atlas-written)')}
      ${ex(`The closure brought people downtown even on ordinary days: average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} (Source B), a ${M.pct(M.CH_PCT[0])} increase that festival weekends cannot explain. A street that draws more people on a Tuesday is a street more shops can live on.`, 'the same evidence with commentary (Atlas-written)')}
      <p>The second version does three things the first does not:</p>
      <ul>
        <li>It opens with <b>its own claim</b>, not the source: the reader knows why the number is there.</li>
        <li>It picks the <b>specific detail</b> that matters (weekdays, the percent), rather than describing the chart.</li>
        <li>It ends by saying <b>what the evidence means</b> for the argument.</li>
      </ul>
      <p>A useful test: cover the source sentence. If what is left says nothing, the paragraph is all summary. Synthesis, in the CED’s words, requires consideration, explanation, and integration of others’ arguments into one’s own argument.</p>`,
    cam: { target: [ST.threads, 2.4, 0], az: -6, el: 12, dist: 34 }, lit: 'commentary', look: {}, scene: 'threads',
    fig: 'Commentary ties the thread',
  },
  {
    kicker: 'Q1 · citing', title: 'Citing the sources', sub: 'Source C, or the description in parentheses',
    body: `
      <p class="lede">Every use of a source needs a citation, whether you quote it, paraphrase it, or summarize it. Writers must acknowledge the words, ideas, images and other work of others.</p>
      <p>The prompt allows two forms: “Sources may be cited as Source A, Source B, etc., or by using the description in parentheses.” The description is the label in parentheses on the source list, such as (Lin article). Either is fine; pick one and keep to it.</p>
      <p>Three ways to bring a source in, each still cited (the figure cycles through them):</p>
      <ul>${M.CITE.map(c => `<li><b>${c.name[0].toUpperCase() + c.name.slice(1)}</b>: ${c.ex}</li>`).join('')}</ul>
      <ul>
        <li><b>Quote</b> when the exact words matter: a striking phrase, or a claim you want to show the source really made. Keep quotations short and fit them into your own sentence.</li>
        <li><b>Paraphrase</b> when the idea matters more than the wording. It is still the source’s idea: cite it.</li>
        <li><b>Summarize</b> to set up a source in a clause, then spend your sentence on what it means.</li>
      </ul>
      <p>Name the speaker when it helps the argument: “Okafor, who has sold hardware on Main Street for twenty-two years, …” turns the introductory line into evidence of credibility. Citing a picture is the same: “the tourism office’s photograph (Source E) shows …”.</p>
      <p>The rubric counts sources for Row B, so make every one you use visible. A paraphrase with no citation is a source the reader cannot count.</p>`,
    cam: { target: [ST.cite + 0.6, 1.0, 0], az: -6, el: 22, dist: 38 }, lit: 'tag', look: {}, scene: 'cite',
    fig: 'Quote, paraphrase, summarize: cite',
  },
  {
    kicker: 'Q1 · line of reasoning', title: 'At least three sources, one line of reasoning', sub: 'claims that lead, step by step, to the thesis',
    body: `
      <p class="lede">Row B rewards a <b>line of reasoning</b>: a sequence of claims, each supported by evidence, that together lead to the thesis. Three sources is the minimum; the line is the goal.</p>
      <p>In the figure each claim is a stepping stone toward the thesis, and each is held up by threads from two sources. The count of sources reaches ${E.minSources} partway through; the line is not done until every claim is held. The sample essay’s plan:</p>
      <ol>${M.CLAIMS.map(c => `<li>${c.name[0].toUpperCase() + c.name.slice(1)}: Sources ${c.src.join(' and ')}.</li>`).join('')}</ol>
      <p>When synthesizing, writers draw on arguments from multiple sources, strategically select the most relevant information, and combine apt and specific source material as part of their own argument. That means:</p>
      <ul>
        <li><b>Organize by claim, not by source.</b> A paragraph per source (“Source A says … Source B says …”) is a tour of the sources. A paragraph per claim, with two sources in conversation, is synthesis.</li>
        <li><b>Use the sources together.</b> The figure’s second stone pairs a source that challenges the position (A) with one that answers it (C). Sources that agree, disagree, or qualify each other in the same paragraph are the clearest synthesis there is.</li>
        <li><b>Order the claims.</b> The plan moves from the case for closing, to its cost, to the conditions that answer the cost. Each claim needs the one before it.</li>
        <li><b>Use what you need.</b> All six sources are not required. Three used well beat six mentioned.</li>
      </ul>
      <p>Transitions carry the line: “More visitors do not mean every shop gains.” “The same is true of access.” Each one says how the next claim relates to the last.</p>`,
    cam: { target: [ST.line, 1.4, -0.8], az: -8, el: 32, dist: 60 }, lit: 'linereason', look: {}, scene: 'line',
    fig: 'Every stone held',
  },
  {
    kicker: 'Q1 · a quantitative source', title: 'Reading a chart', sub: 'what it measures, what it shows, and what it doesn’t',
    body: `
      <p class="lede">At least one source is quantitative: a chart, a graph or a table. Read it the way you read a text: who made it, what it claims, and what its numbers can and cannot support.</p>
      ${ex(chartTable, `<i>Source B (${S('B').short}). Adapted from a report by the Millbrook Office of Planning, which ran the summer pilot. Visitors were counted by sensors at both ends of Main Street.</i> (hypothetical)`)}
      <p>Read it in order:</p>
      <ul>
        <li><b>The title and the axis.</b> It counts <i>visitors</i>, people on the street. It does not measure sales, or who was spending.</li>
        <li><b>The comparison.</b> Before against during, for weekdays and weekends separately.</li>
        <li><b>Do the arithmetic.</b> Weekdays: ${M.n0(C.during[0])} − ${M.n0(C.before[0])} = ${M.n0(M.CH_DIFF[0])}, which is ${M.n0(M.CH_DIFF[0])} ÷ ${M.n0(C.before[0])} = ${M.pct(M.CH_PCT[0])}. Weekends: ${M.n0(C.during[1])} − ${M.n0(C.before[1])} = ${M.n0(M.CH_DIFF[1])}, or ${M.pct(M.CH_PCT[1])}. The weekend gain is larger in both people and percent, but it is not “double.”</li>
        <li><b>The limits.</b> One summer, from the office that ran the pilot. Summer may be busy anyway; the chart has no comparison street.</li>
      </ul>
      <p>Then use it as evidence, with commentary, and keep the claim inside what it shows:</p>
      ${ex(`Weekday visitors rose ${M.pct(M.CH_PCT[0])} during the closure (Source B), so the street drew people on ordinary days, not just weekends; whether those people spent money in every shop is a question the chart cannot answer, and Okafor’s falling sales suggest they did not.`, 'Atlas-written')}
      <p>Overclaiming a chart (“the closure doubled business”) is the most common way to misuse one. A correct small claim is better evidence than a wrong large one.</p>`,
    cam: { target: [ST.chart + 0.6, 3.4, 0], az: -4, el: 6, dist: 36 }, lit: 'diff', look: {}, scene: 'chart',
    fig: 'Before and during',
  },
  {
    kicker: 'Q1 · sources that disagree', title: 'Concession and rebuttal', sub: 'grant what is true, then answer the rest with a source',
    body: `
      <p class="lede">The sources will disagree, and the strongest essays use that. Writers enhance their credibility when they refute, rebut, or concede opposing arguments and contradictory evidence.</p>
      <p>The CED defines both moves:</p>
      <ul>
        <li>To <b>concede</b> is to accept all or part of a competing claim as correct, to agree it is correct under different circumstances, or to acknowledge the limits of your own argument.</li>
        <li>To <b>rebut</b> is to offer a contrasting perspective on an argument and its evidence, or to provide alternative evidence that shows all or part of the competing claim is invalid.</li>
      </ul>
      <p>In the figure Source A pushes against your claim and it tips. You concede part (the wedge: <i>for most shops</i>), and Source C pushes back. The claim stands again, narrower and steadier.</p>
      ${ex(`Okafor’s loss is real: her sales “fell by a fifth” during the pilot (Source A). But Lin found the same pattern elsewhere and the fix for it: towns that kept their bulky-goods stores “added short-term loading spaces on side streets” (Source C). The problem is not the closure but a closure without loading.`, 'Atlas-written: concede, then rebut with a source')}
      <p>Three things to notice:</p>
      <ul>
        <li>The concession is <b>specific</b> and cited, not a vague “some may disagree.”</li>
        <li>The rebuttal uses <b>another source</b>, so the two are in conversation: synthesis.</li>
        <li>The claim comes out <b>qualified</b>. Arguments are part of an ongoing discourse, so effective ones often avoid absolute terms; modifiers such as <i>most</i>, <i>often</i>, <i>only if</i> limit a claim to what the evidence supports.</li>
      </ul>`,
    cam: { target: [ST.counter, 2.6, 0], az: -6, el: 10, dist: 40 }, lit: 'concede', look: {}, scene: 'counter',
    fig: 'Concede, then rebut',
  },
  {
    kicker: 'Q1 · rubric row B', title: 'Row B, step by step', sub: 'evidence and commentary: 0 to 4 points',
    body: `
      <p class="lede">Row B is four of the six points. Each step up needs more sources and, above all, better commentary.</p>
      ${rowB}
      <p>Row B scores the whole essay; here one Atlas-written paragraph climbs the stair so you can see each step. (Writing with errors that interfere with communication cannot earn the fourth point.)</p>
      ${ex('Closing Main Street is a good idea because it makes the town better. A better town is good for everyone, so Millbrook should do it.', '0: restates the thesis; no sources')}
      ${ex('Source B is a chart about how many people visited Main Street before and during the closure. Source E is a photograph of the street with people and tables. These sources are about the closure.', '1: two sources, summarized')}
      ${ex('Source B shows that more people visited during the closure. Source C says restaurants did well. Source E shows people at tables. This proves that closing the street is good, because people like it.', '2: three sources; a simplistic explanation, no line of reasoning')}
      ${ex(`Closing Main Street brings people downtown. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), and the tourism photo shows tables and crowds in the roadway (Source E). Lin found that restaurants and cafés “gained the most” (Source C). More people on the street means more customers for the town’s businesses.`, '3: specific evidence from three sources for the claim; explains some of it')}
      ${ex(`Closing Main Street brings people downtown, and the kind of visit it brings matters. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), a ${M.pct(M.CH_PCT[0])} rise on ordinary days, not only on busy weekends. The tourism photo shows why: with the cars gone, the roadway becomes space to sit, and café tables fill it (Source E). That is where Lin found the gains, since restaurants and cafés “gained the most” (Source C) because their customers linger. The closure rewards the businesses people stay in, which is the case for closing the street, and also the first sign of who it may leave behind.`, '4: every piece of evidence explained, and the paragraph leads to the next claim')}
      <p>From 3 to 4 the evidence barely changes; the commentary does. The 3 ends on a generalization (“more customers for the town’s businesses”) that its own Source C contradicts. The 4 explains each detail and turns the paragraph toward the next claim.</p>`,
    cam: { target: [ST.stair, 2.6, 0], az: -18, el: 14, dist: 36 }, lit: 'climber', look: {}, scene: 'stair',
    fig: 'Row B, 0 to 4',
  },
  {
    kicker: 'Q1 · rubric row C', title: 'Sophistication', sub: 'Row C: one point for complexity that is part of the argument',
    body: `
      <p class="lede">Row C gives one point for “sophistication of thought and/or a complex understanding of the rhetorical situation.” It is earned by the argument as a whole, not by a phrase.</p>
      <p>The rubric’s decision rules for the synthesis essay list four ways to earn it:</p>
      <ol>${M.ROWC.map(r => `<li>${r[0].toUpperCase() + r.slice(1)}.</li>`).join('')}</ol>
      <p>The first two are the most reliable in a synthesis essay. In the figure, the position sits between two sources that pull against each other (more visitors, Source B; no way in, Source F), and the ring of a broader context widens around them: the question of who a public street is for.</p>
      <p>A response does <i>not</i> earn the point when it:</p>
      <ul>
        <li>attempts to contextualize, but predominantly with sweeping generalizations (“Throughout history, people have always loved walking”);</li>
        <li>only hints at or suggests other arguments;</li>
        <li>uses complicated sentences or vocabulary that do not enhance the argument.</li>
      </ul>
      <p>And the rubric’s note: the point is awarded only if the sophistication is part of the student’s argument, not merely a phrase or reference. One “however” in the conclusion is not a nuanced argument; a position built from the tension, and qualified by it in every paragraph, is.</p>
      <p>A lack of understanding of the complexities of an issue leads to oversimplification. Sophistication is the opposite: seeing that the visitors in Source B and the resident in Source F are both real, and arguing for a street that answers both. It is also <b>limitation</b>: saying what your best source cannot prove.</p>`,
    cam: { target: [ST.context, 1.4, 0.6], az: -6, el: 34, dist: 56 }, lit: 'tension', look: {}, scene: 'context',
    fig: 'The tension, in context',
  },
  {
    kicker: 'Q1 · a full essay', title: 'A sample essay, scored', sub: 'Atlas’s prompt, one essay, row by row',
    body: `
      <p class="lede">An Atlas-written essay on the Main Street prompt, about 450 words, the length a strong 40-minute response can reach. Then the score, row by row.</p>
      ${ex('Every town’s main street was built for a purpose, and for most of the last century that purpose was the car. Millbrook’s summer pilot suggests the street can serve more people with the cars gone. <u>The town should close Main Street to cars for good, but only if it builds in the access that deliveries and residents with disabilities need; without that, the closure trades one group of users for another.</u>', 'paragraph 1')}
      ${ex(`The strongest case for closing the street is that people come. During the pilot, average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} and weekend visitors from ${M.n0(C.before[1])} to ${M.n0(C.during[1])} (Source B), an increase of more than a third on weekends. The tourism office’s photograph shows what those numbers looked like: café tables in the roadway and a crowd on foot (Source E). Both sources come from offices that want the pilot to look good, and the photo was taken on a summer Saturday, the busiest day there is. But a count is still a count, and a ${M.pct(M.CH_PCT[0])} rise on ordinary weekdays means the street drew people who were not there before. A main street that more people visit is doing its job better.`, 'paragraph 2')}
      ${ex('More visitors do not mean every shop gains. Dana Okafor, who has sold hardware on Main Street for twenty-two years, writes that her sales “fell by a fifth” because her customers “do not carry forty-pound bags of mulch three blocks” (Source A). Her loss is real, and Priya Lin’s research confirms the pattern: restaurants and cafés “gained the most,” while stores selling bulky goods “lost sales in the first year” (Source C). Yet Lin also reports what fixed it: towns that kept such stores “added short-term loading spaces on side streets.” Okafor’s problem is not the closure itself but a closure without loading, and that is a problem the town can solve.', 'paragraph 3')}
      ${ex('The same is true of access. The delivery drivers’ association says its members “can serve a car-free Main Street” if deliveries are allowed “before 10 a.m.” and side-street loading zones stay (Source D). Ruth Abernathy, who uses a wheelchair, found the nearest accessible space “three blocks away, up the Elm Street hill”; she was glad the street was lively but “could not get to it” (Source F). Her warning, that a street “for people” can become “a street for some people,” names the real risk. Drop-off points at each end and a market-day shuttle are small costs next to the business a busy street brings.', 'paragraph 4')}
      ${ex('The question, then, is not whether cars or people own Main Street, but whether everyone can still reach it. Millbrook should close it, and should judge the closure by the people who could not come before: the shopper with a bag of mulch, the driver with a refrigerator, the woman in the wheelchair.', 'paragraph 5')}
      <table class="data"><tr><th>row</th><th>score</th><th>why</th></tr>
        <tr><td>A thesis</td><td>1 of 1</td><td>The underlined sentence takes a defensible, qualified position (close it, only with access) that the sources support and a reader could dispute. It is not a restatement and not “some say.”</td></tr>
        <tr><td>B evidence and commentary</td><td>4 of 4</td><td>All six sources are cited; at least three are required. Each body paragraph makes one claim, gives specific evidence (numbers, quoted phrases), and explains it. The claims form a line: people come; the gain is uneven, but fixable; access must be built in.</td></tr>
        <tr><td>C sophistication</td><td>1 of 1</td><td>It explores the tension across the sources throughout (visitors against access, Okafor against Lin), names the limits of its own best evidence (who made Sources B and E, and when), and situates the debate in a broader question: who a public street is for.</td></tr></table>
      <p>${M.EXAM.points} of ${M.EXAM.points}. Note what it does not do: it does not summarize the sources in order, it does not claim more than the chart shows, and it never leaves a quotation without a sentence about what it means.</p>`,
    cam: { target: [ST.table + 2.4, 1.4, 0], az: -8, el: 32, dist: 62 }, lit: 'score', look: { score: 1 }, scene: 'table',
    fig: 'Six of six',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const srcFacts = s => [['who', s.who], ['where', s.where], ['kind', s.kind], ['stance', M.STANCE[s.stance]], ['says', s.gist]];
export const PLATES = {
  tablesrc: { text: 'The six sources of Atlas’s sample prompt, all hypothetical: four texts, a chart (Source B) and a picture (Source E).', facts: () => [['texts', 'A, C, D, F'], ['visual', 'B (quantitative), E'], ['cite at least', `${E.minSources}`]] },
  pin: { text: 'Your position: the claim the essay defends. Every piece of evidence is tied to it.', facts: () => [['Row A', 'a defensible position, 1 point']] },
  threads6: { text: 'A thread for each source used as evidence. The rubric’s higher bands need specific evidence from at least three.', facts: s => [['threads', `${M.tableN(M.U(s, 'table'))} of ${M.SOURCES.length}`], ['needed', `${E.minSources}`]] },
  score: { text: 'The sample essay’s score, one cube per point.', facts: () => [['Row A', '1 of 1'], ['Row B', '4 of 4'], ['Row C', '1 of 1'], ['total', `${E.points} of ${E.points}`]] },
  sheet: { text: 'The stable wording: the frame of every synthesis prompt, the same each year.', facts: () => [['always', M.STABLE[0]], ['then', `${M.STABLE[1]} …`]] },
  slots: { text: 'The two slots that change: the subject introduction (blue), and the specific subject your position must answer (red).', facts: s => { const t = M.TOPICS[M.promptAt(s).k]; return [['now', t.from], ['position on', t.subject]]; } },
  section: { text: `Section II: ${E.sectionMin} minutes for three essays, including a ${E.readingMin}-minute reading period.`, facts: () => [['per essay', `about ${E.perEssay} minutes (CED)`], ['weight', `${Math.round(100 * E.weight)}% of the exam`]] },
  plan: { text: 'Atlas’s suggested plan for Question 1: read in the reading period, then a short plan, the body, and a reread.', facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: 'The clock, sweeping the section.', facts: s => { const m = M.timeMin(M.U(s, 'timing')); return [['minute', `${Math.floor(m)} of ${E.sectionMin}`], ['doing', M.planAt(m)]]; } },
  ...Object.fromEntries(M.SOURCES.map(s => [`src${s.key}`, { text: `Source ${s.key}, read from its introductory line (hypothetical).`, facts: () => srcFacts(s) }])),
  reading: { text: 'The introductory line: who made the source, where it appeared, and so what interest it may have.', facts: s => { const t = M.SOURCES[M.srcAt(s).k]; return [['source', t.key], ['who', t.who], ['where', t.where]]; } },
  trays: { text: 'Three piles against a tentative position: supports, complicates, challenges.', facts: () => ['for', 'complicates', 'against'].map(st => [M.STANCE[st], M.SOURCES.filter(s => s.stance === st).map(s => s.key).join(', ')]) },
  position2: { text: 'A tentative position to sort the sources against. It may change once they are sorted.', facts: () => [['position', 'close Main Street to cars']] },
  sorted: { text: 'The six sources, each placed by its stance. Sources A and F share a position from different perspectives.', facts: () => M.SOURCES.map(s => [`Source ${s.key}`, M.STANCE[s.stance]]) },
  board: { text: 'The question the prompt asks: whether towns should close their main streets to cars.', facts: () => [['answer it', 'yes, no, or yes/no with conditions']] },
  thesis: { text: 'The intended thesis. A restatement lies flat; “some say, others say” wavers between two places; a defensible position stands.', facts: s => { const t = M.THESES[M.pinAt(s).k]; return [['now', t.name], ['thesis', t.text], ['Row A', `${t.pts}`]]; } },
  srcB2: { text: 'Source B, the Planning Office chart, about to be used as evidence.', facts: () => srcFacts(S('B')) },
  claim: { text: 'Your claim: a reason for your position. It stands only when evidence is tied to it.', facts: () => [['claim', 'the closure brings people downtown']] },
  evthread: { text: 'The evidence. Summarized without commentary, it hangs loose: it is near the claim but does not hold it up.', facts: s => [['now', M.threadsU(M.U(s, 'threads')).tie < 0.5 ? 'summary' : 'tied with commentary']] },
  commentary: { text: 'Commentary: your explanation of what the evidence shows and why it supports the claim.', facts: () => [['CED', 'establishes a logical relationship between evidence and claim']] },
  sentence: { text: 'Your sentence: your own words carry the source’s.', facts: () => [['rule', 'every use of a source is cited']] },
  borrowed: { text: 'The part from the source: a quotation (exact words), a paraphrase (its idea in your words), or a summary (its main point, compressed).', facts: s => { const c = M.CITE[M.citeAt(s).k]; return [['now', c.name], ['example', c.ex]]; } },
  tag: { text: 'The citation: Source C, or the description in parentheses, (Lin article).', facts: s => [['now', M.CITE[M.citeAt(s).k].tag]] },
  cards6: { text: 'The six sources. A line of reasoning uses the ones it needs: at least three.', facts: s => [['cited so far', `${M.lineSources(M.U(s, 'line'))}`]] },
  linereason: { text: 'The line of reasoning: three claims, each leading to the next, each held by two sources.', facts: () => M.CLAIMS.map((c, i) => [`claim ${i + 1}`, `${c.name} (${c.src.join(', ')})`]) },
  thesis2: { text: 'The thesis the claims lead to.', facts: () => [['thesis', M.THESES[2].text]] },
  lineev: { text: 'The evidence threads, one source at a time.', facts: s => [['threads', `${M.lineShown(M.U(s, 'line'))} of ${M.LINE_N}`], ['sources', `${M.lineSources(M.U(s, 'line'))}`]] },
  chartbars: { text: `Source B (hypothetical): ${C.title.toLowerCase()}, before (blue) and during (red) the closure.`, facts: () => C.cats.map((c, i) => [c, `${M.n0(C.before[i])} → ${M.n0(C.during[i])}`]) },
  diff: { text: 'The difference, during minus before, and as a percent of before. It measures visitors, not sales.', facts: () => C.cats.map((c, i) => [c, `+${M.n0(M.CH_DIFF[i])} (${M.pct(M.CH_PCT[i])})`]) },
  claim2: { text: 'Your claim, tested by a source that disagrees.', facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  opposing: { text: 'Source A pushes back: a hardware owner whose sales fell during the pilot.', facts: () => srcFacts(S('A')) },
  concede: { text: 'The concession: grant the part that is true. The claim is narrowed to most shops, not every shop.', facts: () => [['CED', 'accept all or a portion of a competing claim']] },
  rebut: { text: 'The rebuttal: another source (Lin, Source C) answers the rest of the objection.', facts: () => [['CED', 'alternative evidence that part of the claim is invalid']] },
  stair: { text: 'Row B as a stair: each step a band of the rubric.', facts: () => M.ROWB.map(b => [`${b.pts}`, b.comm]) },
  climber: { text: 'A response, climbing as its evidence and commentary improve.', facts: s => { const b = M.ROWB[M.stairAt(s).k]; return [['points', `${b.pts}`], ['evidence', b.evid], ['commentary', b.comm]]; } },
  tension: { text: 'A tension across the sources: more visitors (Source B) against residents who cannot reach the street (Source F).', facts: () => [['Row C route', M.ROWC[0]]] },
  pin3: { text: 'Your position, held between the two sources and qualified by both.', facts: () => [['position', 'close it, with access built in']] },
  ctx: { text: 'The broader context: the debate as part of a larger question.', facts: () => [['Row C route', M.ROWC[1]]] },
};
