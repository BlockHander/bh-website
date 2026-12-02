// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), f4 = x => x.toFixed(4), pc = (x, d = 1) => `${(100 * x).toFixed(d)}%`;
const big = n => n.toLocaleString('en-US');
const ph = "<i>p̂</i>", p0 = "<i>p</i><sub>0</sub>", H0 = "H<sub>0</sub>", Ha = "H<sub>a</sub>";
const S = M.SIM, W = M.WHY, Bk = M.BIKE, T = M.TEST, Z = M.SIZE, P = M.POWER, D = M.DIFF, F = M.FLU;
const BI = M.BIG_CI, SM = M.SMALL_CI;
const zs = f3(M.ZS), zs90 = f3(M.zStar(0.90)), zs99 = f3(M.zStar(0.99));
const ci = (lo, hi) => `(${f3(lo)}, ${f3(hi)})`;
const NBIG = Bk.n * M.WIDTH.big, ME4 = M.meAt(0.95, NBIG);
const PW = P.ns.map(n => M.powerOf(n)), PW10 = M.powerOf(P.n0, P.alpha2), PWN = M.powerOf(P.n0);
const zLow = M.zCrit(T.alphaLow), zA = M.zCrit(T.alpha);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Inferencia para proporciones", sub: "intervalos y pruebas para p",
    body: `
      <p class="lede">Una proporción muestral estima una proporción poblacional. La inferencia dice cuánto confiar en ella.</p>
      <p>En la figura se toman ${S.reps} muestras aleatorias de ${S.n} adultos de una ciudad, donde una proporción <i>p</i> = ${f2(S.p)} apoya una nueva ciclovía. La figura conoce <i>p</i>; una encuesta real nunca la conoce.</p>
      <p>Cada muestra da su propia ${ph} (un punto) y un <b>intervalo de confianza</b> del 95% a su alrededor (una barra). La línea vertical es <i>p</i>. ${S.reps - M.MISSES} de los ${S.reps} intervalos la cubren; ${M.MISSES}, en rojo, no la capturan.</p>
      <p>Este capítulo construye esos intervalos y explica qué significa y qué no significa “95% de confianza”. Luego da la vuelta a la pregunta: una <b>prueba de significancia</b> pregunta si una muestra sería sorprendente si un valor afirmado de <i>p</i> fuera cierto, y qué errores puede cometer esa decisión. Por último, las mismas dos herramientas para la diferencia entre dos proporciones.</p>
      `,
    cam: { target: [ST.rods + 0.2, 3.6, 0], az: 14, el: 8, dist: 31 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "Cincuenta muestras, cincuenta intervalos",
  },
  {
    kicker: '6.1', title: "¿Por qué normal?", sub: "la distribución muestral de p̂",
    body: `
      <p class="lede">Las proporciones muestrales varían de una muestra a otra. Cuando la muestra es suficientemente grande, su distribución es aproximadamente normal, así que un modelo normal indica qué resultados son poco comunes.</p>
      <p>En la figura se extraen muestras aleatorias de una población con <i>p</i> = ${W.p}, y la ${ph} de cada muestra cae en un histograma: muestras de ${W.ns[0]} a la izquierda y de ${W.ns[1]} a la derecha. La curva roja es el modelo normal.</p>
      <div class="eq">${tex(String.raw`\mu_{\hat p} = p \qquad \sigma_{\hat p} = \sqrt{\frac{p(1-p)}{n}}`)}</div>
      <p>${ph} está centrada en <i>p</i>: es un estimador <b>insesgado</b>. Su dispersión disminuye al crecer <i>n</i>: σ es ${f3(M.whySd[0])} para <i>n</i> = ${W.ns[0]} y ${f3(M.whySd[1])} para <i>n</i> = ${W.ns[1]}. Con ${W.ns[1] / W.ns[0]} veces la muestra, hay √${W.ns[1] / W.ns[0]} veces menos dispersión.</p>
      <p><b>Conteos grandes.</b> La forma es aproximadamente normal cuando <i>np</i> ≥ 10 y <i>n</i>(1 − <i>p</i>) ≥ 10. Con <i>n</i> = ${W.ns[0]}, <i>np</i> = ${M.whyCounts[0][0].toFixed(0)}: el histograma está sesgado a la derecha y amontonado contra 0, y la curva normal pone ${pc(M.whyBelow0[0])} de su área por debajo de 0, adonde ${ph} no puede llegar. Con <i>n</i> = ${W.ns[1]}, <i>np</i> = ${M.whyCounts[1][0].toFixed(0)} y <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1].toFixed(0)}: la curva se ajusta.</p>
      <p><b>La condición del 10%.</b> La fórmula de σ supone observaciones independientes. Al muestrear sin reemplazo, esto se cumple lo bastante bien cuando la muestra es como máximo el 10% de la población.</p>
      <p><b>Ejemplo.</b> Con <i>n</i> = ${W.ns[1]}, ¿qué tan probable es ${ph} ≥ ${M.FAR.at}? <i>z</i> = (${M.FAR.at} − ${W.p})/${f4(M.whySd[1])} = ${f2(M.farZ)}, y P(<i>Z</i> ≥ ${f2(M.farZ)}) = ${f4(M.farP)}. Una muestra tan por encima de ${W.p} sería muy poco común solo por azar.</p>
      `,
    cam: { target: [ST.why, 2.4, 0], az: -4, el: 4, dist: 36 }, lit: 'big', look: {}, scene: 'why',
    fig: "Muestras de 20, muestras de 200",
  },
  {
    kicker: '6.2', title: "Construcción de un intervalo de confianza", sub: "estadístico ± (valor crítico)(error estándar)",
    body: `      <p class="lede">Un <b>intervalo de confianza</b> da un rango de valores plausibles para <i>p</i>: el valor ${ph} de la muestra, más y menos un <b>margen de error</b>.</p>
      <p>Una muestra aleatoria de ${Bk.n} adultos de una ciudad: ${Bk.x} apoyan una nueva ciclovía, así que ${ph} = ${Bk.x}/${Bk.n} = ${f3(M.bikeP)}. Un intervalo <i>z</i> de una muestra para <i>p</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hat p &\pm z^*\sqrt{\frac{\hat p(1-\hat p)}{n}} \\ &= ${f3(M.bikeP)} \pm ${zs}\sqrt{\frac{(${f2(M.bikeP)})(${f2(1 - M.bikeP)})}{${Bk.n}}} \\ &= ${f3(M.bikeP)} \pm ${f3(M.bikeME)} = (${f3(M.BIKE_CI[0])},\ ${f3(M.BIKE_CI[1])})\end{aligned}`)}</div>
      <p><i>z</i>* = ${zs} para 95%: el 95% central de una normal estándar está entre −${zs} y ${zs}. El <b>error estándar</b> usa ${ph} en lugar del <i>p</i> desconocido. El margen de error es <i>z</i>* × SE = ${f3(M.bikeME)}.</p>
      <table class="data">
        <tr><th>condición</th><th>verificación</th></tr>
        <tr><td>Aleatoria</td><td>una muestra aleatoria de adultos</td></tr>
        <tr><td>10%</td><td>${Bk.n} ≤ 10% de los ${big(Bk.N)} adultos de la ciudad</td></tr>
        <tr><td>Conteos grandes</td><td><i>n</i>${ph} = ${Bk.x} y <i>n</i>(1 − ${ph}) = ${Bk.n - Bk.x}, ambos ≥ 10</td></tr>
      </table>
      <p><b>Por qué funciona.</b> En 95% de las muestras, ${ph} cae a menos de ${f2(M.ZS)}σ de <i>p</i> (la banda azul). Cuando eso ocurre, el intervalo que se extiende ${f2(M.ZS)} SE a cada lado de ${ph} vuelve a abarcar <i>p</i>. En la figura, la muestra ${M.SAMPLES.findIndex(s => !s.hit) + 1} cae fuera de la banda y su intervalo no lo captura.</p>
      <p>En el examen, nombra el procedimiento, verifica las condiciones, haz los cálculos y expresa el intervalo en contexto.</p>`,
    cam: { target: [ST.build, 1.9, 0], az: -3, el: 3, dist: 28 }, lit: 'interval', look: {}, scene: 'build',
    fig: "Una muestra, un intervalo",
  },
  {
    kicker: '6.2', title: "Margen de error y tamaño de muestra", sub: "elegir n antes de muestrear",
    body: `
      <p class="lede">El margen de error se reduce al crecer <i>n</i>, pero despacio: como 1/√<i>n</i>. Para planear una encuesta, elige primero el margen y luego despeja <i>n</i>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&z^*\sqrt{\frac{p^*(1-p^*)}{n}} \le \text{ME} \\ &n \ge \Big(\frac{z^*}{\text{ME}}\Big)^2 p^*(1-p^*)\end{aligned}`)}</div>
      <p><i>p</i>* es una estimación de <i>p</i>. Si no tienes ninguna, usa <i>p</i>* = 0.5: hace que <i>p</i>*(1 − <i>p</i>*) = 0.25, su valor máximo, así que la <i>n</i> obtenida alcanza sea cual sea el valor de <i>p</i>.</p>
      <p><b>Ejemplo.</b> Un margen de como máximo ${Z.ME} con 95% de confianza:</p>
      <div class="eq">${tex(String.raw`n \ge \Big(\frac{${zs}}{${Z.ME}}\Big)^2(0.5)(0.5) = ${(M.ZS ** 2 * 0.25 / Z.ME ** 2).toFixed(1)}`)}</div>
      <p>así que <i>n</i> = ${M.N_NEED}. Redondea siempre <b>hacia arriba</b>: ${M.N_NEED - 1} daría un margen un poco mayor que ${Z.ME}. Con la estimación de un estudio piloto <i>p</i>* = ${Z.pilot}, bastan ${M.N_PILOT} (la curva azul).</p>
      <p>Reducir el margen a la mitad requiere una muestra cuatro veces mayor: <i>n</i> está bajo una raíz cuadrada.</p>
      <p>El margen de error cubre solo la variación por azar del muestreo aleatorio. No dice nada sobre el sesgo por subcobertura, la falta de respuesta o una pregunta tendenciosa.</p>
      `,
    cam: { target: [ST.size, 2.3, 0], az: -3, el: 3, dist: 28 }, lit: 'need', look: {}, scene: 'size',
    fig: "Cuántos elementos muestrear",
  },
  {
    kicker: '6.3', title: "Interpretación de un intervalo de confianza", sub: "qué significa el 95% de confianza y qué no significa",
    body: `
      <p class="lede">El intervalo es una afirmación sobre <i>p</i>. El nivel de confianza es una afirmación sobre el método que lo produjo.</p>
      <p><b>El intervalo.</b> “Tenemos 95% de confianza en que el intervalo de ${f3(M.BIKE_CI[0])} a ${f3(M.BIKE_CI[1])} captura la proporción verdadera de todos los adultos de la ciudad que apoyan la ciclovía.” Nombra el parámetro, en contexto.</p>
      <p><b>El nivel de confianza.</b> “Si tomáramos muchas muestras aleatorias de ${Bk.n} y construyéramos un intervalo del 95% con cada una, aproximadamente el 95% de los intervalos capturaría la proporción verdadera.” En la figura, ${S.reps - M.MISSES} de ${S.reps} lo hacen; los ${M.MISSES} rojos no la capturan, y nada en ellos nos lo advirtió.</p>
      <p><b>No:</b> “hay una probabilidad del 95% de que <i>p</i> esté entre ${f3(M.BIKE_CI[0])} y ${f3(M.BIKE_CI[1])}.” <i>p</i> es fija; este intervalo la captura o no la captura. Tampoco se refiere al 95% de los adultos ni al 95% de las proporciones muestrales.</p>
      <p><b>Justificar una afirmación.</b> Cada valor dentro del intervalo es un valor <b>plausible</b> de <i>p</i>.</p>
      <table class="data">
        <tr><th>afirmación</th><th>a partir de ${ci(...M.BIKE_CI)}</th></tr>
        <tr><td>una mayoría lo apoya, <i>p</i> &gt; ${Bk.claim}</td><td>convincente: todos los valores plausibles están por encima de ${Bk.claim}</td></tr>
        <tr><td><i>p</i> = ${f2(Bk.guess)}</td><td>plausible: está dentro del intervalo</td></tr>
        <tr><td><i>p</i> ≥ ${f2(Bk.high)}</td><td>no plausible: el intervalo queda por debajo</td></tr>
      </table>
      <p>Plausible no es demostrado: el intervalo no muestra que <i>p</i> = ${f2(Bk.guess)}, solo que ${f2(Bk.guess)} no se puede descartar.</p>
      `,
    cam: { target: [ST.rods, 3.4, 0], az: -3, el: 3, dist: 29 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "La mayoría de los intervalos captura p",
  },
  {
    kicker: '6.3', title: "Nivel de confianza y amplitud", sub: "más confianza cuesta amplitud; más datos la recuperan",
    body: `
      <p class="lede">Un nivel de confianza mayor necesita una <i>z</i>* más grande, y por tanto un intervalo más amplio. Una muestra más grande reduce el error estándar, y con él el intervalo.</p>
      <table class="data">
        <tr><th>nivel</th><th><i>z</i>*</th><th>margen de error</th><th>intervalo</th></tr>
        ${M.WIDTH.levels.map(C => { const me = M.meAt(C); return `<tr><td>${C * 100}%</td><td>${f3(M.zStar(C))}</td><td>${f3(me)}</td><td>${ci(M.bikeP - me, M.bikeP + me)}</td></tr>`; }).join('')}
        <tr><td>95%, <i>n</i> = ${big(NBIG)}</td><td>${zs}</td><td>${f3(ME4)}</td><td>${ci(M.bikeP - ME4, M.bikeP + ME4)}</td></tr>
      </table>
      <p>Todo a partir de la misma ${ph} = ${f2(M.bikeP)}. En la figura, el intervalo rojo recorre niveles de ${pc(M.WIDTH.lo)} a ${pc(M.WIDTH.hi)}; el azul tiene una muestra cuatro veces mayor y la mitad del margen de error.</p>
      <p>Un intervalo del 99% captura <i>p</i> con más frecuencia, pero dice menos. Querer a la vez alta confianza y un intervalo estrecho exige una muestra mayor.</p>
      <p>El nivel de confianza se elige antes de los datos; no es la probabilidad de que un intervalo en particular sea correcto. Ni el nivel ni <i>n</i> cambian el centro del intervalo: ${ph}.</p>
      `,
    cam: { target: [ST.width - 0.5, 2.4, 0], az: -3, el: 3, dist: 26 }, lit: 'live', look: {}, scene: 'width',
    fig: "Más ancho para más confianza",
  },
  {
    kicker: '6.4', title: "Planteamiento de una prueba", sub: "hipótesis y condiciones, con <i>p</i><sub>0</sub>",
    body: `
      <p class="lede">Una <b>prueba de significancia</b> pregunta si una muestra aporta evidencia convincente en contra de una afirmación sobre <i>p</i>.</p>
      <p>Un fabricante de teléfonos dice que ${pc(T.p0, 0)} de sus teléfonos necesitan una reparación en un plazo de dos años. Un grupo de consumidores sospecha que son más. En una muestra aleatoria de ${T.n} teléfonos del fabricante, ${T.x} necesitaron una reparación: ${ph} = ${f3(M.testP)}.</p>
      <div class="eq">${tex(String.raw`H_0\!: p = ${T.p0} \qquad H_a\!: p > ${T.p0}`)}</div>
      <p>donde <i>p</i> es la proporción de <b>todos</b> los teléfonos del fabricante que necesitan una reparación en un plazo de dos años. La <b>hipótesis nula</b> ${H0} es la afirmación “no hay diferencia con ${T.p0}”; la <b>hipótesis alternativa</b> ${Ha} es aquello para lo que el grupo espera encontrar evidencia. Las hipótesis hablan del parámetro <i>p</i>, nunca de ${ph}, y se plantean antes de ver los datos.</p>
      <p>${Ha} es <b>unilateral</b> (&gt; o &lt;) cuando la pregunta tiene una dirección, y <b>bilateral</b> (≠) cuando cualquier diferencia importa.</p>
      <table class="data">
        <tr><th>condición</th><th>verificación</th></tr>
        <tr><td>Aleatoriedad</td><td>una muestra aleatoria de los teléfonos del fabricante</td></tr>
        <tr><td>10%</td><td>${T.n} ≤ 10% de todos sus teléfonos</td></tr>
        <tr><td>Conteos grandes</td><td><i>n</i>${p0} = ${M.testCounts[0]} y <i>n</i>(1 − ${p0}) = ${M.testCounts[1]}, ambos ≥ 10</td></tr>
      </table>
      <p>Los conteos grandes usan ${p0}, no ${ph}: la prueba calcula lo que ocurriría si ${H0} fuera verdadera. La figura dibuja ${T.sims} muestras de ${T.n} con <i>p</i> = ${T.p0}; se acumulan alrededor de la curva normal con centro ${T.p0} y desviación estándar ${f4(M.sd0)}.</p>
      <div class="eq">${tex(String.raw`z = \frac{\hat p - p_0}{\sqrt{\frac{p_0(1-p_0)}{n}}} = \frac{${f3(M.testP)} - ${T.p0}}{${f4(M.sd0)}} = ${f2(M.testZ)}`)}</div>`,
    cam: { target: [ST.nul, 3.2, 0], az: -3, el: 3, dist: 29 }, lit: 'sims', look: {}, scene: 'nul',
    fig: "Lo que da el azar por sí solo",
  },
  {
    kicker: '6.5', title: "Interpretación de los valores p", sub: "qué tan sorprendente es, si H<sub>0</sub> fuera verdadera",
    body: `
      <p class="lede">El <b>valor p</b> es la probabilidad, suponiendo que ${H0} es verdadera, de obtener un estadístico al menos tan extremo como el observado, en la dirección de ${Ha}.</p>
      <div class="eq">${tex(String.raw`\text{p-value} = P(Z \ge ${f2(M.testZ)}) = ${f3(M.testPV)}`)}</div>
      <p>En la figura, ${M.NULL_BEYOND} de las ${T.sims} muestras tomadas con <i>p</i> = ${T.p0} alcanzaron ${f3(M.testP)} o más: una fracción ${f3(M.NULL_BEYOND / T.sims)}, cercana a ${f3(M.testPV)} del modelo normal.</p>
      <p><b>En contexto:</b> “Suponiendo que ${pc(T.p0, 0)} de todos los teléfonos del fabricante necesitan una reparación, hay una probabilidad de ${f3(M.testPV)} de obtener una proporción muestral de ${f3(M.testP)} o mayor en una muestra aleatoria de ${T.n} teléfonos, solo por azar.”</p>
      <p>Un valor p pequeño significa que los datos serían raros si ${H0} fuera verdadera: es evidencia en contra de ${H0}. Uno grande significa que los datos son del tipo que ${H0} produce con frecuencia: no hay evidencia en su contra.</p>
      <p><b>No es:</b> la probabilidad de que ${H0} sea verdadera, ni la probabilidad de que el resultado haya ocurrido por azar. El valor p se calcula <i>suponiendo</i> ${H0}.</p>
      <p>En una ${Ha} bilateral, se cuentan ambas colas: el valor p es el doble del área más allá de |<i>z</i>|.</p>`,
    cam: { target: [ST.nul + 0.8, 3.0, 0], az: -3, el: 3, dist: 26 }, lit: 'tail', look: {}, scene: 'nul',
    fig: "El valor p es una cola",
  },
  {
    kicker: '6.6', title: "Conclusión de una prueba", sub: "compara el valor p con α",
    body: `
      <p class="lede">Antes de ver los datos, elige un <b>nivel de significancia</b> α. Si el valor p es menor que α, rechaza ${H0}; si no, no rechaces ${H0}.</p>
      <p><b>Con α = ${T.alpha}:</b> ${f3(M.testPV)} &lt; ${T.alpha}, así que se rechaza ${H0}. “Como el valor p de ${f3(M.testPV)} es menor que α = ${T.alpha}, rechazamos ${H0}. Tenemos evidencia convincente de que más de ${pc(T.p0, 0)} de todos los teléfonos del fabricante necesitan una reparación en un plazo de dos años.”</p>
      <p><b>Con α = ${T.alphaLow}:</b> ${f3(M.testPV)} &gt; ${T.alphaLow}, así que no se rechaza ${H0}. “No tenemos evidencia convincente de que más de ${pc(T.p0, 0)} necesiten una reparación.”</p>
      <p>Nunca “aceptes ${H0}”: no encontrar evidencia en contra de una afirmación no demuestra que sea verdadera.</p>
      <p>La misma decisión con el estadístico de prueba: se rechaza cuando <i>z</i> está más allá del valor crítico, <i>z</i>* = ${f3(zA)} para α = ${T.alpha} unilateral, ${f3(zLow)} para ${T.alphaLow}. En la figura, α va de ${M.DECIDE.amin} a ${M.DECIDE.amax}; la región azul está más allá de <i>z</i>*, y la decisión cambia cuando pasa por <i>z</i> = ${f2(M.testZ)}.</p>
      <p>Un resultado con valor p menor que α se llama <b>estadísticamente significativo</b> a ese nivel. Significativo no es lo mismo que grande o importante.</p>`,
    cam: { target: [ST.decide, 2.3, 0], az: -3, el: 3, dist: 27 }, lit: 'alpha', look: {}, scene: 'decide',
    fig: "Rechazar o no",
  },
  {
    kicker: '6.7', title: "Errores y potencia", sub: "Error tipo I, error tipo II y la potencia para detectar",
    body: `
      <p class="lede">Una prueba puede equivocarse de dos maneras. Su <b>potencia</b> es la probabilidad de acertar cuando ${H0} es falsa.</p>
      <table class="data">
        <tr><th></th><th>${H0} verdadera</th><th>${H0} falsa</th></tr>
        <tr><td>rechazar ${H0}</td><td><b>Error tipo I</b>, probabilidad α</td><td>correcto: potencia</td></tr>
        <tr><td>no rechazar</td><td>correcto</td><td><b>Error tipo II</b>, probabilidad β</td></tr>
      </table>
      <p>En contexto: un error tipo I sería concluir que más de ${pc(T.p0, 0)} de los teléfonos necesitan reparación cuando en realidad ${pc(T.p0, 0)} la necesitan; se acusa injustamente al fabricante. Un error tipo II sería no detectar un exceso real; los dueños seguirían pagando reparaciones.</p>
      <p>Supón que la verdad es <i>p</i> = ${P.pa}. Con α = ${T.alpha} la prueba rechaza cuando ${ph} &gt; ${f4(PWN.crit)}. Con <i>n</i> = ${P.n0}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{power} &= P(\hat p > ${f4(PWN.crit)} \mid p = ${f2(P.pa)}) \\ &= ${f3(PWN.power)} \\ \beta &= 1 - \text{power} = ${f3(PWN.beta)}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>n</i></th>${P.ns.map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>potencia</th>${PW.map(r => `<td>${f3(r.power)}</td>`).join('')}</tr>
      </table>
      <p><b>La potencia aumenta</b> con una muestra más grande (las curvas se estrechan, como en la figura), con un α mayor (con α = ${P.alpha2} y <i>n</i> = ${P.n0}, ${f3(PW10.power)}) y con un <i>p</i> verdadero más alejado de ${p0}. Reducir α disminuye los errores tipo I pero aumenta β: ambos se compensan con una <i>n</i> fija.</p>`,
    cam: { target: [ST.power, 2.4, 0], az: -3, el: 3, dist: 28 }, lit: 'power', look: {}, scene: 'power',
    fig: "α, β y potencia",
  },
  {
    kicker: '6.8', title: "Un intervalo para una diferencia", sub: "p̂<sub>1</sub> − p̂<sub>2</sub>, a partir de dos muestras independientes",
    body: `
      <p class="lede">Para comparar dos proporciones, estima su diferencia: (${ph}<sub>1</sub> − ${ph}<sub>2</sub>) ± <i>z</i>* × SE.</p>
      <p>Muestras aleatorias independientes de ${D.n1} adolescentes y ${D.n2} adultos: ${D.x1} adolescentes y ${D.x2} adultos dicen que se informan principalmente por redes sociales. ${ph}<sub>1</sub> = ${f2(BI.p1)}, ${ph}<sub>2</sub> = ${f2(BI.p2)}, una diferencia de ${f2(BI.d)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1} + \frac{\hat p_2(1-\hat p_2)}{n_2}} \\ &= \sqrt{${(BI.p1 * (1 - BI.p1) / D.n1).toFixed(6)} + ${(BI.p2 * (1 - BI.p2) / D.n2).toFixed(6)}} \\ &= ${f4(BI.se)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}(\hat p_1 - \hat p_2) &\pm z^*\,\text{SE} \\ &= ${f2(BI.d)} \pm ${zs}(${f4(BI.se)}) \\ &= ${f2(BI.d)} \pm ${f3(BI.me)} \\ &= (${f3(BI.lo)},\ ${f3(BI.hi)})\end{aligned}`)}</div>
      <p>Se suman las varianzas, no los errores estándar: la diferencia de dos estimaciones independientes varía más que cualquiera de ellas.</p>
      <table class="data">
        <tr><th>condición</th><th>verificación</th></tr>
        <tr><td>Aleatoriedad</td><td>dos muestras aleatorias independientes (o dos grupos de un experimento aleatorizado)</td></tr>
        <tr><td>10%</td><td>cada muestra ≤ 10% de su población</td></tr>
        <tr><td>Conteos grandes</td><td>${D.x1}, ${D.n1 - D.x1}, ${D.x2}, ${D.n2 - D.x2}: los cuatro ≥ 10</td></tr>
      </table>
      <p>Indica cuál es el grupo 1. El orden determina el signo: adultos menos adolescentes daría ${ci(-BI.hi, -BI.lo)}.</p>`,
    cam: { target: [ST.diff - 1.8, 2.0, 0], az: -3, el: 3, dist: 34 }, lit: 'bigci', look: {}, scene: 'diff',
    fig: "La diferencia, con un margen",
  },
  {
    kicker: '6.9', title: "Justificación de una afirmación sobre una diferencia", sub: "¿es 0 un valor plausible de p<sub>1</sub> − p<sub>2</sub>?",
    body: `
      <p class="lede">Si 0 queda fuera del intervalo, los datos dan evidencia convincente de que las dos proporciones son distintas. Si 0 queda dentro, no.</p>
      <p><b>En contexto:</b> “Tenemos 95% de confianza en que el intervalo de ${f3(BI.lo)} a ${f3(BI.hi)} contiene la verdadera diferencia (adolescentes menos adultos) en las proporciones de quienes se informan principalmente por redes sociales.”</p>
      <p>Todos los valores son mayores que 0, así que hay evidencia convincente de que una proporción mayor de adolescentes que de adultos lo hace: por entre ${(100 * BI.lo).toFixed(1)} y ${(100 * BI.hi).toFixed(1)} puntos porcentuales.</p>
      <p><b>Un estudio más pequeño.</b> Los mismos ${ph} de ${M.SMALL.n1} adolescentes y ${M.SMALL.n2} adultos dan ${ci(SM.lo, SM.hi)} (azul). 0 está dentro: una diferencia de 0 es plausible, así que estos datos no dan evidencia convincente de una diferencia.</p>
      <p>Eso no es evidencia de que <i>no</i> haya diferencia: el intervalo también permite una diferencia tan grande como ${f2(SM.hi)}. Una muestra más grande lo estrecha.</p>
      <p>Un intervalo completamente negativo sería evidencia de que <i>p</i><sub>1</sub> &lt; <i>p</i><sub>2</sub>. Un intervalo que contiene 0 equivale al veredicto de una prueba bilateral con α = 1 − <i>C</i> que no rechaza.</p>`,
    cam: { target: [ST.diff + 1.2, 1.7, 0], az: -3, el: 3, dist: 25 }, lit: 'zero', look: {}, scene: 'diff',
    fig: "¿Está 0 en el intervalo?",
  },
  {
    kicker: '6.10', title: "Planteamiento de una prueba con dos muestras", sub: "H<sub>0</sub>: no hay diferencia, y la proporción combinada",
    body: `
      <p class="lede">Una prueba <i>z</i> de dos muestras pregunta si la diferencia entre dos proporciones muestrales es mayor de lo que daría el azar.</p>
      <p>En un experimento, ${F.n1 + F.n2} voluntarios fueron asignados al azar: ${F.n1} recibieron un recordatorio por mensaje de texto y ${F.n2} no. ${F.x1} del grupo con recordatorio se vacunaron contra la influenza (${f2(M.fluP1)}) y ${F.x2} de los demás (${f2(M.fluP2)}).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: p_1 - p_2 = 0 \\ H_a\!&: p_1 - p_2 > 0\end{aligned}`)}</div>
      <p>donde <i>p</i><sub>1</sub> y <i>p</i><sub>2</sub> son las proporciones verdaderas de quienes se vacunarían contra la influenza con recordatorio y sin él.</p>
      <p><b>Combinación.</b> ${H0} dice que las dos proporciones son iguales, así que la prueba estima ese único valor común con los dos grupos juntos: la proporción <b>combinada</b>. En la figura, los dos grupos se fusionan y las vacunas se reparten por igual entre ellos:</p>
      <div class="eq">${tex(String.raw`\hat p_c = \frac{X_1 + X_2}{n_1 + n_2} = \frac{${F.x1} + ${F.x2}}{${F.n1} + ${F.n2}} = ${f3(M.fluPc)}`)}</div>
      <table class="data">
        <tr><th>condición</th><th>verificación</th></tr>
        <tr><td>Aleatoriedad</td><td>asignación aleatoria a los dos tratamientos</td></tr>
        <tr><td>10%</td><td>no se necesita: no se muestrea de una población</td></tr>
        <tr><td>Conteos grandes</td><td>con ${ph}<sub>c</sub>: ${M.fluCounts.map(v => v.toFixed(1)).join(', ')}, todos ≥ 10</td></tr>
      </table>`,
    cam: { target: [ST.two, -0.5, 0], az: -3, el: 4, dist: 30 }, lit: 'groups', look: {}, scene: 'two',
    fig: "Bajo la nula, una sola proporción combinada",
  },
  {
    kicker: '6.11', title: "Realización de una prueba con dos muestras", sub: "z, el valor p y una conclusión en contexto",
    body: `      <p class="lede">El estadístico de prueba mide la diferencia observada en errores estándar, con el error estándar calculado a partir de ${ph}<sub>c</sub>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\hat p_c(1-\hat p_c)\Big(\frac{1}{n_1} + \frac{1}{n_2}\Big)} \\ &= \sqrt{(${f2(M.fluPc)})(${f2(1 - M.fluPc)})\Big(\frac{1}{${F.n1}} + \frac{1}{${F.n2}}\Big)} \\ &= ${f4(M.fluSE)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{(\hat p_1 - \hat p_2) - 0}{\text{SE}} \\ &= \frac{${f2(M.fluP1)} - ${f2(M.fluP2)}}{${f4(M.fluSE)}} = ${f2(M.fluZ)}\end{aligned}`)}</div>
      <p>valor p = P(<i>Z</i> ≥ ${f2(M.fluZ)}) = ${f4(M.fluPV)}, la cola roja de la figura.</p>
      <p><b>Conclusión.</b> “Como el valor p de ${f4(M.fluPV)} es menor que α = ${F.alpha}, rechazamos ${H0}. Tenemos evidencia convincente de que un recordatorio por mensaje de texto aumenta la proporción de personas como estos voluntarios que se aplican la vacuna contra la gripe.”</p>
      <p>La asignación aleatoria permite que la conclusión sea causal. Los voluntarios no fueron una muestra aleatoria, así que la conclusión solo se extiende a personas como ellos.</p>
      <p>Combina las muestras para la prueba, porque ${H0} dice que <i>p</i><sub>1</sub> = <i>p</i><sub>2</sub>. No las combines para el intervalo, que no hace ese supuesto.</p>`,
    cam: { target: [ST.two + 0.3, -1.0, 0], az: -3, el: 3, dist: 29 }, lit: 'tail2', look: {}, scene: 'two',
    fig: "¿Qué tan lejos está 0.14?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shownRods = s => M.rodsShown(M.clk(s, 'rods'));
const build = s => M.SAMPLES[M.buildAt(M.clk(s, 'build')).i];
export const PLATES = {
  rods: { text: `Cada barra gris es el intervalo de 95% de una muestra, ${ph} ± ${f2(M.ZS)}√(${ph}(1 − ${ph})/<i>n</i>), con su ${ph} como el punto. Cada uno cruza la línea en <i>p</i>.`,
    facts: s => { const m = shownRods(s); return [["muestras hasta ahora", `${m}`], ["captura p", `${M.caught(m)}`], ['rate', pc(M.caught(m) / m)]]; } },
  misses: { text: `Los intervalos que no incluyen a <i>p</i>: su ${ph} cayó a más de ${f2(M.ZS)} errores estándar de <i>p</i>. Cerca de 5% de los intervalos de 95% son así, y con una sola muestra no puedes saber si el tuyo es uno de ellos.`,
    facts: () => M.SAMPLES.map((s, i) => [s, i]).filter(([s]) => !s.hit).map(([s, i]) => [`sample ${i + 1}`, `${ci(s.lo, s.hi)}`]) },
  truth: { text: "La proporción poblacional, un número fijo. Los intervalos varían de una muestra a otra; p no.", facts: () => [['p', f2(S.p)], ["n por muestra", `${S.n}`]] },
  small: { text: `${ph} de muestras de ${W.ns[0]}, conforme llegan. Los valores posibles son 0, 0.05, 0.10, …; con <i>np</i> = ${M.whyCounts[0][0]} el histograma tiene sesgo a la derecha.`,
    facts: s => [["muestras hasta ahora", `${M.whyDrawn(M.clk(s, 'why'))}`], ['np', `${M.whyCounts[0][0]}`], ['σ', f3(M.whySd[0])]] },
  big: { text: `${ph} de muestras de ${W.ns[1]}. Con <i>np</i> = ${M.whyCounts[1][0]} y <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1]}, ambos de al menos 10, el histograma toma forma normal.`,
    facts: s => [["muestras hasta ahora", `${M.whyDrawn(M.clk(s, 'why'))}`], ["np, n(1 − p)", `${M.whyCounts[1][0]}, ${M.whyCounts[1][1]}`], ['σ', f3(M.whySd[1])]] },
  fit20: { text: `La curva normal con media ${W.p} y σ = ${f3(M.whySd[0])}. No se ajusta: pone área por debajo de 0 y no refleja el sesgo.`, facts: () => [["área por debajo de 0", pc(M.whyBelow0[0])]] },
  fit200: { text: `La curva normal con media ${W.p} y σ = ${f3(M.whySd[1])}: un buen modelo para ${ph} aquí.`, facts: () => [['P(p̂ ≥ 0.15)', f4(M.farP)]] },
  sdist: { text: `Dónde cae ${ph}, en todas las muestras de ${S.n}: centrada en <i>p</i>, con desviación estándar √(<i>p</i>(1 − <i>p</i>)/<i>n</i>).`, facts: () => [['centre', f2(S.p)], ['σ', f4(M.simSd)]] },
  band: { text: `El 95% central de la distribución muestral, a menos de ${f2(M.ZS)}σ de <i>p</i>. Un ${ph} que cae aquí tiene un intervalo que captura a <i>p</i>.`, facts: () => [['from', f3(S.p - M.ZS * M.simSd)], ['to', f3(S.p + M.ZS * M.simSd)]] },
  phat: { text: "La proporción de una muestra aleatoria, que cae en algún punto de la distribución muestral.", facts: s => [['p̂', f3(build(s).ph)]] },
  interval: { text: `${ph} ± <i>z</i>*·SE para la muestra actual. Rojo cuando no incluye a <i>p</i>.`, facts: s => { const b = build(s); return [['p̂', f3(b.ph)], ['interval', ci(b.lo, b.hi)], ["captura p", b.hit ? 'yes' : 'no']]; } },
  mecurve: { text: "El margen de error a 95% para cada n, con p* = ${Z.pstar}: el máximo posible. Disminuye como 1/√n.", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  pilot: { text: `Con una estimación p* = ${Z.pilot}, p*(1 − p*) es menor, así que se necesitan menos para el mismo margen.`, facts: () => [["n para un ME " + Z.ME, `${M.N_PILOT}`]] },
  need: { text: `El margen deseado y el tamaño de muestra que lo cumple: (z*/ME)² × p*(1 − p*), redondeado hacia arriba.`, facts: () => [['ME', `${Z.ME}`], ['n', `${M.N_NEED}`]] },
  now: { text: "Un tamaño de muestra que se mueve a lo largo de la curva y el margen de error que produce.", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  levels: { text: `La misma muestra con tres niveles de confianza: a mayor nivel, más ancho el intervalo.`, facts: () => M.WIDTH.levels.map(C => [`${C * 100}%`, ci(M.bikeP - M.meAt(C), M.bikeP + M.meAt(C))]) },
  bign: { text: `De nuevo 95%, con ${big(NBIG)} adultos en lugar de ${Bk.n}: el error estándar se reduce a la mitad, y el margen también.`, facts: () => [["margen de error", f3(ME4)]] },
  live: { text: "Un nivel de confianza que va de ${pc(M.WIDTH.lo)} a ${pc(M.WIDTH.hi)}, y el intervalo que produce.", facts: s => { const C = M.widthC(M.clk(s, 'width')); return [['C', pc(C)], ['z*', f3(M.zStar(C))], ['width', f3(2 * M.meAt(C))]]; } },
  nullcurve: { text: `La distribución muestral de ${ph} si ${H0} es verdadera: centro ${T.p0}, desviación estándar √(${T.p0} × ${1 - T.p0}/${T.n}).`, facts: () => [['centre', `${T.p0}`], ['σ', f4(M.sd0)]] },
  sims: { text: `Muestras de ${T.n} tomadas con <i>p</i> = ${T.p0}: lo que produce solo el azar. Las rojas llegan a ${f3(M.testP)} o más.`,
    facts: s => { const m = M.nulShown(M.clk(s, 'nul')), k = M.NULL_SIMS.slice(0, m).filter(v => v >= M.testP - 1e-12).length; return [['samples', `${m}`], ["igual o mayor que 0.295", `${k}`], ['fraction', f3(k / m)]]; } },
  tail: { text: `El valor p: el área en el valor ${f3(M.testP)} observado o más allá, bajo la distribución que supone ${H0}.`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  zcurve: { text: "La normal estándar: la distribución del estadístico de prueba z cuando H₀ es verdadera.", facts: () => [['mean', '0'], ['SD', '1']] },
  alpha: { text: "La región de rechazo: z más allá de z*, con área α. Una z aquí significa rechazar H₀. α se elige antes de ver los datos.", facts: s => { const a = M.decideA(M.clk(s, 'decide')); return [['α', f3(a)], ['z*', f3(M.zCrit(a))], ['decision', M.testPV < a ? "rechazar H₀" : "no rechazar H₀"]]; } },
  zstat: { text: `La z observada y su valor p, el área más allá de ella.`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  h0: { text: `La distribución de ${ph} si ${H0} es verdadera. Se estrecha al crecer n.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(T.p0, n))]]; } },
  ha: { text: `La distribución de ${ph} si la verdad es p = ${P.pa}.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(P.pa, n))]]; } },
  alphaR: { text: "Más allá del punto de corte bajo H₀: las muestras que rechazarían por error una H₀ verdadera. Su área es α.", facts: s => [['cut-off', f4(M.powerOf(M.powerN(M.clk(s, 'power'))).crit)], ['α', `${T.alpha}`]] },
  beta: { text: `Antes del punto de corte bajo p = ${P.pa}: las muestras que conservarían H₀ por error. Su área es β.`, facts: s => [['β', f3(M.powerOf(M.powerN(M.clk(s, 'power'))).beta)]] },
  power: { text: `Más allá del punto de corte bajo p = ${P.pa}: las muestras que rechazan H₀ correctamente. Su área es la potencia, 1 − β.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['power', f3(M.powerOf(n).power)]]; } },
  props: { text: "Las dos proporciones muestrales y su diferencia (en rojo).", facts: () => [['teens', f2(BI.p1)], ['adults', f2(BI.p2)], ['difference', f2(BI.d)]] },
  bigci: { text: `(${ph}₁ − ${ph}₂) ± ${f2(M.ZS)} SE, con los errores estándar de las dos muestras combinados. El 0 queda fuera.`, facts: () => [['SE', f4(BI.se)], ['interval', ci(BI.lo, BI.hi)]] },
  smallci: { text: "Las mismas proporciones con muestras de 100: un error estándar mayor, un intervalo más ancho y el 0 dentro de él.", facts: () => [['SE', f4(SM.se)], ['interval', ci(SM.lo, SM.hi)]] },
  zero: { text: "Una diferencia de 0: las dos proporciones poblacionales son iguales. Dentro de un intervalo es plausible; fuera, no.", facts: () => [["intervalo rojo", BI.lo > 0 ? "0 queda fuera" : "0 queda dentro"], ["intervalo azul", SM.lo > 0 ? "0 queda fuera" : "0 queda dentro"]] },
  groups: { text: `Cada bola es un voluntario; las oscuras se aplicaron la vacuna contra la gripe. Bajo ${H0} los dos grupos comparten una proporción, así que se combinan: ${F.x1 + F.x2} de ${F.n1 + F.n2}.`, facts: () => [['reminder', f3(M.fluP1)], ["sin recordatorio", f3(M.fluP2)], ["p̂c combinada", f3(M.fluPc)]] },
  nul2: { text: `La distribución de ${ph}₁ − ${ph}₂ si ${H0} es verdadera: centro 0, error estándar a partir de ${ph}c.`, facts: () => [['SE', f4(M.fluSE)]] },
  tail2: { text: `El valor p: el área más allá de la diferencia observada ${f2(M.fluD)}.`, facts: () => [['z', f2(M.fluZ)], ['p-value', f4(M.fluPV)]] },
};
