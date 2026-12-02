// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every date comes from model.js. Every required work of this unit is under copyright: the pages tell the stories in
// Atlas's own words and quote at most one line of each, attributed. The one long quotation, Darío's “Lo fatal” (1905), is
// public domain (https://es.wikisource.org/wiki/Lo_fatal). The CED's literary terms and themes for each work are from its
// unit guide (Unit 7, pp. 119–126).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const cite = w => `${w.author}, “${w.title}”, <i>${w.book}</i> (${w.year})`;
// one line from a copyrighted work, attributed
const line = (t, w) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${cite(w)}</p>`;
const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => `<li${[4, 8, 11].includes(i) ? ' style="margin-top: .9em"' : ''}>${l}</li>`).join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
// a model sentence for an essay, in Spanish as the exam asks
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const terms = t => `<p style="font: 12px var(--mono); color: var(--muted)">CED terms: ${t}</p>`;

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'El Boom latinoamericano', sub: 'labyrinths, magic and the reader made part of the story',
    body: `
      <p class="lede">In the 1960s, novels written in Latin America were suddenly read all over the world. Julio Cortázar’s <i>Rayuela</i> (${M.BOOM.rayuela}), Carlos Fuentes’s <i>La muerte de Artemio Cruz</i> (${M.BOOM.artemio}) and Gabriel García Márquez’s <i>Cien años de soledad</i> (${M.BOOM.cien}) were translated, argued over and sold in great numbers. Critics called it the <i>Boom</i>.</p>
      <p>This unit reads eight short stories. Some came before the Boom: Borges and Rulfo wrote in the 1950s, and the Boom writers learned from them. Isabel Allende’s story comes after it, from ${W.palabras.year}. The figure puts each author’s country on the map and each story on a timeline, with the Boom decade in blue.</p>
      <p>Three ideas run through the unit. <b><i>Lo real maravilloso</i></b> (the marvelous real) is Alejo Carpentier’s phrase from ${M.BOOM.carpentier}: Latin America’s history and nature are already astonishing. <b><i>Realismo mágico</i></b> (magical realism) is a way of narrating: the impossible is told in the same calm voice as the everyday, and no one in the story is surprised. And the <b>active reader</b>: these stories break the order of time, mix planes of reality and leave endings open, so the reader has to build the story.</p>
      <p>Every story here is still under copyright, so this chapter tells them in its own words and quotes at most a line of each. On the exam you will meet them as excerpts. What you need to bring is what this chapter teaches: the shape of each story, its narrator, its central devices and its context.</p>
      <p>Listen to a short interview (written for Atlas; the critic is fictional) about the Boom. On the exam, an interview is played once.</p>
      ${listen(M.INTERVIEW, M.INTERVIEW_OPTS)}`,
    cam: { target: [ST.boom, 0, 1.5], az: 0, el: 60, dist: 78 }, lit: 'countries', look: {}, scene: 'boom',
    fig: 'The authors’ countries, the works’ years',
  },
  {
    kicker: '1.C', title: 'Borges y yo', sub: 'Jorge Luis Borges, El hacedor (1960): the public and the private self',
    body: `
      <p class="lede">In one page of prose, a narrator called “yo” describes another man, “Borges”: the famous writer whose name appears in a biographical dictionary. The narrator walks through Buenos Aires and lives; Borges gets the credit and the fame.</p>
      <p>The two share everything. The narrator likes hourglasses, maps, eighteenth-century typography, etymologies, the taste of coffee and Stevenson’s prose; Borges likes them too, but vainly, turning them into the props of an actor. Over the years the narrator gives Borges more and more of himself, even his literary games with time and infinity. In the figure, the tastes pass one by one from the blue “yo” to the red “Borges” on his plinth.</p>
      <p>The key device is <i>desdoblamiento</i> (splitting of the self into two). It turns the old theme of <i>la dualidad del ser</i> into a puzzle: the narrator says he is losing himself to the public figure, and the text we are reading is itself a piece of literature signed “Borges”. The last line makes the reader face that paradox:</p>
      ${line('“No sé cuál de los dos escribe esta página.”', W.borges)}
      <p>The narrator is first person (<i>narrador en primera persona</i>), but the first person is the problem: which person? That is why the CED lists <i>ambigüedad</i>, <i>perspectiva</i> and <i>paradoja</i> for this text, and the theme of <i>la creación literaria</i>: the author as a character his own writing creates.</p>
      ${terms('narrador en primera persona, ambigüedad, perspectiva, paradoja · themes: la dualidad del ser, la imagen pública y la imagen privada, la introspección, la creación literaria')}
      ${essay('En “Borges y yo”, el desdoblamiento convierte la identidad en una paradoja: el texto que leemos es la prueba de que “Borges” ha ganado.')}`,
    cam: { target: [ST.borges, 2.2, 0], az: -6, el: 16, dist: 44 }, lit: 'borges', look: {}, scene: 'borges',
    fig: 'Yo and Borges, and the page between them',
  },
  {
    kicker: '2.E', title: 'El Sur', sub: 'Borges, Ficciones (1956): two lineages, a journey, an ambiguous ending',
    body: `
      <p class="lede">Juan Dahlmann is a librarian in Buenos Aires in ${M.SUR.year}. One grandfather, Johannes Dahlmann, was a German pastor who arrived in ${M.SUR.arrived}; the other, Francisco Flores, was a soldier killed by a lance on the frontier. Dahlmann chooses the second lineage, the <i>criollo</i> one, and dreams of the South, where he keeps a ranch.</p>
      <p>The plot runs as the figure walks: hurrying up a stair with a newly bought copy of <i>The Thousand and One Nights</i>, he gashes his head; fever, septicemia, the sanatorium, an operation. Recovered, he takes the train south. At a country store (<i>almacén</i>) some young farmhands taunt him; an old gaucho throws him a dagger; Dahlmann, who does not know how to fight, picks it up and goes out to the plain. The last words are that he “sale a la llanura”.</p>
      <p>The context is Argentina’s old opposition between <i>civilización</i> and <i>barbarie</i>, Sarmiento’s terms from <i>Facundo</i> (1845): the European city of books against the gaucho plain. Dahlmann carries both in his blood. The South he travels to is also a journey into the past and into the literature he has read.</p>
      <p>The ending is <b>ambiguous</b>. Borges himself suggested the story can be read as a direct account of events or in another way. The second reading: Dahlmann never left the sanatorium, and the duel is the death he would have chosen, dreamed on the operating table. Many details repeat (the store’s owner looks like a sanatorium employee), which supports the dream. In the figure, a blue dome falls over the second half of the journey at the end of each loop: the dream reading.</p>
      ${terms('narrador omnisciente, ambigüedad, imagen, prefiguración, trama, desdoblamiento · themes: las sociedades en contacto, el nacionalismo y el regionalismo, el machismo, la relación entre el tiempo y el espacio')}
      ${essay('La llanura de “El Sur” es a la vez un lugar y un deseo: Dahlmann, hombre de biblioteca, elige morir como su abuelo criollo, y Borges deja abierto si lo hace o lo sueña.')}`,
    cam: { target: [ST.sur, 1.4, 0.6], az: -4, el: 26, dist: 56 }, lit: 'dahlmann', look: {}, scene: 'sur',
    fig: 'From the library to the plain',
  },
  {
    kicker: '1.D', title: 'No oyes ladrar los perros', sub: 'Juan Rulfo, El Llano en llamas (1953): a father, a son, a hope',
    body: `
      <p class="lede">At night, an old man walks a road toward the town of Tonaya, carrying his grown son Ignacio on his shoulders. Ignacio is badly wounded. The father cannot see the way, so he keeps asking his son, whose head is above his, whether he hears the dogs that would mean the town is near.</p>
      <p>Most of the story is <b>dialogue</b> (<i>diálogo</i>), framed by a brief, spare narrator. Through it we learn who Ignacio is: a thief and a killer who has murdered people, his own godfather among them. The father carries him not out of love for the son, he says, but for the son’s dead mother. He curses Ignacio as he carries him. The <i>tono</i> (tone) is harsh and grieving at once.</p>
      <p>The dogs are the story’s great device. Their barking stands for the town, for help, for hope; and it is never heard while Ignacio could still answer. At the end, at Tonaya, the father sets the son down and hears the dogs barking everywhere. His reproach is the story’s last line:</p>
      ${line('“No me ayudaste ni siquiera con esta esperanza.”', W.perros)}
      <p>Ignacio has probably died on the way; the story never says so, and the reader infers it from his silence and his limp hands. That is <i>prefiguración</i> (foreshadowing) through <i>ambiente</i> and <i>atmósfera</i>: the moon, the single shadow the two cast together, the silence. The context is rural Jalisco after the Revolution, a land of violence and poverty where language is spare.</p>
      ${terms('narrador omnisciente, diálogo, tono, prefiguración, ambiente, atmósfera · themes: las relaciones interpersonales, las relaciones familiares, la comunicación o falta de comunicación, el amor y el desprecio')}`,
    cam: { target: [ST.perros, 1.8, 0], az: -6, el: 18, dist: 52 }, lit: 'hijo', look: {}, scene: 'perros',
    fig: 'The road to Tonaya',
  },
  {
    kicker: '2.E', title: 'Chac Mool', sub: 'Carlos Fuentes, Los días enmascarados (1954): the old god in the new city',
    body: `
      <p class="lede">Filiberto, a government clerk in Mexico City, drowns on a holiday in Acapulco. A friend goes to bring back the body and reads Filiberto’s diary on the way. The diary tells the story inside the story.</p>
      <p>Filiberto collected pre-Columbian art. At a market, La Lagunilla, he bought a replica of a <i>Chac Mool</i>, the reclining stone figure associated with the rain god, and put it in his basement. The pipes leak, the basement floods, and the statue changes: moss, then softness, then skin. It comes alive, takes over the house and turns its owner into a servant. Filiberto flees to Acapulco, to the sea, and drowns. The figure runs that change: the water (blue) rises, the stone (grey) becomes flesh (red).</p>
      <p>The frame (the friend reading the diary) lets Fuentes keep two readings open: Filiberto went mad, or the god is real. The last scene settles nothing and settles everything. When the friend reaches the house with the coffin, the door is opened by “un indio amarillo” in a dressing gown, wearing cheap lotion and makeup, who tells him to take the body down to the basement.</p>
      <p>The theme is <i>el tiempo lineal y el tiempo circular</i>: modern, bureaucratic Mexico assumes the Aztec past is dead and collectible, and the past returns, wanting water and obedience. Fuentes’s Mexico lives in two times at once. The story is fantastic rather than strictly magical-realist, since Filiberto is terrified by what happens.</p>
      ${terms('realismo mágico, ambigüedad, desdoblamiento, flashback, personificación, atmósfera, prefiguración, símbolo, suspenso · themes: el tiempo y el espacio, la trayectoria y la transformación, las relaciones de poder')}`,
    cam: { target: [ST.chac + 1, 0.6, 0], az: 8, el: 20, dist: 52 }, lit: 'chacmool', look: {}, scene: 'chac',
    fig: 'Stone into flesh',
  },
  {
    kicker: '1.E', title: 'La noche boca arriba', sub: 'Julio Cortázar, Final del juego (1956): two planes, one man',
    body: `
      <p class="lede">A young man on a motorcycle swerves to avoid a woman crossing the street and crashes. In the hospital, with a broken arm, he dreams he is a Moteca fleeing through a marsh and jungle, hunted by the Aztecs in a <i>guerra florida</i>, the “flowery war” waged to take captives for sacrifice.</p>
      <p>The story alternates the two planes, as the figure’s steps do: the accident, the hospital, the jungle, the hospital, the flight, the stone. Each plane wakes from the other, and the joins between them are sensory: smells, the fever, the heat, lying face up. Those are the CED’s terms for this story: <i>ambiente</i>, <i>atmósfera</i>, <i>sinestesia</i>, <i>suspenso</i>.</p>
      <p>The epigraph sets the frame before the story starts:</p>
      ${line('“Y salían en ciertas épocas a cazar enemigos; le llamaban la guerra florida.”', W.noche)}
      <p>At the end comes the reversal. Lying face up on the sacrificial stone, the Moteca understands that the real dream was the other one: a huge city, a metal insect humming between his legs. The planes trade places, as they do at the end of each loop in the figure. A reader who trusted the modern world as the real one is caught out.</p>
      <p>That is the Boom’s active reader at work. Cortázar makes us assume, then corrects us; the circular structure joins Aztec and modern time. The <i>desdoblamiento</i> of the man into two links this story to “Borges y yo” and “Chac Mool”.</p>
      ${terms('ambigüedad, desdoblamiento, flashback, ambiente, atmósfera, sinestesia, suspenso · themes: el tiempo y el espacio, el tiempo lineal y el tiempo circular, la construcción de la realidad')}`,
    cam: { target: [ST.noche, 2, 1], az: -10, el: 18, dist: 46 }, lit: 'hombre', look: {}, scene: 'noche',
    fig: 'Two planes, and the reversal',
  },
  {
    kicker: '2.B', title: 'La siesta del martes', sub: 'Gabriel García Márquez, Los funerales de la Mamá Grande (1962): dignity under the town’s gaze',
    body: `
      <p class="lede">A poor woman and her twelve-year-old daughter, both in mourning, ride a train through the banana country to a hot town where they know no one. They arrive at siesta time, when everything is shut, and go to the parish house to ask for the key to the cemetery.</p>
      <p>Only slowly does the reader learn why. The week before, a widow living alone shot a young man trying to force her door at night. He was the woman’s son, Carlos Centeno, a boxer turned thief; he lies in the town’s cemetery with no name. The priest, uneasy, asks her questions. She answers without shame and without tears. Her one explanation is that she taught him never to steal what someone else needed to eat:</p>
      ${line('“Yo le decía que nunca robara nada que le hiciera falta a alguien para comer.”', W.siesta)}
      <p>The narration is mostly external (<i>narrador observador</i>): we see her stillness, her hands, the way she makes the girl put on her shoes, and infer her grief and dignity. The <i>ambiente</i> (the heat, the empty streets, the siesta) gives way at the end to the town’s gaze: people gather at their windows and doors to watch. The priest’s sister offers an umbrella. The mother takes the girl’s hand and walks out into the street. The figure fills the windows with watchers as she walks.</p>
      <p>The CED groups this story with <i>las divisiones socioeconómicas</i> and <i>el sistema patriarcal</i>: the poor stranger against the town and its church. Its <i>realismo</i> and <i>verosimilitud</i> are worth noticing: no magic at all, from the author of <i>Cien años de soledad</i>.</p>
      ${terms('descripción, ambiente, flashback, diálogo, narrador observador, realismo, verosimilitud · themes: las sociedades en contacto, las divisiones socioeconómicas, las relaciones familiares, el sistema patriarcal')}`,
    cam: { target: [ST.siesta, 1, 0], az: -8, el: 30, dist: 52 }, lit: 'madre', look: {}, scene: 'siesta',
    fig: 'A walk at siesta time',
  },
  {
    kicker: '1.B', title: 'El ahogado más hermoso del mundo', sub: 'García Márquez (1968; in La increíble y triste historia…, 1972): a village remade',
    body: `
      <p class="lede">Children on a barren cape find a drowned man washed up on the beach. He is enormous, heavier than any man, taller than any door. The women of the village, a place of about ${M.HOUSES} houses, clean him and discover he is also the most handsome man they have ever seen.</p>
      <p>The women imagine his life. They decide he must be called Esteban; they sew him clothes; they picture how he would have had to stoop through their doors. At first the men are jealous and impatient. Then they too are won over. The village gives him the most splendid funeral it can, chooses relatives for him from among themselves, and returns him to the sea.</p>
      <p>The change is the point. After Esteban, the villagers know their houses are too narrow, their courtyards bare. They will paint their houses bright colours, widen their doors, plant flowers on the cliffs, so that ships passing will know the place. The figure shows the drowned man growing as the villagers look at him, then the houses repainted and widened. The story’s last words name the village “el pueblo de Esteban”.</p>
      <p>This is <i>realismo mágico</i> in its purest form, told by a <i>narrador observador</i> who never doubts. The main device is <i>hipérbole</i> (hyperbole): his size, his beauty, the women’s grief grow without limit, and the exaggeration carries the theme of <i>el individuo y la comunidad</i>. A stranger, even a dead one, can transform how a community sees itself. Its subtitle calls it “un cuento para niños”.</p>
      ${terms('descripción, ambiente, diálogo, narrador observador, hipérbole, desdoblamiento · themes: las relaciones interpersonales, el individuo y la comunidad, la trayectoria y la transformación')}`,
    cam: { target: [ST.ahogado, 1, 1.6], az: 0, el: 34, dist: 52 }, lit: 'ahogado', look: {}, scene: 'ahogado',
    fig: 'The drowned man and the village',
  },
  {
    kicker: '1.F', title: 'Dos palabras', sub: 'Isabel Allende, Cuentos de Eva Luna (1989): the power of words',
    body: `
      <p class="lede">Belisa Crepusculario chose her own name. Born into extreme poverty, she survives a drought, discovers that words can be sold, learns to read and write, and travels from fair to fair selling them: verses, love letters, insults, dreams.</p>
      <p>The opening insists on that choice: the name was not given at her baptism or picked by her mother; she went looking for it herself. A woman who names herself is already a woman who makes things with words.</p>
      <p>One day the men of a feared Colonel kidnap her. The Colonel, tired of war, wants to become President, and needs a speech. Belisa writes it; the crowds that hear it are won over. As a gift, she whispers to him <b>two secret words</b> for his use alone. The reader is never told what they are. The Colonel cannot forget them, or her; his man, el Mulato, brings Belisa back so that she will “return his manhood”, and the story ends as she takes the Colonel’s hand.</p>
      <p>The figure separates the two kinds of language: the speech goes out to everyone (paper tokens to the crowd); the two words go only to him (red). The implied meaning is that public words win power, but private words win the person. The withheld words are the story’s <i>ambigüedad</i>: the reader fills them in.</p>
      <p>Allende writes after the Boom, but inherits its devices: a storyteller’s <i>narrador omnisciente</i>, <i>hipérbole</i>, a hint of the marvelous. She turns them toward <i>la construcción del género</i>: a poor woman, armed only with words, tames a warlord.</p>
      ${terms('ambiente, atmósfera, diálogo, narrador omnisciente, hipérbole, crónica, gradación, trama, desenlace · themes: la construcción del género, la sexualidad, las relaciones de poder, la comunicación o falta de comunicación, el proceso creativo')}`,
    cam: { target: [ST.palabras, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'dospalabras', look: {}, scene: 'palabras',
    fig: 'A speech for all, two words for one',
  },
  {
    kicker: '3.A', title: 'Writing the text comparison', sub: 'Q4: a required work beside one you have never seen',
    body: `
      <p class="lede">The fourth free-response question gives you two texts on one theme: an excerpt of a required work and a text not on the list. You have about ${M.EXAM.q4Min} minutes to compare how each develops the theme, analyzing at least one literary device in each. It is scored out of ${M.EXAM.q4Pts}: content 1–5 and language 1–5. You write in Spanish.</p>
      <p>Practise with a public-domain poem, Rubén Darío’s “Lo fatal”, and the theme <i>la introspección</i>:</p>
      ${poem(M.FATAL, 'Rubén Darío, “Lo fatal”, <i>Cantos de vida y esperanza</i> (1905)')}
      <p>First, mark devices in each text (the red lines). In Darío: the opening comparison, which envies the tree and the stone for feeling little or nothing (“no hay dolor más grande que el dolor de ser vivo”); then the <i>polisíndeton</i>, the chain of “y … y … y” that piles fear on fear without rest; then the open question at the end. In “Borges y yo”: the <i>desdoblamiento</i> of the self into “yo” and “Borges”, and the paradox of the last line.</p>
      <p>Second, tie every device to the theme (the arcs to the blue block), and compare. Both speakers examine themselves and find that self-knowledge hurts. Darío’s speaker suffers from being conscious at all; Borges’s narrator suffers from becoming a public figure he cannot tell apart from himself. Both end in uncertainty: “¡y no saber a dónde vamos, / ni de dónde venimos!” and “no sé cuál de los dos…”.</p>
      <p>Third, the thesis: a comparison, not two summaries.</p>
      ${essay('Tanto Darío como Borges presentan la introspección como una herida: en “Lo fatal” el polisíndeton acumula el miedo de la conciencia, y en “Borges y yo” el desdoblamiento hace que el yo se pierda en su propia imagen pública.')}`,
    cam: { target: [ST.compara, 1.6, 0.6], az: 0, el: 14, dist: 46 }, lit: 'tema', look: {}, scene: 'compara',
    fig: 'Two texts, one theme',
  },
];

const nowBoom = s => M.WORKS[M.boomK(M.U(s, 'boom'))];
export const PLATES = {
  map: { text: 'Latin America as paper relief: where the unit’s authors lived and wrote.', facts: () => [['authors', `${new Set(M.WORKS.map(w => w.author)).size}`], ['works', `${M.WORKS.length}`]] },
  countries: { text: 'The country of the work lit now, raised in red.', facts: s => [['now', `${nowBoom(s).title} · ${nowBoom(s).country}`]] },
  pins: { text: 'The places the stories come from or are set near.', facts: () => [...new Set(M.WORKS.map(w => w.city))].map(c => [c, M.WORKS.filter(w => w.city === c).map(w => w.author.split(' ').at(-1)).filter((a, i, x) => x.indexOf(a) === i).join(', ')]) },
  timeline: { text: `The works by year of first book publication, ${M.TL.from}–${M.TL.to}; the Boom decade in blue.`, facts: () => M.WORKS.map(w => [`${w.year}`, w.title]) },
  yo: { text: 'The private self: the one who walks Buenos Aires and lives.', facts: () => [['he likes', 'hourglasses, maps, coffee, Stevenson']] },
  borges: { text: 'The public author, raised on fame: the name in the biographical dictionary.', facts: () => [['he gets', 'the tastes, turned into an actor’s props']] },
  pagina: { text: 'The page we are reading: written by one of the two, the narrator cannot say which.', facts: () => [['device', 'paradoja']] },
  gustos: { text: 'The narrator’s tastes, passing one by one to Borges.', facts: () => M.TASTES.map((t, i) => [`${i + 1}`, t]) },
  pregunta: { text: 'The last line’s question, never answered.', facts: () => [['effect', 'ambigüedad']] },
  linajes: { text: `Dahlmann's two grandfathers: Johannes Dahlmann, a German pastor (arrived ${M.SUR.arrived}), and Francisco Flores, lanced on the frontier. He chooses the criollo one.`, facts: () => [['blue', 'Europe, books'], ['red', 'the criollo past']] },
  ciudad: { text: 'Buenos Aires: the library where he works, the sanatorium where he nearly dies.', facts: () => [['stands for', 'civilización']] },
  tren: { text: 'The train south: out of the city and back in time.', facts: () => [['he reads', 'The Thousand and One Nights']] },
  llanura: { text: 'The plain: the almacén, the old gaucho, the dagger, the duel.', facts: () => [['stands for', 'barbarie, and his chosen death']] },
  dahlmann: { text: 'Juan Dahlmann, a librarian who dreams of being his criollo grandfather.', facts: s => [['now', M.SUR.stops[Math.min(Math.floor(M.surU(M.U(s, 'sur')).walk * M.SUR.stops.length), M.SUR.stops.length - 1)]]] },
  sueno: { text: 'The second reading: perhaps he dies in the sanatorium and dreams the death he would have wanted.', facts: () => [['support', 'details from the sanatorium repeat in the South']] },
  camino: { text: 'The road at night, from the hills toward Tonaya.', facts: () => [['light', 'the moon only']] },
  tonaya: { text: 'Tonaya, where there is a doctor: the end of the walk.', facts: () => [['state', 'Jalisco']] },
  luna: { text: 'The moon: the light by which the father walks, and by which their one shadow falls.', facts: () => [['device', 'ambiente, atmósfera']] },
  padre: { text: 'The father, old and exhausted, carrying the son he curses.', facts: () => [['he carries him', 'for the dead mother']] },
  hijo: { text: 'Ignacio on his father’s shoulders: a robber and a killer, silent, probably dead before they arrive.', facts: s => [['answering', M.perrosU(M.U(s, 'perros')).walk > 0.6 ? 'no longer' : 'barely']] },
  perros: { text: 'The barking: heard only at the end, when the hope it stood for is gone.', facts: () => [['symbol of', 'help, the town, hope']] },
  casa: { text: 'Filiberto’s house in Mexico City, and its basement.', facts: () => [['where the god lives', 'the basement']] },
  agua: { text: 'The water from the leaking pipes: the rain god’s element, which brings the statue to life.', facts: s => [['level', `${Math.round(100 * M.chacU(M.U(s, 'chac')).water)}%`]] },
  chacmool: { text: 'The Chac Mool, bought as a replica at La Lagunilla: stone, then moss, then flesh.', facts: s => [['now', M.chacU(M.U(s, 'chac')).flesh > 0.5 ? 'alive' : 'stone']] },
  acapulco: { text: 'Acapulco: Filiberto flees to the sea and drowns there.', facts: () => [['found by', 'his friend, who reads the diary']] },
  filiberto: { text: 'Filiberto, a clerk and a collector, whose diary is the inner story.', facts: () => [['narration', 'the diary within the friend’s frame']] },
  diario: { text: 'The diary, read by the friend: the frame that keeps two readings open.', facts: () => [['readings', 'madness, or the god is real']] },
  ciudad2: { text: 'The city and the hospital: the motorcycle, the crash, the ward.', facts: () => [['read first as', 'reality']] },
  selva: { text: 'The jungle of the guerra florida, and the stone at the top of the temple.', facts: () => [['read first as', 'a dream']] },
  hombre: { text: 'One man, two worlds; each wakes from the other.', facts: s => [['episode', M.EPISODES[M.nocheU(M.U(s, 'noche')).ep]]] },
  tiempo: { text: 'The order of the episodes: blue in the city, red in the jungle.', facts: () => M.EPISODES.map((e, i) => [`${i + 1}`, e]) },
  pueblo: { text: 'The town, shut for the siesta.', facts: () => [['hour', 'early afternoon']] },
  casacural: { text: 'The priest’s house, where she asks for the cemetery key.', facts: () => [['she asks for', 'la llave del cementerio']] },
  tren2: { text: 'The train through the banana plantations.', facts: () => [['passengers', 'a mother and her daughter']] },
  madre: { text: 'The mother: in mourning, upright, unashamed of her son.', facts: () => [['her son', 'Carlos Centeno']] },
  nina: { text: 'The daughter, twelve, holding the flowers.', facts: () => [['she carries', 'flowers for the grave']] },
  mirada: { text: 'The town at its windows: curiosity and judgment.', facts: s => [['watching', `${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`]] },
  playa: { text: 'The barren cape and the sea that brings Esteban and takes him back.', facts: () => [['before', 'no flowers, narrow doors']] },
  aldea: { text: `The village of about ${M.HOUSES} houses, repainted and widened after him.`, facts: s => [['changed', `${Math.round(100 * M.ahogadoU(M.U(s, 'ahogado')).paint)}%`]] },
  ahogado: { text: 'Esteban, the drowned man: the hyperbole made a body.', facts: () => [['device', 'hipérbole']] },
  mujeres: { text: 'The women, who clean him, name him and imagine his life.', facts: () => [['they name him', 'Esteban']] },
  belisa: { text: 'Belisa Crepusculario, seller of words.', facts: () => [['she sells', 'verses, letters, insults, dreams']] },
  coronel: { text: 'The Colonel, who wants to be President and becomes unable to forget her.', facts: () => [['his man', 'el Mulato']] },
  discurso: { text: 'The speech she writes him: public words, for the crowd.', facts: () => [['effect', 'the crowds are won']] },
  pueblo2: { text: 'The crowd who hear the speech.', facts: () => [['they hear', 'the speech, not the two words']] },
  dospalabras: { text: 'The two secret words, her gift: never revealed to the reader.', facts: () => [['device', 'ambigüedad']] },
  fatal: { text: 'Darío, “Lo fatal” (1905): not on the required list. Red: the lines with the devices.', facts: () => [['devices', 'comparison, polisíndeton, the open question']] },
  borgesyo: { text: 'Your notes on “Borges y yo”: on the exam you get an excerpt; here, your summary.', facts: () => [['devices', 'desdoblamiento, paradoja']] },
  tema: { text: 'The theme the prompt names: la introspección. Every device is tied to it.', facts: () => [['ties', `${M.FATAL_MARKS.length + 2}`]] },
  tesis: { text: 'The thesis: one sentence comparing how both texts develop the theme.', facts: () => [['scored', `content 1–5, language 1–5`]] },
};
