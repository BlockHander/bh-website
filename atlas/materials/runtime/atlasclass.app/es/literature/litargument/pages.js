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
  hamlet: "William Shakespeare, Hamlet, acto 1, escena 2 (c. 1600)",
  ygb: "Nathaniel Hawthorne, “Young Goodman Brown” (1835)",
  gatsby: "F. Scott Fitzgerald, The Great Gatsby (1925), la última página",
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
    kicker: "Capítulo 6", title: "Argumento literario", sub: "tesis, evidencia, comentario y los tres ensayos",
    body: `
      <p class="lede">Every other chapter of this book teaches you to notice how a text works. This one teaches you to prove it: to turn what you notice into an argument a reader has to take seriously.</p>
      <p>The CED calls the idea <b>literary argumentation</b>: readers establish and communicate their interpretations of literature through arguments supported by textual evidence. The figure draws one as a building. The ground is the text. Details quoted from it are the <b>evidence</b> (red blocks). On the evidence stand <b>claims</b>, each a pillar, and on the claims rests the <b>thesis</b>, the interpretation the whole essay defends. What holds a pillar to its blocks is <b>commentary</b> (blue): the sentences that explain how each detail supports the claim. The third pillar stands on good evidence with no commentary, and it wobbles; so does everything resting on it.</p>
      <p>The skills: write a paragraph with a claim and its evidence, a defensible thesis, commentary that ties evidence, reasoning and thesis together, relevant and sufficient evidence, and control of the elements of composition.</p>
      <p>On the exam this is ${E.lan[0]}–${E.lan[1]}% of the ${E.mcq} multiple-choice questions (which claim a passage best supports, which quotation best defends a reading, how a revision would strengthen a sentence) and all of Section II: ${E.frq} essays in ${E.frqMin} minutes, worth ${E.frqW}% of the score, each scored out of ${E.points}. The chapter ends with each essay in turn and the rubric that scores them.</p>`,
    cam: { target: [ST.arch - 3.0, 3.4, 0], az: -10, el: 12, dist: 68 }, lit: 'commentary', look: {}, scene: 'arch',
    fig: "Un argumento, construido sobre un texto",
  },
  {
    kicker: "7.A", title: "Afirmación, no resumen", sub: "detalles que, en combinación, requieren una defensa",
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
    fig: "Contar de nuevo, y argumentar",
  },
  {
    kicker: "7.B", title: "Una interpretación defendible", sub: "no un hecho, no un gusto, no una lectura errónea",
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
    fig: "Cuatro enunciados, puestos a prueba",
  },
  {
    kicker: "7.A", title: "El párrafo", sub: "una afirmación, la evidencia y el comentario que los une",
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
    fig: "Un párrafo, oración por oración",
  },
  {
    kicker: "7.D", title: "Evidencia e interpretación, de ida y vuelta", sub: "un proceso recursivo; y revisar cuando el texto se resiste",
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
    fig: "Leer y releer",
  },
  {
    kicker: "7.B", title: "La tesis", sub: "una afirmación que puede anticipar una línea de razonamiento, no una lista de recursos",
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
    fig: "Una lista, y una línea de razonamiento",
  },
  {
    kicker: "7.C", title: "Línea de razonamiento", sub: "una secuencia de afirmaciones, unidas por comentario",
    body: `
      <p class="lede">A line of reasoning is the logical sequence of claims that work together to defend the thesis. It is communicated through commentary that explains how each claim and its evidence relate to the thesis.</p>
      ${prose(["“Then God bless you!” said Faith, with the pink ribbons; “and may you find all well when you come back.”"], `${SRC.ygb}, el inicio`)}
      ${prose(["“My Faith is gone!” cried he, after one stupefied moment. “There is no good on earth; and sin is but a name. Come, devil; for to thee is this world given.”"], `${SRC.ygb}, en el bosque`)}
      ${prose(["And when he had lived long, and was borne to his grave a hoary corpse, followed by Faith, an aged woman, and children and grandchildren, a goodly procession, besides neighbors not a few, they carved no hopeful verse upon his tombstone, for his dying hour was gloom."], `${SRC.ygb}, la última oración`)}
      <p><b>Thesis:</b> ${M.THESIS_YGB}</p>
      <ol>${M.PATH.map(p => `<li>${p.claim} <span style="color: var(--muted)">(${p.at}: ${p.ev})</span></li>`).join('')}</ol>
      <p>Each claim needs the one before it. The first sets up the double meaning of “Faith”; the second uses it, since the ribbon is both a wife’s and a belief’s; the third follows the loss through the rest of his life. Rearrange them and the essay stops making sense, which is the test of a line of reasoning: the order is part of the argument.</p>
      <p>The figure draws the line as a path (blue) through the three claims to the thesis, with the reader walking it. Commentary is the path. Transitions such as “Because,” “Once,” “Even so” and “By the end” name each step out loud.</p>
      <p><b>The rubric’s word for its absence:</b> a response that makes one point well, or several unconnected ones, has “no line of reasoning,” and cannot score above 2 of the 4 evidence and commentary points.</p>`,
    cam: { target: [ST.path + 0.6, 2.4, 0], az: -10, el: 18, dist: 52 }, lit: 'route', look: {}, scene: 'path',
    fig: "Un camino por tres afirmaciones",
  },
  {
    kicker: "7.D", title: "Elegir e integrar la evidencia", sub: "citas breves, integradas en tus propias oraciones y elegidas con un propósito",
    body: `
      <p class="lede">Writers use evidence strategically and purposefully: to illustrate, clarify, exemplify, associate, amplify, or qualify a point.</p>
      ${prose(GATSBY, SRC.gatsby)}
      <ul>${M.USES.map(u => `<li><b>${u.key[0].toUpperCase()}${u.key.slice(1)}</b>: evidencia que ${u.how}.</li>`).join('')}</ul>
      <p>On the last sentence of Gatsby: to <i>qualify</i> the claim that the ending is hopeless, quote “we beat on”: the effort is still there. To <i>associate</i>, link “borne back ceaselessly into the past” to the green light “that year by year recedes before us”: both move the goal behind the striver.</p>
      <p><b>Dropped in, or embedded.</b> A quotation set down as its own sentence, with nothing before or after it, leaves the reader to do the explaining (top of the figure). Embed it instead: lead in with your own words, quote only the phrase that matters, and keep going with the commentary.</p>
      ${essay("Even the novel’s last image refuses to let effort and failure come apart: the rowers who “beat on” are, in the same breath, “borne back ceaselessly into the past.”")}
      <ul>
        <li>Quote words and phrases, not whole paragraphs; a quotation of more than a line or two is usually a summary in disguise.</li>
        <li>Quote exactly. Use brackets to change a word so the sentence reads, and an ellipsis (…) for words left out.</li>
        <li>On Question 3, where there is no passage, evidence is specific detail from memory: a named scene, an object, a turning point, a remembered phrase. Paraphrase precisely rather than misquote.</li>
      </ul>`,
    cam: { target: [ST.embed - 2.1, 3.2, 0], az: -4, el: 8, dist: 51 }, lit: 'embedded', look: {}, scene: 'embed',
    fig: "Una cita, integrada",
  },
  {
    kicker: "7.C", title: "Comentario", sub: "cómo y por qué la evidencia respalda la afirmación; y cuánta evidencia basta",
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
    fig: "Una afirmación sin comentario",
  },
  {
    kicker: "7.E", title: "Coherencia", sub: "transiciones, coordinación y subordinación",
    body: `
      <p class="lede">Coherence happens at every level: in a sentence, one clause links logically to the next; in a paragraph, one sentence to the next; in an essay, one paragraph to the next.</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed. Everywhere I see bliss, from which I alone am irrevocably excluded. I was benevolent and good; misery made me a fiend."], `${SRC.frank}: la criatura a Victor`)}
      <p>Writers achieve coherence by arranging reasons, evidence and ideas in a logical order, and by signaling the relationships with transitions, repetition, synonyms, pronoun reference or parallel structure. <b>Transitional elements</b> (words, phrases, clauses, even whole sentences or paragraphs) show how one idea relates to the next: addition (<i>moreover</i>), contrast (<i>yet</i>, <i>however</i>), cause (<i>because</i>, <i>as a result</i>), concession (<i>although</i>), example (<i>for instance</i>).</p>
      <p>Inside a sentence, the choice is between <b>coordination</b> and <b>subordination</b>:</p>
      <ul>
        <li><b>Coordination</b> gives two ideas equal weight (<i>and</i>, <i>but</i>, <i>or</i>, a semicolon). The creature’s “I was benevolent and good; misery made me a fiend” balances two whole clauses, as if his two selves weighed the same: the balance on the left of the figure.</li>
        <li><b>Subordination</b> makes one idea depend on another (<i>although</i>, <i>because</i>, <i>when</i>, <i>which</i>). “Although the creature asks only for justice, Victor refuses him” hangs the plea from the refusal, so the sentence stresses the refusal. Swap them (“Although Victor refuses him, the creature asks only for justice”) and the stress moves.</li>
      </ul>
      <p>In an essay, that choice is an argument: put the idea you want to stress in the main clause. On the exam, revision questions ask which version of a sentence best shows the relationship between two ideas; read the conjunctions first.</p>`,
    cam: { target: [ST.cohere + 0.9, 2.2, 0], az: -6, el: 10, dist: 72 }, lit: 'subord', look: {}, scene: 'cohere',
    fig: "Equilibrio, dependencia, transición",
  },
  {
    kicker: "7.E", title: "Gramática, puntuación, atribución", sub: "convenciones que dejan pasar la interpretación",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions let a writer communicate an interpretation clearly. The rubric’s line: writing whose errors interfere with communication cannot earn the fourth evidence and commentary point.</p>
      ${prose(["“I am no bird; and no net ensnares me; I am a free human being with an independent will, which I now exert to leave you.”"], `${SRC.jane}: Jane a Rochester`)}
      <p><b>Punctuation conveys relationships</b> between the parts of a sentence. Jane’s semicolons set three claims side by side as equals, and the last clause, “which I now exert to leave you,” turns the abstract will into an act. The figure’s three joints:</p>
      <ul>${M.PUNCT.map(p => `<li><b>${p.name[0].toUpperCase()}${p.name.slice(1)}</b> (${p.mark}): ${p.does}.</li>`).join('')}</ul>
      <p><b>Words.</b> Writers choose words that make the interpretation clear. Prefer the precise verb (“undercuts,” “complicates,” “withholds”) to “shows”; name the effect (“the semicolons give each refusal equal force”) rather than the feeling (“this is powerful”). Present tense for what happens in a text: Jane <i>refuses</i>, Gatsby <i>believes</i>.</p>
      <p><b>Attribution.</b> Writers must acknowledge the words, ideas and texts of others through attribution, citation or reference. In a timed essay that means quotation marks around every quoted phrase, the author’s name and the title (a novel’s or play’s underlined, a poem’s or story’s in quotation marks), and line numbers for poetry when they help: “the ‘yellow leaves’ (line 2).” No particular citation style, such as MLA, is expected in the timed essays, but use one in papers you revise for class.</p>
      <p>On the exam, readers reward clarity, not ornament: the sophistication guidelines name “complicated or complex sentences or language that is ineffective” among the things that do not earn the point.</p>`,
    cam: { target: [ST.cohere + 22.6, 2.8, 0], az: -6, el: 8, dist: 26 }, lit: 'punct', look: {}, scene: 'cohere',
    fig: "Tres uniones entre cláusulas",
  },
  {
    kicker: "7.B", title: "Pregunta 1: análisis de poesía", sub: "un poema de 100 a 400 palabras y cuarenta minutos",
    body: `
      <p class="lede">La Pregunta 1 da un poema de unas ${M.LEN.poem[0]} a ${M.LEN.poem[1]} palabras y pregunta cómo usa el poeta los elementos y técnicas poéticos para desarrollar algo complejo en él.</p>
      <p>La redacción fija, con las partes entre corchetes que cambian cada año: <i>In [poet’s] poem [title], published in [date], the speaker [what is addressed]. Read the poem carefully. Then, in a well-written essay, analyze how [poet] uses [poetic or literary] elements and techniques to [convey/portray/develop a complex aspect of the poem].</i> El último corchete es la pregunta; subráyalo.</p>
      <p>Un enunciado de práctica escrito para Atlas: <i>In Shakespeare’s Sonnet 73, published in 1609, the speaker addresses a beloved while reflecting on his own aging. Read the poem carefully. Then, in a well-written essay, analyze how Shakespeare uses poetic elements and techniques to convey the speaker’s complex understanding of how time shapes love.</i></p>
      ${poem(M.S73, SRC.s73)}
      <p>El Sonnet 73 tiene ${M.words(M.S73)} palabras, cerca del extremo corto. Un plan sugerido de ${M.CLOCK_MIN} minutos (la figura): ${M.CLOCK.map(c => `${c.name}, ${c.min}`).join('; ')} minutos. Dedica el tiempo de lectura a los giros (aquí las tres imágenes, cada una más corta que la anterior: una estación, un día, un fuego que se apaga) y al pareado final (couplet).</p>
      <p>Tres fragmentos, escritos para Atlas, con tres puntuaciones:</p>
      ${essay("Sonnet 73 is about getting old. Shakespeare uses metaphors, imagery and a couplet. He says he is like autumn and like a fire. This shows he is old and will die soon.", "alrededor de un 1: sin tesis defendible (describe el poema); evidencia general, recursos nombrados pero no explicados")}
      ${essay("In Sonnet 73, the speaker believes that his aging makes his beloved love him more. He compares himself to a tree with “yellow leaves, or none, or few,” which shows that he is getting older. He also compares himself to twilight and to a fire that is going out. In the end the beloved’s love is “more strong.”", "alrededor de un 3: una tesis defendible (1) y algo de evidencia específica, en su mayoría resumida (2); sin línea de razonamiento")}
      ${essay("Each of the sonnet’s images measures a shorter span than the last, the end of a year, then of a day, then of a fire, so that the speaker seems to age faster as the poem goes on. The fire is the cruelest: it lies on “the ashes of his youth,” “Consum’d with that which it was nourish’d by,” so the very thing that once kept him alive now smothers him. Against that acceleration the couplet sounds calm, but its certainty is suspect: “This thou perceiv’st” states as fact what the speaker can only hope, and the poem may be less a report of a stronger love than a plea for one.", "parte de un 6: una línea de razonamiento, un comentario que explica cómo funciona cada imagen y una complejidad (el pareado como súplica) que forma parte del argumento")}
      <p>El examen no te pide etiquetar el esquema de rima, la métrica ni la forma. Si los mencionas, di qué hacen: las tres cuartetas del Sonnet 73 son las tres imágenes que se encogen.</p>
`,
    cam: { target: [ST.clock, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'read', look: {}, scene: 'clock',
    fig: "Cuarenta minutos",
  },
  {
    kicker: "7.B", title: "Pregunta 2: análisis de prosa de ficción", sub: "un pasaje de 600 a 800 palabras",
    body: `
      <p class="lede">La Pregunta 2 da un pasaje de prosa de ficción de unas ${M.LEN.prose[0]} a ${M.LEN.prose[1]} palabras, de una novela o un cuento, y pregunta cómo usa el autor los elementos y técnicas literarios para desarrollar un aspecto complejo de él.</p>
      <p>La redacción fija (la figura, en rojo lo que cambia): <i>${M.PROMPT.map(p => p.t).join(' ')}.</i></p>
      <p>Un enunciado de práctica escrito para Atlas, sobre un fragmento más corto que el del examen: <i>The following excerpt is from James Joyce’s short story “Eveline,” published in 1914. In this passage, a young woman sits at a window on the evening she means to leave home. Read the passage carefully. Then, in a well-written essay, analyze how Joyce uses literary elements and techniques to portray the complexity of Eveline’s relationship to the street she has grown up on.</i></p>
      ${prose(M.EVELINE, SRC.eveline)}
      <p><b>Leer buscando la complejidad.</b> El enunciado ya te dijo que el pasaje es complejo; tu trabajo es encontrar las dos cosas en tensión. Aquí: la tarde “invade[s]” la avenida como si fuera un enemigo, pero ella se apoya en las cortinas y respira su polvo; las “new red houses” son “bright” y “shining,” pero les costaron a los niños su campo. Ella está apegada a un lugar que ya está desapareciendo.</p>
      <p><b>La prosa pide una evidencia distinta a la de la poesía</b>: narración y punto de vista (¿de quién son las palabras “Everything changes”?), el orden de los hechos (la memoria que interrumpe el presente), la caracterización mediante objetos y hábitos, y las oraciones mismas (“She was tired.” después de dos largas).</p>
      ${essay("In this passage Eveline sits at the window and remembers her childhood. Joyce uses imagery and diction to show how she feels. She is tired and remembers playing in the field.", "alrededor de un 1: una descripción, no una afirmación; evidencia en su mayoría general")}
      ${essay("Joyce shows that Eveline does not really want to leave. The “dusty cretonne” shows that her house is old. The new houses are “bright brick houses with shining roofs,” which are different from the old brown ones. This shows that things have changed since she was a child.", "alrededor de un 3: una tesis defendible; evidencia específica, explicada solo en parte; las afirmaciones no se construyen unas sobre otras")}
      ${essay("Joyce makes the street itself a record of loss: the “bright brick houses with shining roofs” are described in the language of progress, yet they stand on the field where the children played, so every improvement Eveline sees is also an erasure. Her stillness at the window—head against the curtains, breathing “dusty cretonne”—suggests that she has already begun to belong to the house rather than to the future she has planned.", "parte de un 5 o 6: evidencia específica, cada pieza explicada, que avanza hacia una lectura de su parálisis")}
`,
    cam: { target: [ST.prompt - 2.2, 3.8, 0], az: -4, el: 8, dist: 57 }, lit: 'variablep', look: {}, scene: 'prompt',
    fig: "El enunciado fijo",
  },
  {
    kicker: "7.B", title: "Pregunta 3: argumento literario", sub: "un concepto, una lista de unas cuarenta obras y la obra como un todo",
    body: `
      <p class="lede">La Pregunta 3 no da ningún pasaje. Nombra un concepto o idea literaria y una lista de unas ${M.LEN.works} obras; tú eliges una obra de ficción, de la lista o de tus propias lecturas, y argumentas cómo contribuye el concepto a una interpretación de la obra como un todo.</p>
      <p>La redacción fija: <i>[A lead that introduces a concept or idea.] Either from your own reading or from the list below, choose a work of fiction in which [some aspect of the lead is addressed]. Then, in a well-written essay, analyze how [that aspect] contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>Un enunciado de práctica escrito para Atlas: <i>Many works of literature feature a character who is shut out of a community he or she longs to join. Either from your own reading or from the list below, choose a work of fiction in which a character is excluded from a group or community. Then, in a well-written essay, analyze how the character’s exclusion contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>La lista mezcla novelas y obras de teatro, antiguas y recientes, y cambia cada año; una lista para este enunciado podría incluir <i>Frankenstein</i>, <i>Jane Eyre</i>, <i>Great Expectations</i>, <i>The Scarlet Letter</i>, <i>Invisible Man</i>, <i>Beloved</i>, <i>The Joy Luck Club</i> y <i>A Raisin in the Sun</i>. Conoce de antemano dos o tres obras lo bastante bien como para usarlas con casi cualquier concepto: sus personajes, un puñado de escenas, el final, algunas frases exactas.</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed."], SRC.frank)}
      <p><b>“The work as a whole”</b> es la frase que separa la Pregunta 3 de un retrato de personaje: el cuarto punto de evidencia y comentario la exige. En la figura, un resumen recorre la trama de suceso en suceso. Un argumento toma momentos de toda la obra (la creación, la súplica de la criatura, la persecución hasta el Ártico) y vincula cada uno con una sola interpretación.</p>
      ${essay("In Frankenstein, Victor makes a creature who becomes a monster. The creature is rejected by everyone he meets. He kills Victor’s brother and his wife. At the end, Victor chases him to the Arctic and dies.", "alrededor de un 1: resumen de la trama; sin tesis")}
      ${essay("In Frankenstein, the creature is excluded by everyone, which makes him violent. When the De Lacey family sees him, Felix drives him out of the cottage, and after that he swears revenge. This shows how exclusion can change a person.", "alrededor de un 3: una tesis defendible; una afirmación, algo de evidencia específica; sin línea de razonamiento a lo largo de la obra")}
      ${essay("Shelley makes exclusion the thread that ties creator to creature: Victor flees his creation in “breathless horror and disgust” in the same chapters in which he has neglected his family for his work, so that by the final pursuit across the ice, each has made the other as alone as himself. The creature’s claim that he “ought to be thy Adam” turns the novel’s question from what the creature is to what Victor owed him, and the answer the ending gives is that a maker who will not acknowledge what he has made is excluded, finally, from everything else.", "parte de un 6: una tesis sobre la obra como un todo, evidencia del inicio, el medio y el final, y una complejidad (quién excluye a quién) sostenida hasta el final")}
`,
    cam: { target: [ST.whole, 2.8, 0], az: -6, el: 12, dist: 58 }, lit: 'ties', look: {}, scene: 'whole',
    fig: "La obra como un todo",
  },
  {
    kicker: "7.C", title: "La rúbrica, fila por fila", sub: `tesis ${R[0].max}, evidencia y comentario ${R[1].max}, sofisticación (sophistication) ${R[2].max}`,
    body: `
      <p class="lede">Cada ensayo se califica con la misma rúbrica analítica: ${R.map(r => `${r.name.toLowerCase()} (0–${r.max})`).join(', ')}, ${M.MAX} puntos en total. La figura califica tres ensayos de muestra, una fila y un nivel a la vez.</p>
      <p><b>Fila A, tesis (0–1).</b> Un punto por una tesis que responde al enunciado con una interpretación defendible. Ninguno por repetir el enunciado, describir el texto, resumir sin plantear una afirmación, o presentar una tesis que no responde la pregunta. Puede estar en cualquier parte de la respuesta y no necesita anticipar una línea de razonamiento; gana el punto aunque el resto del ensayo no la respalde.</p>
      <p><b>Fila B, evidencia y comentario (0–4).</b> El corazón de la calificación:</p>
      <table class="data"><tr><th></th><th>evidencia</th><th>comentario</th></tr>${M.EC.map(ecRow).join('')}</table>
      <ul>
        <li>En las Preguntas 1 y 2, el 3 también exige explicar cómo contribuye al significado al menos un elemento o técnica literaria, y el 4, cómo lo hacen varios (los casos repetidos de una misma técnica cuentan si cada uno aporta al significado).</li>
        <li>En la Pregunta 3, el 4 exige abordar la interpretación de la obra como un todo.</li>
        <li>Los errores que interfieren con la comunicación limitan la fila a 3.</li>
      </ul>
      <p>La misma afirmación en cada nivel, sobre el final de Gatsby (escrito para Atlas):</p>
      <ol start="1">
        <li>“Nick says they are like boats against the current. This is a simile. It shows the theme of the American Dream.” <span style="color: var(--muted)">General; se nombra el recurso, no se explica.</span></li>
        <li>“Nick compares people to ‘boats against the current,’ which shows that they are struggling. Gatsby also struggles to win Daisy back.” <span style="color: var(--muted)">Específico, explicado en parte, pero el segundo punto no surge del primero.</span></li>
        <li>Afirmaciones en orden (la imagen, luego el sueño de Gatsby, luego el “we” de Nick), cada una con una cita, pero solo algunas explicadas.</li>
        <li>“The passive ‘borne back’ takes the oars out of the rowers’ hands, so effort and failure happen in the same sentence; Gatsby’s dream, Nick has just told us, was ‘already behind him.’” <span style="color: var(--muted)">Cada cita explicada, y cada paso lleva al siguiente.</span></li>
      </ol>
      <p>Los ensayos de la figura: ${M.ESSAYS.map(e => `${e.name}, ${M.total(e)} (${e.s.join(' + ')})`).join('; ')}.</p>
`,
    cam: { target: [ST.rubric - 3.4, 3.2, 0], az: -4, el: 8, dist: 50 }, lit: 'rec', look: {}, scene: 'rubric',
    fig: "Seis puntos, tres filas",
  },
  {
    kicker: "7.C", title: "Sofisticación", sub: "un punto por una complejidad que forma parte del argumento",
    body: `
      <p class="lede">The sixth point goes to a response that demonstrates sophistication of thought or develops a complex literary argument. More sophisticated arguments may place an interpretation in a broader context, discuss alternative interpretations, or use relevant analogies.</p>
      ${prose([M.HOUR_END], `${SRC.hour}, la última oración`)}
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
    fig: "El sexto punto",
  },
];

