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
const PROMPT_T = `在 <i>Walden</i>（1854）中，Henry David Thoreau 寫道：${THOREAU} ${M.STABLE} ${M.PROMPTS[0].subject}。`;
const PROMPT_E = `在 “Self-Reliance”（1841）中，Ralph Waldo Emerson 寫道：${EMERSON} ${M.STABLE}關於一致性的價值。`;
const rubric = `<table class="data"><tr><th>評分項</th><th>評分內容</th><th>分數</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>0–${r.max}</td></tr>`).join('')}<tr><td></td><td>總分</td><td>${M.MAX}</td></tr></table>`;
const bands = `<table class="data"><tr><th>分數</th><th>證據</th><th>評述</th></tr>${M.BANDS.map(b => `<tr><td>${b.pts}</td><td>${b.evidence}</td><td>${b.commentary}</td></tr>`).join('')}</table>`;
const planTable = `<table class="data"><tr><th>分鐘</th><th>要做的事</th></tr><tr><td>0–1</td><td>${M.planStep(0.5)}</td></tr><tr><td>1–2</td><td>${M.planStep(1.5)}</td></tr><tr><td>2–4</td><td>${M.planStep(3)}</td></tr><tr><td>4–${P[0].min}</td><td>${M.planStep(4.5)}</td></tr><tr><td>${P[0].min}–${P[0].min + P[1].min}</td><td>${M.planStep(20)}</td></tr><tr><td>${P[0].min + P[1].min}–${M.PLAN_MIN}</td><td>${M.planStep(38)}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "第 7 章", title: "論證論述文", sub: "第 3 題：一個立場，為之辯護",
    body: `
      <p class="lede">考試的最後一篇作文，會給你一個想法，問你有什麼看法。沒有資料，也沒有文章：證據要從你所知道的事物中取得。</p>
      <p>這張圖就是整章的縮影。論證是建在題目這塊地基上的一棟建築。<b>論點</b>（thesis）是屋頂，也就是你的立場。屋頂架在圓柱上，也就是<b>主張</b>（claim），每個主體段落一根。每根圓柱都立在<b>證據</b>（evidence）的基座上。當反方論點推擠這棟建築時，反駁就像扶壁撐住它，於是它經過考驗反而更穩固。</p>
      <p>第 3 題是第二部分 ${E.essays} 篇作文之一，第二部分共 2 小時 15 分鐘（${E.minutes} 分鐘，內含 ${E.reading} 分鐘的閱讀時間），佔總分的 ${E.share}%。建議每篇作文花約 ${E.per} 分鐘。每篇作文滿分 ${E.points} 分，分為三個評分項：</p>
      ${rubric}
      <p>這一章依你寫作的順序展開：題目、題目中的關鍵詞、立場、證據、規劃、各段落、反方論點，接著逐一說明每個評分項並附範例，最後把一篇完整的作文逐項評分。</p>`,
    cam: { target: [ST.building - 3, 4.0, 0], az: -10, el: 10, dist: 62 }, lit: 'thesis', look: {}, scene: 'building',
    fig: "一個建構起來的論證",
  },
  {
    kicker: "第 3 題 · 題目", title: "題目與它固定不變的措辭", sub: "一個想法，加上一句永遠不變的句子",
    body: `
      <p class="lede">每個第 3 題的題目形式都相同：一段引言，接著是同一句任務敘述，只是換上新的主題。</p>
      <p>引言可能是一句名言，外加一行關於作者的說明，也可能是一個概念，或某個議題的背景。CED 的範例引用了飛行員 Anne Morrow Lindbergh，並詢問探索未知的價值。接著是<b>固定措辭</b>（stable wording），也就是每年都一樣的那句話：</p>
      ${bq(`${M.STABLE} [specific subject from the introduction].`, "CED 固定題目措辭，第 3 題")}
      <p>方括號裡的部分是<b>具體主題</b>，也就是你的論點必須表明立場的對象。這張圖把三個由 Atlas 撰寫的主題，依序滑進同一個位置：${M.PROMPTS.map(p => `<i>${p.subject}</i>`).join('; ')}。</p>
      <p>任務動詞是 <i>argue your position</i>（論述你的立場），CED 將它定義為“Formulate a claim and support it with evidence.”不是分析，也不是摘要。題目並沒有要求你解釋引言或作者的觀點。你可以同意、反對，或採取有所限定的中間立場，但那必須是<i>你的</i>立場，並且為它辯護。</p>
      <p>這個題目評量四件事：有站得住腳立場的論點、支持你推理脈絡的證據、說明證據如何支持該脈絡的評述，以及對修辭情境的理解。文法與標點只有在錯誤妨礙語意時才計入。</p>`,
    cam: { target: [ST.prompt, 4.6, 0], az: -6, el: 6, dist: 52 }, lit: 'slot', look: {}, scene: 'prompt',
    fig: "一句話，換一個新主題",
  },
  {
    kicker: "第 3 題 · 讀題", title: "讀懂題目中的想法", sub: "主題、它的關鍵詞與它的界限",
    body: `
      <p class="lede">Spend your first minute on the subject, not on the quotation’s author. Mark its key terms: the words your position has to define.</p>
      <p>Take an Atlas prompt built on a line from Thoreau:</p>
      ${bq(PROMPT_T, "Atlas 題目；引言出自 Walden, “Where I Lived, and What I Lived For”")}
      <p>The subject is <i>${M.PROMPTS[0].subject}</i>. Its key terms are <i>value</i> and <i>simplifying</i>. The figure lifts each one and opens it into the questions it raises:</p>
      <ul>
        <li><b>value</b>: ${M.OPEN.value.join(' ')} Value for the person simplifying, or for the people who depend on them?</li>
        <li><b>simplifying</b>: ${M.OPEN.simplifying.join(' ')} Cutting possessions, commitments, choices, distractions?</li>
      </ul>
      <p>Your answers to those questions are your position. A writer who decides that simplifying is valuable when it is chosen, and cuts what is habit rather than duty, already has a thesis and its limits.</p>
      <p>Then think about the <b>rhetorical situation</b>: you are writing for an educated reader who does not yet agree with you and who knows nothing about your life. That reader needs your terms defined and your evidence spelled out. Definition is itself a method of development: it relates the characteristics of an idea, often with examples.</p>`,
    cam: { target: [ST.terms, 3.2, 0], az: -4, el: 10, dist: 46 }, lit: 'terms', look: {}, scene: 'terms',
    fig: "展開關鍵詞",
  },
  {
    kicker: "第 3 題 · 評分項 A", title: "站得住腳的立場", sub: "只站一邊，而且寫得需要為它辯護",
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
    fig: "只有立場能撐得住",
  },
  {
    kicker: "第 3 題 · 尋找證據", title: "證據從哪裡來", sub: "閱讀、歷史、時事、觀察、經驗",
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
    fig: "五個證據抽屜",
  },
  {
    kicker: "第 3 題 · 具體的證據", title: "具體勝過籠統", sub: "一個撐得住的基座，和一個裂開的基座",
    body: `
      <p class="lede">The rubric’s dividing line between a weak and a strong essay is the word <i>specific</i>.</p>
      <p>The figure puts the same claim on two footings under the same load, the reader’s doubt. One holds; one is hollow and cracks.</p>
      <table class="data cols"><tr><th>general (hollow)</th><th>specific (solid)</th></tr><tr><td>${M.SPEC.general}.</td><td>${M.SPEC.specific}.</td></tr></table>
      <p><b>General evidence</b> (“many people”, “throughout history”, “society today”) cannot be checked, so it cannot persuade. Row B’s 1-point band “tend[s] to focus on summary of evidence rather than specific details.” <b>Specific evidence</b> names a person, a place, a date, a number, a moment, a quoted phrase. The 3- and 4-point bands “focus on the importance of specific details to build an argument.”</p>
      <p>The Walden detail is real. Thoreau wrote that near the end of his first summer at the pond he was “seized and put into jail, because, as I have elsewhere related, I did not pay a tax to, or recognize the authority of, the state which buys and sells men, women, and children, like cattle at the door of its senate-house.”<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “The Village”) --></p>
      <p>To make evidence specific, ask four questions: who exactly? when? what happened, in one concrete detail? what number or words? One specific example, explained, outweighs three general ones listed. Accuracy matters too: a wrong date or a misattributed quotation weakens the footing you meant to build.</p>`,
    cam: { target: [ST.footing, 3.4, 0], az: -6, el: 10, dist: 42 }, lit: 'hollow', look: {}, scene: 'footing',
    fig: "同樣的重量，兩個基座",
  },
  {
    kicker: "第 3 題 · 規劃", title: "五分鐘的規劃", sub: "動筆前先擬好推理脈絡",
    body: `
      <p class="lede">The recommended ${E.per} minutes split roughly into ${P.map(p => `${p.min} to ${p.name}`).join(', ')}. The five minutes of planning decide the score more than any others.</p>
      ${planTable}
      <p>The plan is a <b>line of reasoning</b>: claims in an order that builds toward the thesis. Writers “may express a claim and then develop a line of reasoning to justify the claim”, and “the sequence of paragraphs in a text reveals the argument’s line of reasoning”. Order claims so each one depends on, or goes further than, the one before: from a case that sets up the idea, to one that tests it, to one that extends it. The figure lays the thesis bar, three claim stones joined by the line, and one evidence chip under each.</p>
      <p>Choose a <b>method of development</b> that suits the thesis: cause-effect (simplifying causes …), comparison-contrast (Thoreau’s simplicity against Franklin’s), definition (what counts as simplifying), narration (one experience, reflected on).</p>
      <p>A line of reasoning with a flaw, such as a claim that does not follow or evidence that proves something else, “may render an argument specious or illogical”. Five minutes of planning is where that gets caught. Before you write, read your three claims in order: do they add up to the thesis, and does each have evidence?</p>`,
    cam: { target: [ST.plan + 1, 2.8, 0], az: -8, el: 16, dist: 54 }, lit: 'plan', look: {}, scene: 'plan',
    fig: "四十分鐘，五分鐘用來規劃",
  },
  {
    kicker: "第 3 題 · 主體段落", title: "主體段落", sub: "主張、具體證據、評述",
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
    fig: "評述把兩者接起來",
  },
  {
    kicker: "第 3 題 · 反方論點", title: "反方論點與反駁", sub: "讓步、反駁、駁倒",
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
    fig: "被推擠，也被撐住",
  },
  {
    kicker: "第 3 題 · 限定論點", title: "經過限定的論點", sub: "修剪到與圓柱相合的屋頂",
    body: `
      <p class="lede">An absolute claim promises more than any forty-minute essay can hold up. Qualifying it makes it stronger, not weaker.</p>
      <p>The figure gives the roof an overhang (“always”, “everyone”) wider than its columns. It sags at the ends, where no evidence holds it. Trimmed with modifiers, it fits.</p>
      <table class="data"><tr><th>absolute</th><td>${M.QUAL.absolute}</td></tr><tr><th>qualified</th><td>${M.QUAL.qualified}</td></tr></table>
      <p>“Because arguments are usually part of ongoing discourse, effective arguments often avoid expressing claims, reasoning, and evidence in absolute terms”. Writers “use words, phrases, and clauses as <b>modifiers</b> to qualify or limit the scope of an argument”: <i>most</i>, <i>often</i>, <i>usually</i>, <i>for students</i>, <i>when …</i>, <i>unless …</i>, <i>only if …</i>.</p>
      <p>Qualify by scope (who, when, under what conditions), not by hedging every sentence. <i>Perhaps it may sometimes be possible</i> is not a qualification; it is a retreat. The qualified thesis above still takes a side and still needs a defense: it is a defensible position, and it tells the reader exactly where the essay’s claims will go.</p>
      <p>A thesis also stays open to revision. “Consideration and use of new evidence may require revision of the thesis statement and/or changes to the line of reasoning”. If your best evidence turns out to support a narrower claim, narrow the thesis to match, and leave yourself room in the introduction to do it.</p>`,
    cam: { target: [ST.trim, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'qthesis', look: {}, scene: 'trim',
    fig: "修剪到剛好合身",
  },
  {
    kicker: "第 3 題 · 評分項 B", title: "證據與評述，0 到 4 分", sub: "五個等級",
    body: `
      <p class="lede">評分項 B 佔六分中的四分，它讀的是整篇作文：證據、評述，以及兩者是否構成一條推理脈絡。</p>
      ${bands}
      <p>這張圖把每個等級畫成一棟建築。沒有證據時，論點癱在地上。證據籠統時，基座是空的，柱身只是短樁。2 分時，有一個主張寫得好，其他的沒有，於是屋頂傾斜。3 分時，每個基座都扎實，但有一個主張的評述不夠。4 分時，每根圓柱都撐到頂。</p>
      <p>評分規則說明了各等級的差別：</p>
      <ul>
        <li><b>2 分</b>：具體證據與籠統泛論混雜；解釋過於簡化、不正確或重複；只有一個論點寫得好，而不是好幾個；主張之間的連結沒有說明，因此 “a line of reasoning is not clearly established.”</li>
        <li><b>3 分</b>：證據一致地支持主張，論證依多個支持性主張組織成一條推理脈絡，但評述可能沒能整合某些證據，或沒能支持某個關鍵主張。</li>
        <li><b>4 分</b>：同上，而且每個主張的證據都 “clearly explained.”</li>
      </ul>
      <p>還有一條規則：文法或書寫規範上的錯誤妨礙溝通的文章，拿不到第四分。</p>`,
    cam: { target: [ST.bands, 2.0, 0], az: -4, el: 12, dist: 78 }, lit: 'marker', look: {}, scene: 'bands',
    fig: "評分項 B，一個等級一個等級看",
  },
  {
    kicker: "第 3 題 · 評分項 B", title: "一個段落，從 1 分到 4 分", sub: "一個範例段落，一步步改進",
    body: `
      <p class="lede">評分項 B 評的是整篇作文，而不是一個段落。但是提高分數的做法，是一個段落一個段落發生的。這裡是一個由 Atlas 撰寫、針對 Atlas 題目的主體段落，修改了三次。</p>
      ${bq(PROMPT_E, "Atlas 題目；引言出自 “Self-Reliance”")}
      <p>論點：<i>Changing your mind is a strength when you stay consistent about how you decide, not about what you decided.</i></p>
      ${bq("Many inventors changed their ideas and became successful. People in history were not always consistent. This shows that consistency is not always good.", "類似 1 分的等級：證據籠統，只有摘要")}
      ${bq("The Wright brothers changed their minds. In 1901 their glider did not fly the way they expected, so they built a wind tunnel. This shows that changing your mind can lead to success. Many scientists also change their theories.", "類似 2 分的等級：有一些具體證據，解釋過於簡化，還有一句泛論")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. Their inconsistency led to success.", "類似 3 分的等級：證據具體，評述單薄")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. What carried them was not loyalty to a plan but loyalty to a method: they were consistent about testing and inconsistent about results. Emerson’s “foolish” consistency is the second kind, holding a conclusion after the evidence has turned against it. The useful kind is a commitment to how you decide, which is why stubbornness is not the same as principle.", "類似 4 分的等級：證據具體，解釋始終一致，並與推理脈絡相連")}
      <p>每次修改只做一件事：先把籠統換成具體，再刪去摘要，最後說明證據證明了什麼，以及它如何推進論點。</p>`,
    cam: { target: [ST.bands + 9.15, 2.0, 0], az: -10, el: 12, dist: 40 }, lit: 'band4', look: {}, scene: 'bands',
    fig: "修改後夠到頂",
  },
  {
    kicker: "第 3 題 · 評分項 C", title: "老練度（sophistication）", sub: "複雜性、脈絡，以及真正發揮作用的風格",
    body: `
      <p class="lede">評分項 C 是 1 分：“Demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.” 這是評分標準中最難拿的一分，評分規則列出四種得分方式。</p>
      <ol>${M.ROUTES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>這張圖展示前兩種。論證的地基擴展成<b>更廣的脈絡</b>，其他立場在它周圍升起。接著有兩股拉力從相反的兩側作用在屋頂上，屋頂都承受住了：這是一種<b>張力</b>，被探討而不是被忽略。</p>
      <p>評分規則自己舉出的例子中，<i>不能</i>得分的有：</p>
      <ul>
        <li>把空泛的概括當成脈絡：“In a world where …”、“Since the beginning of time …”;</li>
        <li>只是暗示有其他論證：“While some may argue that …”、“Some people say …”;</li>
        <li>複雜的句子或字彙，並沒有增強論證。</li>
      </ul>
      <p>而且這一分 “awarded only if the sophistication of thought or complex understanding is part of the student’s argument, not merely a phrase or reference.” 結論中的一句巧妙的話是不夠的。要事先計畫：選擇一個內含真正張力的論點（簡樸使我們自由，但有些義務不能刪），讓每個主體段落去檢驗它，最後談論證在題目之外還意味著什麼，或它在哪裡不再成立。</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 18, dist: 52 }, lit: 'context', look: {}, scene: 'context',
    fig: "放在脈絡中的論證",
  },
  {
    kicker: "第 3 題 · 引言與結論", title: "引言與結論", sub: "限時之下，怎麼進場、怎麼收場",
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
    fig: "進來、經過、出去",
  },
  {
    kicker: "第 3 題 · 範例作文", title: "一篇完整的範例作文", sub: "針對 Thoreau 的 “Simplify, simplify”",
    body: `
      <p class="lede">An Atlas-written essay of the kind a strong student can write in forty minutes, on the prompt from this chapter.</p>
      ${bq(PROMPT_T, "題目（由 Atlas 撰寫）")}
      <blockquote>
        <p>Thoreau went to Walden Pond to front what he called “only the essential facts of life,” and the advice he brought back, “Simplify, simplify,” sounds like a call to own less and do less. But the people who have simplified well did not end up with emptier lives; they ended up with fuller attention. Simplifying is worth it only when what we cut makes room for something that matters more, a test that many of our simplifications fail.</p>
        <p>Thoreau’s own experiment shows that simplicity was a means, not an end. He lived at the pond, by his own count, “two years and two months,” and then returned to town. Even in the woods he could not escape obligation: near the end of his first summer he was jailed for refusing to pay a tax to a state that, he wrote, “buys and sells men, women, and children.” Clearing away a hundred small details did not free him from the one large one; it let him see it. A man who needs little cannot easily be threatened with losing it, so his simple life made his refusal possible.</p>
        <p>Benjamin Franklin simplified the other way, by adding rather than removing, and his example shows that the test is purpose, not quantity. In his <i>Autobiography</i> he describes “a little book” with a page for each of thirteen virtues, ruled in red ink into a column for each day, and he gave “a week’s strict attention” to one virtue at a time. That is more detail, not less. Yet it simplified his days, because it turned a vague ambition, to be good, into one task a week. What makes an act simplifying is not how much it removes but whether it points attention at what matters.</p>
        <p>The same test explains why so many modern simplifications fail. Last spring I deleted every app on my phone except messages and a calendar, and for two weeks I felt lighter. Then I noticed I was spending the saved hours on the same feeds in a browser. I had cut the icons, not the habit, and nothing had filled the space. When I later quit one of my two clubs to take a weekend job my family needed, the cut held, because it had a purpose. Some will say that calm is valuable for its own sake. There is truth in that: rest is something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</p>
        <p>“Simplify, simplify” is half of an instruction. The other half, which Thoreau’s life supplies and his slogan leaves out, is <i>for the sake of what?</i> The question matters more now that simplicity is sold to us as another app or a tidier planner. Each promises less; the honest test is whether it gives us more of what we would choose to attend to.</p>
      </blockquote>
      <p>Its quotations are verbatim: Walden’s opening chapter, “Economy,” gives the two years and two months, and “The Village” the jailing; Franklin’s book of virtues and its weekly plan are in his <i>Autobiography</i>.<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt · https://www.gutenberg.org/cache/epub/20203/pg20203.txt --></p>`,
    cam: { target: [ST.essay + 0.5, 2.6, 0], az: 10, el: 14, dist: 48 }, lit: 'body', look: {}, scene: 'essay',
    fig: "一整篇作文",
  },
  {
    kicker: "第 3 題 · 為範例評分", title: "範例作文，逐項評分", sub: "論點、證據與評述、精煉度",
    body: `
      <p class="lede">這篇範例得到 ${M.MAX} 分中的 ${M.SAMPLE_TOTAL} 分。這張圖一次加上一個評分項的分數。</p>
      <p><b>評分項 A,${row('A').max} 分中的 ${M.SAMPLE.A} 分。</b>引言的最後一句採取了站得住腳、有所限定的立場：簡化 <i>only when</i> 刪掉的東西為更重要的事騰出了空間時才值得。它不是重述，不是兩面並陳，也不是顯而易見的事實。一位講理的讀者可以不同意。</p>
      <p><b>評分項 B,${row('B').max} 分中的 ${M.SAMPLE.B} 分。</b>每個主張都有具體證據：Thoreau 的兩年兩個月與他在牢裡的一夜（歷史與閱讀）、Franklin 的十三項美德小冊（閱讀）、刪掉的應用程式與退出的社團（個人經驗）。評述始終一致地解釋每個例子證明了什麼（“a man who needs little cannot easily be threatened with losing it”;“not how much it removes but whether it points attention at what matters”）。這些主張構成一條推理脈絡：簡樸是一種手段（Thoreau），檢驗標準是目的（Franklin），這個標準能解釋失敗（經驗）。每個段落的開頭都連回前一段。</p>
      <p><b>評分項 C,${row('C').max} 分中的 ${M.SAMPLE.C} 分。</b>這篇作文是通篇探討一種張力，而不是只提一次：Thoreau 與 Franklin 朝相反的方向簡化，而作文用單一的標準化解了兩者。它對一個真實的反對意見（為了平靜而平靜）既讓步又反駁，而不是只暗示一下。結論則把論證放進更廣的脈絡，也就是被當成商品販售的簡樸，這是一種意涵，而不是空泛的概括。精煉度是論證的一部分，而不是一句話。</p>
      <p>會丟分的情況：拿掉 Franklin 那一段的評述，評分項 B 掉到 3 分；把論點換成 “Simplifying has pros and cons”，評分項 A 是 0 分，不過評分項 B 仍然會被評分；刪掉讓步和 Franklin 的對照，評分項 C 就不太可能拿到。</p>`,
    cam: { target: [ST.score, 3.0, 0], az: -6, el: 10, dist: 40 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "六分全拿，逐項說明",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bandFacts = b => () => [['points', `4 個中的 ${b.pts} 個`], ['evidence', b.evidence], ['commentary', b.commentary]];
const BP = Object.fromEntries(M.BANDS.map((b, i) => [`band${i}`, { text: `評分項 B 得 ${b.pts} 分：${b.pts === 0 ? "論點癱在地上；沒有東西撐住它" : b.pts === 1 ? "基座是空的，柱身只是短樁：證據籠統，只有摘要" : b.pts === 2 ? "一個主張寫得好，其他的沒有：屋頂傾斜" : b.pts === 3 ? "每個基座都扎實，有一個主張的評述不夠" : "每個主張都有具體證據，每根圓柱都撐到頂"}。`, facts: bandFacts(b) }]));
const rowFacts = k => s => { const n = M.scoreN(M.U(s, 'score')), r = row(k); const before = k === 'A' ? 0 : k === 'B' ? M.SAMPLE.A : M.SAMPLE.A + M.SAMPLE.B; return [['row', `${r.key}: ${r.name}`], ['skills', r.skills], ["範例得分", `${Math.min(Math.max(n - before, 0), M.SAMPLE[k])} of ${r.max}`]]; };
export const PLATES = {
  ground: { text: "題目：它的具體主題，是整個論證所站的地面。如果不以它為基礎，作文就沒有回應題目。", facts: () => [["固定措辭", `${M.STABLE} …`]] },
  evidence: { text: "證據：基座。具體的事實、例子、細節與經驗，每一項都放在某個主張之下。", facts: () => [['kinds', "閱讀、歷史、時事、觀察、經驗"]] },
  claims: { text: "主張：圓柱，每個主體段落一根。每一根都是論點成立的一個理由，而且每一根都需要自己的證據。", facts: () => [['typical', 'three']] },
  thesis: { text: "論點：屋頂，整篇作文所辯護的立場。評分項 A 只要求它站得住腳，並且回應題目。", facts: () => [["評分項 A", `0–${row('A').max}`]] },
  counter: { text: "反方論點：對論點最有力的反面主張，從一側向它推擠。", facts: s => [['now', M.windStep(M.U(s, 'building'))]] },
  rebuttal: { text: "反駁：它承認反對意見中真實的部分，並回應其餘，撐住論點。", facts: () => [['moves', "讓步 · 反駁 · 駁倒"]] },
  sheet: { text: "題目：一段引言，接著是唯一的一句任務敘述。", facts: () => [['task', "argue your position：提出一個主張，並以證據支持"]] },
  pintro: { text: "引言每年都不同：一句名言與它的作者、一個概念，或某個議題的背景。", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].kind]] },
  stable: { text: "固定措辭，每個第 3 題的題目都一樣。", facts: () => [['text', `${M.STABLE} [specific subject].`]] },
  slot: { text: "具體主題：方括號裡的部分，也是論點必須表明立場的對象。", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject]] },
  subject: { text: "逐字看主題。其中大部分的字不需要定義。", facts: () => [['subject', M.WORDS.join(' ')]] },
  terms: { text: "關鍵詞：你的立場決定其意義的那些字詞。", facts: () => Object.keys(M.OPEN).map(k => [k, M.OPEN[k].join(' ')]) },
  questions: { text: "關鍵詞所引出的問題。你的回答就成為論點與論點的界限。", facts: () => Object.values(M.OPEN).flat().map(q => ['', q]) },
  claimsA: { text: "各個主張連著各自的證據，準備好撐起論點（如果有論點的話）。", facts: () => [['claims', '3']] },
  candidate: { text: "正在嘗試的論點。只有站得住腳的立場能留在圓柱上。", facts: s => { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return [['thesis', `“${t.text}”`], ["評分項 A", t.verdict]]; } },
  drawers: { text: "五個證據抽屜。第 3 題沒有資料：這些就是你的資料。", facts: s => { const sc = M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k]; return [['drawer', sc.name], ['example', sc.ex]]; } },
  pile: { text: "動筆前就蒐集好的證據：足夠支持三個主張，而且不只一種類型。", facts: s => [['gathered', `${Math.min(M.turn(s, 'sources', M.SOURCES.length).k + 1, M.SOURCES.length)} of ${M.SOURCES.length}`]] },
  solid: { text: "具體的證據：可以查證，所以撐得住。", facts: () => [['example', M.SPEC.specific]] },
  hollow: { text: "籠統的證據：無法查證，所以一遇到讀者的質疑就裂開。", facts: () => [['example', M.SPEC.general]] },
  claimL: { text: "建立在具體證據上的主張。", facts: () => [['holds', 'yes']] },
  claimR: { text: "建立在籠統證據上的同一個主張。", facts: s => [['holds', M.footU(M.U(s, 'footing')).crack > 0.5 ? "不行：它沉下去了" : "尚未承重"]] },
  load: { text: "讀者的質疑：每個主張都必須承受的重量。AP 的閱卷者受過教育、公正，但尚未被說服。", facts: () => [['reader', "抱持懷疑，但並無敵意"]] },
  clock: { text: `每篇作文約 ${E.per} 分鐘，大致分成 ${P.map(p => `${p.min} ${p.name}`).join(' · ')}。`, facts: s => { const m = M.planMin(M.U(s, 'plan')); return [['minute', `${m.toFixed(1)} of ${M.PLAN_MIN}`], ['now', M.planStep(m)]]; } },
  plan: { text: "規劃：一個論點、三個依序層層推進的主張，每個主張下各一則證據。", facts: () => [['time', `${P[0].min} minutes`]] },
  draft: { text: "依規劃寫出的作文：引言、三個主體段落、結論；然後重讀一遍。", facts: () => [['paragraphs', `${M.PARTS.length}`]] },
  evid: { text: "段落的證據：一個具體的例子。", facts: () => [['example', M.SPEC.specific]] },
  claim: { text: "主張：段落的第一句話，論點成立的一個理由。", facts: () => [['not', "一個事實、一個主題，或一段摘要"]] },
  commentary: { text: "評述：說明證據如何、為何能證明主張，以及這個主張為論點增添了什麼。", facts: s => [['now', M.colStep(M.U(s, 'column'))]] },
  share: { text: "這個段落分擔的那部分論點：評述就位之後，它所能扛起的份量。", facts: () => [["運送方式", "評述"]] },
  nocomment: { text: "證據與主張之間沒有評述：讀者得自己去建立連結，而通常他們不會。", facts: () => [["評分項 B", "摘要，不是解釋"]] },
  claimsQ: { text: "主張：證據實際上能夠支持的東西。", facts: () => [['claims', '3']] },
  qthesis: { text: "論點：寬度恰好等於它的主張，以範圍與條件的修飾語加以限定。", facts: () => [['qualified', M.QUAL.qualified]] },
  overhang: { text: "過度延伸：絕對的字眼，承諾得比證據撐得住的還多。", facts: () => [['absolute', M.QUAL.absolute]] },
  marker: { text: "正在閱讀的等級。評分項 B 評的是整篇作文，從 0 到 4 分。", facts: s => { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return [['points', `${b.pts}`], ['evidence', b.evidence], ['commentary', b.commentary]]; } },
  ...BP,
  context: { text: "更廣的脈絡：論證在題目之外還意味著什麼，以及它的界限在哪裡。", facts: () => [["評分項 C", `0–${row('C').max}`]] },
  yours: { text: "你的論證：立在各個主張上的論點，現在只是眾多聲音中的一個。", facts: () => [['claims', '3']] },
  others: { text: 'Other positions: “effectively entering into an ongoing conversation about a subject means engaging the positions that have already been considered and argued about”.', facts: () => [['engage', "讓步、反駁、駁倒"]] },
  tension: { text: "張力：兩件同時為真、彼此拉扯的事，在整篇作文中被探討，而不是只點名一次。", facts: () => [['example', "簡樸使我們自由；有些義務不能刪"]] },
  intro: { text: "引言：用你自己的說法勾勒這個想法，然後寫出論點。", facts: () => [['length', "兩到四句話"]] },
  body: { text: "主體段落：主張、具體證據、評述，每一個都建立在前一個之上。", facts: () => [['count', "通常是 3 個"]] },
  conclusion: { text: "結論：延伸後的論點，以及它在題目之外為什麼重要。", facts: () => [['answers', "so what?"]] },
  links: { text: "推理脈絡：轉承顯示每個主張如何接續前一個。", facts: () => [['examples', "even so · the same is true · more telling still"]] },
  rowA: { text: "評分項 A：以站得住腳的立場回應題目的論點。", facts: rowFacts('A') },
  rowB: { text: "評分項 B：每個主張都有具體證據，解釋始終一致，並構成一條推理脈絡。", facts: rowFacts('B') },
  rowC: { text: "評分項 C：思想的精煉，或對修辭情境的複雜理解。", facts: rowFacts('C') },
};
