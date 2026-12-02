// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and line comes from model.js. Every quotation is public domain, copied from the source
// named beside it: Don Quijote from Project Gutenberg's text (https://www.gutenberg.org/ebooks/2000), the poems and
// El burlador from es.wikisource.org (El_burlador_de_Sevilla/Acto_II and Acto_III).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

// a prose passage (paragraphs) or a poem (lines; '' starts a new stanza), with its source line
const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a sonnet's fourteen lines with its stanza breaks (4 + 4 + 3 + 3)
const sonnet = ls => [...ls.slice(0, 4), '', ...ls.slice(4, 8), '', ...ls.slice(8, 11), '', ...ls.slice(11)];
// a model sentence for an essay (in Spanish, as the exam is written)
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const term = (es, en) => `<i>${es}</i> (${en})`;
const W = M.WORKS, yr = who => W.find(w => w.who === who).y;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'El siglo XVII', sub: 'the Baroque: disillusion, wit and Don Quijote',
    body: `
      <p class="lede">In the 1600s Spain still ruled the largest empire in the world, and knew it was losing its grip. Its writers turned that knowledge into an art of ${term('desengaño', 'disillusion, the moment the eyes open')}: beauty decays, glory crumbles, and the world is a stage set that hides death.</p>
      <p>The figure shows the empire the century wrote from. The court sat at Madrid; Sevilla was the port of the Indies, where the fleet sailed for Veracruz and came home with silver; Ciudad de México was the capital of New Spain, where Sor Juana Inés de la Cruz wrote in a convent. The money flowed, and so did the defeats: the Armada in ${M.DESENGANO_YEARS[0]}, the revolts of Portugal and Catalonia in ${M.DESENGANO_YEARS[1]}, Rocroi in ${M.DESENGANO_YEARS[2]}.</p>
      <p>This is the ${term('Barroco', 'Baroque')}, and it has two styles. ${term('Culteranismo', 'cultism')}, Góngora’s, piles up Latinate words, ${term('hipérbaton', 'inverted word order')} and dazzling images. ${term('Conceptismo', 'conceptism')}, Quevedo’s, packs ideas into wordplay and paradox. Both push the Renaissance forms of Unit 2 (the sonnet, the ${term('carpe diem', 'seize the day')}) to an extreme, and both end in the same lesson.</p>
      <p>The unit’s five required works, in the order they appeared: Góngora’s Soneto CLXVI (${yr('Góngora')}); <i>Don Quijote</i> (part one ${M.QUIJOTE.part1}, part two ${M.QUIJOTE.part2}); Quevedo’s Salmo XVII (written ${yr('Quevedo')}, printed ${M.QUEVEDO_PRINTED}); Tirso de Molina’s <i>El burlador de Sevilla</i> (printed ${yr('Tirso de Molina')}); Sor Juana’s redondillas “Hombres necios que acusáis” (printed ${yr('Sor Juana')}).</p>
      <p>On the exam this is the largest unit of the eight, and the one most often asked about by period. In the Text Explanation (question 1) you must name the author and the period of an excerpt without being told them: “el Barroco” or “el Siglo de Oro” for these works, with the ${term('desengaño', 'disillusion')} and the play of appearance and reality as your evidence.</p>`,
    cam: { target: [ST.map, 0, -1.6], az: 0, el: 50, dist: 62 }, lit: 'spain', look: {}, scene: 'map',
    fig: 'An empire, and its century',
  },
  {
    kicker: '2.C', title: 'From Garcilaso to Góngora', sub: 'the same carpe diem, half a century darker',
    body: `
      <p class="lede">Góngora’s Soneto CLXVI rewrites Garcilaso’s Soneto XXIII from Unit 2. The plan is the same; the ending is not. Reading them side by side is the fastest way to see what changes from the Renaissance to the Baroque.</p>
      ${poem(sonnet(M.GARCILASO), 'Garcilaso de la Vega, Soneto XXIII (before 1536; printed 1543)')}
      ${poem(sonnet(M.GONGORA), `Luis de Góngora, Soneto CLXVI (${yr('Góngora')})`)}
      <p>Both are ${term('sonetos', 'sonnets')}: fourteen ${term('endecasílabos', 'eleven-syllable lines')} in two ${term('cuartetos', 'quatrains')} and two ${term('tercetos', 'tercets')}, the quatrains rhymed ABBA ABBA (${term('rima consonante', 'full rhyme')}). Both spend the quatrains on a young woman’s beauty, in the colours of the Renaissance portrait: rose and lily, gold hair, a white neck. Both turn at line 9 to a command: Garcilaso’s “coged … el dulce fruto”, Góngora’s “goza”. That is the ${term('carpe diem', 'seize the day')}.</p>
      <p>Now the endings. Garcilaso’s time is a season: snow will cover “la hermosa cumbre”, the rose will wither, but “por no hacer mudanza en su costumbre”: change is nature’s habit, and spring comes back. Góngora’s time ends in the grave. The lady and all her treasures will turn not only to silver hair and a cut violet but “en tierra, en humo, en polvo, en sombra, en nada”. The Renaissance poem urges pleasure; the Baroque poem urges it while staring at a skull. That shift, from the ${term('carpe diem', 'seize the day')} to the ${term('memento mori', 'remember that you will die')}, is the Baroque’s ${term('desengaño', 'disillusion')}.</p>
      <p>The exam pairs these poems often. The CED lists each as the other’s comparative work, with Quevedo’s Salmo XVII and Sor Juana’s “En perseguirme, mundo, ¿qué interesas?”.</p>
      ${essay('Mientras que Garcilaso confía en el ciclo de la naturaleza, Góngora convierte el mismo carpe diem en un memento mori: la belleza no se marchita para renacer, sino que acaba “en nada”.')}`,
    cam: { target: [ST.sonnets, 2.6, 0], az: 0, el: 10, dist: 56 }, lit: 'gongorasonnet', look: {}, scene: 'sonnets',
    fig: 'Two sonnets, two endings',
  },
  {
    kicker: '1.C', title: 'Góngora’s gradación', sub: 'four contests won, and five words to nothing',
    body: `
      <p class="lede">Góngora builds the poem as a set of contests the lady wins, then takes every prize away in one line. Follow the structure and you have the meaning.</p>
      <p>${listen([['A', M.GONGORA.join(' ')]], { lang: 'es-ES', label: 'Escucha el poema', kind: 'reading', plays: 2 })}</p>
      <p>The quatrains are four ${term('mientras', 'while')} clauses (an ${term('anáfora', 'anaphora')}: the same word opening line after line), each a competition. Her hair beats gold, which “relumbra en vano”; her forehead beats the lily; her lip draws more eyes than the carnation; her neck triumphs over shining crystal. Every comparison is a ${term('metáfora', 'metaphor')} of the Petrarchan portrait, and every one is a ${term('hipérbole', 'hyperbole')}.</p>
      <p>Line 9 gathers the four parts of her body in one breath, “goza cuello, cabello, labio, y frente”, and line 11 gathers the four treasures, “oro, lilio, clavel, cristal luciente”. That listing is an ${term('enumeración', 'enumeration')} with no “and” between items (${term('asíndeton', 'asyndeton')}), and it pairs each body part with its treasure in reverse order: the poem’s ${term('correlación', 'correlation')} folds back on itself.</p>
      <p>Then the last line, the ${term('gradación', 'climax')}: “en tierra, en humo, en polvo, en sombra, en nada”. Each word is less solid than the one before: earth, smoke, dust, shadow, nothing. The figure counts it as verse too: eleven syllables once the vowels across words are joined (${term('sinalefa', 'synalepha')}: “tie-<b>rraen</b>”, “hu-<b>moen</b>”), with the stress on syllables ${M.LAST_STRESS.join(', ')}, so the line marches evenly down to its last word.</p>
      <p>The ${term('hipérbaton', 'hyperbaton')} of the first lines (“Mientras por competir con tu cabello / oro bruñido al sol relumbra en vano”, where the subject, “oro”, arrives after the purpose) is the culteranist signature. Name it and say what it does: it delays the gold, so the hair wins before the gold appears.</p>
      ${essay('La gradación final, “en tierra, en humo, en polvo, en sombra, en nada”, deshace en cinco palabras la belleza que los cuartetos habían construido verso a verso.')}`,
    cam: { target: [ST.gongora, 1.4, 0.4], az: 0, el: 22, dist: 48 }, lit: 'gradacion', look: {}, scene: 'gongora',
    fig: 'Beauty outshines treasure; then nothing',
  },
  {
    kicker: '1.B', title: 'Quevedo, Salmo XVII', sub: 'walls, field, house, sword: every one a reminder of death',
    body: `
      <p class="lede">Quevedo’s sonnet is a walk from the outside in, from his country’s walls to his own hand, and at every step he finds the same thing.</p>
      ${poem(sonnet(M.QUEVEDO), `Francisco de Quevedo, Salmo XVII, <i>Heráclito cristiano</i> (${yr('Quevedo')}; printed in <i>El Parnaso español</i>, ${M.QUEVEDO_PRINTED})`)}
      <p>The structure is a journey through four places, each opened by a verb of motion or sight: “Miré los muros”, “Salime al campo”, “Entré en mi casa”, and finally his sword. The walls of the homeland, once strong, are “desmoronados” (crumbling). In the field the sun drinks the streams of melted ice, and the flocks complain because the mountain’s shadows have stolen the daylight. In his house all is “despojos” (ruins), and his walking staff is “más corvo y menos fuerte”. Last, his sword, “vencida de la edad”.</p>
      <p>The theme the CED names is ${term('el tiempo y el espacio', 'time and space')}: the ${term('memento mori', 'remember that you will die')}. The places shrink from the nation to the body, and the ${term('enumeración', 'enumeration')} of ruins becomes an argument: if the walls, the land, the house and the sword all age, so does the man. The closing tercet turns it into a universal law: “y no hallé cosa en que poner los ojos / que no fuese recuerdo de la muerte”.</p>
      <p>Readers have long heard Spain’s decline in the first line: “la patria mía” is both his birthplace and his country, and its walls fall “de la carrera de la edad cansados”. That double reading, the self and the empire aging together, is the Baroque context you would bring to an essay. The ${term('hipérbaton', 'inverted order')} of “de anciana habitación era despojos” and the ${term('metáfora', 'metaphor')} of the sun that “bebía / los arroyos” are the devices the CED lists for it.</p>
      ${essay('Quevedo recorre el espacio de lo público a lo íntimo (los muros, el campo, la casa, la espada) para mostrar que el paso del tiempo no perdona ni a la patria ni al yo.')}`,
    cam: { target: [ST.quevedo - 3, 2.0, -0.6], az: 0, el: 18, dist: 60 }, lit: 'muerte', look: {}, scene: 'quevedo',
    fig: 'Everything he sees reminds him of death',
  },
  {
    kicker: '1.D', title: 'Sor Juana, “Hombres necios que acusáis”', sub: 'redondillas against the double standard',
    body: `
      <p class="lede">Sor Juana Inés de la Cruz, a nun of the order of San Jerónimo in Ciudad de México and the greatest poet of New Spain, turns the Baroque’s wit on the men who judge women.</p>
      ${poem([...M.SOR_OPEN, '', ...M.SOR_TAIL, '', ...M.SOR_PAGA], `Sor Juana Inés de la Cruz, “Hombres necios que acusáis”, <i>Inundación castálida</i> (${yr('Sor Juana')}); stanzas 1, 8 and 14 of ${M.REDONDILLAS}`)}
      <p>The poem is ${M.REDONDILLAS} ${term('redondillas', 'stanzas of four eight-syllable lines rhymed abba')}. The ${term('octosílabo', 'eight-syllable line')} is the meter of popular Spanish verse, and the figure counts the first line: “Hom-bres-ne-cios-quea-cu-sáis” is seven sounds once “que a” join, plus one because the line ends on a stressed syllable (${term('verso agudo', 'a line ending on a stress')}): eight.</p>
      <p>The ${term('voz poética', 'poetic voice')} speaks straight to the men, in the ${term('vosotros', 'you all')} form, and accuses the accusers: they are “la ocasión / de lo mismo que culpáis”. Each stanza is a small trap. A woman who refuses them “es ingrata”; one who accepts “es liviana”, so “Opinión, ninguna gana”. The balance in the figure always tips against her, until the poem turns the question around.</p>
      <p>The devices the CED lists are ${term('paradoja', 'paradox')}, ${term('antítesis', 'antithesis')} and above all the ${term('retruécano', 'chiasmus, words repeated in reverse order')}: “la que peca por la paga / o el que paga por pecar”. Reversing the words reverses the blame. The themes are ${term('la construcción del género', 'the construction of gender')}, ${term('el machismo', 'machismo')} and ${term('el sistema patriarcal', 'the patriarchal system')}; the CED pairs the poem with <i>El burlador de Sevilla</i> and Julia de Burgos.</p>
      ${essay('Con retruécanos y antítesis, Sor Juana demuestra que la lógica de los “hombres necios” se contradice sola: condenan en la mujer lo que ellos mismos provocan.')}`,
    cam: { target: [ST.sorjuana - 2.4, 2.4, 0.6], az: 0, el: 14, dist: 46 }, lit: 'balanza', look: {}, scene: 'sorjuana',
    fig: 'The scale that always tips against her',
  },
  {
    kicker: '2.C', title: 'Don Quijote I.1–5: the reader who became a knight', sub: 'parody of the books of chivalry',
    body: `
      <p class="lede">Cervantes opens the first modern novel with a man ruined by reading. The joke is aimed at the ${term('libros de caballerías', 'books of chivalry')}, the bestsellers of the 1500s, and it becomes much more.</p>
      ${prose(['En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.',
        'En resolución, él se enfrascó tanto en su letura, que se le pasaban las noches leyendo de claro en claro, y los días de turbio en turbio; y así, del poco dormir y del mucho leer, se le secó el celebro, de manera que vino a perder el juicio.'],
        `Miguel de Cervantes, <i>Don Quijote de la Mancha</i>, primera parte, capítulo 1 (${M.QUIJOTE.part1})`)}
      <p>The ${term('hidalgo', 'minor nobleman')} is poor (his meals use up most of his income), about ${M.QUIJOTE.age}, and idle. He sells farmland to buy books, reads until his brain dries out, and decides to become a ${term('caballero andante', 'knight-errant')}. He scours his great-grandfather’s armour, makes a visor of cardboard, takes ${M.RENAME[0].days} days to name his nag Rocinante and ${M.RENAME[1].days} to name himself “don Quijote de la Mancha”, and chooses a farm girl, Aldonza Lorenzo, as his lady Dulcinea del Toboso.</p>
      <p>Chapters 2–5 send him out. An inn becomes a castle, prostitutes become ladies, and the innkeeper dubs him a knight in a mock ceremony (ch. 3). He “rescues” the boy Andrés, who is beaten worse once he leaves (ch. 4), and he is himself beaten by a merchant’s muleteer and carried home on a neighbour’s donkey, reciting ballads (ch. 5).</p>
      <p>The CED’s terms are ${term('parodia', 'parody')} and ${term('sátira', 'satire')} (the chivalric style imitated to be mocked: “La razón de la sinrazón que a mi razón se hace…”), ${term('intertextualidad', 'intertextuality')} (Amadís de Gaula, the comparative work, is everywhere), and the ${term('antihéroe', 'anti-hero')}. Even the narrator is slippery from the first line: he will not remember the village’s name, and the hero’s real name is Quijada, Quesada or Quejana, “que en esto hay alguna diferencia en los autores”.</p>`,
    cam: { target: [ST.books + 0.4, 1.2, 0.4], az: -8, el: 18, dist: 30 }, lit: 'hidalgo', look: {}, scene: 'books',
    fig: 'Books in, a knight out',
  },
  {
    kicker: '1.D', title: 'Don Quijote I.8: the windmills', sub: 'one plain, two ways of seeing',
    body: `
      <p class="lede">The most famous scene in Spanish literature is an argument about what is there.</p>
      ${prose(['— Mire vuestra merced —respondió Sancho— que aquellos que allí se parecen no son gigantes, sino molinos de viento, y lo que en ellos parecen brazos son las aspas, que, volteadas del viento, hacen andar la piedra del molino.',
        '— Bien parece —respondió don Quijote— que no estás cursado en esto de las aventuras: ellos son gigantes; y si tienes miedo, quítate de ahí, y ponte en oración en el espacio que yo voy a entrar con ellos en fiera y desigual batalla.'],
        'Cervantes, <i>Don Quijote</i>, primera parte, capítulo 8')}
      <p>Don Quijote sees ${M.MILLS.seen} “desaforados gigantes” with arms “de casi dos leguas”; Sancho, his new squire, sees windmills. The dialogue sets the two ${term('perspectivas', 'points of view')} side by side, and the narrator lets the reader see both: the wind turns a sail, the lance shatters, the knight rolls “muy maltrecho por el campo”.</p>
      <p>Watch what happens after the fall. Don Quijote does not give up his vision; he explains away the evidence. The enchanter Frestón, who stole his library, “ha vuelto estos gigantes en molinos por quitarme la gloria de su vencimiento”. Reality has to bend to fit the book in his head. That is the novel’s great theme, ${term('la construcción de la realidad', 'the construction of reality')}, and it is why <i>Don Quijote</i> belongs to the Baroque: appearance and reality, ${term('engaño', 'deception')} and ${term('desengaño', 'disillusion')}.</p>
      <p>Sancho is the ${term('contrapunto', 'counterpoint')}: practical, hungry, a peasant who speaks in proverbs. Over the novel the two trade places a little (the critics’ “quijotización de Sancho” and “sanchificación de don Quijote”), but here the contrast is clean, and the comedy depends on it.</p>
      ${essay('El episodio de los molinos opone dos perspectivas, la del caballero que impone sus libros a la realidad y la del escudero que la ve como es, y deja que el lector juzgue entre ellas.')}`,
    cam: { target: [ST.molinos + 1, 1.8, 0], az: -6, el: 16, dist: 64 }, lit: 'molinosgigantes', look: {}, scene: 'molinos',
    fig: 'Windmills or giants',
  },
  {
    kicker: '1.E', title: 'Don Quijote I.9: Cide Hamete Benengeli', sub: 'metafiction: who is telling this story?',
    body: `
      <p class="lede">Chapter 8 ends in mid-swing: don Quijote and a Biscayan squire, swords raised, and the narrator stops because his source runs out. Chapter 9 tells how the rest was found.</p>
      ${prose(['Estando yo un día en el Alcaná de Toledo, llegó un muchacho a vender unos cartapacios y papeles viejos a un sedero; y, como yo soy aficionado a leer, aunque sean los papeles rotos de las calles, llevado desta mi natural inclinación, tomé un cartapacio de los que el muchacho vendía, y vile con caracteres que conocí ser arábigos.'],
        'Cervantes, <i>Don Quijote</i>, primera parte, capítulo 9')}
      <p>A “second author” buys the papers for “${M.PRICE.paper}” (worth, he admits, “${M.PRICE.worth}”), finds a ${term('morisco', 'Christianized Moor')} to translate them for “${M.PRICE.fee}”, and learns their title: <i>Historia de don Quijote de la Mancha, escrita por Cide Hamete Benengeli, historiador arábigo</i>. From here on the novel is supposedly a translation of an Arab historian’s chronicle, and the narrator warns that Arabs are “muy propios … ser mentirosos”.</p>
      <p>Count the frames in the figure: the reader; the second author; the translator; Cide Hamete; and only then the story. This is ${term('metaficción', 'metafiction')}: fiction that shows you how it was made, and so reminds you it is made. Each frame is a possible ${term('narrador no fidedigno', 'unreliable narrator')}, and the joke on the chivalric romances, which claimed to be found manuscripts, becomes a real question about who can be trusted to tell the truth.</p>
      <p>The cultural context matters too. In Toledo in 1605, Arabic papers sold as scrap and a morisco translator were everyday things; the moriscos were expelled from Spain in 1609–1614. Cervantes makes the author of Spain’s great book a Moor, a choice critics still argue about (${term('las sociedades en contacto', 'societies in contact')}).</p>`,
    cam: { target: [ST.marcos - 1.6, 1.4, 2.6], az: -18, el: 26, dist: 36 }, lit: 'marcos', look: {}, scene: 'marcos',
    fig: 'Frames inside frames',
  },
  {
    kicker: '1.B', title: 'Don Quijote II.74: Alonso Quijano el Bueno', sub: 'the madman dies sane',
    body: `
      <p class="lede">The last chapter of part two (${M.QUIJOTE.part2}) brings the knight home to die, and gives him back his name.</p>
      ${prose(['— Señores —dijo don Quijote—, vámonos poco a poco, pues ya en los nidos de antaño no hay pájaros hogaño: yo fui loco, y ya soy cuerdo; fui don Quijote de la Mancha, y soy agora, como he dicho, Alonso Quijano el Bueno.'],
        'Cervantes, <i>Don Quijote</i>, segunda parte, capítulo 74')}
      <p>After a fever he wakes “libre y claro” and curses the books of chivalry; his only regret is “que este desengaño ha llegado tan tarde”. His friends think it is a new madness. Sansón Carrasco, who defeated him to bring him home, begs him to become a shepherd; Sancho begs him to get up and go on adventures. He makes his will, confesses and dies “tan sosegadamente y tan cristiano”.</p>
      <p>This is the ${term('desengaño', 'disillusion')} of the whole century in one character, and Cervantes refuses to make it simply happy. Sanity costs him his life and his story, and Sansón’s epitaph praises the madness: he managed to “morir cuerdo y vivir loco”. The ending also answers a rival: in 1614 a writer calling himself Avellaneda had published a false second part, so the priest has the notary certify the death, so that no other author may “resucitar” don Quijote. Cide Hamete hangs up his pen: “Para mí sola nació don Quijote, y yo para él; él supo obrar y yo escribir”.</p>
      <p>CED themes: ${term('la dualidad del ser', 'the duality of being')} (don Quijote and Alonso Quijano), ${term('la imagen pública y la imagen privada', 'public and private image')}, and ${term('el ser y la creación literaria', 'being and literary creation')}: the character exists because he was written, and his author claims him.</p>
      ${essay('Al recuperar su nombre, Alonso Quijano encarna el desengaño barroco, pero Cervantes deja abierta la pregunta de si es más feliz el cuerdo que muere o el loco que vivió.')}`,
    cam: { target: [ST.muerte + 0.6, 2.2, 0], az: -6, el: 14, dist: 34 }, lit: 'identidad', look: {}, scene: 'muerte',
    fig: 'Don Quijote becomes Alonso Quijano',
  },
  {
    kicker: '2.E', title: 'El burlador de Sevilla', sub: 'Don Juan, honour, and a stone guest',
    body: `
      <p class="lede">Tirso de Molina (the friar Gabriel Téllez) gave Europe the character of Don Juan. The play was printed in ${M.BURLADOR.printed}; its authorship is still debated, but the CED and the exam name Tirso.</p>
      ${poem(['Sevilla a voces me llama', 'el burlador, y el mayor', 'gusto que en mí puede haber', 'es burlar una mujer', 'y dejarla sin honor.'], 'Tirso de Molina, <i>El burlador de Sevilla y convidado de piedra</i>, jornada II (don Juan)')}
      <p>It is a ${term('comedia', 'play of the Golden Age')} in three ${term('jornadas', 'acts')}, in verse that changes form with the scene (${term('polimetría', 'many meters')}: ${term('redondillas', 'eight-syllable quatrains')}, ${term('romance', 'ballad meter')}). It opens ${term('in medias res', 'in the middle of the action')}, in a dark palace in Naples, where Don Juan has just deceived the duquesa Isabela by passing for her betrothed. Then come Tisbea on the beach at Tarragona, doña Ana de Ulloa in Sevilla (he kills her father, the comendador don Gonzalo), and Aminta on her wedding night at Dos Hermanas. Each ${term('burla', 'trick, seduction by deceit')} is a promise of marriage or a stolen identity.</p>
      <p>Every warning gets the same answer, the play’s ${term('estribillo', 'refrain')}: “¿Tan largo me lo fiáis?”, “you give me such long credit”, meaning death and judgment are far away; he can repent later. His servant Catalinón, the ${term('gracioso', 'comic servant')}, warns him in ${term('apartes', 'asides')}. The ending answers the refrain. Don Juan mocks the statue on don Gonzalo’s tomb and invites it to dinner; it comes, and invites him back. In the chapel the singers turn the refrain against him (“no es justo que diga nadie / qué largo me lo fiáis / siendo tan breve el cobrarse”), the statue takes his hand, he burns, and his plea for a confessor is refused: “Ésta es justicia de Dios, / quien tal hace, que tal pague”.</p>
      <p>The context is Counter-Reformation Spain: honour, social rank, and the doctrine that repentance cannot be put off forever. The CED’s themes are ${term('la construcción del género', 'gender')}, ${term('el machismo', 'machismo')} and ${term('el carpe diem y el memento mori', 'seize the day and remember death')}; its terms include ${term('falla trágica', 'tragic flaw')}, ${term('acotaciones', 'stage directions')}, ${term('monólogo', 'monologue')}, ${term('humor', 'humour')} and ${term('ironía', 'irony')}.</p>`,
    cam: { target: [ST.burlador, 2.2, 0.6], az: 0, el: 16, dist: 44 }, lit: 'donjuan', look: {}, scene: 'burlador',
    fig: 'Four burlas, then the stone guest',
  },
  {
    kicker: '5.B', title: 'On the exam: the analysis of a single text', sub: 'period, context, devices, and a thesis that joins them',
    body: `
      <p class="lede">Question 3 gives you an excerpt from a required work and ${M.EXAM.q3min} minutes. It is worth ${M.EXAM.q3pct}% of the exam: ${M.EXAM.q3pts} points, half for content and half for language, and you write it in Spanish.</p>
      <p>The prompt has a fixed shape: <i>analiza cómo el texto representa las características de</i> [a period, movement or genre] <i>y el contexto</i> [histórico, social o cultural] <i>de</i> [a place and time]. <i>En tu ensayo, incluye una discusión de los recursos literarios del texto que apoyan tu análisis.</i> Three things, every time: a characteristic, a context, and the devices that carry them. The figure gathers each from the text of Quevedo’s sonnet and joins them under one thesis.</p>
      <p>For a Baroque text, the characteristics are the ${term('desengaño', 'disillusion')}, the ${term('memento mori', 'remember that you will die')}, the contrast of appearance and reality, and the wit of ${term('conceptismo', 'conceptism')} or the ornament of ${term('culteranismo', 'cultism')}. The context is Spain’s seventeenth century: an empire in decline, the Counter-Reformation, an honour code. The devices are the ones you can quote: ${term('enumeración', 'enumeration')}, ${term('metáfora', 'metaphor')}, ${term('hipérbaton', 'hyperbaton')}, ${term('antítesis', 'antithesis')}, ${term('gradación', 'climax')}.</p>
      <p>The top content score (5) asks that you <i>explain</i> how the text represents both the period and the context, with well-chosen evidence and a thesis; a 4 discusses both but one weakly; a 3 is mostly description. Summary of the plot earns little. A device named and not explained earns little more.</p>
      ${essay('En el Salmo XVII, Quevedo expresa el desengaño barroco de una España en decadencia: la enumeración de ruinas, de los muros de la patria a la espada del yo poético, convierte cada objeto en “recuerdo de la muerte”.')}`,
    cam: { target: [ST.ensayo - 2.6, 2.0, 0], az: 0, el: 12, dist: 52 }, lit: 'tesis', look: {}, scene: 'ensayo',
    fig: 'Characteristic, context, devices: a thesis',
  },
];

