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
  chariot: "Emily Dickinson, “Because I could not stop for Death” (Poems, 1890 में “The Chariot” शीर्षक से प्रकाशित)",
  s130: "William Shakespeare, Sonnet 130 (Shake-speares Sonnets, 1609)",
  s73: "William Shakespeare, Sonnet 73 (Shake-speares Sonnets, 1609)",
  araby: "James Joyce, “Araby,” Dubliners (1914)",
  hour: "Kate Chopin, “The Story of an Hour” (1894)",
  eveline: "James Joyce, “Eveline,” Dubliners (1914)",
  hamlet: "William Shakespeare, Hamlet, Act 1, scene 2 (c. 1600)",
  ygb: "Nathaniel Hawthorne, “Young Goodman Brown” (1835)",
  gatsby: "F. Scott Fitzgerald, The Great Gatsby (1925), अंतिम पृष्ठ",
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
    kicker: "अध्याय 6", title: "साहित्यिक तर्क", sub: "thesis, प्रमाण, commentary और तीन निबंध",
    body: `
      <p class="lede">Every other chapter of this book teaches you to notice how a text works. This one teaches you to prove it: to turn what you notice into an argument a reader has to take seriously.</p>
      <p>The CED calls the idea <b>literary argumentation</b>: readers establish and communicate their interpretations of literature through arguments supported by textual evidence. The figure draws one as a building. The ground is the text. Details quoted from it are the <b>evidence</b> (red blocks). On the evidence stand <b>claims</b>, each a pillar, and on the claims rests the <b>thesis</b>, the interpretation the whole essay defends. What holds a pillar to its blocks is <b>commentary</b> (blue): the sentences that explain how each detail supports the claim. The third pillar stands on good evidence with no commentary, and it wobbles; so does everything resting on it.</p>
      <p>The skills: write a paragraph with a claim and its evidence, a defensible thesis, commentary that ties evidence, reasoning and thesis together, relevant and sufficient evidence, and control of the elements of composition.</p>
      <p>On the exam this is ${E.lan[0]}–${E.lan[1]}% of the ${E.mcq} multiple-choice questions (which claim a passage best supports, which quotation best defends a reading, how a revision would strengthen a sentence) and all of Section II: ${E.frq} essays in ${E.frqMin} minutes, worth ${E.frqW}% of the score, each scored out of ${E.points}. The chapter ends with each essay in turn and the rubric that scores them.</p>`,
    cam: { target: [ST.arch - 3.0, 3.4, 0], az: -10, el: 12, dist: 68 }, lit: 'commentary', look: {}, scene: 'arch',
    fig: "एक तर्क, एक पाठ पर बना",
  },
  {
    kicker: "7.A", title: "दावा, सारांश नहीं", sub: "ब्योरे जो, मिलकर, बचाव की माँग करते हैं",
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
    fig: "दोहराना, और तर्क करना",
  },
  {
    kicker: "7.B", title: "एक बचाव-योग्य व्याख्या", sub: "न तथ्य, न पसंद, न ग़लत पाठ",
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
    fig: "चार कथन, परखे गए",
  },
  {
    kicker: "7.A", title: "अनुच्छेद", sub: "एक दावा, प्रमाण, और वह commentary जो उन्हें जोड़ती है",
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
    fig: "एक अनुच्छेद, वाक्य-दर-वाक्य",
  },
  {
    kicker: "7.D", title: "प्रमाण और व्याख्या, आगे-पीछे", sub: "एक recursive प्रक्रिया; और जब पाठ विरोध करे तब संशोधन",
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
    fig: "पढ़ना और दोबारा पढ़ना",
  },
  {
    kicker: "7.B", title: "Thesis", sub: "एक दावा जो line of reasoning का पूर्वावलोकन करा सकता है, युक्तियों की सूची नहीं",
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
    fig: "एक सूची, और एक line of reasoning",
  },
  {
    kicker: "7.C", title: "Line of reasoning", sub: "दावों का एक क्रम, जो commentary से जुड़ा है",
    body: `
      <p class="lede">A line of reasoning is the logical sequence of claims that work together to defend the thesis. It is communicated through commentary that explains how each claim and its evidence relate to the thesis.</p>
      ${prose(["“Then God bless you!” said Faith, with the pink ribbons; “and may you find all well when you come back.”"], `${SRC.ygb}, शुरुआत`)}
      ${prose(["“My Faith is gone!” cried he, after one stupefied moment. “There is no good on earth; and sin is but a name. Come, devil; for to thee is this world given.”"], `${SRC.ygb}, जंगल में`)}
      ${prose(["And when he had lived long, and was borne to his grave a hoary corpse, followed by Faith, an aged woman, and children and grandchildren, a goodly procession, besides neighbors not a few, they carved no hopeful verse upon his tombstone, for his dying hour was gloom."], `${SRC.ygb}, अंतिम वाक्य`)}
      <p><b>Thesis:</b> ${M.THESIS_YGB}</p>
      <ol>${M.PATH.map(p => `<li>${p.claim} <span style="color: var(--muted)">(${p.at}: ${p.ev})</span></li>`).join('')}</ol>
      <p>Each claim needs the one before it. The first sets up the double meaning of “Faith”; the second uses it, since the ribbon is both a wife’s and a belief’s; the third follows the loss through the rest of his life. Rearrange them and the essay stops making sense, which is the test of a line of reasoning: the order is part of the argument.</p>
      <p>The figure draws the line as a path (blue) through the three claims to the thesis, with the reader walking it. Commentary is the path. Transitions such as “Because,” “Once,” “Even so” and “By the end” name each step out loud.</p>
      <p><b>The rubric’s word for its absence:</b> a response that makes one point well, or several unconnected ones, has “no line of reasoning,” and cannot score above 2 of the 4 evidence and commentary points.</p>`,
    cam: { target: [ST.path + 0.6, 2.4, 0], az: -10, el: 18, dist: 52 }, lit: 'route', look: {}, scene: 'path',
    fig: "तीन दावों से होकर एक रास्ता",
  },
  {
    kicker: "7.D", title: "प्रमाण चुनना और उसे वाक्य में पिरोना", sub: "छोटे उद्धरण, आपके अपने वाक्यों में जड़े हुए, किसी उद्देश्य से चुने हुए",
    body: `
      <p class="lede">Writers use evidence strategically and purposefully: to illustrate, clarify, exemplify, associate, amplify, or qualify a point.</p>
      ${prose(GATSBY, SRC.gatsby)}
      <ul>${M.USES.map(u => `<li><b>${u.key[0].toUpperCase()}${u.key.slice(1)}</b>: ऐसा प्रमाण जो ${u.how}।</li>`).join('')}</ul>
      <p>On the last sentence of Gatsby: to <i>qualify</i> the claim that the ending is hopeless, quote “we beat on”: the effort is still there. To <i>associate</i>, link “borne back ceaselessly into the past” to the green light “that year by year recedes before us”: both move the goal behind the striver.</p>
      <p><b>Dropped in, or embedded.</b> A quotation set down as its own sentence, with nothing before or after it, leaves the reader to do the explaining (top of the figure). Embed it instead: lead in with your own words, quote only the phrase that matters, and keep going with the commentary.</p>
      ${essay("Even the novel’s last image refuses to let effort and failure come apart: the rowers who “beat on” are, in the same breath, “borne back ceaselessly into the past.”")}
      <ul>
        <li>Quote words and phrases, not whole paragraphs; a quotation of more than a line or two is usually a summary in disguise.</li>
        <li>Quote exactly. Use brackets to change a word so the sentence reads, and an ellipsis (…) for words left out.</li>
        <li>On Question 3, where there is no passage, evidence is specific detail from memory: a named scene, an object, a turning point, a remembered phrase. Paraphrase precisely rather than misquote.</li>
      </ul>`,
    cam: { target: [ST.embed - 2.1, 3.2, 0], az: -4, el: 8, dist: 51 }, lit: 'embedded', look: {}, scene: 'embed',
    fig: "पिरोया हुआ उद्धरण",
  },
  {
    kicker: "7.C", title: "Commentary (टिप्पणी-विश्लेषण)", sub: "प्रमाण दावे का समर्थन कैसे और क्यों करता है; और कितना प्रमाण काफ़ी है",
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
    fig: "बिना commentary वाला दावा",
  },
  {
    kicker: "7.E", title: "संगति", sub: "संक्रमण, समानाधिकरण और आश्रित संबंध",
    body: `
      <p class="lede">Coherence happens at every level: in a sentence, one clause links logically to the next; in a paragraph, one sentence to the next; in an essay, one paragraph to the next.</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed. Everywhere I see bliss, from which I alone am irrevocably excluded. I was benevolent and good; misery made me a fiend."], `${SRC.frank}: जीव का Victor से कथन`)}
      <p>Writers achieve coherence by arranging reasons, evidence and ideas in a logical order, and by signaling the relationships with transitions, repetition, synonyms, pronoun reference or parallel structure. <b>Transitional elements</b> (words, phrases, clauses, even whole sentences or paragraphs) show how one idea relates to the next: addition (<i>moreover</i>), contrast (<i>yet</i>, <i>however</i>), cause (<i>because</i>, <i>as a result</i>), concession (<i>although</i>), example (<i>for instance</i>).</p>
      <p>Inside a sentence, the choice is between <b>coordination</b> and <b>subordination</b>:</p>
      <ul>
        <li><b>Coordination</b> gives two ideas equal weight (<i>and</i>, <i>but</i>, <i>or</i>, a semicolon). The creature’s “I was benevolent and good; misery made me a fiend” balances two whole clauses, as if his two selves weighed the same: the balance on the left of the figure.</li>
        <li><b>Subordination</b> makes one idea depend on another (<i>although</i>, <i>because</i>, <i>when</i>, <i>which</i>). “Although the creature asks only for justice, Victor refuses him” hangs the plea from the refusal, so the sentence stresses the refusal. Swap them (“Although Victor refuses him, the creature asks only for justice”) and the stress moves.</li>
      </ul>
      <p>In an essay, that choice is an argument: put the idea you want to stress in the main clause. On the exam, revision questions ask which version of a sentence best shows the relationship between two ideas; read the conjunctions first.</p>`,
    cam: { target: [ST.cohere + 0.9, 2.2, 0], az: -6, el: 10, dist: 72 }, lit: 'subord', look: {}, scene: 'cohere',
    fig: "संतुलन, निर्भरता, संक्रमण",
  },
  {
    kicker: "7.E", title: "व्याकरण, विराम-चिह्न, स्रोत-उल्लेख", sub: "वे नियम जो व्याख्या को साफ़ उभरने देते हैं",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions let a writer communicate an interpretation clearly. The rubric’s line: writing whose errors interfere with communication cannot earn the fourth evidence and commentary point.</p>
      ${prose(["“I am no bird; and no net ensnares me; I am a free human being with an independent will, which I now exert to leave you.”"], `${SRC.jane}: Jane का Rochester से कथन`)}
      <p><b>Punctuation conveys relationships</b> between the parts of a sentence. Jane’s semicolons set three claims side by side as equals, and the last clause, “which I now exert to leave you,” turns the abstract will into an act. The figure’s three joints:</p>
      <ul>${M.PUNCT.map(p => `<li><b>${p.name[0].toUpperCase()}${p.name.slice(1)}</b> (${p.mark}): ${p.does}.</li>`).join('')}</ul>
      <p><b>Words.</b> Writers choose words that make the interpretation clear. Prefer the precise verb (“undercuts,” “complicates,” “withholds”) to “shows”; name the effect (“the semicolons give each refusal equal force”) rather than the feeling (“this is powerful”). Present tense for what happens in a text: Jane <i>refuses</i>, Gatsby <i>believes</i>.</p>
      <p><b>Attribution.</b> Writers must acknowledge the words, ideas and texts of others through attribution, citation or reference. In a timed essay that means quotation marks around every quoted phrase, the author’s name and the title (a novel’s or play’s underlined, a poem’s or story’s in quotation marks), and line numbers for poetry when they help: “the ‘yellow leaves’ (line 2).” No particular citation style, such as MLA, is expected in the timed essays, but use one in papers you revise for class.</p>
      <p>On the exam, readers reward clarity, not ornament: the sophistication guidelines name “complicated or complex sentences or language that is ineffective” among the things that do not earn the point.</p>`,
    cam: { target: [ST.cohere + 22.6, 2.8, 0], az: -6, el: 8, dist: 26 }, lit: 'punct', look: {}, scene: 'cohere',
    fig: "उपवाक्यों के बीच तीन जोड़",
  },
  {
    kicker: "7.B", title: "प्रश्न 1: कविता का विश्लेषण", sub: "100 से 400 शब्दों की एक कविता, और चालीस मिनट",
    body: `
      <p class="lede">प्रश्न 1 में लगभग ${M.LEN.poem[0]} से ${M.LEN.poem[1]} शब्दों की एक कविता दी जाती है और पूछा जाता है कि कवि उसमें किसी जटिल बात को विकसित करने के लिए काव्य-तत्वों और तकनीकों का कैसे उपयोग करता है।</p>
      <p>स्थिर शब्दावली, जिसमें कोष्ठक वाले हिस्से हर साल बदलते हैं: <i>In [poet’s] poem [title], published in [date], the speaker [what is addressed]. Read the poem carefully. Then, in a well-written essay, analyze how [poet] uses [poetic or literary] elements and techniques to [convey/portray/develop a complex aspect of the poem].</i> अंतिम कोष्ठक ही असली प्रश्न है; उसे रेखांकित करें।</p>
      <p>Atlas के लिए लिखा गया एक अभ्यास-प्रश्न: <i>In Shakespeare’s Sonnet 73, published in 1609, the speaker addresses a beloved while reflecting on his own aging. Read the poem carefully. Then, in a well-written essay, analyze how Shakespeare uses poetic elements and techniques to convey the speaker’s complex understanding of how time shapes love.</i></p>
      ${poem(M.S73, SRC.s73)}
      <p>Sonnet 73 में ${M.words(M.S73)} शब्द हैं, यानी छोटे सिरे के पास। एक सुझाई गई ${M.CLOCK_MIN} मिनट की योजना (आकृति): ${M.CLOCK.map(c => `${c.name}, ${c.min}`).join('; ')} मिनट। पढ़ने का समय मोड़ों पर लगाएँ (यहाँ तीन बिंब, हर एक पिछले से छोटा: एक ऋतु, एक दिन, एक बुझती आग) और अंतिम युग्म (couplet) पर।</p>
      <p>Atlas के लिए लिखे गए तीन अंश, तीन अलग अंकों के:</p>
      ${essay("Sonnet 73 is about getting old. Shakespeare uses metaphors, imagery and a couplet. He says he is like autumn and like a fire. This shows he is old and will die soon.", "लगभग 1 अंक: कोई बचाव-योग्य थीसिस नहीं (वह कविता का वर्णन करती है); सामान्य प्रमाण, तकनीकों के नाम लिए पर समझाए नहीं")}
      ${essay("In Sonnet 73, the speaker believes that his aging makes his beloved love him more. He compares himself to a tree with “yellow leaves, or none, or few,” which shows that he is getting older. He also compares himself to twilight and to a fire that is going out. In the end the beloved’s love is “more strong.”", "लगभग 3 अंक: बचाव-योग्य थीसिस (1) और कुछ ठोस प्रमाण, ज़्यादातर सारांश के रूप में (2); कोई line of reasoning नहीं")}
      ${essay("Each of the sonnet’s images measures a shorter span than the last, the end of a year, then of a day, then of a fire, so that the speaker seems to age faster as the poem goes on. The fire is the cruelest: it lies on “the ashes of his youth,” “Consum’d with that which it was nourish’d by,” so the very thing that once kept him alive now smothers him. Against that acceleration the couplet sounds calm, but its certainty is suspect: “This thou perceiv’st” states as fact what the speaker can only hope, and the poem may be less a report of a stronger love than a plea for one.", "6 का एक हिस्सा: एक line of reasoning, commentary जो समझाती है कि हर बिंब कैसे काम करता है, और एक जटिलता (युग्म एक याचना के रूप में) जो तर्क का हिस्सा है")}
      <p>परीक्षा आपसे तुक-योजना, छंद या रूप को नाम देने के लिए नहीं कहती। अगर आप उनका ज़िक्र करें, तो बताएँ कि वे क्या करते हैं: Sonnet 73 की तीन चौपंक्तियाँ (quatrains) ही तीन सिकुड़ते बिंब हैं।</p>
`,
    cam: { target: [ST.clock, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'read', look: {}, scene: 'clock',
    fig: "चालीस मिनट",
  },
  {
    kicker: "7.B", title: "प्रश्न 2: गद्य कथा का विश्लेषण", sub: "600 से 800 शब्दों का एक अंश",
    body: `
      <p class="lede">प्रश्न 2 में किसी उपन्यास या कहानी का लगभग ${M.LEN.prose[0]} से ${M.LEN.prose[1]} शब्दों का गद्य-कथा अंश दिया जाता है और पूछा जाता है कि लेखक उसमें किसी जटिल बात को विकसित करने के लिए साहित्यिक तत्वों और तकनीकों का कैसे उपयोग करता है।</p>
      <p>स्थिर शब्दावली (आकृति में, जो बदलता है वह लाल): <i>${M.PROMPT.map(p => p.t).join(' ')}.</i></p>
      <p>Atlas के लिए लिखा गया एक अभ्यास-प्रश्न, परीक्षा से छोटे अंश पर: <i>The following excerpt is from James Joyce’s short story “Eveline,” published in 1914. In this passage, a young woman sits at a window on the evening she means to leave home. Read the passage carefully. Then, in a well-written essay, analyze how Joyce uses literary elements and techniques to portray the complexity of Eveline’s relationship to the street she has grown up on.</i></p>
      ${prose(M.EVELINE, SRC.eveline)}
      <p><b>जटिलता को पढ़ना।</b> प्रश्न ने आपको बता दिया है कि अंश जटिल है; आपका काम है तनाव में खड़ी दो बातें ढूँढना। यहाँ: शाम अवेन्यू पर “invade[s]” करती है मानो वह दुश्मन हो, फिर भी वह परदों से टिककर उनकी धूल में साँस लेती है; “new red houses” “bright” और “shining” हैं, फिर भी बच्चों को उनकी कीमत अपना मैदान देकर चुकानी पड़ी। वह एक ऐसी जगह से जुड़ी है जो पहले ही मिटती जा रही है।</p>
      <p><b>गद्य कविता से अलग प्रमाण माँगता है</b>: वर्णन और दृष्टिकोण (“Everything changes” किसके शब्द हैं?), घटनाओं का क्रम (वर्तमान में बीच में घुसती स्मृति), वस्तुओं और आदतों से चरित्र-चित्रण, और खुद वाक्य (दो लंबे वाक्यों के बाद “She was tired.”)।</p>
      ${essay("In this passage Eveline sits at the window and remembers her childhood. Joyce uses imagery and diction to show how she feels. She is tired and remembers playing in the field.", "लगभग 1 अंक: एक वर्णन, दावा नहीं; ज़्यादातर सामान्य प्रमाण")}
      ${essay("Joyce shows that Eveline does not really want to leave. The “dusty cretonne” shows that her house is old. The new houses are “bright brick houses with shining roofs,” which are different from the old brown ones. This shows that things have changed since she was a child.", "लगभग 3 अंक: बचाव-योग्य थीसिस; ठोस प्रमाण, पर केवल आंशिक रूप से समझाए गए; दावे एक-दूसरे पर नहीं बनते")}
      ${essay("Joyce makes the street itself a record of loss: the “bright brick houses with shining roofs” are described in the language of progress, yet they stand on the field where the children played, so every improvement Eveline sees is also an erasure. Her stillness at the window—head against the curtains, breathing “dusty cretonne”—suggests that she has already begun to belong to the house rather than to the future she has planned.", "5 या 6 का एक हिस्सा: ठोस प्रमाण, हर एक समझाया गया, उसके ठहराव (paralysis) की व्याख्या की ओर बढ़ते हुए")}
`,
    cam: { target: [ST.prompt - 2.2, 3.8, 0], az: -4, el: 8, dist: 57 }, lit: 'variablep', look: {}, scene: 'prompt',
    fig: "स्थिर प्रश्न",
  },
  {
    kicker: "7.B", title: "प्रश्न 3: साहित्यिक तर्क", sub: "एक अवधारणा, लगभग चालीस कृतियों की सूची, और पूरी कृति",
    body: `
      <p class="lede">प्रश्न 3 में कोई अंश नहीं दिया जाता। उसमें एक साहित्यिक अवधारणा या विचार और लगभग ${M.LEN.works} कृतियों की सूची होती है; आप सूची में से या अपने पढ़े हुए से कथा-साहित्य की एक कृति चुनते हैं और तर्क देते हैं कि वह अवधारणा पूरी कृति की व्याख्या में कैसे योगदान देती है।</p>
      <p>स्थिर शब्दावली: <i>[A lead that introduces a concept or idea.] Either from your own reading or from the list below, choose a work of fiction in which [some aspect of the lead is addressed]. Then, in a well-written essay, analyze how [that aspect] contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>Atlas के लिए लिखा गया एक अभ्यास-प्रश्न: <i>Many works of literature feature a character who is shut out of a community he or she longs to join. Either from your own reading or from the list below, choose a work of fiction in which a character is excluded from a group or community. Then, in a well-written essay, analyze how the character’s exclusion contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>सूची में उपन्यास और नाटक, पुराने और नए, सब मिले होते हैं और वह हर साल बदलती है; इस प्रश्न की सूची में ये हो सकते हैं: <i>Frankenstein</i>, <i>Jane Eyre</i>, <i>Great Expectations</i>, <i>The Scarlet Letter</i>, <i>Invisible Man</i>, <i>Beloved</i>, <i>The Joy Luck Club</i> और <i>A Raisin in the Sun</i>। पहले से दो-तीन कृतियाँ इतनी अच्छी तरह जान लें कि लगभग किसी भी अवधारणा के लिए उनका इस्तेमाल कर सकें: उनके पात्र, मुट्ठी भर दृश्य, अंत, और कुछ सटीक वाक्यांश।</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed."], SRC.frank)}
      <p><b>“The work as a whole”</b> वही वाक्यांश है जो प्रश्न 3 को पात्र-चित्रण से अलग करता है: प्रमाण और commentary का चौथा अंक इसी की माँग करता है। आकृति में, सारांश कथानक को घटना-दर-घटना चलाता है। तर्क पूरी कृति से क्षण चुनता है (रचना, जीव की याचना, आर्कटिक तक पीछा) और हर एक को एक ही व्याख्या से जोड़ता है।</p>
      ${essay("In Frankenstein, Victor makes a creature who becomes a monster. The creature is rejected by everyone he meets. He kills Victor’s brother and his wife. At the end, Victor chases him to the Arctic and dies.", "लगभग 1 अंक: कथानक का सारांश; कोई थीसिस नहीं")}
      ${essay("In Frankenstein, the creature is excluded by everyone, which makes him violent. When the De Lacey family sees him, Felix drives him out of the cottage, and after that he swears revenge. This shows how exclusion can change a person.", "लगभग 3 अंक: बचाव-योग्य थीसिस; एक दावा, कुछ ठोस प्रमाण; पूरी कृति में कोई line of reasoning नहीं")}
      ${essay("Shelley makes exclusion the thread that ties creator to creature: Victor flees his creation in “breathless horror and disgust” in the same chapters in which he has neglected his family for his work, so that by the final pursuit across the ice, each has made the other as alone as himself. The creature’s claim that he “ought to be thy Adam” turns the novel’s question from what the creature is to what Victor owed him, and the answer the ending gives is that a maker who will not acknowledge what he has made is excluded, finally, from everything else.", "6 का एक हिस्सा: पूरी कृति के बारे में थीसिस, शुरू, बीच और अंत से प्रमाण, और एक जटिलता (कौन किसे बाहर करता है) जो आगे तक निभाई गई")}
`,
    cam: { target: [ST.whole, 2.8, 0], az: -6, el: 12, dist: 58 }, lit: 'ties', look: {}, scene: 'whole',
    fig: "पूरी कृति",
  },
  {
    kicker: "7.C", title: "रूब्रिक, पंक्ति-दर-पंक्ति", sub: `थीसिस ${R[0].max}, प्रमाण और commentary ${R[1].max}, sophistication ${R[2].max}`,
    body: `
      <p class="lede">हर निबंध इसी विश्लेषणात्मक रूब्रिक पर आँका जाता है: ${R.map(r => `${r.name.toLowerCase()} (0–${r.max})`).join(', ')}, कुल ${M.MAX} अंक। आकृति तीन नमूना निबंधों को एक पंक्ति और एक स्तर के हिसाब से आँकती है।</p>
      <p><b>पंक्ति A, थीसिस (0–1)।</b> ऐसी थीसिस के लिए एक अंक जो प्रश्न का उत्तर एक बचाव-योग्य व्याख्या से देती है। प्रश्न को दोहराने, पाठ का वर्णन करने, बिना दावे के सारांश देने, या ऐसी थीसिस के लिए कोई अंक नहीं जो प्रश्न का उत्तर नहीं देती। वह उत्तर में कहीं भी हो सकती है और line of reasoning का पूर्वावलोकन देना ज़रूरी नहीं; निबंध का बाकी हिस्सा उसका समर्थन न भी करे, फिर भी उसे अंक मिलता है।</p>
      <p><b>पंक्ति B, प्रमाण और commentary (0–4)।</b> अंक का केंद्र:</p>
      <table class="data"><tr><th></th><th>प्रमाण</th><th>commentary</th></tr>${M.EC.map(ecRow).join('')}</table>
      <ul>
        <li>प्रश्न 1 और 2 में, 3 अंक के लिए यह भी ज़रूरी है कि कम से कम एक साहित्यिक तत्व या तकनीक अर्थ में कैसे योगदान देती है यह समझाया जाए, और 4 अंक के लिए कि कई तकनीकें कैसे देती हैं (एक ही तकनीक के बार-बार आए उदाहरण भी गिने जाते हैं, अगर हर एक अर्थ में कुछ जोड़ता हो)।</li>
        <li>प्रश्न 3 में, 4 अंक के लिए पूरी कृति की व्याख्या को संबोधित करना ज़रूरी है।</li>
        <li>जो गलतियाँ संप्रेषण में बाधा डालती हैं, वे इस पंक्ति को 3 पर सीमित कर देती हैं।</li>
      </ul>
      <p>Gatsby के अंत पर वही दावा हर स्तर पर (Atlas के लिए लिखा गया):</p>
      <ol start="1">
        <li>“Nick says they are like boats against the current. This is a simile. It shows the theme of the American Dream.” <span style="color: var(--muted)">सामान्य; तकनीक का नाम लिया गया है, समझाया नहीं गया।</span></li>
        <li>“Nick compares people to ‘boats against the current,’ which shows that they are struggling. Gatsby also struggles to win Daisy back.” <span style="color: var(--muted)">ठोस, आंशिक रूप से समझाया गया, पर दूसरी बात पहली से नहीं उपजती।</span></li>
        <li>क्रम में रखे दावे (बिंब, फिर Gatsby का सपना, फिर Nick का “we”), हर एक एक उद्धरण के साथ, पर उनमें से कुछ ही समझाए गए।</li>
        <li>“The passive ‘borne back’ takes the oars out of the rowers’ hands, so effort and failure happen in the same sentence; Gatsby’s dream, Nick has just told us, was ‘already behind him.’” <span style="color: var(--muted)">हर उद्धरण समझाया गया, और हर कदम अगले की ओर ले जाता है।</span></li>
      </ol>
      <p>आकृति में निबंध: ${M.ESSAYS.map(e => `${e.name}, ${M.total(e)} (${e.s.join(' + ')})`).join('; ')}।</p>
`,
    cam: { target: [ST.rubric - 3.4, 3.2, 0], az: -4, el: 8, dist: 50 }, lit: 'rec', look: {}, scene: 'rubric',
    fig: "छह अंक, तीन पंक्तियाँ",
  },
  {
    kicker: "7.C", title: "Sophistication", sub: "जटिलता के लिए एक अंक, जो तर्क का हिस्सा हो",
    body: `
      <p class="lede">The sixth point goes to a response that demonstrates sophistication of thought or develops a complex literary argument. More sophisticated arguments may place an interpretation in a broader context, discuss alternative interpretations, or use relevant analogies.</p>
      ${prose([M.HOUR_END], `${SRC.hour}, अंतिम वाक्य`)}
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
    fig: "छठा अंक",
  },
];

