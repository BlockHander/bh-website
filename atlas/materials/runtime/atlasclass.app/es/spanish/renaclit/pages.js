// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Every quotation is public domain and copied from the edition named
// beside it:
//   Lazarillo de Tormes (Burgos, 1554), Project Gutenberg #320: https://www.gutenberg.org/cache/epub/320/pg320.txt
//     (the Alcalá interpolations, in braces there, are left out)
//   Hernán Cortés, Segunda carta de relación (30 October 1520), in Cartas del famoso conquistador Hernán Cortés, pp. 142–144,
//     es.wikisource: Página:13_Cartas_del_Famoso_Conquistador_Hernán_Cortés.pdf/153–155
//   Garcilaso de la Vega, Soneto XXIII, Poesías (ed. T. Navarro Tomás, 1919), es.wikisource:
//     Página:Poesías_de_Garcilaso_de_la_Vega_(1919).pdf/161
// León-Portilla’s Visión de los vencidos (1959) is under copyright: it is described here, never quoted.
import * as M from './model.js';
import { ST, MAP_AT } from './world.js';
import { listen } from '/es/js/speech.js';

const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a model sentence for an essay, in Spanish as the exam's are written
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const LAZ = "<i>Lazarillo de Tormes</i> (anónimo, 1554)";
export const SONETO = ["En tanto que de rosa y azucena", "se muestra la color en vuestro gesto,", "y que vuestro mirar ardiente, honesto,", "enciende el corazón y lo refrena,", '',
  "y en tanto que el cabello, que en la vena", "del oro se escogió, con vuelo presto,", "por el hermoso cuello blanco, enhiesto,", "el viento mueve, esparce y desordena;", '',
  "coged de vuestra alegre primavera", "el dulce fruto, antes que el tiempo airado", "cubra de nieve la hermosa cumbre.", '',
  "Marchitará la rosa el viento helado,", "todo lo mudará la edad ligera,", "por no hacer mudanza en su costumbre."];
