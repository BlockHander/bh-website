// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from Project Gutenberg texts fetched for
// this chapter (URL beside each); prompts, theses, paragraphs and the sample essay are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

const bq = (t, who) => `<blockquote>${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
const row = k => M.ROWS.find(r => r.key === k);
const E = M.EXAM, P = M.PLAN;
// https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “Where I Lived, and What I Lived For”)
const THOREAU = "“Our life is frittered away by detail. … Simplify, simplify.”";
// https://www.gutenberg.org/cache/epub/2944/pg2944.txt (Essays, First Series, “Self-Reliance”)
const EMERSON = "“A foolish consistency is the hobgoblin of little minds.”";
const PROMPT_T = `In <i>Walden</i> (1854), Henry David Thoreau writes, ${THOREAU} ${M.STABLE} ${M.PROMPTS[0].subject}.`;
const PROMPT_E = `In “Self-Reliance” (1841), Ralph Waldo Emerson writes, ${EMERSON} ${M.STABLE} the value of consistency.`;
const rubric = `<table class="data"><tr><th>评分项</th><th>评分内容</th><th>分值</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>0–${r.max}</td></tr>`).join('')}<tr><td></td><td>总分</td><td>${M.MAX}</td></tr></table>`;
const bands = `<table class="data"><tr><th>分值</th><th>论据</th><th>评述</th></tr>${M.BANDS.map(b => `<tr><td>${b.pts}</td><td>${b.evidence}</td><td>${b.commentary}</td></tr>`).join('')}</table>`;
const planTable = `<table class="data"><tr><th>分钟</th><th>做什么</th></tr><tr><td>0–1</td><td>${M.planStep(0.5)}</td></tr><tr><td>1–2</td><td>${M.planStep(1.5)}</td></tr><tr><td>2–4</td><td>${M.planStep(3)}</td></tr><tr><td>4–${P[0].min}</td><td>${M.planStep(4.5)}</td></tr><tr><td>${P[0].min}–${P[0].min + P[1].min}</td><td>${M.planStep(20)}</td></tr><tr><td>${P[0].min + P[1].min}–${M.PLAN_MIN}</td><td>${M.planStep(38)}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "第 7 章", title: "论证论述文", sub: "第 3 题：一个立场，为之辩护",
    body: `
      <p class="lede">考试的最后一篇作文给你一个观点，问你怎么看。没有材料，也没有文章：论据来自你所知道的一切。</p>
      <p>这幅图就是整章内容的缩影。论证是一座建在题目地基上的建筑。<b>中心论点</b>（thesis）是屋顶：你的立场。它立在立柱上，这些立柱就是<b>分论点</b>（claim），每个主体段对应一根。每根立柱都立在一层<b>论据</b>（evidence）地基上。当反方论点向建筑施压时，反驳把它撑住，它经此考验更加稳固。</p>
      <p>第 3 题是第二部分（Section II）${E.essays} 篇作文中的一篇。第二部分共 2 小时 15 分钟（${E.minutes} 分钟，其中含 ${E.reading} 分钟阅读时间），占总成绩的 ${E.share}%。建议每篇作文用时约 ${E.per} 分钟。每篇作文满分 ${E.points} 分，按三个评分项（row）打分：</p>
      ${rubric}
      <p>本章按你写作的顺序展开：题目、题目中的关键词、立场、论据、计划、各个段落、反方论点，然后逐个评分项配合范例讲解，最后是一篇逐项评分的完整作文。</p>`,
    cam: { target: [ST.building - 3, 4.0, 0], az: -10, el: 10, dist: 62 }, lit: 'thesis', look: {}, scene: 'building',
    fig: "论证，搭建而成",
  },
  {
    kicker: "第 3 题 · 题目", title: "题目及其固定措辞", sub: "先是一个观点，然后是一句永远不变的话",
    body: `
      <p class="lede">第 3 题的每道题目都是同一种结构：一段引言，加上同一句任务语句，只是换了新的主题。</p>
      <p>引言可以是一句名言加一行关于作者的说明，也可以是一个概念，或某个议题的背景。CED 的样题引用了飞行家安妮·莫罗·林德伯格（Anne Morrow Lindbergh）的话，问的是探索未知的价值。随后是<b>固定措辞</b>，也就是每年都一样的那句话：</p>
      ${bq(`${M.STABLE} [specific subject from the introduction].`, "CED 固定题目措辞，第 3 题")}
      <p>方括号里的部分是<b>具体主题</b>。你的中心论点必须对它表明立场。图中把三个由 Atlas 编写的主题依次放进同一个位置：${M.PROMPTS.map(p => `<i>${p.subject}</i>`).join('; ')}。</p>
      <p>任务动词是 <i>argue your position</i>（论证你的立场），CED 把它定义为“Formulate a claim and support it with evidence.”。不是分析，也不是概述。题目并不要求你解释引文或作者的观点。你可以同意、反对，或持有附带限定的折中立场，但那必须是<i>你的</i>立场，并且要为之辩护。</p>
      <p>这道题考查四件事：持有站得住的立场的中心论点、支持你的推理思路的论据、解释论据如何支持它的评述，以及对修辞情境的理解。语法和标点只在错误妨碍理解时才计入。</p>`,
    cam: { target: [ST.prompt, 4.6, 0], az: -6, el: 6, dist: 52 }, lit: 'slot', look: {}, scene: 'prompt',
    fig: "一句话，换一个新主题",
  },
  {
    kicker: "第 3 题 · 读题", title: "读懂题目中的观点", sub: "主题、它的关键词与它的边界",
    body: `
      <p class="lede">Spend your first minute on the subject, not on the quotation’s author. Mark its key terms: the words your position has to define.</p>
      <p>Take an Atlas prompt built on a line from Thoreau:</p>
      ${bq(PROMPT_T, "一道 Atlas 题目；引文出自 Walden 中的 “Where I Lived, and What I Lived For”")}
      <p>The subject is <i>${M.PROMPTS[0].subject}</i>. Its key terms are <i>value</i> and <i>simplifying</i>. The figure lifts each one and opens it into the questions it raises:</p>
      <ul>
        <li><b>value</b>: ${M.OPEN.value.join(' ')} Value for the person simplifying, or for the people who depend on them?</li>
        <li><b>simplifying</b>: ${M.OPEN.simplifying.join(' ')} Cutting possessions, commitments, choices, distractions?</li>
      </ul>
      <p>Your answers to those questions are your position. A writer who decides that simplifying is valuable when it is chosen, and cuts what is habit rather than duty, already has a thesis and its limits.</p>
      <p>Then think about the <b>rhetorical situation</b>: you are writing for an educated reader who does not yet agree with you and who knows nothing about your life. That reader needs your terms defined and your evidence spelled out. Definition is itself a method of development: it relates the characteristics of an idea, often with examples.</p>`,
    cam: { target: [ST.terms, 3.2, 0], az: -4, el: 10, dist: 46 }, lit: 'terms', look: {}, scene: 'terms',
    fig: "展开关键词",
  },
  {
    kicker: "第 3 题 · 评分项 A", title: "站得住的立场", sub: "只取一方，并且需要为之辩护",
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
    fig: "只有立场才立得住",
  },
  {
    kicker: "第 3 题 · 寻找论据", title: "论据从哪里来", sub: "阅读、历史、时事、观察、亲身经历",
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
    fig: "五个论据抽屉",
  },
  {
    kicker: "第 3 题 · 具体的论据", title: "具体胜过笼统", sub: "一块稳固的地基，和一块开裂的地基",
    body: `
      <p class="lede">The rubric’s dividing line between a weak and a strong essay is the word <i>specific</i>.</p>
      <p>The figure puts the same claim on two footings under the same load, the reader’s doubt. One holds; one is hollow and cracks.</p>
      <table class="data cols"><tr><th>general (hollow)</th><th>specific (solid)</th></tr><tr><td>${M.SPEC.general}.</td><td>${M.SPEC.specific}.</td></tr></table>
      <p><b>General evidence</b> (“many people”, “throughout history”, “society today”) cannot be checked, so it cannot persuade. Row B’s 1-point band “tend[s] to focus on summary of evidence rather than specific details.” <b>Specific evidence</b> names a person, a place, a date, a number, a moment, a quoted phrase. The 3- and 4-point bands “focus on the importance of specific details to build an argument.”</p>
      <p>The Walden detail is real. Thoreau wrote that near the end of his first summer at the pond he was “seized and put into jail, because, as I have elsewhere related, I did not pay a tax to, or recognize the authority of, the state which buys and sells men, women, and children, like cattle at the door of its senate-house.”<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “The Village”) --></p>
      <p>To make evidence specific, ask four questions: who exactly? when? what happened, in one concrete detail? what number or words? One specific example, explained, outweighs three general ones listed. Accuracy matters too: a wrong date or a misattributed quotation weakens the footing you meant to build.</p>`,
    cam: { target: [ST.footing, 3.4, 0], az: -6, el: 10, dist: 42 }, lit: 'hollow', look: {}, scene: 'footing',
    fig: "同样的重量，两块地基",
  },
  {
    kicker: "第 3 题 · 计划", title: "五分钟的计划", sub: "动笔之前先理出推理思路",
    body: `
      <p class="lede">The recommended ${E.per} minutes split roughly into ${P.map(p => `${p.min} to ${p.name}`).join(', ')}. The five minutes of planning decide the score more than any others.</p>
      ${planTable}
      <p>The plan is a <b>line of reasoning</b>: claims in an order that builds toward the thesis. Writers “may express a claim and then develop a line of reasoning to justify the claim”, and “the sequence of paragraphs in a text reveals the argument’s line of reasoning”. Order claims so each one depends on, or goes further than, the one before: from a case that sets up the idea, to one that tests it, to one that extends it. The figure lays the thesis bar, three claim stones joined by the line, and one evidence chip under each.</p>
      <p>Choose a <b>method of development</b> that suits the thesis: cause-effect (simplifying causes …), comparison-contrast (Thoreau’s simplicity against Franklin’s), definition (what counts as simplifying), narration (one experience, reflected on).</p>
      <p>A line of reasoning with a flaw, such as a claim that does not follow or evidence that proves something else, “may render an argument specious or illogical”. Five minutes of planning is where that gets caught. Before you write, read your three claims in order: do they add up to the thesis, and does each have evidence?</p>`,
    cam: { target: [ST.plan + 1, 2.8, 0], az: -8, el: 16, dist: 54 }, lit: 'plan', look: {}, scene: 'plan',
    fig: "四十分钟，其中五分钟用来计划",
  },
  {
    kicker: "第 3 题 · 主体段", title: "主体段", sub: "分论点、具体的论据、评述",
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
    fig: "评述把两者连起来",
  },
  {
    kicker: "第 3 题 · 反方论点", title: "反方论点与反驳", sub: "让步、反驳、驳斥",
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
    fig: "被推，也被撑住",
  },
  {
    kicker: "第 3 题 · 限定中心论点", title: "带限定的中心论点", sub: "屋顶被修剪得与立柱相称",
    body: `
      <p class="lede">An absolute claim promises more than any forty-minute essay can hold up. Qualifying it makes it stronger, not weaker.</p>
      <p>The figure gives the roof an overhang (“always”, “everyone”) wider than its columns. It sags at the ends, where no evidence holds it. Trimmed with modifiers, it fits.</p>
      <table class="data"><tr><th>absolute</th><td>${M.QUAL.absolute}</td></tr><tr><th>qualified</th><td>${M.QUAL.qualified}</td></tr></table>
      <p>“Because arguments are usually part of ongoing discourse, effective arguments often avoid expressing claims, reasoning, and evidence in absolute terms”. Writers “use words, phrases, and clauses as <b>modifiers</b> to qualify or limit the scope of an argument”: <i>most</i>, <i>often</i>, <i>usually</i>, <i>for students</i>, <i>when …</i>, <i>unless …</i>, <i>only if …</i>.</p>
      <p>Qualify by scope (who, when, under what conditions), not by hedging every sentence. <i>Perhaps it may sometimes be possible</i> is not a qualification; it is a retreat. The qualified thesis above still takes a side and still needs a defense: it is a defensible position, and it tells the reader exactly where the essay’s claims will go.</p>
      <p>A thesis also stays open to revision. “Consideration and use of new evidence may require revision of the thesis statement and/or changes to the line of reasoning”. If your best evidence turns out to support a narrower claim, narrow the thesis to match, and leave yourself room in the introduction to do it.</p>`,
    cam: { target: [ST.trim, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'qthesis', look: {}, scene: 'trim',
    fig: "修剪到相称",
  },
  {
    kicker: "第 3 题 · 评分项 B", title: "论据与评述，0 到 4 分", sub: "五个档次",
    body: `
      <p class="lede">Row B 占六分中的四分，它要读整篇文章：论据、评述，以及两者能否构成一条推理思路。</p>
      ${bands}
      <p>图中把每个档次画成一座建筑。没有论据时，中心论点躺在地上。只有笼统的论据时，地基是空心的，柱身只是短桩。在 2 分档，有一个分论点写得好，其余的不行，所以屋顶倾斜。在 3 分档，每块地基都很稳固，但有一个分论点的评述不够。在 4 分档，每根立柱都到顶了。</p>
      <p>评分规则说明了各档次的区别：</p>
      <ul>
        <li><b>2 分</b>：具体的论据与宽泛的笼统之词混杂；解释过于简单、不准确或重复；只有一点写得好，而不是几点；分论点之间的联系没有解释，因此 “a line of reasoning is not clearly established.”</li>
        <li><b>3 分</b>：论据始终如一地支持分论点，论证按由多个支持性分论点构成的推理思路来组织，但评述可能没有把某些论据融入进来，或没能支持某个关键分论点。</li>
        <li><b>4 分</b>：同上，并且每个分论点的论据都 “clearly explained.”</li>
      </ul>
      <p>还有一条规则：语法或书写规范方面的错误妨碍了交流的作文，拿不到第四分。</p>`,
    cam: { target: [ST.bands, 2.0, 0], az: -4, el: 12, dist: 78 }, lit: 'marker', look: {}, scene: 'bands',
    fig: "Row B，逐档来看",
  },
  {
    kicker: "第 3 题 · 评分项 B", title: "一个段落，从 1 分到 4 分", sub: "一个样例段落，一步步改进",
    body: `
      <p class="lede">Row B 评的是整篇文章，而不是一个段落。但提高分数的做法是一段一段落实的。这里是一道 Atlas 题目上由 Atlas 编写的一个主体段，修改了三次。</p>
      ${bq(PROMPT_E, "一道 Atlas 题目；引文出自 “Self-Reliance”")}
      <p>中心论点（Thesis）：<i>Changing your mind is a strength when you stay consistent about how you decide, not about what you decided.</i></p>
      ${bq("Many inventors changed their ideas and became successful. People in history were not always consistent. This shows that consistency is not always good.", "类似 1 分档：笼统的论据，只有概述")}
      ${bq("The Wright brothers changed their minds. In 1901 their glider did not fly the way they expected, so they built a wind tunnel. This shows that changing your mind can lead to success. Many scientists also change their theories.", "类似 2 分档：有一些具体的论据，解释简单，还有一句笼统之词")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. Their inconsistency led to success.", "类似 3 分档：论据具体；评述单薄")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. What carried them was not loyalty to a plan but loyalty to a method: they were consistent about testing and inconsistent about results. Emerson’s “foolish” consistency is the second kind, holding a conclusion after the evidence has turned against it. The useful kind is a commitment to how you decide, which is why stubbornness is not the same as principle.", "类似 4 分档：论据具体，始终有解释，并与推理思路相连")}
      <p>每次修改只做一件事：先把笼统换成具体，再删掉概述，最后解释论据证明了什么，以及它如何推动中心论点向前。</p>`,
    cam: { target: [ST.bands + 9.15, 2.0, 0], az: -10, el: 12, dist: 40 }, lit: 'band4', look: {}, scene: 'bands',
    fig: "修改到顶",
  },
  {
    kicker: "第 3 题 · 评分项 C", title: "深度见解（Sophistication）", sub: "复杂性、语境，以及真正起作用的文风",
    body: `
      <p class="lede">Row C 是 1 分：“Demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.” 这是评分标准中最难拿的一分，评分规则列出了四种得分方式。</p>
      <ol>${M.ROUTES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>图中展示了前两种。论证的地基扩宽，成为一个<b>更大的语境</b>，其他立场在周围升起。接着，有两股拉力从相反的两侧作用在屋顶上，而它承受住了：这是一种<b>张力</b>（tension），被探讨而不是被忽略。</p>
      <p>规则自己举出的例子中，下面这些<i>得不到</i>这一分：</p>
      <ul>
        <li>作为语境提出的泛泛而谈：“In a world where …”、“Since the beginning of time …”；</li>
        <li>只是暗示还有别的论证：“While some may argue that …”、“Some people say …”；</li>
        <li>对论证没有增益的复杂句子或词汇。</li>
      </ul>
      <p>而且这一分 “awarded only if the sophistication of thought or complex understanding is part of the student’s argument, not merely a phrase or reference.” 结论里一句漂亮的话是不够的。要提前规划：选一个本身含有真实张力的中心论点（简朴使我们自由，然而有些责任无法舍弃），让每个主体段都去检验它，最后落在论证在题目之外意味着什么，或它在哪里不再成立。</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 18, dist: 52 }, lit: 'context', look: {}, scene: 'context',
    fig: "语境中的论证",
  },
  {
    kicker: "第 3 题 · 引言与结论", title: "引言与结论", sub: "在时间压力下，如何进，如何出",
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
    fig: "进入、贯穿、走出",
  },
  {
    kicker: "第 3 题 · 范文", title: "一篇完整的范文", sub: "关于梭罗的 “Simplify, simplify”",
    body: `
      <p class="lede">An Atlas-written essay of the kind a strong student can write in forty minutes, on the prompt from this chapter.</p>
      ${bq(PROMPT_T, "题目（由 Atlas 编写）")}
      <blockquote>
        <p>Thoreau went to Walden Pond to front what he called “only the essential facts of life,” and the advice he brought back, “Simplify, simplify,” sounds like a call to own less and do less. But the people who have simplified well did not end up with emptier lives; they ended up with fuller attention. Simplifying is worth it only when what we cut makes room for something that matters more, a test that many of our simplifications fail.</p>
        <p>Thoreau’s own experiment shows that simplicity was a means, not an end. He lived at the pond, by his own count, “two years and two months,” and then returned to town. Even in the woods he could not escape obligation: near the end of his first summer he was jailed for refusing to pay a tax to a state that, he wrote, “buys and sells men, women, and children.” Clearing away a hundred small details did not free him from the one large one; it let him see it. A man who needs little cannot easily be threatened with losing it, so his simple life made his refusal possible.</p>
        <p>Benjamin Franklin simplified the other way, by adding rather than removing, and his example shows that the test is purpose, not quantity. In his <i>Autobiography</i> he describes “a little book” with a page for each of thirteen virtues, ruled in red ink into a column for each day, and he gave “a week’s strict attention” to one virtue at a time. That is more detail, not less. Yet it simplified his days, because it turned a vague ambition, to be good, into one task a week. What makes an act simplifying is not how much it removes but whether it points attention at what matters.</p>
        <p>The same test explains why so many modern simplifications fail. Last spring I deleted every app on my phone except messages and a calendar, and for two weeks I felt lighter. Then I noticed I was spending the saved hours on the same feeds in a browser. I had cut the icons, not the habit, and nothing had filled the space. When I later quit one of my two clubs to take a weekend job my family needed, the cut held, because it had a purpose. Some will say that calm is valuable for its own sake. There is truth in that: rest is something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</p>
        <p>“Simplify, simplify” is half of an instruction. The other half, which Thoreau’s life supplies and his slogan leaves out, is <i>for the sake of what?</i> The question matters more now that simplicity is sold to us as another app or a tidier planner. Each promises less; the honest test is whether it gives us more of what we would choose to attend to.</p>
      </blockquote>
      <p>Its quotations are verbatim: Walden’s opening chapter, “Economy,” gives the two years and two months, and “The Village” the jailing; Franklin’s book of virtues and its weekly plan are in his <i>Autobiography</i>.<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt · https://www.gutenberg.org/cache/epub/20203/pg20203.txt --></p>`,
    cam: { target: [ST.essay + 0.5, 2.6, 0], az: 10, el: 14, dist: 48 }, lit: 'body', look: {}, scene: 'essay',
    fig: "一整篇文章",
  },
  {
    kicker: "第 3 题 · 给范文打分", title: "范文，逐个评分项打分", sub: "中心论点、论据与评述、高阶表现",
    body: `
      <p class="lede">这篇范文得到 ${M.SAMPLE_TOTAL} 分（满分 ${M.MAX}）。图中一次加上一个评分项的分数。</p>
      <p><b>Row A，${M.SAMPLE.A} / ${row('A').max}。</b>引言的最后一句选定了一个站得住的、带限定的立场：只有在被删去的东西为更重要的事腾出空间时，简化生活才值得（<i>only when</i>）。它不是复述，不是两边都讲，也不是显而易见的事实。通情达理的读者可以不同意。</p>
      <p><b>Row B，${M.SAMPLE.B} / ${row('B').max}。</b>每个分论点都有具体的论据：梭罗的两年零两个月和他在牢里的一夜（历史与阅读），富兰克林记录十三项美德的册子（阅读），删掉的应用和退出的社团（亲身经历）。评述始终在解释每个例子证明了什么（“a man who needs little cannot easily be threatened with losing it”；“not how much it removes but whether it points attention at what matters”）。这些分论点构成一条推理思路：简朴是手段（梭罗），检验标准是目的（富兰克林），这个检验标准能解释失败（亲身经历）。每一段的开头都与前一段相连。</p>
      <p><b>Row C，${M.SAMPLE.C} / ${row('C').max}。</b>这篇文章自始至终都在探讨一种张力，而不是只提一次：梭罗和富兰克林朝相反的方向简化，文章用一个检验标准把两者化解。它对一条真实的反对意见（为平静本身而平静）既让步又反驳，而不是只作暗示。结论把论证放进了更大的语境，即被当作商品出售的简朴，这是一种影响，而不是泛泛而谈。这种高阶表现是论证的一部分，而不是某一句话。</p>
      <p>会丢分的情况：去掉富兰克林那一段的评述，Row B 降到 3 分；把中心论点换成 “Simplifying has pros and cons”，Row A 是 0 分，不过 Row B 仍然会被评分；删掉让步和富兰克林的对比，Row C 就不太可能得分。</p>`,
    cam: { target: [ST.score, 3.0, 0], az: -6, el: 10, dist: 40 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "六分满分，逐个评分项",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bandFacts = b => () => [['points', `${b.pts} / 4`], ['evidence', b.evidence], ['commentary', b.commentary]];
const BP = Object.fromEntries(M.BANDS.map((b, i) => [`band${i}`, { text: `Row B 为 ${b.pts}：${b.pts === 0 ? "中心论点躺在地上；没有任何东西托住它" : b.pts === 1 ? "空心的地基，短桩似的柱身：论据笼统，只是概述" : b.pts === 2 ? "一个分论点写得好，其余的不行：屋顶倾斜" : b.pts === 3 ? "地基处处稳固，只有一个分论点的评述不足" : "每个分论点都立在具体的论据上，每根立柱都到顶"}。`, facts: bandFacts(b) }]));
const rowFacts = k => s => { const n = M.scoreN(M.U(s, 'score')), r = row(k); const before = k === 'A' ? 0 : k === 'B' ? M.SAMPLE.A : M.SAMPLE.A + M.SAMPLE.B; return [['row', `${r.key}: ${r.name}`], ['skills', r.skills], ["范文得分", `${Math.min(Math.max(n - before, 0), M.SAMPLE[k])} of ${r.max}`]]; };
export const PLATES = {
  ground: { text: "题目：它的具体主题是整个论证所立足的地基。在别处另起炉灶，文章就没有回应题目。", facts: () => [["固定措辞", `${M.STABLE} …`]] },
  evidence: { text: "论据：地基。具体的事实、例子、细节、经历，每一项都在某个分论点之下。", facts: () => [['kinds', "阅读、历史、时事、观察、亲身经历"]] },
  claims: { text: "分论点：立柱，每个主体段一根。每个分论点都是中心论点成立的一个理由，都需要自己的论据。", facts: () => [['typical', 'three']] },
  thesis: { text: "中心论点：屋顶，整篇文章所捍卫的立场。Row A 只要求它站得住，并且回应题目。", facts: () => [["Row A", `0–${row('A').max}`]] },
  counter: { text: "反方论点：反对中心论点的最强理由，从一侧向它施压。", facts: s => [['now', M.windStep(M.U(s, 'building'))]] },
  rebuttal: { text: "反驳：承认反对意见中属实的部分，回应其余部分，撑住中心论点。", facts: () => [['moves', "让步 · 反驳 · 驳斥"]] },
  sheet: { text: "题目：一段引言，然后是唯一的一句任务语句。", facts: () => [['task', "argue your position：提出分论点，并以论据支持"]] },
  pintro: { text: "引言每年都不一样：一句名言及其作者、一个概念，或某个议题的背景。", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].kind]] },
  stable: { text: "固定措辞，每道第 3 题的题目里都一样。", facts: () => [['text', `${M.STABLE} [specific subject].`]] },
  slot: { text: "具体主题：方括号里的部分，也是中心论点必须对其表明立场的内容。", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject]] },
  subject: { text: "逐词看主题。其中大多数词不需要界定。", facts: () => [['subject', M.WORDS.join(' ')]] },
  terms: { text: "关键词：你的立场要决定其含义的词。", facts: () => Object.keys(M.OPEN).map(k => [k, M.OPEN[k].join(' ')]) },
  questions: { text: "一个关键词引出的问题。你的回答就成为中心论点和它的边界。", facts: () => Object.values(M.OPEN).flat().map(q => ['', q]) },
  claimsA: { text: "分论点立在各自的论据上，随时准备托起中心论点（如果有的话）。", facts: () => [['claims', '3']] },
  candidate: { text: "正在尝试的中心论点。只有站得住的立场才能留在立柱上。", facts: s => { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return [['thesis', `“${t.text}”`], ["Row A", t.verdict]]; } },
  drawers: { text: "五个论据抽屉。第 3 题没有材料：这些是你自己的。", facts: s => { const sc = M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k]; return [['drawer', sc.name], ['example', sc.ex]]; } },
  pile: { text: "动笔之前收集好的论据：足够支撑三个分论点，并且不止一种。", facts: s => [['gathered', `${Math.min(M.turn(s, 'sources', M.SOURCES.length).k + 1, M.SOURCES.length)} of ${M.SOURCES.length}`]] },
  solid: { text: "具体的论据：可以核实，所以站得稳。", facts: () => [['example', M.SPEC.specific]] },
  hollow: { text: "笼统的论据：无法核实，所以在读者的怀疑之下会开裂。", facts: () => [['example', M.SPEC.general]] },
  claimL: { text: "立在具体论据上的分论点。", facts: () => [['holds', 'yes']] },
  claimR: { text: "同一个分论点，立在笼统的论据上。", facts: s => [['holds', M.footU(M.U(s, 'footing')).crack > 0.5 ? "不行：它沉下去了" : "尚未承重"]] },
  load: { text: "读者的怀疑：每个分论点都必须承受的重量。AP 阅卷人受过教育、态度公正，但尚未被说服。", facts: () => [['reader', "持怀疑态度，但并无敌意"]] },
  clock: { text: `每篇作文约 ${E.per} 分钟，大致分为 ${P.map(p => `${p.min} ${p.name}`).join(' · ')}。`, facts: s => { const m = M.planMin(M.U(s, 'plan')); return [['minute', `${m.toFixed(1)} of ${M.PLAN_MIN}`], ['now', M.planStep(m)]]; } },
  plan: { text: "计划：一个中心论点，三个按层层递进顺序排列的分论点，每个分论点下一条论据。", facts: () => [['time', `${P[0].min} minutes`]] },
  draft: { text: "按计划写出的文章：引言、三个主体段、结论；然后重读一遍。", facts: () => [['paragraphs', `${M.PARTS.length}`]] },
  evid: { text: "这个段落的论据：一个具体的例子。", facts: () => [['example', M.SPEC.specific]] },
  claim: { text: "分论点：段落的第一句，中心论点成立的一个理由。", facts: () => [['not', "一个事实、一个话题，或一段概述"]] },
  commentary: { text: "评述：论据如何、为何能证明分论点，以及这个分论点为中心论点增添了什么。", facts: s => [['now', M.colStep(M.U(s, 'column'))]] },
  share: { text: "这个段落所承担的那份中心论点：评述到位之后它所承载的东西。", facts: () => [["运载工具", "评述"]] },
  nocomment: { text: "论据和分论点之间没有评述：要读者自己去建立联系，而读者通常不会。", facts: () => [["Row B", "是概述，不是解释"]] },
  claimsQ: { text: "分论点：论据实际上能够支持的东西。", facts: () => [['claims', '3']] },
  qthesis: { text: "中心论点与它的分论点一样宽：用范围和条件的修饰语加以限定。", facts: () => [['qualified', M.QUAL.qualified]] },
  overhang: { text: "过度延伸：绝对化的词语，许下的承诺比论据所能支撑的更多。", facts: () => [['absolute', M.QUAL.absolute]] },
  marker: { text: "正在读的档次。Row B 评整篇文章，0 到 4 分。", facts: s => { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return [['points', `${b.pts}`], ['evidence', b.evidence], ['commentary', b.commentary]]; } },
  ...BP,
  context: { text: "更大的语境：论证在题目之外意味着什么，以及它的局限在哪里。", facts: () => [["Row C", `0–${row('C').max}`]] },
  yours: { text: "你的论证：立在分论点上的中心论点，如今只是众多声音中的一个。", facts: () => [['claims', '3']] },
  others: { text: 'Other positions: “effectively entering into an ongoing conversation about a subject means engaging the positions that have already been considered and argued about”.', facts: () => [['engage', "让步、反驳、驳斥"]] },
  tension: { text: "一种张力：两件事都是真的，彼此拉扯，在整篇文章中得到探讨，而不是只点一次名。", facts: () => [['example', "简朴使我们自由；有些责任无法舍弃"]] },
  intro: { text: "引言：用你自己的话框定这个观点，然后陈述中心论点。", facts: () => [['length', "两到四句话"]] },
  body: { text: "主体段：分论点、具体的论据、评述，一段接着一段层层推进。", facts: () => [['count', "通常是 3 个"]] },
  conclusion: { text: "结论：延伸后的中心论点，以及它在题目之外为什么重要。", facts: () => [['answers', "so what?"]] },
  links: { text: "推理思路：过渡语显示每个分论点如何从前一个推出来。", facts: () => [['examples', "even so · the same is true · more telling still"]] },
  rowA: { text: "Row A：以站得住的立场回应题目的中心论点。", facts: rowFacts('A') },
  rowB: { text: "Row B：每个分论点都有具体的论据，始终有解释，并构成一条推理思路。", facts: rowFacts('B') },
  rowC: { text: "Row C：高阶的思考，或对修辞情境的复杂理解。", facts: rowFacts('C') },
};
