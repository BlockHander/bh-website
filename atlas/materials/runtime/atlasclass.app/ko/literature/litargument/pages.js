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
  gatsby: "F. Scott Fitzgerald, The Great Gatsby (1925), the last page",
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
    kicker: "6단원", title: "문학적 논증", sub: "thesis, 근거, commentary, 세 가지 에세이",
    body: `
      <p class="lede">Every other chapter of this book teaches you to notice how a text works. This one teaches you to prove it: to turn what you notice into an argument a reader has to take seriously.</p>
      <p>The CED calls the idea <b>literary argumentation</b>: readers establish and communicate their interpretations of literature through arguments supported by textual evidence. The figure draws one as a building. The ground is the text. Details quoted from it are the <b>evidence</b> (red blocks). On the evidence stand <b>claims</b>, each a pillar, and on the claims rests the <b>thesis</b>, the interpretation the whole essay defends. What holds a pillar to its blocks is <b>commentary</b> (blue): the sentences that explain how each detail supports the claim. The third pillar stands on good evidence with no commentary, and it wobbles; so does everything resting on it.</p>
      <p>The skills: write a paragraph with a claim and its evidence, a defensible thesis, commentary that ties evidence, reasoning and thesis together, relevant and sufficient evidence, and control of the elements of composition.</p>
      <p>On the exam this is ${E.lan[0]}–${E.lan[1]}% of the ${E.mcq} multiple-choice questions (which claim a passage best supports, which quotation best defends a reading, how a revision would strengthen a sentence) and all of Section II: ${E.frq} essays in ${E.frqMin} minutes, worth ${E.frqW}% of the score, each scored out of ${E.points}. The chapter ends with each essay in turn and the rubric that scores them.</p>`,
    cam: { target: [ST.arch - 3.0, 3.4, 0], az: -10, el: 12, dist: 68 }, lit: 'commentary', look: {}, scene: 'arch',
    fig: "텍스트 위에 세운 논증",
  },
  {
    kicker: "7.A", title: "요약이 아닌 주장", sub: "결합하면 옹호가 필요한 세부 내용",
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
    fig: "다시 이야기하기와 논증하기",
  },
  {
    kicker: "7.B", title: "옹호할 수 있는 해석", sub: "사실도, 취향도, 오독도 아님",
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
    fig: "시험해 본 네 가지 진술",
  },
  {
    kicker: "7.A", title: "단락", sub: "주장, 근거, 그리고 둘을 잇는 commentary",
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
    fig: "한 문장씩 쌓은 단락",
  },
  {
    kicker: "7.D", title: "근거와 해석, 오가며", sub: "recursive process, 그리고 텍스트가 맞설 때 고치기",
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
    fig: "읽고 또 읽기",
  },
  {
    kicker: "7.B", title: "Thesis", sub: "기법을 나열하지 않고 line of reasoning을 미리 보여 줄 수 있는 주장",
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
    fig: "목록, 그리고 line of reasoning",
  },
  {
    kicker: "7.C", title: "Line of reasoning", sub: "commentary로 이어진 주장들의 연쇄",
    body: `
      <p class="lede">A line of reasoning is the logical sequence of claims that work together to defend the thesis. It is communicated through commentary that explains how each claim and its evidence relate to the thesis.</p>
      ${prose(["“Then God bless you!” said Faith, with the pink ribbons; “and may you find all well when you come back.”"], `${SRC.ygb}, 도입부`)}
      ${prose(["“My Faith is gone!” cried he, after one stupefied moment. “There is no good on earth; and sin is but a name. Come, devil; for to thee is this world given.”"], `${SRC.ygb}, 숲속에서`)}
      ${prose(["And when he had lived long, and was borne to his grave a hoary corpse, followed by Faith, an aged woman, and children and grandchildren, a goodly procession, besides neighbors not a few, they carved no hopeful verse upon his tombstone, for his dying hour was gloom."], `${SRC.ygb}, 마지막 문장`)}
      <p><b>Thesis:</b> ${M.THESIS_YGB}</p>
      <ol>${M.PATH.map(p => `<li>${p.claim} <span style="color: var(--muted)">(${p.at}: ${p.ev})</span></li>`).join('')}</ol>
      <p>Each claim needs the one before it. The first sets up the double meaning of “Faith”; the second uses it, since the ribbon is both a wife’s and a belief’s; the third follows the loss through the rest of his life. Rearrange them and the essay stops making sense, which is the test of a line of reasoning: the order is part of the argument.</p>
      <p>The figure draws the line as a path (blue) through the three claims to the thesis, with the reader walking it. Commentary is the path. Transitions such as “Because,” “Once,” “Even so” and “By the end” name each step out loud.</p>
      <p><b>The rubric’s word for its absence:</b> a response that makes one point well, or several unconnected ones, has “no line of reasoning,” and cannot score above 2 of the 4 evidence and commentary points.</p>`,
    cam: { target: [ST.path + 0.6, 2.4, 0], az: -10, el: 18, dist: 52 }, lit: 'route', look: {}, scene: 'path',
    fig: "세 주장을 거치는 하나의 길",
  },
  {
    kicker: "7.D", title: "근거 고르기와 문장에 끼워 넣기", sub: "짧은 인용을 내 문장 안에 넣고, 목적에 맞게 고릅니다",
    body: `
      <p class="lede">Writers use evidence strategically and purposefully: to illustrate, clarify, exemplify, associate, amplify, or qualify a point.</p>
      ${prose(GATSBY, SRC.gatsby)}
      <ul>${M.USES.map(u => `<li><b>${u.key[0].toUpperCase()}${u.key.slice(1)}</b>: ${u.how}라는 근거.</li>`).join('')}</ul>
      <p>On the last sentence of Gatsby: to <i>qualify</i> the claim that the ending is hopeless, quote “we beat on”: the effort is still there. To <i>associate</i>, link “borne back ceaselessly into the past” to the green light “that year by year recedes before us”: both move the goal behind the striver.</p>
      <p><b>Dropped in, or embedded.</b> A quotation set down as its own sentence, with nothing before or after it, leaves the reader to do the explaining (top of the figure). Embed it instead: lead in with your own words, quote only the phrase that matters, and keep going with the commentary.</p>
      ${essay("Even the novel’s last image refuses to let effort and failure come apart: the rowers who “beat on” are, in the same breath, “borne back ceaselessly into the past.”")}
      <ul>
        <li>Quote words and phrases, not whole paragraphs; a quotation of more than a line or two is usually a summary in disguise.</li>
        <li>Quote exactly. Use brackets to change a word so the sentence reads, and an ellipsis (…) for words left out.</li>
        <li>On Question 3, where there is no passage, evidence is specific detail from memory: a named scene, an object, a turning point, a remembered phrase. Paraphrase precisely rather than misquote.</li>
      </ul>`,
    cam: { target: [ST.embed - 2.1, 3.2, 0], az: -4, el: 8, dist: 51 }, lit: 'embedded', look: {}, scene: 'embed',
    fig: "끼워 넣은 인용",
  },
  {
    kicker: "7.C", title: "해설", sub: "근거가 주장을 어떻게, 왜 뒷받침하는가, 그리고 근거는 얼마나 있어야 충분한가",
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
    fig: "해설 없는 주장",
  },
  {
    kicker: "7.E", title: "일관성", sub: "연결 표현, 대등 관계와 종속 관계",
    body: `
      <p class="lede">Coherence happens at every level: in a sentence, one clause links logically to the next; in a paragraph, one sentence to the next; in an essay, one paragraph to the next.</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed. Everywhere I see bliss, from which I alone am irrevocably excluded. I was benevolent and good; misery made me a fiend."], `${SRC.frank}: 괴물이 빅터에게`)}
      <p>Writers achieve coherence by arranging reasons, evidence and ideas in a logical order, and by signaling the relationships with transitions, repetition, synonyms, pronoun reference or parallel structure. <b>Transitional elements</b> (words, phrases, clauses, even whole sentences or paragraphs) show how one idea relates to the next: addition (<i>moreover</i>), contrast (<i>yet</i>, <i>however</i>), cause (<i>because</i>, <i>as a result</i>), concession (<i>although</i>), example (<i>for instance</i>).</p>
      <p>Inside a sentence, the choice is between <b>coordination</b> and <b>subordination</b>:</p>
      <ul>
        <li><b>Coordination</b> gives two ideas equal weight (<i>and</i>, <i>but</i>, <i>or</i>, a semicolon). The creature’s “I was benevolent and good; misery made me a fiend” balances two whole clauses, as if his two selves weighed the same: the balance on the left of the figure.</li>
        <li><b>Subordination</b> makes one idea depend on another (<i>although</i>, <i>because</i>, <i>when</i>, <i>which</i>). “Although the creature asks only for justice, Victor refuses him” hangs the plea from the refusal, so the sentence stresses the refusal. Swap them (“Although Victor refuses him, the creature asks only for justice”) and the stress moves.</li>
      </ul>
      <p>In an essay, that choice is an argument: put the idea you want to stress in the main clause. On the exam, revision questions ask which version of a sentence best shows the relationship between two ideas; read the conjunctions first.</p>`,
    cam: { target: [ST.cohere + 0.9, 2.2, 0], az: -6, el: 10, dist: 72 }, lit: 'subord', look: {}, scene: 'cohere',
    fig: "균형, 의존, 전환",
  },
  {
    kicker: "7.E", title: "문법, 문장부호, 출처 밝히기", sub: "해석이 잘 전달되게 하는 관습",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions let a writer communicate an interpretation clearly. The rubric’s line: writing whose errors interfere with communication cannot earn the fourth evidence and commentary point.</p>
      ${prose(["“I am no bird; and no net ensnares me; I am a free human being with an independent will, which I now exert to leave you.”"], `${SRC.jane}: 제인이 로체스터에게`)}
      <p><b>Punctuation conveys relationships</b> between the parts of a sentence. Jane’s semicolons set three claims side by side as equals, and the last clause, “which I now exert to leave you,” turns the abstract will into an act. The figure’s three joints:</p>
      <ul>${M.PUNCT.map(p => `<li><b>${p.name[0].toUpperCase()}${p.name.slice(1)}</b> (${p.mark}): ${p.does}.</li>`).join('')}</ul>
      <p><b>Words.</b> Writers choose words that make the interpretation clear. Prefer the precise verb (“undercuts,” “complicates,” “withholds”) to “shows”; name the effect (“the semicolons give each refusal equal force”) rather than the feeling (“this is powerful”). Present tense for what happens in a text: Jane <i>refuses</i>, Gatsby <i>believes</i>.</p>
      <p><b>Attribution.</b> Writers must acknowledge the words, ideas and texts of others through attribution, citation or reference. In a timed essay that means quotation marks around every quoted phrase, the author’s name and the title (a novel’s or play’s underlined, a poem’s or story’s in quotation marks), and line numbers for poetry when they help: “the ‘yellow leaves’ (line 2).” No particular citation style, such as MLA, is expected in the timed essays, but use one in papers you revise for class.</p>
      <p>On the exam, readers reward clarity, not ornament: the sophistication guidelines name “complicated or complex sentences or language that is ineffective” among the things that do not earn the point.</p>`,
    cam: { target: [ST.cohere + 22.6, 2.8, 0], az: -6, el: 8, dist: 26 }, lit: 'punct', look: {}, scene: 'cohere',
    fig: "절과 절 사이의 세 이음매",
  },
  {
    kicker: "7.B", title: "문항 1: 시 분석", sub: "100~400단어의 시 한 편, 사십 분",
    body: `
      <p class="lede">문항 1은 약 ${M.LEN.poem[0]}~${M.LEN.poem[1]}단어의 시를 주고, 시인이 시적 요소와 기법을 어떻게 사용해 그 시의 복합적인 면을 전개하는지 묻습니다.</p>
      <p>고정된 문구는 이렇고, 대괄호 안은 해마다 바뀝니다. <i>In [poet’s] poem [title], published in [date], the speaker [what is addressed]. Read the poem carefully. Then, in a well-written essay, analyze how [poet] uses [poetic or literary] elements and techniques to [convey/portray/develop a complex aspect of the poem].</i> 마지막 대괄호가 실제 질문이니 밑줄을 치세요.</p>
      <p>Atlas가 만든 연습 문제입니다. <i>In Shakespeare’s Sonnet 73, published in 1609, the speaker addresses a beloved while reflecting on his own aging. Read the poem carefully. Then, in a well-written essay, analyze how Shakespeare uses poetic elements and techniques to convey the speaker’s complex understanding of how time shapes love.</i></p>
      ${poem(M.S73, SRC.s73)}
      <p>소네트 73은 ${M.words(M.S73)}단어로, 짧은 편에 속합니다. 권장 ${M.CLOCK_MIN}분 계획은 그림과 같습니다. ${M.CLOCK.map(c => `${c.name}, ${c.min}`).join('; ')}분입니다. 읽는 시간은 전환점(여기서는 갈수록 짧아지는 세 이미지, 곧 계절, 하루, 꺼져 가는 불)과 마지막 대구에 쓰세요.</p>
      <p>Atlas가 쓴 세 가지 점수대의 발췌문입니다.</p>
      ${essay("Sonnet 73 is about getting old. Shakespeare uses metaphors, imagery and a couplet. He says he is like autumn and like a fire. This shows he is old and will die soon.", "1점 정도: 방어할 수 있는 논지가 없음(시를 묘사함), 일반적인 근거, 기법의 이름만 붙이고 설명하지 않음")}
      ${essay("In Sonnet 73, the speaker believes that his aging makes his beloved love him more. He compares himself to a tree with “yellow leaves, or none, or few,” which shows that he is getting older. He also compares himself to twilight and to a fire that is going out. In the end the beloved’s love is “more strong.”", "3점 정도: 방어할 수 있는 논지(1점)와 구체적인 근거 일부(2점), 대부분 요약에 그침, 논리 전개 없음")}
      ${essay("Each of the sonnet’s images measures a shorter span than the last, the end of a year, then of a day, then of a fire, so that the speaker seems to age faster as the poem goes on. The fire is the cruelest: it lies on “the ashes of his youth,” “Consum’d with that which it was nourish’d by,” so the very thing that once kept him alive now smothers him. Against that acceleration the couplet sounds calm, but its certainty is suspect: “This thou perceiv’st” states as fact what the speaker can only hope, and the poem may be less a report of a stronger love than a plea for one.", "6점 중 일부: 논리 전개, 각 이미지가 어떻게 작동하는지 설명하는 해설, 논증의 일부가 된 복합성(청원으로서의 마지막 대구)")}
      <p>시험은 운율 구조, 율격, 형식의 이름을 묻지 않습니다. 언급한다면 그것이 무슨 일을 하는지 말하세요. 소네트 73의 세 사행시(quatrain)가 바로 점점 줄어드는 세 이미지입니다.</p>`,
    cam: { target: [ST.clock, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'read', look: {}, scene: 'clock',
    fig: "사십 분",
  },
  {
    kicker: "7.B", title: "문항 2: 산문 소설 분석", sub: "600~800단어의 지문",
    body: `
      <p class="lede">문항 2는 장편이나 단편 소설에서 뽑은 약 ${M.LEN.prose[0]}~${M.LEN.prose[1]}단어의 산문 소설 지문을 주고, 작가가 문학적 요소와 기법을 어떻게 사용해 그 지문의 복합적인 면을 전개하는지 묻습니다.</p>
      <p>고정된 문구입니다(그림에서 바뀌는 부분은 빨간색). <i>${M.PROMPT.map(p => p.t).join(' ')}.</i></p>
      <p>시험보다 짧은 발췌문으로 Atlas가 만든 연습 문제입니다. <i>The following excerpt is from James Joyce’s short story “Eveline,” published in 1914. In this passage, a young woman sits at a window on the evening she means to leave home. Read the passage carefully. Then, in a well-written essay, analyze how Joyce uses literary elements and techniques to portray the complexity of Eveline’s relationship to the street she has grown up on.</i></p>
      ${prose(M.EVELINE, SRC.eveline)}
      <p><b>복합성을 읽어 내기.</b> 문제는 지문이 복합적이라고 이미 알려 줬습니다. 여러분이 할 일은 서로 부딪치는 두 가지를 찾는 것입니다. 여기서는 저녁이 마치 적처럼 대로를 “invade[s]”하는데도 그녀는 커튼에 기대어 그 먼지를 들이마십니다. “new red houses”는 “bright”하고 “shining”하지만 아이들의 들판을 앗아 갔습니다. 그녀는 이미 사라져 가는 장소에 애착을 갖고 있습니다.</p>
      <p><b>산문은 시와 다른 근거를 요구합니다.</b> 서술과 시점(“Everything changes”는 누구의 말인가?), 사건의 순서(현재를 끊고 들어오는 기억), 사물과 습관을 통한 인물 묘사, 문장 자체(긴 문장 두 개 뒤에 오는 “She was tired.”)가 그 예입니다.</p>
      ${essay("In this passage Eveline sits at the window and remembers her childhood. Joyce uses imagery and diction to show how she feels. She is tired and remembers playing in the field.", "1점 정도: 주장이 아니라 묘사, 대부분 일반적인 근거")}
      ${essay("Joyce shows that Eveline does not really want to leave. The “dusty cretonne” shows that her house is old. The new houses are “bright brick houses with shining roofs,” which are different from the old brown ones. This shows that things have changed since she was a child.", "3점 정도: 방어할 수 있는 논지, 구체적인 근거지만 일부만 설명됨, 주장들이 쌓이지 않음")}
      ${essay("Joyce makes the street itself a record of loss: the “bright brick houses with shining roofs” are described in the language of progress, yet they stand on the field where the children played, so every improvement Eveline sees is also an erasure. Her stillness at the window—head against the curtains, breathing “dusty cretonne”—suggests that she has already begun to belong to the house rather than to the future she has planned.", "5점 또는 6점 중 일부: 구체적인 근거, 각각 설명됨, 그녀의 마비 상태에 대한 해석으로 쌓여 감")}`,
    cam: { target: [ST.prompt - 2.2, 3.8, 0], az: -4, el: 8, dist: 57 }, lit: 'variablep', look: {}, scene: 'prompt',
    fig: "고정된 문구",
  },
  {
    kicker: "7.B", title: "문항 3: 문학 논증", sub: "개념 하나, 약 마흔 편의 작품 목록, 작품 전체",
    body: `
      <p class="lede">문항 3에는 지문이 없습니다. 문학적 개념이나 생각 하나와 약 ${M.LEN.works}편의 작품 목록이 주어집니다. 목록이나 여러분이 읽은 책에서 소설 한 편을 골라, 그 개념이 작품 전체의 해석에 어떻게 기여하는지 논증합니다.</p>
      <p>고정된 문구입니다. <i>[A lead that introduces a concept or idea.] Either from your own reading or from the list below, choose a work of fiction in which [some aspect of the lead is addressed]. Then, in a well-written essay, analyze how [that aspect] contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>Atlas가 만든 연습 문제입니다. <i>Many works of literature feature a character who is shut out of a community he or she longs to join. Either from your own reading or from the list below, choose a work of fiction in which a character is excluded from a group or community. Then, in a well-written essay, analyze how the character’s exclusion contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>목록에는 소설과 희곡, 옛 작품과 최근 작품이 섞여 있고 해마다 바뀝니다. 이 문제의 목록에는 <i>Frankenstein</i>, <i>Jane Eyre</i>, <i>Great Expectations</i>, <i>The Scarlet Letter</i>, <i>Invisible Man</i>, <i>Beloved</i>, <i>The Joy Luck Club</i>, <i>A Raisin in the Sun</i>이 들어 있을 수 있습니다. 거의 어떤 개념에도 쓸 수 있도록 두세 작품을 미리 잘 알아 두세요. 인물, 몇몇 장면, 결말, 정확한 구절 몇 개를요.</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed."], SRC.frank)}
      <p><b>“작품 전체(the work as a whole)”</b>라는 표현이 문항 3과 인물 소개를 가릅니다. 근거와 해설의 네 번째 점수가 이를 요구합니다. 그림에서 요약은 줄거리를 사건에서 사건으로 따라갑니다. 논증은 작품 전체에서 장면들(창조, 괴물의 간청, 북극까지의 추적)을 골라 각각을 하나의 해석에 묶습니다.</p>
      ${essay("In Frankenstein, Victor makes a creature who becomes a monster. The creature is rejected by everyone he meets. He kills Victor’s brother and his wife. At the end, Victor chases him to the Arctic and dies.", "1점 정도: 줄거리 요약, 논지 없음")}
      ${essay("In Frankenstein, the creature is excluded by everyone, which makes him violent. When the De Lacey family sees him, Felix drives him out of the cottage, and after that he swears revenge. This shows how exclusion can change a person.", "3점 정도: 방어할 수 있는 논지, 주장 하나와 구체적인 근거 일부, 작품 전체에 걸친 논리 전개 없음")}
      ${essay("Shelley makes exclusion the thread that ties creator to creature: Victor flees his creation in “breathless horror and disgust” in the same chapters in which he has neglected his family for his work, so that by the final pursuit across the ice, each has made the other as alone as himself. The creature’s claim that he “ought to be thy Adam” turns the novel’s question from what the creature is to what Victor owed him, and the answer the ending gives is that a maker who will not acknowledge what he has made is excluded, finally, from everything else.", "6점 중 일부: 작품 전체에 대한 논지, 처음, 중간, 끝에서 가져온 근거, 끝까지 이어지는 복합성(누가 누구를 소외시키는가)")}`,
    cam: { target: [ST.whole, 2.8, 0], az: -6, el: 12, dist: 58 }, lit: 'ties', look: {}, scene: 'whole',
    fig: "작품 전체",
  },
  {
    kicker: "7.C", title: "채점 기준표, 행별로", sub: `논지 ${R[0].max}, 근거와 해설 ${R[1].max}, 정교함 ${R[2].max}`,
    body: `
      <p class="lede">모든 에세이는 같은 분석적 채점 기준표로 채점됩니다. ${R.map(r => `${r.name.toLowerCase()} (0–${r.max})`).join(', ')}, 모두 ${M.MAX}점입니다. 그림은 예시 에세이 세 편을 행과 단계별로 채점합니다.</p>
      <p><b>A행, 논지(0~1점).</b> 문제에 응답하는 방어할 수 있는 해석이 담긴 논지에 1점을 줍니다. 문제를 그대로 다시 말하거나, 텍스트를 묘사하거나, 주장 없이 요약하거나, 질문에 답하지 않는 논지에는 점수가 없습니다. 답안 어디에 있어도 되고 논리 전개를 미리 보여 줄 필요도 없으며, 나머지 글이 뒷받침하지 못해도 점수를 받습니다.</p>
      <p><b>B행, 근거와 해설(0~4점).</b> 점수의 핵심입니다.</p>
      <table class="data"><tr><th></th><th>근거</th><th>해설</th></tr>${M.EC.map(ecRow).join('')}</table>
      <ul>
        <li>문항 1과 2에서 3점은 문학적 요소나 기법 하나 이상이 의미에 어떻게 기여하는지 설명해야 하고, 4점은 여러 개가 어떻게 기여하는지 설명해야 합니다(한 기법이 여러 번 나와도 각각 의미를 더하면 인정됩니다).</li>
        <li>문항 3에서 4점은 작품 전체의 해석을 다뤄야 합니다.</li>
        <li>의사소통을 방해하는 오류가 있으면 이 행은 3점이 상한입니다.</li>
      </ul>
      <p>Gatsby의 결말에 대해 같은 주장을 각 단계별로 쓴 예입니다(Atlas가 작성).</p>
      <ol start="1">
        <li>“Nick says they are like boats against the current. This is a simile. It shows the theme of the American Dream.” <span style="color: var(--muted)">일반적임. 기법의 이름만 붙이고 설명하지 않음.</span></li>
        <li>“Nick compares people to ‘boats against the current,’ which shows that they are struggling. Gatsby also struggles to win Daisy back.” <span style="color: var(--muted)">구체적이고 일부 설명했지만, 두 번째 요점이 첫 번째에서 자라나지 않음.</span></li>
        <li>주장들이 순서대로 놓이고(이미지, 그다음 Gatsby의 꿈, 그다음 Nick의 “we”) 각각 인용이 있지만, 일부만 설명됨.</li>
        <li>“The passive ‘borne back’ takes the oars out of the rowers’ hands, so effort and failure happen in the same sentence; Gatsby’s dream, Nick has just told us, was ‘already behind him.’” <span style="color: var(--muted)">모든 인용이 설명되고 각 단계가 다음 단계로 이어짐.</span></li>
      </ol>
      <p>그림 속 에세이는 ${M.ESSAYS.map(e => `${e.name}, ${M.total(e)} (${e.s.join(' + ')})`).join('; ')}입니다.</p>`,
    cam: { target: [ST.rubric - 3.4, 3.2, 0], az: -4, el: 8, dist: 50 }, lit: 'rec', look: {}, scene: 'rubric',
    fig: "6점, 세 개의 행",
  },
  {
    kicker: "7.C", title: "Sophistication", sub: "논증의 일부가 된 복합성에 주는 1점",
    body: `
      <p class="lede">The sixth point goes to a response that demonstrates sophistication of thought or develops a complex literary argument. More sophisticated arguments may place an interpretation in a broader context, discuss alternative interpretations, or use relevant analogies.</p>
      ${prose([M.HOUR_END], `${SRC.hour}, 마지막 문장`)}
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
    fig: "여섯 번째 점수",
  },
];