const SONETO_SRC = "Garcilaso de la Vega, Soneto XXIII (escrito antes de 1536; impreso en 1543)";

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "El siglo XVI", sub: "la picaresca, la conquista y el soneto renacentista",
    body: `
      <p class="lede">En 1492 los Reyes Católicos tomaron Granada y Colón llegó al Caribe. En el siglo siguiente España se convirtió en el centro de un imperio a ambos lados del Atlántico, y sus escritores le encontraron formas nuevas: la primera novela picaresca, las cartas de un conquistador a su emperador y un soneto a la manera italiana.</p>
      <p>La figura recorre el siglo en el mapa. Hernán Cortés zarpó de Cuba en 1519, fundó Veracruz en la costa del Golfo y marchó tierra adentro hasta Tenochtitlan, la capital mexica, que cayó el 13 de agosto de 1521. Su <i>Segunda carta de relación</i>, fechada el 30 de octubre de 1520, describe la ciudad para Carlos V. En España, Garcilaso de la Vega y Juan Boscán adoptaron en 1526 el verso italiano de once sílabas; Garcilaso murió en 1536, y sus poemas se imprimieron juntos en 1543. En 1554 aparecieron tres ediciones de un librito anónimo, <i>La vida de Lazarillo de Tormes</i>; el Índice de la Inquisición lo prohibió en 1559.</p>
      <p>La unidad tiene cuatro lecturas obligatorias. Cada una responde a las grandes preguntas del curso desde un lado distinto: quién cuenta la historia, quién queda fuera de ella y qué le hace el tiempo a las personas.</p>
      <ul>
        <li><b><i>Lazarillo de Tormes</i></b> (Prólogo; Tratados 1, 2, 3 y 7): un muchacho pobre cuenta su propia vida, amo por amo. Temas: <i>las sociedades en contacto</i>, <i>las relaciones interpersonales</i>.</li>
        <li><b>Hernán Cortés, “Segunda carta de relación”</b>: el conquistador describe Tenochtitlan como testigo presencial. Tema: <i>las sociedades en contacto</i>, <i>la construcción de la realidad</i>.</li>
        <li><b>Miguel León-Portilla, <i>Visión de los vencidos</i></b> (“Los presagios, según los informantes de Sahagún” y “Se ha perdido el pueblo mexica”): la conquista contada por los nahuas.</li>
        <li><b>Garcilaso de la Vega, Soneto XXIII</b> (“En tanto que de rosa y azucena”): belleza, juventud y tiempo. Tema: <i>el tiempo y el espacio</i>, <i>el carpe diem</i>.</li>
      </ul>
      <p>En el examen, esta unidad tiene más tiempo de clase en el CED que cualquier otra salvo la del siglo XVII. Sus textos aparecen en la sección de lectura de ${M.EXAM.read} preguntas, en la de comprensión auditiva de ${M.EXAM.listen} preguntas y en las preguntas de respuesta libre (cada respuesta corta vale el ${M.EXAM.saq}% de la nota y cada ensayo el ${M.EXAM.essay}%).</p>
    `,
    cam: { target: [ST.map, 0, 3], az: 0, el: 52, dist: 120 }, lit: 'route', look: {}, scene: 'map',
    fig: "España, la travesía, México, 1492–1577",
  },
  {
    kicker: "1.C", title: "Lazarillo: una vida contada a Vuestra Merced", sub: "la picaresca, el narrador en primera persona y el narratario",
    body: `
      <p class="lede"><i>Lazarillo de Tormes</i> es la primera <i>novela picaresca</i>: un <i>pícaro</i>, un muchacho pobre que sobrevive con ingenio, cuenta su propia vida mientras pasa de amo en amo. Cada <i>tratado</i> (capítulo) es un amo nuevo y una nueva lección de hambre y engaño.</p>
      ${prose(["Suplico a vuestra M. reciba el pobre servicio de mano de quien lo hiciera más rico si su poder y deseo se conformaran. Y pues V.M. escribe se le escriba y relate el caso por muy extenso, parecióme no tomalle por el medio, sino por el principio, porque se tenga entera noticia de mi persona, y también porque consideren los que heredaron nobles estados cuán poco se les debe, pues Fortuna fue con ellos parcial, y cuánto más hicieron los que, siéndoles contraria, con fuerza y maña remando, salieron a buen puerto."], `${LAZ}, Prólogo`)}
      <p>Lee con atención el marco. El libro es una carta. El <i>narrador en primera persona</i> es el Lázaro adulto, ahora pregonero en Toledo. Escribe a un lector poderoso, <i>Vuestra Merced</i>, que le ha pedido que explique “el caso”. Vuestra Merced es el <i>narratario</i>: la persona dentro de la ficción a quien se cuenta la historia. Por eso Lázaro empieza “por el principio”, con su nacimiento en el río Tormes, para explicar cómo llegó adonde está.</p>
      <p>Ese marco lo convierte en un <i>narrador no fidedigno</i>. Elige qué contar y tiene motivos para quedar bien. Se cuenta entre quienes, con la Fortuna en contra, “con fuerza y maña remando, salieron a buen puerto”. El lector pronto juzgará el puerto al que él llegó.</p>
      <p>La figura muestra el camino: los siete amos, con los cuatro que exige el CED al frente (el ciego, el clérigo, el escudero y, en el séptimo tratado, el alguacil y el arcipreste), y al final el Lázaro adulto escribiendo a Vuestra Merced. Es un <i>antihéroe</i>: un protagonista sin nobleza, sin linaje y sin honra, lo que en 1554 era en sí una burla de una sociedad obsesionada con la <i>honra</i> y la <i>limpieza de sangre</i>.</p>
      ${essay("Al dirigirse a “Vuestra Merced” y prometer contar “el caso” desde el principio, el Lázaro adulto convierte su vida en una defensa, y el lector aprende a desconfiar de quien narra.")}
    `,
    cam: { target: [ST.frame, 1.2, 0], az: -6, el: 22, dist: 76 }, lit: 'letter', look: {}, scene: 'frame',
    fig: "El camino de los amos, y la carta",
  },
  {
    kicker: "1.E", title: "Tratado 1: el ciego", sub: "el toro de piedra, la jarra de vino, el poste: una educación en el engaño",
    body: `
      <p class="lede">Lázaro’s first master is a blind beggar who teaches him to survive. The first tratado is built as three blows, and the figure plays them in order.</p>
      ${prose(["Salimos de Salamanca, y llegando a la puente, está a la entrada della un animal de piedra, que casi tiene forma de toro, y el ciego mandóme que llegase cerca del animal, y allí puesto, me dijo: “Lázaro, llega el oído a este toro, y oirás gran ruido dentro dél.”",
        "Yo simplemente llegué, creyendo ser ansí; y como sintió que tenía la cabeza par de la piedra, afirmó recio la mano y diome una gran calabazada en el diablo del toro, que más de tres días me duró el dolor de la cornada, y díjome: “Necio, aprende que el mozo del ciego un punto ha de saber más que el diablo”, y rió mucho la burla.",
        "Parecióme que en aquel instante desperté de la simpleza en que como niño dormido estaba."], `${LAZ}, Tratado 1`)}
      <p>The bull is a lesson, and Lázaro says so: he “woke” from childish innocence. The next blow is the blind man’s revenge. Lázaro drinks his wine through a straw, then through a hole in the bottom of the jar stopped with wax; the blind man finds the hole, waits, and smashes “aquel dulce y amargo jarro” into the boy’s face, breaking his teeth. Even the adjectives work twice: the jar was sweet with wine and is bitter with pain. The last blow is Lázaro’s. In Escalona he stands the blind man before a stone post, tells him to jump the stream, and watches him crack his head: “¿Cómo, y olistes la longaniza y no el poste?”</p>
      <p>Ask what the structure does (the function of a literary element). The three blows climb from a lesson received to a lesson returned: the pupil now knows “un punto más que el diablo”. The episodes are funny, as <i>burlas</i> (tricks) in folk tales are, but they show a child in a world where no one helps him and charity has no place.</p>
      ${essay("Las tres burlas del primer tratado forman una educación: la calabazada contra el toro despierta a Lázaro “de la simpleza”, y el poste de Escalona demuestra que el alumno ya supera al maestro.")}`,
    cam: { target: [ST.bull, 1.6, 0], az: -4, el: 16, dist: 50 }, lit: 'ciego', look: {}, scene: 'bull',
    fig: "Tres golpes: el toro, la jarra, el poste",
  },
  {
    kicker: "2.B", title: "Tratados 2 y 3: hambre y honra", sub: "el arcaz cerrado del clérigo y la casa vacía del escudero",
    body: `
      <p class="lede">Each new master is worse fed than the last, and each exposes a pillar of sixteenth-century society: the Church, then the lesser nobility.</p>
      <p>The priest of Maqueda locks the offering bread in an old chest, the <i>arcaz</i>, and gives Lázaro one onion every ${M.ONION_DAYS} days. “Escapé del trueno y di en el relámpago,” Lázaro says: out of the thunder, into the lightning. Next to this priest, the blind man was “un Alejandro Magno”, and “toda la laceria del mundo estaba encerrada en éste”. The satire falls on a cleric whose charity stops at his own table.</p>
      ${prose(["¿A quién no engañara aquella buena disposición y razonable capa y sayo y quién pensara que aquel gentil hombre se pasó ayer todo el día sin comer, con aquel mendrugo de pan que su criado Lázaro trujo un día y una noche en el arca de su seno, do no se le podía pegar mucha limpieza, […]? Nadie por cierto lo sospechara. ¡Oh Señor, y cuántos de aquéstos debéis vos tener por el mundo derramados, que padecen por la negra que llaman honra lo que por vos no sufrirían!"], `${LAZ}, Tratado 3`)}
      <p>In Toledo Lázaro serves an <i>escudero</i> (squire), an impoverished nobleman with good clothes, a sword and an empty house. The squire goes ${M.SQUIRE_DAYS} days without a bite, yet stands at his door picking his teeth with a straw, “escarbando los dientes que nada entre sí tenían”, so the street will think he has eaten. The figure lowers the wall of appearances, <i>parecer</i>, to show what is behind it, <i>ser</i>: nothing. And the servant feeds the master with bread he has begged.</p>
      <p>This is the cultural perspective the exam asks about: <i>honra</i>, a person’s standing in others’ eyes, mattered more in this society than food. Lázaro calls it “la negra que llaman honra”, the wretched thing they call honor, and the irony is that he pities the squire. Of all his masters, this one he loves.</p>
      ${essay("El escudero, que se escarba “los dientes que nada entre sí tenían”, encarna una sociedad que prefiere aparentar a comer: la honra es una capa sobre una casa vacía.")}`,
    cam: { target: [ST.hunger - 0.5, 1.6, 0], az: -8, el: 18, dist: 60 }, lit: 'escudero', look: {}, scene: 'hunger',
    fig: "Un arcaz cerrado; una capa sobre una casa vacía",
  },
  {
    kicker: "1.F", title: "Tratado 7: la cumbre de toda buena fortuna", sub: "el caso y la ironía del final",
    body: `
      <p class="lede">In the last tratado Lázaro arrives. He has an <i>oficio real</i>, a royal post: town crier of Toledo, announcing wines for sale and the crimes of the condemned. The archpriest of San Salvador marries him to his own servant, and she keeps going to the archpriest’s house.</p>
      ${prose(["Esto fue el mesmo año que nuestro victorioso Emperador en esta insigne ciudad de Toledo entró y tuvo en ella cortes, y se hicieron grandes regocijos, como vuestra merced habrá oído. Pues en este tiempo estaba en mi prosperidad y en la cumbre de toda buena fortuna."], `${LAZ}, Tratado 7`)}
      <p>This is “el caso” Vuestra Merced asked about: the gossip that Lázaro’s wife is the archpriest’s mistress. Lázaro answers it with a promise to fight anyone who mentions it, and with a declaration that she is “tan buena mujer como vive dentro de las puertas de Toledo”. He has learned from the squire that appearances can be lived on, and from the blind man that the world rewards cunning.</p>
      <p>The exam asks for <i>implied meaning</i>. The two curves in the figure are a picture of the <i>ironía</i> (irony), not a measurement. Red is Lázaro’s fortune as he tells it, rising to “la cumbre de toda buena fortuna”. Blue is his honor as the reader sees it, falling to a husband who keeps the peace by not asking. The more he gains, the more he has sold. And the sentence that names his summit sets it beside the emperor’s triumph in Toledo, so the little man’s “prosperidad” is measured against the empire’s.</p>
      ${essay("La “cumbre de toda buena fortuna” es irónica: Lázaro asciende socialmente sólo al aceptar un matrimonio deshonroso, y así el autor anónimo critica una sociedad donde medrar exige callar.")}`,
    cam: { target: [ST.summit, 3, 0], az: 0, el: 6, dist: 46 }, lit: 'told', look: {}, scene: 'summit',
    fig: "Su fortuna según la cuenta; su honra según se juzga",
  },
  {
    kicker: "2.E", title: "Cortés describe Tenochtitlan", sub: "el narrador testigo, la enumeración y el polisíndeton",
    body: `
      <p class="lede">Hernán Cortés wrote five long letters to Charles V about the conquest of Mexico. The second, dated 30 October 1520, describes Tenochtitlan (which he spells Temixtitan) as he saw it before the war.</p>
      ${prose(["Esta gran ciudad de Temixtitan está fundada en esta laguna salada, y desde la Tierra-Firme hasta el cuerpo de la dicha ciudad, por cualquiera parte que quisieren entrar á ella, hay dos leguas. Tiene cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas. Es tan grande la ciudad como Sevilla y Córdoba. […] Tiene otra plaza tan grande como dos veces la ciudad de Salamanca, toda cercada de portales alrededor, donde hay cotidianamente arriba de sesenta mil ánimas comprando y vendiendo; donde hay todos los géneros de mercadurías que en todas las tierras se hallan, así de mantenimientos como de vituallas, joyas de oro y de plata, de plomo, de laton, de cobre, de estaño, de piedras, de huesos, de conchas, de caracoles y de plumas."],
        "Hernán Cortés, “Segunda carta de relación” (1520)")}
      <p>Cortés is a <i>narrador testigo</i> (eyewitness narrator): he insists that his account falls short of what “con nuestros propios ojos” he and his men saw. His <i>narratario</i> is the emperor, and every detail serves a purpose: to show Charles V a prize worth the cost.</p>
      <p>Look at the techniques the CED names. Comparison makes the unknown measurable for a Spanish reader: the city is as large as Seville and Córdoba, the market plaza ${M.CITY.salamancas} times Salamanca, with more than ${M.CITY.souls.toLocaleString('en-US')} people a day. The long list of goods (gold, silver, lead, brass, copper, tin, stones, bones, shells, snails, feathers) is an <i>enumeración</i> (enumeration): abundance in the shape of a sentence. The repeated “de… de… de…” and “y” pile the items up, close to <i>polisíndeton</i> (polysyndeton, many conjunctions). The figure lights the goods one by one as he lists them.</p>
      <p>Then read the context. Admiration and conquest sit in the same paragraph. Cortés praises the causeways and bridges and, in the very next breath, notes that if the bridges were raised his men could be starved, so he builds four brigantines. The marvel he describes is a city he means to take.</p>
      ${essay("La enumeración de mercancías y las comparaciones con Sevilla y Salamanca traducen Tenochtitlan al mundo del emperador: Cortés admira la ciudad mientras justifica su conquista.")}`,
    cam: { target: [ST.lake + 1, 0.5, 1], az: -10, el: 44, dist: 62 }, lit: 'market', look: {}, scene: 'lake',
    fig: "Temixtitan en el lago salado",
  },
  {
    kicker: "1.D", title: "Visión de los vencidos", sub: "la conquista contada por los conquistados",
    body: `
      <p class="lede">In 1959 the Mexican historian Miguel León-Portilla published <i>Visión de los vencidos</i>, an anthology of Nahua accounts of the conquest, in Spanish translations (many by Ángel María Garibay). Its sources include the testimony Bernardino de Sahagún gathered from Nahua elders, written in Nahuatl in Book XII of the Florentine Codex (completed about 1577). The book is under copyright, so this page describes it in its own words.</p>
      <p><b>“Los presagios, según los informantes de Sahagún.”</b> Ten years before the Spaniards came, the informants say, eight omens appeared in Tenochtitlan. The figure lights them one by one around the temple: ${M.OMENS.map((o, i) => `(${i + 1}) ${o}`).join('; ')}. No one can read the signs: the bird and the two-headed people are brought to Moctezuma, and they vanish before they can be explained.</p>
      <p>Notice the techniques the CED lists for this text. The omens form a <i>paralelismo</i> (parallelism), each told on the same pattern (“Primer presagio funesto…”), and the repetition builds dread. The signs are <i>símbolos</i> and <i>imágenes</i> whose meaning is <i>ambigua</i> until the end: the reader, who knows what is coming, understands them as the people of the city could not. The narration comes after the fact, so prophecy is also memory.</p>
      <p><b>“Se ha perdido el pueblo mexica.”</b> The second required section turns from omens to aftermath. It gathers Nahua accounts of the siege of 1521 and the <i>icnocuícatl</i>, songs of sorrow composed after the city fell: the dead in the streets and canals, the broken houses, the people driven out and searched for gold. It is an <i>elegía</i> (elegy), a lament for a whole people, in a mournful <i>tono</i> with direct address (<i>apóstrofe</i>) to the lost city and to the listener.</p>
      <p>Set it beside Cortés (perspective). The same city is a marvel and a prize in one account, a home and a grave in the other. The exam often pairs them: who is speaking, to whom, and why, decides what each text sees.</p>
      ${essay("Mientras Cortés escribe para ganar el favor del emperador, los informantes de Sahagún recuerdan la conquista como un final anunciado: los presagios dan forma de destino a la derrota.")}`,
    cam: { target: [ST.omens, 1.4, 0], az: -14, el: 30, dist: 48 }, lit: 'omens', look: {}, scene: 'omens',
    fig: "Ocho presagios alrededor del templo; la ciudad cae",
  },
  {
    kicker: "1.C", title: "Garcilaso, Soneto XXIII", sub: "carpe diem en catorce endecasílabos",
    body: `
      <p class="lede">Garcilaso de la Vega, soldado y cortesano de Carlos V, llevó el soneto italiano al español. El Soneto XXIII es un poema de <i>carpe diem</i>: disfruta tu juventud antes de que el tiempo se la lleve.</p>
      ${poem(SONETO, SONETO_SRC)}
      ${listen([['A', SONETO.filter(Boolean).join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p><b>La forma.</b> Un <i>soneto</i> tiene ${M.SONNET.lines} versos en dos <i>cuartetos</i> y dos <i>tercetos</i>, cada verso un <i>endecasílabo</i>, de once sílabas. Cuenta el verso 1 como lo hace la figura: en-tan-to-que-de-<b>ro</b>-sa y a-zu-<b>ce</b>-na. “sa y” es una sola sílaba por <i>sinalefa</i> (dos vocales entre palabras que se leen como una), y los acentos caen en las sílabas ${M.STRESS[0]}.ª y ${M.STRESS[1]}.ª. La <i>rima consonante</i> es ABBA ABBA CDE DCE: <i>azucena, refrena, vena, desordena</i>; <i>gesto, honesto, presto, enhiesto</i>.</p>
      <p><b>El argumento.</b> Los dos cuartetos son una larga cláusula de “en tanto que”, una <i>anáfora</i>: mientras tu rostro muestra rosa y azucena, mientras el viento agita tu cabello dorado… Solo en el verso 9 llega el verbo principal, un imperativo: “coged de vuestra alegre primavera / el dulce fruto”. Los tercetos giran entonces hacia lo que hará el tiempo: “el tiempo airado” cubrirá “de nieve la hermosa cumbre” (el cabello blanco en la cabeza), y “Marchitará la rosa el viento helado”.</p>
      <p><b>Las imágenes.</b> El <i>cromatismo</i> (juego de color) del ideal renacentista de belleza, rosa y azucena (mejillas rojas, piel blanca), cabello dorado, cuello blanco, lo deshace la nieve blanca del invierno. Las <i>metáforas</i> hacen de una vida un año: primavera, fruto, nieve. El último verso se cierra con una paradoja: la edad lo cambia todo “por no hacer mudanza en su costumbre”, de modo que lo único que nunca cambia es el cambio. Observa el <i>hipérbaton</i> (orden de palabras invertido) de “el cabello, que en la vena / del oro se escogió”: cabello escogido de la veta de oro.</p>
      ${essay("Garcilaso suspende la oración principal durante ocho versos de “en tanto que”, y así el lector vive la belleza como un presente que el imperativo “coged” y el futuro “marchitará” ya amenazan.")}
    `,
    cam: { target: [ST.sonnet + 0.6, 2.8, 0], az: 0, el: 8, dist: 48 }, lit: 'rhymes', look: {}, scene: 'sonnet',
    fig: "Catorce versos, cinco rimas, una rosa",
  },
  {
    kicker: "4.B", title: "Texto y arte: el ideal renacentista", sub: "Garcilaso junto a la Venus de Botticelli, como pide la segunda respuesta corta",
    body: `
      <p class="lede">The exam’s second free-response question, the <b>Text and Art Comparison</b> (${M.EXAM.saq}% of the score, about 15 minutes), sets an excerpt from a required work beside a painting, photograph, sculpture or drawing. You compare how both present a theme, then relate the theme to the text’s period, movement, genre or technique.</p>
      <p>The CED pairs Soneto XXIII with Sandro Botticelli’s <i>El nacimiento de Venus</i> (${M.VENUS.year}, ${M.VENUS.medium}, ${M.VENUS.where}). In the painting Venus, born from the sea, stands on a shell; on the left the west wind, Zephyr, blows her ashore while roses fall through the air; on the right a figure of the Season waits with a cloak. Her long golden hair streams in the wind.</p>
      <p>The figure ties the shared features with arcs:</p>
      <ul>${M.SHARED.map(s => `<li>“${s.text}” · ${s.art}</li>`).join('')}</ul>
      <p>Both works build the same Renaissance ideal of beauty from the same parts: pale skin and roses, gold hair moved by wind, youth as spring. That shared ideal is the period connection the task wants (situating a text in its literary and artistic heritage): Italian humanism, Petrarch’s portraits of Laura, and classical myth, which Garcilaso brought to Spain with the sonnet itself. The difference is the comparison: the painting holds beauty still at its birth, while the sonnet sets it inside time and announces its end. A strong answer says both.</p>
      <p>How the short answer is scored (2025 scoring guidelines): content and language each from 1 to 3, for 6 points. A 3 in content compares the theme in both works with relevant evidence from each and relates it clearly to the period, movement, genre or technique. Write it in Spanish, in one well-organized paragraph.</p>
      ${essay("Tanto Botticelli como Garcilaso construyen el ideal renacentista de la belleza con los mismos elementos: la piel de “rosa y azucena”, el cabello dorado movido por el viento y la primavera; pero el cuadro detiene la belleza en su nacimiento, mientras el soneto la entrega al “tiempo airado”.")}`,
    cam: { target: [ST.venus, 2.6, 0], az: 0, el: 8, dist: 52 }, lit: 'painting', look: {}, scene: 'venus',
    fig: "Venus y el soneto, rasgo por rasgo",
  },
];

