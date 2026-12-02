// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(3);      // short exact-looking numbers: 4.125, 5, 0.845
const sgn = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '0';
const I = s => tex.inline(s);
const D = s => `<div class="eq">${tex(s)}</div>`;
const R = String.raw;
const [c1, c2] = M.MC;
const hmin = M.h(M.HC);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Análisis de funciones", sub: "lo que dicen las derivadas",
    body: `
      <p class="lede">La derivada es la pendiente de una función. Lee su signo y sabrás dónde la función sube y baja; lee el signo de la segunda derivada y sabrás hacia dónde se curva.</p>
      <p>Casi todo este capítulo analiza una función, apilada sobre su primera y segunda derivadas:</p>
      ${D(R`\begin{aligned} f(x) &= x^3 - 6x^2 + 9x + 1 \\ f'(x) &= 3(x - 1)(x - 3) \\ f''(x) &= 6x - 12 \end{aligned}`)}
      <p>Donde ${I(R`f'`)} es cero, ${I('f')} es plana: un máximo en (${M.MAX[0]}, ${M.MAX[1]}) y un mínimo en (${M.MIN[0]}, ${M.MIN[1]}). Donde ${I(R`f''`)} cambia de signo, ${I('f')} cambia su curvatura: en (${M.INFL[0]}, ${M.INFL[1]}). Las líneas verticales unen cada rasgo con su causa.</p>
      <p>El capítulo termina con la recompensa: el terreno más grande que puede encerrar una cerca, la caja más grande en que se puede doblar una hoja y el punto más alto de una curva que no es una función.</p>`,
    cam: { target: [SC.stack + 0.3, 7.2, 0], az: -24, el: 8, dist: 46 }, lit: 'stackNow', look: {}, scene: 'stack',
    fig: "Una función sobre sus derivadas",
  },
  {
    kicker: '5.1', title: "El teorema del valor medio", sub: "en algún punto, el instante coincide con el promedio",
    body: `
      <p class="lede">Si ${I('f')} es continua en ${I("[a, b]")} y derivable en ${I("(a, b)")}, entonces en algún ${I('c')} intermedio, la tangente es paralela a la secante:</p>
      ${D(R`f'(c) = \frac{f(b) - f(a)}{b - a}`)}
      <p>En ${I(`[${M.MA}, ${M.MB}]`)} la secante azul va de (${M.MA}, ${M.f(M.MA)}) a (${M.MB}, ${M.f(M.MB)}), con pendiente ${I(R`\tfrac{${M.f(M.MB)} - ${M.f(M.MA)}}{${M.MB} - ${M.MA}} = ${M.MS}`)}. Al plantear ${I(R`3c^2 - 12c + 9 = ${M.MS}`)}:</p>
      ${D(R`c = 2 \pm \tfrac{2}{\sqrt3} \approx ${f2(c1, 3)},\ ${f2(c2, 3)}`)}
      <p>Ambos quedan dentro, así que aquí hay dos. El teorema promete al menos uno; no dice dónde.</p>
      <p>El <b>teorema de Rolle</b> es el caso horizontal: si además ${I('f(a) = f(b)')}, existe algún ${I(R`f'(c) = 0`)}. Aquí ${I(`f(${M.RA}) = f(${M.RB}) = ${M.f(M.RA)}`)}, y ${I(R`f'(1) = 0`)}.</p>
      <p>Las condiciones importan: ${I('|x|')} en ${I('[-1, 1]')} tiene extremos iguales pero una esquina, y no tiene tangente horizontal en ningún punto.</p>`,
    cam: { target: [SC.mvt, 3.1, 0], az: -8, el: 5, dist: 25 }, lit: 'mvtTan', look: {}, scene: 'mvt',
    fig: "Secante y tangentes paralelas",
  },
  {
    kicker: '5.2', title: "Valores extremos", sub: "globales y locales, y dónde buscarlos",
    body: `
      <p class="lede">Un máximo <b>absoluto</b> (global) es el mayor valor en todo el dominio considerado. Un máximo <b>relativo</b> (local) es el mayor solo entre los valores cercanos. Igual con los mínimos.</p>
      <p><b>El teorema del valor extremo.</b> Una función continua en un intervalo cerrado ${I("[a, b]")} tiene un máximo absoluto y un mínimo absoluto ahí. Ambas condiciones cuentan: en toda la recta real esta ${I('f')} no tiene ninguno, pues tiende a ${I(R`\pm\infty`)}.</p>
      <p>Los extremos solo pueden darse en un <b>punto crítico</b>, un ${I('x')} interior donde ${I(R`f'(x) = 0`)} o ${I(R`f'(x)`)} no existe, o en un extremo del intervalo. Para nuestra ${I('f')}:</p>
      ${D(R`f'(x) = 3(x - 1)(x - 3)`)}
      <p>es cero en ${I("x = 1")} y ${I("x = 3")}, los puntos críticos. En ${I(`[${M.EA}, ${M.EB}]`)} la recta azul descendente toca primero la gráfica a la altura ${M.f(M.C1)} (el máximo absoluto, en ${I("x = 1")}) y por último en ${M.f(M.C2)} (el mínimo absoluto, en ${I("x = 3")}). Cada uno es también un extremo relativo.</p>
      <p>Un punto crítico es solo un candidato: ${I(R`f'`)} puede ser cero sin que haya un extremo (5.4).</p>`,
    cam: { target: [SC.evt, 3.1, 0], az: 7, el: 5, dist: 25 }, lit: 'interval', look: {}, scene: 'evt',
    fig: `f en [${M.EA}, ${M.EB}]`,
  },
  {
    kicker: '5.3', title: "Crecientes y decrecientes", sub: "el signo de f′",
    body: `
      <p class="lede">Si ${I(R`f'(x) > 0`)} en un intervalo, ${I('f')} es creciente ahí; si ${I(R`f'(x) < 0`)}, es decreciente. La tangente se inclina hacia arriba o hacia abajo, y su pendiente es la altura de ${I(R`f'`)}.</p>
      <p>Para hallar los intervalos, encuentra dónde ${I(R`f'`)} es cero o no está definida, y luego prueba un punto en cada tramo. ${I(R`f'`)} solo puede cambiar de signo en esos puntos.</p>
      <table class="data">
        <tr><th>intervalo</th><th>prueba</th><th>${I(R`f'`)}</th><th>${I('f')}</th></tr>
        <tr><td>${I("x < 1")}</td><td>${I(`f'(0) = ${M.df(0)}`)}</td><td>+</td><td>creciente</td></tr>
        <tr><td>${I("1 < x < 3")}</td><td>${I(`f'(2) = ${M.df(2)}`)}</td><td>−</td><td>decreciente</td></tr>
        <tr><td>${I("x > 3")}</td><td>${I(`f'(4) = ${M.df(4)}`)}</td><td>+</td><td>creciente</td></tr>
      </table>
      <p>Entonces ${I('f')} crece en ${I(R`(-\infty, 1]`)} y ${I(R`[3, \infty)`)}, y decrece en ${I('[1, 3]')}. El azul es hacia arriba, el rojo hacia abajo, arriba y abajo.</p>
      <p>En el examen AP, justifica con el signo: “${I('f')} es decreciente en ${I('(1, 3)')} porque ${I(R`f'(x) < 0`)} ahí.”</p>`,
    cam: { target: [SC.inc, 5.0, 0], az: -6, el: 4, dist: 35 }, lit: 'incNow', look: {}, scene: 'inc',
    fig: "El signo de f′",
  },
  {
    kicker: '5.4', title: "El criterio de la primera derivada", sub: "¿cambia el signo?",
    body: `
      <p class="lede">En un punto crítico ${I('c')}, observa el signo de ${I(R`f'`)} a ambos lados. De + a −, ${I('f')} tiene un máximo relativo; de − a +, un mínimo relativo; si no hay cambio, ninguno de los dos.</p>
      <p>Toma ${I(R`g(x) = \tfrac{x^4 - 4x^3}{9}`)}, así que</p>
      ${D(R`g'(x) = \frac{4x^2(x - 3)}{9}`)}
      <p>es cero en ${I("x = 0")} y ${I("x = 3")}. Prueba cada tramo:</p>
      <table class="data">
        <tr><th></th><th>${I("x < 0")}</th><th>${I("0 < x < 3")}</th><th>${I("x > 3")}</th></tr>
        <tr><td>${I(R`g'`)}</td><td>${I(`g'(-1) = ${g(M.dg(-1))}`)}</td><td>${I(`g'(1) = ${g(M.dg(1))}`)}</td><td>${I(`g'(4) = ${g(M.dg(4))}`)}</td></tr>
        <tr><td>signo</td><td>−</td><td>−</td><td>+</td></tr>
      </table>
      <p>En ${I("x = 0")} la tangente es horizontal, pero ${I('g')} decrece antes y después: no hay extremo. En ${I("x = 3")}, ${I(R`g'`)} pasa de − a +, así que ${I('g')} tiene un mínimo relativo, ${I(`g(3) = ${M.g(3)}`)}.</p>
      <p>Justifica con estas palabras: “${I('g')} tiene un mínimo relativo en ${I("x = 3")} porque ${I(R`g'`)} cambia de negativa a positiva ahí.” Decir “${I(R`g'(3) = 0`)}” no basta.</p>`,
    cam: { target: [SC.fdt + 0.1, 4.9, 0], az: 6, el: 4, dist: 35 }, lit: 'fdtMin', look: {}, scene: 'fdt',
    fig: "Cambios de signo de g′",
  },
  {
    kicker: '5.5', title: "El criterio de los candidatos", sub: "extremos absolutos en un intervalo cerrado",
    body: `
      <p class="lede">En un intervalo cerrado, el teorema del valor extremo garantiza un máximo y un mínimo absolutos, y solo pueden estar en puntos críticos o en los extremos. Así que haz la lista de candidatos, evalúalos y compara.</p>
      <p>Toma ${I(R`h(x) = x - 2\sin x`)} en ${I(R`[0, \pi]`)}. Entonces ${I(R`h'(x) = 1 - 2\cos x = 0`)} cuando ${I(R`\cos x = \tfrac12`)}, en ${I(R`x = \tfrac{\pi}{3}`)}.</p>
      <table class="data">
        <tr><th>candidato</th><th>${I('h(x)')}</th></tr>
        <tr><td>${I("x = 0")} (extremo)</td><td>${I(`${g(M.h(0))}`)}</td></tr>
        <tr><td>${I(R`x = \tfrac{\pi}{3}`)} (crítico)</td><td>${I(R`\tfrac{\pi}{3} - \sqrt3 \approx ${f2(hmin, 3)}`)}</td></tr>
        <tr><td>${I(R`x = \pi`)} (extremo)</td><td>${I(R`\pi \approx ${f2(M.HB, 3)}`)}</td></tr>
      </table>
      <p>El máximo absoluto es ${I(R`\pi`)}, en el extremo ${I(R`x = \pi`)}, donde ${I(R`h'`)} ni siquiera es cero. El mínimo absoluto es ${I(R`\tfrac{\pi}{3} - \sqrt3`)}, en ${I(R`x = \tfrac{\pi}{3}`)}. Las barras son las tres alturas.</p>
      <p>No hace falta una tabla de signos: solo los valores. Olvidar un extremo es el error clásico.</p>`,
    cam: { target: [SC.cand + 0.2, 1.5, 0], az: -10, el: 8, dist: 26 }, lit: 'candidates', look: {}, scene: 'cand',
    fig: "Tres candidatos",
  },
  {
    kicker: '5.6', title: "Concavidad", sub: "hacia dónde se curva la gráfica",
    body: `
      <p class="lede">${I('f')} es <b>cóncava hacia arriba</b> donde ${I(R`f'`)} es creciente: las pendientes aumentan y la gráfica queda por encima de sus tangentes. Es <b>cóncava hacia abajo</b> donde ${I(R`f'`)} es decreciente. Así que el signo de ${I(R`f''`)} lo decide.</p>
      ${D(R`f''(x) = 6x - 12\ \begin{cases} < 0, & x < 2 \\ > 0, & x > 2 \end{cases}`)}
      <p>así que ${I('f')} es cóncava hacia abajo en ${I(R`(-\infty, 2)`)} y cóncava hacia arriba en ${I(R`(2, \infty)`)}.</p>
      <p>Un <b>punto de inflexión</b> es donde ${I('f')} es continua y cambia la concavidad: aquí ${I(`(${M.INFL[0]}, ${M.INFL[1]})`)}. La región sombreada entre la curva y su tangente cambia de lado al pasar por el punto.</p>
      <p>${I(R`f''(c) = 0`)} por sí sola no basta. Para ${I("y = x^4")}, ${I(R`y''(0) = 0`)}, pero ${I(R`y'' = 12x^2 \ge 0`)} a ambos lados: cóncava hacia arriba en todo el dominio, sin punto de inflexión. Igual que con los extremos, busca un <b>cambio de signo</b>.</p>`,
    cam: { target: [SC.conc, 5.0, 0], az: -6, el: 4, dist: 35 }, lit: 'concNow', look: {}, scene: 'conc',
    fig: "Cóncava hacia abajo, luego hacia arriba",
  },
  {
    kicker: '5.7', title: "El criterio de la segunda derivada", sub: "sombrero o copa",
    body: `
      <p class="lede">Donde ${I(R`f'(c) = 0`)}, decide la curvatura: si ${I(R`f''(c) < 0`)} la gráfica es un arco y ${I('f(c)')} es un máximo relativo; si ${I(R`f''(c) > 0`)}, es una copa y un mínimo relativo.</p>
      ${D(R`\begin{aligned} f''(1) &= ${M.d2f(1)} < 0 &&\Rightarrow \text{max} \\ f''(3) &= ${M.d2f(3)} > 0 &&\Rightarrow \text{min} \end{aligned}`)}
      <p>así que ${I(`f(1) = ${M.f(1)}`)} es un máximo relativo y ${I(`f(3) = ${M.f(3)}`)} un mínimo relativo.</p>
      <p>La parábola roja comparte la altura, la pendiente y la segunda derivada de este punto. Se abre hacia abajo donde ${I(R`f'' < 0`)}, hacia arriba donde ${I(R`f'' > 0`)}, y queda apoyada justo sobre la cima.</p>
      <p>Si ${I(R`f''(c) = 0`)} la prueba no dice nada. Para ${I('g')} en la página 5.4, ${I(R`g''(0) = 0`)} y ${I("x = 0")} no era un extremo, pero ${I('x^4')} tiene ${I(R`y''(0) = 0`)} y un mínimo. Recurre a la prueba de la primera derivada.</p>
      <p>Si una función continua tiene un solo punto crítico en un intervalo y es un extremo relativo, también es el absoluto ahí. La optimización usa esto.</p>`,
    cam: { target: [SC.sdt, 3.1, 0], az: 6, el: 5, dist: 25 }, lit: 'sdtNow', look: {}, scene: 'sdt',
    fig: "La parábola correspondiente",
  },
  {
    kicker: '5.8', title: "Trazado de f, f′ y f″", sub: "una tabla, tres gráficas",
    body: `
      <p class="lede">Cada gráfica es la pendiente de la de arriba. Pon sus signos en una tabla y la forma de ${I('f')} se deduce.</p>
      <table class="data">
        <tr><th></th><th>${I(R`f'`)}</th><th>${I(R`f''`)}</th><th>${I('f')}</th></tr>
        <tr><td>${I("x < 1")}</td><td>+</td><td>−</td><td>creciente, cóncava hacia abajo</td></tr>
        <tr><td>${I("1 < x < 2")}</td><td>−</td><td>−</td><td>decreciente, cóncava hacia abajo</td></tr>
        <tr><td>${I("2 < x < 3")}</td><td>−</td><td>+</td><td>decreciente, cóncava hacia arriba</td></tr>
        <tr><td>${I("x > 3")}</td><td>+</td><td>+</td><td>creciente, cóncava hacia arriba</td></tr>
      </table>
      <p>Alinea las características en cada columna:</p>
      <ul class="rules">
        <li>cero de ${I(R`f'`)} con cambio de signo ↔ extremo de ${I('f')}</li>
        <li>extremo de ${I(R`f'`)} (cero de ${I(R`f''`)} con cambio de signo) ↔ punto de inflexión de ${I('f')}</li>
        <li>${I(R`f'`)} positiva ↔ ${I('f')} creciente; ${I(R`f'`)} creciente ↔ ${I('f')} cóncava hacia arriba</li>
      </ul>
      <p>Para trazar ${I(R`f'`)} a partir de ${I('f')}: marca dónde ${I('f')} es horizontal (ceros) y luego dónde es más empinada (picos y valles de ${I(R`f'`)}).</p>`,
    cam: { target: [SC.stack, 6.9, 0], az: 0, el: 3, dist: 48 }, lit: 'stackD', look: {}, scene: 'stack',
    fig: "f, f′ y f″",
  },
  {
    kicker: '5.9', title: "Cómo leer f a partir de f′", sub: "cuando solo tienes la derivada",
    body: `
      <p class="lede">Las preguntas AP suelen dar solo la gráfica de la derivada. Todo lo relativo a dónde ${I('p')} sube y se curva se puede leer de ella; solo la altura de ${I('p')} necesita un valor, aquí ${I(`p(0) = ${M.P0}`)}.</p>
      ${D(R`p'(x) = \tfrac14\,x(x - 3)^2`)}
      <ul class="rules">
        <li>${I(R`p' < 0`)} para ${I("x < 0")} y ${I(R`p' > 0`)} después, excepto ${I(R`p'(3) = 0`)}: ${I('p')} decrece y luego crece.</li>
        <li>En ${I("x = 0")}, ${I(R`p'`)} cruza de − a +: un mínimo relativo.</li>
        <li>En ${I("x = 3")}, ${I(R`p'`)} toca el cero sin cruzarlo: no hay extremo.</li>
        <li>${I(R`p'`)} crece en ${I(R`(-\infty, 1)`)} y ${I(R`(3, \infty)`)}: ${I('p')} es cóncava hacia arriba ahí, y cóncava hacia abajo en ${I('(1, 3)')}.</li>
        <li>${I(R`p'`)} tiene un máximo en ${I("x = 1")} y un mínimo en ${I("x = 3")}: ${I('p')} tiene puntos de inflexión en ambos.</li>
      </ul>
      <p>Así que el punto plano en ${I("x = 3")} no es una cima sino un punto de inflexión con tangente horizontal. La tangente roja en ${I('p')} siempre tiene la pendiente que muestra el punto rojo en ${I(R`p'`)}.</p>`,
    cam: { target: [SC.read, 4.8, 0], az: 6, el: 4, dist: 34 }, lit: 'readKey', look: {}, scene: 'read',
    fig: "Dada p′, hallar p",
  },
  {
    kicker: '5.10', title: "Introducción a la optimización", sub: "una cantidad que hay que hacer máxima",
    body: `
      <p class="lede">Un problema de optimización pide el valor máximo o mínimo de una cantidad. Escríbela como función de una variable, halla el dominio de esa variable y usa la prueba de candidatos.</p>
      <p>Un granjero tiene ${M.FENCE} m de cerca para encerrar un rectángulo junto a un río; el lado del río no necesita cerca. Llama ${I('x')} a los dos lados que tocan el río. El lado opuesto al río recibe el resto, ${I(R`${M.FENCE} - 2x`)}:</p>
      ${D(R`A(x) = x(${M.FENCE} - 2x) = ${M.FENCE}x - 2x^2`)}
      <p>para ${I(R`0 \le x \le ${M.FENCE / 2}`)}. Entonces</p>
      ${D(R`A'(x) = ${M.FENCE} - 4x = 0 \implies x = ${M.FX}`)}
      <table class="data">
        <tr><th>${I('x')} (m)</th><td>0</td><td>${M.FX}</td><td>${M.FENCE / 2}</td></tr>
        <tr><th>${I('A')} (m²)</th><td>0</td><td>${M.FAREA}</td><td>0</td></tr>
      </table>
      <p>El campo más grande mide ${M.FX} m por ${M.FENCE - 2 * M.FX} m, ${M.FAREA} m². Observa que el lado junto al río es el doble de los otros. El campo y el punto de la gráfica se mueven juntos.</p>`,
    cam: { target: [SC.fence, 1.4, 0.4], az: -6, el: 26, dist: 31 }, lit: 'field', look: {}, scene: 'fence',
    fig: `${M.FENCE} m de cerca`,
  },
  {
    kicker: '5.11', title: "Cómo resolver problemas de optimización", sub: "la caja abierta",
    body: `
      <p class="lede">A una lámina cuadrada de ${M.SHEET} cm se le corta un cuadrado de lado ${I('x')} en cada esquina, y los lados se doblan hacia arriba para formar una caja abierta. ¿Qué ${I('x')} le da mayor capacidad?</p>
      <p>La base mide ${I(R`${M.SHEET} - 2x`)} por lado y la altura es ${I('x')}, así que</p>
      ${D(R`V(x) = x(${M.SHEET} - 2x)^2, \quad 0 \le x \le ${M.SHEET / 2}`)}
      <p>Por las reglas del producto y de la cadena,</p>
      ${D(R`\begin{aligned} V'(x) &= (${M.SHEET} - 2x)^2 - 4x(${M.SHEET} - 2x) \\ &= (${M.SHEET} - 2x)(${M.SHEET} - 6x) \end{aligned}`)}
      <p>${I(R`V' = 0`)} en ${I(`x = ${M.BX}`)} y ${I(`x = ${M.SHEET / 2}`)}, un extremo. Los candidatos:</p>
      <table class="data">
        <tr><th>${I('x')} (cm)</th><td>0</td><td>${M.BX}</td><td>${M.SHEET / 2}</td></tr>
        <tr><th>${I('V')} (cm³)</th><td>0</td><td>${M.BVOL}</td><td>0</td></tr>
      </table>
      <p>La caja más grande: ${M.BX} cm de profundidad con base cuadrada de ${M.SHEET - 2 * M.BX} cm, ${M.BVOL} cm³. Como verificación, ${I(R`V' > 0`)} antes de ${I(`x = ${M.BX}`)} y ${I(R`V' < 0`)} después, así que es el único máximo relativo y, por lo tanto, el absoluto.</p>
      <p>Muy poco profunda y la caja es una charola; muy profunda y la base desaparece.</p>`,
    cam: { target: [SC.box, 2.6, -0.8], az: -18, el: 20, dist: 31 }, lit: 'box', look: {}, scene: 'box',
    fig: "La caja abierta más grande",
  },
  {
    kicker: '5.12', title: "Relaciones implícitas", sub: "tangentes y extremos sin y = f(x)",
    body: `
      <p class="lede">Una curva como ${I(R`x^2 - xy + y^2 = ${M.K}`)} no es la gráfica de una función, pero la derivación implícita aún da su pendiente, y la pendiente aún encuentra sus puntos de tangente horizontal y vertical.</p>
      ${D(R`2x - y - xy' + 2yy' = 0`)}
      ${D(R`\frac{dy}{dx} = \frac{y - 2x}{2y - x}`)}
      <p><b>Tangentes horizontales</b>: el numerador es 0, así que ${I("y = 2x")}. Al sustituir, ${I(R`x^2 - 2x^2 + 4x^2 = 3`)}, así que ${I(R`x = \pm 1`)}: (1, 2) y (−1, −2).</p>
      <p><b>Tangentes verticales</b>: el denominador es 0 (y el numerador no), así que ${I("x = 2y")}: ${I(R`y = \pm1`)}, en (2, 1) y (−2, −1).</p>
      <p>¿Es (1, 2) el punto más alto? Deriva ${I(R`\frac{dy}{dx}`)} otra vez con la regla del cociente. En (1, 2) tanto ${I(R`y'`)} como ${I("y - 2x")} valen 0, así que sobrevive un término:</p>
      ${D(R`\frac{d^2y}{dx^2} = \frac{(y' - 2)(2y - x)}{(2y - x)^2}`)}
      ${D(R`= \frac{(0 - 2)(4 - 1)}{(4 - 1)^2} = ${M.d2yTop < 0 ? '-' : ''}\tfrac{${Math.round(Math.abs(M.d2yTop) * 3)}}{3}`)}
      <p>Un arco: ${I('y')} tiene un máximo relativo de 2 ahí, la prueba de la segunda derivada, en una curva.</p>`,
    cam: { target: [SC.impl, 0, 0], az: -6, el: 5, dist: 27 }, lit: 'implNow', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3",
  },
];

const at = (fn, x) => `${f2(fn(x))}`;
const now = (name, x, fn, dfn) => [[name, f2(x)], ['height', at(fn, x)], ['slope', at(dfn, x)]];
export const PLATES = {
  stackF: { text: `La función f(x) = x³ − 6x² + 9x + 1. Sube hasta un máximo relativo (${M.MAX[0]}, ${M.MAX[1]}), baja hasta un mínimo relativo (${M.MIN[0]}, ${M.MIN[1]}) y cambia de concavidad en (${M.INFL[0]}, ${M.INFL[1]}).`, facts: s => now('x', M.stackX(s.c), M.f, M.df) },
  stackD: { text: "f′ es la pendiente de f. Es cero donde f es horizontal (x = 1, 3), positiva donde f sube y negativa donde baja. Su punto más bajo, en x = 2, es donde f baja más rápido: el punto de inflexión.", facts: s => [['x', f2(M.stackX(s.c))], ['f′(x)', at(M.df, M.stackX(s.c))], ["así que f es", M.df(M.stackX(s.c)) > 0 ? 'increasing' : 'decreasing']] },
  stackDD: { text: "f″ es la pendiente de f′. Es negativa a la izquierda de 2, donde f es cóncava hacia abajo; positiva a la derecha, donde es cóncava hacia arriba.", facts: s => [['x', f2(M.stackX(s.c))], ['f″(x)', at(M.d2f, M.stackX(s.c))], ["así que f es", M.d2f(M.stackX(s.c)) > 0 ? "cóncava hacia arriba" : "cóncava hacia abajo"]] },
  stackNow: { text: "La misma x en las tres gráficas. La tangente roja a f tiene pendiente igual a la altura del punto sobre f′; la tangente azul a f′ tiene pendiente igual a la altura del punto sobre f″.", facts: s => { const x = M.stackX(s.c); return [['x', f2(x)], ['f(x)', at(M.f, x)], ['f′(x)', at(M.df, x)], ['f″(x)', at(M.d2f, x)]]; } },
  mvtF: { text: "f es un polinomio, así que es continua en [0, 4] y derivable en (0, 4): se aplica el teorema del valor medio.", facts: () => [['f(0)', `${M.f(0)}`], ['f(4)', `${M.f(4)}`]] },
  secant: { text: `La secante une los extremos del intervalo. Su pendiente es la razón de cambio promedio, (${M.f(M.MB)} − ${M.f(M.MA)})/(${M.MB} − ${M.MA}) = ${M.MS}.`, facts: () => [["razón de cambio promedio", `${M.MS}`]] },
  mvtC: { text: "En estos dos puntos la razón de cambio instantánea es igual a la promedio: f′(c) = 1. El teorema garantiza al menos uno; esta f tiene dos.", facts: () => M.MC.map((c, i) => [`c${i + 1}`, `${f2(c, 3)}: f′ = ${f2(M.df(c), 3)}`]) },
  rolle: { text: "Teorema de Rolle: f(0) = f(3) = 1, así que en algún punto de (0, 3) la tangente es horizontal. Está en x = 1, el máximo.", facts: () => [['f(0) = f(3)', `${M.f(0)}`], ['f′(1)', `${M.df(1)}`]] },
  mvtTan: { text: "La tangente se desliza a lo largo del intervalo. Su pendiente sube y baja; dos veces pasa por la pendiente de la secante, y ahí es paralela a la recta azul.", facts: s => { const x = M.mvtX(s.c); return [['x', f2(x)], ['f′(x)', f2(M.df(x))], ["pendiente de la secante", `${M.MS}`]]; } },
  interval: { text: `En el intervalo cerrado [${M.EA}, ${M.EB}], f es continua, así que el teorema del valor extremo garantiza un máximo y un mínimo absolutos. Están entre los extremos del intervalo y los puntos críticos.`, facts: () => M.ECAND.map(([x, y]) => [`f(${x})`, g(y)]) },
  outside: { text: "Más allá del intervalo f sigue: sube sin límite hacia la derecha y baja sin límite hacia la izquierda, así que en todos los reales no tiene máximo ni mínimo absolutos.", facts: () => [['f(−0.5)', g(M.f(-0.5))], ['f(4.5)', g(M.f(4.5))]] },
  crit: { text: "Puntos críticos: donde f′ = 0 (o f′ no está definida) dentro del dominio. Aquí f′ = 3(x − 1)(x − 3), que vale cero en 1 y 3. Ambos son extremos relativos; en este intervalo también son los absolutos.", facts: () => [['f′(1)', `${M.df(1)}`], ['f(1)', `${M.f(1)}`], ['f′(3)', `${M.df(3)}`], ['f(3)', `${M.f(3)}`]] },
  level: { text: "Una recta horizontal baja por el intervalo. La primera altura en la que toca la gráfica es el máximo absoluto; la última es el mínimo absoluto.", facts: s => { const y = M.evtY(s.c); return [["recta en y", f2(y)], ["corta la gráfica", y <= M.f(M.C1) && y >= M.f(M.C2) ? 'yes' : 'no']]; } },
  incr: { text: "Donde f′ > 0 (región azul sobre el eje), f es creciente (curva azul).", facts: () => [['f′(0)', `${M.df(0)}`], ['f′(4)', `${M.df(4)}`]] },
  decr: { text: "Donde f′ < 0 (región roja bajo el eje), f es decreciente (curva roja).", facts: () => [['f′(2)', `${M.df(2)}`]] },
  incD: { text: "f′(x) = 3(x − 1)(x − 3) vale cero en 1 y 3, y solo ahí puede cambiar de signo. Un valor de prueba por intervalo define el signo.", facts: s => [['x', f2(M.incX(s.c))], ['f′(x)', at(M.df, M.incX(s.c))]] },
  incNow: { text: "La tangente a f y el punto sobre f′ comparten la misma x. Tangente hacia arriba, punto sobre el eje; tangente hacia abajo, punto bajo el eje.", facts: s => { const x = M.incX(s.c), d = M.df(x); return [['x', f2(x)], ['f′(x)', f2(d)], ["f es", d > 0 ? 'increasing' : 'decreasing']]; } },
  fdtG: { text: "g(x) = (x⁴ − 4x³)/9. Roja mientras baja, azul cuando sube. Tiene dos puntos planos pero un solo extremo.", facts: s => now('x', M.fdtX(s.c), M.g, M.dg) },
  fdtD: { text: "g′(x) = 4x²(x − 3)/9. El factor x² nunca cambia de signo, así que g′ toca el cero en 0 y sigue siendo negativa; el factor (x − 3) cambia el signo en 3.", facts: s => [['x', f2(M.fdtX(s.c))], ['g′(x)', at(M.dg, M.fdtX(s.c))]] },
  shelf: { text: "En x = 0 la tangente es horizontal, pero g′ es negativa a ambos lados: g sigue bajando a través de un escalón plano. Es un punto crítico, no un extremo.", facts: () => [['g′(−1)', g(M.dg(-1))], ['g′(0)', '0'], ['g′(1)', g(M.dg(1))]] },
  fdtMin: { text: "En x = 3, g′ cambia de negativa a positiva: g deja de bajar y empieza a subir. Es un mínimo relativo, g(3) = −3.", facts: () => [['g′(2)', g(M.dg(2))], ['g′(3)', '0'], ['g′(4)', g(M.dg(4))], ['g(3)', g(M.g(3))]] },
  fdtNow: { text: "La tangente a g y el punto sobre g′ comparten la misma x.", facts: s => now('x', M.fdtX(s.c), M.g, M.dg) },
  candH: { text: "h(x) = x − 2 sin x en [0, π]: baja y luego sube. Es continua en un intervalo cerrado, así que existen sus extremos absolutos.", facts: s => now('x', M.candX(s.c), M.h, M.dh) },
  candidates: { text: "Los tres candidatos: los extremos 0 y π, y el punto crítico π/3 donde h′ = 0. Compara las alturas; la mayor y la menor ganan.", facts: () => [['h(0)', f2(M.h(0), 3)], ['h(π/3)', f2(hmin, 3)], ['h(π)', f2(M.h(Math.PI), 3)]] },
  candNow: { text: "La tangente es horizontal solo en π/3. En el extremo derecho todavía sube con mucha pendiente, y sin embargo ahí está el máximo.", facts: s => now('x', M.candX(s.c), M.h, M.dh) },
  concF: { text: "Roja donde f es cóncava hacia abajo (f″ < 0), azul donde es cóncava hacia arriba (f″ > 0).", facts: s => { const x = M.concX(s.c); return [['x', f2(x)], ['f″(x)', at(M.d2f, x)], ['concave', M.d2f(x) > 0 ? 'up' : 'down']]; } },
  inflect: { text: `En (${M.INFL[0]}, ${M.INFL[1]}) f″ cambia de signo, así que la concavidad se invierte. También es donde f′ es mínima: aquí f baja más rápido.`, facts: () => [['f″(2)', `${M.d2f(2)}`], ['f′(2)', `${M.df(2)}`]] },
  concD: { text: "f″(x) = 6x − 12: negativa a la izquierda de 2, positiva a la derecha.", facts: s => [['x', f2(M.concX(s.c))], ['f″(x)', at(M.d2f, M.concX(s.c))]] },
  concNow: { text: "El hueco sombreado queda entre la curva y su tangente. Cóncava hacia arriba, la curva está sobre la tangente (azul); cóncava hacia abajo, debajo de ella (rojo).", facts: s => { const x = M.concX(s.c); return [['x', f2(x)], ['f″(x)', at(M.d2f, x)], ["la curva está", M.d2f(x) > 0 ? "por encima de su tangente" : "por debajo de su tangente"]]; } },
  sdtF: { text: "f tiene puntos críticos en 1 y 3, donde f′ = 0. El criterio de la segunda derivada decide cada uno solo por la curvatura.", facts: () => [['f″(1)', `${M.d2f(1)}`], ['f″(3)', `${M.d2f(3)}`]] },
  sdtCrit: { text: "En x = 1, f″ < 0: una cima, así que es un máximo relativo. En x = 3, f″ > 0: un valle, un mínimo relativo.", facts: () => [['f(1)', `${M.f(1)} (max)`], ['f(3)', `${M.f(3)} (min)`]] },
  sdtNow: { text: "La parábola roja tiene la misma altura, pendiente y segunda derivada que f en el punto: q(x) = f(a) + f′(a)(x − a) + ½f″(a)(x − a)². Su apertura la da el signo de f″.", facts: s => { const x = M.sdtX(s.c); return [['a', f2(x)], ['f′(a)', at(M.df, x)], ['f″(a)', at(M.d2f, x)], ['opens', M.d2f(x) > 0 ? 'up' : 'down']]; } },
  readD: { text: "La gráfica de p′(x) = x(x − 3)²/4. Bajo el eje p baja; sobre él p sube. Donde p′ sube, p es cóncava hacia arriba; donde p′ baja, cóncava hacia abajo.", facts: s => [['x', f2(M.readX(s.c))], ['p′(x)', at(M.dp, M.readX(s.c))]] },
  readF: { text: "p se dibuja de izquierda a derecha, siempre con la pendiente que da p′ y partiendo de p(0) = 1. Cada giro y cada curvatura se deben a p′.", facts: s => now('x', M.readX(s.c), M.p, M.dp) },
  readKey: { text: "x = 0: p′ pasa de − a +, un mínimo relativo de p. x = 1: p′ tiene un máximo, así que p pasa de cóncava hacia arriba a cóncava hacia abajo. x = 3: p′ baja hasta cero y vuelve a subir, así que p tiene un punto de inflexión plano, no un extremo.", facts: () => [['p′(0)', '0'], ['p′(1)', f2(M.dp(1))], ['p′(3)', '0'], ["p″(1), p″(3)", '0, 0']] },
  readNow: { text: "El punto sobre p′ y la tangente a p comparten la misma x: la altura de uno es la pendiente de la otra.", facts: s => now('x', M.readX(s.c), M.p, M.dp) },
  river: { text: "El río limita un lado, así que solo tres lados llevan cerca.", facts: () => [['fence', `${M.FENCE} m`]] },
  field: { text: `Dos lados de x y uno de ${M.FENCE} − 2x. El área x(${M.FENCE} − 2x) es cero en ambos extremos de x y máxima en medio.`, facts: s => { const x = M.fenceX(s.c); return [['x', `${f2(x, 1)} m`], ["otro lado", `${f2(M.FENCE - 2 * x, 1)} m`], ['area', `${f2(M.area(x), 0)} m²`]]; } },
  fence: { text: `Sin importar cómo se divida los ${M.FENCE} m, 2x + (${M.FENCE} − 2x) = ${M.FENCE}. Esa restricción convierte dos incógnitas en una.`, facts: s => { const x = M.fenceX(s.c); return [['sides', `2 × ${f2(x, 1)} m`], ['front', `${f2(M.FENCE - 2 * x, 1)} m`]]; } },
  areaGraph: { text: `A(x) = ${M.FENCE}x − 2x² es una parábola que abre hacia abajo. Su tangente es horizontal en x = ${M.FX}, la cima: ${M.FAREA} m².`, facts: s => { const x = M.fenceX(s.c); return [['x', `${f2(x, 1)} m`], ['A(x)', `${f2(M.area(x), 0)} m²`], ["A′(x)", `${f2(M.darea(x), 1)} m²/m`]]; } },
  sheet: { text: `La hoja de ${M.SHEET} cm con un cuadrado rojo de lado x recortado en cada esquina. Lo que queda se dobla: x será la altura y ${M.SHEET} − 2x la base.`, facts: s => [['x', `${f2(M.boxX(s.c), 2)} cm`]] },
  box: { text: "La caja: base (30 − 2x) por (30 − 2x), altura x. Una caja baja tiene mucha base y poca altura; una honda, lo contrario.", facts: s => { const x = M.boxX(s.c); return [['x', `${f2(x)} cm`], ['base', `${f2(M.SHEET - 2 * x)} cm`], ['volume', `${f2(M.vol(x), 0)} cm³`]]; } },
  volGraph: { text: `V(x) = x(30 − 2x)². Su tangente es horizontal en x = ${M.BX} (el máximo, ${M.BVOL} cm³) y otra vez en x = 15, donde la caja no tiene base.`, facts: s => { const x = M.boxX(s.c); return [['x', `${f2(x)} cm`], ['V(x)', `${f2(M.vol(x), 0)} cm³`], ['V′(x)', `${f2(M.dvol(x), 1)} cm³/cm`]]; } },
  implC: { text: "x² − xy + y² = 3, una elipse inclinada. Ninguna y = f(x) la dibuja, pero la derivación implícita da su pendiente en cada punto.", facts: s => { const [x, y] = M.ICURVE(M.implTh(s.c)); return [['point', `(${f2(x)}, ${f2(y)})`], ["x² − xy + y²", f2(M.F(x, y))]]; } },
  implH: { text: "Tangentes horizontales donde dy/dx = 0: y − 2x = 0. La recta y = 2x corta la curva en (1, 2), el punto más alto, y en (−1, −2), el más bajo.", facts: () => [["en (1, 2)", "dy/dx = 0"], ['d²y/dx²', "−2/3: un máximo"]] },
  implV: { text: "Tangentes verticales donde el denominador 2y − x = 0 (y el numerador no): la recta x = 2y corta la curva en (2, 1) y (−2, −1), los puntos más a la derecha y más a la izquierda.", facts: () => [["en (2, 1)", "dy/dx indefinida"], ["numerador y − 2x", `${M.VR[1] - 2 * M.VR[0]}`]] },
  implNow: { text: "Un punto recorre la curva con su tangente. La pendiente (y − 2x)/(2y − x) es 0 arriba y abajo, y se dispara a los lados.", facts: s => { const [x, y] = M.ICURVE(M.implTh(s.c)), d = 2 * y - x; return [['point', `(${f2(x)}, ${f2(y)})`], ['dy/dx', Math.abs(d) < 0.02 ? 'vertical' : f2(M.slope(x, y))]]; } },
};
