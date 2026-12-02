// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is copied from the public-domain text named in its
// source line (URLs in the comments), and every sample essay, prompt and paragraph is written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

// a poem with numbered lines ('' starts a new stanza), and prose paragraphs, each with its source line
const src = s => `<p style="font: 12px var(--mono); color: var(--muted)">${s}</p>`;
const poem = (lines, s, from = 0) => {
  let gap = false;
  const li = lines.slice(from).flatMap(l => { if (!l) { gap = true; return []; } const st = gap ? ' style="margin-top: .9em"' : ''; gap = false; return [`<li${st}>${l}</li>`]; });
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol>${src(s)}`;
};
const prose = (paras, s) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p style="margin: 0 0 .6em">${p}</p>`).join('')}</blockquote>${src(s)}`;
// a sample student sentence or excerpt (written for Atlas), set off in the essay's own voice
const essay = (t, s) => `<blockquote style="font: italic 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--lo); padding-left: 14px; margin: 8px 0">${t}</blockquote>${s ? src(s) : ''}`;
const tag = t => `<span style="font: 11px var(--mono); color: var(--muted); letter-spacing: .04em">${t}</span>`;
const E = M.EXAM, R = M.ROWS, mins = k => M.CLOCK.find(c => c.key === k).min;
// URLs: Dickinson, gutenberg.org/ebooks/12242 · Shakespeare's Sonnets, gutenberg.org/ebooks/1041 · Joyce, Dubliners,
// gutenberg.org/ebooks/2814 · Chopin, katechopin.org/story-hour/ · Hawthorne, Mosses from an Old Manse,
// gutenberg.org/ebooks/512 · Hamlet, gutenberg.org/ebooks/1524 · Fitzgerald, gutenberg.org/ebooks/64317 ·
// Shelley, Frankenstein, gutenberg.org/ebooks/84 · Brontë, Jane Eyre, gutenberg.org/ebooks/1260
const SRC = {
  chariot: "Emily Dickinson, “Because I could not stop for Death” (published as “The Chariot” in Poems, 1890)",
  s130: "William Shakespeare, Sonnet 130 (Shake-speares Sonnets, 1609)",
  s73: "William Shakespeare, Sonnet 73 (Shake-speares Sonnets, 1609)",
  araby: "James Joyce, “Araby,” Dubliners (1914)",
  hour: "Kate Chopin, “The Story of an Hour” (1894)",
  eveline: "James Joyce, “Eveline,” Dubliners (1914)",
  hamlet: "William Shakespeare, Hamlet, Hồi 1, cảnh 2 (c. 1600)",
  ygb: "Nathaniel Hawthorne, “Young Goodman Brown” (1835)",
  gatsby: "F. Scott Fitzgerald, The Great Gatsby (1925), trang cuối",
  frank: "Mary Shelley, Frankenstein (1818)",
  jane: "Charlotte Brontë, Jane Eyre (1847)",
  fly: "Emily Dickinson, “I heard a fly buzz when I died” (Poems, Third Series, 1896)",
};
const FLY = ["I willed my keepsakes, signed away", "What portion of me I", "Could make assignable, — and then", "There interposed a fly,", '',
  "With blue, uncertain, stumbling buzz,", "Between the light and me;", "And then the windows failed, and then", "I could not see to see."];
const HAMLET = ["How weary, stale, flat, and unprofitable", "Seem to me all the uses of this world!", "Fie on’t! Oh fie! ’tis an unweeded garden", "That grows to seed; things rank and gross in nature", "Possess it merely."];
const GATSBY = ["Gatsby believed in the green light, the orgiastic future that year by year recedes before us. It eluded us then, but that’s no matter—tomorrow we will run faster, stretch out our arms further … And one fine morning—", "So we beat on, boats against the current, borne back ceaselessly into the past."];
const ecRow = l => `<tr><td>${l.n}</td><td>${l.ev}</td><td>${l.com || '—'}</td></tr>`;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Lập luận văn học", sub: "luận điểm, bằng chứng, commentary và ba bài luận",
    body: `
      <p class="lede">Every other chapter of this book teaches you to notice how a text works. This one teaches you to prove it: to turn what you notice into an argument a reader has to take seriously.</p>
      <p>The CED calls the idea <b>literary argumentation</b>: readers establish and communicate their interpretations of literature through arguments supported by textual evidence. The figure draws one as a building. The ground is the text. Details quoted from it are the <b>evidence</b> (red blocks). On the evidence stand <b>claims</b>, each a pillar, and on the claims rests the <b>thesis</b>, the interpretation the whole essay defends. What holds a pillar to its blocks is <b>commentary</b> (blue): the sentences that explain how each detail supports the claim. The third pillar stands on good evidence with no commentary, and it wobbles; so does everything resting on it.</p>
      <p>The skills: write a paragraph with a claim and its evidence, a defensible thesis, commentary that ties evidence, reasoning and thesis together, relevant and sufficient evidence, and control of the elements of composition.</p>
      <p>On the exam this is ${E.lan[0]}–${E.lan[1]}% of the ${E.mcq} multiple-choice questions (which claim a passage best supports, which quotation best defends a reading, how a revision would strengthen a sentence) and all of Section II: ${E.frq} essays in ${E.frqMin} minutes, worth ${E.frqW}% of the score, each scored out of ${E.points}. The chapter ends with each essay in turn and the rubric that scores them.</p>`,
    cam: { target: [ST.arch - 3.0, 3.4, 0], az: -10, el: 12, dist: 68 }, lit: 'commentary', look: {}, scene: 'arch',
    fig: "Một lập luận, dựng trên một văn bản",
  },
  {
    kicker: "7.A", title: "Luận cứ, không phải tóm tắt", sub: "những chi tiết, khi kết hợp, đòi hỏi phải được bảo vệ",
    body: `
      <p class="lede">A summary says what happens in a text. A claim says what the text means, or how it makes its meaning, and a reader could disagree with it.</p>
      ${poem(M.CHARIOT, SRC.chariot)}
      <p>Read the poem closely, and details start to combine. Death “kindly” stops; he “knew no haste”; the speaker puts away her labor “For his civility.” These are the manners of a gentleman caller, and the outing has the shape of a courtship drive. Then the house they pause at is “A swelling of the ground”: a grave.</p>
      <ul>
        <li><b>Summary:</b> “Death picks up the speaker in a carriage, and they drive past a school, some fields and a grave.” Every word is true, so there is nothing to defend.</li>
        <li><b>Claim:</b> “By casting Death as a courteous suitor, Dickinson makes dying feel gentle, and the gentleness is what makes it unsettling: the speaker is carried toward eternity before she understands where she is going.”</li>
      </ul>
      <p>A <b>claim</b> is a statement that requires defense with evidence from the text. The test: could a thoughtful reader say “prove it”? Of the summary, no. Of the claim, yes, and the answer is the four marked lines.</p>
      <p>The figure runs both. The summary copies the poem stanza by stanza and arrives where it started. The claim takes only the details that matter, and only in combination: no single line says that death is a courtship.</p>
      <p><b>On the exam.</b> “Which of the following claims is best supported by lines 5–8?” The wrong choices are true of the poem but not of those lines, too literal (“the speaker is in a hurry to finish her work”), or too extreme for the evidence.</p>`,
    cam: { target: [ST.claim - 1.5, 4.0, 0], az: -6, el: 8, dist: 50 }, lit: 'claimc', look: {}, scene: 'claim',
    fig: "Kể lại, và lập luận",
  },
  {
    kicker: "7.B", title: "Một cách diễn giải có thể bảo vệ được", sub: "không phải sự thật, không phải sở thích, không phải hiểu sai",
    body: `
      <p class="lede">An interpretation is defensible when the text gives a reader evidence to support it. It does not have to be the only reading; it has to be one the text can hold up.</p>
      ${poem(M.S130, SRC.s130)}
      <p>The figure tests four statements against the sonnet, one at a time:</p>
      <ul>
        <li><b>A fact</b>: “The poem is a sonnet of fourteen lines.” True, so there is nothing to argue. A thesis that only states facts about the text earns no credit.</li>
        <li><b>A preference</b>: “This is the best love poem in English.” No line of the poem can confirm or refute it. Taste is not an interpretation.</li>
        <li><b>An indefensible reading</b>: “The speaker finds his mistress ugly and wants to leave her.” Lines 1–12 seem to agree, but the couplet (blue) contradicts it: “And yet by heaven, I think my love as rare, / As any she belied with false compare.”</li>
        <li><b>A defensible interpretation</b>: “By refusing the usual comparisons, the speaker makes a truer compliment than the poets he mocks.” Lines 1–12 (the refused comparisons) and the couplet (the turn) both support it.</li>
      </ul>
      <p>The thesis statement expresses an interpretation and requires a defense through textual evidence and a line of reasoning, explained through commentary. The scoring guidelines put the bar low and clear: a thesis is defensible if the text includes at least minimal evidence that could support it, even before you cite any.</p>
      <p>Two habits make a defensible thesis better. Answer the prompt’s actual question (a thesis that does not respond to the prompt earns no point), and keep the complexity the prompt asks for: “the speaker mocks love poetry <i>in order to</i> praise his mistress” holds two ideas in tension, which is what the poem does.</p>`,
    cam: { target: [ST.defend - 1.7, 3.8, 0], az: -4, el: 8, dist: 50 }, lit: 'interp', look: {}, scene: 'defend',
    fig: "Bốn phát biểu, được thử",
  },
  {
    kicker: "7.A", title: "Đoạn văn", sub: "một luận cứ, bằng chứng, và commentary nối chúng",
    body: `
      <p class="lede">The initial components of an analytical paragraph are a claim and the textual evidence that defends it. What turns those two into an argument is the third: commentary.</p>
      ${prose(M.ARABY, SRC.araby)}
      <p>A paragraph on this passage, written for Atlas, sentence by sentence (the figure builds it bar by bar):</p>
      <p>${M.PARA.map(p => `${tag(p.role.toUpperCase())} ${p.t}`).join(' ')}</p>
      <ul>
        <li>The <b>topic sentence</b> states the claim and how it serves the essay’s thesis: effective paragraphs are cohesive and often use topic sentences to state a claim.</li>
        <li>The <b>evidence</b> is quoted in short phrases, set inside the writer’s own sentences.</li>
        <li>The <b>commentary</b> outnumbers the evidence. It says what the chalice means, why the market’s noise matters, and how this moment points to the ending. Body paragraphs develop the reasoning and justify claims using evidence and commentary that links the evidence to the overall thesis.</li>
      </ul>
      <p>A useful ratio for timed essays: for every sentence of evidence, at least one, often two, of commentary. A paragraph that is mostly quotation is mostly summary.</p>`,
    cam: { target: [ST.para - 1.4, 3.8, 0], az: -4, el: 8, dist: 53 }, lit: 'scom', look: {}, scene: 'para',
    fig: "Một đoạn văn, từng câu một",
  },
  {
    kicker: "7.D", title: "Bằng chứng và diễn giải, qua lại", sub: "một quá trình recursive; và sửa lại khi văn bản chống lại",
    body: `
      <p class="lede">You do not find the thesis first and then hunt for quotations, or collect quotations and then see what they add up to. Good readers do both, over and over.</p>
      ${prose(M.HOUR, SRC.hour)}
      <p>Mrs. Mallard has just been told that her husband is dead. Read the first paragraph alone and a reading forms fast: “free, free, free!” She does not mourn him; she is glad he is dead.</p>
      <p>Now the reading sends you back to the text for support (the blue tokens in the figure), and the text pushes back. “She knew that she would weep again when she saw the kind, tender hands folded in death.” Those hands were kind; the face “had never looked save with love upon her.” Glad he is dead does not survive that sentence.</p>
      <p>Textual evidence may require revision of an interpretation and a line of reasoning when it does not sufficiently support them. The revision is not a retreat; it is a better claim:</p>
      ${essay("Louise Mallard grieves for a husband who loved her and still feels the hour as a release, because what she is freed from is not his cruelty but any will “bending hers,” however kind.")}
      <p>“And yet she had loved him—sometimes” now supports the revised reading, where it only confused the first one. That is the sign you have revised well: evidence that seemed to be against you starts to work for you.</p>
      <p><b>In the exam room.</b> Annotate first, draft a working thesis, then test it against the passage before you write. If a key detail will not fit, change the thesis, not the detail.</p>`,
    cam: { target: [ST.loop - 1.7, 3.4, 0], az: -4, el: 8, dist: 50 }, lit: 'reading', look: {}, scene: 'loop',
    fig: "Đọc và đọc lại",
  },
  {
    kicker: "7.B", title: "Luận điểm", sub: "một luận cứ có thể báo trước một line of reasoning, không phải một danh sách thủ pháp",
    body: `
      <p class="lede">A thesis may preview the development of an interpretation. That does not mean it must list the points, the literary elements to be analyzed, or the evidence to be used.</p>
      ${poem(HAMLET, SRC.hamlet)}
      <p>Two theses about Hamlet’s first soliloquy:</p>
      ${essay(M.THESES.list.t)}
      <p>This is the “three-prong” thesis many students learn. It names three devices and says nothing about what they show beyond “feelings.” Its supports stand side by side and go nowhere (the left of the figure). A reader cannot disagree with it, so it barely makes a claim.</p>
      ${essay(M.THESES.line.t)}
      <p>This one makes an argument and previews its order: grief first, then the garden image, then the judgment on all of nature. Each part leads to the next, so its supports climb (the right of the figure). The devices will appear in the essay, but as evidence for the claim, not as its subject.</p>
      <ul>
        <li>A thesis may be more than one sentence, if the sentences are close together, and it may appear anywhere in the response, though the opening paragraph is the safest place.</li>
        <li>It may establish a line of reasoning, but it need not to earn the point.</li>
        <li>It earns no point if it only restates the prompt, only describes the text, or makes a general comment that does not answer the question.</li>
      </ul>
      <p>A reliable shape: <i>[Author] [does something] to show that [a claim about meaning], and that [the complication].</i></p>`,
    cam: { target: [ST.thesis, 2.8, 0], az: -6, el: 10, dist: 44 }, lit: 'linethesis', look: {}, scene: 'thesis',
    fig: "Một danh sách, và một line of reasoning",
  },
  {
    kicker: "7.C", title: "Line of reasoning", sub: "một chuỗi luận cứ, nối bằng commentary",
    body: `
      <p class="lede">A line of reasoning is the logical sequence of claims that work together to defend the thesis. It is communicated through commentary that explains how each claim and its evidence relate to the thesis.</p>
      ${prose(["“Then God bless you!” said Faith, with the pink ribbons; “and may you find all well when you come back.”"], `${SRC.ygb}, phần mở đầu`)}
      ${prose(["“My Faith is gone!” cried he, after one stupefied moment. “There is no good on earth; and sin is but a name. Come, devil; for to thee is this world given.”"], `${SRC.ygb}, trong khu rừng`)}
      ${prose(["And when he had lived long, and was borne to his grave a hoary corpse, followed by Faith, an aged woman, and children and grandchildren, a goodly procession, besides neighbors not a few, they carved no hopeful verse upon his tombstone, for his dying hour was gloom."], `${SRC.ygb}, câu cuối`)}
      <p><b>Thesis:</b> ${M.THESIS_YGB}</p>
      <ol>${M.PATH.map(p => `<li>${p.claim} <span style="color: var(--muted)">(${p.at}: ${p.ev})</span></li>`).join('')}</ol>
      <p>Each claim needs the one before it. The first sets up the double meaning of “Faith”; the second uses it, since the ribbon is both a wife’s and a belief’s; the third follows the loss through the rest of his life. Rearrange them and the essay stops making sense, which is the test of a line of reasoning: the order is part of the argument.</p>
      <p>The figure draws the line as a path (blue) through the three claims to the thesis, with the reader walking it. Commentary is the path. Transitions such as “Because,” “Once,” “Even so” and “By the end” name each step out loud.</p>
      <p><b>The rubric’s word for its absence:</b> a response that makes one point well, or several unconnected ones, has “no line of reasoning,” and cannot score above 2 of the 4 evidence and commentary points.</p>`,
    cam: { target: [ST.path + 0.6, 2.4, 0], az: -10, el: 18, dist: 52 }, lit: 'route', look: {}, scene: 'path',
    fig: "Một con đường qua ba luận cứ",
  },
  {
    kicker: "7.D", title: "Chọn và lồng dẫn chứng", sub: "những trích dẫn ngắn, đặt trong câu của chính bạn, chọn có mục đích",
    body: `
      <p class="lede">Writers use evidence strategically and purposefully: to illustrate, clarify, exemplify, associate, amplify, or qualify a point.</p>
      ${prose(GATSBY, SRC.gatsby)}
      <ul>${M.USES.map(u => `<li><b>${u.key[0].toUpperCase()}${u.key.slice(1)}</b>: dẫn chứng để ${u.how}.</li>`).join('')}</ul>
      <p>On the last sentence of Gatsby: to <i>qualify</i> the claim that the ending is hopeless, quote “we beat on”: the effort is still there. To <i>associate</i>, link “borne back ceaselessly into the past” to the green light “that year by year recedes before us”: both move the goal behind the striver.</p>
      <p><b>Dropped in, or embedded.</b> A quotation set down as its own sentence, with nothing before or after it, leaves the reader to do the explaining (top of the figure). Embed it instead: lead in with your own words, quote only the phrase that matters, and keep going with the commentary.</p>
      ${essay("Even the novel’s last image refuses to let effort and failure come apart: the rowers who “beat on” are, in the same breath, “borne back ceaselessly into the past.”")}
      <ul>
        <li>Quote words and phrases, not whole paragraphs; a quotation of more than a line or two is usually a summary in disguise.</li>
        <li>Quote exactly. Use brackets to change a word so the sentence reads, and an ellipsis (…) for words left out.</li>
        <li>On Question 3, where there is no passage, evidence is specific detail from memory: a named scene, an object, a turning point, a remembered phrase. Paraphrase precisely rather than misquote.</li>
      </ul>`,
    cam: { target: [ST.embed - 2.1, 3.2, 0], az: -4, el: 8, dist: 51 }, lit: 'embedded', look: {}, scene: 'embed',
    fig: "Một trích dẫn được lồng vào câu",
  },
  {
    kicker: "7.C", title: "Bình luận", sub: "dẫn chứng ủng hộ luận cứ như thế nào và vì sao; và bao nhiêu dẫn chứng là đủ",
    body: `
      <p class="lede">Evidence is effective only when the writer uses commentary to explain the logical relationship between the evidence and the claim. Evidence is sufficient when its quantity and quality give apt support for the line of reasoning.</p>
      ${poem(FLY, SRC.fly)}
      <p>Three sentences a student might write after quoting “With blue, uncertain, stumbling buzz”:</p>
      <ul>
        <li><b>Summary:</b> “The speaker hears a fly while she is dying.” It repeats the evidence.</li>
        <li><b>Naming:</b> “Dickinson uses imagery and alliteration here.” It labels the evidence.</li>
        <li><b>Commentary:</b> “The fly arrives at the very moment the mourners expect ‘the king’ to be ‘witnessed in his power,’ and its ‘uncertain, stumbling’ flight replaces that grand arrival with something small and aimless; Dickinson lets the last thing the speaker sees be ordinary, so the poem withholds the vision of eternity it seemed to promise.” It explains how and why.</li>
      </ul>
      <p>Commentary answers the questions a skeptical reader would ask: what does this detail mean, how does it mean it (through which word, image, sound or shift), and why does that matter to the claim? A good habit is to keep asking “so what?” until the sentence reaches the thesis.</p>
      <p>The figure is the opener’s building, closer: the bare pillar has evidence beneath it, and it still wobbles, because nothing explains the connection. <b>Sufficiency</b> is the other half: one quotation rarely holds up a claim, and ten quotations with no commentary hold up nothing. Two or three well-chosen details per claim, each explained, is the usual shape.</p>`,
    cam: { target: [ST.arch - 3.0, 3.0, 0], az: 10, el: 10, dist: 66 }, lit: 'bare', look: {}, scene: 'arch',
    fig: "Một luận cứ không có bình luận",
  },
  {
    kicker: "7.E", title: "Tính mạch lạc", sub: "từ chuyển ý, ngang hàng và phụ thuộc",
    body: `
      <p class="lede">Coherence happens at every level: in a sentence, one clause links logically to the next; in a paragraph, one sentence to the next; in an essay, one paragraph to the next.</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed. Everywhere I see bliss, from which I alone am irrevocably excluded. I was benevolent and good; misery made me a fiend."], `${SRC.frank}: sinh vật nói với Victor`)}
      <p>Writers achieve coherence by arranging reasons, evidence and ideas in a logical order, and by signaling the relationships with transitions, repetition, synonyms, pronoun reference or parallel structure. <b>Transitional elements</b> (words, phrases, clauses, even whole sentences or paragraphs) show how one idea relates to the next: addition (<i>moreover</i>), contrast (<i>yet</i>, <i>however</i>), cause (<i>because</i>, <i>as a result</i>), concession (<i>although</i>), example (<i>for instance</i>).</p>
      <p>Inside a sentence, the choice is between <b>coordination</b> and <b>subordination</b>:</p>
      <ul>
        <li><b>Coordination</b> gives two ideas equal weight (<i>and</i>, <i>but</i>, <i>or</i>, a semicolon). The creature’s “I was benevolent and good; misery made me a fiend” balances two whole clauses, as if his two selves weighed the same: the balance on the left of the figure.</li>
        <li><b>Subordination</b> makes one idea depend on another (<i>although</i>, <i>because</i>, <i>when</i>, <i>which</i>). “Although the creature asks only for justice, Victor refuses him” hangs the plea from the refusal, so the sentence stresses the refusal. Swap them (“Although Victor refuses him, the creature asks only for justice”) and the stress moves.</li>
      </ul>
      <p>In an essay, that choice is an argument: put the idea you want to stress in the main clause. On the exam, revision questions ask which version of a sentence best shows the relationship between two ideas; read the conjunctions first.</p>`,
    cam: { target: [ST.cohere + 0.9, 2.2, 0], az: -6, el: 10, dist: 72 }, lit: 'subord', look: {}, scene: 'cohere',
    fig: "Cân bằng, phụ thuộc, chuyển ý",
  },
  {
    kicker: "7.E", title: "Ngữ pháp, dấu câu, ghi nguồn", sub: "những quy ước giúp cách diễn giải được truyền đạt rõ",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions let a writer communicate an interpretation clearly. The rubric’s line: writing whose errors interfere with communication cannot earn the fourth evidence and commentary point.</p>
      ${prose(["“I am no bird; and no net ensnares me; I am a free human being with an independent will, which I now exert to leave you.”"], `${SRC.jane}: Jane nói với Rochester`)}
      <p><b>Punctuation conveys relationships</b> between the parts of a sentence. Jane’s semicolons set three claims side by side as equals, and the last clause, “which I now exert to leave you,” turns the abstract will into an act. The figure’s three joints:</p>
      <ul>${M.PUNCT.map(p => `<li><b>${p.name[0].toUpperCase()}${p.name.slice(1)}</b> (${p.mark}): ${p.does}.</li>`).join('')}</ul>
      <p><b>Words.</b> Writers choose words that make the interpretation clear. Prefer the precise verb (“undercuts,” “complicates,” “withholds”) to “shows”; name the effect (“the semicolons give each refusal equal force”) rather than the feeling (“this is powerful”). Present tense for what happens in a text: Jane <i>refuses</i>, Gatsby <i>believes</i>.</p>
      <p><b>Attribution.</b> Writers must acknowledge the words, ideas and texts of others through attribution, citation or reference. In a timed essay that means quotation marks around every quoted phrase, the author’s name and the title (a novel’s or play’s underlined, a poem’s or story’s in quotation marks), and line numbers for poetry when they help: “the ‘yellow leaves’ (line 2).” No particular citation style, such as MLA, is expected in the timed essays, but use one in papers you revise for class.</p>
      <p>On the exam, readers reward clarity, not ornament: the sophistication guidelines name “complicated or complex sentences or language that is ineffective” among the things that do not earn the point.</p>`,
    cam: { target: [ST.cohere + 22.6, 2.8, 0], az: -6, el: 8, dist: 26 }, lit: 'punct', look: {}, scene: 'cohere',
    fig: "Ba khớp nối giữa các mệnh đề",
  },
  {
    kicker: "7.B", title: "Câu 1: phân tích thơ", sub: "một bài thơ 100 đến 400 từ, và bốn mươi phút",
    body: `
      <p class="lede">Câu 1 đưa ra một bài thơ khoảng ${M.LEN.poem[0]} đến ${M.LEN.poem[1]} từ và hỏi nhà thơ dùng các yếu tố và kỹ thuật thơ để phát triển điều gì phức tạp trong đó như thế nào.</p>
      <p>Cách diễn đạt cố định, với phần trong ngoặc vuông đổi mỗi năm: <i>In [poet’s] poem [title], published in [date], the speaker [what is addressed]. Read the poem carefully. Then, in a well-written essay, analyze how [poet] uses [poetic or literary] elements and techniques to [convey/portray/develop a complex aspect of the poem].</i> Ngoặc cuối là câu hỏi; hãy gạch chân nó.</p>
      <p>Một đề luyện tập do Atlas viết: <i>In Shakespeare’s Sonnet 73, published in 1609, the speaker addresses a beloved while reflecting on his own aging. Read the poem carefully. Then, in a well-written essay, analyze how Shakespeare uses poetic elements and techniques to convey the speaker’s complex understanding of how time shapes love.</i></p>
      ${poem(M.S73, SRC.s73)}
      <p>Sonnet 73 có ${M.words(M.S73)} từ, gần mức ngắn nhất. Kế hoạch gợi ý ${M.CLOCK_MIN} phút (hình): ${M.CLOCK.map(c => `${c.name}, ${c.min}`).join('; ')} phút. Hãy dành thời gian đọc cho những chỗ chuyển (volta) (ở đây là ba hình ảnh, mỗi hình ngắn hơn hình trước: một mùa, một ngày, một đống lửa tàn) và cho cặp câu kết.</p>
      <p>Ba đoạn trích, do Atlas viết, ở ba mức điểm:</p>
      ${essay("Sonnet 73 is about getting old. Shakespeare uses metaphors, imagery and a couplet. He says he is like autumn and like a fire. This shows he is old and will die soon.", "khoảng 1 điểm: không có luận điểm bảo vệ được (chỉ mô tả bài thơ); dẫn chứng chung chung, gọi tên thủ pháp mà không giải thích")}
      ${essay("In Sonnet 73, the speaker believes that his aging makes his beloved love him more. He compares himself to a tree with “yellow leaves, or none, or few,” which shows that he is getting older. He also compares himself to twilight and to a fire that is going out. In the end the beloved’s love is “more strong.”", "khoảng 3 điểm: có luận điểm bảo vệ được (1) và một số dẫn chứng cụ thể, phần lớn là tóm tắt (2); không có mạch lập luận")}
      ${essay("Each of the sonnet’s images measures a shorter span than the last, the end of a year, then of a day, then of a fire, so that the speaker seems to age faster as the poem goes on. The fire is the cruelest: it lies on “the ashes of his youth,” “Consum’d with that which it was nourish’d by,” so the very thing that once kept him alive now smothers him. Against that acceleration the couplet sounds calm, but its certainty is suspect: “This thou perceiv’st” states as fact what the speaker can only hope, and the poem may be less a report of a stronger love than a plea for one.", "một phần của 6 điểm: có mạch lập luận, bình luận giải thích từng hình ảnh hoạt động ra sao, và một sự phức tạp (cặp câu kết như lời van nài) nằm trong lập luận")}
      <p>Kỳ thi không yêu cầu bạn gọi tên sơ đồ vần, nhịp hay thể thơ. Nếu có nhắc, hãy nói chúng làm gì: ba khổ bốn câu của Sonnet 73 chính là ba hình ảnh ngắn dần.</p>`,
    cam: { target: [ST.clock, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'read', look: {}, scene: 'clock',
    fig: "Bốn mươi phút",
  },
  {
    kicker: "7.B", title: "Câu 2: phân tích văn xuôi hư cấu", sub: "một đoạn văn 600 đến 800 từ",
    body: `
      <p class="lede">Câu 2 đưa ra một đoạn văn xuôi hư cấu khoảng ${M.LEN.prose[0]} đến ${M.LEN.prose[1]} từ, trích từ tiểu thuyết hoặc truyện ngắn, và hỏi tác giả dùng các yếu tố và kỹ thuật văn học để phát triển một khía cạnh phức tạp của nó như thế nào.</p>
      <p>Cách diễn đạt cố định (hình, màu đỏ cho phần thay đổi): <i>${M.PROMPT.map(p => p.t).join(' ')}.</i></p>
      <p>Một đề luyện tập do Atlas viết, trên đoạn trích ngắn hơn đề thi: <i>The following excerpt is from James Joyce’s short story “Eveline,” published in 1914. In this passage, a young woman sits at a window on the evening she means to leave home. Read the passage carefully. Then, in a well-written essay, analyze how Joyce uses literary elements and techniques to portray the complexity of Eveline’s relationship to the street she has grown up on.</i></p>
      ${prose(M.EVELINE, SRC.eveline)}
      <p><b>Đọc để tìm sự phức tạp.</b> Đề đã cho bạn biết đoạn văn phức tạp; việc của bạn là tìm hai điều đang giằng co. Ở đây: buổi chiều “invade[s]” đại lộ như kẻ thù, vậy mà cô tựa vào tấm rèm và hít bụi của nó; những “new red houses” thì “bright” và “shining,” vậy mà chúng khiến bọn trẻ mất cánh đồng. Cô gắn bó với một nơi đang dần biến mất.</p>
      <p><b>Văn xuôi cần dẫn chứng khác với thơ</b>: lời kể và điểm nhìn (“Everything changes” là lời của ai?), thứ tự sự kiện (ký ức xen vào hiện tại), khắc họa nhân vật qua đồ vật và thói quen, và chính các câu văn (“She was tired.” sau hai câu dài).</p>
      ${essay("In this passage Eveline sits at the window and remembers her childhood. Joyce uses imagery and diction to show how she feels. She is tired and remembers playing in the field.", "khoảng 1 điểm: một bản mô tả, không phải luận cứ; phần lớn là dẫn chứng chung chung")}
      ${essay("Joyce shows that Eveline does not really want to leave. The “dusty cretonne” shows that her house is old. The new houses are “bright brick houses with shining roofs,” which are different from the old brown ones. This shows that things have changed since she was a child.", "khoảng 3 điểm: có luận điểm bảo vệ được; dẫn chứng cụ thể, chỉ được giải thích một phần; các luận cứ không xây lên nhau")}
      ${essay("Joyce makes the street itself a record of loss: the “bright brick houses with shining roofs” are described in the language of progress, yet they stand on the field where the children played, so every improvement Eveline sees is also an erasure. Her stillness at the window—head against the curtains, breathing “dusty cretonne”—suggests that she has already begun to belong to the house rather than to the future she has planned.", "một phần của 5 hoặc 6 điểm: dẫn chứng cụ thể, mỗi cái đều được giải thích, hướng tới cách đọc về sự tê liệt của cô")}`,
    cam: { target: [ST.prompt - 2.2, 3.8, 0], az: -4, el: 8, dist: 57 }, lit: 'variablep', look: {}, scene: 'prompt',
    fig: "Cách diễn đạt cố định của đề",
  },
  {
    kicker: "7.B", title: "Câu 3: lập luận văn học", sub: "một khái niệm, danh sách khoảng bốn mươi tác phẩm, và tác phẩm xét như một chỉnh thể",
    body: `
      <p class="lede">Câu 3 không có đoạn văn. Nó nêu một khái niệm hay ý tưởng văn học và một danh sách khoảng ${M.LEN.works} tác phẩm; bạn chọn một tác phẩm hư cấu, từ danh sách hoặc từ sách bạn tự đọc, và lập luận khái niệm đó góp phần vào cách diễn giải tác phẩm xét như một chỉnh thể ra sao.</p>
      <p>Cách diễn đạt cố định: <i>[A lead that introduces a concept or idea.] Either from your own reading or from the list below, choose a work of fiction in which [some aspect of the lead is addressed]. Then, in a well-written essay, analyze how [that aspect] contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>Một đề luyện tập do Atlas viết: <i>Many works of literature feature a character who is shut out of a community he or she longs to join. Either from your own reading or from the list below, choose a work of fiction in which a character is excluded from a group or community. Then, in a well-written essay, analyze how the character’s exclusion contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>Danh sách gồm cả tiểu thuyết lẫn kịch, cũ và mới, và thay đổi mỗi năm; một danh sách cho đề này có thể gồm <i>Frankenstein</i>, <i>Jane Eyre</i>, <i>Great Expectations</i>, <i>The Scarlet Letter</i>, <i>Invisible Man</i>, <i>Beloved</i>, <i>The Joy Luck Club</i> và <i>A Raisin in the Sun</i>. Hãy biết kỹ hai hoặc ba tác phẩm từ trước để dùng cho gần như mọi khái niệm: nhân vật, vài cảnh, phần kết, vài cụm từ chính xác.</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed."], SRC.frank)}
      <p><b>“The work as a whole”</b> là cụm từ phân biệt Câu 3 với một bản phác họa nhân vật: điểm dẫn chứng và bình luận thứ tư đòi hỏi nó. Trong hình, một bản tóm tắt đi theo cốt truyện từ sự kiện này sang sự kiện khác. Một lập luận chọn các khoảnh khắc từ khắp tác phẩm (sự tạo ra sinh vật, lời van nài của sinh vật, cuộc truy đuổi lên Bắc Cực) và gắn mỗi khoảnh khắc với một cách diễn giải.</p>
      ${essay("In Frankenstein, Victor makes a creature who becomes a monster. The creature is rejected by everyone he meets. He kills Victor’s brother and his wife. At the end, Victor chases him to the Arctic and dies.", "khoảng 1 điểm: tóm tắt cốt truyện; không có luận điểm")}
      ${essay("In Frankenstein, the creature is excluded by everyone, which makes him violent. When the De Lacey family sees him, Felix drives him out of the cottage, and after that he swears revenge. This shows how exclusion can change a person.", "khoảng 3 điểm: có luận điểm bảo vệ được; một luận cứ, một số dẫn chứng cụ thể; không có mạch lập luận xuyên suốt tác phẩm")}
      ${essay("Shelley makes exclusion the thread that ties creator to creature: Victor flees his creation in “breathless horror and disgust” in the same chapters in which he has neglected his family for his work, so that by the final pursuit across the ice, each has made the other as alone as himself. The creature’s claim that he “ought to be thy Adam” turns the novel’s question from what the creature is to what Victor owed him, and the answer the ending gives is that a maker who will not acknowledge what he has made is excluded, finally, from everything else.", "một phần của 6 điểm: luận điểm về cả tác phẩm, dẫn chứng từ đầu, giữa và cuối, và một sự phức tạp (ai loại trừ ai) được duy trì đến cùng")}`,
    cam: { target: [ST.whole, 2.8, 0], az: -6, el: 12, dist: 58 }, lit: 'ties', look: {}, scene: 'whole',
    fig: "Tác phẩm xét như một chỉnh thể",
  },
  {
    kicker: "7.C", title: "Thang chấm, từng dòng", sub: `luận điểm ${R[0].max}, dẫn chứng và bình luận ${R[1].max}, sự tinh tế ${R[2].max}`,
    body: `
      <p class="lede">Mỗi bài luận được chấm theo cùng một thang chấm phân tích: ${R.map(r => `${r.name.toLowerCase()} (0–${r.max})`).join(', ')}, tổng cộng ${M.MAX} điểm. Hình chấm ba bài mẫu, từng dòng và từng mức.</p>
      <p><b>Dòng A, luận điểm (0–1).</b> Một điểm cho luận điểm đáp lại đề bằng một cách diễn giải bảo vệ được. Không điểm nếu chỉ nhắc lại đề, mô tả văn bản, tóm tắt mà không có luận cứ, hoặc luận điểm không trả lời câu hỏi. Nó có thể ở bất cứ đâu trong bài và không cần báo trước mạch lập luận; nó vẫn được điểm dù phần còn lại của bài không chứng minh được nó.</p>
      <p><b>Dòng B, dẫn chứng và bình luận (0–4).</b> Trọng tâm của điểm số:</p>
      <table class="data"><tr><th></th><th>dẫn chứng</th><th>bình luận</th></tr>${M.EC.map(ecRow).join('')}</table>
      <ul>
        <li>Ở Câu 1 và 2, điểm 3 còn đòi giải thích ít nhất một yếu tố hay kỹ thuật văn học góp phần tạo nghĩa ra sao, và điểm 4 đòi giải thích nhiều yếu tố (nhiều lần xuất hiện của cùng một kỹ thuật vẫn được tính nếu mỗi lần đều thêm vào ý nghĩa).</li>
        <li>Ở Câu 3, điểm 4 đòi đề cập đến cách diễn giải tác phẩm xét như một chỉnh thể.</li>
        <li>Lỗi gây cản trở việc truyền đạt giới hạn dòng này ở mức 3.</li>
      </ul>
      <p>Cùng một luận cứ ở mỗi mức, về phần kết của Gatsby (do Atlas viết):</p>
      <ol start="1">
        <li>“Nick says they are like boats against the current. This is a simile. It shows the theme of the American Dream.” <span style="color: var(--muted)">Chung chung; thủ pháp chỉ được gọi tên, không được giải thích.</span></li>
        <li>“Nick compares people to ‘boats against the current,’ which shows that they are struggling. Gatsby also struggles to win Daisy back.” <span style="color: var(--muted)">Cụ thể, giải thích một phần, nhưng ý thứ hai không phát triển từ ý thứ nhất.</span></li>
        <li>Các luận cứ theo thứ tự (hình ảnh, rồi giấc mơ của Gatsby, rồi “we” của Nick), mỗi luận cứ có một trích dẫn, nhưng chỉ một số được giải thích.</li>
        <li>“The passive ‘borne back’ takes the oars out of the rowers’ hands, so effort and failure happen in the same sentence; Gatsby’s dream, Nick has just told us, was ‘already behind him.’” <span style="color: var(--muted)">Mọi trích dẫn đều được giải thích, và mỗi bước dẫn tới bước kế.</span></li>
      </ol>
      <p>Các bài luận trong hình: ${M.ESSAYS.map(e => `${e.name}, ${M.total(e)} (${e.s.join(' + ')})`).join('; ')}.</p>`,
    cam: { target: [ST.rubric - 3.4, 3.2, 0], az: -4, el: 8, dist: 50 }, lit: 'rec', look: {}, scene: 'rubric',
    fig: "Sáu điểm, ba dòng",
  },
  {
    kicker: "7.C", title: "Sophistication", sub: "một điểm cho sự phức tạp nằm trong lập luận",
    body: `
      <p class="lede">The sixth point goes to a response that demonstrates sophistication of thought or develops a complex literary argument. More sophisticated arguments may place an interpretation in a broader context, discuss alternative interpretations, or use relevant analogies.</p>
      ${prose([M.HOUR_END], `${SRC.hour}, câu cuối`)}
      <p>The scoring guidelines name four ways to earn it:</p>
      <ol>${M.SOPH.map(s => `<li>${s[0].toUpperCase()}${s.slice(1)}.</li>`).join('')}</ol>
      <p>Chopin’s last sentence invites the third. The doctors read “joy that kills”: the joy of seeing her husband alive. The reader, who sat in the room with her, knows the shock was the loss of the freedom she had just found. An essay that sets the two readings against each other, and argues that the story’s irony depends on the gap between them, is accounting for an alternative interpretation as part of its argument.</p>
      <p><b>What does not earn it</b>, in the guidelines’ own terms:</p>
      <ul>
        <li>sweeping generalizations offered as context (“Since the beginning of time …,” “In a world where …”);</li>
        <li>only hinting at another reading (“While another reader may see …”) without exploring it;</li>
        <li>oversimplifying the text’s complexities;</li>
        <li>on Questions 1 and 2, a single statement about a theme that the essay does not maintain;</li>
        <li>complicated sentences or vocabulary that do not strengthen the argument.</li>
      </ul>
      <p>The rule underneath all of them: the point is awarded only if the sophistication is part of the argument, not merely a phrase or a reference. In practice it is earned across the essay, usually by a thesis that already holds a tension (“grieves him and still feels free”) and commentary that keeps both sides alive to the end.</p>`,
    cam: { target: [ST.rubric + 1.0, 3.0, 0], az: 6, el: 8, dist: 40 }, lit: 'rsoph', look: {}, scene: 'rubric',
    fig: "Điểm thứ sáu",
  },
];

const ph = s => M.CLOCK[M.phaseAt(M.clockMin(M.U(s, 'clock')))];
const ess = s => M.ESSAYS[M.essayAt(s).k];

export const PLATES = {
  text: { text: "Văn bản: bài thơ, truyện hay tiểu thuyết mà lập luận nói về. Mọi luận cứ phải đứng trên nó.", facts: () => [["trong một bài luận", "đoạn văn bạn được cho, hoặc tác phẩm bạn chọn"]] },
  passage: { text: "Bài thơ của Dickinson, các dòng thơ là các thanh. Những dòng được đánh dấu là chi tiết mà các luận cứ dựa vào.", facts: () => [['lines', `${M.CHARIOT.filter(Boolean).length}`], ['marked', M.CHARIOT_EV.map(i => `line ${M.CHARIOT.slice(0, i + 1).filter(Boolean).length}`).join(', ')]] },
  evidence: { text: 'Evidence: specific details quoted or described from the text.', facts: s => [['now', M.archU(M.U(s, 'arch')).ev < 1 ? "được lấy từ văn bản" : "tại chỗ"]] },
  claims: { text: 'Claims: statements that require defense with evidence from the text. Each supports the thesis.', facts: () => [] },
  bare: { text: "Một luận cứ có dẫn chứng tốt nhưng không có bình luận. Không có gì giải thích dẫn chứng ủng hộ nó thế nào, nên nó không đứng vững.", facts: () => [['rubric', "dẫn chứng chỉ tóm tắt được 1 trên 4"]] },
  commentary: { text: 'Commentary: explains the logical relationship between each piece of evidence and the claim, and between the claims and the thesis.', facts: () => [] },
  thesis: { text: 'The thesis: a defensible interpretation the whole essay defends.', facts: () => [['rubric', `Dòng A, 0–${R[0].max}`]] },
  poem: { text: "Bài thơ của Dickinson: các dòng được đánh dấu là những chi tiết kết hợp thành một luận cứ.", facts: () => [['published', '1890'], ['marked', "“kindly stopped,” “knew no haste,” “civility,” “A swelling of the ground”"]] },
  summary: { text: "Một bản tóm tắt kể lại theo thứ tự. Câu nào cũng đúng, nên không câu nào cần được bảo vệ.", facts: () => [['earns', "không được điểm luận điểm; tối đa 1 điểm dẫn chứng và bình luận"]] },
  claimc: { text: "Một luận cứ chỉ gom những chi tiết quan trọng và nói chúng cùng có nghĩa gì.", facts: () => [['test', "người đọc có thể nói “chứng minh đi” không?"]] },
  sonnet: { text: "Sonnet 130: mười hai dòng từ chối những phép so sánh quen thuộc (đỏ), và cặp câu kết biến chúng thành lời khen (xanh).", facts: () => [['lines', `${M.S130.length}`]] },
  fact: { text: "Một sự thật về văn bản. Đúng, nên không có gì để bảo vệ.", facts: () => [["điểm luận điểm", 'no']] },
  taste: { text: "Một sở thích. Không dòng thơ nào có thể xác nhận hay bác bỏ nó.", facts: () => [["điểm luận điểm", 'no']] },
  wrong: { text: "Một cách đọc mà văn bản mâu thuẫn: cặp câu kết tuyên bố người tình là “rare.”", facts: () => [["điểm luận điểm", "không: không bảo vệ được"]] },
  interp: { text: "Một cách diễn giải bảo vệ được: văn bản cho dẫn chứng ủng hộ nó, và người đọc vẫn có thể tranh luận.", facts: () => [["điểm luận điểm", 'yes']] },
  araby: { text: "Đoạn văn của Joyce, các dòng là các thanh; các cụm từ được trích được đánh dấu.", facts: () => [['marked', "“the flaring streets,” “my chalice,” “strange prayers”"]] },
  sclaim: { text: "Luận cứ, dưới dạng câu chủ đề: đoạn này sẽ chứng minh điều gì, và nó phục vụ luận điểm ra sao.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'claim').length}`]] },
  sev: { text: "Dẫn chứng: những trích dẫn ngắn lồng trong câu của người viết.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'evidence').length}`]] },
  scom: { text: "Bình luận: dẫn chứng có nghĩa gì và vì sao nó quan trọng với luận cứ.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'commentary').length}`]] },
  hour: { text: "Đoạn văn của Chopin. Đỏ: những dòng mà cách đọc đầu tiên dựa vào; xanh: dòng chống lại nó.", facts: () => [["dòng chống lại", "“She knew that she would weep again”"]] },
  reading: { text: "Cách diễn giải, lúc đầu hình thành, rồi lật lại khi dẫn chứng không ủng hộ.", facts: s => [['now', M.READINGS[M.loopU(M.U(s, 'loop')).turn < 0.5 ? 0 : 1]]] },
  looping: { text: "Dẫn chứng gợi ra một cách đọc (đỏ); cách đọc đưa người đọc quay lại tìm thêm (xanh).", facts: () => [] },
  listthesis: { text: "Một danh sách thủ pháp: ba chỗ dựa không dẫn tới đâu.", facts: () => [['thesis', M.THESES.list.t]] },
  linethesis: { text: "Một luận điểm báo trước một mạch lập luận: mỗi phần dẫn tới phần kế.", facts: () => [['thesis', M.THESES.line.t]] },
  story: { text: "“Young Goodman Brown,” từ ngôi làng vào khu rừng và quay về, rồi phần đời còn lại.", facts: () => [['published', '1835']] },
  claims3: { text: "Ba luận cứ, theo một thứ tự có ý nghĩa, mỗi luận cứ có dẫn chứng riêng.", facts: () => M.PATH.map((p, i) => [`claim ${i + 1}`, p.claim]) },
  ygbthesis: { text: "Luận điểm mà ba luận cứ bảo vệ.", facts: () => [['thesis', M.THESIS_YGB]] },
  route: { text: "Mạch lập luận: phần bình luận dẫn người đọc từ luận cứ này sang luận cứ kế và tới luận điểm.", facts: () => [] },
  source: { text: "Trang cuối của The Great Gatsby; các dòng được đánh dấu là câu cuối.", facts: () => [['published', '1925']] },
  dropped: { text: "Một trích dẫn thả vào một mình: người đọc phải đoán vì sao nó ở đó.", facts: () => [['fix', "dẫn vào, trích cụm từ, giải thích"]] },
  embedded: { text: "Một trích dẫn lồng trong câu của người viết: lời dẫn vào và bình luận (xanh) ở hai bên.", facts: () => [['example', "the rowers who “beat on” are “borne back ceaselessly”"]] },
  uses: { text: 'Six purposes for evidence.', facts: s => { const u = M.USES[M.useAt(s)]; return [['now', u.key], ['', u.how]]; } },
  coord: { text: "Ngang hàng: hai mệnh đề trọng lượng bằng nhau, cân bằng (and, but, or, dấu chấm phẩy).", facts: () => [['example', M.COORD.join(' ')]] },
  subord: { text: "Phụ thuộc: một mệnh đề phụ thuộc vào mệnh đề kia; mệnh đề chính mang điểm nhấn.", facts: () => [['example', `${M.SUBORD.sub} ${M.SUBORD.main}.`]] },
  trans: { text: "Từ chuyển ý giữa các đoạn gọi tên mối quan hệ: đối lập, nguyên nhân, bổ sung, nhượng bộ.", facts: () => [['shown', M.TRANS.join(' · ')]] },
  punct: { text: 'Punctuation shows how the parts of a sentence relate.', facts: () => M.PUNCT.map(p => [`${p.name} ${p.mark}`, p.does]) },
  read: { text: "Đọc đề, rồi đọc văn bản, hai lần nếu được, ghi chú theo khía cạnh phức tạp mà đề nêu.", facts: () => [['minutes', `${mins('read')}`]] },
  plan: { text: "Soạn luận điểm và thứ tự các luận cứ; thử chúng với văn bản.", facts: () => [['minutes', `${mins('plan')}`]] },
  write: { text: "Viết: phần mở bài có luận điểm, các đoạn thân bài gồm luận cứ, dẫn chứng và bình luận.", facts: () => [['minutes', `${mins('write')}`]] },
  revise: { text: "Đọc lại: sửa luận điểm nếu bài viết tìm ra luận điểm tốt hơn, và mọi câu mà người đọc sẽ vấp.", facts: () => [['minutes', `${mins('revise')}`]] },
  hand: { text: `Một cách chia gợi ý của ${E.per} phút được khuyến nghị cho mỗi bài luận.`, facts: s => [['now', ph(s).name], ['minute', `${Math.floor(M.clockMin(M.U(s, 'clock')))} of ${M.CLOCK_MIN}`]] },
  eveline: { text: "Phần mở đầu của “Eveline”; các dòng được đánh dấu mang sự phức tạp của đoạn văn.", facts: () => [['published', '1914'], ["từ ở đây", `${M.EVELINE.join(' ').split(/\s+/).length}`], ["trong kỳ thi", `${M.LEN.prose[0]}–${M.LEN.prose[1]}`]] },
  fixedp: { text: "Cách diễn đạt cố định, giống nhau ở mọi câu hỏi văn xuôi hư cấu.", facts: () => [['verb', "analyze how"]] },
  variablep: { text: "Điều thay đổi mỗi năm: tác giả và văn bản, đoạn văn đề cập điều gì, và khía cạnh phức tạp cần phân tích.", facts: () => [["đọc trước", "ngoặc cuối: nó là câu hỏi"]] },
  novel: { text: "Frankenstein, từ trang đầu đến trang cuối: Câu 3 hỏi về tác phẩm xét như một chỉnh thể.", facts: () => [['published', '1818']] },
  episodes: { text: "Những khoảnh khắc chọn từ khắp tác phẩm, mỗi khoảnh khắc là một dẫn chứng.", facts: () => M.WHOLE.map(w => [w.name, w.ev]) },
  plot: { text: "Một bản tóm tắt đi theo cốt truyện từng sự kiện và không lập luận gì. “Do not merely summarize the plot.”", facts: () => [['rubric', "mô tả tường thuật được 1 trên 4"]] },
  wthesis: { text: "Cách diễn giải mà các khoảnh khắc cộng lại thành.", facts: () => [["cần cho", "điểm dẫn chứng và bình luận thứ tư ở Câu 3"]] },
  ties: { text: "Bình luận gắn mỗi khoảnh khắc với cách diễn giải toàn tác phẩm.", facts: () => [['moments', `${M.WHOLE.length}`]] },
  essay: { text: "Ba bài luận mẫu, lần lượt được chấm.", facts: s => { const e = ess(s); return [['essay', e.name], ['score', `${M.total(e)} of ${M.MAX}`], ['rows', e.s.join(' + ')]]; } },
  rthesis: { text: "Dòng A: một luận điểm bảo vệ được, đáp lại đề.", facts: s => [['max', `${R[0].max}`], ["bài luận này", `${ess(s).s[0]}`]] },
  rec: { text: "Dòng B: dẫn chứng và bình luận, bốn mức.", facts: s => { const n = ess(s).s[1]; return [['max', `${R[1].max}`], ["bài luận này", `${n}`], ['evidence', M.EC[n].ev], ['commentary', M.EC[n].com || '—']]; } },
  rsoph: { text: "Dòng C: sự tinh tế trong tư duy hoặc một lập luận văn học phức tạp, như một phần của lập luận.", facts: s => [['max', `${R[2].max}`], ["bài luận này", `${ess(s).s[2]}`], ['ways', M.SOPH.join('; ')]] },
};
