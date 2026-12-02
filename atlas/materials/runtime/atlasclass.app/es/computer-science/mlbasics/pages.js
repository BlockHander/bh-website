// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, n0 = v => Math.round(v).toLocaleString('en-US');
const K = M.KNN, R = M.REG, F = M.FIT, C = M.CLU, RL = M.RL, H = M.HW, Bi = M.BIAS, Co = M.COST;
const pt = p => `(${f1(p[0])}, ${f1(p[1])})`;

export const PAGES = [
  {
    kicker: "Capítulo 11 · IB Computer Science", title: "Aprendizaje automático", sub: "programas que aprenden de ejemplos",
    body: `
      <p class="lede">Un modelo de aprendizaje automático no recibe la regla. Se le muestran ejemplos y encuentra una regla que se ajusta lo bastante bien a ellos como para usarla con ejemplos que nunca ha visto.</p>
      <p>La figura mide ${M.ALL.length} frutas hipotéticas: ancho y alto en centímetros, manzanas en rojo, peras en azul. Una recta empieza como una conjetura y gira hasta separar los dos tipos. Esa recta es el modelo; una fruta nueva se clasifica según el lado en que cae.</p>
      <p>Este capítulo corresponde a IB Computer Science A4.1, fundamentos del aprendizaje automático (los tipos de aprendizaje, cómo se entrena y se prueba un modelo, y el hardware que necesita), y A4.4, la ética del aprendizaje automático. El capítulo de HL que sigue desarma los algoritmos.</p>`,
    cam: { target: [ST.title, 0.2, 0], az: -8, el: 6, dist: 28 }, lit: 'tbound', look: {}, scene: 'title',
    fig: "Una frontera aprendida a partir de ejemplos",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "¿Reglas o ejemplos?", sub: "qué es el aprendizaje automático",
    body: `
      <p class="lede">El <b>aprendizaje automático</b> (AA) es una rama de la inteligencia artificial en la que un programa mejora en una tarea con la experiencia: construye un <b>modelo</b> a partir de datos en lugar de seguir reglas escritas por un programador.</p>
      <p>La fila superior de la figura es un programa tradicional. Una persona escribe la regla, como “altura &gt; ${M.RULE.h} cm → pera”, y el programa la aplica a los datos para producir respuestas. La fila inferior invierte el flujo: los datos <i>y</i> sus respuestas entran a un algoritmo de aprendizaje, y lo que sale es la regla, el modelo.</p>
      <p>El AA sirve para problemas en los que la regla es demasiado compleja o cambia demasiado para escribirla a mano: reconocer rostros o voz, filtrar spam, recomendar videos, detectar fraudes, traducir textos. No es buena opción cuando la regla se conoce y debe ser exacta (calcular impuestos), cuando hay pocos datos o cuando cada decisión debe explicarse por completo.</p>
      <p>Un modelo aprende <b>patrones</b>, no comprensión. Solo es tan bueno como los datos de los que aprendió, y puede equivocarse con total seguridad en casos distintos de sus ejemplos.</p>`,
    cam: { target: [ST.rules, 0.0, 0], az: -8, el: 6, dist: 33 }, lit: 'learning', look: {}, scene: 'rules',
    fig: "Dos formas de obtener una regla",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Características y etiquetas", sub: "convertir las cosas en números",
    body: `
      <p class="lede">Cada ejemplo se describe con <b>características</b> (también llamadas atributos o entradas): propiedades medibles que el modelo puede usar. Aquí hay dos, ancho y alto, así que cada fruta es un punto en un <b>espacio de características</b> de dos dimensiones.</p>
      <p>La <b>etiqueta</b> (objetivo, salida) es la respuesta que se debe aprender: manzana o pera. Un conjunto de datos cuyos ejemplos llevan etiquetas son datos <b>etiquetados</b>.</p>
      <p>La figura toma ${M.SHOW.length} filas de la tabla y grafica cada una como un punto, coloreado según su etiqueta. Ya se ve el patrón: las manzanas son más anchas y bajas, las peras más angostas y altas.</p>
      <p>Elegir las características importa tanto como elegir el algoritmo. El color ayudaría a distinguir manzanas de peras; el día en que se cortó la fruta, no. Los sistemas reales tienen muchas más: una imagen de 100 × 100 píxeles a color tiene 100 × 100 × 3 = ${n0(100 * 100 * 3)} características, una por cada valor de color.</p>`,
    cam: { target: [ST.features - 0.7, 0.3, 0], az: -8, el: 6, dist: 34 }, lit: 'fpoints', look: {}, scene: 'features',
    fig: "Las filas se vuelven puntos",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Entrenamiento y prueba", sub: "nunca califiques a un modelo con su propia tarea",
    body: `
      <p class="lede">Los datos se dividen. El <b>conjunto de entrenamiento</b> sirve para construir el modelo; el <b>conjunto de prueba</b> se reserva y se usa una sola vez, al final, para medir qué tan bien le va al modelo con datos que nunca ha visto.</p>
      <p>La figura deja ${M.SPLIT.train} frutas para entrenar y aparta ${M.SPLIT.test} (${pc(M.SPLIT.share)}) para probar; son comunes las divisiones con 70–80% para entrenamiento. El modelo, la recta a medio camino entre la manzana media y la pera media, se construye solo con el conjunto de entrenamiento.</p>
      <p>En el conjunto de entrenamiento acierta ${M.TRAIN_OK} veces de ${M.TRAIN.length}. En el de prueba acierta ${M.TEST_OK} de ${M.TEST.length}, es decir ${pc(M.TEST_OK / M.TEST.length)}: la ${pt(M.TEST[M.TEST_WRONG[0]])} ${M.LABEL[M.TEST[M.TEST_WRONG[0]][2]]} queda del lado equivocado. La puntuación de prueba es la honesta, la estimación de cómo le irá en uso real.</p>
      <p>Probar con los datos de entrenamiento favorece al modelo: puede haber memorizado esos ejemplos. Muchos proyectos también reservan un tercer <b>conjunto de validación</b>, que sirve para ajustar parámetros (como <i>k</i> en la página siguiente) sin tocar el conjunto de prueba.</p>`,
    cam: { target: [ST.split + 0.8, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'stest', look: {}, scene: 'split',
    fig: "Un conjunto de prueba reservado",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Aprendizaje supervisado: clasificar", sub: "k vecinos más cercanos",
    body: `
      <p class="lede">En el <b>aprendizaje supervisado</b> el modelo aprende de ejemplos etiquetados. Cuando la etiqueta es una categoría (manzana o pera, spam o no spam), la tarea es de <b>clasificación</b>.</p>
      <p>Un clasificador sencillo es el de <b>k vecinos más cercanos</b> (k-NN). Para clasificar un ejemplo nuevo, se buscan los <i>k</i> ejemplos de entrenamiento más cercanos a él en el espacio de características y se hace una votación. La fruta nueva de la figura mide ${K.q[0]} × ${K.q[1]} cm. Sus distancias a los vecinos más cercanos, con Pitágoras (√(Δancho² + Δalto²)):</p>
      <table class="data"><tr><th>vecino</th><th>tamaño</th><th>etiqueta</th><th>distancia</th></tr>${K.d.slice(0, 5).map((n, j) => `<tr><td>${j + 1}</td><td>${pt(M.TRAIN[n.i])}</td><td>${M.LABEL[n.c]}</td><td>${f2(n.d)}</td></tr>`).join('')}</table>
      <p>Con <i>k</i> = ${K.k} la votación es ${K.vote.v[0]} manzana contra ${K.vote.v[1]} peras: <b>${M.LABEL[K.vote.win]}</b>. La respuesta depende de <i>k</i>: con <i>k</i> = 1 es ${M.LABEL[K.v1.win]}, con <i>k</i> = 5 es ${M.LABEL[K.v5.win]} (${K.v5.v[0]} contra ${K.v5.v[1]}). Un <i>k</i> impar evita empates entre dos clases; elegirlo bien es parte de construir el modelo.</p>
      <p>El k-NN no hace nada al entrenarse, solo guarda los datos, y hace todo el trabajo cuando se le pregunta: cada predicción mide la distancia a cada ejemplo de entrenamiento.</p>`,
    cam: { target: [ST.knn, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'kneigh', look: {}, scene: 'knn',
    fig: "Tres vecinos votan",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Aprendizaje supervisado: predecir un número", sub: "regresión lineal",
    body: `
      <p class="lede">Cuando la etiqueta es un número (un precio, una temperatura, una calificación), la tarea es de <b>regresión</b>. El modelo más simple es una recta, <i>ŷ</i> = <i>a</i> + <i>bx</i>.</p>
      <p>La figura tiene ${R.x.length} estudiantes hipotéticos: horas de estudio y calificación del examen. La recta empieza plana y gira hasta la pendiente que hace lo más pequeño posible el error cuadrático total, la suma de los cuadrados de las distancias verticales (residuos) entre cada punto y la recta. Eso es <b>mínimos cuadrados</b>:</p>
      <p><i>b</i> = Σ(<i>x</i> − <i>x̄</i>)(<i>y</i> − <i>ȳ</i>) ÷ Σ(<i>x</i> − <i>x̄</i>)² = ${f3(R.b)}, y <i>a</i> = <i>ȳ</i> − <i>b</i><i>x̄</i> = ${f2(R.my)} − ${f3(R.b)} × ${f3(R.mx)} = ${f2(R.a)}.</p>
      <p>Así, calificación ≈ ${f1(R.a)} + ${f2(R.b)} × horas: cada hora adicional va con unos ${f1(R.b)} puntos más. El error cuadrático baja de ${f1(M.sseOf(0))} para la recta plana a ${f1(R.sse)}. Para un estudiante que estudia ${R.at} horas, el modelo predice ${f1(R.pred)}.</p>
      <p>La correlación es <i>r</i> = ${f3(R.r)}, así que <i>r</i>² = ${f3(R.r2)}: ${pc(R.r2)} de la variación de la calificación va con las horas. Predecir muy lejos de los datos (20 horas dan ${f1(R.f(20))}, más de 100) es <b>extrapolación</b>, y no hay que fiarse de ella.</p>`,
    cam: { target: [ST.regress, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'rline', look: {}, scene: 'regress',
    fig: "Una recta de mejor ajuste",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Subajuste y sobreajuste", sub: "demasiado simple, demasiado flexible, justo",
    body: `
      <p class="lede">Un modelo debe captar el patrón de los datos, no su ruido. La figura ajusta curvas de tres flexibilidades a los mismos ${F.train.length} puntos de entrenamiento (azules), y luego revisa cada una con ${F.test.length} puntos de prueba que nunca vio (anillos).</p>
      <table class="data"><tr><th>modelo</th><th>error de entrenamiento</th><th>error de prueba</th><th></th></tr>${F.models.map((m, k) => `<tr><td>grado ${m.d}</td><td>${f3(m.train)}</td><td>${f3(m.test)}</td><td>${F.names[k]}</td></tr>`).join('')}</table>
      <p>(El error es el error cuadrático medio.) La recta tiene <b>subajuste</b>: es demasiado simple para la curva, así que es mala en ambos conjuntos. El polinomio de grado ${F.degs[2]} pasa por todos los puntos de entrenamiento, con error de entrenamiento ${f3(F.models[2].train)}, pero oscila violentamente entre ellos: memorizó el ruido, y su error de prueba es ${f1(F.models[2].test / F.models[1].test)} veces el de la curva de grado 3. Eso es <b>sobreajuste</b>.</p>
      <p>La señal del sobreajuste es un error de entrenamiento muy inferior al error de prueba. Remedios: más datos de entrenamiento, un modelo más simple o menos características, detener antes el entrenamiento, o regularización (penalizar la complejidad). El subajuste se corrige al revés: más características o un modelo más flexible.</p>`,
    cam: { target: [ST.fit, 0.1, 0], az: -8, el: 6, dist: 30 }, lit: 'fcurve', look: {}, scene: 'fit',
    fig: "Tres ajustes a los mismos puntos",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Aprendizaje no supervisado", sub: "encontrar estructura sin respuestas",
    body: `
      <p class="lede">En el <b>aprendizaje no supervisado</b> los datos no tienen etiquetas. El modelo busca estructura por sí solo: grupos de ejemplos parecidos (<b>agrupamiento</b>), elementos que ocurren juntos (<b>asociación</b>, como en “los clientes que compran esto también compran aquello”) o ejemplos inusuales (<b>detección de anomalías</b>).</p>
      <p>La figura toma las ${M.TRAIN.length} frutas de entrenamiento con sus etiquetas ocultas y ejecuta el <b>agrupamiento k-medias</b> con <i>k</i> = 2. Encuentra dos grupos de ${C.size[0]} y ${C.size[1]}, con centros en ${pt(C.c[0])} y ${pt(C.c[1])}. Coinciden con las etiquetas ocultas en ${C.agree} de ${M.TRAIN.length} frutas: el algoritmo redescubrió las manzanas y las peras sin que le dijeran que existían.</p>
      <p>Pero no puede ponerles nombre. “Grupo 1” es solo un grupo; una persona decide que significa “manzanas”. Y con datos reales los grupos rara vez son tan limpios: compradores, documentos o genes pueden formar grupos que nadie esperaba, y ese es el punto.</p>
      <p>Los datos sin etiquetar son baratos y abundantes; etiquetar es lento y costoso. Muchos sistemas usan ambos: el aprendizaje <b>semisupervisado</b> se entrena con unos pocos ejemplos etiquetados y muchos sin etiquetar.</p>`,
    cam: { target: [ST.cluster, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'cpoints', look: {}, scene: 'cluster',
    fig: "Grupos encontrados sin etiquetas",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Aprendizaje por refuerzo, profundo y por transferencia", sub: "aprender haciendo, por capas y reutilizando",
    body: `
      <p class="lede">En el <b>aprendizaje por refuerzo</b> (AR) un <b>agente</b> actúa en un <b>entorno</b>. Después de cada acción recibe un nuevo <b>estado</b> y una <b>recompensa</b>, y aprende una <b>política</b>, es decir, qué acción tomar en cada estado, que maximice su recompensa total a lo largo del tiempo.</p>
      <p>El agente de la figura recorre un pasillo de ${RL.cells} estados; solo la meta da recompensa, +${RL.reward}. Después de cada paso actualiza su estimación del valor del estado que dejó: <i>V</i> ← recompensa + ${RL.gamma} × <i>V</i>(estado siguiente), donde ${RL.gamma} es el <b>factor de descuento</b> (una recompensa un paso después vale ${pc(RL.gamma)} de lo que valía). En cada episodio el valor se propaga un estado más hacia atrás: después de ${RL.episodes} episodios los valores son ${RL.final.slice(0, -1).map(f2).join(', ')}. Seguir los valores crecientes es la política.</p>
      <p>El AR entrena programas que juegan, robots y sistemas de recomendación. Su tensión central es <b>exploración frente a explotación</b>: probar acciones nuevas para aprender más, o usar lo que ya funciona.</p>
      <p>El <b>aprendizaje profundo</b> usa redes neuronales con muchas capas, que aprenden sus propias características a partir de datos en bruto (píxeles, muestras de sonido) en lugar de que se las elijan a mano; necesita grandes conjuntos de datos y mucho cálculo. El <b>aprendizaje por transferencia</b> parte de un modelo ya entrenado en una tarea general grande y lo ajusta en una tarea pequeña y específica, como una red entrenada con millones de fotos que se adapta para reconocer afecciones de la piel con unos pocos miles.</p>`,
    cam: { target: [ST.rl, 0.8, 0], az: -8, el: 8, dist: 26 }, lit: 'rlvalues', look: {}, scene: 'rl',
    fig: "El valor se propaga hacia atrás desde una recompensa",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Hardware para el aprendizaje automático", sub: "muchos cálculos pequeños a la vez",
    body: `
      <p class="lede">Entrenar un modelo es sobre todo aritmética con grandes arreglos de números: multiplicar matrices, millones o miles de millones de veces. El trabajo se divide en muchas partes independientes, así que conviene un hardware que haga muchas a la vez.</p>
      <p>La figura calcula una salida de ${H.n} × ${H.n}, ${H.cells} valores de ${H.n} multiplicaciones-sumas cada uno (${H.ops} en total). Una CPU con ${H.cpu} núcleos hace ${H.cpu} valores por paso y necesita ${H.cpuSteps} pasos; una GPU con ${H.gpu} núcleos pequeños hace los ${H.cells} en ${H.gpuSteps}. (Un núcleo de CPU es mucho más capaz que uno de GPU, para ramificar y para tareas variadas, pero el AA rara vez lo necesita.)</p>
      <table class="data"><tr><th>hardware</th><th>fortaleza</th><th>uso típico</th></tr>
        <tr><td>CPU</td><td>flexible, pocos núcleos potentes</td><td>preparación de datos, modelos pequeños, ejecutar el resto del sistema</td></tr>
        <tr><td>GPU</td><td>miles de núcleos simples en paralelo</td><td>entrenar y ejecutar redes neuronales</td></tr>
        <tr><td>TPU y otros aceleradores de IA</td><td>chips hechos para aritmética de matrices</td><td>entrenamiento a gran escala en centros de datos</td></tr>
        <tr><td>FPGA</td><td>un chip cuyos circuitos se pueden reconfigurar</td><td>inferencia rápida y de bajo consumo ajustada a un solo modelo</td></tr>
        <tr><td>ASIC</td><td>un chip a la medida para una tarea</td><td>la inferencia más eficiente en teléfonos y dispositivos</td></tr></table>
      <p>También importa dónde se ejecuta. Una laptop sirve para aprender y para proyectos pequeños; la computación en la <b>nube</b> renta clústeres de GPU y TPU para trabajos de entrenamiento grandes; los dispositivos de <b>borde</b> (teléfonos, cámaras, autos) ejecutan los modelos ya entrenados en local, lo cual es rápido, funciona sin conexión y mantiene los datos en el dispositivo, pero limita el tamaño del modelo y el consumo de energía.</p>`,
    cam: { target: [ST.hw - 0.3, 0.1, 0], az: -8, el: 6, dist: 29 }, lit: 'hwgpu', look: {}, scene: 'hw',
    fig: "Cuatro núcleos frente a sesenta y cuatro",
  },
  {
    kicker: "A4.4 · IB Computer Science", title: "Sesgo y equidad", sub: "un modelo aprende lo que le enseñan sus datos",
    body: `
      <p class="lede">Un modelo entrenado sobre todo con un grupo puede servir mal a otro grupo, sin que nadie lo pretenda. Esto es el <b>sesgo algorítmico</b>, y su fuente habitual son los datos.</p>
      <p>La figura es hipotética. Un modelo fija un solo umbral sobre una puntuación, elegido para acertar lo más posible con sus datos de entrenamiento. De los ${Bi.train.length} ejemplos de entrenamiento, solo ${Bi.B.length} (${pc(Bi.share)}) vienen del grupo B, cuyas puntuaciones son unas ${Bi.shift} menores para el mismo resultado. El mejor umbral para el conjunto de datos completo es ${f2(Bi.t)}.</p>
      <p>La exactitud global se ve bien, ${pc(Bi.accAll)}. Pero es ${pc(Bi.accA)} para el grupo A y ${pc(Bi.accB)} para el grupo B: ${Bi.missB} de los ${Bi.posB} positivos del grupo B quedan por debajo del umbral. Una sola puntuación global ocultó la brecha, así que una evaluación justa reporta la exactitud de cada grupo.</p>
      <p>El sesgo entra por muestras poco representativas, por datos históricos que registran discriminación pasada (contratación, préstamos, vigilancia policial), por etiquetas que reflejan el juicio de alguien y por características que sustituyen a una característica protegida (un código postal en lugar del origen étnico). Los remedios incluyen datos más representativos, pruebas por grupo y revisión humana de las decisiones que afectan la vida de las personas.</p>`,
    cam: { target: [ST.bias + 0.2, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'bgroupb', look: {}, scene: 'bias',
    fig: "Un umbral, dos grupos",
  },
  {
    kicker: "A4.4 · IB Computer Science", title: "Privacidad, responsabilidad y costo", sub: "las preguntas que hay que hacerle a cualquier sistema de aprendizaje automático",
    body: `
      <p class="lede">Más allá del sesgo, las preguntas éticas sobre un sistema de aprendizaje automático lo acompañan desde sus datos hasta sus decisiones.</p>
      <ul><li><b>Privacidad y consentimiento.</b> Los datos de entrenamiento suelen venir de personas que nunca aceptaron ese uso. Los modelos pueden revelar datos personales con los que se entrenaron, y pueden inferir lo que nunca se les dio (salud, ubicación, creencias) a partir de lo que sí.</li>
        <li><b>Seguridad.</b> Los modelos pueden ser engañados con entradas alteradas a propósito, y los datos y los modelos mismos pueden ser robados o envenenados.</li>
        <li><b>Transparencia.</b> Las razones de una red profunda son difíciles de inspeccionar. Las personas afectadas por una decisión (un préstamo negado, una libertad condicional rechazada) pueden tener derecho a una explicación.</li>
        <li><b>Responsabilidad.</b> Cuando un modelo se equivoca, ¿quién responde: el desarrollador, la empresa que lo usa o el usuario? La responsabilidad no se puede delegar al software.</li>
        <li><b>Comunicación en línea.</b> Los modelos generativos producen textos, imágenes y voces falsos y convincentes a gran escala, lo que difunde desinformación, y los sistemas de recomendación pueden amplificar contenido extremo y estrechar lo que la gente ve.</li>
        <li><b>Sociedad y medio ambiente.</b> La automatización cambia los empleos. Entrenar y ejecutar modelos grandes consume muchísima electricidad y agua.</li></ul>
      <p>La figura pone números al último punto, todos hipotéticos. Entrenamiento: ${Co.gpus} GPU × ${Co.kw} kW × ${Co.hours} h = ${n0(Co.train)} kWh, unos ${n0(Co.trainCO2)} kg de CO₂ a ${Co.co2} kg por kWh. Responder ${n0(Co.perDay)} consultas al día a ${Co.perQuery} kWh cada una consume ${n0(Co.day)} kWh al día, así que en ${f1(Co.cross)} días la inferencia ha consumido tanto como todo el entrenamiento, y nunca se detiene.</p>`,
    cam: { target: [ST.cost + 0.2, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'cinfer', look: {}, scene: 'cost',
    fig: "Entrenar una vez, responder a diario",
  },
];

export const PLATES = {
  tfruit: { text: "Ejemplos etiquetados: cada fruta medida (ancho, alto) y con su nombre. Manzanas rojas, peras azules.", facts: () => [['examples', M.ALL.length], ['features', 2]] },
  tbound: { text: "El modelo: la recta a medio camino entre la manzana media y la pera media, perpendicular al segmento que las une.", facts: () => [["manzana promedio", pt(M.CENT[0])], ["pera promedio", pt(M.CENT[1])], ["exactitud en el entrenamiento", `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  program: { text: "Un programa tradicional: una persona escribe la regla; la computadora la aplica.", facts: () => [['rule', `altura > ${M.RULE.h} cm → pera`], ["aciertos en los datos de entrenamiento", `${M.RULE.ok}/${M.TRAIN.length}`]] },
  learning: { text: "Aprendizaje automático: entran ejemplos con sus respuestas; sale un modelo, la regla.", facts: () => [['input', "datos + etiquetas"], ['output', "un modelo"]] },
  ftable: { text: "Un conjunto de datos: características en columnas, un ejemplo por fila, la etiqueta al final.", facts: () => [["filas mostradas", M.SHOW.length], ['features', "ancho, alto"], ['label', "manzana o pera"]] },
  fpoints: { text: "Cada ejemplo es un punto del espacio de características; su etiqueta es su color.", facts: s => [['plotted', Math.min(M.SHOW.length, Math.floor(M.featAt(M.U(s, 'features')).k))]] },
  strain: { text: "El conjunto de entrenamiento: los únicos datos con los que se construye el modelo.", facts: () => [['examples', M.SPLIT.train], ['right', `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  stest: { text: "El conjunto de prueba: reservado, se usa una sola vez para estimar el desempeño con datos nuevos.", facts: () => [['examples', M.SPLIT.test], ['right', `${M.TEST_OK}/${M.TEST.length}`], ['accuracy', pc(M.TEST_OK / M.TEST.length)]] },
  ktrain: { text: "El k-NN guarda cada ejemplo de entrenamiento y compara cada ejemplo nuevo con todos.", facts: () => [['examples', M.TRAIN.length]] },
  kquery: { text: "Una fruta que el modelo no ha visto. Su etiqueta viene de sus vecinos.", facts: () => [['size', `${K.q[0]} × ${K.q[1]} cm`], ["k = 1", M.LABEL[K.v1.win]], ["k = 3", M.LABEL[K.vote.win]], ["k = 5", M.LABEL[K.v5.win]]] },
  kneigh: { text: `Los ${K.k} ejemplos de entrenamiento más cercanos a la fruta nueva. Cada uno vota por su propia etiqueta.`, facts: () => K.d.slice(0, K.k).map((n, j) => [`${j + 1}: ${M.LABEL[n.c]}`, `${f2(n.d)} cm`]) },
  rpoints: { text: "Los datos de entrenamiento: horas de estudio y calificación del examen de cada estudiante (hipotéticos).", facts: () => [['students', R.x.length], ["horas promedio", f3(R.mx)], ["calificación promedio", f2(R.my)]] },
  rline: { text: "La recta de mínimos cuadrados: la única recta con la menor suma de residuos al cuadrado.", facts: s => { const b = M.regAt(M.U(s, 'regress')).b; return [["pendiente actual", f3(b)], ["error cuadrático", f1(M.sseOf(b))], ["mejor pendiente", f3(R.b)], ['intercept', f2(R.a)]]; } },
  rpred: { text: "Una predicción: se lee la recta en el nuevo valor de entrada.", facts: () => [['hours', R.at], ["calificación predicha", f1(R.pred)]] },
  ftrain: { text: "Los puntos de entrenamiento: un patrón suave más ruido.", facts: () => [['points', F.train.length]] },
  ftest: { text: "Puntos nuevos del mismo patrón, con los que nunca se entrenó. Revelan el sobreajuste.", facts: () => [['points', F.test.length]] },
  fcurve: { text: "El polinomio ajustado. Las curvas más flexibles se ajustan mejor a los puntos de entrenamiento, pero no siempre a los de prueba.", facts: s => { const m = F.models[M.fitAt(M.U(s, 'fit')).k]; return [['degree', m.d], ["error de entrenamiento", f3(m.train)], ["error de prueba", f3(m.test)]]; } },
  cpoints: { text: "Las mismas frutas con las etiquetas ocultas; k-medias las agrupa solo por la distancia.", facts: () => [["tamaños de los grupos", C.size.join(' and ')], ["coinciden con las etiquetas ocultas", `${C.agree}/${M.TRAIN.length}`]] },
  ccent: { text: "Cada centro es la media de su grupo; cada punto pertenece a su centro más cercano.", facts: () => C.c.map((c, k) => [`center ${k + 1}`, pt(c)]) },
  rlenv: { text: "El entorno: estados en fila. Solo llegar a la meta da recompensa.", facts: () => [['states', RL.cells], ["recompensa en la meta", `+${RL.reward}`], ['discount', RL.gamma]] },
  rlagent: { text: "El agente actúa, observa el siguiente estado y la recompensa, y actualiza lo que sabe.", facts: s => [['episode', M.rlAt(M.U(s, 'rl')).e + 1]] },
  rlvalues: { text: "El valor aprendido de cada estado: la recompensa descontada a la que conduce. La política sube hacia los valores más altos.", facts: s => M.rlAt(M.U(s, 'rl')).V.slice(0, -1).map((v, i) => [`state ${i + 1}`, f2(v)]) },
  hwcpu: { text: "Una CPU: pocos núcleos potentes de propósito general, cada uno termina aquí un valor de salida por paso.", facts: s => [['cores', H.cpu], ['done', `${M.hwAt(M.U(s, 'hw')).cpu}/${H.cells}`], ["pasos necesarios", H.cpuSteps]] },
  hwgpu: { text: "Una GPU: muchos núcleos simples que hacen la misma operación con datos distintos a la vez.", facts: s => [['cores', H.gpu], ['done', `${M.hwAt(M.U(s, 'hw')).gpu}/${H.cells}`], ["pasos necesarios", H.gpuSteps]] },
  bscale: { text: "Una característica: una puntuación. Por encima del umbral, el modelo dice positivo.", facts: () => [['threshold', f2(Bi.t)]] },
  bgroupa: { text: "La mayor parte de los datos de entrenamiento. El umbral se ajusta bien a este grupo.", facts: () => [['examples', Bi.A.length], ['accuracy', pc(Bi.accA)]] },
  bgroupb: { text: "Pocos ejemplos de entrenamiento, con puntuaciones desplazadas hacia abajo. El umbral juzga mal a este grupo con mucha más frecuencia.", facts: () => [['examples', Bi.B.length], ['accuracy', pc(Bi.accB)], ["positivos que no se detectaron", `${Bi.missB} of ${Bi.posB}`]] },
  bthresh: { text: "El umbral con la mejor exactitud sobre el conjunto completo de datos de entrenamiento. Los anillos marcan los ejemplos que juzga mal.", facts: () => [['threshold', f2(Bi.t)], ["exactitud global", pc(Bi.accAll)]] },
  ctrain: { text: "La energía para entrenar una vez (cifras hipotéticas).", facts: () => [['energy', `${n0(Co.train)} kWh`], ['CO₂', `${n0(Co.trainCO2)} kg`]] },
  cinfer: { text: "La energía para responder consultas, que se acumula cada día que el modelo está en uso.", facts: s => [["por día", `${n0(Co.day)} kWh`], ["hasta ahora", `${n0(Co.day * M.costAt(M.U(s, 'cost')).d)} kWh`], ["supera el entrenamiento después de", `${f1(Co.cross)} days`]] },
};
