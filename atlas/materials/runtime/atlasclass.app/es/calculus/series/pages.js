// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole unit is AP Calculus BC only.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const T = s => tex(s), ti = s => tex.inline(s);
let HARM10 = 1; for (let s = 1; s <= 10; s += 1 / ++HARM10);   // the first n with Hₙ > 10

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Series infinitas", sub: "sumar sin fin, y llegar",
    body: `
      <p class="lede">Una serie infinita suma infinitos números. Aun así puede tener una suma finita: cuando los totales parciales se acercan a un número, ese número es la suma.</p>
      <p>La torre apila losas ${M.GA}, 2, 4/3, 8/9, …, cada una con dos tercios de la altura de la de abajo. No hay una última losa, pero la pila nunca llega a ${M.GSUM}, y se acerca a ${M.GSUM} tanto como quieras.</p>
      <p>Este capítulo pregunta cuándo existe una suma infinita (un conjunto de criterios de convergencia), qué tan lejos puede estar de ella una suma parcial (cotas de error) y después le da la vuelta a la idea: funciones como e<sup><i>x</i></sup> y sen <i>x</i> escritas como series de potencias, polinomios que nunca terminan.</p>
      <p>Toda la unidad es solo de AP Calculus BC.</p>`,
    cam: { target: [-0.2, 2.45, 0], az: 24, el: 12, dist: 25 }, lit: 'tower', look: { full: 1 }, scene: 'tower',
    fig: "Una torre de términos, bajo su suma",
  },
  {
    kicker: '10.1', title: "Series convergentes y divergentes", sub: "la suma es un límite",
    body: `
      <p class="lede">La <b>suma parcial</b> <i>n</i>-ésima <i>S<sub>n</sub></i> = <i>a</i><sub>1</sub> + <i>a</i><sub>2</sub> + ⋯ + <i>a<sub>n</sub></i> es una suma ordinaria. La serie ${ti(String.raw`\sum a_n`)} <b>converge</b> a <i>S</i> si ${ti(String.raw`\lim_{n\to\infty} S_n = S`)}; si las sumas parciales no tienen límite finito, <b>diverge</b>.</p>
      <p>Toma ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n(n+1)}`)}. Cada término se descompone como ${ti(String.raw`\frac1n - \frac1{n+1}`)}, así que el centro de cada suma parcial se cancela:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_n &= \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \cdots \\ &\quad + \left(\tfrac1n - \tfrac1{n+1}\right) \\ &= 1 - \frac{1}{n+1} \end{aligned}`)}</div>
      <p>Así, <i>S</i><sub>4</sub> = ${f(M.teleS(4))}, <i>S</i><sub>99</sub> = ${f(M.teleS(99))}, y <i>S<sub>n</sub></i> → ${M.TELE_SUM}: la serie converge a ${M.TELE_SUM}.</p>
      <p>${ti(String.raw`\sum_{n=0}^{\infty} (-1)^n`)} tiene sumas parciales 1, 0, 1, 0, …, que nunca se estabilizan: diverge. También diverge ${ti(String.raw`\sum n`)}, cuyas sumas parciales crecen sin límite.</p>`,
    cam: { target: [SC.tele, 2.1, 0], az: -8, el: 6, dist: 25 }, lit: 'teleSums', look: {}, scene: 'tele',
    fig: "Sumas parciales que se acercan a 1",
  },
  {
    kicker: '10.2', title: "Serie geométrica", sub: "la misma razón cada vez",
    body: `
      <p class="lede">Una <b>serie geométrica</b> multiplica por la misma razón <i>r</i> de cada término al siguiente: <i>a</i> + <i>ar</i> + <i>ar</i>² + ⋯. Converge exactamente cuando |<i>r</i>| &lt; 1, y entonces</p>
      <div class="eq">${T(String.raw`\sum_{n=0}^{\infty} a r^n = \frac{a}{1-r}, \qquad |r| < 1`)}</div>
      <p>La razón: ${ti(String.raw`S_N = a\,\frac{1-r^N}{1-r}`)}, y <i>r<sup>N</sup></i> → 0 solo cuando |<i>r</i>| &lt; 1. Cuando |<i>r</i>| ≥ 1 los términos no se reducen a 0 y la serie diverge.</p>
      <p>La torre es ${ti(String.raw`\sum_{n=0}^{\infty} 3\left(\tfrac23\right)^n`)}: <i>a</i> = ${M.GA}, <i>r</i> = 2/3, así que la suma es ${ti(String.raw`\frac{3}{1 - 2/3} = ${M.GSUM}`)}.</p>
      <table class="data">
        <tr><th><i>N</i> losas</th><td>1</td><td>2</td><td>3</td><td>5</td><td>10</td></tr>
        <tr><th><i>S<sub>N</sub></i></th>${[1, 2, 3, 5, 10].map(N => `<td>${f(M.geoS(N))}</td>`).join('')}</tr>
      </table>
      <p><i>a</i> es siempre el <b>primer</b> término. ${ti(String.raw`\sum_{n=1}^{\infty} 3\left(\tfrac23\right)^n`)} empieza en 2, así que su suma es ${ti(String.raw`\frac{2}{1-2/3} = ${M.GSUM1}`)}.</p>`,
    cam: { target: [-0.4, 2.45, 0], az: -6, el: 5, dist: 24 }, lit: 'ceiling', look: {}, scene: 'tower',
    fig: "Σ 3(2/3)ⁿ = 9",
  },
  {
    kicker: '10.3', title: "El criterio del n-ésimo término", sub: "términos que no se reducen",
    body: `
      <p class="lede">Si los términos de una serie no se acercan a 0, la serie diverge: si ${ti(String.raw`\lim_{n\to\infty} a_n \ne 0`)} o el límite no existe, entonces ${ti(String.raw`\sum a_n`)} diverge.</p>
      <p>La razón: si las sumas parciales convergen a <i>S</i>, entonces ${ti(String.raw`a_n = S_n - S_{n-1} \to S - S = 0`)}.</p>
      <p>Toma ${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{2n+1}`)}. Sus términos tienden a ${ti(String.raw`\lim \frac{n}{2n+1} = \frac12 \ne 0`)}, así que diverge. En la figura cada término nuevo suma casi ½ (las barras azules se nivelan), y las sumas parciales suben por una rampa recta: <i>S</i><sub>16</sub> = ${f(M.sum(M.nth, 16))}, sin techo.</p>
      <p>El criterio solo demuestra <b>divergencia</b>. Si <i>a<sub>n</sub></i> → 0 no dice nada: 1/<i>n</i> → 0, pero ${ti(String.raw`\sum \frac1n`)} diverge (10.5), mientras que 1/<i>n</i>² → 0 y ${ti(String.raw`\sum \frac1{n^2}`)} converge. Úsalo primero, como revisión rápida, y luego recurre a otro criterio.</p>`,
    cam: { target: [SC.nth, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'nthTerms', look: {}, scene: 'nth',
    fig: "Términos que se estabilizan en ½",
  },
  {
    kicker: '10.4', title: "El criterio de la integral", sub: "una serie y un área",
    body: `
      <p class="lede">Si <i>f</i> es positiva, continua y decreciente para <i>x</i> ≥ 1, y <i>a<sub>n</sub></i> = <i>f</i>(<i>n</i>), entonces ${ti(String.raw`\sum_{n=1}^{\infty} a_n`)} y ${ti(String.raw`\int_1^{\infty} f(x)\,dx`)} convergen ambas o divergen ambas.</p>
      <p>Dibuja el término <i>n</i> como una barra de ancho 1 sobre [<i>n</i> − 1, <i>n</i>]. Como <i>f</i> es decreciente, las barras 2, 3, 4, … caben bajo la curva desde 1 en adelante, así que un área finita las contiene a todas; y un área infinita es demasiado grande para ellas.</p>
      <p>Toma ${ti(String.raw`\sum_{n=1}^{\infty}\frac{1}{n^2+1}`)}. En [1, ∞), <i>f</i>(<i>x</i>) = 1/(<i>x</i>² + 1) es positiva, continua y decreciente, y</p>
      <div class="eq">${T(String.raw`\begin{aligned} \int_1^{\infty}\frac{dx}{x^2+1} &= \lim_{b\to\infty}\Big[\arctan x\Big]_1^b \\ &= \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4} \end{aligned}`)}</div>
      <p>La integral es finita, así que la serie converge. La integral <b>no</b> es la suma: las barras solo la acotan entre ${ti(String.raw`\frac{\pi}{4}`)} y ${ti(String.raw`\frac12 + \frac{\pi}{4}`)}, es decir ${f(M.IT_LO, 3)} &lt; <i>S</i> &lt; ${f(M.IT_HI, 3)}. (En realidad <i>S</i> ≈ ${f(M.IT_SUM, 3)}.)</p>`,
    cam: { target: [SC.integral, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'itBars', look: {}, scene: 'integral',
    fig: "Barras bajo y = 1/(x² + 1)",
  },
  {
    kicker: '10.5', title: "Serie armónica y series p", sub: "converge cuando p > 1",
    body: `
      <p class="lede">Una <b>serie <i>p</i></b> ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n^p}`)} converge si <i>p</i> &gt; 1 y diverge si <i>p</i> ≤ 1.</p>
      <p>Se deduce del criterio de la integral: ${ti(String.raw`\int_1^{\infty} x^{-p}\,dx`)} es finita exactamente cuando <i>p</i> &gt; 1.</p>
      <p>La <b>serie armónica</b> es <i>p</i> = 1: ${ti(String.raw`\sum \frac1n = 1 + \frac12 + \frac13 + \cdots`)} diverge, aunque sus términos tienden a 0. Sus sumas parciales (rojo) crecen como ln <i>n</i>, tan lentamente que <i>H</i><sub>40</sub> = ${f(M.harmS(40))} y pasar de 10 requiere ${HARM10.toLocaleString('en-US')} términos. Pero nunca se detienen.</p>
      <p><i>p</i> = 2 converge (azul): <i>S</i><sub>40</sub> = ${f(M.baselS(40), 3)}, y la suma es ${ti(String.raw`\frac{\pi^2}{6}`)} = ${f(M.ZETA2, 3)}.</p>
      <table class="data">
        <tr><th>serie</th><th><i>p</i></th><th></th></tr>
        <tr><td>${ti(String.raw`\sum 1/\sqrt n`)}</td><td>1/2</td><td>diverge</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n^{1.01}`)}</td><td>1.01</td><td>converge</td></tr>
        <tr><td>${ti(String.raw`\sum 1/(n\sqrt n)`)}</td><td>3/2</td><td>converge</td></tr>
      </table>`,
    cam: { target: [SC.pser, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'harm', look: {}, scene: 'pser',
    fig: "p = 1 y p = 2, cuarenta términos",
  },
  {
    kicker: '10.6', title: "Criterios de comparación", sub: "contra una serie que conoces",
    body: `
      <p class="lede"><b>Criterio de comparación directa.</b> Si 0 ≤ <i>a<sub>n</sub></i> ≤ <i>b<sub>n</sub></i>: cuando ${ti(String.raw`\sum b_n`)} converge, ${ti(String.raw`\sum a_n`)} también converge; cuando ${ti(String.raw`\sum a_n`)} diverge, ${ti(String.raw`\sum b_n`)} también diverge.</p>
      <p>${ti(String.raw`\frac{1}{n^2+3} < \frac{1}{n^2}`)}, y ${ti(String.raw`\sum \frac{1}{n^2}`)} converge (es una serie <i>p</i>), así que ${ti(String.raw`\sum \frac{1}{n^2+3}`)} converge: cada barra roja queda dentro de una azul.</p>
      <p><b>Criterio de comparación en el límite.</b> Si <i>a<sub>n</sub></i>, <i>b<sub>n</sub></i> &gt; 0 y ${ti(String.raw`\lim \frac{a_n}{b_n} = L`)} con 0 &lt; <i>L</i> &lt; ∞, las dos series convergen o las dos divergen.</p>
      <p>${ti(String.raw`\frac{1}{2^n - 1}`)} es <b>mayor</b> que ${ti(String.raw`\frac1{2^n}`)}, así que la comparación directa con la serie convergente ${ti(String.raw`\sum \frac{1}{2^n}`)} no demuestra nada. Pero</p>
      <div class="eq">${T(String.raw`\lim_{n\to\infty} \frac{1/(2^n-1)}{1/2^n} = \lim_{n\to\infty} \frac{2^n}{2^n - 1} = 1`)}</div>
      <p>es positivo y finito, así que ${ti(String.raw`\sum \frac{1}{2^n-1}`)} también converge. Compara con las partes dominantes de los términos: una serie geométrica o una serie <i>p</i>.</p>`,
    cam: { target: [SC.cmp, 2.1, 0], az: -10, el: 7, dist: 24 }, lit: 'cmpA', look: {}, scene: 'cmp',
    fig: "1/(n² + 3) dentro de 1/n²",
  },
  {
    kicker: '10.7', title: "El criterio de series alternantes", sub: "signos que se turnan",
    body: `
      <p class="lede">Una serie alternante ${ti(String.raw`\sum (-1)^{n+1} b_n`)} con <i>b<sub>n</sub></i> &gt; 0 converge si los <i>b<sub>n</sub></i> son decrecientes y ${ti(String.raw`\lim_{n\to\infty} b_n = 0`)}.</p>
      <p>Cada paso va en sentido opuesto al anterior y es más corto, así que las sumas parciales zigzaguean con oscilaciones cada vez menores alrededor de un número y se acercan a él.</p>
      <p>Toma la serie armónica alternante 1 − ½ + ⅓ − ¼ + ⋯. Aquí <i>b<sub>n</sub></i> = 1/<i>n</i> decrece a 0, así que converge. (Su suma es ln 2 ≈ ${f(M.LN2, 4)}, a partir de la serie de ln(1 + <i>x</i>).)</p>
      <table class="data">
        <tr><th><i>n</i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th><i>S<sub>n</sub></i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${f(M.altS(n), 3)}</td>`).join('')}</tr>
      </table>
      <p>Verifica las tres condiciones: signos alternantes, tamaño decreciente (basta desde algún <i>n</i> en adelante) y límite 0. Si <i>b<sub>n</sub></i> no tiende a 0, no uses este criterio: el criterio del <i>n</i>-ésimo término dice que la serie diverge.</p>`,
    cam: { target: [SC.alt, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'altSums', look: {}, scene: 'alt',
    fig: "Zigzag hacia ln 2",
  },
  {
    kicker: '10.8', title: "El criterio de la razón", sub: "cada término frente al anterior",
    body: `
      <p class="lede">Sea ${ti(String.raw`L = \lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|`)}. Si <i>L</i> &lt; 1, la serie converge (absolutamente); si <i>L</i> &gt; 1 o <i>L</i> = ∞, diverge; si <i>L</i> = 1, el criterio no concluye.</p>
      <p>Cuando <i>L</i> &lt; 1, los términos terminan decreciendo al menos tan rápido como una serie geométrica con razón menor que 1.</p>
      <p>Toma ${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{3^n}`)}:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{n+1}{3^{n+1}}\cdot\frac{3^n}{n} = \frac{n+1}{3n} \to \frac13`)}</div>
      <p><i>L</i> = ⅓ &lt; 1, así que la serie converge (su suma es ${f(M.RAT_SUM)}). Los puntos rojos son las razones, ${f(M.ratQ(1), 3)}, ${f(M.ratQ(2), 3)}, ${f(M.ratQ(3), 3)}, …, que se acercan a ⅓, muy por debajo de la línea gris en 1.</p>
      <p>El criterio del cociente sirve para factoriales y potencias como <i>n</i>! y 3<sup><i>n</i></sup>. Falla con las series <i>p</i>: ${ti(String.raw`\sum\frac1n`)} y ${ti(String.raw`\sum\frac1{n^2}`)} dan <i>L</i> = 1, pero una diverge y la otra converge.</p>`,
    cam: { target: [SC.ratio, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'ratQ', look: {}, scene: 'ratio',
    fig: "Razones que se acercan a ⅓",
  },
  {
    kicker: '10.9', title: "Convergencia absoluta o condicional", sub: "con los signos y sin ellos",
    body: `
      <p class="lede">${ti(String.raw`\sum a_n`)} <b>converge absolutamente</b> si ${ti(String.raw`\sum |a_n|`)} converge. La convergencia absoluta implica convergencia. Una serie que converge mientras ${ti(String.raw`\sum |a_n|`)} diverge <b>converge condicionalmente</b>.</p>
      <p>La serie armónica alternante converge (criterio de la serie alternante), pero sus valores absolutos forman la serie armónica, que diverge: converge condicionalmente.</p>
      <table class="data">
        <tr><th>después de 30 términos</th><th></th></tr>
        <tr><td>${ti(String.raw`\sum (-1)^{n+1}/n`)} (azul)</td><td>${f(M.altS(30), 3)} → ln 2</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n`)} (rojo)</td><td>${f(M.harmS(30), 3)} → ∞</td></tr>
      </table>
      <p>${ti(String.raw`\sum (-1)^{n+1}/n^2`)} converge absolutamente, ya que ${ti(String.raw`\sum 1/n^2`)} converge.</p>
      <p>Así que prueba primero ${ti(String.raw`\sum |a_n|`)}. Si converge: es absoluta. Si no, prueba la serie con signos; si esa converge: es condicional.</p>`,
    cam: { target: [SC.abs, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'condSums', look: {}, scene: 'abs',
    fig: "Con signos y sin signos",
  },
  {
    kicker: '10.10', title: "Cota del error en series alternantes", sub: "a no más de un término de distancia",
    body: `
      <p class="lede">Si una serie alternante cumple las condiciones del criterio de la serie alternante, detenerse después de <i>n</i> términos produce un error de a lo más el primer término omitido:</p>
      <div class="eq">${T(String.raw`|S - S_n| \le b_{n+1}`)}</div>
      <p>La suma siempre queda entre dos sumas parciales consecutivas <i>S<sub>n</sub></i> y <i>S</i><sub><i>n</i>+1</sub> (la banda azul), y están separadas exactamente por <i>b</i><sub><i>n</i>+1</sub>.</p>
      <p>Para 1 − ½ + ⅓ − ¼ + ⋯:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_4 &= 1 - \tfrac12 + \tfrac13 - \tfrac14 = \tfrac{7}{12} \\ |S - S_4| &\le b_5 = \tfrac15 \end{aligned}`)}</div>
      <p><i>S</i><sub>4</sub> ≈ ${f(M.ERR_S, 4)}, y el error real es ln 2 − 7/12 = ${f(M.ERR_TRUE, 4)}, dentro de ${f(M.ERR_BOUND, 1)}. El siguiente término, +⅕, es positivo, así que <i>S</i><sub>4</sub> es una subestimación.</p>
      <p>Para estar a menos de ${M.ERR_TOL} necesitas ${ti(String.raw`\frac{1}{n+1} \le ${M.ERR_TOL}`)}, así que <i>n</i> = ${M.ERR_NEED} términos.</p>`,
    cam: { target: [SC.alt, 2.2, 0], az: -6, el: 5, dist: 24 }, lit: 'altBand', look: { err: 1 }, scene: 'alt',
    fig: "S está entre S₄ y S₅",
  },
  {
    kicker: '10.11', title: "Polinomios de Taylor", sub: "derivadas que coinciden en un punto",
    body: `
      <p class="lede">El polinomio de Taylor de grado <i>n</i> de <i>f</i> alrededor de <i>x</i> = <i>a</i> coincide con <i>f</i> y con sus primeras <i>n</i> derivadas en <i>a</i>:</p>
      <div class="eq">${T(String.raw`P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k`)}</div>
      <p>es decir, ${ti(String.raw`f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots`)}: el coeficiente de (<i>x</i> − <i>a</i>)<sup><i>k</i></sup> es la <i>k</i>-ésima derivada entre <i>k</i>!. Alrededor de <i>a</i> = 0 también se llama polinomio de Maclaurin.</p>
      <p>Toma <i>f</i>(<i>x</i>) = e<sup><i>x</i></sup> alrededor de 0. Todas las derivadas son e<sup><i>x</i></sup>, así que cada <i>f</i><sup>(<i>k</i>)</sup>(0) = 1:</p>
      <div class="eq">${T(String.raw`P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}`)}</div>
      <p>En <i>x</i> = 1: <i>P</i><sub>3</sub>(1) = 8/3 ≈ ${f(M.TP, 4)}, frente a e ≈ ${f(M.TE, 4)}. En la figura, cada nuevo grado (rojo) se pega a e<sup><i>x</i></sup> en un tramo más ancho alrededor de 0, y es peor lejos de ahí.</p>`,
    cam: { target: [SC.taylor, 2.5, 0], az: -8, el: 6, dist: 25 }, lit: 'taylorP', look: {}, scene: 'taylor',
    fig: "Polinomios de Taylor de eˣ",
  },
  {
    kicker: '10.12', title: "Cota del error de Lagrange", sub: "cuánto puede fallar Pₙ",
    body: `
      <p class="lede">Si |<i>f</i><sup>(<i>n</i>+1)</sup>(<i>z</i>)| ≤ <i>M</i> para todo <i>z</i> entre <i>a</i> y <i>x</i>, entonces</p>
      <div class="eq">${T(String.raw`|f(x) - P_n(x)| \le \frac{M\,|x-a|^{n+1}}{(n+1)!}`)}</div>
      <p>Acota el error de <i>P</i><sub>3</sub>(1) = 8/3 para e. La cuarta derivada es e<sup><i>z</i></sup>, que es a lo más e &lt; ${M.LAG_M} en [0, 1], así que toma <i>M</i> = ${M.LAG_M}:</p>
      <div class="eq">${T(String.raw`|e - P_3(1)| \le \frac{${M.LAG_M}\cdot 1^4}{4!} = ${f(M.LAG_B, 3)}`)}</div>
      <p>El error real, e − 8/3 = ${f(M.TE - M.TP, 4)}, es menor que la cota. La figura amplía ambos en [0, 1]: el error real e<sup><i>x</i></sup> − <i>P</i><sub>3</sub>(<i>x</i>) (rojo) se mantiene por debajo de ${M.LAG_M}<i>x</i>⁴/4! (azul) en todo el intervalo.</p>
      <p>Usa la derivada (<i>n</i> + 1)-ésima y (<i>n</i> + 1)!, nunca la <i>n</i>-ésima; <i>M</i> debe cubrir todo el intervalo de <i>a</i> a <i>x</i>.</p>`,
    cam: { target: [SC.lagrange, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'lagErr', look: {}, scene: 'lagrange',
    fig: "El error, bajo su cota",
  },
  {
    kicker: '10.13', title: "Radio e intervalo de convergencia", sub: "dónde converge una serie de potencias",
    body: `
      <p class="lede">Una serie de potencias ${ti(String.raw`\sum c_n (x-a)^n`)} converge para |<i>x</i> − <i>a</i>| &lt; <i>R</i>, el <b>radio de convergencia</b>, y diverge para |<i>x</i> − <i>a</i>| &gt; <i>R</i>. Cada extremo debe revisarse por separado.</p>
      <p>Toma ${ti(String.raw`\sum_{n=1}^{\infty} \frac{(x-2)^n}{n\cdot 3^n}`)}. El criterio del cociente:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-2|}{3}\cdot\frac{n}{n+1} \to \frac{|x-2|}{3}`)}</div>
      <p>Esto es menor que 1 cuando |<i>x</i> − 2| &lt; 3, así que <i>R</i> = ${M.IR}: la serie converge en (${M.IA}, ${M.IB}). Ahora los extremos:</p>
      <table class="data">
        <tr><td><i>x</i> = ${M.IB}</td><td>${ti(String.raw`\sum \frac{1}{n}`)}, armónica</td><td>diverge</td></tr>
        <tr><td><i>x</i> = ${M.IA}</td><td>${ti(String.raw`\sum \frac{(-1)^n}{n}`)}, alternante</td><td>converge</td></tr>
      </table>
      <p>El intervalo de convergencia es [${M.IA}, ${M.IB}). Dentro de él, las sumas parciales se asientan en la suma; fuera, se disparan.</p>`,
    cam: { target: [SC.interval, 0.55, 0], az: -8, el: 6, dist: 22 }, lit: 'intInterval', look: {}, scene: 'interval',
    fig: "Convergencia en [−1, 5)",
  },
  {
    kicker: '10.14', title: "Series de Taylor y de Maclaurin", sub: "el polinomio que nunca termina",
    body: `
      <p class="lede">La <b>serie de Taylor</b> de <i>f</i> alrededor de <i>a</i> conserva todos los términos: ${ti(String.raw`\sum \frac{f^{(n)}(a)}{n!}(x-a)^n`)}. Alrededor de 0 es la <b>serie de Maclaurin</b>.</p>
      <p>Para sen <i>x</i>, las derivadas en 0 repiten 0, 1, 0, −1, así que solo sobreviven las potencias impares:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \sin x &= x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots \\ &= \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!} \end{aligned}`)}</div>
      <p>Converge para todo <i>x</i>. Dos términos dan sen ${M.SIN_X} ≈ ${f(M.SIN_P2, 6)}, frente a ${f(Math.sin(M.SIN_X), 6)}.</p>
      <table class="data">
        <tr><td>e<sup><i>x</i></sup></td><td>${ti(String.raw`1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots`)}</td><td>todo <i>x</i></td></tr>
        <tr><td>cos <i>x</i></td><td>${ti(String.raw`1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots`)}</td><td>todo <i>x</i></td></tr>
        <tr><td>${ti(String.raw`\frac{1}{1-x}`)}</td><td>${ti(String.raw`1 + x + x^2 + x^3 + \cdots`)}</td><td>|<i>x</i>| &lt; 1</td></tr>
      </table>`,
    cam: { target: [SC.maclaurin, 0.1, 0], az: -6, el: 5, dist: 25 }, lit: 'sinP', look: {}, scene: 'maclaurin',
    fig: "La serie de Maclaurin de sin x",
  },
  {
    kicker: '10.15', title: "Representación de funciones como series de potencias", sub: "series nuevas a partir de otras",
    body: `
      <p class="lede">Las series conocidas generan otras nuevas: sustituye, multiplica por potencias de <i>x</i>, o deriva o integra término a término. El radio se conserva; los extremos pueden cambiar.</p>
      <p>Con <i>u</i> = −<i>x</i>² en ${ti(String.raw`\frac{1}{1-u} = \sum u^n`)}:</p>
      <div class="eq">${T(String.raw`\frac{1}{1+x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n}, \quad |x| < 1`)}</div>
      <p>Integra desde 0 (arctan 0 = 0, así que la constante es 0):</p>
      <div class="eq">${T(String.raw`\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{2n+1}`)}</div>
      <p>En <i>x</i> = ½, tres términos dan ½ − 1/24 + 1/160 = ${f(M.AT_P3, 4)} (arctan ½ = ${f(M.AT_TRUE, 4)}). Al derivar ${ti(String.raw`\frac1{1-x}`)} se obtiene ${ti(String.raw`\frac{1}{(1-x)^2} = \sum_{n=1}^{\infty} n x^{n-1}`)}.</p>`,
    cam: { target: [SC.atan, 0.2, 0], az: -8, el: 6, dist: 18 }, lit: 'atanP', look: {}, scene: 'atan',
    fig: "arctan x a partir de una serie geométrica",
  },
];

