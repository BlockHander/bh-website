// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => (x < 0 ? '−' : '') + +Math.abs(x).toFixed(n);     // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const tr = (head, xs, fn) => `<tr><th>${head}</th>${xs.map(x => `<td>${fn(x)}</td>`).join('')}</tr>`;

const [k2, k5] = M.SEQ_K, [j1, j4] = M.GEO_K;
const ln = Math.log, L = M.LIN6, X = M.EXP6;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Funciones exponenciales y logarítmicas", sub: "crecer multiplicando",
    body: `
      <p class="lede">Algunas cantidades crecen sumando la misma cantidad en cada paso. Otras crecen <b>multiplicando</b> por el mismo factor. El segundo tipo empieza lento y luego supera a cualquier recta.</p>
      <p>La curva azul es ${tex.inline("y = 2^x")}: cada paso de 1 hacia la derecha duplica la altura, de ${g(M.exp2(-2))} en <i>x</i> = −2 a ${M.exp2(3)} en <i>x</i> = 3. La curva roja la deshace. ${tex.inline(String.raw`y = \log_2 x`)} pregunta qué potencia de 2 da <i>x</i>, así que convierte ${M.exp2(3)} otra vez en 3.</p>
      <div class="eq">${tex(String.raw`2^3 = 8 \iff \log_2 8 = 3`)}</div>
      <p>Las dos curvas son imágenes especulares respecto a la recta discontinua ${tex.inline("y = x")}: el punto (<i>x</i>, 2<sup><i>x</i></sup>) de una es (2<sup><i>x</i></sup>, <i>x</i>) en la otra.</p>
      <p>Este capítulo va de las sucesiones a las funciones exponenciales y sus modelos, y luego, pasando por la composición y las inversas, llega a los logaritmos, las ecuaciones que resuelven y las gráficas semilogarítmicas que convierten datos exponenciales en una recta. Es la Unidad 2 de AP Precalculus.</p>`,
    cam: cam('open', 17, { az: -10, el: 5, dx: 0.4 }), lit: 'openPair', look: {}, scene: 'open',
    fig: "2ˣ y log₂ x, reflejadas",
  },
  {
    kicker: '2.1', title: "Sucesiones aritméticas y geométricas", sub: "sumar o multiplicar",
    body: `
      <p class="lede">Una <b>sucesión</b> es una función cuyas entradas son los números enteros <i>n</i>. En una sucesión <b>aritmética</b> cada término suma la misma <b>diferencia común</b> <i>d</i>; en una sucesión <b>geométrica</b> cada término se multiplica por la misma <b>razón común</b> <i>r</i>.</p>
      <div class="eq">${tex(String.raw`a_n = a_0 + dn \qquad\qquad g_n = g_0\, r^n`)}</div>
      <p>Los puntos azules son ${tex.inline(`a_n = ${M.A0} + ${M.D}n`)} y los rojos ${tex.inline(`g_n = ${M.G0}(${M.R})^n`)}. Ambas empiezan en ${M.A0}. La aritmética sube ${M.D} en cada paso; la geométrica sube más cada vez, y para <i>n</i> = ${M.NSEQ} ya va adelante.</p>
      <table class="data">
        ${tr("<i>n</i>", [...Array(M.NSEQ + 1).keys()], n => n)}
        ${tr("<i>a<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => M.arith(n))}
        ${tr("<i>g<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => g(M.geom(n), 2))}
      </table>
      <p>Cualquier término conocido puede servir como punto de partida: ${tex.inline("a_n = a_k + d(n - k)")} y ${tex.inline("g_n = g_k\\, r^{\\,n-k}")}. <b>Ejemplo.</b> Si ${tex.inline(`a_${k2} = ${M.arith(k2)}`)} y ${tex.inline(`a_${k5} = ${M.arith(k5)}`)}, la diferencia es ${tex.inline(String.raw`d = \frac{${M.arith(k5)} - ${M.arith(k2)}}{${k5} - ${k2}} = ${M.D}`)}. Si ${tex.inline(`g_${j1} = ${M.geom(j1)}`)} y ${tex.inline(`g_${j4} = ${g(M.geom(j4))}`)}, entonces ${tex.inline(`r^${j4 - j1} = ${g(M.geom(j4) / M.geom(j1))}`)}, así que <i>r</i> = ${M.R}.</p>
      <p>Los mismos dos patrones, para cualquier entrada real en lugar de pasos enteros, son las funciones lineales y exponenciales.</p>`,
    cam: cam('seq', 14.5, { az: -8 }), lit: 'seqStep', look: {}, scene: 'seq',
    fig: "Suma 3, o multiplica por 1.5",
  },
  {
    kicker: '2.2', title: "Cambio lineal y exponencial", sub: "pasos iguales de entrada, diferencias iguales o razones iguales de salida",
    body: `
      <p class="lede">En intervalos de entrada de la misma longitud, una función <b>lineal</b> cambia en <b>diferencias</b> iguales; una función <b>exponencial</b> cambia en <b>razones</b> iguales. El cambio lineal es aditivo; el exponencial, multiplicativo.</p>
      <p>Desliza la ventana [<i>x</i>, <i>x</i> + ${M.DX}] a lo largo de ambas curvas. En ${tex.inline(`f(x) = ${M.A0} + ${M.D}x`)} el aumento es siempre ${M.D}. En ${tex.inline(`g(x) = ${M.G0}(${M.R})^x`)} el aumento crece, pero la razón entre las dos alturas es siempre ${M.R}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} f(x + 1) - f(x) = ${M.D} \\ \frac{g(x + 1)}{g(x)} = ${M.R} \end{gathered}`)}</div>
      <p>Las formas dicen lo mismo. ${tex.inline("f(x) = b + mx")} empieza en <i>b</i> y suma <i>m</i> por unidad; ${tex.inline("g(x) = a r^x")} empieza en <i>a</i> y multiplica por <i>r</i> por unidad. Las sucesiones aritméticas son funciones lineales sobre los números enteros, y las geométricas, exponenciales.</p>
      <p>En un intervalo de longitud 2, la función lineal suma ${2 * M.D}, el doble de ${M.D}, mientras que la exponencial multiplica por ${tex.inline(`${M.R}^2 = ${g(M.R ** 2)}`)}. Dados dos puntos, un modelo lineal es ${tex.inline('f(x) = y_i + m(x - x_i)')} y uno exponencial es ${tex.inline("g(x) = y_i\\, r^{\\,x - x_i}")}.</p>`,
    cam: cam('lin', 14.5, { az: 8 }), lit: 'linWin', look: {}, scene: 'lin',
    fig: "Una diferencia de 3, una razón de 1.5",
  },
  {
    kicker: '2.3', title: "Funciones exponenciales", sub: "a·bˣ, y lo que decide b",
    body: `
      <p class="lede">Una <b>función exponencial</b> tiene la forma ${tex.inline("f(x) = a b^x")} con valor inicial <i>a</i> ≠ 0 y base <i>b</i> &gt; 0, <i>b</i> ≠ 1. Su gráfica pasa por (0, <i>a</i>).</p>
      <p>La curva roja es ${tex.inline("y = b^x")} mientras <i>b</i> baja de 2, pasa por 1 y llega a ${tex.inline(String.raw`\tfrac{1}{2}`)}, y luego regresa. Para <i>a</i> &gt; 0:</p>
      <ul class="rules">
        <li><i>b</i> &gt; 1: <b>crecimiento exponencial</b>, siempre creciente; ${tex.inline(String.raw`f(x) \to \infty`)} cuando ${tex.inline(String.raw`x \to \infty`)} y ${tex.inline(String.raw`f(x) \to 0`)} cuando ${tex.inline(String.raw`x \to -\infty`)}.</li>
        <li>0 &lt; <i>b</i> &lt; 1: <b>decaimiento exponencial</b>, siempre decreciente; el comportamiento en los extremos se invierte.</li>
        <li>Dominio: todos los números reales. Rango: <i>y</i> &gt; 0. La recta <i>y</i> = 0 es una asíntota horizontal.</li>
        <li>Siempre cóncava hacia arriba, sin extremos ni puntos de inflexión.</li>
      </ul>
      <p>Con <i>b</i> = 1 la curva es la recta horizontal <i>y</i> = 1, y por eso se excluye el 1 como base. Si <i>a</i> &lt; 0, la gráfica se voltea debajo del eje y su concavidad se invierte.</p>
      <p><b>Ejemplo.</b> ${tex.inline(`f(x) = ${M.EX3.a}\\left(\\tfrac{1}{2}\\right)^x`)} empieza en ${M.EX3.a} y se reduce a la mitad con cada unidad: ${tex.inline(`f(${M.EX3.x}) = ${M.EX3.a} \\cdot \\tfrac{1}{4} = ${g(M.EX3.a * M.EX3.b ** M.EX3.x)}`)}. Al crecer <i>x</i> se acerca a 0 pero nunca lo alcanza.</p>`,
    cam: cam('exp', 14, { az: -8 }), lit: 'expLive', look: {}, scene: 'exp',
    fig: "bˣ cuando b pasa por 1",
  },
  {
    kicker: '2.4', title: "Manipulación de exponenciales", sub: "un desplazamiento es un estiramiento",
    body: `
      <p class="lede">Las leyes de los exponentes reescriben una función exponencial en formas equivalentes, y cada forma muestra algo distinto de la gráfica.</p>
      <table class="data">
        <tr><th>producto</th><td>${tex.inline("b^m b^n = b^{m+n}")}</td></tr>
        <tr><th>potencia</th><td>${tex.inline("(b^m)^n = b^{mn}")}</td></tr>
        <tr><th>exponente negativo</th><td>${tex.inline(String.raw`b^{-n} = \dfrac{1}{b^n}`)}</td></tr>
        <tr><th>exponente racional</th><td>${tex.inline(String.raw`b^{1/k} = \sqrt[k]{b}`)}</td></tr>
      </table>
      <p>Por la ley del producto, ${tex.inline("2^{x+k} = 2^k \\cdot 2^x")}. Así que desplazar ${tex.inline("y = 2^x")} a la izquierda <i>k</i> unidades (azul) da exactamente la misma curva que estirarla verticalmente por un factor ${tex.inline('2^k')} (roja). La figura barre <i>k</i> de 0 a 2: el punto (${M.X4}, ${2 ** M.X4}) se desliza a la izquierda hasta (${M.X4} − <i>k</i>, ${2 ** M.X4}) y sube hasta (${M.X4}, ${tex.inline('2^{1+k}')}), y ambos caen sobre la curva roja.</p>
      <div class="eq">${tex(String.raw`2^{x+${M.SHIFT4}} = 2^${M.SHIFT4} \cdot 2^x = ${2 ** M.SHIFT4} \cdot 2^x`)}</div>
      <p>Una traslación horizontal de una exponencial es siempre una dilatación vertical. Las otras leyes dan más: ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^x = 2^{-x}`)} es una reflexión de ${tex.inline('2^x')} respecto al eje <i>y</i>, y ${tex.inline("8^{x/3} = (8^{1/3})^x = 2^x")}. Toda exponencial se puede escribir con cualquier base positiva distinta de 1, incluida la base natural <i>e</i> ≈ ${f(Math.E, 4)}.</p>`,
    cam: cam('shift', 14, { az: 8 }), lit: 'shiftMoves', look: {}, scene: 'shift',
    fig: "A la izquierda k unidades, o hacia arriba por un factor 2ᵏ",
  },
  {
    kicker: '2.5', title: "Modelos exponenciales", sub: "un cambio porcentual constante",
    body: `
      <p class="lede">Un modelo exponencial se ajusta a una cantidad que cambia en la misma <b>proporción</b> en tiempos iguales: una población, una inversión, una muestra radiactiva.</p>
      <p>El carbono-14 tiene una <b>vida media</b> de ${M.HALF.toLocaleString('en-US')} años: cada ${M.HALF.toLocaleString('en-US')} años, se desintegra la mitad de lo que queda. Con <i>t</i> en años, el porcentaje restante es</p>
      <div class="eq">${tex(String.raw`C(t) = ${M.C0}\left(\tfrac{1}{2}\right)^{t/${M.HALF}}`)}</div>
      <p>Reescribir por unidad da el factor anual: ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^{1/${M.HALF}} \approx ${f(0.5 ** (1 / M.HALF), 6)}`)}. Una muestra con ${M.LEFT5}% restante tiene unos ${Math.round(M.AGE5).toLocaleString('en-US')} años, entre una y dos vidas medias (en 2.13 se muestra cómo despejar <i>t</i>).</p>
      <p>Otras formas surgen del contexto:</p>
      <ul class="rules">
        <li><b>Tasa porcentual</b> <i>r</i>: ${tex.inline("f(t) = a(1 + r)^t")} (crecimiento) o ${tex.inline("a(1 - r)^t")} (decaimiento).</li>
        <li><b>Capitalización</b> <i>n</i> veces al año: $${M.P5.toLocaleString('en-US')} al ${M.RATE5 * 100}% mensual durante ${M.YRS5} años es ${tex.inline(String.raw`${M.P5}\left(1 + \tfrac{${M.RATE5}}{${M.NPER5}}\right)^{${M.NPER5 * M.YRS5}} \approx ${f(M.MONTHLY5)}`)}; con capitalización continua, ${tex.inline(String.raw`${M.P5}e^{${M.RATE5}(${M.YRS5})} \approx ${f(M.CONT5)}`)}.</li>
        <li><b>Dos puntos</b> determinan un modelo ${tex.inline("y = y_i\\, b^{\\,x - x_i}")}. Un pueblo hipotético de ${M.TWO5[0][1].toLocaleString('en-US')} habitantes que llega a ${M.TWO5[1][1].toLocaleString('en-US')} en ${M.TWO5[1][0]} años tiene ${tex.inline(String.raw`b = \left(\tfrac{${M.TWO5[1][1]}}{${M.TWO5[0][1]}}\right)^{1/${M.TWO5[1][0]}} \approx ${f(M.B5, 4)}`)}: un crecimiento de ${f((M.B5 - 1) * 100)}% al año.</li>
        <li><b>Datos</b>: la regresión exponencial en una calculadora encuentra las <i>a</i> y <i>b</i> que mejor se ajustan a un diagrama de dispersión.</li>
      </ul>
      <p>Un modelo vale lo que valgan sus supuestos: puede dejar de ajustarse fuera de los datos, o cuando se alcanza un límite real (alimento, espacio).</p>`,
    cam: cam('decay', 17, { az: -8 }), lit: 'decayHalves', look: {}, scene: 'decay',
    fig: "Carbono-14, se reduce a la mitad cada 5730 años",
  },
  {
    kicker: '2.6', title: "Elegir un modelo: residuos", sub: "lo que el modelo no captó",
    body: `
      <p class="lede">Un <b>residuo</b> es el valor real menos el valor que predice el modelo. Un modelo es adecuado cuando su <b>gráfica de residuos</b> no muestra ningún patrón.</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>Los conteos son hipotéticos: un cultivo de bacterias contado cada hora. Se ajustan dos modelos: la recta de mínimos cuadrados ${tex.inline(`\\hat y = ${f(L.a)} + ${f(L.b)}x`)} (azul) y la exponencial ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)} (roja).</p>
      <table class="data">
        ${tr('hour', M.HOURS, x => x)}
        ${tr('count', M.COUNTS, y => y)}
        ${tr("residuo lineal", M.RES_LIN, r => f(r, 0))}
        ${tr("residuo exponencial", M.RES_EXP, r => f(r, 0))}
      </table>
      <p>Los residuos de la recta son positivos, negativos y luego otra vez positivos: una forma de U, señal de una curvatura que la recta no puede seguir. Los residuos de la exponencial se reparten por encima y por debajo de 0 sin ningún patrón, así que el modelo exponencial es la mejor opción.</p>
      <p>El signo se lee directamente: un residuo positivo significa que el modelo <b>subestima</b> ahí; uno negativo, que <b>sobrestima</b>. En la hora 3 la recta predice ${f(M.linHat(3), 0)} frente a un valor real de ${M.COUNTS[3]}, una sobrestimación de ${f(-M.RES_LIN[3], 0)}.</p>`,
    cam: cam('resid', 16.5, { az: 6, dy: 0.7 }), lit: 'residPlotExp', look: {}, scene: 'resid',
    fig: "Dos modelos, dos gráficas de residuos",
  },
  {
    kicker: '2.7', title: "Composición de funciones", sub: "la salida de una función es la entrada de la siguiente",
    body: `
      <p class="lede">La <b>composición</b> ${tex.inline('f(g(x))')}, que también se escribe ${tex.inline(String.raw`(f \circ g)(x)`)}, aplica primero <i>g</i> y luego <i>f</i> al resultado.</p>
      <p>Aquí ${tex.inline("g(x) = x - 1")} y ${tex.inline("f(x) = 2^x")}. Sigue los puntos hacia abajo: <i>x</i> en la recta de arriba, luego <i>g</i>(<i>x</i>), uno menos, y después 2 elevado a esa potencia.</p>
      <div class="eq">${tex(String.raw`x = ${M.X7} \;\xrightarrow{\;g\;}\; ${M.g7(M.X7)} \;\xrightarrow{\;f\;}\; 2^{${M.g7(M.X7)}} = ${M.f7(M.g7(M.X7))}`)}</div>
      <p>Así que ${tex.inline("f(g(x)) = 2^{x-1}")}. El otro orden es una función distinta: ${tex.inline("g(f(x)) = 2^x - 1")}, y ${tex.inline(`g(f(${M.X7})) = ${M.g7(M.f7(M.X7))}`)}, no ${M.f7(M.g7(M.X7))}. En general ${tex.inline(String.raw`f(g(x)) \ne g(f(x))`)}.</p>
      <ul class="rules">
        <li>El dominio de ${tex.inline('f(g(x))')} son las entradas de <i>g</i> cuyas salidas están en el dominio de <i>f</i>.</li>
        <li>La <b>función identidad</b> ${tex.inline("I(x) = x")} no cambia nada: ${tex.inline('f(I(x)) = I(f(x)) = f(x)')}.</li>
        <li>Las transformaciones son composiciones: ${tex.inline('f(x - 1)')} compone <i>f</i> con un desplazamiento aditivo de la entrada, ${tex.inline('3f(x)')} compone una multiplicación por 3 después de <i>f</i>.</li>
        <li><b>Descomponer</b> una función es hallar piezas para componer: ${tex.inline("h(x) = (x^2 + 1)^3")} es ${tex.inline('f(g(x))')} con ${tex.inline("g(x) = x^2 + 1")} y ${tex.inline("f(x) = x^3")}.</li>
      </ul>
      <p>Las composiciones también se pueden leer en tablas o gráficas: halla <i>g</i>(<i>x</i>) y busca ese valor como entrada de <i>f</i>.</p>`,
    cam: cam('comp', 16, { az: -6, dx: -0.2 }), lit: 'compF', look: {}, scene: 'comp',
    fig: "x, luego x − 1, luego 2 elevado a esa potencia",
  },
  {
    kicker: '2.8', title: "Funciones inversas", sub: "deshacer una función",
    body: `
      <p class="lede">La <b>inversa</b> ${tex.inline('f^{-1}')} de una función la revierte: si ${tex.inline("f(a) = b")}, entonces ${tex.inline("f^{-1}(b) = a")}, y ${tex.inline("f^{-1}(f(x)) = f(f^{-1}(x)) = x")}.</p>
      <p>Intercambiar entrada y salida refleja la gráfica respecto a ${tex.inline("y = x")}: el punto (<i>a</i>, <i>b</i>) de <i>f</i> se convierte en (<i>b</i>, <i>a</i>) en ${tex.inline('f^{-1}')}. El dominio de <i>f</i> pasa a ser el rango de ${tex.inline('f^{-1}')}, y el rango, su dominio.</p>
      <p>Una función inversa existe solo si <i>f</i> es <b>uno a uno</b>: cada salida proviene de una sola entrada. La recta azul ${tex.inline("y = c")} corta dos veces a toda la parábola ${tex.inline("y = x^2")}, en ${tex.inline(String.raw`x = \pm\sqrt{c}`)}, así que ${tex.inline('x^2')} no tiene inversa en todos los reales. <b>Restringir el dominio</b> a <i>x</i> ≥ 0 conserva la mitad donde es uno a uno, y ahí la inversa es ${tex.inline(String.raw`f^{-1}(x) = \sqrt{x}`)} (roja).</p>
      <p><b>Cómo hallar una inversa.</b> Escribe ${tex.inline(`y = ${M.LIN8.m}x - ${-M.LIN8.b}`)}, intercambia <i>x</i> y <i>y</i>, y despeja <i>y</i>:</p>
      <div class="eq">${tex(String.raw`x = ${M.LIN8.m}y - ${-M.LIN8.b} \implies f^{-1}(x) = \frac{x + ${-M.LIN8.b}}{${M.LIN8.m}}`)}</div>
      <p>Comprobación: ${tex.inline(`f(${M.LIN8.x}) = ${M.LIN8.m * M.LIN8.x + M.LIN8.b}`)} y ${tex.inline(String.raw`f^{-1}(${M.LIN8.m * M.LIN8.x + M.LIN8.b}) = \frac{${M.LIN8.m * M.LIN8.x + M.LIN8.b} + ${-M.LIN8.b}}{${M.LIN8.m}} = ${M.LIN8.x}`)}. La inversa deshace <i>f</i> paso a paso en orden inverso: suma ${-M.LIN8.b}, luego divide entre ${M.LIN8.m}.</p>`,
    cam: cam('inv', 15, { az: 8 }), lit: 'invMirror', look: {}, scene: 'inv',
    fig: "x² con x ≥ 0 y su reflejo √x",
  },
  {
    kicker: '2.9', title: "Expresiones logarítmicas", sub: "el exponente, buscado",
    body: `
      <p class="lede">El <b>logaritmo</b> ${tex.inline(String.raw`\log_b c`)} es el exponente <i>a</i> que convierte la base <i>b</i> en <i>c</i>, para <i>b</i> &gt; 0, <i>b</i> ≠ 1 y <i>c</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\log_b c = a \iff b^a = c`)}</div>
      <table class="data">
        <tr><th>expresión</th>${M.EX9.map(([b, c]) => `<td>${tex.inline(String.raw`\log_{${b}} ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`).join('')}</tr>
        <tr><th>porque</th>${M.EX9.map(([b, c]) => { const a = Math.round(Math.log(c) / Math.log(b)); return `<td>${tex.inline(`${b}^{${a}} = ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`; }).join('')}</tr>
        <tr><th>valor</th>${M.EX9.map(([b, c]) => `<td>${g(Math.round(Math.log(c) / Math.log(b)))}</td>`).join('')}</tr>
      </table>
      <p>Dos bases tienen nombre propio: el <b>logaritmo común</b> ${tex.inline(String.raw`\log x`)} tiene base 10, y el <b>logaritmo natural</b> ${tex.inline(String.raw`\ln x`)} tiene base <i>e</i>. Siempre ${tex.inline(String.raw`\log_b 1 = 0`)} y ${tex.inline(String.raw`\log_b b = 1`)}.</p>
      <p>La figura coloca los valores ${tex.inline("c = 10^u")} en una <b>escala logarítmica</b> (roja), debajo de sus exponentes ${tex.inline(String.raw`u = \log_{10} c`)} (azul). Longitudes iguales en la escala son razones iguales: de 1 a 10, de 10 a 100 y de 100 a 1000 hay la misma distancia. Así una escala logarítmica acomoda en una sola recta valores de tamaños muy distintos.</p>
      <p>Las estimaciones salen de las potencias vecinas: ${M.EST9} está entre 10 y 100, así que ${tex.inline(String.raw`\log_{10} ${M.EST9}`)} está entre 1 y 2; es ${f(Math.log10(M.EST9), 3)}.</p>`,
    cam: cam('scale', 16.5, { az: -6, dx: 0.2 }), lit: 'scaleMark', look: {}, scene: 'scale',
    fig: "Exponentes sobre una escala logarítmica",
  },
  {
    kicker: '2.10', title: "Inversas de funciones exponenciales", sub: "el logaritmo deshace bˣ",
    body: `
      <p class="lede">${tex.inline("f(x) = b^x")} es uno a uno, así que tiene inversa, y esa inversa es el logaritmo ${tex.inline(String.raw`f^{-1}(x) = \log_b x`)}.</p>
      <p>Si intercambias todas las filas de una tabla de ${tex.inline("y = 2^x")}, obtienes una tabla de ${tex.inline(String.raw`y = \log_2 x`)}. Los puntos rojos de la figura hacen justamente eso: cada (<i>x</i>, 2<sup><i>x</i></sup>) vuela a través de ${tex.inline("y = x")} hasta (2<sup><i>x</i></sup>, <i>x</i>).</p>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(x))}
        ${tr("2<sup><i>x</i></sup>", M.XS10, x => g(2 ** x))}
      </table>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(2 ** x))}
        ${tr("log<sub>2</sub> <i>x</i>", M.XS10, x => g(x))}
      </table>
      <p>Así que las dos funciones intercambian sus características. ${tex.inline('b^x')} tiene dominio todos los reales, rango <i>y</i> &gt; 0 y la asíntota horizontal <i>y</i> = 0; ${tex.inline(String.raw`\log_b x`)} tiene dominio <i>x</i> &gt; 0, rango todos los reales y la asíntota vertical <i>x</i> = 0. Cada una deshace a la otra:</p>
      <div class="eq">${tex(String.raw`\log_b\left(b^x\right) = x \quad\text{for all } x, \qquad b^{\log_b x} = x \quad\text{for } x > 0`)}</div>
      <p>Para la base <i>e</i>, ${tex.inline('e^x')} y ${tex.inline(String.raw`\ln x`)} son inversas: ${tex.inline(String.raw`\ln e^{${M.XS10.at(-1)}} = ${M.XS10.at(-1)}`)} y ${tex.inline(String.raw`e^{\ln ${M.EST9}} = ${M.EST9}`)}.</p>`,
    cam: cam('swap', 16, { az: 8, dx: 0.4 }), lit: 'swapPts', look: {}, scene: 'swap',
    fig: "Cada fila de 2ˣ, intercambiada",
  },
  {
    kicker: '2.11', title: "Funciones logarítmicas", sub: "multiplica la entrada, suma a la salida",
    body: `
      <p class="lede">Una <b>función logarítmica</b> tiene la forma ${tex.inline(String.raw`f(x) = a \log_b x`)} con <i>a</i> ≠ 0, <i>b</i> &gt; 0 y <i>b</i> ≠ 1. Convierte el cambio multiplicativo en cambio aditivo.</p>
      <p>En ${tex.inline(String.raw`y = \log_2 x`)}, cada duplicación de la entrada suma 1 a la salida: la escalera azul va de (1, 0) a (2, 1), (4, 2), (8, 3), (16, 4). En intervalos de entrada con la misma <b>razón</b>, las salidas cambian en la misma <b>diferencia</b>: justo lo contrario de una exponencial.</p>
      <table class="data">
        ${tr("<i>x</i>", M.DOUBLES, x => x)}
        ${tr("log<sub>2</sub> <i>x</i>", M.DOUBLES, x => Math.log2(x))}
      </table>
      <p>Para <i>a</i> &gt; 0 y <i>b</i> &gt; 1:</p>
      <ul class="rules">
        <li>Dominio <i>x</i> &gt; 0, rango todos los números reales; la intersección con el eje <i>x</i> es (1, 0).</li>
        <li>El eje <i>y</i> es una asíntota vertical: ${tex.inline(String.raw`\log_b x \to -\infty`)} cuando ${tex.inline(String.raw`x \to 0^+`)}.</li>
        <li>Siempre creciente y siempre cóncava hacia abajo; ${tex.inline(String.raw`\log_b x \to \infty`)} cuando ${tex.inline(String.raw`x \to \infty`)}, pero más lentamente que cualquier potencia positiva de <i>x</i>.</li>
        <li>Sin extremos ni puntos de inflexión. Para 0 &lt; <i>b</i> &lt; 1 es siempre decreciente (y cóncava hacia arriba).</li>
      </ul>
      <p>Su lentitud es una característica: la salida sube 1 cada vez que la entrada se duplica, así que ${tex.inline(String.raw`\log_2 x`)} solo llega a 10 en <i>x</i> = ${2 ** 10}.</p>`,
    cam: cam('log', 17.5, { az: -8, dx: 0.2 }), lit: 'logSteps', look: {}, scene: 'log',
    fig: "Duplica x, suma 1 a y",
  },
  {
    kicker: '2.12', title: "Manipulación de logaritmos", sub: "un estiramiento es un desplazamiento",
    body: `
      <p class="lede">Cada ley de los exponentes tiene su gemela logarítmica, porque un logaritmo es un exponente.</p>
      <table class="data">
        <tr><th>producto</th><td>${tex.inline(String.raw`\log_b(xy) = \log_b x + \log_b y`)}</td></tr>
        <tr><th>cociente</th><td>${tex.inline(String.raw`\log_b \dfrac{x}{y} = \log_b x - \log_b y`)}</td></tr>
        <tr><th>potencia</th><td>${tex.inline(String.raw`\log_b x^n = n \log_b x`)}</td></tr>
        <tr><th>cambio de base</th><td>${tex.inline(String.raw`\log_b x = \dfrac{\log_a x}{\log_a b}`)}</td></tr>
      </table>
      <p>Por la ley del producto, ${tex.inline(String.raw`\log_2(kx) = \log_2 k + \log_2 x`)}. Comprimir ${tex.inline(String.raw`y = \log_2 x`)} hacia el eje <i>y</i> por un factor 1/<i>k</i> (azul) da la misma curva que subirla ${tex.inline(String.raw`\log_2 k`)} (roja). Mientras <i>k</i> recorre de 1 a 4, el punto (${M.X12}, 1) se mueve hacia dentro hasta (${M.X12}/<i>k</i>, 1) y hacia arriba hasta (${M.X12}, 1 + ${tex.inline(String.raw`\log_2 k`)}), ambos sobre la curva roja.</p>
      <p>Así que una dilatación horizontal de un logaritmo es una traslación vertical, la gemela de 2.4. La ley de la potencia hace de ${tex.inline(String.raw`\log_b x^n`)} una dilatación vertical por <i>n</i>, y de ${tex.inline(String.raw`\log_b \tfrac{1}{x} = -\log_b x`)} una reflexión respecto al eje <i>x</i>.</p>
      <p><b>Ejemplos.</b> ${tex.inline(String.raw`\log_2 ${M.EX12.a * M.EX12.b} = \log_2 ${M.EX12.a} + \log_2 ${M.EX12.b} \approx 3 + ${f(Math.log2(M.EX12.b), 4)} = ${f(Math.log2(M.EX12.a * M.EX12.b), 4)}`)}; ${tex.inline(String.raw`\log_2 ${M.EX12.q[0]} - \log_2 ${M.EX12.q[1]} = \log_2 ${M.EX12.q[0] / M.EX12.q[1]} = ${Math.log2(M.EX12.q[0] / M.EX12.q[1])}`)}; y por cambio de base, ${tex.inline(String.raw`\log_${M.EX12.cb[0]} ${M.EX12.cb[1]} = \dfrac{\ln ${M.EX12.cb[1]}}{\ln ${M.EX12.cb[0]}} \approx ${f(ln(M.EX12.cb[1]) / ln(M.EX12.cb[0]), 4)}`)}. Toda función logarítmica es un múltiplo constante de ${tex.inline(String.raw`\ln x`)}.</p>`,
    cam: cam('lshift', 14, { az: 8 }), lit: 'lshiftMoves', look: {}, scene: 'lshift',
    fig: "Hacia dentro por 1/k, o hacia arriba log₂ k",
  },
  {
    kicker: '2.13', title: "Ecuaciones e inecuaciones exponenciales y logarítmicas", sub: "deshacer y luego comprobar",
    body: `
      <p class="lede">Para resolver una ecuación exponencial, aísla la potencia y aplica un logaritmo; para resolver una logarítmica, aísla el logaritmo y exponencia. La inversa deshace la función.</p>
      <p>La figura resuelve ${tex.inline(`${M.A13} \\cdot 2^x = c`)} para todos los niveles <i>c</i> a la vez: la curva cruza la recta azul en ${tex.inline(String.raw`x = \log_2 \tfrac{c}{3}`)}. En ${tex.inline(`c = ${M.LEVEL13}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.A13} \cdot 2^x &= ${M.LEVEL13} \\ 2^x &= ${M.LEVEL13 / M.A13} \\ x &= \log_2 ${M.LEVEL13 / M.A13} = ${M.solve13(M.LEVEL13)} \end{aligned}`)}</div>
      <p>La <b>inecuación</b> ${tex.inline(`${M.A13} \\cdot 2^x > ${M.LEVEL13}`)} solo necesita la dirección: ${tex.inline('2^x')} es creciente, así que se cumple para <i>x</i> &gt; ${M.solve13(M.LEVEL13)}, el tramo rojo del eje. Una función decreciente (base entre 0 y 1) invierte la desigualdad.</p>
      <p><b>Con base <i>e</i>.</b> ${tex.inline(`${M.EX13.a}e^{${M.EX13.k}t} = ${M.EX13.y}`)} da ${tex.inline(`e^{${M.EX13.k}t} = ${M.EX13.y / M.EX13.a}`)}, así que ${tex.inline(String.raw`t = \frac{\ln ${M.EX13.y / M.EX13.a}}{${M.EX13.k}} \approx ${f(ln(M.EX13.y / M.EX13.a) / M.EX13.k, 3)}`)}.</p>
      <p><b>Una ecuación logarítmica.</b> ${tex.inline(String.raw`\log_2 x + \log_2(x - 2) = 3`)} se combina en ${tex.inline(String.raw`\log_2\big(x(x - 2)\big) = 3`)}, así que ${tex.inline("x^2 - 2x = 8")} y <i>x</i> = 4 o <i>x</i> = −2. Pero −2 queda fuera del dominio de ${tex.inline(String.raw`\log_2 x`)}: es una solución <b>extraña</b>. La única solución es <i>x</i> = 4. Comprueba siempre las soluciones en la ecuación original.</p>
      <p>Los mismos pasos hallan inversas: ${tex.inline(`y = ${M.A13} \\cdot 2^x`)} tiene ${tex.inline(String.raw`f^{-1}(x) = \log_2 \tfrac{x}{3}`)}.</p>`,
    cam: cam('solve', 14.5, { az: -8 }), lit: 'solveRoot', look: {}, scene: 'solve',
    fig: "Donde 3 · 2ˣ cruza un nivel",
  },
  {
    kicker: '2.14', title: "Modelos logarítmicos", sub: "avances rápidos, luego más lentos",
    body: `
      <p class="lede">Un modelo logarítmico ${tex.inline(String.raw`y = a + b\ln x`)} se ajusta a una cantidad que crece rápido al principio y luego cada vez más despacio, o a una en la que <b>razones</b> iguales de la entrada dan <b>diferencias</b> iguales en la salida.</p>
      <p>Los datos son hipotéticos: la velocidad de una mecanógrafa, en palabras por minuto, tras cada semana de práctica. La regresión logarítmica da</p>
      <div class="eq">${tex(String.raw`\hat y = ${f(M.LOG14.a)} + ${f(M.LOG14.b)}\ln x`)}</div>
      <p>Cada duplicación de las semanas suma ${tex.inline(String.raw`${f(M.LOG14.b)} \ln 2 \approx ${f(M.LOG14.b * ln(2))}`)} palabras por minuto: de la semana 1 a la 2 lo mismo que de la 4 a la 8. La predicción en la semana 10, ${tex.inline(`\\hat y \\approx ${f(M.logHat(10), 1)}`)}, es una <b>extrapolación</b> fuera de los datos, y merece menos confianza.</p>
      <p>Las escalas logarítmicas miden muchas cantidades reales, porque sus valores abarcan muchas potencias de 10:</p>
      <ul class="rules">
        <li><b>Nivel de sonido</b> en decibeles: ${tex.inline(String.raw`L = 10 \log_{10} \tfrac{I}{I_0}`)}. Duplicar la intensidad suma ${tex.inline(String.raw`10\log_{10} 2 \approx ${f(M.DB14)}`)} dB; multiplicarla por 10 suma 10 dB.</li>
        <li><b>Acidez</b>: ${tex.inline(String.raw`\text{pH} = -\log_{10}[\text{H}^+]`)}. Una disolución con ${tex.inline("[\\text{H}^+] = 10^{-3}")} tiene pH 3; diez veces la concentración baja el pH en 1.</li>
      </ul>
      <p>Los modelos logarítmicos y exponenciales son inversos: si <i>y</i> crece exponencialmente con <i>x</i>, entonces <i>x</i> crece logarítmicamente con <i>y</i>.</p>`,
    cam: cam('lmodel', 15.5, { az: 8 }), lit: 'lmFit', look: {}, scene: 'lmodel',
    fig: "Velocidad de mecanografía contra semanas de práctica",
  },
  {
    kicker: '2.15', title: "Gráficas semilogarítmicas", sub: "datos exponenciales, enderezados",
    body: `
      <p class="lede">Una <b>gráfica semilogarítmica</b> conserva un eje <i>x</i> lineal y pone <i>y</i> en una escala logarítmica. En ella, los datos exponenciales caen sobre una recta.</p>
      <p>Aplica el logaritmo a un modelo exponencial ${tex.inline("y = a b^x")}:</p>
      <div class="eq">${tex(String.raw`\log_{10} y = \log_{10} a + x \log_{10} b`)}</div>
      <p>Eso es una recta en ${tex.inline(String.raw`\log_{10} y`)}, con pendiente ${tex.inline(String.raw`\log_{10} b`)} y ordenada al origen ${tex.inline(String.raw`\log_{10} a`)}. Cualquier base <i>n</i> &gt; 1 funciona igual.</p>
      <p>Los conteos de bacterias de 2.6 (hipotéticos) se curvan hacia arriba en papel ordinario y se alinean en papel semilogarítmico. Su recta de mejor ajuste es ${tex.inline(String.raw`\log_{10}\hat y = ${f(X.la, 4)} + ${f(X.lb, 4)}x`)}, así que</p>
      <div class="eq">${tex(String.raw`\begin{aligned} a &= 10^{${f(X.la, 4)}} \approx ${f(X.a)} \\ b &= 10^{${f(X.lb, 4)}} \approx ${f(X.b, 3)} \end{aligned}`)}</div>
      <p>El modelo es ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)}: cerca de ${f((X.b - 1) * 100, 0)}% más bacterias cada hora.</p>
      <p>Una gráfica semilogarítmica es una prueba además de una herramienta: los datos que se alinean son exponenciales; los que siguen curvándose no lo son y necesitan otro modelo.</p>`,
    cam: cam('semi', 18, { az: -6 }), lit: 'semiLine', look: {}, scene: 'semi',
    fig: "Los mismos conteos en dos tipos de papel",
  },
];

