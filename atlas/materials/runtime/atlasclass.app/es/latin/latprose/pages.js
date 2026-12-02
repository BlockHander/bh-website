// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (Caesar, Gallic War, from The Latin Library); every English translation is
// written for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt, rowWidth, rowDepth } from './world.js';

// the camera on a sentence: far enough back to take in its whole row
const onRow = (key, el = 50) => ({ target: [ST[key], 0.6, rowDepth(key) / 2], az: 0, el: el + 6, dist: Math.max(30, rowWidth(key) * 2.7 + rowDepth(key) * 2.5) });

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Traducción escrita para Atlas.";
const la = t => `<span class="la"><i>${t}</i></span>`;
const en = t => `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${t}</p>`;
// Caesar's sections, Latin with their numbers, then the Atlas translation and the source
const cs = (keys, tr) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${keys.map(k => `<sup style="font: 10px var(--mono); color: var(--muted)">${k}</sup> ${M.C[k]}`).join(' ')}</blockquote>${tr ? en(tr) : ''}${src(`César, <i>Guerra de las Galias</i> ${keys[0]}${keys.length > 1 ? `–${keys.at(-1).split('.').at(-1)}` : ''} (The Latin Library). ${AT}`)}`;
// a sentence's words with their grammar, as a table
const parse = key => `<table style="font: 14px/1.4 var(--sans); border-collapse: collapse; margin: 8px 0">${M.S[key].words.map(w => `<tr><td style="padding: 2px 12px 2px 0; font: italic 16px var(--serif)">${w.w}</td><td style="padding: 2px 0; color: var(--muted)">${w.g}</td></tr>`).join('')}</table>`;
const H = M.HELV, B = M.BRIDGE;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Lectura de prosa latina", sub: "casos, verbos y oraciones, con la Galia de César",
    body: `
      <p class="lede">Every question on the AP Latin exam starts with reading: what a word means, what its ending does, how a clause fits the sentence. This chapter reviews that grammar on one of the clearest prose writers Rome had, Julius Caesar.</p>
      <p>Caesar (100–44 BCE) conquered Gaul from 58 to 50 BCE and wrote his own account of it, the <i>Commentarii de Bello Gallico</i> (<i>Gallic War</i>), in the third person: “Caesar did this, Caesar did that.” Its first sentence is the most famous in Latin prose:</p>
      ${cs(['1.1.1'], "Toda la Galia está dividida en tres partes, de las cuales una habitan los belgas, otra los aquitanos, y la tercera los que en su propia lengua se llaman celtas y en la nuestra galos.")}
      <p>The figure lights the three parts in turn: the <b>Belgae</b> in the north, the <b>Aquitani</b> in the southwest, and the <b>Celtae</b> between. In the southeast, dark, is the Province, Rome’s own territory since the 120s BCE, which Caesar calls ${la("provincia nostra")}. The blue lines are the rivers he uses as borders: the Garumna (Garonne) between Aquitani and Celts, the Matrona (Marne) and Sequana (Seine) between Celts and Belgae, the Rhenus (Rhine) between Gaul and the Germans.</p>
      <p>The CED’s Unit 1 is Teacher’s Choice prose: about 1,650 words of Latin chosen by your teacher (Caesar is one suggested author). Its purpose is the grammar every later unit assumes, and the habits of a reader: read the whole sentence, find the verb, let the endings join the words, then translate. The AP exam asks for exactly this on sight passages, which are half of its multiple-choice questions.</p>`,
    cam: { target: geoAt(3.4, 47.2, 0), az: 0, el: 64, dist: 58 }, lit: 'parts', look: { helv: 0 }, scene: 'gaul',
    fig: "La Galia en tres partes",
  },
  {
    kicker: '1.1', title: "Los sustantivos y sus casos", sub: "la terminación dice lo que hace un sustantivo",
    body: `
      <p class="lede">A Latin noun’s ending tells its <b>case</b>, and the case tells its job in the sentence. Word order is free because the endings carry the grammar.</p>
      ${parse('s1')}
      ${en(`“${M.S.s1.en}.” ${AT}`)}
      <p>The five cases you will meet everywhere:</p>
      <ul>
        <li><b>Nominative</b>: the subject, or a word renamed by a linking verb. ${la("Gallia")} is the subject; ${la('omnis')} and ${la('divisa')} describe it (red).</li>
        <li><b>Genitive</b>: “of,” possession or part: ${la("totius Galliae")}, “of all Gaul.”</li>
        <li><b>Dative</b>: “to” or “for,” the indirect object, and the object of verbs like ${la("persuadeo, impero, credo")}.</li>
        <li><b>Accusative</b>: the direct object, and the object of prepositions of motion: ${la("in partes tres")}, “into three parts” (blue).</li>
        <li><b>Ablative</b>: “by, with, from, in,” often with no preposition: means, manner, time, place, separation, cause.</li>
      </ul>
      <p>Two more: the <b>vocative</b>, for the person addressed (${la("Musa")} in the Aeneid’s proem), and the <b>locative</b>, for “at” a city or a few words like ${la('domi')} and ${la("Romae")}.</p>
      <p>The trap: an ending can belong to more than one case. ${la('-ae')} is genitive or dative singular, or nominative plural, of the first declension; ${la('-is')} is dative or ablative plural. Decide by the sentence: what does the verb need, and what does a nearby adjective agree with?</p>`,
    cam: onRow('s1', 38), lit: 's1', look: {}, scene: 's1',
    fig: "“Gallia est omnis divisa in partes tres”",
  },
  {
    kicker: '1.1', title: "Concordancia, pronombres y oraciones de relativo", sub: "qué palabra va con cuál",
    body: `
      <p class="lede">Adjectives agree with their nouns in gender, number and case. Pronouns agree with what they stand for in gender and number; their case comes from their own job.</p>
      ${parse('s2')}
      ${en(`“${M.S.s2.en}.” ${AT}`)}
      <p>Three things to see in the rest of 1.1.1:</p>
      <ul>
        <li><b>The relative pronoun</b> ${la('quarum')} is genitive plural feminine because its antecedent is ${la('partes')} (feminine, plural) and in its own clause it means “of which.”</li>
        <li><b>Words left out</b> (ellipsis): ${la("aliam Aquitani")} borrows ${la('incolunt')}; ${la("unam, aliam, tertiam")} all mean ${la('partem')}; ${la('nostra')} means ${la("nostra lingua")}. Latin expects you to supply them.</li>
        <li><b>A relative clause with no stated antecedent</b>: ${la("qui … appellantur")}, “those who are called” (blue bar). The verb ${la('appellantur')} is passive, and with it ${la("Celtae")} and ${la("Galli")} are nominatives in the predicate: called <i>Celts</i>, called <i>Gauls</i>.</li>
      </ul>
      <p>${la("ipsorum lingua … nostra")}: “in their own language … in ours” is the first sign of a writer who never lets you forget who is speaking: a Roman, about other peoples.</p>
      <p>Two pronoun uses the exam likes: a relative at the start of a sentence often means “this” (${la("Qua de causa")}, “for this reason,” 1.1.4), and ${la('se')}/${la('suus')} refer to the subject of their own clause or, in indirect speech, to the speaker.</p>`,
    cam: onRow('s2', 40), lit: 's2c0', look: {}, scene: 's2',
    fig: "La oración de relativo en 1.1.1",
  },
  {
    kicker: '1.2', title: "Verbos: tiempo, voz y modo", sub: "Orgétorix persuade a los helvecios",
    body: `
      <p class="lede">A verb’s ending tells person and number; its stem and endings tell <b>tense</b> (when), <b>voice</b> (active or passive) and <b>mood</b> (indicative, subjunctive, imperative).</p>
      ${cs(['1.2.1', '1.2.2'], "Entre los helvecios, con mucho el más noble y el más rico era Orgétorix. Él, siendo cónsules Marco Mésala y Marco Pisón, llevado por el deseo de la realeza, formó una conjuración de la nobleza y persuadió a la ciudad de que saliera de su territorio con todas sus fuerzas: era muy fácil, puesto que superaban a todos en valor, adueñarse del dominio de toda la Galia.")}
      ${parse('s3')}
      <ul>
        <li><b>Indicative</b> states a fact: ${la('fuit')}, ${la('fecit')}, ${la('persuasit')} (perfect: a completed action).</li>
        <li><b>Passive</b>: ${la('inductus')} (“led on”) is a perfect passive participle; ${la('appellantur')} is present passive.</li>
        <li><b>Subjunctive</b> in a dependent clause: ${la("ut … exirent")}, an <b>indirect command</b> after ${la('persuasit')}. The command was “go out!”; reported, it becomes “that they go out.”</li>
        <li><b>Deponent</b> verbs look passive but mean active: ${la('potiri')} (“to gain control of”), ${la('conantur')} (“they try,” 1.5.1), ${la("mortuus est")} (“he died,” 1.4.3).</li>
      </ul>
      <p><b>Sequence of tenses:</b> after a past main verb (${la('persuasit')}), the subjunctive is imperfect (${la('exirent')}) for the same time or later, pluperfect for earlier. After a present, it is present or perfect.</p>
      <p>Caesar often uses the <b>historical present</b>: ${la("diem dicunt")}, “they name a day,” for a past event. Translate it as past or present, but keep it consistent.</p>`,
    cam: onRow('s3', 38), lit: 's3c0', look: {}, scene: 's3',
    fig: "Un mandato indirecto: ut … exirent",
  },
  {
    kicker: '1.2', title: "Los helvecios y sus fronteras", sub: "el ablativo en una descripción",
    body: `
      <p class="lede">César da a los helvecios una razón para dejar su hogar: su tierra está encerrada por la naturaleza.</p>
      ${cs(['1.2.3', '1.2.4', '1.2.5'], "Les persuadió de esto con más facilidad porque los helvecios están encerrados por todas partes por la naturaleza del lugar: por un lado, por el río Rin, muy ancho y muy profundo, que separa el territorio helvecio de los germanos; por otro, por el monte Jura, muy alto, que está entre los secuanos y los helvecios; por el tercero, por el lago Lemán y el río Ródano, que separa nuestra Provincia de los helvecios. De estas circunstancias resultaba que vagaban menos lejos y podían hacer la guerra con menos facilidad a sus vecinos; por lo cual, siendo hombres deseosos de guerrear, se sentían afligidos por un gran resentimiento.")}
      <p>La figura ilumina a los helvecios (rojo), el Rin al norte y al este de ellos, y el Ródano que sale del lago Lemán en Genava. Su territorio, dice César, se extendía ${H.long} millas de largo y ${H.wide} de ancho (${la("milia passuum CCXL … CLXXX")}, 1.2.6): demasiado pequeño, pensaban, para su número y su gloria en la guerra.</p>
      <p>Mira cómo está construida la descripción: ${la("una ex parte … altera ex parte … tertia")}, “por un lado … por otro … por el tercero,” tres <b>ablativos de medio</b> (${la("flumine Rheno, monte Iura, lacu Lemanno et flumine Rhodano")}) con ${la('continentur')}, “están encerrados.” Cada barrera recibe una oración de relativo (${la("qui … dividit")}) que la sitúa. Una prosa tan ordenada es fácil de resumir: nombra las tres barreras y la conclusión.</p>
      <p>Luego las cifras de sus preparativos: quemaron las ${H.oppida} ciudades y unas ${H.vici} aldeas para que, suprimida la esperanza de volver a casa, estuvieran más dispuestos a afrontar cualquier peligro, y a cada uno se le ordenó llevar de casa harina para ${H.months} meses (1.5.2–3).</p>`,
    cam: { target: geoAt(6.4, 46.9, 0), az: 0, el: 60, dist: 30 }, lit: 'helvetii', look: { helv: 1 }, scene: 'gaul',
    fig: "Los helvecios, encerrados",
  },
  {
    kicker: '1.2', title: "Participios y ablativo absoluto", sub: "una frase que prepara la escena",
    body: `
      <p class="lede">A <b>participle</b> is a verbal adjective: it agrees with a noun like an adjective, and has tense and voice like a verb.</p>
      <ul>
        <li>Present active: ${la("-ns, -ntis")}, “-ing”: ${la('petentibus')}, “(to them) asking.”</li>
        <li>Perfect passive: ${la("-tus, -a, -um")}, “having been -ed”: ${la('divisa')}, ${la('inductus')}, ${la('comparatis')}.</li>
        <li>Future active: ${la('-urus')}, “about to”: ${la("portaturi erant")}, “they were going to carry” (1.5.3).</li>
      </ul>
      <p>When a noun and a participle in the <b>ablative</b> stand apart from the rest of the sentence, they form an <b>ablative absolute</b>, a phrase giving the circumstances:</p>
      ${parse('s4')}
      ${en(`“${M.S.s4.en}.” ${AT} (Literalmente: “habiendo sido preparadas todas las cosas para la partida.”)`)}
      <p>${la("omnibus rebus … comparatis")} (red) is not the subject or object of ${la('dicunt')}; it tells when, or since, or although. Translate it with “when,” “after,” “since” or “with … -ed” as the sense needs. Caesar uses it constantly: ${la("domum reditionis spe sublata")}, “with the hope of returning home removed” (1.5.3); ${la("regno occupato")}, “once the kingship was seized” (1.3.7).</p>
      <p>Two nouns can make one too, with no participle (Latin has no present participle of “to be”): ${la("M. Messala et M. Pisone consulibus")}, “Messala and Piso (being) consuls,” the Roman way to name a year (1.2.1).</p>`,
    cam: onRow('s4', 38), lit: 's4c0', look: {}, scene: 's4',
    fig: "Un ablativo absoluto en 1.6.3",
  },
  {
    kicker: '1.3', title: "Estilo indirecto", sub: "informar palabras y pensamientos",
    body: `
      <p class="lede">After a verb of saying, thinking, knowing or perceiving, Latin reports the statement with its subject in the <b>accusative</b> and its verb in the <b>infinitive</b>. English says “that”; Latin has no word for it.</p>
      ${parse('s5')}
      ${en(`“${M.S.s5.en}.” ${AT}`)}
      <p>Orgetorix’s argument (red) depends on ${la('persuasit')}: “(it is) very easy to gain control.” Inside it, ${la("cum … praestarent")} (blue) is a subordinate clause, and in indirect statement every subordinate clause goes into the subjunctive.</p>
      <p>The infinitive’s tense is relative to the main verb:</p>
      <ul>
        <li>present (${la('esse')}): the same time as the main verb: “that it <i>was</i>” after a past verb;</li>
        <li>perfect (${la('fuisse')}, ${la("pulsum esse")}): earlier: “that it <i>had been</i>”;</li>
        <li>future (${la("futurum esse")}, ${la("persuasuros [esse]")}): later: “that they <i>would</i> persuade.”</li>
      </ul>
      <p>For example, the Helvetii ${la('existimabant')} that they ${la("vel persuasuros vel vi coacturos")}: “they thought that they would either persuade (the Allobroges) or force them by violence” (1.6.3). ${la('esse')} is often left out with these participles, as here.</p>
      <p>And watch for ${la('se')}: in indirect statement it means the speaker. In ${la("se suis copiis … regna conciliaturum confirmat")} (1.3.6), ${la('se')} is Orgetorix: “he assures them that he will win kingdoms for them with his own forces.”</p>`,
    cam: onRow('s5', 40), lit: 's5c1', look: {}, scene: 's5',
    fig: "Un estilo indirecto en 1.2.2",
  },
  {
    kicker: '1.3', title: "Oraciones subjuntivas", sub: "finalidad, consecuencia, cum, preguntas y condiciones",
    body: `
      <p class="lede">Most subjunctives you meet are in dependent clauses. The word that introduces the clause, and what the main clause says, tell you which kind.</p>
      ${parse('s6')}
      ${en(`“${M.S.s6.en}.” ${AT}`)}
      <ul>
        <li><b>Result</b>: ${la('ut')} (negative ${la("ut non")}) after a word of degree (${la("tam, ita, sic, tantus, adeo")}) or a verb like ${la("fit, accidit")}: ${la("fiebat ut … vagarentur … possent")} (red), “it happened that they wandered … could.”</li>
        <li><b>Purpose</b>: ${la('ut')} or ${la('ne')}, “in order to”: ${la("sementes … facere, ut in itinere copia frumenti suppeteret")}, “to sow crops so that there might be a supply of grain on the march” (1.3.1).</li>
        <li><b>Indirect command</b>: ${la('ut/ne')} after a verb of asking or ordering (the last page).</li>
        <li><b>cum</b> + subjunctive: “when,” “since” or “although”: ${la("Cum civitas … ius suum exsequi conaretur … Orgetorix mortuus est")}, “when the state was trying to enforce its right, Orgetorix died” (1.4.3).</li>
        <li><b>Indirect question</b>: a question word + subjunctive after a verb of asking or knowing.</li>
        <li><b>Conditions</b>: ${la('si')}, ${la('nisi')}. Indicative for facts: ${la("si quod est admissum facinus … idem decernunt")}, “if any crime has been committed, they decide” (6.13.6). Subjunctive for the hypothetical: imperfect for “were … would,” pluperfect for “had … would have.”</li>
      </ul>
      <p>Telling purpose from result: purpose is what someone <i>intends</i> (negative ${la('ne')}); result is what <i>happens</i> (negative ${la("ut non")}), usually set up by a word of degree. In 1.2.4 nobody intended the Helvetii to wander less; it followed from their borders.</p>`,
    cam: onRow('s6', 42), lit: 's6c0', look: {}, scene: 's6',
    fig: "Una oración de consecuencia en 1.2.4",
  },
  {
    kicker: '1.3', title: "Gerundios, gerundivos y el supino", sub: "verbos usados como sustantivos y adjetivos",
    body: `
      <p class="lede">Latin makes nouns and adjectives from verbs, and Caesar, writing about plans and preparations, uses them on every page.</p>
      ${parse('s7')}
      ${en(`“${M.S.s7.en}.” ${AT}`)}
      <ul>
        <li>The <b>gerund</b> is a verbal noun: ${la("bellandi cupidi")}, “eager <i>for making war</i>” (1.2.5). It has no nominative; English uses “-ing.”</li>
        <li>The <b>gerundive</b> is a verbal adjective, “to be -ed,” that agrees with a noun: ${la("ad eas res conficiendas")} (red), literally “for these things to be accomplished,” in good English “for accomplishing these things.” ${la('ad')} + gerund or gerundive, and ${la('causa')} + genitive, show <b>purpose</b>.</li>
        <li>With ${la('sum')}, the gerundive shows <b>necessity</b>, the <b>passive periphrastic</b>, with the person who must act in the dative: ${la("id sibi contendendum … existimabat")}, “he thought that this had to be striven for by him” (4.17.2), and ${la("concedendum non putabat")}, “he thought it was not to be granted” (1.7.3).</li>
        <li>The <b>supine</b> in ${la('-u')} follows an adjective: ${la("Perfacile factu esse")}, “that it was very easy <i>to do</i>” (1.3.5). (The ${la('-um')} supine shows purpose after a verb of motion.)</li>
      </ul>
      <p>On the exam, the question is often “The case and use of ${la('conficiendas')} is …” or “${la('contendendum')} expresses …”. Name both: gerundive, accusative, with ${la('ad')} for purpose; gerundive with an implied ${la('esse')}, showing obligation.</p>`,
    cam: onRow('s7', 38), lit: 's7c0', look: {}, scene: 's7',
    fig: "ad eas res conficiendas",
  },
  {
    kicker: '1.4', title: "El puente de César sobre el Rin", sub: "leer prosa técnica: Guerra de las Galias 4.17",
    body: `
      <p class="lede">En el 55 a. C. César decidió cruzar el Rin, y no en barco: cruzar en barcos, dice, no era ni bastante seguro ni digno de su propia dignidad ni de la del pueblo romano. Así que su ejército construyó un puente.</p>
      ${cs(['4.17.3', '4.17.4', '4.17.5'], "Estableció este plan para el puente. Unía dos postes, cada uno de pie y medio de grosor, aguzados un poco en la base, medidos según la profundidad del río, con un intervalo de dos pies entre sí. Cuando los había bajado al río con máquinas y los había clavado con mazos, no verticales como un pilote sino inclinados hacia adelante, de modo que se inclinaran con la corriente del río, colocaba frente a ellos otros dos unidos de la misma manera, con un intervalo de cuarenta pies desde la parte inferior, vueltos contra la fuerza y el empuje del río.")}
      <p>La figura lo construye en el orden de César. Cada <b>par de postes</b> (${B.beam} pies de grosor, a ${B.pairGap} pies de distancia) se inclina con la corriente; ${B.between} pies río abajo, el <b>par opuesto</b> se inclina contra ella. Una <b>viga transversal</b> de ${B.trabs} pies de grosor encaja en el hueco de cada par, y dos <b>riostras</b> (${la('fibulae')}, rojo) aseguran cada extremo. Luego el tablero, los <b>pilotes de contrafuerte</b> inclinados río abajo y las <b>defensas</b> río arriba.</p>
      ${cs(['4.17.7'], "Una vez separados estos y atados en sentido contrario, tan grande era la firmeza de la obra y tal la naturaleza de la estructura que, cuanto mayor era la fuerza del agua que se lanzaba contra ella, más apretadas quedaban sujetas las partes.")}
      <p>Ese es el punto que César quiere que veas: el propio río aprieta las uniones (mira cómo sube la corriente). La oración es una <b>oración de consecuencia</b> (${la("tanta … ut")}) que contiene una comparación, ${la("quo maior … hoc artius")}: “cuanto mayor … tanto más apretadas.”</p>
      <p>La prosa técnica te pide armar una imagen pieza por pieza: enumera las partes y luego las cifras (${la('sesquipedalia')}: 1½ pies; ${la("pedum quadragenum")}: cuarenta pies, distributivo). El número y la separación de los caballetes en la figura son dibujados, no dados. Todo el puente se terminó en ${B.days} días desde que empezó a traerse la madera (${la(M.BRIDGE_418)}, 4.18.1).</p>`,
    cam: { target: [ST.bridge, -1.2, 0], az: -36, el: 22, dist: 64 }, lit: 'fibulae', look: {}, scene: 'bridge',
    fig: "El puente sobre el Rin, 4.17",
  },
  {
    kicker: '1.4', title: "Los druidas y la lectura a primera vista", sub: "Guerra de las Galias 6.13–14: resumen y pruebas",
    body: `
      <p class="lede">In Book 6 Caesar pauses the war to describe the Gauls. Only two classes, he says, count for anything: the Druids and the knights. The common people are treated almost as slaves.</p>
      ${cs(['6.13.4', '6.13.5'], "Los primeros participan en los asuntos divinos, se ocupan de los sacrificios públicos y privados e interpretan las cuestiones religiosas; a ellos acude un gran número de jóvenes para instruirse, y entre los galos gozan de gran honor. Pues deciden sobre casi todas las controversias, públicas y privadas,")}
      ${cs(['6.13.10'], "En una época fija del año se reúnen en un lugar consagrado, en el territorio de los carnutos, región considerada el centro de toda la Galia. Allí acuden de todas partes cuantos tienen controversias y obedecen sus decretos y sentencias.")}
      ${cs(['6.14.3'], "Allí se dice que aprenden de memoria un gran número de versos. Y así algunos permanecen veinte años en la formación.")}
      <p>The figure shows the order Caesar describes: Druids (red) and knights (blue) above, the common people below; and the assembly gathering round the chief Druid (${la("his … omnibus druidibus praeest unus")}, 6.13.8).</p>
      <p><b>Reading at sight</b>, as the exam asks for half its multiple-choice questions:</p>
      <ol>
        <li>Read the English introduction and the whole passage first, for the gist.</li>
        <li>Sentence by sentence: find the main verb, its subject and object; bracket the clauses (${la("ut, cum, qui, si")}); match adjectives by their endings.</li>
        <li>Use what you know: here, Roman ideas of priests and judges, and Caesar’s habit of explaining Gallic customs to Roman readers.</li>
      </ol>
      <p><b>Summarizing</b> means the main idea and the sequence, in your own words: “The Druids are priests and judges, trained for years by memorizing verses, and meet once a year in the Carnutes’ land to settle disputes.” <b>Citing evidence</b> (Reading 1.4) means quoting the Latin that supports a claim and explaining it: the claim “Caesar presents the Druids as powerful” is supported by ${la("magnoque hi sunt apud eos honore")} and ${la("eorumque decretis iudiciisque parent")}, where everyone obeys their decisions.</p>`,
    cam: { target: [ST.druids - 1.5, 1.2, 0], az: 0, el: 24, dist: 70 }, lit: 'assembly', look: {}, scene: 'druids',
    fig: "Los druidas y la asamblea",
  },
];

const words = key => M.S[key].words.length;
export const PLATES = {
  parts: { text: "Las tres partes de la Galia según César: los belgas en el norte, los aquitanos en el suroeste, los celtas (galos) en medio. Dibujada según sus ríos, no medida.", facts: s => [['lit', M.PARTS[M.gaulU(M.U(s, 'gaul')).k].name]] },
  province: { text: "La Provincia: la Galia Narbonense, romana desde los años 120 a. C. César la llama “provincia nostra.”", facts: () => [] },
  helvetii: { text: "Los helvecios, encerrados por el Rin, el Jura y el lago Lemán con el Ródano (1.2.3).", facts: () => [['territory', `${H.long} × ${H.wide} millas romanas`], ["ciudades quemadas", `${H.oppida}; aldeas, unas ${H.vici}`]] },
  rivers: { text: "Los ríos que César nombra como fronteras, de la fuente a la desembocadura.", facts: () => M.RIVERS.map(r => [r.name.split(' ')[0], r.name.split('(')[1].replace(')', '')]) },
  places: { text: "Genava, donde se cortó el puente sobre el Ródano (1.7.2); la tierra de los carnutos, donde se reúnen los druidas (6.13.10); el puente sobre el Rin, probablemente cerca de Coblenza.", facts: () => [] },
  ...Object.fromEntries(['s1', 's2', 's3', 's4', 's5', 's6', 's7'].flatMap(k => [
    [k, { text: `César ${M.S[k].ref}, palabra por palabra, en su orden. Pasa el cursor sobre una ficha para ver su gramática.`, facts: () => [['words', String(words(k))], ['translation', M.S[k].en]] }],
    [`${k}agree`, { text: "Los arcos unen palabras que concuerdan en género, número y caso, o un verbo y el caso que rige.", facts: () => M.S[k].arches.map(([i, j]) => [M.S[k].words[i].w, M.S[k].words[j].w]) }],
    ...M.S[k].clauses.map(([i0, i1, , lab], c) => [`${k}c${c}`, { text: `${lab[0].toUpperCase()}${lab.slice(1)}.`, facts: () => [["Latín", M.S[k].words.slice(i0, i1 + 1).map(w => w.w).join(' ')]] }]),
  ])),
  river: { text: "El Rin: ancho, rápido y profundo (4.17.2). El agua se dibuja de 18 pies de profundidad; César no da la profundidad.", facts: () => [["profundidad dibujada", `${B.depth} ft`]] },
  current: { text: "La corriente. Los postes se inclinan de modo que cuanto más fuerte empuja, más apretadas quedan las uniones (4.17.7).", facts: () => [] },
  posts: { text: "Pares de postes de pie y medio de grosor, a dos pies de distancia, aguzados en la base y clavados inclinados con la corriente.", facts: () => [['thick', `${B.beam} ft`], ['apart', `${B.pairGap} ft`]] },
  opposed: { text: "El par opuesto, cuarenta pies río abajo, inclinado contra la corriente.", facts: () => [['distance', `${B.between} ft`]] },
  trabs: { text: "Vigas transversales de dos pies de grosor, encajadas en el hueco de dos pies en la parte superior de cada par.", facts: () => [['thick', `${B.trabs} ft`]] },
  fibulae: { text: "Dos riostras en cada extremo de la viga transversal: mantienen separados los postes y firme la viga.", facts: () => [["por viga transversal", '4']] },
  deck: { text: "El tablero: maderos colocados a lo largo, luego varas y zarzos (4.17.8).", facts: () => [] },
  buttress: { text: "Pilotes clavados en diagonal en el lado río abajo, unidos a la obra, que reciben la fuerza del río como un ariete (4.17.9).", facts: () => [] },
  fenders: { text: "Defensas un poco río arriba, contra troncos de árboles o barcos lanzados para destruir el puente (4.17.10).", facts: () => [] },
  classes: { text: "Las dos clases “que cuentan y gozan de honor”: druidas y caballeros (6.13.1-3).", facts: () => [] },
  druids: { text: "Los druidas: sacerdotes, maestros y jueces, exentos de la guerra y de los impuestos (6.13.4-6.14.1).", facts: () => [['training', `hasta ${M.DRUIDS.years} años`]] },
  knights: { text: "Los caballeros: la nobleza guerrera (6.15).", facts: () => [] },
  plebs: { text: "“plebes paene servorum habetur loco”: el pueblo llano es tenido casi por esclavo.", facts: () => [] },
  chief: { text: "Un druida preside sobre todos, con la máxima autoridad (6.13.8).", facts: () => [] },
  assembly: { text: "Una vez al año, en el territorio de los carnutos, “considerado el centro de toda la Galia,” los druidas se sientan a juzgar (6.13.10).", facts: () => [['gathering', `${M.CROWD} drawn`]] },
};
