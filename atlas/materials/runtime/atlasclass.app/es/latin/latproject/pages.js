// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, Ovid, Metamorphoses 8); every English translation is
// written for Atlas, literal enough to check word by word, and says so. The project's facts and points are the CED's
// (Course Project, pp. 171-175; scoring guideline for FRQs 4 and 5; Exam Overview, p. 225), through model.js.
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Traducción escrita para Atlas.";
const poem = (a, b, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${M.OV(a, b).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Ovidio, <i>Metamorfosis</i> 8.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const P = M.PROJECT;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Poesía latina y el proyecto del curso", sub: "poesía a primera vista, Dédalo de Ovidio y los ensayos del proyecto",
    body: `
      <p class="lede">La última unidad tiene dos partes: más poesía latina, elegida por tu maestro y leída a primera vista, y el proyecto del curso, cuatro pasajes nuevos que estudias con detenimiento y sobre los que escribes en el examen.</p>
      <p>La mitad de la sección de opción múltiple es <b>lectura a primera vista</b>: 26 de las 52 preguntas son sobre pasajes que no has visto, de Plinio, Virgilio y otros autores, algunos escritos para el examen. La poesía entre ellos es casi siempre hexámetro dactílico. Por eso este capítulo lee poesía como lo pide el examen: verso por verso, sin comentario, empezando por las terminaciones y la métrica.</p>
      <p>Su poema es una de las lecturas a elección del maestro que sugiere el CED: la historia de <b>Dédalo e Ícaro</b> de Ovidio (<i>Metamorfosis</i> 8.183–235). Ovidio (43 a. C.–17 d. C.) era una generación más joven que Virgilio; sus <i>Metamorfosis</i>, terminadas hacia el 8 d. C., son una epopeya de transformaciones en la misma métrica que la <i>Eneida</i>, pero más rápida, más ingeniosa y más interesada en el sentimiento que en el imperio. La figura sigue el vuelo: al norte desde Creta, con Delos y Paros detrás, Samos a la izquierda y Lebintos y Calimna a la derecha, hasta que Ícaro sube demasiado alto y cae al mar que lleva su nombre.</p>
      <p>Luego el <b>proyecto del curso</b> (Unidad 6 del CED): ${P.passages} pasajes fuera del temario, ${P.prose} en prosa y ${P.poetry} en poesía, publicados cada verano; dos puntos de control en clase; y las Free-Response Questions 4 y 5 del examen. Juntos valen ${M.PROJECT_PTS} puntos y el ${M.PROJECT_WEIGHT}% de tu calificación de AP.</p>
      `,
    cam: { target: geoAt(25.8, 37.0, 0), az: 0, el: 62, dist: 44 }, lit: 'flight', look: {}, scene: 'map',
    fig: "El vuelo desde Creta",
  },
  {
    kicker: '6.1', title: "Leer poesía a primera vista", sub: "primero el verbo, luego las terminaciones, luego la métrica",
    body: `
      <p class="lede">A primera vista, lee un verso en pasadas: encuentra los verbos, luego une cada terminación, y deja que la métrica resuelva lo que las terminaciones dejan abierto.</p>
      ${poem(188, 189, "Habló, y envía su mente a artes desconocidas, y hace nueva la naturaleza. Pues coloca plumas en orden …")}
      <ol>
        <li><b>Verbos</b> (rojo): ${la('dixit')}, ${la('dimittit')}. Sus terminaciones dan el sujeto: él, Dédalo.</li>
        <li><b>Terminaciones</b>: ${la('animum')} es acusativo, complemento de ${la('dimittit')}; ${la('ignotas')} y ${la('artes')} (azul) son ambos acusativo plural femenino, así que van juntos, «artes desconocidas», y ${la('in')} con acusativo significa «hacia». El par enmarca la segunda mitad del verso, un patrón favorito tanto de Ovidio como de Virgilio.</li>
        <li><b>Métrica</b>: cuando una terminación puede ser dos cosas, escande. Una -a final es breve en el nominativo y larga en el ablativo singular; la métrica te dice cuál.</li>
      </ol>
      <p>Otros hábitos que rinden: un <b>participio</b> pertenece a un sustantivo y a menudo esconde una oración entera (${la("motaque pependit in aura")}, «quedó suspendido en el aire que había movido»); <b>-que</b> une la palabra a la que va con lo anterior; un <b>ablativo</b> sin preposición suele ser de medio, modo o un ablativo absoluto; la poesía omite ${la('esse')} y usa formas abreviadas (${la('maduere')} = ${la('maduerunt')}).</p>
      <p><i>En el examen:</i> las preguntas a primera vista piden el significado de una palabra en contexto, el caso y el uso de un sustantivo, a qué se refiere un pronombre y la mejor traducción de una frase. Lee todo el pasaje una vez antes de responder cualquier cosa.</p>
      `,
    cam: { target: [ST.sight, 1.6, 0], az: 0, el: 34, dist: 26 }, lit: 'pair188', look: {}, scene: 'sight',
    fig: "Un verso de Ovidio, leído a primera vista",
  },
  {
    kicker: '6.1', title: "Dédalo construye las alas", sub: "Metamorfosis 8.183–195",
    body: `
      <p class="lede">Encerrado en Creta por el rey Minos, el inventor Dédalo decide que si la tierra y el mar están cerrados, el cielo está abierto.</p>
      ${poem(183, 187, "Dédalo mientras tanto, odiando Creta y su largo destierro, y movido por el amor al lugar donde nació, estaba encerrado por el mar. «Aunque cierre las tierras y las olas», dijo, «el cielo al menos está abierto; iremos por ahí: Minos puede poseerlo todo, pero no posee el aire».")}
      <p>Fíjate en la repetición con un giro: ${la("possideat … non possidet")}, «que posea … no posee», y la palabra ${la('aera')}, aire, guardada para el final. Luego el trabajo:</p>
      ${poem(189, 195, "… Pues coloca plumas en orden, empezando por la más pequeña, una larga tras una más corta, de modo que pensarías que habían crecido en una pendiente: así sube poco a poco una flauta de pastor desde cañas de distinta longitud; luego ata el centro con hilo y la base con cera, y, así dispuestas, las dobla en una pequeña curva, para imitar aves de verdad. El niño Ícaro estaba a su lado …")}
      <p>La figura construye el ala como lo hace Ovidio: plumas (rojas) puestas desde la más pequeña, cada una más larga que la anterior (${la("longam breviore sequenti")}, un ablativo absoluto: «una larga, siguiéndole una más corta»), el hilo en el centro y la cera en la base (azul), luego la suave curva. El <b>símil</b> de la flauta de pastor (${la('fistula')}) da la forma: cañas de longitud creciente.</p>
      <p>El <b>orden de palabras</b> de Ovidio merece atención: ${la("lino medias et ceris alligat imas")} pone dos pares en paralelo (hilo–centros, cera–bases), con el verbo en medio. Y fíjate en el título que el poema da a Dédalo: hace nueva la naturaleza (${la("naturamque novat")}). La pregunta de la historia es si debería hacerlo.</p>
      `,
    cam: { target: [ST.wings + 1, 2, 0], az: 0, el: 12, dist: 22 }, lit: 'feathers', look: {}, scene: 'wings',
    fig: "Plumas puestas, la más pequeña primero",
  },
  {
    kicker: '6.1', title: "Escandir a Ovidio", sub: "el mismo hexámetro, con un toque más ligero",
    body: `
      <p class="lede">Ovid writes the same dactylic hexameter as Vergil, with the same rules. His lines tend to be quicker: more dactyls, fewer elisions.</p>
      <p>The three rows of the figure are lines 187–189:</p>
      ${poem(187, 187, "Minos puede poseerlo todo, pero no posee el aire.")}
      ${scanned('8.187')}
      <p>Two things to note. First, ${la('aera')} here is the Greek accusative of ${la('aer')}, “air,” and it has three syllables, ${la('ā-ĕ-ră')}: the a and e are not a diphthong. (The same letters in ${la('aera')} from ${la('aes')}, “bronzes,” as in <i>Aeneid</i> 6.847, make two: ${la('ae-ra')}.) The meter decides: only three syllables fit. Second, the line has ${M.nDactyls('8.187')} dactyls in its first five feet, so it has ${12 + M.nDactyls('8.187')} syllables.</p>
      ${scanned('8.188')}
      ${scanned('8.189')}
      <p>Line 189 opens with a spondee, ${la('nātū-')}, both vowels long by nature (from ${la('nātūra')}), then ${la("-ramque no-")}: the ${la('-ram')} is long because m and q follow. When you scan, mark these first: diphthongs, vowels before two consonants, and any vowel you know is long (endings like the ablative ${la('-ā')}, ${la('-ō')}, or ${la('-īs')}). Then fill the feet from both ends: the line always ends ¯ ˘ ˘ | ¯ ×.</p>
      <p><i>On the exam:</i> a sight poetry set may include a scansion question: “Which is the correct scansion of the first four feet of line 3?” Count syllables after elision first: 12 plus the number of dactyls.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'ovidMeter', look: {}, scene: 'meter',
    fig: "Versos 8.187–189 escandidos",
  },
  {
    kicker: '6.2', title: "El camino del medio", sub: "Metamorfosis 8.200–216",
    body: `
      <p class="lede">Las alas están terminadas. Dédalo las prueba y luego le da a su hijo la advertencia sobre la que gira toda la historia.</p>
      ${poem(203, 208, "Instruye también a su hijo: «Ícaro», dice, «te advierto que corras por el camino del medio, para que, si vas demasiado bajo, el agua no cargue tus plumas, o, si demasiado alto, el fuego no las chamusque: vuela entre los dos. Y no te ordeno mirar a Boyero ni a Hélice ni a la espada desenvainada de Orión: ¡toma el camino conmigo como guía!».")}
      <p>La gramática de una advertencia: ${la("moneo, ne … unda gravet … ignis adurat")}, una <b>oración final negativa</b> (o de temor) con subjuntivo; dos condiciones, ${la("si demissior ibis … si celsior")}, con comparativos («demasiado bajo», «demasiado alto»). Los imperativos vienen al final y breves: ${la("inter utrumque vola")}; ${la("me duce carpe viam")}, con un ablativo absoluto, ${la("me duce")}, «conmigo como guía».</p>
      <p>En la figura, Dédalo (azul) se mantiene en la franja pálida del medio; Ícaro (rojo) lo sigue, sube hacia el sol y cae. Ovidio prepara la caída con sentimiento: mientras ajusta las alas, las mejillas del anciano están húmedas y le tiemblan las manos (${la("genae maduere seniles, et patriae tremuere manus")}), y besa a su hijo ${la("non iterum repetenda")}, «besos que no se repetirán». Luego un <b>símil</b>: vuela delante como un ave que ha llevado a sus crías desde el nido alto al aire.</p>
      <p>Un pescador, un pastor y un labrador miran hacia arriba y los toman por dioses (8.217–220): Ovidio muestra el asombro desde el suelo antes del desastre.</p>
      `,
    cam: { target: [ST.middle, 4.4, 0], az: 0, el: 6, dist: 30 }, lit: 'middle', look: {}, scene: 'middle',
    fig: "Entre el mar y el sol",
  },
  {
    kicker: '6.2', title: "La caída de Ícaro", sub: "Metamorfosis 8.220–235",
    body: `
      <p class="lede">Pasadas las islas, el muchacho empieza a disfrutar de su audaz vuelo, deja a su guía y asciende. El sol ablanda la cera.</p>
      ${poem(223, 230, "cuando el muchacho empezó a deleitarse en su audaz vuelo y abandonó a su guía y, atraído por el deseo del cielo, dirigió su curso más alto. La cercanía del sol abrasador ablanda la cera fragante, las ataduras de las plumas; la cera se había derretido: sacude sus brazos desnudos, y, sin remos, no atrapa aire, y su boca, gritando el nombre de su padre, es tomada por el agua azul oscuro, que tomó su nombre de él.")}
      ${poem(231, 235, "Pero el desdichado padre, ya no padre, dijo «Ícaro», dijo, «Ícaro, ¿dónde estás? ¿En qué región debo buscarte?». «Ícaro» seguía diciendo: vio las plumas sobre las olas y maldijo sus propias artes, y puso el cuerpo en una tumba, y la tierra fue nombrada por el que allí yace enterrado.")}
      <p>Busca lo que hace conmovedor el final: la <b>repetición</b> de ${la("Icare")} tres veces, cada una con un verbo distinto (${la("dixit, dixit, dicebat")}); la paradoja ${la("pater infelix, nec iam pater")}, «un padre ya no padre»; la <b>metáfora</b> ${la("remigio … carens")}, «sin remos», sus brazos ahora remos sin pala; y la <b>etiología</b>, que explica un nombre, en ambos finales: el mar Icario (${la("quae nomen traxit ab illo")}) y la tierra, Icaria, nombrada por el muchacho allí enterrado.</p>
      <p>Y la ironía: el inventor que «hizo nueva la naturaleza» maldice sus propias artes (${la("devovitque suas artes")}). Para un ensayo, esta es una buena tesis: Ovidio presenta la invención humana como maravillosa y peligrosa a la vez.</p>
      `,
    cam: { target: geoAt(26.1, 37.4, 0), az: 0, el: 58, dist: 22 }, lit: 'isles', look: {}, scene: 'map',
    fig: "Hacia el mar Icario",
  },
  {
    kicker: "Proyecto", title: "El proyecto del curso", sub: "cuatro pasajes, dos puntos de control",
    body: `
      <p class="lede">El proyecto del curso es nuevo con el CED de 2025. Cada verano el programa de AP Latin publica ${P.passages} pasajes latinos auténticos que los estudiantes estudian durante el año.</p>
      <ul>
        <li><b>Los pasajes:</b> ${P.prose} en prosa y ${P.poetry} en poesía, de ${P.words[0]}–${P.words[1]} palabras cada uno, de una variedad de autores, temas y épocas. Cada uno viene con un título, una atribución, una breve introducción, el texto latino, un glosario de palabras que no están en la lista de vocabulario requerido y un comentario breve. Se entregan a los maestros a través del AP Digital Portfolio.</li>
        <li><b>Punto de control 1</b> (${P.cp1} puntos): un borrador escrito de resumen de un pasaje.</li>
        <li><b>Punto de control 2</b> (${P.cp2} puntos): un producto o presentación que interprete un pasaje, respaldado con evidencia del texto.</li>
        <li>Tu maestro califica ambos puntos de control con las rúbricas del CED; juntos valen el ${M.WEIGHT.checkpoints}% de tu calificación de AP.</li>
      </ul>
      <p>En el examen, las Free-Response Questions 4 y 5 imprimen cada una uno de los pasajes, uno en prosa y uno en poesía, tal como se dio en clase pero sin su título, atribución, introducción, glosario ni comentario. No sabrás cuáles dos serán de antemano, así que prepara los cuatro.</p>
      <p>Cómo preparar un pasaje: tradúcelo literalmente y revisa cada forma; escribe un resumen de 4–5 oraciones que cubra su principio, desarrollo y final; enumera sus ideas principales, sus puntos de vista y sus recursos estilísticos con el latín de cada uno; y aprende el contexto que da la introducción. Puedes leer la obra mayor de la que proviene, en latín o en traducción, pero no es obligatorio, y el examen no lo premia.</p>
      <p>Atlas no puede imprimir los pasajes del año (se entregan a las aulas), así que sus FRQ de práctica usan pasajes de dominio público de la misma longitud y tipo.</p>
      `,
    cam: { target: [ST.project, 2, 0], az: 0, el: 14, dist: 30 }, lit: 'passages', look: {}, scene: 'project',
    fig: "Dos en prosa, dos en poesía",
  },
  {
    kicker: "Proyecto", title: "Escribir las FRQ 4 y 5", sub: "el resumen y el ensayo corto",
    body: `
      <p class="lede">Each project FRQ is worth ${M.FRQ_PTS} points, ${M.WEIGHT.frq4}% of the score, with about 30 minutes to write: Part A, a summary, ${P.partA} points; Part B, a short essay, ${P.partB} points.</p>
      <p><b>Part A</b> (blue): “In your own words, summarize the passage in 4 to 5 complete sentences.” The four points are the CED’s rows:</p>
      <ul>${M.PART_A.map(([t, n]) => `<li>${t}: ${n} punto</li>`).join('')}</ul>
      <p>Start with one sentence that says what the whole passage is about; then cover the beginning, the middle and the end. A summary that skips the last third loses a point however good the rest is.</p>
      <p><b>Part B</b> (red): a short essay that makes a specific interpretation and supports it with Latin. The prompt is unique to the passage but always draws on one of three kinds of interpretation: a main idea or meaning; an intended effect or purpose; or the points of view in the text. The seven points:</p>
      <ul>${M.PART_B.map(([t, n]) => (n > 1 ? `<li>${t}: ${n} puntos</li>` : `<li>${t}: ${n} punto</li>`)).join('')}</ul>
      <p>Each example needs both a Latin citation (quoted from the passage) and an explanation of how it supports your interpretation: a quotation with no explanation, or an explanation with no Latin, does not earn the full two points. The last two points ask for something about the text’s <b>context</b> (its author, period, genre) or its <b>style</b> (a device, word order, meter), explained in relation to your claim.</p>
      <p>A model of the shape, on Ovid: “Ovid presents Daedalus’s invention as both a triumph and a curse. ${la("naturamque novat")} (189) … ${la("devovitque suas artes")} (234) … The repetition of ${la("Icare")} (231–233) …” Claim, Latin, why it matters; then do it again.</p>`,
    cam: { target: [ST.essay - 1, 1.6, 0], az: 0, el: 22, dist: 30 }, lit: 'partB', look: {}, scene: 'essay',
    fig: "Once puntos",
  },
];

export const PLATES = {
  flight: { text: "El vuelo desde Creta, hacia el norte entre las islas; Ícaro cae cerca de la isla que luego se llamó Icaria (8.220-235).", facts: () => [['from', "Creta"], ['falls', "el mar Icario"]] },
  isles: { text: "Las islas que nombra Ovidio: Delos y Paros quedan atrás, Samos a la izquierda, Lebintos y Calimna a la derecha.", facts: () => M.ISLES.filter(p => p.side).map(p => [p.name, p.side]) },
  line188: { text: "Metamorfosis 8.188 como fichas de palabras: verbos en rojo, el par concordante en azul.", facts: () => [['translation', M.SIGHT_EN]] },
  pair188: { text: "ignotas … artes: acusativo plural femenino, complemento de in.", facts: () => [] },
  feathers: { text: "Las plumas, puestas en orden desde la más pequeña, cada una más larga que la anterior (8.189-190).", facts: () => [['shown', String(M.FEATHERS)]] },
  thread: { text: "El hilo ata las plumas por el centro (8.193).", facts: () => [] },
  wax: { text: "La cera las ata por la base (8.193); el sol la derretirá (8.226-227).", facts: () => [] },
  panpipe: { text: "El símil: una flauta de pastor hecha de cañas de longitud desigual (8.191-192).", facts: () => [] },
  ovidMeter: { text: "Versos 8.187-189 escandidos: cada bloque es una sílaba, uno largo del doble de ancho que uno breve.", facts: () => M.ROWS.map(k => [k, M.PATTERN[k] + ' + ¯ ×']) },
  beatOvid: { text: "El compás del lector, una sílaba a la vez.", facts: () => [] },
  sea: { text: "Demasiado bajo, y la espuma cargará las plumas (8.205).", facts: () => [] },
  sun: { text: "Demasiado alto, y el sol las chamuscará (8.205).", facts: () => [] },
  middle: { text: "El camino del medio: «medio … limite curras … inter utrumque vola» (8.203-206).", facts: () => [] },
  daedalus: { text: "Dédalo vuela delante, como un ave que saca a sus crías del nido (8.213-215).", facts: () => [] },
  icarus: { text: "Ícaro deja a su guía, asciende y cae cuando la cera se derrite (8.223-230).", facts: () => [] },
  passages: { text: "Los cuatro pasajes del proyecto: dos en prosa y dos en poesía, de 100-150 palabras cada uno, publicados cada verano.", facts: () => [['prose', String(P.prose)], ['poetry', String(P.poetry)]] },
  checkpoints: { text: "Los dos puntos de control en clase, calificados por el maestro.", facts: () => [["Punto de control 1", `${P.cp1} points`], ["Punto de control 2", `${P.cp2} points`], ['weight', `${M.WEIGHT.checkpoints}%`]] },
  partA: { text: "Parte A: el resumen, 4 puntos (las filas del CED).", facts: () => M.PART_A.map(([t, n]) => [t, String(n)]) },
  partB: { text: "Parte B: el ensayo corto, 7 puntos (las filas del CED).", facts: () => M.PART_B.map(([t, n]) => [t, String(n)]) },
};
