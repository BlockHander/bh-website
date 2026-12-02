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
  chariot: "Emily Dickinson, “Because I could not stop for Death” (以 “The Chariot” 之名收錄於 Poems, 1890)",
  s130: "William Shakespeare, Sonnet 130 (Shake-speares Sonnets, 1609)",
  s73: "William Shakespeare, Sonnet 73 (Shake-speares Sonnets, 1609)",
  araby: "James Joyce, “Araby,” Dubliners (1914)",
  hour: "Kate Chopin, “The Story of an Hour” (1894)",
  eveline: "James Joyce, “Eveline,” Dubliners (1914)",
  hamlet: "William Shakespeare, Hamlet, 第 1 幕第 2 場 (c. 1600)",
  ygb: "Nathaniel Hawthorne, “Young Goodman Brown” (1835)",
  gatsby: "F. Scott Fitzgerald, The Great Gatsby (1925), 最後一頁",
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
    kicker: "第 6 章", title: "文學論證", sub: "論點、證據、評述與三篇作文",
    body: `
      <p class="lede">Every other chapter of this book teaches you to notice how a text works. This one teaches you to prove it: to turn what you notice into an argument a reader has to take seriously.</p>
      <p>The CED calls the idea <b>literary argumentation</b>: readers establish and communicate their interpretations of literature through arguments supported by textual evidence. The figure draws one as a building. The ground is the text. Details quoted from it are the <b>evidence</b> (red blocks). On the evidence stand <b>claims</b>, each a pillar, and on the claims rests the <b>thesis</b>, the interpretation the whole essay defends. What holds a pillar to its blocks is <b>commentary</b> (blue): the sentences that explain how each detail supports the claim. The third pillar stands on good evidence with no commentary, and it wobbles; so does everything resting on it.</p>
      <p>The skills: write a paragraph with a claim and its evidence, a defensible thesis, commentary that ties evidence, reasoning and thesis together, relevant and sufficient evidence, and control of the elements of composition.</p>
      <p>On the exam this is ${E.lan[0]}–${E.lan[1]}% of the ${E.mcq} multiple-choice questions (which claim a passage best supports, which quotation best defends a reading, how a revision would strengthen a sentence) and all of Section II: ${E.frq} essays in ${E.frqMin} minutes, worth ${E.frqW}% of the score, each scored out of ${E.points}. The chapter ends with each essay in turn and the rubric that scores them.</p>`,
    cam: { target: [ST.arch - 3.0, 3.4, 0], az: -10, el: 12, dist: 68 }, lit: 'commentary', look: {}, scene: 'arch',
    fig: "建立在文本上的論證",
  },
  {
    kicker: "7.A", title: "主張，不是摘要", sub: "組合起來需要辯護的細節",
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
    fig: "複述，與論證",
  },
  {
    kicker: "7.B", title: "站得住腳的詮釋", sub: "不是事實，不是品味，也不是誤讀",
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
    fig: "四個陳述，逐一檢驗",
  },
  {
    kicker: "7.A", title: "段落", sub: "一個主張、證據，以及把兩者連起來的評述",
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
    fig: "一個段落，一句一句",
  },
  {
    kicker: "7.D", title: "證據與詮釋，來回往返", sub: "一個遞迴的過程;以及當文本抗拒時進行修正",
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
    fig: "閱讀與重讀",
  },
  {
    kicker: "7.B", title: "論點", sub: "一個可以預告推理脈絡的主張，而不是手法的清單",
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
    fig: "一份清單，與一條推理脈絡",
  },
  {
    kicker: "7.C", title: "推理脈絡（line of reasoning）", sub: "一連串由評述連接起來的主張",
    body: `
      <p class="lede">A line of reasoning is the logical sequence of claims that work together to defend the thesis. It is communicated through commentary that explains how each claim and its evidence relate to the thesis.</p>
      ${prose(["“Then God bless you!” said Faith, with the pink ribbons; “and may you find all well when you come back.”"], `${SRC.ygb}，開頭`)}
      ${prose(["“My Faith is gone!” cried he, after one stupefied moment. “There is no good on earth; and sin is but a name. Come, devil; for to thee is this world given.”"], `${SRC.ygb}，在森林裡`)}
      ${prose(["And when he had lived long, and was borne to his grave a hoary corpse, followed by Faith, an aged woman, and children and grandchildren, a goodly procession, besides neighbors not a few, they carved no hopeful verse upon his tombstone, for his dying hour was gloom."], `${SRC.ygb}，最後一句`)}
      <p><b>Thesis:</b> ${M.THESIS_YGB}</p>
      <ol>${M.PATH.map(p => `<li>${p.claim} <span style="color: var(--muted)">(${p.at}: ${p.ev})</span></li>`).join('')}</ol>
      <p>Each claim needs the one before it. The first sets up the double meaning of “Faith”; the second uses it, since the ribbon is both a wife’s and a belief’s; the third follows the loss through the rest of his life. Rearrange them and the essay stops making sense, which is the test of a line of reasoning: the order is part of the argument.</p>
      <p>The figure draws the line as a path (blue) through the three claims to the thesis, with the reader walking it. Commentary is the path. Transitions such as “Because,” “Once,” “Even so” and “By the end” name each step out loud.</p>
      <p><b>The rubric’s word for its absence:</b> a response that makes one point well, or several unconnected ones, has “no line of reasoning,” and cannot score above 2 of the 4 evidence and commentary points.</p>`,
    cam: { target: [ST.path + 0.6, 2.4, 0], az: -10, el: 18, dist: 52 }, lit: 'route', look: {}, scene: 'path',
    fig: "貫穿三個主張的一條路徑",
  },
  {
    kicker: "7.D", title: "選用並嵌入證據", sub: "簡短的引文，嵌入自己的句子中，為了某個目的而選用",
    body: `
      <p class="lede">Writers use evidence strategically and purposefully: to illustrate, clarify, exemplify, associate, amplify, or qualify a point.</p>
      ${prose(GATSBY, SRC.gatsby)}
      <ul>${M.USES.map(u => `<li><b>${u.key[0].toUpperCase()}${u.key.slice(1)}</b>：證據用來${u.how}。</li>`).join('')}</ul>
      <p>On the last sentence of Gatsby: to <i>qualify</i> the claim that the ending is hopeless, quote “we beat on”: the effort is still there. To <i>associate</i>, link “borne back ceaselessly into the past” to the green light “that year by year recedes before us”: both move the goal behind the striver.</p>
      <p><b>Dropped in, or embedded.</b> A quotation set down as its own sentence, with nothing before or after it, leaves the reader to do the explaining (top of the figure). Embed it instead: lead in with your own words, quote only the phrase that matters, and keep going with the commentary.</p>
      ${essay("Even the novel’s last image refuses to let effort and failure come apart: the rowers who “beat on” are, in the same breath, “borne back ceaselessly into the past.”")}
      <ul>
        <li>Quote words and phrases, not whole paragraphs; a quotation of more than a line or two is usually a summary in disguise.</li>
        <li>Quote exactly. Use brackets to change a word so the sentence reads, and an ellipsis (…) for words left out.</li>
        <li>On Question 3, where there is no passage, evidence is specific detail from memory: a named scene, an object, a turning point, a remembered phrase. Paraphrase precisely rather than misquote.</li>
      </ul>`,
    cam: { target: [ST.embed - 2.1, 3.2, 0], az: -4, el: 8, dist: 51 }, lit: 'embedded', look: {}, scene: 'embed',
    fig: "嵌入的引文",
  },
  {
    kicker: "7.C", title: "評述", sub: "證據如何、為何支持主張；以及多少證據才夠",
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
    fig: "沒有評述的主張",
  },
  {
    kicker: "7.E", title: "連貫性", sub: "轉折語、對等結構與從屬結構",
    body: `
      <p class="lede">Coherence happens at every level: in a sentence, one clause links logically to the next; in a paragraph, one sentence to the next; in an essay, one paragraph to the next.</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed. Everywhere I see bliss, from which I alone am irrevocably excluded. I was benevolent and good; misery made me a fiend."], `${SRC.frank}：怪物對 Victor 說`)}
      <p>Writers achieve coherence by arranging reasons, evidence and ideas in a logical order, and by signaling the relationships with transitions, repetition, synonyms, pronoun reference or parallel structure. <b>Transitional elements</b> (words, phrases, clauses, even whole sentences or paragraphs) show how one idea relates to the next: addition (<i>moreover</i>), contrast (<i>yet</i>, <i>however</i>), cause (<i>because</i>, <i>as a result</i>), concession (<i>although</i>), example (<i>for instance</i>).</p>
      <p>Inside a sentence, the choice is between <b>coordination</b> and <b>subordination</b>:</p>
      <ul>
        <li><b>Coordination</b> gives two ideas equal weight (<i>and</i>, <i>but</i>, <i>or</i>, a semicolon). The creature’s “I was benevolent and good; misery made me a fiend” balances two whole clauses, as if his two selves weighed the same: the balance on the left of the figure.</li>
        <li><b>Subordination</b> makes one idea depend on another (<i>although</i>, <i>because</i>, <i>when</i>, <i>which</i>). “Although the creature asks only for justice, Victor refuses him” hangs the plea from the refusal, so the sentence stresses the refusal. Swap them (“Although Victor refuses him, the creature asks only for justice”) and the stress moves.</li>
      </ul>
      <p>In an essay, that choice is an argument: put the idea you want to stress in the main clause. On the exam, revision questions ask which version of a sentence best shows the relationship between two ideas; read the conjunctions first.</p>`,
    cam: { target: [ST.cohere + 0.9, 2.2, 0], az: -6, el: 10, dist: 72 }, lit: 'subord', look: {}, scene: 'cohere',
    fig: "平衡、依附、轉折",
  },
  {
    kicker: "7.E", title: "文法、標點、出處標示", sub: "讓詮釋得以清楚呈現的慣例",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions let a writer communicate an interpretation clearly. The rubric’s line: writing whose errors interfere with communication cannot earn the fourth evidence and commentary point.</p>
      ${prose(["“I am no bird; and no net ensnares me; I am a free human being with an independent will, which I now exert to leave you.”"], `${SRC.jane}：Jane 對 Rochester 說`)}
      <p><b>Punctuation conveys relationships</b> between the parts of a sentence. Jane’s semicolons set three claims side by side as equals, and the last clause, “which I now exert to leave you,” turns the abstract will into an act. The figure’s three joints:</p>
      <ul>${M.PUNCT.map(p => `<li><b>${p.name[0].toUpperCase()}${p.name.slice(1)}</b> (${p.mark}): ${p.does}.</li>`).join('')}</ul>
      <p><b>Words.</b> Writers choose words that make the interpretation clear. Prefer the precise verb (“undercuts,” “complicates,” “withholds”) to “shows”; name the effect (“the semicolons give each refusal equal force”) rather than the feeling (“this is powerful”). Present tense for what happens in a text: Jane <i>refuses</i>, Gatsby <i>believes</i>.</p>
      <p><b>Attribution.</b> Writers must acknowledge the words, ideas and texts of others through attribution, citation or reference. In a timed essay that means quotation marks around every quoted phrase, the author’s name and the title (a novel’s or play’s underlined, a poem’s or story’s in quotation marks), and line numbers for poetry when they help: “the ‘yellow leaves’ (line 2).” No particular citation style, such as MLA, is expected in the timed essays, but use one in papers you revise for class.</p>
      <p>On the exam, readers reward clarity, not ornament: the sophistication guidelines name “complicated or complex sentences or language that is ineffective” among the things that do not earn the point.</p>`,
    cam: { target: [ST.cohere + 22.6, 2.8, 0], az: -6, el: 8, dist: 26 }, lit: 'punct', look: {}, scene: 'cohere',
    fig: "子句之間的三個接合處",
  },
  {
    kicker: "7.B", title: "第 1 題：詩歌分析", sub: "一首 100 至 400 字的詩，四十分鐘",
    body: `
      <p class="lede">第 1 題會給一首約 ${M.LEN.poem[0]} 到 ${M.LEN.poem[1]} 字的詩，問詩人如何運用詩的元素與技巧，在詩中發展出某種複雜的內涵。</p>
      <p>固定的措辭如下，方括號的部分每年會變：<i>In [poet’s] poem [title], published in [date], the speaker [what is addressed]. Read the poem carefully. Then, in a well-written essay, analyze how [poet] uses [poetic or literary] elements and techniques to [convey/portray/develop a complex aspect of the poem].</i> 最後一個方括號才是真正的問題；把它畫底線。</p>
      <p>Atlas 自編的練習題：<i>In Shakespeare’s Sonnet 73, published in 1609, the speaker addresses a beloved while reflecting on his own aging. Read the poem carefully. Then, in a well-written essay, analyze how Shakespeare uses poetic elements and techniques to convey the speaker’s complex understanding of how time shapes love.</i></p>
      ${poem(M.S73, SRC.s73)}
      <p>Sonnet 73 有 ${M.words(M.S73)} 字，偏短。建議的 ${M.CLOCK_MIN} 分鐘規畫（圖中）：${M.CLOCK.map(c => `${c.name}, ${c.min}`).join('; ')} 分鐘。把閱讀時間花在轉折處（這裡是三個意象，一個比一個短：一個季節、一天、一堆將熄的火），以及最後的對句。</p>
      <p>以下是 Atlas 自編的三段摘錄，分別對應三種分數：</p>
      ${essay("Sonnet 73 is about getting old. Shakespeare uses metaphors, imagery and a couplet. He says he is like autumn and like a fire. This shows he is old and will die soon.", "約 1 分：沒有站得住腳的論點（只是描述這首詩）；證據籠統，點出了手法卻沒有解釋")}
      ${essay("In Sonnet 73, the speaker believes that his aging makes his beloved love him more. He compares himself to a tree with “yellow leaves, or none, or few,” which shows that he is getting older. He also compares himself to twilight and to a fire that is going out. In the end the beloved’s love is “more strong.”", "約 3 分：有站得住腳的論點（1 分）和一些具體證據，但多半只是摘要（2 分）；沒有推理脈絡")}
      ${essay("Each of the sonnet’s images measures a shorter span than the last, the end of a year, then of a day, then of a fire, so that the speaker seems to age faster as the poem goes on. The fire is the cruelest: it lies on “the ashes of his youth,” “Consum’d with that which it was nourish’d by,” so the very thing that once kept him alive now smothers him. Against that acceleration the couplet sounds calm, but its certainty is suspect: “This thou perceiv’st” states as fact what the speaker can only hope, and the poem may be less a report of a stronger love than a plea for one.", "6 分作答的一部分：有推理脈絡，用評述說明每個意象如何運作，還有屬於論證一部分的複雜性（把對句視為一種懇求）")}
      <p>考試不會要你標出韻式、格律或體裁。如果你提到它們，要說明它們的作用：Sonnet 73 的三個四行詩節，就是三個越縮越短的意象。</p>
    `,
    cam: { target: [ST.clock, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'read', look: {}, scene: 'clock',
    fig: "四十分鐘",
  },
  {
    kicker: "7.B", title: "第 2 題：散文小說分析", sub: "一段 600 至 800 字的文章",
    body: `
      <p class="lede">第 2 題會給一段約 ${M.LEN.prose[0]} 到 ${M.LEN.prose[1]} 字的散文小說文章，取自長篇小說或短篇故事，問作者如何運用文學元素與技巧，發展出其中複雜的一面。</p>
      <p>固定的措辭（圖中，紅色是會變的部分）：<i>${M.PROMPT.map(p => p.t).join(' ')}.</i></p>
      <p>Atlas 自編的練習題，所用的摘錄比考試的短：<i>The following excerpt is from James Joyce’s short story “Eveline,” published in 1914. In this passage, a young woman sits at a window on the evening she means to leave home. Read the passage carefully. Then, in a well-written essay, analyze how Joyce uses literary elements and techniques to portray the complexity of Eveline’s relationship to the street she has grown up on.</i></p>
      ${prose(M.EVELINE, SRC.eveline)}
      <p><b>讀出複雜性。</b>題目已經告訴你這段文字是複雜的；你的任務是找出彼此拉扯的兩件事。在這裡：傍晚像敵人一樣 “invade[s]” 那條大街，她卻靠在窗簾上，呼吸著簾上的灰塵；那些 “new red houses” 既 “bright” 又 “shining”，卻讓孩子們失去了他們的田野。她依戀的是一個正在消失的地方。</p>
      <p><b>散文需要的證據和詩不一樣</b>：敘述與觀點（“Everything changes” 是誰的話？）、事件的順序（回憶打斷現在）、透過物品與習慣來刻畫人物，還有句子本身（兩個長句之後接一句 “She was tired.”）。</p>
      ${essay("In this passage Eveline sits at the window and remembers her childhood. Joyce uses imagery and diction to show how she feels. She is tired and remembers playing in the field.", "約 1 分：只是描述，沒有提出主張；證據多半籠統")}
      ${essay("Joyce shows that Eveline does not really want to leave. The “dusty cretonne” shows that her house is old. The new houses are “bright brick houses with shining roofs,” which are different from the old brown ones. This shows that things have changed since she was a child.", "約 3 分：有站得住腳的論點；證據具體，但只解釋了一部分；各主張沒有層層推進")}
      ${essay("Joyce makes the street itself a record of loss: the “bright brick houses with shining roofs” are described in the language of progress, yet they stand on the field where the children played, so every improvement Eveline sees is also an erasure. Her stillness at the window—head against the curtains, breathing “dusty cretonne”—suggests that she has already begun to belong to the house rather than to the future she has planned.", "5 或 6 分作答的一部分：證據具體，每一則都有解釋，並層層推向對她那種動彈不得的解讀")}
    `,
    cam: { target: [ST.prompt - 2.2, 3.8, 0], az: -4, el: 8, dist: 57 }, lit: 'variablep', look: {}, scene: 'prompt',
    fig: "固定的題目措辭",
  },
  {
    kicker: "7.B", title: "第 3 題：文學論證", sub: "一個概念、一份約四十部作品的清單，以及整部作品",
    body: `
      <p class="lede">第 3 題不給文本。它會點出一個文學概念或想法，並列出約 ${M.LEN.works} 部作品；你從清單或自己讀過的書中選一部小說類作品，論證這個概念如何有助於對整部作品的詮釋。</p>
      <p>固定的措辭：<i>[A lead that introduces a concept or idea.] Either from your own reading or from the list below, choose a work of fiction in which [some aspect of the lead is addressed]. Then, in a well-written essay, analyze how [that aspect] contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>Atlas 自編的練習題：<i>Many works of literature feature a character who is shut out of a community he or she longs to join. Either from your own reading or from the list below, choose a work of fiction in which a character is excluded from a group or community. Then, in a well-written essay, analyze how the character’s exclusion contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>清單裡混合了長篇小說和戲劇、古典與近作，而且每年都會更換；這道題的清單可能包括 <i>Frankenstein</i>、<i>Jane Eyre</i>、<i>Great Expectations</i>、<i>The Scarlet Letter</i>、<i>Invisible Man</i>、<i>Beloved</i>、<i>The Joy Luck Club</i> 和 <i>A Raisin in the Sun</i>。事先把兩三部作品讀熟，熟到幾乎任何概念都能拿來用：它們的人物、幾個場景、結局，以及幾句準確的原文。</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed."], SRC.frank)}
      <p><b>“The work as a whole”</b> 這個詞，把第 3 題和人物小傳區分開來：證據與評述的第四分就要求這一點。在圖中，摘要是從一個事件走到下一個事件，逐一複述情節。論證則是從整部作品挑出幾個時刻（創造、怪物的懇求、一路追到北極），並把每一個都連到同一個詮釋。</p>
      ${essay("In Frankenstein, Victor makes a creature who becomes a monster. The creature is rejected by everyone he meets. He kills Victor’s brother and his wife. At the end, Victor chases him to the Arctic and dies.", "約 1 分：只是情節摘要；沒有論點")}
      ${essay("In Frankenstein, the creature is excluded by everyone, which makes him violent. When the De Lacey family sees him, Felix drives him out of the cottage, and after that he swears revenge. This shows how exclusion can change a person.", "約 3 分：有站得住腳的論點；只有一個主張，有一些具體證據；整部作品沒有推理脈絡")}
      ${essay("Shelley makes exclusion the thread that ties creator to creature: Victor flees his creation in “breathless horror and disgust” in the same chapters in which he has neglected his family for his work, so that by the final pursuit across the ice, each has made the other as alone as himself. The creature’s claim that he “ought to be thy Adam” turns the novel’s question from what the creature is to what Victor owed him, and the answer the ending gives is that a maker who will not acknowledge what he has made is excluded, finally, from everything else.", "6 分作答的一部分：論點談的是整部作品，證據來自開頭、中段和結尾，並且貫徹始終地處理一個複雜性（誰排擠了誰）")}
    `,
    cam: { target: [ST.whole, 2.8, 0], az: -6, el: 12, dist: 58 }, lit: 'ties', look: {}, scene: 'whole',
    fig: "整部作品",
  },
  {
    kicker: "7.C", title: "評分標準，逐列說明", sub: `論點 ${R[0].max}，證據與評述 ${R[1].max}，深度 ${R[2].max}`,
    body: `
      <p class="lede">每篇文章都用同一份分項評分標準計分：${R.map(r => `${r.name.toLowerCase()} (0–${r.max})`).join(', ')}，共 ${M.MAX} 分。圖中替三篇範例文章評分，一次看一列、一個等級。</p>
      <p><b>A 列，論點（0–1）。</b>論點對題目提出一個站得住腳的詮釋，得 1 分。重述題目、描述文本、只做摘要而沒有主張，或論點沒有回答問題，都不得分。論點可以出現在作答的任何位置，也不必預告推理脈絡；即使文章其餘部分撐不起它，仍然拿得到這一分。</p>
      <p><b>B 列，證據與評述（0–4）。</b>這是分數的核心：</p>
      <table class="data"><tr><th></th><th>證據</th><th>評述</th></tr>${M.EC.map(ecRow).join('')}</table>
      <ul>
        <li>第 1 題和第 2 題中，要拿 3 分還需要說明至少一種文學元素或技巧如何有助於意義的形成，要拿 4 分則要說明多種（同一種技巧重複出現，只要每次都增添意義，也算）。</li>
        <li>第 3 題中，要拿 4 分必須處理對整部作品的詮釋。</li>
        <li>妨礙溝通的錯誤，會使這一列最高只能拿 3 分。</li>
      </ul>
      <p>以 Gatsby 結尾為例，同一個主張在各個等級的寫法（為 Atlas 而寫）：</p>
      <ol start="1">
        <li>“Nick says they are like boats against the current. This is a simile. It shows the theme of the American Dream.” <span style="color: var(--muted)">籠統；只點出手法，沒有解釋。</span></li>
        <li>“Nick compares people to ‘boats against the current,’ which shows that they are struggling. Gatsby also struggles to win Daisy back.” <span style="color: var(--muted)">具體，也解釋了一部分，但第二點不是從第一點發展出來的。</span></li>
        <li>各主張依序排列（先是意象，再是 Gatsby 的夢想，接著是 Nick 的 “we”），每個都有引文，但只解釋了其中一部分。</li>
        <li>“The passive ‘borne back’ takes the oars out of the rowers’ hands, so effort and failure happen in the same sentence; Gatsby’s dream, Nick has just told us, was ‘already behind him.’” <span style="color: var(--muted)">每則引文都有解釋，而且每一步都引向下一步。</span></li>
      </ol>
      <p>圖中的文章：${M.ESSAYS.map(e => `${e.name}, ${M.total(e)} (${e.s.join(' + ')})`).join('; ')}。</p>
    `,
    cam: { target: [ST.rubric - 3.4, 3.2, 0], az: -4, el: 8, dist: 50 }, lit: 'rec', look: {}, scene: 'rubric',
    fig: "六分，三列",
  },
  {
    kicker: "7.C", title: "老練度（sophistication）", sub: "複雜性成為論證的一部分，得 1 分",
    body: `
      <p class="lede">The sixth point goes to a response that demonstrates sophistication of thought or develops a complex literary argument. More sophisticated arguments may place an interpretation in a broader context, discuss alternative interpretations, or use relevant analogies.</p>
      ${prose([M.HOUR_END], `${SRC.hour}，最後一句`)}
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
    fig: "第六分",
  },
];

