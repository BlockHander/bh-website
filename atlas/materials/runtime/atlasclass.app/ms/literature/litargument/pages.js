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
  hamlet: "William Shakespeare, Hamlet, Babak 1, adegan 2 (c. 1600)",
  ygb: "Nathaniel Hawthorne, “Young Goodman Brown” (1835)",
  gatsby: "F. Scott Fitzgerald, The Great Gatsby (1925), halaman terakhir",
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
    kicker: "Bab 6", title: "Hujah sastera", sub: "tesis, bukti, ulasan dan tiga esei",
    body: `
      <p class="lede">Every other chapter of this book teaches you to notice how a text works. This one teaches you to prove it: to turn what you notice into an argument a reader has to take seriously.</p>
      <p>The CED calls the idea <b>literary argumentation</b>: readers establish and communicate their interpretations of literature through arguments supported by textual evidence. The figure draws one as a building. The ground is the text. Details quoted from it are the <b>evidence</b> (red blocks). On the evidence stand <b>claims</b>, each a pillar, and on the claims rests the <b>thesis</b>, the interpretation the whole essay defends. What holds a pillar to its blocks is <b>commentary</b> (blue): the sentences that explain how each detail supports the claim. The third pillar stands on good evidence with no commentary, and it wobbles; so does everything resting on it.</p>
      <p>The skills: write a paragraph with a claim and its evidence, a defensible thesis, commentary that ties evidence, reasoning and thesis together, relevant and sufficient evidence, and control of the elements of composition.</p>
      <p>On the exam this is ${E.lan[0]}–${E.lan[1]}% of the ${E.mcq} multiple-choice questions (which claim a passage best supports, which quotation best defends a reading, how a revision would strengthen a sentence) and all of Section II: ${E.frq} essays in ${E.frqMin} minutes, worth ${E.frqW}% of the score, each scored out of ${E.points}. The chapter ends with each essay in turn and the rubric that scores them.</p>`,
    cam: { target: [ST.arch - 3.0, 3.4, 0], az: -10, el: 12, dist: 68 }, lit: 'commentary', look: {}, scene: 'arch',
    fig: "Hujah, dibina atas teks",
  },
  {
    kicker: "7.A", title: "Tuntutan, bukan ringkasan", sub: "butiran yang, dalam gabungan, memerlukan pertahanan",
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
    fig: "Menceritakan semula, dan berhujah",
  },
  {
    kicker: "7.B", title: "Tafsiran yang boleh dipertahankan", sub: "bukan fakta, bukan selera, bukan salah baca",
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
    fig: "Empat pernyataan, diuji",
  },
  {
    kicker: "7.A", title: "Perenggan", sub: "tuntutan, bukti, dan ulasan yang menghubungkannya",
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
    fig: "Perenggan, ayat demi ayat",
  },
  {
    kicker: "7.D", title: "Bukti dan tafsiran, ke depan dan ke belakang", sub: "proses rekursif (recursive); dan menyemak apabila teks menentang",
    body: `
      <p class="lede">You do not find the thesis first and then hunt for quotations, or collect quotations and then see what they add up to. Good readers do both, over and over.</p>
      ${prose(M.HOUR, SRC.hour)}
      <p>Mrs. Mallard has just been told that her husband is dead. Read the first paragraph alone and a reading forms fast: “free, free, free!” She does not mourn him; she is glad he is dead.</p>
      <p>Now the reading sends you back to the text for support (the blue tokens in the figure), and the text pushes back. “She knew that she would weep again when she saw the kind, tender hands folded in death.” Those hands were kind; the face “had never looked save with love upon her.” Glad he is dead does not survive that sentence.</p>
      <p>Textual evidence may require revision of an interpretation and a line of reasoning when it does not sufficiently support them. The revision is not a retreat; it is a better claim:</p>
      ${essay("Louise Mallard berdukacita untuk suami yang mencintainya dan masih merasakan jam itu sebagai pembebasan, kerana apa yang membebaskannya bukan kekejamannya tetapi sebarang kehendak “bending hers,” walau sebaik mana pun.")}
      <p>“And yet she had loved him—sometimes” now supports the revised reading, where it only confused the first one. That is the sign you have revised well: evidence that seemed to be against you starts to work for you.</p>
      <p><b>In the exam room.</b> Annotate first, draft a working thesis, then test it against the passage before you write. If a key detail will not fit, change the thesis, not the detail.</p>`,
    cam: { target: [ST.loop - 1.7, 3.4, 0], az: -4, el: 8, dist: 50 }, lit: 'reading', look: {}, scene: 'loop',
    fig: "Membaca dan membaca semula",
  },
  {
    kicker: "7.B", title: "Tesis", sub: "tuntutan yang boleh memperlihatkan rangkaian hujah, bukan senarai peranti",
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
    fig: "Senarai, dan rangkaian hujah",
  },
  {
    kicker: "7.C", title: "Rangkaian hujah (line of reasoning)", sub: "urutan tuntutan, disambung oleh ulasan",
    body: `
      <p class="lede">A line of reasoning is the logical sequence of claims that work together to defend the thesis. It is communicated through commentary that explains how each claim and its evidence relate to the thesis.</p>
      ${prose(["“Then God bless you!” said Faith, with the pink ribbons; “and may you find all well when you come back.”"], `${SRC.ygb}, pembukaan`)}
      ${prose(["“My Faith is gone!” cried he, after one stupefied moment. “There is no good on earth; and sin is but a name. Come, devil; for to thee is this world given.”"], `${SRC.ygb}, di dalam hutan`)}
      ${prose(["And when he had lived long, and was borne to his grave a hoary corpse, followed by Faith, an aged woman, and children and grandchildren, a goodly procession, besides neighbors not a few, they carved no hopeful verse upon his tombstone, for his dying hour was gloom."], `${SRC.ygb}, ayat terakhir`)}
      <p><b>Thesis:</b> ${M.THESIS_YGB}</p>
      <ol>${M.PATH.map(p => `<li>${p.claim} <span style="color: var(--muted)">(${p.at}: ${p.ev})</span></li>`).join('')}</ol>
      <p>Each claim needs the one before it. The first sets up the double meaning of “Faith”; the second uses it, since the ribbon is both a wife’s and a belief’s; the third follows the loss through the rest of his life. Rearrange them and the essay stops making sense, which is the test of a line of reasoning: the order is part of the argument.</p>
      <p>The figure draws the line as a path (blue) through the three claims to the thesis, with the reader walking it. Commentary is the path. Transitions such as “Because,” “Once,” “Even so” and “By the end” name each step out loud.</p>
      <p><b>The rubric’s word for its absence:</b> a response that makes one point well, or several unconnected ones, has “no line of reasoning,” and cannot score above 2 of the 4 evidence and commentary points.</p>`,
    cam: { target: [ST.path + 0.6, 2.4, 0], az: -10, el: 18, dist: 52 }, lit: 'route', look: {}, scene: 'path',
    fig: "Satu laluan melalui tiga tuntutan",
  },
  {
    kicker: "7.D", title: "Memilih dan menyepadukan bukti", sub: "petikan pendek, diletakkan dalam ayat anda sendiri, dipilih dengan tujuan",
    body: `
      <p class="lede">Writers use evidence strategically and purposefully: to illustrate, clarify, exemplify, associate, amplify, or qualify a point.</p>
      ${prose(GATSBY, SRC.gatsby)}
      <ul>${M.USES.map(u => `<li><b>${u.key[0].toUpperCase()}${u.key.slice(1)}</b>: bukti yang ${u.how}.</li>`).join('')}</ul>
      <p>On the last sentence of Gatsby: to <i>qualify</i> the claim that the ending is hopeless, quote “we beat on”: the effort is still there. To <i>associate</i>, link “borne back ceaselessly into the past” to the green light “that year by year recedes before us”: both move the goal behind the striver.</p>
      <p><b>Dropped in, or embedded.</b> A quotation set down as its own sentence, with nothing before or after it, leaves the reader to do the explaining (top of the figure). Embed it instead: lead in with your own words, quote only the phrase that matters, and keep going with the commentary.</p>
      ${essay("Even the novel’s last image refuses to let effort and failure come apart: the rowers who “beat on” are, in the same breath, “borne back ceaselessly into the past.”")}
      <ul>
        <li>Quote words and phrases, not whole paragraphs; a quotation of more than a line or two is usually a summary in disguise.</li>
        <li>Quote exactly. Use brackets to change a word so the sentence reads, and an ellipsis (…) for words left out.</li>
        <li>On Question 3, where there is no passage, evidence is specific detail from memory: a named scene, an object, a turning point, a remembered phrase. Paraphrase precisely rather than misquote.</li>
      </ul>`,
    cam: { target: [ST.embed - 2.1, 3.2, 0], az: -4, el: 8, dist: 51 }, lit: 'embedded', look: {}, scene: 'embed',
    fig: "Satu petikan, disepadukan",
  },
  {
    kicker: "7.C", title: "Ulasan", sub: "bagaimana dan mengapa bukti menyokong tuntutan; dan berapa banyak bukti yang mencukupi",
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
    fig: "Tuntutan tanpa ulasan",
  },
  {
    kicker: "7.E", title: "Koheren", sub: "kata peralihan, penyelarasan dan penyubordinatan",
    body: `
      <p class="lede">Coherence happens at every level: in a sentence, one clause links logically to the next; in a paragraph, one sentence to the next; in an essay, one paragraph to the next.</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed. Everywhere I see bliss, from which I alone am irrevocably excluded. I was benevolent and good; misery made me a fiend."], `${SRC.frank}: makhluk itu kepada Victor`)}
      <p>Writers achieve coherence by arranging reasons, evidence and ideas in a logical order, and by signaling the relationships with transitions, repetition, synonyms, pronoun reference or parallel structure. <b>Transitional elements</b> (words, phrases, clauses, even whole sentences or paragraphs) show how one idea relates to the next: addition (<i>moreover</i>), contrast (<i>yet</i>, <i>however</i>), cause (<i>because</i>, <i>as a result</i>), concession (<i>although</i>), example (<i>for instance</i>).</p>
      <p>Inside a sentence, the choice is between <b>coordination</b> and <b>subordination</b>:</p>
      <ul>
        <li><b>Coordination</b> gives two ideas equal weight (<i>and</i>, <i>but</i>, <i>or</i>, a semicolon). The creature’s “I was benevolent and good; misery made me a fiend” balances two whole clauses, as if his two selves weighed the same: the balance on the left of the figure.</li>
        <li><b>Subordination</b> makes one idea depend on another (<i>although</i>, <i>because</i>, <i>when</i>, <i>which</i>). “Although the creature asks only for justice, Victor refuses him” hangs the plea from the refusal, so the sentence stresses the refusal. Swap them (“Although Victor refuses him, the creature asks only for justice”) and the stress moves.</li>
      </ul>
      <p>In an essay, that choice is an argument: put the idea you want to stress in the main clause. On the exam, revision questions ask which version of a sentence best shows the relationship between two ideas; read the conjunctions first.</p>`,
    cam: { target: [ST.cohere + 0.9, 2.2, 0], az: -6, el: 10, dist: 72 }, lit: 'subord', look: {}, scene: 'cohere',
    fig: "Keseimbangan, kebergantungan, peralihan",
  },
  {
    kicker: "7.E", title: "Tatabahasa, tanda baca, pengaitan sumber", sub: "konvensyen yang membolehkan tafsiran terserlah",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions let a writer communicate an interpretation clearly. The rubric’s line: writing whose errors interfere with communication cannot earn the fourth evidence and commentary point.</p>
      ${prose(["“I am no bird; and no net ensnares me; I am a free human being with an independent will, which I now exert to leave you.”"], `${SRC.jane}: Jane kepada Rochester`)}
      <p><b>Punctuation conveys relationships</b> between the parts of a sentence. Jane’s semicolons set three claims side by side as equals, and the last clause, “which I now exert to leave you,” turns the abstract will into an act. The figure’s three joints:</p>
      <ul>${M.PUNCT.map(p => `<li><b>${p.name[0].toUpperCase()}${p.name.slice(1)}</b> (${p.mark}): ${p.does}.</li>`).join('')}</ul>
      <p><b>Words.</b> Writers choose words that make the interpretation clear. Prefer the precise verb (“undercuts,” “complicates,” “withholds”) to “shows”; name the effect (“the semicolons give each refusal equal force”) rather than the feeling (“this is powerful”). Present tense for what happens in a text: Jane <i>refuses</i>, Gatsby <i>believes</i>.</p>
      <p><b>Attribution.</b> Writers must acknowledge the words, ideas and texts of others through attribution, citation or reference. In a timed essay that means quotation marks around every quoted phrase, the author’s name and the title (a novel’s or play’s underlined, a poem’s or story’s in quotation marks), and line numbers for poetry when they help: “the ‘yellow leaves’ (line 2).” No particular citation style, such as MLA, is expected in the timed essays, but use one in papers you revise for class.</p>
      <p>On the exam, readers reward clarity, not ornament: the sophistication guidelines name “complicated or complex sentences or language that is ineffective” among the things that do not earn the point.</p>`,
    cam: { target: [ST.cohere + 22.6, 2.8, 0], az: -6, el: 8, dist: 26 }, lit: 'punct', look: {}, scene: 'cohere',
    fig: "Tiga sambungan antara klausa",
  },
  {
    kicker: "7.B", title: "Soalan 1: analisis puisi", sub: "sebuah puisi 100 hingga 400 perkataan, dan empat puluh minit",
    body: `
<p class="lede">Soalan 1 memberikan sebuah puisi kira-kira ${M.LEN.poem[0]} hingga ${M.LEN.poem[1]} perkataan dan bertanya bagaimana penyair menggunakan unsur dan teknik puisi untuk membina sesuatu yang kompleks di dalamnya.</p>
<p>Susunan kata yang tetap, dengan bahagian dalam kurungan siku berubah setiap tahun: <i>In [poet’s] poem [title], published in [date], the speaker [what is addressed]. Read the poem carefully. Then, in a well-written essay, analyze how [poet] uses [poetic or literary] elements and techniques to [convey/portray/develop a complex aspect of the poem].</i> Kurungan terakhir ialah soalannya; garis bawahi.</p>
<p>Satu gesaan latihan yang ditulis untuk Atlas: <i>In Shakespeare’s Sonnet 73, published in 1609, the speaker addresses a beloved while reflecting on his own aging. Read the poem carefully. Then, in a well-written essay, analyze how Shakespeare uses poetic elements and techniques to convey the speaker’s complex understanding of how time shapes love.</i></p>
${poem(M.S73, SRC.s73)}
<p>Sonnet 73 mempunyai ${M.words(M.S73)} perkataan, hampir hujung yang pendek. Cadangan pelan ${M.CLOCK_MIN} minit (rajah): ${M.CLOCK.map(c => `${c.name}, ${c.min}`).join('; ')} minit. Gunakan masa membaca untuk bahagian peralihan (volta, atau perubahan) (di sini tiga imej, masing-masing lebih singkat daripada yang sebelumnya: satu musim, satu hari, api yang hampir padam) dan untuk kuplet.</p>
<p>Tiga petikan, ditulis untuk Atlas, pada tiga skor:</p>
${essay("Sonnet 73 is about getting old. Shakespeare uses metaphors, imagery and a couplet. He says he is like autumn and like a fire. This shows he is old and will die soon.", "kira-kira 1: tiada tesis yang boleh dipertahankan (ia memerihalkan puisi); bukti umum, peranti dinamakan tetapi tidak diterangkan")}
${essay("In Sonnet 73, the speaker believes that his aging makes his beloved love him more. He compares himself to a tree with “yellow leaves, or none, or few,” which shows that he is getting older. He also compares himself to twilight and to a fire that is going out. In the end the beloved’s love is “more strong.”", "kira-kira 3: tesis yang boleh dipertahankan (1) dan sedikit bukti khusus, kebanyakannya diringkaskan (2); tiada rangkaian hujah")}
${essay("Each of the sonnet’s images measures a shorter span than the last, the end of a year, then of a day, then of a fire, so that the speaker seems to age faster as the poem goes on. The fire is the cruelest: it lies on “the ashes of his youth,” “Consum’d with that which it was nourish’d by,” so the very thing that once kept him alive now smothers him. Against that acceleration the couplet sounds calm, but its certainty is suspect: “This thou perceiv’st” states as fact what the speaker can only hope, and the poem may be less a report of a stronger love than a plea for one.", "sebahagian daripada 6: rangkaian hujah, ulasan yang menerangkan bagaimana setiap imej berfungsi, dan kerumitan (kuplet sebagai rayuan) yang menjadi sebahagian daripada hujah")}
<p>Peperiksaan tidak meminta anda melabel skema rima, metrum atau bentuk. Jika anda menyebutnya, nyatakan fungsinya: tiga kuatren Sonnet 73 ialah tiga imej yang semakin mengecil itu.</p>`,
    cam: { target: [ST.clock, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'read', look: {}, scene: 'clock',
    fig: "Empat puluh minit",
  },
  {
    kicker: "7.B", title: "Soalan 2: analisis prosa fiksyen", sub: "petikan 600 hingga 800 perkataan",
    body: `
<p class="lede">Soalan 2 memberikan petikan prosa fiksyen kira-kira ${M.LEN.prose[0]} hingga ${M.LEN.prose[1]} perkataan, daripada novel atau cerpen, dan bertanya bagaimana pengarang menggunakan unsur dan teknik sastera untuk membina aspek yang kompleks di dalamnya.</p>
<p>Susunan kata yang tetap (rajah, merah bagi bahagian yang berubah): <i>${M.PROMPT.map(p => p.t).join(' ')}.</i></p>
<p>Satu gesaan latihan yang ditulis untuk Atlas, pada petikan yang lebih pendek daripada petikan peperiksaan: <i>The following excerpt is from James Joyce’s short story “Eveline,” published in 1914. In this passage, a young woman sits at a window on the evening she means to leave home. Read the passage carefully. Then, in a well-written essay, analyze how Joyce uses literary elements and techniques to portray the complexity of Eveline’s relationship to the street she has grown up on.</i></p>
${prose(M.EVELINE, SRC.eveline)}
<p><b>Membaca untuk kerumitan.</b> Gesaan itu telah memberitahu anda bahawa petikan itu kompleks; tugas anda ialah mencari dua perkara yang bertentangan. Di sini: petang itu “invade[s]” jalan seolah-olah ia musuh, namun dia bersandar pada langsir dan menghidu habuknya; “new red houses” itu “bright” dan “shining,” namun harganya ialah padang kanak-kanak. Dia terikat pada tempat yang sudah pun hilang.</p>
<p><b>Prosa memerlukan bukti yang berbeza daripada puisi</b>: penceritaan dan sudut pandangan (kata-kata siapakah “Everything changes”?), urutan peristiwa (ingatan mencelah kini), perwatakan melalui objek dan tabiat, dan ayat itu sendiri (“She was tired.” selepas dua ayat yang panjang).</p>
${essay("In this passage Eveline sits at the window and remembers her childhood. Joyce uses imagery and diction to show how she feels. She is tired and remembers playing in the field.", "kira-kira 1: pemerian, bukan tuntutan; kebanyakannya bukti umum")}
${essay("Joyce shows that Eveline does not really want to leave. The “dusty cretonne” shows that her house is old. The new houses are “bright brick houses with shining roofs,” which are different from the old brown ones. This shows that things have changed since she was a child.", "kira-kira 3: tesis yang boleh dipertahankan; bukti khusus, hanya sebahagian diterangkan; tuntutan tidak saling membina")}
${essay("Joyce makes the street itself a record of loss: the “bright brick houses with shining roofs” are described in the language of progress, yet they stand on the field where the children played, so every improvement Eveline sees is also an erasure. Her stillness at the window—head against the curtains, breathing “dusty cretonne”—suggests that she has already begun to belong to the house rather than to the future she has planned.", "sebahagian daripada 5 atau 6: bukti khusus, setiap satu diterangkan, membina ke arah tafsiran tentang kelumpuhannya")}`,
    cam: { target: [ST.prompt - 2.2, 3.8, 0], az: -4, el: 8, dist: 57 }, lit: 'variablep', look: {}, scene: 'prompt',
    fig: "Gesaan yang tetap",
  },
  {
    kicker: "7.B", title: "Soalan 3: hujah sastera", sub: "satu konsep, senarai kira-kira empat puluh karya, dan karya secara keseluruhan",
    body: `
<p class="lede">Soalan 3 tidak memberikan petikan. Ia menamakan satu konsep atau idea sastera dan senarai kira-kira ${M.LEN.works} karya; anda memilih sebuah karya fiksyen, daripada senarai atau bacaan anda sendiri, dan berhujah bagaimana konsep itu menyumbang kepada tafsiran karya secara keseluruhan.</p>
<p>Susunan kata yang tetap: <i>[A lead that introduces a concept or idea.] Either from your own reading or from the list below, choose a work of fiction in which [some aspect of the lead is addressed]. Then, in a well-written essay, analyze how [that aspect] contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
<p>Satu gesaan latihan yang ditulis untuk Atlas: <i>Many works of literature feature a character who is shut out of a community he or she longs to join. Either from your own reading or from the list below, choose a work of fiction in which a character is excluded from a group or community. Then, in a well-written essay, analyze how the character’s exclusion contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
<p>Senarai itu mencampurkan novel dan drama, lama dan baru, dan berubah setiap tahun; senarai untuk gesaan ini mungkin termasuk <i>Frankenstein</i>, <i>Jane Eyre</i>, <i>Great Expectations</i>, <i>The Scarlet Letter</i>, <i>Invisible Man</i>, <i>Beloved</i>, <i>The Joy Luck Club</i> dan <i>A Raisin in the Sun</i>. Kenali dua atau tiga karya dengan cukup baik terlebih dahulu supaya boleh digunakan untuk hampir apa-apa konsep: watak-wataknya, beberapa adegan, pengakhirannya, beberapa frasa yang tepat.</p>
${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed."], SRC.frank)}
<p><b>“The work as a whole”</b> ialah frasa yang memisahkan Soalan 3 daripada lakaran watak: mata bukti dan ulasan yang keempat memerlukannya. Dalam rajah, ringkasan menyusuri plot dari peristiwa ke peristiwa. Hujah memilih detik-detik daripada seluruh karya (penciptaan, rayuan makhluk itu, pengejaran ke Artik) dan mengikat setiap satu pada satu tafsiran.</p>
${essay("In Frankenstein, Victor makes a creature who becomes a monster. The creature is rejected by everyone he meets. He kills Victor’s brother and his wife. At the end, Victor chases him to the Arctic and dies.", "kira-kira 1: ringkasan plot; tiada tesis")}
${essay("In Frankenstein, the creature is excluded by everyone, which makes him violent. When the De Lacey family sees him, Felix drives him out of the cottage, and after that he swears revenge. This shows how exclusion can change a person.", "kira-kira 3: tesis yang boleh dipertahankan; satu tuntutan, sedikit bukti khusus; tiada rangkaian hujah merentasi karya")}
${essay("Shelley makes exclusion the thread that ties creator to creature: Victor flees his creation in “breathless horror and disgust” in the same chapters in which he has neglected his family for his work, so that by the final pursuit across the ice, each has made the other as alone as himself. The creature’s claim that he “ought to be thy Adam” turns the novel’s question from what the creature is to what Victor owed him, and the answer the ending gives is that a maker who will not acknowledge what he has made is excluded, finally, from everything else.", "sebahagian daripada 6: tesis tentang keseluruhan karya, bukti dari permulaan, pertengahan dan pengakhiran, dan kerumitan (siapa mengecualikan siapa) yang dibawa sepanjang esei")}`,
    cam: { target: [ST.whole, 2.8, 0], az: -6, el: 12, dist: 58 }, lit: 'ties', look: {}, scene: 'whole',
    fig: "Karya secara keseluruhan",
  },
  {
    kicker: "7.C", title: "Rubrik, baris demi baris", sub: `tesis ${R[0].max}, bukti dan ulasan ${R[1].max}, kecanggihan (sophistication) ${R[2].max}`,
    body: `
<p class="lede">Setiap esei dimarkahkan dengan rubrik analitik yang sama: ${R.map(r => `${r.name.toLowerCase()} (0–${r.max})`).join(', ')}, ${M.MAX} mata kesemuanya. Rajah memarkahkan tiga esei contoh, satu baris dan satu tahap pada satu masa.</p>
<p><b>Baris A, tesis (0–1).</b> Satu mata untuk tesis yang menjawab gesaan dengan tafsiran yang boleh dipertahankan. Tiada mata untuk mengulang gesaan, memerihalkan teks, meringkaskan tanpa tuntutan, atau tesis yang tidak menjawab soalan. Ia boleh berada di mana-mana dalam jawapan dan tidak perlu menunjukkan rangkaian hujah terlebih dahulu; ia memperoleh mata walaupun bahagian esei yang lain gagal menyokongnya.</p>
<p><b>Baris B, bukti dan ulasan (0–4).</b> Teras skor:</p>
<table class="data"><tr><th></th><th>bukti</th><th>ulasan</th></tr>${M.EC.map(ecRow).join('')}</table>
<ul>
<li>Pada Soalan 1 dan 2, skor 3 juga memerlukan penerangan bagaimana sekurang-kurangnya satu unsur atau teknik sastera menyumbang kepada makna, dan skor 4 bagaimana beberapa unsur berbuat demikian (contoh berulang satu teknik dikira jika setiap satu menambah makna).</li>
<li>Pada Soalan 3, skor 4 memerlukan pembincangan tafsiran karya secara keseluruhan.</li>
<li>Kesalahan yang mengganggu komunikasi mengehadkan baris itu kepada 3.</li>
</ul>
<p>Tuntutan yang sama pada setiap tahap, tentang pengakhiran Gatsby (ditulis untuk Atlas):</p>
<ol start="1">
<li>“Nick says they are like boats against the current. This is a simile. It shows the theme of the American Dream.” <span style="color: var(--muted)">Umum; peranti dinamakan, tidak diterangkan.</span></li>
<li>“Nick compares people to ‘boats against the current,’ which shows that they are struggling. Gatsby also struggles to win Daisy back.” <span style="color: var(--muted)">Khusus, sebahagiannya diterangkan, tetapi perkara kedua tidak tumbuh daripada yang pertama.</span></li>
<li>Tuntutan secara berurutan (imej, kemudian impian Gatsby, kemudian “we” Nick), masing-masing dengan petikan, tetapi hanya sebahagiannya diterangkan.</li>
<li>“The passive ‘borne back’ takes the oars out of the rowers’ hands, so effort and failure happen in the same sentence; Gatsby’s dream, Nick has just told us, was ‘already behind him.’” <span style="color: var(--muted)">Setiap petikan diterangkan, dan setiap langkah membawa kepada yang seterusnya.</span></li>
</ol>
<p>Esei dalam rajah: ${M.ESSAYS.map(e => `${e.name}, ${M.total(e)} (${e.s.join(' + ')})`).join('; ')}.</p>`,
    cam: { target: [ST.rubric - 3.4, 3.2, 0], az: -4, el: 8, dist: 50 }, lit: 'rec', look: {}, scene: 'rubric',
    fig: "Enam mata, tiga baris",
  },
  {
    kicker: "7.C", title: "Kecanggihan", sub: "satu mata untuk kerumitan yang menjadi sebahagian daripada hujah",
    body: `
      <p class="lede">The sixth point goes to a response that demonstrates sophistication of thought or develops a complex literary argument. More sophisticated arguments may place an interpretation in a broader context, discuss alternative interpretations, or use relevant analogies.</p>
      ${prose([M.HOUR_END], `${SRC.hour}, ayat terakhir`)}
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
    fig: "Mata keenam",
  },
];

