// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is copied from the text named in its source line.
// Sources (all public domain in the US):
//   A Christmas Carol (Dickens, 1843): https://www.gutenberg.org/ebooks/46
//   Pride and Prejudice (Austen, 1813): https://www.gutenberg.org/ebooks/1342
//   “My Last Duchess” (Browning, 1842), text of Browning’s Shorter Poems: https://www.gutenberg.org/ebooks/16376
//   “Richard Cory” (Robinson, 1897): https://en.wikisource.org/wiki/The_Children_of_the_Night_(1921)/Richard_Cory
//   Hamlet (Shakespeare, c. 1600): https://www.gutenberg.org/ebooks/1524
//   “The Story of an Hour” (Chopin, 1894): https://en.wikisource.org/wiki/The_Story_of_an_Hour
//   “Araby” and “Eveline” (Joyce, Dubliners, 1914): https://www.gutenberg.org/ebooks/2814
//   “A White Heron” (Jewett, 1886): https://en.wikisource.org/wiki/A_White_Heron
//   “Miss Brill” (Mansfield, 1920; The Garden Party, 1922): https://www.gutenberg.org/ebooks/1429
import * as M from './model.js';
import { ST } from './world.js';

const E = M.EXAM, R = M.RUBRIC;
// a poem or numbered lines: one <li> per line; a line starting with '|' begins a new stanza
const poem = (lines, src, start = 1) => `<ol class="passage" start="${start}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map(l => l.startsWith('|') ? `<li style="margin-top: .9em">${l.slice(1)}</li>` : `<li>${l}</li>`).join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
// a sentence from an essay, set off
const essay = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;
const rubric = `<table class="data"><tr><th>fila</th><th>puntos</th><th>qué la gana</th></tr>${R.map(r => `<tr><td>${r.row}</td><td>${r.pts}</td><td>${r.what}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Carácter", sub: "perspectiva, motivo y cambio",
    body: `
      <p class="lede">Un personaje está hecho de palabras. Todo lo que sabes de uno, te lo dijeron una descripción, una línea de diálogo o una acción narrada, y alguien eligió contártelo.</p>
      <p>La figura lo muestra en miniatura. Un pasaje de <i>A Christmas Carol</i> es una hoja de papel; sus líneas son las barras. Las líneas marcadas llevan la evidencia: lo que el narrador dice que es Scrooge, lo que Scrooge dice, lo que Scrooge hace. Cada detalle viaja hasta el peón y lo va completando, y al final recibe un punto de vista propio, el cono: la manera en que ve su mundo.</p>
      <p>AP English Literature llama a esta gran idea <b>Character</b> (personaje), y su comprensión duradera es el plan de este capítulo: los personajes de la literatura permiten a los lectores estudiar y explorar una gama de valores, creencias, supuestos, prejuicios y normas culturales que esos personajes representan. Leerás cómo los detalles revelan a un personaje; qué es la perspectiva y qué la moldea; cómo un hablante se delata; las expectativas que crea una descripción; las comparaciones; el motivo; los personajes que cambian y los que no; las epifanías; protagonistas, antagonistas y contrapuntos (foils); los pensamientos que chocan con las acciones; un personaje dentro o fuera de un grupo; y cómo un personaje responde al final. La última página lo convierte todo en un ensayo.</p>
      <p>En el examen, las preguntas sobre el personaje son del ${E.charLo}–${E.charHi}% de las ${E.mcq} preguntas de opción múltiple (${E.mcqMin} minutos, ${E.mcqWeight}% de la calificación). El personaje también es el tema de muchos enunciados de Prose Fiction Analysis, uno de los ${E.frq} ensayos (${E.frqMin} minutos en conjunto, ${E.frqWeight}%). Los ejemplos de aquí vienen de cuentos, poesía y teatro, como los pasajes del examen. No te pedirán nombrar arquetipos de personajes; te preguntarán qué muestra un detalle y por qué importa.</p>`,
    cam: { target: [ST.reveal + 0.2, 2.6, 0], az: -8, el: 10, dist: 54 }, lit: 'evidence', look: {}, scene: 'reveal',
    fig: "Un personaje construido con evidencia",
  },
  {
    kicker: "1.A", title: "Cómo un texto revela a un personaje", sub: "descripción, diálogo y conducta, y quién los aporta",
    body: `
      <p class="lede">Description, dialogue and behavior reveal characters to readers. Here are all three, from the first pages of <i>A Christmas Carol</i>.</p>
      ${prose([`Oh! But he was a tight-fisted hand at the grind-stone, Scrooge! a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner! Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.`], "Charles Dickens, A Christmas Carol (1843), estrofa uno: descripción")}
      ${prose([M.CAROL.dialogue], "lo mismo: diálogo, a la frase de su sobrino “A merry Christmas, uncle!”")}
      ${prose([M.CAROL.behavior], "lo mismo: conducta")}
      <ul>
        <li><b>Description</b> tells you directly. Five participles pile up (“squeezing, wrenching, grasping, scraping, clutching”), every one a hand closing on something.</li>
        <li><b>Dialogue</b> shows you. Two words answer a Christmas greeting, and they dismiss it.</li>
        <li><b>Behavior</b> lets you infer. No one calls him cruel to his clerk; he simply keeps the coal.</li>
      </ul>
      <p><b>Who describes</b> matters too: a description may come from a speaker, a narrator, other characters, or the character himself. Here the narrator judges openly (“old sinner!”). A character’s own description of himself, or another character’s description of him, has to be weighed: who is talking, and what do they want? Every detail tied to a character, even the coal, adds to your reading of him.</p>
      <p>On the exam the stems read “The description of Scrooge in lines 1–3 chiefly serves to,” or “Scrooge’s reply to his nephew primarily reveals.” The traps: an answer true of Scrooge but not of <i>these</i> lines, and an answer that turns a detail into a fact about the plot.</p>
      ${essay("Dickens first describes Scrooge in a rush of grasping verbs, then lets him confirm it in two words, so that by the time we see the clerk’s single coal, we read the cruelty without being told.")}`,
    cam: { target: [ST.reveal + 0.4, 2.8, 0], az: 6, el: 8, dist: 56 }, lit: 'passage', look: {}, scene: 'reveal',
    fig: "Descripción, diálogo, conducta",
  },
  {
    kicker: "1.A", title: "Perspectiva", sub: "cómo un personaje entiende sus circunstancias",
    body: `
      <p class="lede">Perspective is how narrators, characters or speakers understand their circumstances; it is informed by background, personality traits, biases and relationships.</p>
      ${prose([`… his friend Mr. Darcy soon drew the attention of the room by his fine, tall person, handsome features, noble mien, and the report, which was in general circulation within five minutes after his entrance, of his having ten thousand a year. The gentlemen pronounced him to be a fine figure of a man, the ladies declared he was much handsomer than Mr. Bingley, and he was looked at with great admiration for about half the evening, till his manners gave a disgust which turned the tide of his popularity; for he was discovered to be proud, to be above his company, and above being pleased …`], "Jane Austen, Pride and Prejudice (1813), capítulo 3")}
      <p>Read each view as the product of its viewer. The room admires Darcy as long as his money is the news, then turns on him. Mrs. Bennet’s dislike, Austen says, was “sharpened into particular resentment by his having slighted one of her daughters”: a relationship shapes the perspective. Elizabeth overhears him call her “tolerable: but not handsome enough to tempt <i>me</i>,” and is left “with no very cordial feelings towards him.” Darcy has a perspective too, and his remark shows it: his pride, his bad mood, his sense of rank.</p>
      <p>A perspective is both <b>shaped and revealed</b> by relationships, setting, events and ideas. Different perspectives reveal different information and lead to different readings; the figure shows four cones aimed at one man, each seeing something else. And a perspective may shift: many chapters later Elizabeth cries, “Till this moment, I never knew myself.”</p>
      <p>Exam stems: “The narrator’s description of the company’s opinion suggests,” or “Elizabeth’s view of Darcy is shaped chiefly by.” Distinguish the character’s perspective from the narrator’s: Austen’s narrator lets us see the room’s fickleness that the room cannot see.</p>
      ${essay("Austen lets the whole assembly judge Darcy within an evening, and the speed of its reversal, from “a fine figure of a man” to “the proudest, most disagreeable man in the world,” exposes how much its judgment depends on rank and wounded pride.")}`,
    cam: { target: [ST.cones + 0.4, 2.2, 0.4], az: -6, el: 16, dist: 54 }, lit: 'views', look: {}, scene: 'cones',
    fig: "Cuatro maneras de ver a Darcy",
  },
  {
    kicker: "1.A", title: "Un hablante se delata", sub: "elección de palabras, detalles y la forma de un pensamiento",
    body: `
      <p class="lede">Characters reveal their perspectives and biases through the words they use, the details they give, the organization of their thinking, their decisions and their actions.</p>
      ${poem(["She had", "A heart—how shall I say?—too soon made glad,", "Too easily impressed; she liked whate’er", "She looked on, and her looks went everywhere."], "Robert Browning, “My Last Duchess” (1842), versos 21–24", 21)}
      ${poem(["… as if she ranked", "My gift of a nine-hundred-years-old name", "With anybody’s gift."], "lo mismo, versos 32–34", 32)}
      ${poem(["Oh, sir, she smiled, no doubt,", "Whene’er I passed her; but who passed without", "Much the same smile? This grew; I gave commands;", "Then all smiles stopped together."], "lo mismo, versos 43–46", 43)}
      <p>The Duke of Ferrara is showing a portrait of his late wife to the envoy of a Count whose daughter he means to marry. Everything he says about her comes back as a fact about him. “Too soon made glad” blames her for being happy; “her looks went everywhere” is jealousy; the “nine-hundred-years-old name” is the gift he thinks should outrank a bough of cherries. The <b>organization</b> of his thinking gives him away as well: he hesitates (“how shall I say?”), interrupts himself, then states the most terrible fact in a few flat words, “I gave commands; / Then all smiles stopped together,” and moves straight on to the dowry.</p>
      <p>Because a speaker is often the only source of the story, a reader’s understanding of any character in it depends on that speaker’s perspective. We never hear the Duchess. We see her only through a man who, it seems, had her killed, and what he resents in her (warmth, gratitude, delight) is exactly what makes her sympathetic to us.</p>
      <p>Exam stems: “The speaker’s attitude toward the Duchess is best described as,” “The parenthetical ‘how shall I say?’ suggests.” The trap is to take him at his word.</p>
      ${essay("The Duke means to describe an unworthy wife, but his halting syntax and his pride in “a nine-hundred-years-old name” describe instead a man who could not bear to be one pleasure among many.")}`,
    cam: { target: [ST.speaker + 0.2, 2.8, 0], az: -10, el: 10, dist: 56 }, lit: 'words', look: {}, scene: 'speaker',
    fig: "Lo que dice de ella",
  },
  {
    kicker: "1.A", title: "Expectativas, cumplidas o rotas", sub: "lo que promete una descripción",
    body: `
      <p class="lede">The description of a character creates expectations for that character’s behavior; whether the character meets them shapes a reader’s interpretation.</p>
      ${poem(["Whenever Richard Cory went down town,", "We people on the pavement looked at him:", "He was a gentleman from sole to crown,", "Clean favored, and imperially slim.", "|And he was always quietly arrayed,", "And he was always human when he talked;", "But still he fluttered pulses when he said,", "“Good-morning,” and he glittered when he walked.", "|And he was rich,—yes, richer than a king,—", "And admirably schooled in every grace:", "In fine, we thought that he was everything", "To make us wish that we were in his place.", "|So on we worked, and waited for the light,", "And went without the meat, and cursed the bread;", "And Richard Cory, one calm summer night,", "Went home and put a bullet through his head."], "Edwin Arlington Robinson, “Richard Cory” (1897)")}
      <p>Fourteen lines build an expectation, block by block, as the figure stacks them: a gentleman, slim, gracious, rich, “everything.” The last line breaks it. The break sends you back to reread, and the rereading is the point: every detail came from “we people on the pavement,” who saw only his surface. The details associated with him are the town’s envy, not his life. The ending does not reveal a secret about Cory; it reveals what the town never knew.</p>
      <p>Expectations can also be met. When Scrooge, described as “solitary as an oyster,” refuses his nephew’s dinner, the description is confirmed, and the confirmation is what makes his later change a surprise.</p>
      <p>Exam stems: “The final two lines primarily serve to,” “The speaker’s use of ‘we’ emphasizes.” The trap answer reads the ending as the town’s judgment of Cory; it is a judgment of the town’s way of seeing.</p>
      ${essay("Robinson lets the town build Cory out of surfaces (“imperially slim,” “richer than a king”) so that his suicide indicts not his secret despair but their failure to imagine one.")}`,
    cam: { target: [ST.pedestal - 0.4, 2.8, 0.4], az: -8, el: 18, dist: 52 }, lit: 'pedestal', look: {}, scene: 'pedestal',
    fig: "Una expectativa, construida y rota",
  },
  {
    kicker: "1.A", title: "Comparaciones", sub: "lo que dice una comparación sobre ambos lados",
    body: `
      <p class="lede">When narrators, characters or speakers compare a character to something or someone else, they reveal their perspective on that character, and may reveal something innate about the character.</p>
      ${prose(["Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster."], "Charles Dickens, A Christmas Carol (1843), estrofa uno")}
      <p>Two comparisons, two kinds of trait. Flint gives <b>hard</b> and <b>sharp</b>. The oyster gives <b>secret</b>, <b>self-contained</b>, <b>solitary</b>. But each also carries more than the narrator states. Flint is the stone that makes fire when steel strikes it: “no steel had <i>ever</i>” struck generous fire from Scrooge, which leaves open that some steel could. An oyster is closed, not empty. The comparisons judge him, and they also hint at what the Spirits will find.</p>
      ${prose(["“It’s her fu-fur which is so funny,” giggled the girl. “It’s exactly like a fried whiting.”"], "Katherine Mansfield, “Miss Brill” (1920)")}
      <p>A comparison made by a character tells you about the one who makes it. The girl’s simile is cruel, and that is the point: it reveals her more than it reveals Miss Brill. When the Duke says his wife thanked men “as if she ranked / My gift of a nine-hundred-years-old name / With anybody’s gift,” the comparison is his, and it reveals his pride.</p>
      <p>Exam stems: “The comparison in line 4 suggests that,” “The simile ‘solitary as an oyster’ emphasizes.” Ask two questions of every comparison: what does it say about the character, and what does it say about the one comparing?</p>
      ${essay("By making Scrooge “hard and sharp as flint,” Dickens condemns him and quietly promises his reform, since flint is the stone that strikes fire.")}`,
    cam: { target: [ST.oyster, 2.2, 0], az: -4, el: 10, dist: 52 }, lit: 'traits', look: {}, scene: 'oyster',
    fig: "El pedernal y una ostra",
  },
  {
    kicker: "1.A", title: "Motivo", sub: "leer la acción y la inacción",
    body: `
      <p class="lede">Readers can infer a character’s motives from that character’s actions or inactions. Characters’ choices, in speech, action and inaction, reveal what they value.</p>
      ${poem(["Now might I do it pat, now he is praying.", "And now I’ll do’t. And so he goes to heaven;", "And so am I reveng’d. That would be scann’d:", "A villain kills my father, and for that", "I, his sole son, do this same villain send", "To heaven."], "William Shakespeare, Hamlet (c. 1600), acto 3, escena 3")}
      ${poem(["Up, sword, and know thou a more horrid hent:", "When he is drunk asleep; or in his rage …"], "igual")}
      <p>Hamlet finds Claudius alone, kneeling, and does not kill him. He gives a motive: killed at prayer, Claudius would go to heaven, and Hamlet wants him damned. But inaction is evidence too, and readers have long asked whether the stated motive is the real one. Is it the cold logic of revenge, or another of the delays that fill the play, a conscience looking for a reason? The scene then gives the audience something Hamlet cannot know: Claudius rises and says, “My words fly up, my thoughts remain below.” He was not truly praying. The reason for waiting was false.</p>
      <p>A character’s significance often shows in their <b>agency</b>, what they choose to do or refuse to do, and in nuanced description. The figure lays out the two courses and lights the one he takes.</p>
      <p>Exam stems: “Hamlet’s decision not to act primarily reveals,” “Which of the following best describes Hamlet’s reasoning?” A strong answer separates the motive a character <i>states</i> from the motive his actions <i>suggest</i>, and lets the passage decide how far to trust him.</p>
      ${essay("Hamlet spares the kneeling King for a reason so elaborate that it sounds like a pretext, and Claudius’s confession, “my thoughts remain below,” turns that reason into the play’s cruelest irony.")}`,
    cam: { target: [ST.motive - 0.8, 2.4, 0.6], az: -8, el: 12, dist: 56 }, lit: 'paths', look: {}, scene: 'motive',
    fig: "Actuar ahora o esperar",
  },
  {
    kicker: "1.B", title: "Personajes dinámicos y estáticos", sub: "quién cambia, quién permanece y qué significa",
    body: `
      <p class="lede">A dynamic character develops over the narrative and often makes choices that shape its climax or resolution. Some characters remain unchanged, or largely unaffected by events.</p>
      ${prose(["“I will honour Christmas in my heart, and try to keep it all the year.”"], "Charles Dickens, A Christmas Carol (1843), estrofa cuatro")}
      ${prose(["Scrooge was better than his word. He did it all, and infinitely more; and to Tiny Tim, who did NOT die, he was a second father."], "lo mismo, estrofa cinco")}
      <p>The figure plots a reading of Scrooge’s generosity stave by stave (a reading, not a measurement). His line climbs; the change is the plot, and his choices make the ending: Tiny Tim lives because Scrooge acts. His nephew Fred is <b>static</b>: cheerful in Stave One (“A merry Christmas, uncle!”) and cheerful at the end. Static is not a flaw. Fred’s steadiness is the standard Scrooge finally meets.</p>
      <p>Change can be <b>external</b> (health, wealth, position) or <b>internal</b> (psychological, emotional), and one can lead to the other. Scrooge’s inner change shows in outer acts, and the book draws the line for us: the man who “kept the coal-box in his own room” now shouts “Make up the fires.”</p>
      <p><b>Minor characters</b> often stay unchanged because the narrative does not focus on them; they may exist to advance the plot or to interact with major characters. Readers’ interpretations often turn on whether a character changes, and on what that change, or its absence, means.</p>
      <p>Exam stems: “Over the course of the passage, the character’s attitude shifts from … to,” “The contrast between the character’s behavior at the beginning and at the end emphasizes.” Name both ends of a change and the cause.</p>
      ${essay("Fred never changes, and that is why he matters: his unchanged welcome measures how far Scrooge has to travel to accept it.")}`,
    cam: { target: [ST.arc + 2.6, 2.8, 0], az: -4, el: 4, dist: 48 }, lit: 'scroogeArc', look: {}, scene: 'arc',
    fig: "Una línea sube, otra se mantiene plana",
  },
  {
    kicker: "1.B", title: "Cambio por las circunstancias", sub: "hechos externos, cambio interno",
    body: `
      <p class="lede">Changes in a character’s circumstances may lead to changes in that character. Often the change emerges directly from a conflict of values in the narrative.</p>
      ${prose(["Now her bosom rose and fell tumultuously. She was beginning to recognize this thing that was approaching to possess her, and she was striving to beat it back with her will—as powerless as her two white slender hands would have been. When she abandoned herself a little whispered word escaped her slightly parted lips. She said it over and over under her breath: “free, free, free!”"], "Kate Chopin, “The Story of an Hour” (1894)")}
      <p>Louise Mallard is told that her husband has died in a railroad disaster. That is an <b>external</b> change: in one telegram, wife becomes widow. Alone at an open window, among “the new spring life,” she feels an <b>internal</b> one: “There would be no one to live for her during those coming years; she would live for herself.” The conflict of values is in the story’s own words: love against “this possession of self-assertion which she suddenly recognized as the strongest impulse of her being.”</p>
      <p>Then the outer change is undone. Brently Mallard walks in, never near the accident, and she dies. The doctors say “she had died of heart disease—of the joy that kills.” The reader knows better: the inner change could not survive the return of the old circumstance. The figure draws the circumstance as a translucent shell (wife, widow, wife) and the inner change as a red core that the shell’s return extinguishes.</p>
      <p>Exam stems: “The open window primarily serves to,” “The final sentence is ironic because.” Keep cause and effect in order: what changed outside, what changed inside, and which caused which.</p>
      ${essay("Chopin lets an outer change free Louise Mallard inwardly, then reverses the outer change in a single sentence, and the doctors’ diagnosis, “the joy that kills,” shows how little anyone around her can imagine what she lost.")}`,
    cam: { target: [ST.shell, 2.8, 0], az: -6, el: 10, dist: 50 }, lit: 'louise', look: {}, scene: 'shell',
    fig: "Viuda, libre, esposa",
  },
  {
    kicker: "1.B", title: "Epifanía", sub: "una comprensión repentina",
    body: `
      <p class="lede">Characters can change gradually, or suddenly, through a moment of realization, an <b>epiphany</b>. An epiphany lets a character see things in a new light and is often tied to a central conflict.</p>
      ${prose(["Gazing up into the darkness I saw myself as a creature driven and derided by vanity; and my eyes burned with anguish and anger."], "James Joyce, “Araby,” Dubliners (1914): la última oración")}
      <p>The boy in “Araby” has made a quest of his crush. Her name is “like a summons to all my foolish blood”; carrying his aunt’s parcels through the market, “I imagined that I bore my chalice safely through a throng of foes.” He reaches the bazaar late, hears a shop girl’s small talk with two young men, and the hall goes dark: “the light was out.” Then the sentence above. The figure plots a reading of how bright the quest looks to him, rising through the story and dropping to the floor in one sentence. A gradual change (the faint line) would slope; an epiphany falls.</p>
      <p>An epiphany may affect the plot by causing a character to act on the sudden realization. Elizabeth Bennet’s (“Till this moment, I never knew myself”) changes how she treats Darcy and drives the rest of <i>Pride and Prejudice</i>. The boy’s comes on the last line, so its consequence is left to the reader.</p>
      <p>Exam stems: “The final paragraph marks a shift from … to,” “In context, ‘driven and derided by vanity’ suggests that the narrator.” Notice that an older narrator is looking back at a younger self: the realization is the boy’s, the words for it the man’s.</p>
      ${essay("Joyce builds the boy’s errand into a crusade, “my chalice … through a throng of foes,” so that one dark hall and a few overheard words can bring the whole romance down in a single sentence.")}`,
    cam: { target: [ST.epiphany + 0.2, 3.0, 0], az: -4, el: 4, dist: 50 }, lit: 'quest', look: {}, scene: 'epiphany',
    fig: "Una búsqueda, y el momento en que cae",
  },
  {
    kicker: "1.C", title: "Protagonista y antagonista", sub: "quién o qué se opone al personaje principal",
    body: `
      <p class="lede">The main character is the protagonist; the antagonist opposes the protagonist, and may be another character, the protagonist’s internal conflicts, a collective such as society, or nature. A group or force can function as a character.</p>
      ${prose(["No, she must keep silence! What is it that suddenly forbids her and makes her dumb? Has she been nine years growing and now, when the great world for the first time puts out a hand to her, must she thrust it aside for a bird’s sake?"], "Sarah Orne Jewett, “A White Heron” (1886)")}
      <p>Sylvia, a girl of nine living with her grandmother on a farm in the woods, meets a young hunter who collects birds, “stuffed and preserved, dozens and dozens of them,” and wants the white heron. “I would give ten dollars to anybody who could show it to me,” he says. She climbs a great pine at dawn, finds the nest, and then cannot tell him.</p>
      <p>Who is the antagonist? The hunter, as a character; also “the great world” he comes from, a collective with money and its own values; and, in the end, Sylvia herself, since the struggle is between her wish to please him and her loyalty to the heron. The figure turns each kind of opponent toward her in turn.</p>
      <p>Protagonists and antagonists may represent <b>contrasting values</b>, and conflict among characters often arises from their different value systems. The hunter is “most kind and sympathetic,” yet Sylvia “could not understand why he killed the very birds he seemed to like so much.” His values put a price on the heron; hers do not. The figure’s balance weighs “ten dollars” against the heron’s life.</p>
      <p>Exam stems: “The conflict in the passage is primarily between,” “The young man and Sylvia differ chiefly in.” A trap answer makes the hunter a villain; Jewett makes him likable, which is what makes Sylvia’s choice hard.</p>
      ${essay("Jewett makes the hunter kind, so that Sylvia’s real antagonist is her own longing, and her silence becomes a choice of the heron’s life over “the great world” and its ten dollars.")}`,
    cam: { target: [ST.opponents, 2.4, 0], az: -6, el: 16, dist: 56 }, lit: 'sylvia', look: {}, scene: 'opponents',
    fig: "Cuatro clases de oponente",
  },
  {
    kicker: "1.C", title: "Contrapuntos (foils)", sub: "un contraste que ilumina a un personaje",
    body: `
      <p class="lede">Foil characters (foils) illuminate, through contrast, the traits, attributes or values of another character.</p>
      ${poem(["How came he dead? I’ll not be juggled with.", "To hell, allegiance! Vows, to the blackest devil!", "Conscience and grace, to the profoundest pit!", "I dare damnation."], "William Shakespeare, Hamlet (c. 1600), acto 4, escena 5: Laertes")}
      ${poem(["For by the image of my cause I see", "The portraiture of his."], "lo mismo, acto 5, escena 2: Hamlet, sobre Laertes")}
      <p>Laertes and Hamlet share a situation: each has a father killed, each is sworn to revenge. They answer it in opposite ways. Laertes storms the palace and throws conscience “to the profoundest pit”; asked what he would do to show himself his father’s son, he says, “To cut his throat i’ th’ church.” Hamlet, with the King at prayer, put up his sword. Set side by side, Laertes’ speed makes Hamlet’s reflection visible, and Hamlet’s scruples make Laertes’ recklessness frightening. Hamlet himself names the likeness: “by the image of my cause I see / The portraiture of his.”</p>
      <p>A foil works through likeness first: the more two characters share, the more their difference shows. Austen’s narrator marks a foil outright at the Meryton assembly: Bingley “danced every dance … What a contrast between him and his friend!”</p>
      <p>Exam stems: “The contrast between Laertes and Hamlet primarily serves to,” “Bingley functions in the passage chiefly to.” A foil answer names a trait of the main character that the contrast brings out, not merely the difference itself.</p>
      ${essay("Shakespeare gives Laertes Hamlet’s wrong and none of his hesitation, and the contrast turns Hamlet’s delay from weakness into something closer to conscience.")}`,
    cam: { target: [ST.foil, 2.6, 0], az: -6, el: 10, dist: 52 }, lit: 'mirror', look: {}, scene: 'foil',
    fig: "La misma causa, dos respuestas",
  },
  {
    kicker: "1.E", title: "Pensamientos contra acciones", sub: "valores privados y declarados, y complejidad",
    body: `
      <p class="lede">Inconsistencies between characters’ private thoughts and their actual behavior reveal tensions between private and professed values. A character’s competing, conflicting or inconsistent choices make a text complex.</p>
      ${prose(["She stood up in a sudden impulse of terror. Escape! She must escape! Frank would save her. He would give her life, perhaps love, too. But she wanted to live. Why should she be unhappy? She had a right to happiness."], "James Joyce, “Eveline,” Dubliners (1914)")}
      ${prose(["All the seas of the world tumbled about her heart. He was drawing her into them: he would drown her. She gripped with both hands at the iron railing."], "lo mismo, en el muelle")}
      <p>Eveline has promised to leave Dublin with Frank, a sailor, for Buenos Ayres. Her thoughts run one way: “Escape! She must escape!” Her body runs the other: at the boat, she grips the railing and does not move. Neither is false. Her mind has another promise in it too (she promised her dying mother to keep the home together), and the prayer that comes out of her is “to show her what was her duty.” The figure lets her thoughts float toward the ship while her hands stay on the iron.</p>
      <p>The final image is the complexity made visible: “She set her white face to him, passive, like a helpless animal. Her eyes gave him no sign of love or farewell or recognition.” Is it fear, duty, wisdom about Frank, or paralysis? The story will not choose, and an essay should not pretend it does.</p>
      <p>Exam stems: “The contrast between Eveline’s thoughts and her actions at the quay suggests,” “The simile ‘like a helpless animal’ emphasizes.” The trap is an answer that resolves the tension (“she realizes Frank is deceiving her”) when the passage keeps it open.</p>
      ${essay("Joyce gives Eveline every argument for leaving and then a body that will not go, so that the story’s meaning lies in the distance between what she tells herself and what her hands do.")}`,
    cam: { target: [ST.torn + 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thoughts', look: {}, scene: 'torn',
    fig: "Sus pensamientos se van; ella se queda",
  },
  {
    kicker: "1.D", title: "Un personaje y un grupo", sub: "inclusión, exclusión y lo que revelan",
    body: `
      <p class="lede">To understand a character, examine how that character interacts with other characters, groups or forces. A character’s inclusion in a group, or exclusion from it, reveals the group’s attitude toward the character and possibly the character’s attitude toward the group.</p>
      ${prose(["They were all on the stage. They weren’t only the audience, not only looking on; they were acting. Even she had a part and came every Sunday. No doubt somebody would have noticed if she hadn’t been there; she was part of the performance after all."], "Katherine Mansfield, “Miss Brill” (1920)")}
      ${prose(["“But why? Because of that stupid old thing at the end there?” asked the boy. “Why does she come here at all—who wants her? Why doesn’t she keep her silly old mug at home?”"], "igual")}
      <p>Every Sunday Miss Brill sits in the public gardens, listens to the band, and watches the crowd. Earlier she has looked down on the old people on the benches: “odd, silent, nearly all old,” as if they had come “from dark little rooms or even—even cupboards!” Now she imagines herself inside the company, one actor among many. The young couple’s words put her out of it in one stroke.</p>
      <p>Both directions matter. The group’s attitude toward her is plain: “who wants her?” Her attitude toward the group is quieter and more revealing: she wanted to belong to people she had privately judged, and the couple’s word for her, “old,” is her word for them. The figure draws the company as a ring, puts her in it, and closes the ring when she leaves.</p>
      <p>Exam stems: “The boy’s question primarily serves to,” “Miss Brill’s view of the other people in the gardens suggests.” Keep apart what the group thinks of the character and what the character thinks of the group.</p>
      ${essay("Mansfield lets Miss Brill write herself into the Sunday crowd, then hands the verdict to two strangers, whose “who wants her?” repeats the judgment she had passed on everyone else.")}`,
    cam: { target: [ST.ring + 0.8, 2.0, 0.4], az: -4, el: 22, dist: 68 }, lit: 'company', look: {}, scene: 'ring',
    fig: "Dentro de la compañía, luego fuera",
  },
  {
    kicker: "1.E", title: "Respuestas al final", sub: "lo que hace un personaje cuando la historia se cierra",
    body: `
      <p class="lede">A character’s response to the resolution, in words or actions, reveals the character’s own values, and may be inconsistent with the character’s earlier behavior or perspective.</p>
      ${prose([M.BRILL_END], "Katherine Mansfield, “Miss Brill” (1920): el último párrafo")}
      <p>Read the response against the established pattern. Miss Brill’s Sundays are a ritual: the honey-cake, the almond that makes “a great difference,” the kettle lit “in quite a dashing way.” Now she passes the baker’s by. The room she goes home to is “like a cupboard,” the very word she used for the old people she pitied. She puts away the fur “without looking.” She does not say that she is hurt; the crying she hears comes, she thinks, from the box.</p>
      <p>Inconsistencies and unexpected developments affect how readers interpret the character, other characters, the plot, its conflicts, the narrator’s perspective and the setting. Here the break in routine tells us more than any statement could. The displaced sound of crying reveals what she values (her dignity, the fiction that keeps her going) and that she will not, or cannot, face the hurt directly. The same holds for Louise Mallard and Scrooge: the last thing a character does is evidence.</p>
      <p>Exam stems: “The final sentence suggests that Miss Brill,” “The detail that she ‘passed the baker’s by’ primarily indicates.” Ask what changed from the established pattern and what that change reveals.</p>
      ${essay("Miss Brill never names her humiliation; she skips the honey-cake, shuts the fur away “without looking,” and hears its crying instead of her own, and that displacement is the story’s last and sharpest act of characterization.")}`,
    cam: { target: [ST.ring + 1.0, 2.0, 0], az: 8, el: 14, dist: 68 }, lit: 'furbox', look: {}, scene: 'ring',
    fig: "De vuelta a la caja de la piel",
  },
  {
    kicker: "1.E", title: "Del personaje a la afirmación", sub: "convertir una lectura en un ensayo",
    body: `
      <p class="lede">El ensayo de Prose Fiction Analysis suele preguntar cómo desarrolla un autor a un personaje, una relación o la perspectiva compleja de un personaje. Se califica con la rúbrica analítica, de ${E.points} puntos.</p>
      ${rubric}
      <p>La figura construye una respuesta a partir del último párrafo de “Miss Brill”. Cuatro detalles se vuelven <b>evidencia</b> (los bloques azules): “passed the baker’s by,” “like a cupboard,” “without looking,” “something crying.” La evidencia no es un punto por sí sola; lo que lo gana es el comentario que explica la función de cada detalle. Sobre ellos descansa una <b>tesis</b> (roja): una afirmación que alguien podría discutir, sobre lo que muestran los detalles. La tapa delgada es la <b>sofisticación</b>, aquí la ironía de que la juzgan como ella juzgó a otros.</p>
      <ul>
        <li><b>Una tesis que gana el punto</b> es una interpretación defendible, no un resumen: “Mansfield uses Miss Brill’s broken routine to show a woman protecting her dignity by refusing to name her pain.” No: “Miss Brill goes to the park and is insulted.”</li>
        <li><b>El comentario</b> explica cómo cada detalle construye la afirmación: “The room ‘like a cupboard’ returns her own phrase for the old people she pitied, so the insult she overheard has become her verdict on herself.”</li>
        <li><b>La sofisticación</b> viene de la tensión y la complejidad: valores en competencia de un personaje, una ironía que el personaje no puede ver, lecturas alternativas sopesadas, todo sostenido a lo largo del ensayo y no pegado en su última línea.</li>
      </ul>
      <p>Los hábitos de cada página de este capítulo son el método: pregunta quién aporta un detalle, qué perspectiva lo moldea, qué promete o rompe, qué dice una comparación sobre ambos lados, qué revela una acción o una inacción, y qué cambia, o no, al final. Cada respuesta es una oración de comentario.</p>`,
    cam: { target: [ST.claim - 0.2, 2.4, 0], az: -6, el: 10, dist: 52 }, lit: 'thesis', look: {}, scene: 'claim',
    fig: "Detalles que se vuelven afirmación",
  },
];

const ev = s => M.revealU(M.U(s, 'reveal'));
export const PLATES = {
  passage: { text: "El pasaje: tres fragmentos breves de las primeras páginas de A Christmas Carol, una barra por línea. Las líneas marcadas llevan la evidencia.", facts: () => [['lines', `${M.CAROL_LINES.filter(l => l.text).length}`], ['kinds', M.KINDS.join(', ')]] },
  scrooge: { text: "Scrooge, completado por la evidencia: el lector solo sabe lo que el pasaje aporta.", facts: s => [["evidencia recibida", `${ev(s).fly.filter(f => f > 0.98).length} of ${M.EVIDENCE.length}`]] },
  evidence: { text: "La evidencia en tres clases: descripción (esferas), diálogo (cubos), conducta (cilindros). Cada una viaja desde la línea en que está.", facts: () => M.EVIDENCE.map(e => [e.kind, `${e.words} → ${e.trait}`]) },
  view: { text: "Su punto de vista: la perspectiva es cómo un personaje entiende sus circunstancias, moldeada por su pasado, rasgos, prejuicios y relaciones.", facts: () => [] },
  assembly: { text: "El baile de Meryton, la noche en que se conocen los dos personajes principales de la novela.", facts: () => [['source', "Pride and Prejudice, capítulo 3"]] },
  darcy: { text: "El Sr. Darcy: admirado por su persona y sus “ten thousand a year,” luego desagradable por sus modales.", facts: () => [["su comentario", "“She is tolerable”"]] },
  room: { text: "La sala: una perspectiva colectiva, que se invierte en una noche.", facts: () => [['first', M.VIEWS[0].before], ['then', M.VIEWS[0].after]] },
  mrsb: { text: "La Sra. Bennet: su antipatía general “sharpened into particular resentment” porque Darcy desairó a su hija.", facts: () => [["moldeada por", "una relación"]] },
  eliz: { text: "Elizabeth Bennet: oye el desaire y queda “with no very cordial feelings towards him.” Su perspectiva cambiará.", facts: () => [['later', "“Till this moment, I never knew myself.”"]] },
  views: { text: "Cuatro perspectivas de una noche: cada una revela información distinta sobre Darcy, y algo de quien mira.", facts: s => { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return [['now', v.who], ['sees', v.before && t.u < 0.45 ? v.before : v.after], ["moldeada por", v.shaped]]; } },
  gallery: { text: "La galería del Duque en Ferrara. Un monólogo dramático: un hablante, un oyente silencioso y el lector que escucha a escondidas.", facts: () => [['source', "Browning, “My Last Duchess” (1842)"]] },
  portrait: { text: "El retrato de la última Duquesa, de “Fra Pandolf”: la única manera en que ella aparece en el poema.", facts: () => [["ella habla", 'never']] },
  curtain: { text: "La cortina sobre el retrato: “none puts by / The curtain I have drawn for you, but I.” Él controla quién la ve, como controlaba a ella.", facts: () => [["corrida por", "solo el Duque"]] },
  duke: { text: "El Duque: todo lo que dice de su esposa revela sus propios celos, orgullo y crueldad.", facts: () => M.SAYS.map(w => [w.said, w.shows]) },
  envoy: { text: "El enviado del Conde cuya hija el Duque piensa desposar. Nunca habla; la amenaza del poema apunta a la hija de su señor.", facts: () => [['business', "la dote"]] },
  words: { text: "Sus palabras: un comentario sobre la Duquesa (azul) vuelve como una revelación sobre el Duque (rojo).", facts: s => { const t = M.turn(s, 'speaker', M.SAYS.length); return [["dice", M.SAYS[t.k].said], ["muestra", M.SAYS[t.k].shows]]; } },
  pavement: { text: "La acera: donde están los hablantes, mirando hacia arriba.", facts: () => [['speaker', "“We people on the pavement”"]] },
  town: { text: "El pueblo: el “we” del poema. Cada detalle sobre Cory es de ellos.", facts: () => [['they', "trabajaron, esperaron, se privaron"]] },
  pedestal: { text: "La expectativa: construida verso a verso con la descripción que el pueblo hace de Cory, y dejada vacía por el último verso.", facts: () => M.CORY.map((c, i) => [`block ${i + 1}`, c.words]) },
  cory: { text: "Richard Cory, visto solo desde fuera.", facts: () => [["último verso", "“Went home and put a bullet through his head.”"]] },
  gaze: { text: "La mirada del pueblo: su perspectiva es la única que da el poema.", facts: () => [] },
  cmpfloor: { text: "Dos comparaciones en una oración de A Christmas Carol.", facts: () => M.COMPARE.map(c => [c.from, c.words]) },
  flint: { text: "Pedernal: duro y afilado, y la piedra que saca fuego del acero. La comparación guarda un indicio de lo que Scrooge podría llegar a ser.", facts: () => [['traits', M.COMPARE[0].traits.join(', ')]] },
  oyster: { text: "Una ostra: cerrada en su concha. Cerrada no es vacía.", facts: () => [['traits', M.COMPARE[1].traits.join(', ')]] },
  scrooge2: { text: "Scrooge, el personaje comparado: las comparaciones son la perspectiva del narrador sobre él.", facts: () => [] },
  traits: { text: "Los rasgos que cada comparación traspasa a Scrooge.", facts: () => M.COMPARE.map(c => [c.from, c.traits.join(', ')]) },
  chapel: { text: "El rey solo, rezando, el único momento de la obra en que Hamlet podría matarlo sin que se defienda.", facts: () => [['scene', "Acto 3, escena 3"]] },
  claudius: { text: "Claudio, de rodillas. Cuando Hamlet se va, se levanta: “My words fly up, my thoughts remain below. / Words without thoughts never to heaven go.”", facts: () => [["¿rezando de verdad?", 'no']] },
  hamlet: { text: "Hamlet: tiene la oportunidad y no la aprovecha. Su motivo declarado y los motivos que infieren los lectores pueden diferir.", facts: s => [['now', M.motiveStep(M.U(s, 'motive')) || '…']] },
  sword: { text: "La espada: levantada (“And now I’ll do’t”), luego bajada (“Up, sword”).", facts: () => [['used', "aquí no"]] },
  paths: { text: "Dos caminos: actuar ahora o esperar. La inacción es una decisión, y evidencia del motivo.", facts: () => [['taken', 'wait'], ["razón declarada", "condenarlo, no mandarlo al cielo"]] },
  scroogeArc: { text: "Scrooge: un personaje dinámico. Las alturas son una lectura de su generosidad, estrofa por estrofa, dibujada para la figura.", facts: s => { const x = M.arcX(M.U(s, 'arc')); return [['stave', `${Math.min(Math.floor(x), M.STAVES)}`], ['first', "“kept the coal-box”"], ['last', "“Make up the fires”"]]; } },
  fredArc: { text: "Fred: un personaje estático, alegre desde su primera línea hasta la última.", facts: () => [["primera línea", "“A merry Christmas, uncle!”"]] },
  room3: { text: "El cuarto de Louise Mallard, con su ventana abierta y el sillón frente a ella.", facts: () => [['outside', "árboles “all aquiver with the new spring life”"]] },
  louise: { text: "Louise Mallard: lo que siente por dentro, un yo que “would live for herself.”", facts: s => [['now', M.hourStep(M.U(s, 'shell')).step]] },
  circ: { text: "Sus circunstancias, el cambio exterior: esposa, luego viuda, luego otra vez esposa.", facts: s => [['now', M.hourStep(M.U(s, 'shell')).outer || '—']] },
  spring: { text: "Por la ventana: “the delicious breath of rain,” gorriones, “patches of blue sky.” El escenario lleva dentro el cambio interior.", facts: () => [] },
  news: { text: "La noticia: el nombre de Brently Mallard “leading the list of ‘killed.’”", facts: () => [["traída por", "su hermana Josephine y Richards"]] },
  brently: { text: "Brently Mallard, que “had been far from the scene of the accident, and did not even know there had been one.”", facts: () => [["el final", "“the joy that kills”"]] },
  quest: { text: "La búsqueda del niño en “Araby”: qué tan brillante le parece, una lectura dibujada para la figura. Sube, luego cae en una oración.", facts: s => { const t = M.arabyT(M.U(s, 'epiphany')); return [['now', t >= M.EPIPHANY_T ? "después de la epifanía" : 'before']]; } },
  gradual: { text: "Para contrastar: cómo se vería un cambio gradual. Una epifanía es una caída, no una pendiente.", facts: () => [] },
  lamp: { text: "La luz en la sala: “I heard a voice call from one end of the gallery that the light was out.”", facts: () => [['then', "la epifanía"]] },
  woods: { text: "El bosque de “A White Heron”: el hogar de Sylvia y el de la garza.", facts: () => [['source', "Jewett (1886)"]] },
  sylvia: { text: "Sylvia, la protagonista: de nueve años, en casa en el bosque y atrapada entre dos lealtades.", facts: () => [["su decisión", 'silence']] },
  other: { text: "Otro personaje como antagonista: el joven cazador, amable y encantador, que quiere la garza para su colección.", facts: () => [["ofrece", "“ten dollars”"]] },
  group: { text: "Un colectivo como antagonista: “the great world,” que le tiende la mano por primera vez.", facts: () => [['note', 'a group or force can function as a character']] },
  nature: { text: "La naturaleza como antagonista: una tormenta, el mar, el frío. En este cuento la naturaleza es aliada de Sylvia; en otros es la oponente.", facts: () => [] },
  self: { text: "El yo como antagonista: el conflicto interno. El deseo de Sylvia de agradarle contra su lealtad a la garza.", facts: () => [["sus palabras", "“No, she must keep silence!”"]] },
  opposition: { text: "Oposición: la fuerza que empuja contra la protagonista, de cualquier clase de antagonista que muestre el giro.", facts: s => { const t = M.turn(s, 'opponents', M.OPPOSE.length); return [['now', M.OPPOSE[t.k].name], ['here', M.OPPOSE[t.k].ex]]; } },
  balance: { text: "Sus valores en la balanza: el precio del cazador contra la vida de la garza. El conflicto entre personajes surge de sistemas de valores distintos.", facts: () => [['his', M.VALUES.hunter], ['hers', M.VALUES.sylvia]] },
  court2: { text: "Elsinore: dos hijos, dos padres muertos, una obra.", facts: () => [['source', "Hamlet (c. 1600)"]] },
  hamletF: { text: "Hamlet: el personaje que ilumina el contrapunto. Su reflexión se ve por contraste con la rapidez de Laertes.", facts: () => [["responde con", M.FOILS.hamlet.trait]] },
  laertes: { text: "Laertes, el contrapunto: el mismo agravio, nada de vacilación.", facts: () => [["responde con", M.FOILS.laertes.trait], ['says', M.FOILS.laertes.words]] },
  mirror: { text: "El contraste: iguales en su causa, opuestos en su respuesta. Hamlet: “by the image of my cause I see / The portraiture of his.”", facts: () => [['shared', M.SHARED.join('; ')]] },
  sharedc: { text: "Lo que comparten: un contrapunto necesita semejanza antes de que se note su diferencia.", facts: () => M.SHARED.map(t => ['both', t]) },
  bars: { text: "Cómo responde cada uno al agravio: rapidez para actuar y reflexión, dibujadas como barras. Una lectura, no una medición.", facts: () => [["Laertes", M.FOILS.laertes.trait], ["Hamlet", M.FOILS.hamlet.trait]] },
  quay: { text: "El muelle de North Wall, Dublín: la estación “full of soldiers with brown baggages.”", facts: () => [["con destino a", "Buenos Ayres"]] },
  railing: { text: "La barandilla de hierro: lo que sujeta en lugar de la mano de Frank.", facts: () => [["su acto", "“Her hands clutched the iron in frenzy.”"]] },
  ship: { text: "El barco, “with illumined portholes,” que zarpa sin ella.", facts: () => [["su silbato", "“long mournful”"]] },
  eveline: { text: "Eveline: lo que hace, frente a lo que piensa.", facts: s => [['now', M.tornU(M.U(s, 'torn')).grip > 0.5 ? "se aferra a la barandilla" : "piensa en escapar"]] },
  frank: { text: "Frank, un marinero, que “had a home waiting for her” en Buenos Ayres.", facts: () => [["dice", '“Come!”']] },
  thoughts: { text: "Sus pensamientos privados: el argumento para irse. Se van al barco; ella no.", facts: () => M.THOUGHTS.map(t => ["piensa", t]) },
  jardins: { text: "Los Jardins Publiques un domingo: la banda, las bancas, la multitud.", facts: () => [['source', "Mansfield, “Miss Brill” (1920)"]] },
  company: { text: "La compañía: el grupo al que Miss Brill se imagina que pertenece. Cuando ella se va, se cierra sin ella.", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  brill: { text: "Miss Brill, que enseña inglés y le lee el periódico a un inválido, y cree tener “a part” en la función del domingo.", facts: () => [["ha juzgado a", "“odd, silent, nearly all old”"]] },
  couple: { text: "La joven pareja: para ella, “the hero and heroine, of course.” Para ellos, ella estorba.", facts: () => [["su palabra para ella", "“that stupid old thing”"]] },
  remark: { text: "El comentario que la excluye, y el símil que se burla de su piel: “exactly like a fried whiting.”", facts: () => [] },
  room2: { text: "Su cuarto, “like a cupboard”: su propia palabra para el lugar de donde parecían venir los ancianos.", facts: () => [['she', "se quedó sentada mucho tiempo"]] },
  furbox: { text: "La caja de donde salió la piel. Guarda la piel “without looking” y oye el llanto desde la caja.", facts: s => [['now', M.ringStep(M.U(s, 'ring')).step]] },
  passage2: { text: "El último párrafo de “Miss Brill”, una barra por línea; las líneas marcadas son la evidencia.", facts: () => M.CLAIM_EV.map(w => ['detail', `“${w}”`]) },
  essay: { text: "Evidencia y comentario: cada detalle, elegido y explicado. La fila más grande de la rúbrica.", facts: () => [['points', `${R[1].pts} of ${E.points}`]] },
  thesis: { text: "La tesis: una interpretación defendible que la evidencia respalda.", facts: () => [['points', `${R[0].pts}`], ['here', "su sueño de pertenecer se rompe y ella esconde el dolor"]] },
  soph: { text: "Sofisticación: la complejidad, sostenida. Aquí, la ironía de que la juzgan como ella juzgó a otros.", facts: () => [['points', `${R[2].pts}`]] },
};
