// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; data marked hypothetical or illustrative are invented to show a
// pattern, and the published results (Miller, Ebbinghaus, Loftus and Palmer) are the published figures.
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MS = M.MILLER, G = M.GLASS, I = M.IQ;
const ebbTable = tbl(["tiempo desde el aprendizaje", ...M.EBB_T.slice(0, 4)], [['savings', ...M.EBB.slice(0, 4).map(r => `${r[1]}%`)]]) +
  tbl(["tiempo desde el aprendizaje", ...M.EBB_T.slice(4)], [['savings', ...M.EBB.slice(4).map(r => `${r[1]}%`)]]);
const ctxTable = tbl(['learned', "evaluados en tierra", "evaluados bajo el agua"], [["en tierra", M.CTX[0].words, M.CTX[1].words], ['underwater', M.CTX[2].words, M.CTX[3].words]]);
const glassTable = tbl(["pregunta una semana antes", "dijeron que sí hubo vidrios rotos"], G.map(g => [g.verb === 'no speed question' ? "sin pregunta sobre la velocidad" : `‘…cuando se ${g.verb} entre sí?’`, `${g.yes} de ${g.n} (${pc(g.yes / g.n)})`]));

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Cognición", sub: "percepción, pensamiento, memoria e inteligencia",
    body: `
      <p class="lede">La cognición es todo lo que la mente hace con la información: recibirla y darle sentido, pensar y decidir con ella, almacenarla y recuperarla, y las capacidades que intentan medir las pruebas de inteligencia.</p>
      <p>La figura sigue la información a través de la memoria tal como la representa el <b>modelo multialmacén</b>. En cada ciclo llegan ${M.STORE.n} estímulos (una ilustración, no datos). La mayoría se desvanece de la <b>memoria sensorial</b> en unos instantes porque nadie les prestó atención. Los ${M.STORE_ATT} que reciben atención (rojo) entran en la <b>memoria a corto plazo</b> y se mantienen vivos mediante el repaso; ${M.STORE_LTM} de ellos se <b>codifican</b> en la <b>memoria a largo plazo</b>, de la cual la <b>recuperación</b> puede traerlos de vuelta.</p>
      <p>Este capítulo cubre, en orden:</p>
      <ul>
        <li><b>Percepción</b> (2.1): cómo organiza el cerebro la sensación, qué deja entrar la atención y cómo vemos la profundidad.</li>
        <li><b>Pensamiento</b> (2.2): conceptos y prototipos, resolución de problemas, y los atajos y sesgos del juicio.</li>
        <li><b>Memoria</b> (2.3–2.7): sus sistemas, luego la codificación, el almacenamiento, la recuperación y el olvido, y cómo se reconstruyen los recuerdos cada vez que se evocan.</li>
        <li><b>Inteligencia</b> (2.8): teorías de lo que es, cómo se construyen y califican las pruebas, y qué hace que una prueba sea confiable, válida y justa.</li>
      </ul>
      <p>El examen AP da a esta unidad el 15–25% de su peso. La mayoría de las preguntas describen una situación (un estudiante que estudia, un testigo, una prueba) y preguntan qué concepto muestra, o piden leer el diseño y los datos de un estudio.</p>`,
    cam: { target: [ST.stores + 0.6, 2.4, 0], az: -8, el: 14, dist: 72 }, lit: 'items', look: {}, scene: 'stores',
    fig: "La información a través de la memoria",
  },
  {
    kicker: '2.1', title: "Percepción", sub: "procesamiento ascendente y descendente; agrupación de la Gestalt",
    body: `
      <p class="lede">La <b>sensación</b> es la detección de energía por los sentidos; la <b>percepción</b> es la organización e interpretación que el cerebro hace de ella. La misma entrada puede percibirse de maneras distintas.</p>
      <ul>
        <li>El <b>procesamiento ascendente</b> construye una percepción a partir de los rasgos básicos de la entrada: líneas, bordes, colores.</li>
        <li>El <b>procesamiento descendente</b> usa lo que ya sabes y esperas para interpretarla. Por eso puedes leer una palabra manuscrita desordenada, o oír palabras en una canción que conoces.</li>
        <li>Los <b>esquemas</b> son marcos mentales que organizan el conocimiento y guían lo que esperas. Un <b>conjunto perceptual</b> es una disposición a percibir una cosa y no otra, determinada por esquemas, contexto, expectativas, emociones y cultura: si te dicen que un dibujo ambiguo es un pato, ves un pato.</li>
      </ul>
      <p>La <b>psicología de la Gestalt</b> (Wertheimer, Köhler, Koffka) sostenía que el todo es distinto de la suma de sus partes: la mente agrupa los rasgos en totalidades con reglas propias. La figura toma ${M.GRID * M.GRID} discos idénticos y cambia una sola cosa a la vez:</p>
      <ul>
        <li><b>Figura y fondo</b>: los discos destacan como figuras contra el tablero, que es su fondo. En las imágenes reversibles (un jarrón o dos rostros) ambos intercambian lugares.</li>
        <li><b>Proximidad</b>: las cosas cercanas entre sí se agrupan. Si deslizas las columnas en pares, ves tres pares.</li>
        <li><b>Semejanza</b>: las cosas parecidas en color, forma o tamaño se agrupan. Si coloreas filas alternas, ves filas.</li>
        <li><b>Cierre</b>: los huecos se rellenan para ver una forma completa y conocida. Cuatro arcos se ven como un solo círculo.</li>
      </ul>
      <p>Nada en los discos cambia de una agrupación a otra: la agrupación la hace quien percibe.</p>`,
    cam: { target: [ST.gestalt, 3.4, 0], az: -6, el: 6, dist: 46 }, lit: 'discs', look: {}, scene: 'gestalt',
    fig: "La mente agrupa lo que ve",
  },
  {
    kicker: '2.1', title: "Atención", sub: "atención selectiva, el efecto de fiesta de cóctel y lo que no logramos ver",
    body: `
      <p class="lede">En cada momento los sentidos reciben mucho más de lo que la mente puede procesar. La <b>atención selectiva</b> enfoca la conciencia en una pequeña parte, y el resto pasa casi inadvertido.</p>
      <ul>
        <li><b>Efecto de fiesta de cóctel</b>: en una sala ruidosa sigues una conversación, y aun así tu propio nombre dicho en otro lugar capta tu atención, de modo que lo no atendido se vigila en cierta medida (Cherry, 1953, estudió la escucha de uno de dos mensajes).</li>
        <li><b>Ceguera por falta de atención</b>: no ver un objeto visible cuando la atención está dirigida a otra cosa. En el estudio de Simons y Chabris (1999), los espectadores contaban los pases de los jugadores de blanco. Una persona disfrazada de gorila cruzó el juego, se detuvo y se golpeó el pecho; cerca de la mitad de los espectadores nunca lo notó.</li>
        <li><b>Ceguera al cambio</b>: no notar un cambio en la escena, como un interlocutor sustituido por otra persona mientras una puerta pasaba entre ellos.</li>
      </ul>
      <p>En la figura, la atención (el reflector azul) sigue la pelota mientras pasa entre el equipo blanco, con ${M.PASSES} pases por ciclo. El gorila (rojo) cruza el piso a plena vista, fuera del reflector.</p>
      <p>La lección para el examen: percibimos aquello a lo que atendemos, no todo lo que tenemos enfrente. Los testigos presenciales, los conductores que usan el teléfono y cualquiera absorto en una tarea son vulnerables a ello.</p>`,
    cam: { target: [ST.attend, 1.8, 0], az: -10, el: 26, dist: 46 }, lit: 'spot', look: {}, scene: 'attend',
    fig: "Contar pases y no ver al gorila",
  },
  {
    kicker: '2.1', title: "Profundidad, constancia y movimiento", sub: "claves binoculares y monoculares; constancia perceptual; movimiento aparente",
    body: `
      <p class="lede">La imagen en cada retina es plana, y aun así vemos un mundo en tres dimensiones. El cerebro recupera la profundidad a partir de claves; los bebés muestran percepción de la profundidad cuando empiezan a gatear (el acantilado visual de Gibson y Walk, 1960).</p>
      <p>Las <b>claves binoculares</b> necesitan los dos ojos:</p>
      <ul>
        <li><b>Disparidad retiniana</b>: los ojos están separados por unos centímetros, así que cada uno recibe una imagen ligeramente distinta. Cuanto más cerca está el objeto, mayor es la diferencia entre ellas.</li>
        <li><b>Convergencia</b>: los ojos giran hacia adentro para mirar un objeto cercano, y el cerebro lee cuánto giran. En la figura, el ángulo entre las líneas de visión crece de ${M.convergence(M.DEPTH[1]).toFixed(0)}° a ${M.convergence(M.DEPTH[0]).toFixed(0)}° cuando el objeto pasa de ${M.DEPTH[1]} a ${M.DEPTH[0]} unidades de distancia.</li>
      </ul>
      <p>Las <b>claves monoculares</b> funcionan con un solo ojo, y son las que usan los pintores en un lienzo plano (la imagen de la figura):</p>
      <ul>
        <li><b>Tamaño relativo</b>: de dos objetos que se suponen del mismo tamaño, el que tiene la imagen más pequeña parece más lejano (los dos postes).</li>
        <li><b>Perspectiva lineal</b>: las líneas paralelas, como los rieles, parecen converger con la distancia.</li>
        <li><b>Gradiente de textura</b>: la textura de una superficie se vuelve más fina y más densa con la distancia (los durmientes).</li>
        <li><b>Superposición</b>: un objeto que tapa parcialmente a otro se ve más cercano.</li>
        <li><b>Claridad relativa</b>: los objetos brumosos y menos nítidos parecen más lejanos.</li>
      </ul>
      <p>La <b>constancia perceptual</b> mantiene estables los objetos aunque sus imágenes cambien: la <b>constancia de tamaño</b> (una persona que se aleja no parece encogerse), la <b>constancia de forma</b> (una puerta que se abre sigue viéndose rectangular) y la <b>constancia de luminosidad (color)</b> (el papel blanco se ve blanco en la sombra). El <b>movimiento aparente</b> es el movimiento que se ve donde no lo hay, como en la rápida serie de fotogramas fijos de una película.</p>`,
    cam: { target: [ST.depth - 1.2, 2.4, 0], az: -18, el: 30, dist: 50 }, lit: 'sight', look: {}, scene: 'depth',
    fig: "Dos ojos y una imagen",
  },
  {
    kicker: '2.2', title: "Conceptos, prototipos y esquemas", sub: "cómo el pensamiento organiza el mundo",
    body: `
      <p class="lede">El pensamiento funciona con <b>conceptos</b>: agrupaciones mentales de objetos, sucesos, ideas o personas semejantes. ‘Ave’ te permite saber que algo que nunca has visto pondrá huevos y tendrá plumas.</p>
      <ul>
        <li>A menudo formamos conceptos en torno a un <b>prototipo</b>, una imagen mental o el mejor ejemplo de la categoría (investigación de Eleanor Rosch). Para la mayoría de los estadounidenses un petirrojo es un ave más típica que un pingüino.</li>
        <li>Cuanto más se acerca un caso nuevo al prototipo, más rápida y fácilmente lo ubicamos en la categoría. ‘¿Un gorrión es un ave?’ se responde más rápido que ‘¿Un pingüino es un ave?’, y los casos difusos (¿un jitomate es una verdura?) son lentos y discutidos.</li>
      </ul>
      <p>En la figura (una ilustración, no distancias medidas) los miembros del concepto se sitúan a distancias del prototipo según qué tan típicos son. Cada sonda (azul) se juzga por su parecido con el petirrojo: el gorrión cae cerca y se juzga rápido, el pingüino cerca del borde y despacio, y el murciélago fuera.</p>
      <p>Los <b>esquemas</b> son marcos más amplios de conceptos: lo que implica ir a un restaurante o estar en un salón de clases. Jean Piaget describió dos maneras en que cambian:</p>
      <ul>
        <li><b>Asimilación</b>: interpretar una experiencia nueva en términos de un esquema existente (un niño pequeño llama ‘guau’ a todo animal de cuatro patas).</li>
        <li><b>Acomodación</b>: cambiar un esquema para ajustarlo a la información nueva (aprender que los gatos no son perros).</li>
      </ul>`,
    cam: { target: [ST.proto + 0.8, 0.6, 0], az: -8, el: 38, dist: 40 }, lit: 'proto', look: {}, scene: 'proto',
    fig: "Un concepto en torno a su prototipo",
  },
  {
    kicker: '2.2', title: "Resolver problemas", sub: "algoritmos y heurísticas; actitud mental y fijeza funcional; creatividad",
    body: `
      <p class="lede">Dos estrategias para un problema: seguir un procedimiento que seguro funciona, o tomar un atajo que casi siempre funciona.</p>
      <ul>
        <li>Un <b>algoritmo</b> es un procedimiento metódico, paso a paso, que garantiza una solución: probar todas las ordenaciones posibles de las letras de un anagrama. Seguro, pero muchas veces lento.</li>
        <li>Una <b>heurística</b> es una estrategia de pensamiento sencilla, una regla práctica, que es rápida pero puede fallar: probar primero las combinaciones de letras más probables.</li>
      </ul>
      <p>En la figura la respuesta está en una de ${M.SEARCH.n} cajas. El algoritmo las abre en orden y la encuentra en el intento ${M.ALG_CHECKS}; la heurística prueba los lugares que señala la experiencia (azul) y la encuentra en el intento ${M.HEU_CHECKS}. Si la respuesta hubiera estado en un lugar improbable, la heurística habría sido la lenta.</p>
      <p>Obstáculos para resolver problemas:</p>
      <ul>
        <li><b>Predisposición mental</b> (set mental): abordar un problema como funcionó antes. En los problemas de jarras de agua de Luchins, las personas que habían resuelto varios con una fórmula larga seguían usándola cuando una más simple bastaba.</li>
        <li><b>Fijeza funcional</b>: pensar en un objeto solo con su función habitual. En el problema de la vela de Duncker, a quienes se les daba una vela, cerillos y una caja de tachuelas les costaba ver la caja como un soporte para la vela.</li>
      </ul>
      <p>Las <b>funciones ejecutivas</b>, ubicadas sobre todo en los lóbulos frontales, son las habilidades cognitivas que dirigen la resolución de problemas: planear, organizar, mantener metas en mente, cambiar de estrategia e inhibir impulsos. También hacen posible el <b>pensamiento crítico</b>: valorar la evidencia y cuestionar los supuestos antes de llegar a una conclusión.</p>
      <p>La <b>creatividad</b> es la capacidad de producir ideas que son a la vez novedosas y valiosas. Se apoya en el <b>pensamiento divergente</b>, que amplía el número de soluciones posibles (¿cuántos usos tiene un ladrillo?), y en el <b>pensamiento convergente</b>, que reduce las posibilidades a la mejor (un reactivo de opción múltiple).</p>`,
    cam: { target: [ST.search, 1.4, 0], az: -4, el: 48, dist: 38 }, lit: 'lids', look: {}, scene: 'search',
    fig: "Todos los lugares en orden, o los más probables",
  },
  {
    kicker: '2.2', title: "Juicios y decisiones", sub: "heurísticas, encuadre, priming y falacias",
    body: `
      <p class="lede">Amos Tversky y Daniel Kahneman mostraron que los juicios rápidos se apoyan en heurísticas que producen errores predecibles.</p>
      <ul>
        <li><b>Heurística de representatividad</b>: juzgar la probabilidad de algo por cuánto se parece a un prototipo, ignorando las tasas base. Si se dice que un hombre callado ama la poesía, la gente supone ‘profesor de letras clásicas’ en lugar de ‘conductor de camiones’, aunque los conductores de camiones superan por mucho a los profesores de letras clásicas.</li>
        <li><b>Heurística de disponibilidad</b>: juzgar qué tan probable es un suceso por la facilidad con que vienen a la mente ejemplos. Los sucesos vívidos, recientes y muy difundidos (un accidente aéreo, el ataque de un tiburón) parecen más comunes de lo que son.</li>
        <li><b>Encuadre</b>: la manera de plantear un asunto cambia las decisiones y los juicios. La carne molida etiquetada como ‘75% magra’ se prefiere a la misma carne etiquetada como ‘25% grasa’; una cirugía con ‘90% de supervivencia’ se elige más que una con ‘10% de mortalidad’.</li>
        <li><b>Priming</b> (preactivación): activar asociaciones, muchas veces sin darse cuenta, que moldean lo que percibes, recuerdas y decides después.</li>
        <li><b>Falacia del costo hundido</b>: seguir invirtiendo en algo por lo que ya se gastó en ello (quedarse a ver una mala película porque el boleto ya está pagado).</li>
        <li><b>Falacia del apostador</b>: creer que los sucesos azarosos se ven afectados por los anteriores, de modo que tras una racha de un resultado el otro ‘ya toca’.</li>
      </ul>
      <p>La figura lanza una moneda justa. Antes de cualquier lanzamiento, cinco águilas seguidas tienen probabilidad ½<sup>5</sup> = ${pc(M.RUN5, 1)}. Pero una vez que han caído cuatro, la quinta sigue siendo ${pc(M.P_HEADS)} águila: la moneda no tiene memoria. Las barras del siguiente lanzamiento nunca se mueven, sea cual sea la racha.</p>
      <p>Errores relacionados que puedes encontrar: el <b>sesgo de confirmación</b> (buscar evidencia que respalde lo que ya crees) y el <b>exceso de confianza</b> (tener más confianza de la que corresponde a los aciertos).</p>`,
    cam: { target: [ST.coins - 1.2, 2.2, 0], az: -6, el: 18, dist: 52 }, lit: 'chance', look: {}, scene: 'coins',
    fig: "La moneda no tiene memoria",
  },
  {
    kicker: '2.3', title: "Introducción a la memoria", sub: "codificación, almacenamiento y recuperación; el modelo multialmacén",
    body: `
      <p class="lede">La <b>memoria</b> es el aprendizaje que persiste en el tiempo. Requiere tres procesos: la <b>codificación</b> (meter la información), el <b>almacenamiento</b> (conservarla) y la <b>recuperación</b> (sacarla de nuevo).</p>
      <p>El <b>modelo multialmacén</b> (Atkinson y Shiffrin, 1968) describe la memoria en tres etapas:</p>
      ${tbl(['store', 'holds', "cuánto dura"], [["memoria sensorial", "un registro amplio y breve de toda la entrada sensorial", `icónica (vista): ${M.SENSE.iconic}; ecoica (sonido): ${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} segundos`], ["memoria a corto plazo", `unos ${MS.span} ± ${MS.pm} elementos`, `menos de unos ${M.STM_S} segundos sin repaso`], ["memoria a largo plazo", "prácticamente ilimitada", "hasta toda la vida"]])}
      <ul>
        <li>La <b>atención</b> pasa la información de la memoria sensorial a la memoria a corto plazo; el resto se pierde.</li>
        <li>El <b>repaso de mantenimiento</b>, repetir la información, la conserva en la memoria a corto plazo (el bucle sobre la caja en la figura).</li>
        <li>La <b>codificación</b> la pasa a la memoria a largo plazo; la <b>recuperación</b> la trae de vuelta a la memoria a corto plazo, donde eres consciente de ella.</li>
      </ul>
      <p>Investigadores posteriores refinaron el modelo: la memoria a corto plazo es una <b>memoria de trabajo</b> activa (página siguiente), y cierta información llega a la memoria a largo plazo de forma automática, sin repaso. El modelo de <b>niveles de procesamiento</b> (Craik y Lockhart, 1972) explica la retención por la profundidad con que se procesa la información y no por el almacén en que está (página 2.4).</p>`,
    cam: { target: [ST.stores - 1.2, 2.6, 0], az: 8, el: 10, dist: 60 }, lit: 'stm', look: {}, scene: 'stores',
    fig: "Tres almacenes",
  },
  {
    kicker: '2.3', title: "Memoria de trabajo y memoria a largo plazo", sub: "el modelo de la memoria de trabajo; memoria explícita e implícita; la memoria en el cerebro",
    body: `
      <p class="lede">Alan Baddeley y Graham Hitch (1974) reformularon la memoria a corto plazo como <b>memoria de trabajo</b>: un espacio de trabajo que retiene y manipula información mientras la usas.</p>
      <ul>
        <li>El <b>ejecutivo central</b> dirige la atención y coordina las demás partes (en rojo en la figura, enviando la atención a un ayudante a la vez).</li>
        <li>El <b>bucle fonológico</b> retiene sonidos y palabras al repasarlos, como repetir un número de teléfono.</li>
        <li>La <b>agenda visoespacial</b> retiene imágenes y la disposición espacial, como imaginar el camino a casa.</li>
        <li>El <b>búfer episódico</b> (añadido por Baddeley en 2000) une las partes con la memoria a largo plazo en un solo episodio.</li>
      </ul>
      <p>Como el bucle y la agenda son independientes, una tarea verbal y una visual interfieren menos entre sí que dos tareas verbales.</p>
      <p>La <b>memoria a largo plazo</b> es de dos grandes tipos:</p>
      ${tbl(['kind', "qué es", 'example'], [["explícita (declarativa)", "hechos y experiencias que conoces conscientemente y puedes declarar", ''], ["· episódica", "experiencias personales, ligadas a un tiempo y un lugar", "tu primer día de preparatoria"], ["· semántica", "hechos y conocimientos generales", "París es la capital de Francia"], ["implícita (no declarativa)", "retenida sin recuerdo consciente", ''], ["· procedimental", "habilidades y hábitos", "andar en bicicleta, mecanografiar"]])}
      <p>La <b>memoria prospectiva</b> es recordar hacer algo en el futuro (tomar un medicamento a las 8 p. m.).</p>
      <p><b>En el cerebro.</b> El <b>hipocampo</b> es clave para formar nuevos recuerdos explícitos, que luego se consolidan para almacenarse en la corteza; el <b>cerebelo</b> y los ganglios basales apoyan los recuerdos implícitos, como los reflejos condicionados y las habilidades; los lóbulos frontales apoyan la memoria de trabajo. A nivel de las sinapsis, la <b>potenciación a largo plazo</b> (PLP) es el aumento duradero de la fuerza de una sinapsis tras una estimulación breve y rápida, y se cree que es una base neural del aprendizaje y la memoria.</p>`,
    cam: { target: [ST.wm, 2.8, 0], az: -4, el: 10, dist: 44 }, lit: 'exec', look: {}, scene: 'wm',
    fig: "Un espacio de trabajo con sus ayudantes",
  },
  {
    kicker: '2.4', title: "Codificar los recuerdos", sub: "procesamiento automático y con esfuerzo; niveles de procesamiento; agrupación en bloques y recursos mnemotécnicos",
    body: `
      <p class="lede">Parte de la información se codifica sin intentarlo; mucha exige esfuerzo, y la manera en que la codificas decide qué tan bien la recordarás.</p>
      <ul>
        <li><b>Procesamiento automático</b>: codificación inconsciente de información incidental, como dónde estuviste esta mañana, cuántas veces has visto una palabra o el orden de los sucesos del día.</li>
        <li><b>Procesamiento con esfuerzo</b>: codificación que requiere atención y esfuerzo consciente, como aprender los términos de esta página.</li>
      </ul>
      <p><b>Niveles de procesamiento</b> (Craik y Lockhart, 1972): el <b>procesamiento superficial</b> codifica lo externo, las letras de una palabra (estructural) o su sonido (fonémico); el <b>procesamiento profundo</b> codifica su significado (semántico). Un procesamiento más profundo da mejor retención. Relacionar el material contigo mismo, el <b>efecto de autorreferencia</b>, es especialmente profundo.</p>
      <p>Formas de codificar más:</p>
      <ul>
        <li><b>Agrupación en bloques</b>: organizar los elementos en unidades conocidas y manejables. En la figura, ${M.LETTERS.length} letras son más de lo que la memoria a corto plazo retiene una por una (${MS.span} ± ${MS.pm}, Miller, ${MS.year}); reagrupadas como ${M.CHUNKS.join(', ')}, son ${M.CHUNKS.length} bloques, muy dentro de su capacidad.</li>
        <li><b>Recursos mnemotécnicos</b>: ayudas para la memoria, a menudo imágenes vívidas u organización. El <b>método de loci</b> coloca cada elemento en un punto de un recorrido conocido y lo ‘camina’ para recordarlos; los acrónimos (ROY G BIV) y las rimas son otros.</li>
        <li><b>Categorías y jerarquías</b>: organizar el material en conceptos amplios divididos en otros más estrechos, como hace un esquema.</li>
      </ul>`,
    cam: { target: [ST.chunk, 1.4, -0.6], az: -4, el: 26, dist: 42 }, lit: 'chunks', look: {}, scene: 'chunk',
    fig: "Doce letras, cuatro bloques",
  },
  {
    kicker: '2.4', title: "Posición serial y espaciado", sub: "primacía y recencia; práctica distribuida",
    body: `
      <p class="lede">Aprende una lista e intenta recordarla de inmediato: recuerdas mejor los primeros y los últimos elementos. Este es el <b>efecto de posición serial</b>.</p>
      <ul>
        <li><b>Efecto de primacía</b>: mejor recuerdo de los primeros elementos. Se repasaron más, así que más de ellos llegaron a la memoria a largo plazo.</li>
        <li><b>Efecto de recencia</b>: mejor recuerdo de los últimos elementos, que siguen en la memoria a corto plazo cuando empieza el recuerdo.</li>
      </ul>
      <p>La figura grafica datos inventados con el patrón clásico: el porcentaje de personas que recuerdan cada palabra de una lista de ${M.SERIAL.now.length} palabras. Con recuerdo inmediato (rojo), la curva tiene forma de U: ${M.SERIAL.now[0]}% para la primera palabra, ${Math.min(...M.SERIAL.now)}% en medio y ${M.SERIAL.now.at(-1)}% para la última. Tras una demora ocupada en contar hacia atrás (azul), la memoria a corto plazo se ha vaciado: el efecto de recencia desaparece y el de primacía permanece.</p>
      <p>Ese patrón es evidencia de almacenes separados a corto y a largo plazo. En una pregunta de ‘¿qué efecto es?’, pregunta qué extremo de la lista está favorecido y cuándo ocurrió el recuerdo.</p>
      <p>El <b>efecto de espaciado</b>: retenemos mejor la información cuando el estudio se distribuye en el tiempo (<b>práctica distribuida</b>) que cuando se concentra en una sola sesión (<b>práctica masiva</b>), incluso con el mismo tiempo total. Ebbinghaus lo notó en la década de 1880. Estudiar espaciado y autoevaluarse supera a una noche de relectura.</p>`,
    cam: { target: [ST.serial, 3.0, 0], az: -4, el: 6, dist: 42 }, lit: 'now', look: {}, scene: 'serial',
    fig: "Lo primero y lo último se recuerdan mejor",
  },
  {
    kicker: '2.5', title: "Almacenar los recuerdos", sub: "memoria sensorial, a corto plazo y a largo plazo; consolidación; amnesia",
    body: `
      <p class="lede">Cada almacén tiene su propia capacidad y duración.</p>
      <ul>
        <li>La <b>memoria sensorial</b> guarda, muy brevemente, una copia casi completa de lo que registran los sentidos. La <b>memoria icónica</b> (visión) dura ${M.SENSE.iconic}: en los experimentos de George Sperling (1960), las personas que veían un instante una cuadrícula de letras podían decir cualquier fila indicada justo después de que desaparecía, pero no la cuadrícula completa. La <b>memoria ecoica</b> (audición) dura de ${M.SENSE.echoic[0]} a ${M.SENSE.echoic[1]} segundos, así que aún puedes ‘repetir’ lo que alguien acaba de decir.</li>
        <li>La <b>memoria a corto plazo</b> retiene unos ${MS.span} ± ${MS.pm} elementos (George Miller, ${MS.year}); trabajos posteriores sugieren unos ${M.COWAN} fragmentos. Sin repaso, se desvanece en unos ${M.STM_S} segundos.</li>
        <li>La <b>memoria a largo plazo</b> tiene una capacidad prácticamente ilimitada y puede durar toda la vida.</li>
      </ul>
      <p>La figura muestra la forma que hallaron Peterson y Peterson (1959) al dar a las personas tres consonantes y hacerlas contar hacia atrás de tres en tres para que no pudieran repasarlas (valores ilustrativos): el recuerdo cae bruscamente en pocos segundos, de ${Math.round(M.recallAt(0))} % de inmediato a cerca de ${Math.round(M.recallAt(M.DECAY.max))} % después de ${M.DECAY.max} segundos.</p>
      <p>El <b>repaso de mantenimiento</b> (simple repetición) mantiene la información en la memoria a corto plazo; el <b>repaso elaborativo</b> (vincularla con lo que sabes) ayuda a pasarla al almacén a largo plazo.</p>
      <p>La <b>consolidación de la memoria</b> es el almacenamiento neuronal de un recuerdo a largo plazo: con el tiempo, y sobre todo durante el sueño, los recuerdos formados con ayuda del hipocampo se estabilizan en la corteza. La <b>memoria autobiográfica</b> es la memoria de los hechos de la propia vida, una mezcla de memoria episódica y semántica. Muy pocas personas con <b>memoria autobiográfica altamente superior</b> (hipertimesia) pueden recordar los sucesos de casi todos los días de su vida.</p>
      <p><b>Cuando falla el almacenamiento.</b> Las lesiones, las enfermedades y el desarrollo pueden afectar el almacenamiento. La <b>amnesia</b> es la pérdida de memoria, por lo general por una lesión o enfermedad cerebral:</p>
      <ul>
        <li><b>Amnesia anterógrada</b>: incapacidad de formar recuerdos nuevos después de la lesión. Henry Molaison (‘H.M.’), a quien en 1953 una cirugía le extirpó gran parte de ambos lóbulos temporales mediales, incluido el hipocampo, no podía formar nuevos recuerdos explícitos, pero mejoraba con la práctica en una tarea de dibujo en espejo: su memoria implícita (procedimental) estaba intacta.</li>
        <li><b>Amnesia retrógrada</b>: incapacidad de recuperar recuerdos formados antes de la lesión.</li>
        <li><b>Amnesia infantil</b>: los adultos recuerdan poco o nada de antes de los 3–4 años aproximadamente, cuando las áreas cerebrales de la memoria explícita duradera aún se están desarrollando.</li>
        <li>La <b>enfermedad de Alzheimer</b> es una enfermedad cerebral progresiva que suele empezar con dificultad para formar recuerdos nuevos y luego va erosionando los más antiguos.</li>
      </ul>`,
    cam: { target: [ST.decay, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'stmcurve', look: {}, scene: 'decay',
    fig: "Memoria a corto plazo sin repaso",
  },
  {
    kicker: '2.6', title: "Recuperar los recuerdos", sub: "recuerdo libre, reconocimiento y reaprendizaje; claves de recuperación; contexto y estado",
    body: `
      <p class="lede">Un recuerdo puede estar almacenado y aun así no volver cuando lo necesitas. Tres medidas de la recuperación muestran cantidades distintas:</p>
      <ul>
        <li><b>Recuerdo libre</b>: recuperar información sin claves (una pregunta de completar el espacio en blanco).</li>
        <li><b>Reconocimiento</b>: identificar entre opciones información aprendida antes (una pregunta de opción múltiple). Más fácil que el recuerdo libre.</li>
        <li><b>Reaprendizaje</b>: aprender algo por segunda vez más rápido que la primera. Incluso lo que no puedes recordar ni reconocer puede dejar <b>ahorro</b> (página 2.7).</li>
      </ul>
      <p>Las <b>claves de recuperación</b> son los anclajes de los recuerdos: cuantas más claves se ligan a un recuerdo al codificarlo, mejor. El <b>priming</b> activa asociaciones que hacen más fácil llegar a recuerdos relacionados. El <b>principio de especificidad de la codificación</b> dice que las claves presentes al codificar son las mejores para recuperar, lo que explica los tres siguientes:</p>
      <ul>
        <li><b>Memoria dependiente del contexto</b>: el recuerdo es mejor en el entorno donde aprendiste. Godden y Baddeley (1975) hicieron que buzos aprendieran palabras en tierra o bajo el agua; recordaron más cuando los evaluaron donde habían aprendido. La figura da conteos hipotéticos con ese patrón:</li>
      </ul>
      ${ctxTable}
      <ul>
        <li><b>Memoria dependiente del estado</b>: el recuerdo es mejor en el mismo estado interno que al aprender (sobrio, cansado, con cafeína).</li>
        <li><b>Memoria congruente con el estado de ánimo</b>: tendemos a recordar experiencias que coinciden con nuestro ánimo actual, bueno o malo.</li>
      </ul>
      <p>El <b>efecto de la evaluación</b> (práctica de recuperación): la memoria mejora tras recuperar la información en lugar de simplemente releerla. La <b>metacognición</b>, pensar en tu propio pensamiento, te ayuda a juzgar lo que realmente sabes.</p>`,
    cam: { target: [ST.context, 3.2, 0], az: -6, el: 8, dist: 38 }, lit: 'same', look: {}, scene: 'context',
    fig: "El recuerdo es mejor donde aprendiste",
  },
  {
    kicker: '2.7', title: "Olvidar", sub: "la curva del olvido; fallo de codificación, decaimiento y fallo de recuperación",
    body: `
      <p class="lede">Hermann Ebbinghaus (1885) memorizó listas de sílabas sin sentido (como JIH y BAZ) y luego las reaprendió tras distintas demoras. Midió lo que quedaba como <b>ahorro</b>: cuánto menos tiempo tomaba reaprender que aprender por primera vez.</p>
      ${ebbTable}
      <p>ahorro = (tiempo de aprendizaje − tiempo de reaprendizaje) ÷ tiempo de aprendizaje</p>
      <p>La <b>curva del olvido</b>: el olvido es rápido al principio y luego se estabiliza. En sus datos, el ahorro bajó a ${M.EBB[0][1]}% en ${M.EBB_T[0]} y a ${M.EBB[3][1]}% en ${M.EBB_T[3]}, pero aún era de ${M.EBB.at(-1)[1]}% tras ${M.EBB_T.at(-1)}. La figura grafica sus puntos en una escala logarítmica del tiempo.</p>
      <p>Por qué olvidamos:</p>
      <ul>
        <li><b>Fallo de codificación</b>: la información nunca entró en la memoria a largo plazo. La mayoría de las personas no puede dibujar el frente de una moneda que ha tenido en la mano miles de veces.</li>
        <li><b>Decaimiento del almacenamiento</b>: la huella física del recuerdo se desvanece con el tiempo.</li>
        <li><b>Fallo de recuperación</b>: el recuerdo está almacenado pero no se puede alcanzar. El fenómeno de la <b>punta de la lengua</b> es el ejemplo clásico: sabes la primera letra de la palabra pero no puedes sacarla, y una clave puede liberarla.</li>
      </ul>
      <p>El sobreaprendizaje (practicar más allá de la primera recitación perfecta) aumenta la retención, y el reaprendizaje espaciado aplana la curva.</p>`,
    cam: { target: [ST.forget, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'ebb', look: {}, scene: 'forget',
    fig: "La curva del olvido",
  },
  {
    kicker: '2.7', title: "Interferencia y represión", sub: "interferencia proactiva y retroactiva; olvido motivado",
    body: `
      <p class="lede">Los recuerdos compiten. Aprender una cosa puede perturbar el recuerdo de otra, en cualquier dirección del tiempo.</p>
      <ul>
        <li><b>Interferencia proactiva</b>: lo aprendido antes perturba el recuerdo de la información nueva (pro = hacia adelante). La combinación del casillero del año pasado sigue viniendo a tu mente cuando intentas recordar la de este año.</li>
        <li><b>Interferencia retroactiva</b>: lo aprendido después perturba el recuerdo de la información antigua (retro = hacia atrás). Después de aprender vocabulario de español, cuesta más recordar las palabras de francés que aprendiste antes.</li>
      </ul>
      <p>En la figura, la lista A se aprendió primero y la lista B después. Al evaluar B, las palabras de A empujan hacia adelante y se pierden algunas de B (proactiva); al evaluar A, B alcanza hacia atrás (retroactiva). Un truco de memoria: nombra la interferencia según la dirección en que viaja la perturbación desde el aprendizaje que <i>interfiere</i>.</p>
      <p>Sigmund Freud propuso la <b>represión</b>, el hecho de sacar de la conciencia los recuerdos que provocan ansiedad; muchos investigadores dudan de que ocurra como él la describió, ya que los sucesos traumáticos suelen recordarse demasiado bien.</p>`,
    cam: { target: [ST.interfere, 2.8, 0], az: -4, el: 10, dist: 42 }, lit: 'pull', look: {}, scene: 'interfere',
    fig: "Lo viejo hacia adelante, lo nuevo hacia atrás",
  },
  {
    kicker: '2.7', title: "La memoria como reconstrucción", sub: "el efecto de la información engañosa, la amnesia de la fuente y los falsos recuerdos",
    body: `
      <p class="lede">La memoria no es una grabación. Cada vez que recuperamos un recuerdo lo reconstruimos, y lo que hemos aprendido desde entonces puede entretejerse en él: <b>reconsolidación</b> y <b>memoria constructiva</b>.</p>
      <p><b>El efecto de la desinformación</b> (Elizabeth Loftus): la información engañosa posterior a un suceso distorsiona su recuerdo. Loftus y Palmer (1974) mostraron a estudiantes películas de choques de autos. Al preguntarles a qué velocidad iban los autos cuando ‘se estrellaron’ uno contra otro, estimaron en promedio unas ${M.SPEED.smashed} mph; al preguntarles por autos que ‘se tocaron’, unas ${M.SPEED.contacted} mph. En un segundo experimento, una semana después de las preguntas, a todos se les preguntó si habían visto vidrios rotos. En la película no había ninguno:</p>
      ${glassTable}
      <p>Un solo verbo, una semana antes, más que duplicó las respuestas ‘sí’ falsas: ${pc(G[0].yes / G[0].n)} frente a ${pc(G[1].yes / G[1].n)} y ${pc(G[2].yes / G[2].n)}.</p>
      <ul>
        <li><b>Amnesia de la fuente</b> (atribución errónea de la fuente): recordar algo pero olvidar de dónde viene, como cuando recuerdas un sueño como un hecho real o algo que leíste como algo que viste.</li>
        <li><b>Inflación de la imaginación</b>: imaginar un suceso repetidamente hace que se sienta más como un recuerdo. La sugestión puede ir más lejos e implantar un falso recuerdo: en el estudio ‘perdido en el centro comercial’ de Loftus y Pickrell (1995), ${M.LOST_MALL.yes} de ${M.LOST_MALL.n} adultos llegaron a recordar, total o parcialmente, un suceso de la infancia que sus familias decían que nunca ocurrió.</li>
      </ul>
      <p>Para el examen: el testimonio de testigos presenciales, las preguntas sugestivas en las entrevistas y los recuerdos ‘recuperados’ de traumas olvidados hace mucho están expuestos a estos efectos. La seguridad en un recuerdo no prueba que sea exacto.</p>`,
    cam: { target: [ST.loftus - 2.4, 2.4, 0], az: -6, el: 10, dist: 46 }, lit: 'glass', look: {}, scene: 'loftus',
    fig: "Vidrios rotos que nunca estuvieron",
  },
  {
    kicker: '2.8', title: "Teorías de la inteligencia", sub: "g, inteligencias múltiples, la teoría triárquica, fluida y cristalizada",
    body: `
      <p class="lede">La <b>inteligencia</b> es la capacidad de aprender de la experiencia, resolver problemas y usar el conocimiento para adaptarse a situaciones nuevas. Los psicólogos discrepan sobre si es una sola capacidad o varias.</p>
      <ul>
        <li><b>Inteligencia general (<i>g</i>)</b>. Charles Spearman (1904) notó que quienes puntúan alto en un tipo de prueba tienden a puntuar alto en otras. Con el <b>análisis factorial</b>, un método estadístico que encuentra conjuntos de elementos relacionados, argumentó que existe una capacidad general que subyace a todas ellas. En la figura, cada puntuación de prueba se apoya en el mismo bloque rojo, <i>g</i>, más uno azul propio de esa prueba (una ilustración).</li>
        <li><b>Capacidades mentales primarias</b>: L. L. Thurstone identificó siete conjuntos de capacidades (como fluidez verbal, capacidad espacial y memoria), pero quienes eran fuertes en una tendían a serlo en las otras, lo que respaldaba <i>g</i>.</li>
        <li><b>Inteligencias múltiples</b>: Howard Gardner propuso ocho inteligencias relativamente independientes: lingüística, lógico-matemática, musical, espacial, corporal-kinestésica, intrapersonal, interpersonal y naturalista. Evidencia que cita: las personas con <b>síndrome del sabio</b>, que tienen una habilidad excepcional en un área junto con capacidades limitadas en otras, y el daño cerebral que destruye una capacidad y deja intactas las demás.</li>
        <li><b>Teoría triárquica</b>: las tres inteligencias de Robert Sternberg: <b>analítica</b> (resolución de problemas académicos), <b>creativa</b> (adaptarse a situaciones nuevas, generar ideas) y <b>práctica</b> (tareas cotidianas con más de una solución).</li>
        <li><b>Inteligencia fluida y cristalizada</b> (Raymond Cattell): la inteligencia <b>fluida</b> es la capacidad de razonar con rapidez y de forma abstracta, que tiende a declinar en la adultez tardía; la inteligencia <b>cristalizada</b> es el conocimiento acumulado y la habilidad verbal, que tienden a mantenerse o aumentar con la edad.</li>
      </ul>
      <p>La <b>inteligencia emocional</b> (Salovey y Mayer) es la capacidad de percibir, comprender, manejar y usar las emociones.</p>`,
    cam: { target: [ST.g, 2.4, 0], az: -10, el: 14, dist: 40 }, lit: 'gpart', look: {}, scene: 'g',
    fig: "Una capacidad bajo cada puntuación",
  },
  {
    kicker: '2.8', title: "Medir la inteligencia", sub: "edad mental, CI, estandarización y la curva normal",
    body: `
      <p class="lede">Alfred Binet y Théodore Simon (1905) crearon la primera prueba práctica para identificar a los escolares franceses que necesitaban ayuda adicional. Estimaba la <b>edad mental</b> de un niño: el nivel de desempeño típico de una edad cronológica determinada.</p>
      <p>Lewis Terman, en Stanford, la revisó para los estadounidenses (el <b>Stanford-Binet</b>, 1916) y usó el <b>cociente intelectual</b>:</p>
      <p>CI = edad mental ÷ edad cronológica × 100</p>
      <p>Un niño de ${M.RATIO_EX.ca} años que se desempeña como uno típico de ${M.RATIO_EX.ma} años tiene un CI de ${M.ratioIQ(M.RATIO_EX.ma, M.RATIO_EX.ca)}. La razón funciona mal para los adultos, así que las pruebas modernas, como las de David Wechsler, la <b>WAIS</b> (adultos) y la <b>WISC</b> (niños), comparan a una persona con otras de su misma edad. La WAIS da una puntuación global y subpuntuaciones (como comprensión verbal, razonamiento perceptual, memoria de trabajo y velocidad de procesamiento). Hoy los puntajes de CI se usan a menudo para identificar a los estudiantes que requieren servicios educativos, como educación especial o programas para alumnos sobresalientes.</p>
      <p>La <b>estandarización</b> aplica una prueba a una <b>muestra de estandarización</b> grande y representativa en las mismas condiciones, para establecer las <b>normas</b> con las que se comparan los puntajes. Los puntajes se fijan de modo que sigan una <b>curva normal</b> con media ${I.mean} y desviación estándar ${I.sd}:</p>
      ${tbl(['within', 'scores', "proporción de personas"], M.BANDS.map(b => [`${b.k} SD`, `${I.mean - b.k * I.sd}–${I.mean + b.k * I.sd}`, `${b.pct}%`]))}
      <p>Así, cerca de ${((100 - M.BANDS[1].pct) / 2).toFixed(1)} % obtiene más de ${I.mean + 2 * I.sd} y otro tanto menos de ${I.mean - 2 * I.sd}. La <b>discapacidad intelectual</b> se diagnostica con un puntaje de alrededor de ${I.mean - 2 * I.sd} o menos junto con dificultad para adaptarse a las exigencias de la vida diaria; la superdotación suele fijarse cerca de ${I.mean + 2 * I.sd}.</p>
      <p>El <b>efecto Flynn</b>: el desempeño bruto promedio en las pruebas de inteligencia aumentó durante los años 1900, aproximadamente ${M.FLYNN} puntos por década en muchos países, por lo que las pruebas deben reestandarizarse. El aumento se relaciona con cambios sociales como un mayor nivel socioeconómico, mejor atención médica y mejor nutrición. Las <b>pruebas de aprovechamiento</b> miden lo que has aprendido (un examen AP); las <b>pruebas de aptitud</b> predicen tu capacidad para aprender (el SAT se creó como una).</p>`,
    cam: { target: [ST.normal - 1.6, 3.0, 0], az: -4, el: 6, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: "Puntuaciones en la curva normal",
  },
  {
    kicker: '2.8', title: "Confiabilidad, validez y equidad", sub: "qué hace buena a una prueba; amenaza del estereotipo; mentalidad",
    body: `
      <p class="lede">Una prueba útil debe ser a la vez <b>confiable</b> (consistente) y <b>válida</b> (medir lo que dice medir).</p>
      <ul>
        <li><b>Confiabilidad</b>: el grado en que una prueba da resultados consistentes. Se comprueba mediante <b>test-retest</b> (la misma prueba en dos ocasiones), <b>dos mitades</b> (los puntajes de ambas mitades coinciden) o formas alternas.</li>
        <li><b>Validez</b>: el grado en que una prueba mide o predice lo que debe. <b>Validez de contenido</b>: muestrea la conducta de interés (un examen de manejo que evalúa el manejo). <b>Validez predictiva</b>: predice la conducta que debe predecir (puntajes de aptitud y calificaciones posteriores). <b>Validez de constructo</b>: mide el rasgo teórico (inteligencia, ansiedad) que dice medir.</li>
      </ul>
      <p>En la figura el centro de la diana es el valor verdadero. Dardos agrupados en él: confiable y válido. Agrupados a un lado: confiable pero no válido (una báscula que siempre marca cinco libras de más). Dispersos: ninguna de las dos. <b>Una prueba puede ser confiable sin ser válida, pero no puede ser válida sin ser confiable.</b></p>
      <p><b>Equidad y sesgo.</b> Una prueba está sesgada si predice con menos exactitud para un grupo que para otro; los reactivos que dependen de la experiencia de una cultura pueden darle un sesgo cultural. A principios de los años 1900, las pruebas de inteligencia se usaron indebidamente en Estados Unidos para apoyar el movimiento eugenésico, incluidas las restricciones a la inmigración y la esterilización forzada. Los puntajes también se han usado para limitar el acceso a empleos, rangos militares y escuelas.</p>
      <ul>
        <li><b>Amenaza del estereotipo</b>: una preocupación que se autoconfirma de que uno será juzgado por un estereotipo negativo, lo que puede reducir el desempeño (Steele y Aronson, 1995). La <b>elevación por estereotipo</b> es el impulso que algunos reciben de un estereotipo positivo sobre su grupo. Los diseñadores de pruebas buscan pruebas socioculturalmente sensibles que reduzcan ambos efectos.</li>
        <li><b>Mentalidad</b> (Carol Dweck): una <b>mentalidad de crecimiento</b>, la creencia de que la capacidad puede desarrollarse con esfuerzo, se asocia con perseverar ante las dificultades; una <b>mentalidad fija</b> considera la capacidad como inmutable.</li>
      </ul>
      <p>La herencia y el ambiente importan ambos: los gemelos idénticos, incluso criados por separado, tienen puntajes más parecidos que los gemelos fraternos, y los ambientes enriquecidos o carentes elevan o reducen los puntajes. Los puntajes varían más dentro de cualquier grupo que entre grupos, y la pobreza, la discriminación y la desigualdad escolar pueden reducir los puntajes de individuos y de grupos enteros. Las diferencias entre grupos no demuestran que sean genéticas.</p>`,
    cam: { target: [ST.target, 2.4, 0], az: -4, el: 6, dist: 46 }, lit: 'darts', look: {}, scene: 'target',
    fig: "Confiable, válido, o ninguno",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const storeFacts = () => [["cada ciclo", `${M.STORE.n} stimuli`], ['attended', `${M.STORE_ATT}`], ['encoded', `${M.STORE_LTM}`], ['', "una ilustración, no datos"]];
const flip = s => M.flipsLanded(M.U(s, 'coins'));
export const PLATES = {
  sensory: { text: "Memoria sensorial: un registro amplio y breve de todo lo que captan los sentidos. Lo que no se atiende se pierde.", facts: () => [["icónica (vista)", M.SENSE.iconic], ["ecoica (sonido)", `${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} segundos`]] },
  stm: { text: "Memoria a corto plazo: los pocos elementos de los que eres consciente ahora. El repaso los conserva; sin él se desvanecen.", facts: () => [['capacity', `${M.MILLER.span} ± ${M.MILLER.pm} elementos`], ["sin repaso", `menos de unos ${M.STM_S} segundos`]] },
  ltm: { text: "Memoria a largo plazo: el almacén duradero, con una capacidad prácticamente ilimitada.", facts: () => [['in', 'encoding'], ['out', "recuperación, de vuelta a la memoria a corto plazo"]] },
  flow: { text: "Los procesos entre los almacenes: atención (de sensorial a corto plazo), codificación (de corto a largo plazo) y recuperación (de vuelta).", facts: () => [['model', "Atkinson y Shiffrin, 1968"]] },
  items: { text: "Llegada de estímulos: los grises nunca se atienden y se desvanecen de la memoria sensorial; los rojos se atienden y algunos se codifican.", facts: storeFacts },
  ground: { text: "El fondo: aquello contra lo que resalta una figura. En las figuras reversibles, figura y fondo pueden intercambiarse.", facts: () => [['principle', "figura y fondo"]] },
  discs: { text: "Los mismos discos todo el tiempo. Solo cambian su separación, su color o su disposición, y la mente los agrupa de nuevo.", facts: s => { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return [['now', g.name], ['', g.text]]; } },
  players: { text: "El equipo blanco. A los espectadores se les dijo que contaran sus pases.", facts: () => [['task', "cuenta los pases"]] },
  others: { text: "El equipo negro, que se pasa su propia pelota. Ignorarlo también exige atención.", facts: () => [['task', "ignóralos"]] },
  ball: { text: "La pelota, que la atención sigue de jugador en jugador.", facts: s => [["pases hasta ahora", `${M.passCount(M.U(s, 'attend'))} of ${M.PASSES}`]] },
  spot: { text: "Atención selectiva: enfocarse en una pequeña parte de lo que captan los sentidos.", facts: () => [["dentro de ella", "los pases"], ["fuera de él", "casi todo lo demás"]] },
  gorilla: { text: "Una persona disfrazada de gorila cruza, se detiene y se golpea el pecho, a plena vista. Cerca de la mitad de los espectadores de Simons y Chabris (1999) nunca lo vio: ceguera por falta de atención.", facts: () => [['study', "Simons y Chabris, 1999"], ["no lo notaron", "cerca de la mitad"]] },
  eyes: { text: "Dos ojos separados por unos centímetros, cada uno con una vista ligeramente distinta: el origen de las claves binoculares.", facts: () => [['cues', "disparidad retiniana, convergencia"]] },
  object: { text: "El objeto, que se acerca y se aleja.", facts: s => { const d = M.depthD(M.U(s, 'depth')); return [['distance', `${d.toFixed(1)} units`], ['convergence', `${M.convergence(d).toFixed(0)}°`]]; } },
  sight: { text: "Líneas de visión de cada ojo. Cuanto más cerca está el objeto, más giran los ojos hacia adentro (convergencia) y más difieren sus imágenes (disparidad retiniana).", facts: s => { const d = M.depthD(M.U(s, 'depth')); return [["ángulo entre ellas", `${M.convergence(d).toFixed(0)}°`], ['range', `${M.convergence(M.DEPTH[1]).toFixed(0)}° de lejos a ${M.convergence(M.DEPTH[0]).toFixed(0)}° de cerca`]]; } },
  picture: { text: "Una imagen plana que aun así muestra profundidad mediante claves monoculares.", facts: () => [['shown', "perspectiva lineal, gradiente de textura, tamaño relativo"], ['also', "superposición, claridad relativa"]] },
  concept: { text: "El concepto ‘ave’: una agrupación mental de cosas semejantes. Su borde es difuso, no nítido.", facts: () => [['typicality', "distancia al centro (ilustrativa)"]] },
  proto: { text: "El prototipo: el mejor ejemplo de la categoría, con el que se comparan los casos nuevos.", facts: () => [['bird', 'robin'], ['researcher', "Eleanor Rosch"]] },
  members: { text: "Miembros de la categoría, de típicos (cerca del petirrojo) a atípicos (cerca del borde).", facts: () => [['typical', "gorrión, azulejo"], ['atypical', "pingüino, avestruz"]] },
  probe: { text: "Un caso nuevo juzgado por su parecido con el prototipo: rápido cerca de él, lento lejos de él.", facts: s => { const p = M.PROBES[M.part(s, 'proto', 3).k]; return [['case', p.name], ['judged', `${p.yes ? "un ave, " : ''}${p.speed}`]]; } },
  grid: { text: "El espacio del problema: todos los lugares donde podría estar la respuesta.", facts: () => [['possibilities', `${M.SEARCH.n}`]] },
  lids: { text: "Cada tapa levantada es una posibilidad revisada.", facts: s => { const p = M.part(s, 'search', 2); return [['strategy', p.k ? 'heuristic' : 'algorithm'], ['checks', `${M.searchOpen(p.k, p.u)}`]]; } },
  answer: { text: "La respuesta. El algoritmo está garantizado para encontrarla; la heurística la encuentra rápido aquí porque está donde la experiencia indicó buscar.", facts: () => [['algorithm', `${M.ALG_CHECKS} checks`], ['heuristic', `${M.HEU_CHECKS} checks`]] },
  hunch: { text: "Los lugares probables: la regla práctica de una heurística sobre dónde buscar primero.", facts: () => [["probado primero", `${M.SEARCH.likely.length} places`]] },
  coins: { text: "Lanzamientos de una moneda justa: águila en rojo, sol en azul. Una racha de águilas no cambia nada del siguiente lanzamiento.", facts: s => { const n = flip(s); return [['flipped', `${n} of ${M.FLIPS.length}`], ['run', n ? `${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : '–']]; } },
  chance: { text: "La probabilidad de águila en el siguiente lanzamiento: siempre 50%. Creer que ‘ya toca’ sol después de una racha de águilas es la falacia del apostador.", facts: () => [['heads', pc(M.P_HEADS)], ['tails', pc(1 - M.P_HEADS)], ["cinco águilas, antes de lanzar", pc(M.RUN5, 1)]] },
  ltm2: { text: "Memoria a largo plazo, de la que se nutre la memoria de trabajo y a la que aporta.", facts: () => [['link', "el búfer episódico"]] },
  exec: { text: "El ejecutivo central: dirige la atención entre las demás partes y las coordina.", facts: s => [["atendiendo a", M.WM[M.part(s, 'wm', 2).k].name]] },
  loop: { text: "El bucle fonológico: retiene palabras y sonidos repitiéndolos.", facts: () => [['example', "repetir un número de teléfono"]] },
  pad: { text: "La agenda visoespacial: retiene imágenes y la disposición del espacio.", facts: () => [['example', "imaginar el camino a casa"]] },
  buffer: { text: "El búfer episódico: une sonidos, imágenes y recuerdos a largo plazo en un solo episodio.", facts: () => [['added', "Baddeley, 2000"]] },
  letters: { text: "Doce letras sueltas: demasiadas para retenerlas una por una.", facts: () => [['letters', M.LETTERS]] },
  chunks: { text: "Bloques: las letras organizadas en unidades conocidas, cada una retenida como un solo elemento.", facts: () => [['chunks', M.CHUNKS.join(', ')]] },
  span: { text: "La amplitud de la memoria a corto plazo: unos siete elementos, más o menos dos.", facts: s => [["en uso", M.chunkW(M.U(s, 'chunk')) < 0.5 ? `las ${M.MILLER.span}, y más` : `${M.CHUNKS.length} of ${M.MILLER.span}`]] },
  now: { text: "Recordado de inmediato: primacía y recencia (datos hipotéticos).", facts: () => [["primera palabra", `${M.SERIAL.now[0]}%`], ['middle', `${Math.min(...M.SERIAL.now)}%`], ["última palabra", `${M.SERIAL.now.at(-1)}%`]] },
  late: { text: "Recordado tras 30 segundos de contar hacia atrás: el efecto de recencia desaparece, el de primacía permanece (datos hipotéticos).", facts: () => [["última palabra", `${M.SERIAL.late.at(-1)}%`]] },
  stmcurve: { text: "Recuerdo de unas pocas letras cuando se bloquea el repaso: pérdida brusca en segundos. Valores ilustrativos; la forma es la de Peterson y Peterson (1959).", facts: () => [["de inmediato", `${Math.round(M.recallAt(0))}%`], [`tras ${M.DECAY.max} s`, `${Math.round(M.recallAt(M.DECAY.max))}%`]] },
  delay: { text: "La demora, empleada en contar hacia atrás de tres en tres para que las letras no puedan repasarse.", facts: s => { const t = M.decayT(M.U(s, 'decay')); return [['delay', `${t.toFixed(1)} s`], ['recalled', `${Math.round(M.recallAt(t))}%`]]; } },
  water: { text: "Bajo el agua: uno de los dos contextos de aprendizaje.", facts: () => [['study', "Godden y Baddeley, 1975"]] },
  same: { text: "Evaluados en el mismo lugar del aprendizaje: se recuerdan más palabras (conteos hipotéticos).", facts: () => M.CTX.filter(c => c.learn === c.test).map(c => [`aprendido y evaluado ${c.test === 'land' ? "en tierra" : 'underwater'}`, `${c.words}`]) },
  diff: { text: "Evaluados en el otro lugar: se recuerdan menos palabras (conteos hipotéticos).", facts: () => M.CTX.filter(c => c.learn !== c.test).map(c => [`aprendido ${c.learn === 'land' ? "en tierra" : 'underwater'}, evaluado ${c.test === 'land' ? "en tierra" : 'underwater'}`, `${c.words}`]) },
  ebb: { text: "El ahorro de Ebbinghaus al reaprender, tras cada intervalo: pérdida rápida y luego una cola larga y lenta.", facts: s => { const k = M.ebbShown(M.U(s, 'forget')); return k ? [['after', M.EBB_T[k - 1]], ['savings', `${M.EBB[k - 1][1]}%`]] : [['savings', "Ebbinghaus, 1885"]]; } },
  listA: { text: "Lista A, aprendida primero.", facts: () => [['words', `${M.LIST}`]] },
  listB: { text: "Lista B, aprendida después.", facts: () => [['words', `${M.LIST}`]] },
  pull: { text: "Interferencia: proactiva cuando lo aprendido antes perturba lo nuevo, retroactiva cuando lo aprendido ahora perturba lo antiguo.", facts: s => { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return [['now', g.name], ['', g.text]]; } },
  cars: { text: "La película: dos autos chocan. No había vidrios rotos en ella.", facts: () => [['‘smashed’', `unas ${M.SPEED.smashed} mph`], ['‘contacted’', `unas ${M.SPEED.contacted} mph`]] },
  glass: { text: "Una semana después de las preguntas, la proporción que dijo haber visto vidrios rotos (Loftus y Palmer, 1974, experimento 2).", facts: () => G.map(g => [g.verb, `${g.yes} of ${g.n}`]) },
  tests: { text: "Cuatro pruebas de capacidades distintas. Las puntuaciones en ellas se correlacionan: quienes puntúan alto en una tienden a puntuar alto en las demás.", facts: () => [['tests', M.ABIL.map(a => a.name).join(', ')]] },
  gpart: { text: "g, la inteligencia general: la capacidad compartida que Spearman encontró con el análisis factorial, subyacente a toda prueba.", facts: () => [["propuesta por", "Charles Spearman, 1904"], ['method', "análisis factorial"]] },
  spart: { text: "s: lo que cada prueba mide además de g. Las alturas son una ilustración.", facts: () => M.ABIL.map(a => [a.name, `${a.s.toFixed(1)}`]) },
  curve: { text: "La curva normal de las puntuaciones de inteligencia, por diseño: media 100, desviación estándar 15.", facts: () => [['mean', `${I.mean}`], ['SD', `${I.sd}`]] },
  band: { text: "Puntuaciones a una, dos y tres desviaciones estándar de la media.", facts: s => { const b = M.BANDS[M.part(s, 'normal', 3).k]; return [['band', `${I.mean - b.k * I.sd}–${I.mean + b.k * I.sd}`], ['share', `${b.pct}%`]]; } },
  targets: { text: "Tres pruebas dirigidas al mismo valor verdadero, el centro del blanco.", facts: () => M.TARGETS.map(t => [t.name, t.key === 'both' ? "agrupados en el objetivo" : t.key === 'rel' ? "agrupados, fuera del objetivo" : 'scattered']) },
  darts: { text: "Cada dardo es una medición. Cerca unos de otros: confiable. Centrados en el blanco: válido.", facts: () => [["por prueba", `${M.DARTS}`]] },
};
