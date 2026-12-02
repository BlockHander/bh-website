// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => x < 0.01 ? x.toFixed(4) : x.toFixed(3);
const O = M.ONE, F = M.FILL, PD = M.PD, W = M.WRONG, TT = M.TT, A = TT.A, B = TT.B;
const xb = String.raw`\bar{x}`;
const row = (vals, n = 1) => vals.map(v => `<td>${f(v, n)}</td>`).join('');
const FILL_ROWS = [M.FILLD.slice(0, 8), M.FILLD.slice(8)];
const nOut = M.COND_OUT.length;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Inferencia para medias", sub: "Procedimientos t para μ",
    body: `
      <p class="lede">La media muestral es una buena estimación de la media poblacional, pero solo una estimación. La inferencia para medias dice qué tan buena es, usando solo la muestra.</p>
      <p>La figura es una simulación, así que por una vez se conoce la verdad: una población con media <i>μ</i> = ${M.CAP.mu} y desviación estándar ${M.CAP.sigma}. Una y otra vez se toma una muestra aleatoria de ${M.CAP.n} y, solo a partir de cada muestra, se construye un intervalo, <i>x̄</i> ± <i>t</i>*·<i>s</i>/√<i>n</i>.</p>
      <p>Los intervalos se mueven con sus muestras. ${M.CAP_HITS} de estos ${M.CAP.reps} capturan a <i>μ</i>; el que falla es rojo. A la larga, ${M.CAP.C * 100}% de ellos la capturan, y eso es lo que significa “95% de confianza”.</p>
      <p>Este capítulo: por qué <i>t</i> y no <i>z</i> (7.1); intervalos de confianza y pruebas de significancia para una media (7.2–7.5), incluidos los datos pareados; lo mismo para la diferencia de dos medias (7.6–7.9); y cómo elegir un procedimiento (7.10).</p>`,
    cam: { target: [ST.cap + 0.3, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'intervals', look: {}, scene: 'cap',
    fig: "Veinte muestras, veinte intervalos",
  },
  {
    kicker: '7.1', title: "Las distribuciones t", sub: "¿debo preocuparme por el error?",
    body: `
      <p class="lede">Para estandarizar <i>x̄</i> necesitamos <i>σ</i>, que casi nunca conocemos. Si ponemos en su lugar la <i>s</i> de la muestra, obtenemos un estadístico que varía más que <i>z</i>: tiene una <b>distribución <i>t</i></b>.</p>
      <p>En una muestra aleatoria, <i>x̄</i> tiene media <i>μ</i> y desviación estándar <i>σ</i>/√<i>n</i>. Con <i>s</i> en lugar de <i>σ</i>, el <b>error estándar</b> de <i>x̄</i> es <i>s</i>/√<i>n</i>, y</p>
      <div class="eq">${tex(String.raw`t = \frac{${xb} - \mu}{s/\sqrt{n}}, \qquad df = n - 1`)}</div>
      <p><i>s</i> también cambia de una muestra a otra, y en una muestra pequeña suele ser demasiado pequeña, así que <i>t</i> cae lejos de 0 con más frecuencia que <i>z</i>. Una distribución <i>t</i> está centrada en 0, es simétrica y tiene forma de campana, con <b>colas más pesadas</b> que la normal estándar. Sus <b>grados de libertad</b> determinan su forma: al crecer <i>df</i>, <i>s</i> estima mejor a <i>σ</i> y la curva se acerca a la normal.</p>
      <table class="data">
        <tr><th><i>df</i></th>${M.TTABLE.map(([d]) => `<td>${d}</td>`).join('')}<td>∞ (<i>z</i>)</td></tr>
        <tr><th><i>t</i>* para 95%</th>${M.TTABLE.map(([, t]) => `<td>${t.toFixed(3)}</td>`).join('')}<td>${M.Z95.toFixed(3)}</td></tr>
      </table>
      <p>En la figura: con <i>df</i> = 4, P(|<i>t</i>| > ${M.TD.beyond}) = ${M.tailBeyond(M.TD.beyond, 4).toFixed(3)}, frente a ${M.normBeyond(M.TD.beyond).toFixed(3)} para <i>z</i>. Si usas <i>z</i>* = ${M.Z95.toFixed(2)} con una muestra pequeña, los intervalos resultan demasiado estrechos: capturan a <i>μ</i> con menos frecuencia de la que afirman. <i>t</i>* corrige eso.</p>
      <p><b>Siempre es posible equivocarse.</b> Un intervalo puede no contener a <i>μ</i>; una prueba puede rechazar una hipótesis nula verdadera (error tipo I) o no rechazar una falsa (tipo II). Los métodos dicen con qué frecuencia ocurre, nunca si ocurrió esta vez.</p>`,
    cam: { target: [ST.tdist, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'tails', look: {}, scene: 'tdist',
    fig: "Colas más pesadas que la normal",
  },
  {
    kicker: '7.2', title: "Un intervalo de confianza para μ", sub: "estadístico ± (valor crítico)(error estándar)",
    body: `
      <p class="lede">Un <b>intervalo <i>t</i> de una muestra</b> estima la media poblacional <i>μ</i> a partir de una muestra aleatoria.</p>
      <p>Una máquina de café está ajustada para servir ${F.mu0} mL. Una muestra aleatoria de ${F.n} tazas (mL):</p>
      <table class="data">${FILL_ROWS.map(r => `<tr>${row(r)}</tr>`).join('')}</table>
      <p><i>x̄</i> = ${f(O.xbar)} mL, <i>s</i> = ${f(O.s)} mL. Con <i>df</i> = ${O.df}, <i>t</i>* = ${O.ts.toFixed(3)} para 95% de confianza.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${xb} \pm t^*\frac{s}{\sqrt{n}} &= ${f(O.xbar)} \pm ${O.ts.toFixed(3)}\cdot\frac{${f(O.s)}}{\sqrt{${F.n}}} \\ &= ${f(O.xbar)} \pm ${f(O.me)} \\ &= (${f(O.lo)},\ ${f(O.hi)})\ \text{mL}\end{aligned}`)}</div>
      <p>En la figura, la bola azul es <i>x̄</i>, la barra oscura es un error estándar hacia cada lado y la barra roja es el intervalo completo: <i>t</i>* errores estándar hacia cada lado.</p>
      <p><b>Interprétalo en contexto:</b> tenemos 95% de confianza en que el intervalo de ${f(O.lo)} a ${f(O.hi)} mL captura el volumen medio verdadero de todas las tazas que sirve esta máquina.</p>
      <p>El <b>margen de error</b>, <i>t</i>*·<i>s</i>/√<i>n</i>, crece con el nivel de confianza (90%: ±${f(M.ONE90.me)}; 99%: ±${f(M.ONE99.me)}) y disminuye al crecer <i>n</i>, como 1/√<i>n</i>: con una muestra cuatro veces mayor, el margen se reduce a la mitad.</p>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'ci1', look: {}, scene: 'one',
    fig: "x̄ ± t* errores estándar",
  },
  {
    kicker: '7.2', title: "Revisar las condiciones", sub: "aleatoriedad, 10 % y muestra normal o grande",
    body: `
      <p class="lede">Un intervalo o una prueba <i>t</i> solo es confiable cuando se cumplen tres condiciones. Enuncia cada una, en contexto, antes de calcular.</p>
      <p><b>Aleatoriedad.</b> Los datos provienen de una muestra aleatoria o de un experimento aleatorizado.</p>
      <p><b>10%.</b> Si se muestrea sin reemplazo, <i>n</i> ≤ 10% de la población, de modo que las observaciones son casi independientes.</p>
      <p><b>Normalidad/Muestra grande.</b> La población es aproximadamente normal, o <i>n</i> ≥ 30. Si <i>n</i> < 30 y se desconoce la forma de la población, grafica la muestra: no debe haber sesgo fuerte ni valores atípicos.</p>
      <p>La figura muestra tres muestras en una misma escala.</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th>la muestra</th><th>¿Normalidad/Muestra grande?</th></tr>
        <tr><td>A</td><td>${M.COND.A.length}</td><td>más o menos simétrica, sin valores atípicos</td><td>sí</td></tr>
        <tr><td>B</td><td>${M.COND.B.length}</td><td>fuertemente sesgada a la derecha, ${nOut} valor atípico</td><td>no</td></tr>
        <tr><td>C</td><td>${M.COND.C.length}</td><td>sesgada a la derecha</td><td>sí, <i>n</i> ≥ 30</td></tr>
      </table>
      <p>En B, <i>Q</i><sub>1</sub> = ${f(M.COND_5.q1)} y <i>Q</i><sub>3</sub> = ${f(M.COND_5.q3)}, así que todo lo que supere ${f(M.COND_5.q3)} + 1.5(${f(M.COND_F.iqr)}) = ${f(M.COND_F.hi)} es un valor atípico: ${M.COND_OUT.map(v => f(v, 1)).join(', ')} lo es. Con solo ${M.COND.B.length} valores, <i>x̄</i> y <i>s</i> se ven afectadas por él, y el procedimiento <i>t</i> no es seguro. C también está sesgada, pero con ${M.COND.C.length} valores el teorema del límite central hace que la distribución muestral de <i>x̄</i> sea casi normal.</p>
      <p>En las tazas de café, ${F.n} < 30, pero su diagrama de puntos no muestra sesgo fuerte ni valores atípicos, así que el intervalo de 7.2 se mantiene.</p>`,
    cam: { target: [ST.cond, 0.5, 0], az: 0, el: 3, dist: 32 }, lit: 'skewed', look: {}, scene: 'cond',
    fig: "¿Qué muestra puede manejar t?",
  },
  {
    kicker: '7.3', title: "Justificar una afirmación con un intervalo", sub: "los valores plausibles de μ",
    body: `
      <p class="lede">Un intervalo de confianza da los valores plausibles de <i>μ</i>. Un valor afirmado fuera del intervalo no es plausible; uno dentro es plausible, pero no está demostrado.</p>
      <p>El fabricante de la máquina afirma que sirve ${F.mu0} mL en promedio. El intervalo de 95%, de ${f(O.lo)} a ${f(O.hi)} mL, no contiene ${F.mu0} (la línea azul). Todos los valores plausibles están por debajo: el intervalo da evidencia convincente de que la máquina sirve menos de ${F.mu0} mL en promedio.</p>
      <p>Con 99% de confianza el intervalo va de ${f(M.ONE99.lo)} a ${f(M.ONE99.hi)} mL. Ese sí contiene ${F.mu0}, así que a este nivel la afirmación es plausible. Más confianza significa un intervalo más ancho y menos valores descartados.</p>
      <p><b>Qué significa “95% de confianza”.</b> El método captura a <i>μ</i> en 95% de todas las muestras aleatorias posibles, como en la figura inicial. Este intervalo en particular captura a <i>μ</i> o no; no sabemos cuál de las dos.</p>
      <p><b>Errores comunes.</b></p>
      <ul>
        <li>“Hay una probabilidad de 95% de que <i>μ</i> esté entre ${f(O.lo)} y ${f(O.hi)}.” No: <i>μ</i> es fija; la probabilidad pertenece al método.</li>
        <li>“95% de las tazas contienen entre ${f(O.lo)} y ${f(O.hi)} mL.” No: el intervalo es para la <i>media</i>, no para tazas individuales, que varían mucho más.</li>
        <li>“250 está en el intervalo de 99%, así que la media es 250.” No: es solo uno de muchos valores plausibles.</li>
      </ul>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'mu0', look: {}, scene: 'one',
    fig: "¿Es 250 una media plausible?",
  },
  {
    kicker: '7.4', title: "Plantear una prueba para μ", sub: "hipótesis sobre una media poblacional",
    body: `
      <p class="lede">Una <b>prueba <i>t</i> de una muestra</b> pregunta si una muestra da evidencia convincente en contra de un valor afirmado <i>μ</i><sub>0</sub> de la media poblacional.</p>
      <p>Un inspector de calidad verifica si la máquina se desvía del valor objetivo, en cualquier dirección:</p>
      <div class="eq">${tex(String.raw`H_0\!: \mu = ${F.mu0} \qquad H_a\!: \mu \ne ${F.mu0}`)}</div>
      <p>donde <i>μ</i> es el volumen medio verdadero, en mL, de todas las tazas que sirve la máquina. Las hipótesis son sobre el parámetro <i>μ</i>, nunca sobre <i>x̄</i>, y se eligen antes de ver los datos. Si solo importara que sirviera de menos, <i>H</i><sub>a</sub>: <i>μ</i> < ${F.mu0} sería unilateral.</p>
      <p>El nivel de significancia, <i>α</i> = 0.05, también se elige de antemano: es la probabilidad de un error tipo I, rechazar <i>H</i><sub>0</sub> cuando es verdadera.</p>
      <p>Las condiciones son las del intervalo: una muestra aleatoria; ${F.n} tazas son menos de 10% de todas las tazas servidas; no hay sesgo fuerte ni valores atípicos en la muestra, ya que ${F.n} < 30.</p>
      <p>La pregunta que responde la prueba: la media muestral, ${f(O.xbar)} mL (azul), está por debajo de ${F.mu0}. ¿Está lo bastante por debajo, medida en errores estándar, como para que el azar por sí solo sea una explicación poco probable?</p>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'xbar1', look: {}, scene: 'one',
    fig: "¿Qué tan lejos está x̄ de 250?",
  },
  {
    kicker: '7.5', title: "Realizar una prueba para μ", sub: "el estadístico t y su valor p",
    body: `
      <p class="lede">El estadístico de prueba cuenta a cuántos errores estándar está <i>x̄</i> de <i>μ</i><sub>0</sub>. El <b>valor p</b> es la probabilidad de obtener un resultado al menos así de extremo si <i>H</i><sub>0</sub> fuera verdadera.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb} - \mu_0}{s/\sqrt{n}} = \frac{${f(O.xbar)} - ${F.mu0}}{${f(O.s)}/\sqrt{${F.n}}} \\ &= ${f(M.T1)}, \quad df = ${O.df}\end{aligned}`)}</div>
      <p>Para <i>H</i><sub>a</sub>: <i>μ</i> ≠ ${F.mu0} cuentan ambas colas (rojo): valor p = 2P(<i>t</i> ≤ ${f(M.T1)}) = ${p3(M.P1)}.</p>
      <p><b>Concluye en contexto.</b> Como ${p3(M.P1)} < <i>α</i> = 0.05, rechazamos <i>H</i><sub>0</sub>. Hay evidencia convincente de que el volumen medio verdadero de todas las tazas que sirve esta máquina no es ${F.mu0} mL.</p>
      <p><b>Interpreta el valor p:</b> suponiendo que la media verdadera es ${F.mu0} mL, hay una probabilidad de ${p3(M.P1)} de obtener una media muestral al menos tan alejada de ${F.mu0} como ${f(O.xbar)} mL, en cualquier dirección, solo por azar en una muestra aleatoria de ${F.n} tazas.</p>
      <p>La prueba coincide con el intervalo de 95% de 7.3, que dejó fuera ${F.mu0}: una prueba bilateral con <i>α</i> = 0.05 rechaza exactamente los valores que un intervalo de 95% deja fuera. Con <i>α</i> = 0.01 no rechazaríamos, pues ${F.mu0} está en el intervalo de 99%.</p>
      <p>No rechazar nunca demuestra que <i>H</i><sub>0</sub> sea verdadera; solo dice que la evidencia no es convincente.</p>`,
    cam: { target: [ST.one + 5.5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'pval1', look: {}, scene: 'one',
    fig: "El valor p: las dos colas",
  },
  {
    kicker: '7.5', title: "Datos pareados", sub: "una muestra de diferencias",
    body: `
      <p class="lede">Cuando a cada individuo se le mide dos veces, o los individuos forman pares emparejados, analiza las <b>diferencias</b>: son una sola muestra y se aplican los procedimientos <i>t</i> de una muestra.</p>
      <p>${M.PAIR.n} estudiantes elegidos al azar presentan una prueba de velocidad de lectura (palabras por minuto) antes y después de un curso breve. En la figura, cada estudiante es una barra que une el antes (gris) con el después (negro). Las barras se deslizan para comenzar en 0 y sus longitudes son las diferencias <i>d</i> = después − antes:</p>
      <table class="data">
        <tr><th>antes</th>${M.BEFORE.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th>después</th>${M.AFTER.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th><i>d</i></th>${M.DIFF.map(v => `<td>${f(v, 0)}</td>`).join('')}</tr>
      </table>
      <p><i>x̄</i><sub><i>d</i></sub> = ${f(PD.xbar)}, <i>s</i><sub><i>d</i></sub> = ${f(PD.s)}. Contrasta <i>H</i><sub>0</sub>: <i>μ</i><sub><i>d</i></sub> = 0 contra <i>H</i><sub>a</sub>: <i>μ</i><sub><i>d</i></sub> > 0, donde <i>μ</i><sub><i>d</i></sub> es la verdadera ganancia media de estudiantes como estos.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb}_d - 0}{s_d/\sqrt{n}} = \frac{${f(PD.xbar)}}{${f(PD.s)}/\sqrt{${PD.n}}} \\ &= ${f(M.T_PAIR)}, \quad df = ${PD.df}\end{aligned}`)}</div>
      <p>valor p = ${p3(M.P_PAIR)}: evidencia convincente de que el curso aumenta la velocidad media de lectura. El intervalo de confianza del 95% para <i>μ</i><sub><i>d</i></sub> va de ${f(PD.lo)} a ${f(PD.hi)} palabras por minuto (rojo).</p>
      <p>Las condiciones se verifican sobre las diferencias: una muestra aleatoria, ${PD.n} < 10% de todos los estudiantes de este tipo y, como ${PD.n} < 30, un diagrama de puntos de las diferencias sin sesgo fuerte ni valores atípicos.</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'diffs', look: {}, scene: 'paired',
    fig: "Los pares se vuelven diferencias",
  },
  {
    kicker: '7.6', title: "Un intervalo de confianza para μ₁ − μ₂", sub: "dos muestras independientes",
    body: `
      <p class="lede">Para comparar las medias de dos poblaciones (o dos tratamientos), usa el <b>intervalo <i>t</i> de dos muestras</b> para <i>μ</i><sub>1</sub> − <i>μ</i><sub>2</sub>.</p>
      <p>Un revisor prueba muestras aleatorias de dos marcas de pilas en la misma linterna (horas de luz):</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th><i>x̄</i> (h)</th><th><i>s</i> (h)</th></tr>
        <tr><td>marca A</td><td>${A.n}</td><td>${f(A.xbar)}</td><td>${f(A.s)}</td></tr>
        <tr><td>marca B</td><td>${B.n}</td><td>${f(B.xbar)}</td><td>${f(B.s)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}SE &= \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}} \\ &= \sqrt{\frac{${f(A.s)}^2}{${A.n}} + \frac{${f(B.s)}^2}{${B.n}}} = ${TT.se.toFixed(3)} \\[4pt] &(${xb}_1 - ${xb}_2) \pm t^*\,SE \\ &= ${f(TT.d)} \pm ${TT.ts.toFixed(3)}(${TT.se.toFixed(3)}) \\ &= (${f(TT.lo)},\ ${f(TT.hi)})\ \text{h}\end{aligned}`)}</div>
      <p><b>Grados de libertad.</b> La tecnología usa una fórmula que aquí da <i>df</i> = ${TT.df.toFixed(1)}, de modo que <i>t</i>* = ${TT.ts.toFixed(3)}. Sin ella, la opción conservadora es la menor <i>n</i> − 1 = ${TT.dfc}, <i>t</i>* = ${TT.tsc.toFixed(3)}: un intervalo un poco más ancho, (${f(M.CI_C[0])}, ${f(M.CI_C[1])}). Indica cuál usaste.</p>
      <p><b>Condiciones:</b> dos muestras aleatorias independientes (o dos grupos formados por asignación aleatoria); cada <i>n</i> ≤ 10% de su población; cada <i>n</i> ≥ 30, o ninguna muestra muestra sesgo fuerte ni valores atípicos.</p>
      <p><b>Interpreta:</b> tenemos 95% de confianza en que el intervalo de ${f(TT.lo)} a ${f(TT.hi)} horas captura la verdadera diferencia en la duración media de las pilas, marca A menos marca B.</p>`,
    cam: { target: [ST.two - 4, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'diffCI', look: {}, scene: 'two',
    fig: "Dos muestras, una diferencia",
  },
  {
    kicker: '7.7', title: "Justificar una afirmación sobre μ₁ − μ₂", sub: "¿dónde cae el 0?",
    body: `
      <p class="lede">Para una diferencia de medias, el valor que se busca suele ser 0: no hay diferencia. Si 0 queda fuera del intervalo, el intervalo da evidencia convincente de una diferencia.</p>
      <p><b>Afirmación 1: la marca A dura más en promedio.</b> Todos los valores de ${f(TT.lo)} a ${f(TT.hi)} horas son positivos, así que 0 no es plausible: hay evidencia convincente de que <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0, es decir, de que la marca A dura más en promedio.</p>
      <p><b>Afirmación 2: la marca A dura al menos ${M.TWO.claim} horas más en promedio.</b> ${M.TWO.claim} está dentro del intervalo, así que es plausible, pero también lo son valores bastante menores, hasta ${f(TT.lo)}. El intervalo no da evidencia convincente a favor de esta afirmación (ni en contra).</p>
      <p>Lee el signo según el orden de la resta. A − B de ${f(TT.lo)} a ${f(TT.hi)} es lo mismo que B − A de ${f(-TT.hi)} a ${f(-TT.lo)}.</p>
      <p>La conclusión trata de las medias de las poblaciones muestreadas. Si los datos vinieran de un experimento aleatorizado, también trataría de causa y efecto; con muestras aleatorias no.</p>`,
    cam: { target: [ST.two - 4, -0.8, 0], az: 0, el: 3, dist: 27 }, lit: 'claims2', look: {}, scene: 'two',
    fig: "el 0 queda fuera; el 2 queda dentro",
  },
  {
    kicker: '7.8', title: "Plantear una prueba para μ₁ − μ₂", sub: "¿pareada o de dos muestras?",
    body: `
      <p class="lede">Primero decide cómo se obtuvieron los datos. Dos mediciones en cada individuo, o pares emparejados, requieren una <b>prueba <i>t</i> pareada</b> sobre las diferencias; dos grupos independientes requieren una <b>prueba <i>t</i> de dos muestras</b>.</p>
      <p>Para dos grupos independientes:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&H_0\!: \mu_1 - \mu_2 = 0 \\ &H_a\!: \mu_1 - \mu_2 > 0,\ < 0 \text{ or } \ne 0\end{aligned}`)}</div>
      <p>definiendo <i>μ</i><sub>1</sub> y <i>μ</i><sub>2</sub> en contexto e indicando cuál se resta de cuál. Para pares, el parámetro es la única diferencia media <i>μ</i><sub><i>d</i></sub>.</p>
      <p><b>Por qué importa.</b> Las velocidades de lectura de 7.5, tratadas erróneamente como dos muestras independientes:</p>
      <table class="data">
        <tr><th></th><th><i>SE</i></th><th><i>t</i></th><th>valor p</th></tr>
        <tr><td>pareada (correcta)</td><td>${f(PD.se)}</td><td>${f(M.T_PAIR)}</td><td>${p3(M.P_PAIR)}</td></tr>
        <tr><td>dos muestras (incorrecta)</td><td>${f(W.se)}</td><td>${f(M.T_WRONG)}</td><td>${p3(M.P_WRONG)}</td></tr>
      </table>
      <p>Mismas medias, misma diferencia ${f(W.d)}. Pero los estudiantes difieren entre sí mucho más (<i>s</i> ≈ ${f(W.B.s, 0)} palabras por minuto) de lo que cambia un mismo estudiante (<i>s</i><sub><i>d</i></sub> = ${f(PD.s)}). El análisis de dos muestras cuenta toda esa dispersión entre estudiantes como ruido; el emparejamiento la elimina. En la figura, el intervalo azul es el análisis incorrecto y el rojo, el correcto.</p>
      <p>El procedimiento de dos muestras también exige que los grupos sean independientes, y las puntuaciones antes y después de un mismo estudiante no lo son.</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'twoCI', look: {}, scene: 'paired',
    fig: "Los mismos datos, dos análisis",
  },
  {
    kicker: '7.9', title: "Realizar una prueba para μ₁ − μ₂", sub: "la prueba t de dos muestras",
    body: `
      <p class="lede">El estadístico de prueba es la diferencia de las medias muestrales, menos su valor bajo <i>H</i><sub>0</sub>, contada en errores estándar.</p>
      <p>El revisor de 7.6 preguntó de antemano si la marca A dura más. <i>H</i><sub>0</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> = 0, <i>H</i><sub>a</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0, donde cada <i>μ</i> es la verdadera duración media de esa marca en esta linterna, con <i>α</i> = 0.05.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{(${xb}_A - ${xb}_B) - 0}{\sqrt{\dfrac{s_A^2}{n_A} + \dfrac{s_B^2}{n_B}}} \\ &= \frac{${f(A.xbar)} - ${f(B.xbar)}}{${TT.se.toFixed(3)}} = ${f(M.T2)}\end{aligned}`)}</div>
      <p>Con <i>df</i> = ${TT.df.toFixed(1)} (tecnología), el valor p es P(<i>t</i> ≥ ${f(M.T2)}) = ${p3(M.P2)}, la cola roja (ampliada en la esquina); con el <i>df</i> = ${TT.dfc} conservador es ${p3(M.P2C)}. En ambos casos es menor que 0.05.</p>
      <p><b>Concluye:</b> se rechaza <i>H</i><sub>0</sub>. Hay evidencia convincente de que las pilas de la marca A duran más en promedio que las de la marca B en esta linterna.</p>
      <p>No combines las dos desviaciones estándar: el curso AP usa el error estándar no combinado de arriba. Y no hagas dos pruebas de una muestra para compararlas: la pregunta es sobre la diferencia, así que el procedimiento también debe serlo.</p>`,
    cam: { target: [ST.two + 7, 0.6, 0], az: 0, el: 3, dist: 28 }, lit: 'pval2', look: {}, scene: 'two',
    fig: "¿A dura más?",
  },
  {
    kicker: '7.10', title: "Elegir un procedimiento", sub: "seleccionar, ejecutar y comunicar",
    body: `
      <p class="lede">Casi todo el trabajo está en la elección. Pregunta, en orden: ¿qué tipo de parámetro?, ¿cuántas muestras? y ¿estimar o contrastar?</p>
      <p><b>¿Media o proporción?</b> Los datos cuantitativos (una medición por individuo) llevan a una media <i>μ</i> y a <i>t</i>. Los datos categóricos (sí o no) llevan a una proporción <i>p</i> y a <i>z</i> (capítulo 6). Las medias usan <i>t</i> porque <i>σ</i> se estima con <i>s</i>.</p>
      <p><b>¿Una muestra, datos pareados o dos muestras?</b> Los datos pareados son una muestra de diferencias. Dos muestras independientes, o dos grupos de tratamiento, usan los procedimientos de dos muestras.</p>
      <p><b>¿Intervalo o prueba?</b> “Estima” o “cuánto” pide un intervalo; “¿hay evidencia convincente?” pide una prueba.</p>
      <table class="data">
        <tr><th>procedimiento</th><th>error estándar</th><th><i>df</i></th></tr>
        <tr><td><i>t</i> de una muestra</td><td><i>s</i>/√<i>n</i></td><td><i>n</i> − 1</td></tr>
        <tr><td><i>t</i> pareada</td><td><i>s</i><sub><i>d</i></sub>/√<i>n</i></td><td><i>n</i> − 1 (pares)</td></tr>
        <tr><td><i>t</i> de dos muestras</td><td>√(<i>s</i><sub>1</sub><sup>2</sup>/<i>n</i><sub>1</sub> + <i>s</i><sub>2</sub><sup>2</sup>/<i>n</i><sub>2</sub>)</td><td>tecnología, o la menor <i>n</i> − 1</td></tr>
      </table>
      <p><b>Luego comunica</b>, en cuatro pasos: <b>Plantea</b> el parámetro y las hipótesis (o el nivel de confianza) en contexto; <b>Planifica</b>: nombra el procedimiento y verifica las condiciones de aleatoriedad, 10% y muestra normal/grande; <b>Haz</b>: el estadístico, <i>df</i> y valor p o intervalo; <b>Concluye</b> en contexto, vinculado a <i>α</i>, sin afirmar más de lo que permite el diseño.</p>`,
    cam: { target: [ST.choose + 0.6, 1.6, 0], az: 0, el: 3, dist: 45 }, lit: 'path', look: {}, scene: 'choose',
    fig: "¿Qué procedimiento?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cap = s => M.capAt(M.clk(s, 'cap'));
const df = s => M.dfAt(M.clk(s, 'tdist'));
export const PLATES = {
  pop: { text: `La población, conocida solo porque esto es una simulación: normal, media ${M.CAP.mu}, desviación estándar ${M.CAP.sigma}. En la vida real es lo que no podemos ver.`, facts: () => [['μ', `${M.CAP.mu}`], ['σ', `${M.CAP.sigma}`]] },
  sample0: { text: `Una muestra aleatoria de ${M.CAP.n} de la población y su media x̄ (azul). Cada nueva muestra tiene una x̄ distinta y una s distinta.`,
    facts: s => { const a = cap(s), c = M.CAPS[Math.min(a.k, M.CAP.reps - 1)]; return [['sample', `${Math.min(a.k, M.CAP.reps - 1) + 1}`], ['x̄', f(c.xbar)], ['s', f(c.s)]]; } },
  intervals: { text: `Un intervalo t del 95% por muestra, x̄ ± t*·s/√n con t* = ${M.CAPS[0].ts.toFixed(3)} (df = ${M.CAP.n - 1}). Los negros capturan μ; los rojos no. Con muchas muestras, el 95% la captura.`,
    facts: s => { const a = cap(s), hit = M.CAPS.slice(0, a.done).filter(c => c.hit).length; return [['intervals', `${a.done}`], ["captura μ", `${hit}`], ['miss', `${a.done - hit}`]]; } },
  mu: { text: "La media poblacional μ, el parámetro que todos los intervalos intentan capturar. No se mueve; los intervalos sí.", facts: () => [['μ', `${M.CAP.mu}`]] },
  normal: { text: "La curva normal estándar: la distribución de z = (x̄ − μ)/(σ/√n), cuando se conoce σ.", facts: () => [['P(|z| > 2)', M.normBeyond(2).toFixed(3)], ["z* (95 %)", M.Z95.toFixed(3)]] },
  tcurve: { text: "La distribución t con los grados de libertad actuales: centrada en 0, simétrica, con colas más pesadas que la normal. Al crecer df se acerca a la normal.",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ['P(|t| > 2)', M.tailBeyond(2, d).toFixed(3)]]; } },
  tails: { text: "El 5% exterior: más allá de ±t*. Con pocos grados de libertad, t* queda muy lejos; al crecer df se acerca a z* = 1.96.",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ["t* (95 %)", M.tStarOf(d).toFixed(3)], ['z*', M.Z95.toFixed(3)]]; } },
  symm: { text: `Muestra A: ${M.COND.A.length} valores, más o menos simétricos, sin valores atípicos. Es pequeña, pero los procedimientos t son seguros.`, facts: () => [['n', `${M.COND.A.length}`], ['Normal/Large', 'met']] },
  skewed: { text: `Muestra B: solo ${M.COND.B.length} valores, con fuerte sesgo a la derecha y un valor atípico (en rojo) por encima de Q₃ + 1.5·RIC. La condición de normalidad/muestra grande no se cumple: no uses t.`,
    facts: () => [["Q₁, Q₃", `${f(M.COND_5.q1)}, ${f(M.COND_5.q3)}`], ["límite superior", f(M.COND_F.hi)], ['outlier', M.COND_OUT.map(v => f(v, 1)).join(', ')]] },
  large: { text: `Muestra C: también sesgada a la derecha, pero n = ${M.COND.C.length} ≥ 30, así que la distribución muestral de x̄ es casi normal (el teorema del límite central).`, facts: () => [['n', `${M.COND.C.length}`], ['Normal/Large', 'met']] },
  sample1: { text: `${F.n} vasos de la máquina, elegidos al azar: los volúmenes en mL.`, facts: () => [['n', `${F.n}`], ['x̄', `${f(O.xbar)} mL`], ['s', `${f(O.s)} mL`]] },
  xbar1: { text: "La media muestral x̄: la estimación puntual de μ y el centro del intervalo.", facts: () => [['x̄', `${f(O.xbar)} mL`], ["SE = s/√n", `${O.se.toFixed(3)} mL`], ["x̄ − 250", `${f(O.xbar - F.mu0)} mL`]] },
  ci1: { text: `El intervalo de 95%: x̄ ± t*·SE. La barra oscura mide un SE hacia cada lado; la barra roja mide t* = ${O.ts.toFixed(3)} SE hacia cada lado.`, facts: () => [['SE', `${O.se.toFixed(3)} mL`], ['t*', O.ts.toFixed(3)], ['margin', `${f(O.me)} mL`], ['interval', `${f(O.lo)} to ${f(O.hi)}`]] },
  mu0: { text: `La media afirmada, ${F.mu0} mL. Queda fuera del intervalo de 95%, así que no es un valor plausible de μ.`, facts: () => [['μ₀', `${F.mu0} mL`], ["IC del 95 %", `${f(O.lo)} to ${f(O.hi)}`], ["IC del 99 %", `${f(M.ONE99.lo)} to ${f(M.ONE99.hi)}`]] },
  tcurve1: { text: `La distribución t con df = ${O.df}: cómo variaría t = (x̄ − ${F.mu0})/SE de una muestra a otra si μ realmente fuera ${F.mu0}.`, facts: () => [['df', `${O.df}`]] },
  pval1: { text: "Dónde cayó la t de esta muestra y el valor p: el área más allá de ella en ambas colas, ya que Hₐ es bilateral.", facts: () => [['t', f(M.T1)], ['p-value', p3(M.P1)], ['α', '0.05']] },
  pairs: { text: "Cada barra es un estudiante: antes (gris) y después (negro). Los estudiantes difieren mucho entre sí; cada uno cambia poco.", facts: () => [['students', `${PD.n}`], ["DE antes", f(W.B.s)], ["DE después", f(W.A.s)]] },
  diffs: { text: "Las mismas barras, cada una desplazada para empezar en 0: su longitud es la diferencia de ese estudiante, después − antes. Estas diferencias son la única muestra analizada.", facts: () => [['x̄_d', f(PD.xbar)], ['s_d', f(PD.s)], ['t', f(M.T_PAIR)], ['p-value', p3(M.P_PAIR)]] },
  pairedCI: { text: "El intervalo de 95% pareado para la diferencia media μ_d. El 0 queda muy lejos fuera de él.", facts: () => [['interval', `${f(PD.lo)} to ${f(PD.hi)}`], ['SE', f(PD.se)]] },
  twoCI: { text: "El análisis incorrecto: los mismos datos como dos muestras independientes. Su error estándar incluye toda la variación entre estudiantes, así que el intervalo es amplio e incluye el 0.", facts: () => [['interval', `${f(W.lo)} to ${f(W.hi)}`], ['SE', f(W.se)], ['p-value', p3(M.P_WRONG)]] },
  brandA: { text: `Duración de ${A.n} baterías de la marca A y su media (barra azul).`, facts: () => [['n', `${A.n}`], ['x̄', `${f(A.xbar)} h`], ['s', `${f(A.s)} h`]] },
  brandB: { text: `Duración de ${B.n} baterías de la marca B y su media (barra azul).`, facts: () => [['n', `${B.n}`], ['x̄', `${f(B.xbar)} h`], ['s', `${f(B.s)} h`]] },
  diffCI: { text: "El intervalo t de 95% para dos muestras de μ_A − μ_B: la diferencia de las medias muestrales ± t*·SE.", facts: () => [["x̄_A − x̄_B", `${f(TT.d)} h`], ['SE', TT.se.toFixed(3)], ['df', TT.df.toFixed(1)], ['interval', `${f(TT.lo)} to ${f(TT.hi)}`]] },
  claims2: { text: `Dos afirmaciones frente al intervalo: el 0 (sin diferencia) queda fuera, así que no es plausible; ${M.TWO.claim} horas queda dentro, así que es plausible pero no está establecida.`, facts: () => [['0', 'outside'], [`${M.TWO.claim} h`, 'inside']] },
  tcurve2: { text: `La distribución t con df = ${TT.df.toFixed(1)}, según la fórmula para dos muestras.`, facts: () => [['df', TT.df.toFixed(1)], ["df conservador", `${TT.dfc}`]] },
  pval2: { text: "Dónde cayó la t de dos muestras y el valor p: el área por encima de ella, ya que Hₐ es μ_A − μ_B > 0.", facts: () => [['t', f(M.T2)], ['p-value', p3(M.P2)], ["con df = " + TT.dfc, p3(M.P2C)]] },
  tree: { text: "Las preguntas que determinan un procedimiento: qué tipo de datos son (y por tanto qué parámetro), y luego cómo se obtuvieron los datos.", facts: () => [['quantitative', "media, t"], ['categorical', "proporción, z"]] },
  path: { text: "El camino que sigue este ejemplo por las preguntas, hasta llegar a su procedimiento.", facts: s => { const { k } = M.chooseAt(M.clk(s, 'choose')); return [['example', M.CHOOSE.ex[k][0]], ['procedure', M.NODE[M.CHOOSE.ex[k][1][2]]]]; } },
};
