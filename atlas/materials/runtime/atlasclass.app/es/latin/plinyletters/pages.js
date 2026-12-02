// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6, ep7, ep10); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Traducción escrita para Atlas.";
const n0 = n => n.toLocaleString('en-US');
// sections a-b of a letter as a prose passage with section numbers, then an Atlas translation
const prose = (l, a, b, en) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${M.sec(l, a, b).map(x => `<sup>${x.n}</sup> ${x.text}`).join(' ')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Plinio, <i>Cartas</i> ${l}.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Plinio: fantasmas, Trajano y Calpurnia", sub: "Cartas 7.27, 10.5–7, 10.37, 10.90, 6.4 y 6.7",
    body: `
      <p class="lede">Pliny the Younger published nine books of letters to his friends, and a tenth book of letters to and from the emperor Trajan was published with them. This chapter reads the rest of his required letters: a ghost story, three pieces of government business, and two love letters.</p>
      <p>Pliny (61–c. 113 CE) was a lawyer, senator and consul. Near the end of his life Trajan sent him to govern <b>Bithynia-Pontus</b> (red on the map), on the south shore of the Black Sea, from ${M.GOVERNOR[0]} to ${M.GOVERNOR[1]} CE. From there he wrote to Trajan about everything: buildings, fires, money, Christians, and favors for his friends. Trajan answered, briefly.</p>
      <p>The letters move around the Roman world: Athens and Carthage in the ghost letter (7.27), Nicomedia and Sinope in the letters on aqueducts (10.37, 10.90), Alexandria in the letters on his doctor’s citizenship (10.5–7), and Campania, where his wife Calpurnia was recovering, in the letters to her (6.4, 6.7).</p>
      <p>As in Unit 2, read them as <b>literary</b> letters: Pliny revised and published his own correspondence. Even a request to the emperor is shaped to show its writer as loyal, careful and grateful, and a ghost story is shaped as a philosophical question to a learned friend.</p>
      <p>This is CED Unit 3. Its Reading 3.3 is a Teacher’s Choice prose reading; the first chapter of this book reads prose at sight.</p>`,
    cam: { target: geoAt(23, 38.5, 0), az: 0, el: 64, dist: 60 }, lit: 'province', look: {}, scene: 'map',
    fig: "Los lugares de las cartas",
  },
  {
    kicker: '3.1', title: "¿Existen los fantasmas? Curcio Rufo", sub: "Carta 7.27.1–4",
    body: `
      <p class="lede">Pliny writes to his friend Sura with a question: do ghosts (${la('phantasmata')}) have their own form and power, or do they take shape only from our fear?</p>
      ${prose('7.27', 1, 1, "El ocio me da la oportunidad de aprender y a ti la de enseñar. Y así querría mucho saber si piensas que los fantasmas existen y tienen forma propia y algún poder divino, o si, vacíos e irreales, toman su imagen de nuestro miedo.")}
      <p>His first evidence is a story about Curtius Rufus, a man who later rose to govern Africa. When he was still poor and unknown, walking in a colonnade at dusk, a woman’s figure appeared to him, larger and lovelier than human:</p>
      ${prose('7.27', 2, 3, "Ella dijo al aterrado que era África, anunciadora del futuro: iría a Roma y desempeñaría cargos, y hasta volvería a la misma provincia con el máximo poder, y moriría allí. Todo se cumplió.")}
      <p>The figure follows the prophecy: the towering figure (blue) and the four things she foretold (red), each fulfilled: ${la("Facta sunt omnia")}. When Curtius later fell ill in Africa, he judged the future by the past and gave up hope, though none of his people despaired.</p>
      <p>Look at the grammar of a prophecy: <b>indirect statement</b> after ${la('dixit')}, with future infinitives: ${la('iturum')} (= ${la("iturum esse")}), ${la('gesturum')}, ${la('reversurum')}, ${la('moriturum')}. Omens and portents mattered to Romans; Pliny presents them as evidence to be weighed.</p>`,
    cam: { target: [ST.africa + 1.6, 3, 0], az: 0, el: 12, dist: 51 }, lit: 'prophecy', look: {}, scene: 'africa',
    fig: "África predice su futuro",
  },
  {
    kicker: '3.1', title: "La casa encantada de Atenas", sub: "Carta 7.27.5–8",
    body: `
      <p class="lede">La segunda historia es más aterradora, dice Plinio: una casa de Atenas en la que nadie podía vivir.</p>
      ${prose('7.27', 5, 5, "Había en Atenas una casa espaciosa y amplia, pero de mala fama y funesta. En el silencio de la noche se oía un ruido de hierro y, si se atendía con más cuidado, un estrépito de cadenas, al principio más lejano, luego de cerca: pronto aparecía un espectro, un anciano consumido por la delgadez y la inmundicia, con barba larga y cabello erizado; llevaba y sacudía grilletes en las piernas y cadenas en las manos.")}
      <p>La casa se anuncia en venta o alquiler a un precio sospechosamente bajo, y el filósofo <b>Atenodoro</b> (rojo en la figura) la toma de todos modos, ${la("immo tanto magis")}, con más razón aún. Manda poner un diván en la parte delantera de la casa, pide tablillas, estilo y lámpara, envía a su gente a las habitaciones interiores y escribe, para que una mente vacía no invente temores.</p>
      ${prose('7.27', 8, 8, "Al principio, como en todas partes, el silencio de la noche; luego se golpea el hierro, se mueven las cadenas. Él no levanta los ojos, no deja el estilo, sino que fortalece su ánimo y lo cierra ante sus oídos. Entonces el estruendo crece, se acerca y se oye ya como en el umbral, ya como dentro. Mira atrás, ve y reconoce la figura que le habían descrito.")}
      <p>Fíjate en los <b>infinitivos históricos</b> (${la("concuti, moveri, tollere, remittere, offirmare, crebrescere, adventare")}): infinitivos usados como verbos principales para que la acción se precipite. Y en cómo crece el sonido: ${la("longius primo, deinde e proximo")}, ${la("iam ut in limine, iam ut intra limen")}. Plinio cuenta una historia de fantasmas como debe contarse, acercándose poco a poco.</p>`,
    cam: { target: [ST.house - 1, 1, 0], az: 0, el: 52, dist: 36 }, lit: 'athenodorus', look: {}, scene: 'house',
    fig: "Atenodoro ante sus tablillas",
  },
  {
    kicker: '3.2', title: "El fantasma muestra el camino", sub: "Carta 7.27.9–11",
    body: `
      <p class="lede">El fantasma hace señas; Atenodoro le indica con la mano que espere y sigue escribiendo. Cuando agita las cadenas sobre su cabeza, toma la lámpara y lo sigue.</p>
      ${prose('7.27', 9, 11, "Se detenía y hacía señas con el dedo como quien llama. Él, por su parte, le indica con la mano que espere un poco y se inclina de nuevo sobre su cera y su estilo. Hacía resonar las cadenas sobre la cabeza del que escribía. Mira atrás: vuelve a hacer señas como antes, y sin demora toma la lámpara y lo sigue. Iba con paso lento, como cargado de cadenas. Después de girar hacia el patio de la casa, se desvaneció de pronto y abandonó a su compañero. Abandonado, arranca hierbas y hojas y las pone en el lugar como señal. Al día siguiente acude a los magistrados y les aconseja que ordenen excavar ese lugar. Se hallan huesos metidos y enredados en cadenas, que el cuerpo, podrido por el tiempo y la tierra, había dejado desnudos y carcomidos entre las cadenas; se recogen y se sepultan a expensas públicas. Una vez debidamente sepultados los manes, la casa quedó libre de ellos.")}
      <p>La figura sigue el recorrido: el fantasma (azul) guía desde el frente de la casa hasta el patio, se desvanece y se desentierran los huesos. La historia gira en torno a una creencia romana: los muertos sin sepultura adecuada no podían descansar (${la("rite conditis manibus")}, una vez sepultados debidamente los manes). La calma de Atenodoro es la clave: un filósofo enfrenta el terror con la razón y lo resuelve.</p>
      <p>Gramática para vigilar: los <b>ablativos absolutos</b> (${la("rite conditis manibus")}); los participios que concuerdan con sus sustantivos a lo largo de la oración (${la("ossa inserta catenis et implicita")}); y los cambios entre el perfecto y el presente vívido (${la("stabat … significat … insonabat … respicit")}).</p>`,
    cam: { target: [ST.house + 0.6, 1, 0], az: 10, el: 48, dist: 39 }, lit: 'area', look: {}, scene: 'house',
    fig: "De la sala delantera al patio",
  },
  {
    kicker: '3.2', title: "Los cortes de cabello y un peligro evitado", sub: "Carta 7.27.12–16",
    body: `
      <p class="lede">Pliny ends with something he can vouch for himself: twice, in his own household, someone woke to find his hair cut in the night.</p>
      ${prose('7.27', 12, 12, "Y esto lo creo por la palabra de quienes lo afirman; lo que sí puedo afirmar a otros es esto. Tengo un liberto, no iletrado. Su hermano menor dormía en la misma cama con él. Le pareció ver a alguien sentado en el lecho, que acercaba navajas a su cabeza e incluso le cortaba el cabello de la propia coronilla. Cuando amaneció, él mismo estaba rapado alrededor de la coronilla, y los cabellos se encontraron tendidos.")}
      <p>A short time later a slave boy sleeping with the others in the pages’ quarters says two figures in white tunics came in through the windows, cut his hair and left. Nothing followed, says Pliny, except perhaps that he was not put on trial, as he would have been if Domitian, under whom this happened, had lived longer: a charge against him was found in Domitian’s desk. Since defendants let their hair grow, the cutting may have been a sign that the danger had passed.</p>
      <p>Domitian (emperor 81–96 CE) executed several senators; Pliny’s letters often look back on his reign as a time of terror. The letter ends where it began, with a request: ${la("Proinde rogo, eruditionem tuam intendas")}, “so I ask you to apply your learning,” and to argue both sides if he likes, but to come down on one, ${la("ne me suspensum incertumque dimittas")}, “so that you do not send me away doubtful and uncertain.”</p>
      <p><i>On the exam:</i> the structure of 7.27 is a good short-essay topic: a question, three stories ordered from report to personal experience, and a return to the question.</p>`,
    cam: { target: [ST.hair + 1.2, 0.8, 0], az: 0, el: 40, dist: 27 }, lit: 'hair', look: {}, scene: 'hair',
    fig: "Cabello cortado de noche",
  },
  {
    kicker: '3.4', title: "Acueductos para Nicomedia y Sinope", sub: "Cartas 10.37 y 10.90",
    body: `
      <p class="lede">As governor, Pliny found cities wasting money on public works. Nicomedia, his capital, had paid for two aqueducts and had no water.</p>
      ${prose('10.37', 1, 2, "En un acueducto, mi señor, los nicomedienses gastaron 3,318,000 sestercios; quedó inacabado y hasta derribado; otra vez se pagaron 200,000 por otro acueducto. Este también fue abandonado, y hace falta un nuevo gasto para que tengan agua quienes malgastaron tanto dinero. Yo mismo llegué a un manantial purísimo del que parece que debe conducirse el agua, como se intentó al principio, con una obra de arcos, para que no llegue solo a las partes llanas y bajas de la ciudad. Quedan todavía poquísimos arcos: algunos pueden levantarse también con piedra escuadrada sacada de la obra anterior; alguna parte, a mi parecer, habrá que hacerla de ladrillo, pues es más fácil y más barato.")}
      <p>The figure builds Pliny’s plan: water from a spring on high ground, carried on arches (${la("arcuato opere")}) so it can reach the high parts of the city. ${M.STANDING} arches still stand in squared stone; the rest rise again in brick (red), ${la("et facilius et vilius")}. Read the sums as editors read Pliny’s barred numerals: ${n0(M.NICO.first)} sesterces and ${n0(M.NICO.second)} more, ${n0(M.NICO_TOTAL)} in all, for nothing. He asks Trajan to send an ${la('aquilex')} (water engineer) or an ${la('architectus')} so it doesn’t happen again, and closes with flattery: the work’s usefulness and beauty would be worthy of Trajan’s age (Trajan’s building programs).</p>
      ${prose('10.90', 1, 2, "A los sinopenses, mi señor, les falta agua; parece que puede conducirse agua buena y abundante desde el decimosexto miliario. Sin embargo, justo desde el nacimiento hay un lugar de poco más de mil pasos de largo que es sospechoso y blando, que entretanto he mandado explorar con un gasto modesto, para ver si puede recibir y sostener la obra. El dinero reunido por nuestro cuidado no faltará, si tú, mi señor, concedes este tipo de obra a la salud y al deleite de una colonia muy sedienta.")}
      <p>The numbers: water from the ${M.SINOPE_MILES}th milestone, ${M.SINOPE_MILES} Roman miles (a mile is ${n0(M.MILE_PACES)} paces, a pace ${M.PACE_FT} Roman feet), and a stretch of soft ground of a little over ${n0(M.SOFT_PACES)} paces. Pliny is careful: he tests the ground ${la("modico impendio")}, at small cost, before asking. Compare the tone of the two letters: Nicomedia’s waste is criticized; Sinope is ${la("valde sitientis coloniae")}, a very thirsty colony.</p>`,
    cam: { target: [ST.aqueduct - 1, 3, 0], az: -14, el: 14, dist: 51 }, lit: 'arches', look: {}, scene: 'aqueduct',
    fig: "Arcos de piedra y ladrillo",
  },
  {
    kicker: '3.5', title: "Ciudadanía para el médico de Plinio", sub: "Cartas 10.5, 10.6 y 10.7",
    body: `
      <p class="lede">Pliny asks Trajan to make his doctor a Roman citizen, discovers he has done it in the wrong order, and asks again.</p>
      ${prose('10.5', 1, 2, "El año pasado, mi señor, aquejado de una enfermedad gravísima hasta el peligro de mi vida, tomé a un médico; por su cuidado y atención solo puedo devolver un agradecimiento igual por el favor de tu indulgencia. Por eso te ruego que le des la ciudadanía romana. Pues es de condición extranjera, liberado por una extranjera. Se llama Harpocras; su patrona fue Termutis, hija de Teón, que murió hace tiempo.")}
      <p>Trajan grants it. Then the problem (10.6): when Pliny sent Harpocras’s age and property, experts told him that, as an <b>Egyptian</b>, Harpocras should first have received <b>Alexandrian citizenship</b>, and only then Roman. Pliny admits his ignorance (he thought there was no difference between Egyptians and other foreigners) and asks for both. Trajan replies (10.7):</p>
      ${prose('10.7', 1, 1, "He decidido, siguiendo la práctica de los emperadores, no dar a la ligera la ciudadanía alejandrina. Pero como ya has obtenido la ciudadanía romana para Harpocras, tu médico, no me atrevo a rechazar también esta petición tuya. Tendrás que hacerme saber de qué distrito procede, para que te envíe una carta para mi amigo Pompeyo Planta, prefecto de Egipto.")}
      <p>The figure shows the steps: a freedman of a foreign (non-citizen) patroness, then Alexandrian citizen (blue), then Roman citizen (red). Citizenship brought rights: a legal trial, the vote, office for men. Manumission could lead to it; most enslaved people were never freed. The letters are also a picture of <b>patronage</b>: Pliny repays his doctor with the emperor’s favor, and Trajan grants what Pliny asks because it is Pliny who asks.</p>`,
    cam: { target: [ST.ladder, 2, 0], az: -10, el: 14, dist: 39 }, lit: 'steps', look: {}, scene: 'ladder',
    fig: "Primero alejandrino, luego romano",
  },
  {
    kicker: '3.6', title: "Cartas a Calpurnia", sub: "Cartas 6.4 y 6.7",
    body: `
      <p class="lede">Pliny’s wife Calpurnia, much younger than he, has gone to Campania to recover from an illness. He cannot go with her.</p>
      ${prose('6.4', 4, 5, "Pero ahora el pensar tanto en tu ausencia como en tu enfermedad me aterra con una angustia incierta y variada. Lo temo todo, lo imagino todo, y, como es propio de los que tienen miedo, invento justo lo que más aborrezco. Por eso te ruego con más insistencia que atiendas a mi miedo con una o incluso dos cartas cada día. Pues estaré más tranquilo mientras leo, y en cuanto haya leído volveré a tener miedo.")}
      <p>Look at the style of feeling: the <b>parallelism</b> and <b>anaphora</b> of ${la("Vereor omnia, imaginor omnia")}; the paradox that ends the letter, calm only while reading, afraid again once he has read (${la("Ero enim securior dum lego, statimque timebo cum legero")}), with the future perfect ${la('legero')}.</p>
      ${prose('6.7', 1, 3, "Escribes que mi ausencia te afecta no poco y que tienes un solo consuelo, que en mi lugar tienes mis libros, y a menudo hasta los pones en mi sitio. Me alegra que nos eches de menos, me alegra que descanses en estos consuelos; yo, a mi vez, leo y releo tus cartas y las tomo en las manos una y otra vez como si fueran nuevas. Pero con más fuerza me enciende el anhelo de ti: pues si las cartas de alguien tienen tanta dulzura, ¡cuánto encanto hay en su conversación! Sin embargo, escribe tan a menudo como puedas, aunque esto me deleite hasta atormentarme.")}
      <p>In the figure, letters cross between them, red from Pliny and blue from Calpurnia: he asks for up to ${M.PER_DAY} a day. In 6.7 she holds his books (${la("libellos meos")}) in his place. Notice the tender diminutive ${la('corpusculo')} (6.4.2) and the closing paradox ${la("ita me delectet ut torqueat")}, a <b>result clause</b>: it delights him so much that it torments him.</p>
      <p>These are also published letters, and they show Pliny as a devoted husband, an ideal Roman marriage of affection. The CED asks you to think about Roman women’s lives here: what do we learn about Calpurnia only through what he says?</p>`,
    cam: { target: [ST.letters, 2.4, 0], az: 0, el: 14, dist: 45 }, lit: 'epistulae', look: {}, scene: 'letters',
    fig: "Cartas que se cruzan",
  },
];

