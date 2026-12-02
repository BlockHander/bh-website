// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const T = tex, t = tex.inline;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const row = (xs, fn, n = 4) => xs.map(x => `<td>${f(fn(x), n)}</td>`).join('');
const xrow = xs => xs.map(x => `<td>${f(x, Math.max(1, -Math.floor(Math.log10(Math.abs(x)) + 1e-9)))}</td>`).join('');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Límites y continuidad", sub: "acercarse sin llegar",
    body: `
      <p class="lede">Cada idea del cálculo se apoya en una pregunta: cuando la entrada se acerca a un punto, ¿hacia qué valor se acerca la salida? Ese valor es un <b>límite</b>.</p>
      <p>La gráfica es ${t(String.raw`y = \dfrac{\sin x}{x}`)}. En <i>x</i> = 0 la fórmula da 0/0, que no es ningún número, así que la gráfica tiene un orificio ahí. Sin embargo, los dos puntos que se deslizan desde cada lado suben hacia la misma altura, 1:</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1`)}</div>
      <p>La función nunca toma el valor 1; solo se acerca a él tanto como quieras. Un límite trata del acercamiento, nunca de la llegada.</p>
      <p>Este capítulo muestra cómo hallar límites (con gráficas, tablas, álgebra y el teorema del sándwich), qué significa que una función sea <b>continua</b> y el primer teorema que nos da la continuidad.</p>`,
    cam: cam('open', 16.5, { az: -12, el: 6, dy: 0.2 }), lit: 'sincPts', look: {}, scene: 'open',
    fig: "sen x / x cerca de 0",
  },
  {
    kicker: '1.1', title: "Cambio en un instante", sub: "¿puede existir una razón de cambio en un solo momento?",
    body: `
      <p class="lede">Una razón de cambio compara dos momentos: cuánto cambió la salida entre cuánto cambió la entrada. En un solo instante todavía nada ha cambiado. Un límite resuelve esto.</p>
      <p>En ${t("y = x^2")}, la <b>razón de cambio promedio</b> de <i>x</i> = ${M.P1} a <i>x</i> = ${M.P1} + <i>h</i> es la pendiente de la secante roja:</p>
      <div class="eq">${T(String.raw`\frac{(1+h)^2 - 1^2}{h} = \frac{2h + h^2}{h} = 2 + h`)}</div>
      <table class="data">
        <tr><th><i>h</i></th>${M.SEC_H.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>pendiente</th>${row(M.SEC_H, M.secant, 3)}</tr>
      </table>
      <p>Si haces <i>h</i> = 0 obtienes 0/0, que no dice nada. Pero cuando <i>h</i> → 0 las pendientes se acercan a ${M.TAN1}, y la secante se convierte en la recta tangente punteada. Ese límite, ${M.TAN1}, es la <b>razón de cambio instantánea</b> en <i>x</i> = ${M.P1}: la pendiente de la curva en ese punto. El capítulo 2 la llama derivada.</p>`,
    cam: cam('sec', 16.5, { az: -8 }), lit: 'secLine', look: {}, scene: 'sec',
    fig: "Secantes que se acercan a una tangente",
  },
  {
    kicker: '1.2', title: "El límite", sub: "a qué se acerca f(x), no cuánto vale f(c)",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = L`)} significa que <i>f</i>(<i>x</i>) se mantiene tan cerca de <i>L</i> como quieras cuando <i>x</i> está suficientemente cerca de <i>c</i>, con <i>x</i> ≠ <i>c</i>.</p>
      <p>Se lee “el límite de <i>f</i>(<i>x</i>) cuando <i>x</i> tiende a <i>c</i> es <i>L</i>”. La entrada se acerca por ambos lados y el límite, si existe, es un solo número finito.</p>
      <p>Aquí ${t(String.raw`f(x) = \dfrac{x^2 - 1}{x - 1}`)} para <i>x</i> ≠ ${M.A2}, y a <i>f</i>(${M.A2}) se le asignó el valor ${M.F2_AT}. Lejos de ${M.A2}, <i>f</i>(<i>x</i>) = <i>x</i> + 1, así que los dos puntos que se deslizan van hacia ${M.L2}:</p>
      <div class="eq">${T(String.raw`\lim_{x \to ${M.A2}} f(x) = ${M.L2}, \qquad f(${M.A2}) = ${M.F2_AT}`)}</div>
      <p>El límite nunca considera a <i>x</i> = ${M.A2} en sí. Cambia <i>f</i>(${M.A2}) a 100, o déjala indefinida, y el límite sigue siendo ${M.L2}. El valor en un punto y el límite en ese punto son preguntas distintas; cuando coinciden, la función es <b>continua</b> ahí (1.11).</p>`,
    cam: cam('lim', 13.5, { az: 8 }), lit: 'limPts', look: {}, scene: 'lim',
    fig: "Un límite que ignora f(1)",
  },
  {
    kicker: '1.3', title: "Límites a partir de gráficas", sub: "un lado a la vez",
    body: `
      <p class="lede">Un <b>límite lateral</b> deja que <i>x</i> se acerque solo por un lado: ${t(String.raw`x \to c^-`)} por la izquierda (<i>x</i> &lt; <i>c</i>), ${t(String.raw`x \to c^+`)} por la derecha.</p>
      <p>La gráfica es ${t(String.raw`g(x) = x^2/2 + 1`)} para <i>x</i> &lt; ${M.A3} y ${t("g(x) = x - 1")} para <i>x</i> ≥ ${M.A3}. Sigue la curva hacia <i>x</i> = ${M.A3} desde cada lado y lee la altura a la que tiende:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to ${M.A3}^-} g(x) &= ${M.LEFT3} \\ \lim_{x \to ${M.A3}^+} g(x) &= ${M.RIGHT3} = g(${M.A3}) \end{aligned}`)}</div>
      <p>El límite bilateral existe solo cuando ambos límites laterales existen y son iguales. Aquí ${M.LEFT3} ≠ ${M.RIGHT3}, así que ${t(String.raw`\lim_{x \to ${M.A3}} g(x)`)} no existe.</p>
      <p>Al leer una gráfica: el círculo abierto marca una altura a la que la curva se acerca pero que no toma; el punto relleno indica solo el valor <i>g</i>(${M.A3}). Un límite también puede no existir cuando la gráfica crece sin cota (1.14) u oscila cada vez más rápido, como ${t(String.raw`\sin(1/x)`)} cerca de 0.</p>`,
    cam: cam('one', 15, { az: -8 }), lit: 'fromLeft', look: {}, scene: 'one',
    fig: "Límites izquierdo y derecho que no coinciden",
  },
  {
    kicker: '1.4', title: "Límites a partir de tablas", sub: "evidencia, no demostración",
    body: `
      <p class="lede">Una tabla permite estimar un límite: acerca <i>x</i> cada vez más a <i>c</i> por ambos lados y observa hacia dónde se estabiliza <i>f</i>(<i>x</i>).</p>
      <p>${t(String.raw`f(x) = (1 + x)^{1/x}`)} no está definida en <i>x</i> = 0. Cerca de ese punto:</p>
      <table class="data">
        <tr><th><i>x</i></th>${xrow(M.TABLE4)}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE4, M.e4)}</tr>
      </table>
      <p>Por la izquierda los valores bajan, por la derecha suben, y ambos lados se acercan a 2.718…, el número <i>e</i>:</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} (1 + x)^{1/x} = e \approx ${Math.E.toFixed(4)}`)}</div>
      <p>Una tabla es evidencia, no demostración. Las entradas mal elegidas pueden engañar: ${t(String.raw`\sin(\pi/x)`)} vale exactamente 0 en <i>x</i> = 0.1, 0.01, 0.001, …, pero oscila entre −1 y 1 todo el camino hacia 0 y no tiene límite en 0. Usa ambos lados y entradas que no sean especiales.</p>`,
    cam: cam('tab', 15, { az: 8 }), lit: 'tabPts', look: {}, scene: 'tab',
    fig: "Filas de la tabla, acercándose",
  },
  {
    kicker: '1.5', title: "Propiedades de los límites", sub: "los límites respetan la aritmética",
    body: `
      <p class="lede">Si ${t(String.raw`\lim_{x\to c} f(x) = L`)} y ${t(String.raw`\lim_{x\to c} g(x) = M`)}, ambos finitos, los límites pasan directamente a través de las operaciones aritméticas.</p>
      <p>Con ${t("f(x) = x^2/2")} y ${t("g(x) = 3 - x")} en <i>c</i> = ${M.C5}: <i>L</i> = ${M.LF5}, <i>M</i> = ${M.LG5}.</p>
      <table class="data">
        <tr><th>regla</th><th>límite</th><th>aquí</th></tr>
        <tr><td>suma, resta</td><td><i>L</i> ± <i>M</i></td><td>${M.LF5 + M.LG5}, ${M.LF5 - M.LG5}</td></tr>
        <tr><td>múltiplo constante</td><td><i>kL</i></td><td>5<i>f</i> → ${5 * M.LF5}</td></tr>
        <tr><td>producto</td><td><i>LM</i></td><td>${M.LF5 * M.LG5}</td></tr>
        <tr><td>cociente (<i>M</i> ≠ 0)</td><td><i>L</i>/<i>M</i></td><td>${M.LF5 / M.LG5}</td></tr>
        <tr><td>potencia</td><td><i>L</i><sup><i>n</i></sup></td><td><i>f</i>³ → ${M.LF5 ** 3}</td></tr>
        <tr><td>composición, <i>h</i> continua en <i>M</i></td><td><i>h</i>(<i>M</i>)</td><td>√(<i>g</i> + 3) → ${Math.sqrt(M.LG5 + 3)}</td></tr>
      </table>
      <p>Como ${t('x')} y las constantes tienen límites evidentes, estas reglas dan el límite de todo polinomio por <b>sustitución directa</b>, y también el de toda función racional donde su denominador no sea 0: ${t(String.raw`\lim_{x\to 2}\,(x^2/2 + 3 - x) = ${M.LF5 + M.LG5}`)}, la curva roja.</p>`,
    cam: cam('prop', 14.5, { az: -8 }), lit: 'propSum', look: {}, scene: 'prop',
    fig: "f, g y f + g cerca de x = 2",
  },
  {
    kicker: '1.6', title: "Manipulación algebraica", sub: "factorizar, simplificar, racionalizar",
    body: `
      <p class="lede">Cuando la sustitución da 0/0, la expresión esconde un factor común. Reescríbela como una función que coincida con ella en todas partes excepto en <i>c</i> y luego sustituye.</p>
      <p><b>Factoriza y cancela.</b></p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 2} \frac{x^2 + x - 6}{x - 2} \\ &= \lim_{x \to 2} \frac{(x - 2)(x + 3)}{x - 2} \\ &= \lim_{x \to 2} (x + 3) = ${M.L6F} \end{aligned}`)}</div>
      <p><b>Racionaliza</b>: multiplica numerador y denominador por el conjugado.</p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 4} \frac{x - 4}{\sqrt{x} - 2} \cdot \frac{\sqrt{x} + 2}{\sqrt{x} + 2} \\ &= \lim_{x \to 4} \frac{(x - 4)(\sqrt{x} + 2)}{x - 4} = ${M.L6R} \end{aligned}`)}</div>
      <p>Cancelar está permitido porque un límite en <i>c</i> solo usa <i>x</i> ≠ <i>c</i>, donde <i>x</i> − <i>c</i> ≠ 0. Las gráficas muestran el costo: la función simplificada es la misma recta o curva, pero la original tiene un orificio en <i>c</i>.</p>
      <p>Otras reescrituras siguen la misma idea: combinar una fracción compleja sobre un denominador común o usar una identidad trigonométrica como ${t(String.raw`\sin^2 x = 1 - \cos^2 x`)}.</p>`,
    cam: cam('alg', 24, { az: 6, dy: 0.3, dx: 0.6 }), lit: 'facCurve', look: {}, scene: 'alg',
    fig: "Dos límites 0/0, reescritos",
  },
  {
    kicker: '1.7', title: "Selección de procedimientos", sub: "primero sustituye, luego lee el resultado",
    body: `
      <p class="lede">Intenta siempre primero la sustitución directa. Lo que da decide el siguiente paso.</p>
      <table class="data">
        <tr><th>la sustitución da</th><th>qué hacer</th></tr>
        <tr><td>un número</td><td>ese es el límite (la función es continua ahí): ${t(String.raw`\lim_{x\to1} (x^2 + 1) = ${M.sub7(1)}`)}</td></tr>
        <tr><td>0/0</td><td>indeterminado: factoriza, racionaliza, usa una identidad o aplica el teorema del sándwich. ${t(String.raw`\frac{x^2 - 1}{x - 1} = x + 1 \to 2`)}</td></tr>
        <tr><td><i>b</i>/0, <i>b</i> ≠ 0</td><td>no hay límite finito: hay una asíntota vertical. Revisa el signo de cada lado para ver si es ±∞. ${t(String.raw`\frac{1}{(x - 1)^2} \to \infty`)}</td></tr>
        <tr><td>un quiebre en una función por partes</td><td>toma cada límite lateral con su propia fórmula y luego compáralos</td></tr>
      </table>
      <p>Las tres gráficas preguntan por <i>x</i> → 1, y las tres empiezan igual. La diferencia está solo en lo que devuelve la sustitución. Ten presente que 0/0 nunca es una respuesta: significa que el trabajo no ha terminado. Un número entre 0 es una señal muy distinta: la salida crece sin cota.</p>`,
    cam: cam('pick', 20, { az: -6, dy: 0.2 }), lit: 'pickZero', look: {}, scene: 'pick',
    fig: "Número, 0/0, b/0",
  },
  {
    kicker: '1.8', title: "El teorema del sándwich", sub: "atrapada entre dos que coinciden",
    body: `
      <p class="lede">Si ${t(String.raw`g(x) \le f(x) \le h(x)`)} cerca de <i>c</i>, y ${t(String.raw`\lim_{x\to c} g(x) = \lim_{x\to c} h(x) = L`)}, entonces ${t(String.raw`\lim_{x\to c} f(x) = L`)} también.</p>
      <p><b>Arriba:</b> ${t(String.raw`\sin(1/x)`)} no tiene límite en 0, pero nunca sale de [−1, 1], así que</p>
      <div class="eq">${T(String.raw`\begin{gathered} -x^2 \le x^2 \sin\tfrac{1}{x} \le x^2 \\ \lim_{x \to 0} x^2 \sin\tfrac{1}{x} = 0 \end{gathered}`)}</div>
      <p><b>Abajo:</b> un dibujo de la circunferencia unitaria muestra ${t(String.raw`\cos x \le \frac{\sin x}{x} \le 1`)} para 0 &lt; |<i>x</i>| &lt; π/2. Ambas cotas tienden a 1, así que</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1, \quad \lim_{x \to 0} \frac{1 - \cos x}{x} = 0`)}</div>
      <table class="data">
        <tr><th><i>x</i></th>${M.SQ8.map(x => `<td>${x}</td>`).join('')}</tr>
        <tr><th>sin <i>x</i> / <i>x</i></th>${row(M.SQ8, M.sinc8, 5)}</tr>
      </table>
      <p>Con <i>x</i> en radianes. Los cortes verticales muestran el sándwich: las tres alturas de cada corte se juntan a medida que este avanza.</p>`,
    cam: cam('sqz', 21, { az: 6, dy: 0.05 }), lit: 'sqzWig', look: {}, scene: 'sqz',
    fig: "Atrapada hacia un límite",
  },
  {
    kicker: '1.9', title: "Múltiples representaciones", sub: "la gráfica, la tabla y la fórmula coinciden",
    body: `
      <p class="lede">Un límite se puede leer de una gráfica, estimar con una tabla o hallar con una fórmula. Los tres métodos deben dar la misma respuesta.</p>
      <p>Toma ${t(String.raw`f(x) = \dfrac{\sin 3x}{x}`)} cuando <i>x</i> → 0.</p>
      <p><b>Gráfica:</b> la curva va hacia un orificio a la altura ${M.K9}.</p>
      <p><b>Tabla:</b></p>
      <table class="data">
        <tr><th><i>x</i></th>${M.TABLE9.map(x => `<td>${f(x, x === 0.1 || x === -0.1 ? 1 : 2)}</td>`).join('')}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE9, M.s9)}</tr>
      </table>
      <p><b>Fórmula:</b> haz que el ángulo y el denominador coincidan, y luego usa 1.8 con <i>u</i> = 3<i>x</i> → 0:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 0} \frac{\sin 3x}{x} &= \lim_{x\to 0} 3 \cdot \frac{\sin 3x}{3x} \\ &= 3 \cdot 1 = ${M.K9} \end{aligned}`)}</div>
      <p>Si las vistas no coinciden, sospecha de la vista: una tabla con muy pocas filas o una ventana de gráfica demasiado gruesa para mostrar un orificio. El álgebra es la demostración; la gráfica y la tabla son la forma de comprobarla.</p>`,
    cam: cam('rep', 17.5, { az: -6 }), lit: 'repTable', look: {}, scene: 'rep',
    fig: "sen 3x / x de tres maneras",
  },
  {
    kicker: '1.10', title: "Tipos de discontinuidades", sub: "removible, de salto, infinita",
    body: `
      <p class="lede">Una función es <b>discontinua</b> en <i>c</i> cuando su gráfica se rompe ahí. El tipo de ruptura lo determina el comportamiento de los límites.</p>
      <p><b>Removible:</b> el límite existe, pero <i>f</i>(<i>c</i>) no está definida o es distinta. ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} → ${M.L10R} cuando <i>x</i> → ${M.A10R}, y la fórmula no está definida en ${M.A10R}: un orificio.</p>
      <p><b>De salto:</b> los dos límites laterales existen pero son distintos. <i>x</i> + 1 para <i>x</i> &lt; 1 y <i>x</i> − 2 para <i>x</i> ≥ 1: por la izquierda 2, por la derecha −1.</p>
      <p><b>Infinita:</b> al menos un límite lateral es ±∞. ${t(String.raw`\frac{1}{x - 1}`)} → −∞ por la izquierda y +∞ por la derecha: una asíntota vertical.</p>
      <p>Solo una discontinuidad removible se puede arreglar cambiando un único valor (1.13). Un salto o una asíntota es una ruptura real de la gráfica, sea cual sea <i>f</i>(<i>c</i>).</p>`,
    cam: cam('disc', 20.5, { az: 6 }), lit: 'discJump', look: {}, scene: 'disc',
    fig: "Tres maneras de romperse",
  },
  {
    kicker: '1.11', title: "Continuidad en un punto", sub: "tres condiciones, una ecuación",
    body: `
      <p class="lede"><i>f</i> es <b>continua en</b> <i>x</i> = <i>c</i> cuando ${t(String.raw`\lim_{x\to c} f(x) = f(c)`)}. Esa sola ecuación contiene tres condiciones, y cada una puede fallar:</p>
      <ol class="rules">
        <li><i>f</i>(<i>c</i>) está definida;</li>
        <li>${t(String.raw`\lim_{x\to c} f(x)`)} existe (los dos límites laterales coinciden);</li>
        <li>ambos son iguales.</li>
      </ol>
      <p>Aquí <i>f</i>(<i>x</i>) = <i>x</i> + 1 para <i>x</i> ≤ ${M.A11} y 3 − <i>x</i>² para <i>x</i> &gt; ${M.A11}. Revisa cada una en <i>c</i> = ${M.A11}:</p>
      <div class="eq">${T(String.raw`\begin{aligned} f(1) &= 2 \\ \lim_{x\to 1^-} (x + 1) &= 2 \\ \lim_{x\to 1^+} (3 - x^2) &= 2 \end{aligned}`)}</div>
      <p>Las tres se cumplen, así que <i>f</i> es continua en ${M.A11}, aunque tenga una esquina ahí. Continuidad significa sin rupturas, no suavidad.</p>
      <p>Las gráficas anteriores incumplen cada una una condición: los orificios de 1.6 incumplen (1), el salto de 1.3 incumple (2) y el punto fuera de lugar de 1.2 incumple (3).</p>`,
    cam: cam('cont', 15.5, { az: 8 }), lit: 'contPoint', look: {}, scene: 'cont',
    fig: "Continua en una esquina",
  },
  {
    kicker: '1.12', title: "Continuidad en un intervalo", sub: "sin cortes de un extremo al otro",
    body: `
      <p class="lede"><i>f</i> es continua en un intervalo abierto cuando es continua en cada punto de él. En un intervalo cerrado [<i>a</i>, <i>b</i>] los extremos solo necesitan un lado: ${t(String.raw`\lim_{x\to a^+} f(x) = f(a)`)} y ${t(String.raw`\lim_{x\to b^-} f(x) = f(b)`)}.</p>
      <p>Familias enteras son continuas en todos los puntos de sus dominios: polinomios, funciones racionales, raíces y potencias, seno y coseno, exponenciales y logaritmos. También lo son sus sumas, diferencias, productos, cocientes (donde el denominador no es 0) y composiciones.</p>
      <p>${t(String.raw`\sqrt{9 - x^2}`)} tiene dominio [−3, 3] y es continua en todo él; en ±3 solo existe el límite interior, y es igual al valor 0. El lápiz la dibuja de un solo trazo.</p>
      <p>${t(String.raw`r(x) = \dfrac{x + 1}{x^2 - 4}`)} es racional, así que es continua en todas partes salvo donde no está definida: en (−∞, −2), (−2, 2) y (2, ∞).</p>`,
    cam: cam('ival', 17, { az: -6 }), lit: 'ivalPen', look: {}, scene: 'ival',
    fig: "Un solo trazo de −3 a 3",
  },
  {
    kicker: '1.13', title: "Eliminación de discontinuidades", sub: "elegir el valor que cierra el hueco",
    body: `
      <p class="lede">Una discontinuidad removible se repara definiendo <i>f</i>(<i>c</i>) como el límite. Una función por partes se hace continua eligiendo sus constantes para que las partes se unan.</p>
      <p><b>Un orificio.</b> ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} se vuelve continua en 2 cuando su valor ahí se define como ${M.L10R}, el límite.</p>
      <p><b>Una constante.</b> Sea <i>f</i>(<i>x</i>) = <i>kx</i> + 1 para <i>x</i> &lt; ${M.A13} y <i>x</i>² − 1 para <i>x</i> ≥ ${M.A13}. El valor y el límite por la derecha son ${M.right13(M.A13)}; el límite por la izquierda es 2<i>k</i> + 1. La continuidad en ${M.A13} requiere que sean iguales:</p>
      <div class="eq">${T(String.raw`\begin{gathered} \lim_{x\to 2^-} (kx + 1) = f(2) \\ 2k + 1 = ${M.right13(M.A13)} \;\Rightarrow\; k = ${M.K13} \end{gathered}`)}</div>
      <p>La figura gira la recta roja que pasa por (0, 1) al cambiar <i>k</i>. Solo con <i>k</i> = ${M.K13} su extremo abierto cae sobre el punto relleno. Cualquier otra <i>k</i> deja un salto.</p>
      <p>Con dos constantes desconocidas y dos puntos de ruptura, escribe una ecuación así en cada punto y resuélvelas juntas.</p>`,
    cam: cam('fix', 15.5, { az: 8 }), lit: 'fixLeft', look: {}, scene: 'fix',
    fig: "Girando k hasta que las partes se unan",
  },
  {
    kicker: '1.14', title: "Límites infinitos", sub: "asíntotas verticales",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = \infty`)} significa que <i>f</i>(<i>x</i>) crece más allá de cualquier cota cuando <i>x</i> → <i>c</i>. El límite sigue sin existir como número; el ∞ indica cómo falla.</p>
      <p>La recta <i>x</i> = <i>c</i> es una <b>asíntota vertical</b> cuando alguno de los límites laterales en <i>c</i> es ∞ o −∞.</p>
      <p>Para ${t(String.raw`\dfrac{x + 1}{x - 2}`)} en <i>x</i> = ${M.A14}, la sustitución da 3/0: el numerador tiende a 3 y el denominador a 0. El signo del denominador decide la dirección:</p>
      <table class="data">
        <tr><th><i>x</i></th><td>1.99</td><td>1.999</td><td>2.001</td><td>2.01</td></tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row([1.99, 1.999, 2.001, 2.01], M.r14, 0)}</tr>
      </table>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 2^-} \frac{x + 1}{x - 2} &= -\infty \\ \lim_{x \to 2^+} \frac{x + 1}{x - 2} &= \infty \end{aligned}`)}</div>
      <p>En una función racional, un cero del denominador que no se cancela da una asíntota vertical; uno que se cancela con el numerador da un orificio (1.10).</p>`,
    cam: cam('vert', 19.5, { az: -6 }), lit: 'vertAsym', look: {}, scene: 'vert',
    fig: "Una asíntota vertical en x = 2",
  },
  {
    kicker: '1.15', title: "Límites al infinito", sub: "asíntotas horizontales y razones de crecimiento",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to\infty} f(x) = L`)} significa que <i>f</i>(<i>x</i>) se acerca a <i>L</i> tanto como quieras cuando <i>x</i> es suficientemente grande. Entonces <i>y</i> = <i>L</i> es una <b>asíntota horizontal</b>. Lo mismo vale para <i>x</i> → −∞.</p>
      <p>En una función racional, divide numerador y denominador entre la mayor potencia de <i>x</i> del denominador:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x\to\pm\infty} \frac{3x^2 + 4x}{x^2 + 1} &= \lim_{x\to\pm\infty} \frac{3 + 4/x}{1 + 1/x^2} \\ &= ${M.HA15} \end{aligned}`)}</div>
      <p>Grado del numerador menor: el límite es 0. Iguales: el cociente de los coeficientes principales. Mayor: no hay asíntota horizontal. La gráfica puede cruzar su asíntota (esta lo hace, en <i>x</i> = ${M.CROSS15}); una asíntota describe solo los extremos lejanos: <i>f</i>(20) = ${f(M.f15(20), 3)}, <i>f</i>(−20) = ${f(M.f15(-20), 3)}.</p>
      <p><b>Rapidez de crecimiento.</b> Cuando <i>x</i> → ∞, toda exponencial <i>b</i><sup><i>x</i></sup> (<i>b</i> &gt; 1) crece más rápido que toda potencia <i>x</i><sup><i>p</i></sup>, que a su vez crece más rápido que ln <i>x</i>. Así, ${t(String.raw`\lim_{x\to\infty} x^3/e^x = 0`)} y ${t(String.raw`\lim_{x\to\infty} \ln x / \sqrt{x} = 0`)}.</p>`,
    cam: cam('horiz', 25, { az: 6 }), lit: 'horizAsym', look: {}, scene: 'horiz',
    fig: "Estabilizándose en y = 3",
  },
  {
    kicker: '1.16', title: "El teorema del valor intermedio", sub: "una gráfica continua no puede saltarse un valor",
    body: `
      <p class="lede">Si <i>f</i> es continua en [<i>a</i>, <i>b</i>] y <i>N</i> es cualquier número entre <i>f</i>(<i>a</i>) y <i>f</i>(<i>b</i>), entonces <i>f</i>(<i>c</i>) = <i>N</i> para al menos una <i>c</i> en (<i>a</i>, <i>b</i>).</p>
      <p>Una gráfica continua no puede pasar de una altura a otra sin pasar por todas las alturas intermedias. El nivel rojo <i>N</i> se desplaza entre ${M.FA16} y ${M.FB16}; esté donde esté, la curva lo cruza.</p>
      <p><b>Ejemplo.</b> ¿${t("x^3 - x - 1 = 0")} tiene una solución en (1, 2)? Sea ${t("f(x) = x^3 - x - 1")}.</p>
      <ul class="rules">
        <li><i>f</i> es un polinomio, así que es continua en [1, 2].</li>
        <li><i>f</i>(1) = ${M.FA16} &lt; 0 y <i>f</i>(2) = ${M.FB16} &gt; 0.</li>
        <li>0 está entre ambos, así que por el TVI hay una <i>c</i> en (1, 2) con <i>f</i>(<i>c</i>) = 0.</li>
      </ul>
      <p>(Es <i>c</i> ≈ ${f(M.ROOT16, 4)}.) El teorema dice que existe una solución, no dónde está ni cuántas hay. Y la continuidad es esencial: 1/<i>x</i> va de −1 en <i>x</i> = −1 a 1 en <i>x</i> = 1, pero nunca vale 0.</p>`,
    cam: cam('ivt', 15.5, { az: -8 }), lit: 'ivtLevel', look: {}, scene: 'ivt',
    fig: "Se cruza cada nivel intermedio",
  },
];

const g = (x, n = 3) => f(x, n);
const h = (s, h0 = 1.5) => M.gap(s.t, h0);
export const PLATES = {
  // opener
  sincCurve: { text: "La gráfica de sin x / x, con x en radianes. Es par, así que los dos lados son simétricos, y sus ondulaciones se reducen como 1/x al alejarse del centro.", facts: () => [["en x = π", '0'], ["cuando x → ±∞", '→ 0']] },
  sincHole: { text: "En x = 0 la fórmula es 0/0: sin valor. El orificio está a la altura a la que se acerca la gráfica, 1.", facts: () => [['f(0)', 'undefined'], ['limit', '1']] },
  sincPts: { text: "Un punto se acerca desde la izquierda y otro desde la derecha. Sus alturas, llevadas al eje y por las rectas grises, se acercan juntas a 1.", facts: s => [['x', `±${g(h(s, M.OPEN.h0), 4)}`], ["sen x / x", g(M.sinc(h(s, M.OPEN.h0)), 4)]] },
  // 1.1
  parab: { text: "y = x². Su inclinación cambia de punto a punto, así que ninguna pendiente única la describe.", facts: () => [["en x = 1", "y = 1"]] },
  instant: { text: "El punto P = (1, 1). Una razón de cambio necesita un cambio, y un solo punto no muestra ninguno. El límite de las pendientes de las secantes se lo da.", facts: () => [['P', '(1, 1)'], ["pendiente ahí", `${M.TAN1}`]] },
  secLine: { text: "La secante que pasa por P y Q = (1 + h, (1 + h)²). Su pendiente, 2 + h, es la razón de cambio promedio en [1, 1 + h]. Al deslizarse Q hacia P, h → 0 y la pendiente → 2.", facts: s => [['h', g(h(s, M.H1))], ['slope', g(M.secant(h(s, M.H1)))]] },
  tanLine: { text: "La tangente en P, y = 2x − 1: la recta en la que se convierten las secantes. Su pendiente es la razón de cambio instantánea.", facts: () => [['slope', `${M.TAN1}`], ['equation', "y = 2x − 1"]] },
  // 1.2
  limCurve: { text: "(x² − 1)/(x − 1) = (x − 1)(x + 1)/(x − 1) = x + 1 para todo x excepto 1.", facts: () => [['equals', "x + 1, x ≠ 1"]] },
  limHole: { text: "El punto (1, 2) falta en la curva, pero es hacia donde se dirige la curva desde ambos lados. Esa altura es el límite.", facts: () => [['limit', `${M.L2}`]] },
  limValue: { text: "A f(1) se le asignó el valor 3, fuera de la curva. No cambia el límite en absoluto: el límite solo considera x ≠ 1.", facts: () => [['f(1)', `${M.F2_AT}`], ['limit', `${M.L2}`]] },
  limPts: { text: "Entradas a cada lado de 1, que se acercan. Sus salidas se acercan a 2, nunca a f(1) = 3.", facts: s => [['left', `f(${g(1 - h(s))}) = ${g(M.f2(1 - h(s)))}`], ['right', `f(${g(1 + h(s))}) = ${g(M.f2(1 + h(s)))}`]] },
  // 1.3
  oneLeft: { text: "Para x < 2, g(x) = x²/2 + 1. Tiende a 2²/2 + 1 = 3, que muestra el círculo abierto: 3 se alcanza por aproximación, no se toma.", facts: () => [["x → 2⁻", `${M.LEFT3}`]] },
  oneRight: { text: "Para x ≥ 2, g(x) = x − 1, que incluye al propio x = 2: el punto relleno, g(2) = 1.", facts: () => [["x → 2⁺", `${M.RIGHT3}`], ['g(2)', `${M.RIGHT3}`]] },
  fromLeft: { text: "Viniendo por la izquierda, las alturas se acercan a 3. Ese es el límite por la izquierda.", facts: s => [['x', g(M.A3 - h(s, 1.8))], ['g(x)', g(M.g3(M.A3 - h(s, 1.8)))]] },
  fromRight: { text: "Viniendo por la derecha, las alturas se acercan a 1. Los dos lados no coinciden, así que el límite bilateral no existe.", facts: s => [['x', g(M.A3 + h(s, 1.8))], ['g(x)', g(M.g3(M.A3 + h(s, 1.8)))]] },
  // 1.4
  tabCurve: { text: "(1 + x)^(1/x), definida para x > −1 excepto en 0. Muy a la izquierda se dispara hacia arriba; a la derecha sube lentamente.", facts: () => [['f(1)', '2'], ['f(−0.5)', '4']] },
  tabHole: { text: "El punto que falta está a la altura e = 2.71828…, la base del logaritmo natural. Este límite es una manera de definir e.", facts: () => [['limit', Math.E.toFixed(5)]] },
  tabPts: { text: "Cada posición es una fila de la tabla. Por la izquierda los valores bajan hacia e; por la derecha suben hacia él.", facts: s => [['left', `f(${g(-h(s, M.H4), 4)}) = ${g(M.e4(-h(s, M.H4)), 4)}`], ['right', `f(${g(h(s, M.H4), 4)}) = ${g(M.e4(h(s, M.H4)), 4)}`]] },
  // 1.5
  propF: { text: "f(x) = x²/2, un polinomio: su límite en 2 es f(2) = 2.", facts: s => [['f(x)', g(M.f5(M.C5 - h(s, 1.8)))], ['limit', `${M.LF5}`]] },
  propG: { text: "g(x) = 3 − x: su límite en 2 es g(2) = 1.", facts: s => [['g(x)', g(M.g5(M.C5 - h(s, 1.8)))], ['limit', `${M.LG5}`]] },
  propSum: { text: "Suma las dos alturas en cada x y obtienes la curva roja. Su límite es la suma de los límites, 2 + 1 = 3.", facts: s => { const x = M.C5 - h(s, 1.8); return [["f + g", g(M.f5(x) + M.g5(x))], ['f·g', g(M.f5(x) * M.g5(x))], ['f/g', g(M.f5(x) / M.g5(x))]]; } },
  // 1.6
  facCurve: { text: "x² + x − 6 = (x − 2)(x + 3). Cancela x − 2 (se permite, pues x ≠ 2) y lo que queda es la recta x + 3, con un orificio en (2, 5).", facts: s => [['x', g(M.A6F - h(s))], ['value', g(M.fac6(M.A6F - h(s)))], ['limit', `${M.L6F}`]] },
  ratCurve: { text: "Multiplica por (√x + 2)/(√x + 2): el denominador queda x − 4, que se cancela. Lo que queda es √x + 2, con un orificio en (4, 4).", facts: s => [['x', g(M.A6R - h(s, 3))], ['value', g(M.rat6(M.A6R - h(s, 3)))], ['limit', `${M.L6R}`]] },
  // 1.7
  pickSub: { text: "x² + 1 es un polinomio: sustituye, 1² + 1 = 2, y listo.", facts: () => [['substitution', '2'], ['limit', '2']] },
  pickZero: { text: "(x² − 1)/(x − 1) da 0/0 en x = 1. Factoriza: (x − 1)(x + 1)/(x − 1) = x + 1 → 2.", facts: () => [['substitution', '0/0'], ['limit', '2']] },
  pickInf: { text: "1/(x − 1)² da 1/0. El denominador es un cuadrado, positivo a ambos lados, así que la función crece a +∞ desde ambos lados. No hay límite finito.", facts: s => [['f(1 ± h)', g(M.inf7(1 - h(s, 1.2)), 1)], ['limit', "∞ (no existe)"]] },
  // 1.8
  sqzWig: { text: "x² sin(1/x) oscila infinitas veces cerca de 0, pero sus oscilaciones están acotadas por x². Definida como 0 en x = 0, es incluso continua ahí.", facts: s => [['x', g(h(s, 0.9), 4)], ["x² sen(1/x)", g(M.wig8(h(s, 0.9)), 5)]] },
  sqzBounds: { text: "y = x² y y = −x². Como −1 ≤ sin(1/x) ≤ 1, la oscilación queda entre ambas, y las dos tienden a 0.", facts: s => [['±x²', `±${g(h(s, 0.9) ** 2, 5)}`]] },
  sqzSinc: { text: "sin x / x, no definida en 0. Está entre cos x y 1 cerca de 0, así que su límite es 1.", facts: s => [['x', g(h(s, 2.8), 4)], ["sen x / x", g(M.sinc8(h(s, 2.8)), 5)]] },
  sqzCos: { text: "Las cotas cos x y 1. Para 0 < |x| < π/2, las áreas de dos triángulos y de un sector del círculo unitario dan cos x ≤ sin x / x ≤ 1.", facts: s => [["cos x", g(Math.cos(h(s, 2.8)), 5)], ['upper', '1']] },
  sqzSlice: { text: "Un corte vertical en x. Sobre él, la curva de en medio queda atrapada entre las dos cotas. Conforme el corte se acerca a 0, las cotas se cierran y la curva de en medio no tiene a dónde más ir.", facts: s => [["rebanada superior x", g(h(s, 0.9), 4)], ["rebanada inferior x", g(h(s, 2.8), 4)]] },
  // 1.9
  repCurve: { text: "sin 3x / x. Es par y tiende a 3 en x = 0, donde no está definida.", facts: () => [['limit', `${M.K9}`]] },
  repTable: { text: "Los puntos azules son filas de la tabla. Se acercan al orificio por ambos lados; los más cercanos están más próximos a 3.", facts: () => [1, 0.5, 0.25].map(x => [`x = ±${x}`, g(M.s9(x), 4)]) },
  repPts: { text: "Entradas que se acercan por ambos lados. Sus salidas coinciden con el álgebra: 3 · (sin 3x)/(3x) → 3.", facts: s => [['x', `±${g(h(s, 2.2), 4)}`], ['f(x)', g(M.s9(h(s, 2.2)), 4)]] },
  // 1.10
  discRem: { text: "Un orificio en (2, 3): el límite existe (3), pero la función no está definida ahí. Define f(2) = 3 y la discontinuidad desaparece.", facts: () => [['limit', `${M.L10R}`], ['f(2)', 'undefined']] },
  discJump: { text: "Por la izquierda la gráfica tiende a 2; por la derecha, y en x = 1, está en −1. Ambos límites laterales existen, pero son distintos.", facts: () => [["x → 1⁻", '2'], ["x → 1⁺", '−1'], ['f(1)', '−1']] },
  discInf: { text: "1/(x − 1): el denominador → 0 mientras el numerador sigue en 1. Negativa a la izquierda, positiva a la derecha.", facts: s => [["x → 1⁻", '−∞'], ["x → 1⁺", '+∞'], ['f(1 + h)', g(M.inf10(1 + h(s, 1.4)), 1)]] },
  // 1.11
  contCurve: { text: "Dos fórmulas unidas en x = 1. Coinciden en la misma altura, así que el lápiz nunca se levanta, aunque la dirección cambia bruscamente.", facts: () => [['left', "x + 1"], ['right', "3 − x²"]] },
  contPoint: { text: "f(1) = 1 + 1 = 2, y ambos límites laterales son 2. Se cumplen las tres condiciones.", facts: () => [['f(1)', '2'], ['limit', '2'], ['continuous', 'yes']] },
  contPts: { text: "Los puntos que se acercan por cada lado, sobre fórmulas distintas, llegan a la misma altura, 2.", facts: s => [['left', g(M.c11(M.A11 - h(s, 1.6)))], ['right', g(M.c11(M.A11 + h(s, 1.6)))]] },
  // 1.12
  ivalGraph: { text: "La mitad superior de la circunferencia x² + y² = 9. Su dominio es [−3, 3]: fuera de él, 9 − x² es negativo.", facts: () => [['domain', '[−3, 3]'], ['top', '(0, 3)']] },
  ivalPen: { text: "El lápiz traza toda la gráfica de x = −3 a x = 3 sin levantarse: es continua en el intervalo cerrado.", facts: s => [['x', g(M.pen12(s.t))], ['y', g(M.semi(M.pen12(s.t)))]] },
  ivalEnds: { text: "En x = −3 solo existe el límite por la derecha, y en x = 3 solo el de la izquierda. Cada uno es igual al valor 0, que es todo lo que la continuidad en [−3, 3] pide ahí.", facts: () => [['f(±3)', '0']] },
  // 1.13
  fixLeft: { text: "La recta y = kx + 1 siempre pasa por (0, 1); k la hace girar. Su extremo abierto en x = 2 está a la altura 2k + 1.", facts: s => { const k = M.k13(s.clock); return [['k', g(k)], ["2k + 1", g(2 * k + 1)]]; } },
  fixRight: { text: "x² − 1 desde x = 2 en adelante, incluido x = 2: f(2) = 3. El tramo izquierdo debe llegar a 3.", facts: () => [['f(2)', '3'], ["necesita k", `${M.K13}`]] },
  // 1.14
  vertCurve: { text: "(x + 1)/(x − 2): dos ramas, separadas en x = 2.", facts: s => [['f(2 − h)', g(M.r14(2 - h(s, 2.5)), 1)], ['f(2 + h)', g(M.r14(2 + h(s, 2.5)), 1)]] },
  vertAsym: { text: "La recta x = 2. El numerador (3) se mantiene mientras el denominador se reduce a 0, así que la salida crece sin cota: hacia abajo a la izquierda, hacia arriba a la derecha.", facts: () => [["x → 2⁻", '−∞'], ["x → 2⁺", '+∞']] },
  vertHA: { text: "La recta y = 1: cuando x → ±∞, el cociente de los términos principales es x/x = 1. Su historia continúa en la siguiente página.", facts: () => [["x → ±∞", '1']] },
  vertPts: { text: "Puntos que se acercan a x = 2. El rojo se hunde, el azul sube, ambos fuera del cuadro.", facts: s => [['left', g(M.r14(2 - h(s, 2.5)), 1)], ['right', g(M.r14(2 + h(s, 2.5)), 1)]] },
  // 1.15
  horizCurve: { text: "(3x² + 4x)/(x² + 1). Tiene un máximo en (2, 4), un mínimo en (−0.5, −1), cruza y = 3 en x = 0.75 y se aplana hacia 3 en ambos sentidos.", facts: () => [['max', '(2, 4)'], ['min', '(−0.5, −1)']] },
  horizAsym: { text: "La recta y = 3, el cociente de los coeficientes principales 3x²/x². La gráfica está por encima de ella muy a la derecha y por debajo muy a la izquierda.", facts: s => { const x = M.far15(s.t); return [["f(x) − 3", g(M.f15(x) - 3, 4)], ["f(−x) − 3", g(M.f15(-x) - 3, 4)]]; } },
  horizPts: { text: "Puntos que se alejan hacia la izquierda y la derecha. Mientras más lejos van, más cerca están de y = 3.", facts: s => { const x = Math.min(M.far15(s.t), 19.9); return [['x', `±${g(x, 2)}`], ['f(x)', g(M.f15(x))], ['f(−x)', g(M.f15(-x))]]; } },
  // 1.16
  ivtCurve: { text: "x³ − x − 1, un polinomio, por lo que es continua en todas partes y, en particular, en [1, 2].", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtEnds: { text: "Los valores en los extremos de [1, 2]: −1 y 5. Cada N entre ellos se alcanza en algún punto de (1, 2).", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtLevel: { text: "La recta roja y = N y el punto donde la curva la cruza, x = c. Conforme N se mueve entre −1 y 5, c recorre (1, 2), pero siempre existe.", facts: s => { const N = M.N16(s.clock), c = M.c16(N); return [['N', g(N)], ['c', g(c, 4)], ['f(c)', g(M.f16(c))]]; } },
};