// ---------- breakdowns: what each thing is, and its live numbers ----------
const n = (s, k) => k === 'tower' && s.full ? M.STEP.tower.max : M.count(s, k).n;
export const PLATES = {
  tower: { text: `Cada bloque es un término de Σ 3(2/3)ⁿ, con dos tercios de la altura del bloque de abajo. La altura de la pila después de N bloques es la suma parcial S_N.`,
    facts: s => { const N = n(s, 'tower'); return [['slabs', `${N}`], ["última capa", f(M.geo(N - 1), 3)], ["altura S_N", f(M.geoS(N), 3)], ["falta por llenar", f(M.GSUM - M.geoS(N), 3)]]; } },
  ceiling: { text: `El límite de las sumas parciales: a/(1 − r) = 3/(1 − 2/3) = 9. Cada bloque cubre un tercio de la brecha que queda, así que la brecha se reduce por 2/3 cada vez y nunca se cierra.`,
    facts: s => [['a', `${M.GA}`], ['r', '2/3'], ['sum', `${M.GSUM}`], ["brecha actual", f(M.GSUM - M.geoS(n(s, 'tower')), 3)]] },
  towerSums: { text: `Las mismas sumas parciales dibujadas como gráfica: S_n contra n. Suben, cada paso es dos tercios del anterior, y se estabilizan en 9.`,
    facts: s => { const N = n(s, 'tower'); return [['n', `${N}`], ['S_n', f(M.geoS(N), 4)]]; } },
  teleTerms: { text: `Los términos 1/(n(n + 1)) = 1/n − 1/(n + 1): 1/2, 1/6, 1/12, … Se reducen a 0 lo bastante rápido para que la suma sea finita.`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['a_n', f(M.tele(N), 4)]]; } },
  teleSums: { text: `S_n = 1 − 1/(n + 1): la parte central de cada suma parcial se cancela. Cuando n → ∞ se acercan a 1, así que la serie converge a 1.`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['S_n', f(M.teleS(N), 4)], ["1 − S_n", f(1 - M.teleS(N), 4)]]; } },
  nthTerms: { text: `n/(2n + 1) → 1/2, no 0. Una serie cuyos términos no tienden a 0 no puede converger: es el criterio del n-ésimo término.`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['a_n', f(M.nth(N), 4)], ['limit', '1/2 ≠ 0']]; } },
  nthSums: { text: `Cada suma parcial es casi 1/2 más que la anterior, así que crecen sin cota. La serie diverge.`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['S_n', f(M.sum(M.nth, N), 3)]]; } },
  itCurve: { text: `El área bajo y = 1/(x² + 1) de 1 a b es arctan b − π/4, que tiende a π/2 − π/4 = π/4 cuando b → ∞. Un área finita: la serie converge.`,
    facts: s => { const { n: N, f: fr } = M.count(s, 'integral'), b = Math.min(1 + (N - 1 + fr) * 9 / M.STEP.integral.max, 10); return [['b', f(b)], ["área de 1 a b", f(M.itArea(b), 4)], ["área de 1 a ∞", `π/4 = ${f(M.IT_INT, 4)}`]]; } },
  itBars: { text: `La barra n está sobre [n − 1, n] con altura 1/(n² + 1). La primera barra gris es 1/2; las barras azules 2, 3, 4, … caben todas bajo la curva a partir de 1, así que la suma es menor que 1/2 + π/4.`,
    facts: s => { const N = Math.min(n(s, 'integral') + 1, 10); return [["barras de 1 a " + N, f(M.sum(M.itf, N), 4)], ["suma hasta ∞", f(M.IT_SUM, 4)], ['bound', `< ${f(M.IT_HI, 4)}`]]; } },
  harm: { text: `La serie armónica 1 + 1/2 + 1/3 + ⋯ (p = 1). Sus sumas parciales siguen a ln n + 0.577 (la curva tenue) y crecen sin límite, solo que despacio.`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['H_n', f(M.harmS(N), 3)], ["ln n + 0.577", f(Math.log(N) + M.EULER, 3)]]; } },
  basel: { text: `1 + 1/4 + 1/9 + ⋯ (p = 2). Sus sumas parciales se estabilizan en π²/6.`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['S_n', f(M.baselS(N), 4)], ['π²/6', f(M.ZETA2, 4)]]; } },
  cmpB: { text: `bₙ = 1/n²: una serie p con p = 2, así que converge. Cualquier serie positiva que se quede por debajo de ella también converge.`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['b_n', f(M.cmpB(N), 4)]]; } },
  cmpA: { text: `aₙ = 1/(n² + 3) siempre está por debajo de 1/n². Sus barras quedan dentro de las azules, así que su suma es menor que π²/6: converge.`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['a_n', f(M.cmpA(N), 4)], ["a_n / b_n", f(M.cmpA(N) / M.cmpB(N), 3)]]; } },
  altSums: { text: `Cada paso es el siguiente término: baja 1/2, sube 1/3, baja 1/4, … Cada uno es más corto que el anterior y tienden a 0, así que el zigzag se acerca a ln 2.`,
    facts: s => { const N = s.err ? M.ERR_N + 1 : n(s, 'alt'); return [['n', `${N}`], ['S_n', f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  altBand: { text: `S₄ = 7/12 y S₅ = 47/60 están separadas por b₅ = 1/5, y la suma ln 2 queda entre ellas. Así que el error de S₄ es como máximo 1/5.`,
    facts: () => [['S₄', f(M.ERR_S, 4)], ['S₅', f(M.altS(M.ERR_N + 1), 4)], ["cota b₅", f(M.ERR_BOUND, 4)], ["error real", f(M.ERR_TRUE, 4)]] },
  ratTerms: { text: `aₙ = n/3ⁿ: 1/3, 2/9, 3/27, … Las potencias de 3 pronto superan a la n del numerador.`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_n', f(M.rat(N), 4)]]; } },
  ratQ: { text: `Cada punto es la razón entre un término y el anterior, (n + 1)/(3n). Se estabilizan en 1/3, por debajo de la recta en 1, así que la serie converge.`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_{n+1}/a_n', f(M.ratQ(N), 4)], ["límite L", '1/3 < 1']]; } },
  absSums: { text: `Si quitas los signos, la serie armónica alternante se convierte en la serie armónica, que diverge. Por lo tanto, la convergencia no es absoluta.`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ |a_n|", f(M.harmS(N), 3)]]; } },
  condSums: { text: `Con sus signos, la serie converge (a ln 2) por el criterio de la serie alternante. Converge, pero no absolutamente: condicionalmente.`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ a_n", f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  expCurve: { text: `y = eˣ. Todas sus derivadas son eˣ, así que en 0 todas valen 1, y los coeficientes de Taylor son 1/k!.`,
    facts: () => [['f(0)', '1'], ['f⁽ᵏ⁾(0)', '1'], ['e¹', f(M.TE, 4)]] },
  taylorP: { text: `El polinomio de Taylor de eˣ alrededor de 0. Cada grado agrega xᵏ/k! y coincide con una derivada más en 0, así que se ajusta en un tramo más amplio.`,
    facts: s => { const d = n(s, 'taylor') - 1; return [['degree', `${d}`], ['P(1)', f(M.expP(d, 1), 4)], ["e − P(1)", f(M.TE - M.expP(d, 1), 4)]]; } },
  lagBand: { text: `La cota de Lagrange para P₃ en [0, 1]: M·x⁴/4! con M = 3, ya que la cuarta derivada eˣ es a lo sumo e < 3 ahí. El error real nunca puede superarla.`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["cota 3x⁴/24", f(M.lagBound(x), 4)], ["en x = 1", f(M.LAG_B, 4)]]; } },
  lagErr: { text: `El error real eˣ − P₃(x), amplificado. Empieza en 0, crece como x⁴/24 cerca de 0 y en x = 1 es e − 8/3, muy por debajo de la cota.`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["eˣ − P₃(x)", f(M.lagErr(x), 4)], ['bound', f(M.lagBound(x), 4)]]; } },
  intF: { text: `Dentro del intervalo la serie suma −ln(1 − (x − 2)/3) = ln(3/(5 − x)). La parte tenue, a la izquierda de −1, es la función donde la serie ya no la alcanza.`,
    facts: () => [["en x = −1", f(M.intF(-1), 4)], ["en x = 2", '0'], ["en x = 5", 'undefined']] },
  intSums: { text: `Las sumas parciales con N términos. Dentro de (−1, 5), al agregar términos se acercan a la suma; fuera, |x − 2|/3 > 1 y los términos crecen, así que oscilan cada vez más.`,
    facts: s => { const N = n(s, 'interval'); return [['N', `${N}`], ["en x = 4", f(M.intP(N, 4), 4)], ["suma en x = 4", f(M.intF(4), 4)], ["en x = 6", f(M.intP(N, 6), 1)]]; } },
  intInterval: { text: `Centro 2, radio 3, por el criterio de la razón. El extremo −1 da la serie armónica alternante (converge, punto lleno); el extremo 5 da la serie armónica (diverge, punto vacío).`,
    facts: () => [['centre', `${M.IC}`], ['radius', `${M.IR}`], ['interval', `[${M.IA}, ${M.IB})`]] },
  sinCurve: { text: `y = sen x. Sus derivadas se repiten en el ciclo sen, cos, −sen, −cos, así que en 0 valen 0, 1, 0, −1 una y otra vez.`,
    facts: () => [["sin 0", '0'], ["derivadas en 0", '0, 1, 0, −1, …']] },
  sinP: { text: `El polinomio de Maclaurin de sen x, solo con potencias impares y signos alternantes. Cada término nuevo mejora el ajuste; la serie completa es igual a sen x para todo x.`,
    facts: s => { const k = n(s, 'maclaurin'); return [['terms', `${k}`], ['degree', `${2 * k - 1}`], ['P(3)', f(M.sinP(k, 3), 4)], ["sin 3", f(Math.sin(3), 4)]]; } },
  atanGeo: { text: `1 − x² + x⁴ − ⋯: la serie geométrica de razón −x². Es igual a 1/(1 + x²) solo para |x| < 1; fuera, los términos crecen.`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["en x = 0.5", f(M.geoP(k, 0.5), 4)], ['1/(1 + 0.25)', f(0.8, 4)]]; } },
  atanP: { text: `x − x³/3 + x⁵/5 − ⋯, la serie geométrica integrada término a término desde 0. Es igual a arctan x para −1 ≤ x ≤ 1: al integrar se ganaron ambos extremos.`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["en x = 0.5", f(M.atanP(k, 0.5), 4)], ["arctan 0.5", f(M.AT_TRUE, 4)]]; } },
};
