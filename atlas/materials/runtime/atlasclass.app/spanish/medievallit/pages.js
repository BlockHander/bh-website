// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Both required works are public domain and quoted from es.wikisource (URLs
// beside them); El conde Lucanor in its medieval spelling as the manuscript edition prints it.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;

// https://es.wikisource.org/wiki/Romance_de_la_p%C3%A9rdida_de_Alhama (the version with the Abencerrajes)
export const ALHAMA = [
  'Paseábase el rey moro', 'por la ciudad de Granada,', 'desde la puerta de Elvira', 'hasta la de Vivarambla', '—¡Ay de mi Alhama!', '',
  'Cartas le fueron venidas', 'que Alhama era ganada.', 'Las cartas echó en el fuego,', 'y al mensajero matara.', '—¡Ay de mi Alhama!', '',
  'Descabalga de una mula', 'y en un caballo cabalga,', 'por el Zacatín arriba', 'subido se había al Alhambra.', '—¡Ay de mi Alhama!', '',
  'Como en el Alhambra estuvo,', 'al mismo punto mandaba', 'que se toquen sus trompetas,', 'sus añafiles de plata.', '—¡Ay de mi Alhama!', '',
  'Y que las cajas de guerra', 'apriesa toquen el arma,', 'porque lo oigan sus moros,', 'los de la Vega y Granada.', '—¡Ay de mi Alhama!', '',
  'Los moros, que el son oyeron,', 'que al sangriento Marte llama,', 'uno a uno y dos a dos', 'juntado se ha gran batalla.', '—¡Ay de mi Alhama!', '',
  'Allí habló un moro viejo,', 'de esta manera hablara:', '—¿Para qué nos llamas, rey?', '¿Para qué es esta llamada?', '—¡Ay de mi Alhama!', '',
  '—Habéis de saber, amigos,', 'una nueva desdichada:', 'que cristianos de braveza', 'ya nos han ganado Alhama.', '—¡Ay de mi Alhama!', '',
  'Allí habló un alfaquí,', 'de barba crecida y cana:', '—Bien se te emplea, buen rey,', 'buen rey, bien se te empleara.', '—¡Ay de mi Alhama!', '',
  '—Mataste los Bencerrajes,', 'que eran la flor de Granada;', 'cogiste los tornadizos', 'de Córdoba la nombrada.', '—¡Ay de mi Alhama!', '',
  'Por eso mereces, rey,', 'una pena muy doblada:', 'que te pierdas tú y el reino,', 'y aquí se pierda Granada.', '—¡Ay de mi Alhama!',
];
const SRC_ALHAMA = 'Anónimo, “Romance de la pérdida de Alhama” (romance fronterizo, siglo XV)';
const SRC_LUCANOR = `Don Juan Manuel, <i>El conde Lucanor</i> (${M.LUCANOR.done}), Exemplo XXXV`;
const W = M.EXAM;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'La época medieval', sub: 'frames, fables and frontier ballads',
    body: `
      <p class="lede">For almost eight centuries, from ${M.YEARS.from} to ${M.YEARS.to}, the Iberian Peninsula was shared, and fought over, by Christians, Muslims and Jews. Its first literature in Spanish grew up on that frontier.</p>
      <p>The figure runs the clock from ${M.YEARS.from}, when Muslim armies crossed from North Africa, to ${M.YEARS.to}. The blue land is <i>al-Ándalus</i>, Muslim Iberia; the red is the Christian kingdoms of the north (Asturias, then León, Castile, Navarre, Aragon and Portugal) as they push south. Toledo falls to Castile in 1085, Córdoba in 1236, Seville in 1248. After that only the Nasrid kingdom of Granada is left, until it surrenders on 2 January ${M.YEARS.to}. (The frontier is drawn as a band of latitude: a picture of the movement, not a border.)</p>
      <p>Both of this unit’s works come from that frontier. Don Juan Manuel, a nephew of King Alfonso X, finished <i>El conde Lucanor</i> in ${M.LUCANOR.done}; its Exemplo XXXV is set among <i>moros</i>. The anonymous “Romance de la pérdida de Alhama” mourns a Muslim town lost to Castile in ${M.ALHAMA.taken}, ten years before Granada itself.</p>
      <p>Few people could read. Stories travelled by voice: <i>juglares</i> (minstrels) sang and recited news, epics and ballads from town to town, and even written books were made to be read aloud. That is why repetition, refrains and simple, strong rhythm matter so much in this unit: they are memory aids for listeners.</p>
      <p>The CED gives this unit about ${M.CLASS_PERIODS[0]}–${M.CLASS_PERIODS[1]} class periods. For each required work you should be able to do five things: explain its themes, identify its literary terms and their effect, define its genre, say how it reflects its period, and discuss the contexts that shaped it. On the exam, the ${W.mcq} multiple-choice questions (${W.listen} listening, ${W.read} reading) and the ${W.frq} free-response questions all ask for some mix of those five.</p>`,
    cam: { target: [ST.iberia, 0, 1.5], az: 0, el: 56, dist: 44 }, lit: 'andalus', look: {}, scene: 'iberia',
    fig: 'Iberia, 711–1492',
  },
  {
    kicker: '2.C', title: 'El conde Lucanor and its frame', sub: 'a count, his counsellor, and fifty-one stories',
    body: `
      <p class="lede">Every story in <i>El conde Lucanor</i> sits inside the same frame: the young count Lucanor brings a problem to his counsellor Patronio, and Patronio answers with a story.</p>
      <p>The genre is the <i>exemplo</i> (in modern Spanish <i>ejemplo</i>, from the Latin <i>exemplum</i>): a short tale told to teach a lesson. The book’s first part holds ${M.LUCANOR.exemplos} of them. Each follows the same five steps, which the figure runs in order: the count asks; Patronio tells a story; he applies it to the count’s case; Don Juan, “porque lo tovo por buen enxiemplo”, has it written in the book; and he adds two lines of verse that sum up the moral (<i>la moraleja</i>).</p>
      ${/* https://es.wikisource.org/wiki/Conde_Lucanor/Ejemplo_35 */ ''}${prose([
        'Otra vez fablava el conde Lucanor con Patronio, et díxole:',
        '—Patronio, un mío criado me dixo quel’ traían cassamiento con una muger muy rica et aun, que es más onrada que él, et que es el casamiento muy bueno para él, sinon por un enbargo que ý ha, et el enbargo es éste: díxome quel’ dixeran que aquella muger que era la más fuerte et más brava cosa del mundo.'],
        SRC_LUCANOR)}
      <p>A story inside a story is a <i>metacuento</i> (a frame tale, or tale within a tale). The frame changes how we read the inner story. Exemplo XXXV is not told for its own sake: it is advice from one powerful man to another about a servant’s marriage, and it ends by widening the lesson to “todos los omnes que ovierdes a fazer” (all the people you have dealings with).</p>
      <p>Notice the medieval spelling: <i>fablava</i> for <i>hablaba</i>, <i>et</i> for <i>y</i>, <i>muger</i> for <i>mujer</i>, <i>dixo</i> for <i>dijo</i>. Most classroom editions modernize it, so the exam may print “un mozo que casó con una mujer muy fuerte y muy brava”. Either way, the frame, the dialogue and the closing verses identify the work.</p>
      ${essay('Don Juan Manuel frames each exemplo as counsel to a nobleman, so the story is always a tool for governing: how to read people and how to act on them.')}`,
    cam: { target: [ST.frame, 1.4, 0], az: -8, el: 24, dist: 46 }, lit: 'exemplo', look: {}, scene: 'frame',
    fig: 'The frame and the story inside it',
  },
  {
    kicker: '1.A', title: 'Exemplo XXXV: the wedding night', sub: 'a dog, a cat, a horse, and a wife who obeys',
    body: `
      <p class="lede">A good but poor young man asks to marry the richest girl in town, whom no one will marry because she is “the strongest and fiercest thing in the world”. Her own father warns that the marriage will kill him.</p>
      <p>The families leave the couple alone for the wedding supper, as the <i>moros</i> do. Before she can say a word, he orders the dog to bring water for his hands. When it does not, he kills it. He does the same to the cat, “et fizo dél más de çient pedaços”. Then he orders his horse, his only horse, and kills it too. Only then does he turn to his wife:</p>
      ${prose([
        'Et assentósse et cató a cada parte, teniendo la espada sangrienta en el regaço; et desque cató a una parte et a otra et non vio cosa viva, bolvió los ojos contra su muger muy bravamente et díxol’ con grand saña, teniendo la espada en la mano:',
        '—Levantadvos et datme agua a las manos.',
        'La muger, que non esperava otra cosa sinon que la despedaçaría toda, levantóse muy apriessa et diol’ agua a las manos.'],
        SRC_LUCANOR)}
      <p>The structure is a <i>gradación</i> (climax): three orders, three refusals, three killings, each worse than the last. The horse matters most, because it is the one thing he cannot afford to lose; killing it proves that he means it. The violence is told with <i>hipérbole</i> (hyperbole): a hundred pieces of cat, blood over the table and the cloth and the fire. The figure stacks the orders as steps. The fourth, the wife’s, is a different colour: it is the one the first three were staged for.</p>
      <p>At dawn the relatives creep to the door expecting to find him dead, and the bride hushes them in terror: “¡Callad, sinon todos, también vós como yo, todos somos muertos!” From then on, the narrator says, she was “muy bien mandada” and they lived very well.</p>
      <p>Multiple-choice questions on comprehension check that you can follow a medieval plot: who gives which order, why the horse matters, what the relatives expect at dawn.</p>`,
    cam: { target: [ST.table + 1.4, 1.2, 0], az: -12, el: 30, dist: 42 }, lit: 'animales', look: {}, scene: 'table',
    fig: 'Three orders before the fourth',
  },
  {
    kicker: '1.B', title: 'Power, marriage and a moro setting', sub: 'what the exemplo teaches, and how to read it now',
    body: `
      <p class="lede">The moral is not “men should rule their wives” so much as “show who you are at the start”. The story proves it with a second husband who tries the same trick too late.</p>
      <p>A few days later the father-in-law copies his son-in-law and kills a rooster. His wife is not impressed:</p>
      ${prose(['—A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos.'], SRC_LUCANOR)}
      <p>The figure sets the two marriages on two balances. The young man’s tips his way on the first night. The father-in-law’s does not move, because the moment has passed. Don Juan’s verses state the lesson:</p>
      ${poem(['Si al comienço non muestras qui eres,', 'nunca podrás después cuando quisieres.'], SRC_LUCANOR)}
      <p>The CED lists this work under <b>las relaciones de poder</b> (power relations), <b>el machismo</b> and <b>las sociedades en contacto</b>. Power: the lesson is about authority, and Patronio extends it to how the count should treat everyone he deals with. <i>Machismo</i>: the “problem” is a woman who is strong and fierce, and the happy ending is her terror and obedience. A modern reader can name that directly and still explain what the text values. Societies in contact: a Christian nobleman sets a tale of good conduct among Muslims, “un omne bueno que era moro”, and treats their customs (the wedding supper) with respect. The book draws on Arabic and Eastern story collections as well as Latin ones.</p>
      <p>Its genre relatives are the <i>fábula</i> (fable) and the exemplum. The CED’s comparison is Aesop’s “The Tortoise and the Hare” (“La tortuga y la liebre”): both are short narratives with a stated moral, but Aesop’s actors are animals, while here the animals are only victims and the actors are people. Shakespeare’s <i>The Taming of the Shrew</i> tells a similar story centuries later.</p>
      ${essay('The rooster, killed “tarde”, turns a story about violence into a lesson about timing: authority, for Don Juan Manuel, is fixed at the first encounter.')}`,
    cam: { target: [ST.power, 1.6, 0], az: -6, el: 18, dist: 46 }, lit: 'yerno', look: {}, scene: 'power',
    fig: 'Too late: the second balance',
  },
  {
    kicker: '2.C', title: 'The romancero', sub: 'eight syllables, one assonance, a refrain',
    body: `
      <p class="lede">A <i>romance</i> (ballad) is a narrative poem of eight-syllable lines with one assonant rhyme in every even line. The <i>romances viejos</i> were sung in the fourteenth and fifteenth centuries and printed in the sixteenth.</p>
      <p><b>Counting syllables.</b> A Spanish verse counts to its last stressed syllable and adds one. Two vowels that meet across a word boundary merge into one syllable (<i>sinalefa</i>): “se el”, “de El”, “mi Al”. So “Paseábase el rey moro” is Pa-se-á-ba-<b>se el</b>-rey-<b>mo</b>-ro: the last stress falls on the seventh syllable, <i>mo</i>, and the line has eight. That is the <i>verso octosílabo</i>. (A line ending on a stressed syllable, <i>aguda</i>, counts one more; one ending in an <i>esdrújula</i>, one fewer.) The figure counts the opening lines block by block.</p>
      <p><b>Rhyme.</b> <i>Rima asonante en los versos pares</i>: only the vowels from the last stress on rhyme, and only in even lines. Gra<b>na</b>da, Viva<b>ram</b>bla, ga<b>na</b>da, ma<b>ta</b>ra, ca<b>bal</b>ga: every one is á-a, all the way through. Odd lines don’t rhyme at all (<i>versos sueltos</i>).</p>
      <p><b>Refrain.</b> An <i>estribillo</i> is a line that comes back. “¡Ay de mi Alhama!” returns after every four lines, ${M.ALHAMA.refrains} times in all, and it keeps the same á-a.</p>
      <p><b>Beginning in the middle.</b> Romances start <i>in medias res</i> and leave out what a listener can supply: we meet the king already pacing his city, with no account of the war.</p>
      <p>All of this is how an oral poem is built to be remembered and performed. When the CED asks you to “relate a text to its genre”, these are the features to name, and then to connect to meaning: the refrain turns a news report into a lament.</p>`,
    cam: { target: [ST.octo - 4.6, 0.8, 0], az: -4, el: 46, dist: 34 }, lit: 'rima', look: {}, scene: 'octo',
    fig: 'Eight syllables, á-a',
  },
  {
    kicker: '1.D', title: 'Romance de la pérdida de Alhama', sub: 'the loss told from the losing side',
    body: `
      <p class="lede">In February ${M.ALHAMA.taken} Castilian troops took Alhama, a fortified town about ${M.ALHAMA.km} km south-west of Granada. The ballad imagines the news reaching the king of Granada, Muley Hacén. It is a <i>romance fronterizo</i> (a frontier ballad).</p>
      <p>${listen(ALHAMA.slice(0, 11).filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: 'Escucha el romance', kind: 'reading', plays: 2 })}</p>
      ${/* https://es.wikisource.org/wiki/Romance_de_la_p%C3%A9rdida_de_Alhama */ ''}${poem(ALHAMA, SRC_ALHAMA)}
      <p>Read for the <b>perspective</b>. A Christian audience sang this song about a Christian victory, yet the voice is wholly on the Moorish side: the ballad follows the king from the gate of Elvira to the Alhambra, gives the old Moor and the <i>alfaquí</i> (a scholar of Islamic law) their own words, and repeats the king’s grief, “¡Ay de mi Alhama!”, eleven times. The enemy is “cristianos de braveza”. The loss is shown as a human tragedy, not a triumph.</p>
      <p>Read for the <b>turn</b>. The king acts, but not wisely: he burns the letters and kills the messenger, as if the news could be destroyed with its bearer. The call to arms gathers his people, and then the alfaquí turns the poem: “Bien se te emplea, buen rey” (it serves you right). He blames the king’s own crimes, the killing of the Abencerrajes, “la flor de Granada”, and foretells the end: “que te pierdas tú y el reino, / y aquí se pierda Granada.” Written knowing that Granada fell in ${M.ALHAMA.fell}, the prophecy is <i>dramatic irony</i>.</p>
      <p>The CED’s terms for this poem are <i>in medias res</i>, <i>verso octosílabo</i>, <i>estribillo</i> and <i>rima asonante en los versos pares</i>; its themes, <b>las sociedades en contacto</b>, <b>las relaciones de poder</b> and <b>el imperialismo</b>.</p>
      ${essay('The refrain grows heavier as the poem goes on: first the king’s cry at the news, at the end an echo of the alfaquí’s verdict that the whole kingdom will follow Alhama.')}`,
    cam: { target: [ST.alhama + 0.4, 1.4, 0.4], az: -14, el: 34, dist: 54 }, lit: 'rey', look: {}, scene: 'alhama',
    fig: 'The king’s ride, and the verdict',
  },
  {
    kicker: '4.B', title: 'The same loss in paint, and the form five centuries on', sub: 'Pradilla, 1882; Lorca, 1928',
    body: `
      <p class="lede">The second short-answer question on the exam pairs an excerpt with a work of art. The CED suggests two companions for this romance: a painting of the same history, and a twentieth-century ballad in the same form.</p>
      <p><b>The painting.</b> ${M.PRADILLA.artist}’s <i>${M.PRADILLA.title}</i> (${M.PRADILLA.year}, oil on canvas, ${M.PRADILLA.where}) shows the end that the alfaquí predicts. Boabdil, the last Nasrid king, rides out from Granada with a small escort to surrender the city to Isabel and Fernando, who wait on horseback with their court and soldiers; the towers of the city stand behind. Painted in the nineteenth century as national history, it is a scene of Christian triumph, yet it gives the defeated king a central place, as the romance gives the losing side its voice.</p>
      <p>To compare a text and an artwork: name the shared theme (the loss of Granada; <b>las relaciones de poder</b>; <b>el imperialismo</b>); show how each work presents it (the romance through a voice, a refrain and a prophecy; the painting through composition, the two groups facing each other across the ground); then connect the theme to the text’s genre or period (an oral frontier ballad of the fifteenth century).</p>
      <p><b>The form, renewed.</b> Federico García Lorca’s <i>${M.LORCA.book}</i> (${M.LORCA.year}) uses the same octosílabos and even-line assonance (here ó-o) for modern ballads of Andalusian gypsies:</p>
      ${/* Romancero gitano (Madrid: Revista de Occidente, 1928), p. 79: https://es.wikisource.org/wiki/P%C3%A1gina:Romancero_gitano.djvu/83 */ ''}${poem(['Antonio Torres Heredia,', 'hijo y nieto de Camborios,', 'con una vara de mimbre', 'va a Sevilla a ver los toros.'], `Federico García Lorca, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>${M.LORCA.book}</i> (${M.LORCA.year})`)}
      <p>Count it: An-to-nio-To-rres-He-<b>re</b>-dia, eight; Cam-<b>bo</b>-rios and <b>to</b>-ros rhyme ó-o in the even lines. Lorca keeps the old form’s <i>in medias res</i> opening and its spare narration, and adds a poetic voice of startling images (“Moreno de verde luna”). Chapter 6 reads the whole poem.</p>`,
    cam: { target: [ST.compare + 0.6, 2.2, 0], az: -4, el: 12, dist: 52 }, lit: 'pradilla', look: {}, scene: 'compare',
    fig: 'Text, art, and the form renewed',
  },
  {
    kicker: '5.B', title: 'The short answer: text explanation', sub: 'author and period, the theme, the whole work',
    body: `
      <p class="lede">Free-response question 1 prints an excerpt from a required work with no title or author, names a course theme, and gives you about ${W.q1Min} minutes for one paragraph in Spanish. It is scored ${W.q1Pts} points: content 1–3 and language 1–3.</p>
      <p>The prompt has a fixed shape: <i>Lee el fragmento. Luego, en un párrafo, identifica el autor y el período de la obra a la que pertenece el fragmento. Luego explica el desarrollo del tema de … en el fragmento en relación con la obra completa.</i></p>
      ${prose(['Et daquel día adelante, fue aquella su muger muy bien mandada et ovieron muy buena bida.', 'Et dende a pocos días, su suegro quiso fazer assí como fiziera su yerno, et por aquella manera mató un gallo, et díxole su muger: —A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos.'], SRC_LUCANOR)}
      <p>Say the theme is <b>las relaciones de poder</b>. The figure takes three pieces of evidence from the excerpt, one for each move:</p>
      <p><b>1. Author and period.</b> The spelling (<i>muger</i>, <i>fazer</i>, <i>et</i>), the husband who kills animals to be obeyed and the tag “dende a pocos días” mark the exemplo of the young man and the brave wife: Don Juan Manuel, <i>El conde Lucanor</i>, la Edad Media (siglo XIV). A 3 in content needs the period right; the author can be missing.</p>
      <p><b>2. The theme in the excerpt.</b> Power in the household is won once and for all: the wife is “muy bien mandada” from that day; the father-in-law’s rooster fails because “ya bien nos conosçemos”.</p>
      <p><b>3. The whole work.</b> Connect it outward: the frame turns the story into advice for the count on how to deal with everyone, and the closing verses state it.</p>
      ${essay('Este fragmento pertenece a <i>El conde Lucanor</i> de Don Juan Manuel, obra de la Edad Media (siglo XIV). En él se desarrolla el tema de las relaciones de poder: el mancebo ya ha impuesto su autoridad la noche de bodas, y por eso su mujer queda “muy bien mandada”. En cambio, cuando el suegro mata un gallo, su esposa se burla de él porque “ya bien nos conosçemos”: el poder no se gana tarde. En la obra completa, Patronio usa este exemplo para aconsejar al conde que muestre desde el principio quién es, como dicen los versos finales: “Si al comienço non muestras qui eres, / nunca podrás después cuando quisieres.”')}
      <p>Language counts as much as content: varied vocabulary for literary analysis (<i>se desarrolla</i>, <i>en cambio</i>, <i>la moraleja</i>), accurate verb tenses and accents.</p>`,
    cam: { target: [ST.explain - 1.5, 2, 0], az: -4, el: 14, dist: 64 }, lit: 'pasos', look: {}, scene: 'explain',
    fig: 'Evidence into a paragraph',
  },
];

