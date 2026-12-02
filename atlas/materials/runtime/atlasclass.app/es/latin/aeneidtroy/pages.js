// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Traducción escrita para Atlas.";
// numbered lines of Latin, then the source; en: an Atlas translation under them
const poem = (ls, s, en) => `<ol class="passage" start="${ls[0].n}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${ls.map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(s)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const L = (b, a, z) => M.T && Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `Virgilio, <i>Eneida</i> ${b}.${a}–${z} (The Latin Library). ${AT}`;
// a scansion written out: syllables in their feet, long ¯ and short ˘, elisions struck
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => `${r.syl[i].t}`).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const p4 = M.PATTERN['1.1'];

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "La Eneida: libros 1 y 2", sub: "comienza la epopeya: armas, una tormenta, una reina y un caballo",
    body: `
      <p class="lede">Vergil’s <i>Aeneid</i> is the story of how a defeated Trojan prince, Aeneas, carried his family, his people and his gods from burning Troy to Italy, where his descendants would found Rome.</p>
      <p>Vergil (70–19 BCE) wrote it in the last decade of his life, under the emperor Augustus, who claimed descent from Aeneas through Aeneas’s son Iulus. The poem is a foundation legend with a political point: the Romans were fated to rule, and Augustus was the fate fulfilled. Vergil left it unfinished at his death; it has twelve books, about ten thousand lines of dactylic hexameter.</p>
      <p>The figure follows the voyage. Book 1 opens near the end of it, <i>in medias res</i>: the Trojans have sailed from Sicily for Italy when Juno sends a storm that throws them onto the coast of Africa, by Carthage. There Aeneas tells Queen Dido the story so far: the fall of Troy (Book 2) and seven years of wandering (Book 3). The red line is that story laid out in order, from Troy round Greece and Sicily to Carthage, then on to Cumae and the Tiber.</p>
      <p>This chapter reads the required lines from Books 1 and 2 (CED Unit 4): the opening (1.1–33), the storm (1.88–107), Queen Dido (1.496–508), and Laocoön and the horse (2.40–56, 201–249). With them come the tools for reading verse: <b>dactylic hexameter</b>, <b>elision</b>, the <b>caesura</b>, and Vergil’s word order. Unit 4 also has three Teacher’s Choice poetry readings; the last chapter of this book reads poetry at sight.</p>
      <p>On the AP exam, Vergil is half the syllabus: a short set and a long set of multiple-choice questions on required lines, and Free-Response Questions 1–3 may use him (one or more of them always will, since no exam uses only one author for those three).</p>`,
    cam: { target: geoAt(18.3, 38.8, 0), az: 0, el: 64, dist: 34 }, lit: 'voyage', look: {}, scene: 'voyage',
    fig: "El viaje, de Troya al Lacio",
  },
  {
    kicker: '4.4', title: "El proemio: «armas y el varón»", sub: "Eneida 1.1–11: tema, invocación, pregunta",
    body: `
      <p class="lede">An epic opens with a <b>proem</b>: the poet names his subject and calls on a Muse to tell it. Vergil’s first two words are his subject: ${la("arma virumque")}, “arms and the man.”</p>
      ${poem(M.PROEM, VG(1, 1, 11), "Canto las armas y al varón que primero, desterrado por el destino, vino de las costas de Troya a Italia y a las costas lavinias, muy zarandeado por tierras y por el mar por la fuerza de los dioses, a causa de la ira rencorosa de la cruel Juno, y habiendo sufrido mucho también en la guerra, hasta que pudo fundar una ciudad y traer sus dioses al Lacio; de quien vinieron la raza latina, los padres albanos y las murallas de la alta Roma. Musa, recuérdame las causas: ¿por qué ofensa a su divinidad, o afligida por qué, impulsó la reina de los dioses a un hombre insigne por su piedad a pasar por tantas desgracias, a afrontar tantos trabajos? ¿Hay tan grandes iras en las mentes celestiales?")}
      <p>Read it as three movements, lit in turn on the leaf:</p>
      <ul>
        <li><b>The subject</b> (lines 1–7, red): ${la('arma')} looks to the war poetry of Homer’s <i>Iliad</i>, ${la('virum')} to the wandering man of the <i>Odyssey</i>. One relative clause, ${la("qui primus …")}, runs on for seven lines and ends on ${la("altae moenia Romae")}, “the walls of lofty Rome”: the whole poem’s goal is its last word.</li>
        <li><b>The invocation</b> (line 8, blue): ${la("Musa, mihi causas memora")}. Vergil asks the Muse not for the story but for its <i>causes</i>.</li>
        <li><b>The question</b> (line 11, red): ${la("Tantaene animis caelestibus irae?")} The proem ends on a question about the gods that the poem never fully answers.</li>
      </ul>
      <p>Two words to watch from the start. ${la("fato profugus")}: Aeneas is “an exile <i>by fate</i>,” driven by a plan bigger than he is. ${la("insignem pietate virum")}: a man “outstanding in <i>pietas</i>,” the Roman duty to gods, country and family. Juno’s anger against a dutiful man is the problem the poem sets.</p>
      <p><i>On the exam:</i> a question may ask what ${la('cano')} or ${la("Musa")} signals (the conventions of epic), or what ${la('fato')} contributes (Aeneas’s journey is fated, not chosen).</p>`,
    cam: { target: [ST.proem, 3.4, 0], az: 0, el: 6, dist: 42 }, lit: 'proem', look: {}, scene: 'proem',
    fig: "El proemio, 1.1–11",
  },
  {
    kicker: '4.4', title: "El hexámetro dactílico", sub: "sílabas largas y breves, seis pies por verso",
    body: `
      <p class="lede">Latin verse is built from the <b>length</b> of syllables, not their stress. Every line of the <i>Aeneid</i> is a <b>dactylic hexameter</b>: six feet, each a <b>dactyl</b> (long, short, short: ¯ ˘ ˘) or a <b>spondee</b> (long, long: ¯ ¯).</p>
      <p>In the figure each syllable is a block, a long one twice as wide as a short (red long, paper short). So a dactyl and a spondee are the same width, and the line has an even beat of six. The rules of the line:</p>
      <ul>
        <li>Feet 1–4: dactyl or spondee, the poet’s choice.</li>
        <li>Foot 5: almost always a dactyl (¯ ˘ ˘).</li>
        <li>Foot 6: two syllables, the first long; the last may be long or short (it counts as long). So every line ends ¯ ˘ ˘ | ¯ ×, the “shave and a haircut” cadence.</li>
      </ul>
      <p>A syllable is <b>long</b> if:</p>
      <ul>
        <li><b>by nature</b>: its vowel is long (the ${la('ā')} of ${la('canō')}), which you learn with the word or its ending;</li>
        <li>it holds a <b>diphthong</b>: ae, oe, au (${la("Troiae")}, ${la('saevae')});</li>
        <li><b>by position</b>: its vowel is followed by two consonants, in the same word or across a word break (${la("Arma")}: the a before r-m). x and z count as two; h counts as none; qu counts as one.</li>
      </ul>
      <p>A vowel before another vowel in the same word is short (the ${la('i')} of ${la("Lavinia")}). A mute and a liquid (p, b, t, d, c, g + l or r) together may leave the syllable short or make it long (${la('patres')}).</p>
      <p>Line 1, scanned (top row):</p>
      ${scanned('1.1')}
      <p>That is ${M.feetOf('1.1').slice(0, 5).join(', ')}, then the final foot: ${M.nDactyls('1.1')} dactyls and the rest spondees. Count to check: a line has 12 syllables plus one for every dactyl, so line 1, with ${M.nDactyls('1.1')} dactyls, has ${12 + M.nDactyls('1.1')} syllables.</p>
      <p><i>On the exam:</i> you will be asked for the pattern of the first four feet of a line (as ${la(p4.slice(0, 4).split('').join(''))} for line 1: D for dactyl, S for spondee) or to scan a line in Free-Response Question 1. Start from the end: the last five syllables are ¯ ˘ ˘ ¯ ×, which leaves only the first four feet to work out.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'hexameter', look: {}, scene: 'meter',
    fig: "El verso 1.1 como bloques largos y breves",
  },
  {
    kicker: '4.4', title: "Elisión y cesura", sub: "lo que el verso se traga, y dónde respira",
    body: `
      <p class="lede">Two more features let you scan any line: <b>elision</b>, where a syllable disappears, and the <b>caesura</b>, a pause where a word ends inside a foot.</p>
      <p><b>Elision</b>: when a word ends in a vowel, a diphthong or a vowel + m, and the next word begins with a vowel or h, the first word’s last syllable is swallowed and not counted. Line 3 has two in a row (second row, the ghost blocks above the line):</p>
      ${poem(M.T && [{ n: 3, text: M.T['1.3'] }], VG(1, 3, 3).replace('3–3', '3'), "muy zarandeado tanto por tierras como por el mar")}
      ${scanned('1.3')}
      <p>${la("multum ille et")} is read ${la("mult’ ill’ et")}: the -um of ${la('multum')} and the -e of ${la('ille')} vanish, and what is left of each word (${la('mult-')}, ${la('ill-')}) is long by position. Scanning skips the elided syllable entirely: always mark elisions first, then count.</p>
      <p>The <b>caesura</b> is a word end inside a foot, usually the third (the red post in each row). After a long syllable it is <b>strong</b>, after the first short of a dactyl <b>weak</b>. In line 1 it falls after ${la('cano')}: “Arma virumque cano, ‖ Troiae qui primus ab oris.” A caesura often marks a pause in sense, so the two halves of the line can be weighed against each other. Line 33, which closes the opening, pivots the same way:</p>
      ${poem([{ n: 33, text: M.T['1.33'] }], VG(1, 33, 33).replace('33–33', '33'), "¡Tan grande era la carga de fundar la raza romana!")}
      ${scanned('1.33')}
      <p>Three spondees in four feet make the line heavy and slow, the sound of ${la("tantae molis")}, “so great a burden.” Meter can mirror meaning: spondees for weight, effort or solemnity; dactyls for speed. Say what the rhythm does, not only what it is.</p>`,
    cam: { target: [ST.meter - 0.4, 2.2, 0], az: -8, el: 14, dist: 42 }, lit: 'elision', look: {}, scene: 'meter',
    fig: "Elisión y cesura en 1.3 y 1.33",
  },
  {
    kicker: '4.4', title: "El orden de las palabras: leer un verso de Virgilio", sub: "las terminaciones, no las posiciones, unen las palabras",
    body: `
      <p class="lede">In Latin poetry, an adjective may stand far from its noun. The endings say what goes with what: an adjective agrees with its noun in gender, number and case.</p>
      <p>Line 4 has two noun–adjective pairs, and they cross:</p>
      ${poem([{ n: 4, text: M.T['1.4'] }], VG(1, 4, 4).replace('4–4', '4'), M.ORDER_EN)}
      <ul>
        <li>${la("saevae … Iunonis")} (red, A): both genitive singular feminine, “of savage Juno.”</li>
        <li>${la("memorem … iram")} (blue, B): both accusative singular feminine, “the mindful anger,” the object of ${la('ob')}.</li>
      </ul>
      <p>The order is A B A B: <b>interlocking word order</b>, or <b>synchysis</b>. The arches in the figure join each pair. The effect: Juno and her anger are woven into one another, as if she <i>is</i> her anger.</p>
      <p>Its mirror is <b>chiasmus</b>, A B B A, which sets two pairs against each other. And Vergil often frames a line with a pair, adjective first and noun last, so the line holds the picture between them: ${la("Tantae molis erat Romanam condere gentem")} delays ${la('gentem')} until the end, where ${la("Romanam … gentem")} lands with full weight.</p>
      <p><b>How to read a line:</b> find the verb; find its subject (nominative) and object (accusative); then match every adjective to a noun by its ending, ignoring where it stands. In ${la("vi superum saevae memorem Iunonis ob iram")}: ${la('superum')} is genitive plural (an old form of ${la('superorum')}), “of the gods,” going with ${la('vi')}.</p>
      <p><i>On the exam:</i> “In line 4, ${la('saevae')} modifies …” or “the word order in line 4 emphasizes …”. Check case, number and gender, not position; a nearby noun in the wrong case is the usual trap.</p>`,
    cam: { target: [ST.order, 1.4, 0], az: 0, el: 34, dist: 25 }, lit: 'pairA', look: {}, scene: 'order',
    fig: "Verso 1.4: dos pares, entrelazados",
  },
  {
    kicker: '4.4', title: "La ira de Juno y Cartago", sub: "Eneida 1.12–33: las causas que se le piden a la Musa",
    body: `
      <p class="lede">The Muse answers at once. There was an ancient city, Carthage, that Juno loved above all lands, and she had heard that a race of Trojan blood would one day overthrow it.</p>
      ${poem(L(1, 12, 22), VG(1, 12, 22), "Había una ciudad antigua (la tenían colonos tirios), Cartago, frente a Italia y a las bocas del Tíber a lo lejos, rica en riquezas y feroz en los afanes de la guerra, a la que se dice que Juno prefirió sola por encima de todas las tierras, con Samos en segundo lugar; aquí estaban sus armas, aquí su carro; ya entonces la diosa pretende y fomenta que sea la reina de las naciones, si de algún modo lo permiten los Hados. Pero había oído que se estaba sacando de sangre troyana una descendencia que algún día derribaría las ciudadelas tirias; que de ella saldría un pueblo que reinaría ampliamente y orgulloso en la guerra para la ruina de Libia: así lo hilaban los Hados.")}
      <p>On the map, Carthage (red) faces Italy across the sea: ${la("Italiam contra")}. To a Roman reader the prophecy had already come true. Rome fought Carthage in the three Punic Wars (264–146 BCE) and destroyed it in 146 BCE. Vergil’s Juno is fighting history itself.</p>
      <p>Lines 23–28 give her older grudges: the Trojan War she fought for the Greeks, the <b>judgment of Paris</b> (he gave the prize for beauty to Venus, not to her: ${la("iudicium Paridis spretaeque iniuria formae")}, “the judgment of Paris and the insult to her scorned beauty”), and Ganymede, the Trojan boy taken to be Jupiter’s cupbearer. So she keeps the Trojans ${la("iactatos aequore toto")}, “tossed over the whole sea,” far from Latium, and the opening closes on line 33: ${la("Tantae molis erat Romanam condere gentem")}.</p>
      <p>Notice the structure: the proem asked a question (${la("Tantaene animis caelestibus irae?")}); these lines answer it with causes, and line 33 sums up the cost. The gods drive the plot.</p>`,
    cam: { target: geoAt(12.5, 38.5, 0), az: 0, el: 60, dist: 20 }, lit: 'stops', look: {}, scene: 'voyage',
    fig: "Cartago, frente a Italia",
  },
  {
    kicker: '4.5', title: "La tormenta", sub: "Eneida 1.88–107: Eneas desea haber muerto en Troya",
    body: `
      <p class="lede">Juno soborna a Eolo, rey de los vientos, para que destroce la flota. Virgilio hace que la tormenta ocurra en el sonido y el orden de las palabras.</p>
      ${poem(L(1, 88, 101), VG(1, 88, 101), "De pronto las nubes arrebatan el cielo y la luz del día a los ojos de los troyanos; la noche negra se posa sobre el mar. Los polos retumbaron, y el aire superior relampaguea con fuegos frecuentes, y todo amenaza a los hombres con la muerte inmediata. De inmediato los miembros de Eneas se aflojan con el frío: gime, y tendiendo las dos palmas a las estrellas dice tales palabras: «¡Oh tres y cuatro veces dichosos aquellos a quienes tocó morir ante los ojos de sus padres bajo las altas murallas de Troya! ¡Oh Diomedes, hijo de Tideo, el más valiente de la raza de los dánaos! ¿No pude caer en los campos de Ilión y derramar esta vida por tu diestra, donde yace el feroz Héctor por el arma de Aquiles, donde yace el enorme Sarpedón, donde el Simois arrebata y hace rodar bajo sus olas tantos escudos y cascos de hombres, y valientes cuerpos?»")}
      <p>Nuestra primera imagen del héroe no es heroica. ${la("solvuntur frigore membra")}: sus miembros se aflojan con un frío de miedo. Sus primeras palabras desean haber muerto en Troya, ${la("O terque quaterque beati")}, «oh tres y cuatro veces dichosos» (eco de Odiseo en una tormenta en el libro 5 de la <i>Odisea</i> de Homero). El hombre de ${la('pietas')} es también un hombre desesperado; Virgilio nos deja ver ambas cosas.</p>
      ${poem(L(1, 102, 107), VG(1, 102, 107), "Mientras lanza tales palabras, un vendaval que aúlla desde el norte golpea la vela de frente y alza las olas hasta las estrellas. Se rompen los remos; luego la proa gira y ofrece su costado a las olas; sigue, en un montón, una montaña escarpada de agua. Algunos cuelgan de la cresta de una ola; a otros el mar abierto les descubre el suelo entre las olas; la marejada se enfurece con arena.")}
      <p>En la figura los vientos (azules) golpean desde cuatro rumbos, el barco cabecea y la ola (roja) se alza. El verso 105 termina en una palabra de una sola sílaba, ${la('mons')}, algo raro en el hexámetro: el verso se estrella sobre ella. Escandido:</p>
      ${scanned('1.105')}
      <p>Busca los recursos que nombra el CED: la <b>aliteración</b> (la p de ${la('procella')}, ${la('prora')}, ${la('praeruptus')}), la <b>hipérbole</b> (${la("fluctus ad sidera tollit")}: «alza las olas hasta las estrellas») y los presentes vívidos (${la("franguntur, avertit, dat, insequitur")}) que ponen al lector en cubierta.</p>
      `,
    cam: { target: [ST.storm, 1.6, 0], az: 14, el: 18, dist: 48 }, lit: 'wave', look: {}, scene: 'storm',
    fig: "La tormenta, 1.102–105",
  },
  {
    kicker: '4.5', title: "La reina Dido: el símil de Diana", sub: "Eneida 1.496–508",
    body: `
      <p class="lede">Shipwrecked at Carthage, Aeneas sees the queen for the first time, through a <b>simile</b>: Dido walks among her people as the goddess Diana leads her dancers.</p>
      ${poem(M.DIDO, VG(1, 496, 508), "la reina, Dido, la más hermosa de aspecto, caminó hacia el templo rodeada por una gran multitud de jóvenes. Como en las orillas del Eurotas o por las cumbres del Cinto Diana guía sus danzas, y siguiéndola mil ninfas de los montes se reúnen a un lado y a otro; ella lleva el carcaj al hombro y, al andar, supera en altura a todas las diosas: la alegría recorre el silencioso corazón de Latona: tal era Dido, así se llevaba contenta por en medio de ellos, urgiendo la obra y su futuro reino. Luego, a las puertas de la diosa, bajo la bóveda del templo, rodeada de armas y apoyada en su alto trono, se sentó. Daba leyes y normas a los hombres, y repartía el trabajo de las obras en partes justas o lo sorteaba.")}
      <p>The simile is framed by ${la("qualis … talis")}, “as … so” (the arch in the figure). Everything between them is about Diana: the dance, the thousand nymphs, the quiver, her mother Latona’s silent joy. Then ${la("talis erat Dido")} turns it onto the queen.</p>
      <p>What carries over: Diana is a virgin goddess of the hunt, tall, admired, at the center of a crowd. Dido is a widow who has sworn loyalty to her dead husband, a leader whom her people follow. The simile praises her poise and authority, and it is unsettling too: Diana is the goddess who refused love. Readers of Book 4 know what Venus is about to do to this queen.</p>
      <p>Lines 507–508 show her at work: ${la("iura dabat legesque viris")}, she gives laws and divides the labor fairly. Dido is a founder, building a city as Aeneas must; the poem sets the two side by side.</p>
      <p><i>On the exam:</i> “The simile in lines 498–502 compares …” (Dido to Diana) and “What does the comparison suggest about Dido?” (her beauty, dignity and command). Find the frame words: ${la('qualis')}/${la('talis')}, ${la('velut')}, ${la('ut')}, ${la('sic')}.</p>`,
    cam: { target: [ST.simile, 1.5, 0], az: 0, el: 22, dist: 36 }, lit: 'simile', look: {}, scene: 'simile',
    fig: "qualis Diana … talis Dido",
  },
  {
    kicker: '4.6', title: "Laocoonte: «temo a los griegos»", sub: "Eneida 2.40–56",
    body: `
      <p class="lede">El libro 2 es la propia historia que cuenta Eneas, a Dido, de la última noche de Troya. Los griegos se han ido en sus barcos y han dejado un enorme caballo de madera. Laocoonte, un sacerdote, baja corriendo de la ciudadela para impedir que su pueblo lo meta dentro.</p>
      ${poem(M.LAOC, VG(2, 40, 56), "Primero allí, con una gran multitud que lo acompaña, Laocoonte baja ardiendo desde lo alto de la ciudadela, y desde lejos: «¡Oh ciudadanos desdichados, qué locura tan grande es esta! ¿Creéis que el enemigo se ha ido en sus barcos? ¿O pensáis que algún regalo de los dánaos carece de engaños? ¿Así se conoce a Ulises? O hay aqueos encerrados ocultos en esta madera, o esta máquina ha sido construida contra nuestras murallas, para mirar dentro de nuestros hogares y caer sobre la ciudad desde arriba, o algún engaño acecha; no os fiéis del caballo, troyanos. Sea lo que sea, temo a los dánaos incluso cuando traen regalos». Así habló, y con enorme fuerza lanzó una gran lanza contra su costado y contra el vientre de la bestia, curvo por las junturas. Quedó clavada vibrando, y, herido el vientre, las huecas cavernas resonaron y dieron un gemido. Y si los hados de los dioses, si nuestra mente no hubiera sido perversa, nos habría llevado a profanar con hierro los escondites argivos, y Troya seguiría en pie, y tú, alta ciudadela de Príamo, permanecerías.")}
      <p>El discurso de Laocoonte es una serie de preguntas urgentes y un <b>tricolon</b> de posibilidades, ${la("aut … aut … aut")} (versos 45–48), que termina en el verso que todos recuerdan: ${la("timeo Danaos et dona ferentis")}, «temo a los griegos incluso cuando traen regalos». (${la('ferentis')} es un participio en acusativo plural, = ${la('ferentes')}; ${la('et')} aquí significa «incluso».)</p>
      <p>Su lanza (roja, en la figura) golpea el costado del caballo, el caballo vibra y el vientre hueco retumba: ${la("insonuere cavae gemitumque dedere cavernae")}. La c dura repetida y el retumbar de ${la("-ere … -ere")} hacen el sonido de la madera hueca; dentro, sin ser vistos (azul), esperan los griegos. La verdad se <i>oye</i> y se ignora.</p>
      <p>Los versos 54–56 son una <b>condición contraria a la realidad</b>: ${la("si … fuisset, impulerat … staret … maneres")}, «si nuestra mente no hubiera sido perversa, nos habría llevado …; Troya seguiría ahora en pie». Y el último verso se dirige a la propia ciudadela, ${la("Priamique arx alta maneres")}: <b>apóstrofe</b>, el dolor del hombre que cuenta la historia años después.</p>
      `,
    cam: { target: [ST.horse - 2, 2.6, 0], az: 12, el: 14, dist: 34 }, lit: 'spear', look: {}, scene: 'horse',
    fig: "La lanza de Laocoonte en el caballo",
  },
  {
    kicker: '4.6', title: "Las serpientes, y el caballo dentro de las murallas", sub: "Eneida 2.201–249",
    body: `
      <p class="lede">Then a portent: two serpents swim from Tenedos, kill Laocoön’s two sons and Laocoön himself, and glide to the temple of Minerva. The Trojans read it as punishment for striking the sacred horse, and haul it in.</p>
      ${poem(L(2, 201, 212), VG(2, 201, 212), "Laocoonte, elegido por sorteo como sacerdote de Neptuno, sacrificaba un enorme toro en los solemnes altares. Pero mira, desde Ténedos por el hondo mar en calma (me estremezco al contarlo) dos serpientes en inmensos anillos se apoyan en el mar y juntas se dirigen a la orilla; con los pechos alzados entre las olas y las crestas rojas como la sangre se elevan sobre el agua; el resto roza el mar por detrás y curva sus enormes lomos en espiral. Surge un ruido mientras el mar espuma; y ya tomaban los campos, con los ojos ardientes teñidos de sangre y de fuego, lamiendo con lenguas vibrantes sus bocas sibilantes. Nos dispersamos, sin sangre en el rostro ante la visión.")}
      <p>Vergil makes you hear them: ${la("sibila lambebant linguis vibrantibus ora")}, the hissing s and l of “licking their hissing mouths with quivering tongues.” The snakes are a portent, and the Trojans misread it, as the gods intend.</p>
      ${poem(L(2, 234, 245), VG(2, 234, 245), "Abrimos brecha en las murallas y dejamos abiertas las defensas de la ciudad. Todos se aprestan a la tarea, y bajo sus pies ponen el deslizar de las ruedas, y tienden cuerdas de cáñamo al cuello; la máquina fatal trepa las murallas, preñada de armas. Alrededor niños y doncellas solteras cantan himnos sagrados y se alegran de tocar la cuerda con la mano; avanza y se desliza amenazante hacia el centro de la ciudad. ¡Oh patria, oh Ilión, morada de los dioses, y murallas de los dárdanos famosas en la guerra! Cuatro veces en el mismo umbral de la puerta se detuvo, y cuatro veces las armas dieron un sonido en su vientre; sin embargo insistimos, olvidadizos y ciegos de locura, y colocamos el monstruo de mal agüero en la ciudadela sagrada.")}
      <p>The figure follows lines 234–245: the Trojans break their own wall, children sing as they haul, and at the gate the horse halts ${M.HALTS} times, the arms clanging inside each time (red), ${la("quater ipso in limine portae substitit atque utero sonitum quater arma dedere")}. Four warnings, and ${la("instamus tamen immemores caecique furore")}: “we press on nonetheless, heedless and blind with madness.”</p>
      <p><b>Dramatic irony</b> drives the whole scene: the reader, and the narrator, know what is in the horse. Note how Vergil keeps calling it a ${la('machina')} and a ${la('monstrum')}, and how the children’s joy (${la('gaudent')}) sits beside ${la('fatalis')}. Then Cassandra, fated never to be believed, prophesies in vain (2.246–247), and the Trojans spend their last day decking the temples with festive garlands.</p>
      <p><i>On the exam:</i> a long set on these lines may ask about the sound effects (${la('sibila')}), the portent and how the Trojans read it, the apostrophe ${la("o patria")}, or the meaning of ${la("fatalis machina")}. For the short essay, the Trojans’ blindness is a strong claim: support it with ${la("immemores caecique furore")} and the four ignored halts.</p>`,
    cam: { target: [ST.walls, 2.4, 0], az: 26, el: 20, dist: 42 }, lit: 'halts', look: {}, scene: 'walls',
    fig: "Cuatro paradas en la puerta",
  },
];

