// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${+(100 * x).toFixed(1)}%`;
const D = M.DRAW, S = M.SIM, A = M.APPLE, P = M.PROP, PD = M.PD, X = M.XB, MD = M.MD;
const xbar = "<i>x̄</i>", phat = "<i>p̂</i>";
const lastSum = M.CLT_SUM[2], firstSum = M.CLT_SUM[0];

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Distribuciones muestrales", sub: "cómo varía un estadístico",
    body: `      <p class="lede">Un estadístico calculado a partir de una muestra aleatoria cambia de una muestra a otra. Su <b>distribución muestral</b> indica cuánto cambia y con qué patrón.</p>
      <p>El tablero superior es una población: el número de libros que leyó cada estudiante de una escuela grande el verano pasado. Está sesgada a la derecha, con media μ = ${M.MU.toFixed(2)} libros y desviación estándar σ = ${M.SIGMA.toFixed(2)} libros.</p>
      <p>Se eligen al azar diez estudiantes a la vez (en rojo). Su media, ${xbar}, es el punto donde el cono los equilibra, y cae en el diagrama de puntos de abajo. Después de ${D.k} muestras, las medias tienen un centro de ${M.DRAW_SUM.mean.toFixed(2)}, cercano a μ, y una desviación estándar de solo ${M.DRAW_SUM.sd.toFixed(2)}. Su acumulación es mucho más simétrica que la población.</p>
      <p>Este capítulo trata de esa acumulación: por qué las muestras difieren, qué dice el modelo normal sobre ellas, y el centro, la dispersión y la forma de las distribuciones muestrales de ${phat} y ${xbar}, solas y como diferencias. Son la base de cada intervalo de confianza y prueba de las unidades siguientes.</p>`,
    cam: { target: [ST.draw, -1.5, 0], az: 6, el: 6, dist: 38 }, lit: 'xbars', look: {}, scene: 'draw',
    fig: "Muestra tras muestra",
  },
  {
    kicker: '5.1', title: "¿Por qué mi muestra no es como la tuya?", sub: "variabilidad muestral",
    body: `      <p class="lede">Distintas muestras aleatorias de la misma población dan distintos valores de un estadístico. Esto es la <b>variabilidad muestral</b>, y no es un error.</p>
      <p>Las primeras ${M.FIRST} muestras de ${D.n} estudiantes de la apertura, y sus medias:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <table class="data">
        <tr><th>muestra</th><th>libros leídos</th><th>${xbar}</th></tr>
        ${M.FIRST_S.map((r, i) => `<tr><td>${i + 1}</td><td>${r.s.join(', ')}</td><td>${r.m.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>Ninguna muestra coincide exactamente con la media poblacional, μ = ${M.MU.toFixed(2)}; cada una se desvía solo por azar. Qué estudiantes se eligen es aleatorio, así que el estadístico también lo es.</p>
      <p>La variación tiene un patrón. En muchas muestras, los valores de ${xbar} se agrupan alrededor de μ, y las muestras más grandes se agrupan más estrechamente. Conocer ese patrón nos permite decir qué tan lejos de la verdad es probable que esté el resultado de una muestra, y por tanto si un resultado es sorprendente.</p>
      <p>La selección aleatoria es lo que hace predecible el patrón. Una muestra por conveniencia, como los estudiantes de un salón, puede desviarse en la misma dirección cada vez, y ninguna fórmula puede decir cuánto.</p>`,
    cam: { target: [ST.draw, -1.3, 0], az: 3, el: 5, dist: 36 }, lit: 'tray', look: {}, scene: 'draw',
    fig: "Diez estudiantes a la vez",
  },
  {
    kicker: '5.1', title: "¿Será solo el azar?", sub: "estimar una probabilidad mediante simulación",
    body: `      <p class="lede">Una <b>simulación</b> imita muchas veces un proceso aleatorio. La fracción de repeticiones en las que ocurre algo estima su probabilidad.</p>
      <p>Un ayuntamiento afirma que la mitad de sus votantes, <i>p</i> = ${S.p}, apoya un nuevo parque. En una muestra aleatoria de ${S.n} votantes, ${S.obs} dijeron que sí: ${phat} = ${M.SIM_OBS.toFixed(3)}. ¿Es más de lo que el azar podría producir fácilmente, si la afirmación es cierta?</p>
      <p><b>El modelo.</b> Cada votante dice que sí con probabilidad ${S.p} (una moneda o un dígito aleatorio: 0–4 sí, 5–9 no). Un ensayo son ${S.n} votantes; se registra ${phat}. Se repite ${S.k} veces. La figura lo ejecuta: las bolas rojas son sí.</p>
      <p><b>El resultado.</b> ${M.SIM_TAIL} de las ${S.k} muestras simuladas dieron ${phat} ≥ ${M.SIM_OBS.toFixed(3)}, así que la probabilidad estimada es ${M.SIM_TAIL}/${S.k} = ${M.SIM_EST.toFixed(2)}. (El valor binomial exacto es ${M.SIM_EXACT.toFixed(3)}.)</p>
      <p><b>La conclusión.</b> Si la mitad de los votantes apoya el parque, un resultado al menos así de alto ocurre solo cerca del ${Math.round(100 * M.SIM_EST)}% de las veces. Eso es inusual, así que la muestra da cierta evidencia de que más de la mitad lo apoya. No prueba que la afirmación sea falsa: los resultados improbables sí ocurren.</p>
      <p>Una segunda ejecución de ${S.k} daría un conteo ligeramente distinto. Más repeticiones dan una mejor estimación de la probabilidad.</p>`,
    cam: { target: [ST.sim, -1.5, 0], az: -4, el: 4, dist: 37 }, lit: 'simTail', look: {}, scene: 'sim',
    fig: "Si la afirmación fuera cierta",
  },
  {
    kicker: '5.2', title: "La distribución normal, otra vez", sub: "áreas y valores de corte",
    body: `      <p class="lede">En una distribución normal, una probabilidad es un área bajo la curva. Estandariza y luego encuentra el área.</p>
      <p>Los pesos de las manzanas de un huerto son aproximadamente normales, con μ = ${A.mu} g y σ = ${A.sigma} g. Una <b>puntuación z</b> indica a cuántas desviaciones estándar de la media está un valor:</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma}`)}</div>
      <p><b>Un área.</b> ¿Qué proporción de las manzanas pesa entre ${A.a} g y ${A.b} g?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z_1 &= \frac{${A.a} - ${A.mu}}{${A.sigma}} = ${f(M.Z_A)} \\ z_2 &= \frac{${A.b} - ${A.mu}}{${A.sigma}} = ${f(M.Z_B)} \\ P(${A.a} < X < ${A.b}) &= P(${f(M.Z_A)} < Z < ${f(M.Z_B)}) \\ &= ${M.P_AB.toFixed(3)} \end{aligned}`)}</div>
      <p>Cerca de ${pct(M.P_AB)} de las manzanas (en rojo). Por encima de ${A.b} g hay ${M.P_OVER_B.toFixed(3)} de ellas.</p>
      <p><b>Un valor de corte.</b> ¿Qué tan pesada debe ser una manzana para estar en el 10% más pesado? La z con área 0.90 por debajo es ${f(M.Z_TOP)}, así que <i>x</i> = ${A.mu} + ${f(M.Z_TOP)} × ${A.sigma} = ${M.CUT.toFixed(1)} g (en azul).</p>
      <p>En el examen, muestra el procedimiento: nombra la distribución y sus parámetros, el límite y el área buscada, o un esquema rotulado. La sintaxis de la calculadora sola, como normalcdf(…), no recibe crédito.</p>`,
    cam: { target: [ST.normal, -0.3, 0], az: -3, el: 3, dist: 31 }, lit: 'area', look: { calc: 1 }, scene: 'normal',
    fig: "La probabilidad como área",
  },
  {
    kicker: '5.2', title: "Parámetros y estadísticos", sub: "un número fijo y uno aleatorio",
    body: `      <p class="lede">Un <b>parámetro</b> describe una población; un <b>estadístico</b> describe una muestra. Un estadístico se usa para estimar un parámetro.</p>
      <table class="data">
        <tr><th></th><th>parámetro</th><th>estadístico</th></tr>
        <tr><td>media</td><td>μ</td><td>${xbar}</td></tr>
        <tr><td>desviación estándar</td><td>σ</td><td><i>s</i></td></tr>
        <tr><td>proporción</td><td><i>p</i></td><td>${phat}</td></tr>
      </table>
      <p>El peso medio de todas las manzanas del huerto, μ = ${A.mu} g (en azul), es un parámetro: un número fijo, usualmente desconocido. Una muestra aleatoria de ${M.APS.n} manzanas dio ${xbar} = ${M.APS_M[0].toFixed(1)} g y <i>s</i> = ${M.APS_S[0].toFixed(1)} g: estadísticos. La siguiente muestra dio ${xbar} = ${M.APS_M[1].toFixed(1)} g.</p>
      <p>Como la muestra es aleatoria, un estadístico es una variable aleatoria. Su distribución de probabilidad, los valores que toma en todas las muestras posibles del mismo tamaño, es su <b>distribución muestral</b>.</p>
      <p>Para distinguirlos, pregunta si el número vino de toda la población (parámetro) o de los datos disponibles (estadístico). Los parámetros usan letras griegas, o <i>p</i>; los estadísticos usan letras latinas, o un acento circunflejo.</p>`,
    cam: { target: [ST.normal, -0.6, 0], az: 3, el: 3, dist: 31 }, lit: 'xbarMark', look: { sample: 1 }, scene: 'normal',
    fig: "μ se queda, x̄ se mueve",
  },
  {
    kicker: '5.3', title: "El teorema del límite central", sub: "las medias se vuelven normales",
    body: `      <p class="lede">El <b>teorema del límite central</b> (TLC): cuando <i>n</i> es suficientemente grande, la distribución muestral de ${xbar} es aproximadamente normal, sea cual sea la forma de la población.</p>
      <p>La figura toma ${M.CLT.k} muestras aleatorias de cada tamaño de la población sesgada de la apertura y grafica sus medias:</p>
      <table class="data">
        <tr><th><i>n</i></th><th>media de las ${xbar}</th><th>DE de las ${xbar}</th><th>σ/√<i>n</i></th></tr>
        ${M.CLT_SUM.map(c => `<tr><td>${c.n}</td><td>${c.mean.toFixed(2)}</td><td>${c.sd.toFixed(2)}</td><td>${c.se.toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>Tres cosas se cumplen a la vez. El centro se mantiene en μ = ${M.MU.toFixed(2)}. La dispersión disminuye como σ/√<i>n</i>. Y la forma cambia: con <i>n</i> = ${firstSum.n} las medias siguen sesgadas a la derecha; con <i>n</i> = ${lastSum.n} la curva normal roja se ajusta bien a ellas.</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}`)}</div>
      <p>Qué tan grande es suficiente depende de la población: cuanto más sesgada, mayor debe ser <i>n</i>. La regla práctica de AP es <i>n</i> ≥ 30.</p>
      <p>Un error común: el TLC trata de la distribución de ${xbar}, no de los datos. Una muestra grande de una población sesgada también se ve sesgada; son las medias de muchas de esas muestras las que se acumulan en forma normal.</p>`,
    cam: { target: [ST.clt, 0.4, 0], az: -3, el: 3, dist: 41 }, lit: 'n30', look: {}, scene: 'clt',
    fig: "De sesgada a normal",
  },
  {
    kicker: '5.4', title: "Estimadores puntuales sesgados e insesgados", sub: "puntería y precisión",
    body: `      <p class="lede">Un estadístico que se usa para estimar un parámetro es un <b>estimador puntual</b>. Es <b>insesgado</b> cuando la media de su distribución muestral es igual al parámetro.</p>
      <p>Cada blanco es un estimador. El centro azul es el parámetro; cada dardo es la estimación de una muestra aleatoria.</p>
      <p>El <b>sesgo</b> tiene que ver con el centro. Los dos estimadores de arriba se centran en el blanco: insesgados. Los dos de abajo caen hacia un lado, muestra tras muestra: sesgados.</p>
      <p>La <b>variabilidad</b> tiene que ver con la dispersión: cuánto se dispersan las estimaciones de una muestra a otra. Los dos de la izquierda varían poco, los dos de la derecha mucho. El mejor estimador (en rojo) tiene poco sesgo y poca variabilidad.</p>
      <p>${xbar} es un estimador insesgado de μ y ${phat} de <i>p</i>: en 5.3 las ${xbar} se centraron en μ con cada <i>n</i>. El máximo muestral es sesgado para el máximo poblacional: nunca puede ser mayor, y suele ser menor.</p>
      <p><b>Las muestras más grandes reducen la variabilidad, no el sesgo.</b> Según 5.3, la DE de ${xbar} bajó de ${M.N_SMALL.sd.toFixed(2)} con <i>n</i> = ${M.N_SMALL.n} a ${M.N_LARGE.sd.toFixed(2)} con <i>n</i> = ${M.N_LARGE.n}. Pero un método sesgado, como una encuesta de respuesta voluntaria, sigue sesgado sin importar cuántos la contesten: solo falla con más precisión.</p>`,
    cam: { target: [ST.targets, -0.2, 0], az: 0, el: 3, dist: 30 }, lit: 'tA', look: {}, scene: 'targets',
    fig: "Puntería y dispersión",
  },
  {
    kicker: '5.5', title: "La distribución muestral de p̂", sub: "centro p, dispersión √(p(1 − p)/n)",
    body: `      <p class="lede">La proporción muestral ${phat} tiene una distribución muestral con media <i>p</i> y una desviación estándar que disminuye al crecer <i>n</i>.</p>
      <p>En un distrito escolar de ${P.N.toLocaleString('en-US')} estudiantes, el ${P.p * 100}% va caminando a la escuela (cuentas rojas). La figura toma muestras aleatorias de ${P.n} estudiantes y coloca la ${phat} de cada muestra en el diagrama de puntos.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mu_{\hat{p}} &= p = ${P.p} \\ \sigma_{\hat{p}} &= \sqrt{\frac{p(1-p)}{n}} \\ &= \sqrt{\frac{${P.p}(${f(1 - P.p)})}{${P.n}}} = ${M.PROP_SD.toFixed(4)} \end{aligned}`)}</div>
      <table class="data">
        <tr><th></th><th>media de ${phat}</th><th>DE de ${phat}</th></tr>
        <tr><td>${P.k} muestras simuladas</td><td>${M.PROP_SUM.mean.toFixed(3)}</td><td>${M.PROP_SUM.sd.toFixed(4)}</td></tr>
        <tr><td>las fórmulas</td><td>${P.p}</td><td>${M.PROP_SD.toFixed(4)}</td></tr>
      </table>
      <p><b>Interpretación de la DE.</b> En muestras aleatorias de ${P.n} estudiantes de este distrito, la proporción muestral de los que van caminando suele variar alrededor de ${M.PROP_SD.toFixed(3)} respecto de la proporción verdadera, ${P.p}.</p>
      <p>Como <i>n</i> está bajo la raíz cuadrada, cuadruplicar el tamaño de la muestra reduce la DE a la mitad: muestras de ${4 * P.n} darían ${(M.PROP_SD / 2).toFixed(4)}.</p>`,
    cam: { target: [ST.prop, -0.5, 0], az: 3, el: 4, dist: 35 }, lit: 'phats', look: {}, scene: 'prop',
    fig: "Puñado tras puñado",
  },
  {
    kicker: '5.5', title: "Cuándo p̂ es aproximadamente normal", sub: "las condiciones del 10% y de conteos grandes",
    body: `      <p class="lede">Dos condiciones nos permiten usar las fórmulas y un modelo normal para ${phat}. Verifica ambas, en contexto, antes de hacer cualquier cálculo.</p>
      <p><b>Condición del 10 %.</b> Al muestrear sin reemplazo, las extracciones son casi independientes cuando <i>n</i> ≤ 10 % de la población. Aquí ${P.n} ≤ 0.10(${P.N.toLocaleString('en-US')}) = ${0.1 * P.N}, así que se puede usar σ<sub>${phat}</sub> = ${M.PROP_SD.toFixed(4)}.</p>
      <p><b>Condición de conteos grandes.</b> La distribución muestral es aproximadamente normal cuando <i>np</i> ≥ 10 y <i>n</i>(1 − <i>p</i>) ≥ 10. Aquí ${P.n}(${P.p}) = ${M.PROP_NP} y ${P.n}(${f(1 - P.p)}) = ${M.PROP_NQ}: ambos son al menos 10. Con conteos menores la distribución es asimétrica, alejándose del extremo más cercano, 0 o 1.</p>
      <p><b>Una probabilidad.</b> ¿Qué tan probable es que una muestra de ${P.n} tenga al menos ${P.cut * 100} % de estudiantes que caminan?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{${P.cut} - ${P.p}}{${M.PROP_SD.toFixed(4)}} = ${f(M.PROP_Z)} \\ P(\hat{p} \ge ${P.cut}) &= P(Z \ge ${f(M.PROP_Z)}) = ${M.PROP_TAIL.toFixed(3)} \end{aligned}`)}</div>
      <p>La cola sombreada. En las ${P.k} muestras simuladas, ${Math.round(M.PROP_SIMTAIL * P.k)} tuvieron ${phat} ≥ ${P.cut}: ${M.PROP_SIMTAIL.toFixed(2)}, cerca del modelo.</p>
      <p>En estas condiciones usa <i>p</i>, el parámetro, y no ${phat}: la distribución muestral pertenece a la proporción verdadera.</p>`,
    cam: { target: [ST.prop, -0.8, 0], az: -3, el: 3, dist: 35 }, lit: 'phatCurve', look: { curve: 1 }, scene: 'prop',
    fig: "El modelo normal para p̂",
  },
  {
    kicker: '5.6', title: "Diferencias de proporciones muestrales", sub: "comparar dos grupos por proporción",
    body: `      <p class="lede">Para dos muestras aleatorias independientes, la diferencia ${phat}<sub>1</sub> − ${phat}<sub>2</sub> tiene su propia distribución muestral, centrada en <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>.</p>
      <p>El distrito 1 es el distrito de 5.5: ${P.p * 100} % caminan; muestras de ${PD.n1}. En el distrito 2, ${PD.p2 * 100} % caminan; muestras de ${PD.n2}. Cada par de muestras da una diferencia (la barra roja), que cae en el diagrama de puntos.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\hat{p}_1 - \hat{p}_2} &= p_1 - p_2 = ${f(M.PD_MU)} \\ \sigma_{\hat{p}_1 - \hat{p}_2} &= \sqrt{\frac{p_1(1-p_1)}{n_1} + \frac{p_2(1-p_2)}{n_2}} \\ &= \sqrt{\frac{${PD.p1}(${f(1 - PD.p1)})}{${PD.n1}} + \frac{${PD.p2}(${f(1 - PD.p2)})}{${PD.n2}}} = ${M.PD_SD.toFixed(4)}\end{aligned}`)}</div>
      <p>Las varianzas se suman, incluso en una diferencia: dos fuentes independientes de azar hacen que la diferencia varíe más que cualquiera de ellas sola. Las desviaciones estándar no se suman; las varianzas sí.</p>
      <p><b>Condiciones.</b> Muestras aleatorias independientes; cada una menor que el 10 % de su población; y los cuatro conteos de al menos 10: ${M.PD_COUNTS.map(c => +c.toFixed(1)).join(', ')}. Entonces la distribución muestral es aproximadamente normal.</p>
      <p><b>Una probabilidad.</b> ¿Con qué frecuencia la muestra del distrito 2 mostraría la proporción más alta?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${f(M.PD_MU)}}{${M.PD_SD.toFixed(4)}} = ${f(M.PD_Z)} \\ P(\hat{p}_1 - \hat{p}_2 < 0) &= P(Z < ${f(M.PD_Z)}) = ${M.PD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>Alrededor de ${Math.round(100 * M.PD_LESS0)} % de las veces, aunque el distrito 1 realmente tenga más estudiantes que caminan. En la figura, ${Math.round(M.PD_SIMLESS * PD.k)} de ${PD.k} diferencias quedaron por debajo de 0.</p>`,
    cam: { target: [ST.pdiff, -0.9, 0], az: 3, el: 4, dist: 35 }, lit: 'diffs', look: {}, scene: 'pdiff',
    fig: "Dos muestras, una diferencia",
  },
  {
    kicker: '5.7', title: "La distribución muestral de x̄", sub: "centro μ, dispersión σ/√n",
    body: `      <p class="lede">La media muestral ${xbar} tiene una distribución muestral con media μ y desviación estándar σ/√<i>n</i>.</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}} = \frac{${X.sigma}}{\sqrt{${X.n}}} = ${M.XB_SE}\ \text{g}`)}</div>
      <p>Para las manzanas del huerto, N(${X.mu}, ${X.sigma}), el peso medio de una muestra aleatoria de ${X.n} tiene una desviación estándar de ${M.XB_SE} g: la curva roja, un tercio de ancha que la de la población.</p>
      <p><b>Forma.</b> Si la población es normal, ${xbar} es normal para cualquier <i>n</i>. Si no lo es, el TLC hace que ${xbar} sea aproximadamente normal cuando <i>n</i> ≥ 30. Con una muestra pequeña de una población sesgada o desconocida, no se cumple ninguna de las dos cosas y no se justifica un cálculo normal. La fórmula de la DE también requiere la condición del 10 %.</p>
      <p><b>Una probabilidad.</b> Una manzana de más de ${X.cut} g tiene <i>z</i> = (${X.cut} − ${X.mu})/${X.sigma} = ${f(M.XB_Z1)}. La media de ${X.n} por encima de ${X.cut} g tiene <i>z</i> = (${X.cut} − ${X.mu})/${M.XB_SE} = ${f(M.XB_Z)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} P(X > ${X.cut}) &= P(Z > ${f(M.XB_Z1)}) = ${M.XB_P1.toFixed(3)} \\ P(\bar{x} > ${X.cut}) &= P(Z > ${f(M.XB_Z)}) = ${M.XB_P.toFixed(3)} \end{aligned}`)}</div>
      <p>Una manzana pesada es común; un promedio pesado de ${X.n} no lo es, porque las manzanas ligeras y pesadas de una muestra se compensan. El error más común es dividir entre σ cuando la pregunta es sobre ${xbar}.</p>`,
    cam: { target: [ST.xbar, -0.4, 0], az: -3, el: 3, dist: 31 }, lit: 'xbarX', look: {}, scene: 'xbar',
    fig: "Más estrecha por un factor √n",
  },
  {
    kicker: '5.8', title: "Diferencias de medias muestrales", sub: "comparar dos grupos por media",
    body: `      <p class="lede">Para muestras aleatorias independientes de dos poblaciones, ${xbar}<sub>1</sub> − ${xbar}<sub>2</sub> tiene media μ<sub>1</sub> − μ<sub>2</sub>, y su varianza es la suma de las dos varianzas.</p>
      <p>Las manzanas de la variedad A pesan N(${MD.A.mu}, ${MD.A.sigma}) gramos y las de la variedad B, N(${MD.B.mu}, ${MD.B.sigma}). Toma al azar ${MD.A.n} manzanas A y ${MD.B.n} B y compara sus medias (la barra roja en el tablero superior).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\bar{x}_1 - \bar{x}_2} &= \mu_1 - \mu_2 = ${MD.A.mu} - ${MD.B.mu} = ${M.MD_MU}\ \text{g} \\ \sigma_{\bar{x}_1 - \bar{x}_2} &= \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}} \\ &= \sqrt{\frac{${MD.A.sigma}^2}{${MD.A.n}} + \frac{${MD.B.sigma}^2}{${MD.B.n}}} = ${M.MD_SD.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p><b>Forma.</b> Ambas poblaciones son normales, así que la diferencia es normal. De lo contrario, cada muestra necesita <i>n</i> ≥ 30 para el TLC. Además, cada muestra debe ser menor que el 10 % de su población, y las muestras deben ser independientes entre sí.</p>
      <p><b>Una probabilidad.</b> ¿Qué tan probable es que la muestra B resulte más pesada en promedio?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${M.MD_MU}}{${M.MD_SD.toFixed(2)}} = ${f(M.MD_Z)} \\ P(\bar{x}_A - \bar{x}_B < 0) &= P(Z < ${f(M.MD_Z)}) = ${M.MD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>Poco probable: con estos tamaños de muestra, la variedad más pesada casi siempre muestra la media más pesada. Con muestras más pequeñas, la curva roja sería más ancha y el área sombreada, mayor.</p>`,
    cam: { target: [ST.mdiff, -0.4, 0], az: 3, el: 3, dist: 33 }, lit: 'mdiff', look: {}, scene: 'mdiff',
    fig: "Dos medias, una diferencia",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const drawNow = s => M.drawAt(M.clk(s, 'draw'));
const landedSd = (vals, k) => k > 1 ? Math.sqrt(vals.slice(0, k).reduce((a, v, _, arr) => a + (v - arr.reduce((p, q) => p + q, 0) / k) ** 2, 0) / (k - 1)) : 0;
const avg = (vals, k) => k ? vals.slice(0, k).reduce((a, b) => a + b, 0) / k : 0;
export const PLATES = {
  pop: { text: `Todos los estudiantes de la escuela, según cuántos libros leyeron el verano pasado. La mayoría leyó pocos; unos cuantos leyeron muchos: sesgada a la derecha. Su media, μ (azul), queda a la derecha del pico por la cola larga.`,
    facts: () => [['μ', `${M.MU.toFixed(2)} books`], ['σ', `${M.SIGMA.toFixed(2)} books`], ["no leer ninguna", `${M.POP.pct[0]}%`]] },
  tray: { text: `${D.n} estudiantes elegidos al azar, cada bola en el número de libros que leyó ese estudiante. El cono es la media muestral, x̄: el punto donde la muestra se equilibraría.`,
    facts: s => { const { i } = drawNow(s); return i < D.k ? [['sample', `${i + 1} of ${D.k}`], ['values', D.samples[i].join(', ')], ['x̄', M.DRAW_M[i].toFixed(1)]] : [['samples', `se tomaron todos los ${D.k}`]]; } },
  xbars: { text: `Un punto por muestra: su media. Los puntos se centran en μ (azul) y se dispersan mucho menos que la población: esta es la distribución muestral de x̄, construida una muestra a la vez.`,
    facts: s => { const { i } = drawNow(s); return [["medias hasta ahora", `${i}`], ["su media", i ? avg(M.DRAW_M, i).toFixed(2) : '–'], ["su DE", i > 1 ? landedSd(M.DRAW_M, i).toFixed(2) : '–'], ['σ/√n', M.DRAW_SE.toFixed(2)]]; } },
  flips: { text: `Una muestra simulada de ${S.n} votantes, hecha con la afirmación incorporada: cada uno dice que sí (rojo) con probabilidad ${S.p}.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return i < S.k ? [['trial', `${i + 1}`], ['yes', `${M.SIM_X[i]} of ${S.n}`], ['p̂', M.SIM_PH[i].toFixed(3)]] : [['trials', `${S.k}`]]; } },
  simDots: { text: `El p̂ de cada muestra simulada. Esto es lo que produce solo el azar cuando p = ${S.p}: los puntos se centran cerca de ${S.p}.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return [["ensayos hasta ahora", `${i}`], ["media de p̂", i ? avg(M.SIM_PH, i).toFixed(3) : '–']]; } },
  simTail: { text: `Las muestras simuladas al menos tan extremas como la real (p̂ ≥ ${M.SIM_OBS.toFixed(3)}). Su proporción estima la probabilidad de obtener ese resultado si la afirmación es verdadera.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')), t = M.SIM_X.slice(0, i).filter(x => x >= S.obs).length; return [["igual o más allá de", `${t} of ${i}`], ['estimate', i ? (t / i).toFixed(3) : '–'], ["exacta (binomial)", M.SIM_EXACT.toFixed(3)]]; } },
  apples: { text: `El peso de una manzana elegida al azar: aproximadamente normal. El área total bajo la curva es 1.`, facts: () => [['μ', `${A.mu} g`], ['σ', `${A.sigma} g`]] },
  area: { text: `Las manzanas entre ${A.a} g y ${A.b} g. Su proporción es esta área: estandariza ambos extremos y halla el área entre ellos.`, facts: () => [['z', `${f(M.Z_A)} to ${f(M.Z_B)}`], ['area', M.P_AB.toFixed(3)]] },
  cut: { text: `El 10 % más pesado de las manzanas queda más allá de esta línea. Trabaja al revés: el área 0.90 por debajo da z, y luego x = μ + zσ.`, facts: () => [['z', f(M.Z_TOP)], ['cut-off', `${M.CUT.toFixed(1)} g`]] },
  sampleN: { text: `${M.APS.n} manzanas elegidas al azar, cada bola en su peso. Una muestra nueva cada pocos segundos.`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [["pesos (g)", M.APS.samples[i].map(x => x.toFixed(1)).join(', ')]]; } },
  xbarMark: { text: `La media muestral: un estadístico. Cambia con cada muestra y estima μ.`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [['x̄', `${M.APS_M[i].toFixed(1)} g`], ['s', `${M.APS_S[i].toFixed(1)} g`], ["x̄ − μ", `${f(M.APS_M[i] - A.mu, 1)} g`]]; } },
  muMark: { text: `La media poblacional: un parámetro. Un número fijo, el mismo sin importar qué muestra se tome.`, facts: () => [['μ', `${A.mu} g`]] },
  popC: { text: `La población del inicio: sesgada a la derecha. Cada histograma de abajo se construye con muestras de ella.`, facts: () => [['μ', M.MU.toFixed(2)], ['σ', M.SIGMA.toFixed(2)]] },
  ...Object.fromEntries(M.CLT_SUM.map((c, j) => [`n${c.n}`, {
    text: `${M.CLT.k} muestras aleatorias de ${c.n}, sus medias como histograma, con la curva normal de media μ y DE σ/√${c.n}. ${j === 0 ? "Aún sesgada: n es demasiado pequeña." : j === 1 ? "Ya es casi simétrica." : "La curva normal se ajusta: el TLC en acción."}`,
    facts: s => { const L = M.cltAt(M.clk(s, 'clt')); return [["muestras hasta ahora", `${L}`], ["media de x̄", L ? avg(M.CLT_M[j], L).toFixed(2) : '–'], ["DE de x̄", L > 1 ? landedSd(M.CLT_M[j], L).toFixed(2) : '–'], ['σ/√n', c.se.toFixed(2)]]; },
  }])),
  ...Object.fromEntries(M.TG.list.map(t => [t.key, {
    text: `${t.title}. ${t.bias ? "Los dardos se centran lejos del parámetro: todas las muestras se equivocan en el mismo sentido." : "Los dardos se centran en el parámetro."} ${t.sd > 0.4 ? "Se dispersan mucho: cualquier estimación puede quedar muy lejos." : "Se agrupan muy juntos."}`,
    facts: s => [['samples', `${M.tgAt(M.clk(s, 'targets'))} of ${M.TG.darts}`], ['biased', t.bias ? 'yes' : 'no'], ['variability', t.sd > 0.4 ? 'high' : 'low']],
  }])),
  jar: { text: `La población, como un frasco de cuentas: rojo para un estudiante que va caminando a la escuela. El frasco representa a los ${P.N.toLocaleString('en-US')} estudiantes.`, facts: () => [['p', `${P.p}`], ['N', P.N.toLocaleString('en-US')]] },
  scoop: { text: `Una muestra aleatoria de ${P.n} estudiantes. Su proporción de rojos es p̂.`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return i < P.k ? [['sample', `${i + 1}`], ['walk', `${M.PROP_X[i]} of ${P.n}`], ['p̂', M.PROP_PH[i].toFixed(2)]] : [['samples', `${P.k}`]]; } },
  phats: { text: `El p̂ de todas las muestras hasta ahora: centrado en p (azul), con DE cercana a √(p(1 − p)/n).`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return [["muestras hasta ahora", `${i}`], ["media de p̂", i ? avg(M.PROP_PH, i).toFixed(3) : '–'], ["DE de p̂", i > 1 ? landedSd(M.PROP_PH, i).toFixed(4) : '–'], ['formula', M.PROP_SD.toFixed(4)]]; } },
  phatCurve: { text: `El modelo normal, N(p, √(p(1 − p)/n)), justificado por la condición de conteos grandes. La cola sombreada es P(p̂ ≥ ${P.cut}).`, facts: () => [["np, n(1 − p)", `${M.PROP_NP}, ${M.PROP_NQ}`], ['z', f(M.PROP_Z)], ["P(p̂ ≥ " + P.cut + ')', M.PROP_TAIL.toFixed(3)]] },
  jars: { text: `Dos distritos, muestreados de forma independiente. Sus proporciones verdaderas difieren en ${f(M.PD_MU)}.`, facts: () => [['p₁', `${PD.p1}`], ['p₂', `${PD.p2}`]] },
  pstrip: { text: `Un par de muestras: p̂₁ (tinta) y p̂₂ (azul) en la misma escala. La barra roja entre ellas es p̂₁ − p̂₂.`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return i < PD.k ? [['p̂₁', f(PD.pairs[i][0])], ['p̂₂', f(PD.pairs[i][1])], ["p̂₁ − p̂₂", f(M.PD_D[i])]] : [['pairs', `${PD.k}`]]; } },
  diffs: { text: `La diferencia de cada par de muestras hasta ahora: la distribución muestral de p̂₁ − p̂₂.`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return [["pares hasta ahora", `${i}`], ['mean', i ? f(avg(M.PD_D, i), 3) : '–'], ['SD', i > 1 ? landedSd(M.PD_D, i).toFixed(4) : '–'], ["DE según la fórmula", M.PD_SD.toFixed(4)]]; } },
  diffModel: { text: `El modelo normal para p̂₁ − p̂₂. El área sombreada, a la izquierda de 0, es la probabilidad de que la muestra del distrito 2 resulte más alta.`, facts: () => [['mean', f(M.PD_MU)], ['SD', M.PD_SD.toFixed(4)], ['P(< 0)', M.PD_LESS0.toFixed(3)]] },
  popX: { text: `El peso de una manzana. Sombreadas: las manzanas de más de ${X.cut} g.`, facts: () => [['σ', `${X.sigma} g`], [`P(X > ${X.cut})`, M.XB_P1.toFixed(3)]] },
  xbarX: { text: `El peso medio de ${X.n} manzanas: el mismo centro, un tercio de la dispersión. Sombreadas: las muestras cuya media supera ${X.cut} g.`, facts: () => [['σ/√n', `${M.XB_SE} g`], ['z', f(M.XB_Z)], [`P(x̄ > ${X.cut})`, M.XB_P.toFixed(3)]] },
  sampleX: { text: `Una muestra aleatoria de ${X.n} manzanas (tinta) y su media (rojo). Los valores se dispersan como la población; la media apenas se mueve.`,
    facts: s => { const { i } = M.xbAt(M.clk(s, 'xbar')); return [['x̄', `${M.XB_M[i].toFixed(1)} g`], ["la más ligera, la más pesada", `${Math.min(...X.samples[i]).toFixed(1)}, ${Math.max(...X.samples[i]).toFixed(1)} g`]]; } },
  xbarA: { text: `Medias de muestras de ${MD.A.n} manzanas de la variedad A.`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["x̄ de esta muestra A", `${MD.pairs[i][0].toFixed(1)} g`], ['SD', `${MD.A.se} g`]]; } },
  xbarB: { text: `Medias de muestras de ${MD.B.n} manzanas de la variedad B.`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["x̄ de esta muestra B", `${MD.pairs[i][1].toFixed(1)} g`], ['SD', `${MD.B.se} g`]]; } },
  mdiff: { text: `x̄<sub>A</sub> − x̄<sub>B</sub>: normal, ya que ambas poblaciones lo son. Los puntos son las diferencias vistas hasta ahora; el área sombreada es P(x̄<sub>A</sub> − x̄<sub>B</sub> &lt; 0).`,
    facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["esta diferencia", `${f(MD.pairs[i][0] - MD.pairs[i][1], 1)} g`], ['mean', `${M.MD_MU} g`], ['SD', `${M.MD_SD.toFixed(2)} g`], ['P(< 0)', M.MD_LESS0.toFixed(3)]]; } },
};
