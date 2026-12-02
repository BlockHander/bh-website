// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.POP, O = M.OUT, I95 = M.CI95, I99 = M.CI99;
const ts = I95.ts.toFixed(3), ts99 = I99.ts.toFixed(3);
const R = Math.sqrt(O.r2 / 100);
const iv = I => `(${f(I.lo, 3)}, ${f(I.hi, 3)})`;
const maxRes = Math.max(...M.RES.map(Math.abs));

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Inferencia para pendientes", sub: "¿la tendencia es real?",
    body: `
      <p class="lede">Una recta de mínimos cuadrados describe una muestra. La inferencia pregunta qué dice esa recta sobre la recta de toda la población.</p>
      <p>Un profesor elige al azar ${P.n} estudiantes y registra cuántas horas estudió cada uno para un examen y la calificación que obtuvo. En general, a más horas, mayor calificación. Pero ¿la tendencia es real, o una muestra tan pequeña podría mostrarla por casualidad?</p>
      <p>La figura construye una población en la que se conoce la respuesta. La recta negra es su <b>recta de regresión poblacional</b>: la calificación media para cada número de horas. En cada <i>x</i>, las calificaciones se distribuyen normalmente alrededor de la recta (las curvas azules). La calificación de cada estudiante se extrae de la curva correspondiente a sus horas.</p>
      <p>La recta roja se ajusta a la muestra: pendiente <i>b</i> = ${f(O.b, 3)}, mientras que la pendiente de la población es β = ${P.beta}. En la práctica, β nunca se conoce y <i>b</i> es todo lo que tenemos.</p>
      <p>Este capítulo plantea el modelo, muestra cómo varía <i>b</i> de una muestra a otra, verifica las condiciones, construye un <b>intervalo de confianza</b> para β, <b>prueba</b> si β = 0, lo lee todo en la salida de computadora y termina con la elección del procedimiento adecuado entre todos los del curso.</p>
    `,
    cam: { target: [ST.model + 0.4, 2.7, 0.6], az: 30, el: 13, dist: 33 }, lit: 'sample', look: {}, scene: 'model',
    fig: "Una recta poblacional y una muestra",
  },
  {
    kicker: '9.1', title: "El modelo de regresión poblacional", sub: "una distribución normal de y en cada x",
    body: `
      <p class="lede">La inferencia para una pendiente supone un modelo: para cada valor de <i>x</i>, las respuestas <i>y</i> son normales, están centradas en una recta y tienen la misma dispersión.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_y &= \alpha + \beta x \\ y &= \alpha + \beta x + \varepsilon,\quad \varepsilon \sim N(0,\ \sigma)\end{aligned}`)}</div>
      <p><b>α</b>, <b>β</b> y <b>σ</b> son parámetros: la ordenada al origen y la pendiente de la recta de regresión poblacional, y la desviación estándar de <i>y</i> alrededor de ella, igual para todo <i>x</i>. Una muestra estima cada uno con un estadístico:</p>
      <table class="data">
        <tr><th>parámetro</th><th>estadístico</th><th>en la figura</th></tr>
        <tr><td>α (ordenada al origen)</td><td><i>a</i></td><td>${P.alpha} → ${f(O.a, 3)}</td></tr>
        <tr><td>β (pendiente)</td><td><i>b</i></td><td>${P.beta} → ${f(O.b, 3)}</td></tr>
        <tr><td>σ (DE alrededor de la recta)</td><td><i>s</i></td><td>${P.sigma} → ${f(O.s, 3)}</td></tr>
        <tr><td>μ<sub><i>y</i></sub> (media de <i>y</i> en <i>x</i>)</td><td><i>ŷ</i></td><td>α + β<i>x</i> → <i>a</i> + <i>bx</i></td></tr>
      </table>
      <p>β es el cambio en la calificación <b>media</b> por cada hora adicional, entre todos los estudiantes de la escuela. Aquí β = ${P.beta}: con ${M.BELLS[1]} horas la media es ${M.mu(M.BELLS[1])}, y con ${M.BELLS[2]} horas es ${M.mu(M.BELLS[2])}.</p>
      <p><i>s</i> estima σ a partir de los residuos, dividiendo entre <i>n</i> − 2 porque primero se estimaron dos números (<i>a</i> y <i>b</i>):</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = ${f(O.s, 3)}`)}</div>
      <p>La pregunta detrás de cada prueba de este capítulo: ¿los puntos realmente se alinean, o una pendiente como <i>b</i> aparecería por casualidad aunque β fuera 0?</p>
    `,
    cam: { target: [ST.model + 0.6, 2.8, 0.7], az: 42, el: 11, dist: 30 }, lit: 'bells', look: {}, scene: 'model',
    fig: "Normal en cada x, con la misma σ",
  },
  {
    kicker: '9.1', title: "Las pendientes muestrales varían", sub: "la distribución muestral de b",
    body: `
      <p class="lede">Otra muestra de la misma población da otra recta y otra pendiente. Las pendientes de todas las muestras posibles forman la <b>distribución muestral de <i>b</i></b>.</p>
      <p>En la figura se mantienen las mismas ${P.n} horas y se extraen nuevas calificaciones, ${M.NFAN} veces. Cada recta ajustada (roja y luego gris) se inclina un poco distinto alrededor de la recta verdadera, y cada pendiente cae en el diagrama de puntos.</p>
      <p>Cuando el modelo se cumple, la distribución muestral de <i>b</i> es normal, centrada en β (<i>b</i> es un estimador <b>insesgado</b>), con desviación estándar</p>
      <div class="eq">${tex(String.raw`\sigma_b = \frac{\sigma}{\sigma_x\sqrt n} = \frac{${P.sigma}}{${f(M.SIGMA_X, 3)}\sqrt{${P.n}}} = ${f(M.SIGMA_B, 3)}`)}</div>
      <p>donde σ<sub><i>x</i></sub> es la desviación estándar de los valores de <i>x</i> (dividiendo entre <i>n</i>). Las ${M.NFAN} pendientes tienen media ${f(M.FAN_MEAN, 2)} y desviación estándar ${f(M.FAN_SD, 2)}, cercanas a ${P.beta} y ${f(M.SIGMA_B, 2)}.</p>
      <p><b>Qué hace que <i>b</i> varíe menos:</b> menos dispersión alrededor de la recta (σ menor), más dispersión en <i>x</i> (σ<sub><i>x</i></sub> mayor) y una muestra más grande. Separar los valores de <i>x</i> fija mejor una recta que amontonarlos.</p>
      <p>σ se desconoce, así que se sustituye por <i>s</i>, y σ<sub><i>x</i></sub>√<i>n</i> por <i>s<sub>x</sub></i>√(<i>n</i> − 1). Eso da el <b>error estándar</b> de la pendiente, y al estandarizar con él se obtiene una distribución <i>t</i> con <i>n</i> − 2 grados de libertad:</p>
      <div class="eq">${tex(String.raw`SE_b = \frac{s}{s_x\sqrt{n-1}} = \frac{${f(O.s, 3)}}{${f(M.FIT.sx, 3)}\sqrt{${P.n - 1}}} = ${f(O.seB, 3)}`)}</div>
      <div class="eq">${tex(String.raw`t = \frac{b-\beta}{SE_b},\qquad df = n-2`)}</div>
    `,
    cam: { target: [ST.fan - 0.6, 2.7, 0], az: 0, el: 4, dist: 50 }, lit: 'dotplot', look: {}, scene: 'fan',
    fig: "Una pendiente para cada muestra",
  },
  {
    kicker: '9.2', title: "Condiciones para la inferencia", sub: "LINER: lineal, independiente, normal, DE igual, aleatorio",
    body: `
      <p class="lede">El intervalo y la prueba solo son confiables cuando el modelo se ajusta. Verifica cinco condiciones con los datos antes de hacer cualquier cálculo.</p>
      <table class="data">
        <tr><th>condición</th><th>cómo verificarla</th></tr>
        <tr><td><b>L</b>ineal</td><td>el diagrama de dispersión es más o menos recto; la gráfica de residuos no muestra curva</td></tr>
        <tr><td><b>I</b>ndependiente</td><td>muestreo sin reemplazo: <i>n</i> ≤ 10% de la población</td></tr>
        <tr><td><b>N</b>ormal</td><td>histograma o diagrama de puntos de los residuos: sin sesgo fuerte ni valores atípicos</td></tr>
        <tr><td><b>E</b>qual (DE igual)</td><td>gráfica de residuos: sin forma de abanico, la misma dispersión en cada <i>x</i></td></tr>
        <tr><td><b>R</b>andom (aleatorio)</td><td>una muestra aleatoria o un experimento aleatorizado</td></tr>
      </table>
      <p>Para los ${P.n} estudiantes: la gráfica de residuos (centro) es una banda sin patrón alrededor de 0, sin curva ni abanico, así que se cumplen las condiciones de linealidad y de DE igual. El histograma de residuos (derecha) tiene un solo pico y no hay sesgo fuerte; el residuo mayor es ${f(maxRes, 1)}, aproximadamente ${f(maxRes / O.s, 1)} <i>s</i>, no es un valor atípico extremo. Los estudiantes fueron una muestra aleatoria, y ${P.n} ≤ 10% de los ${M.SCHOOL} estudiantes de la escuela.</p>
      <p><b>Errores comunes.</b> Verifica la normalidad en los <b>residuos</b>, no en <i>x</i> ni en <i>y</i>. Aquí no existe una regla de “<i>n</i> ≥ 30” que justifique una gráfica de residuos sesgada. Una gráfica de residuos curva significa que la pendiente no es el resumen adecuado: ningún intervalo puede arreglar eso.</p>
    `,
    cam: { target: [ST.resid + 3.4, 2.5, 0], az: 0, el: 4, dist: 40 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "Residuos: sin curva, sin abanico",
  },
  {
    kicker: '9.2', title: "Cómo leer la salida de regresión", sub: "Coef, EE Coef, T, P, S y R-cuad",
    body: `
      <p class="lede">El software imprime la regresión en una tabla estándar. Todos los números que necesita este capítulo están en ella.</p>
      ${M.OUTPUT}
      <p><b>Coef.</b> La fila Constant da la ordenada al origen <i>a</i>; la fila con el nombre de la variable explicativa da la pendiente <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\widehat{\text{score}} = ${f(O.a, 3)} + ${f(O.b, 3)}\,(\text{hours})`)}</div>
      <p><b>SE Coef</b> de Hours es <i>SE<sub>b</sub></i> = ${f(O.seB, 3)}. <b>T</b> = Coef/SE Coef = ${O.t}: el estadístico de prueba para H<sub>0</sub>: β = 0. <b>P</b> = ${O.p.toFixed(3)} es su valor P bilateral.</p>
      <p><b>S</b> = <i>s</i> = ${f(O.s, 3)}: las calificaciones reales suelen diferir de la calificación predicha en unos ${f(O.s, 1)} puntos. <b>R-Sq</b> = <i>r</i><sup>2</sup>: ${O.r2}% de la variación en la calificación se explica por el modelo lineal con las horas. Entonces <i>r</i> = +√${(O.r2 / 100).toFixed(3)} = ${R.toFixed(3)}, positivo como la pendiente.</p>
      <p><b>Interpretación de la pendiente:</b> por cada hora adicional de estudio, la calificación predicha aumenta en unos ${f(O.b, 3)} puntos.</p>
      <p><b>Errores comunes.</b> La T y la P de la fila Constant prueban α = 0, rara vez una pregunta que valga la pena. S no es <i>SE<sub>b</sub></i>. R-Sq(adj) no se necesita en este curso.</p>
    `,
    cam: { target: [ST.resid - 9.8, 2.8, 0], az: -6, el: 4, dist: 31 }, lit: 'fit', look: {}, scene: 'resid',
    fig: "La recta ajustada, a partir del reporte",
  },
  {
    kicker: '9.2', title: "Un intervalo de confianza para la pendiente", sub: "<i>b</i> ± <i>t</i>*·<i>SE<sub>b</sub></i>, con <i>n</i> − 2 grados de libertad",
    body: `
      <p class="lede">Un intervalo de confianza para β es la pendiente muestral más o menos un margen de error.</p>
      <div class="eq">${tex(String.raw`b \pm t^*\,SE_b, \qquad df = n - 2`)}</div>
      <p><b>Procedimiento.</b> Con <i>n</i> = ${P.n}, df = ${M.DF} y una confianza de 95%, <i>t</i>* = ${ts}. A partir de la salida:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${f(O.b, 3)} &\pm ${ts}\,(${f(O.seB, 3)}) \\ = ${f(O.b, 3)} &\pm ${f(I95.me, 3)} = (${f(I95.lo, 3)},\ ${f(I95.hi, 3)})\end{aligned}`)}</div>
      <p><b>Conclusión.</b> Tenemos 95% de confianza en que el intervalo de ${f(I95.lo, 3)} a ${f(I95.hi, 3)} contiene la pendiente de la recta de regresión poblacional que relaciona la calificación del examen con las horas de estudio de los estudiantes de esta escuela. Es decir, la calificación media aumenta entre ${f(I95.lo, 2)} y ${f(I95.hi, 2)} puntos por cada hora adicional.</p>
      <p><b>El nivel de confianza</b> se refiere al método: en muestras repetidas, alrededor de 95% de los intervalos construidos así contienen a β. A la derecha, ${M.NSTACK - M.MISSES} de ${M.NSTACK} intervalos de ${M.NSTACK} muestras lo hacen. Un intervalo en particular contiene a β o no lo contiene.</p>
      <p>La figura recorre el nivel de 80% a 99%: un nivel mayor requiere una <i>t</i>* más grande y da un intervalo más ancho. Con 99%, <i>t</i>* = ${ts99} y el intervalo es ${iv(I99)}.</p>
      <p>Una respuesta completa nombra el procedimiento (un intervalo <i>t</i> para la pendiente), verifica las condiciones, hace los cálculos y concluye en contexto.</p>
    `,
    cam: { target: [ST.ci - 1.7, 2.6, 0], az: 0, el: 4, dist: 46 }, lit: 'interval', look: {}, scene: 'ci',
    fig: "Un intervalo para β",
  },
  {
    kicker: '9.3', title: "Justificar una afirmación con un intervalo", sub: "¿está la pendiente afirmada entre los valores plausibles?",
    body: `
      <p class="lede">Los valores dentro de un intervalo de confianza son los valores plausibles de β. Un valor afirmado que queda fuera del intervalo es evidencia en contra de la afirmación.</p>
      <p><b>¿Existe una relación?</b> Si β = 0, la calificación media no cambia con las horas: no hay relación lineal. El 0 no está en el intervalo de 95% ${iv(I95)}, y todos sus valores son positivos. Por lo tanto, los datos dan evidencia convincente de que β > 0: en la población, más horas se asocian con calificaciones medias más altas.</p>
      <p>Con 99% el intervalo es ${iv(I99)}. Contiene al 0, así que con ese nivel el 0 es plausible: la evidencia no es lo bastante fuerte para descartar que no haya relación.</p>
      <p><b>Una afirmación.</b> Una empresa de asesorías dice que cada hora adicional de estudio vale ${M.CLAIM} puntos en promedio. ${M.CLAIM} queda por encima de ambos intervalos, así que los datos dan evidencia convincente en contra de la afirmación: la pendiente verdadera parece ser menor.</p>
      <p>Un intervalo de <i>C</i>% y una prueba bilateral con α = 1 − <i>C</i> coinciden: la prueba rechaza β = β<sub>0</sub> exactamente cuando β<sub>0</sub> queda fuera del intervalo. El intervalo dice más: qué tan grande es plausiblemente la pendiente.</p>
      <p><b>Errores comunes.</b> Un valor dentro del intervalo es plausible, no demostrado: “el 0 está en el intervalo, así que no hay relación” es incorrecto. Y también es incorrecto decir “hay una probabilidad de 95% de que β esté en el intervalo”: β es fija; el 95% es la tasa de captura del método.</p>
    `,
    cam: { target: [ST.ci - 5.4, 2.3, 0], az: 0, el: 4, dist: 28 }, lit: 'claims', look: {}, scene: 'ci',
    fig: "¿Es plausible 0? ¿Y la afirmación?",
  },
  {
    kicker: '9.4', title: "Plantear una prueba para la pendiente", sub: "H<sub>0</sub>: β = 0, frente a la alternativa que quieres demostrar",
    body: `
      <p class="lede">Una prueba de significancia para la pendiente pregunta si la pendiente muestral está demasiado lejos de un valor hipotético, normalmente 0, como para atribuirla al azar.</p>
      <p><b>Las hipótesis</b> se refieren a la pendiente poblacional β, nunca a <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: \beta = 0 \\ H_a\!&: \beta > 0,\ \ \beta < 0\ \ \text{or}\ \ \beta \neq 0\end{aligned}`)}</div>
      <p>H<sub>0</sub>: β = 0 dice que no hay relación lineal: la media de <i>y</i> es la misma para todo <i>x</i>. Define β en contexto: “la pendiente de la recta de regresión poblacional que relaciona la calificación del examen con las horas de estudio de todos los estudiantes de la escuela”. Elige H<sub>a</sub> a partir de la pregunta, antes de ver los datos.</p>
      <p>El profesor pregunta si la calificación y las horas tienen alguna relación lineal, así que H<sub>a</sub>: β ≠ 0, con α = 0.05. El procedimiento es una <b>prueba <i>t</i> para la pendiente</b>, con las mismas condiciones LINER, verificadas en 9.2.</p>
      <p><b>Por qué hace falta una prueba.</b> A la derecha está el mundo de H<sub>0</sub>: la recta verdadera es plana y se extraen muestras de ella con las mismas horas y la misma dispersión que las nuestras. Sus rectas ajustadas aun así se inclinan, por azar. De ${M.NNULL} muestras así, ${M.NULL_STEEP} tuvieron una pendiente tan pronunciada como la nuestra, ${f(O.b, 3)}, en cualquier dirección. Nuestra pendiente sería inusual si H<sub>0</sub> fuera verdadera.</p>
      <p>H<sub>0</sub> puede nombrar otro valor, β = β<sub>0</sub>, como una pendiente afirmada; la prueba es la misma con β<sub>0</sub> en lugar de 0.</p>
    `,
    cam: { target: [ST.nul + 0.4, 2.8, 0], az: 4, el: 5, dist: 30 }, lit: 'nullfan', look: {}, scene: 'nul',
    fig: "El mundo donde β = 0",
  },
  {
    kicker: '9.5', title: "Realizar una prueba para la pendiente", sub: "<i>t</i> = (<i>b</i> − β<sub>0</sub>)/<i>SE<sub>b</sub></i>, y <i>P</i> a partir de la distribución <i>t</i>",
    body: `
      <p class="lede">El estadístico de prueba cuenta cuántos errores estándar separan la pendiente muestral de la pendiente hipotética.</p>
      <div class="eq">${tex(String.raw`t = \frac{b - \beta_0}{SE_b} = \frac{${f(O.b, 3)} - 0}{${f(O.seB, 3)}} = ${f(M.T_OBS, 2)}`)}</div>
      <p>con df = <i>n</i> − 2 = ${M.DF}. La salida imprime T = ${O.t}, calculada con <i>b</i> y <i>SE<sub>b</sub></i> sin redondear; cualquiera de las dos sirve.</p>
      <p><b>El valor P</b> es la probabilidad, si H<sub>0</sub> es verdadera, de obtener una <i>t</i> al menos así de alejada. H<sub>a</sub> es bilateral, así que cuentan ambas colas: <i>P</i> = 2<i>P</i>(<i>t</i> ≥ ${O.t}) = ${O.p.toFixed(3)}, como imprime la salida. En la figura, las muestras nulas de 9.4 dejan caer sus valores de <i>t</i> sobre la curva <i>t</i>; ${M.NULL_EXTREME} de ${M.NNULL}, ${(M.NULL_EXTREME / M.NNULL).toFixed(3)}, caen en las colas rojas.</p>
      <p><b>Interpretación.</b> Suponiendo que no hay relación lineal entre las horas y la calificación en la población, hay una probabilidad de ${O.p.toFixed(3)} de obtener, solo por azar, una pendiente muestral al menos tan lejana de 0 como ${f(O.b, 3)}.</p>
      <p><b>Conclusión.</b> Como <i>P</i> = ${O.p.toFixed(3)} < α = 0.05, se rechaza H<sub>0</sub>. Hay evidencia convincente de una relación lineal entre las horas de estudio y la calificación del examen en los estudiantes de esta escuela.</p>
      <p><b>Errores comunes.</b> Nunca “aceptes H<sub>0</sub>”: no se rechaza. El valor P no es la probabilidad de que H<sub>0</sub> sea verdadera. Además, estos estudiantes eligieron su propio tiempo de estudio: fue un estudio observacional, así que muestra una asociación, no que estudiar más <i>cause</i> calificaciones más altas. Solo un experimento aleatorizado respalda la causalidad.</p>
    `,
    cam: { target: [ST.tdist, 2.4, 0], az: 0, el: 4, dist: 35 }, lit: 'pvalue', look: {}, scene: 'tdist',
    fig: "¿Qué tan lejos está nuestra t?",
  },
  {
    kicker: '9.5', title: "Pruebas de una cola, otras afirmaciones, errores", sub: "cuando la P impresa no es la respuesta",
    body: `      <p class="lede">La T y la P de la salida responden una sola pregunta: una prueba bilateral de β = 0. Otras preguntas requieren un pequeño paso más.</p>
      <p><b>Unilateral.</b> Para H<sub>a</sub>: β > 0, el valor P es una sola cola. Cuando <i>b</i> está del lado que predice H<sub>a</sub>, divide entre 2 la P impresa: ${O.p.toFixed(3)}/2 = ${M.P_ONE.toFixed(4)}. Cuando <i>b</i> está del otro lado, el valor P es 1 menos eso, y no hay evidencia a favor de H<sub>a</sub>.</p>
      <p><b>Otro β<sub>0</sub>.</b> Para probar la afirmación de la empresa de tutorías, H<sub>0</sub>: β = ${M.CLAIM} contra H<sub>a</sub>: β < ${M.CLAIM}, calcula <i>t</i> a mano:</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(O.b, 3)} - ${M.CLAIM}}{${f(O.seB, 3)}} = ${f(M.T_CLAIM, 2)}`)}</div>
      <div class="eq">${tex(String.raw`P = P(t \le ${f(M.T_CLAIM, 2)}) = ${(M.P_CLAIM / 2).toFixed(4)}`)}</div>
      <p>Con df = ${M.DF}: hay evidencia sólida de que la pendiente verdadera es menor que ${M.CLAIM}, como mostró el intervalo en 9.3.</p>
      <p><b>La prueba y el intervalo coinciden.</b> <i>P</i> = ${O.p.toFixed(3)} < 0.05, y el intervalo de 95% excluye el 0. <i>P</i> = ${O.p.toFixed(3)} > 0.01, y el intervalo de 99% incluye el 0.</p>
      <p><b>Errores.</b> Un <b>error tipo I</b> aquí sería concluir que las horas y la calificación están relacionadas linealmente cuando en la población no lo están; su probabilidad es α. Un <b>error tipo II</b> sería no detectar una relación que sí existe. Las muestras más grandes, más dispersión en <i>x</i> y un α mayor hacen menos probable un error tipo II.</p>`,
    cam: { target: [ST.tdist + 0.6, 2.0, 0], az: 0, el: 4, dist: 34 }, lit: 'tstat', look: {}, scene: 'tdist',
    fig: "La cola más allá de t",
  },
  {
    kicker: '9.6', title: "Elegir un procedimiento de inferencia", sub: "asocia el procedimiento con la pregunta",
    body: `
      <p class="lede">Cada procedimiento del curso responde un tipo de pregunta. Tres preguntas sobre los datos permiten identificarlo.</p>
      <p><b>1. ¿Qué se midió?</b> Una categoría para cada individuo (proporciones, conteos), un número (medias) o dos números para cada individuo (una pendiente). <b>2. ¿Cuántas muestras o grupos hay,</b> y están pareados? <b>3. ¿Estimar o probar?</b> “¿Qué tan grande…?” o “estima…” pide un intervalo; “¿hay evidencia convincente…?” pide una prueba.</p>
      <table class="data">
        <tr><th>procedimiento</th><th>cuándo</th></tr>
        <tr><td><i>z</i> de 1 proporción</td><td>una variable categórica, una muestra: <i>p</i></td></tr>
        <tr><td><i>z</i> de 2 proporciones</td><td>una variable categórica, dos grupos: <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub></td></tr>
        <tr><td>χ² de bondad de ajuste</td><td>una variable categórica, toda su distribución frente a una afirmación</td></tr>
        <tr><td><i>t</i> de 1 muestra</td><td>una variable cuantitativa, una muestra: μ</td></tr>
        <tr><td><i>t</i> pareada</td><td>dos mediciones en cada individuo: μ<sub>diff</sub></td></tr>
        <tr><td><i>t</i> de 2 muestras</td><td>una variable cuantitativa, dos grupos independientes: μ<sub>1</sub> − μ<sub>2</sub></td></tr>
        <tr><td>χ² de homogeneidad</td><td>una variable categórica, varias muestras o tratamientos separados</td></tr>
        <tr><td>χ² de independencia</td><td>dos variables categóricas en una muestra</td></tr>
        <tr><td><i>t</i> para la pendiente</td><td>dos variables cuantitativas, una relación lineal: β</td></tr>
      </table>
      <p><b>Pistas en el enunciado:</b> “proporción”, “porcentaje” → <i>z</i>; “media”, “promedio” → <i>t</i>; “relación” entre variables categóricas → χ²; entre variables cuantitativas → la pendiente.</p>
      <p><b>Errores comunes.</b> Analizar datos pareados como dos muestras (las mismas personas medidas dos veces son datos pareados). Confundir homogeneidad e independencia: depende del diseño, varias muestras o una. Una pregunta sobre correlación necesita la prueba de la pendiente, no una prueba χ².</p>
    `,
    cam: { target: [ST.choose + 1.1, 3.2, 0], az: 0, el: 6, dist: 39 }, lit: 'pick', look: {}, scene: 'choose',
    fig: "¿Qué procedimiento?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n = s => M.fanCount(M.fanT(M.clk(s, 'fan')));
export const PLATES = {
  popline: { text: "La recta de regresión poblacional, μ<sub>y</sub> = α + βx: la calificación media de todos los estudiantes de la escuela que estudian x horas. Aquí se construye para poder verla; en la práctica es desconocida.", facts: () => [['α', `${P.alpha}`], ['β', `${P.beta} puntos por hora`]] },
  bells: { text: "La distribución de las calificaciones para cada número de horas: normal, centrada en la recta, con la misma desviación estándar σ en cada x. Ese es el modelo que supone la inferencia para pendientes.", facts: () => [['σ', `${P.sigma}`], ...M.BELLS.slice(1, 4).map(x => [`media con ${x} h`, `${M.mu(x)}`])] },
  sample: { text: `Una muestra aleatoria de ${P.n} estudiantes. Cada punto aparece sobre la recta y se desliza hasta su calificación: un valor extraído de la curva normal en sus horas.`,
    facts: s => { const t = M.modelT(M.clk(s, 'model')); return [['drawn', `${M.DATA.x.filter((_, i) => M.drawn(i, t) > 0).length} of ${P.n}`], ["x̄ (horas)", f(M.FIT.mx, 2)], ["ȳ (calificación)", f(M.FIT.my, 2)]]; } },
  fit0: { text: "La recta de mínimos cuadrados de esta muestra. Su pendiente b estima β; otra muestra daría otra recta.", facts: () => [['b', f(O.b, 3)], ['β', `${P.beta}`], ['a', f(O.a, 3)]] },
  fan: { text: `Nuevas muestras de ${P.n} calificaciones con las mismas horas, cada una con su propia recta ajustada (roja); las últimas, en gris. Se inclinan en torno a la recta verdadera.`,
    facts: s => { const k = n(s), c = M.FAN[Math.max(k - 1, 0)]; return [['sample', `${k}`], ["su pendiente b", f(c.b, 3)], ["su SE_b", f(c.se, 3)]]; } },
  dotplot: { text: "Cada bola es la pendiente de una muestra. Juntas muestran la distribución muestral de b: centrada en β, normal, con DE σ_b = σ/(σ_x√n).",
    facts: s => { const k = n(s), bs = M.FAN.slice(0, k).map(q => q.b), m = bs.reduce((a, b) => a + b, 0) / Math.max(k, 1); return [['samples', `${k}`], ["media de b hasta ahora", k ? f(m, 3) : '–'], ['β', `${P.beta}`], ['σ_b', f(M.SIGMA_B, 3)]]; } },
  data: { text: `Los ${P.n} estudiantes: horas de estudio y calificación en el examen.`, facts: () => [['n', `${P.n}`], ['r', R.toFixed(3)]] },
  fit: { text: "La recta de mínimos cuadrados, tal como la imprime el programa: calificación-hat = a + b(horas).", facts: () => [["a (Coef de Constante)", f(O.a, 3)], ["b (Coef de Horas)", f(O.b, 3)], ['S', f(O.s, 3)], ['R-Sq', `${O.r2}%`]] },
  resids: { text: "Cada segmento azul es un residuo, y − ŷ: qué tan arriba (+) o abajo (−) de la recta está el punto.", facts: s => { const t = M.residT(M.clk(s, 'resid')), i = Math.min(Math.floor(t / M.RES_RUN.each), P.n - 1); return [['student', `${i + 1}`], ['hours', `${M.DATA.x[i]}`], ['residual', f(M.RES[i], 2)]]; } },
  residplot: { text: "Residuos contra x. Una banda sin patrón alrededor de 0 indica que una recta se ajusta (linealidad) y que la dispersión es igual en cada x (DE constante). Una curva o un abanico violaría una condición.", facts: () => [["mayor |residuo|", f(maxRes, 2)], ['s', f(O.s, 3)]] },
  hist: { text: "El histograma de los residuos: un solo pico, casi simétrico, sin valores atípicos fuertes. Por eso la condición de normalidad es razonable.", facts: () => M.HIST.filter(h => h[2]).map(([a, b, c]) => [`${a} to ${b}`, `${c}`]) },
  sampdist: { text: "Una curva t centrada en b con dispersión SE_b, df = n − 2: dónde podría estar β, dada esta muestra. El área roja central es el nivel de confianza.", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)]]; } },
  interval: { text: "b ± t*·SE_b. Un nivel de confianza mayor requiere una t* más grande y hace el intervalo más ancho.", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)], ['interval', `${f(I.lo, 3)} to ${f(I.hi, 3)}`]]; } },
  claims: { text: `Dos valores de β por evaluar: 0 (sin relación lineal) y ${M.CLAIM} (lo que afirma la empresa de asesorías). Cada uno es plausible solo mientras el intervalo lo cubra.`,
    facts: s => { const I = M.interval(M.ciC(s)), inn = v => v >= I.lo && v <= I.hi ? "dentro: plausible" : 'outside'; return [['C', `${(100 * I.C).toFixed(1)}%`], ['0', inn(0)], [`${M.CLAIM}`, inn(M.CLAIM)]]; } },
  stack: { text: `Intervalos de ${M.NSTACK} muestras distintas de la misma población. Cerca del 95% de esos intervalos captura β; los rojos fallan.`, facts: () => [["captura β", `${M.NSTACK - M.MISSES} of ${M.NSTACK}`], ['β', `${P.beta}`]] },
  nullfan: { text: `Una población con β = 0: una recta horizontal en ȳ, con dispersión s. Las muestras de ella, con las mismas horas, aun así dan rectas inclinadas por azar.`, facts: () => [["muestras nulas", `${M.NNULL}`], ["pendientes tan inclinadas como la nuestra", `${M.NULL_STEEP}`]] },
  ours: { text: "Nuestra muestra y su recta ajustada. Su pendiente sería inusual si H₀: β = 0 fuera cierta.", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)]] },
  tcurve: { text: `La distribución t con df = n − 2 = ${M.DF}: la distribución muestral de t = b/SE_b cuando β = 0. Aquí está escalada a las ${M.NNULL} muestras nulas.`, facts: () => [['df', `${M.DF}`], ["t* para 95%", ts]] },
  pvalue: { text: "El valor P: ambas colas más allá de ±t, porque Hₐ es β ≠ 0. Es pequeño: unos datos como los nuestros ocurrirían pocas veces si β fuera 0.", facts: () => [['t', `${O.t}`], ["P (dos colas)", O.p.toFixed(3)], ["P (una cola)", M.P_ONE.toFixed(4)]] },
  tstat: { text: "Nuestro estadístico t: la pendiente de la muestra está a esta cantidad de errores estándar por encima de 0.", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)], ["t = b/SE_b", f(M.T_OBS, 3)], ["T (salida)", `${O.t}`]] },
  nullts: { text: "El valor t de cada muestra nula de 9.4, dejado caer sobre la curva t. Las rojas están al menos tan lejos como la nuestra: su proporción estima el valor P.", facts: s => { const t = M.nullT(M.clk(s, 'tdist')), k = Math.min(Math.floor(t / M.NULL_RUN.each) + 1, M.NNULL); return [["muestras nulas", `${k}`], ["tan extrema", `${M.NULLS.slice(0, k).filter(q => Math.abs(q.t) >= M.T_OBS).length}`]]; } },
  question: { text: "Una pregunta, como la plantearía un examen. Lee qué se midió, cuántos grupos hay y si pide una estimación o una prueba.", facts: s => [['now', M.CASES[M.caseAt(M.clk(s, 'choose'))][0]]] },
  pick: { text: "Los nueve procedimientos del curso: proporciones y χ² para datos categóricos, t para medias, la prueba de la pendiente para dos variables cuantitativas.", facts: s => [['fits', M.PROCS[M.CASES[M.caseAt(M.clk(s, 'choose'))][1]][0]]] },
};
