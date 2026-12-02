// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every number comes from model.js. Every passage is public domain, copied from the archive named in the comment
// beside it (model.js for the poems); "Las medias rojas" from Por esos mundos (1914) as reprinted in the Antología abierta
// de literatura hispana (LibreTexts): https://human.libretexts.org/Bookshelves/Languages/Spanish/Spanish_Literature_Bookshelf/
// Antologia_Abierta_de_Literatura_Hispana_(Ward)/13%3A_EMILIA_PARDO_BAZAN_(1851-1921_Espana)/13.2%3A_Las_medias_rojas
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const prose = (paras, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const stanzas = (ls, n) => ls.flatMap((l, i) => i && i % n === 0 ? ['', l] : [l]);
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const [ROM, REAL, NAT] = M.PERIODS;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "La literatura romántica, realista y naturalista", sub: "la tormenta, las golondrinas y las medias rojas",
    body: `
      <p class="lede">The nineteenth century in Spanish literature runs from the Romantic cry of a poet facing a hurricane to the cool, almost clinical look of a novelist at a peasant kitchen. This unit of the course has three required works, one for each stage.</p>
      <p><b>Romanticismo</b> (Romanticism, roughly ${ROM.a}–${ROM.b}, a little earlier in the Americas than in Spain) puts the poet’s own feeling at the centre: the self, freedom, wild nature, the sublime. ${W.heredia.who} (born ${W.heredia.born}, died ${W.heredia.died}) dated ${W.heredia.what} September ${W.heredia.year}; he is often called the first Romantic poet of the Americas.</p>
      <p>${W.becquer.who} (born ${W.becquer.born}, died ${W.becquer.died}) writes later, as Romanticism fades: his <i>Rimas</i> were first printed in ${W.becquer.year}, the year after his death. They are short, intimate and musical, and they look ahead to modern poetry. Critics often call him <i>posromántico</i> (post-Romantic).</p>
      <p><b>Realismo</b> (Realism, roughly ${REAL.a}–${REAL.b}) and <b>Naturalismo</b> (Naturalism, roughly ${NAT.a}–${NAT.b}) turn from the self to society: ordinary people, observed in detail, and, in Naturalism, shaped by heredity and environment. ${W.pardo.who} (born ${W.pardo.born}, died ${W.pardo.died}) brought the debate on Naturalism to Spain with <i>La cuestión palpitante</i> (${M.CUESTION}); ${W.pardo.what} appeared in ${W.pardo.year}.</p>
      <p>The dates of movements are approximate and they overlap: a writer can be Romantic in one poem and realist in another. On the exam you are asked to <i>relacionar el texto con su período o movimiento</i>, so learn the features of each, not just the years.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 50, dist: 78 }, lit: 'works', look: {}, scene: 'map',
    fig: "Un siglo de literatura española",
  },
  {
    kicker: "2.C", title: "El Romanticismo y lo sublime", sub: "el yo, la libertad y una naturaleza que refleja el alma",
    body: `
      <p class="lede">La escritura romántica empieza con una persona que siente intensamente y dice “yo”. La naturaleza ya no es un telón de fondo sereno y ordenado; es salvaje, inmensa y llena de sentido, y hace eco de las emociones del hablante.</p>
      <p>Los rasgos que hay que reconocer en un texto romántico:</p>
      <ul>
        <li><b>El yo</b>: una voz poética en primera persona (<i>voz poética</i>) cuyas emociones son el tema.</li>
        <li><b>La naturaleza</b>: tormentas, mares, ruinas, noche. La naturaleza suele personificarse (<i>prosopopeya</i>) y refleja el estado interior del hablante.</li>
        <li><b>Lo sublime</b>: belleza mezclada con terror, un poder tan grande que abruma y eleva al espectador a la vez.</li>
        <li><b>La libertad</b>: libertad frente a las reglas, la sociedad y la forma; el rebelde, el proscrito, el exiliado.</li>
        <li><b>Exclamaciones</b> y preguntas retóricas: la emoción irrumpe en la sintaxis.</li>
      </ul>
      <p>La figura muestra el patrón en el poema de Heredia. La figura azul es la voz poética. Llega la tormenta, oscurece el sol y ahoga la tierra, y el hablante no se esconde: se eleva hacia ella. La misma idea está en la pintura que el curso empareja con este poema, <i>El caminante sobre el mar de nubes</i> de Caspar David Friedrich (hacia 1818), donde un hombre solitario está de pie en una cumbre sobre un mar de niebla.</p>
      <p>En el examen, un texto romántico suele ponerse junto a uno posterior. Pregúntate: ¿el sentimiento del hablante es el tema (romántico), o el mundo se observa desde fuera (realista)?</p>
    `,
    cam: { target: [ST.storm, 3.6, 0], az: -6, el: 10, dist: 52 }, lit: 'poeta', look: {}, scene: 'storm',
    fig: "El yo ante la tormenta",
  },
  {
    kicker: "1.C", title: "Heredia, “En una tempestad”", sub: "apóstrofe, personificación y una voz que se eleva",
    body: `
      <p class="lede">El poema sigue un huracán tropical desde su primer soplo hasta su furia total, y el sentimiento del hablante crece con él, del asombro al éxtasis y a las lágrimas de adoración.</p>
      ${poem(M.TEMPESTAD_1, "José María Heredia, “En una tempestad” (1822), primera estrofa")}
      <p>Se abre con un <b><i>apóstrofe</i></b>: el hablante se dirige directamente al huracán, “Huracán, huracán”, como a una persona que puede oír. A lo largo del poema, la <b><i>prosopopeya</i></b> convierte la tormenta en un ser: un “Gigante de los aires” con un “manto aterrador y majestoso”, cuyos brazos alcanzan “de monte a monte”. El sol también tiembla y “vela en triste vapor su faz gloriosa”.</p>
      <p>La tormenta es también el carro de Dios: “En las nubes retumba despeñado / El carro del Señor”. El toro que “llama la tempestad con sus bramidos” y las aves que “tiemblan y se esconden” muestran dos respuestas a ella: el desafío y el miedo. El hablante no elige ninguna. En la última estrofa olvida el “mundo vil y miserable” y se eleva:</p>
      ${poem(M.TEMPESTAD_8, "José María Heredia, “En una tempestad” (1822), última estrofa")}
      <p>La forma se ajusta al contenido. El poema es una <i>silva</i>, versos de siete y once sílabas (<i>heptasílabos</i> y <i>endecasílabos</i>) mezclados libremente, en párrafos de versos de longitud desigual, lo que el curso llama un <i>poema no estrófico</i>. Los versos se alargan y se quiebran como ráfagas. Las <b><i>exclamaciones</i></b> y las preguntas (“¿Al toro no miráis?”, “¿No le veis?”) meten al lector en la escena.</p>
      <p>El curso incluye el poema en los temas <i>la naturaleza y el ambiente</i>, <i>el individuo en su entorno</i> y <i>el tiempo y el espacio</i>. El ensayo de comparación de textos del examen de 2025 puso un fragmento suyo junto a “Lo fatal” de Rubén Darío, sobre el tema de la introspección.</p>
      ${essay("Heredia convierte el huracán en un “Gigante de los aires” para que el yo poético, al enfrentarse a él, descubra en la naturaleza desatada la presencia de Dios y su propia grandeza.")}
    `,
    cam: { target: [ST.storm + 1, 4.2, 0], az: 8, el: 8, dist: 42 }, lit: 'huracan', look: {}, scene: 'storm',
    fig: "El huracán y el poeta",
  },
  {
    kicker: "1.C", title: "Bécquer, Rima LIII", sub: "paralelismo, anáfora y pie quebrado",
    body: `
      <p class="lede">Un amante habla a la mujer que lo ha dejado. Todo lo demás volverá, dice: las golondrinas, la madreselva, hasta las palabras de amor. Lo que ellos compartieron, no.</p>
      ${poem(stanzas(M.RIMA, 4), "Gustavo Adolfo Bécquer, Rima LIII, <i>Rimas</i> (1871)")}
      ${listen([['A', M.RIMA.join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>La estructura es un <b><i>paralelismo</i></b> en tres pares, como los une la figura. Las estrofas 1, 3 y 5 empiezan con la misma palabra, “Volverán” (<b><i>anáfora</i></b>), y prometen que la naturaleza y el amor regresan. Las estrofas 2, 4 y 6 empiezan “Pero aquellas…” y cierran “¡no volverán!”: las golondrinas concretas que “aprendieron nuestros nombres”, el rocío “como lágrimas del día”. El último par pasa de la naturaleza a las personas: alguien puede volver a amarla, pero “¡Así no te querrán!”</p>
      <p>La métrica es el <b><i>pie quebrado</i></b>: tres versos largos y luego uno corto. Los tres primeros versos de cada estrofa son <i>endecasílabos</i> (${M.METER.long} sílabas); el cuarto es un <i>heptasílabo</i> (${M.METER.short}). Cuenta “Jugando llamarán”: ${M.SHORT_SYL.join('-')} son ${M.SHORT_SYL.length} sílabas escritas, y un verso que termina en sílaba tónica (<i>aguda</i>, “llamarán”) cuenta una más, ${M.METER.short}. El verso corto cae como un suspiro. Los versos pares comparten una <i>asonancia</i> en á (colgar, llamarán; contemplar, volverán), todos acentuados al final.</p>
      <p>Bécquer usa también el <b><i>hipérbaton</i></b> (orden de palabras invertido: “De tu jardín las tapias a escalar”), el <b><i>encabalgamiento</i></b> (“que el vuelo refrenaban / Tu hermosura y mi dicha a contemplar”) y las pausas dramáticas de “Esas… ¡no volverán!”</p>
      ${essay("El paralelismo de la Rima LIII enfrenta lo que vuelve, la naturaleza cíclica, con lo que no vuelve, el amor vivido, y así convierte la primavera en una prueba de la pérdida.")}
    `,
    cam: { target: [ST.rima, 3.4, 0], az: 0, el: 6, dist: 62 }, lit: 'pairs', look: {}, scene: 'rima',
    fig: "Lo que vuelve y lo que no",
  },
  {
    kicker: "2.E", title: "Realismo y Naturalismo", sub: "el mundo observado y las fuerzas que moldean una vida",
    body: `
      <p class="lede">After mid-century, prose takes over. The realist novelist describes ordinary life in a specific place with exact detail, as if holding up a mirror. The naturalist goes further and treats the character almost as a case study.</p>
      <ul>
        <li><b>Realismo</b>: everyday settings, middle-class and working people, careful description (<i>descripción</i>), believable dialogue, an <i>narrador omnisciente</i> (omniscient narrator) who knows and judges.</li>
        <li><b>Naturalismo</b>: influenced by Émile Zola, it shows people shaped, even trapped, by <i>la herencia</i> (heredity) and <i>el medio</i> (environment): poverty, hard labour, violence, illness. Its descriptions dwell on the harsh and the ugly.</li>
        <li><b>Regionalismo</b>: many Spanish realists set their stories in one region and let its speech in (<i>regionalismos</i>). Pardo Bazán writes about her own Galicia.</li>
      </ul>
      <p>The figure shows the naturalist’s picture of a person: a red figure in a village, pressed on by blue forces, ${M.FORCES.map(f => f.es).join(', ')}. The character still chooses, but within narrow walls.</p>
      <p>Pardo Bazán, a devout Catholic, did not accept Zola’s full determinism; in <i>La cuestión palpitante</i> (${M.CUESTION}) she defended the method of observation while keeping free will. Her stories still show how much the setting decides.</p>
      <p>For the exam (relating a text to its historical and social context): when a passage dwells on poverty, work, money and brutal detail, and its narrator watches from above, think <i>realismo</i> or <i>naturalismo</i>.</p>`,
    cam: { target: [ST.medio, 1.4, 0], az: -10, el: 30, dist: 32 }, lit: 'fuerzas', look: {}, scene: 'medio',
    fig: "Una vida dentro de sus fuerzas",
  },
  {
    kicker: "1.B", title: "Pardo Bazán, “Las medias rojas”", sub: "un símbolo, un golpe y una puerta cerrada",
    body: `
      <p class="lede">Ildara, una joven campesina gallega, planea emigrar a América. Su padre, tío Clodio, nota que lleva medias rojas y adivina de dónde salió el dinero.</p>
      ${prose(["Sin duda la leña estaba húmeda de tanto llover la semana entera, y ardía mal, soltando una humareda acre; pero el labriego no reparaba: al humo ¡bah!, estaba él bien hecho desde niño. Como Ildara se inclinase para soplar y activar la llama, observó el viejo cosa más insólita: algo de color vivo, que emergía de las remendadas y encharcadas sayas de la moza… Una pierna robusta, aprisionada en una media roja, de algodón…"],
        "Emilia Pardo Bazán, “Las medias rojas” (1914)")}
      <p>Las medias son el <b>símbolo</b> del cuento. Rojas contra el barro y el humo, representan la vanidad, la juventud, la ciudad y América: la vida más amplia que Ildara quiere. Se compraron con los cinco pesos “de señal” que le adelantó el agente de emigración (<i>el gancho</i>). Fíjate en la palabra “aprisionada”: hasta la media tiene prisionera su pierna.</p>
      <p>El padre le pega, con la rabia de un hombre que preferiría verla muerta “antes que verla marchar, dejándole a él solo”. Un golpe le desprende la retina. El final es frío y exacto: “Y nunca más el barco la recibió en sus concavidades”, porque “Los que allá vayan, han de ir sanos, válidos, y las mujeres, con sus ojos alumbrando y su dentadura completa…”</p>
      <p>Los términos del CED en juego aquí:</p>
      <ul>
        <li><b><i>Narrador omnisciente</i></b>: el narrador entra en ambas mentes, el sueño de Ildara de una tierra “donde el oro rueda por las calles” y el miedo del padre a quedarse solo, y cuenta la violencia sin comentarios.</li>
        <li><b><i>Diálogo</i></b> con <b><i>regionalismos</i></b>: “¿Qué novidá es ésa?”, “la hirmán del abade”, “no se las debo a ninguén”, palabras gallegas en el habla castellana.</li>
        <li><b><i>Ambiente</i></b> y <b><i>atmósfera</i></b>: madera húmeda, humo acre, el pote negro; <b><i>prosopopeya</i></b> en la llama “lamedora de la negra panza del pote”.</li>
        <li><b><i>Sinestesia</i></b>: tras el golpe ve “miles de puntos brillantes … sobre un negro terciopeloso”, luz y tacto mezclados.</li>
      </ul>
      <p>Sus temas en el curso son <i>la construcción del género</i> (una hija como mano de obra de su padre, el cuerpo de una mujer como su único capital) y <i>las divisiones socioeconómicas</i>.</p>
      ${essay("En “Las medias rojas”, las medias simbolizan el deseo de Ildara de escapar; el golpe del padre convierte ese símbolo de libertad en la causa de su encierro definitivo.")}
    `,
    cam: { target: [ST.medias - 1, 1.4, 0], az: 4, el: 14, dist: 38 }, lit: 'ildara', look: {}, scene: 'medias',
    fig: "Las medias rojas",
  },
  {
    kicker: "2.E", title: "Galicia y los barcos a América", sub: "el contexto detrás del cuento",
    body: `
      <p class="lede">Ildara’s dream was a common one. From the late nineteenth century into the twentieth, hundreds of thousands of Galicians emigrated to the Americas, above all to Cuba and Argentina, through the ports of Vigo and A Coruña.</p>
      <p>Galicia was a land of small rented plots, large families and little industry. Young people left, and the men and women who stayed behind worked the land alone. Agents (<i>ganchos</i>) recruited emigrants and advanced the fare against future wages. In Buenos Aires and Havana, “gallego” came to be used for any Spaniard.</p>
      <p>This is the social context the story assumes. Tío Clodio is a widower “casi imposibilitado de cultivar la tierra que llevaba en arriendo”; his daughter is his labour and his company. Her plan is not a whim but the path “tanto de su parroquia y de las parroquias circunvecinas” had taken. The narrator calls the father’s love for his land “un cariño maquinal, absurdo”: the land holds him as he holds her.</p>
      <p>The figure follows the ships out of Galicia (blue) toward Havana and Buenos Aires. One red figure stays. The emigrants had to be “sanos, válidos”; the father’s blow has made sure his daughter is not.</p>
      <p>On the exam, a question on context asks how a text “refleja” a historical or social reality. Here: rural poverty, emigration, and a patriarchal family in which a daughter cannot leave without her father’s consent until she comes of age (“Cumplida la mayor edad, libre de la autoridad paterna”).</p>`,
    cam: { target: [ST.barco, 0, 1.6], az: 0, el: 55, dist: 74 }, lit: 'rutas', look: {}, scene: 'barco',
    fig: "Fuera de Galicia",
  },
  {
    kicker: "3.A", title: "Cómo escribir la comparación de textos", sub: "un texto obligatorio, uno nuevo, un tema y un recurso en cada uno",
    body: `
      <p class="lede">La pregunta 4 del examen es el ensayo de comparación de textos: ${M.EXAM.q4Min} minutos, ${M.EXAM.q4Points} puntos (contenido y lengua, de 1 a 5 cada uno), escrito en español. Un texto está en la lista obligatoria; el otro es nuevo para ti.</p>
      <p>Supón que el enunciado dice: <i lang="es">Compara cómo se desarrolla el tema de la relación entre el individuo y la naturaleza en el fragmento de “En una tempestad” de José María Heredia y en el fragmento de “Canción del pirata” de José de Espronceda.</i></p>
      ${poem(M.PIRATA, "José de Espronceda, “Canción del pirata” (1835), el estribillo")}
      <p>Planifica en tres pasos, como los construye la figura:</p>
      <ol>
        <li><b>Un recurso en el texto 1</b> (rojo): el <i>apóstrofe</i> “¡Sublime tempestad!” hace de la tormenta una presencia a la que el hablante se dirige y a la que se une; se eleva “al trono del Señor”.</li>
        <li><b>Un recurso en el texto 2</b> (azul): la <i>anáfora</i> “Que es mi … / Que es mi …” y la lista (<i>enumeración</i>) de las posesiones del pirata: barco, libertad, fuerza, viento, mar. No posee nada más que la naturaleza y la libertad.</li>
        <li><b>La comparación</b>: ambos son románticos: el yo encuentra su verdadero hogar en la naturaleza salvaje, frente a la sociedad (“mundo vil” en Heredia; ninguna ley salvo “la fuerza y el viento” en Espronceda). La diferencia: la libertad de Heredia es éxtasis religioso; la de Espronceda es rebelión contra toda ley.</li>
      </ol>
      <p>Lo que merece la máxima nota de contenido (5): una comparación explícita, con ejemplos relevantes de ambos textos, que analice al menos un recurso en cada uno, organizada en torno a una tesis. Describir cada poema por turno sin compararlos se queda en 3.</p>
      ${essay("Tanto Heredia como Espronceda presentan a un yo romántico que se libera en la naturaleza salvaje, pero mientras el apóstrofe de Heredia lo eleva hacia Dios, la anáfora de Espronceda lo afirma como rebelde sin más ley que el viento.")}
    `,
    cam: { target: [ST.compare, 2.4, 0], az: 0, el: 6, dist: 58 }, lit: 'tema', look: {}, scene: 'compare',
    fig: "Dos textos, un tema",
  },
];

export const PLATES = {
  places: { text: "Dónde vivieron y escribieron los tres autores: el Caribe y México, Andalucía y Madrid, Galicia.", facts: () => M.WORKS.map(w => [w.who, w.place]) },
  periods: { text: "Los tres movimientos, con fechas aproximadas: se superponen, y un mismo escritor puede pertenecer a más de uno.", facts: () => M.PERIODS.map(p => [p.name, `alrededor de ${p.a}–${p.b}`]) },
  works: { text: "Las tres obras obligatorias de la unidad, por fecha de primera publicación.", facts: () => M.WORKS.map(w => [w.what, `${w.year}`]) },
  land: { text: "La tierra, las colinas, el toro que brama a la tormenta y las aves que se esconden de ella.", facts: () => [["el toro", 'defiance'], ["las aves", 'fear']] },
  sky: { text: "El sol, velado: “Luz fúnebre y sombría, / Que no es noche ni día”.", facts: s => [['light', `${Math.round(100 * (1 - 0.8 * M.stormU(M.U(s, 'storm')).dark))}%`]] },
  huracan: { text: "El huracán, interpelado y personificado: un gigante con manto y brazos, el carro de Dios en las nubes.", facts: () => [['devices', "apóstrofe, prosopopeya"], ['form', `una silva de ${M.STORM_LINES} versos`]] },
  poeta: { text: "La voz poética: no asustada sino exaltada, elevada “al trono del Señor”, llorando mientras adora.", facts: s => [['now', M.stormU(M.U(s, 'storm')).rise > 0.5 ? 'rising' : 'watching']] },
  rima: { text: "La Rima LIII en seis cuartetas: cada estrofa de “Volverán” contestada por una estrofa de “Pero aquellas”.", facts: () => [['stanzas', `${M.RIMA_SIZES.length}`], ['lines', `${M.RIMA.length}`]] },
  pairs: { text: "El paralelo: lo que vuelve (azul) y lo que no volverá (rojo), tres veces.", facts: () => [['1', 'swallows'], ['2', 'honeysuckle'], ['3', "palabras de amor"]] },
  meter: { text: "Cada estrofa: tres endecasílabos y un heptasílabo, el pie quebrado. Un final agudo cuenta una sílaba más.", facts: () => [["verso largo", `${M.METER.long}`], ["verso corto", `${M.SHORT_SYL.length} + 1 = ${M.METER.short}`], ['rhyme', "asonante en á, versos pares"]] },
  golondrinas: { text: "Las golondrinas vuelven cada primavera; “aquellas”, las que sabían los nombres de los amantes, nunca lo harán.", facts: () => [['return', `${M.SWALLOWS}`], ['gone', `${M.GONE}`]] },
  aldea: { text: "El medio, observado tal como es: el tema del realista.", facts: () => [['method', "observación, detalle"]] },
  persona: { text: "El personaje naturalista, moldeado por lo que lo presiona.", facts: () => [['free?', "dentro de límites estrechos"]] },
  fuerzas: { text: "Las fuerzas del naturalismo.", facts: () => M.FORCES.map(f => [f.es, f.name]) },
  cocina: { text: "La cocina: madera húmeda, humo acre, el pote negro. El escenario dice la pobreza.", facts: () => [['atmósfera', "humo, humedad, oscuridad"]] },
  ildara: { text: "Ildara: joven, bonita, ahorrando para el barco. Las medias rojas la delatan.", facts: s => [["las medias", `de los ${M.PESOS} pesos “de señal”`], ['now', M.mediasU(M.U(s, 'medias')).hurt > 0.5 ? "ciega de un ojo" : "planea irse"]] },
  clodio: { text: "Tío Clodio: un viudo que cultiva tierra arrendada y prefiere dejar tullida a su hija antes que quedarse solo.", facts: () => [["dice", "“¡Cluecas andan las gallinas que no ponen!”"]] },
  barco: { text: "El barco a América: solo se lleva a los sanos.", facts: () => [['condition', "“sanos, válidos”"]] },
  galicia: { text: "Galicia, el rincón noroeste de España: pequeñas granjas arrendadas y el mar hacia América.", facts: () => M.PORTS.map(q => ['port', q.name]) },
  rutas: { text: "Las rutas de los barcos de emigrantes a Cuba y Argentina.", facts: () => M.DEST.map(d => ['to', d.name]) },
  emigrantes: { text: "Los emigrantes (un dibujo, no un conteo): jóvenes que dejan las parroquias de Galicia.", facts: () => [['who', "los aptos para el trabajo"]] },
  quedada: { text: "Ildara se queda: el final del cuento, frente a toda una generación que se fue.", facts: () => [['why', "una retina desprendida"]] },
  heredia: { text: "Texto 1, obligatorio: la última estrofa de “En una tempestad”. En rojo: el apóstrofe y la elevación del hablante.", facts: () => [['device', 'apóstrofe'], ["la libertad como", "unión con Dios"]] },
  espronceda: { text: "Texto 2, que no está en la lista: el estribillo de “Canción del pirata”. En azul: la anáfora.", facts: () => [['device', "anáfora, enumeración"], ["la libertad como", 'rebellion']] },
  tema: { text: "El tema que comparten los dos textos, construido a partir de un recurso en cada uno: la comparación es el ensayo.", facts: () => [['score', `contenido 1–5 + lengua 1–5 = ${M.EXAM.q4Points}`]] },
};
