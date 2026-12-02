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
  hamlet: "William Shakespeare, Hamlet, Act 1, scene 2 (c. 1600)",
  ygb: "Nathaniel Hawthorne, “Young Goodman Brown” (1835)",
  gatsby: "F. Scott Fitzgerald, The Great Gatsby (1925), 最后一页",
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
    kicker: "第 6 章", title: "文学论证", sub: "论点、证据、评述与三篇作文",
    body: `
      <p class="lede">Every other chapter of this book teaches you to notice how a text works. This one teaches you to prove it: to turn what you notice into an argument a reader has to take seriously.</p>
      <p>The CED calls the idea <b>literary argumentation</b>: readers establish and communicate their interpretations of literature through arguments supported by textual evidence. The figure draws one as a building. The ground is the text. Details quoted from it are the <b>evidence</b> (red blocks). On the evidence stand <b>claims</b>, each a pillar, and on the claims rests the <b>thesis</b>, the interpretation the whole essay defends. What holds a pillar to its blocks is <b>commentary</b> (blue): the sentences that explain how each detail supports the claim. The third pillar stands on good evidence with no commentary, and it wobbles; so does everything resting on it.</p>
      <p>The skills: write a paragraph with a claim and its evidence, a defensible thesis, commentary that ties evidence, reasoning and thesis together, relevant and sufficient evidence, and control of the elements of composition.</p>
      <p>On the exam this is ${E.lan[0]}–${E.lan[1]}% of the ${E.mcq} multiple-choice questions (which claim a passage best supports, which quotation best defends a reading, how a revision would strengthen a sentence) and all of Section II: ${E.frq} essays in ${E.frqMin} minutes, worth ${E.frqW}% of the score, each scored out of ${E.points}. The chapter ends with each essay in turn and the rubric that scores them.</p>`,
    cam: { target: [ST.arch - 3.0, 3.4, 0], az: -10, el: 12, dist: 68 }, lit: 'commentary', look: {}, scene: 'arch',
    fig: "建立在文本上的论证",
  },
  {
    kicker: "7.A", title: "论断，而非概述", sub: "组合起来需要辩护的细节",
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
    fig: "复述与论证",
  },
  {
    kicker: "7.B", title: "站得住脚的解读", sub: "不是事实，不是口味，不是误读",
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
    fig: "四个陈述，逐一检验",
  },
  {
    kicker: "7.A", title: "段落", sub: "论断、证据，以及把二者连起来的评述",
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
    fig: "一个段落，逐句",
  },
  {
    kicker: "7.D", title: "证据与解读，来回往复", sub: "递归的过程；以及在文本抵制时修改",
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
    fig: "阅读与重读",
  },
  {
    kicker: "7.B", title: "论点", sub: "可以预示思路的论断，而不是手法清单",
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
    fig: "一份清单，与一条思路",
  },
  {
    kicker: "7.C", title: "思路（Line of reasoning）", sub: "一连串论断，由评述连接",
    body: `
      <p class="lede">A line of reasoning is the logical sequence of claims that work together to defend the thesis. It is communicated through commentary that explains how each claim and its evidence relate to the thesis.</p>
      ${prose(["“Then God bless you!” said Faith, with the pink ribbons; “and may you find all well when you come back.”"], `${SRC.ygb}，开头`)}
      ${prose(["“My Faith is gone!” cried he, after one stupefied moment. “There is no good on earth; and sin is but a name. Come, devil; for to thee is this world given.”"], `${SRC.ygb}，在森林里`)}
      ${prose(["And when he had lived long, and was borne to his grave a hoary corpse, followed by Faith, an aged woman, and children and grandchildren, a goodly procession, besides neighbors not a few, they carved no hopeful verse upon his tombstone, for his dying hour was gloom."], `${SRC.ygb}，最后一句`)}
      <p><b>Thesis:</b> ${M.THESIS_YGB}</p>
      <ol>${M.PATH.map(p => `<li>${p.claim} <span style="color: var(--muted)">(${p.at}: ${p.ev})</span></li>`).join('')}</ol>
      <p>Each claim needs the one before it. The first sets up the double meaning of “Faith”; the second uses it, since the ribbon is both a wife’s and a belief’s; the third follows the loss through the rest of his life. Rearrange them and the essay stops making sense, which is the test of a line of reasoning: the order is part of the argument.</p>
      <p>The figure draws the line as a path (blue) through the three claims to the thesis, with the reader walking it. Commentary is the path. Transitions such as “Because,” “Once,” “Even so” and “By the end” name each step out loud.</p>
      <p><b>The rubric’s word for its absence:</b> a response that makes one point well, or several unconnected ones, has “no line of reasoning,” and cannot score above 2 of the 4 evidence and commentary points.</p>`,
    cam: { target: [ST.path + 0.6, 2.4, 0], az: -10, el: 18, dist: 52 }, lit: 'route', look: {}, scene: 'path',
    fig: "穿过三个分论点的路径",
  },
  {
    kicker: "7.D", title: "选择并嵌入证据", sub: "短引文，嵌在你自己的句子里，有目的地挑选",
    body: `
      <p class="lede">Writers use evidence strategically and purposefully: to illustrate, clarify, exemplify, associate, amplify, or qualify a point.</p>
      ${prose(GATSBY, SRC.gatsby)}
      <ul>${M.USES.map(u => `<li><b>${u.key[0].toUpperCase()}${u.key.slice(1)}</b>：这类证据${u.how}。</li>`).join('')}</ul>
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
    kicker: "7.C", title: "评述（commentary）", sub: "证据如何、为何支持分论点；以及多少证据才够",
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
    fig: "没有评述的分论点",
  },
  {
    kicker: "7.E", title: "连贯（Coherence）", sub: "过渡、并列与从属",
    body: `
      <p class="lede">Coherence happens at every level: in a sentence, one clause links logically to the next; in a paragraph, one sentence to the next; in an essay, one paragraph to the next.</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed. Everywhere I see bliss, from which I alone am irrevocably excluded. I was benevolent and good; misery made me a fiend."], `${SRC.frank}：怪物对维克多说`)}
      <p>Writers achieve coherence by arranging reasons, evidence and ideas in a logical order, and by signaling the relationships with transitions, repetition, synonyms, pronoun reference or parallel structure. <b>Transitional elements</b> (words, phrases, clauses, even whole sentences or paragraphs) show how one idea relates to the next: addition (<i>moreover</i>), contrast (<i>yet</i>, <i>however</i>), cause (<i>because</i>, <i>as a result</i>), concession (<i>although</i>), example (<i>for instance</i>).</p>
      <p>Inside a sentence, the choice is between <b>coordination</b> and <b>subordination</b>:</p>
      <ul>
        <li><b>Coordination</b> gives two ideas equal weight (<i>and</i>, <i>but</i>, <i>or</i>, a semicolon). The creature’s “I was benevolent and good; misery made me a fiend” balances two whole clauses, as if his two selves weighed the same: the balance on the left of the figure.</li>
        <li><b>Subordination</b> makes one idea depend on another (<i>although</i>, <i>because</i>, <i>when</i>, <i>which</i>). “Although the creature asks only for justice, Victor refuses him” hangs the plea from the refusal, so the sentence stresses the refusal. Swap them (“Although Victor refuses him, the creature asks only for justice”) and the stress moves.</li>
      </ul>
      <p>In an essay, that choice is an argument: put the idea you want to stress in the main clause. On the exam, revision questions ask which version of a sentence best shows the relationship between two ideas; read the conjunctions first.</p>`,
    cam: { target: [ST.cohere + 0.9, 2.2, 0], az: -6, el: 10, dist: 72 }, lit: 'subord', look: {}, scene: 'cohere',
    fig: "平衡、依附、过渡",
  },
  {
    kicker: "7.E", title: "语法、标点、出处标注", sub: "让阐释得以清晰呈现的规范",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions let a writer communicate an interpretation clearly. The rubric’s line: writing whose errors interfere with communication cannot earn the fourth evidence and commentary point.</p>
      ${prose(["“I am no bird; and no net ensnares me; I am a free human being with an independent will, which I now exert to leave you.”"], `${SRC.jane}：简对罗切斯特说`)}
      <p><b>Punctuation conveys relationships</b> between the parts of a sentence. Jane’s semicolons set three claims side by side as equals, and the last clause, “which I now exert to leave you,” turns the abstract will into an act. The figure’s three joints:</p>
      <ul>${M.PUNCT.map(p => `<li><b>${p.name[0].toUpperCase()}${p.name.slice(1)}</b> (${p.mark}): ${p.does}.</li>`).join('')}</ul>
      <p><b>Words.</b> Writers choose words that make the interpretation clear. Prefer the precise verb (“undercuts,” “complicates,” “withholds”) to “shows”; name the effect (“the semicolons give each refusal equal force”) rather than the feeling (“this is powerful”). Present tense for what happens in a text: Jane <i>refuses</i>, Gatsby <i>believes</i>.</p>
      <p><b>Attribution.</b> Writers must acknowledge the words, ideas and texts of others through attribution, citation or reference. In a timed essay that means quotation marks around every quoted phrase, the author’s name and the title (a novel’s or play’s underlined, a poem’s or story’s in quotation marks), and line numbers for poetry when they help: “the ‘yellow leaves’ (line 2).” No particular citation style, such as MLA, is expected in the timed essays, but use one in papers you revise for class.</p>
      <p>On the exam, readers reward clarity, not ornament: the sophistication guidelines name “complicated or complex sentences or language that is ineffective” among the things that do not earn the point.</p>`,
    cam: { target: [ST.cohere + 22.6, 2.8, 0], az: -6, el: 8, dist: 26 }, lit: 'punct', look: {}, scene: 'cohere',
    fig: "分句之间的三处接合",
  },
  {
    kicker: "7.B", title: "第 1 题：诗歌分析", sub: "一首 100 到 400 词的诗，四十分钟",
    body: `
      <p class="lede">第 1 题给出一首约 ${M.LEN.poem[0]} 到 ${M.LEN.poem[1]} 词的诗，要求说明诗人如何运用诗歌的要素和手法来展开其中某种复杂的东西。</p>
      <p>固定的措辞如下，方括号里的部分每年变化：<i>In [poet’s] poem [title], published in [date], the speaker [what is addressed]. Read the poem carefully. Then, in a well-written essay, analyze how [poet] uses [poetic or literary] elements and techniques to [convey/portray/develop a complex aspect of the poem].</i> 最后一个方括号才是真正的问题；把它划出来。</p>
      <p>为 Atlas 编写的一道练习题：<i>In Shakespeare’s Sonnet 73, published in 1609, the speaker addresses a beloved while reflecting on his own aging. Read the poem carefully. Then, in a well-written essay, analyze how Shakespeare uses poetic elements and techniques to convey the speaker’s complex understanding of how time shapes love.</i></p>
      ${poem(M.S73, SRC.s73)}
      <p>《Sonnet 73》有 ${M.words(M.S73)} 词，属于偏短的。建议的 ${M.CLOCK_MIN} 分钟安排（见图）：${M.CLOCK.map(c => `${c.name}, ${c.min}`).join('; ')} 分钟。把阅读时间花在转折上（这里是三个意象，一个比一个短：一个季节、一天、一堆将熄的火）和结尾的对句（couplet）上。</p>
      <p>为 Atlas 编写的三段节选，对应三个得分档：</p>
      ${essay("Sonnet 73 is about getting old. Shakespeare uses metaphors, imagery and a couplet. He says he is like autumn and like a fire. This shows he is old and will die soon.", "约 1 分：没有可辩护的论点（只是描述这首诗）；证据笼统，点出了手法但没有解释")}
      ${essay("In Sonnet 73, the speaker believes that his aging makes his beloved love him more. He compares himself to a tree with “yellow leaves, or none, or few,” which shows that he is getting older. He also compares himself to twilight and to a fire that is going out. In the end the beloved’s love is “more strong.”", "约 3 分：有可辩护的论点（1 分）和一些具体的证据，多半只是概括（2 分）；没有论证思路")}
      ${essay("Each of the sonnet’s images measures a shorter span than the last, the end of a year, then of a day, then of a fire, so that the speaker seems to age faster as the poem goes on. The fire is the cruelest: it lies on “the ashes of his youth,” “Consum’d with that which it was nourish’d by,” so the very thing that once kept him alive now smothers him. Against that acceleration the couplet sounds calm, but its certainty is suspect: “This thou perceiv’st” states as fact what the speaker can only hope, and the poem may be less a report of a stronger love than a plea for one.", "6 分作文的一部分：有论证思路，评述解释了每个意象如何起作用，并且有一种深度（complexity）（把对句看作一种恳求），它是论证的一部分")}
      <p>考试不要求你标出韵式、格律或体裁。如果提到它们，要说明它们起什么作用：《Sonnet 73》的三个四行诗节（quatrain）就是那三个越来越短的意象。</p>`,
    cam: { target: [ST.clock, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'read', look: {}, scene: 'clock',
    fig: "四十分钟",
  },
  {
    kicker: "7.B", title: "第 2 题：小说散文分析", sub: "一段 600 到 800 词的选文",
    body: `
      <p class="lede">第 2 题给出一段约 ${M.LEN.prose[0]} 到 ${M.LEN.prose[1]} 词的小说选文，出自长篇小说或短篇小说，要求说明作者如何运用文学要素和手法来展开其中某个复杂的方面。</p>
      <p>固定的措辞（见图，红色是每年变化的部分）：<i>${M.PROMPT.map(p => p.t).join(' ')}.</i></p>
      <p>为 Atlas 编写的一道练习题，所用节选比考试的更短：<i>The following excerpt is from James Joyce’s short story “Eveline,” published in 1914. In this passage, a young woman sits at a window on the evening she means to leave home. Read the passage carefully. Then, in a well-written essay, analyze how Joyce uses literary elements and techniques to portray the complexity of Eveline’s relationship to the street she has grown up on.</i></p>
      ${prose(M.EVELINE, SRC.eveline)}
      <p><b>读出那种复杂性。</b>题目已经告诉你这段选文是复杂的；你的任务是找出处于张力中的两样东西。在这里：夜晚“invade[s]”大街，好像它是敌人，可她却靠着窗帘，吸进它们的灰尘；“new red houses”又“bright”又“shining”，却让孩子们失去了他们的田野。她依恋着一个已经在消失的地方。</p>
      <p><b>散文要求的证据和诗歌不同</b>：叙述与视角（“Everything changes”是谁的话？）、事件的顺序（回忆打断现在）、通过物品和习惯刻画人物，以及句子本身（两个长句之后的“She was tired.”）。</p>
      ${essay("In this passage Eveline sits at the window and remembers her childhood. Joyce uses imagery and diction to show how she feels. She is tired and remembers playing in the field.", "约 1 分：只是描述，没有提出主张；证据多半笼统")}
      ${essay("Joyce shows that Eveline does not really want to leave. The “dusty cretonne” shows that her house is old. The new houses are “bright brick houses with shining roofs,” which are different from the old brown ones. This shows that things have changed since she was a child.", "约 3 分：有可辩护的论点；证据具体，但只解释了一部分；各分论点没有层层递进")}
      ${essay("Joyce makes the street itself a record of loss: the “bright brick houses with shining roofs” are described in the language of progress, yet they stand on the field where the children played, so every improvement Eveline sees is also an erasure. Her stillness at the window—head against the curtains, breathing “dusty cretonne”—suggests that she has already begun to belong to the house rather than to the future she has planned.", "5 或 6 分作文的一部分：证据具体，每一条都有解释，层层推进，指向对她那种瘫痪状态的一种解读")}`,
    cam: { target: [ST.prompt - 2.2, 3.8, 0], az: -4, el: 8, dist: 57 }, lit: 'variablep', look: {}, scene: 'prompt',
    fig: "固定的题目措辞",
  },
  {
    kicker: "7.B", title: "第 3 题：文学论证", sub: "一个概念、一份约四十部作品的书单，以及作品整体",
    body: `
      <p class="lede">第 3 题没有选文。它给出一个文学概念或观念，以及一份约 ${M.LEN.works} 部作品的书单；你从书单或你自己的阅读中选一部小说或剧本，论证这个概念如何有助于对作品整体的阐释。</p>
      <p>固定的措辞：<i>[A lead that introduces a concept or idea.] Either from your own reading or from the list below, choose a work of fiction in which [some aspect of the lead is addressed]. Then, in a well-written essay, analyze how [that aspect] contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>为 Atlas 编写的一道练习题：<i>Many works of literature feature a character who is shut out of a community he or she longs to join. Either from your own reading or from the list below, choose a work of fiction in which a character is excluded from a group or community. Then, in a well-written essay, analyze how the character’s exclusion contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>书单混合了长篇小说和戏剧，有老有新，每年都会变；这道题的书单可能包括<i>Frankenstein</i>、<i>Jane Eyre</i>、<i>Great Expectations</i>、<i>The Scarlet Letter</i>、<i>Invisible Man</i>、<i>Beloved</i>、<i>The Joy Luck Club</i> 和 <i>A Raisin in the Sun</i>。提前把两三部作品熟悉到几乎能用于任何概念：它们的人物、几个场景、结局、几个准确的短语。</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed."], SRC.frank)}
      <p><b>“The work as a whole”</b> 这个说法把第 3 题和人物小传区分开来：证据与评述的第四分就要求做到这一点。在图中，概括是把情节一个事件接一个事件地走一遍。论证则从整部作品里挑出若干时刻（创造、怪物的恳求、追到北极），并把每一个都联系到同一种阐释上。</p>
      ${essay("In Frankenstein, Victor makes a creature who becomes a monster. The creature is rejected by everyone he meets. He kills Victor’s brother and his wife. At the end, Victor chases him to the Arctic and dies.", "约 1 分：情节概述；没有论点")}
      ${essay("In Frankenstein, the creature is excluded by everyone, which makes him violent. When the De Lacey family sees him, Felix drives him out of the cottage, and after that he swears revenge. This shows how exclusion can change a person.", "约 3 分：有可辩护的论点；一个分论点，一些具体证据；没有贯穿整部作品的论证思路")}
      ${essay("Shelley makes exclusion the thread that ties creator to creature: Victor flees his creation in “breathless horror and disgust” in the same chapters in which he has neglected his family for his work, so that by the final pursuit across the ice, each has made the other as alone as himself. The creature’s claim that he “ought to be thy Adam” turns the novel’s question from what the creature is to what Victor owed him, and the answer the ending gives is that a maker who will not acknowledge what he has made is excluded, finally, from everything else.", "6 分作文的一部分：关于整部作品的论点，来自开头、中间和结尾的证据，并有一种贯穿始终的深度（complexity）（谁在排斥谁）")}`,
    cam: { target: [ST.whole, 2.8, 0], az: -6, el: 12, dist: 58 }, lit: 'ties', look: {}, scene: 'whole',
    fig: "作品整体",
  },
  {
    kicker: "7.C", title: "逐行看评分标准", sub: `论点 ${R[0].max}，证据与评述 ${R[1].max}，深度（sophistication）${R[2].max}`,
    body: `
      <p class="lede">每篇作文都按同一份分析性评分标准评分：${R.map(r => `${r.name.toLowerCase()} (0–${r.max})`).join(', ')}，共 ${M.MAX} 分。图中给三篇范文评分，一次一行、一个档位。</p>
      <p><b>A 行，论点（0–1）。</b>论点要对题目作出回应，并给出一种可辩护的阐释，得 1 分。只是重述题目、描述文本、没有主张的概括，或者没有回答问题的论点，不得分。它可以出现在作答的任何位置，也不必预示一条论证思路；即使全文其余部分没能支撑它，它也能得这一分。</p>
      <p><b>B 行，证据与评述（0–4）。</b>这是得分的核心：</p>
      <table class="data"><tr><th></th><th>证据</th><th>评述</th></tr>${M.EC.map(ecRow).join('')}</table>
      <ul>
        <li>在第 1、2 题中，得 3 分还要求说明至少一个文学要素或手法如何有助于表达意义，得 4 分则要求说明多个（同一种手法的多次出现，只要每次都增添了意义，就算数）。</li>
        <li>在第 3 题中，得 4 分要求论及对作品整体的阐释。</li>
        <li>妨碍交流的错误，会使这一行最高只能得 3 分。</li>
      </ul>
      <p>就《了不起的盖茨比》的结尾，同一个分论点在各个档位上的写法（为 Atlas 编写）：</p>
      <ol start="1">
        <li>“Nick says they are like boats against the current. This is a simile. It shows the theme of the American Dream.” <span style="color: var(--muted)">笼统；只点出了手法，没有解释。</span></li>
        <li>“Nick compares people to ‘boats against the current,’ which shows that they are struggling. Gatsby also struggles to win Daisy back.” <span style="color: var(--muted)">具体，部分作了解释，但第二点不是从第一点自然生长出来的。</span></li>
        <li>分论点有顺序（先是意象，再是盖茨比的梦，然后是尼克说的“we”），每个都有引文，但只有一部分得到了解释。</li>
        <li>“The passive ‘borne back’ takes the oars out of the rowers’ hands, so effort and failure happen in the same sentence; Gatsby’s dream, Nick has just told us, was ‘already behind him.’” <span style="color: var(--muted)">每条引文都有解释，每一步都通向下一步。</span></li>
      </ol>
      <p>图中的几篇作文：${M.ESSAYS.map(e => `${e.name}, ${M.total(e)} (${e.s.join(' + ')})`).join('; ')}。</p>`,
    cam: { target: [ST.rubric - 3.4, 3.2, 0], az: -4, el: 8, dist: 50 }, lit: 'rec', look: {}, scene: 'rubric',
    fig: "六分，三行",
  },
  {
    kicker: "7.C", title: "深度见解（Sophistication）", sub: "为融入论证的深度（complexity）给 1 分",
    body: `
      <p class="lede">The sixth point goes to a response that demonstrates sophistication of thought or develops a complex literary argument. More sophisticated arguments may place an interpretation in a broader context, discuss alternative interpretations, or use relevant analogies.</p>
      ${prose([M.HOUR_END], `${SRC.hour}，最后一句`)}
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
  text: { text: "文本：论证所针对的诗、故事或小说。每一个分论点都必须立足于它。", facts: () => [["在一篇作文里", "给你的选文，或你选择的作品"]] },
  passage: { text: "狄金森（Dickinson）的诗，每一行是一根竖条。标出的行是分论点所依据的细节。", facts: () => [['lines', `${M.CHARIOT.filter(Boolean).length}`], ['marked', M.CHARIOT_EV.map(i => `line ${M.CHARIOT.slice(0, i + 1).filter(Boolean).length}`).join(', ')]] },
  evidence: { text: 'Evidence: specific details quoted or described from the text.', facts: s => [['now', M.archU(M.U(s, 'arch')).ev < 1 ? "取自文本" : "就位"]] },
  claims: { text: 'Claims: statements that require defense with evidence from the text. Each supports the thesis.', facts: () => [] },
  bare: { text: "一个有好证据却没有评述的分论点。没有任何东西说明证据如何支撑它，所以它立不住。", facts: () => [['rubric', "概括性的证据 4 分中得 1 分"]] },
  commentary: { text: 'Commentary: explains the logical relationship between each piece of evidence and the claim, and between the claims and the thesis.', facts: () => [] },
  thesis: { text: 'The thesis: a defensible interpretation the whole essay defends.', facts: () => [['rubric', `A 行，0–${R[0].max}`]] },
  poem: { text: "狄金森的诗：标出的行是汇合成一个分论点的细节。", facts: () => [['published', '1890'], ['marked', "“kindly stopped,” “knew no haste,” “civility,” “A swelling of the ground”"]] },
  summary: { text: "概述按顺序复述。每一句都是真的，所以没有哪一句需要辩护。", facts: () => [['earns', "没有论点分；证据与评述最多得 1 分"]] },
  claimc: { text: "一个分论点只收集重要的细节，并说明它们合起来意味着什么。", facts: () => [['test', "读者能不能说“证明给我看”？"]] },
  sonnet: { text: "《Sonnet 130》：十二行拒绝了惯常的比喻（红色），以及把它们转为赞美的对句（蓝色）。", facts: () => [['lines', `${M.S130.length}`]] },
  fact: { text: "关于文本的一个事实。它是真的，所以没有什么可辩护的。", facts: () => [["论点得分", 'no']] },
  taste: { text: "一种偏好。诗中没有哪一行能证实或驳倒它。", facts: () => [["论点得分", 'no']] },
  wrong: { text: "一种被文本否定的读法：对句宣称情人是“rare”。", facts: () => [["论点得分", "否：不可辩护"]] },
  interp: { text: "一种可辩护的阐释：文本为它提供证据，而读者仍然可以争论。", facts: () => [["论点得分", 'yes']] },
  araby: { text: "乔伊斯（Joyce）的选文，每一行是一根竖条；引用的短语已标出。", facts: () => [['marked', "“the flaring streets,” “my chalice,” “strange prayers”"]] },
  sclaim: { text: "分论点，作为主题句：这一段要证明什么，以及它如何服务于论点。", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'claim').length}`]] },
  sev: { text: "证据：嵌在作者句子里的短引文。", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'evidence').length}`]] },
  scom: { text: "评述：证据意味着什么，以及它为什么对分论点重要。", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'commentary').length}`]] },
  hour: { text: "肖邦（Chopin）的选文。红色：第一种读法所依据的行；蓝色：与之相抗的那一行。", facts: () => [["相抗的那一行", "“She knew that she would weep again”"]] },
  reading: { text: "阐释，先形成，再在证据不支持它时被推翻重来。", facts: s => [['now', M.READINGS[M.loopU(M.U(s, 'loop')).turn < 0.5 ? 0 : 1]]] },
  looping: { text: "证据提示一种读法（红色）；这种读法又把读者送回去找更多证据（蓝色）。", facts: () => [] },
  listthesis: { text: "一串手法的清单：三根不通向任何地方的支柱。", facts: () => [['thesis', M.THESES.list.t]] },
  linethesis: { text: "预示一条论证思路的论点：每一部分都通向下一部分。", facts: () => [['thesis', M.THESES.line.t]] },
  story: { text: "《Young Goodman Brown》，从村子到森林再回来，然后是他余下的一生。", facts: () => [['published', '1835']] },
  claims3: { text: "三个分论点，顺序重要，每个都有各自的证据。", facts: () => M.PATH.map((p, i) => [`claim ${i + 1}`, p.claim]) },
  ygbthesis: { text: "这三个分论点所捍卫的论点。", facts: () => [['thesis', M.THESIS_YGB]] },
  route: { text: "论证思路：评述把读者从每个分论点带向下一个，并带向论点。", facts: () => [] },
  source: { text: "《The Great Gatsby》的最后一页；标出的行是最后一句。", facts: () => [['published', '1925']] },
  dropped: { text: "一条孤零零插入的引文：读者得去猜它为什么在这里。", facts: () => [['fix', "先引出，再引那个短语，再解释"]] },
  embedded: { text: "一条嵌在作者句子里的引文：两侧是引入语和评述（蓝色）。", facts: () => [['example', "the rowers who “beat on” are “borne back ceaselessly”"]] },
  uses: { text: 'Six purposes for evidence.', facts: s => { const u = M.USES[M.useAt(s)]; return [['now', u.key], ['', u.how]]; } },
  coord: { text: "并列：两个分量相等、相互平衡的分句（and、but、or、分号）。", facts: () => [['example', M.COORD.join(' ')]] },
  subord: { text: "从属：一个分句依附于另一个；主句承担重点。", facts: () => [['example', `${M.SUBORD.sub} ${M.SUBORD.main}.`]] },
  trans: { text: "段落之间的过渡点明关系：转折、因果、递进、让步。", facts: () => [['shown', M.TRANS.join(' · ')]] },
  punct: { text: 'Punctuation shows how the parts of a sentence relate.', facts: () => M.PUNCT.map(p => [`${p.name} ${p.mark}`, p.does]) },
  read: { text: "先读题目，再读文本，可以的话读两遍，按题目所指的复杂方面做标注。", facts: () => [['minutes', `${mins('read')}`]] },
  plan: { text: "拟出论点和分论点的顺序；对照文本检验它们。", facts: () => [['minutes', `${mins('plan')}`]] },
  write: { text: "写作：以论点开头，主体段落由分论点、证据和评述构成。", facts: () => [['minutes', `${mins('write')}`]] },
  revise: { text: "重读：如果写作中发现了更好的论点，就修改论点，并改掉读者读来会磕绊的句子。", facts: () => [['minutes', `${mins('revise')}`]] },
  hand: { text: `每篇作文建议的 ${E.per} 分钟的一种分配方案。`, facts: s => [['now', ph(s).name], ['minute', `${Math.floor(M.clockMin(M.U(s, 'clock')))} of ${M.CLOCK_MIN}`]] },
  eveline: { text: "“Eveline”的开头；标出的行承载着这段选文的复杂性。", facts: () => [['published', '1914'], ["这里的词数", `${M.EVELINE.join(' ').split(/\s+/).length}`], ["考试中", `${M.LEN.prose[0]}–${M.LEN.prose[1]}`]] },
  fixedp: { text: "固定的措辞，每道小说散文题都一样。", facts: () => [['verb', "analyze how"]] },
  variablep: { text: "每年变化的部分：作者和文本、选文所涉及的内容，以及要分析的复杂方面。", facts: () => [["先读", "最后一个方括号：它才是真正的问题"]] },
  novel: { text: "Frankenstein，从第一页到最后一页：第 3 题问的是作品整体。", facts: () => [['published', '1818']] },
  episodes: { text: "从整部作品中挑选的时刻，每一个都是一条证据。", facts: () => M.WHOLE.map(w => [w.name, w.ev]) },
  plot: { text: "概述按事件一个接一个地走过情节，什么也没有论证。“Do not merely summarize the plot.”", facts: () => [['rubric', "叙述性的描述在 4 分中得 1 分"]] },
  wthesis: { text: "这些时刻合起来所构成的阐释。", facts: () => [["在以下方面需要", "第 3 题中证据与评述的第四分"]] },
  ties: { text: "把每个时刻与对整体的阐释联系起来的评述。", facts: () => [['moments', `${M.WHOLE.length}`]] },
  essay: { text: "三篇范文，依次评分。", facts: s => { const e = ess(s); return [['essay', e.name], ['score', `${M.total(e)} of ${M.MAX}`], ['rows', e.s.join(' + ')]]; } },
  rthesis: { text: "A 行：回应题目的可辩护论点。", facts: s => [['max', `${R[0].max}`], ["这篇作文", `${ess(s).s[0]}`]] },
  rec: { text: "B 行：证据与评述，四个档位。", facts: s => { const n = ess(s).s[1]; return [['max', `${R[1].max}`], ["这篇作文", `${n}`], ['evidence', M.EC[n].ev], ['commentary', M.EC[n].com || '—']]; } },
  rsoph: { text: "C 行：思想深度，或作为论证一部分的复杂文学论证。", facts: s => [['max', `${R[2].max}`], ["这篇作文", `${ess(s).s[2]}`], ['ways', M.SOPH.join('; ')]] },
};
