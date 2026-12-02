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
  chariot: 'Emily Dickinson, “Because I could not stop for Death” (published as “The Chariot” in Poems, 1890)',
  s130: 'William Shakespeare, Sonnet 130 (Shake-speares Sonnets, 1609)',
  s73: 'William Shakespeare, Sonnet 73 (Shake-speares Sonnets, 1609)',
  araby: 'James Joyce, “Araby,” Dubliners (1914)',
  hour: 'Kate Chopin, “The Story of an Hour” (1894)',
  eveline: 'James Joyce, “Eveline,” Dubliners (1914)',
  hamlet: 'William Shakespeare, Hamlet, Act 1, scene 2 (c. 1600)',
  ygb: 'Nathaniel Hawthorne, “Young Goodman Brown” (1835)',
  gatsby: 'F. Scott Fitzgerald, The Great Gatsby (1925), the last page',
  frank: 'Mary Shelley, Frankenstein (1818)',
  jane: 'Charlotte Brontë, Jane Eyre (1847)',
  fly: 'Emily Dickinson, “I heard a fly buzz when I died” (Poems, Third Series, 1896)',
};
const FLY = ['I willed my keepsakes, signed away', 'What portion of me I', 'Could make assignable, — and then', 'There interposed a fly,', '',
  'With blue, uncertain, stumbling buzz,', 'Between the light and me;', 'And then the windows failed, and then', 'I could not see to see.'];
