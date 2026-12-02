// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, GB } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = seq => seq.map(v => v ? 'H' : 'T').join('');
const G = M.GAL, D = M.CARS, W = M.WHEEL, T = M.TXT, TS = M.TEST, P = M.PRIZE, FT = M.FT;
const MID = [4, 5, 6], P_MID = MID.reduce((s, k) => s + M.PMF[k], 0), N_MID = MID.reduce((s, k) => s + M.COUNTS[k], 0);
const L10 = M.LLN_AT;
const S4 = M.SIM4_TRIALS.slice(0, M.SIM4.show);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Probabilidad y variables aleatorias", sub: "el azar, contado",
    body: `
      <p class="lede">El azar no se puede predecir caso por caso, pero sí a largo plazo. La probabilidad es la matemática de ese largo plazo.</p>
      <p>En la figura, cada bola cae por ${G.n} filas de clavos. En cada clavo va a la izquierda o a la derecha con la misma probabilidad, así que nadie puede decir dónde caerá la siguiente bola.</p>
      <p>Sin embargo, ${G.balls} bolas se acumulan en una forma que se puede predecir. Las marcas rojas son las alturas esperadas en cada casilla, calculadas antes de que cayera cualquier bola. Las tres casillas centrales deberían contener ${f(100 * P_MID, 1)}% de las bolas; contienen ${N_MID} de ${G.balls}, es decir, ${f(100 * N_MID / G.balls, 1)}%.</p>
      <p>Este capítulo pregunta cuándo un patrón es solo azar, estima probabilidades mediante simulación y construye las reglas para combinarlas: complementos, “o”, “y”, probabilidad condicional e independencia. Después convierte los resultados en números. Una <b>variable aleatoria</b> tiene una distribución con media y desviación estándar, que se combinan de formas fijas. Dos distribuciones aparecen una y otra vez: la <b>binomial</b> (el tablero de la figura) y la <b>geométrica</b>.</p>`,
    cam: { target: [GB.cx, 3.0, 0], az: -7, el: 6, dist: 37 }, lit: 'balls', look: {}, scene: 'galton',
    fig: "Un tablero de Galton",
  },
  {
    kicker: '4.1', title: "Patrones aleatorios y no aleatorios", sub: "¿será solo el azar?",
    body: `
      <p class="lede">Un <b>proceso aleatorio</b> genera resultados por azar. Las rachas y los grupos son parte de lo que produce, así que un patrón en datos aleatorios no tiene por qué significar algo.</p>
      <p>Una cuadrícula de la figura son ${M.RUNS.n} lanzamientos de una moneda justa. La otra la escribió una persona que intentaba parecer aleatoria. La gente evita las rachas, y eso la delata:</p>
      ${tbl(['', "lanzamientos reales", "inventados"], [['heads', M.HEADS_REAL, M.HEADS_INV], ["cambios H ↔ T", M.REAL_SW, M.INV_SW], ["racha más larga", M.REAL_RUN.len, M.INV_RUN.len]])}
      <p>Después de cada lanzamiento de una moneda justa, el siguiente cambia con probabilidad 1/2, así que lo típico son unos ${(M.RUNS.n - 1) / 2} cambios. La secuencia inventada cambia ${M.INV_SW} veces; la real, ${M.REAL_SW}.</p>
      <p><b>¿Con qué frecuencia ocurre esto solo por azar?</b> En ${M.RUNS.sims.toLocaleString('en-US')} conjuntos simulados de ${M.RUNS.n} lanzamientos justos (las barras), ${f(100 * M.P_GE5, 0)}% tuvo una racha de 5 o más. Solo ${f(100 * M.P_LE_INV, 1)}% tuvo una racha más larga de ${M.INV_RUN.len} o menos. La racha de ${M.REAL_RUN.len} cruces es normal. La secuencia inventada es la inusual.</p>
      <p>Por eso, la racha de un jugador de baloncesto, o un grupo de enfermedades en un pueblo, no es evidencia de nada por sí solo. Primero pregunta con qué frecuencia el azar produciría un patrón así. Esa pregunta recorre el resto del curso.</p>`,
    cam: { target: [ST.runs - 0.3, 3.6, 0], az: 0, el: 3, dist: 44 }, lit: 'longest', look: {}, scene: 'runs',
    fig: "¿Cuál es aleatoria?",
  },
  {
    kicker: '4.2', title: "Estimación de probabilidades mediante simulación", sub: "la frecuencia relativa a largo plazo",
    body: `
      <p class="lede">La <b>probabilidad</b> de un resultado es la proporción de veces que ocurriría en una serie muy larga de repeticiones.</p>
      <p><b>La ley de los grandes números.</b> Cuando un proceso aleatorio se repite cada vez más veces, la frecuencia relativa de un resultado se acerca a su probabilidad. En la figura, la serie 1 tuvo ${L10[0].sixes} seises en sus primeros ${L10[0].n} lanzamientos (${f(L10[0].prop, 3)}), ${L10[1].sixes} en ${L10[1].n} (${f(L10[1].prop, 3)}) y ${L10[2].sixes} en ${L10[2].n} (${f(L10[2].prop, 3)}). Toda serie oscila al principio y se estabiliza cerca de 1/6 ≈ ${f(1 / 6, 3)}.</p>
      <p>Esto es una afirmación solo sobre el largo plazo. Un dado no tiene memoria: después de una serie sin seises, un seis no es más probable. Las desviaciones iniciales no se corrigen; las diluyen los muchos lanzamientos que siguen.</p>
      <p><b>Una simulación</b> imita un proceso aleatorio para estimar una probabilidad:</p>
      <p>1. Describe cómo se imita un ensayo con números aleatorios. 2. Indica qué se registra. 3. Realiza muchos ensayos. 4. Toma la frecuencia relativa como estimación.</p>
      <p><b>Ejemplo.</b> ¿Cuál es la probabilidad de obtener al menos un seis en cuatro lanzamientos de un dado? Un ensayo: cuatro enteros aleatorios del 1 al 6, cada uno es un lanzamiento. Registra si alguno es 6. Los primeros ${M.SIM4.show} ensayos:</p>
      ${tbl(['trial', ...S4.map((_, i) => i + 1)], [['rolls', ...S4.map(t => t.join(' '))], ["¿un seis?", ...S4.map(t => t.includes(6) ? 'yes' : 'no')]])}
      <p>De ${M.SIM4.trials} ensayos, ${M.SIM4_HITS} tuvieron un seis: una estimación de ${f(M.SIM4_HITS / M.SIM4.trials, 3)}. El valor exacto (4.3) es 1 − (5/6)<sup>4</sup> = ${f(M.SIM4_EXACT, 3)}. Con más ensayos, la estimación se acercaría más a él, en promedio. Con una tabla de dígitos aleatorios, usa 1–6 para las caras y omite 0, 7, 8 y 9.</p>`,
    cam: { target: [ST.lln - 0.2, 2.8, 0], az: 0, el: 3, dist: 44 }, lit: 'path', look: {}, scene: 'lln',
    fig: "La proporción se estabiliza",
  },
  {
    kicker: '4.3', title: "Introducción a la probabilidad", sub: "espacios muestrales, eventos y complementos",
    body: `
      <p class="lede">El <b>espacio muestral</b> S de un proceso aleatorio es el conjunto de todos sus resultados posibles. Un <b>evento</b> es un conjunto de resultados, y su probabilidad es un número de 0 a 1.</p>
      <p>Lanza dos dados. El espacio muestral tiene 6 × 6 = 36 resultados, uno por cada casilla de la figura, todos <b>igualmente probables</b>. Cuando los resultados son igualmente probables,</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{\text{number of outcomes in } A}{\text{number of outcomes in } S}`)}</div>
      <p>El evento A, “la suma es 7”, tiene ${M.SEVENS.length} resultados (en rojo): (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1). Así que P(A) = ${M.SEVENS.length}/36 = ${f(M.P7, 3)}. El orden importa: (1, 6) y (6, 1) son resultados distintos.</p>
      <p>Todo evento cumple 0 ≤ P(A) ≤ 1, y P(S) = 1: siempre ocurre algo de S. Un evento con probabilidad 0 nunca ocurre; uno con probabilidad 1 siempre ocurre.</p>
      <p><b>El complemento</b> A<sup>C</sup> es el evento de que A no ocurra. A y A<sup>C</sup> no comparten resultados y juntos llenan S, así que</p>
      <div class="eq">${tex(String.raw`P(A^C) = 1 - P(A) = 1 - \tfrac{${M.SEVENS.length}}{36} = \tfrac{${36 - M.SEVENS.length}}{36}`)}</div>
      <p>El complemento es el camino rápido para “al menos uno”. P(al menos un seis) = 1 − P(ningún seis) = 1 − ${36 - M.AT_LEAST_ONE6}/36 = ${M.AT_LEAST_ONE6}/36: cuenta las casillas de la fila superior y la columna derecha, y hay ${M.AT_LEAST_ONE6}.</p>`,
    cam: { target: [ST.dice + 1.0, 3.0, 0], az: 0, el: 4, dist: 34 }, lit: 'sevens', look: {}, scene: 'dice',
    fig: "Treinta y seis resultados",
  },
  {
    kicker: '4.4', title: "Eventos mutuamente excluyentes", sub: "eventos que no pueden ocurrir juntos",
    body: `
      <p class="lede">Dos eventos son <b>mutuamente excluyentes</b> (disjuntos) cuando no pueden ocurrir ambos: P(A ∩ B) = 0.</p>
      <p>La notación: A ∩ B (“A y B”) es el evento de que ocurran ambos; A ∪ B (“A o B”) es el evento de que ocurra al menos uno. En un <b>diagrama de Venn</b> el rectángulo es el espacio muestral, y aquí las áreas están dibujadas a escala: el área de cada región es su probabilidad.</p>
      <p>El tipo de sangre ABO de un donador es uno de cuatro:</p>
      ${tbl(['type', 'O', 'A', 'B', 'AB'], [['probability', ...['O', 'A', 'B', 'AB'].map(k => f(M.BLOOD[k], 2))]])}
      <p>Los eventos “tipo A” y “tipo B” son mutuamente excluyentes: nadie tiene ambos (el tipo AB es un tipo aparte). Sus círculos no se traslapan, así que las áreas simplemente se suman:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(A \cup B) &= P(A) + P(B) \\ &= ${f(M.BLOOD.A)} + ${f(M.BLOOD.B)} = ${f(M.P_A_OR_B)}\end{aligned}`)}</div>
      <p>Los dardos de la figura caen al azar, así que la proporción que cae en una región se acerca a su área: la proporción en A o B se acerca a ${f(M.P_A_OR_B)}. El resto, O o AB, tiene probabilidad ${f(M.BLOOD.O + M.BLOOD.AB)} = 1 − ${f(M.P_A_OR_B)}.</p>
      <p>Suma probabilidades de esta forma solo cuando los eventos son mutuamente excluyentes. Si pueden traslaparse, la parte común se cuenta dos veces (4.6).</p>`,
    cam: { target: [ST.venn - 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'disjoint', look: {}, scene: 'venn',
    fig: "Sin traslape",
  },
  {
    kicker: '4.5', title: "Probabilidad condicional", sub: "la probabilidad de A, dado B",
    body: `
      <p class="lede">La <b>probabilidad condicional</b> P(A | B) es la probabilidad de que ocurra A, dado que ya ocurrió B. Saber B reduce el espacio muestral a B.</p>
      <p>Una encuesta preguntó a ${M.TOT} conductores si habían enviado mensajes de texto mientras manejaban en el último mes:</p>
      ${tbl(['', T.cols[0], T.cols[1], 'total'], [...T.rows.map((r, i) => [r, ...T.n[i], M.ROWT[i]]), ['total', ...M.COLT, M.TOT]])}
      <p>Elige un conductor al azar. Sea T “envió mensajes” y Y “tiene entre 16 y 24 años”. P(T) = ${M.COLT[0]}/${M.TOT} = ${f(M.P_T, 3)}. Pero dado que el conductor tiene 16–24 años, solo cuenta esa fila:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(T \mid Y) &= \frac{P(T \cap Y)}{P(Y)} = \frac{${T.n[0][0]}/${M.TOT}}{${M.ROWT[0]}/${M.TOT}} \\ &= \frac{${T.n[0][0]}}{${M.ROWT[0]}} = ${f(M.P_T_GIVEN_Y, 3)}\end{aligned}`)}</div>
      <p>La figura de la derecha muestra cada fila por separado: ${f(M.P_T_GIVEN_Y)} de los conductores jóvenes enviaron mensajes, frente a ${f(M.P_T_GIVEN_O)} de los mayores.</p>
      <p><b>El orden importa.</b> P(Y | T) = ${T.n[0][0]}/${M.COLT[0]} = ${f(M.P_Y_GIVEN_T, 3)}: de los conductores que enviaron mensajes, ${f(100 * M.P_Y_GIVEN_T, 1)}% eran jóvenes. El numerador es el mismo; el denominador es lo que se da como condición.</p>
      <p>Reordenada, la definición es la <b>regla de la multiplicación</b>, P(A ∩ B) = P(B) · P(A | B): P(T ∩ Y) = ${f(M.P_Y, 2)} × ${f(M.P_T_GIVEN_Y, 2)} = ${f(M.P_TY, 3)} = ${T.n[0][0]}/${M.TOT}.</p>`,
    cam: { target: [ST.table + 0.1, 2.7, 0], az: 0, el: 3, dist: 46 }, lit: 'given', look: {}, scene: 'table',
    fig: "Dada la fila",
  },
  {
    kicker: '4.5', title: "Diagramas de árbol", sub: "multiplica a lo largo de las ramas, suma entre ellas",
    body: `
      <p class="lede">Cuando un proceso aleatorio ocurre por etapas, un <b>diagrama de árbol</b> muestra los resultados de cada etapa como ramas. La probabilidad de un camino es el producto de las probabilidades a lo largo de él.</p>
      <p>${f(100 * TS.prev, 0)}% de una población tiene una condición. Una prueba de detección da positivo en ${f(100 * TS.sens, 0)}% de las personas que la tienen y en ${f(100 * TS.fpr, 0)}% de las que no. Las ramas de la segunda etapa son probabilidades condicionales: ${TS.sens} es P(+ | condición).</p>
      ${tbl(['path', 'probability', "por cada 1000 personas"], [["con la condición, +", `${TS.prev} × ${TS.sens} = ${f(M.LEAVES[0][2], 3)}`, M.NAT[0]], ["con la condición, −", `${TS.prev} × ${f(1 - TS.sens)} = ${f(M.LEAVES[1][2], 3)}`, M.NAT[1]], ["sin la condición, +", `${f(1 - TS.prev)} × ${TS.fpr} = ${f(M.LEAVES[2][2], 3)}`, M.NAT[2]], ["sin la condición, −", `${f(1 - TS.prev)} × ${f(1 - TS.fpr)} = ${f(M.LEAVES[3][2], 3)}`, M.NAT[3]]])}
      <p>Dos caminos terminan en una prueba positiva. Son mutuamente excluyentes, así que sus probabilidades se suman: P(+) = ${f(M.LEAVES[0][2], 3)} + ${f(M.LEAVES[2][2], 3)} = ${f(M.P_POS, 3)}.</p>
      <p>Alguien da positivo. ¿Cuál es la probabilidad de que tenga la condición (C)?</p>
      <div class="eq">${tex(String.raw`P(C \mid +) = \frac{P(C \cap +)}{P(+)} = \frac{${f(M.LEAVES[0][2], 3)}}{${f(M.P_POS, 3)}} = ${f(M.P_D_POS, 3)}`)}</div>
      <p>Solo alrededor de ${f(100 * M.P_D_POS, 0)}%. En 1000 personas hay ${M.NAT[0]} verdaderos positivos y ${M.NAT[2]} falsos: la condición es poco común, así que los pocos errores entre las muchas personas sanas superan en número a los casos. La figura envía ${M.TREE.tokens} personas por el árbol al azar; observa las hojas rojas y azules.</p>`,
    cam: { target: [ST.tree - 0.2, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'positive', look: {}, scene: 'tree',
    fig: "Una prueba de detección",
  },
  {
    kicker: '4.6', title: "Eventos independientes y uniones de eventos", sub: "la regla de la suma, y cuándo saber una cosa no dice nada de la otra",
    body: `
      <p class="lede">Los eventos A y B son <b>independientes</b> si saber que uno ocurrió no cambia la probabilidad del otro: P(A | B) = P(A).</p>
      <p>En una escuela, ${f(100 * M.COURSE.S, 0)}% de los estudiantes cursan AP Statistics (S), ${f(100 * M.COURSE.B, 0)}% cursan AP Biology (B) y ${f(100 * M.COURSE.SB, 0)}% cursan ambas. Los discos se traslapan.</p>
      <p><b>La regla de la suma.</b> Al sumar P(S) y P(B) se cuenta dos veces la intersección (en rojo), así que se resta una vez:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(S \cup B) &= P(S) + P(B) \\ &\quad - P(S \cap B) \\ &= ${f(M.COURSE.S)} + ${f(M.COURSE.B)} - ${f(M.COURSE.SB)} \\ &= ${f(M.P_UNION)}\end{aligned}`)}</div>
      <p>Así que ${f(M.P_NEITHER)} no cursan ninguna. Para eventos mutuamente excluyentes, P(A ∩ B) = 0 y la regla se convierte en la de la sección 4.4.</p>
      <p><b>Cómo comprobar la independencia.</b> P(S | B) = ${f(M.COURSE.SB)}/${f(M.COURSE.B)} = ${f(M.P_S_GIVEN_B)}, pero P(S) = ${f(M.COURSE.S)}. Saber que un estudiante cursa Biología aumenta la probabilidad de que cure Estadística, así que S y B no son independientes. La misma comprobación de otra forma: si fueran independientes, P(S ∩ B) sería igual a P(S) · P(B) = ${f(M.P_S_TIMES_B, 4)}, no ${f(M.COURSE.SB)}.</p>
      <p>Solo para eventos independientes, la regla de la multiplicación se convierte en P(A ∩ B) = P(A) · P(B). Dos dados distintos son independientes: P(ambos seis) = 1/6 × 1/6 = 1/36.</p>
      <p>No confundas las dos ideas. Los eventos mutuamente excluyentes (con probabilidades positivas) nunca son independientes: si uno ocurre, la probabilidad del otro baja a 0. En 4.5, P(envió mensajes | 16–24) = ${f(M.P_T_GIVEN_Y, 3)} ≠ P(envió mensajes) = ${f(M.P_T, 3)}, así que enviar mensajes y el grupo de edad no son independientes.</p>`,
    cam: { target: [ST.venn + 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'inter', look: {}, scene: 'venn',
    fig: "Contado dos veces",
  },
  {
    kicker: '4.7', title: "Variables aleatorias y distribuciones de probabilidad", sub: "resultados como números",
    body: `
      <p class="lede">Una <b>variable aleatoria</b> toma valores numéricos que dependen del resultado de un proceso aleatorio. Su <b>distribución de probabilidad</b> da sus valores posibles y sus probabilidades.</p>
      <p>Sea X el número de autos que tiene un hogar elegido al azar en una ciudad. X es <b>discreta</b>: toma una lista de valores separados.</p>
      ${tbl(["<i>x</i>", ...D.x], [['P(X = <i>x</i>)', ...D.p.map(p => f(p))], ['P(X ≤ <i>x</i>)', ...M.CUM.map(p => f(p))]])}
      <p>Una distribución válida tiene todas las probabilidades entre 0 y 1, y suman 1. En la figura, las barras son P(X = <i>x</i>). Los escalones negros son las probabilidades <b>acumuladas</b> P(X ≤ <i>x</i>), las barras sumadas desde la izquierda.</p>
      <p>Lee con cuidado las palabras:</p>
      <p>P(X ≥ 2), “al menos dos”: ${D.p.slice(2).map(p => f(p)).join(' + ')} = ${f(M.P_GE2)}, o 1 − P(X ≤ 1) = 1 − ${f(M.CUM[1])}.<br>P(X > 2), “más de dos”: ${f(1 - M.CUM[2])}, sin el 2.<br>P(1 ≤ X ≤ 3) = P(X ≤ 3) − P(X ≤ 0) = ${f(M.CUM[3])} − ${f(M.CUM[0])} = ${f(M.P_1TO3)}.</p>
      <p>Los puntos rojos son hogares elegidos al azar: la proporción de cada valor hasta ahora. Conforme se acumulan las muestras, se acercan a las barras. Es de nuevo la ley de los grandes números: una distribución de probabilidad es el patrón a largo plazo de los valores.</p>`,
    cam: { target: [ST.rv + 0.2, 2.4, 0], az: 0, el: 3, dist: 36 }, lit: 'bars', look: {}, scene: 'rv',
    fig: "X, autos por hogar",
  },
  {
    kicker: '4.8', title: "Media y desviación estándar de variables aleatorias", sub: "el punto de equilibrio y una distancia típica a él",
    body: `
      <p class="lede">La <b>media</b> (valor esperado) μ<sub>X</sub> de una variable aleatoria es su valor promedio a largo plazo. La <b>desviación estándar</b> σ<sub>X</sub> es una distancia típica de sus valores a esa media.</p>
      <p>Cada valor se pondera por su probabilidad:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \sum x_i P(x_i) \\ &= ${D.x.slice(0, 3).map((x, i) => `${x}(${f(D.p[i])})`).join(' + ')} \\ &\quad + ${D.x.slice(3).map((x, i) => `${x}(${f(D.p[i + 3])})`).join(' + ')} = ${f(M.MU_X)} \\ \sigma_X &= \sqrt{\textstyle\sum (x_i - \mu_X)^2 P(x_i)} \\ &= \sqrt{${f(M.SD_X ** 2, 4)}} = ${f(M.SD_X, 3)}\end{aligned}`)}</div>
      <p>La media es el <b>punto de equilibrio</b> del histograma (la cuña roja). No tiene que ser un valor que X pueda tomar: ningún hogar tiene ${f(M.MU_X)} autos.</p>
      <p><b>En contexto.</b> “Si se eligieran muchos hogares al azar, el promedio de autos por hogar sería de alrededor de ${f(M.MU_X)}.” “El número de autos de un hogar elegido al azar suele variar respecto a la media de ${f(M.MU_X)} en unos ${f(M.SD_X)} autos.”</p>
      <p>La varianza es σ<sup>2</sup><sub>X</sub> = ${f(M.SD_X ** 2, 4)}. Un atajo da el mismo número: Σ<i>x</i><sup>2</sup>P(<i>x</i>) − μ<sup>2</sup> = ${f(M.EX2, 2)} − ${f(M.MU_X)}<sup>2</sup> = ${f(M.EX2 - M.MU_X ** 2, 4)}.</p>
      <p>Bajo el eje, la bola negra es la media de todos los hogares elegidos hasta ahora. Se mueve y luego se estabiliza en μ: la ley de los grandes números, para medias.</p>`,
    cam: { target: [ST.rv + 0.1, 2.0, 0], az: 0, el: 3, dist: 34 }, lit: 'balance', look: {}, scene: 'rv',
    fig: "El punto de equilibrio",
  },
  {
    kicker: '4.9', title: "Combinación de variables aleatorias", sub: "una transformación lineal: Y = a + bX",
    body: `
      <p class="lede">Sumar una constante a una variable aleatoria desplaza su media y no cambia su dispersión. Multiplicar por una constante multiplica ambas.</p>
      <p>Se gira una ruleta una vez. X, el número en que cae, tiene esta distribución:</p>
      ${tbl(["<i>x</i>", ...W.x], [['P(X = <i>x</i>)', ...W.p.map(p => f(p, 1))]])}
      <p>μ<sub>X</sub> = ${M.MU_W} y σ<sub>X</sub> = ${M.SD_W}. Jugar cuesta $${-W.a}, y el premio es $${W.b} por el número. La ganancia neta es Y = ${W.b}X − ${-W.a} dólares.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{a+bX} &= a + b\mu_X \\ \sigma_{a+bX} &= |b|\,\sigma_X \\ \mu_Y &= ${W.b}(${M.MU_W}) - ${-W.a} = ${f(M.MU_G, 0)} \\ \sigma_Y &= ${W.b}(${M.SD_W}) = ${f(M.SD_G, 0)}\end{aligned}`)}</div>
      <p>La figura lo hace en dos pasos. Multiplicar por ${W.b} separa las barras ${W.b} veces más: la media y la desviación estándar se triplican. Restar ${-W.a} baja cada barra en ${-W.a}: la media se mueve, la dispersión no. Ningún paso cambia las alturas, así que la forma sigue igual.</p>
      <p><b>En contexto.</b> Después de muchos juegos, un jugador pierde en promedio $${f(-M.MU_G, 0)} por juego. Un jugador gana dinero solo cuando X ≥ 3: P(Y > 0) = ${f(M.P_WIN, 1)}.</p>
      <p>La varianza se multiplica por <i>b</i><sup>2</sup>: σ<sup>2</sup><sub>Y</sub> = ${W.b}<sup>2</sup> × ${M.SD_W ** 2} = ${f(M.SD_G ** 2, 0)}. Sumar una constante cambia el centro (media, mediana, cuartiles); multiplicar cambia el centro y todas las medidas de dispersión (DE, RIC, rango).</p>`,
    cam: { target: [ST.linear, 2.0, 0], az: 0, el: 3, dist: 40 }, lit: 'ydist', look: {}, scene: 'linear',
    fig: "Estirar y luego desplazar",
  },
  {
    kicker: '4.9', title: "Sumas y diferencias de variables aleatorias", sub: "las medias se suman; para variables independientes, las varianzas se suman",
    body: `
      <p class="lede">La media de una suma es la suma de las medias. Cuando las variables son independientes, la varianza de una suma, y de una diferencia, es la suma de las varianzas.</p>
      <p>Gira la ruleta (X, de la página anterior) y lanza un dado justo (Y, media ${M.MU_D}, DE ${f(M.SD_D, 3)}). El giro y el lanzamiento son independientes. Su total T = X + Y tiene la distribución en rojo, que se obtiene sumando cada par de resultados.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{X+Y} &= \mu_X + \mu_Y = ${M.MU_W} + ${M.MU_D} = ${f(M.MU_T, 1)} \\ \sigma^2_{X+Y} &= \sigma^2_X + \sigma^2_Y \\ &= ${f(M.SD_W ** 2, 3)} + ${f(M.SD_D ** 2, 3)} = ${f(M.SD_T ** 2, 3)} \\ \sigma_{X+Y} &= \sqrt{${f(M.SD_T ** 2, 3)}} = ${f(M.SD_T, 3)}\end{aligned}`)}</div>
      <p>Las desviaciones estándar no se suman: ${M.SD_W} + ${f(M.SD_D)} = ${f(M.SD_W + M.SD_D)} es demasiado grande. Se combinan como los lados de un triángulo rectángulo (a la derecha de la figura).</p>
      <p><b>Diferencias.</b> D = Y − X tiene media ${M.MU_D} − ${M.MU_W} = ${f(M.MU_DF, 1)}, y su varianza sigue siendo σ<sup>2</sup><sub>X</sub> + σ<sup>2</sup><sub>Y</sub>, así que σ<sub>D</sub> = ${f(M.SD_DF, 3)}. Restar una cantidad aleatoria agrega variabilidad; nunca la quita.</p>
      <p>La regla de las medias vale para cualquier variable aleatoria. La regla de la varianza necesita <b>independencia</b>. Y dos giros X<sub>1</sub> + X<sub>2</sub> no es 2X: su DE es √2 σ<sub>X</sub>, mientras que 2X tiene DE 2σ<sub>X</sub>.</p>
      <p><b>Variables normales.</b> La suma o diferencia de variables aleatorias normales independientes es normal. Los dos tramos de un relevo duran N(${M.RUNW.mu1}, ${M.RUNW.sd1}) y N(${M.RUNW.mu2}, ${M.RUNW.sd2}) minutos. El total es N(${f(M.RUNW_MU, 1)}, ${f(M.RUNW_SD, 1)}), con √(${M.RUNW.sd1}<sup>2</sup> + ${M.RUNW.sd2}<sup>2</sup>) = ${f(M.RUNW_SD, 1)}. P(total < ${M.RUNW_T}) = P(<i>z</i> < ${f(M.RUNW_Z, 2)}) = ${f(M.RUNW_P, 4)}.</p>`,
    cam: { target: [ST.sum - 0.7, 2.4, 0], az: 0, el: 3, dist: 47 }, lit: 'tbars', look: {}, scene: 'sum',
    fig: "Un giro más un lanzamiento",
  },
  {
    kicker: '4.10', title: "Introducción a la distribución binomial", sub: "contar éxitos en n ensayos",
    body: `
      <p class="lede">Una <b>variable aleatoria binomial</b> cuenta los éxitos en un número fijo de ensayos independientes que tienen la misma probabilidad de éxito.</p>
      <p>Comprueba las cuatro condiciones (<b>BINS</b>): <b>B</b>inario, cada ensayo es un éxito o un fracaso; ensayos <b>I</b>ndependientes; un <b>N</b>úmero fijo de ensayos, <i>n</i>; la <b>S</b>misma probabilidad de éxito, <i>p</i>, en cada ensayo.</p>
      <p>En el tablero, cada clavija es un ensayo y “derecha” es un éxito: <i>n</i> = ${G.n}, <i>p</i> = ${G.p}. X, el número de veces a la derecha, es el compartimento donde cae una bola. Para caer en el compartimento ${M.GK}, una bola debe ir a la derecha en ${M.GK} de las ${G.n} clavijas. Cada ruta así tiene probabilidad (1/2)<sup>${G.n}</sup>, y hay C(${G.n}, ${M.GK}) = ${M.PATHS_K} de ellas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= \binom{n}{x}p^x(1-p)^{n-x} \\ P(X = ${M.GK}) &= \tbinom{${G.n}}{${M.GK}}(0.5)^{${M.GK}}(0.5)^{${G.n - M.GK}} \\ &= \tfrac{${M.PATHS_K}}{${2 ** G.n}} = ${f(M.PMF[M.GK], 3)}\end{aligned}`)}</div>
      <p>El compartimento ${M.GK} debería recibir ${G.balls} × ${f(M.PMF[M.GK], 3)} ≈ ${f(G.balls * M.PMF[M.GK], 0)} de las bolas; recibió ${M.COUNTS[M.GK]}.</p>
      <p><b>En contexto.</b> Una jugadora encesta ${f(100 * FT.p, 0)}% de sus tiros libres y lanza ${FT.n}, que tratamos como independientes. X, el número de encestes, es binomial con <i>n</i> = ${FT.n}, <i>p</i> = ${FT.p}.</p>
      <p>P(X = ${FT.k}) = C(${FT.n}, ${FT.k})(${FT.p})<sup>${FT.k}</sup>(${f(1 - FT.p, 1)})<sup>${FT.n - FT.k}</sup> = ${f(M.FT_P, 4)}.<br>P(X ≥ ${FT.k}) = 1 − P(X ≤ ${FT.k - 1}) = 1 − ${f(M.FT_LE, 4)} = ${f(M.FT_GE, 4)}: “al menos” usa la probabilidad acumulada del complemento.</p>
      <p>No son binomiales: sacar cartas sin reemplazo (los ensayos no son independientes); contar los lanzamientos hasta la primera cara (no hay <i>n</i> fijo: eso es 4.12).</p>`,
    cam: { target: [ST.galton + 1.9, 3.0, 0], az: 0, el: 3, dist: 56 }, lit: 'pmf6', look: {}, scene: 'galton',
    fig: "Diez ensayos por bola",
  },
  {
    kicker: '4.11', title: "Parámetros de una distribución binomial", sub: "μ = np, σ = √(np(1 − p))",
    body: `      <p class="lede">Una distribución binomial queda determinada por sus dos parámetros, <i>n</i> y <i>p</i>. Su media y su desviación estándar se obtienen a partir de ellos.</p>
      <div class="eq">${tex(String.raw`\mu_X = np \qquad \sigma_X = \sqrt{np(1-p)}`)}</div>
      <p>Para el tablero, μ = ${G.n}(${G.p}) = ${M.MU_B} y σ = √(${G.n} × ${G.p} × ${G.p}) = ${f(M.SD_B, 2)}. Las barras a una σ de la media, ${MID.join(', ')}, concentran ${f(M.IN_1SD, 3)} de la probabilidad.</p>
      <p>Estas son las reglas de 4.9 en acción. X es la suma de ${G.n} ensayos independientes, cada uno con valor 1 con probabilidad <i>p</i> y 0 en caso contrario. Un ensayo tiene media <i>p</i> y varianza <i>p</i>(1 − <i>p</i>). Las medias se suman, y las varianzas también.</p>
      <p><b>En contexto.</b> Para los tiros libres, μ = ${FT.n}(${FT.p}) = ${f(M.FT_MU, 0)} y σ = √(${FT.n} × ${FT.p} × ${f(1 - FT.p, 1)}) = ${f(M.FT_SD, 2)}. “En muchas series de ${FT.n} tiros libres, ella convierte ${f(M.FT_MU, 0)} en promedio; el número de aciertos suele variar respecto de ${f(M.FT_MU, 0)} en aproximadamente ${f(M.FT_SD, 2)}.”</p>
      <p><b>Forma.</b> Con <i>p</i> = 0.5 la distribución es simétrica. Con <i>p</i> cercana a 0 o a 1 es asimétrica, y lo es menos a medida que <i>n</i> crece. Cuando <i>np</i> ≥ 10 y <i>n</i>(1 − <i>p</i>) ≥ 10, es casi normal, lo cual se usa en la unidad 5.</p>
      <p><b>La condición del 10%.</b> Muestrear sin reemplazo hace que los ensayos sean dependientes. Si la muestra es como máximo el 10% de la población, la dependencia es leve y el modelo binomial sigue siendo bueno.</p>`,
    cam: { target: [ST.galton + 7.75, 0.9, 0], az: 0, el: 3, dist: 28 }, lit: 'musd', look: {}, scene: 'galton',
    fig: "Centro y dispersión",
  },
  {
    kicker: '4.12', title: "La distribución geométrica", sub: "ensayos hasta el primer éxito",
    body: `      <p class="lede">Una <b>variable aleatoria geométrica</b> cuenta los ensayos hasta el primer éxito, incluido este, en ensayos independientes que tienen la misma probabilidad de éxito.</p>
      <p>Una marca de cereal pone un premio en ${f(100 * P.p, 0)}% de sus cajas. Abres cajas una por una hasta encontrar un premio; X es el número de cajas abiertas. No hay un número fijo de ensayos, así que X no es binomial. Para tener el primer éxito en el ensayo <i>x</i> (<i>x</i> = 1, 2, 3, …), los primeros <i>x</i> − 1 ensayos deben fallar:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= (1-p)^{x-1}p \\ P(X = ${M.G_K}) &= (${f(1 - P.p, 1)})^{${M.G_K - 1}}(${P.p}) = ${f(M.P_G3, 3)}\end{aligned}`)}</div>
      <p>Cada barra es ${f(1 - P.p, 1)} veces la anterior, así que la distribución siempre es asimétrica a la derecha y su valor más probable siempre es 1.</p>
      <p>P(X ≤ ${M.G_K}) = 1 − P(ningún premio en las primeras ${M.G_K}) = 1 − ${f(1 - P.p, 1)}<sup>${M.G_K}</sup> = ${f(M.P_LE3, 3)}.<br>P(X > 5) = ${f(1 - P.p, 1)}<sup>5</sup> = ${f(M.P_GT5, 3)}: las primeras cinco cajas fallan.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \frac{1}{p} = ${f(M.MU_GE, 0)} \\ \sigma_X &= \frac{\sqrt{1-p}}{p} = \frac{\sqrt{${f(1 - P.p, 1)}}}{${P.p}} = ${f(M.SD_GE, 2)}\end{aligned}`)}</div>
      <p><b>En contexto.</b> “Si esto se repitiera muchas veces, se necesitarían ${f(M.MU_GE, 0)} cajas en promedio para encontrar un premio.” La figura reproduce una corrida tras otra: se abren cajas hasta la roja, y luego la bola marca la X de esa corrida.</p>`,
    cam: { target: [ST.geom - 0.2, 2.4, 0], az: 0, el: 3, dist: 40 }, lit: 'gbars', look: {}, scene: 'geom',
    fig: "Hasta el primer premio",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gal = s => M.countsAt(M.galT(M.clk(s, 'galton')));
