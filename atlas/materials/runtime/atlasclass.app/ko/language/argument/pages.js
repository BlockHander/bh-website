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
const rubric = `<table class="data"><tr><th>항목</th><th>채점 대상</th><th>점수</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>0–${r.max}</td></tr>`).join('')}<tr><td></td><td>합계</td><td>${M.MAX}</td></tr></table>`;
const bands = `<table class="data"><tr><th>점수</th><th>근거</th><th>해설</th></tr>${M.BANDS.map(b => `<tr><td>${b.pts}</td><td>${b.evidence}</td><td>${b.commentary}</td></tr>`).join('')}</table>`;
const planTable = `<table class="data"><tr><th>분</th><th>할 일</th></tr><tr><td>0–1</td><td>${M.planStep(0.5)}</td></tr><tr><td>1–2</td><td>${M.planStep(1.5)}</td></tr><tr><td>2–4</td><td>${M.planStep(3)}</td></tr><tr><td>4–${P[0].min}</td><td>${M.planStep(4.5)}</td></tr><tr><td>${P[0].min}–${P[0].min + P[1].min}</td><td>${M.planStep(20)}</td></tr><tr><td>${P[0].min + P[1].min}–${M.PLAN_MIN}</td><td>${M.planStep(38)}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "7장", title: "논증 에세이", sub: "문제 3: 입장을 세우고 옹호하기",
    body: `
      <p class="lede">시험의 마지막 에세이는 하나의 생각을 제시하고 여러분의 생각을 묻습니다. 자료도 지문도 없습니다. 근거는 여러분이 아는 것에서 나옵니다.</p>
      <p>그림은 이 단원 전체를 한 장에 담은 것입니다. 논증은 과제문이라는 바닥 위에 선 건물입니다. <b>논지</b>(thesis)는 지붕, 곧 여러분의 입장입니다. 논지는 기둥, 곧 본론 문단마다 하나씩인 <b>주장</b>(claim) 위에 얹힙니다. 각 기둥은 <b>근거</b>(evidence)라는 기초 위에 서 있습니다. 반론이 건물을 밀면 재반박이 이를 받쳐 주고, 건물은 시험을 거쳐 더 단단히 섭니다.</p>
      <p>문제 3은 2시간 15분(${E.minutes}분, ${E.reading}분의 읽기 시간 포함) 동안 치르는 2부의 에세이 ${E.essays}개 중 하나이며, 점수의 ${E.share}%를 차지합니다. 에세이 하나에 약 ${E.per}분을 쓰도록 권장합니다. 에세이마다 세 항목으로 ${E.points}점 만점으로 채점합니다.</p>
      ${rubric}
      <p>이 단원은 에세이를 쓰는 순서를 따라갑니다. 과제문, 그 핵심어, 입장, 근거, 계획, 문단, 반론을 거쳐, 항목마다 예시와 함께 살펴보고, 마지막으로 항목별로 채점한 에세이 한 편 전체를 봅니다.</p>`,
    cam: { target: [ST.building - 3, 4.0, 0], az: -10, el: 10, dist: 62 }, lit: 'thesis', look: {}, scene: 'building',
    fig: "논증을 세우다",
  },
  {
    kicker: "Q3 · 과제문", title: "과제문과 고정된 문구", sub: "하나의 생각, 그리고 바뀌지 않는 문장 하나",
    body: `
      <p class="lede">문제 3의 과제문은 모두 같은 꼴입니다. 서두가 있고, 그다음에 새로운 주제만 들어가는 똑같은 과제 문장이 옵니다.</p>
      <p>서두는 저자를 소개하는 한 줄이 붙은 인용문일 수도, 개념일 수도, 어떤 쟁점의 배경일 수도 있습니다. CED의 예시는 비행사 Anne Morrow Lindbergh의 말을 인용하고 미지의 세계를 탐험하는 일의 가치를 묻습니다. 그다음에 <b>고정된 문구</b>(stable wording), 곧 해마다 똑같은 문장이 나옵니다.</p>
      ${bq(`${M.STABLE} [specific subject from the introduction].`, "CED의 고정된 과제문 문구, 문제 3")}
      <p>대괄호 안이 <b>구체적인 주제</b>입니다. 여러분의 논지가 입장을 취해야 하는 대상이 바로 이것입니다. 그림에서는 Atlas가 쓴 주제 세 개가 같은 자리에 차례로 들어갑니다. ${M.PROMPTS.map(p => `<i>${p.subject}</i>`).join('; ')}.</p>
      <p>과제 동사는 <i>argue your position</i>(여러분의 입장을 논증하라)이며, CED는 이를 “Formulate a claim and support it with evidence.”라고 정의합니다. 분석하라도, 요약하라도 아닙니다. 인용문이나 저자의 견해를 설명하라는 것이 아닙니다. 동의해도, 반대해도, 단서를 단 절충적 입장을 취해도 되지만, 그것은 <i>여러분</i>의 입장이어야 하고 옹호되어야 합니다.</p>
      <p>이 문제는 네 가지를 평가합니다. 옹호할 만한 입장이 담긴 논지, 여러분의 추론의 흐름(line of reasoning)을 뒷받침하는 근거, 근거가 그 흐름을 어떻게 뒷받침하는지 설명하는 해설(commentary), 그리고 수사적 상황에 대한 이해입니다. 문법과 문장 부호는 오류가 의미를 가릴 때만 반영됩니다.</p>`,
    cam: { target: [ST.prompt, 4.6, 0], az: -6, el: 6, dist: 52 }, lit: 'slot', look: {}, scene: 'prompt',
    fig: "문장은 하나, 주제는 새로",
  },
  {
    kicker: "Q3 · 과제문 읽기", title: "과제문의 생각 읽기", sub: "주제, 그 핵심어, 그 한계",
    body: `
      <p class="lede">Spend your first minute on the subject, not on the quotation’s author. Mark its key terms: the words your position has to define.</p>
      <p>Take an Atlas prompt built on a line from Thoreau:</p>
      ${bq(PROMPT_T, "Atlas 과제문이며, 인용문은 Walden의 “Where I Lived, and What I Lived For”에서 온 것입니다")}
      <p>The subject is <i>${M.PROMPTS[0].subject}</i>. Its key terms are <i>value</i> and <i>simplifying</i>. The figure lifts each one and opens it into the questions it raises:</p>
      <ul>
        <li><b>value</b>: ${M.OPEN.value.join(' ')} Value for the person simplifying, or for the people who depend on them?</li>
        <li><b>simplifying</b>: ${M.OPEN.simplifying.join(' ')} Cutting possessions, commitments, choices, distractions?</li>
      </ul>
      <p>Your answers to those questions are your position. A writer who decides that simplifying is valuable when it is chosen, and cuts what is habit rather than duty, already has a thesis and its limits.</p>
      <p>Then think about the <b>rhetorical situation</b>: you are writing for an educated reader who does not yet agree with you and who knows nothing about your life. That reader needs your terms defined and your evidence spelled out. Definition is itself a method of development: it relates the characteristics of an idea, often with examples.</p>`,
    cam: { target: [ST.terms, 3.2, 0], az: -4, el: 10, dist: 46 }, lit: 'terms', look: {}, scene: 'terms',
    fig: "핵심어 펼치기",
  },
  {
    kicker: "Q3 · 채점 A항목", title: "옹호할 만한 입장", sub: "한쪽 편을 세워, 옹호가 필요하게 말하기",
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
    fig: "입장만 버티고 서 있음",
  },
  {
    kicker: "Q3 · 근거 찾기", title: "근거는 어디서 오는가", sub: "독서, 역사, 시사 문제, 관찰, 경험",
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
    fig: "근거 서랍 다섯 개",
  },
  {
    kicker: "Q3 · 구체적인 근거", title: "일반적인 것보다 구체적인 것이 낫다", sub: "버티는 기초와 갈라지는 기초",
    body: `
      <p class="lede">The rubric’s dividing line between a weak and a strong essay is the word <i>specific</i>.</p>
      <p>The figure puts the same claim on two footings under the same load, the reader’s doubt. One holds; one is hollow and cracks.</p>
      <table class="data cols"><tr><th>general (hollow)</th><th>specific (solid)</th></tr><tr><td>${M.SPEC.general}.</td><td>${M.SPEC.specific}.</td></tr></table>
      <p><b>General evidence</b> (“many people”, “throughout history”, “society today”) cannot be checked, so it cannot persuade. Row B’s 1-point band “tend[s] to focus on summary of evidence rather than specific details.” <b>Specific evidence</b> names a person, a place, a date, a number, a moment, a quoted phrase. The 3- and 4-point bands “focus on the importance of specific details to build an argument.”</p>
      <p>The Walden detail is real. Thoreau wrote that near the end of his first summer at the pond he was “seized and put into jail, because, as I have elsewhere related, I did not pay a tax to, or recognize the authority of, the state which buys and sells men, women, and children, like cattle at the door of its senate-house.”<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “The Village”) --></p>
      <p>To make evidence specific, ask four questions: who exactly? when? what happened, in one concrete detail? what number or words? One specific example, explained, outweighs three general ones listed. Accuracy matters too: a wrong date or a misattributed quotation weakens the footing you meant to build.</p>`,
    cam: { target: [ST.footing, 3.4, 0], az: -6, el: 10, dist: 42 }, lit: 'hollow', look: {}, scene: 'footing',
    fig: "같은 하중, 두 기초",
  },
  {
    kicker: "Q3 · 계획", title: "오 분 동안 계획하기", sub: "쓰기 전에 추론의 흐름 세우기",
    body: `
      <p class="lede">The recommended ${E.per} minutes split roughly into ${P.map(p => `${p.min} to ${p.name}`).join(', ')}. The five minutes of planning decide the score more than any others.</p>
      ${planTable}
      <p>The plan is a <b>line of reasoning</b>: claims in an order that builds toward the thesis. Writers “may express a claim and then develop a line of reasoning to justify the claim”, and “the sequence of paragraphs in a text reveals the argument’s line of reasoning”. Order claims so each one depends on, or goes further than, the one before: from a case that sets up the idea, to one that tests it, to one that extends it. The figure lays the thesis bar, three claim stones joined by the line, and one evidence chip under each.</p>
      <p>Choose a <b>method of development</b> that suits the thesis: cause-effect (simplifying causes …), comparison-contrast (Thoreau’s simplicity against Franklin’s), definition (what counts as simplifying), narration (one experience, reflected on).</p>
      <p>A line of reasoning with a flaw, such as a claim that does not follow or evidence that proves something else, “may render an argument specious or illogical”. Five minutes of planning is where that gets caught. Before you write, read your three claims in order: do they add up to the thesis, and does each have evidence?</p>`,
    cam: { target: [ST.plan + 1, 2.8, 0], az: -8, el: 16, dist: 54 }, lit: 'plan', look: {}, scene: 'plan',
    fig: "사십 분 중 오 분은 계획",
  },
  {
    kicker: "Q3 · 본론 문단", title: "본론 문단", sub: "주장, 구체적인 근거, 해설",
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
    fig: "해설이 둘을 이어 줌",
  },
  {
    kicker: "Q3 · 반론", title: "반론과 재반박", sub: "인정하고, 반박하고, 논박하기",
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
    fig: "밀리고, 받쳐짐",
  },
  {
    kicker: "Q3 · 논지 한정하기", title: "한정된 논지", sub: "기둥에 맞게 다듬은 지붕",
    body: `
      <p class="lede">An absolute claim promises more than any forty-minute essay can hold up. Qualifying it makes it stronger, not weaker.</p>
      <p>The figure gives the roof an overhang (“always”, “everyone”) wider than its columns. It sags at the ends, where no evidence holds it. Trimmed with modifiers, it fits.</p>
      <table class="data"><tr><th>absolute</th><td>${M.QUAL.absolute}</td></tr><tr><th>qualified</th><td>${M.QUAL.qualified}</td></tr></table>
      <p>“Because arguments are usually part of ongoing discourse, effective arguments often avoid expressing claims, reasoning, and evidence in absolute terms”. Writers “use words, phrases, and clauses as <b>modifiers</b> to qualify or limit the scope of an argument”: <i>most</i>, <i>often</i>, <i>usually</i>, <i>for students</i>, <i>when …</i>, <i>unless …</i>, <i>only if …</i>.</p>
      <p>Qualify by scope (who, when, under what conditions), not by hedging every sentence. <i>Perhaps it may sometimes be possible</i> is not a qualification; it is a retreat. The qualified thesis above still takes a side and still needs a defense: it is a defensible position, and it tells the reader exactly where the essay’s claims will go.</p>
      <p>A thesis also stays open to revision. “Consideration and use of new evidence may require revision of the thesis statement and/or changes to the line of reasoning”. If your best evidence turns out to support a narrower claim, narrow the thesis to match, and leave yourself room in the introduction to do it.</p>`,
    cam: { target: [ST.trim, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'qthesis', look: {}, scene: 'trim',
    fig: "알맞게 다듬음",
  },
  {
    kicker: "Q3 · 채점 B항목", title: "근거와 해설, 0점에서 4점", sub: "다섯 개의 구간",
    body: `
      <p class="lede">B항목은 여섯 점 중 네 점이며, 에세이 전체를 읽습니다. 근거, 해설, 그리고 둘이 추론의 흐름을 이루는지를 봅니다.</p>
      ${bands}
      <p>그림은 구간마다 건물 하나를 그립니다. 근거가 없으면 논지는 바닥에 누워 있습니다. 일반적인 근거라면 기초가 비어 있고 기둥은 뭉툭한 토막입니다. 2점에서는 주장 하나만 잘 세워지고 나머지는 그렇지 못해 지붕이 기웁니다. 3점에서는 모든 기초가 단단하지만 주장 하나의 해설이 모자랍니다. 4점에서는 모든 기둥이 끝까지 닿습니다.</p>
      <p>채점 지침은 구간을 가르는 기준을 이렇게 말합니다.</p>
      <ul>
        <li><b>2점</b>: 구체적인 근거와 막연한 일반론이 섞여 있고, 설명이 단순하거나 부정확하거나 되풀이되며, 한 가지는 잘 말하지만 여러 가지는 그러지 못하고, 주장들 사이의 연결이 설명되지 않아 “a line of reasoning is not clearly established.”</li>
        <li><b>3점</b>: 근거가 주장들을 한결같이 뒷받침하고 논증이 여러 뒷받침 주장으로 이루어진 추론의 흐름으로 짜여 있지만, 해설이 일부 근거를 통합하지 못하거나 핵심 주장을 뒷받침하지 못할 수 있습니다.</li>
        <li><b>4점</b>: 위와 같고, 각 주장의 근거가 “clearly explained”입니다.</li>
      </ul>
      <p>규칙이 하나 더 있습니다. 문법이나 표기상의 오류가 의사소통을 방해하는 글은 네 번째 점수를 받을 수 없습니다.</p>`,
    cam: { target: [ST.bands, 2.0, 0], az: -4, el: 12, dist: 78 }, lit: 'marker', look: {}, scene: 'bands',
    fig: "B항목, 구간별로",
  },
  {
    kicker: "Q3 · 채점 B항목", title: "한 문단, 1점에서 4점까지", sub: "단계별로 고쳐 나가는 예시 문단",
    body: `
      <p class="lede">B항목은 문단 하나가 아니라 에세이 전체를 채점합니다. 하지만 점수를 올리는 동작은 문단마다 일어납니다. 여기 Atlas가 쓴 과제문에 대한 Atlas가 쓴 본론 문단이 하나 있고, 이를 세 번 고쳤습니다.</p>
      ${bq(PROMPT_E, "Atlas 과제문이며, 인용문은 “Self-Reliance”에서 온 것입니다")}
      <p>논지: <i>Changing your mind is a strength when you stay consistent about how you decide, not about what you decided.</i></p>
      ${bq("Many inventors changed their ideas and became successful. People in history were not always consistent. This shows that consistency is not always good.", "1점 구간과 같음: 일반적인 근거, 요약")}
      ${bq("The Wright brothers changed their minds. In 1901 their glider did not fly the way they expected, so they built a wind tunnel. This shows that changing your mind can lead to success. Many scientists also change their theories.", "2점 구간과 같음: 구체적인 근거가 일부 있으나 설명이 단순하고 일반론이 섞임")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. Their inconsistency led to success.", "3점 구간과 같음: 구체적인 근거는 있으나 해설이 빈약함")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. What carried them was not loyalty to a plan but loyalty to a method: they were consistent about testing and inconsistent about results. Emerson’s “foolish” consistency is the second kind, holding a conclusion after the evidence has turned against it. The useful kind is a commitment to how you decide, which is why stubbornness is not the same as principle.", "4점 구간과 같음: 구체적인 근거를 일관되게 설명하고 추론의 흐름에 연결함")}
      <p>고칠 때마다 한 가지를 합니다. 일반적인 것을 구체적인 것으로 바꾸고, 그다음 요약을 덜어 내고, 그다음 근거가 무엇을 증명하는지, 그것이 논지를 어떻게 앞으로 나아가게 하는지를 설명합니다.</p>`,
    cam: { target: [ST.bands + 9.15, 2.0, 0], az: -10, el: 12, dist: 40 }, lit: 'band4', look: {}, scene: 'bands',
    fig: "도달하도록 고침",
  },
  {
    kicker: "Q3 · 채점 C항목", title: "Sophistication", sub: "복잡성, 맥락, 제 몫을 하는 문체",
    body: `
      <p class="lede">C항목은 일 점짜리입니다. “Demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.” 채점 기준표에서 가장 얻기 어려운 점수이며, 채점 지침은 이를 얻는 방법 네 가지를 듭니다.</p>
      <ol>${M.ROUTES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>그림은 처음 두 가지를 보여 줍니다. 논증의 바닥이 <b>더 넓은 맥락</b>으로 넓어지고 그 둘레로 다른 입장들이 올라옵니다. 그다음 두 힘이 반대쪽에서 지붕을 당기는데 지붕이 둘 다 버팁니다. 무시하지 않고 탐구한 <b>긴장</b>입니다.</p>
      <p>지침이 직접 든 예 가운데 점수를 받지 <i>못하는</i> 경우는 다음과 같습니다.</p>
      <ul>
        <li>맥락이라며 내놓는 거창한 일반화: “In a world where …”, “Since the beginning of time …”</li>
        <li>다른 논증을 슬쩍 비치기만 하는 것: “While some may argue that …”, “Some people say …”</li>
        <li>논증에 도움이 되지 않는 복잡한 문장이나 어휘.</li>
      </ul>
      <p>그리고 이 점수는 “awarded only if the sophistication of thought or complex understanding is part of the student’s argument, not merely a phrase or reference.” 결론에 영리한 문장 하나를 두는 것으로는 부족합니다. 미리 계획하세요. 진짜 긴장이 담긴 논지를 고르고(단순함은 우리를 자유롭게 하지만 어떤 의무는 덜어 낼 수 없다), 본론 문단마다 그것을 시험하고, 논증이 과제문 너머로 무엇을 함의하는지, 또는 어디서 더는 참이 아니게 되는지로 끝맺으세요.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 18, dist: 52 }, lit: 'context', look: {}, scene: 'context',
    fig: "맥락 속의 논증",
  },
  {
    kicker: "Q3 · 서론과 결론", title: "서론과 결론", sub: "시간에 쫓기며 들어가고 나오기",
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
    fig: "들어가서, 지나서, 나오기",
  },
  {
    kicker: "Q3 · 예시 에세이", title: "완성된 예시 에세이", sub: "Thoreau의 “Simplify, simplify”에 대하여",
    body: `
      <p class="lede">An Atlas-written essay of the kind a strong student can write in forty minutes, on the prompt from this chapter.</p>
      ${bq(PROMPT_T, "과제문(Atlas가 씀)")}
      <blockquote>
        <p>Thoreau went to Walden Pond to front what he called “only the essential facts of life,” and the advice he brought back, “Simplify, simplify,” sounds like a call to own less and do less. But the people who have simplified well did not end up with emptier lives; they ended up with fuller attention. Simplifying is worth it only when what we cut makes room for something that matters more, a test that many of our simplifications fail.</p>
        <p>Thoreau’s own experiment shows that simplicity was a means, not an end. He lived at the pond, by his own count, “two years and two months,” and then returned to town. Even in the woods he could not escape obligation: near the end of his first summer he was jailed for refusing to pay a tax to a state that, he wrote, “buys and sells men, women, and children.” Clearing away a hundred small details did not free him from the one large one; it let him see it. A man who needs little cannot easily be threatened with losing it, so his simple life made his refusal possible.</p>
        <p>Benjamin Franklin simplified the other way, by adding rather than removing, and his example shows that the test is purpose, not quantity. In his <i>Autobiography</i> he describes “a little book” with a page for each of thirteen virtues, ruled in red ink into a column for each day, and he gave “a week’s strict attention” to one virtue at a time. That is more detail, not less. Yet it simplified his days, because it turned a vague ambition, to be good, into one task a week. What makes an act simplifying is not how much it removes but whether it points attention at what matters.</p>
        <p>The same test explains why so many modern simplifications fail. Last spring I deleted every app on my phone except messages and a calendar, and for two weeks I felt lighter. Then I noticed I was spending the saved hours on the same feeds in a browser. I had cut the icons, not the habit, and nothing had filled the space. When I later quit one of my two clubs to take a weekend job my family needed, the cut held, because it had a purpose. Some will say that calm is valuable for its own sake. There is truth in that: rest is something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</p>
        <p>“Simplify, simplify” is half of an instruction. The other half, which Thoreau’s life supplies and his slogan leaves out, is <i>for the sake of what?</i> The question matters more now that simplicity is sold to us as another app or a tidier planner. Each promises less; the honest test is whether it gives us more of what we would choose to attend to.</p>
      </blockquote>
      <p>Its quotations are verbatim: Walden’s opening chapter, “Economy,” gives the two years and two months, and “The Village” the jailing; Franklin’s book of virtues and its weekly plan are in his <i>Autobiography</i>.<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt · https://www.gutenberg.org/cache/epub/20203/pg20203.txt --></p>`,
    cam: { target: [ST.essay + 0.5, 2.6, 0], az: 10, el: 14, dist: 48 }, lit: 'body', look: {}, scene: 'essay',
    fig: "에세이 한 편 전체",
  },
  {
    kicker: "Q3 · 예시 채점", title: "예시를 항목별로 채점하기", sub: "논지, 근거와 해설, 정교함",
    body: `
      <p class="lede">이 예시는 ${M.MAX}점 중 ${M.SAMPLE_TOTAL}점을 받습니다. 그림은 항목마다 점수를 하나씩 더해 갑니다.</p>
      <p><b>A항목, ${row('A').max}점 중 ${M.SAMPLE.A}점.</b> 서론의 마지막 문장이 옹호할 만하고 한정된 입장을 취합니다. 단순하게 사는 일은 덜어 낸 자리가 더 중요한 무언가를 위한 여지가 될 때 <i>에만</i> 가치가 있다는 것입니다. 되풀이도, 양쪽 모두도, 누구나 아는 사실도 아닙니다. 합리적인 독자라면 동의하지 않을 수 있습니다.</p>
      <p><b>B항목, ${row('B').max}점 중 ${M.SAMPLE.B}점.</b> 모든 주장에 구체적인 근거가 있습니다. Thoreau의 이 년 두 달과 감옥에서의 하룻밤(역사와 독서), Franklin의 열세 가지 덕목을 적은 책(독서), 지운 앱과 그만둔 동아리(개인 경험)입니다. 해설은 각 예가 무엇을 증명하는지를 일관되게 설명합니다(“a man who needs little cannot easily be threatened with losing it”, “not how much it removes but whether it points attention at what matters”). 주장들은 추론의 흐름을 이룹니다. 수단으로서의 단순함(Thoreau), 시험은 목적이라는 것(Franklin), 그 시험이 실패를 설명한다는 것(경험)입니다. 문단마다 앞 문단과 이어 주는 말로 시작합니다.</p>
      <p><b>C항목, ${row('C').max}점 중 ${M.SAMPLE.C}점.</b> 이 에세이는 긴장을 한 번이 아니라 글 전체에서 탐구합니다. Thoreau와 Franklin은 서로 반대 방향으로 단순화하는데, 에세이는 하나의 시험으로 둘을 풀어냅니다. 실제 반대 의견(그 자체를 위한 평온)을 슬쩍 비치기만 하지 않고 인정하고 반박합니다. 그리고 결론은 논증을 더 넓은 맥락, 곧 상품으로 팔리는 단순함 속에 놓는데, 이는 거창한 일반화가 아니라 함의입니다. 정교함이 한 구절이 아니라 논증의 일부입니다.</p>
      <p>점수를 잃게 하는 경우: Franklin 문단의 해설을 빼면 B항목은 3으로 떨어집니다. 논지를 “Simplifying has pros and cons”로 바꾸면 A항목은 0이지만 B항목은 그래도 채점됩니다. 인정과 Franklin과의 대비를 빼면 C항목은 받기 어렵습니다.</p>`,
    cam: { target: [ST.score, 3.0, 0], az: -6, el: 10, dist: 40 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "항목별로 여섯 점 만점",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bandFacts = b => () => [['points', `4개 중 ${b.pts}개`], ['evidence', b.evidence], ['commentary', b.commentary]];
const BP = Object.fromEntries(M.BANDS.map((b, i) => [`band${i}`, { text: `B항목 ${b.pts}점: ${b.pts === 0 ? "논지가 바닥에 누워 있고 아무것도 받치지 못함" : b.pts === 1 ? "비어 있는 기초와 뭉툭한 기둥: 일반적인 근거를 요약함" : b.pts === 2 ? "주장 하나는 잘 세웠고 나머지는 그렇지 못함: 지붕이 기욺" : b.pts === 3 ? "모든 기초가 단단하지만 주장 하나의 해설이 모자람" : "모든 주장이 구체적인 근거 위에 있고 모든 기둥이 끝까지 닿음"}.`, facts: bandFacts(b) }]));
const rowFacts = k => s => { const n = M.scoreN(M.U(s, 'score')), r = row(k); const before = k === 'A' ? 0 : k === 'B' ? M.SAMPLE.A : M.SAMPLE.A + M.SAMPLE.B; return [['row', `${r.key}: ${r.name}`], ['skills', r.skills], ["예시가 받는 점수", `${Math.min(Math.max(n - before, 0), M.SAMPLE[k])} of ${r.max}`]]; };
export const PLATES = {
  ground: { text: "과제문: 그 구체적인 주제가 논증 전체가 서 있는 바닥입니다. 이것을 벗어나 쓰면 에세이는 과제문에 답하지 않은 것입니다.", facts: () => [["고정된 문구", `${M.STABLE} …`]] },
  evidence: { text: "근거: 기초입니다. 구체적인 사실, 예, 세부, 경험이며 각각 주장 하나 아래에 놓입니다.", facts: () => [['kinds', "독서, 역사, 시사 문제, 관찰, 경험"]] },
  claims: { text: "주장: 기둥이며 본론 문단마다 하나씩입니다. 각각 논지가 참인 이유이고, 저마다 자기 근거가 필요합니다.", facts: () => [['typical', 'three']] },
  thesis: { text: "논지: 지붕이며, 에세이 전체가 옹호하는 입장입니다. A항목은 옹호할 만하고 과제문에 답하기만 하면 된다고 요구합니다.", facts: () => [["A항목", `0–${row('A').max}`]] },
  counter: { text: "반론: 논지에 맞서는 가장 강한 주장이며, 한쪽에서 논지를 밉니다.", facts: s => [['now', M.windStep(M.U(s, 'building'))]] },
  rebuttal: { text: "재반박: 반대 의견에서 참인 부분은 인정하고 나머지에 답하여 논지를 받쳐 줍니다.", facts: () => [['moves', "인정 · 반박 · 논박"]] },
  sheet: { text: "과제문: 서론, 그다음 과제 문장 하나.", facts: () => [['task', "argue your position: 주장을 세우고 근거로 뒷받침하기"]] },
  pintro: { text: "서론은 해마다 바뀝니다. 인용문과 그 저자, 개념, 또는 어떤 쟁점의 배경입니다.", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].kind]] },
  stable: { text: "고정된 문구이며 문제 3의 모든 과제문에서 똑같습니다.", facts: () => [['text', `${M.STABLE} [specific subject].`]] },
  slot: { text: "구체적인 주제: 대괄호 안의 부분이며, 논지가 입장을 취해야 하는 대상입니다.", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject]] },
  subject: { text: "주제를 단어 하나씩 봅니다. 대부분의 단어는 정의할 필요가 없습니다.", facts: () => [['subject', M.WORDS.join(' ')]] },
  terms: { text: "핵심어: 여러분의 입장이 그 뜻을 정하는 단어들입니다.", facts: () => Object.keys(M.OPEN).map(k => [k, M.OPEN[k].join(' ')]) },
  questions: { text: "핵심어가 던지는 질문들입니다. 여러분의 답이 논지와 그 한계가 됩니다.", facts: () => Object.values(M.OPEN).flat().map(q => ['', q]) },
  claimsA: { text: "근거 위의 주장들이며, 논지가 있다면 그것을 떠받칠 준비가 되어 있습니다.", facts: () => [['claims', '3']] },
  candidate: { text: "시험 중인 논지입니다. 옹호할 만한 입장만 기둥 위에 남습니다.", facts: s => { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return [['thesis', `“${t.text}”`], ["A항목", t.verdict]]; } },
  drawers: { text: "근거 서랍 다섯 개. 문제 3에는 자료가 없으니, 이것이 여러분의 자료입니다.", facts: s => { const sc = M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k]; return [['drawer', sc.name], ['example', sc.ex]]; } },
  pile: { text: "쓰기 전에 모아 둔 여러분의 근거: 주장 셋에 충분하고, 종류가 한 가지가 아닙니다.", facts: s => [['gathered', `${Math.min(M.turn(s, 'sources', M.SOURCES.length).k + 1, M.SOURCES.length)} of ${M.SOURCES.length}`]] },
  solid: { text: "구체적인 근거: 확인할 수 있어서 버팁니다.", facts: () => [['example', M.SPEC.specific]] },
  hollow: { text: "일반적인 근거: 확인할 수 없어서 독자의 의심 앞에서 갈라집니다.", facts: () => [['example', M.SPEC.general]] },
  claimL: { text: "구체적인 근거 위의 주장.", facts: () => [['holds', 'yes']] },
  claimR: { text: "일반적인 근거 위의 같은 주장.", facts: s => [['holds', M.footU(M.U(s, 'footing')).crack > 0.5 ? "아니요: 가라앉음" : "아직 하중이 실리지 않음"]] },
  load: { text: "독자의 의심: 모든 주장이 견뎌야 하는 하중입니다. AP 채점자는 교육받았고, 공정하며, 아직 설득되지 않았습니다.", facts: () => [['reader', "회의적이지만 적대적이지는 않음"]] },
  clock: { text: `에세이 하나에 약 ${E.per}분, 대략 ${P.map(p => `${p.min} ${p.name}`).join(' · ')}(으)로 나눕니다.`, facts: s => { const m = M.planMin(M.U(s, 'plan')); return [['minute', `${m.toFixed(1)} of ${M.PLAN_MIN}`], ['now', M.planStep(m)]]; } },
  plan: { text: "계획: 논지 하나, 쌓아 올리는 순서로 놓은 주장 셋, 각각 아래에 근거 하나.", facts: () => [['time', `${P[0].min} minutes`]] },
  draft: { text: "계획대로 쓴 에세이: 서론, 본론 문단 셋, 결론, 그리고 다시 읽기.", facts: () => [['paragraphs', `${M.PARTS.length}`]] },
  evid: { text: "문단의 근거: 구체적인 예 하나.", facts: () => [['example', M.SPEC.specific]] },
  claim: { text: "주장: 문단의 첫 문장이며, 논지가 성립하는 이유 하나입니다.", facts: () => [['not', "사실, 화제, 또는 요약"]] },
  commentary: { text: "해설: 근거가 어떻게, 왜 주장을 증명하는지, 그리고 그 주장이 논지에 무엇을 더하는지.", facts: s => [['now', M.colStep(M.U(s, 'column'))]] },
  share: { text: "논지에서 이 문단이 맡은 몫: 해설이 제자리에 놓인 뒤 문단이 떠받치는 것.", facts: () => [["운반 수단", "해설"]] },
  nocomment: { text: "근거와 주장 사이에 해설이 없음: 연결은 독자에게 맡겨지고, 독자는 대개 그러지 못합니다.", facts: () => [["B항목", "설명이 아니라 요약"]] },
  claimsQ: { text: "주장: 근거가 실제로 뒷받침할 수 있는 것.", facts: () => [['claims', '3']] },
  qthesis: { text: "논지: 범위와 조건을 나타내는 수식어로 한정해, 주장만큼의 폭을 가집니다.", facts: () => [['qualified', M.QUAL.qualified]] },
  overhang: { text: "지나친 확대: 근거가 떠받칠 수 있는 것보다 더 많은 것을 약속하는 절대적인 말.", facts: () => [['absolute', M.QUAL.absolute]] },
  marker: { text: "읽고 있는 구간. B항목은 에세이 전체를 0점에서 4점까지 채점합니다.", facts: s => { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return [['points', `${b.pts}`], ['evidence', b.evidence], ['commentary', b.commentary]]; } },
  ...BP,
  context: { text: "더 넓은 맥락: 논증이 과제문 너머로 함의하는 것과 그 한계.", facts: () => [["C항목", `0–${row('C').max}`]] },
  yours: { text: "여러분의 논증: 주장 위에 놓인 논지이며, 이제 여러 목소리 가운데 하나입니다.", facts: () => [['claims', '3']] },
  others: { text: 'Other positions: “effectively entering into an ongoing conversation about a subject means engaging the positions that have already been considered and argued about”.', facts: () => [['engage', "인정하고, 반박하고, 논박하기"]] },
  tension: { text: "긴장: 둘 다 참이면서 서로 맞당기는 두 가지이며, 한 번 이름만 붙이는 것이 아니라 에세이 전체에서 탐구합니다.", facts: () => [['example', "단순함은 우리를 자유롭게 한다. 어떤 의무는 덜어 낼 수 없다"]] },
  intro: { text: "서론: 생각을 여러분의 말로 틀 짓고, 그다음 논지를 밝힙니다.", facts: () => [['length', "두 문장에서 네 문장"]] },
  body: { text: "본론 문단: 주장, 구체적인 근거, 해설이 앞의 것 위에 차례로 쌓입니다.", facts: () => [['count', "보통 3"]] },
  conclusion: { text: "결론: 확장된 논지, 그리고 과제문 너머에서 그것이 왜 중요한지.", facts: () => [['answers', "so what?"]] },
  links: { text: "추론의 흐름: 각 주장이 앞의 주장에서 어떻게 이어지는지 보여 주는 연결 표현.", facts: () => [['examples', "even so · the same is true · more telling still"]] },
  rowA: { text: "A항목: 과제문에 옹호할 만한 입장을 담은 논지로 답함.", facts: rowFacts('A') },
  rowB: { text: "B항목: 모든 주장에 구체적인 근거가 있고, 일관되게 설명되며, 추론의 흐름 안에 있음.", facts: rowFacts('B') },
  rowC: { text: "C항목: 사고의 정교함 또는 수사적 상황에 대한 복합적인 이해.", facts: rowFacts('C') },
};