const HAMLET = ['How weary, stale, flat, and unprofitable', 'Seem to me all the uses of this world!', 'Fie on’t! Oh fie! ’tis an unweeded garden', 'That grows to seed; things rank and gross in nature', 'Possess it merely.'];
const GATSBY = ['Gatsby believed in the green light, the orgiastic future that year by year recedes before us. It eluded us then, but that’s no matter—tomorrow we will run faster, stretch out our arms further … And one fine morning—', 'So we beat on, boats against the current, borne back ceaselessly into the past.'];
const ecRow = l => `<tr><td>${l.n}</td><td>${l.ev}</td><td>${l.com || '—'}</td></tr>`;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Literary argument', sub: 'thesis, evidence, commentary and the three essays',
    body: `
      <p class="lede">Every other chapter of this book teaches you to notice how a text works. This one teaches you to prove it: to turn what you notice into an argument a reader has to take seriously.</p>
      <p>The CED calls the idea <b>literary argumentation</b>: readers establish and communicate their interpretations of literature through arguments supported by textual evidence. The figure draws one as a building. The ground is the text. Details quoted from it are the <b>evidence</b> (red blocks). On the evidence stand <b>claims</b>, each a pillar, and on the claims rests the <b>thesis</b>, the interpretation the whole essay defends. What holds a pillar to its blocks is <b>commentary</b> (blue): the sentences that explain how each detail supports the claim. The third pillar stands on good evidence with no commentary, and it wobbles; so does everything resting on it.</p>
      <p>The skills: write a paragraph with a claim and its evidence, a defensible thesis, commentary that ties evidence, reasoning and thesis together, relevant and sufficient evidence, and control of the elements of composition.</p>
      <p>On the exam this is ${E.lan[0]}–${E.lan[1]}% of the ${E.mcq} multiple-choice questions (which claim a passage best supports, which quotation best defends a reading, how a revision would strengthen a sentence) and all of Section II: ${E.frq} essays in ${E.frqMin} minutes, worth ${E.frqW}% of the score, each scored out of ${E.points}. The chapter ends with each essay in turn and the rubric that scores them.</p>`,
    cam: { target: [ST.arch - 3.0, 3.4, 0], az: -10, el: 12, dist: 68 }, lit: 'commentary', look: {}, scene: 'arch',
    fig: 'An argument, built on a text',
  },
  {
    kicker: '7.A', title: 'Claim, not summary', sub: 'details that, in combination, require a defense',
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
    fig: 'Retelling, and arguing',
  },
  {
    kicker: '7.B', title: 'A defensible interpretation', sub: 'not a fact, not a taste, not a misreading',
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
    fig: 'Four statements, tested',
  },
  {
    kicker: '7.A', title: 'The paragraph', sub: 'a claim, the evidence, and commentary that links them',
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
    fig: 'A paragraph, sentence by sentence',
  },
  {
    kicker: '7.D', title: 'Evidence and interpretation, back and forth', sub: 'a recursive process; and revising when the text resists',
    body: `
      <p class="lede">You do not find the thesis first and then hunt for quotations, or collect quotations and then see what they add up to. Good readers do both, over and over.</p>
      ${prose(M.HOUR, SRC.hour)}
      <p>Mrs. Mallard has just been told that her husband is dead. Read the first paragraph alone and a reading forms fast: “free, free, free!” She does not mourn him; she is glad he is dead.</p>
      <p>Now the reading sends you back to the text for support (the blue tokens in the figure), and the text pushes back. “She knew that she would weep again when she saw the kind, tender hands folded in death.” Those hands were kind; the face “had never looked save with love upon her.” Glad he is dead does not survive that sentence.</p>
      <p>Textual evidence may require revision of an interpretation and a line of reasoning when it does not sufficiently support them. The revision is not a retreat; it is a better claim:</p>
      ${essay('Louise Mallard grieves for a husband who loved her and still feels the hour as a release, because what she is freed from is not his cruelty but any will “bending hers,” however kind.')}
      <p>“And yet she had loved him—sometimes” now supports the revised reading, where it only confused the first one. That is the sign you have revised well: evidence that seemed to be against you starts to work for you.</p>
      <p><b>In the exam room.</b> Annotate first, draft a working thesis, then test it against the passage before you write. If a key detail will not fit, change the thesis, not the detail.</p>`,
    cam: { target: [ST.loop - 1.7, 3.4, 0], az: -4, el: 8, dist: 50 }, lit: 'reading', look: {}, scene: 'loop',
    fig: 'Reading and rereading',
  },
  {
    kicker: '7.B', title: 'The thesis', sub: 'a claim that may preview a line of reasoning, not a list of devices',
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
    fig: 'A list, and a line of reasoning',
  },
  {
    kicker: '7.C', title: 'Line of reasoning', sub: 'a sequence of claims, joined by commentary',
    body: `
      <p class="lede">A line of reasoning is the logical sequence of claims that work together to defend the thesis. It is communicated through commentary that explains how each claim and its evidence relate to the thesis.</p>
      ${prose(['“Then God bless you!” said Faith, with the pink ribbons; “and may you find all well when you come back.”'], `${SRC.ygb}, the opening`)}
      ${prose(['“My Faith is gone!” cried he, after one stupefied moment. “There is no good on earth; and sin is but a name. Come, devil; for to thee is this world given.”'], `${SRC.ygb}, in the forest`)}
      ${prose(['And when he had lived long, and was borne to his grave a hoary corpse, followed by Faith, an aged woman, and children and grandchildren, a goodly procession, besides neighbors not a few, they carved no hopeful verse upon his tombstone, for his dying hour was gloom.'], `${SRC.ygb}, the last sentence`)}
      <p><b>Thesis:</b> ${M.THESIS_YGB}</p>
      <ol>${M.PATH.map(p => `<li>${p.claim} <span style="color: var(--muted)">(${p.at}: ${p.ev})</span></li>`).join('')}</ol>
      <p>Each claim needs the one before it. The first sets up the double meaning of “Faith”; the second uses it, since the ribbon is both a wife’s and a belief’s; the third follows the loss through the rest of his life. Rearrange them and the essay stops making sense, which is the test of a line of reasoning: the order is part of the argument.</p>
      <p>The figure draws the line as a path (blue) through the three claims to the thesis, with the reader walking it. Commentary is the path. Transitions such as “Because,” “Once,” “Even so” and “By the end” name each step out loud.</p>
      <p><b>The rubric’s word for its absence:</b> a response that makes one point well, or several unconnected ones, has “no line of reasoning,” and cannot score above 2 of the 4 evidence and commentary points.</p>`,
    cam: { target: [ST.path + 0.6, 2.4, 0], az: -10, el: 18, dist: 52 }, lit: 'route', look: {}, scene: 'path',
    fig: 'A path through three claims',
  },
  {
    kicker: '7.D', title: 'Selecting and embedding evidence', sub: 'short quotations, set in your own sentences, chosen for a purpose',
    body: `
      <p class="lede">Writers use evidence strategically and purposefully: to illustrate, clarify, exemplify, associate, amplify, or qualify a point.</p>
      ${prose(GATSBY, SRC.gatsby)}
      <ul>${M.USES.map(u => `<li><b>${u.key[0].toUpperCase()}${u.key.slice(1)}</b>: evidence that ${u.how}.</li>`).join('')}</ul>
      <p>On the last sentence of Gatsby: to <i>qualify</i> the claim that the ending is hopeless, quote “we beat on”: the effort is still there. To <i>associate</i>, link “borne back ceaselessly into the past” to the green light “that year by year recedes before us”: both move the goal behind the striver.</p>
      <p><b>Dropped in, or embedded.</b> A quotation set down as its own sentence, with nothing before or after it, leaves the reader to do the explaining (top of the figure). Embed it instead: lead in with your own words, quote only the phrase that matters, and keep going with the commentary.</p>
      ${essay('Even the novel’s last image refuses to let effort and failure come apart: the rowers who “beat on” are, in the same breath, “borne back ceaselessly into the past.”')}
      <ul>
        <li>Quote words and phrases, not whole paragraphs; a quotation of more than a line or two is usually a summary in disguise.</li>
        <li>Quote exactly. Use brackets to change a word so the sentence reads, and an ellipsis (…) for words left out.</li>
        <li>On Question 3, where there is no passage, evidence is specific detail from memory: a named scene, an object, a turning point, a remembered phrase. Paraphrase precisely rather than misquote.</li>
      </ul>`,
    cam: { target: [ST.embed - 2.1, 3.2, 0], az: -4, el: 8, dist: 51 }, lit: 'embedded', look: {}, scene: 'embed',
    fig: 'A quotation, embedded',
  },
  {
    kicker: '7.C', title: 'Commentary', sub: 'how and why the evidence supports the claim; and how much evidence is enough',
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
    fig: 'A claim with no commentary',
  },
  {
    kicker: '7.E', title: 'Coherence', sub: 'transitions, coordination and subordination',
    body: `
      <p class="lede">Coherence happens at every level: in a sentence, one clause links logically to the next; in a paragraph, one sentence to the next; in an essay, one paragraph to the next.</p>
      ${prose(['I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed. Everywhere I see bliss, from which I alone am irrevocably excluded. I was benevolent and good; misery made me a fiend.'], `${SRC.frank}: the creature to Victor`)}
      <p>Writers achieve coherence by arranging reasons, evidence and ideas in a logical order, and by signaling the relationships with transitions, repetition, synonyms, pronoun reference or parallel structure. <b>Transitional elements</b> (words, phrases, clauses, even whole sentences or paragraphs) show how one idea relates to the next: addition (<i>moreover</i>), contrast (<i>yet</i>, <i>however</i>), cause (<i>because</i>, <i>as a result</i>), concession (<i>although</i>), example (<i>for instance</i>).</p>
      <p>Inside a sentence, the choice is between <b>coordination</b> and <b>subordination</b>:</p>
      <ul>
        <li><b>Coordination</b> gives two ideas equal weight (<i>and</i>, <i>but</i>, <i>or</i>, a semicolon). The creature’s “I was benevolent and good; misery made me a fiend” balances two whole clauses, as if his two selves weighed the same: the balance on the left of the figure.</li>
        <li><b>Subordination</b> makes one idea depend on another (<i>although</i>, <i>because</i>, <i>when</i>, <i>which</i>). “Although the creature asks only for justice, Victor refuses him” hangs the plea from the refusal, so the sentence stresses the refusal. Swap them (“Although Victor refuses him, the creature asks only for justice”) and the stress moves.</li>
      </ul>
      <p>In an essay, that choice is an argument: put the idea you want to stress in the main clause. On the exam, revision questions ask which version of a sentence best shows the relationship between two ideas; read the conjunctions first.</p>`,
    cam: { target: [ST.cohere + 0.9, 2.2, 0], az: -6, el: 10, dist: 72 }, lit: 'subord', look: {}, scene: 'cohere',
    fig: 'Balance, dependence, transition',
  },
  {
    kicker: '7.E', title: 'Grammar, punctuation, attribution', sub: 'conventions that let the interpretation come through',
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions let a writer communicate an interpretation clearly. The rubric’s line: writing whose errors interfere with communication cannot earn the fourth evidence and commentary point.</p>
      ${prose(['“I am no bird; and no net ensnares me; I am a free human being with an independent will, which I now exert to leave you.”'], `${SRC.jane}: Jane to Rochester`)}
      <p><b>Punctuation conveys relationships</b> between the parts of a sentence. Jane’s semicolons set three claims side by side as equals, and the last clause, “which I now exert to leave you,” turns the abstract will into an act. The figure’s three joints:</p>
      <ul>${M.PUNCT.map(p => `<li><b>${p.name[0].toUpperCase()}${p.name.slice(1)}</b> (${p.mark}): ${p.does}.</li>`).join('')}</ul>
      <p><b>Words.</b> Writers choose words that make the interpretation clear. Prefer the precise verb (“undercuts,” “complicates,” “withholds”) to “shows”; name the effect (“the semicolons give each refusal equal force”) rather than the feeling (“this is powerful”). Present tense for what happens in a text: Jane <i>refuses</i>, Gatsby <i>believes</i>.</p>
      <p><b>Attribution.</b> Writers must acknowledge the words, ideas and texts of others through attribution, citation or reference. In a timed essay that means quotation marks around every quoted phrase, the author’s name and the title (a novel’s or play’s underlined, a poem’s or story’s in quotation marks), and line numbers for poetry when they help: “the ‘yellow leaves’ (line 2).” No particular citation style, such as MLA, is expected in the timed essays, but use one in papers you revise for class.</p>
      <p>On the exam, readers reward clarity, not ornament: the sophistication guidelines name “complicated or complex sentences or language that is ineffective” among the things that do not earn the point.</p>`,
    cam: { target: [ST.cohere + 22.6, 2.8, 0], az: -6, el: 8, dist: 26 }, lit: 'punct', look: {}, scene: 'cohere',
    fig: 'Three joints between clauses',
  },
  {
    kicker: '7.B', title: 'Question 1: poetry analysis', sub: 'a poem of 100 to 400 words, and forty minutes',
    body: `
      <p class="lede">Question 1 gives a poem of about ${M.LEN.poem[0]} to ${M.LEN.poem[1]} words and asks how the poet uses poetic elements and techniques to develop something complex in it.</p>
      <p>The stable wording, with the bracketed parts changing each year: <i>In [poet’s] poem [title], published in [date], the speaker [what is addressed]. Read the poem carefully. Then, in a well-written essay, analyze how [poet] uses [poetic or literary] elements and techniques to [convey/portray/develop a complex aspect of the poem].</i> The last bracket is the question; underline it.</p>
      <p>A practice prompt written for Atlas: <i>In Shakespeare’s Sonnet 73, published in 1609, the speaker addresses a beloved while reflecting on his own aging. Read the poem carefully. Then, in a well-written essay, analyze how Shakespeare uses poetic elements and techniques to convey the speaker’s complex understanding of how time shapes love.</i></p>
      ${poem(M.S73, SRC.s73)}
      <p>Sonnet 73 is ${M.words(M.S73)} words, near the short end. A suggested ${M.CLOCK_MIN}-minute plan (the figure): ${M.CLOCK.map(c => `${c.name}, ${c.min}`).join('; ')} minutes. Spend the reading time on the turns (here the three images, each shorter than the last: a season, a day, a dying fire) and on the couplet.</p>
      <p>Three excerpts, written for Atlas, at three scores:</p>
      ${essay('Sonnet 73 is about getting old. Shakespeare uses metaphors, imagery and a couplet. He says he is like autumn and like a fire. This shows he is old and will die soon.', 'about a 1: no defensible thesis (it describes the poem); general evidence, devices named but not explained')}
      ${essay('In Sonnet 73, the speaker believes that his aging makes his beloved love him more. He compares himself to a tree with “yellow leaves, or none, or few,” which shows that he is getting older. He also compares himself to twilight and to a fire that is going out. In the end the beloved’s love is “more strong.”', 'about a 3: a defensible thesis (1) and some specific evidence, mostly summarized (2); no line of reasoning')}
      ${essay('Each of the sonnet’s images measures a shorter span than the last, the end of a year, then of a day, then of a fire, so that the speaker seems to age faster as the poem goes on. The fire is the cruelest: it lies on “the ashes of his youth,” “Consum’d with that which it was nourish’d by,” so the very thing that once kept him alive now smothers him. Against that acceleration the couplet sounds calm, but its certainty is suspect: “This thou perceiv’st” states as fact what the speaker can only hope, and the poem may be less a report of a stronger love than a plea for one.', 'part of a 6: a line of reasoning, commentary that explains how each image works, and a complexity (the couplet as plea) that is part of the argument')}
      <p>The exam does not ask you to label rhyme scheme, meter or form. If you mention them, say what they do: Sonnet 73’s three quatrains are the three shrinking images.</p>`,
    cam: { target: [ST.clock, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'read', look: {}, scene: 'clock',
    fig: 'Forty minutes',
  },
  {
    kicker: '7.B', title: 'Question 2: prose fiction analysis', sub: 'a passage of 600 to 800 words',
    body: `
      <p class="lede">Question 2 gives a passage of prose fiction of about ${M.LEN.prose[0]} to ${M.LEN.prose[1]} words, from a novel or a short story, and asks how the author uses literary elements and techniques to develop a complex aspect of it.</p>
      <p>The stable wording (the figure, red for what changes): <i>${M.PROMPT.map(p => p.t).join(' ')}.</i></p>
      <p>A practice prompt written for Atlas, on a shorter excerpt than the exam’s: <i>The following excerpt is from James Joyce’s short story “Eveline,” published in 1914. In this passage, a young woman sits at a window on the evening she means to leave home. Read the passage carefully. Then, in a well-written essay, analyze how Joyce uses literary elements and techniques to portray the complexity of Eveline’s relationship to the street she has grown up on.</i></p>
      ${prose(M.EVELINE, SRC.eveline)}
      <p><b>Reading for the complexity.</b> The prompt has told you the passage is complex; your job is to find the two things in tension. Here: the evening “invade[s]” the avenue as if it were an enemy, yet she leans into the curtains and breathes their dust; the “new red houses” are “bright” and “shining,” yet they cost the children their field. She is attached to a place that is already disappearing.</p>
      <p><b>Prose asks for different evidence than poetry</b>: narration and point of view (whose words are “Everything changes”?), the order of events (memory interrupting the present), characterization through objects and habits, and the sentences themselves (“She was tired.” after two long ones).</p>
      ${essay('In this passage Eveline sits at the window and remembers her childhood. Joyce uses imagery and diction to show how she feels. She is tired and remembers playing in the field.', 'about a 1: a description, not a claim; mostly general evidence')}
      ${essay('Joyce shows that Eveline does not really want to leave. The “dusty cretonne” shows that her house is old. The new houses are “bright brick houses with shining roofs,” which are different from the old brown ones. This shows that things have changed since she was a child.', 'about a 3: a defensible thesis; specific evidence, explained only in part; the claims do not build')}
      ${essay('Joyce makes the street itself a record of loss: the “bright brick houses with shining roofs” are described in the language of progress, yet they stand on the field where the children played, so every improvement Eveline sees is also an erasure. Her stillness at the window—head against the curtains, breathing “dusty cretonne”—suggests that she has already begun to belong to the house rather than to the future she has planned.', 'part of a 5 or 6: specific evidence, each piece explained, building toward a reading of her paralysis')}`,
    cam: { target: [ST.prompt - 2.2, 3.8, 0], az: -4, el: 8, dist: 57 }, lit: 'variablep', look: {}, scene: 'prompt',
    fig: 'The stable prompt',
  },
  {
    kicker: '7.B', title: 'Question 3: literary argument', sub: 'a concept, a list of about forty works, and the work as a whole',
    body: `
      <p class="lede">Question 3 gives no passage. It names a literary concept or idea and a list of about ${M.LEN.works} works; you choose a work of fiction, from the list or your own reading, and argue how the concept contributes to an interpretation of the work as a whole.</p>
      <p>The stable wording: <i>[A lead that introduces a concept or idea.] Either from your own reading or from the list below, choose a work of fiction in which [some aspect of the lead is addressed]. Then, in a well-written essay, analyze how [that aspect] contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>A practice prompt written for Atlas: <i>Many works of literature feature a character who is shut out of a community he or she longs to join. Either from your own reading or from the list below, choose a work of fiction in which a character is excluded from a group or community. Then, in a well-written essay, analyze how the character’s exclusion contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>The list mixes novels and plays, older and recent, and changes every year; a list for this prompt might include <i>Frankenstein</i>, <i>Jane Eyre</i>, <i>Great Expectations</i>, <i>The Scarlet Letter</i>, <i>Invisible Man</i>, <i>Beloved</i>, <i>The Joy Luck Club</i> and <i>A Raisin in the Sun</i>. Know two or three works well enough in advance to use them for almost any concept: their characters, a handful of scenes, the ending, a few exact phrases.</p>
      ${prose(['I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed.'], SRC.frank)}
      <p><b>“The work as a whole”</b> is the phrase that separates Question 3 from a character sketch: the fourth evidence and commentary point requires it. In the figure, a summary walks the plot from event to event. An argument picks moments from across the whole work (the creation, the creature’s plea, the pursuit to the Arctic) and ties each to one interpretation.</p>
      ${essay('In Frankenstein, Victor makes a creature who becomes a monster. The creature is rejected by everyone he meets. He kills Victor’s brother and his wife. At the end, Victor chases him to the Arctic and dies.', 'about a 1: summary of the plot; no thesis')}
      ${essay('In Frankenstein, the creature is excluded by everyone, which makes him violent. When the De Lacey family sees him, Felix drives him out of the cottage, and after that he swears revenge. This shows how exclusion can change a person.', 'about a 3: a defensible thesis; one claim, some specific evidence; no line of reasoning across the work')}
      ${essay('Shelley makes exclusion the thread that ties creator to creature: Victor flees his creation in “breathless horror and disgust” in the same chapters in which he has neglected his family for his work, so that by the final pursuit across the ice, each has made the other as alone as himself. The creature’s claim that he “ought to be thy Adam” turns the novel’s question from what the creature is to what Victor owed him, and the answer the ending gives is that a maker who will not acknowledge what he has made is excluded, finally, from everything else.', 'part of a 6: a thesis about the whole work, evidence from beginning, middle and end, and a complexity (who excludes whom) carried through')}`,
    cam: { target: [ST.whole, 2.8, 0], az: -6, el: 12, dist: 58 }, lit: 'ties', look: {}, scene: 'whole',
    fig: 'The work as a whole',
  },
  {
    kicker: '7.C', title: 'The rubric, row by row', sub: `thesis ${R[0].max}, evidence and commentary ${R[1].max}, sophistication ${R[2].max}`,
    body: `
      <p class="lede">Each essay is scored on the same analytic rubric: ${R.map(r => `${r.name.toLowerCase()} (0–${r.max})`).join(', ')}, ${M.MAX} points in all. The figure scores three sample essays, a row and a level at a time.</p>
      <p><b>Row A, thesis (0–1).</b> One point for a thesis that responds to the prompt with a defensible interpretation. None for restating the prompt, describing the text, summarizing with no claim, or a thesis that does not answer the question. It may be anywhere in the response and need not preview a line of reasoning; it earns the point even if the rest of the essay fails to support it.</p>
      <p><b>Row B, evidence and commentary (0–4).</b> The heart of the score:</p>
      <table class="data"><tr><th></th><th>evidence</th><th>commentary</th></tr>${M.EC.map(ecRow).join('')}</table>
      <ul>
        <li>On Questions 1 and 2, the 3 also requires explaining how at least one literary element or technique contributes to meaning, and the 4 how multiple do (repeated instances of one technique count if each adds to the meaning).</li>
        <li>On Question 3, the 4 requires addressing the interpretation of the work as a whole.</li>
        <li>Errors that interfere with communication cap the row at 3.</li>
      </ul>
      <p>The same claim at each level, on the end of Gatsby (written for Atlas):</p>
      <ol start="1">
        <li>“Nick says they are like boats against the current. This is a simile. It shows the theme of the American Dream.” <span style="color: var(--muted)">General; the device is named, not explained.</span></li>
        <li>“Nick compares people to ‘boats against the current,’ which shows that they are struggling. Gatsby also struggles to win Daisy back.” <span style="color: var(--muted)">Specific, partly explained, but the second point does not grow from the first.</span></li>
        <li>Claims in order (the image, then Gatsby’s dream, then Nick’s “we”), each with a quotation, but only some of them explained.</li>
        <li>“The passive ‘borne back’ takes the oars out of the rowers’ hands, so effort and failure happen in the same sentence; Gatsby’s dream, Nick has just told us, was ‘already behind him.’” <span style="color: var(--muted)">Every quotation explained, and each step leads to the next.</span></li>
      </ol>
      <p>The essays in the figure: ${M.ESSAYS.map(e => `${e.name}, ${M.total(e)} (${e.s.join(' + ')})`).join('; ')}.</p>`,
    cam: { target: [ST.rubric - 3.4, 3.2, 0], az: -4, el: 8, dist: 50 }, lit: 'rec', look: {}, scene: 'rubric',
    fig: 'Six points, three rows',
  },
  {
    kicker: '7.C', title: 'Sophistication', sub: 'one point for complexity that is part of the argument',
    body: `
      <p class="lede">The sixth point goes to a response that demonstrates sophistication of thought or develops a complex literary argument. More sophisticated arguments may place an interpretation in a broader context, discuss alternative interpretations, or use relevant analogies.</p>
      ${prose([M.HOUR_END], `${SRC.hour}, the last sentence`)}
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
    fig: 'The sixth point',
  },
];

