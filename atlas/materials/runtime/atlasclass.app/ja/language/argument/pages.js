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
const rubric = `<table class="data"><tr><th>row</th><th>採点対象</th><th>点</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>0–${r.max}</td></tr>`).join('')}<tr><td></td><td>合計</td><td>${M.MAX}</td></tr></table>`;
const bands = `<table class="data"><tr><th>点</th><th>根拠</th><th>commentary</th></tr>${M.BANDS.map(b => `<tr><td>${b.pts}</td><td>${b.evidence}</td><td>${b.commentary}</td></tr>`).join('')}</table>`;
const planTable = `<table class="data"><tr><th>分</th><th>やること</th></tr><tr><td>0–1</td><td>${M.planStep(0.5)}</td></tr><tr><td>1–2</td><td>${M.planStep(1.5)}</td></tr><tr><td>2–4</td><td>${M.planStep(3)}</td></tr><tr><td>4–${P[0].min}</td><td>${M.planStep(4.5)}</td></tr><tr><td>${P[0].min}–${P[0].min + P[1].min}</td><td>${M.planStep(20)}</td></tr><tr><td>${P[0].min + P[1].min}–${M.PLAN_MIN}</td><td>${M.planStep(38)}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "第7章", title: "論証エッセイ", sub: "Question 3：立場を、守り抜く",
    body: `
      <p class="lede">試験の最後のエッセイは、あるアイデアを示して、あなたはそれをどう考えるかを問います。資料も文章もなく、根拠は自分の知識から引き出します。</p>
      <p>図は、この章全体を1枚の絵にしたものです。論証は、プロンプトの地面に建つ建物です。<b>thesis（主張）</b>は屋根で、あなたの立場です。屋根は柱に支えられ、その柱が<b>claim（論点）</b>で、本論の段落1つにつき1本です。どの柱も<b>evidence（根拠）</b>の土台の上に立っています。反論が建物を押しても反駁が支え、建物はこの試練を経ていっそう強く立ちます。</p>
      <p>Question 3 は Section II の ${E.essays} 本のエッセイの1つです。Section II は2時間15分（${E.minutes}分で、${E.reading}分の読解時間を含む）で、得点の ${E.share}% を占めます。1本のエッセイにかける時間は約 ${E.per} 分が目安です。各エッセイは、3つの row で ${E.points} 点満点で採点されます。</p>
      ${rubric}
      <p>この章は、エッセイを書く順に進みます。プロンプト、その語句、立場、根拠、計画、各段落、反論、そして見本つきで各 rubric の row、最後に row ごとに採点した1本のエッセイ全体です。</p>`,
    cam: { target: [ST.building - 3, 4.0, 0], az: -10, el: 10, dist: 62 }, lit: 'thesis', look: {}, scene: 'building',
    fig: "論証を組み立てる",
  },
  {
    kicker: "Q3 · プロンプト", title: "プロンプトと、変わらない文言", sub: "あるアイデアと、決して変わらない1文",
    body: `
      <p class="lede">Question 3 のプロンプトはどれも同じ形をしています。序文があり、そのあとに、新しい主題を入れた同じ指示文が続きます。</p>
      <p>序文は、書き手についての一言を添えた引用のこともあれば、概念や、ある問題の背景のこともあります。CED の例では、飛行家 Anne Morrow Lindbergh を引用して、未知を探検することの価値を問います。そのあとに<b>stable wording（変わらない文言）</b>が来ます。毎年同じ文です。</p>
      ${bq(`${M.STABLE} [specific subject from the introduction].`, "CED の変わらないプロンプト文言、Question 3")}
      <p>角かっこの部分が<b>specific subject（具体的な主題）</b>です。あなたの thesis が立場をとらなければならない対象です。図では、Atlas が書いた3つの主題を同じ枠に差し込みます。${M.PROMPTS.map(p => `<i>${p.subject}</i>`).join('; ')}。</p>
      <p>課題の動詞は <i>argue your position</i> で、CED はこれを “Formulate a claim and support it with evidence.” と定義しています。分析でも要約でもありません。引用や書き手の考えを説明することは求められていません。賛成でも反対でも、限定つきの中間の立場でもかまいませんが、守るのは<i>あなた自身の</i>立場でなければなりません。</p>
      <p>この問いが見るのは4つです。守れる立場をもつ thesis、line of reasoning を支える根拠、その根拠がどう支えるかを説明する commentary、そして修辞的状況の理解です。文法と句読点は、誤りが意味のじゃまになる場合にだけ考慮されます。</p>`,
    cam: { target: [ST.prompt, 4.6, 0], az: -6, el: 6, dist: 52 }, lit: 'slot', look: {}, scene: 'prompt',
    fig: "1文、新しい主題",
  },
  {
    kicker: "Q3 · プロンプトを読む", title: "プロンプトのアイデアを読む", sub: "主題、その語句、その限界",
    body: `
      <p class="lede">Spend your first minute on the subject, not on the quotation’s author. Mark its key terms: the words your position has to define.</p>
      <p>Take an Atlas prompt built on a line from Thoreau:</p>
      ${bq(PROMPT_T, "Atlas のプロンプト。引用は Walden の “Where I Lived, and What I Lived For” から")}
      <p>The subject is <i>${M.PROMPTS[0].subject}</i>. Its key terms are <i>value</i> and <i>simplifying</i>. The figure lifts each one and opens it into the questions it raises:</p>
      <ul>
        <li><b>value</b>: ${M.OPEN.value.join(' ')} Value for the person simplifying, or for the people who depend on them?</li>
        <li><b>simplifying</b>: ${M.OPEN.simplifying.join(' ')} Cutting possessions, commitments, choices, distractions?</li>
      </ul>
      <p>Your answers to those questions are your position. A writer who decides that simplifying is valuable when it is chosen, and cuts what is habit rather than duty, already has a thesis and its limits.</p>
      <p>Then think about the <b>rhetorical situation</b>: you are writing for an educated reader who does not yet agree with you and who knows nothing about your life. That reader needs your terms defined and your evidence spelled out. Definition is itself a method of development: it relates the characteristics of an idea, often with examples.</p>`,
    cam: { target: [ST.terms, 3.2, 0], az: -4, el: 10, dist: 46 }, lit: 'terms', look: {}, scene: 'terms',
    fig: "キーワードを開く",
  },
  {
    kicker: "Q3 · rubric の row A", title: "守れる立場", sub: "片側に立ち、擁護が必要な形で述べる",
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
    fig: "立場だけが立っていられる",
  },
  {
    kicker: "Q3 · 根拠を見つける", title: "根拠はどこから来るか", sub: "読書、歴史、時事、観察、経験",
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
    fig: "五つの根拠の引き出し",
  },
  {
    kicker: "Q3 · 具体的な根拠", title: "具体は一般に勝る", sub: "もちこたえる土台と、ひびの入る土台",
    body: `
      <p class="lede">The rubric’s dividing line between a weak and a strong essay is the word <i>specific</i>.</p>
      <p>The figure puts the same claim on two footings under the same load, the reader’s doubt. One holds; one is hollow and cracks.</p>
      <table class="data cols"><tr><th>general (hollow)</th><th>specific (solid)</th></tr><tr><td>${M.SPEC.general}.</td><td>${M.SPEC.specific}.</td></tr></table>
      <p><b>General evidence</b> (“many people”, “throughout history”, “society today”) cannot be checked, so it cannot persuade. Row B’s 1-point band “tend[s] to focus on summary of evidence rather than specific details.” <b>Specific evidence</b> names a person, a place, a date, a number, a moment, a quoted phrase. The 3- and 4-point bands “focus on the importance of specific details to build an argument.”</p>
      <p>The Walden detail is real. Thoreau wrote that near the end of his first summer at the pond he was “seized and put into jail, because, as I have elsewhere related, I did not pay a tax to, or recognize the authority of, the state which buys and sells men, women, and children, like cattle at the door of its senate-house.”<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “The Village”) --></p>
      <p>To make evidence specific, ask four questions: who exactly? when? what happened, in one concrete detail? what number or words? One specific example, explained, outweighs three general ones listed. Accuracy matters too: a wrong date or a misattributed quotation weakens the footing you meant to build.</p>`,
    cam: { target: [ST.footing, 3.4, 0], az: -6, el: 10, dist: 42 }, lit: 'hollow', look: {}, scene: 'footing',
    fig: "同じ荷重、二つの土台",
  },
  {
    kicker: "Q3 · 計画", title: "五分の計画", sub: "書く前の line of reasoning",
    body: `
      <p class="lede">The recommended ${E.per} minutes split roughly into ${P.map(p => `${p.min} to ${p.name}`).join(', ')}. The five minutes of planning decide the score more than any others.</p>
      ${planTable}
      <p>The plan is a <b>line of reasoning</b>: claims in an order that builds toward the thesis. Writers “may express a claim and then develop a line of reasoning to justify the claim”, and “the sequence of paragraphs in a text reveals the argument’s line of reasoning”. Order claims so each one depends on, or goes further than, the one before: from a case that sets up the idea, to one that tests it, to one that extends it. The figure lays the thesis bar, three claim stones joined by the line, and one evidence chip under each.</p>
      <p>Choose a <b>method of development</b> that suits the thesis: cause-effect (simplifying causes …), comparison-contrast (Thoreau’s simplicity against Franklin’s), definition (what counts as simplifying), narration (one experience, reflected on).</p>
      <p>A line of reasoning with a flaw, such as a claim that does not follow or evidence that proves something else, “may render an argument specious or illogical”. Five minutes of planning is where that gets caught. Before you write, read your three claims in order: do they add up to the thesis, and does each have evidence?</p>`,
    cam: { target: [ST.plan + 1, 2.8, 0], az: -8, el: 16, dist: 54 }, lit: 'plan', look: {}, scene: 'plan',
    fig: "四十分、うち五分は計画",
  },
  {
    kicker: "Q3 · 本論の段落", title: "本論の段落", sub: "claim、具体的な根拠、commentary",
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
    fig: "Commentary が両者をつなぐ",
  },
  {
    kicker: "Q3 · 反論", title: "反論と反駁", sub: "認める、反駁する、論破する",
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
    fig: "押されて、支えられる",
  },
  {
    kicker: "Q3 · thesis に限定をつける", title: "限定つきの thesis", sub: "柱に合わせて切りつめた屋根",
    body: `
      <p class="lede">An absolute claim promises more than any forty-minute essay can hold up. Qualifying it makes it stronger, not weaker.</p>
      <p>The figure gives the roof an overhang (“always”, “everyone”) wider than its columns. It sags at the ends, where no evidence holds it. Trimmed with modifiers, it fits.</p>
      <table class="data"><tr><th>absolute</th><td>${M.QUAL.absolute}</td></tr><tr><th>qualified</th><td>${M.QUAL.qualified}</td></tr></table>
      <p>“Because arguments are usually part of ongoing discourse, effective arguments often avoid expressing claims, reasoning, and evidence in absolute terms”. Writers “use words, phrases, and clauses as <b>modifiers</b> to qualify or limit the scope of an argument”: <i>most</i>, <i>often</i>, <i>usually</i>, <i>for students</i>, <i>when …</i>, <i>unless …</i>, <i>only if …</i>.</p>
      <p>Qualify by scope (who, when, under what conditions), not by hedging every sentence. <i>Perhaps it may sometimes be possible</i> is not a qualification; it is a retreat. The qualified thesis above still takes a side and still needs a defense: it is a defensible position, and it tells the reader exactly where the essay’s claims will go.</p>
      <p>A thesis also stays open to revision. “Consideration and use of new evidence may require revision of the thesis statement and/or changes to the line of reasoning”. If your best evidence turns out to support a narrower claim, narrow the thesis to match, and leave yourself room in the introduction to do it.</p>`,
    cam: { target: [ST.trim, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'qthesis', look: {}, scene: 'trim',
    fig: "切りつめてちょうどよく",
  },
  {
    kicker: "Q3 · rubric の row B", title: "根拠と commentary、0から4点", sub: "五つの段階",
    body: `
      <p class="lede">Row B は六点のうち四点を占め、エッセイ全体を読みます。根拠、commentary、そしてそれらが line of reasoning を築いているかどうかです。</p>
      ${bands}
      <p>図は、各段階を1棟の建物として描きます。根拠がなければ、thesis は地面に横たわります。一般的な根拠では、土台は空洞で、柱は切り株のままです。2点では、1つの claim はよくできていて、他はそうでないため、屋根が傾きます。3点では、どの土台もしっかりしていますが、1つの claim の commentary が足りません。4点では、すべての柱が屋根に届きます。</p>
      <p>判定規則は、段階を分けるものを次のように示しています。</p>
      <ul>
        <li><b>2点</b>：具体的な根拠と漠然とした一般論が混ざる。説明が単純、不正確、または繰り返しになる。1つの点はうまく述べるが、複数はそうでない。claim どうしのつながりが説明されず、“a line of reasoning is not clearly established.”</li>
        <li><b>3点</b>：根拠が一貫して claim を支え、論証が複数の支える claim からなる line of reasoning として組み立てられている。ただし、commentary が一部の根拠を統合できていない、または重要な claim を支えきれていないことがある。</li>
        <li><b>4点</b>：同じで、さらに各 claim の根拠が “clearly explained.”</li>
      </ul>
      <p>もう一つの規則：文法や表記の誤りが意思疎通のじゃまになる文章は、4点目を得られません。</p>`,
    cam: { target: [ST.bands, 2.0, 0], az: -4, el: 12, dist: 78 }, lit: 'marker', look: {}, scene: 'bands',
    fig: "Row B、段階ごとに",
  },
  {
    kicker: "Q3 · rubric の row B", title: "1つの段落を、1点から4点へ", sub: "見本の段落を、段階的に改善する",
    body: `
      <p class="lede">Row B はエッセイ全体を採点するもので、1つの段落を採点するものではありません。けれども得点を上げる動きは、段落ごとに起こります。ここでは、Atlas のプロンプトに対して Atlas が書いた本論の段落を1つ、三回書き直します。</p>
      ${bq(PROMPT_E, "Atlas のプロンプト。引用は “Self-Reliance” から")}
      <p>Thesis：<i>Changing your mind is a strength when you stay consistent about how you decide, not about what you decided.</i></p>
      ${bq("Many inventors changed their ideas and became successful. People in history were not always consistent. This shows that consistency is not always good.", "1点の段階に近い：一般的な根拠、要約")}
      ${bq("The Wright brothers changed their minds. In 1901 their glider did not fly the way they expected, so they built a wind tunnel. This shows that changing your mind can lead to success. Many scientists also change their theories.", "2点の段階に近い：いくらか具体的な根拠、単純な説明、一般論")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. Their inconsistency led to success.", "3点の段階に近い：具体的な根拠、commentary が薄い")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. What carried them was not loyalty to a plan but loyalty to a method: they were consistent about testing and inconsistent about results. Emerson’s “foolish” consistency is the second kind, holding a conclusion after the evidence has turned against it. The useful kind is a commitment to how you decide, which is why stubbornness is not the same as principle.", "4点の段階に近い：具体的な根拠を、一貫して説明し、line of reasoning に結びつけている")}
      <p>書き直しは、毎回1つのことをします。一般的なものを具体的なものに置き換え、次に要約を削り、最後に、根拠が何を証明し、それが thesis をどう前に進めるかを説明します。</p>`,
    cam: { target: [ST.bands + 9.15, 2.0, 0], az: -10, el: 12, dist: 40 }, lit: 'band4', look: {}, scene: 'bands',
    fig: "屋根に届くよう書き直した",
  },
  {
    kicker: "Q3 · rubric の row C", title: "洗練(Sophistication)", sub: "複雑さ、文脈、はたらきをする文体",
    body: `
      <p class="lede">Row C は一点です。“Demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.” rubric の中でいちばん取りにくい点で、判定規則はそれを得る四つの方法を挙げています。</p>
      <ol>${M.ROUTES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>図が示すのは最初の二つです。論証の地面が<b>broader context（より広い文脈）</b>へ広がり、ほかの立場がその周りに立ち上がります。次に、屋根が反対の両側から二つの力で引かれ、それを受けとめます。無視せずに探る、<b>tension（緊張関係）</b>です。</p>
      <p>規則自身の例で、得点<i>にならない</i>ものは次のとおりです。</p>
      <ul>
        <li>文脈として差し出される、大げさな一般論：“In a world where …”、“Since the beginning of time …”。</li>
        <li>ほかの論証をほのめかすだけ：“While some may argue that …”、“Some people say …”。</li>
        <li>論証を高めない、複雑な文や語彙。</li>
      </ul>
      <p>そしてこの点は “awarded only if the sophistication of thought or complex understanding is part of the student’s argument, not merely a phrase or reference.” 結論に気の利いた文が一つあるだけでは足りません。計画の段階から準備しましょう。本当の緊張関係を含む thesis を選び（簡素さは私たちを自由にするが、削れない義務もある）、本論の各段落でそれを試し、最後はプロンプトの先にその論証が何を意味するか、あるいはどこで成り立たなくなるかで締めくくります。</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 18, dist: 52 }, lit: 'context', look: {}, scene: 'context',
    fig: "文脈の中の論証",
  },
  {
    kicker: "Q3 · 序論と結論", title: "序論と結論", sub: "時間のなかで、入って、出る",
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
    fig: "入って、通って、出る",
  },
  {
    kicker: "Q3 · 見本エッセイ", title: "エッセイ全体の見本", sub: "Thoreau の “Simplify, simplify” について",
    body: `
      <p class="lede">An Atlas-written essay of the kind a strong student can write in forty minutes, on the prompt from this chapter.</p>
      ${bq(PROMPT_T, "プロンプト（Atlas 作成）")}
      <blockquote>
        <p>Thoreau went to Walden Pond to front what he called “only the essential facts of life,” and the advice he brought back, “Simplify, simplify,” sounds like a call to own less and do less. But the people who have simplified well did not end up with emptier lives; they ended up with fuller attention. Simplifying is worth it only when what we cut makes room for something that matters more, a test that many of our simplifications fail.</p>
        <p>Thoreau’s own experiment shows that simplicity was a means, not an end. He lived at the pond, by his own count, “two years and two months,” and then returned to town. Even in the woods he could not escape obligation: near the end of his first summer he was jailed for refusing to pay a tax to a state that, he wrote, “buys and sells men, women, and children.” Clearing away a hundred small details did not free him from the one large one; it let him see it. A man who needs little cannot easily be threatened with losing it, so his simple life made his refusal possible.</p>
        <p>Benjamin Franklin simplified the other way, by adding rather than removing, and his example shows that the test is purpose, not quantity. In his <i>Autobiography</i> he describes “a little book” with a page for each of thirteen virtues, ruled in red ink into a column for each day, and he gave “a week’s strict attention” to one virtue at a time. That is more detail, not less. Yet it simplified his days, because it turned a vague ambition, to be good, into one task a week. What makes an act simplifying is not how much it removes but whether it points attention at what matters.</p>
        <p>The same test explains why so many modern simplifications fail. Last spring I deleted every app on my phone except messages and a calendar, and for two weeks I felt lighter. Then I noticed I was spending the saved hours on the same feeds in a browser. I had cut the icons, not the habit, and nothing had filled the space. When I later quit one of my two clubs to take a weekend job my family needed, the cut held, because it had a purpose. Some will say that calm is valuable for its own sake. There is truth in that: rest is something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</p>
        <p>“Simplify, simplify” is half of an instruction. The other half, which Thoreau’s life supplies and his slogan leaves out, is <i>for the sake of what?</i> The question matters more now that simplicity is sold to us as another app or a tidier planner. Each promises less; the honest test is whether it gives us more of what we would choose to attend to.</p>
      </blockquote>
      <p>Its quotations are verbatim: Walden’s opening chapter, “Economy,” gives the two years and two months, and “The Village” the jailing; Franklin’s book of virtues and its weekly plan are in his <i>Autobiography</i>.<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt · https://www.gutenberg.org/cache/epub/20203/pg20203.txt --></p>`,
    cam: { target: [ST.essay + 0.5, 2.6, 0], az: 10, el: 14, dist: 48 }, lit: 'body', look: {}, scene: 'essay',
    fig: "エッセイ全体",
  },
  {
    kicker: "Q3 · 見本の採点", title: "見本を、row ごとに採点する", sub: "thesis、根拠と commentary、sophistication",
    body: `
      <p class="lede">見本は ${M.MAX} 点中 ${M.SAMPLE_TOTAL} 点を得ます。図は、row ごとに1つずつ点を加えていきます。</p>
      <p><b>Row A、${row('A').max} 点中 ${M.SAMPLE.A} 点。</b>序論の最後の文が、守れる、限定つきの立場をとっています。切るものが、より大切なものの余地を生むとき<i>に限って</i>、簡素にする価値がある、という立場です。プロンプトの言い直しでも、両論併記でも、当たり前の事実でもありません。道理をわきまえた読み手なら、反対することもありえます。</p>
      <p><b>Row B、${row('B').max} 点中 ${M.SAMPLE.B} 点。</b>どの claim にも具体的な根拠があります。Thoreau の二年二か月と留置所での一夜（歴史と読書）、Franklin の十三の徳の本（読書）、消したアプリとやめたクラブ（個人的な経験）です。commentary は、それぞれの例が何を証明するかを一貫して説明しています（“a man who needs little cannot easily be threatened with losing it”、“not how much it removes but whether it points attention at what matters”）。claim は line of reasoning をなしています。簡素さは手段である（Thoreau）、試金石は目的である（Franklin）、その試金石が失敗を説明する（経験）。どの段落も、前の段落に結びつける形で始まります。</p>
      <p><b>Row C、${row('C').max} 点中 ${M.SAMPLE.C} 点。</b>このエッセイは、緊張関係を一度だけでなく全体を通して探っています。Thoreau と Franklin は反対の方向へ簡素化しますが、エッセイはそれをただ一つの試金石で解決します。また、本物の反論（それ自体のための平穏）を、ほのめかすだけでなく、認めたうえで反駁しています。さらに結論は、論証をより広い文脈、つまり商品として売られる簡素さの中に位置づけています。これは大げさな一般論ではなく、含意です。sophistication は一つの語句ではなく、論証の一部になっています。</p>
      <p>点を失うのは、こんな場合です。Franklin の段落の commentary をなくすと、Row B は 3 点に下がります。thesis を “Simplifying has pros and cons” に替えると、Row B は採点されるものの、Row A は0点です。譲歩と Franklin との対比を切ると、Row C はまず取れません。</p>`,
    cam: { target: [ST.score, 3.0, 0], az: -6, el: 10, dist: 40 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "六点満点中六点、row ごとに",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bandFacts = b => () => [['points', `${b.pts} / 4`], ['evidence', b.evidence], ['commentary', b.commentary]];
const BP = Object.fromEntries(M.BANDS.map((b, i) => [`band${i}`, { text: `Row B は ${b.pts} 点：${b.pts === 0 ? "thesis は地面に横たわり、何も支えていない" : b.pts === 1 ? "空洞の土台、切り株の柱：一般的な根拠、要約" : b.pts === 2 ? "1つの claim はよくできていて、ほかはそうでない：屋根が傾く" : b.pts === 3 ? "どこもしっかりした土台、1つの claim の commentary が短い" : "すべての claim に具体的な根拠、すべての柱が届く"}。`, facts: bandFacts(b) }]));
const rowFacts = k => s => { const n = M.scoreN(M.U(s, 'score')), r = row(k); const before = k === 'A' ? 0 : k === 'B' ? M.SAMPLE.A : M.SAMPLE.A + M.SAMPLE.B; return [['row', `${r.key}: ${r.name}`], ['skills', r.skills], ["見本の得点", `${Math.min(Math.max(n - before, 0), M.SAMPLE[k])} of ${r.max}`]]; };
export const PLATES = {
  ground: { text: "プロンプト：その具体的な主題が、論証全体の立つ地面です。そこから組み立てなければ、エッセイはプロンプトに応えていません。", facts: () => [["変わらない文言", `${M.STABLE} …`]] },
  evidence: { text: "根拠：土台。具体的な事実、例、細部、経験が、それぞれ1つの claim の下にあります。", facts: () => [['kinds', "読書、歴史、時事、観察、経験"]] },
  claims: { text: "Claim：柱で、本論の段落ごとに1本。どれも thesis が正しい理由であり、それぞれに自分の根拠が必要です。", facts: () => [['typical', 'three']] },
  thesis: { text: "Thesis：屋根で、エッセイ全体が守る立場。Row A が求めるのは、守れる立場であることと、プロンプトに応えることだけです。", facts: () => [["Row A", `0–${row('A').max}`]] },
  counter: { text: "反論：thesis に対する最も強い反対の主張が、片側から押してきます。", facts: s => [['now', M.windStep(M.U(s, 'building'))]] },
  rebuttal: { text: "反駁：反論の正しい部分は認め、残りに答えて、thesis を支えます。", facts: () => [['moves', "認める · 反駁する · 論破する"]] },
  sheet: { text: "プロンプト：序文のあとに、課題の1文が来ます。", facts: () => [['task', "argue your position：claim を立て、根拠で支える"]] },
  pintro: { text: "序文は毎年変わります。引用とその書き手、概念、または問題の背景です。", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].kind]] },
  stable: { text: "変わらない文言。Question 3 のどのプロンプトでも同じです。", facts: () => [['text', `${M.STABLE} [specific subject]。`]] },
  slot: { text: "具体的な主題：角かっこの部分で、thesis が立場をとるべき対象です。", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject]] },
  subject: { text: "主題を、語ごとに。ほとんどの語は定義の必要がありません。", facts: () => [['subject', M.WORDS.join(' ')]] },
  terms: { text: "キーワード：意味を、あなたの立場が決める語です。", facts: () => Object.keys(M.OPEN).map(k => [k, M.OPEN[k].join(' ')]) },
  questions: { text: "キーワードが引き起こす問い。その答えが thesis とその限界になります。", facts: () => Object.values(M.OPEN).flat().map(q => ['', q]) },
  claimsA: { text: "根拠に載った claim。thesis があれば、それを支える準備ができています。", facts: () => [['claims', '3']] },
  candidate: { text: "試されている thesis。守れる立場だけが、柱の上に残ります。", facts: s => { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return [['thesis', `“${t.text}”`], ["Row A", t.verdict]]; } },
  drawers: { text: "五つの根拠の引き出し。Question 3 に資料はありません。これらはあなたのものです。", facts: s => { const sc = M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k]; return [['drawer', sc.name], ['example', sc.ex]]; } },
  pile: { text: "書く前に集めたあなたの根拠：三つの claim に足りる量で、種類は複数。", facts: s => [['gathered', `${Math.min(M.turn(s, 'sources', M.SOURCES.length).k + 1, M.SOURCES.length)} of ${M.SOURCES.length}`]] },
  solid: { text: "具体的な根拠：確かめられるので、もちこたえます。", facts: () => [['example', M.SPEC.specific]] },
  hollow: { text: "一般的な根拠：確かめられないので、読み手の疑いの下でひびが入ります。", facts: () => [['example', M.SPEC.general]] },
  claimL: { text: "具体的な根拠にのった claim。", facts: () => [['holds', 'yes']] },
  claimR: { text: "同じ claim を、一般的な根拠にのせたもの。", facts: s => [['holds', M.footU(M.U(s, 'footing')).crack > 0.5 ? "だめ：沈む" : "まだ荷重なし"]] },
  load: { text: "読み手の疑い：どの claim も担わなければならない荷重です。AP の読み手は教養があり、公平で、まだ納得していません。", facts: () => [['reader', "疑い深いが、敵意はない"]] },
  clock: { text: `エッセイ1本あたり約 ${E.per} 分、おおよそ ${P.map(p => `${p.min} ${p.name}`).join(' · ')} に分けます。`, facts: s => { const m = M.planMin(M.U(s, 'plan')); return [['minute', `${m.toFixed(1)} of ${M.PLAN_MIN}`], ['now', M.planStep(m)]]; } },
  plan: { text: "計画：thesis、積み上がる順の三つの claim、それぞれの下に根拠を一つ。", facts: () => [['time', `${P[0].min} minutes`]] },
  draft: { text: "計画から書いたエッセイ：序論、本論三段落、結論、そして読み直し。", facts: () => [['paragraphs', `${M.PARTS.length}`]] },
  evid: { text: "段落の根拠：具体的な例が一つ。", facts: () => [['example', M.SPEC.specific]] },
  claim: { text: "Claim：段落の最初の文で、thesis が成り立つ理由の一つ。", facts: () => [['not', "事実、話題、または要約"]] },
  commentary: { text: "Commentary：その根拠がなぜ、どのように claim を証明するか、その claim が thesis に何を加えるか。", facts: s => [['now', M.colStep(M.U(s, 'column'))]] },
  share: { text: "段落が担う thesis の分担：commentary が入ったときに、この段落が支えるもの。", facts: () => [["運ぶもの", "commentary"]] },
  nocomment: { text: "根拠と claim のあいだに commentary がない：つながりは読み手に任され、たいていは見つけてもらえません。", facts: () => [["Row B", "説明ではなく要約"]] },
  claimsQ: { text: "Claim：根拠が実際に支えられるもの。", facts: () => [['claims', '3']] },
  qthesis: { text: "thesis は、その claim と同じ幅：範囲と条件の修飾語で限定されている。", facts: () => [['qualified', M.QUAL.qualified]] },
  overhang: { text: "行き過ぎ：根拠が支えられる以上のことを約束する、言い切りの語。", facts: () => [['absolute', M.QUAL.absolute]] },
  marker: { text: "いま読んでいる段階。Row B はエッセイ全体を 0 から 4 で採点します。", facts: s => { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return [['points', `${b.pts}`], ['evidence', b.evidence], ['commentary', b.commentary]]; } },
  ...BP,
  context: { text: "より広い文脈：論証がプロンプトの先に含意すること、そしてその限界。", facts: () => [["Row C", `0–${row('C').max}`]] },
  yours: { text: "あなたの論証：claim にのった thesis。いまは、ほかの声のなかの一つの声。", facts: () => [['claims', '3']] },
  others: { text: 'Other positions: “effectively entering into an ongoing conversation about a subject means engaging the positions that have already been considered and argued about”.', facts: () => [['engage', "認める、反駁する、論破する"]] },
  tension: { text: "緊張関係：どちらも正しい二つのことが引き合っていて、一度名指しするだけでなく、エッセイを通して探られる。", facts: () => [['example', "簡素さは私たちを自由にする。削れない義務もある"]] },
  intro: { text: "序論：アイデアを自分の言葉で枠づけ、それから thesis を述べる。", facts: () => [['length', "二〜四文"]] },
  body: { text: "本論の段落：claim、具体的な根拠、commentary。どれも前のものの上に積み上がる。", facts: () => [['count', "たいてい 3"]] },
  conclusion: { text: "結論：thesis を広げ、プロンプトの先でなぜ大切かを述べる。", facts: () => [['answers', "so what?"]] },
  links: { text: "line of reasoning：各 claim が前の claim からどう続くかを示す transition（つなぎ）。", facts: () => [['examples', "even so · the same is true · more telling still"]] },
  rowA: { text: "Row A：守れる立場でプロンプトに応える thesis。", facts: rowFacts('A') },
  rowB: { text: "Row B：すべての claim に具体的な根拠があり、一貫して説明され、line of reasoning のなかにある。", facts: rowFacts('B') },
  rowC: { text: "Row C：思考の sophistication、または修辞的状況への複雑な理解。", facts: rowFacts('C') },
};