const ph = s => M.CLOCK[M.phaseAt(M.clockMin(M.U(s, 'clock')))];
const ess = s => M.ESSAYS[M.essayAt(s).k];

export const PLATES = {
  text: { text: "텍스트: 논증의 대상인 시, 이야기, 소설. 모든 주장은 이것 위에 서야 합니다.", facts: () => [["에세이에서", "주어진 지문 또는 내가 고른 작품"]] },
  passage: { text: "Dickinson의 시, 행은 막대로 그려져 있습니다. 표시된 행은 주장의 바탕이 된 세부 사항입니다.", facts: () => [['lines', `${M.CHARIOT.filter(Boolean).length}`], ['marked', M.CHARIOT_EV.map(i => `line ${M.CHARIOT.slice(0, i + 1).filter(Boolean).length}`).join(', ')]] },
  evidence: { text: 'Evidence: specific details quoted or described from the text.', facts: s => [['now', M.archU(M.U(s, 'arch')).ev < 1 ? "텍스트에서 가져옴" : "제자리에"]] },
  claims: { text: 'Claims: statements that require defense with evidence from the text. Each supports the thesis.', facts: () => [] },
  bare: { text: "좋은 근거 위의 해설 없는 주장. 근거가 주장을 어떻게 뒷받침하는지 설명하는 것이 없어서 버티지 못합니다.", facts: () => [['rubric', "요약된 근거는 4점 중 1점"]] },
  commentary: { text: 'Commentary: explains the logical relationship between each piece of evidence and the claim, and between the claims and the thesis.', facts: () => [] },
  thesis: { text: 'The thesis: a defensible interpretation the whole essay defends.', facts: () => [['rubric', `A행, 0~${R[0].max}`]] },
  poem: { text: "Dickinson의 시. 표시된 행은 하나의 주장으로 모이는 세부 사항입니다.", facts: () => [['published', '1890'], ['marked', "“kindly stopped,” “knew no haste,” “civility,” “A swelling of the ground”"]] },
  summary: { text: "요약은 순서대로 다시 이야기합니다. 모든 문장이 사실이므로 변호할 것이 없습니다.", facts: () => [['earns', "논지 점수 없음, 근거와 해설은 최대 1점"]] },
  claimc: { text: "주장은 중요한 세부 사항만 모아 그것들이 함께 무엇을 뜻하는지 말합니다.", facts: () => [['test', "독자가 “증명해 봐”라고 말할 수 있는가?"]] },
  sonnet: { text: "Sonnet 130: 흔한 비유를 거부하는 열두 행(빨간색)과 그것을 찬사로 바꾸는 마지막 대구(파란색).", facts: () => [['lines', `${M.S130.length}`]] },
  fact: { text: "텍스트에 대한 사실. 맞는 말이므로 변호할 것이 없습니다.", facts: () => [["논지 점수", 'no']] },
  taste: { text: "취향. 시의 어떤 행도 이를 확인하거나 반박할 수 없습니다.", facts: () => [["논지 점수", 'no']] },
  wrong: { text: "텍스트와 모순되는 해석: 마지막 대구는 연인이 “rare”하다고 선언합니다.", facts: () => [["논지 점수", "아니요: 방어할 수 없음"]] },
  interp: { text: "방어할 수 있는 해석: 텍스트가 근거를 주지만 독자가 여전히 반론할 수 있습니다.", facts: () => [["논지 점수", 'yes']] },
  araby: { text: "Joyce의 지문. 행은 막대로 그려져 있고, 인용한 구절은 표시되어 있습니다.", facts: () => [['marked', "“the flaring streets,” “my chalice,” “strange prayers”"]] },
  sclaim: { text: "주제문으로서의 주장: 이 문단이 무엇을 증명하고 논지에 어떻게 기여하는지.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'claim').length}`]] },
  sev: { text: "근거: 글쓴이의 문장 안에 끼워 넣은 짧은 인용.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'evidence').length}`]] },
  scom: { text: "해설: 근거가 무엇을 뜻하고 주장에 왜 중요한지.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'commentary').length}`]] },
  hour: { text: "Chopin의 지문. 빨간색: 첫 번째 해석이 기대는 행, 파란색: 그것에 맞서는 행.", facts: () => [["맞서는 행", "“She knew that she would weep again”"]] },
  reading: { text: "해석은 처음 형성되고, 근거가 뒷받침하지 못하면 뒤집힙니다.", facts: s => [['now', M.READINGS[M.loopU(M.U(s, 'loop')).turn < 0.5 ? 0 : 1]]] },
  looping: { text: "근거가 하나의 해석을 암시하고(빨간색), 그 해석이 독자를 더 많은 근거로 되돌려 보냅니다(파란색).", facts: () => [] },
  listthesis: { text: "기법 목록: 어디로도 이어지지 않는 세 개의 받침대.", facts: () => [['thesis', M.THESES.list.t]] },
  linethesis: { text: "논리 전개를 미리 보여 주는 논지: 각 부분이 다음 부분으로 이어집니다.", facts: () => [['thesis', M.THESES.line.t]] },
  story: { text: "“Young Goodman Brown”: 마을에서 숲으로, 다시 돌아와 남은 평생까지.", facts: () => [['published', '1835']] },
  claims3: { text: "순서가 중요한 세 주장, 각각 자기 근거를 가집니다.", facts: () => M.PATH.map((p, i) => [`claim ${i + 1}`, p.claim]) },
  ygbthesis: { text: "세 주장이 변호하는 논지.", facts: () => [['thesis', M.THESIS_YGB]] },
  route: { text: "논리 전개: 독자를 각 주장에서 다음 주장으로, 그리고 논지로 데려가는 해설.", facts: () => [] },
  source: { text: "The Great Gatsby의 마지막 쪽. 표시된 행은 마지막 문장입니다.", facts: () => [['published', '1925']] },
  dropped: { text: "혼자 툭 던져진 인용: 독자는 왜 여기 있는지 짐작해야 합니다.", facts: () => [['fix', "이끌고, 구절을 인용하고, 설명하기"]] },
  embedded: { text: "글쓴이의 문장에 끼워 넣은 인용: 양옆에 이끄는 말과 해설(파란색).", facts: () => [['example', "“beat on”하는 노잡이들은 “borne back ceaselessly”한다"]] },
  uses: { text: 'Six purposes for evidence.', facts: s => { const u = M.USES[M.useAt(s)]; return [['now', u.key], ['', u.how]]; } },
  coord: { text: "대등 관계: 같은 무게의 두 절이 균형을 이룹니다(and, but, or, 세미콜론).", facts: () => [['example', M.COORD.join(' ')]] },
  subord: { text: "종속 관계: 한 절이 다른 절에 기대고, 주절이 강조를 맡습니다.", facts: () => [['example', `${M.SUBORD.sub} ${M.SUBORD.main}.`]] },
  trans: { text: "문단 사이의 연결 표현이 관계를 알려 줍니다: 대조, 원인, 더하기, 양보.", facts: () => [['shown', M.TRANS.join(' · ')]] },
  punct: { text: 'Punctuation shows how the parts of a sentence relate.', facts: () => M.PUNCT.map(p => [`${p.name} ${p.mark}`, p.does]) },
  read: { text: "문제를 읽고, 텍스트를 읽습니다. 가능하면 두 번 읽으며 문제가 말한 복합적인 면에 주석을 답니다.", facts: () => [['minutes', `${mins('read')}`]] },
  plan: { text: "논지와 주장의 순서를 초안으로 쓰고, 텍스트에 비추어 검증합니다.", facts: () => [['minutes', `${mins('plan')}`]] },
  write: { text: "쓰기: 논지가 있는 도입, 주장-근거-해설로 이루어진 본문 문단.", facts: () => [['minutes', `${mins('write')}`]] },
  revise: { text: "다시 읽기: 글이 더 나은 논지를 찾았다면 논지를 고치고, 독자가 걸려 넘어질 문장을 고칩니다.", facts: () => [['minutes', `${mins('revise')}`]] },
  hand: { text: `에세이 하나에 권장되는 ${E.per}분을 나누는 방법의 예.`, facts: s => [['now', ph(s).name], ['minute', `${Math.floor(M.clockMin(M.U(s, 'clock')))} of ${M.CLOCK_MIN}`]] },
  eveline: { text: "“Eveline”의 도입부. 표시된 행에 이 지문의 복합성이 담겨 있습니다.", facts: () => [['published', '1914'], ["여기서 단어 수", `${M.EVELINE.join(' ').split(/\s+/).length}`], ["시험에서", `${M.LEN.prose[0]}–${M.LEN.prose[1]}`]] },
  fixedp: { text: "고정된 문구: 모든 산문 소설 문항에서 같습니다.", facts: () => [['verb', "analyze how"]] },
  variablep: { text: "해마다 바뀌는 것: 작가와 텍스트, 지문이 다루는 내용, 분석할 복합적인 면.", facts: () => [["먼저 읽기", "마지막 대괄호: 이것이 질문입니다"]] },
  novel: { text: "Frankenstein, 첫 쪽부터 끝까지: 문항 3은 작품 전체를 묻습니다.", facts: () => [['published', '1818']] },
  episodes: { text: "작품 전체에서 고른 장면들, 각각이 하나의 근거입니다.", facts: () => M.WHOLE.map(w => [w.name, w.ev]) },
  plot: { text: "요약은 줄거리를 사건별로 따라가고 아무것도 논증하지 않습니다. “Do not merely summarize the plot.”", facts: () => [['rubric', "서술적 묘사는 4점 중 1점"]] },
  wthesis: { text: "그 장면들이 합쳐져 만드는 해석.", facts: () => [["필요한 곳", "문항 3의 근거와 해설 네 번째 점수"]] },
  ties: { text: "각 장면을 작품 전체의 해석에 연결하는 해설.", facts: () => [['moments', `${M.WHOLE.length}`]] },
  essay: { text: "예시 에세이 세 편을 차례로 채점합니다.", facts: s => { const e = ess(s); return [['essay', e.name], ['score', `${M.total(e)} of ${M.MAX}`], ['rows', e.s.join(' + ')]]; } },
  rthesis: { text: "A행: 문제에 응답하는 방어할 수 있는 논지.", facts: s => [['max', `${R[0].max}`], ["이 에세이", `${ess(s).s[0]}`]] },
  rec: { text: "B행: 근거와 해설, 네 단계.", facts: s => { const n = ess(s).s[1]; return [['max', `${R[1].max}`], ["이 에세이", `${n}`], ['evidence', M.EC[n].ev], ['commentary', M.EC[n].com || '—']]; } },
  rsoph: { text: "C행: 사고의 정교함 또는 복합적인 문학적 논증, 논증의 일부로서.", facts: s => [['max', `${R[2].max}`], ["이 에세이", `${ess(s).s[2]}`], ['ways', M.SOPH.join('; ')]] },
};
