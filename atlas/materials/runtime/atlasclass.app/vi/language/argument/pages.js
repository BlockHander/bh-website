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
const PROMPT_T = `Trong <i>Walden</i> (1854), Henry David Thoreau viết, ${THOREAU} ${M.STABLE} ${M.PROMPTS[0].subject}.`;
const PROMPT_E = `Trong “Self-Reliance” (1841), Ralph Waldo Emerson viết, ${EMERSON} ${M.STABLE} giá trị của sự nhất quán.`;
const rubric = `<table class="data"><tr><th>hàng</th><th>chấm điều gì</th><th>điểm</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>0–${r.max}</td></tr>`).join('')}<tr><td></td><td>tổng</td><td>${M.MAX}</td></tr></table>`;
const bands = `<table class="data"><tr><th>điểm</th><th>dẫn chứng</th><th>phần bình luận</th></tr>${M.BANDS.map(b => `<tr><td>${b.pts}</td><td>${b.evidence}</td><td>${b.commentary}</td></tr>`).join('')}</table>`;
const planTable = `<table class="data"><tr><th>phút</th><th>việc cần làm</th></tr><tr><td>0–1</td><td>${M.planStep(0.5)}</td></tr><tr><td>1–2</td><td>${M.planStep(1.5)}</td></tr><tr><td>2–4</td><td>${M.planStep(3)}</td></tr><tr><td>4–${P[0].min}</td><td>${M.planStep(4.5)}</td></tr><tr><td>${P[0].min}–${P[0].min + P[1].min}</td><td>${M.planStep(20)}</td></tr><tr><td>${P[0].min + P[1].min}–${M.PLAN_MIN}</td><td>${M.planStep(38)}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "Chương 7", title: "Bài luận lập luận", sub: "Câu 3: một quan điểm, được bảo vệ",
    body: `
      <p class="lede">Bài luận cuối cùng của đề thi đưa cho bạn một ý tưởng và hỏi bạn nghĩ gì về nó. Không có tư liệu, không có đoạn trích: dẫn chứng đến từ những gì bạn biết.</p>
      <p>Hình là cả chương gói trong một bức tranh. Một lập luận là một tòa nhà dựng trên nền là đề bài. <b>Luận đề</b> là mái nhà: quan điểm của bạn. Nó đặt trên các cột, tức các <b>luận điểm</b>, mỗi đoạn thân bài một cột. Mỗi cột đứng trên một móng <b>dẫn chứng</b>. Khi một phản biện đẩy vào tòa nhà, một lời bác lại chống đỡ nó, và nó đứng vững hơn nhờ được thử thách.</p>
      <p>Câu 3 là một trong ${E.essays} bài luận của Phần II, kéo dài 2 giờ 15 phút (${E.minutes} phút, đã gồm ${E.reading} phút đọc đề) và chiếm ${E.share}% điểm của bạn. Khuyến nghị là khoảng ${E.per} phút cho mỗi bài luận. Mỗi bài luận được chấm trên thang ${E.points} điểm theo ba hàng:</p>
      ${rubric}
      <p>Chương này đi theo bài luận theo thứ tự bạn viết nó: đề bài, các thuật ngữ của nó, một quan điểm, dẫn chứng, một dàn ý, các đoạn văn, phản biện, rồi từng hàng của thang chấm kèm một bài mẫu, và một bài luận đầy đủ được chấm từng hàng.</p>`,
    cam: { target: [ST.building - 3, 4.0, 0], az: -10, el: 10, dist: 62 }, lit: 'thesis', look: {}, scene: 'building',
    fig: "Một lập luận, được dựng nên",
  },
  {
    kicker: "Câu 3 · đề bài", title: "Đề bài và cách diễn đạt cố định của nó", sub: "một ý tưởng, rồi một câu không bao giờ đổi",
    body: `
      <p class="lede">Mọi đề Câu 3 đều có cùng một cấu trúc: một phần giới thiệu, rồi cùng một câu giao nhiệm vụ với một chủ đề mới.</p>
      <p>Phần giới thiệu có thể là một câu trích kèm một dòng về tác giả, một khái niệm, hoặc bối cảnh của một vấn đề. Ví dụ mẫu của CED trích lời phi công Anne Morrow Lindbergh và hỏi về giá trị của việc khám phá điều chưa biết. Sau đó là <b>cách diễn đạt cố định</b>, câu giống nhau mỗi năm:</p>
      ${bq(`${M.STABLE} [specific subject from the introduction].`, "Cách diễn đạt cố định của đề bài theo CED, Câu 3")}
      <p>Phần trong ngoặc vuông là <b>chủ đề cụ thể</b>. Đó là điều luận đề của bạn phải đưa ra quan điểm. Hình trượt ba chủ đề do Atlas viết vào cùng một ô: ${M.PROMPTS.map(p => `<i>${p.subject}</i>`).join('; ')}.</p>
      <p>Động từ nhiệm vụ là <i>argue your position</i> (lập luận cho quan điểm của bạn), mà CED định nghĩa là “Formulate a claim and support it with evidence.” Không phải phân tích, không phải tóm tắt. Bạn không được yêu cầu giải thích câu trích hay quan điểm của tác giả. Bạn có thể đồng ý, phản đối, hoặc chọn một quan điểm trung gian có điều kiện, nhưng đó phải là quan điểm <i>của bạn</i>, được bảo vệ.</p>
      <p>Câu hỏi này đánh giá bốn điều: một luận đề có quan điểm bảo vệ được, dẫn chứng cho mạch lập luận của bạn, phần bình luận giải thích dẫn chứng ủng hộ nó như thế nào, và sự hiểu biết về bối cảnh tu từ. Ngữ pháp và dấu câu chỉ được tính khi lỗi làm cản trở ý nghĩa.</p>`,
    cam: { target: [ST.prompt, 4.6, 0], az: -6, el: 6, dist: 52 }, lit: 'slot', look: {}, scene: 'prompt',
    fig: "Một câu, một chủ đề mới",
  },
  {
    kicker: "Câu 3 · đọc đề bài", title: "Đọc ý tưởng của đề bài", sub: "chủ đề, các thuật ngữ và giới hạn của nó",
    body: `
      <p class="lede">Spend your first minute on the subject, not on the quotation’s author. Mark its key terms: the words your position has to define.</p>
      <p>Take an Atlas prompt built on a line from Thoreau:</p>
      ${bq(PROMPT_T, "một đề của Atlas; câu trích lấy từ Walden, “Where I Lived, and What I Lived For”")}
      <p>The subject is <i>${M.PROMPTS[0].subject}</i>. Its key terms are <i>value</i> and <i>simplifying</i>. The figure lifts each one and opens it into the questions it raises:</p>
      <ul>
        <li><b>value</b>: ${M.OPEN.value.join(' ')} Value for the person simplifying, or for the people who depend on them?</li>
        <li><b>simplifying</b>: ${M.OPEN.simplifying.join(' ')} Cutting possessions, commitments, choices, distractions?</li>
      </ul>
      <p>Your answers to those questions are your position. A writer who decides that simplifying is valuable when it is chosen, and cuts what is habit rather than duty, already has a thesis and its limits.</p>
      <p>Then think about the <b>rhetorical situation</b>: you are writing for an educated reader who does not yet agree with you and who knows nothing about your life. That reader needs your terms defined and your evidence spelled out. Definition is itself a method of development: it relates the characteristics of an idea, often with examples.</p>`,
    cam: { target: [ST.terms, 3.2, 0], az: -4, el: 10, dist: 46 }, lit: 'terms', look: {}, scene: 'terms',
    fig: "Mở các thuật ngữ chính",
  },
  {
    kicker: "Câu 3 · hàng A của thang chấm", title: "Một quan điểm có thể bảo vệ được", sub: "một phía, được nêu sao cho cần được bảo vệ",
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
    fig: "Chỉ có quan điểm mới đứng vững",
  },
  {
    kicker: "Câu 3 · tìm dẫn chứng", title: "Dẫn chứng đến từ đâu", sub: "sách vở, lịch sử, thời sự, quan sát, trải nghiệm",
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
    fig: "Năm ngăn dẫn chứng",
  },
  {
    kicker: "Câu 3 · dẫn chứng cụ thể", title: "Cụ thể thắng chung chung", sub: "một móng vững, và một móng nứt",
    body: `
      <p class="lede">The rubric’s dividing line between a weak and a strong essay is the word <i>specific</i>.</p>
      <p>The figure puts the same claim on two footings under the same load, the reader’s doubt. One holds; one is hollow and cracks.</p>
      <table class="data cols"><tr><th>general (hollow)</th><th>specific (solid)</th></tr><tr><td>${M.SPEC.general}.</td><td>${M.SPEC.specific}.</td></tr></table>
      <p><b>General evidence</b> (“many people”, “throughout history”, “society today”) cannot be checked, so it cannot persuade. Row B’s 1-point band “tend[s] to focus on summary of evidence rather than specific details.” <b>Specific evidence</b> names a person, a place, a date, a number, a moment, a quoted phrase. The 3- and 4-point bands “focus on the importance of specific details to build an argument.”</p>
      <p>The Walden detail is real. Thoreau wrote that near the end of his first summer at the pond he was “seized and put into jail, because, as I have elsewhere related, I did not pay a tax to, or recognize the authority of, the state which buys and sells men, women, and children, like cattle at the door of its senate-house.”<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “The Village”) --></p>
      <p>To make evidence specific, ask four questions: who exactly? when? what happened, in one concrete detail? what number or words? One specific example, explained, outweighs three general ones listed. Accuracy matters too: a wrong date or a misattributed quotation weakens the footing you meant to build.</p>`,
    cam: { target: [ST.footing, 3.4, 0], az: -6, el: 10, dist: 42 }, lit: 'hollow', look: {}, scene: 'footing',
    fig: "Cùng một tải trọng, hai cái móng",
  },
  {
    kicker: "Câu 3 · lập kế hoạch", title: "Năm phút lập kế hoạch", sub: "một mạch lập luận trước khi bạn viết",
    body: `
      <p class="lede">The recommended ${E.per} minutes split roughly into ${P.map(p => `${p.min} to ${p.name}`).join(', ')}. The five minutes of planning decide the score more than any others.</p>
      ${planTable}
      <p>The plan is a <b>line of reasoning</b>: claims in an order that builds toward the thesis. Writers “may express a claim and then develop a line of reasoning to justify the claim”, and “the sequence of paragraphs in a text reveals the argument’s line of reasoning”. Order claims so each one depends on, or goes further than, the one before: from a case that sets up the idea, to one that tests it, to one that extends it. The figure lays the thesis bar, three claim stones joined by the line, and one evidence chip under each.</p>
      <p>Choose a <b>method of development</b> that suits the thesis: cause-effect (simplifying causes …), comparison-contrast (Thoreau’s simplicity against Franklin’s), definition (what counts as simplifying), narration (one experience, reflected on).</p>
      <p>A line of reasoning with a flaw, such as a claim that does not follow or evidence that proves something else, “may render an argument specious or illogical”. Five minutes of planning is where that gets caught. Before you write, read your three claims in order: do they add up to the thesis, and does each have evidence?</p>`,
    cam: { target: [ST.plan + 1, 2.8, 0], az: -8, el: 16, dist: 54 }, lit: 'plan', look: {}, scene: 'plan',
    fig: "Bốn mươi phút, năm phút để lập kế hoạch",
  },
  {
    kicker: "Câu 3 · một đoạn thân bài", title: "Đoạn thân bài", sub: "luận điểm, dẫn chứng cụ thể, phần bình luận",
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
    fig: "Phần bình luận nối hai thứ",
  },
  {
    kicker: "Câu 3 · phản biện", title: "Phản biện và lời bác lại", sub: "nhượng bộ, bác bỏ, bác lại",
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
    fig: "Bị đẩy, và được chống đỡ",
  },
  {
    kicker: "Câu 3 · giới hạn luận đề", title: "Một luận đề có giới hạn", sub: "một mái được cắt gọt cho vừa các cột",
    body: `
      <p class="lede">An absolute claim promises more than any forty-minute essay can hold up. Qualifying it makes it stronger, not weaker.</p>
      <p>The figure gives the roof an overhang (“always”, “everyone”) wider than its columns. It sags at the ends, where no evidence holds it. Trimmed with modifiers, it fits.</p>
      <table class="data"><tr><th>absolute</th><td>${M.QUAL.absolute}</td></tr><tr><th>qualified</th><td>${M.QUAL.qualified}</td></tr></table>
      <p>“Because arguments are usually part of ongoing discourse, effective arguments often avoid expressing claims, reasoning, and evidence in absolute terms”. Writers “use words, phrases, and clauses as <b>modifiers</b> to qualify or limit the scope of an argument”: <i>most</i>, <i>often</i>, <i>usually</i>, <i>for students</i>, <i>when …</i>, <i>unless …</i>, <i>only if …</i>.</p>
      <p>Qualify by scope (who, when, under what conditions), not by hedging every sentence. <i>Perhaps it may sometimes be possible</i> is not a qualification; it is a retreat. The qualified thesis above still takes a side and still needs a defense: it is a defensible position, and it tells the reader exactly where the essay’s claims will go.</p>
      <p>A thesis also stays open to revision. “Consideration and use of new evidence may require revision of the thesis statement and/or changes to the line of reasoning”. If your best evidence turns out to support a narrower claim, narrow the thesis to match, and leave yourself room in the introduction to do it.</p>`,
    cam: { target: [ST.trim, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'qthesis', look: {}, scene: 'trim',
    fig: "Được cắt gọt cho vừa",
  },
  {
    kicker: "Câu 3 · hàng B của thang chấm", title: "Dẫn chứng và phần bình luận, từ 0 đến 4", sub: "năm mức điểm",
    body: `
      <p class="lede">Hàng B chiếm bốn trong sáu điểm, và nó đọc cả bài luận: dẫn chứng, phần bình luận, và liệu chúng có dựng nên một mạch lập luận hay không.</p>
      ${bands}
      <p>Hình vẽ mỗi mức điểm thành một tòa nhà. Không có dẫn chứng thì luận đề nằm trên mặt đất. Với dẫn chứng chung chung thì móng rỗng và thân cột chỉ là những gốc cụt. Ở mức 2 điểm, một luận điểm được làm tốt còn các luận điểm khác thì không, nên mái bị nghiêng. Ở mức 3, mọi móng đều vững nhưng phần bình luận của một luận điểm còn thiếu. Ở mức 4, mọi cột đều chạm tới mái.</p>
      <p>Quy tắc chấm nói điều gì phân biệt các mức:</p>
      <ul>
        <li><b>2 điểm</b>: lẫn giữa dẫn chứng cụ thể và những điều chung chung; lời giải thích đơn giản, không chính xác hoặc lặp lại; một ý được làm tốt nhưng không phải nhiều ý; mối liên hệ giữa các luận điểm không được giải thích, nên “a line of reasoning is not clearly established.”</li>
        <li><b>3 điểm</b>: dẫn chứng ủng hộ các luận điểm một cách đồng đều, và lập luận được tổ chức thành một mạch lập luận gồm nhiều luận điểm hỗ trợ, nhưng phần bình luận có thể không lồng ghép được một số dẫn chứng hoặc không ủng hộ được một luận điểm then chốt.</li>
        <li><b>4 điểm</b>: như trên, với dẫn chứng của mỗi luận điểm được “clearly explained.”</li>
      </ul>
      <p>Thêm một quy tắc nữa: bài viết có lỗi ngữ pháp hoặc lỗi kỹ thuật cản trở việc truyền đạt thì không thể được điểm thứ tư.</p>`,
    cam: { target: [ST.bands, 2.0, 0], az: -4, el: 12, dist: 78 }, lit: 'marker', look: {}, scene: 'bands',
    fig: "Hàng B, từng mức một",
  },
  {
    kicker: "Câu 3 · hàng B của thang chấm", title: "Một đoạn văn, từ 1 đến 4", sub: "một đoạn mẫu được cải thiện từng bước",
    body: `
      <p class="lede">Hàng B chấm cả bài luận, không phải một đoạn. Nhưng những bước nâng điểm xảy ra từng đoạn một. Đây là một đoạn thân bài do Atlas viết cho một đề của Atlas, được sửa ba lần.</p>
      ${bq(PROMPT_E, "một đề của Atlas; câu trích lấy từ “Self-Reliance”")}
      <p>Luận đề: <i>Changing your mind is a strength when you stay consistent about how you decide, not about what you decided.</i></p>
      ${bq("Many inventors changed their ideas and became successful. People in history were not always consistent. This shows that consistency is not always good.", "giống mức 1 điểm: dẫn chứng chung chung, tóm tắt")}
      ${bq("The Wright brothers changed their minds. In 1901 their glider did not fly the way they expected, so they built a wind tunnel. This shows that changing your mind can lead to success. Many scientists also change their theories.", "giống mức 2 điểm: có một ít dẫn chứng cụ thể, lời giải thích đơn giản, một điều chung chung")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. Their inconsistency led to success.", "giống mức 3 điểm: dẫn chứng cụ thể; phần bình luận mỏng")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. What carried them was not loyalty to a plan but loyalty to a method: they were consistent about testing and inconsistent about results. Emerson’s “foolish” consistency is the second kind, holding a conclusion after the evidence has turned against it. The useful kind is a commitment to how you decide, which is why stubbornness is not the same as principle.", "giống mức 4 điểm: dẫn chứng cụ thể, được giải thích nhất quán, gắn với mạch lập luận")}
      <p>Mỗi lần sửa làm một việc: thay điều chung chung bằng điều cụ thể, rồi cắt phần tóm tắt, rồi giải thích dẫn chứng chứng minh điều gì và nó đẩy luận đề tiến lên thế nào.</p>`,
    cam: { target: [ST.bands + 9.15, 2.0, 0], az: -10, el: 12, dist: 40 }, lit: 'band4', look: {}, scene: 'bands',
    fig: "Sửa để chạm tới mái",
  },
  {
    kicker: "Câu 3 · hàng C của thang chấm", title: "Sophistication", sub: "sự phức tạp, bối cảnh, và văn phong thực sự làm việc",
    body: `
      <p class="lede">Hàng C là một điểm: “Demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.” Đây là điểm khó nhất trên thang chấm, và quy tắc chấm liệt kê bốn cách để đạt được nó.</p>
      <ol>${M.ROUTES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>Hình cho thấy hai cách đầu. Nền của lập luận mở rộng ra thành một <b>bối cảnh rộng hơn</b>, và các quan điểm khác nhô lên quanh nó. Rồi hai lực kéo tác động lên mái từ hai phía đối lập, và mái giữ được cả hai: một <b>sự giằng co</b>, được khai thác chứ không bị bỏ qua.</p>
      <p>Điều gì <i>không</i> được điểm, theo chính các ví dụ trong quy tắc:</p>
      <ul>
        <li>những khái quát hóa rộng được đưa ra như bối cảnh: “In a world where …”, “Since the beginning of time …”;</li>
        <li>chỉ ám chỉ các lập luận khác: “While some may argue that …”, “Some people say …”;</li>
        <li>những câu hay từ vựng phức tạp mà không làm lập luận tốt hơn.</li>
      </ul>
      <p>Và điểm này “awarded only if the sophistication of thought or complex understanding is part of the student’s argument, not merely a phrase or reference.” Một câu khéo léo ở phần kết là chưa đủ. Hãy lên kế hoạch cho nó: chọn một luận đề có sự giằng co thật sự bên trong (đơn giản hóa giải phóng ta, nhưng có những bổn phận không thể cắt bỏ), để mỗi đoạn thân bài thử thách nó, và kết bằng điều lập luận hàm ý vượt ra ngoài đề bài, hoặc nơi nó thôi còn đúng.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 18, dist: 52 }, lit: 'context', look: {}, scene: 'context',
    fig: "Lập luận trong bối cảnh của nó",
  },
  {
    kicker: "Câu 3 · mở bài và kết bài", title: "Mở bài và kết bài", sub: "vào bài và ra bài, trong giới hạn thời gian",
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
    fig: "Vào, đi qua, và ra",
  },
  {
    kicker: "Câu 3 · một bài luận mẫu", title: "Một bài luận mẫu đầy đủ", sub: "về câu “Simplify, simplify” của Thoreau",
    body: `
      <p class="lede">An Atlas-written essay of the kind a strong student can write in forty minutes, on the prompt from this chapter.</p>
      ${bq(PROMPT_T, "đề bài (do Atlas viết)")}
      <blockquote>
        <p>Thoreau went to Walden Pond to front what he called “only the essential facts of life,” and the advice he brought back, “Simplify, simplify,” sounds like a call to own less and do less. But the people who have simplified well did not end up with emptier lives; they ended up with fuller attention. Simplifying is worth it only when what we cut makes room for something that matters more, a test that many of our simplifications fail.</p>
        <p>Thoreau’s own experiment shows that simplicity was a means, not an end. He lived at the pond, by his own count, “two years and two months,” and then returned to town. Even in the woods he could not escape obligation: near the end of his first summer he was jailed for refusing to pay a tax to a state that, he wrote, “buys and sells men, women, and children.” Clearing away a hundred small details did not free him from the one large one; it let him see it. A man who needs little cannot easily be threatened with losing it, so his simple life made his refusal possible.</p>
        <p>Benjamin Franklin simplified the other way, by adding rather than removing, and his example shows that the test is purpose, not quantity. In his <i>Autobiography</i> he describes “a little book” with a page for each of thirteen virtues, ruled in red ink into a column for each day, and he gave “a week’s strict attention” to one virtue at a time. That is more detail, not less. Yet it simplified his days, because it turned a vague ambition, to be good, into one task a week. What makes an act simplifying is not how much it removes but whether it points attention at what matters.</p>
        <p>The same test explains why so many modern simplifications fail. Last spring I deleted every app on my phone except messages and a calendar, and for two weeks I felt lighter. Then I noticed I was spending the saved hours on the same feeds in a browser. I had cut the icons, not the habit, and nothing had filled the space. When I later quit one of my two clubs to take a weekend job my family needed, the cut held, because it had a purpose. Some will say that calm is valuable for its own sake. There is truth in that: rest is something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</p>
        <p>“Simplify, simplify” is half of an instruction. The other half, which Thoreau’s life supplies and his slogan leaves out, is <i>for the sake of what?</i> The question matters more now that simplicity is sold to us as another app or a tidier planner. Each promises less; the honest test is whether it gives us more of what we would choose to attend to.</p>
      </blockquote>
      <p>Its quotations are verbatim: Walden’s opening chapter, “Economy,” gives the two years and two months, and “The Village” the jailing; Franklin’s book of virtues and its weekly plan are in his <i>Autobiography</i>.<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt · https://www.gutenberg.org/cache/epub/20203/pg20203.txt --></p>`,
    cam: { target: [ST.essay + 0.5, 2.6, 0], az: 10, el: 14, dist: 48 }, lit: 'body', look: {}, scene: 'essay',
    fig: "Một bài luận trọn vẹn",
  },
  {
    kicker: "Câu 3 · chấm bài mẫu", title: "Bài mẫu, chấm từng hàng", sub: "luận đề, dẫn chứng và phần bình luận, sophistication",
    body: `
      <p class="lede">Bài mẫu đạt ${M.SAMPLE_TOTAL} trên ${M.MAX}. Hình cộng điểm của nó từng hàng một.</p>
      <p><b>Hàng A, ${M.SAMPLE.A} trên ${row('A').max}.</b> Câu cuối của mở bài đưa ra một quan điểm có thể bảo vệ được, có giới hạn: đơn giản hóa là đáng giá <i>only when</i> điều bị cắt bỏ nhường chỗ cho một điều quan trọng hơn. Nó không phải nhắc lại đề, không phải cả hai phía, và không phải một sự thật hiển nhiên. Một người đọc hợp lý có thể không đồng ý.</p>
      <p><b>Hàng B, ${M.SAMPLE.B} trên ${row('B').max}.</b> Mọi luận điểm đều có dẫn chứng cụ thể: hai năm hai tháng của Thoreau và đêm ông ở tù (lịch sử và sách vở), cuốn sách mười ba đức tính của Franklin (sách vở), những ứng dụng bị xóa và câu lạc bộ bị bỏ (trải nghiệm cá nhân). Phần bình luận giải thích nhất quán mỗi ví dụ chứng minh điều gì (“a man who needs little cannot easily be threatened with losing it”; “not how much it removes but whether it points attention at what matters”). Các luận điểm tạo thành một mạch lập luận: sự giản dị như một phương tiện (Thoreau), phép thử là mục đích (Franklin), phép thử giải thích các thất bại (trải nghiệm). Mỗi đoạn mở đầu bằng cách nối lại với đoạn trước.</p>
      <p><b>Hàng C, ${M.SAMPLE.C} trên ${row('C').max}.</b> Bài luận khai thác một sự giằng co xuyên suốt chứ không chỉ một lần: Thoreau và Franklin đơn giản hóa theo hai hướng ngược nhau, và bài luận giải quyết chúng bằng một phép thử duy nhất. Nó nhượng bộ rồi bác lại một sự phản đối có thật (sự bình yên vì chính nó) thay vì chỉ ám chỉ. Và phần kết đặt lập luận vào một bối cảnh rộng hơn, sự giản dị bị bán như một sản phẩm, đó là một hệ quả, không phải khái quát hóa rộng. Sophistication là một phần của lập luận, không phải một cụm từ đơn lẻ.</p>
      <p>Điều gì sẽ mất điểm: bỏ phần bình luận của đoạn Franklin thì Hàng B tụt xuống 3; thay luận đề bằng “Simplifying has pros and cons” thì Hàng A là 0, dù Hàng B vẫn được chấm; cắt phần nhượng bộ và sự đối chiếu với Franklin thì khó được Hàng C.</p>`,
    cam: { target: [ST.score, 3.0, 0], az: -6, el: 10, dist: 40 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "Sáu trên sáu, từng hàng một",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bandFacts = b => () => [['points', `${b.pts} trên 4`], ['evidence', b.evidence], ['commentary', b.commentary]];
const BP = Object.fromEntries(M.BANDS.map((b, i) => [`band${i}`, { text: `Hàng B ở mức ${b.pts}: ${b.pts === 0 ? "luận đề nằm trên mặt đất; không có gì đỡ nó" : b.pts === 1 ? "móng rỗng, thân cột cụt: dẫn chứng chung chung, chỉ tóm tắt" : b.pts === 2 ? "một luận điểm được làm tốt, các luận điểm khác thì không: mái nghiêng" : b.pts === 3 ? "móng vững khắp nơi, phần bình luận của một luận điểm còn ngắn" : "mọi luận điểm đều dựa trên dẫn chứng cụ thể, mọi cột đều chạm tới mái"}.`, facts: bandFacts(b) }]));
const rowFacts = k => s => { const n = M.scoreN(M.U(s, 'score')), r = row(k); const before = k === 'A' ? 0 : k === 'B' ? M.SAMPLE.A : M.SAMPLE.A + M.SAMPLE.B; return [['row', `${r.key}: ${r.name}`], ['skills', r.skills], ["bài mẫu đạt", `${Math.min(Math.max(n - before, 0), M.SAMPLE[k])} of ${r.max}`]]; };
export const PLATES = {
  ground: { text: "Đề bài: chủ đề cụ thể của nó là nền đất mà cả lập luận đứng trên. Dựng ngoài nó thì bài luận không đáp lại đề bài.", facts: () => [["cách diễn đạt cố định", `${M.STABLE} …`]] },
  evidence: { text: "Dẫn chứng: các móng. Sự kiện, ví dụ, chi tiết, trải nghiệm cụ thể, mỗi thứ nằm dưới một luận điểm.", facts: () => [['kinds', "sách vở, lịch sử, thời sự, quan sát, trải nghiệm"]] },
  claims: { text: "Các luận điểm: những cột, mỗi đoạn thân bài một cột. Mỗi luận điểm là một lý do khiến luận đề đúng, và cần có dẫn chứng riêng.", facts: () => [['typical', 'three']] },
  thesis: { text: "Luận đề: mái nhà, quan điểm mà cả bài luận bảo vệ. Hàng A chỉ yêu cầu nó có thể bảo vệ được và đáp lại đề bài.", facts: () => [["Hàng A", `0–${row('A').max}`]] },
  counter: { text: "Một phản biện: lập luận mạnh nhất chống lại luận đề, đẩy vào nó từ một phía.", facts: s => [['now', M.windStep(M.U(s, 'building'))]] },
  rebuttal: { text: "Lời bác lại: nó nhượng bộ điều đúng trong sự phản đối và đáp lại phần còn lại, chống đỡ cho luận đề.", facts: () => [['moves', "nhượng bộ · bác lại · bác bỏ"]] },
  sheet: { text: "Đề bài: một phần giới thiệu, rồi một câu giao nhiệm vụ duy nhất.", facts: () => [['task', "argue your position: một luận điểm, được ủng hộ bằng dẫn chứng"]] },
  pintro: { text: "Phần giới thiệu thay đổi mỗi năm: một câu trích và tác giả của nó, một khái niệm, hoặc bối cảnh của một vấn đề.", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].kind]] },
  stable: { text: "Cách diễn đạt cố định, giống nhau trong mọi đề Câu 3.", facts: () => [['text', `${M.STABLE} [specific subject].`]] },
  slot: { text: "Chủ đề cụ thể: phần trong ngoặc vuông, và điều luận đề phải đưa ra quan điểm.", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject]] },
  subject: { text: "Chủ đề, từng từ một. Hầu hết các từ của nó không cần định nghĩa.", facts: () => [['subject', M.WORDS.join(' ')]] },
  terms: { text: "Các thuật ngữ chính: những từ mà quan điểm của bạn quyết định nghĩa của chúng.", facts: () => Object.keys(M.OPEN).map(k => [k, M.OPEN[k].join(' ')]) },
  questions: { text: "Những câu hỏi mà một thuật ngữ chính đặt ra. Câu trả lời của bạn trở thành luận đề và giới hạn của nó.", facts: () => Object.values(M.OPEN).flat().map(q => ['', q]) },
  claimsA: { text: "Các luận điểm trên dẫn chứng của chúng, sẵn sàng nâng một luận đề, nếu có.", facts: () => [['claims', '3']] },
  candidate: { text: "Luận đề đang được thử. Chỉ một quan điểm có thể bảo vệ được mới đứng yên trên các cột.", facts: s => { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return [['thesis', `“${t.text}”`], ["Hàng A", t.verdict]]; } },
  drawers: { text: "Năm ngăn dẫn chứng. Câu 3 không có tư liệu: những thứ này là của bạn.", facts: s => { const sc = M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k]; return [['drawer', sc.name], ['example', sc.ex]]; } },
  pile: { text: "Dẫn chứng của bạn, thu thập trước khi viết: đủ cho ba luận điểm, thuộc hơn một loại.", facts: s => [['gathered', `${Math.min(M.turn(s, 'sources', M.SOURCES.length).k + 1, M.SOURCES.length)} of ${M.SOURCES.length}`]] },
  solid: { text: "Dẫn chứng cụ thể: có thể kiểm chứng, nên nó vững.", facts: () => [['example', M.SPEC.specific]] },
  hollow: { text: "Dẫn chứng chung chung: không kiểm chứng được, nên trước sự nghi ngờ của người đọc nó nứt ra.", facts: () => [['example', M.SPEC.general]] },
  claimL: { text: "Một luận điểm trên dẫn chứng cụ thể.", facts: () => [['holds', 'yes']] },
  claimR: { text: "Cùng luận điểm đó trên dẫn chứng chung chung.", facts: s => [['holds', M.footU(M.U(s, 'footing')).crack > 0.5 ? "không: nó chìm" : "chưa chịu tải"]] },
  load: { text: "Sự nghi ngờ của người đọc: tải mà mọi luận điểm phải gánh. Người chấm AP có học, công bằng và chưa bị thuyết phục.", facts: () => [['reader', "hoài nghi, không thù địch"]] },
  clock: { text: `Khoảng ${E.per} phút cho mỗi bài luận, chia gần đúng thành ${P.map(p => `${p.min} ${p.name}`).join(' · ')}.`, facts: s => { const m = M.planMin(M.U(s, 'plan')); return [['minute', `${m.toFixed(1)} of ${M.PLAN_MIN}`], ['now', M.planStep(m)]]; } },
  plan: { text: "Kế hoạch: một luận đề, ba luận điểm theo thứ tự tạo đà, mỗi luận điểm một dẫn chứng bên dưới.", facts: () => [['time', `${P[0].min} minutes`]] },
  draft: { text: "Bài luận, viết từ kế hoạch: mở bài, ba đoạn thân bài, kết bài; rồi đọc lại.", facts: () => [['paragraphs', `${M.PARTS.length}`]] },
  evid: { text: "Dẫn chứng của đoạn văn: một ví dụ cụ thể.", facts: () => [['example', M.SPEC.specific]] },
  claim: { text: "Luận điểm: câu đầu tiên của đoạn văn, một lý do khiến luận đề đúng.", facts: () => [['not', "một sự thật, một chủ đề, hoặc một bản tóm tắt"]] },
  commentary: { text: "Phần bình luận: dẫn chứng chứng minh luận điểm như thế nào và vì sao, và luận điểm đóng góp gì cho luận đề.", facts: s => [['now', M.colStep(M.U(s, 'column'))]] },
  share: { text: "Phần của đoạn văn trong luận đề: điều nó gánh được khi đã có phần bình luận.", facts: () => [["chuyên chở bằng", "phần bình luận"]] },
  nocomment: { text: "Dẫn chứng và một luận điểm không có phần bình luận ở giữa: người đọc phải tự tạo mối liên hệ, và thường không làm được.", facts: () => [["Hàng B", "tóm tắt, không phải giải thích"]] },
  claimsQ: { text: "Các luận điểm: điều mà dẫn chứng thực sự có thể ủng hộ.", facts: () => [['claims', '3']] },
  qthesis: { text: "Luận đề, rộng bằng các luận điểm của nó: được giới hạn bằng các từ bổ nghĩa về phạm vi và điều kiện.", facts: () => [['qualified', M.QUAL.qualified]] },
  overhang: { text: "Phần vươn quá tay: những từ tuyệt đối hứa hẹn nhiều hơn mức dẫn chứng đỡ được.", facts: () => [['absolute', M.QUAL.absolute]] },
  marker: { text: "Mức đang được đọc. Hàng B chấm cả bài luận, từ 0 đến 4.", facts: s => { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return [['points', `${b.pts}`], ['evidence', b.evidence], ['commentary', b.commentary]]; } },
  ...BP,
  context: { text: "Bối cảnh rộng hơn: điều lập luận hàm ý vượt ra ngoài đề bài, và giới hạn của nó nằm ở đâu.", facts: () => [["Hàng C", `0–${row('C').max}`]] },
  yours: { text: "Lập luận của bạn: luận đề trên các luận điểm của nó, giờ là một tiếng nói giữa những tiếng nói khác.", facts: () => [['claims', '3']] },
  others: { text: 'Other positions: “effectively entering into an ongoing conversation about a subject means engaging the positions that have already been considered and argued about”.', facts: () => [['engage', "nhượng bộ, bác bỏ, bác lại"]] },
  tension: { text: "Một sự giằng co: hai điều cùng đúng, kéo ngược nhau, được khai thác xuyên suốt bài luận chứ không chỉ gọi tên một lần.", facts: () => [['example', "sự giản dị giải phóng ta; có những bổn phận không thể cắt bỏ"]] },
  intro: { text: "Mở bài: đặt ý tưởng vào khung của riêng bạn, rồi nêu luận đề.", facts: () => [['length', "hai đến bốn câu"]] },
  body: { text: "Các đoạn thân bài: luận điểm, dẫn chứng cụ thể, phần bình luận, mỗi phần dựa trên phần trước.", facts: () => [['count', "thường là 3"]] },
  conclusion: { text: "Kết bài: luận đề, được mở rộng, và vì sao nó quan trọng vượt ra ngoài đề bài.", facts: () => [['answers', "so what?"]] },
  links: { text: "Mạch lập luận: các từ nối cho thấy mỗi luận điểm theo sau luận điểm trước như thế nào.", facts: () => [['examples', "even so · the same is true · more telling still"]] },
  rowA: { text: "Hàng A: một luận đề đáp lại đề bài bằng một quan điểm có thể bảo vệ được.", facts: rowFacts('A') },
  rowB: { text: "Hàng B: dẫn chứng cụ thể cho mọi luận điểm, được giải thích nhất quán, trong một mạch lập luận.", facts: rowFacts('B') },
  rowC: { text: "Hàng C: sophistication trong tư duy, hoặc sự hiểu biết phức tạp về bối cảnh tu từ.", facts: rowFacts('C') },
};
