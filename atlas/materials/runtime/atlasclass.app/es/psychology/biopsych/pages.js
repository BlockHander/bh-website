// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const mv = v => `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = k => M.KIN.find(x => x.key === k);
const SEL_LAST = M.SEL.gens - 1;
const remMin = M.REM_MIN;
const tone = f => pc(M.placeOf(f));

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Bases biológicas de la conducta", sub: "genes, neuronas, el cerebro, el sueño y los sentidos",
    body: `
      <p class="lede">Cada pensamiento, sentimiento y acto es algo que hace un cuerpo: células que envían señales a otras células, sustancias químicas transportadas en la sangre, un cerebro construido con partes moldeadas por la evolución.</p>
      <p>La figura muestra el evento básico. Una neurona recibe mensajes en sus dendritas (azul). Cuando llegan suficientes, se dispara: un <b>potencial de acción</b> (rojo) recorre velozmente su axón hasta los botones terminales, donde transmite el mensaje. Un electrodo en el axón registra el pico: el voltaje salta de ${mv(M.AP.rest)} a cerca de ${mv(M.AP.peak)} y regresa en unos milisegundos.</p>
      <p>Este capítulo cubre, en orden: cómo la herencia y el ambiente moldean juntos la conducta; cómo se organiza el sistema nervioso; cómo se disparan las neuronas y se comunican entre sí, y cómo las hormonas y las drogas cambian esa comunicación; qué hacen las partes del cerebro y cómo lo sabemos; el sueño y el ritmo diario; y la sensación, el primer paso del mundo a la mente.</p>
      <p>El examen AP dedica a esta unidad el 15–25% de su sección de opción múltiple. Sus preguntas describen a una persona, un paciente o un estudio y piden nombrar la estructura, el proceso o la sustancia química involucrados, explicar un resultado o leer una gráfica o una tabla.</p>`,
    cam: { target: [ST.neuron - 0.8, 2.2, 0], az: -8, el: 10, dist: 62 }, lit: 'spike', look: {}, scene: 'neuron',
    fig: "Una neurona se activa",
  },
  {
    kicker: '1.1', title: "Naturaleza y crianza", sub: "estudios de familias, gemelos y adopción; heredabilidad",
    body: `
      <p class="lede">¿Un rasgo está en los genes o en la crianza? Casi siempre en ambos, trabajando juntos: los genes fijan un rango, y el ambiente decide en qué punto de él termina una persona.</p>
      <p>La <b>genética conductual</b> separa ambos factores con personas que comparten cantidades distintas de cada uno:</p>
      <ul>
        <li><b>Estudios de familias</b>: ¿un rasgo es común en las familias? Puede serlo por los genes o por compartir un hogar, así que las familias por sí solas no permiten distinguirlos.</li>
        <li><b>Estudios de gemelos</b>: los gemelos <b>idénticos (monocigóticos)</b> provienen de un solo óvulo fecundado y comparten todos sus genes; los gemelos <b>fraternos (dicigóticos)</b> provienen de dos óvulos y comparten cerca de la mitad, como cualquier par de hermanos. Si los gemelos idénticos se parecen más que los fraternos criados en el mismo hogar, los genes importan. Los gemelos idénticos <b>criados por separado</b> comparten genes pero no un hogar.</li>
        <li><b>Estudios de adopción</b>: los niños adoptados comparten un hogar con su familia adoptiva y genes con la biológica. Parecerse a los padres biológicos apunta a los genes; parecerse a la familia adoptiva apunta al ambiente.</li>
      </ul>
      <p>La figura da correlaciones hipotéticas con el patrón que encuentran estos estudios: gemelos idénticos criados juntos ${K('mzT').r.toFixed(2)}, separados ${K('mzA').r.toFixed(2)}, gemelos fraternos ${K('dzT').r.toFixed(2)}, hermanos adoptivos ${K('adopt').r.toFixed(2)}. Los genes se notan en la caída de idénticos a fraternos; el hogar se nota en que los hermanos adoptivos se parezcan siquiera.</p>
      <p>La <b>heredabilidad</b> es la proporción de la <i>variación</i> de un rasgo <i>dentro de un grupo</i> que se debe a los genes. No dice nada sobre una sola persona, ni sobre las diferencias <i>entre</i> grupos. También depende del ambiente: cuanto más parecido es el entorno de todos, más de lo que difiere queda en manos de los genes. La <b>epigenética</b> estudia cómo la experiencia activa y desactiva genes sin cambiarlos.</p>`,
    cam: { target: [ST.twins - 0.4, 1.0, 0], az: -6, el: 10, dist: 44 }, lit: 'kin', look: {}, scene: 'twins',
    fig: "Genes compartidos, hogares compartidos",
  },
  {
    kicker: '1.1', title: "La evolución y su mal uso", sub: "selección natural, psicología evolucionista, eugenesia",
    body: `
      <p class="lede">¿Por qué las personas compartimos tantas tendencias: el gusto por la comida dulce y grasosa, el recelo ante las serpientes y las alturas, un fuerte vínculo con los hijos? La psicología evolucionista responde con la selección natural.</p>
      <p><b>Selección natural</b> (Charles Darwin, <i>El origen de las especies</i>, 1859): los individuos varían; algunas variaciones se heredan; las que ayudan a un organismo a sobrevivir y reproducirse en su ambiente se transmiten con más frecuencia y se extienden a lo largo de las generaciones.</p>
      <p>La figura presenta un caso hipotético. Un rasgo (rojo) hace que quienes lo portan tengan el doble de probabilidad de dejar descendencia. Empieza en ${pc(M.SELP[0])} de la población, ${M.SELN[0]} de cada ${M.SEL.row}; después de ${SEL_LAST} generaciones está en ${pc(M.SELP[SEL_LAST])}, ${M.SELN[SEL_LAST]} de ${M.SEL.row}. Nada lo eligió: los portadores simplemente dejaron más hijos.</p>
      <p>La <b>psicología evolucionista</b> pregunta qué conductas y procesos mentales fueron seleccionados porque ayudaron a nuestros antepasados. Sus explicaciones funcionan mejor para rasgos que casi todos comparten, y deben ponerse a prueba, no contarse como historias después de los hechos.</p>
      <p>La <b>eugenesia</b> es el ejemplo de la herencia mal utilizada. Francis Galton acuñó la palabra en 1883 para referirse a mejorar una población controlando quién se reproduce. A principios de los años 1900 muchos estados de EE. UU. aprobaron leyes de esterilización forzada, avaladas por la Corte Suprema en <i>Buck v. Bell</i> (1927), y la Alemania nazi usó la eugenesia para justificar la esterilización y el asesinato. Se basaba en mala ciencia: ignoraba el ambiente, trataba los rasgos como fijos y confundía las diferencias dentro de un grupo con las diferencias entre grupos.</p>`,
    cam: { target: [ST.select, 2.4, 0], az: -4, el: 22, dist: 54 }, lit: 'trait', look: {}, scene: 'select',
    fig: "Un rasgo se propaga por selección",
  },
  {
    kicker: '1.2', title: "El sistema nervioso", sub: "central y periférico; somático y autónomo",
    body: `
      <p class="lede">El sistema nervioso es la red de comunicación rápida del cuerpo, y se divide en partes según dónde están y qué controlan.</p>
      <ul>
        <li>El <b>sistema nervioso central (SNC)</b>: el cerebro y la médula espinal. La médula espinal lleva mensajes entre el cuerpo y el cerebro y ejecuta por sí sola reflejos sencillos.</li>
        <li>El <b>sistema nervioso periférico (SNP)</b>: todos los nervios fuera del cerebro y la médula espinal, que los conectan con el resto del cuerpo. Un nervio es un haz de axones.</li>
      </ul>
      <p>El sistema periférico tiene dos partes:</p>
      <ul>
        <li><b>Sistema nervioso somático</b>: control voluntario de los músculos esqueléticos y entrada sensorial de la piel, los músculos y los sentidos. Levantar la mano para responder es somático.</li>
        <li><b>Sistema nervioso autónomo</b>: control automático de las glándulas y los órganos internos (latido del corazón, digestión, frecuencia respiratoria). Tiene dos divisiones, <b>simpática</b> y <b>parasimpática</b>, en la página siguiente.</li>
      </ul>
      <p>La figura recorre un camino a la vez, desde todo el sistema hasta una división. En el examen, clasifica el ejemplo: un reflejo de la rodilla (la médula espinal, SNC); escribir un mensaje de texto (somático); un corazón acelerado antes de un discurso (autónomo, simpático).</p>`,
    cam: { target: [ST.tree, 4.4, 0], az: -4, el: 8, dist: 74 }, lit: 'path', look: {}, scene: 'tree',
    fig: "Las divisiones del sistema nervioso",
  },
  {
    kicker: '1.2', title: "Lucha o huida, reposo y digestión", sub: "las divisiones simpática y parasimpática",
    body: `
      <p class="lede">El sistema nervioso autónomo tiene dos divisiones que tiran en sentidos opuestos y mantienen en equilibrio el estado interno del cuerpo (homeostasis).</p>
      ${tbl(['', "simpático: activa", "parasimpático: calma"], [["frecuencia cardiaca", 'faster', 'slower'], ['breathing', 'faster', 'slower'], ['pupils', 'dilate', 'contract'], ['digestion', 'slows', 'resumes'], ["glándulas suprarrenales", "liberan adrenalina", '—']])}
      <p>La división <b>simpática</b> prepara al cuerpo para actuar en una emergencia: lucha o huida. La división <b>parasimpática</b> lo calma después y conserva energía: reposo y digestión.</p>
      <p>La figura sigue una frecuencia cardiaca hipotética durante ${M.HR.min} minutos. En reposo es de ${M.HR.rest} latidos por minuto; ante una alarma repentina (un casi accidente de tránsito), la división simpática la lleva a ${M.HR.alarm} en un instante; luego la división parasimpática la baja de nuevo a ${M.HR.rest} con más lentitud.</p>
      <p>Ambas divisiones trabajan todo el tiempo, en equilibrio. El estrés que mantiene activada la división simpática durante semanas desgasta el cuerpo; la unidad sobre el estrés vuelve a este tema.</p>`,
    cam: { target: [ST.heart - 0.4, 2.2, 0], az: -6, el: 8, dist: 56 }, lit: 'sympH', look: {}, scene: 'heart',
    fig: "Frecuencia cardiaca durante una alarma",
  },
  {
    kicker: '1.3', title: "La neurona", sub: "sus partes, las células gliales y el arco reflejo",
    body: `
      <p class="lede">Una neurona es una célula especializada en transportar mensajes. Cada una de sus partes cumple una función, y el mensaje siempre va en un solo sentido: dendritas, cuerpo celular, axón, terminales.</p>
      <ul>
        <li>Las <b>dendritas</b> reciben mensajes de otras neuronas.</li>
        <li>El <b>cuerpo celular (soma)</b> contiene el núcleo, mantiene viva a la célula y suma los mensajes que llegan.</li>
        <li>El <b>axón</b> conduce el potencial de acción lejos del cuerpo celular, a veces a lo largo de más de un metro.</li>
        <li>La <b>vaina de mielina</b> es un aislante graso que rodea a muchos axones. Entre sus segmentos hay espacios (nodos), y la señal salta de nodo en nodo, por lo que los axones mielinizados conducen mucho más rápido. En la <b>esclerosis múltiple</b> el sistema inmunitario destruye la mielina y retrasa los mensajes a los músculos: debilidad, entumecimiento y pérdida de control.</li>
        <li>Las <b>terminales del axón</b> (botones terminales) liberan el mensaje a la siguiente célula a través de la <b>sinapsis</b>.</li>
      </ul>
      <p>Las <b>células gliales</b> (glía) son las células de apoyo del sistema nervioso: aportan estructura, aislamiento (producen la mielina), comunicación y transporte de desechos.</p>
      <p>Las neuronas son de tres tipos según su función. Las <b>neuronas sensoriales</b> (aferentes) llevan información del cuerpo al SNC; las <b>neuronas motoras</b> (eferentes) llevan órdenes del SNC a los músculos y las glándulas; las <b>interneuronas</b>, dentro del cerebro y la médula espinal, conectan a ambas. Si tocas una estufa caliente, un <b>arco reflejo</b> recorre neurona sensorial → interneurona en la médula espinal → neurona motora: tu mano se retira antes de que el mensaje de dolor llegue al cerebro.</p>`,
    cam: { target: [ST.neuron - 1.2, 4.8, 0], az: -10, el: 14, dist: 52 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: "Las partes de una neurona",
  },
  {
    kicker: '1.3', title: "El potencial de acción", sub: "potencial de reposo, umbral, todo o nada, periodo refractario",
    body: `
      <p class="lede">Una neurona se activa dejando que átomos cargados (iones) fluyan a través de su membrana. El potencial de acción es una breve inversión eléctrica que recorre toda la longitud del axón.</p>
      <ul>
        <li><b>Potencial de reposo</b>: en reposo, el interior del axón es negativo, cerca de ${mv(M.AP.rest)}, porque la membrana mantiene los iones positivos de sodio (Na⁺) casi todos afuera. Está polarizado, listo para activarse.</li>
        <li><b>Umbral</b>: los mensajes que llegan empujan el voltaje hacia arriba o hacia abajo. Si los excitadores superan lo suficiente a los inhibidores como para llegar a cerca de ${mv(M.AP.thresh)} (azul), la neurona se activa.</li>
        <li><b>Despolarización</b>: se abren los canales de sodio, el Na⁺ entra de golpe y el interior pasa a cerca de ${mv(M.AP.peak)}. En el tramo de al lado ocurre lo mismo, y en el siguiente: el pico avanza por el axón.</li>
        <li><b>Repolarización</b>: los iones de potasio (K⁺) salen y el voltaje vuelve a bajar, brevemente por debajo del reposo. Durante el <b>periodo refractario</b> la neurona no puede activarse de nuevo; debe restablecerse.</li>
      </ul>
      <p>En la figura el pico pasa por el electrodo a los ${M.T.peak} ms, sube en ${M.T.peak - M.T.cross} ms y baja en ${M.T.low - M.T.peak}; a los ${M.T.rest} ms la membrana ha vuelto al reposo.</p>
      <p>La activación es de <b>todo o nada</b>: una neurona se activa por completo o no se activa, y todos los potenciales de acción tienen el mismo tamaño. Un estímulo más fuerte no produce un pico más grande. Hace que la neurona se active con más frecuencia y que se activen más neuronas.</p>`,
    cam: { target: [ST.neuron, 0.8, 0], az: -4, el: 6, dist: 46 }, lit: 'trace', look: {}, scene: 'neuron',
    fig: "El voltaje en el electrodo",
  },
  {
    kicker: '1.3', title: "La sinapsis y los neurotransmisores", sub: "liberación, unión, recaptación; excitadores e inhibidores",
    body: `
      <p class="lede">Las neuronas no se tocan. El potencial de acción se detiene en la terminal, y una sustancia química lleva el mensaje a través del espacio.</p>
      <p>La figura lo muestra en orden. El potencial de acción llega a la terminal del axón; unas bolsitas llamadas <b>vesículas</b> liberan moléculas de <b>neurotransmisor</b> (rojo) en la <b>hendidura sináptica</b>; se unen a los <b>sitios receptores</b> (azul) de la neurona receptora, cada uno con la forma de un solo neurotransmisor, como una cerradura para su llave. La unión es <b>excitadora</b> (hace más probable que la siguiente neurona se active) o <b>inhibidora</b> (menos probable). Después la neurona emisora recoge lo que sobra: la <b>recaptación</b>.</p>
      ${tbl(['neurotransmitter', 'does', "cuando algo sale mal"], M.NT.map(n => [n.name, n.does, n.note]))}
      <p>En la <b>miastenia gravis</b> el sistema inmunitario ataca los receptores de acetilcolina donde los nervios se unen con los músculos, y por eso los músculos se debilitan. Las preguntas del examen describen síntomas y piden identificar qué neurotransmisor interviene: temblores y dificultad para iniciar movimientos, dopamina; la «euforia del corredor» que quita el dolor, endorfinas.</p>`,
    cam: { target: [ST.synapse - 0.3, 4.6, 0], az: -6, el: 8, dist: 44 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: "A través de la sinapsis",
  },
  {
    kicker: '1.3', title: "Drogas psicoactivas", sub: "agonistas, antagonistas, inhibidores de la recaptación; tolerancia y abstinencia",
    body: `
      <p class="lede">Las drogas psicoactivas cambian la percepción, el estado de ánimo o la conducta al modificar lo que ocurre en la sinapsis.</p>
      <ul>
        <li>Un <b>agonista</b> imita a un neurotransmisor: se une y el receptor se activa (o aumenta la liberación del transmisor). La morfina y otros opioides son agonistas en los receptores de las endorfinas.</li>
        <li>Un <b>antagonista</b> se une sin activar y bloquea el receptor. El curare, un veneno, bloquea los receptores de acetilcolina y paraliza; la naloxona bloquea los receptores de opioides y revierte una sobredosis.</li>
        <li>Un <b>inhibidor de la recaptación</b> bloquea la recaptación, de modo que el transmisor permanece en la hendidura y sigue actuando. Los antidepresivos ISRS, como la fluoxetina (Prozac), bloquean la recaptación de serotonina; la cocaína bloquea la recaptación de dopamina.</li>
      </ul>
      ${tbl(['class', 'examples', 'effect'], M.CLASSES.map(c => [c.name, c.ex, c.does]))}
      <p>Con el uso repetido el cerebro se adapta. <b>Tolerancia</b>: la misma dosis tiene menos efecto, así que el consumidor necesita más. <b>Abstinencia</b>: malestar y angustia cuando se deja de consumir. <b>Adicción</b> (trastorno por consumo de sustancias): deseo y consumo compulsivos a pesar del daño. El alcohol, un depresor, reduce las inhibiciones y vuelve más lentos los reflejos y el juicio.</p>`,
    cam: { target: [ST.drugs, 2.8, 0], az: -4, el: 10, dist: 72 }, lit: 'danta', look: {}, scene: 'drugs',
    fig: "Imitar, bloquear, mantener",
  },
  {
    kicker: '1.3', title: "El sistema endocrino", sub: "glándulas y hormonas",
    body: `
      <p class="lede">Un segundo sistema de comunicación, más lento: las glándulas liberan <b>hormonas</b>, mensajeros químicos que viajan por el torrente sanguíneo a todas las partes del cuerpo.</p>
      <p>La figura compara los dos. Una señal nerviosa (azul) cruza en milisegundos hasta un solo destino; una hormona (roja) avanza despacio por la sangre durante segundos o minutos y llega a todo, pero su efecto dura más. Algunas sustancias son ambas cosas: la noradrenalina es un neurotransmisor y, desde las glándulas suprarrenales, una hormona.</p>
      ${tbl(['gland', 'hormone', 'effect'], M.GLANDS.map(g => [g.name, g.hormone, g.does]))}
      <p>El <b>hipotálamo</b>, en el cerebro, controla la <b>glándula hipófisis</b>, que a su vez dirige a las demás glándulas: el vínculo cerebro–sistema endocrino. En una emergencia el sistema nervioso simpático ordena a las glándulas suprarrenales liberar adrenalina, que mantiene el cuerpo activado después de que el peligro ha pasado.</p>
      <p>El hambre es un equilibrio entre dos hormonas: la <b>grelina</b>, de un estómago vacío, dice «come»; la <b>leptina</b>, de las células adiposas, dice que el cuerpo tiene suficiente. La melatonina y el ritmo diario vuelven en el tema 1.5.</p>`,
    cam: { target: [ST.hormones, 3.8, 0], az: -4, el: 8, dist: 54 }, lit: 'hormone', look: {}, scene: 'hormones',
    fig: "La sangre es lenta; los nervios son rápidos",
  },
  {
    kicker: '1.4', title: "Dentro del cerebro", sub: "el tronco encefálico, el cerebelo y el sistema límbico",
    body: `
      <p class="lede">El cerebro está construido en capas. Las partes más antiguas, en lo profundo, te mantienen vivo; las más nuevas, la corteza, las envuelven. La figura retira la corteza.</p>
      <ul>
        <li>El <b>tronco encefálico</b>, donde la médula espinal entra al cráneo. Su <b>bulbo raquídeo</b> controla el latido del corazón y la respiración; la <b>protuberancia</b> ayuda a coordinar el movimiento y el sueño. El <b>sistema reticular activador</b>, una red que lo recorre, controla la activación: dañarlo puede causar un coma.</li>
        <li>El <b>cerebelo</b> («cerebro pequeño») en la parte de atrás: equilibrio, coordinación y sincronización, y recuerdos de habilidades. El alcohol lo afecta, por eso una prueba de sobriedad pide caminar en línea recta.</li>
        <li>El <b>tálamo</b>, la central sensorial: retransmite a la corteza todos los sentidos excepto el olfato.</li>
        <li>El <b>sistema límbico</b>: el <b>hipotálamo</b> (hambre, sed, temperatura corporal, conducta sexual; controla la glándula hipófisis); la <b>amígdala</b> (emoción, en especial miedo y agresión); el <b>hipocampo</b> (formación de nuevos recuerdos explícitos: después de que una cirugía en 1953 extirpó gran parte de ambos hipocampos, el paciente H.M. ya no pudo formarlos).</li>
        <li>El <b>centro de recompensa</b>: vías de dopamina, incluido el núcleo accumbens, que hacen placenteros el comer, el sexo y la recompensa social. Las drogas adictivas se apoderan de ellas.</li>
      </ul>`,
    cam: { target: [ST.brain + 0.3, 2.4, 0], az: -6, el: 6, dist: 46 }, lit: 'limbic', look: { cut: 1 }, scene: 'brain',
    fig: "Debajo de la corteza",
  },
  {
    kicker: '1.4', title: "La corteza cerebral", sub: "los cuatro lóbulos y cómo estudiamos el cerebro",
    body: `
      <p class="lede">La corteza cerebral es la capa externa, delgada y arrugada, de los dos hemisferios: pensamiento, planeación, lenguaje y percepción. Cada hemisferio tiene cuatro lóbulos.</p>
      <ul>
        <li><b>Lóbulo frontal</b>, justo detrás de la frente: pensamiento de orden superior y <b>funciones ejecutivas</b>, sobre todo en la <b>corteza prefrontal</b>, que planea, juzga, controla los impulsos y sostiene la personalidad. En su parte posterior, la <b>corteza motora</b> controla el movimiento voluntario.</li>
        <li><b>Lóbulo parietal</b>: en su parte delantera la <b>corteza somatosensorial</b> registra el tacto y la posición del cuerpo; detrás, el espacio y los números.</li>
        <li><b>Lóbulo occipital</b>, en la parte posterior: la visión.</li>
        <li><b>Lóbulo temporal</b>, encima de las orejas: la audición y la comprensión del lenguaje.</li>
      </ul>
      <p>En las franjas motora y somatosensorial, las partes del cuerpo más sensibles o controladas con más precisión (labios, lengua, dedos) reciben la mayor parte de la corteza. La mayor parte de la corteza son <b>áreas de asociación</b>, que vinculan los sentidos, la memoria y los planes. Dos áreas del lenguaje se encuentran, en la mayoría de las personas, en el hemisferio izquierdo: el <b>área de Broca</b> (frontal) produce el habla, y su daño deja un habla entrecortada y laboriosa; el <b>área de Wernicke</b> (temporal) la comprende, y su daño deja un habla fluida con poco sentido. Un trastorno del lenguaje causado por daño cerebral como estos es una <b>afasia</b>.</p>
      <p><b>Cómo lo sabemos.</b> <b>Estudios de caso</b>: Phineas Gage sobrevivió a una barra de hierro que le atravesó el lóbulo frontal en ${M.CASES.gage}, y sus amigos dijeron que su personalidad cambió; Paul Broca (${M.CASES.broca}) y Carl Wernicke (${M.CASES.wernicke}) estudiaron a pacientes que habían perdido el habla. <b>Lesión experimental</b>: extirpar o destruir tejido, en animales. El <b>EEG</b> registra la actividad eléctrica desde el cuero cabelludo: excelente precisión temporal, mala localización. La <b>fMRI</b> sigue el flujo sanguíneo hacia las áreas activas: buena localización, más lenta. La PET y la resonancia magnética (MRI) o la tomografía (CT) simples añaden función y estructura.</p>`,
    cam: { target: [ST.brain, 3, 0], az: -8, el: 8, dist: 46 }, lit: 'cortex', look: { cut: 0 }, scene: 'brain',
    fig: "Los lóbulos de la corteza",
  },
  {
    kicker: '1.4', title: "Dos hemisferios, un cerebro", sub: "investigación del cerebro dividido, lateralización y plasticidad",
    body: `
      <p class="lede">Los dos hemisferios se ven iguales, y cada uno controla y siente el lado opuesto del cuerpo: el hemisferio derecho mueve la mano izquierda. Comparten su trabajo mediante el <b>cuerpo calloso</b>, una banda gruesa de axones entre ambos.</p>
      <p>Para impedir que la epilepsia grave se propague, los cirujanos han cortado el cuerpo calloso. Roger Sperry y Michael Gazzaniga estudiaron a estos pacientes de <b>cerebro dividido</b> (Sperry compartió el Premio Nobel en ${M.CASES.sperry}). El truco está en el cableado del ojo: todo lo que está en el <b>campo visual izquierdo</b> va al <b>hemisferio derecho</b>, desde ambos ojos.</p>
      <p>La figura muestra por un instante la imagen de ${M.WORD} a la izquierda del punto donde mira la persona. Con el cuerpo calloso intacto, la imagen cruza al hemisferio izquierdo, donde por lo general reside el lenguaje, y la persona dice «${M.WORD}». Con él cortado, el hemisferio derecho tiene la imagen pero no puede hablar: la persona dice que no vio nada, y sin embargo la mano izquierda, que controla el hemisferio derecho, saca de un montón el objeto ${M.WORD}.</p>
      <p>Esto es la <b>especialización hemisférica</b> (lateralización): en la mayoría de las personas el hemisferio izquierdo domina en el lenguaje y el derecho en las tareas espaciales y el reconocimiento de rostros. Sin embargo, en un cerebro intacto ambos trabajan en casi todo; las personas «de cerebro izquierdo» o «de cerebro derecho» son un mito.</p>
      <p><b>Neuroplasticidad</b>: el cerebro cambia con la experiencia y después de una lesión. Los niños que pierden un hemisferio entero por cirugía pueden recuperar gran parte de lo que hacía; el aprendizaje fortalece las conexiones que se usan; en las personas ciegas de nacimiento, la corteza visual se pone a trabajar para el tacto y el oído.</p>`,
    cam: { target: [ST.split - 1.4, 0.8, -2.4], az: 0, el: 58, dist: 46 }, lit: 'callosumS', look: {}, scene: 'split',
    fig: "El cerebro dividido",
  },
  {
    kicker: '1.5', title: "La conciencia y el ritmo diario", sub: "ritmo circadiano, el núcleo supraquiasmático, melatonina",
    body: `
      <p class="lede">La <b>conciencia</b> es nuestra percepción de nosotros mismos y de lo que nos rodea. Cambia a lo largo del día, y el sueño es su mayor cambio.</p>
      <p>El cuerpo funciona con un <b>ritmo circadiano</b>, un reloj biológico de aproximadamente 24 horas que regula en ciclos el estado de alerta, la temperatura corporal y las hormonas. Su reloj maestro es el <b>núcleo supraquiasmático (NSQ)</b>, en el hipotálamo. El NSQ lee la luz a través de los ojos; en la oscuridad ordena a la <b>glándula pineal</b> liberar <b>melatonina</b>, que nos da sueño, y la luz de la mañana la apaga.</p>
      <p>La figura dibuja el patrón (curvas ilustrativas): la melatonina (azul) sube por la tarde-noche y alcanza su máximo de madrugada; el estado de alerta (rojo) es más bajo antes del amanecer, decae después de la comida y alcanza su máximo a media tarde y por la noche.</p>
      <p>Cuando el reloj y el día no coinciden, sufrimos. El <b>desfase horario</b> (jet lag) y el <b>trabajo por turnos</b> colocan el sueño en el punto equivocado del ritmo; las pantallas brillantes a altas horas de la noche retrasan la melatonina y empujan el sueño más tarde. Los ritmos de los adolescentes se corren más tarde que los de los adultos, y por eso los horarios escolares tempranos les resultan difíciles.</p>`,
    cam: { target: [ST.circadian, 2.2, 0], az: -4, el: 6, dist: 46 }, lit: 'alert', look: {}, scene: 'circadian',
    fig: "El ritmo de un día",
  },
  {
    kicker: '1.5', title: "Las etapas del sueño", sub: "NREM 1, 2 y 3, y REM",
    body: `
      <p class="lede">Un EEG muestra que el sueño no es un solo estado sino un ciclo de etapas, que se repite aproximadamente cada 90 minutos durante la noche.</p>
      ${tbl(['stage', 'EEG', "qué ocurre"], [["despierto, relajado", "ondas alfa", "tranquilo, con los ojos cerrados"], ["NREM 1", "ondas theta", "sueño ligero; sensaciones hipnagógicas, como la de caer"], ["NREM 2", "husos del sueño, complejos K", "dormido con claridad; la etapa en la que se pasa más tiempo"], ["NREM 3", "ondas delta", "sueño profundo: difícil despertar; se libera hormona del crecimiento"], ['REM', "ondas rápidas, parecidas a las de la vigilia", "movimientos oculares rápidos; sueños vívidos; músculos paralizados"]])}
      <p>El sueño REM se llama <b>sueño paradójico</b>: el cerebro está tan activo como en la vigilia y el pulso y la respiración se aceleran, pero los músculos del cuerpo están relajados hasta el punto de la parálisis, por lo que los sueños no se actúan.</p>
      <p>La noche idealizada de la figura muestra el patrón. El sueño profundo NREM 3 llega en los primeros ciclos y se desvanece; los periodos REM (rojo) se alargan hacia la mañana, de ${remMin[0]} minutos en el primer ciclo a ${remMin[remMin.length - 1]} en el último. De las ${M.SLEEP_H.toFixed(2).replace(/0$/, '')} horas de sueño, el REM es ${pc(M.SHARE.REM)}, el NREM 2 ${pc(M.SHARE.N2)} y el NREM 3 ${pc(M.SHARE.N3)}.</p>`,
    cam: { target: [ST.hypno - 0.6, 2.2, 0], az: -4, el: 6, dist: 54 }, lit: 'eeg', look: {}, scene: 'hypno',
    fig: "El sueño de una noche",
  },
  {
    kicker: '1.5', title: "Por qué dormimos, por qué soñamos", sub: "teorías del sueño y de los sueños; trastornos del sueño",
    body: `
      <p class="lede">Pasamos alrededor de un tercio de la vida dormidos. Las teorías explican para qué sirve y qué sale mal.</p>
      <p><b>Para qué dormir.</b> <b>Restauración</b>: el sueño permite al cuerpo y al cerebro repararse y recuperarse. <b>Consolidación de la memoria</b>: el sueño, en especial el profundo y el REM, fortalece lo aprendido ese día. El sueño profundo también libera hormona del crecimiento. Si no duermes, sufren la atención, el estado de ánimo, la memoria y la inmunidad; si a alguien se le priva del sueño REM, muestra <b>rebote REM</b>: más REM de lo normal en las noches siguientes.</p>
      <p><b>Para qué soñar.</b> La <b>teoría de activación-síntesis</b> (Hobson y McCarley): durante el REM el tallo cerebral envía actividad neuronal aleatoria hacia arriba y la corteza la teje en una historia. La <b>teoría de la consolidación</b>: los sueños son parte de cómo el cerebro ordena y guarda los recuerdos del día.</p>
      ${tbl(['disorder', "qué ocurre"], [["Insomnio", "dificultad persistente para conciliar o mantener el sueño"], ["Narcolepsia", "ataques repentinos de sueño, que a menudo caen directo en REM"], ["Apnea del sueño", "la respiración se detiene una y otra vez; la persona se despierta brevemente sin saberlo"], ["Trastorno de conducta del sueño REM", "falla la parálisis del REM y la persona representa sus sueños"], ["Sonambulismo", "caminar durante el sueño profundo NREM 3; más común en niños"]])}
      <p>Las alteraciones del sueño perjudican el desempeño físico y cognitivo del día siguiente; tratar los trastornos del sueño y mantener un horario regular de sueño mejoran el desempeño en vigilia y el bienestar. En el examen, la etapa te dice el trastorno: actuar un sueño apunta al REM; el sonambulismo y los terrores nocturnos, al NREM 3 profundo.</p>`,
    cam: { target: [ST.hypno - 3.2, 2.0, 0], az: -4, el: 6, dist: 44 }, lit: 'rem', look: {}, scene: 'hypno',
    fig: "El REM se alarga hacia la mañana",
  },
  {
    kicker: '1.6', title: "Sensación y umbrales", sub: "umbral absoluto, detección de señales, ley de Weber, adaptación",
    body: `
      <p class="lede">La <b>sensación</b> es cómo los órganos de los sentidos detectan la energía del mundo y la convierten en señales neuronales: la <b>transducción</b>. La <b>percepción</b>, en el siguiente capítulo, es cómo el cerebro las organiza e interpreta.</p>
      <p>El <b>umbral absoluto</b> es el estímulo más débil que una persona detecta el 50% de las veces. En la figura (datos hipotéticos) la detección aumenta con la intensidad, y el umbral es donde la curva cruza la mitad. Un estímulo por debajo de él es <b>subliminal</b>.</p>
      <p><b>Teoría de detección de señales</b>: que notemos un estímulo tenue depende de su intensidad y de nosotros: expectativa, motivación, fatiga. A un radiólogo al que se le dice que busque un tumor reporta más, verdaderos y falsos.</p>
      ${tbl(['', "dice que sí", "dice que no"], M.SDT)}
      <p>El <b>umbral diferencial</b> (diferencia apenas perceptible, DAP) es el cambio más pequeño que se detecta la mitad de las veces. <b>Ley de Weber</b>: es una proporción constante del estímulo original, no una cantidad constante. Con una fracción de Weber hipotética de ${100 * M.WEBER.k}% para el peso, quien sostiene 100 g nota un cambio de ${M.jnd(100)} g; si sostiene 400 g, se necesitan ${M.jnd(400)} g.</p>
      <p><b>Adaptación sensorial</b>: la sensibilidad disminuye ante un estímulo que no cambia (dejas de oler tu propia casa). <b>Interacción sensorial</b>: un sentido afecta a otro (el olfato influye en el gusto). En la <b>sinestesia</b>, un sentido activa a otro: oír una nota y ver un color.</p>`,
    cam: { target: [ST.thresh - 0.4, 2.2, 0], az: -4, el: 6, dist: 56 }, lit: 'absolute', look: {}, scene: 'thresh',
    fig: "Umbrales",
  },
  {
    kicker: '1.6', title: "La visión", sub: "el ojo, bastones y conos, y dos teorías del color",
    body: `
      <p class="lede">La luz entra por la <b>córnea</b>, pasa por la <b>pupila</b> (cuyo tamaño regula el <b>iris</b>) y el <b>cristalino</b>, que cambia de forma para ver de cerca y de lejos (acomodación), la enfoca sobre la <b>retina</b>, en el fondo del ojo. La imagen ahí está invertida; el cerebro la endereza. Si el ojo enfoca la imagen delante de la retina, los objetos lejanos se ven borrosos (<b>miopía</b>); si la enfoca detrás, se ven borrosos los cercanos (<b>hipermetropía</b>).</p>
      <p>En la retina, dos tipos de receptores realizan la transducción. Los <b>bastones</b> ven con poca luz y en blanco y negro, detectan formas y movimiento pero no color, y ocupan la periferia; hacen gran parte del trabajo cuando los ojos se ajustan a la oscuridad (<b>adaptación a la oscuridad</b>). Los <b>conos</b> ven el color y los detalles finos con luz intensa, y están concentrados en la <b>fóvea</b>, el centro del enfoque. Hay unos ${M.RODS_PER_CONE} bastones por cada cono. Sus señales pasan por las células bipolares y ganglionares hasta el <b>nervio óptico</b>, que sale del ojo por el <b>punto ciego</b>, donde no hay receptores (el cerebro rellena el hueco, por lo que casi nunca lo notamos), y recorre el tálamo hasta la corteza visual en el lóbulo occipital.</p>
      <p>Dos teorías del color son correctas, en etapas distintas:</p>
      <ul>
        <li><b>Teoría tricromática</b> (Young y Helmholtz): hay tres tipos de conos, más sensibles a longitudes de onda cortas, medias y largas (picos cerca de ${M.CONES.map(c => c.peak).join(', ')} nm en la figura). Cada color es una proporción de sus tres respuestas.</li>
        <li><b>Teoría del proceso oponente</b> (Hering): más adelante en la vía, las células ganglionares de la retina trabajan en pares opuestos: rojo–verde, azul–amarillo, negro–blanco. Mira fijamente el rojo, fatiga ese lado, y una pared blanca mostrará una <b>imagen persistente</b> verde.</li>
      </ul>
      <p>La <b>deficiencia en la visión del color</b> proviene de daño o irregularidades en uno o más tipos de conos o de células ganglionares, casi siempre rojo–verde, y es más común en hombres. La mayoría de las personas que la tienen ven con dos tipos de conos (<b>dicromatismo</b>); muy raramente, con uno o ninguno (<b>monocromatismo</b>), y el mundo se ve en tonos de gris. El daño más allá del ojo tiene efectos extraños: en la <b>prosopagnosia</b> una persona no puede reconocer rostros; en la <b>visión ciega</b> una persona responde a cosas en una zona ciega que dice no poder ver.</p>`,
    cam: { target: [ST.eye - 1.0, 2.4, 0], az: -4, el: 6, dist: 58 }, lit: 'retina', look: {}, scene: 'eye',
    fig: "El ojo y tres conos",
  },
  {
    kicker: '1.6', title: "La audición", sub: "el oído, teorías del lugar y de la frecuencia, pérdida auditiva",
    body: `
      <p class="lede">El sonido son ondas de presión. Su <b>amplitud</b> se oye como volumen (se mide en decibeles) y su <b>frecuencia</b> como tono (en hercios); las personas oyen desde unos ${M.HEAR[0]} hasta ${M.HEAR[1].toLocaleString('en-US')} Hz.</p>
      <p>El oído externo canaliza el sonido hacia el <b>tímpano</b>, que vibra; tres huesecillos del oído medio (el martillo, el yunque y el estribo) pasan la vibración a la ventana oval de la <b>cóclea</b>, un tubo con forma de caracol lleno de líquido. Las ondas del líquido hacen ondular la <b>membrana basilar</b>, que dobla las <b>células ciliadas</b> sobre ella; estas transducen el movimiento en señales del nervio auditivo, que el tálamo transmite a la corteza auditiva en el lóbulo temporal.</p>
      <p>¿Cómo oímos el tono?</p>
      <ul>
        <li><b>Teoría del lugar</b>: cada frecuencia hace vibrar la membrana al máximo en su propio lugar. La figura desenrolla la cóclea: ${M.TONES[0].toLocaleString('en-US')} Hz alcanza su máximo a ${tone(M.TONES[0])} del camino desde el ápice, ${M.TONES[2]} Hz solo a ${tone(M.TONES[2])}. Explica mejor los tonos agudos.</li>
        <li><b>Teoría de la frecuencia</b>: el nervio auditivo se activa al mismo ritmo que la onda sonora. Explica los tonos graves; una sola neurona no puede dispararse más de unas 1,000 veces por segundo.</li>
        <li><b>Principio de la andanada</b>: grupos de neuronas se turnan, de modo que juntas se activan más rápido que cualquiera por sí sola.</li>
      </ul>
      <p><b>Pérdida auditiva de conducción</b>: daño en la vía mecánica, el tímpano o los huesecillos del oído medio; ayuda un audífono que amplifica. <b>Pérdida auditiva neurosensorial</b>: daño en las células ciliadas o el nervio auditivo, por ruido fuerte o por la edad; un implante coclear puede sortear las células ciliadas. Localizamos los sonidos porque un oído los oye un poco antes y más fuerte que el otro.</p>`,
    cam: { target: [ST.cochlea - 1.4, 2.2, 0], az: -4, el: 12, dist: 60 }, lit: 'basilar', look: {}, scene: 'cochlea',
    fig: "Cada tono tiene su lugar",
  },
  {
    kicker: '1.6', title: "Los sentidos químicos y corporales", sub: "olfato, gusto, tacto y dolor; equilibrio y posición del cuerpo",
    body: `
      <p class="lede">Los demás sentidos detectan sustancias químicas, presión y la posición del propio cuerpo, y, como la vista y el oído, cada uno convierte su estímulo en señales neuronales.</p>
      <ul>
        <li><b>Olfato (olfacción)</b>: las moléculas del aire se unen a receptores en la nariz, que envían señales al bulbo olfatorio. El olfato es el único sentido que no pasa primero por el tálamo, y se relaciona estrechamente con la emoción y la memoria. Las <b>feromonas</b> son mensajes químicos de otros miembros de la misma especie, captados por el sistema olfatorio.</li>
        <li><b>Gusto (gustación)</b>: las papilas gustativas detectan lo dulce, lo ácido, lo salado, lo amargo, el umami (sabroso) y el <b>oleogustus</b> (grasa). Quienes tienen muchos receptores del gusto en la lengua saborean con más intensidad: son los <b>supercatadores</b>, luego los catadores medios y los no catadores. Lo que llamamos sabor es el gusto y el olfato juntos, una interacción sensorial: tápate la nariz y una manzana y una cebolla saben igual.</li>
        <li><b>Tacto</b>: receptores en la piel para la presión, el calor, el frío y el dolor. Se siente ‘caliente’ cuando se activan a la vez los receptores de calor y de frío.</li>
        <li>El <b>sentido vestibular</b>: el equilibrio, a partir de los conductos semicirculares y los sacos vestibulares del oído interno. La <b>cinestesia</b>: la posición y el movimiento de las partes del cuerpo, a partir de receptores en músculos, tendones y articulaciones; te permite moverte de forma coordinada sin mirar tus extremidades.</li>
      </ul>
      <p>El <b>dolor</b> avisa de un daño, pero cuánto duele depende de más que la lesión. La <b>teoría del control de la compuerta</b> (Melzack y Wall, 1965): una ‘compuerta’ en la médula espinal deja pasar al cerebro las señales de dolor de las fibras pequeñas, y la actividad de las fibras grandes, como frotar la zona, la cierra. El cerebro también puede cerrarla, mediante la distracción y las endorfinas. La figura abre la compuerta, luego frota la piel y la cierra.</p>
      <p>El dolor puede venir incluso de un miembro que ya no está: las sensaciones del <b>miembro fantasma</b> surgen porque el cerebro aún tiene el mapa del miembro e interpreta mal la actividad en él.</p>`,
    cam: { target: [ST.gate - 4, 3.6, 0], az: -4, el: 8, dist: 44 }, lit: 'gate', look: {}, scene: 'gate',
    fig: "La compuerta del dolor",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tms = s => Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span);
const kin = k => [["genes compartidos", pc(K(k).genes)], ['home', K(k).home ? 'shared' : 'separate'], ['r', K(k).r.toFixed(2)]];
const leafOf = s => M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k];
const hrU = s => M.U(s, 'heart');
const gland = s => M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k];
const inner = s => M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k];
const lobe = s => M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k];
const night = s => M.nightH(M.U(s, 'hypno'));
const hour = s => M.hourAt(M.U(s, 'circadian'));
const node = k => ({ text: `${M.NS[k].name}${M.NS[k].text ? `: ${M.NS[k].text}.` : ": el cerebro, la médula espinal y todos los nervios."}`, facts: s => [["siguiendo ahora", M.pathTo(leafOf(s)).map(n => M.NS[n].name).join(' → ')]] });
export const PLATES = {
  dendrites: { text: "Dendritas: las fibras ramificadas que reciben mensajes de otras neuronas y los llevan hacia el cuerpo celular.", facts: () => [['direction', "hacia el cuerpo celular"]] },
  soma: { text: "El cuerpo celular (soma): el núcleo y la maquinaria de la célula. Aquí se suman los mensajes excitadores e inhibidores; si alcanzan el umbral, el axón se activa.", facts: s => [['membrane', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')]] },
  axon: { text: "El axón: una fibra larga que lleva el potencial de acción lejos del cuerpo celular hasta las terminales.", facts: () => [['direction', "lejos del cuerpo celular"]] },
  myelin: { text: "La vaina de mielina: segmentos de aislante graso producidos por las células gliales. La señal salta los espacios entre ellos (nodos), así que viaja mucho más rápido. La esclerosis múltiple la destruye.", facts: () => [["producida por", "células gliales"], ["se pierde en", "esclerosis múltiple"]] },
  terminals: { text: "Terminales del axón (botones terminales): contienen vesículas de neurotransmisor y las liberan en la sinapsis.", facts: () => [["transmite el mensaje", "por vía química, a través de la sinapsis"]] },
  spike: { text: "El potencial de acción: una breve inversión de carga, de todo o nada, que recorre el axón sin debilitarse.", facts: s => { const f = M.spikeAt(M.tmsAt(M.U(s, 'neuron'))); return [['position', f > 0 && f < 1 ? `${pc(f)} del camino por el axón` : "ahora no está en el axón"], ['peak', mv(M.AP.peak)]]; } },
  inputs: { text: "Mensajes de otras neuronas que llegan a las dendritas; juntos empujan a la célula hacia el umbral.", facts: () => [['kinds', "excitadores e inhibidores"]] },
  electrode: { text: "Un electrodo de registro en el axón: mide el voltaje a través de la membrana en un punto, que el trazo de abajo grafica.", facts: s => [['now', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')]] },
  trace: { text: "El voltaje en el electrodo a lo largo de ocho milisegundos: reposo, subida hasta el umbral, el pico, la caída por debajo del reposo, el regreso.", facts: s => [['time', `${tms(s).toFixed(1)} ms`], ['voltage', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')], ['phase', M.phaseAt(tms(s))]] },
  threshold: { text: "El umbral: el voltaje al que se abren los canales de sodio y la neurona se activa.", facts: () => [['threshold', mv(M.AP.thresh)], ['rest', mv(M.AP.rest)]] },
  kin: { text: "Qué tan parecidos son los pares en un rasgo (correlaciones hipotéticas): cuantos más genes comparten, más se parecen; un hogar compartido añade un poco.", facts: () => M.KIN.map(k => [k.name, k.r.toFixed(2)]) },
  homes: { text: "Azul: el hogar. Una alfombra es un ambiente compartido; dos son ambientes separados (gemelos adoptados en familias distintas).", facts: () => [["criados por separado", "solo gemelos idénticos"]] },
  pairs: { text: "Los pares comparados. Los gemelos idénticos (rojo) comparten todos sus genes; los gemelos fraternos y los hermanos, cerca de la mitad; los hermanos adoptivos, ninguno.", facts: () => [['identical', "100% de los genes"], ["fraternos, hermanos", "cerca de 50%"], ['adoptive', '0%']] },
  generations: { text: "Seis generaciones de una población, la más antigua al frente (una ilustración hipotética).", facts: () => M.SELP.map((p, g) => [`generation ${g}`, `${M.SELN[g]} de ${M.SEL.row} (${pc(p)})`]) },
  trait: { text: "Portadores de un rasgo heredado que duplica su probabilidad de dejar descendencia. La selección, no la intención, lo propaga.", facts: s => { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return [['generation', `${k - 1}`], ['carriers', `${M.SELN[k - 1]} of ${M.SEL.row}`]]; } },
  others: { text: "Individuos sin el rasgo: su proporción disminuye porque los portadores se reproducen más que ellos.", facts: () => [["generación 0", `${M.SEL.row - M.SELN[0]} of ${M.SEL.row}`], [`generation ${SEL_LAST}`, `${M.SEL.row - M.SELN[SEL_LAST]} of ${M.SEL.row}`]] },
  ns: node('ns'), cns: node('cns'), pns: node('pns'), brain: node('brain'), cord: node('cord'), somatic: node('somatic'), auto: node('auto'), symp: node('symp'), para: node('para'),
  path: { text: "Un camino desde todo el sistema nervioso hasta una sola división.", facts: s => [['to', M.NS[leafOf(s)].name], ['does', M.NS[leafOf(s)].text]] },
  hrtrace: { text: "Frecuencia cardiaca durante diez minutos (hipotética): reposo, una alarma y la calma posterior.", facts: s => [['now', `${Math.round(M.hrAt(hrU(s)))} latidos por minuto`], ['phase', M.hrPhase(hrU(s))]] },
  sympH: { text: "La división simpática: acelera el corazón y la respiración, dilata las pupilas, frena la digestión, libera adrenalina.", facts: () => [['rate', `${M.HR.rest} → ${M.HR.alarm} latidos por minuto`]] },
  paraH: { text: "La división parasimpática: desacelera el corazón, reanuda la digestión, conserva energía.", facts: () => [['rate', `${M.HR.alarm} → ${M.HR.rest} latidos por minuto`]] },
  heart: { text: "El corazón, latiendo al ritmo de la gráfica. Ambas divisiones llegan a él; la que domina marca el paso.", facts: s => [['rate', `${Math.round(M.hrAt(hrU(s)))} latidos por minuto`]] },
  pre: { text: "La terminal del axón de la neurona emisora, con vesículas de neurotransmisor y un transportador de recaptación.", facts: () => [['releases', "neurotransmisor, de las vesículas"]] },
  spikeS: { text: "La llegada del potencial de acción: hace que las vesículas liberen su contenido.", facts: () => [['triggers', 'release']] },
  post: { text: "La neurona receptora: su dendrita lleva los sitios receptores.", facts: () => [['response', "excitada o inhibida"]] },
  receptors: { text: "Sitios receptores: cada uno encaja con un solo neurotransmisor, como una cerradura con su llave. La unión abre canales en la célula receptora.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  nt: { text: "Moléculas de neurotransmisor: liberadas, unidas y luego recuperadas por recaptación.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  dnt: { text: "El neurotransmisor propio del cerebro se une y el receptor se activa; después se separa del receptor.", facts: () => [['result', "una señal normal"]] },
  dago: { text: "Un agonista: un fármaco con forma lo bastante parecida a la del neurotransmisor como para unirse y activar el receptor.", facts: () => [['example', "morfina en los receptores de endorfinas"], ['result', "la señal, sin el transmisor"]] },
  danta: { text: "Un antagonista: un fármaco que ocupa el receptor sin activarlo, de modo que el neurotransmisor no puede unirse.", facts: () => [['examples', "curare (acetilcolina); naloxona (opioides)"], ['result', "sin señal"]] },
  drui: { text: "Un inhibidor de la recaptación: tapa el transportador, de modo que el neurotransmisor permanece en la hendidura y sigue uniéndose.", facts: () => [['examples', "ISRS (serotonina); cocaína (dopamina)"], ['result', "una señal más larga y más fuerte"]] },
  blood: { text: "El torrente sanguíneo: las hormonas llegan por él a todos los tejidos, lentamente.", facts: () => [['speed', "de segundos a minutos"], ['reach', "todo el cuerpo"]] },
  glands: { text: "Las glándulas endocrinas liberan hormonas a la sangre. La que está iluminada está liberando ahora.", facts: s => [['now', `${gland(s).name}: ${gland(s).hormone}`], ['effect', gland(s).does]] },
  hormone: { text: "Una hormona en su camino por el cuerpo.", facts: s => [['hormone', gland(s).hormone], ['from', gland(s).name]] },
  nerve: { text: "Un nervio, para comparar: su señal es rápida y va a un solo destino.", facts: () => [['speed', 'milliseconds'], ['reach', "un solo destino"]] },
  cortex: { text: "La corteza cerebral: cuatro lóbulos de un hemisferio, vistos desde el lado izquierdo, con el frente a la izquierda.", facts: s => [['lit', lobe(s).name], ['does', lobe(s).does]] },
  strips: { text: "La corteza motora (parte posterior del lóbulo frontal) y la corteza somatosensorial (parte anterior del lóbulo parietal), a cada lado de la cisura central. Cada una atiende el lado opuesto del cuerpo.", facts: () => [["corteza motora", "movimiento voluntario"], ["corteza somatosensorial", "tacto y posición del cuerpo"]] },
  language: { text: "El área de Broca (hablar) y el área de Wernicke (comprender), en el hemisferio izquierdo en la mayoría de las personas.", facts: () => [["Afasia de Broca", "habla entrecortada, comprensión intacta"], ["Afasia de Wernicke", "habla fluida, poco sentido"]] },
  brainstem: { text: "El tronco encefálico: el mesencéfalo, la protuberancia y el bulbo raquídeo, con el sistema reticular activador recorriéndolos.", facts: () => [['medulla', "latido del corazón, respiración"], ["sistema reticular activador", 'arousal']] },
  cerebellum: { text: "El cerebelo: equilibrio, coordinación y sincronización, y recuerdos de cómo hacer las cosas.", facts: () => [["afectado por", 'alcohol']] },
  limbic: { text: "Debajo de la corteza: el tálamo, el hipotálamo y la hipófisis, la amígdala, el hipocampo y el centro de recompensa.", facts: s => [['lit', inner(s).name], ['does', inner(s).does]] },
  callosum: { text: "El cuerpo calloso: millones de axones que unen los dos hemisferios.", facts: () => [["cortado en", "la cirugía de cerebro dividido"]] },
  hemis: { text: "Hemisferios izquierdo y derecho, vistos desde arriba. Cada uno siente y mueve el lado opuesto del cuerpo.", facts: () => [['language', "por lo general el izquierdo"], ["campo visual izquierdo", "va al hemisferio derecho"]] },
  callosumS: { text: "El cuerpo calloso: azul. Una vez cortado, los hemisferios ya no pueden compartir lo que cada uno sabe.", facts: s => [['now', M.splitU(M.U(s, 'split')).cut ? 'cut' : 'intact']] },
  eyes: { text: "Ambos ojos envían el campo visual izquierdo al hemisferio derecho, a través del quiasma óptico.", facts: () => [['crossing', "en el quiasma óptico"]] },
  object: { text: `Imagen de ${M.WORD}, mostrada por un instante en el campo visual izquierdo.`, facts: () => [["vista por", "el hemisferio derecho"]] },
  hand: { text: "La mano izquierda, movida por el hemisferio derecho: puede elegir lo que el hemisferio derecho vio.", facts: () => [["controlada por", "el hemisferio derecho"]] },
  info: { text: "La imagen en su camino por el cerebro.", facts: s => { const p = M.splitU(M.U(s, 'split')); return [["cuerpo calloso", p.cut ? 'cut' : 'intact'], ['result', p.cut ? "no puede nombrarlo; la mano izquierda lo elige" : "lo nombra"]]; } },
  night: { text: "Noche: las horas oscuras, cuando el NSQ ordena a la glándula pineal liberar melatonina.", facts: () => [['dark', `${M.clockStr(M.NIGHT[0])} to ${M.clockStr(M.NIGHT[1])}`]] },
  alert: { text: "Estado de alerta a lo largo de un día (una curva ilustrativa): mínimo antes del amanecer, una caída después de comer, un máximo por la noche.", facts: s => [['time', M.clockStr(hour(s))], ['alertness', pc(M.alertAt(hour(s)))]] },
  melatonin: { text: "Melatonina, de la glándula pineal: sube en la oscuridad y la luz de la mañana la apaga (una curva ilustrativa).", facts: s => [['time', M.clockStr(hour(s))], ['melatonin', pc(M.melAt(hour(s)))]] },
  hypnogram: { text: "Un hipnograma: la etapa del sueño a lo largo de una noche idealizada, en ciclos de unos 90 minutos.", facts: s => [["horas de sueño", night(s).toFixed(1)], ['stage', M.EEG[M.stageAt(night(s))].name]] },
  rem: { text: "Periodos REM: cada uno más largo que el anterior.", facts: () => remMin.map((m, i) => [`REM ${i + 1}`, `${m} min`]) },
  eeg: { text: "Un segundo de EEG en la etapa en que va la noche.", facts: s => { const k = M.stageAt(night(s)); return [['stage', M.EEG[k].name], ['waves', M.EEG[k].wave]]; } },
  absolute: { text: "Detección frente a intensidad (hipotética): el umbral absoluto es donde se detecta la mitad de los ensayos.", facts: s => { const x = M.threshX(M.U(s, 'thresh')); return [['intensity', x.toFixed(1)], ['detected', `${Math.round(M.detect(x))}%`]]; } },
  weber: { text: `Ley de Weber: la diferencia apenas perceptible crece en proporción al estímulo (aquí, hipotéticamente, ${100 * M.WEBER.k}%).`, facts: s => { const w = M.weberW(M.U(s, 'thresh')); return [['holding', `${Math.round(w)} g`], ['notices', `${M.jnd(w).toFixed(1)} g`]]; } },
  eyeball: { text: "El ojo en corte transversal: la córnea y el iris al frente, la esclerótica blanca alrededor.", facts: () => [["entra la luz", "córnea → pupila → cristalino → retina"]] },
  lens: { text: "El cristalino: dobla la luz para enfocarla en la retina, y se engruesa para ver de cerca (acomodación).", facts: () => [['image', "invertida y al revés"]] },
  retina: { text: "La retina: los bastones y los conos transducen la luz en señales neuronales.", facts: () => [['rods', "poca luz, periferia, sin color"], ['cones', "color y detalle, concentrados en la fóvea"], ['ratio', `unos ${M.RODS_PER_CONE} bastones por cono`]] },
  opticnerve: { text: "El nervio óptico lleva las señales al cerebro. Donde sale no hay receptores: el punto ciego.", facts: () => [['route', "tálamo → lóbulo occipital"]] },
  objectE: { text: "Un objeto frente al ojo.", facts: () => [["en la retina", "invertida"]] },
  image: { text: "Los rayos de luz se cruzan al atravesar el cristalino, y la imagen cae invertida en la retina.", facts: () => [["corregida por", "el cerebro"]] },
  cones: { text: "Sensibilidad de los tres conos (curvas simplificadas). Una longitud de onda se codifica con la proporción de sus respuestas: teoría tricromática.", facts: s => { const nm = M.nmAt(M.U(s, 'eye')); return [['wavelength', `${Math.round(nm)} nm`], ...M.CONES.map(c => [`${c.key} cones`, pc(M.coneAt(c, nm))])]; } },
  middle: { text: "El tímpano y los tres huesecillos del oído medio (martillo, yunque, estribo), que llevan la vibración a la ventana oval.", facts: () => [["daño aquí", "pérdida auditiva de conducción"]] },
  sound: { text: "Llega una onda sonora: la frecuencia da el tono, la amplitud da el volumen.", facts: () => [["rango humano", `${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`]] },
  cochlea: { text: "La cóclea, desenrollada: un tubo lleno de líquido desde la ventana oval (base) hasta su punta (ápice).", facts: () => [["daño aquí", "pérdida auditiva neurosensorial"]] },
  basilar: { text: "La membrana basilar, que lleva las células ciliadas. Cada frecuencia la hace vibrar al máximo en un solo lugar: teoría del lugar.", facts: s => { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return [['tone', `${f.toLocaleString('en-US')} Hz`], ['peaks', `${tone(f)} del camino del ápice a la base`]]; } },
  spinal: { text: "La médula espinal y el cerebro. El dolor se siente cuando la señal llega al cerebro.", facts: () => [['gate', "en la médula espinal"]] },
  skin: { text: "La piel, donde está la lesión.", facts: () => [['receptors', "presión, calor, frío, dolor"]] },
  painfiber: { text: "Fibras nerviosas pequeñas que llevan señales de dolor.", facts: s => [['gate', M.gateU(M.U(s, 'gate')) < 0.5 ? "abierta: pasan" : "cerrada: contenidas"]] },
  touchfiber: { text: "Fibras nerviosas grandes que llevan tacto y presión. Frotar el lugar las activa, y cierran la compuerta.", facts: s => [['active', M.gateU(M.U(s, 'gate')) > 0.5 ? 'yes' : 'no']] },
  gate: { text: "La compuerta en la médula espinal (Melzack y Wall, 1965): se abre con la actividad de las fibras pequeñas y se cierra con la de las fibras grandes y con el cerebro.", facts: s => [['now', M.gateU(M.U(s, 'gate')) < 0.5 ? 'open' : 'closed']] },
};
