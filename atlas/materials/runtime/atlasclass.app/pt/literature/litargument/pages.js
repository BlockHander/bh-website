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
  chariot: "Emily Dickinson, “Because I could not stop for Death” (publicado como “The Chariot” em Poems, 1890)",
  s130: "William Shakespeare, Sonnet 130 (Shake-speares Sonnets, 1609)",
  s73: "William Shakespeare, Sonnet 73 (Shake-speares Sonnets, 1609)",
  araby: "James Joyce, “Araby,” Dubliners (1914)",
  hour: "Kate Chopin, “The Story of an Hour” (1894)",
  eveline: "James Joyce, “Eveline,” Dubliners (1914)",
  hamlet: "William Shakespeare, Hamlet, Ato 1, cena 2 (c. 1600)",
  ygb: "Nathaniel Hawthorne, “Young Goodman Brown” (1835)",
  gatsby: "F. Scott Fitzgerald, The Great Gatsby (1925), a última página",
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
    kicker: "Capítulo 6", title: "Argumento literário", sub: "tese, evidência, comentário e as três redações",
    body: `
      <p class="lede">Every other chapter of this book teaches you to notice how a text works. This one teaches you to prove it: to turn what you notice into an argument a reader has to take seriously.</p>
      <p>The CED calls the idea <b>literary argumentation</b>: readers establish and communicate their interpretations of literature through arguments supported by textual evidence. The figure draws one as a building. The ground is the text. Details quoted from it are the <b>evidence</b> (red blocks). On the evidence stand <b>claims</b>, each a pillar, and on the claims rests the <b>thesis</b>, the interpretation the whole essay defends. What holds a pillar to its blocks is <b>commentary</b> (blue): the sentences that explain how each detail supports the claim. The third pillar stands on good evidence with no commentary, and it wobbles; so does everything resting on it.</p>
      <p>The skills: write a paragraph with a claim and its evidence, a defensible thesis, commentary that ties evidence, reasoning and thesis together, relevant and sufficient evidence, and control of the elements of composition.</p>
      <p>On the exam this is ${E.lan[0]}–${E.lan[1]}% of the ${E.mcq} multiple-choice questions (which claim a passage best supports, which quotation best defends a reading, how a revision would strengthen a sentence) and all of Section II: ${E.frq} essays in ${E.frqMin} minutes, worth ${E.frqW}% of the score, each scored out of ${E.points}. The chapter ends with each essay in turn and the rubric that scores them.</p>`,
    cam: { target: [ST.arch - 3.0, 3.4, 0], az: -10, el: 12, dist: 68 }, lit: 'commentary', look: {}, scene: 'arch',
    fig: "Um argumento, construído sobre um texto",
  },
  {
    kicker: "7.A", title: "Afirmação, não resumo", sub: "detalhes que, combinados, exigem defesa",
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
    fig: "Recontar e argumentar",
  },
  {
    kicker: "7.B", title: "Uma interpretação defensável", sub: "não um fato, não um gosto, não uma leitura errada",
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
    fig: "Quatro enunciados, testados",
  },
  {
    kicker: "7.A", title: "O parágrafo", sub: "uma afirmação, a evidência e o comentário que as liga",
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
    fig: "Um parágrafo, frase a frase",
  },
  {
    kicker: "7.D", title: "Evidência e interpretação, de lá para cá", sub: "um processo recursivo; e revisar quando o texto resiste",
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
    fig: "Ler e reler",
  },
  {
    kicker: "7.B", title: "A tese", sub: "uma afirmação que pode antecipar uma linha de raciocínio, não uma lista de recursos",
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
    fig: "Uma lista e uma linha de raciocínio",
  },
  {
    kicker: "7.C", title: "Linha de raciocínio (line of reasoning)", sub: "uma sequência de afirmações, unidas por comentário",
    body: `
      <p class="lede">A line of reasoning is the logical sequence of claims that work together to defend the thesis. It is communicated through commentary that explains how each claim and its evidence relate to the thesis.</p>
      ${prose(["“Then God bless you!” said Faith, with the pink ribbons; “and may you find all well when you come back.”"], `${SRC.ygb}, a abertura`)}
      ${prose(["“My Faith is gone!” cried he, after one stupefied moment. “There is no good on earth; and sin is but a name. Come, devil; for to thee is this world given.”"], `${SRC.ygb}, na floresta`)}
      ${prose(["And when he had lived long, and was borne to his grave a hoary corpse, followed by Faith, an aged woman, and children and grandchildren, a goodly procession, besides neighbors not a few, they carved no hopeful verse upon his tombstone, for his dying hour was gloom."], `${SRC.ygb}, a última frase`)}
      <p><b>Thesis:</b> ${M.THESIS_YGB}</p>
      <ol>${M.PATH.map(p => `<li>${p.claim} <span style="color: var(--muted)">(${p.at}: ${p.ev})</span></li>`).join('')}</ol>
      <p>Each claim needs the one before it. The first sets up the double meaning of “Faith”; the second uses it, since the ribbon is both a wife’s and a belief’s; the third follows the loss through the rest of his life. Rearrange them and the essay stops making sense, which is the test of a line of reasoning: the order is part of the argument.</p>
      <p>The figure draws the line as a path (blue) through the three claims to the thesis, with the reader walking it. Commentary is the path. Transitions such as “Because,” “Once,” “Even so” and “By the end” name each step out loud.</p>
      <p><b>The rubric’s word for its absence:</b> a response that makes one point well, or several unconnected ones, has “no line of reasoning,” and cannot score above 2 of the 4 evidence and commentary points.</p>`,
    cam: { target: [ST.path + 0.6, 2.4, 0], az: -10, el: 18, dist: 52 }, lit: 'route', look: {}, scene: 'path',
    fig: "Um caminho por três afirmações",
  },
  {
    kicker: "7.D", title: "Selecionar e incorporar evidências", sub: "citações curtas, inseridas em frases suas, escolhidas com um propósito",
    body: `
      <p class="lede">Writers use evidence strategically and purposefully: to illustrate, clarify, exemplify, associate, amplify, or qualify a point.</p>
      ${prose(GATSBY, SRC.gatsby)}
      <ul>${M.USES.map(u => `<li><b>${u.key[0].toUpperCase()}${u.key.slice(1)}</b>: evidência que ${u.how}.</li>`).join('')}</ul>
      <p>On the last sentence of Gatsby: to <i>qualify</i> the claim that the ending is hopeless, quote “we beat on”: the effort is still there. To <i>associate</i>, link “borne back ceaselessly into the past” to the green light “that year by year recedes before us”: both move the goal behind the striver.</p>
      <p><b>Dropped in, or embedded.</b> A quotation set down as its own sentence, with nothing before or after it, leaves the reader to do the explaining (top of the figure). Embed it instead: lead in with your own words, quote only the phrase that matters, and keep going with the commentary.</p>
      ${essay("Even the novel’s last image refuses to let effort and failure come apart: the rowers who “beat on” are, in the same breath, “borne back ceaselessly into the past.”")}
      <ul>
        <li>Quote words and phrases, not whole paragraphs; a quotation of more than a line or two is usually a summary in disguise.</li>
        <li>Quote exactly. Use brackets to change a word so the sentence reads, and an ellipsis (…) for words left out.</li>
        <li>On Question 3, where there is no passage, evidence is specific detail from memory: a named scene, an object, a turning point, a remembered phrase. Paraphrase precisely rather than misquote.</li>
      </ul>`,
    cam: { target: [ST.embed - 2.1, 3.2, 0], az: -4, el: 8, dist: 51 }, lit: 'embedded', look: {}, scene: 'embed',
    fig: "Uma citação incorporada",
  },
  {
    kicker: "7.C", title: "Comentário", sub: "como e por que a evidência sustenta a afirmação; e quanta evidência basta",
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
    fig: "Uma afirmação sem comentário",
  },
  {
    kicker: "7.E", title: "Coerência", sub: "transições, coordenação e subordinação",
    body: `
      <p class="lede">Coherence happens at every level: in a sentence, one clause links logically to the next; in a paragraph, one sentence to the next; in an essay, one paragraph to the next.</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed. Everywhere I see bliss, from which I alone am irrevocably excluded. I was benevolent and good; misery made me a fiend."], `${SRC.frank}: a criatura a Victor`)}
      <p>Writers achieve coherence by arranging reasons, evidence and ideas in a logical order, and by signaling the relationships with transitions, repetition, synonyms, pronoun reference or parallel structure. <b>Transitional elements</b> (words, phrases, clauses, even whole sentences or paragraphs) show how one idea relates to the next: addition (<i>moreover</i>), contrast (<i>yet</i>, <i>however</i>), cause (<i>because</i>, <i>as a result</i>), concession (<i>although</i>), example (<i>for instance</i>).</p>
      <p>Inside a sentence, the choice is between <b>coordination</b> and <b>subordination</b>:</p>
      <ul>
        <li><b>Coordination</b> gives two ideas equal weight (<i>and</i>, <i>but</i>, <i>or</i>, a semicolon). The creature’s “I was benevolent and good; misery made me a fiend” balances two whole clauses, as if his two selves weighed the same: the balance on the left of the figure.</li>
        <li><b>Subordination</b> makes one idea depend on another (<i>although</i>, <i>because</i>, <i>when</i>, <i>which</i>). “Although the creature asks only for justice, Victor refuses him” hangs the plea from the refusal, so the sentence stresses the refusal. Swap them (“Although Victor refuses him, the creature asks only for justice”) and the stress moves.</li>
      </ul>
      <p>In an essay, that choice is an argument: put the idea you want to stress in the main clause. On the exam, revision questions ask which version of a sentence best shows the relationship between two ideas; read the conjunctions first.</p>`,
    cam: { target: [ST.cohere + 0.9, 2.2, 0], az: -6, el: 10, dist: 72 }, lit: 'subord', look: {}, scene: 'cohere',
    fig: "Equilíbrio, dependência, transição",
  },
  {
    kicker: "7.E", title: "Gramática, pontuação, atribuição", sub: "convenções que deixam a interpretação aparecer",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions let a writer communicate an interpretation clearly. The rubric’s line: writing whose errors interfere with communication cannot earn the fourth evidence and commentary point.</p>
      ${prose(["“I am no bird; and no net ensnares me; I am a free human being with an independent will, which I now exert to leave you.”"], `${SRC.jane}: Jane a Rochester`)}
      <p><b>Punctuation conveys relationships</b> between the parts of a sentence. Jane’s semicolons set three claims side by side as equals, and the last clause, “which I now exert to leave you,” turns the abstract will into an act. The figure’s three joints:</p>
      <ul>${M.PUNCT.map(p => `<li><b>${p.name[0].toUpperCase()}${p.name.slice(1)}</b> (${p.mark}): ${p.does}.</li>`).join('')}</ul>
      <p><b>Words.</b> Writers choose words that make the interpretation clear. Prefer the precise verb (“undercuts,” “complicates,” “withholds”) to “shows”; name the effect (“the semicolons give each refusal equal force”) rather than the feeling (“this is powerful”). Present tense for what happens in a text: Jane <i>refuses</i>, Gatsby <i>believes</i>.</p>
      <p><b>Attribution.</b> Writers must acknowledge the words, ideas and texts of others through attribution, citation or reference. In a timed essay that means quotation marks around every quoted phrase, the author’s name and the title (a novel’s or play’s underlined, a poem’s or story’s in quotation marks), and line numbers for poetry when they help: “the ‘yellow leaves’ (line 2).” No particular citation style, such as MLA, is expected in the timed essays, but use one in papers you revise for class.</p>
      <p>On the exam, readers reward clarity, not ornament: the sophistication guidelines name “complicated or complex sentences or language that is ineffective” among the things that do not earn the point.</p>`,
    cam: { target: [ST.cohere + 22.6, 2.8, 0], az: -6, el: 8, dist: 26 }, lit: 'punct', look: {}, scene: 'cohere',
    fig: "Três juntas entre orações",
  },
  {
    kicker: "7.B", title: "Questão 1: análise de poesia", sub: "um poema de 100 a 400 palavras e quarenta minutos",
    body: `
      <p class="lede">A Questão 1 apresenta um poema de cerca de ${M.LEN.poem[0]} a ${M.LEN.poem[1]} palavras e pergunta como o poeta usa elementos e técnicas poéticas para desenvolver algo complexo nele.</p>
      <p>O enunciado fixo, com as partes entre colchetes mudando a cada ano: <i>In [poet’s] poem [title], published in [date], the speaker [what is addressed]. Read the poem carefully. Then, in a well-written essay, analyze how [poet] uses [poetic or literary] elements and techniques to [convey/portray/develop a complex aspect of the poem].</i> O último colchete é a pergunta; sublinhe-o.</p>
      <p>Um enunciado de treino escrito para o Atlas: <i>In Shakespeare’s Sonnet 73, published in 1609, the speaker addresses a beloved while reflecting on his own aging. Read the poem carefully. Then, in a well-written essay, analyze how Shakespeare uses poetic elements and techniques to convey the speaker’s complex understanding of how time shapes love.</i></p>
      ${poem(M.S73, SRC.s73)}
      <p>O Sonnet 73 tem ${M.words(M.S73)} palavras, perto do limite curto. Um plano sugerido de ${M.CLOCK_MIN} minutos (a figura): ${M.CLOCK.map(c => `${c.name}, ${c.min}`).join('; ')} minutos. Gaste o tempo de leitura nas viradas (aqui, as três imagens, cada uma mais curta que a anterior: uma estação, um dia, um fogo que se apaga) e no dístico final (couplet).</p>
      <p>Três trechos, escritos para o Atlas, em três notas:</p>
      ${essay("Sonnet 73 is about getting old. Shakespeare uses metaphors, imagery and a couplet. He says he is like autumn and like a fire. This shows he is old and will die soon.", "cerca de 1: nenhuma tese defensável (descreve o poema); evidência geral, recursos nomeados mas não explicados")}
      ${essay("In Sonnet 73, the speaker believes that his aging makes his beloved love him more. He compares himself to a tree with “yellow leaves, or none, or few,” which shows that he is getting older. He also compares himself to twilight and to a fire that is going out. In the end the beloved’s love is “more strong.”", "cerca de 3: uma tese defensável (1) e alguma evidência específica, em geral resumida (2); nenhuma linha de raciocínio")}
      ${essay("Each of the sonnet’s images measures a shorter span than the last, the end of a year, then of a day, then of a fire, so that the speaker seems to age faster as the poem goes on. The fire is the cruelest: it lies on “the ashes of his youth,” “Consum’d with that which it was nourish’d by,” so the very thing that once kept him alive now smothers him. Against that acceleration the couplet sounds calm, but its certainty is suspect: “This thou perceiv’st” states as fact what the speaker can only hope, and the poem may be less a report of a stronger love than a plea for one.", "parte de um 6: uma linha de raciocínio, comentário que explica como cada imagem funciona e uma complexidade (o dístico como súplica) que faz parte do argumento")}
      <p>A prova não pede que você rotule o esquema de rimas, a métrica ou a forma. Se mencioná-los, diga o que fazem: as três quadras do Sonnet 73 são as três imagens que encolhem.</p>
    `,
    cam: { target: [ST.clock, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'read', look: {}, scene: 'clock',
    fig: "Quarenta minutos",
  },
  {
    kicker: "7.B", title: "Questão 2: análise de prosa de ficção", sub: "um trecho de 600 a 800 palavras",
    body: `
      <p class="lede">A Questão 2 apresenta um trecho de prosa de ficção de cerca de ${M.LEN.prose[0]} a ${M.LEN.prose[1]} palavras, de um romance ou conto, e pergunta como o autor usa elementos e técnicas literárias para desenvolver um aspecto complexo dele.</p>
      <p>O enunciado fixo (a figura, em vermelho o que muda): <i>${M.PROMPT.map(p => p.t).join(' ')}.</i></p>
      <p>Um enunciado de treino escrito para o Atlas, com um trecho mais curto que o da prova: <i>The following excerpt is from James Joyce’s short story “Eveline,” published in 1914. In this passage, a young woman sits at a window on the evening she means to leave home. Read the passage carefully. Then, in a well-written essay, analyze how Joyce uses literary elements and techniques to portray the complexity of Eveline’s relationship to the street she has grown up on.</i></p>
      ${prose(M.EVELINE, SRC.eveline)}
      <p><b>Ler em busca da complexidade.</b> O enunciado já avisou que o trecho é complexo; seu trabalho é achar as duas coisas em tensão. Aqui: a noite “invade[s]” a avenida como se fosse um inimigo, mas ela se encosta nas cortinas e respira a poeira delas; as “new red houses” são “bright” e “shining,” mas custaram às crianças o campo. Ela está ligada a um lugar que já está desaparecendo.</p>
      <p><b>A prosa pede evidência diferente da poesia</b>: narração e ponto de vista (de quem são as palavras “Everything changes”?), a ordem dos acontecimentos (a memória interrompendo o presente), a caracterização por objetos e hábitos e as próprias frases (“She was tired.” depois de duas longas).</p>
      ${essay("In this passage Eveline sits at the window and remembers her childhood. Joyce uses imagery and diction to show how she feels. She is tired and remembers playing in the field.", "cerca de 1: uma descrição, não uma afirmação; evidência em geral genérica")}
      ${essay("Joyce shows that Eveline does not really want to leave. The “dusty cretonne” shows that her house is old. The new houses are “bright brick houses with shining roofs,” which are different from the old brown ones. This shows that things have changed since she was a child.", "cerca de 3: uma tese defensável; evidência específica, só em parte explicada; as afirmações não se constroem umas sobre as outras")}
      ${essay("Joyce makes the street itself a record of loss: the “bright brick houses with shining roofs” are described in the language of progress, yet they stand on the field where the children played, so every improvement Eveline sees is also an erasure. Her stillness at the window—head against the curtains, breathing “dusty cretonne”—suggests that she has already begun to belong to the house rather than to the future she has planned.", "parte de um 5 ou 6: evidência específica, cada trecho explicado, construindo uma leitura da paralisia dela")}
    `,
    cam: { target: [ST.prompt - 2.2, 3.8, 0], az: -4, el: 8, dist: 57 }, lit: 'variablep', look: {}, scene: 'prompt',
    fig: "O enunciado fixo",
  },
  {
    kicker: "7.B", title: "Questão 3: argumento literário", sub: "um conceito, uma lista de cerca de quarenta obras e a obra como um todo",
    body: `
      <p class="lede">A Questão 3 não apresenta texto. Ela nomeia um conceito ou ideia literária e uma lista de cerca de ${M.LEN.works} obras; você escolhe uma obra de ficção, da lista ou de suas leituras, e argumenta como o conceito contribui para uma interpretação da obra como um todo.</p>
      <p>O enunciado fixo: <i>[A lead that introduces a concept or idea.] Either from your own reading or from the list below, choose a work of fiction in which [some aspect of the lead is addressed]. Then, in a well-written essay, analyze how [that aspect] contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>Um enunciado de treino escrito para o Atlas: <i>Many works of literature feature a character who is shut out of a community he or she longs to join. Either from your own reading or from the list below, choose a work of fiction in which a character is excluded from a group or community. Then, in a well-written essay, analyze how the character’s exclusion contributes to an interpretation of the work as a whole. Do not merely summarize the plot.</i></p>
      <p>A lista mistura romances e peças, antigos e recentes, e muda todo ano; uma lista para este enunciado poderia incluir <i>Frankenstein</i>, <i>Jane Eyre</i>, <i>Great Expectations</i>, <i>The Scarlet Letter</i>, <i>Invisible Man</i>, <i>Beloved</i>, <i>The Joy Luck Club</i> e <i>A Raisin in the Sun</i>. Conheça duas ou três obras bem o bastante, de antemão, para usá-las em quase qualquer conceito: seus personagens, algumas cenas, o final, algumas expressões exatas.</p>
      ${prose(["I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed."], SRC.frank)}
      <p><b>“The work as a whole”</b> é a expressão que separa a Questão 3 de um perfil de personagem: o quarto ponto de evidência e comentário a exige. Na figura, um resumo percorre o enredo de acontecimento em acontecimento. Um argumento escolhe momentos de toda a obra (a criação, o apelo da criatura, a perseguição até o Ártico) e liga cada um a uma só interpretação.</p>
      ${essay("In Frankenstein, Victor makes a creature who becomes a monster. The creature is rejected by everyone he meets. He kills Victor’s brother and his wife. At the end, Victor chases him to the Arctic and dies.", "cerca de 1: resumo do enredo; nenhuma tese")}
      ${essay("In Frankenstein, the creature is excluded by everyone, which makes him violent. When the De Lacey family sees him, Felix drives him out of the cottage, and after that he swears revenge. This shows how exclusion can change a person.", "cerca de 3: uma tese defensável; uma afirmação, alguma evidência específica; nenhuma linha de raciocínio ao longo da obra")}
      ${essay("Shelley makes exclusion the thread that ties creator to creature: Victor flees his creation in “breathless horror and disgust” in the same chapters in which he has neglected his family for his work, so that by the final pursuit across the ice, each has made the other as alone as himself. The creature’s claim that he “ought to be thy Adam” turns the novel’s question from what the creature is to what Victor owed him, and the answer the ending gives is that a maker who will not acknowledge what he has made is excluded, finally, from everything else.", "parte de um 6: uma tese sobre a obra toda, evidência do começo, do meio e do fim, e uma complexidade (quem exclui quem) mantida até o fim")}
    `,
    cam: { target: [ST.whole, 2.8, 0], az: -6, el: 12, dist: 58 }, lit: 'ties', look: {}, scene: 'whole',
    fig: "A obra como um todo",
  },
  {
    kicker: "7.C", title: "A rubrica, linha por linha", sub: `tese ${R[0].max}, evidência e comentário ${R[1].max}, sofisticação (sophistication) ${R[2].max}`,
    body: `
      <p class="lede">Cada redação é avaliada pela mesma rubrica analítica: ${R.map(r => `${r.name.toLowerCase()} (0–${r.max})`).join(', ')}, ${M.MAX} pontos no total. A figura pontua três redações de exemplo, uma linha e um nível de cada vez.</p>
      <p><b>Linha A, tese (0–1).</b> Um ponto para uma tese que responde ao enunciado com uma interpretação defensável. Nenhum para repetir o enunciado, descrever o texto, resumir sem afirmar nada ou apresentar uma tese que não responde à pergunta. Ela pode estar em qualquer parte da resposta e não precisa antecipar uma linha de raciocínio; ganha o ponto mesmo que o resto da redação não a sustente.</p>
      <p><b>Linha B, evidência e comentário (0–4).</b> O coração da nota:</p>
      <table class="data"><tr><th></th><th>evidência</th><th>comentário</th></tr>${M.EC.map(ecRow).join('')}</table>
      <ul>
        <li>Nas Questões 1 e 2, o 3 também exige explicar como pelo menos um elemento ou técnica literária contribui para o sentido, e o 4, como vários contribuem (várias ocorrências de uma mesma técnica contam se cada uma acrescenta ao sentido).</li>
        <li>Na Questão 3, o 4 exige tratar da interpretação da obra como um todo.</li>
        <li>Erros que atrapalham a comunicação limitam a linha a 3.</li>
      </ul>
      <p>A mesma afirmação em cada nível, sobre o final de Gatsby (escrita para o Atlas):</p>
      <ol start="1">
        <li>“Nick says they are like boats against the current. This is a simile. It shows the theme of the American Dream.” <span style="color: var(--muted)">Genérico; o recurso é nomeado, não explicado.</span></li>
        <li>“Nick compares people to ‘boats against the current,’ which shows that they are struggling. Gatsby also struggles to win Daisy back.” <span style="color: var(--muted)">Específico, em parte explicado, mas o segundo ponto não nasce do primeiro.</span></li>
        <li>Afirmações em ordem (a imagem, depois o sonho de Gatsby, depois o “we” de Nick), cada uma com uma citação, mas só algumas explicadas.</li>
        <li>“The passive ‘borne back’ takes the oars out of the rowers’ hands, so effort and failure happen in the same sentence; Gatsby’s dream, Nick has just told us, was ‘already behind him.’” <span style="color: var(--muted)">Toda citação explicada, e cada passo leva ao seguinte.</span></li>
      </ol>
      <p>As redações da figura: ${M.ESSAYS.map(e => `${e.name}, ${M.total(e)} (${e.s.join(' + ')})`).join('; ')}.</p>
    `,
    cam: { target: [ST.rubric - 3.4, 3.2, 0], az: -4, el: 8, dist: 50 }, lit: 'rec', look: {}, scene: 'rubric',
    fig: "Seis pontos, três linhas",
  },
  {
    kicker: "7.C", title: "Sofisticação", sub: "um ponto para uma complexidade que faz parte do argumento",
    body: `
      <p class="lede">The sixth point goes to a response that demonstrates sophistication of thought or develops a complex literary argument. More sophisticated arguments may place an interpretation in a broader context, discuss alternative interpretations, or use relevant analogies.</p>
      ${prose([M.HOUR_END], `${SRC.hour}, a última frase`)}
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
    fig: "O sexto ponto",
  },
];