const ph = s => M.CLOCK[M.phaseAt(M.clockMin(M.U(s, 'clock')))];
const ess = s => M.ESSAYS[M.essayAt(s).k];

export const PLATES = {
  text: { text: "El texto: el poema, cuento o novela sobre el que trata el argumento. Toda afirmación tiene que apoyarse en él.", facts: () => [["en un ensayo", "el pasaje que se te da o la obra que elegiste"]] },
  passage: { text: "El poema de Dickinson, con sus versos como barras. Los versos marcados son los detalles con los que se construyen las afirmaciones.", facts: () => [['lines', `${M.CHARIOT.filter(Boolean).length}`], ['marked', M.CHARIOT_EV.map(i => `line ${M.CHARIOT.slice(0, i + 1).filter(Boolean).length}`).join(', ')]] },
  evidence: { text: 'Evidence: specific details quoted or described from the text.', facts: s => [['now', M.archU(M.U(s, 'arch')).ev < 1 ? "tomada del texto" : "en su lugar"]] },
  claims: { text: 'Claims: statements that require defense with evidence from the text. Each supports the thesis.', facts: () => [] },
  bare: { text: "Una afirmación con buena evidencia pero sin comentario. Nada explica cómo la evidencia la respalda, así que no se sostiene.", facts: () => [['rubric', "la evidencia resumida gana 1 de 4"]] },
  commentary: { text: 'Commentary: explains the logical relationship between each piece of evidence and the claim, and between the claims and the thesis.', facts: () => [] },
  thesis: { text: 'The thesis: a defensible interpretation the whole essay defends.', facts: () => [['rubric', `Fila A, 0–${R[0].max}`]] },
  poem: { text: "El poema de Dickinson: los versos marcados son los detalles que se combinan en una afirmación.", facts: () => [['published', '1890'], ['marked', "“kindly stopped,” “knew no haste,” “civility,” “A swelling of the ground”"]] },
  summary: { text: "Un resumen vuelve a contar, en orden. Cada oración es verdadera, así que ninguna necesita defensa.", facts: () => [['earns', "sin punto de tesis; como máximo 1 en evidencia y comentario"]] },
  claimc: { text: "Una afirmación reúne solo los detalles que importan y dice qué significan juntos.", facts: () => [['test', "¿podría un lector decir “prove it” (demuéstralo)?"]] },
  sonnet: { text: "Sonnet 130: doce versos que rechazan las comparaciones habituales (rojo) y el pareado que los convierte en elogio (azul).", facts: () => [['lines', `${M.S130.length}`]] },
  fact: { text: "Un hecho sobre el texto. Es verdadero, y por eso no hay nada que defender.", facts: () => [["punto de tesis", 'no']] },
  taste: { text: "Una preferencia. Ningún verso del poema puede confirmarla ni refutarla.", facts: () => [["punto de tesis", 'no']] },
  wrong: { text: "Una lectura que el texto contradice: el pareado declara a la amada “rare.”", facts: () => [["punto de tesis", "no: no es defendible"]] },
  interp: { text: "Una interpretación defendible: el texto da evidencia a su favor y un lector aún podría discutirla.", facts: () => [["punto de tesis", 'yes']] },
  araby: { text: "El pasaje de Joyce, con sus líneas como barras; las frases citadas están marcadas.", facts: () => [['marked', "“the flaring streets,” “my chalice,” “strange prayers”"]] },
  sclaim: { text: "La afirmación, como oración temática: lo que probará este párrafo y cómo sirve a la tesis.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'claim').length}`]] },
  sev: { text: "Evidencia: citas breves integradas en las oraciones del escritor.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'evidence').length}`]] },
  scom: { text: "Comentario: qué significa la evidencia y por qué importa para la afirmación.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'commentary').length}`]] },
  hour: { text: "El pasaje de Chopin. Rojo: los versos en los que se apoya la primera lectura; azul: el verso que se resiste a ella.", facts: () => [["verso que se resiste", "“She knew that she would weep again”"]] },
  reading: { text: "La interpretación, primero formada y luego replanteada cuando la evidencia no la sostiene.", facts: s => [['now', M.READINGS[M.loopU(M.U(s, 'loop')).turn < 0.5 ? 0 : 1]]] },
  looping: { text: "La evidencia sugiere una lectura (rojo); la lectura envía al lector de vuelta a buscar más (azul).", facts: () => [] },
  listthesis: { text: "Una lista de recursos: tres apoyos que no llevan a ninguna parte.", facts: () => [['thesis', M.THESES.list.t]] },
  linethesis: { text: "Una tesis que anticipa una línea de razonamiento: cada parte lleva a la siguiente.", facts: () => [['thesis', M.THESES.line.t]] },
  story: { text: "“Young Goodman Brown,” de la aldea al bosque y de regreso, y luego el resto de su vida.", facts: () => [['published', '1835']] },
  claims3: { text: "Tres afirmaciones, en un orden que importa, cada una con su propia evidencia.", facts: () => M.PATH.map((p, i) => [`claim ${i + 1}`, p.claim]) },
  ygbthesis: { text: "La tesis que defienden las tres afirmaciones.", facts: () => [['thesis', M.THESIS_YGB]] },
  route: { text: "La línea de razonamiento: el comentario que lleva al lector de cada afirmación a la siguiente y a la tesis.", facts: () => [] },
  source: { text: "La última página de The Great Gatsby; los versos marcados son la oración final.", facts: () => [['published', '1925']] },
  dropped: { text: "Una cita soltada por sí sola: el lector tiene que adivinar por qué está ahí.", facts: () => [['fix', "introduce, cita la frase, explica"]] },
  embedded: { text: "Una cita integrada en la oración del escritor: introducción y comentario (azul) a cada lado.", facts: () => [['example', "los remeros que “beat on” están “borne back ceaselessly”"]] },
  uses: { text: 'Six purposes for evidence.', facts: s => { const u = M.USES[M.useAt(s)]; return [['now', u.key], ['', u.how]]; } },
  coord: { text: "Coordinación: dos cláusulas de igual peso, en equilibrio (and, but, or, un punto y coma).", facts: () => [['example', M.COORD.join(' ')]] },
  subord: { text: "Subordinación: una cláusula depende de la otra; la cláusula principal lleva el énfasis.", facts: () => [['example', `${M.SUBORD.sub} ${M.SUBORD.main}.`]] },
  trans: { text: "Las transiciones entre párrafos nombran la relación: contraste, causa, adición, concesión.", facts: () => [['shown', M.TRANS.join(' · ')]] },
  punct: { text: 'Punctuation shows how the parts of a sentence relate.', facts: () => M.PUNCT.map(p => [`${p.name} ${p.mark}`, p.does]) },
  read: { text: "Lee el enunciado y luego el texto, dos veces si puedes, anotando el aspecto complejo que pide el enunciado.", facts: () => [['minutes', `${mins('read')}`]] },
  plan: { text: "Redacta la tesis y el orden de las afirmaciones; contrástalas con el texto.", facts: () => [['minutes', `${mins('plan')}`]] },
  write: { text: "Escribe: una introducción con la tesis y párrafos de desarrollo con afirmación, evidencia y comentario.", facts: () => [['minutes', `${mins('write')}`]] },
  revise: { text: "Relee: corrige la tesis si el ensayo encontró una mejor, y cualquier oración en la que un lector tropezaría.", facts: () => [['minutes', `${mins('revise')}`]] },
  hand: { text: `Una distribución sugerida de los ${E.per} minutos recomendados para cada ensayo.`, facts: s => [['now', ph(s).name], ['minute', `${Math.floor(M.clockMin(M.U(s, 'clock')))} of ${M.CLOCK_MIN}`]] },
  eveline: { text: "El comienzo de “Eveline”; los versos marcados llevan la complejidad del pasaje.", facts: () => [['published', '1914'], ["palabras aquí", `${M.EVELINE.join(' ').split(/\s+/).length}`], ["en el examen", `${M.LEN.prose[0]}–${M.LEN.prose[1]}`]] },
  fixedp: { text: "La redacción fija, igual en cada pregunta de prosa de ficción.", facts: () => [['verb', "analyze how"]] },
  variablep: { text: "Lo que cambia cada año: el autor y el texto, lo que aborda el pasaje y el aspecto complejo que hay que analizar.", facts: () => [["leer primero", "el último corchete: es la pregunta"]] },
  novel: { text: "Frankenstein, de la primera página a la última: la P3 pregunta por la obra como un todo.", facts: () => [['published', '1818']] },
  episodes: { text: "Momentos elegidos de toda la obra, cada uno una pieza de evidencia.", facts: () => M.WHOLE.map(w => [w.name, w.ev]) },
  plot: { text: "Un resumen recorre la trama suceso por suceso y no argumenta nada. “Do not merely summarize the plot.”", facts: () => [['rubric', "la descripción narrativa gana 1 de 4"]] },
  wthesis: { text: "La interpretación a la que suman los momentos.", facts: () => [["necesario para", "el cuarto punto de evidencia y comentario en la P3"]] },
  ties: { text: "Comentario que vincula cada momento con la interpretación del conjunto.", facts: () => [['moments', `${M.WHOLE.length}`]] },
  essay: { text: "Tres ensayos de muestra, calificados uno por uno.", facts: s => { const e = ess(s); return [['essay', e.name], ['score', `${M.total(e)} of ${M.MAX}`], ['rows', e.s.join(' + ')]]; } },
  rthesis: { text: "Fila A: una tesis defendible que responde al enunciado.", facts: s => [['max', `${R[0].max}`], ["este ensayo", `${ess(s).s[0]}`]] },
  rec: { text: "Fila B: evidencia y comentario, cuatro niveles.", facts: s => { const n = ess(s).s[1]; return [['max', `${R[1].max}`], ["este ensayo", `${n}`], ['evidence', M.EC[n].ev], ['commentary', M.EC[n].com || '—']]; } },
  rsoph: { text: "Fila C: sofisticación de pensamiento o un argumento literario complejo, como parte del argumento.", facts: s => [['max', `${R[2].max}`], ["este ensayo", `${ess(s).s[2]}`], ['ways', M.SOPH.join('; ')]] },
};
