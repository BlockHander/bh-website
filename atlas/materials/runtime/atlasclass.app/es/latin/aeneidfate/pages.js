// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Traducción escrita para Atlas.";
const L = (b, a, z) => Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `Virgilio, <i>Eneida</i> ${b}.${a}${z > a ? `–${z}` : ''} (The Latin Library). ${AT}`;
const poem = (b, a, z, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${L(b, a, z).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(VG(b, a, z))}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "La Eneida: libros 4 a 12", sub: "Dido, el inframundo, Italia y el último duelo",
    body: `
      <p class="lede">La segunda mitad de la Eneida requerida sigue a Eneas desde Cartago, donde deja a Dido, hasta el inframundo, donde ve el futuro de Roma, y hasta el Lacio, donde debe luchar por él.</p>
      <p>La línea roja del mapa es el camino de los libros 4 a 7: de Cartago (libro 4) de vuelta a Sicilia (libro 5), a Cumas, cerca de Nápoles, donde la Sibila lo guía al inframundo (libro 6), y por la costa hasta la desembocadura del Tíber (libro 7). Allí el rey latino Latino le ofrece a su hija Lavinia, y Turno, rey de los rútulos en Ardea, que esperaba casarse con ella, va a la guerra. Los libros 7–12 son esa guerra: la mitad <i>Ilíada</i> del poema.</p>
      <p>Las lecturas requeridas (Unidad 5 del CED) son siete: Dido enamorada y el rumor que lo difunde (4.74–89, 165–197); la discusión (4.305–361); la sombra de Dido y el desfile de los futuros romanos (6.450–476, 788–800, 847–853); Latino, Turno y Camila (7.45–58, 783–792, 803–817); la infancia de Camila (11.532–594); la reconciliación de Juno (12.791–828, en parte); y el duelo final (12.919–952).</p>
      <p>Dos hilos las recorren. Uno es <b>${la('pietas')}</b> contra <b>${la('furor')}</b>: el deber hacia los dioses y la misión contra la pasión, la de Dido y al final la del propio Eneas. El otro es el costo de Roma: cada lectura sopesa lo que la misión les quita a las personas (una reina, una joven guerrera, un rey derrotado) frente a lo que construye.</p>
      `,
    cam: { target: geoAt(12.6, 39.6, 0), az: 0, el: 62, dist: 30 }, lit: 'road', look: {}, scene: 'map',
    fig: "De Cartago al Lacio",
  },
  {
    kicker: '5.1', title: "Dido enamorada; la ciudad se detiene", sub: "Eneida 4.74–89",
    body: `
      <p class="lede">Venus ha hecho que Dido se enamore de Eneas. El libro 4 muestra el amor como herida y como fuego, y muestra lo que le hace al trabajo de una reina.</p>
      ${poem(4, 74, 79, "Ahora lleva consigo a Eneas por el centro de las murallas y le muestra las riquezas sidonias y la ciudad ya lista; empieza a hablar y se detiene a media voz; ahora, al irse el día, busca los mismos banquetes, y enloquecida pide otra vez oír los trabajos de Troya, y vuelve a colgarse de los labios del que habla.")}
      <p>Mira los verbos: ${la("incipit effari mediaque in voce resistit")}, empieza a hablar y se detiene a la mitad; ${la("iterum … iterum")}, una y otra vez, pide oír su historia. ${la('demens')}, «fuera de sí», es el juicio del poeta.</p>
      ${poem(4, 86, 89, "Las torres que se habían empezado ya no se elevan, los jóvenes no practican las armas ni preparan los puertos ni las defensas seguras para la guerra: las obras quedan interrumpidas, las enormes amenazas de las murallas, y la grúa nivelada con el cielo.")}
      <p>La figura muestra los versos 86–89: las torres están a medio construir, los jóvenes se alejan de su instrucción, y la grúa (roja), ${la("aequata machina caelo")}, queda inactiva. Fíjate en la <b>anáfora</b> de ${la("non … non")} y en el retraso del sujeto: ${la("pendent opera interrupta")}, las obras <i>quedan suspendidas</i>, cortadas. La reina que en el libro 1 estaba ${la("instans operi regnisque futuris")} (1.504), afanada en su obra, se ha detenido. El amor, en este poema, es una amenaza para una ciudad.</p>
      <p><i>En el examen:</i> «Los versos 86–89 muestran principalmente …» (el efecto del amor de Dido sobre Cartago) y «${la('demens')} (verso 78) sugiere …» (que está fuera de su sano juicio).</p>
      `,
    cam: { target: [ST.city, 3, 0], az: -10, el: 14, dist: 42 }, lit: 'crane', look: {}, scene: 'city',
    fig: "Las torres sin terminar",
  },
  {
    kicker: '5.1', title: "Fama: el monstruo Rumor", sub: "Eneida 4.165–197",
    body: `
      <p class="lede">En una tormenta, Dido y Eneas se refugian en la misma cueva, y la tierra y Juno dan la señal de una boda. Dido lo llama matrimonio; el Rumor lo difunde.</p>
      ${poem(4, 169, 172, "Aquel día fue la primera causa de muerte y el primero de los males; pues a Dido no la mueven las apariencias ni la reputación, ni planea ya un amor secreto: lo llama matrimonio; con este nombre cubrió su falta.")}
      ${poem(4, 173, 177, "De inmediato el Rumor recorre las grandes ciudades de Libia, el Rumor, un mal del que ningún otro es más veloz: se nutre del movimiento y gana fuerza al avanzar, pequeña al principio por el miedo, pronto se alza al aire, y camina por el suelo y esconde la cabeza entre las nubes.")}
      <p>Virgilio hace del rumor una <b>personificación</b>, luego un monstruo (rojo en la figura). Crece al moverse (${la("viresque adquirit eundo")}), empieza ${la('parva')} y termina con la cabeza en las nubes. Su cuerpo está cubierto de ojos, lenguas, bocas y orejas, tantos como sus plumas:</p>
      ${poem(4, 181, 183, "un monstruo horrible, enorme, que tiene debajo tantos ojos vigilantes como plumas hay en su cuerpo (¡qué maravilla decirlo!), tantas lenguas, suenan tantas bocas, aguza tantas orejas.")}
      <p>El verso 181 se escande con cuatro espondeos, pesado como el monstruo que nombra (y dos elisiones, ${la("monstr(um) horrend(um) ingens")}):</p>
      ${scanned('4.181')}
      <p>Es ${la("tam ficti pravique tenax quam nuntia veri")}, «tan aferrada a lo falso y lo malvado como mensajera de la verdad» (188), y canta ${la("facta atque infecta")}, lo hecho y lo no hecho (190): que los dos amantes pasan el invierno entre lujos, ${la("regnorum immemores")}, olvidados de sus reinos. Vuela hacia Iarbas, el rey africano al que Dido rechazó, y su plegaria introduce a Júpiter en la historia.</p>
      `,
    cam: { target: [ST.fama, 3, 0], az: 0, el: 10, dist: 36 }, lit: 'fama', look: {}, scene: 'fama',
    fig: "Fama, ojos y lenguas",
  },
  {
    kicker: '5.2', title: "Dido y Eneas: dos discursos", sub: "Eneida 4.305–361",
    body: `
      <p class="lede">Júpiter envía a Mercurio para ordenarle a Eneas que zarpe. Dido se entera antes de que él se lo diga, y lo enfrenta. Los dos discursos son la discusión más famosa del poema.</p>
      ${poem(4, 305, 308, "¿Esperabas también, pérfido, poder ocultar un agravio tan grande y dejar mi tierra en silencio? ¿No te retiene ni nuestro amor, ni la diestra que una vez diste, ni Dido, que morirá de una muerte cruel?")}
      <p><b>Dido</b> (la hoja izquierda; las líneas rojas terminan en preguntas) argumenta en una tormenta de <b>preguntas retóricas</b> y súplicas. Lo llama ${la('perfide')}; ruega ${la("per ego has lacrimas dextramque tuam … per conubia nostra, per inceptos hymenaeos")} (314–316), con la <b>anáfora</b> de ${la('per')}, «por estas lágrimas y tu diestra … por nuestro matrimonio, por la boda comenzada». Termina con el deseo de un hijo: ${la("si quis mihi parvulus aula luderet Aeneas")}, si tan solo un pequeño Eneas jugara en su palacio.</p>
      ${poem(4, 340, 347, "Si los hados me permitieran llevar mi vida bajo mis propios auspicios y arreglar mis penas a mi voluntad, cuidaría primero la ciudad de Troya y los queridos restos de mi pueblo, los altos techos de Príamo seguirían en pie, y con mi propia mano habría levantado un Pérgamo renacido para los vencidos. Pero ahora Apolo Grineo me ha ordenado tomar la gran Italia, los oráculos de Licia han ordenado Italia: este es mi amor, esta mi patria.")}
      <p><b>Eneas</b> (la hoja derecha; las líneas azules apelan al destino, a los dioses, a Italia) responde ${la('pauca')}, pocas palabras, ${la("Iovis monitis")}, «por las advertencias de Júpiter», con los ojos inmóviles. Nunca le niega nada (${la("numquam, regina, negabo promeritam")}), pero niega que esto fuera un matrimonio (${la("nec coniugis umquam praetendi taedas")}). Su argumento descansa en el destino: Apolo, la sombra de su padre, la herencia de su hijo, el propio Mercurio. ${la("hic amor, haec patria est")}: su amor es Italia. Las últimas palabras son un medio verso, ${la("Italiam non sponte sequor")}: «no busco Italia por mi propia voluntad».</p>
      <p>¿Es frío o cumple con su deber? El ensayo de AP suele pedir que lo juzgues. Pruebas del deber: las órdenes de los dioses, ${la("curam sub corde premebat")} (332), reprimía el dolor en su corazón. Pruebas de frialdad: su ${la("pro re pauca loquar")} frente al torrente de sentimiento de ella. Un buen ensayo usa ambas.</p>
      `,
    cam: { target: [ST.speech, 5.4, 0], az: 0, el: 6, dist: 36 }, lit: 'didoSpeech', look: {}, scene: 'speech',
    fig: "Dos discursos lado a lado",
  },
  {
    kicker: '5.3', title: "La sombra de Dido", sub: "Eneida 6.450–476",
    body: `
      <p class="lede">En el inframundo, entre los que murieron de amor, Eneas ve a Dido, con la herida todavía fresca. Ahora él habla con sentimiento; ahora ella guarda silencio.</p>
      ${poem(6, 450, 455, "Entre ellos la fenicia Dido, recién herida, vagaba por el gran bosque; en cuanto el héroe troyano se detuvo cerca de ella y la reconoció tenue entre las sombras, como uno ve, o cree haber visto, la luna naciente entre las nubes al comienzo del mes, dejó caer lágrimas y le habló con dulce amor:")}
      <p>El <b>símil</b> de la luna nueva, vista o solo creída vista entre las nubes, hace que Dido parezca tenue e incierta, una sombra. Eneas (azul) llora y suplica: ${la("invitus, regina, tuo de litore cessi")}, «contra mi voluntad, reina, dejé tu costa» (460), eco de un verso de Catulo, y culpa a ${la("iussa deum")}, las órdenes de los dioses.</p>
      ${poem(6, 469, 474, "Ella, apartada, mantenía los ojos fijos en el suelo, y su rostro no se conmueve más por el discurso que él había comenzado que si estuviera allí como duro pedernal o roca de Marpeso. Por fin se arrancó y huyó, hostil, hacia el bosque sombrío, donde su antiguo esposo Siqueo responde a sus penas y iguala su amor.")}
      <p>En la figura Dido (roja) se da vuelta y entra al bosque, hacia Siqueo. La escena invierte el libro 4: allí él era quien ${la("immota tenebat lumina")}, mantenía los ojos inmóviles (4.331–332), y ella la que suplicaba; aquí ella es piedra. El verso 469 se escande:</p>
      ${scanned('6.469')}
      <p>Fíjate en ${la('inimica')}: huye como enemiga. El silencio de Dido es la respuesta que da el poema a la excusa de él, y Eneas ${la("prosequitur lacrimis longe et miseratur euntem")}: la sigue lejos con lágrimas y se compadece de ella mientras se va.</p>
      `,
    cam: { target: [ST.shade + 1, 2.4, 0], az: 0, el: 16, dist: 34 }, lit: 'didoShade', look: {}, scene: 'shade',
    fig: "Dido se da vuelta",
  },
  {
    kicker: '5.3', title: "El desfile de héroes: «acuérdate, romano»", sub: "Eneida 6.788–800, 847–853",
    body: `
      <p class="lede">Aeneas’s father Anchises shows him the souls waiting to be born as Romans: kings, generals, and at the center Augustus.</p>
      ${poem(6, 791, 795, "Este es el hombre, este es aquel que oyes prometido tantas veces, Augusto César, hijo de un dios, que fundará de nuevo una edad de oro en el Lacio, por los campos que Saturno gobernó una vez, y extenderá su imperio más allá de los garamantes y de los indios;")}
      <p>In the figure the future Romans file past (paper), Augustus among them in red. Vergil gives him the language of myth: ${la("aurea … saecula")}, a <b>golden age</b> again in the land where Saturn ruled, an empire past the stars and the sun’s path. This is the poem at its most Augustan: Vergil wrote under the patronage of Maecenas, Augustus’s adviser.</p>
      <p>The parade ends with a definition of Rome. Others (the Greeks) will sculpt bronze and marble, plead cases and map the stars better:</p>
      ${poem(6, 851, 853, "tú, romano, acuérdate de gobernar a los pueblos con poder (estas serán tus artes), y de imponer una costumbre a la paz, de perdonar a los vencidos y de someter en guerra a los soberbios.")}
      ${scanned('6.853')}
      <p>The four “arts” are the plaques in the figure. The last pair, ${la("parcere subiectis et debellare superbos")}, sets mercy against conquest in perfect balance (<b>parallelism</b>; two infinitives, each with its object). Hold on to it: at the end of the poem, Aeneas faces a conquered enemy who begs to be spared.</p>`,
    cam: { target: [ST.parade, 2.4, 0], az: -8, el: 16, dist: 42 }, lit: 'artes', look: {}, scene: 'parade',
    fig: "Las artes de Roma",
  },
  {
    kicker: '5.4', title: "El Lacio: Latino, Turno y Camila", sub: "Eneida 7.45–58, 783–792, 803–817",
    body: `
      <p class="lede">Book 7 opens the second half with a second invocation and introduces the people of Italy: an old king, a proud rival and a warrior woman.</p>
      ${poem(7, 45, 49, "El rey Latino, ya anciano, gobernaba los campos y las ciudades en una larga paz. Se cuenta que nació de Fauno y de la ninfa laurentina Marica; Pico era el padre de Fauno, y él te nombra a ti, Saturno, como su progenitor; tú eres el primer fundador de la sangre.")}
      <p>Latinus has no son; his only daughter, Lavinia, is courted by many, ${la("ante alios pulcherrimus omnis Turnus")}, “Turnus most handsome before all others,” favored by the queen. But portents of the gods stand in the way (7.58).</p>
      <p>In the catalogue of Italian warriors, Turnus (blue) is ${la("toto vertice supra")}, taller by a whole head, his helmet crested with the <b>Chimaera</b> breathing fire, and his shield showing <b>Io</b>, the girl loved by Jupiter and turned into a heifer, hated and hounded by Juno: images of fire and of Juno’s anger, both apt. The catalogue ends with Camilla (red):</p>
      ${poem(7, 805, 811, "una mujer guerrera, no de las que habían acostumbrado sus manos de mujer a la rueca de Minerva o a los canastos de lana, sino una doncella, endurecida para soportar batallas y superar a los vientos con la rapidez de sus pies. Volaría sobre las puntas del trigo sin segar y no dañaría las tiernas espigas a su paso, o se abriría camino por medio del mar, suspendida de la ola hinchada, y no mojaría en el agua sus veloces plantas.")}
      <p>The figure shows the <b>hyperbole</b> of lines 808–809: she runs across the tops of the grain without bending a stalk. Notice the contrast built with ${la("non … sed")}: not the distaff and wool baskets of a Roman woman’s work, but war.</p>`,
    cam: { target: [ST.latium, 1.6, 0], az: 10, el: 16, dist: 31 }, lit: 'camilla', look: {}, scene: 'latium',
    fig: "Camila sobre el trigo",
  },
  {
    kicker: '5.5', title: "La historia de Camila", sub: "Eneida 11.532–594",
    body: `
      <p class="lede">As Camilla rides into battle, Diana tells her nymph Opis the story of the girl’s childhood: why the goddess loves her, and why she will die.</p>
      <p>Her father Metabus, driven from the town of Privernum, fled with his infant daughter through enemies until the flooding river Amasenus blocked his way. Afraid to swim with her, he tied her to his spear:</p>
      ${poem(11, 556, 563, "sosteniéndola en su enorme diestra, habla así al cielo: «Benigna, cultivadora de los bosques, doncella latonia, yo mismo, su padre, te consagro esta niña como sierva tuya; empuñando primero tus armas, huye del enemigo por el aire como suplicante. Acéptala, diosa, te lo ruego, como tuya, a ella que ahora se confía a las inciertas brisas». Dijo, y con el brazo echado hacia atrás lanza el dardo girando: las aguas resonaron, y sobre el río rugiente la pobre Camila huye en la jabalina que silba.")}
      <p>The figure follows the throw: the spear (red) arcs over the river with the child bound to it, and Metabus swims after it. Line 563 scans:</p>
      ${scanned('11.563')}
      <p>Look at ${la('infelix')} (563): the poet’s pity, looking ahead to her death. Diana’s story explains Camilla’s strangeness: raised in the wild on a mare’s milk, armed with a javelin as soon as she could walk, she wore a tiger skin instead of gold and a long robe, and refused every mother in Etruria who wanted her as a daughter-in-law, ${la("sola contenta Diana")} (582), content with Diana alone.</p>
      <p>Diana ends by grieving and promising revenge: whoever wounds Camilla’s sacred body will pay with his blood, ${la("Tros Italusque")}, Trojan or Italian (592). The gods take sides, but even Diana cannot stop fate (${la("fatis urgetur acerbis")}, 587).</p>`,
    cam: { target: [ST.camilla, 2.4, 0], az: 0, el: 26, dist: 40 }, lit: 'javelin', look: {}, scene: 'camilla',
    fig: "A través del Amaseno",
  },
  {
    kicker: '5.6', title: "Se decide el destino de los troyanos", sub: "Eneida 12.791–796, 803–812, 818–828",
    body: `
      <p class="lede">Antes del último duelo, Júpiter pone fin a la guerra de Juno. Ella cede, con una condición, y el poema decide lo que será Roma.</p>
      ${poem(12, 803, 806, "Se ha llegado al final. Has podido perseguir a los troyanos por tierras o por olas, encender una guerra indecible, desfigurar una casa y mezclar cantos de boda con el luto: te prohíbo intentar más.")}
      <p>Juno cede (${la("cedo equidem")}, 818), y pide una sola cosa ${la("pro Latio … pro maiestate tuorum")}, por el Lacio y por la grandeza del propio pueblo de Júpiter:</p>
      ${poem(12, 823, 828, "no ordenes a los latinos nativos que cambien su antiguo nombre, ni que se hagan troyanos y se llamen teucros, ni que los hombres cambien su lengua o alteren su vestido. Que haya Lacio, que haya reyes albanos por los siglos, que haya una estirpe romana poderosa por el valor itálico: Troya ha caído, y permite que siga caída, con su nombre.")}
      <p>La figura muestra el trato: las fichas azules se quedan (el Lacio, los reyes albanos, la estirpe romana, el valor itálico); las rojas se hunden (el nombre de Troya, el nombre de su pueblo, su lengua y su vestido). La <b>anáfora</b> de ${la("sit … sint … sit")} construye Roma en tres deseos; el último verso repite ${la("occidit, occideritque")} para enterrar a Troya para siempre. Júpiter está de acuerdo (versos 834–840, fuera de los versos requeridos): los troyanos serán absorbidos y los romanos hablarán latín.</p>
      <p>Esta es la respuesta del poema al ${la("genus unde Latinum")} del proemio (1.6): Roma es troyana de origen e italiana en nombre, lengua y carácter, y Juno, la diosa de Cartago, se reconcilia con ella.</p>
      `,
    cam: { target: [ST.bargain - 3, 0.6, 0], az: 0, el: 40, dist: 28 }, lit: 'keep', look: {}, scene: 'bargain',
    fig: "Lo que se queda y lo que cae",
  },
  {
    kicker: '5.7', title: "El duelo final", sub: "Eneida 12.919–952",
    body: `
      <p class="lede">El poema termina con Eneas de pie sobre un Turno derrotado que ruega por su vida. Lo que hace, y por qué, es el momento más debatido de la literatura latina.</p>
      ${poem(12, 919, 921, "Mientras Turno vacila, Eneas blande la lanza fatal, eligiendo su momento con los ojos, y con todo el cuerpo la arroja desde lejos.")}
      <p>La lanza vuela ${la("atri turbinis instar")}, como un torbellino negro, atraviesa el borde del escudo de siete capas y el muslo (la figura, con las ${M.LAYERS} capas del escudo). Turno cae de rodillas. Pide clemencia, o al menos que devuelvan su cuerpo a su padre: ${la("vicisti … tua est Lavinia coniunx, ulterius ne tende odiis")}, «has vencido … Lavinia es tu esposa; no lleves más lejos tu odio» (936–938).</p>
      <p>Eneas vacila, y el discurso empezaba a conmoverlo. Entonces ve el cinturón de Palante en el hombro de Turno (rojo): el cinturón de la espada que Turno le quitó al joven Palante, a quien Eneas había prometido proteger, cuando lo mató en el libro 10.</p>
      ${poem(12, 945, 952, "Él, después de beber con los ojos los recuerdos del dolor salvaje y los despojos, encendido por el furor y terrible en su ira: «¿Vas a ser arrebatado de mi lado, tú, vestido con los despojos de los míos? Palante, Palante te sacrifica con esta herida y cobra su castigo de tu sangre criminal». Diciendo esto, hunde la espada en el pecho que tiene delante, ardiendo; y los miembros de Turno se aflojan con el frío, y su vida con un gemido huye, indignada, hacia las sombras.")}
      ${scanned('12.952')}
      <p>Lee las pruebas en ambos sentidos. Contra Eneas: ${la("furiis accensus et ira terribilis")}, el lenguaje del <i>furor</i>, que el poema ha condenado en otros; y el ${la("parcere subiectis")} de Anquises. A su favor: ${la('pietas')} hacia Palante y su padre Evandro, un deber de venganza. El verso 951 repite las palabras que describían al propio Eneas en la tormenta, ${la("solvuntur frigore membra")} (1.92): el poema termina donde empezó, con los miembros de un hombre aflojados por el miedo. Y la última palabra es ${la('umbras')}.</p>
      `,
    cam: { target: [ST.duel - 2, 2.2, 0], az: 14, el: 12, dist: 34 }, lit: 'belt', look: {}, scene: 'duel',
    fig: "El cinturón de Palante",
  },
];