const s = (st, key) => M.clk(st, key);
export const PLATES = {
  // opener
  openExp: { text: "y = 2ˣ: positiva para todo x, vale 1 en x = 0 y se duplica con cada paso de 1 hacia la derecha.", facts: () => [['2⁻²', g(M.exp2(-2))], ['2³', `${M.exp2(3)}`]] },
  openLog: { text: "y = log₂ x, la potencia de 2 que da x. Definida solo para x > 0; pasa por (1, 0) y (2, 1).", facts: () => [["log₂ 8", `${Math.log2(8)}`], ["log₂ 1", '0']] },
  openMirror: { text: "Reflejar respecto a y = x intercambia las coordenadas de cada punto, así que convierte la gráfica de una función en la gráfica de su inversa.", facts: () => [["(a, b)", "→ (b, a)"]] },
  openPair: { text: "Un punto de y = 2ˣ y su imagen especular en y = log₂ x. El enlace gris cruza y = x en ángulo recto.", facts: st => { const u = M.open(s(st, 'open')); return [["en 2ˣ", `(${g(u, 2)}, ${g(M.exp2(u), 2)})`], ["en log₂ x", `(${g(M.exp2(u), 2)}, ${g(u, 2)})`]]; } },
  // 2.1
  seqArith: { text: `Una sucesión aritmética: empieza en ${M.A0}, suma ${M.D}. Sus puntos están sobre una recta.`, facts: () => [['a₀', `${M.A0}`], ['d', `${M.D}`], ['a₆', `${M.arith(M.NSEQ)}`]] },
  seqGeom: { text: `Una sucesión geométrica: empieza en ${M.G0}, multiplica por ${M.R}. Cada aumento es ${M.R} veces el anterior.`, facts: () => [['g₀', `${M.G0}`], ['r', `${M.R}`], ['g₆', g(M.geom(M.NSEQ), 2)]] },
  seqStep: { text: "Un paso de n a n + 1. El aumento azul es siempre el mismo; el rojo crece, pero siempre por el mismo factor.", facts: st => { const { k } = M.seqStep(s(st, 'seq')); return [['n', `${k} → ${k + 1}`], ['a', `+${M.arith(k + 1) - M.arith(k)}`], ['g', `${g(M.geom(k), 3)} → ${g(M.geom(k + 1), 3)}`]]; } },
  // 2.2
  linLine: { text: `f(x) = ${M.A0} + ${M.D}x: una tasa de cambio constante, ${M.D} por unidad.`, facts: () => [['slope', `${M.D}`], ['f(0)', `${M.A0}`]] },
  linExp: { text: `g(x) = ${M.G0} · ${M.R}ˣ: una razón constante, ×${M.R} por unidad. Su tasa de cambio sigue creciendo.`, facts: () => [["razón por unidad", `${M.R}`], ['g(0)', `${M.G0}`]] },
  linWin: { text: "Un intervalo de ancho 1, deslizándose. Donde quiera que esté, la recta sube lo mismo y la exponencial se multiplica por el mismo factor.", facts: st => { const x = M.win(s(st, 'lin')); return [["cambio de f", `+${f(M.lin(x + 1) - M.lin(x))}`], ["cambio de g", `+${f(M.expo(x + 1) - M.expo(x))}`], ["razón de g", f(M.expo(x + 1) / M.expo(x))]]; } },
  // 2.3
  expGhosts: { text: "y = 2ˣ y y = (1/2)ˣ = 2⁻ˣ: crecimiento y decaimiento, cada una el reflejo de la otra respecto al eje y.", facts: () => [["2ˣ en x = 3", '8'], ["(1/2)ˣ en x = 3", '0.125']] },
  expLive: { text: "y = bˣ al cambiar b. Por encima de 1 crece, por debajo de 1 decae, y justo en 1 es la constante 1.", facts: st => { const b = M.b3(s(st, 'exp')); return [['b', f(b)], ['kind', b > 1.005 ? 'growth' : b < 0.995 ? 'decay' : 'constant']]; } },
  expIntercept: { text: "Todo bˣ vale 1 en x = 0, porque b⁰ = 1. Para a · bˣ la ordenada al origen es a.", facts: () => [['b⁰', '1']] },
  // 2.4
  shiftBase: { text: "y = 2ˣ pasando por el punto (1, 2).", facts: () => [["en x = 1", `${2 ** M.X4}`]] },
  shiftLive: { text: "y = 2ˣ⁺ᵏ, que es igual a 2ᵏ · 2ˣ por la ley del producto.", facts: st => { const k = M.k4(s(st, 'shift')); return [['k', f(k)], ['2ᵏ', f(2 ** k)]]; } },
  shiftMoves: { text: "El movimiento azul desplaza a la izquierda k unidades; el rojo estira hacia arriba por 2ᵏ. Ambos llegan a la misma curva nueva.", facts: st => { const k = M.k4(s(st, 'shift')); return [['left', f(k)], ["arriba ×", f(2 ** k)]]; } },
  // 2.5
  decayCurve: { text: `C(t) = ${M.C0}(1/2)^(t/${M.HALF}): el porcentaje de carbono-14 restante tras t años.`, facts: () => [['C(0)', `${M.C0}%`], ["factor anual", f(0.5 ** (1 / M.HALF), 6)]] },
  decayHalves: { text: `Tras 1, 2 y 3 vidas medias (${M.HALF}, ${2 * M.HALF} y ${3 * M.HALF} años), queda 50%, 25% y 12.5%.`, facts: () => [['half-life', `${M.HALF.toLocaleString('en-US')} yr`]] },
  decayNow: { text: "Una muestra al envejecer. Medir el porcentaje restante y despejar t en C(t) da su edad.", facts: st => { const a = M.age5(s(st, 'decay')); return [['age', `${Math.round(a).toLocaleString('en-US')} yr`], ['left', `${f(M.c14(a), 1)}%`]]; } },
  // 2.6
  residData: { text: "Conteos hipotéticos de un cultivo de bacterias, una vez por hora durante seis horas.", facts: () => [["hora 0", `${M.COUNTS[0]}`], ["hora 6", `${M.COUNTS[6]}`]] },
  residLin: { text: `La recta de mínimos cuadrados ŷ = ${f(L.a)} + ${f(L.b)}x. No capta la curvatura de los datos.`, facts: () => [['slope', f(L.b)], ['intercept', f(L.a)]] },
  residExp: { text: `La regresión exponencial ŷ = ${f(X.a)}(${f(X.b, 3)})ˣ.`, facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  residPlotLin: { text: "Los residuos de la recta: positivos en los extremos y negativos en el centro. Un patrón significa que existe un modelo mejor.", facts: () => [["hora 3", f(M.RES_LIN[3], 1)], ["hora 6", f(M.RES_LIN[6], 1)]] },
  residPlotExp: { text: "Los residuos de la exponencial, en una escala diez veces más fina: pequeños y sin patrón. Este modelo es adecuado.", facts: () => [['largest', f(Math.max(...M.RES_EXP.map(Math.abs)), 1)]] },
  // 2.7
  compX: { text: "La entrada, en la recta de arriba.", facts: st => [['x', f(M.x7(s(st, 'comp')))]] },
  compG: { text: "g(x) = x − 1, aplicada primero: cada entrada se mueve 1 a la izquierda.", facts: st => { const x = M.x7(s(st, 'comp')); return [['g(x)', f(M.g7(x))]]; } },
  compF: { text: "f(u) = 2^u, aplicada a la salida de g. Juntas, f(g(x)) = 2^(x − 1).", facts: st => { const x = M.x7(s(st, 'comp')); return [['f(g(x))', f(M.f7(M.g7(x)))], ['g(f(x))', f(M.g7(M.f7(x)))]]; } },
  // 2.8
  invF: { text: "f(x) = x² con su dominio restringido a x ≥ 0: ahora cada salida proviene de una sola entrada.", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLeft: { text: "La mitad izquierda de la parábola. Con ella, cada altura positiva proviene de dos entradas, x y −x, y no hay inversa.", facts: () => [['(−2)²', '4'], ['2²', '4']] },
  invInv: { text: "f⁻¹(x) = √x: la parábola restringida reflejada respecto a y = x.", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLine: { text: "La recta horizontal y = c corta a y = x² en x = ±√c: dos entradas, una salida.", facts: st => { const c = M.c8(s(st, 'inv')); return [['c', f(c)], ['x', `±${f(Math.sqrt(c))}`]]; } },
  invMirror: { text: "y = x, y el enlace de (√c, c) en f a (c, √c) en f⁻¹: el mismo par con sus coordenadas intercambiadas.", facts: st => { const c = M.c8(s(st, 'inv')); return [["en f", `(${f(Math.sqrt(c))}, ${f(c)})`], ["en f⁻¹", `(${f(c)}, ${f(Math.sqrt(c))})`]]; } },
  // 2.9
  scaleExp: { text: "La recta de exponentes: log₁₀ c, de 0 a 3, espaciados uniformemente.", facts: () => [["log₁₀ 1", '0'], ["log₁₀ 1000", '3']] },
  scaleLog: { text: "Una escala logarítmica: de 1 a 10, de 10 a 100 y de 100 a 1000 ocupan longitudes iguales, y 2 queda a log₁₀ 2 ≈ 0.301 del camino.", facts: () => [["log₁₀ 2", f(Math.log10(2), 3)], ["log₁₀ 5", f(Math.log10(5), 3)]] },
  scaleMark: { text: "Un valor c en la escala logarítmica y su exponente encima: c = 10^u exactamente cuando u = log₁₀ c.", facts: st => { const u = M.u9(s(st, 'scale')); return [['u', f(u, 3)], ["c = 10^u", f(10 ** u)]]; } },
  // 2.10
  swapExp: { text: "y = 2ˣ. La asíntota horizontal y = 0 se convierte en la asíntota vertical x = 0 de la inversa.", facts: () => [['domain', "todos los reales"], ['range', "y > 0"]] },
  swapLog: { text: "y = log₂ x, la inversa de 2ˣ.", facts: () => [['domain', "x > 0"], ['range', "todos los reales"]] },
  swapMirror: { text: "Intercambiar x y y refleja cada punto respecto a y = x.", facts: () => [['(3, 8)', '→ (8, 3)']] },
  swapPts: { text: "Las filas de una tabla de 2ˣ. Intercambiar cada par lleva el punto a y = log₂ x.", facts: st => { const w = M.w10(s(st, 'swap')); return [['progress', `${Math.round(w * 100)}%`]]; } },
  // 2.11
  logCurve: { text: "y = log₂ x: creciente, cóncava hacia abajo, no acotada superiormente, pero muy lenta.", facts: () => [["log₂ 1", '0'], ["log₂ 1024", '10']] },
  logAsym: { text: "El eje y, x = 0. Cuando x → 0⁺, log₂ x → −∞; la función no está definida para x ≤ 0.", facts: () => [["log₂ 0.25", '−2']] },
  logSteps: { text: "La entrada se duplica de 1 a 16 y la salida sube 1 cada vez: cambio multiplicativo de entrada, cambio aditivo de salida.", facts: () => [["razón de entrada", '× 2'], ["diferencia de salida", '+ 1']] },
  logDot: { text: "Un punto en x = 2^u: su altura es u.", facts: st => { const u = M.u11(s(st, 'log')); return [['x', f(2 ** u)], ["log₂ x", f(u)]]; } },
  // 2.12
  lshiftBase: { text: "y = log₂ x pasando por (2, 1).", facts: () => [["log₂ 2", '1']] },
  lshiftLive: { text: "y = log₂(kx) = log₂ k + log₂ x por la ley del producto.", facts: st => { const k = M.k12(s(st, 'lshift')); return [['k', f(k)], ["log₂ k", f(Math.log2(k))]]; } },
  lshiftMoves: { text: "El movimiento azul comprime hacia el eje y por 1/k; el rojo sube log₂ k. Ambos llegan a la curva nueva.", facts: st => { const k = M.k12(s(st, 'lshift')); return [["hacia dentro", `x = ${f(M.X12 / k)}`], ["hacia arriba", f(Math.log2(k))]]; } },
  // 2.13
  solveCurve: { text: `y = ${M.A13} · 2ˣ: siempre creciente, así que cada nivel positivo se alcanza exactamente una vez.`, facts: () => [["y en x = 0", `${M.A13}`]] },
  solveLevel: { text: "El nivel y = c: el lado derecho de la ecuación.", facts: st => [['c', f(M.c13(s(st, 'solve')))]] },
  solveRoot: { text: `El cruce: 3 · 2ˣ = c exactamente cuando x = log₂(c/3).`, facts: st => { const c = M.c13(s(st, 'solve')); return [['c', f(c)], ['x', f(M.solve13(c), 3)]]; } },
  solveSet: { text: "Donde la curva está por encima del nivel: el conjunto solución de 3 · 2ˣ > c, un intervalo a la derecha del cruce.", facts: st => [["x >", f(M.solve13(M.c13(s(st, 'solve'))), 3)]] },
  // 2.14
  lmData: { text: "Hipotético: la velocidad de una mecanógrafa tras cada una de 8 semanas de práctica.", facts: () => [["semana 1", `${M.WPM[0]} wpm`], ["semana 8", `${M.WPM[7]} wpm`]] },
  lmFit: { text: `Regresión logarítmica: ŷ = ${f(M.LOG14.a)} + ${f(M.LOG14.b)} ln x. Cada duplicación de x suma la misma cantidad.`, facts: () => [['a', f(M.LOG14.a)], ['b', f(M.LOG14.b)]] },
  lmPredict: { text: "La predicción del modelo en la semana x.", facts: st => { const x = M.x14(s(st, 'lmodel')); return [['week', f(x, 1)], ['ŷ', `${f(M.logHat(x), 1)} wpm`]]; } },
  // 2.15
  semiLinear: { text: "Los conteos en ejes ordinarios, con el modelo exponencial: una curva que se dobla hacia arriba.", facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  semiLog: { text: "Los mismos conteos con el eje vertical en escala logarítmica: 10, 100, 1000 espaciados uniformemente.", facts: () => [["log₁₀ 52", f(Math.log10(M.COUNTS[0]), 3)], ["log₁₀ 834", f(Math.log10(M.COUNTS[6]), 3)]] },
  semiLine: { text: "El modelo en papel semilogarítmico es una recta: pendiente log₁₀ b, ordenada al origen log₁₀ a.", facts: () => [['slope', f(X.lb, 4)], ['intercept', f(X.la, 4)]] },
  semiDot: { text: "Un instante del modelo, dibujado en ambas gráficas.", facts: st => { const x = M.x15(s(st, 'semi')), y = M.expHat(x); return [['x', f(x)], ['ŷ', f(y, 1)], ["log₁₀ ŷ", f(Math.log10(y), 3)]]; } },
};