const landed = s => gal(s).reduce((a, b) => a + b, 0);
export const PLATES = {
  // runs
  real: { text: `Cincuenta lanzamientos de una moneda justa, leídos por filas. Negro es cara, blanco es cruz.`, facts: () => [['heads', `${M.HEADS_REAL} of ${M.RUNS.n}`], ['switches', `${M.REAL_SW}`], ['sequence', HT(M.REAL).replace(/(.{10})/g, '$1 ')]] },
  longest: { text: `La racha más larga en los lanzamientos reales: ${M.REAL_RUN.len} cruces seguidas. En la simulación, ${f(100 * M.P_GE_REAL, 0)}% de las series de 50 lanzamientos de una moneda justa tienen una racha al menos así de larga.`, facts: () => [['length', `${M.REAL_RUN.len}`], ['tosses', `${M.REAL_RUN.start + 1} to ${M.REAL_RUN.start + M.REAL_RUN.len}`]] },
  invented: { text: `Cincuenta “lanzamientos” escritos por una persona. Cambian demasiado seguido y nunca tienen una racha mayor que ${M.INV_RUN.len} (azul): las monedas reales no son tan ordenadas.`, facts: () => [['heads', `${M.HEADS_INV} of ${M.RUNS.n}`], ['switches', `${M.INV_SW}`], ["racha más larga", `${M.INV_RUN.len}`]] },
  simruns: { text: `La racha más larga en cada una de ${M.RUNS.sims.toLocaleString('en-US')} series simuladas de 50 lanzamientos de una moneda justa. Las líneas marcan la secuencia real (roja) y la inventada (azul).`, facts: () => [["racha más larga ≥ 5", f(M.P_GE5, 3)], [`racha más larga ≤ ${M.INV_RUN.len}`, f(M.P_LE_INV, 4)]] },
  // lln
  path: { text: "La proporción de seises después de cada lanzamiento de la corrida 1. Al principio un lanzamiento la mueve mucho; después, casi nada.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['rolls', `${n}`], ['sixes', `${Math.round(M.PROP[0][n - 1] * n)}`], ['proportion', f(M.PROP[0][n - 1], 3)]]; } },
  others: { text: "Otras tres corridas de lanzamientos. Cada una vaga a su manera al principio, y todas se acercan a 1/6.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [1, 2, 3].map(r => [`run ${r + 1}`, f(M.PROP[r][n - 1], 3)]); } },
  truth: { text: "La probabilidad de un seis, 1/6. La proporción a largo plazo se estabiliza aquí; ninguna corrida corta tiene que hacerlo.", facts: () => [['1/6', f(1 / 6, 4)]] },
  faces: { text: "Cuántas veces ha salido cada cara hasta ahora en la corrida 1, como proporción de los lanzamientos. Las seis tienden a 1/6.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.facesAt(n).map((c, k) => [`face ${k + 1}`, `${c} (${f(c / n, 3)})`]); } },
  // dice
  sevens: { text: "Los seis resultados cuya suma es 7. Cada uno de los 36 es igualmente probable, así que P(suma es 7) = 6/36.", facts: () => [['outcomes', '6'], ['P(A)', f(M.P7, 4)]] },
  notSeven: { text: "El complemento: todos los resultados cuya suma no es 7.", facts: () => [['outcomes', `${36 - M.SEVENS.length}`], ['P(Aᶜ)', f(M.PNOT7, 4)]] },
  roll: { text: "Un lanzamiento de los dos dados cae en uno de los 36 resultados, al azar. En muchos lanzamientos, 1/6 son sietes.", facts: s => { const k = M.rollIdx(M.clk(s, 'dice')), [a, b] = M.DROLLS[k]; return [['roll', `${k + 1}`], ['outcome', `(${a}, ${b})`], ["sietes hasta ahora", `${M.sevensUpTo(k)} of ${k + 1}`]]; } },
  // venn
  blood: { text: "El espacio muestral para un donante. Su área representa la probabilidad 1; los dardos caen en cualquier parte de él al azar.", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["en A", `${M.hits(n, p => M.inC(p, M.LEFT.A))}`], ["en B", `${M.hits(n, p => M.inC(p, M.LEFT.B))}`]]; } },
  disjoint: { text: "Tipo A y tipo B. Sus discos no comparten área: un donante no puede ser ambos, así que P(A ∩ B) = 0 y P(A ∪ B) = P(A) + P(B).", facts: () => [['P(A)', f(M.BLOOD.A)], ['P(B)', f(M.BLOOD.B)], ['P(A ∪ B)', f(M.P_A_OR_B)]] },
  courses: { text: "El espacio muestral para un estudiante. Los dardos se colorean según dónde caen: azul solo S, negro solo B, rojo ambos.", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["en ambos", `${M.hits(n, p => M.inC(p, M.RIGHT.S) && M.inC(p, M.RIGHT.B))}`]]; } },
  events: { text: "AP Statistics (azul) y AP Biology (gris), con áreas dibujadas a escala.", facts: () => [['P(S)', f(M.COURSE.S)], ['P(B)', f(M.COURSE.B)], ['P(S ∪ B)', f(M.P_UNION)]] },
  inter: { text: "Los estudiantes que cursan ambas. P(S) + P(B) los cuenta dos veces, así que la regla de la suma resta P(S ∩ B) una vez.", facts: () => [['P(S ∩ B)', f(M.COURSE.SB)], ['P(S) · P(B)', f(M.P_S_TIMES_B, 4)], ['independent?', 'no']] },
  // table
  counts: { text: `Las frecuencias de la tabla de doble entrada: ${M.TOT} conductores por grupo de edad (a lo largo del eje) y según si enviaron mensajes de texto (azul) o no (gris).`, facts: () => T.rows.flatMap((r, i) => T.cols.map((c, j) => [`${r}, ${c}`, `${T.n[i][j]}`])) },
  given: { text: "La fila de 16–24 por sí sola, en proporciones. Dado que un conductor tiene 16–24 años, el espacio muestral son solo estos 120.", facts: () => [['P(texted | 16–24)', f(M.P_T_GIVEN_Y, 3)], ['P(texted)', f(M.P_T, 3)]] },
  givenOther: { text: "La otra fila por sí sola: dado que un conductor tiene 25 años o más.", facts: () => [['P(texted | 25+)', f(M.P_T_GIVEN_O, 3)]] },
  // tree
  branches: { text: "Cada rama lleva una probabilidad; las de la segunda etapa son condicionales a la rama anterior. Multiplica a lo largo de un camino.", facts: () => [['P(condition)', `${TS.prev}`], ['P(+ | condition)', `${TS.sens}`], ['P(+ | no condition)', `${TS.fpr}`]] },
  positive: { text: "Las dos hojas que terminan en una prueba positiva: verdaderos positivos (rojo) y falsos positivos (azul).", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["verdaderos positivos", `${c[0]}`], ["falsos positivos", `${c[2]}`], ['P(condition | +)', f(M.P_D_POS, 3)]]; } },
  negative: { text: "Las dos hojas que terminan en una prueba negativa.", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["con la condición, −", `${c[1]}`], ["sin la condición, −", `${c[3]}`]]; } },
  people: { text: "Personas enviadas por el árbol una a la vez, cada rama elegida al azar con su probabilidad.", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [['arrived', `${c.reduce((a, b) => a + b, 0)} of ${M.TREE.tokens}`]]; } },
  // rv
  bars: { text: "La distribución de probabilidad de X: una barra por valor, con altura igual a la probabilidad. Las alturas suman 1.", facts: () => D.x.map((x, i) => [`P(X = ${x})`, f(D.p[i])]) },
  cdf: { text: "Las probabilidades acumuladas P(X ≤ x): una escalera que sube según la altura de cada barra y termina en 1.", facts: () => D.x.map((x, i) => [`P(X ≤ ${x})`, f(M.CUM[i])]) },
  draws: { text: "Hogares elegidos al azar: la proporción con cada número de autos hasta ahora. A medida que se acumulan las extracciones, los puntos se asientan sobre las barras.", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['draws', `${n}`], ...M.obsFreq(n).map((v, i) => [`proporción con ${D.x[i]}`, f(v, 3)])]; } },
  balance: { text: "La media es el punto de equilibrio: el histograma se equilibraría sobre la cuña. La bola es la media de las extracciones hasta ahora.", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['μ', f(M.MU_X)], ["media de los sorteos", f(M.runMean(n), 3)], ['draws', `${n}`]]; } },
  spread: { text: "Una desviación estándar a cada lado de la media.", facts: () => [['σ', f(M.SD_X, 3)], ['σ²', f(M.SD_X ** 2, 4)]] },
  // linear
  xdist: { text: "X, el número que sale en la ruleta, antes del cambio: valores de 1 a 4.", facts: () => [['μ', `${M.MU_W}`], ['σ', `${M.SD_W}`]] },
  ydist: { text: "Las mismas barras después del cambio. Multiplicar por 3 las separa; restar 7 las desplaza. Las alturas nunca cambian.", facts: s => { const ph = M.linPhase(M.clk(s, 'linear')); return [["media actual", f(M.morph(M.MU_W, ph))], ["DE ahora", f(M.SD_W * (1 + (W.b - 1) * ph.s))]]; } },
  // sum
  xbars: { text: "X, la ruleta.", facts: () => W.x.map((x, i) => [`P(X = ${x})`, f(W.p[i], 1)]) },
  ybars: { text: "Y, un dado justo: cada cara 1/6.", facts: () => [['μ', `${M.MU_D}`], ['σ', f(M.SD_D, 3)]] },
  tbars: { text: "La distribución de X + Y, a partir de los 24 pares (giro, dado): las probabilidades de los pares con cada total, sumadas.", facts: () => [['μ', f(M.MU_T, 1)], ['σ', f(M.SD_T, 3)], ['P(X + Y = 5)', f(M.TSUM.p[M.TSUM.x.indexOf(5)], 4)]] },
  triangle: { text: "Las varianzas se suman, así que las desviaciones estándar son los catetos y la hipotenusa de un triángulo rectángulo.", facts: () => [['σ_X', `${M.SD_W}`], ['σ_Y', f(M.SD_D, 3)], ['σ_(X+Y)', f(M.SD_T, 3)]] },
  play: { text: "Una jugada: el giro, el lanzamiento y su total, cada uno marcado en su propia distribución.", facts: s => { const [x, y] = M.PAIRS[M.pairIdx(M.clk(s, 'sum'))]; return [['spin', `${x}`], ['roll', `${y}`], ['total', `${x + y}`]]; } },
  // galton
  pins: { text: `${G.n} filas de clavos. En cada una, una bola va a la derecha con probabilidad ${G.p}, sin importar lo que hizo antes: ${G.n} ensayos independientes.`, facts: () => [['n', `${G.n}`], ['p', `${G.p}`]] },
  balls: { text: "El casillero de cada bola es X, su número de giros a la derecha. Una bola es impredecible; el montón no.", facts: s => { const c = gal(s); return [['landed', `${landed(s)} of ${G.balls}`], ...[4, 5, 6].map(k => [`bin ${k}`, `${c[k]}`])]; } },
  expect: { text: `La cuenta esperada en cada casillero: ${G.balls} × P(X = k). Las pilas se dispersan alrededor de estos valores.`, facts: () => [4, 5, 6].map(k => [`bin ${k}`, f(G.balls * M.PMF[k], 1)]) },
  pmf: { text: `La distribución binomial con n = ${G.n} y p = ${G.p}: P(X = k) = C(${G.n}, k)(0.5)¹⁰.`, facts: () => M.PMF.slice(0, 6).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  pmf6: { text: `P(X = ${M.GK}): ${M.PATHS_K} de las ${2 ** G.n} rutas igualmente probables entre los clavos terminan en el casillero ${M.GK}.`, facts: () => [['C(10, 6)', `${M.PATHS_K}`], ['P(X = 6)', f(M.PMF[M.GK], 4)]] },
  musd: { text: "La media np (roja) y una desviación estándar a cada lado.", facts: () => [["μ = np", `${M.MU_B}`], ["σ = √(np(1 − p))", f(M.SD_B, 3)]] },
  // geom
  gbars: { text: `P(X = x) = (1 − p)^(x−1) p con p = ${P.p}. Cada barra es ${1 - P.p} veces la anterior; continúan sin fin, haciéndose más pequeñas.`, facts: () => M.GPMF.slice(0, 5).map((p, k) => [`P(X = ${k + 1})`, f(p, 4)]) },
  gmean: { text: "La media, 1/p: el número promedio de cajas hasta el primer premio en muchas corridas.", facts: () => [['μ', f(M.MU_GE, 0)], ['σ', f(M.SD_GE, 3)]] },
  trials: { text: "Una corrida: cajas abiertas por turno hasta el primer premio. (Las corridas de más de 15 cajas no aparecen en la imagen.)", facts: s => { const g = M.geomAt(M.clk(s, 'geom')); return [['run', `${g.i + 1}`], ["cajas abiertas", `${g.open}`], ['X', g.done ? `${M.GRUNS[g.i]}` : '…']]; } },
};
