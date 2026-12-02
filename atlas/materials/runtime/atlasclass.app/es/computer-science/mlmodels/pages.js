// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, mn = v => String(v).replace('-', '−');
const tbl = (cols, rows) => `<table class="data"><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.CLEAN, S = M.SCL, P = M.PCA, R = M.REG, K = M.KN, T = M.TREE, Km = M.KM, Cm = M.CM, Pe = M.PER, N = M.NET, G = M.GD, Cn = M.CNN, Q = M.QL, Ga = M.GA;
const money = v => `$${v.toLocaleString('en-US')}`, bits = b => b.join('');
const sp = T.splits;

export const PAGES = [
  {
    kicker: "Capítulo 13 · IB Computer Science HL", title: "Modelos de aprendizaje automático", sub: "preparar los datos, elegir un modelo, evaluarlo",
    body: `
      <p class="lede">Un modelo es tan bueno como los datos de los que aprende y el método que lo ajusta. Este capítulo desarma ambos: cómo se limpian y escalan los datos en bruto, y cómo calculan realmente sus respuestas las principales familias de modelos.</p>
      <p>La figura es una red neuronal diminuta: dos entradas, dos neuronas ocultas y una salida. Una señal pasa hacia adelante por conexiones con pesos; una neurona oculta se activa y la otra se queda en silencio. Al final del capítulo calcularás ese paso a mano.</p>
      <p>Este capítulo corresponde a IB Computer Science A4.2 y A4.3 (HL): preprocesamiento de datos, y los enfoques de aprendizaje automático desde la regresión hasta los algoritmos genéticos. Todos los conjuntos de datos son hipotéticos y lo bastante pequeños para revisarlos con una calculadora; el código está en Python, con notas de Java donde difiere.</p>`,
    cam: { target: [ST.title, -0.2, 0], az: -8, el: 6, dist: 31 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "Una señal que avanza hacia adelante",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "Limpieza de datos", sub: "basura entra, basura sale",
    body: `
      <p class="lede">Los datos reales llegan con errores. La <b>limpieza de datos</b> los encuentra y los corrige antes del entrenamiento, porque un modelo aprende todo lo que hay en los datos, errores incluidos.</p>
      <p>Las ${M.RAW.length} filas de encuesta de la figura tienen cuatro problemas comunes, que se corrigen con cuatro reglas en orden:</p>
      <ol><li><b>Duplicados</b>: la fila 4 repite exactamente la fila 1, así que contaría dos veces a Ana. Se elimina.</li>
        <li><b>Unidades inconsistentes</b>: la estatura de Ben es 1.72, en metros; todas las demás estaturas están en centímetros. Se convierte a ${C.rows[1].h}.</li>
        <li><b>Valores imposibles (atípicos)</b>: la edad de 160 de Dee es un error de captura. La fila se retira para revisarla; adivinar la edad real sería inventar datos.</li>
        <li><b>Valores faltantes</b>: la edad de Cai está en blanco. Se llena con la media de las edades válidas, (${C.out.filter((r, i) => r.name !== 'Cai').map(r => r.age).join(' + ')}) ÷ 3 = ${C.fill}. Esto es la <b>imputación</b>; la alternativa es eliminar la fila.</li></ol>
      <p>Resultado: ${C.out.length} filas, ${C.dropped} eliminadas y ${C.fixed} corregida(s). Otros pasos de limpieza: corregir texto inconsistente (“NY”, “New York”), eliminar campos irrelevantes y comprobar que las etiquetas sean correctas.</p>`,
    cam: { target: [ST.clean + 0.6, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'craw', look: {}, scene: 'clean',
    fig: "Cuatro reglas, seis filas",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "Normalización y estandarización", sub: "poner las características en la misma escala",
    body: `
      <p class="lede">Las características medidas en unidades distintas tienen rangos muy diferentes. Muchos algoritmos (k-NN, k-medias, redes neuronales, descenso del gradiente) tratan un número grande como un efecto grande, así que primero se reescalan las características.</p>
      <p>La <b>normalización mín–máx</b> lleva el valor más pequeño a 0 y el más grande a 1: x′ = (x − mín) ÷ (máx − mín). Las estaturas limpias ${S.h.join(', ')} cm tienen mín ${S.min} y máx ${S.max}, así que los 165 de Ana se vuelven (165 − ${S.min}) ÷ ${S.max - S.min} = ${f3(S.mm[0])}.</p>
      <p>La <b>estandarización</b> da a cada característica media 0 y desviación estándar 1: z = (x − media) ÷ σ. Aquí la media es ${f2(S.mean)} y σ = ${f3(S.sd)} (poblacional), así que la puntuación z de Ana es (165 − ${f2(S.mean)}) ÷ ${f3(S.sd)} = ${mn(f2(S.z[0]))}.</p>
      ${tbl(['', 'height', 'min–max', 'z'], C.out.map((r, i) => [r.name, S.h[i], f3(S.mm[i]), mn(f2(S.z[i]))]))}
      <p>La normalización mín–máx conserva un rango fijo, pero un valor atípico aprieta todo lo demás; la estandarización maneja mejor los atípicos. Calcula el mín, el máx, la media y σ solo con los datos de <i>entrenamiento</i>, y luego aplica esos mismos números a los datos de prueba.</p>
      ${code(["def min_max(xs):", "    lo, hi = min(xs), max(xs)", "    return [(x - lo) / (hi - lo) for x in xs]"])}`,
    cam: { target: [ST.scale, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'sz', look: {}, scene: 'scale',
    fig: "Un mismo conjunto de estaturas, tres escalas",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "Selección de características y reducción de dimensionalidad", sub: "menos entradas, mejores entradas",
    body: `
      <p class="lede">Más características no siempre son mejores. Las características irrelevantes agregan ruido, y cada dimensión adicional necesita más datos para llenarse: la <b>maldición de la dimensionalidad</b>.</p>
      <p>La <b>selección de características</b> conserva un subconjunto de las originales: las que se correlacionan con la etiqueta, o aquellas cuya eliminación perjudica menos la exactitud. Las características conservadas mantienen su significado, así que el modelo sigue siendo explicable.</p>
      <p>La <b>reducción de dimensionalidad</b> construye características nuevas a partir de las anteriores. El <b>análisis de componentes principales</b> (PCA) encuentra la dirección en la que los datos varían más. Los ${P.pts.length} puntos de la figura están fuertemente correlacionados; el primer componente principal apunta a ${f1(P.deg)}° y lleva ${f3(P.l1)} de la varianza total ${f3(P.l1 + P.l2)}: <b>${pc(P.kept)}</b>. Reemplazar cada punto por su posición a lo largo de ese eje (de ${mn(f2(P.score[0]))} a ${f2(P.score[P.score.length - 1])}) convierte dos características en una, y solo pierde las distancias cortas dibujadas en tinta.</p>
      <p>El costo: un componente principal es una mezcla de características, más difícil de explicar que las “horas de estudio”.</p>`,
    cam: { target: [ST.pca, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'paxis', look: {}, scene: 'pca',
    fig: "Dos características sobre un solo eje",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Regresión lineal", sub: "una recta, y cuánto explica",
    body: `
      <p class="lede">La <b>regresión lineal</b> predice un número con una recta, y = a + b·x, elegida para que la suma de los <b>residuos</b> al cuadrado (real − predicho) sea lo más pequeña posible: mínimos cuadrados.</p>
      ${tbl(['hours', ...R.x], [['score', ...R.y]])}
      <p>Para estos datos b = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² = ${f3(R.b)} y a = ȳ − b·x̄ = ${f2(R.my)} − ${f3(R.b)} × ${R.mx} = ${f2(R.a)}. Cada hora adicional suma unos ${f1(R.b)} puntos.</p>
      <p>¿Qué tan buena es la recta? Compara su error cuadrático con el de predecir siempre la media. <b>r²</b> = 1 − SC<sub>res</sub> ÷ SC<sub>tot</sub> = 1 − ${f2(R.ssr)} ÷ ${f2(R.sst)} = <b>${f3(R.r2)}</b>: la recta explica ${pc(R.r2)} de la variación de las calificaciones. El <b>error cuadrático medio</b> es ${f2(R.ssr)} ÷ ${R.x.length} = ${f3(R.mse)}.</p>
      <p>Una r² cercana a 1 con los datos de entrenamiento no basta: revisa el error con un conjunto de prueba, y recuerda que una recta no puede ajustar una relación curva por muchos datos que reciba.</p>`,
    cam: { target: [ST.reg, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'rres', look: {}, scene: 'reg',
    fig: "Residuos frente a la media",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "k vecinos más cercanos", sub: "y por qué el escalado cambia la respuesta",
    body: `
      <p class="lede">El <b>k-NN</b> clasifica un ejemplo nuevo por la etiqueta mayoritaria de los k ejemplos de entrenamiento más cercanos a él. No tiene fase de entrenamiento (es un <b>aprendiz perezoso</b>); todo el trabajo está en medir distancias, así que la escala de cada característica importa.</p>
      ${tbl(['', 'age', 'income', 'bought?'], K.train.map((t, i) => [K.names[i], t[0], money(t[1]), K.lab[t[2]]]))}
      <p>Un cliente nuevo tiene ${K.q[0]} años y un ingreso de ${money(K.q[1])}. Con k = 1 y características sin escalar, el ingreso domina: el más cercano es ${K.names[K.nRaw]} a unos ${money(Math.round(K.raw[K.nRaw]))}, aunque ${K.names[K.nRaw]} tiene ${K.train[K.nRaw][0]} años. Predicción: ${K.lab[K.train[K.nRaw][2]]}.</p>
      <p>Después de escalar cada característica con mín–máx sobre los datos de entrenamiento, el cliente nuevo está en (${f3(K.qs[0])}, ${f3(K.qs[1])}) y las distancias son ${K.scd.map((d, i) => `${K.names[i]} ${f3(d)}`).join(', ')}. El más cercano ahora es ${K.names[K.nSc]}: predicción <b>${K.lab[K.train[K.nSc][2]]}</b>.</p>
      <p>Elige k probando: k = 1 sigue el ruido; un k grande desdibuja las fronteras reales. Un k impar evita empates entre dos clases.</p>`,
    cam: { target: [ST.knn, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'knear', look: {}, scene: 'knn',
    fig: "Sin escalar, y luego escalado",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Árboles de decisión", sub: "preguntas elegidas por impureza",
    body: `
      <p class="lede">Un <b>árbol de decisión</b> clasifica haciendo preguntas de sí o no sobre las características, una por nodo, hasta llegar a una hoja que da la respuesta. Es fácil de leer y de explicar.</p>
      <p>Para elegir una pregunta, el algoritmo mide qué tan mezclado quedaría cada grupo. La <b>impureza de Gini</b> = 1 − Σ p², donde p es la fracción de cada clase: 0 para un grupo puro, 0.5 para una división 50/50 de dos clases.</p>
      <p>Los ${T.rows.length} estudiantes: ${T.pass} aprobaron, ${T.rows.length - T.pass} reprobaron. Gini de la raíz = 1 − 0.6² − 0.4² = ${f2(T.root)}.</p>
      <ul><li><b>¿${T.feats[0]}?</b> sí: ${sp[0].y.length} estudiantes, Gini ${f3(sp[0].gy)}; no: ${sp[0].n.length}, Gini ${f3(sp[0].gn)}. Ponderado: ${sp[0].y.length / 10} × ${f3(sp[0].gy)} + ${sp[0].n.length / 10} × ${f3(sp[0].gn)} = <b>${f3(sp[0].w)}</b>.</li>
        <li><b>¿${T.feats[1]}?</b> sí: ${sp[1].y.length}, Gini ${f3(sp[1].gy)}; no: ${sp[1].n.length}, Gini ${f3(sp[1].gn)}. Ponderado: <b>${f3(sp[1].w)}</b>.</li></ul>
      <p>Gana la menor impureza ponderada: la raíz pregunta “¿${T.feats[T.best]}?”. Cada hoja predice su clase mayoritaria, con lo que acierta ${T.right} de ${T.rows.length} estudiantes de entrenamiento. Hacer crecer el árbol hasta que cada hoja sea pura ajustaría el ruido (sobreajuste), así que se limita la profundidad de los árboles o se podan.</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: -8, el: 6, dist: 29 }, lit: 'troot', look: {}, scene: 'tree',
    fig: "Diez estudiantes, una pregunta",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Agrupamiento k-means", sub: "asignar, mover, repetir",
    body: `
      <p class="lede">El <b>k-medias</b> es no supervisado: dados puntos sin etiquetar y un número k, encuentra k grupos.</p>
      <ol><li>Coloca k centroides (aquí a propósito mal: en (${Km.c0[0].join(', ')}) y (${Km.c0[1].join(', ')})).</li>
        <li><b>Asigna</b> cada punto a su centroide más cercano.</li>
        <li><b>Actualiza</b>: mueve cada centroide a la media de sus puntos.</li>
        <li>Repite hasta que ninguna asignación cambie.</li></ol>
      ${tbl(['iteration', "centroide 1", "centroide 2", "suma de las distancias al cuadrado"], Km.it.map((t, i) => [i + 1, `(${t.c[0].map(v => +v.toFixed(2)).join(', ')})`, `(${t.c[1].map(v => +v.toFixed(2)).join(', ')})`, f2(t.sse)]))}
      <p>Después de la primera actualización el centroide 2 queda entre los grupos; una ronda más los separa, y la tercera asignación no cambia nada, así que se detiene. La distancia total al cuadrado baja en cada ronda.</p>
      <p>El k-medias necesita k de antemano (prueba varios y busca un “codo” en el error), depende de los centroides iniciales y requiere características escaladas.</p>`,
    cam: { target: [ST.kmeans, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'kmcent', look: {}, scene: 'kmeans',
    fig: "Centroides que encuentran los grupos",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Evaluar un clasificador", sub: "la exactitud no basta",
    body: `
      <p class="lede">Se aplica una prueba de detección a ${Cm.n} personas, ${Cm.pos} de las cuales tienen la condición. La <b>matriz de confusión</b> cuenta cada combinación de clase real y clase predicha:</p>
      ${tbl(['', "predicho +", "predicho −"], [["real +", `TP ${Cm.tp}`, `FN ${Cm.fn}`], ["real −", `FP ${Cm.fp}`, `TN ${Cm.tn}`]])}
      <ul><li><b>Exactitud</b> = (VP + VN) ÷ total = ${Cm.tp + Cm.tn} ÷ ${Cm.n} = ${pc(Cm.acc)}.</li>
        <li><b>Precisión</b> = VP ÷ (VP + FP) = ${Cm.tp} ÷ ${Cm.tp + Cm.fp} = ${pc(Cm.prec)}: de los señalados, cuántos realmente la tienen.</li>
        <li><b>Exhaustividad</b> = VP ÷ (VP + FN) = ${Cm.tp} ÷ ${Cm.pos} = ${pc(Cm.rec)}: de los que la tienen, cuántos se encontraron.</li>
        <li><b>F1</b> = 2PR ÷ (P + R) = ${f3(Cm.f1)}, un solo número que equilibra ambas.</li></ul>
      <p>La trampa: un “modelo” que dice <i>no</i> a todos obtiene ${pc(Cm.lazy)} de exactitud, mejor que esta prueba, sin encontrar a nadie. Con clases desbalanceadas, hay que mirar la precisión y la exhaustividad. Cuál importa más depende del costo de cada error: no detectar una enfermedad (FN) o una falsa alarma (FP).</p>`,
    cam: { target: [ST.conf, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'cmcells', look: {}, scene: 'conf',
    fig: "Cien personas clasificadas",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "El perceptrón", sub: "una neurona que aprende de sus errores",
    body: `
      <p class="lede">Un <b>perceptrón</b> calcula una suma ponderada de sus entradas más un sesgo y da como salida 1 si la suma es positiva, y 0 en caso contrario (una <b>activación</b> escalón). Su frontera de decisión w₁x₁ + w₂x₂ + b = 0 es una recta.</p>
      <p>Aprende corrigiendo errores: para cada ejemplo, si la salida y es incorrecta, cada peso se mueve en tasa de aprendizaje × (objetivo − y) × entrada:</p>
      ${code(["w = [0.0, 0.0]; b = 0.0; lr = 0.1", "for x, t in data:", "    y = 1 if w[0]*x[0] + w[1]*x[1] + b > 0 else 0", "    w[0] += lr * (t - y) * x[0]", "    w[1] += lr * (t - y) * x[1]", "    b    += lr * (t - y)"])}
      <p>Al aprender AND a partir de pesos en cero, el primer error es (1, 1), que da salida 0: todos los pesos suben 0.1. Después de ${Pe.updates} actualizaciones en ${Pe.epochs} pasadas, w = (${Pe.w.join(', ')}) y b = ${mn(Pe.b)} clasifican los cuatro: solo (1, 1) da una suma positiva, ${f1(Pe.w[0] + Pe.w[1] + Pe.b)}.</p>
      <p>Un solo perceptrón solo puede separar clases con una recta. La XOR (1 cuando exactamente una entrada es 1) no se puede separar así; necesita una capa oculta.</p>`,
    cam: { target: [ST.perc, 0.3, 0], az: -8, el: 6, dist: 24 }, lit: 'pline', look: {}, scene: 'perc',
    fig: "Una frontera movida por los errores",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Redes neuronales", sub: "capas, pesos y activaciones",
    body: `
      <p class="lede">Una <b>red neuronal</b> apila neuronas en capas: una <b>capa de entrada</b>, una o más <b>capas ocultas</b> y una <b>capa de salida</b>. Cada neurona calcula z = Σ wᵢxᵢ + b y lo pasa por una <b>función de activación</b>.</p>
      <p>Las activaciones agregan las curvaturas que permiten a una red ajustar curvas: <b>ReLU</b>(z) = max(0, z) en las capas ocultas; la <b>sigmoide</b> σ(z) = 1 ÷ (1 + e<sup>−z</sup>) comprime la salida a 0–1, que se lee como una probabilidad. Sin ellas, cualquier número de capas se reduce a una sola recta.</p>
      <p>El paso hacia adelante para la entrada (${N.x.join(', ')}):</p>
      <ul><li>Oculta 1: ${N.W1[0][0]} × ${N.x[0]} + ${N.W1[0][1]} × ${N.x[1]} + ${N.b1[0]} = ${N.z1[0]}; ReLU da ${N.h[0]}.</li>
        <li>Oculta 2: ${mn(N.W1[1][0])} × ${N.x[0]} + ${N.W1[1][1]} × ${N.x[1]} + ${N.b1[1]} = ${mn(N.z1[1])}; ReLU da ${N.h[1]}: se queda en silencio.</li>
        <li>Salida: ${N.W2[0]} × ${N.h[0]} + (${mn(N.W2[1])}) × ${N.h[1]} + (${mn(N.b2)}) = ${N.z2}; σ(${N.z2}) = <b>${f3(N.y)}</b>.</li></ul>
      <p>Esta red tiene ${2 * 2 + 2 + 2 + 1} parámetros (6 pesos, 3 sesgos). Las grandes tienen miles de millones; aprendizaje “profundo” significa muchas capas ocultas.</p>`,
    cam: { target: [ST.net, -0.2, 0], az: -8, el: 6, dist: 30 }, lit: 'nlinks', look: {}, scene: 'net',
    fig: "El paso hacia adelante, a mano",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Descenso del gradiente y retropropagación", sub: "cómo aprende una red",
    body: `
      <p class="lede">Entrenar significa elegir pesos que hagan pequeña una <b>pérdida</b> (el error sobre los datos de entrenamiento). El <b>descenso del gradiente</b> lo hace paso a paso: calcula la pendiente de la pérdida respecto de cada peso y mueve el peso un poco cuesta abajo.</p>
      <p>Un peso, pérdida L(w) = (w − 3)² + 1, pendiente 2(w − 3), tasa de aprendizaje ${G.lr}, empezando en w = ${mn(G.w0)}:</p>
      ${tbl(['step', ...G.ws.map((_, i) => i)], [['w', ...G.ws.map(mn)], ['loss', ...G.Ls]])}
      <p>Primer paso: pendiente 2(−1 − 3) = −8, así que w = −1 − ${G.lr} × (−8) = ${G.ws[1]}. Los pasos se acortan a medida que la pendiente se aplana cerca del mínimo. Una tasa demasiado grande se pasa de largo: con 1.1, w va ${G.big.map(mn).join(' → ')} y diverge.</p>
      <p>La <b>retropropagación</b> encuentra las pendientes de todos los pesos de una red a la vez. Después de un paso hacia adelante, el error de la salida se pasa hacia atrás capa por capa; la regla de la cadena lo convierte en la parte de culpa de cada peso, y cada peso da un paso de descenso del gradiente. Repetir durante muchas <b>épocas</b> de los datos de entrenamiento reduce la pérdida.</p>`,
    cam: { target: [ST.gd, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gball', look: {}, scene: 'gd',
    fig: "Pasos hacia abajo por una curva de pérdida",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Redes neuronales convolucionales", sub: "filtros que encuentran características en las imágenes",
    body: `
      <p class="lede">Una foto tiene millones de píxeles; conectar cada uno con cada neurona requeriría miles de millones de pesos. Una <b>red neuronal convolucional</b> (CNN) desliza en cambio filtros pequeños (<b>núcleos</b>) por la imagen, reutilizando en todas partes los mismos pocos pesos.</p>
      <p>El núcleo de 3 × 3 de la figura tiene −1 en su columna izquierda y +1 en la derecha: responde donde la imagen se vuelve más brillante de izquierda a derecha, un borde vertical. En la primera ventana la suma es ${Cn.fm[0][0]} (su único píxel distinto de cero, un 1, queda bajo un +1); una columna a la derecha, queda a caballo sobre el borde y da ${Cn.fm[0][1]}.</p>
      <ul><li><b>Convolución</b>: 16 posiciones de la ventana dan un <b>mapa de características</b> de 4 × 4, y luego ReLU.</li>
        <li><b>Agrupamiento (pooling)</b>: el max pooling de 2 × 2 conserva el mayor de cada bloque (${Cn.pool.flat().join(', ')}), reduce el mapa y tolera pequeños desplazamientos.</li>
        <li>Las <b>capas completamente conectadas</b> del final convierten los mapas de características finales en puntuaciones de clase.</li></ul>
      <p>Los núcleos no se diseñan a mano: son pesos, aprendidos por retropropagación. Las primeras capas aprenden bordes; las siguientes los combinan en formas y objetos. Las CNN impulsan el reconocimiento de imágenes, las imágenes médicas y la percepción de los autos autónomos.</p>`,
    cam: { target: [ST.cnn - 0.8, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'cker', look: {}, scene: 'cnn',
    fig: "Un borde encontrado por un núcleo",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Aprendizaje por refuerzo", sub: "agente, recompensa, política",
    body: `
      <p class="lede">En el <b>aprendizaje por refuerzo</b> un <b>agente</b> actúa en un <b>entorno</b>, moviéndose entre <b>estados</b> y recibiendo <b>recompensas</b>. Nadie le da las respuestas correctas; el agente aprende una <b>política</b> (qué acción tomar en cada estado) que gana la mayor recompensa con el tiempo.</p>
      <p>El <b>aprendizaje Q</b> mantiene una tabla Q(s, a): la recompensa futura esperada de la acción a en el estado s. Después de cada paso acerca la entrada a la recompensa más el mejor valor descontado del estado siguiente:</p>
      ${code(["Q[s][a] += alpha * (r + gamma * max(Q[s2]) - Q[s][a])"])}
      <p>Aquí α = ${Q.a}, γ = ${Q.g}, y llegar a la celda ${Q.goal} da ${Q.r}. Episodio 1: Q(2, derecha) = 0 + ${Q.a} × (${Q.r} − 0) = ${f2(Q.hist[0].Q[2][1])}. Episodio 2: Q(1, derecha) = ${Q.a} × (0 + ${Q.g} × ${f2(Q.hist[0].Q[2][1])}) = ${f2(Q.hist[1].Q[1][1])}. El valor se propaga hacia atrás una celda por episodio; después de ${Q.episodes} episodios Q(·, derecha) = ${Q.hist[Q.episodes - 1].Q.slice(0, Q.goal).map(q => f2(q[1])).join(', ')}.</p>
      <p>La política voraz elige la Q mayor en cada estado: derecha, en todos. Los agentes reales equilibran la <b>exploración</b> (probar acciones) con la <b>explotación</b> (usar lo que saben), por ejemplo actuando al azar una fracción ε del tiempo.</p>`,
    cam: { target: [ST.rl, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'rlq', look: {}, scene: 'rl',
    fig: "El valor se propaga hacia atrás desde una recompensa",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Algoritmos genéticos", sub: "búsqueda por selección, cruce y mutación",
    body: `
      <p class="lede">Un <b>algoritmo genético</b> busca una buena solución imitando la evolución. Las soluciones candidatas se codifican (aquí como cadenas de ${Ga.bits} bits) y se puntúan con una <b>función de aptitud</b> (aquí simplemente el número de 1, con un máximo de ${Ga.bits}).</p>
      <ol><li><b>Selección</b>: los individuos más aptos tienen más probabilidad de ser padres (aquí el más apto de dos elegidos al azar).</li>
        <li><b>Cruce</b>: un hijo toma el principio de un padre y el final del otro. ${bits(Ga.ex.p1)} y ${bits(Ga.ex.p2)} cortados después del bit ${Ga.ex.cut} dan ${bits(Ga.ex.child)}.</li>
        <li><b>Mutación</b>: cada bit se invierte con una probabilidad pequeña (1 en ${Ga.bits}), lo que agrega variedad. Aquí se invierten los bits ${Ga.ex.flips.map(i => i + 1).join(' and ')}: ${bits(Ga.ex.mut)}, aptitud ${Ga.fit(Ga.ex.mut)}.</li>
        <li>Se repite con la nueva <b>generación</b>; se conserva al mejor individuo (elitismo).</li></ol>
      ${tbl(['generation', ...Ga.best.map((_, i) => i + 1)], [['best', ...Ga.best], ['mean', ...Ga.mean.map(f2)]])}
      <p>Los algoritmos genéticos sirven para problemas con espacios de búsqueda enormes y sin una pendiente que seguir (horarios, rutas, diseños). Dan buenas respuestas, no necesariamente las mejores, y dependen de una función de aptitud bien elegida.</p>`,
    cam: { target: [ST.ga - 0.4, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gpop', look: {}, scene: 'ga',
    fig: "Una población que evoluciona",
  },
];

const n = (s, k) => M.U(s, k);
export const PLATES = {
  tnodes: { text: "Neuronas: cada una suma sus entradas ponderadas y aplica una activación.", facts: () => [['layers', '2 – 2 – 1']] },
  tlinks: { text: "Conexiones: cada una multiplica el valor que lleva por su peso.", facts: () => [['weights', 6], ['biases', 3]] },
  craw: { text: "Las filas de la encuesta tal como se capturaron, antes y después de limpiarlas.", facts: () => [['raw', M.RAW.length], ['kept', C.out.length], ['corrected', C.fixed]] },
  crules: { text: "Reglas de limpieza, aplicadas en orden.", facts: () => [['duplicates', 1], ['units', 1], ['impossible', 1], ['missing', 1]] },
  sraw: { text: "Las estaturas en centímetros.", facts: () => [['min', S.min], ['max', S.max], ['mean', f2(S.mean)]] },
  smm: { text: "Mín–máx: (x − mín) ÷ (máx − mín).", facts: () => C.out.map((r, i) => [r.name, f3(S.mm[i])]) },
  sz: { text: "Puntuaciones z: (x − media) ÷ σ.", facts: () => C.out.map((r, i) => [r.name, mn(f2(S.z[i]))]) },
  ppts: { text: "Ocho puntos con dos características correlacionadas.", facts: () => [['mean', `(${f2(P.mx)}, ${f2(P.my)})`]] },
  paxis: { text: "El primer componente principal: la dirección de mayor varianza.", facts: () => [['angle', `${f1(P.deg)}°`], ["varianza conservada", pc(P.kept)]] },
  pproj: { text: "Cada punto reemplazado por un número: su posición a lo largo del eje.", facts: () => P.score.slice(0, 4).map((v, i) => [`point ${i + 1}`, mn(f2(v))]) },
  rpts: { text: "Horas de práctica y calificaciones del examen.", facts: () => [['students', R.x.length], ["calificación promedio", f2(R.my)]] },
  rline: { text: "La recta de mínimos cuadrados.", facts: () => [['intercept', f2(R.a)], ['slope', f3(R.b)]] },
  rres: { text: "Residuos (rojo) frente a desviaciones de la media (azul).", facts: () => [["SC res", f2(R.ssr)], ["SC tot", f2(R.sst)], ['r²', f3(R.r2)]] },
  kpts: { text: "Clientes de entrenamiento, escalados a 0–1 en cada característica.", facts: () => K.train.map((t, i) => [K.names[i], `${t[0]}, ${money(t[1])}`]) },
  kq: { text: "El cliente que se va a clasificar.", facts: () => [['age', K.q[0]], ['income', money(K.q[1])]] },
  knear: { text: "El vecino más cercano decide (k = 1).", facts: s => { const m = M.knnAt(n(s, 'knn')); return [['features', m.s > 0.5 ? 'scaled' : 'raw'], ['nearest', K.names[m.near]]]; } },
  troot: { text: "La pregunta con la menor impureza de Gini ponderada.", facts: () => [["Gini de la raíz", f2(T.root)], ["después de la división", f3(sp[T.best].w)]] },
  tleaves: { text: "Hojas: cada una predice su clase mayoritaria.", facts: () => [['yes', T.leafY ? 'pass' : 'fail'], ['no', T.leafN ? 'pass' : 'fail'], ['right', `${T.right}/${T.rows.length}`]] },
  trows: { text: "Los estudiantes de entrenamiento, enviados por el árbol.", facts: () => [['passed', T.pass], ['failed', T.rows.length - T.pass]] },
  kmpts: { text: "Puntos sin etiquetar, coloreados según su centroide más cercano.", facts: () => [['points', Km.pts.length]] },
  kmcent: { text: "Centroides: cada uno se mueve a la media de sus puntos.", facts: s => { const t = Km.it[Math.min(Km.n - 1, M.kmAt(n(s, 'kmeans')).k + 1)]; return t.c.map((c, k) => [`centroid ${k + 1}`, `(${c.map(f2).join(', ')})`]); } },
  cmcells: { text: "Clase real según la clase predicha.", facts: () => [['accuracy', pc(Cm.acc)], ['precision', pc(Cm.prec)], ['recall', pc(Cm.rec)]] },
  cmpeople: { text: "Las personas evaluadas: las rojas tienen la condición.", facts: () => [['tested', Cm.n], ['positive', Cm.pos]] },
  ppoints: { text: "Los cuatro ejemplos de AND.", facts: () => Pe.data.map(d => [`(${d[0]}, ${d[1]})`, d[2]]) },
  pline: { text: "Donde w1·x1 + w2·x2 + b = 0.", facts: s => { const h = Pe.hist[M.percAt(n(s, 'perc')).k]; return [['w1', f1(h.w[0])], ['w2', f1(h.w[1])], ['b', mn(f1(h.b))]]; } },
  nnodes: { text: "Neuronas y sus valores para la entrada (1, 2).", facts: () => [['hidden', N.h.join(', ')], ['output', f3(N.y)]] },
  nlinks: { text: "El peso de cada conexión.", facts: () => [["entrada → capa oculta", N.W1.flat().map(mn).join(', ')], ["capa oculta → salida", N.W2.map(mn).join(', ')]] },
  gcurve: { text: "La pérdida para cada valor del peso.", facts: () => [['minimum', "w = 3, L = 1"]] },
  gball: { text: "El peso actual, que baja por la pendiente.", facts: s => { const k = M.gdAt(n(s, 'gd')).k; return [['w', mn(G.ws[k])], ['loss', G.Ls[k]]]; } },
  cimg: { text: "Una imagen en escala de grises de 6 × 6: valores bajos oscuros, altos brillantes.", facts: () => [['pixels', 36]] },
  cker: { text: "El núcleo: multiplica los 9 píxeles que quedan bajo él por sus pesos y suma.", facts: () => [['weights', "−1 0 +1 en cada fila"]] },
  cfm: { text: "El mapa de características: grande donde está el borde.", facts: () => [['size', '4 × 4'], ['largest', Math.max(...Cn.fm.flat())]] },
  cpool: { text: "Agrupación máxima (max pooling) de 2 × 2.", facts: () => [['values', Cn.pool.flat().join(', ')]] },
  rlcells: { text: "El corredor: estados de 0 a 3.", facts: () => [["recompensa en la meta", Q.r]] },
  rlagent: { text: "El agente, explorando al moverse a la derecha.", facts: s => [['episode', M.rlAt(n(s, 'rl')).e + 1]] },
  rlq: { text: "Q(s, derecha) aprendida hasta ahora.", facts: s => M.qAfter(M.rlAt(n(s, 'rl')).k).slice(0, Q.goal).map((v, i) => [`Q(${i}, right)`, f2(v)]) },
  gpop: { text: "La población: cada fila es una cadena de bits candidata.", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['generation', g + 1], ['best', Ga.best[g]]]; } },
  gfit: { text: "Aptitud: el número de bits 1.", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['mean', f2(Ga.mean[g])]]; } },
};