const n0 = n => String(n);
export const PLATES = {
  voyage: { text: "La ruta de Eneas de Troya al Lacio, en el orden de los hechos: los libros 2 y 3 son su relato a Dido, contado en Cartago en el libro 1.", facts: () => [['stops', n0(M.STOPS.length)], ["Libro 1", "la tormenta, hasta Cartago"]] },
  stops: { text: "Dónde desembarcan los troyanos: Tracia, Delos, Creta, las Estrófades, Accio, Butroto y Sicilia (libro 3), Cartago (libro 1), Cumas (libro 6), el Tíber (libro 7).", facts: () => [['red', "Cartago"], ['blue', "Troya"]] },
  fleet: { text: "El barco de Eneas. Zarpó con veinte barcos (1.381); tras la tormenta reúne siete en la costa libia (1.170).", facts: () => [['ships', "20 al principio, 7 juntos tras la tormenta"]] },
  proem: { text: "Eneida 1.1-11: una barra por verso, tan larga como el verso. El tema en los versos 1-7, la invocación en el verso 8, la pregunta en el verso 11.", facts: () => [['lines', '11'], ["primeras palabras", "arma virumque cano"]] },
  poet: { text: "El poeta habla en primera persona: «cano», canto. El narrador de la Eneida rara vez dice «yo»; cuando lo hace, importa.", facts: () => [['verb', "cano, primera persona del singular del presente"]] },
  muse: { text: 'The Muse: the goddess of poetry whom an epic poet invokes. Vergil asks her for causes.', facts: () => [['line', "8: Musa, mihi causas memora"]] },
  hexameter: { text: "Cada bloque es una sílaba; los bloques largos tienen el doble de ancho que los breves, así que un dáctilo (¯ ˘ ˘) y un espondeo (¯ ¯) ocupan el mismo espacio.", facts: () => M.ROWS.map(r => [r.k, M.PATTERN[r.k] + ' + ¯ ×']) },
  elision: { text: "Sílabas elididas: una vocal final o vocal + m tragada por la primera vocal de la palabra siguiente. No se cuentan.", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].elided.map(e => e.t).join(', ') || 'none']) },
  caesura: { text: "La cesura: el final de una palabra dentro de un pie, aquí en el tercero. Fuerte tras una sílaba larga, débil tras una breve.", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].caesura ? `pie ${M.SCAN[r.k].caesura.foot}, ${M.SCAN[r.k].caesura.kind}` : 'none']) },
  beat: { text: "El compás del lector: un marcador por sílaba, leído a tiempo, con una larga que dura el doble que una breve.", facts: () => [] },
  line14: { text: "Eneida 1.4 como fichas de palabras en el orden de Virgilio. Las terminaciones, no las posiciones, dicen qué palabras concuerdan.", facts: () => [['translation', M.ORDER_EN]] },
  pairA: { text: "saevae … Iunonis: genitivo singular femenino. «De la cruel Juno».", facts: () => [['order', "A B A B (síquisis)"]] },
  pairB: { text: "memorem … iram: acusativo singular femenino, complemento de ob. «La ira rencorosa».", facts: () => [['order', "A B A B (síquisis)"]] },
  sea: { text: "«Eripiunt subito nubes caelumque diemque»: las nubes arrebatan cielo y luz del día (1.88).", facts: () => [] },
  ship: { text: "El barco: se rompen sus remos, la proa gira y ofrece su costado a las olas (1.104-105).", facts: () => [['verbs', "franguntur, avertit, dat"]] },
  wave: { text: "praeruptus aquae mons: una montaña escarpada de agua. El verso 105 termina en el monosílabo mons.", facts: () => [['1.105', M.PATTERN['1.105'] + ' + ¯ ×']] },
  winds: { text: "Los vientos que Eolo suelta: Eurus (este), Notus (sur) y Africus (suroeste) salen juntos (1.85-86); Aquilo (norte) golpea la vela (1.102).", facts: () => [] },
  diana: { text: "Diana: diosa virgen de la caza, con su carcaj (pharetram … fert umero).", facts: () => [['frame', 'qualis']] },
  nymphs: { text: "«mille secutae … oreades»: mil ninfas de los montes se agolpan tras ella.", facts: () => [] },
  dido: { text: "Dido, reina de Cartago, camina hacia el templo de Juno entre su pueblo.", facts: () => [['frame', "talis erat Dido"]] },
  tyrians: { text: "«magna iuvenum stipante caterva»: la multitud de jóvenes alrededor de Dido, como las ninfas alrededor de Diana.", facts: () => [] },
  simile: { text: "El marco del símil: qualis (como) … talis (así). Todo lo que hay entre ambos es Diana; después, Dido.", facts: () => [['lines', '498-504']] },
  horse: { text: "El caballo de madera, hueco, con griegos escondidos dentro (azul, visto a través de su costado).", facts: () => [['2.45', "aut hoc inclusi ligno occultantur Achivi"]] },
  arx: { text: "La ciudadela de Troya, desde la que baja corriendo Laocoonte.", facts: () => [] },
  laocoon: { text: "Laocoonte, sacerdote de Neptuno: el único troyano que argumenta contra el caballo.", facts: () => [['2.49', "timeo Danaos et dona ferentis"]] },
  spear: { text: "La lanza de Laocoonte golpea el costado del caballo; el vientre hueco resuena (2.50-53).", facts: () => [['2.52', "stetit illa tremens"]] },
  walls: { text: "Las murallas de Troya, que los troyanos abren ellos mismos para meter el caballo (2.234).", facts: () => [] },
  horse2: { text: "«scandit fatalis machina muros feta armis»: la máquina fatal trepa las murallas, preñada de armas (2.237-238).", facts: () => [] },
  halts: { text: "Cuatro veces en el umbral se detuvo el caballo, y cuatro veces resonaron las armas dentro (2.242-243). Los troyanos siguen adelante.", facts: () => [['halts', n0(M.HALTS)]] },
  children: { text: "«pueri circum innuptaeque puellae sacra canunt funemque manu contingere gaudent» (2.238-239).", facts: () => [] },
};