export const PLATES = {
  province: { text: "Bitinia-Ponto, la provincia de Plinio en la costa sur del Mar Negro, hoy en Turquía.", facts: () => [['governor', `${M.GOVERNOR[0]}-${M.GOVERNOR[1]} d. C.`]] },
  places: { text: "Los lugares de las cartas: Roma (Trajano), Nicomedia y Sinope (acueductos), Atenas y Cartago (7.27), Alejandría (Harpocras).", facts: () => M.PLACES.map(p => [p.name, p.role]) },
  curtius: { text: "Curcio Rufo, pobre y desconocido cuando apareció la figura, más tarde gobernador de África.", facts: () => [] },
  africa: { text: "La figura: “Africam se futurorum praenuntiam dixit”, dijo que era África, anunciadora del futuro.", facts: () => [] },
  prophecy: { text: "Lo que predijo, cada cosa cumplida a su vez: “Facta sunt omnia.”", facts: () => M.PROPHECY.map((p, k) => [String(k + 1), p]) },
  house: { text: "La casa de Atenas, en planta: habitaciones alrededor de un patio.", facts: () => [] },
  area: { text: "El patio donde se desvaneció el fantasma y se hallaron los huesos.", facts: () => [] },
  athenodorus: { text: "El filósofo Atenodoro, que escribe para que su mente no invente temores (7.27.7).", facts: () => [] },
  ghost: { text: "El idolon: un anciano encadenado, que hace señas con el dedo.", facts: () => [['beckons', String(M.BECKONS)]] },
  sleepers: { text: "El hermano del liberto y el esclavo joven, cada uno rapado de noche (7.27.12-13).", facts: () => [] },
  hair: { text: "El cabello cortado, hallado al amanecer (7.27.12-13).", facts: () => [] },
  scrinium: { text: "El escritorio de Domiciano, donde se encontró una acusación contra Plinio (7.27.14).", facts: () => [] },
  spring: { text: "El manantial puro, lo bastante alto para que el agua llegue a la ciudad alta.", facts: () => [] },
  arches: { text: "Los arcos: unos pocos aún en pie en piedra escuadrada, el resto por construir en ladrillo, más fácil y más barato (10.37.2).", facts: () => [['standing', String(M.STANDING)], ['spent', `${n0(M.NICO_TOTAL)} sesterces`]] },
  channel: { text: "El canal sobre los arcos lleva el agua.", facts: () => [["Sinope", `${M.SINOPE_MILES} miles`]] },
  steps: { text: "El camino de Harpocras: liberado por una extranjera, luego alejandrino, luego ciudadano romano.", facts: () => M.STEPS.map(t => [t.note, t.name]) },
  harpocras: { text: "Harpocras, el médico de Plinio (iatraliptes), un liberto egipcio.", facts: () => [] },
  pliny: { text: "Plinio, retenido en Roma por su trabajo.", facts: () => [] },
  calpurnia: { text: "Calpurnia, recuperándose en Campania.", facts: () => [] },
  epistulae: { text: "Cartas que se cruzan: él pide una o incluso dos al día (6.4.5).", facts: () => [["un día", `hasta ${M.PER_DAY}`]] },
  libelli: { text: "Sus libros, que ella tiene en su lugar (6.7.1).", facts: () => [] },
};