const ph = s => M.CLOCK[M.phaseAt(M.clockMin(M.U(s, 'clock')))];
const ess = s => M.ESSAYS[M.essayAt(s).k];

export const PLATES = {
  text: { text: "Teks: puisi, cerpen atau novel yang dihujahkan. Setiap tuntutan mesti berdiri di atasnya.", facts: () => [["dalam sebuah esei", "petikan yang diberikan kepada anda, atau karya yang anda pilih"]] },
  passage: { text: "Puisi Dickinson, baris-barisnya sebagai bar. Baris yang ditanda ialah butiran yang menjadi asas tuntutan.", facts: () => [['lines', `${M.CHARIOT.filter(Boolean).length}`], ['marked', M.CHARIOT_EV.map(i => `line ${M.CHARIOT.slice(0, i + 1).filter(Boolean).length}`).join(', ')]] },
  evidence: { text: 'Evidence: specific details quoted or described from the text.', facts: s => [['now', M.archU(M.U(s, 'arch')).ev < 1 ? "diambil daripada teks" : "di tempatnya"]] },
  claims: { text: 'Claims: statements that require defense with evidence from the text. Each supports the thesis.', facts: () => [] },
  bare: { text: "Tuntutan pada bukti yang baik tanpa ulasan. Tiada apa-apa yang menerangkan bagaimana bukti menyokongnya, jadi ia tidak kukuh.", facts: () => [['rubric', "bukti yang diringkaskan memperoleh 1 daripada 4"]] },
  commentary: { text: 'Commentary: explains the logical relationship between each piece of evidence and the claim, and between the claims and the thesis.', facts: () => [] },
  thesis: { text: 'The thesis: a defensible interpretation the whole essay defends.', facts: () => [['rubric', `Baris A, 0–${R[0].max}`]] },
  poem: { text: "Puisi Dickinson: baris yang ditanda ialah butiran yang bergabung menjadi satu tuntutan.", facts: () => [['published', '1890'], ['marked', "“kindly stopped,” “knew no haste,” “civility,” “A swelling of the ground”"]] },
  summary: { text: "Ringkasan menceritakan semula, mengikut urutan. Setiap ayat benar, jadi tiada yang perlu dipertahankan.", facts: () => [['earns', "tiada mata tesis; paling banyak 1 untuk bukti dan ulasan"]] },
  claimc: { text: "Tuntutan hanya mengumpulkan butiran yang penting dan menyatakan apa maksudnya bersama.", facts: () => [['test', "bolehkah pembaca berkata “buktikan”?"]] },
  sonnet: { text: "Sonnet 130: dua belas baris yang menolak perbandingan biasa (merah), dan kuplet yang mengubahnya menjadi pujian (biru).", facts: () => [['lines', `${M.S130.length}`]] },
  fact: { text: "Fakta tentang teks. Benar, jadi tiada yang perlu dipertahankan.", facts: () => [["mata tesis", 'no']] },
  taste: { text: "Satu keutamaan. Tiada baris puisi yang dapat mengesahkan atau menyangkalnya.", facts: () => [["mata tesis", 'no']] },
  wrong: { text: "Bacaan yang disangkal oleh teks: kuplet itu menyatakan kekasihnya “rare.”", facts: () => [["mata tesis", "tidak: tidak boleh dipertahankan"]] },
  interp: { text: "Tafsiran yang boleh dipertahankan: teks memberi bukti untuknya, dan pembaca masih boleh berhujah.", facts: () => [["mata tesis", 'yes']] },
  araby: { text: "Petikan Joyce, baris-barisnya sebagai bar; frasa yang dipetik ditanda.", facts: () => [['marked', "“the flaring streets,” “my chalice,” “strange prayers”"]] },
  sclaim: { text: "Tuntutan, sebagai ayat topik: apa yang akan dibuktikan oleh perenggan ini, dan bagaimana ia menyokong tesis.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'claim').length}`]] },
  sev: { text: "Bukti: petikan pendek yang disepadukan dalam ayat penulis.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'evidence').length}`]] },
  scom: { text: "Ulasan: apa maksud bukti itu dan mengapa ia penting kepada tuntutan.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'commentary').length}`]] },
  hour: { text: "Petikan Chopin. Merah: baris yang menjadi asas bacaan pertama; biru: baris yang menentangnya.", facts: () => [["baris yang menentang", "“She knew that she would weep again”"]] },
  reading: { text: "Tafsiran, dibentuk dahulu, kemudian dibalikkan apabila bukti tidak menyokongnya.", facts: s => [['now', M.READINGS[M.loopU(M.U(s, 'loop')).turn < 0.5 ? 0 : 1]]] },
  looping: { text: "Bukti mencadangkan satu bacaan (merah); bacaan itu menghantar pembaca kembali untuk mencari lebih banyak lagi (biru).", facts: () => [] },
  listthesis: { text: "Senarai peranti: tiga sokongan yang tidak menuju ke mana-mana.", facts: () => [['thesis', M.THESES.list.t]] },
  linethesis: { text: "Tesis yang menunjukkan rangkaian hujah terlebih dahulu: setiap bahagian membawa kepada yang seterusnya.", facts: () => [['thesis', M.THESES.line.t]] },
  story: { text: "“Young Goodman Brown,” dari kampung ke hutan dan kembali, kemudian baki hidupnya.", facts: () => [['published', '1835']] },
  claims3: { text: "Tiga tuntutan, dalam urutan yang penting, masing-masing dengan buktinya sendiri.", facts: () => M.PATH.map((p, i) => [`claim ${i + 1}`, p.claim]) },
  ygbthesis: { text: "Tesis yang dipertahankan oleh tiga tuntutan itu.", facts: () => [['thesis', M.THESIS_YGB]] },
  route: { text: "Rangkaian hujah: ulasan yang membawa pembaca dari setiap tuntutan ke yang seterusnya dan ke tesis.", facts: () => [] },
  source: { text: "Halaman terakhir The Great Gatsby; baris yang ditanda ialah ayat terakhir.", facts: () => [['published', '1925']] },
  dropped: { text: "Petikan yang dijatuhkan begitu sahaja: pembaca perlu meneka mengapa ia berada di situ.", facts: () => [['fix', "mulakan, petik frasa, terangkan"]] },
  embedded: { text: "Petikan yang disepadukan dalam ayat penulis: pengantar dan ulasan (biru) di kedua-dua belah.", facts: () => [['example', "pendayung yang “beat on” ialah “borne back ceaselessly”"]] },
  uses: { text: 'Six purposes for evidence.', facts: s => { const u = M.USES[M.useAt(s)]; return [['now', u.key], ['', u.how]]; } },
  coord: { text: "Penyelarasan: dua klausa dengan berat yang sama, seimbang (and, but, or, koma bertitik).", facts: () => [['example', M.COORD.join(' ')]] },
  subord: { text: "Penyubordinatan: satu klausa bergantung pada yang lain; klausa utama membawa tekanan.", facts: () => [['example', `${M.SUBORD.sub} ${M.SUBORD.main}.`]] },
  trans: { text: "Peralihan antara perenggan menamakan hubungan: percanggahan, sebab, penambahan, konsesi.", facts: () => [['shown', M.TRANS.join(' · ')]] },
  punct: { text: 'Punctuation shows how the parts of a sentence relate.', facts: () => M.PUNCT.map(p => [`${p.name} ${p.mark}`, p.does]) },
  read: { text: "Baca gesaan, kemudian teks, dua kali jika boleh, sambil menganotasi aspek kompleks yang dinyatakan dalam gesaan.", facts: () => [['minutes', `${mins('read')}`]] },
  plan: { text: "Draf tesis dan urutan tuntutan; ujinya terhadap teks.", facts: () => [['minutes', `${mins('plan')}`]] },
  write: { text: "Tulis: pembukaan dengan tesis, perenggan isi yang mengandungi tuntutan, bukti dan ulasan.", facts: () => [['minutes', `${mins('write')}`]] },
  revise: { text: "Baca semula: baiki tesis jika esei menemui yang lebih baik, dan mana-mana ayat yang akan menyebabkan pembaca tersandung.", facts: () => [['minutes', `${mins('revise')}`]] },
  hand: { text: `Cadangan pembahagian ${E.per} minit yang disyorkan untuk setiap esei.`, facts: s => [['now', ph(s).name], ['minute', `${Math.floor(M.clockMin(M.U(s, 'clock')))} of ${M.CLOCK_MIN}`]] },
  eveline: { text: "Pembukaan “Eveline”; baris yang ditanda membawa kerumitan petikan itu.", facts: () => [['published', '1914'], ["bilangan perkataan di sini", `${M.EVELINE.join(' ').split(/\s+/).length}`], ["dalam peperiksaan", `${M.LEN.prose[0]}–${M.LEN.prose[1]}`]] },
  fixedp: { text: "Susunan kata yang tetap, sama pada setiap soalan prosa fiksyen.", facts: () => [['verb', "analyze how"]] },
  variablep: { text: "Apa yang berubah setiap tahun: pengarang dan teks, perkara yang dibincangkan oleh petikan, dan aspek kompleks untuk dianalisis.", facts: () => [["baca dahulu", "kurungan terakhir: itulah soalannya"]] },
  novel: { text: "Frankenstein, dari halaman pertama hingga terakhir: S3 bertanya tentang karya secara keseluruhan.", facts: () => [['published', '1818']] },
  episodes: { text: "Detik-detik yang dipilih daripada seluruh karya, masing-masing sekeping bukti.", facts: () => M.WHOLE.map(w => [w.name, w.ev]) },
  plot: { text: "Ringkasan menyusuri plot peristiwa demi peristiwa dan tidak berhujah apa-apa. “Do not merely summarize the plot.”", facts: () => [['rubric', "huraian naratif memperoleh 1 daripada 4"]] },
  wthesis: { text: "Tafsiran yang dihasilkan oleh gabungan detik-detik itu.", facts: () => [["diperlukan untuk", "mata bukti dan ulasan yang keempat pada S3"]] },
  ties: { text: "Ulasan yang mengikat setiap detik pada tafsiran keseluruhan.", facts: () => [['moments', `${M.WHOLE.length}`]] },
  essay: { text: "Tiga esei contoh, dimarkahkan satu demi satu.", facts: s => { const e = ess(s); return [['essay', e.name], ['score', `${M.total(e)} of ${M.MAX}`], ['rows', e.s.join(' + ')]]; } },
  rthesis: { text: "Baris A: tesis yang boleh dipertahankan yang menjawab gesaan.", facts: s => [['max', `${R[0].max}`], ["esei ini", `${ess(s).s[0]}`]] },
  rec: { text: "Baris B: bukti dan ulasan, empat tahap.", facts: s => { const n = ess(s).s[1]; return [['max', `${R[1].max}`], ["esei ini", `${n}`], ['evidence', M.EC[n].ev], ['commentary', M.EC[n].com || '—']]; } },
  rsoph: { text: "Baris C: kecanggihan pemikiran (sophistication) atau hujah sastera yang kompleks, sebagai sebahagian daripada hujah.", facts: s => [['max', `${R[2].max}`], ["esei ini", `${ess(s).s[2]}`], ['ways', M.SOPH.join('; ')]] },
};
