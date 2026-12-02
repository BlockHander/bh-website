// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Public-domain texts are copied from es.wikisource (the URL beside each);
// San Manuel Bueno, mártir (1931) is still under US copyright, so it is described, not quoted (the one line given is the
// Apostles' Creed, which the novel's villagers recite). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const prose = (paras, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

// Darío, “A Roosevelt”, Cantos de vida y esperanza (1905), as in the Madrid edition of 1918 (its punctuation kept):
// https://es.wikisource.org/wiki/A_Roosevelt
const ROOSEVELT = ['Es con voz de la Biblia, o verso de Walt Whitman,', 'que habría que llegar hasta ti, Cazador!', 'Primitivo y moderno, sencillo y complicado,', 'con un algo de Washington y cuatro de Nemrod!', 'Eres los Estados Unidos,', 'eres el futuro invasor', 'de la América ingenua que tiene sangre indígena,', 'que aun reza a Jesucristo y aun habla en español.'];
// a listening passage written for Atlas: a short talk on Modernismo, by a (fictional) Mexican professor
const LECTURE = [['A', 'El modernismo nació en América, no en España. En 1888 el nicaragüense Rubén Darío publicó en Chile un libro breve, Azul, y con él cambió la manera de escribir en nuestra lengua. Los modernistas buscaban la música del verso, los colores, los perfumes, los cisnes y las princesas de tierras lejanas. Pero no todo era evasión. Después de 1898, cuando los Estados Unidos entraron en Cuba y Puerto Rico, el mismo Darío escribió poemas sobre el destino de la América hispana, como “A Roosevelt”. En España, ese mismo año de derrota hizo que un grupo de escritores, la llamada Generación del 98, mirara hacia adentro: hacia Castilla, hacia la fe y hacia la identidad del país.']];

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'La Generación del 98 y el Modernismo', sub: 'a lost empire, a new continent of letters',
    body: `
      <p class="lede">In ${M.WAR.start} Spain lost a short war with the United States, and with it the last of its empire: by the Treaty of Paris it gave up ${M.WAR.lost.join(', ')}. Spaniards called it simply “el Desastre”.</p>
      <p>Writers on both sides of the Atlantic answered that year. In Spain a group later named the ${es('Generación del 98')} turned inward, asking what Spain was, what it believed and what was left of it. In Spanish America, where a new poetry called ${es('Modernismo')} had begun a decade earlier, writers asked what their own America was and what it owed, or feared from, the rising power to the north.</p>
      <p>The figure maps the unit: Spain in blue; in red, Cuba and Puerto Rico, lost in ${M.WAR.treaty} (the Philippines and Guam lie off this map); and the places its five required works come from. José Martí wrote in Cuba and in exile in New York; Rubén Darío was born in Nicaragua; Antonio Machado and Miguel de Unamuno wrote in Castile; Horacio Quiroga, born in Uruguay, set his stories in the jungle of Misiones, Argentina.</p>
      <p>The required readings are Martí’s essay “Nuestra América” (${W.marti.y}), Darío’s poem “A Roosevelt” (${W.roosevelt.y}), Machado’s poem “He andado muchos caminos” (${W.machado.y}), Quiroga’s story “El hijo” (${W.quiroga.y}) and Unamuno’s short novel <i>San Manuel Bueno, mártir</i> (${W.unamuno.y}). The CED gives the unit about ${M.PERIODS[0]}–${M.PERIODS[1]} class periods.</p>
      <p>As in every unit, the course asks five things of each work: its themes, its literary devices and their effect, its genre, how it reflects its period or movement, and the contexts that shaped it. The exam’s ${M.EXAM.mcq} multiple-choice questions (${M.EXAM.listen} of them on audio) and ${M.EXAM.frq} free-response questions test all five, in Spanish.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 62, dist: 84 }, lit: 'colonies', look: {}, scene: 'map',
    fig: 'The year 1898 and the unit’s writers',
  },
  {
    kicker: '2.C', title: 'Two movements', sub: 'Modernismo in the Americas, the Generación del 98 in Spain',
    body: `
      <p class="lede">The unit holds two movements that overlap in time but face different ways. Relating a text to its period or movement is a core skill, and the exam’s first free-response question asks you to name the period of an excerpt.</p>
      <p><b>${es('Modernismo')}</b> (in red on the strip) began in Spanish America. Its usual starting date is Darío’s <i>Azul…</i>, published in Valparaíso, Chile, in 1888; Martí’s prose and early verse are counted among its forerunners. The ${es('modernistas')} wanted a new music in Spanish verse, renewed meters, rich colour and sensation (${es('sinestesia')}), exotic and classical images (swans, princesses, Greek gods) and a cosmopolitan culture. After 1898 the movement also turned to public themes: Hispanic identity and the power of the United States.</p>
      <p><b>The ${es('Generación del 98')}</b> (in blue) is a Spanish group: Unamuno, Machado, Azorín, Pío Baroja, Valle-Inclán and others, named after the “Disaster” (Azorín gave the label currency in 1913). Their writing is sober rather than ornamental. It returns to the landscape of Castile, to Spain’s history and soul, and to personal questions of faith, doubt and death.</p>
      <p>Listen to a short talk on the two movements, as the exam’s listening section might give it. On the real exam a presentation is played once.</p>
      ${listen(LECTURE, { lang: 'es-MX', label: 'Escucha la presentación', kind: 'lecture', plays: 1 })}
      <p>The figure sets the five works on the strip: red blocks for the Americas’ Modernismo and its heirs, blue for the Spaniards of 1898.</p>`,
    cam: { target: [ST.movements + 1, 1, 0.4], az: 0, el: 40, dist: 58 }, lit: 'modernismo', look: {}, scene: 'movements',
    fig: 'Modernismo and the Generación del 98, 1880–1940',
  },
  {
    kicker: '2.E', title: '“Nuestra América”', sub: 'José Martí, 1891: know yourselves before the giant comes',
    body: `
      <p class="lede">“Nuestra América” is an essay (${es('ensayo')}), published in January ${W.marti.y} in New York and Mexico City by José Martí, a Cuban poet in exile who would die fighting for Cuban independence in 1895. Its argument: the young republics of Spanish America must know their own peoples and govern by that knowledge, not by imported models, and must unite before a powerful neighbour that does not know them.</p>
      ${/* Martí, “Nuestra América” (1891): https://es.wikisource.org/wiki/Nuestra_América (marked “sin fuente”; every quoted line cross-checked, source: https://derechos.org/nizkor/cuba/doc/josemarti.html) */ ''}${prose([
        'Ya no podemos ser el pueblo de hojas, que vive en el aire, con la copa cargada de flor, restallando o zumbando, según la acaricie el capricho de la luz, o la tundan y talen las tempestades: ¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!'],
        'José Martí, “Nuestra América” (1891)')}
      <p>The essay argues through ${es('metáforas')} (metaphors). The scattered “pueblo de hojas”, at the mercy of every wind, must become trees standing in a row: unity as defence. The “gigante de las siete leguas”, from the fairy-tale boots that cover seven leagues a stride, is the United States, whose ambitions Martí had watched at the Pan-American Conference in Washington (1889–90). At home the danger is a ${es('tigre')} that waits “detrás de cada árbol”: the colonial past that lives on inside the republics (“La colonia continuó viviendo en la república”).</p>
      <p>The cure is self-knowledge. “El gobierno ha de nacer del país.” “La universidad europea ha de ceder a la universidad americana.” The world may be grafted on, “pero el tronco ha de ser el de nuestras repúblicas”. Even a sour wine is a point of pride: “El vino, de plátano; y si sale agrio, ¡es nuestro vino!”</p>
      <p>CED terms for the work: ${es('metáfora, símil, símbolo, metonimia, hipérbole, tono, antítesis, paradoja')}. Themes: ${es('las sociedades en contacto')}; ${es('el imperialismo')}; ${es('el nacionalismo y el regionalismo')}. Notice the antitheses that carry the argument: “el libro importado” against “el hombre natural”, “la falsa erudición” against “la naturaleza”.</p>
      ${essay('Martí convierte la geografía en argumento: el “pueblo de hojas” que se dispersa con el viento debe hacerse fila de árboles, porque sólo una América que se conoce a sí misma podrá detener al “gigante de las siete leguas”.')}`,
    cam: { target: [ST.marti - 1, 1.8, 0], az: -6, el: 22, dist: 34 }, lit: 'trees', look: {}, scene: 'marti',
    fig: 'The trees fall into line',
  },
  {
    kicker: '1.C', title: '“A Roosevelt”', sub: 'Rubén Darío, 1904: an apostrophe to the hunter',
    body: `
      <p class="lede">Darío wrote “A Roosevelt” in ${M.POEM_YEAR}, a year after the United States backed Panama’s secession from Colombia to build its canal, and published it in <i>Cantos de vida y esperanza</i> (${M.BOOK_YEAR}). It is ${es('Modernismo')} turned to politics.</p>
      ${poem(ROOSEVELT, 'Rubén Darío, “A Roosevelt”, <i>Cantos de vida y esperanza</i> (1905), lines 1–8')}
      <p>The whole poem is an ${es('apóstrofe')} (apostrophe): the poetic voice speaks straight to Theodore Roosevelt, “Cazador”, the big-game hunter. It builds his portrait from ${es('antítesis')} and ${es('paradojas')}: “Primitivo y moderno, sencillo y complicado”, “un algo de Washington y cuatro de Nemrod” (the biblical hunter-king). He is “el futuro invasor” of “la América ingenua”.</p>
      <p>Then the poem turns on one word, “No.”, and on “Mas”, to answer with “la América nuestra”: a long ${es('enumeración')} of what it has that the US lacks, from the poet-king Netzahualcóyotl and Moctezuma to “la América católica, la América española”. The imagery is mythic and sensual (“vive de luz, de fuego, de perfume, de amor”), and the Andes become a body whose “vértebras enormes” tremble when the US moves (${es('prosopopeya')}, personification). The Statue of Liberty “levanta su antorcha en Nueva York”, lighting “el camino de la fácil conquista”: liberty as an ironic ${es('símbolo')}.</p>
      <p>The last line delivers the blow: “Y, pues contáis con todo, falta una cosa: Dios!” The figure stacks the two halves, the US in blue and “la América nuestra” in red, with the one empty place on the blue stack.</p>
      <p>Form: mostly ${es('alejandrinos')} (14 syllables, 7 + 7) mixed with shorter lines, a free, Whitman-like movement the CED lists as ${es('verso libre')}. Themes: ${es('las sociedades en contacto, el imperialismo, el nacionalismo y el regionalismo')}.</p>`,
    cam: { target: [ST.roosevelt, 2.4, 0.6], az: 0, el: 14, dist: 30 }, lit: 'america', look: {}, scene: 'roosevelt',
    fig: 'Two Americas, stacked',
  },
  {
    kicker: '1.C', title: '“He andado muchos caminos”', sub: 'Antonio Machado: the walker who has seen two kinds of people',
    body: `
      <p class="lede">Antonio Machado (Seville, 1875 – Collioure, 1939) collected this poem in <i>Soledades. Galerías. Otros poemas</i> (${W.machado.y}), the expanded form of his first book, <i>Soledades</i> (1903). Its speaker is a traveller who has seen the world and sorts its people into two kinds.</p>
      ${/* Machado, Soledades. Galerías. Otros poemas (2nd ed., 1919), II: https://es.wikisource.org/wiki/He_andado_muchos_caminos */ ''}${poem(M.MACHADO, 'Antonio Machado, “He andado muchos caminos”, <i>Soledades. Galerías. Otros poemas</i>')}
      ${listen(M.MACHADO.filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: 'Escucha el poema', kind: 'reading', plays: 2 })}
      <p>The form is the old ballad’s: ${M.MACHADO.filter(Boolean).length} ${es('octosílabos')} with ${es('rima asonante')} in ${M.ASSONANCE} on the even lines (veredas, riberas, tristezas, negra…). The figure counts the first line: “He‿an-da-do-mu-chos-ca-mi-nos”, eight syllables once “He andado” is joined by ${es('sinalefa')}, the last stress on the seventh.</p>
      <p>The opening is ${es('hipérbole')} (hyperbole): “cien mares”, “cien riberas”. Then the two peoples. The bad are proud and gloomy, “borrachos de sombra negra” (a ${es('metáfora')}: drunk not on wine but on darkness), and “pedantones al paño”, hidden watchers who “miran, callan y piensan / que saben”. Their verdict is a two-line stanza alone on the page: “Mala gente que camina / y va apestando la tierra…”</p>
      <p>The good “danzan o juegan”, work “sus cuatro palmos de tierra”, drink wine where there is wine and “agua fresca” where there is not, and at the end “descansan bajo la tierra”. “Tierra” closes three stanzas: the plot they work, the earth the bad people foul, the grave. The simple people live in harmony with time and death; that is the poem’s quiet ethic, and a ${es('símbolo')} of the Spain of 98 that the generation hoped to find in its villages.</p>
      <p>CED terms: ${es('hipérbole, alusión, imagen, símbolo, metáfora')}. Themes: ${es('las relaciones interpersonales; el individuo y la comunidad; la amistad y la hostilidad')}.</p>`,
    cam: { target: [ST.machado - 4, 1.8, 0.6], az: -6, el: 20, dist: 44 }, lit: 'good', look: {}, scene: 'machado',
    fig: 'The octosílabo and the road',
  },
  {
    kicker: '1.E', title: '<i>San Manuel Bueno, mártir</i>', sub: 'Miguel de Unamuno, 1931: the priest who could not believe',
    body: `
      <p class="lede">Unamuno (Bilbao, 1864 – Salamanca, 1936), rector of the University of Salamanca, wrote this short novel in 1930 and published it in ${W.unamuno.y}. It is the Generación del 98’s great book of doubt. (It is still under copyright in the US, so this page describes it rather than quoting it.)</p>
      <p><b>The frame.</b> The narrator is ${es('Ángela Carballino')}, who writes, years later, her memoir of Don Manuel, parish priest of the village of Valverde de Lucerna. In a short epilogue a second voice, calling itself the author, says the manuscript came into his hands and that he has published it as it was. That frame is ${es('metaficción')} (metafiction): the novel shows itself being written and passed on, and asks the reader how much any story of a saint can be trusted (${es('narrador fidedigno o no fidedigno')}).</p>
      <p><b>The secret.</b> Don Manuel is loved as a saint: he works, consoles, heals quarrels. But when the whole village recites the Creed, his voice falls silent at “creo en la resurrección de la carne y la vida perdurable”. Ángela’s brother Lázaro, back from America a sceptic, learns why: Don Manuel does not believe in eternal life, yet keeps the people’s faith alive because he thinks it makes their lives bearable. He is a ${es('mártir')} of that lie.</p>
      <p><b>The setting as symbol.</b> The village lies between a lake and a mountain. The mountain stands for faith and endurance; the still lake, under which a drowned village is said to lie, for doubt, and for the life beneath the surface that Don Manuel hides. The figure stacks the three frames of the telling, with Ángela’s memoir in blue, and sets the lake, the mountain and the sunken houses on top.</p>
      <p>CED terms: ${es('flashback, ambigüedad, personaje, narrador fidedigno o no fidedigno, símil, metáfora, símbolo, punto de vista, trama, desdoblamiento, metaficción, yuxtaposición')}. Themes: ${es('la dualidad del ser; la espiritualidad y la religión; la imagen pública y la imagen privada; la introspección')}. In 2025 it was the work of the exam’s single-text essay (question 3), on the novel as a genre and the Spain of the early 20th century.</p>`,
    cam: { target: [ST.unamuno, 2.2, 0.4], az: -8, el: 32, dist: 54 }, lit: 'manuel', look: {}, scene: 'unamuno',
    fig: 'The lake, the mountain, and who tells it',
  },
  {
    kicker: '1.F', title: '“El hijo”', sub: 'Horacio Quiroga, 1928: a father, a shot, and a happy walk home',
    body: `
      <p class="lede">Horacio Quiroga (Salto, Uruguay, 1878 – Buenos Aires, 1937) began as a ${es('modernista')} and became the great short-story writer of the River Plate, living for years in the jungle of Misiones. “El hijo” (${W.quiroga.y}) takes place there in one summer day.</p>
      ${/* Quiroga, “El hijo” (1928): https://es.wikisource.org/wiki/El_hijo_(Quiroga) */ ''}${prose([
        'Es un poderoso día de verano en Misiones, con todo el sol, el calor y la calma que puede deparar la estación. La naturaleza plenamente abierta, se siente satisfecha de sí.',
        'Como el sol, el calor y la calma ambiente, el padre abre también su corazón a la naturaleza.'],
        'Horacio Quiroga, “El hijo” (1928), the opening')}
      <p>A widowed father lets his ${M.SON_AGE}-year-old son go hunting alone with a shotgun, as he has trained him to. The father has weak sight and has suffered hallucinations: once he “saw” the boy killed in the workshop. He hears one shot, at ten. Noon passes, then half past twelve; the boy has not come back. The father goes into the monte, afraid to call the boy’s name because calling it would be “la confesión de su muerte”. At last he sees his son come out of a side path, embraces him, and they walk home together, the father smiling.</p>
      <p>Then the last paragraph turns it all over: “Sonríe de alucinada felicidad… Pues ese padre va solo.” The son lies at a fence post, tangled in the barbed wire, “muerto desde las diez de la mañana”. The happy ending was a hallucination. The figure keeps the clock: the shot at ten, the boy in red at the fence from then on, and the blue son the father imagines beside him on the way home.</p>
      <p>The narration is in the present tense, close to the father’s mind (a third-person narrator who slips into his ${es('fluir de conciencia')}, stream of consciousness), so the reader shares his hope and his ${es('desdoblamiento')}, the split between what he sees and what is. Nature is personified (${es('prosopopeya')}): it “se siente satisfecha”, later “se halla detenida… esperándolo”. The CED also lists ${es('ambiente, ambigüedad, narrador fidedigno o no fidedigno')} and ${es('metaficción')}. Themes: ${es('las relaciones familiares; la construcción de la realidad')}.</p>`,
    cam: { target: [ST.quiroga + 1.5, 2, 0.4], az: -6, el: 26, dist: 44 }, lit: 'ghost', look: {}, scene: 'quiroga',
    fig: 'One summer day, by the clock',
  },
  {
    kicker: '5.B', title: 'On the exam: the text explanation', sub: 'author, period and theme in one paragraph',
    body: `
      <p class="lede">Free-response question 1 is a short answer of about 15 minutes. You read an excerpt from a required work, named nowhere on the page. In one paragraph, in Spanish, you identify the <b>author</b> and the <b>period</b>, then explain how a given <b>theme</b> develops in the excerpt in relation to the whole work.</p>
      <p>It is scored ${M.EXAM.q1Pts} points: content 1–3 and language 1–3, each judged on the whole response. A 3 in content explains the theme’s development with relevant evidence and names the period correctly (the author is welcome but the period is what a 3 requires). Merely restating the prompt scores 0.</p>
      <p>Take the last lines of “El hijo” with the theme ${es('la construcción de la realidad')}. Gather the phrases that build it (red in the figure): “alucinada felicidad”, “se apoya en el vacío”, “muerto desde las diez de la mañana”. Name the author and the period (Horacio Quiroga; the early twentieth century, a Uruguayan writing after ${es('Modernismo')}). Then explain: the excerpt shows that the father’s whole return home was built by his mind, and it ties back to the start of the story, where the narrator warned of his hallucinations.</p>
      ${essay('El fragmento pertenece a “El hijo”, cuento de Horacio Quiroga, escritor uruguayo de principios del siglo XX. Aquí la realidad se construye y se destruye en dos frases: el padre “sonríe de alucinada felicidad”, pero “su brazo se apoya en el vacío”. Toda la escena del regreso, que el lector había creído, es una alucinación. El final cumple lo que el narrador anunció al principio, cuando contó que el padre, “de estómago y vista débiles”, sufría alucinaciones; la tragedia es que la mente del padre crea la única realidad que puede soportar, mientras el hijo yace “muerto desde las diez de la mañana”.')}
      <p>Two habits make the difference. Quote short phrases and say what each does; and tie the excerpt to the whole work, as the prompt asks, in a sentence.</p>`,
    cam: { target: [ST.skill + 0.5, 1.6, 0], az: -4, el: 10, dist: 36 }, lit: 'claim', look: {}, scene: 'skill',
    fig: 'Evidence, author and period, theme',
  },
];

const tNow = s => M.hm(M.quirogaT(M.U(s, 'quiroga')));
export const PLATES = {
  spain: { text: 'Spain in 1898: the war with the United States ended what was left of the empire that began in 1492.', facts: () => [['war', `${M.WAR.start}`], ['treaty', `Paris, 10 December ${M.WAR.treaty}`]] },
  colonies: { text: 'Cuba and Puerto Rico, the Caribbean colonies Spain lost in 1898; the Philippines and Guam were ceded too.', facts: () => [['lost', M.WAR.lost.join(', ')]] },
  writers: { text: 'Where the unit’s writers lived and wrote.', facts: () => M.PLACES.map(p => [p.name, p.who]) },
  timeline: { text: `The years ${M.TL.from}–${M.TL.to}, ticked every five years.`, facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  modernismo: { text: 'Modernismo: born in Spanish America; music, colour and cosmopolitan culture, then Hispanic identity.', facts: () => [['years', `${M.SPANS[0].a}–${M.SPANS[0].b}`], ['leader', 'Rubén Darío']] },
  noventa: { text: 'The Generación del 98: Spaniards writing after the “Disaster”, on Castile, history, faith and doubt.', facts: () => [['years', `${M.SPANS[1].a}–${M.SPANS[1].b}`], ['writers', 'Unamuno, Machado, Azorín, Baroja, Valle-Inclán']] },
  works: { text: 'The five required works, each standing at its year of publication.', facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  ground: { text: 'The essay’s America: the republics from the Río Bravo to Patagonia.', facts: () => [['written by', 'José Martí'], ['published', `January ${W.marti.y}`]] },
  trees: { text: '“¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!” Unity as defence.', facts: s => [['in line', `${Math.round(100 * M.martiU(M.U(s, 'marti')).line)}%`]] },
  giant: { text: 'The giant in seven-league boots: the United States, a neighbour that does not know Spanish America.', facts: () => [['danger', '“El desdén del vecino formidable”']] },
  tiger: { text: '“El tigre espera, detrás de cada árbol”: the colonial habits that live on inside the republics.', facts: () => [['', '“La colonia continuó viviendo en la república”']] },
  us: { text: 'The poem’s portrait of the United States: strong, cultured, rich, worshipping Hercules and Mammon.', facts: () => M.US_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  america: { text: '“la América nuestra”: old poetry, ancient empires, Catholic and Spanish-speaking, living “de Amor”.', facts: () => M.AM_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  god: { text: 'The last line: “Y, pues contáis con todo, falta una cosa: Dios!” Everything but God.', facts: () => [['device', 'the poem’s final antithesis']] },
  poet: { text: 'The poetic voice addresses Roosevelt as “tú”, and later the US as “vosotros”: an apostrophe.', facts: () => [['addressee', '“Cazador”']] },
  poem: { text: 'Machado’s poem, line by line; blue the even lines, which share the assonance é-a.', facts: () => [['lines', `${M.MACHADO.filter(Boolean).length}`], ['meter', 'octosílabo']] },
  meter: { text: `The first line counted: ${M.SYL} syllables, the last stress on the ${M.STRESS}th (red).`, facts: s => [['counted', `${Math.min(Math.floor(M.machadoU(M.U(s, 'machado')).count + 0.001), M.SYL)} of ${M.SYL}`]] },
  road: { text: '“He andado muchos caminos, / he abierto muchas veredas”: the speaker as a traveller and witness.', facts: () => [['hyperbole', '“cien mares”, “cien riberas”']] },
  bad: { text: 'The proud, the gloomy and the hidden know-alls: “Mala gente que camina / y va apestando la tierra…”', facts: () => [['metaphor', '“borrachos de sombra negra”']] },
  good: { text: 'The simple people who dance, work their scrap of land, and rest at last “bajo la tierra”.', facts: () => [['they work', '“sus cuatro palmos de tierra”']] },
  frames: { text: 'Three frames: the author’s epilogue around Ángela’s memoir around Don Manuel’s life.', facts: () => M.FRAMES.map((f, i) => [`${i + 1}`, f]) },
  lake: { text: 'The lake: still water over a legendary drowned village; doubt, and what lies hidden.', facts: () => [['symbol of', 'doubt, the hidden depth']] },
  village: { text: 'The village said to lie under the lake: a buried life, like Don Manuel’s secret.', facts: () => [['', 'a legend the villagers tell']] },
  mountain: { text: 'The mountain over the lake: faith and endurance, standing over doubt.', facts: () => [['symbol of', 'faith']] },
  manuel: { text: 'Don Manuel: loved as a saint, silent at “la resurrección de la carne y la vida perdurable”.', facts: () => [['secret', 'he cannot believe in eternal life']] },
  angela: { text: 'Ángela Carballino, the narrator: she writes his life from memory, years after his death.', facts: () => [['point of view', 'first person, a witness']] },
  monte: { text: 'Misiones: “un poderoso día de verano”, with the monte, the bañado and the red picadas.', facts: () => [['time', 'one day, ten to three']] },
  workshop: { text: 'The workshop, where the father once “saw” his son killed by a bullet: the first hallucination.', facts: () => [['he was', 'filing his belt buckle']] },
  fence: { text: 'The barbed-wire fence. Crossing it with the gun in hand, the boy fell.', facts: () => [['when', M.hm(M.TIMES.shot)]] },
  father: { text: 'The father: a widower “sin otra fe ni esperanza que la vida de su hijo”.', facts: s => [['now', tNow(s)]] },
  son: { text: `The son, ${M.SON_AGE} years old, out with the Saint-Étienne: in red, where he really is.`, facts: s => [['now', M.quirogaT(M.U(s, 'quiroga')) >= M.TIMES.shot ? 'at the fence' : 'hunting']] },
  ghost: { text: 'The son the father sees coming back and walks home with: a hallucination. “Pues ese padre va solo.”', facts: () => [['he says', '“Piapiá…”']] },
  clock: { text: 'The clock of the story: the shot at ten, noon, half past twelve, three.', facts: s => [['time', tNow(s)]] },
  hijoleaf: { text: 'The last lines of “El hijo”, as printed; red the three phrases used as evidence.', facts: () => M.HIJO_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  evidence: { text: 'Step 1: the evidence, quoted exactly.', facts: () => [['count', `${M.SKILL_MARKS}`]] },
  who: { text: 'Step 2: author and period. The period is what the top content score requires.', facts: () => [['author', 'Horacio Quiroga'], ['period', 'early 20th century']] },
  claim: { text: 'Step 3: how the theme develops, tied to the whole story.', facts: () => [['scored', `content 1–3 + language 1–3 = ${M.EXAM.q1Pts}`]] },
};