const yearNow = s => Math.round(M.yearAt(M.U(s, 'iberia')));
export const PLATES = {
  iberia: { text: 'The Iberian Peninsula as paper relief: Spain and Portugal.', facts: s => [['year', `${yearNow(s)}`]] },
  kingdoms: { text: 'The Christian kingdoms of the north, growing south over eight centuries (the Reconquista).', facts: () => [['Toledo', '1085'], ['Seville', '1248'], ['Granada', '1492']] },
  andalus: { text: 'Al-Andalus, Muslim Iberia: almost the whole peninsula in the eighth century; after 1248 the kingdom of Granada alone. The frontier is drawn as a band of latitude: a picture, not a border.', facts: s => [['year', `${yearNow(s)}`], ['ends', `2 January ${M.YEARS.to}`]] },
  cities: { text: 'Cities where Christians, Muslims and Jews lived side by side, and changed hands.', facts: () => [['Córdoba', 'the caliphate’s capital'], ['Granada', 'the last Muslim kingdom']] },
  time: { text: `The timeline, ${M.YEARS.from}–${M.YEARS.to}; red marks: El conde Lucanor (${M.LUCANOR.done}) and the fall of Alhama (${M.ALHAMA.taken}).`, facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  book: { text: `El conde Lucanor, finished by Don Juan Manuel (${M.LUCANOR.born}–${M.LUCANOR.died}) in ${M.LUCANOR.done}.`, facts: () => [['exemplos', `${M.LUCANOR.exemplos}`], ['genre', 'exemplo (cuento didáctico)']] },
  marco: { text: 'The frame: the count Lucanor asks for advice; his counsellor Patronio answers with a story.', facts: s => [['now', M.FRAME_STEPS[M.frameStep(M.U(s, 'frame'))]]] },
  exemplo: { text: 'The exemplo: the story inside the frame (a metacuento).', facts: () => [['here', 'el mancebo y la mujer brava']] },
  moraleja: { text: 'Don Juan’s closing verses, the moral of the story.', facts: () => [['1', '“Si al comienço non muestras qui eres,”'], ['2', '“nunca podrás después cuando quisieres.”']] },
  casa: { text: 'The young man’s house on the wedding night. By the custom of the moros, the families leave the couple alone until morning.', facts: () => [['they expect', 'to find him dead']] },
  mozo: { text: 'The young man: good and capable, but poor. He chooses the marriage and plans the night.', facts: () => [['he kills', 'the dog, the cat, his only horse']] },
  mujer: { text: 'The wife: the “strongest and fiercest thing in the world”, silent all night, obedient after.', facts: s => [['now', M.tableU(M.U(s, 'table')).obey > 0.5 ? 'gives him water' : 'watches, says nothing']] },
  animales: { text: 'The three animals, each ordered to bring water for his hands, each killed for not obeying.', facts: () => M.ANIMALS.map((a, i) => [`${i + 1}`, a.name]) },
  escalada: { text: 'The escalation (gradación): each order and killing worse than the last; the fourth order, to the wife, is the one the others were for.', facts: s => [['orders given', `${Math.min(Math.floor(M.tableU(M.U(s, 'table')).k) + (M.tableU(M.U(s, 'table')).obey > 0.5 ? 1 : 0), 4)} of 4`]] },
  sala: { text: 'Two marriages side by side: the son-in-law’s, and the father-in-law’s.', facts: () => [['moral', 'show who you are at the start']] },
  yerno: { text: 'The young man shows his authority on the first night, and the balance of the house tips his way.', facts: () => [['when', 'al comienzo']] },
  suegro: { text: 'The father-in-law copies him and kills a rooster. Nothing changes: “ya bien nos conosçemos.”', facts: () => [['when', 'tarde']] },
  gallo: { text: 'A rooster: a small and late imitation of the horse.', facts: () => [['his wife', '“tarde vos acordastes”']] },
  versos: { text: 'The opening lines of the romance, one block per syllable (sinalefas joined), stressed syllables raised.', facts: () => M.OCTO.map(l => [l.line, `${l.syl.length}`]) },
  rima: { text: 'Rima asonante en los versos pares: á-a, from the last stress on. The refrain keeps it too.', facts: () => [['even lines', 'Granada · Vivarambla'], ['refrain', 'Alhama']] },
  granada: { text: 'Granada as a plan (not to scale): the gates of Elvira and Vivarambla, the Zacatín, the hill of the Alhambra.', facts: () => [['the ride', M.RIDE.join(' → ')]] },
  alhambra: { text: 'The Alhambra, the Nasrid palace-fortress, where the king has the trumpets and war drums sounded.', facts: () => [['he orders', '“trompetas”, “añafiles de plata”, “cajas de guerra”']] },
  rey: { text: 'The Moorish king of Granada (historically Muley Hacén). He burns the letters and kills the messenger.', facts: () => [['refrain', '“¡Ay de mi Alhama!”']] },
  cartas: { text: `The letters with the news: Alhama, about ${M.ALHAMA.km} km south-west, is taken (${M.ALHAMA.taken}).`, facts: () => [['he', 'burns them']] },
  moros: { text: 'The Moors of the Vega and of Granada gather at the call, and an old Moor asks why.', facts: () => [['he asks', '“¿Para qué nos llamas, rey?”']] },
  alfaqui: { text: 'The alfaquí, an expert in Islamic law: he blames the king’s killing of the Abencerrajes and foretells the loss of Granada.', facts: () => [['verdict', '“Bien se te emplea, buen rey”'], ['prophecy', '“y aquí se pierda Granada”']] },
  romance: { text: 'The romance on the page; red: the refrain.', facts: () => [['lines', `${M.ALHAMA.lines}`], ['refrains', `${M.ALHAMA.refrains}`]] },
  pradilla: { text: `${M.PRADILLA.title} (${M.PRADILLA.year}): Boabdil (blue) rides out to surrender Granada to Isabel and Fernando and their court (red).`, facts: () => [['artist', M.PRADILLA.artist], ['where', M.PRADILLA.where]] },
  lorca: { text: `Lorca’s “Prendimiento de Antoñito el Camborio” (${M.LORCA.book}, ${M.LORCA.year}): octosílabos, even-line assonance ó-o.`, facts: () => [['form', 'romance']] },
  fragmento: { text: 'The end of Exemplo XXXV, as the exam might print it, without title or author.', facts: () => M.END_MARKS.map((m, i) => [`${i + 1}`, M.END_LINES[m.line]]) },
  pasos: { text: 'The three moves of the paragraph: identify author and period; explain the theme in the excerpt; connect it to the whole work.', facts: () => M.STEPS.map((s, i) => [`${i + 1}`, s]) },
  parrafo: { text: `One paragraph in Spanish: ${W.q1Pts} points (content 3, language 3).`, facts: () => [['time', `about ${W.q1Min} min`]] },
};