const ph = s => M.CLOCK[M.phaseAt(M.clockMin(M.U(s, 'clock')))];
const ess = s => M.ESSAYS[M.essayAt(s).k];

export const PLATES = {
  text: { text: "文本：論證所談的詩、故事或長篇小說。每一個主張都必須以它為根據。", facts: () => [["在文章中", "題目給你的那段文字，或是你選的那部作品"]] },
  passage: { text: "Dickinson 的詩，每一行是一根長條。標記出的行是各主張所依據的細節。", facts: () => [['lines', `${M.CHARIOT.filter(Boolean).length}`], ['marked', M.CHARIOT_EV.map(i => `line ${M.CHARIOT.slice(0, i + 1).filter(Boolean).length}`).join(', ')]] },
  evidence: { text: 'Evidence: specific details quoted or described from the text.', facts: s => [['now', M.archU(M.U(s, 'arch')).ev < 1 ? "取自文本" : "就定位"]] },
  claims: { text: 'Claims: statements that require defense with evidence from the text. Each supports the thesis.', facts: () => [] },
  bare: { text: "一個有好證據、卻沒有評述的主張。沒有任何東西說明證據如何支持它，所以它站不住腳。", facts: () => [['rubric', "只是摘要的證據，4 分只拿 1 分"]] },
  commentary: { text: 'Commentary: explains the logical relationship between each piece of evidence and the claim, and between the claims and the thesis.', facts: () => [] },
  thesis: { text: 'The thesis: a defensible interpretation the whole essay defends.', facts: () => [['rubric', `A 列，0–${R[0].max}`]] },
  poem: { text: "Dickinson 的詩：標記的行是匯聚成一個主張的細節。", facts: () => [['published', '1890'], ['marked', "“kindly stopped,” “knew no haste,” “civility,” “A swelling of the ground”"]] },
  summary: { text: "摘要是照順序重述。每個句子都是真的，所以沒有一句需要捍衛。", facts: () => [['earns', "論點不得分；證據與評述最多 1 分"]] },
  claimc: { text: "主張只收集重要的細節，並說出它們合起來的意義。", facts: () => [['test', "讀者能不能說「證明給我看」？"]] },
  sonnet: { text: "Sonnet 130：前十二行拒絕了慣常的比喻（紅色），而最後的對句把它們轉為讚美（藍色）。", facts: () => [['lines', `${M.S130.length}`]] },
  fact: { text: "關於文本的一個事實。它是真的，所以沒有什麼需要捍衛。", facts: () => [["論點得分", 'no']] },
  taste: { text: "一種偏好。這首詩裡沒有任何一行能證實或反駁它。", facts: () => [["論點得分", 'no']] },
  wrong: { text: "文本否定的讀法：對句宣稱這位情人是 “rare”。", facts: () => [["論點得分", "否：站不住腳"]] },
  interp: { text: "站得住腳的詮釋：文本為它提供證據，而讀者仍然可以與之爭辯。", facts: () => [["論點得分", 'yes']] },
  araby: { text: "Joyce 的文章，每一行是一根長條；引用的詞語已標出。", facts: () => [['marked', "“the flaring streets,” “my chalice,” “strange prayers”"]] },
  sclaim: { text: "主張，作為主題句：這一段要證明什麼，以及它如何為論點服務。", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'claim').length}`]] },
  sev: { text: "證據：嵌入作者句子中的簡短引文。", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'evidence').length}`]] },
  scom: { text: "評述：證據的意義，以及為什麼它對主張很重要。", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'commentary').length}`]] },
  hour: { text: "Chopin 的文章。紅色：第一種讀法所依據的行；藍色：抵抗這種讀法的那一行。", facts: () => [["抵抗的那一行", "“She knew that she would weep again”"]] },
  reading: { text: "詮釋，一開始先形成，等證據撐不住時再翻轉過來。", facts: s => [['now', M.READINGS[M.loopU(M.U(s, 'loop')).turn < 0.5 ? 0 : 1]]] },
  looping: { text: "證據提示一種讀法（紅色）；這種讀法又把讀者送回去找更多證據（藍色）。", facts: () => [] },
  listthesis: { text: "一串手法的清單：三個互相之間毫無銜接的支撐。", facts: () => [['thesis', M.THESES.list.t]] },
  linethesis: { text: "預告了推理脈絡的論點：每個部分都引向下一個。", facts: () => [['thesis', M.THESES.line.t]] },
  story: { text: "“Young Goodman Brown”，從村莊到森林再回來，然後是他的餘生。", facts: () => [['published', '1835']] },
  claims3: { text: "三個主張，順序很重要，各有自己的證據。", facts: () => M.PATH.map((p, i) => [`claim ${i + 1}`, p.claim]) },
  ygbthesis: { text: "這三個主張所捍衛的論點。", facts: () => [['thesis', M.THESIS_YGB]] },
  route: { text: "推理脈絡：評述把讀者從每個主張帶到下一個，再帶到論點。", facts: () => [] },
  source: { text: "The Great Gatsby 的最後一頁；標記的行是最後一句。", facts: () => [['published', '1925']] },
  dropped: { text: "一則單獨放著的引文：讀者得猜它為什麼在那裡。", facts: () => [['fix', "帶入、引用詞語、解釋"]] },
  embedded: { text: "嵌入作者句子中的引文：兩邊是帶入與評述（藍色）。", facts: () => [['example', "the rowers who “beat on” are “borne back ceaselessly”"]] },
  uses: { text: 'Six purposes for evidence.', facts: s => { const u = M.USES[M.useAt(s)]; return [['now', u.key], ['', u.how]]; } },
  coord: { text: "對等結構：兩個分量相等、彼此平衡的子句（and, but, or, 分號）。", facts: () => [['example', M.COORD.join(' ')]] },
  subord: { text: "從屬結構：一個子句依附另一個；主要子句承載重點。", facts: () => [['example', `${M.SUBORD.sub} ${M.SUBORD.main}.`]] },
  trans: { text: "段落之間的轉折語點明彼此的關係：對比、原因、遞進、讓步。", facts: () => [['shown', M.TRANS.join(' · ')]] },
  punct: { text: 'Punctuation shows how the parts of a sentence relate.', facts: () => M.PUNCT.map(p => [`${p.name} ${p.mark}`, p.does]) },
  read: { text: "讀題目，再讀文本，可以的話讀兩遍，並針對題目指出的複雜面向做註記。", facts: () => [['minutes', `${mins('read')}`]] },
  plan: { text: "擬出論點和各主張的順序；對照文本檢驗它們。", facts: () => [['minutes', `${mins('plan')}`]] },
  write: { text: "寫作：以論點開頭，主體段落由主張、證據和評述組成。", facts: () => [['minutes', `${mins('write')}`]] },
  revise: { text: "重讀：如果寫作過程中找到更好的論點，就修改論點，並修掉讀者會讀得卡住的句子。", facts: () => [['minutes', `${mins('revise')}`]] },
  hand: { text: `每篇作文建議的 ${E.per} 分鐘時間分配。`, facts: s => [['now', ph(s).name], ['minute', `${Math.floor(M.clockMin(M.U(s, 'clock')))} of ${M.CLOCK_MIN}`]] },
  eveline: { text: "“Eveline” 的開頭；標記的行承載這段文字的複雜性。", facts: () => [['published', '1914'], ["字", `${M.EVELINE.join(' ').split(/\s+/).length}`], ["考試中", `${M.LEN.prose[0]}–${M.LEN.prose[1]}`]] },
  fixedp: { text: "固定的措辭，每道散文小說題都一樣。", facts: () => [['verb', "analyze how"]] },
  variablep: { text: "每年會變的部分：作者與文本、這段文字談的內容，以及要分析的複雜面向。", facts: () => [["先讀", "最後一個方括號：它才是問題"]] },
  novel: { text: "Frankenstein，從第一頁到最後一頁：第 3 題問的是整部作品。", facts: () => [['published', '1818']] },
  episodes: { text: "從整部作品中挑選的時刻，每一個都是一則證據。", facts: () => M.WHOLE.map(w => [w.name, w.ev]) },
  plot: { text: "摘要一個事件接一個事件地走過情節，什麼也沒有論證。“Do not merely summarize the plot.”", facts: () => [['rubric', "敘事性的描述，4 分只拿 1 分"]] },
  wthesis: { text: "這些時刻合起來指向的詮釋。", facts: () => [["所需條件", "第 3 題證據與評述的第四分"]] },
  ties: { text: "評述，把每個時刻連到對整體的詮釋。", facts: () => [['moments', `${M.WHOLE.length}`]] },
  essay: { text: "三篇範例文章，依序評分。", facts: s => { const e = ess(s); return [['essay', e.name], ['score', `${M.total(e)} of ${M.MAX}`], ['rows', e.s.join(' + ')]]; } },
  rthesis: { text: "A 列：回應題目、站得住腳的論點。", facts: s => [['max', `${R[0].max}`], ["這篇文章", `${ess(s).s[0]}`]] },
  rec: { text: "B 列：證據與評述，四個等級。", facts: s => { const n = ess(s).s[1]; return [['max', `${R[1].max}`], ["這篇文章", `${n}`], ['evidence', M.EC[n].ev], ['commentary', M.EC[n].com || '—']]; } },
  rsoph: { text: "C 列：思想深度或複雜的文學論證，且屬於論證的一部分。", facts: s => [['max', `${R[2].max}`], ["這篇文章", `${ess(s).s[2]}`], ['ways', M.SOPH.join('; ')]] },
};