const mapNow = s => { const y = M.mapU(M.U(s, 'map')).year; return M.EVENTS.filter(e => e.y <= y).at(-1); };
export const PLATES = {
  spain: { text: "España bajo Carlos V (rey desde 1516, emperador desde 1519): la corona que enviaba las naves y leía las cartas.", facts: () => [["Granada tomada", '1492'], ["Carlos V", "rey 1516; emperador 1519"]] },
  mexico: { text: "Las tierras del imperio mexica y de sus vecinos, conquistadas entre 1519 y 1521 y llamadas Nueva España.", facts: () => [['capital', "Tenochtitlan"], ['fell', "13 de agosto de 1521"]] },
  route: { text: "De Sevilla al Caribe; de Cuba a Veracruz en 1519; tierra adentro hasta Tenochtitlan.", facts: s => [['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).sail)}%`]] },
  places: { text: "Los lugares del capítulo: la Salamanca y el Toledo de Lázaro; la Veracruz y la Tenochtitlan de Cortés.", facts: () => M.PLACES.map(p => [p.name, `${Math.abs(p.lat)}° N`]) },
  century: { text: "Las fechas del siglo, de Granada al Libro XII de Sahagún.", facts: s => { const e = mapNow(s); return [['now', e ? `${e.y}: ${e.what}` : '1490']]; } },
  road: { text: "Siete tratados, siete amos: la forma de la picaresca, una vida contada como una serie de servicios.", facts: () => M.MASTERS.map(m => [`Tratado ${m.t}`, m.who]) },
  masters: { text: "El CED exige los tratados 1, 2, 3 y 7, además del prólogo.", facts: () => M.REQUIRED.map(t => [`Tratado ${t}`, M.MASTERS[t - 1].who]) },
  lazaro: { text: "Lázaro, nacido en el río Tormes; su padre fue arrestado cuando el niño tenía ocho años.", facts: s => [["ahora con", M.MASTERS[Math.min(Math.floor(M.frameU(M.U(s, 'frame')).walk), 6)].who]] },
  letter: { text: "El último párrafo del prólogo: escribe porque Vuestra Merced preguntó por “el caso”.", facts: () => [['narrador', "en primera persona; no fidedigno"], ['narratario', "Vuestra Merced"]] },
  vm: { text: "Vuestra Merced, el narratario: un lector de rango, quizá amigo del arcipreste, a quien se dirige todo el libro.", facts: () => [["pregunta por", "“el caso”"]] },
  bull: { text: "El toro de piedra en el puente de Salamanca: la primera lección del ciego, “un punto más que el diablo”.", facts: () => [["golpe 1", "el ciego → Lázaro"]] },
  jar: { text: "La jarra de vino: una paja, luego un agujero tapado con cera; luego “aquel dulce y amargo jarro” le rompe los dientes al niño.", facts: () => [["golpe 2", "el ciego → Lázaro"]] },
  post: { text: "El poste de Escalona: Lázaro hace saltar al ciego un arroyo contra un pilar de piedra, y huye.", facts: () => [["golpe 3", "Lázaro → el ciego"]] },
  ciego: { text: "El mendigo ciego: cruel, astuto y, admite Lázaro, quien le enseñó a vivir.", facts: s => { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return [['now', `${b.who} → ${b.to}`]]; } },
  lazaro1: { text: "Lázaro de niño, despertando de la inocencia: “me cumple avivar el ojo y avisar, pues solo soy”.", facts: () => [['learns', 'deceit']] },
  arcaz: { text: "El arcaz, donde el clérigo de Maqueda guarda el pan de las ofrendas; Lázaro entra con una llave que le da un calderero.", facts: () => [["su ración", `una cebolla cada ${M.ONION_DAYS} días`]] },
  clerigo: { text: "El clérigo de Maqueda: “toda la laceria del mundo estaba encerrada en éste”.", facts: () => [["sátira de", "la avaricia del clero"]] },
  escudero: { text: "El escudero: buena ropa, una espada y nada de comer; el criado mendiga para alimentar al amo.", facts: () => [["días sin comer", `${M.SQUIRE_DAYS}`], ["vive de", "“la negra que llaman honra”"]] },
  told: { text: "Su fortuna como Lázaro la cuenta, que sube hasta “la cumbre de toda buena fortuna” (un dibujo, no una medición).", facts: () => [["en el punto más alto", "pregonero de Toledo"]] },
  judged: { text: "Su honra tal como la juzga el lector, que cae a medida que crece el precio de la cumbre.", facts: () => [["el caso", "su mujer y el arcipreste"]] },
  lake: { text: "El lago salado (Texcoco) en el que se alza la ciudad; un lago de agua dulce se le une por el sur.", facts: () => [["hacia la orilla", `${M.CITY.leagues} leagues`]] },
  city: { text: "Temixtitan según la describe Cortés: “tan grande… como Sevilla y Córdoba”, con calles mitad tierra y mitad agua.", facts: () => [["comparado con", "Sevilla y Córdoba"]] },
  templo: { text: "El Templo Mayor, en el centro de la ciudad.", facts: () => [['gods', "Huitzilopochtli y Tláloc"]] },
  causeways: { text: "“Cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas.”", facts: () => [['entries', `${M.CITY.entries}`]] },
  market: { text: "La gran plaza del mercado, que suele identificarse con Tlatelolco; Cortés enumera sus mercancías en una larga enumeración.", facts: s => [['size', `${M.CITY.salamancas} × Salamanca`], ["personas al día", `> ${M.CITY.souls.toLocaleString('en-US')}`], ["enumeradas hasta ahora", `${Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length)} of ${M.GOODS.length}`]] },
  salamanca: { text: "Salamanca, dos veces: la medida que Cortés da a un lector español para la plaza.", facts: () => [['why', "lo desconocido hecho familiar"]] },
  canoes: { text: "Canoas en el lago y en los canales: “por la cual andan en sus canoas”.", facts: () => [['streets', "mitad tierra, mitad agua"]] },
  cortes: { text: "Cortés, el narrador testigo, escribiendo a su narratario, Carlos V.", facts: () => [['letter', "la segunda, 30 de octubre de 1520"]] },
  temple: { text: "Tenochtitlan tal como la recordaban los informantes nahuas, y su caída en 1521.", facts: s => [['now', M.omensU(M.U(s, 'omens')).fall > 0.5 ? 'fallen' : 'standing']] },
  omens: { text: "Los ocho presagios del Libro XII, capítulo 1, tal como los presenta Visión de los vencidos (descritos, no citados).", facts: s => { const k = Math.min(Math.floor(M.omensU(M.U(s, 'omens')).lit + 0.5), 8); return [['seen', `${k} de 8`], ['latest', k ? M.OMENS[k - 1] : '…']]; } },
  sonnet: { text: "El Soneto XXIII como catorce barras: dos cuartetos, dos tercetos. En rojo la rima A, en azul la B.", facts: () => [['lines', `${M.SONNET.lines}`], ['meter', 'endecasílabo']] },
  rhymes: { text: "Las rimas unidas de verso a verso: ABBA ABBA CDE DCE, rima consonante en todo el poema.", facts: () => [['A', '-ena'], ['B', '-esto'], ["C D E", "-era, -ado, -umbre"]] },
  line1: { text: "El verso 1 contado: once sílabas, “sa y” unidas por sinalefa, acentos en la 6 y la 10.", facts: s => [['counted', `${Math.min(Math.round(M.sonnetU(M.U(s, 'sonnet')).count), M.SONNET.syl)} of ${M.SONNET.syl}`]] },
  rose: { text: "La rosa que el viento frío marchitará, y la nieve que cubrirá “la hermosa cumbre”.", facts: () => [['metaphor', "la juventud como primavera; la vejez como invierno"]] },
  painting: { text: `Botticelli, El nacimiento de Venus (${M.VENUS.year}), descrito: Venus sobre una concha, el viento de Céfiro, rosas que caen.`, facts: () => [['where', M.VENUS.where]] },
  zephyr: { text: "Céfiro, el viento del oeste, y las rosas que esparce: el viento y las flores que comparte el soneto.", facts: () => [["en el soneto", "“el viento mueve, esparce y desordena”"]] },
  sonnet2: { text: "El Soneto XXIII otra vez, con sus tres versos compartidos marcados en rojo.", facts: () => M.SHARED.map(s => [s.text, s.art]) },
};
