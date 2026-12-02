// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const hickN = s => Math.round(M.hickN(M.U(s, 'hick')));
const sessions = s => M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages'));

export const PAGES = [
  {
    kicker: "Capítulo 13", title: "Aprendizaje motor", sub: "habilidad y capacidad",
    body: `
      <p class="lede">El aprendizaje motor es el cambio relativamente permanente en la capacidad de realizar una destreza que viene de la práctica y la experiencia. Empieza por distinguir las destrezas de las habilidades básicas en las que se apoyan.</p>
      <ul>
        <li>Una <b>habilidad básica</b> es un rasgo heredado y bastante estable que sustenta el desempeño: coordinación, equilibrio, tiempo de reacción, potencia, flexibilidad, destreza manual. Las habilidades básicas quedan en gran parte fijadas en la adolescencia.</li>
        <li>Una <b>destreza</b> se aprende: un movimiento hecho con un objetivo, con la mayor eficiencia y el menor tiempo y energía. El desempeño hábil es consistente, fluido, controlado y adaptable.</li>
      </ul>
      <p>Cada destreza se apoya en varias habilidades básicas. En la figura, cada destreza ilumina las habilidades que necesita:</p>
      ${tbl(['skill', "capacidades en las que se apoya"], M.SKILLS.map(s => [s.name, s.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]))}
      <p>Dos personas con la misma práctica pueden llegar a niveles distintos, porque sus habilidades básicas son diferentes; y una persona con mucha habilidad básica aun así tiene que aprender la destreza. Los programas de identificación de talentos evalúan las habilidades básicas en atletas jóvenes para adivinar qué deportes les convienen.</p>
      <p>Las destrezas pueden ser <b>motoras</b> (movimiento), <b>perceptivas</b> (leer la jugada), <b>cognitivas</b> (decidir la táctica) o, lo más común en el deporte, <b>perceptivo-motoras</b>: las tres a la vez.</p>`,
    cam: { target: [ST.ability - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'skill0', look: {}, scene: 'ability',
    fig: "Las capacidades sustentan las habilidades",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Clasificar las habilidades", sub: "cuatro continuos",
    body: `
      <p class="lede">Las destrezas se clasifican en continuos, líneas entre dos extremos, y no en casillas, porque la mayoría cae en algún punto intermedio. El lugar donde se ubica una destreza le dice al entrenador cómo enseñarla.</p>
      ${tbl(['continuum', "de … a", "lo que mide"], M.CONTINUA.map(c => [c.name, `${c.ends[0]}${c.mid ? ` – ${c.mid}` : ''} – ${c.ends[1]}`, c.is]))}
      <ul>
        <li><b>Abierta–cerrada</b>: una destreza abierta se hace en un entorno cambiante y debe adaptarse (un pase en un partido); una cerrada, en uno estable, igual cada vez (un tiro libre).</li>
        <li><b>Discreta–serial–continua</b>: las destrezas discretas tienen un inicio y un final claros (una patada); las seriales son una cadena de destrezas discretas (un triple salto, una rutina de gimnasia); las continuas no tienen inicio ni final claros (correr, nadar).</li>
        <li><b>Global–fina</b>: grandes grupos musculares (una carrera de velocidad) o movimientos pequeños y precisos (un tiro de dardos).</li>
        <li><b>De ritmo externo–de ritmo propio</b>: el entorno marca el ritmo (devolver un saque) o lo marca el ejecutante (sacar).</li>
      </ul>
      <p>La figura coloca seis destrezas por turno en los cuatro continuos. Las destrezas abiertas y de ritmo externo se prestan a la práctica variable y a ejercicios de toma de decisiones; las cerradas y de ritmo propio, a repetir una técnica fija.</p>`,
    cam: { target: [ST.classify, 5.0, 0], az: -6, el: 8, dist: 56 }, lit: 'marker', look: {}, scene: 'classify',
    fig: "Habilidades en cuatro continuos",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "El modelo de procesamiento de la información", sub: "entrada, decisión, salida, retroalimentación",
    body: `
      <p class="lede">Los modelos de procesamiento de la información tratan al ejecutante como una computadora: entra información, se procesa y sale un movimiento. El modelo explica por qué las decisiones llevan tiempo y cómo surgen los errores.</p>
      ${tbl(['stage', "qué ocurre"], M.IPM.map(x => [x.name, x.is]))}
      <p>La <b>presentación</b> es todo lo que el ejecutante podría percibir. La <b>percepción</b> tiene tres pasos: detección, comparación con la experiencia pasada en la memoria y reconocimiento (DCR). La <b>atención selectiva</b> filtra lo irrelevante para que la capacidad limitada de la memoria a corto plazo no se sobrecargue.</p>
      <p>En la <b>toma de decisiones</b>, el ejecutante elige una respuesta y recupera de la memoria a largo plazo su <b>programa motor</b>, un conjunto almacenado de instrucciones de movimiento. La <b>salida</b> envía el programa a los músculos. La <b>retroalimentación</b> devuelve entonces información sobre el movimiento, que se usa para corregir el siguiente intento.</p>
      <p>El modelo es una simplificación: trata el procesamiento como una serie de etapas separadas, mientras que los ejecutantes expertos anticipan, superponen etapas y toman algunas decisiones antes de que aparezca el estímulo.</p>`,
    cam: { target: [ST.ipm, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'decision', look: {}, scene: 'ipm',
    fig: "Procesamiento de la información",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Tiempo de reacción y ley de Hick", sub: "tiempo de reacción simple y de elección",
    body: `
      <p class="lede">El tiempo de reacción es el tiempo desde el comienzo de un estímulo hasta el inicio de la respuesta. Es la etapa de toma de decisiones hecha medible.</p>
      <ul>
        <li><b>Tiempo de reacción simple</b>: un estímulo, una respuesta (un velocista y el disparo de salida).</li>
        <li><b>Tiempo de reacción de elección</b>: varios estímulos posibles, cada uno con su propia respuesta (un portero frente a un penalti).</li>
        <li><b>Tiempo de respuesta</b> = tiempo de reacción + tiempo de movimiento. Con un tiempo de reacción de ${f(M.rt(1), 2)} s y un tiempo de movimiento de ${M.MOVE} s, el tiempo de respuesta es de ${f(M.rt(1) + M.MOVE, 2)} s.</li>
      </ul>
      <p><b>La ley de Hick</b>: el tiempo de reacción de elección crece con el logaritmo del número de opciones <i>N</i>, porque cada duplicación añade un «bit» de información por procesar:</p>
      <div class="eq">${tex(String.raw`\text{RT} = a + b \log_2 N \qquad (a = ${M.HICK.a}\ \text{s},\ b = ${M.HICK.b}\ \text{s per bit, hypothetical})`)}</div>
      ${tbl(["opciones N", "log₂N (bits)", "tiempo de reacción (s)"], M.NS.map(n => [n, Math.log2(n), f(M.rt(n), 2)]))}
      <p>Graficada contra <i>N</i>, la curva se aplana; contra log₂<i>N</i> es una recta. Un jugador con muchas opciones disimula cuál viene, así que la reacción del rival es más lenta. Una prueba de campo sencilla es la <b>caída de la regla</b>: una regla que cae ${f(100 * M.RULER.d)} cm antes de ser atrapada tardó √(2 × ${M.RULER.d} / ${M.RULER.g}) = ${f(M.RULER_T, 3)} s.</p>
      <p>Un segundo estímulo que llega muy poco después del primero (un desvío, una finta) se procesa solo cuando el primero ya terminó: el <b>periodo refractario psicológico</b>, la base de una finta exitosa.</p>`,
    cam: { target: [ST.hick, 4.0, 0], az: -6, el: 8, dist: 58 }, lit: 'hick', look: {}, scene: 'hick',
    fig: "Ley de Hick",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Memoria", sub: "almacén sensorial, memoria a corto plazo y a largo plazo",
    body: `
      <p class="lede">La memoria es donde se interpreta la presentación y donde se guardan los programas motores. El modelo multialmacén la divide en tres almacenes, unidos por la atención y el ensayo.</p>
      ${tbl(['store', 'capacity', 'duration'], M.STORES.map(x => [x.name, x.holds, x.lasts]))}
      <ul>
        <li>El <b>almacén sensorial</b> retiene brevemente todo lo que captan los sentidos; casi todo se desvanece de inmediato.</li>
        <li>La <b>atención selectiva</b> pasa los pocos elementos relevantes a la <b>memoria a corto plazo</b>, la «memoria de trabajo» donde se toman las decisiones. Retiene unos ${M.STM_ITEMS} ± 2 elementos durante unos 20–30 segundos; el <b>agrupamiento</b> (juntar varios elementos como uno solo, como una jugada ensayada) amplía esa capacidad.</li>
        <li>El <b>ensayo</b> (la práctica) pasa la información a la <b>memoria a largo plazo</b>, que guarda los programas motores aprendidos y las experiencias pasadas. Las destrezas bien aprendidas son difíciles de olvidar: puedes andar en bicicleta después de años.</li>
      </ul>
      <p>En la figura, la mayoría de los elementos se desvanecen en el almacén sensorial; unos pocos pasan el filtro de la atención, algunos se ensayan y se pierden, y unos cuantos llegan a la memoria a largo plazo, de donde se recuperan (azul) cuando hacen falta. Los entrenadores ayudan al almacenamiento con instrucciones cortas, vinculando las destrezas nuevas con las que ya se conocen, haciendo significativa la práctica y premiando los logros.</p>`,
    cam: { target: [ST.memory, 5.0, 0], az: -6, el: 8, dist: 58 }, lit: 'stm', look: {}, scene: 'memory',
    fig: "Tres almacenes de memoria",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Etapas del aprendizaje", sub: "cognitiva, asociativa, autónoma",
    body: `
      <p class="lede">Fitts y Posner describieron tres etapas por las que pasa quien aprende. Son fases de un continuo, no pasos con límites claros.</p>
      ${tbl(['stage', "cómo se ve"], M.STAGES.map(x => [x.name, x.is]))}
      <p>La figura sigue a una jugadora de dardos hipotética: a medida que avanza la práctica, la dispersión de sus dardos se reduce (un ${M.STAGES.map(x => `${f(x.sd, 1)} cm`).join(', then ')} ilustrativo) y su desempeño sube a lo largo de una curva de aprendizaje que al principio es empinada y luego se estabiliza.</p>
      <ul>
        <li><b>Cognitiva</b>: quien aprende intenta entender la tarea. Los entrenadores usan demostraciones, instrucciones sencillas y mucha retroalimentación positiva y extrínseca.</li>
        <li><b>Asociativa</b>: el programa motor se está formando. Quien aprende practica, empieza a sentir los errores (retroalimentación intrínseca) y a corregirlos. Muchos nunca salen de esta etapa.</li>
        <li><b>Autónoma</b>: la destreza es automática. La atención queda libre para la táctica y el entorno; el desempeño se mantiene bajo presión. La retroalimentación pasa a ser conocimiento del desempeño, de detalle fino.</li>
      </ul>
      <p>Un ejecutante autónomo que cambia de técnica puede retroceder a una etapa anterior mientras aprende el nuevo patrón.</p>`,
    cam: { target: [ST.stages - 1, 4.4, 0], az: -6, el: 8, dist: 54 }, lit: 'darts', look: {}, scene: 'stages',
    fig: "Etapas del aprendizaje",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Tipos de práctica", sub: "masiva y distribuida, fija y variable, global y parcial",
    body: `
      <p class="lede">La forma de organizar la práctica cambia qué tan bien se aprende una destreza. El tipo adecuado depende de la destreza, de quien aprende y de la etapa del aprendizaje.</p>
      ${tbl(['practice', "qué es", "lo mejor para"], M.PRACTICE.map(p => [p.name, p.is, p.when]))}
      <p>La figura presenta tres planes para una sesión. Masiva: ${M.MASSED.work} minutos seguidos. Distribuida: ${M.DIST.blocks} bloques de ${M.DIST.work} minutos con descansos de ${M.DIST.rest} minutos (trabajo:descanso ${f(M.WORK_REST)}:1), los mismos ${M.DIST.blocks * M.DIST.work} minutos de práctica repartidos en ${M.total(M.DIST)} minutos. Los descansos permiten recuperarse y ensayar mentalmente, y la fatiga es menor, así que la práctica distribuida suele convenir a los principiantes y a las destrezas agotadoras.</p>
      <p><b>Global–parcial–global</b>: quien aprende prueba la destreza completa, practica sola la parte débil (aquí el lanzamiento de la pelota en un saque de tenis) y luego la vuelve a integrar en el conjunto. La práctica <b>parcial progresiva</b> (encadenamiento) añade las partes una por una.</p>
      <p>La <b>práctica variable</b> construye <b>esquemas</b>: reglas generales que permiten al ejecutante adaptar un movimiento a situaciones nuevas, esenciales para las destrezas abiertas. La práctica mental (imaginación) se suma a la práctica física, sobre todo en ejecutantes con experiencia.</p>`,
    cam: { target: [ST.practice, 5.0, 0], az: -6, el: 8, dist: 54 }, lit: 'distributed', look: {}, scene: 'practice',
    fig: "Tres planes de práctica",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Transferencia", sub: "cómo el aprendizaje de una habilidad afecta a otra",
    body: `
      <p class="lede">La transferencia es el efecto que tiene aprender o realizar una destreza sobre otra. Los entrenadores la usan para acelerar el aprendizaje y evitar hábitos que estorban.</p>
      ${tbl(['transfer', 'example'], M.TRANSFER.map(t => [t.name, t.is]))}
      <p>Las curvas ilustrativas muestran el aprendizaje de una destreza nueva B: con transferencia positiva, quien aprende empieza más arriba y mejora más rápido; con transferencia negativa, el viejo hábito al principio hace bajar el desempeño, aunque se supera con la práctica.</p>
      <p>Otros tipos:</p>
      <ul>
        <li><b>Bilateral</b>: de una extremidad a la otra (aprender a driblar con la mano más débil es más rápido después de la más fuerte).</li>
        <li><b>Proactiva</b> (una destreza anterior afecta a una posterior) y <b>retroactiva</b> (una destreza nueva afecta a una aprendida antes).</li>
        <li><b>De etapa a etapa</b>: de los ejercicios de práctica al juego completo; los ejercicios deben parecerse lo más posible al juego.</li>
      </ul>
      <p>La transferencia positiva es más probable cuando las destrezas comparten elementos (movimientos, señales y decisiones parecidos) y cuando el entrenador señala la similitud. La transferencia negativa es más probable cuando el estímulo es parecido pero la respuesta es distinta.</p>`,
    cam: { target: [ST.transfer, 4.4, 0], az: -6, el: 8, dist: 50 }, lit: 'tpos', look: {}, scene: 'transfer',
    fig: "Transferencia a una habilidad nueva",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Retroalimentación", sub: "intrínseca y extrínseca; conocimiento de los resultados y del desempeño",
    body: `
      <p class="lede">La retroalimentación es la información sobre un movimiento que el ejecutante usa para cambiar el siguiente. Es lo que convierte la práctica en aprendizaje.</p>
      ${tbl(['type', "qué es"], M.FEEDBACK.map(x => [x.name, x.is]))}
      <p>En la figura, un golfista hace un putt desde ${M.PUTT.dist} m y la bola se queda ${f(100 * M.PUTT.short)} cm corta. «${f(100 * M.PUTT.short)} cm corta» es el <b>conocimiento de los resultados</b> (CR): dice qué pasó, pero no por qué. «La cara estaba ${M.PUTT.face}° abierta en el impacto» es el <b>conocimiento del desempeño</b> (CD): dice qué cambiar en el movimiento.</p>
      <ul>
        <li>Los principiantes (etapa cognitiva) necesitan retroalimentación sencilla, positiva y extrínseca, y CR; demasiada información a la vez los sobrecarga.</li>
        <li>Los expertos usan la retroalimentación intrínseca (cinestesia: <i>sienten</i> el error) y un CD detallado, a menudo con video.</li>
        <li>La retroalimentación dada después de cada intento puede crear dependencia; reducirla poco a poco (retroalimentación decreciente) ayuda a que quien aprende confíe en sus propios sentidos.</li>
      </ul>
      <p>Una buena retroalimentación es exacta, específica, se da poco después del movimiento y se limita a uno o dos puntos.</p>`,
    cam: { target: [ST.feedback, 3.0, 0], az: -8, el: 12, dist: 48 }, lit: 'kp', look: {}, scene: 'feedback',
    fig: "Retroalimentación sobre un putt",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Curvas de aprendizaje", sub: "formas de mejora, y mesetas",
    body: `
      <p class="lede">Una curva de aprendizaje grafica el desempeño contra la práctica. Su forma dice algo de la destreza, de quien aprende y de la práctica.</p>
      ${tbl(['curve', "qué muestra"], M.CURVES.map(c => [c.name, c.is]))}
      <p>La figura ilumina cada forma por turno (ilustrativo). Las curvas de aprendices reales son irregulares; estas están suavizadas.</p>
      <p>Una <b>meseta</b> es un periodo sin mejora. Entre sus causas están la fatiga, el aburrimiento, la falta de motivación, haber llegado al límite de una habilidad básica, una mala instrucción o un cambio de técnica que se está consolidando. Los entrenadores rompen las mesetas variando la práctica, fijando nuevas metas, descansando y dando retroalimentación nueva.</p>
      <p>El desempeño no es lo mismo que el aprendizaje. Una curva muestra el desempeño del día, que puede bajar por la fatiga o la ansiedad aunque el aprendizaje continúe; el aprendizaje se juzga por la <b>retención</b> (después de una pausa) y la <b>transferencia</b> a situaciones nuevas.</p>`,
    cam: { target: [ST.curves, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'neg', look: {}, scene: 'curves',
    fig: "Curvas de aprendizaje",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "Atención selectiva", sub: "filtrar lo que se muestra",
    body: `
      <p class="lede">La presentación contiene mucho más de lo que un ejecutante puede procesar. La atención selectiva elige las señales relevantes e ignora el resto, así que la capacidad limitada de la memoria a corto plazo se gasta en lo que importa.</p>
      <p>En la figura, un tenista que recibe el saque deja pasar ${M.CUES.filter(c => c.on).map(c => c.name).join(', ')} (rojo) y filtra ${M.CUES.filter(c => !c.on).map(c => c.name).join(', ')}.</p>
      <ul>
        <li>Una buena atención selectiva acelera el tiempo de reacción, porque menos estímulos compiten por ser procesados, y reduce la probabilidad de distraerse.</li>
        <li>Los expertos saben <i>qué</i> señales predicen lo que va a pasar (el lanzamiento de la pelota del sacador, las caderas de quien cobra un penalti), así que atienden a menos señales y más tempranas, y pueden anticiparse.</li>
        <li>La atención mejora con la práctica, haciendo que las señales destaquen (una pelota brillante), con entrenadores que nombran las señales que hay que vigilar y manteniendo el nivel adecuado de activación: si es demasiado alto, la atención se estrecha tanto que se pierden señales relevantes.</li>
      </ul>`,
    cam: { target: [ST.selective, 5.6, 0], az: -6, el: 8, dist: 56 }, lit: 'filter', look: {}, scene: 'selective',
    fig: "Atención selectiva",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "Estilos de atención: Nideffer", sub: "amplia o estrecha, interna o externa",
    body: `
      <p class="lede">Nideffer describió la atención en dos dimensiones: su <b>amplitud</b> (amplia, que abarca muchas señales; estrecha, una o dos) y su <b>dirección</b> (externa, hacia el entorno; interna, hacia los propios pensamientos y sensaciones). Juntas dan cuatro estilos.</p>
      ${tbl(['style', 'example'], M.NIDEFFER.map(n => [n.name, n.ex]))}
      <p>Ningún estilo es el mejor: los ejecutantes deben <b>alternar</b> entre ellos según lo pida la situación. Un golfista usa el estilo amplio externo para leer el viento y el green, el amplio interno para planear el golpe, el estrecho interno para ensayar y calmarse, y el estrecho externo para golpear la bola. El reflector de la figura recorre los cuatro en una secuencia así.</p>
      <p>Los errores vienen de estar en el estilo equivocado o de quedarse atascado en uno. Con una activación alta, la atención tiende a estrecharse y a volverse hacia adentro, así que un jugador bajo presión puede no ver a un compañero libre. El entrenamiento incluye ejercicios para cambiar la atención, rutinas que activan cada estilo y las técnicas de relajación e imaginación del capítulo de psicología.</p>`,
    cam: { target: [ST.nideffer, 5.4, 0], az: -6, el: 8, dist: 50 }, lit: 'spot', look: {}, scene: 'nideffer',
    fig: "Los estilos de atención de Nideffer",
  },
];

const store = x => ({ text: `${x.name}: retiene ${x.holds}; dura ${x.lasts}.`, facts: () => [['capacity', x.holds], ['duration', x.lasts]] });
export const PLATES = {
  abilities: { text: "Habilidades básicas: rasgos heredados y estables sobre los que se construyen las destrezas.", facts: () => [['examples', `${M.ABILITIES.length} shown`]] },
  ...Object.fromEntries(M.SKILLS.map((sk, i) => [`skill${i}`, { text: `${sk.name}: una destreza aprendida.`, facts: () => [["se apoya en", sk.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]] }])),
  rails: { text: "Cuatro continuos: entorno, continuidad, músculos, ritmo.", facts: () => M.CONTINUA.map(c => [c.name.toLowerCase(), `${c.ends[0]} to ${c.ends[1]}`]) },
  marker: { text: "Dónde se ubica la habilidad en cada continuo.", facts: s => { const sk = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return M.CONTINUA.map((c, i) => [c.name.toLowerCase(), sk.at[i] < 0.5 ? c.ends[0] : c.ends[1]]); } },
  ...Object.fromEntries(M.IPM.slice(0, 5).map(x => [x.key, { text: `${x.name}: ${x.is}.`, facts: () => [['stage', x.name]] }])),
  memorybox: { text: "Memoria: se consulta la memoria a largo plazo durante la percepción y la toma de decisiones.", facts: () => [['holds', "programas motores, experiencia previa"]] },
  flow: { text: "La información que pasa por las etapas.", facts: () => [['order', "entrada → percepción → decisión → salida → retroalimentación"]] },
  lamps: { text: "Una prueba de tiempo de reacción de elección: se enciende una de N luces.", facts: s => [["opciones ahora", hickN(s)]] },
  hick: { text: "Ley de Hick: TR = a + b log₂N.", facts: s => [['N', hickN(s)], ["tiempo de reacción", `${f(M.rt(hickN(s)), 2)} s`]] },
  bits: { text: "Tiempo de reacción contra bits de información: una recta.", facts: () => [['slope', `${M.HICK.b} s por bit`], ['intercept', `${M.HICK.a} s`]] },
  sensory: store(M.STORES[0]), stm: store(M.STORES[1]), ltm: store(M.STORES[2]),
  attention: { text: "Atención selectiva: un filtro entre el almacén sensorial y la memoria a corto plazo.", facts: () => [['passes', "los pocos elementos relevantes"]] },
  rehearsal: { text: "El ensayo (la práctica) guarda la información en la memoria a largo plazo; la recuperación la trae de vuelta.", facts: () => [["ayudada por", "repetición, significado, agrupación"]] },
  dartboard: { text: "El tablero de dardos.", facts: () => [["dardos mostrados", M.DARTS]] },
  darts: { text: "Los últimos doce dardos: su dispersión se reduce con la práctica (ilustrativo).", facts: s => [['stage', M.STAGES[M.stageOf(sessions(s))].name]] },
  stage: { text: "La curva de aprendizaje, con las tres etapas sombreadas.", facts: s => [['sessions', f(sessions(s))], ['performance', `${f(100 * M.perfAt(sessions(s)))}% del máximo`]] },
  massed: { text: "Práctica masiva: sin descanso.", facts: () => [['plan', `${M.MASSED.work} min`]] },
  distributed: { text: "Práctica distribuida: el trabajo interrumpido por descansos.", facts: () => [['plan', `${M.DIST.blocks} × ${M.DIST.work} min, descansos de ${M.DIST.rest} min`], ['work:rest', `${f(M.WORK_REST)}:1`]] },
  wholepart: { text: "Global–parcial–global: la parte débil se practica sola y luego se reintegra.", facts: () => [['example', "el lanzamiento de la pelota en un saque de tenis"]] },
  now: { text: "El tiempo dentro de la sesión.", facts: () => [['session', `${M.total(M.DIST)} min`]] },
  ...Object.fromEntries(M.TRANSFER.map(t => [`t${t.key}`, { text: `Transferencia ${t.name}: ${t.is}.`, facts: () => [["efecto al comienzo", t.shift > 0 ? 'higher' : t.shift < 0 ? 'lower' : 'none']] }])),
  green: { text: "El green.", facts: () => [['putt', `${M.PUTT.dist} m`]] },
  putter: { text: "El putter: el ángulo de su cara en el impacto determina la línea.", facts: () => [['face', `${M.PUTT.face}° abierta`]] },
  golfball: { text: "La pelota se queda corta.", facts: () => [["se queda corta por", `${f(100 * M.PUTT.short)} cm`]] },
  kr: { text: "Conocimiento de los resultados: el resultado.", facts: () => [['here', `${f(100 * M.PUTT.short)} cm corto`]] },
  kp: { text: "Conocimiento del desempeño: el movimiento que lo causó.", facts: () => [['here', `cara ${M.PUTT.face}° abierta`]] },
  ...Object.fromEntries(M.CURVES.map(c => [c.key, { text: `Curva de aprendizaje ${c.name}: ${c.is}.`, facts: () => [["a la mitad de la práctica", `${f(100 * c.fn(0.5))}% del nivel final`]] }])),
  learner: { text: "Un aprendiz que avanza por la curva.", facts: s => [['curve', M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k].name]] },
  filter: { text: "Atención selectiva: las señales relevantes pasan, el resto se filtra.", facts: () => [['relevant', `${M.CUES.filter(c => c.on).length} cues`], ['ignored', `${M.CUES.filter(c => !c.on).length} cues`]] },
  cues: { text: "La presentación: todas las señales que el receptor podría notar.", facts: () => [['cues', M.CUES.length]] },
  ...Object.fromEntries(M.NIDEFFER.map(n => [n.key, { text: `${n.name}: ${n.ex}.`, facts: () => [['width', n.width], ['direction', n.dir]] }])),
  spot: { text: "El foco de atención, que cambia de un estilo a otro.", facts: s => [['now', M.NIDEFFER[M.cycle(s, 'nideffer', 4).k].name]] },
};