const ph = s => M.CLOCK[M.phaseAt(M.clockMin(M.U(s, 'clock')))];
const ess = s => M.ESSAYS[M.essayAt(s).k];

export const PLATES = {
  text: { text: "O texto: o poema, conto ou romance sobre o qual é o argumento. Toda afirmação tem de se apoiar nele.", facts: () => [["numa redação", "o trecho que lhe é dado ou a obra que você escolheu"]] },
  passage: { text: "O poema de Dickinson, seus versos como barras. Os versos marcados são os detalhes em que as afirmações se baseiam.", facts: () => [['lines', `${M.CHARIOT.filter(Boolean).length}`], ['marked', M.CHARIOT_EV.map(i => `line ${M.CHARIOT.slice(0, i + 1).filter(Boolean).length}`).join(', ')]] },
  evidence: { text: 'Evidence: specific details quoted or described from the text.', facts: s => [['now', M.archU(M.U(s, 'arch')).ev < 1 ? "sendo tirada do texto" : "no lugar"]] },
  claims: { text: 'Claims: statements that require defense with evidence from the text. Each supports the thesis.', facts: () => [] },
  bare: { text: "Uma afirmação com boa evidência, mas sem comentário. Nada explica como a evidência a sustenta, então ela não se mantém de pé.", facts: () => [['rubric', "evidência resumida vale 1 de 4"]] },
  commentary: { text: 'Commentary: explains the logical relationship between each piece of evidence and the claim, and between the claims and the thesis.', facts: () => [] },
  thesis: { text: 'The thesis: a defensible interpretation the whole essay defends.', facts: () => [['rubric', `Linha A, 0–${R[0].max}`]] },
  poem: { text: "O poema de Dickinson: os versos marcados são os detalhes que se combinam numa afirmação.", facts: () => [['published', '1890'], ['marked', "“kindly stopped,” “knew no haste,” “civility,” “A swelling of the ground”"]] },
  summary: { text: "Um resumo reconta, em ordem. Toda frase é verdadeira, então nenhuma precisa ser defendida.", facts: () => [['earns', "nenhum ponto de tese; no máximo 1 de evidência e comentário"]] },
  claimc: { text: "Uma afirmação reúne só os detalhes que importam e diz o que significam juntos.", facts: () => [['test', "um leitor poderia dizer “prove”?"]] },
  sonnet: { text: "Sonnet 130: doze versos que recusam as comparações de sempre (vermelho) e o dístico que os transforma em elogio (azul).", facts: () => [['lines', `${M.S130.length}`]] },
  fact: { text: "Um fato sobre o texto. Verdadeiro, e por isso não há o que defender.", facts: () => [["ponto de tese", 'no']] },
  taste: { text: "Uma preferência. Nenhum verso do poema pode confirmá-la nem refutá-la.", facts: () => [["ponto de tese", 'no']] },
  wrong: { text: "Uma leitura que o texto contradiz: o dístico declara a amada “rare.”", facts: () => [["ponto de tese", "não: não é defensável"]] },
  interp: { text: "Uma interpretação defensável: o texto dá evidência a favor dela, e um leitor ainda poderia discutir.", facts: () => [["ponto de tese", 'yes']] },
  araby: { text: "O trecho de Joyce, seus versos como barras; as expressões citadas estão marcadas.", facts: () => [['marked', "“the flaring streets,” “my chalice,” “strange prayers”"]] },
  sclaim: { text: "A afirmação, como frase de abertura do parágrafo (topic sentence): o que este parágrafo vai provar e como serve à tese.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'claim').length}`]] },
  sev: { text: "Evidência: citações curtas incorporadas às frases do escritor.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'evidence').length}`]] },
  scom: { text: "Comentário: o que a evidência significa e por que importa para a afirmação.", facts: () => [['sentences', `${M.PARA.filter(p => p.role === 'commentary').length}`]] },
  hour: { text: "O trecho de Chopin. Vermelho: os versos em que a primeira leitura se apoia; azul: o verso que resiste a ela.", facts: () => [["verso que resiste", "“She knew that she would weep again”"]] },
  reading: { text: "A interpretação, formada primeiro e depois revirada quando a evidência não a sustenta.", facts: s => [['now', M.READINGS[M.loopU(M.U(s, 'loop')).turn < 0.5 ? 0 : 1]]] },
  looping: { text: "A evidência sugere uma leitura (vermelho); a leitura manda o leitor de volta em busca de mais (azul).", facts: () => [] },
  listthesis: { text: "Uma lista de recursos: três apoios que não levam a lugar nenhum.", facts: () => [['thesis', M.THESES.list.t]] },
  linethesis: { text: "Uma tese que antecipa uma linha de raciocínio: cada parte leva à seguinte.", facts: () => [['thesis', M.THESES.line.t]] },
  story: { text: "“Young Goodman Brown,” da vila à floresta e de volta, e depois o resto da vida dele.", facts: () => [['published', '1835']] },
  claims3: { text: "Três afirmações, numa ordem que importa, cada uma com sua própria evidência.", facts: () => M.PATH.map((p, i) => [`claim ${i + 1}`, p.claim]) },
  ygbthesis: { text: "A tese que as três afirmações defendem.", facts: () => [['thesis', M.THESIS_YGB]] },
  route: { text: "A linha de raciocínio: comentário que leva o leitor de cada afirmação à seguinte e à tese.", facts: () => [] },
  source: { text: "A última página de The Great Gatsby; as linhas marcadas são a frase final.", facts: () => [['published', '1925']] },
  dropped: { text: "Uma citação solta: o leitor tem de adivinhar por que ela está ali.", facts: () => [['fix', "introduza, cite a expressão, explique"]] },
  embedded: { text: "Uma citação incorporada à frase do escritor: introdução e comentário (azul) de cada lado.", facts: () => [['example', "the rowers who “beat on” are “borne back ceaselessly”"]] },
  uses: { text: 'Six purposes for evidence.', facts: s => { const u = M.USES[M.useAt(s)]; return [['now', u.key], ['', u.how]]; } },
  coord: { text: "Coordenação: duas orações de peso igual, em equilíbrio (and, but, or, um ponto e vírgula).", facts: () => [['example', M.COORD.join(' ')]] },
  subord: { text: "Subordinação: uma oração depende da outra; a oração principal leva a ênfase.", facts: () => [['example', `${M.SUBORD.sub} ${M.SUBORD.main}.`]] },
  trans: { text: "As transições entre parágrafos nomeiam a relação: contraste, causa, adição, concessão.", facts: () => [['shown', M.TRANS.join(' · ')]] },
  punct: { text: 'Punctuation shows how the parts of a sentence relate.', facts: () => M.PUNCT.map(p => [`${p.name} ${p.mark}`, p.does]) },
  read: { text: "Leia o enunciado e depois o texto, duas vezes se puder, anotando o aspecto complexo do enunciado.", facts: () => [['minutes', `${mins('read')}`]] },
  plan: { text: "Rascunhe a tese e a ordem das afirmações; teste-as contra o texto.", facts: () => [['minutes', `${mins('plan')}`]] },
  write: { text: "Escreva: uma abertura com a tese e parágrafos de desenvolvimento com afirmação, evidência e comentário.", facts: () => [['minutes', `${mins('write')}`]] },
  revise: { text: "Releia: corrija a tese se a redação achou uma melhor e qualquer frase em que um leitor tropeçaria.", facts: () => [['minutes', `${mins('revise')}`]] },
  hand: { text: `Uma divisão sugerida dos ${E.per} minutos recomendados para cada redação.`, facts: s => [['now', ph(s).name], ['minute', `${Math.floor(M.clockMin(M.U(s, 'clock')))} of ${M.CLOCK_MIN}`]] },
  eveline: { text: "A abertura de “Eveline”; as linhas marcadas carregam a complexidade do trecho.", facts: () => [['published', '1914'], ["palavras aqui", `${M.EVELINE.join(' ').split(/\s+/).length}`], ["na prova", `${M.LEN.prose[0]}–${M.LEN.prose[1]}`]] },
  fixedp: { text: "O enunciado fixo, igual em toda questão de prosa de ficção.", facts: () => [['verb', "analyze how"]] },
  variablep: { text: "O que muda a cada ano: o autor e o texto, o que o trecho aborda e o aspecto complexo a analisar.", facts: () => [["leia primeiro", "o último colchete: é a pergunta"]] },
  novel: { text: "Frankenstein, da primeira página à última: a Q3 pergunta sobre a obra como um todo.", facts: () => [['published', '1818']] },
  episodes: { text: "Momentos escolhidos de toda a obra, cada um uma evidência.", facts: () => M.WHOLE.map(w => [w.name, w.ev]) },
  plot: { text: "Um resumo percorre o enredo acontecimento por acontecimento e não defende nada. “Do not merely summarize the plot.”", facts: () => [['rubric', "descrição narrativa vale 1 de 4"]] },
  wthesis: { text: "A interpretação a que os momentos levam.", facts: () => [["necessário para", "o quarto ponto de evidência e comentário na Q3"]] },
  ties: { text: "Comentário que liga cada momento à interpretação do todo.", facts: () => [['moments', `${M.WHOLE.length}`]] },
  essay: { text: "Três redações de exemplo, pontuadas em sequência.", facts: s => { const e = ess(s); return [['essay', e.name], ['score', `${M.total(e)} of ${M.MAX}`], ['rows', e.s.join(' + ')]]; } },
  rthesis: { text: "Linha A: uma tese defensável que responde ao enunciado.", facts: s => [['max', `${R[0].max}`], ["esta redação", `${ess(s).s[0]}`]] },
  rec: { text: "Linha B: evidência e comentário, quatro níveis.", facts: s => { const n = ess(s).s[1]; return [['max', `${R[1].max}`], ["esta redação", `${n}`], ['evidence', M.EC[n].ev], ['commentary', M.EC[n].com || '—']]; } },
  rsoph: { text: "Linha C: sofisticação de pensamento ou um argumento literário complexo, como parte do argumento.", facts: s => [['max', `${R[2].max}`], ["esta redação", `${ess(s).s[2]}`], ['ways', M.SOPH.join('; ')]] },
};