const ph = s => M.CLOCK[M.phaseAt(M.clockMin(M.U(s, 'clock')))];
const ess = s => M.ESSAYS[M.essayAt(s).k];

export const PLATES = {
  text: { text: "पाठ: वह कविता, कहानी या उपन्यास जिसके बारे में तर्क दिया जा रहा है। हर दावे को इसी पर टिकना होता है।", facts: () => [["निबंध में", "आपको दिया गया अंश, या आपकी चुनी हुई कृति"]] },
  passage: { text: "Dickinson की कविता, उसकी पंक्तियाँ पट्टियों के रूप में। चिह्नित पंक्तियाँ वे ब्योरे हैं जिनसे दावे बनते हैं।", facts: () => [['lines', `${M.CHARIOT.filter(Boolean).length}`], ['marked', M.CHARIOT_EV.map(i => `line ${M.CHARIOT.slice(0, i + 1).filter(Boolean).length}`).join(', ')]] },
  evidence: { text: 'Evidence: specific details quoted or described from the text.', facts: s => [['now', M.archU(M.U(s, 'arch')).ev < 1 ? "पाठ से लिए जाते हुए" : "अपनी जगह पर"]] },
  claims: { text: 'Claims: statements that require defense with evidence from the text. Each supports the thesis.', facts: () => [] },
  bare: { text: "अच्छे प्रमाण पर टिका दावा, पर commentary नहीं। कुछ नहीं समझाता कि प्रमाण उसका समर्थन कैसे करता है, इसलिए वह टिकता नहीं।", facts: () => [['rubric', "सारांश-रूप प्रमाण को 4 में से 1 अंक"]] },
  commentary: { text: 'Commentary: explains the logical relationship between each piece of evidence and the claim, and between the claims and the thesis.', facts: () => [] },
  thesis: { text: 'The thesis: a defensible interpretation the whole essay defends.', facts: () => [['rubric', `पंक्ति A, 0–${R[0].max}`]] },
  poem: { text: "Dickinson की कविता: चिह्नित पंक्तियाँ वे ब्योरे हैं जो मिलकर एक दावा बनाते हैं।", facts: () => [['published', '1890'], ['marked', "“kindly stopped,” “knew no haste,” “civility,” “A swelling of the ground”"]] },
  summary: { text: "सारांश क्रम से दोबारा सुनाता है। हर वाक्य सच है, इसलिए किसी का बचाव नहीं करना पड़ता।", facts: () => [['earns', "थीसिस का अंक नहीं; प्रमाण और commentary के लिए अधिकतम 1"]] },
  claimc: { text: "दावा केवल वही ब्योरे जुटाता है जो मायने रखते हैं और कहता है कि वे मिलकर क्या अर्थ देते हैं।", facts: () => [['test', "क्या कोई पाठक कह सकता है “prove it”?"]] },
  sonnet: { text: "Sonnet 130: बारह पंक्तियाँ जो आम तुलनाओं को ठुकराती हैं (लाल), और अंतिम युग्म जो उन्हें प्रशंसा में बदल देता है (नीला)।", facts: () => [['lines', `${M.S130.length}`]] },
  fact: { text: "पाठ के बारे में एक तथ्य। सच है, इसलिए बचाव करने को कुछ नहीं।", facts: () => [["थीसिस का अंक", 'no']] },
  taste: { text: "एक पसंद। कविता की कोई पंक्ति इसकी पुष्टि या खंडन नहीं कर सकती।", facts: () => [["थीसिस का अंक", 'no']] },
  wrong: { text: "ऐसा पाठ जिसका पाठ्य खंडन करता है: युग्म प्रेमिका को “rare” घोषित करता है।", facts: () => [["थीसिस का अंक", "नहीं: बचाव-योग्य नहीं"]] },
  interp: { text: "एक बचाव-योग्य व्याख्या: पाठ उसके लिए प्रमाण देता है, फिर भी कोई पाठक बहस कर सकता है।", facts: () => [["थीसिस का अंक", 'yes']] },
  araby: { text: "Joyce का अंश, उसकी पंक्तियाँ पट्टियों के रूप में; उद्धृत वाक्यांश चिह्नित हैं।", facts: () => [['marked', "“the flaring streets,” “my chalice,” “strange prayers”"]] },
  sclaim: { text: "दावा, एक विषय-वाक्य (topic sentence) के रूप में: यह अनुच्छेद क्या साबित करेगा, और थीसिस की कैसे सेवा करता है।", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'claim').length}`]] },
  sev: { text: "प्रमाण: लेखक के वाक्यों में पिरोए गए छोटे उद्धरण।", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'evidence').length}`]] },
  scom: { text: "Commentary: प्रमाण का क्या अर्थ है और दावे के लिए वह क्यों मायने रखता है।", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'commentary').length}`]] },
  hour: { text: "Chopin का अंश। लाल: वे पंक्तियाँ जिन पर पहला पाठ टिका है; नीला: वह पंक्ति जो उसका विरोध करती है।", facts: () => [["विरोध करने वाली पंक्ति", "“She knew that she would weep again”"]] },
  reading: { text: "व्याख्या, पहले बनाई गई, फिर पलटी गई जब प्रमाण ने उसका साथ नहीं दिया।", facts: s => [['now', M.READINGS[M.loopU(M.U(s, 'loop')).turn < 0.5 ? 0 : 1]]] },
  looping: { text: "प्रमाण एक पाठ सुझाता है (लाल); वह पाठ पाठक को और प्रमाण के लिए लौटाता है (नीला)।", facts: () => [] },
  listthesis: { text: "तकनीकों की सूची: तीन आधार जो कहीं नहीं ले जाते।", facts: () => [['thesis', M.THESES.list.t]] },
  linethesis: { text: "ऐसी थीसिस जो line of reasoning का पूर्वावलोकन देती है: हर हिस्सा अगले तक ले जाता है।", facts: () => [['thesis', M.THESES.line.t]] },
  story: { text: "“Young Goodman Brown,” गाँव से जंगल और वापस, फिर उसका बाकी जीवन।", facts: () => [['published', '1835']] },
  claims3: { text: "तीन दावे, ऐसे क्रम में जो मायने रखता है, हर एक अपने प्रमाण के साथ।", facts: () => M.PATH.map((p, i) => [`claim ${i + 1}`, p.claim]) },
  ygbthesis: { text: "वह थीसिस जिसका तीनों दावे बचाव करते हैं।", facts: () => [['thesis', M.THESIS_YGB]] },
  route: { text: "Line of reasoning: वह commentary जो पाठक को हर दावे से अगले तक और थीसिस तक ले जाती है।", facts: () => [] },
  source: { text: "The Great Gatsby का अंतिम पृष्ठ; चिह्नित पंक्तियाँ अंतिम वाक्य हैं।", facts: () => [['published', '1925']] },
  dropped: { text: "अकेला टपकाया गया उद्धरण: पाठक को अंदाज़ा लगाना पड़ता है कि वह यहाँ क्यों है।", facts: () => [['fix', "भूमिका बाँधें, वाक्यांश उद्धृत करें, समझाएँ"]] },
  embedded: { text: "लेखक के वाक्य में पिरोया उद्धरण: दोनों ओर भूमिका और commentary (नीला)।", facts: () => [['example', "the rowers who “beat on” are “borne back ceaselessly”"]] },
  uses: { text: 'Six purposes for evidence.', facts: s => { const u = M.USES[M.useAt(s)]; return [['now', u.key], ['', u.how]]; } },
  coord: { text: "Coordination: बराबर वज़न के दो उपवाक्य, संतुलित (and, but, or, अर्धविराम)।", facts: () => [['example', M.COORD.join(' ')]] },
  subord: { text: "Subordination: एक उपवाक्य दूसरे पर निर्भर है; मुख्य उपवाक्य ज़ोर वहन करता है।", facts: () => [['example', `${M.SUBORD.sub} ${M.SUBORD.main}.`]] },
  trans: { text: "अनुच्छेदों के बीच संक्रमण संबंध को नाम देते हैं: विरोध, कारण, जोड़, रियायत।", facts: () => [['shown', M.TRANS.join(' · ')]] },
  punct: { text: 'Punctuation shows how the parts of a sentence relate.', facts: () => M.PUNCT.map(p => [`${p.name} ${p.mark}`, p.does]) },
  read: { text: "प्रश्न पढ़ें, फिर पाठ, हो सके तो दो बार, और प्रश्न के जटिल पहलू के लिए टिप्पणियाँ करते चलें।", facts: () => [['minutes', `${mins('read')}`]] },
  plan: { text: "थीसिस और दावों का क्रम तैयार करें; उन्हें पाठ से जाँचें।", facts: () => [['minutes', `${mins('plan')}`]] },
  write: { text: "लिखें: थीसिस के साथ शुरुआत, और दावा, प्रमाण व commentary वाले मुख्य अनुच्छेद।", facts: () => [['minutes', `${mins('write')}`]] },
  revise: { text: "दोबारा पढ़ें: अगर निबंध को बेहतर थीसिस मिल गई तो उसे सुधारें, और हर वह वाक्य भी जिस पर पाठक अटकेगा।", facts: () => [['minutes', `${mins('revise')}`]] },
  hand: { text: `हर निबंध के लिए सुझाए गए ${E.per} मिनट का एक सुझाया बँटवारा।`, facts: s => [['now', ph(s).name], ['minute', `${Math.floor(M.clockMin(M.U(s, 'clock')))} of ${M.CLOCK_MIN}`]] },
  eveline: { text: "“Eveline” की शुरुआत; चिह्नित पंक्तियाँ अंश की जटिलता वहन करती हैं।", facts: () => [['published', '1914'], ["यहाँ शब्द", `${M.EVELINE.join(' ').split(/\s+/).length}`], ["परीक्षा में", `${M.LEN.prose[0]}–${M.LEN.prose[1]}`]] },
  fixedp: { text: "स्थिर शब्दावली, गद्य कथा के हर प्रश्न में वही।", facts: () => [['verb', "analyze how"]] },
  variablep: { text: "जो हर साल बदलता है: लेखक और पाठ, अंश किस बारे में है, और विश्लेषण के लिए जटिल पहलू।", facts: () => [["पहले पढ़ें", "अंतिम कोष्ठक: वही प्रश्न है"]] },
  novel: { text: "Frankenstein, पहले पृष्ठ से अंतिम तक: प्र.3 पूरी कृति के बारे में पूछता है।", facts: () => [['published', '1818']] },
  episodes: { text: "पूरी कृति से चुने गए क्षण, हर एक एक प्रमाण।", facts: () => M.WHOLE.map(w => [w.name, w.ev]) },
  plot: { text: "सारांश कथानक को घटना-दर-घटना चलाता है और कोई तर्क नहीं देता। “Do not merely summarize the plot.”", facts: () => [['rubric', "कथात्मक वर्णन को 4 में से 1 अंक"]] },
  wthesis: { text: "वह व्याख्या जिसमें ये क्षण मिलकर बदल जाते हैं।", facts: () => [["इसके लिए ज़रूरी", "प्र.3 में प्रमाण और commentary का चौथा अंक"]] },
  ties: { text: "Commentary जो हर क्षण को पूरी कृति की व्याख्या से जोड़ती है।", facts: () => [['moments', `${M.WHOLE.length}`]] },
  essay: { text: "तीन नमूना निबंध, एक-एक करके आँके गए।", facts: s => { const e = ess(s); return [['essay', e.name], ['score', `${M.total(e)} of ${M.MAX}`], ['rows', e.s.join(' + ')]]; } },
  rthesis: { text: "पंक्ति A: एक बचाव-योग्य थीसिस जो प्रश्न का उत्तर देती है।", facts: s => [['max', `${R[0].max}`], ["यह निबंध", `${ess(s).s[0]}`]] },
  rec: { text: "पंक्ति B: प्रमाण और commentary, चार स्तर।", facts: s => { const n = ess(s).s[1]; return [['max', `${R[1].max}`], ["यह निबंध", `${n}`], ['evidence', M.EC[n].ev], ['commentary', M.EC[n].com || '—']]; } },
  rsoph: { text: "पंक्ति C: विचार की परिष्कृतता (sophistication) या जटिल साहित्यिक तर्क, तर्क के हिस्से के रूप में।", facts: s => [['max', `${R[2].max}`], ["यह निबंध", `${ess(s).s[2]}`], ['ways', M.SOPH.join('; ')]] },
};