const ph = s => M.CLOCK[M.phaseAt(M.clockMin(M.U(s, 'clock')))];
const ess = s => M.ESSAYS[M.essayAt(s).k];

export const PLATES = {
  text: { text: 'The text: the poem, story or novel the argument is about. Every claim has to stand on it.', facts: () => [['in an essay', 'the passage you are given, or the work you chose']] },
  passage: { text: 'Dickinson’s poem, its lines as bars. The marked lines are the details the claims are built from.', facts: () => [['lines', `${M.CHARIOT.filter(Boolean).length}`], ['marked', M.CHARIOT_EV.map(i => `line ${M.CHARIOT.slice(0, i + 1).filter(Boolean).length}`).join(', ')]] },
  evidence: { text: 'Evidence: specific details quoted or described from the text.', facts: s => [['now', M.archU(M.U(s, 'arch')).ev < 1 ? 'being drawn from the text' : 'in place']] },
  claims: { text: 'Claims: statements that require defense with evidence from the text. Each supports the thesis.', facts: () => [] },
  bare: { text: 'A claim on good evidence with no commentary. Nothing explains how the evidence supports it, so it does not hold.', facts: () => [['rubric', 'summarized evidence earns 1 of 4']] },
  commentary: { text: 'Commentary: explains the logical relationship between each piece of evidence and the claim, and between the claims and the thesis.', facts: () => [] },
  thesis: { text: 'The thesis: a defensible interpretation the whole essay defends.', facts: () => [['rubric', `Row A, 0–${R[0].max}`]] },
  poem: { text: 'Dickinson’s poem: the marked lines are the details that combine into a claim.', facts: () => [['published', '1890'], ['marked', '“kindly stopped,” “knew no haste,” “civility,” “A swelling of the ground”']] },
  summary: { text: 'A summary retells, in order. Every sentence is true, so none needs defending.', facts: () => [['earns', 'no thesis point; at most 1 for evidence and commentary']] },
  claimc: { text: 'A claim gathers only the details that matter and says what they mean together.', facts: () => [['test', 'could a reader say “prove it”?']] },
  sonnet: { text: 'Sonnet 130: twelve lines refusing the usual comparisons (red), and the couplet that turns them into praise (blue).', facts: () => [['lines', `${M.S130.length}`]] },
  fact: { text: 'A fact about the text. True, and so there is nothing to defend.', facts: () => [['thesis point', 'no']] },
  taste: { text: 'A preference. No line of the poem can confirm or refute it.', facts: () => [['thesis point', 'no']] },
  wrong: { text: 'A reading the text contradicts: the couplet declares the mistress “rare.”', facts: () => [['thesis point', 'no: not defensible']] },
  interp: { text: 'A defensible interpretation: the text gives evidence for it, and a reader could still argue.', facts: () => [['thesis point', 'yes']] },
  araby: { text: 'Joyce’s passage, its lines as bars; the quoted phrases are marked.', facts: () => [['marked', '“the flaring streets,” “my chalice,” “strange prayers”']] },
  sclaim: { text: 'The claim, as a topic sentence: what this paragraph will prove, and how it serves the thesis.', facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'claim').length}`]] },
  sev: { text: 'Evidence: short quotations embedded in the writer’s sentences.', facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'evidence').length}`]] },
  scom: { text: 'Commentary: what the evidence means and why it matters to the claim.', facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'commentary').length}`]] },
  hour: { text: 'Chopin’s passage. Red: the lines the first reading rests on; blue: the line that resists it.', facts: () => [['resisting line', '“She knew that she would weep again”']] },
  reading: { text: 'The interpretation, first formed, then turned over when the evidence will not support it.', facts: s => [['now', M.READINGS[M.loopU(M.U(s, 'loop')).turn < 0.5 ? 0 : 1]]] },
  looping: { text: 'Evidence suggests a reading (red); the reading sends the reader back for more (blue).', facts: () => [] },
  listthesis: { text: 'A list of devices: three supports that do not lead anywhere.', facts: () => [['thesis', M.THESES.list.t]] },
  linethesis: { text: 'A thesis that previews a line of reasoning: each part leads to the next.', facts: () => [['thesis', M.THESES.line.t]] },
  story: { text: '“Young Goodman Brown,” from the village to the forest and back, then the rest of his life.', facts: () => [['published', '1835']] },
  claims3: { text: 'Three claims, in an order that matters, each with its own evidence.', facts: () => M.PATH.map((p, i) => [`claim ${i + 1}`, p.claim]) },
  ygbthesis: { text: 'The thesis the three claims defend.', facts: () => [['thesis', M.THESIS_YGB]] },
  route: { text: 'The line of reasoning: commentary that carries the reader from each claim to the next and to the thesis.', facts: () => [] },
  source: { text: 'The last page of The Great Gatsby; the marked lines are the final sentence.', facts: () => [['published', '1925']] },
  dropped: { text: 'A quotation dropped in on its own: the reader has to guess why it is there.', facts: () => [['fix', 'lead in, quote the phrase, explain']] },
  embedded: { text: 'A quotation embedded in the writer’s sentence: lead-in and commentary (blue) on either side.', facts: () => [['example', 'the rowers who “beat on” are “borne back ceaselessly”']] },
  uses: { text: 'Six purposes for evidence.', facts: s => { const u = M.USES[M.useAt(s)]; return [['now', u.key], ['', u.how]]; } },
  coord: { text: 'Coordination: two clauses of equal weight, balanced (and, but, or, a semicolon).', facts: () => [['example', M.COORD.join(' ')]] },
  subord: { text: 'Subordination: one clause depends on the other; the main clause carries the stress.', facts: () => [['example', `${M.SUBORD.sub} ${M.SUBORD.main}.`]] },
  trans: { text: 'Transitions between paragraphs name the relationship: contrast, cause, addition, concession.', facts: () => [['shown', M.TRANS.join(' · ')]] },
  punct: { text: 'Punctuation shows how the parts of a sentence relate.', facts: () => M.PUNCT.map(p => [`${p.name} ${p.mark}`, p.does]) },
  read: { text: 'Read the prompt, then the text, twice if you can, annotating for the prompt’s complex aspect.', facts: () => [['minutes', `${mins('read')}`]] },
  plan: { text: 'Draft the thesis and the order of claims; test them against the text.', facts: () => [['minutes', `${mins('plan')}`]] },
  write: { text: 'Write: an opening with the thesis, body paragraphs of claim, evidence and commentary.', facts: () => [['minutes', `${mins('write')}`]] },
  revise: { text: 'Reread: fix the thesis if the essay found a better one, and any sentence a reader would stumble on.', facts: () => [['minutes', `${mins('revise')}`]] },
  hand: { text: `A suggested split of the ${E.per} minutes recommended for each essay.`, facts: s => [['now', ph(s).name], ['minute', `${Math.floor(M.clockMin(M.U(s, 'clock')))} of ${M.CLOCK_MIN}`]] },
  eveline: { text: 'The opening of “Eveline”; the marked lines carry the passage’s complexity.', facts: () => [['published', '1914'], ['words here', `${M.EVELINE.join(' ').split(/\s+/).length}`], ['on the exam', `${M.LEN.prose[0]}–${M.LEN.prose[1]}`]] },
  fixedp: { text: 'The stable wording, the same on every prose fiction question.', facts: () => [['verb', 'analyze how']] },
  variablep: { text: 'What changes each year: the author and text, what the passage addresses, and the complex aspect to analyze.', facts: () => [['read first', 'the last bracket: it is the question']] },
  novel: { text: 'Frankenstein, from first page to last: Q3 asks about the work as a whole.', facts: () => [['published', '1818']] },
  episodes: { text: 'Moments chosen from across the whole work, each a piece of evidence.', facts: () => M.WHOLE.map(w => [w.name, w.ev]) },
  plot: { text: 'A summary walks the plot event by event and argues nothing. “Do not merely summarize the plot.”', facts: () => [['rubric', 'narrative description earns 1 of 4']] },
  wthesis: { text: 'The interpretation the moments add up to.', facts: () => [['needed for', 'the fourth evidence and commentary point on Q3']] },
  ties: { text: 'Commentary tying each moment to the interpretation of the whole.', facts: () => [['moments', `${M.WHOLE.length}`]] },
  essay: { text: 'Three sample essays, scored in turn.', facts: s => { const e = ess(s); return [['essay', e.name], ['score', `${M.total(e)} of ${M.MAX}`], ['rows', e.s.join(' + ')]]; } },
  rthesis: { text: 'Row A: a defensible thesis that responds to the prompt.', facts: s => [['max', `${R[0].max}`], ['this essay', `${ess(s).s[0]}`]] },
  rec: { text: 'Row B: evidence and commentary, four levels.', facts: s => { const n = ess(s).s[1]; return [['max', `${R[1].max}`], ['this essay', `${n}`], ['evidence', M.EC[n].ev], ['commentary', M.EC[n].com || '—']]; } },
  rsoph: { text: 'Row C: sophistication of thought or a complex literary argument, as part of the argument.', facts: s => [['max', `${R[2].max}`], ['this essay', `${ess(s).s[2]}`], ['ways', M.SOPH.join('; ')]] },
};