const turnOf = (s, key, n) => Math.min(Math.floor(n), M.STATIONS.length);
export const PLATES = {
  spain: { text: 'Spain under the Habsburgs: the court at Madrid, the port of Sevilla, an empire on four continents.', facts: () => [['court', 'Madrid'], ['port of the Indies', 'Sevilla']] },
  nueva: { text: 'The viceroyalty of New Spain, ruled from Ciudad de México, where Sor Juana wrote.', facts: () => [['capital', 'Ciudad de México']] },
  flota: { text: 'The fleet of the Indies: Sevilla to Veracruz, silver coming home. The route is a sketch.', facts: () => [['from', 'Sevilla'], ['to', 'Veracruz']] },
  places: { text: 'Where the unit’s works were written and set.', facts: () => M.PLACES.map(p => [p.name, p.what]) },
  century: { text: 'The unit’s works on the century’s timeline.', facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  garcilaso: { text: 'Garcilaso’s Soneto XXIII, the Renaissance carpe diem: blue marks the command, “coged … el dulce fruto”.', facts: () => [['rhyme', M.RHYME.garcilaso], ['ends', 'nature’s cycle']] },
  gongorasonnet: { text: 'Góngora’s Soneto CLXVI, the Baroque answer: red marks “goza” and the last line.', facts: () => [['rhyme', M.RHYME.gongora], ['ends', '“en nada”']] },
  rimas: { text: 'The quatrains’ rhymes, ABBA ABBA in both: rima consonante, every sound after the stress repeated.', facts: () => [['Góngora A', 'cabello · llano · … · bello'], ['meter', 'endecasílabo']] },
  endings: { text: 'The difference in one picture: Garcilaso’s snow will melt; Góngora’s beauty grows and then is nothing.', facts: () => [['Garcilaso', 'change is nature’s custom'], ['Góngora', 'tierra, humo, polvo, sombra, nada']] },
  dama: { text: 'The lady’s four beauties, each winning its contest in a quatrain line.', facts: () => M.PAIRS.map(p => [p.her, `beats ${p.thing}`]) },
  tesoros: { text: 'The four treasures she outshines, the Petrarchan portrait’s stock metaphors.', facts: () => [['line 11', '“oro, lilio, clavel, cristal luciente”']] },
  gradacion: { text: 'The gradación of the last line: each word less solid than the one before.', facts: s => { const k = Math.min(Math.floor(M.gongoraU(M.U(s, 'gongora')).fall), M.NADA.length); return [['now', k ? `en ${M.NADA[k - 1]}` : 'her beauty, whole']]; } },
  endecasilabo: { text: 'The last line counted: eleven syllables once vowels join across words (sinalefa), stressed on the even ones.', facts: () => [['syllables', `${M.LAST_SYL.length}`], ['stresses', M.LAST_STRESS.join(', ')]] },
  salmo: { text: 'The sonnet; red marks the line of each station as the speaker reaches it.', facts: () => [['written', `${yr('Quevedo')}`], ['printed', `${M.QUEVEDO_PRINTED}`]] },
  muros: { text: 'The walls of the homeland: “si un tiempo fuertes, ya desmoronados”. Readers hear Spain’s decline in them.', facts: () => [['station', '1 of 4']] },
  campo: { text: 'The field: the sun drinks the thawed streams, and the mountain’s shadows steal the light.', facts: () => [['station', '2 of 4']] },
  casa: { text: 'The house, in ruins, and the staff that bends with its owner.', facts: () => [['station', '3 of 4']] },
  espada: { text: 'The sword, “vencida de la edad”: even the soldier’s weapon gives way.', facts: () => [['station', '4 of 4']] },
  speaker: { text: 'The poetic voice walking inward, from the nation to his own body.', facts: s => [['reached', `${turnOf(s, 'quevedo', M.quevedoU(M.U(s, 'quevedo')).walk)} of ${M.STATIONS.length}`]] },
  muerte: { text: 'What every station adds up to: “recuerdo de la muerte”, the memento mori.', facts: () => M.STATIONS.map(st => [st.where, st.sign]) },
  octosilabo: { text: 'Line 1 counted: seven sounds (“que a” join by sinalefa), plus one because it ends on a stressed syllable (verso agudo).', facts: () => [['count', '7 + 1 = 8'], ['stresses', M.LINE1_STRESS.join(', ')]] },
  balanza: { text: 'The double standard as a scale: whatever she does, it tips against her, until Sor Juana’s questions turn it.', facts: () => [['refuses', '“es ingrata”'], ['accepts', '“es liviana”']] },
  hombres: { text: 'The “hombres necios”, addressed as vosotros: the cause of what they blame.', facts: () => [['their fault', '“sois la ocasión”']] },
  mujer: { text: 'The woman they judge: “Opinión, ninguna gana”.', facts: () => [['retruécano', '“la que peca por la paga / o el que paga por pecar”']] },
  estudio: { text: 'The hidalgo’s house in an unnamed village of La Mancha.', facts: () => [['ama', `past ${M.QUIJOTE.ama}`], ['sobrina', `under ${M.QUIJOTE.sobrina}`]] },
  libros: { text: 'The books of chivalry he sold farmland to buy; the red ones stand for Amadís and Feliciano de Silva.', facts: () => [['effect', '“vino a perder el juicio”']] },
  hidalgo: { text: 'Alonso Quijano (or Quijada, Quesada, Quejana), who renames himself don Quijote de la Mancha.', facts: s => [['now', M.booksU(M.U(s, 'books')).mad > 0.5 ? 'don Quijote' : 'the hidalgo, reading']] },
  armas: { text: 'Great-grandfather’s armour, a cardboard visor, a lance and the nag he names Rocinante.', facts: () => M.RENAME.map(r => [r.to, `${r.days} days to name`]) },
  llanura: { text: 'The plain where Don Quijote and Sancho find the windmills.', facts: () => [['seen', M.MILLS.seen]] },
  molinosgigantes: { text: 'One set of mills, two readings: giants for the knight, windmills for the squire.', facts: () => [['don Quijote', '“desaforados gigantes”'], ['Sancho', '“molinos de viento”']] },
  caballero: { text: 'Don Quijote charges the first mill; a sail breaks his lance and throws him.', facts: s => [['now', M.molinosU(M.U(s, 'molinos')).fall > 0.5 ? 'on the ground' : 'charging']] },
  sancho: { text: 'Sancho Panza on his ass: he sees what is there.', facts: () => [['says', '“no eran sino molinos de viento”']] },
  marcos: { text: 'The frames between you and the story: second author, translator, Cide Hamete, then the story itself.', facts: s => [['open', `${Math.min(Math.floor(M.marcosU(M.U(s, 'marcos')).open), M.FRAMES.length - 1)} of ${M.FRAMES.length - 1}`]] },
  lector: { text: 'The reader, outside every frame, asked to judge them all.', facts: () => [['prologue', '“desocupado lector”']] },
  personajes: { text: 'Don Quijote and the Biscayan, swords raised since the end of chapter 8.', facts: () => [['resumed', 'chapter 9']] },
  lecho: { text: 'The deathbed in II.74.', facts: () => [['died', '“muerto naturalmente”']] },
  identidad: { text: 'The knight fades and the man returns: “yo fui loco, y ya soy cuerdo”.', facts: s => [['now', M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? 'Alonso Quijano el Bueno' : 'don Quijote']] },
  dolientes: { text: 'The niece, the housekeeper, Sancho, the priest, Sansón Carrasco and the barber.', facts: () => [['epitaph', '“morir cuerdo y vivir loco”']] },
  pluma: { text: 'Cide Hamete hangs up his pen so no false historian can take it down.', facts: () => [['against', 'Avellaneda’s false second part (1614)']] },
  escenario: { text: `A comedia in ${M.BURLADOR.acts} jornadas, printed ${M.BURLADOR.printed}.`, facts: () => [['verse', 'polimetría']] },
  victimas: { text: 'The four women Don Juan deceives, in the order of the play.', facts: () => M.BURLAS.map(b => [b.where, b.whom]) },
  donjuan: { text: 'Don Juan Tenorio: deceit as pleasure, repentance always postponed.', facts: () => [['refrain', '“¡qué largo me lo fiáis!”']] },
  convidado: { text: 'The statue of don Gonzalo de Ulloa, the stone guest who brings divine justice.', facts: () => [['verdict', '“quien tal hace, que tal pague”']] },
  mesa: { text: 'The dinner in the chapel, where the refrain is sung against him.', facts: () => [['song', '“siendo tan breve el cobrarse”']] },
  texto: { text: 'The text the essay analyses; red marks the lines quoted as evidence.', facts: () => [['lines', '2, 11, 14']] },
  rasgo: { text: 'A characteristic of the period, movement or genre.', facts: () => [['here', M.ESSAY[0].ex]] },
  contexto: { text: 'The historical, social or cultural context the prompt names.', facts: () => [['here', M.ESSAY[1].ex]] },
  recurso: { text: 'The literary devices that carry the characteristic and the context.', facts: () => [['here', M.ESSAY[2].ex]] },
  tesis: { text: 'The thesis that joins all three, as the top score asks.', facts: () => [['scored', `${M.EXAM.q3pts} points: content 5, language 5`]] },
};