export const PLATES = {
  road: { text: "La ruta de los troyanos en los libros 4 a 7: Cartago, Sicilia, Cumas (la entrada al inframundo), el Tíber.", facts: () => [['places', String(M.PLACES.length)]] },
  places: { text: "Los lugares de los libros 4 a 12: azul para los italianos de la guerra, rojo para donde desembarcan los troyanos.", facts: () => M.PLACES.map(p => [p.name, `Libro ${p.book}`]) },
  towers: { text: "Las torres de Cartago, empezadas y abandonadas mientras la reina está enamorada (4.86-88).", facts: () => [['4.86', "non coeptae adsurgunt turres"]] },
  crane: { text: "La grúa, tan alta como el cielo, inactiva: «pendent opera interrupta» (4.88-89).", facts: () => [['4.89', "aequataque machina caelo"]] },
  youth: { text: "Los jóvenes ya no se entrenan para la guerra ni construyen puertos y defensas (4.86-88).", facts: () => [] },
  fama: { text: "Fama: pequeña al principio, crece al avanzar hasta tener la cabeza en las nubes (4.175-177).", facts: () => [['4.173', M.PATTERN['4.173'] + ' + ¯ ×'], ['4.181', M.PATTERN['4.181'] + ' + ¯ ×']] },
  eyes: { text: "Tantos ojos, lenguas, bocas y orejas como plumas tiene (4.181-183). La figura muestra una muestra.", facts: () => [["ojos mostrados", String(M.EYES)], ["lenguas mostradas", String(M.TONGUES)]] },
  cities: { text: "Se posa en techos y torres altas y aterra a las grandes ciudades (4.186-187).", facts: () => [] },
  didoSpeech: { text: "El discurso de Dido, 4.305-330, una barra por verso. Rojo: versos con una pregunta.", facts: () => [['lines', String(M.DIDO_SP.length)], ['questions', String(M.QUESTIONS.length)]] },
  aeneasSpeech: { text: "La respuesta de Eneas, 4.333-361. Azul: versos que apelan al destino, a los dioses o a Italia.", facts: () => [['lines', String(M.AEN_SP.length)], ["últimas palabras", "Italiam non sponte sequor"]] },
  grove: { text: "El bosque de los que murieron de amor, en los Campos del Llanto (6.440-444).", facts: () => [] },
  sychaeus: { text: "Siqueo, el primer esposo de Dido, que «iguala su amor» (6.474).", facts: () => [] },
  didoShade: { text: "La sombra de Dido se aleja sin una palabra, dura como el pedernal o la roca de Marpeso (6.469-471).", facts: () => [['6.469', M.PATTERN['6.469'] + ' + ¯ ×']] },
  aeneasShade: { text: "Eneas llora y suplica: «invitus, regina, tuo de litore cessi» (6.460).", facts: () => [] },
  moon: { text: "El símil: como uno ve, o cree haber visto, la luna nueva alzarse entre las nubes (6.453-454).", facts: () => [] },
  parade: { text: "Las almas de los futuros romanos, de Rómulo a Augusto (6.756-886).", facts: () => [['shown', M.PARADE.join(', ')]] },
  augustus: { text: "Augusto César, divi genus, que fundará de nuevo una edad de oro (6.791-794).", facts: () => [['6.792', "Augusto César, divi genus"]] },
  anchises: { text: "Anquises le muestra a su hijo a los romanos venideros desde un montículo en el inframundo (6.752-755).", facts: () => [] },
  artes: { text: "Las artes de Roma: gobernar a los pueblos, imponer una costumbre a la paz, perdonar a los vencidos, someter en guerra a los soberbios (6.851-853).", facts: () => [['6.851', M.PATTERN['6.851'] + ' + ¯ ×'], ['6.853', M.PATTERN['6.853'] + ' + ¯ ×']] },
  turnus: { text: "Turno, rey de los rútulos, con el casco coronado por la Quimera y el escudo que muestra a Io (7.783-792).", facts: () => [] },
  field: { text: "El trigo sin segar sobre el que corre sin dañar las tiernas espigas (7.808-809).", facts: () => [] },
  camilla: { text: "Camila, caudilla de los volscos: una guerrera, no una hilandera de lana (7.803-807).", facts: () => [] },
  amasenus: { text: "El Amaseno crecido, que bloquea la huida de Metabo (11.547-549).", facts: () => [] },
  metabus: { text: "Metabo, rey exiliado de Priverno, que nada tras su hija (11.539-566).", facts: () => [] },
  javelin: { text: "La lanza, con la niña envuelta en corteza de alcornoque y atada a su centro (11.552-555).", facts: () => [['11.563', M.PATTERN['11.563'] + ' + ¯ ×']] },
  vow: { text: "Metabo consagra a su hija a Diana como sierva suya (11.557-560).", facts: () => [] },
  keep: { text: "Lo que Juno pide conservar: el nombre, la lengua y el vestido latinos, los reyes albanos, una estirpe romana fuerte por el valor itálico (12.823-827).", facts: () => M.KEEP.map(w => ['stays', w]) },
  lose: { text: "Lo que cae: «occidit, occideritque sinas cum nomine Troia» (12.828).", facts: () => M.LOSE.map(w => ['falls', w]) },
  aeneasDuel: { text: "Eneas, que vacila y luego ve el cinturón (12.938-946).", facts: () => [] },
  turnusDuel: { text: "Turno sobre una rodilla, suplicante (12.926-938).", facts: () => [] },
  shield: { text: "El escudo de siete capas que atraviesa la lanza (12.924-925).", facts: () => [['layers', String(M.LAYERS)]] },
  spearDuel: { text: "La lanza vuela como un torbellino negro (12.923-924).", facts: () => [] },
  belt: { text: "El cinturón de Palante, muerto por Turno en el libro 10. Al verlo, Eneas mata a Turno (12.941-950).", facts: () => [['12.952', M.PATTERN['12.952'] + ' + ¯ ×']] },
};
