// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sign = v => v > 0 ? '+' : '−';
const [X6, Y6] = M.WIN6;
const FIN = M.FIN12, DOMF = M.dom12(FIN), RANF = M.range12(FIN);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Funciones polinomiales y racionales", sub: "cómo cambian las salidas con las entradas",
    body: `
      <p class="lede">Una función asocia a cada entrada una salida. El precálculo pregunta cómo <b>cambian</b> las salidas al cambiar las entradas: dónde suben y bajan, con qué rapidez, y qué pasa muy lejos.</p>
      <p>La gráfica es la cúbica ${tex.inline(String.raw`p(x) = \tfrac{1}{2}(x + 2)(x - 1)(x - 3)`)}. Sus factores muestran sus <b>ceros</b>, ${M.ZEROS0.map(z => g(z)).join(', ')}, donde corta al eje <i>x</i>. La <b>secante</b> roja se desliza sobre ella; su pendiente es la <b>tasa de cambio promedio</b> en su intervalo. En [${M.EX0[0]}, ${M.EX0[1]}]:</p>
      <div class="eq">${tex(String.raw`\frac{p(${M.EX0[1]}) - p(${M.EX0[0]})}{${M.EX0[1]} - ${M.EX0[0]}} = \frac{${g(M.p0(M.EX0[1]))} - ${g(M.p0(M.EX0[0]))}}{${M.EX0[1] - M.EX0[0]}} = ${g(M.aroc(M.p0, ...M.EX0))}`)}</div>
      <p>Este capítulo es la Unidad 1 de AP Precalculus, la más grande del examen (cerca de 30–40%). Construye las herramientas para las funciones <b>polinomiales</b> (sumas de potencias de <i>x</i>) y las funciones <b>racionales</b> (un polinomio entre otro): tasas de cambio, ceros, comportamiento en los extremos, asíntotas y huecos, transformaciones y, por último, elegir y construir una función para modelar datos reales.</p>`,
    cam: cam('open', 15, { az: -10, el: 5 }), lit: 'sec0', look: {}, scene: 'open',
    fig: "Una cúbica, sus ceros y una secante",
  },
  {
    kicker: '1.1', title: "Cambio en conjunto", sub: "entradas y salidas, variando juntas",
    body: `
      <p class="lede">Una función <i>f</i> envía cada entrada <i>x</i> a una salida <i>f</i>(<i>x</i>). Al cambiar la entrada, la salida cambia con ella, en conjunto. Una gráfica muestra ambas a la vez: la entrada sobre el eje <i>x</i>, la salida como altura.</p>
      <p>Sigue el punto sobre ${tex.inline("f(x) = x^3 - 3x")} mientras <i>x</i> se mueve. Sus guías grises llevan la entrada hacia abajo hasta el eje <i>x</i> y la salida hacia el lado hasta el eje <i>y</i>.</p>
      ${rows(["<i>x</i>", ...M.TABLE1.map(x => g(x))], [["<i>f</i>(<i>x</i>)", ...M.TABLE1.map(x => g(M.f1(x)))]])}
      <p><i>f</i> es <b>creciente</b> en un intervalo si, al aumentar las entradas, las salidas siempre aumentan: para todo <i>a</i> &lt; <i>b</i> en él, <i>f</i>(<i>a</i>) &lt; <i>f</i>(<i>b</i>). Es <b>decreciente</b> si las salidas siempre disminuyen. Aquí <i>f</i> crece para <i>x</i> &lt; ${M.TURN1[0]} (roja), decrece entre ${M.TURN1[0]} y ${M.TURN1[1]} (azul) y vuelve a crecer después de ${M.TURN1[1]}.</p>
      <p>La salida es <b>positiva</b> donde la gráfica está por encima del eje <i>x</i> y <b>negativa</b> donde está por debajo. Cambia de signo en los <b>ceros</b>, las entradas con <i>f</i>(<i>x</i>) = 0: aquí 0 y ±√3 ≈ ±${f(M.ZERO1)}.</p>
      <p>En un contexto, las mismas palabras se aplican: si se vierte agua en un florero a un ritmo constante, la profundidad aumenta, rápido donde el florero es angosto y despacio donde es ancho. Una gráfica de la profundidad contra el volumen es una imagen de cómo cambian juntas las dos cantidades.</p>`,
    cam: cam('tandem', 14.5, { az: 8 }), lit: 'tdPt', look: {}, scene: 'tandem',
    fig: "Una entrada y su salida",
  },
  {
    kicker: '1.2', title: "Razones de cambio", sub: "la pendiente de una secante y la pendiente en un punto",
    body: `
      <p class="lede">La <b>tasa de cambio promedio</b> de <i>f</i> en [<i>a</i>, <i>b</i>] es el cambio en la salida entre el cambio en la entrada: la pendiente de la recta secante de (<i>a</i>, <i>f</i>(<i>a</i>)) a (<i>b</i>, <i>f</i>(<i>b</i>)).</p>
      <div class="eq">${tex(String.raw`\frac{f(b) - f(a)}{b - a}`)}</div>
      <p>La <b>tasa de cambio en un punto</b> se aproxima con tasas de cambio promedio en intervalos cada vez más pequeños a su alrededor. Para ${tex.inline(String.raw`f(x) = \tfrac{1}{2}x^2`)} en <i>x</i> = ${M.A2}, toma secantes en [${M.A2} − <i>h</i>, ${M.A2}] (azul) y [${M.A2}, ${M.A2} + <i>h</i>] (roja):</p>
      ${rows(["<i>h</i>", ...M.HS2.map(h => g(h))], [['left', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2 - h, M.A2), 4))], ['right', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2, M.A2 + h), 4))]])}
      <p>Las dos columnas se acercan por ambos lados a ${M.RATE2}: la tasa de cambio en <i>x</i> = ${M.A2} es ${M.RATE2}, la pendiente de la recta tangente discontinua. El mismo trabajo en <i>x</i> = ${M.B2} da ${M.RATE2B}.</p>
      <p>Al compararlas: la tasa en ${M.A2} es mayor que la tasa en ${M.B2}, así que la gráfica se vuelve más empinada al crecer <i>x</i>. Dos vínculos para recordar:</p>
      <ul class="rules">
        <li>una tasa de cambio positiva significa que <i>f</i> es creciente ahí; una negativa, decreciente;</li>
        <li>donde la tasa de cambio es creciente, la gráfica es <b>cóncava hacia arriba</b> (se curva hacia arriba, como esta); donde es decreciente, <b>cóncava hacia abajo</b>.</li>
      </ul>`,
    cam: cam('rates', 14.5, { az: -8 }), lit: 'rtSec', look: {}, scene: 'rates',
    fig: "Secantes que se acercan por ambos lados",
  },
  {
    kicker: '1.3', title: "Tasas de cambio en funciones lineales y cuadráticas", sub: "cambio constante, y cambio que cambia de forma constante",
    body: `
      <p class="lede">Avanza la entrada en cantidades iguales y observa la salida. El patrón de los cambios distingue una función lineal de una cuadrática.</p>
      ${rows(["<i>x</i>", ...M.XS3.map(String)], [["2<i>x</i> + 1", ...M.XS3.map(x => g(M.L3(x)))], ['change', ...M.D1L.map(d => sign(d) + Math.abs(d))], ["<i>x</i>² − 4<i>x</i> + 5", ...M.XS3.map(x => g(M.Q3(x)))], ['change', ...M.D1Q.map(d => sign(d) + Math.abs(d))], ["cambio del cambio", ...M.D2Q.map(d => sign(d) + Math.abs(d))]])}
      <p><b>Lineal</b>: la tasa de cambio promedio es la misma en todos los intervalos, la pendiente, ${M.D1L[0]}. Pasos de entrada iguales dan cambios de salida iguales.</p>
      <p><b>Cuadrática</b>: en intervalos consecutivos de la misma longitud, las tasas de cambio promedio son ${M.D1Q.map(d => g(d)).join(', ')}. No son constantes, pero cambian a una tasa constante, ${M.D2Q[0]} por paso. Para ${tex.inline("ax^2 + bx + c")} con pasos de 1, esa constante es 2<i>a</i>.</p>
      <p>Las tasas también ubican el vértice. Son negativas hasta <i>x</i> = 2 (la función es decreciente) y positivas después (creciente), así que el mínimo está en <i>x</i> = 2. Como las tasas aumentan, la parábola es cóncava hacia arriba; con <i>a</i> &lt; 0 disminuirían, y sería cóncava hacia abajo.</p>`,
    cam: cam('linquad', 18.5, { az: 6, dy: 0.2 }), lit: 'lqQSteps', look: {}, scene: 'linquad',
    fig: "Pasos iguales, dos patrones",
  },
  {
    kicker: '1.4', title: "Funciones polinomiales y tasas de cambio", sub: "puntos de giro, puntos de inflexión, extremos globales",
    body: `
      <p class="lede">Una <b>función polinomial</b> es ${tex.inline(String.raw`p(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0`)}, con coeficientes reales y <i>a<sub>n</sub></i> ≠ 0. Su <b>grado</b> es <i>n</i>, y <i>a<sub>n</sub></i> es el <b>coeficiente principal</b>. Una constante distinta de cero es un polinomio de grado 0.</p>
      <p>La gráfica es ${tex.inline(String.raw`p(x) = \tfrac{1}{4}x^4 - 2x^2 + 1`)}. La recta roja acompaña la pendiente de la curva, su tasa de cambio:</p>
      <ul class="rules">
        <li>un <b>máximo local</b> es donde la tasa de cambio pasa de positiva a negativa: (${M.MAX4}, ${g(M.VMAX4)});</li>
        <li>un <b>mínimo local</b>, de negativa a positiva: (${g(M.MIN4[0])}, ${g(M.VMIN4)}) y (${M.MIN4[1]}, ${g(M.VMIN4)});</li>
        <li>un <b>punto de inflexión</b> es donde la tasa de cambio pasa de creciente a decreciente o al revés, de modo que cambia la concavidad: en <i>x</i> = ±2/√3 ≈ ±${f(M.INF4)}.</li>
      </ul>
      <p>El valor más bajo que toma la función, ${g(M.VMIN4)}, es su <b>mínimo global</b>. Un polinomio de grado par siempre tiene un máximo global o un mínimo global (un mínimo cuando <i>a<sub>n</sub></i> &gt; 0, como aquí); uno de grado impar no tiene ninguno, pues sus salidas se van tanto a ∞ como a −∞.</p>
      <p>Sus ceros son ±(√3 − 1) ≈ ±${f(M.ZEROS4[2])} y ±(√3 + 1) ≈ ±${f(M.ZEROS4[3])}. Entre dos ceros reales distintos de un polinomio no constante siempre hay un máximo o un mínimo local: aquí el mínimo en ${g(M.MIN4[0])}, el máximo en ${M.MAX4}, el mínimo en ${M.MIN4[1]}.</p>`,
    cam: cam('polyrate', 15, { az: -6 }), lit: 'p4Tan', look: {}, scene: 'polyrate',
    fig: "Los puntos de giro de una cuártica",
  },
  {
    kicker: '1.5', title: "Funciones polinomiales y ceros complejos", sub: "n ceros para el grado n, contados con multiplicidad",
    body: `
      <p class="lede">Un polinomio de grado <i>n</i> tiene exactamente <i>n</i> ceros complejos, contados con multiplicidad. Algunos pueden ser reales y otros no.</p>
      <p>Toma ${tex.inline(String.raw`p(x) = \tfrac{1}{10}(x + 2)^2(x - 1)(x^2 + 1)`)}, de grado 2 + 1 + 2 = ${M.DEG5}. Sus ceros:</p>
      ${rows(['zero', 'multiplicity', "en la gráfica"], [['−2', '2', "toca el eje <i>x</i>, no lo cruza"], ['1', '1', "cruza el eje <i>x</i>"], ["<i>i</i>, −<i>i</i>", "1 cada uno", "sin intersección con el eje <i>x</i>: no es real"]])}
      <ul class="rules">
        <li><i>a</i> es un cero de <i>p</i> exactamente cuando (<i>x</i> − <i>a</i>) es un factor de <i>p</i>(<i>x</i>); cuando <i>a</i> es real, (<i>a</i>, 0) es una intersección con el eje <i>x</i>.</li>
        <li>Si (<i>x</i> − <i>a</i>) aparece <i>k</i> veces, <i>a</i> tiene <b>multiplicidad</b> <i>k</i>. En un cero real de multiplicidad par, la gráfica toca el eje y regresa; en multiplicidad impar, lo cruza.</li>
        <li>Con coeficientes reales, los ceros no reales vienen en <b>pares conjugados</b>: si <i>a</i> + <i>bi</i> es un cero, también lo es <i>a</i> − <i>bi</i>.</li>
      </ul>
      <p>La figura cambia el último factor por ${tex.inline("x^2 + q")} y desliza <i>q</i>. Para <i>q</i> &lt; 0, sus ceros ±√(−<i>q</i>) son reales, dos intersecciones rojas con el eje <i>x</i>; se juntan en <i>q</i> = 0 y luego salen juntos del eje real, hacia arriba y hacia abajo por el eje imaginario como ±<i>i</i>√<i>q</i>. El grado, y la cantidad de ceros, nunca cambia.</p>
      <p><b>Funciones pares e impares.</b> <i>f</i> es <b>par</b> si <i>f</i>(−<i>x</i>) = <i>f</i>(<i>x</i>) para todo <i>x</i> (simétrica respecto al eje <i>y</i>), como ${tex.inline(String.raw`\tfrac{1}{4}x^4 - 2x^2 + 1`)} de 1.4; <b>impar</b> si <i>f</i>(−<i>x</i>) = −<i>f</i>(<i>x</i>) (simétrica respecto al origen), como ${tex.inline("x^3 - 3x")} de 1.1. Un polinomio con solo potencias pares es par; con solo potencias impares, impar.</p>`,
    cam: cam('complex', 20, { az: 6, dx: 0.3 }), lit: 'cxPair', look: {}, scene: 'complex',
    fig: "Ceros reales y un par conjugado",
  },
  {
    kicker: '1.6', title: "Funciones polinomiales y comportamiento en los extremos", sub: "muy lejos, el término principal es lo único que importa",
    body: `
      <p class="lede">El <b>comportamiento en los extremos</b> de una función es lo que hacen sus salidas cuando <i>x</i> → ∞ y <i>x</i> → −∞. En un polinomio, lo decide solo el término principal.</p>
      <p>La curva roja es ${tex.inline('p(x) = -x^3 + 3x^2 + x - 3 = -(x + 1)(x - 1)(x - 3)')}. La ventana en la que está crece hasta ${M.ZOOM6} veces su tamaño y regresa: observa los números de los ejes. Al alejar la vista, los ceros se amontonan en el origen, las ondulaciones desaparecen y la curva se pega a su término principal ${tex.inline('-x^3')} (azul). En <i>x</i> = ${X6 * M.ZOOM6}, <i>p</i>(<i>x</i>) es ${f(M.p6(X6 * M.ZOOM6) / M.lead6(X6 * M.ZOOM6), 3)} veces −<i>x</i>³.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to\infty} p(x) &= -\infty \\ \lim_{x\to -\infty} p(x) &= \infty \end{aligned}`)}</div>
      ${rows(['', "<i>a<sub>n</sub></i> &gt; 0", "<i>a<sub>n</sub></i> &lt; 0"], [["<i>n</i> par", "hacia arriba en ambos extremos", "hacia abajo en ambos extremos"], ["<i>n</i> impar", "hacia abajo a la izquierda, hacia arriba a la derecha", "hacia arriba a la izquierda, hacia abajo a la derecha"]])}
      <p>La razón: ${tex.inline(String.raw`p(x) = -x^3\left(1 - \tfrac{3}{x} - \tfrac{1}{x^2} + \tfrac{3}{x^3}\right)`)}, y todo término del corchete después del 1 se reduce a 0 al crecer |<i>x</i>|. Lee la notación de límite como “cuando <i>x</i> aumenta sin cota, <i>p</i>(<i>x</i>) disminuye sin cota”.</p>`,
    cam: cam('endpoly', 14.5, { az: -6 }), lit: 'endP', look: {}, scene: 'endpoly',
    fig: "Alejar la vista hasta el término principal",
  },
  {
    kicker: '1.7', title: "Funciones racionales y comportamiento en los extremos", sub: "el cociente de los términos principales",
    body: `
      <p class="lede">Una <b>función racional</b> es un cociente de polinomios, ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} con <i>q</i> distinto del polinomio cero. Muy lejos, cada polinomio se comporta como su término principal, así que <i>r</i> se comporta como el cociente de los dos.</p>
      ${rows(['degrees', "asíntota horizontal", "muy lejos"], [["numerador &lt; denominador", "<i>y</i> = 0", "3<i>x</i>/(<i>x</i>² + 1) ≈ 3/<i>x</i> → 0"], ["numerador = denominador", "<i>y</i> = cociente de los coeficientes principales", "(2<i>x</i>² − 1)/(<i>x</i>² + 2) ≈ 2<i>x</i>²/<i>x</i>² = 2"], ["numerador &gt; denominador", "ninguna; se comporta como un polinomio", "(<i>x</i>² + <i>x</i> + 1)/(<i>x</i> − 1) ≈ <i>x</i>²/<i>x</i> = <i>x</i>"]])}
      <p>En cada hoja, puntos rojos y azules corren hacia −∞ y ∞, y se acomodan a lo largo de la recta roja discontinua. Con grados iguales, ${tex.inline(String.raw`r(100) = ${g(M.r7b(100), 4)}`)}: cerca de 2, sin llegar nunca por debajo.</p>
      <div class="eq">${tex(String.raw`\lim_{x\to\pm\infty} \frac{2x^2 - 1}{x^2 + 2} = 2`)}</div>
      <p>Cuando el grado del numerador es exactamente uno más que el del denominador, la gráfica se acerca a una <b>asíntota oblicua</b>, una recta <i>y</i> = <i>mx</i> + <i>b</i> que se halla dividiendo (1.11). Aquí es <i>y</i> = <i>x</i> + ${M.SLANT7[1]}. Una gráfica puede cruzar una asíntota horizontal u oblicua; la asíntota solo describe los extremos.</p>`,
    cam: cam('endrat', 19.5, { az: 6, dy: 0.1 }), lit: 'erEq', look: {}, scene: 'endrat',
    fig: "Tres casos de grado",
  },
  {
    kicker: '1.8', title: "Funciones racionales y ceros", sub: "donde el numerador es cero y el denominador no",
    body: `
      <p class="lede">Los ceros reales de ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} son los ceros reales del numerador <i>p</i> que están en el dominio de <i>r</i>: entradas donde <i>p</i> es 0 y <i>q</i> no.</p>
      <p>Para ${tex.inline(String.raw`r(x) = \dfrac{(x + 2)(x - 1)}{(x + 1)(x - 3)}`)}, los ceros son ${M.ZEROS8.map(z => g(z)).join(' and ')}. Las entradas ${M.VA8.map(z => g(z)).join(' and ')} no están en el dominio: ahí el denominador es 0, y la gráfica tiene asíntotas verticales (1.9).</p>
      <p>La salida solo puede cambiar de signo en un cero o donde <i>r</i> no está definida. Así que esas cuatro entradas dividen la recta numérica en intervalos, y una entrada de prueba en cada uno da el signo en todo el intervalo:</p>
      ${rows(['interval', "<i>x</i> &lt; −2", "−2 &lt; <i>x</i> &lt; −1", "−1 &lt; <i>x</i> &lt; 1", "1 &lt; <i>x</i> &lt; 3", "<i>x</i> &gt; 3"], [["<i>x</i> de prueba", ...M.TEST8.map(x => g(x))], ["<i>r</i>(<i>x</i>)", ...M.TEST8.map(x => g(M.r8(x), 2))], ['sign', ...M.TEST8.map(x => sign(M.r8(x)))]])}
      <p>Eso resuelve inecuaciones. ${tex.inline(String.raw`r(x) \ge 0`)} donde la gráfica está sobre el eje o por encima, en rojo: <i>x</i> ≤ −2, o −1 &lt; <i>x</i> ≤ 1, o <i>x</i> &gt; 3. Los ceros se incluyen (ahí <i>r</i> = 0); las asíntotas nunca.</p>
      <p>Un cero del numerador que también es cero del denominador no es un cero de <i>r</i>. Eso es un hueco o una asíntota (1.10).</p>`,
    cam: cam('ratzero', 16, { az: -6 }), lit: 'r8Zeros', look: {}, scene: 'ratzero',
    fig: "Ceros y una tabla de signos",
  },
  {
    kicker: '1.9', title: "Funciones racionales y asíntotas verticales", sub: "donde el denominador es cero, y sigue siendo cero",
    body: `
      <p class="lede">Si <i>a</i> es un cero real del denominador y no del numerador, o es un cero del denominador con mayor multiplicidad, entonces la recta <i>x</i> = <i>a</i> es una <b>asíntota vertical</b> de <i>r</i>. Cerca de ella, las salidas crecen sin cota.</p>
      <p>Para ${tex.inline(String.raw`r(x) = \dfrac{4}{(x + 1)(x - 2)^2}`)} el denominador es 0 en ${M.VA9.map(z => g(z)).join(' and ')}, y el numerador nunca lo es:</p>
      ${rows(["<i>x</i>", '−1.01', '−0.99', '1.99', '2.01'], [["<i>r</i>(<i>x</i>)", ...[-1.01, -0.99, 1.99, 2.01].map(x => g(M.r9(x), 0))]])}
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to -1^-} r(x) &= -\infty \\ \lim_{x\to -1^+} r(x) &= \infty \\ \lim_{x\to 2^\pm} r(x) &= \infty \end{aligned}`)}</div>
      <p>El signo a cada lado sale de los factores. Cerca de <i>x</i> = −1 el factor <i>x</i> + 1 cambia de signo, así que los dos lados van en sentidos opuestos. Cerca de <i>x</i> = 2 el factor está al cuadrado, positivo a ambos lados, así que ambos lados suben. Multiplicidad impar: direcciones opuestas; par: la misma dirección.</p>
      <p>${tex.inline(String.raw`\lim_{x\to a^+}`)} significa que <i>x</i> se acerca a <i>a</i> por la derecha, con valores mayores que <i>a</i>; ${tex.inline(String.raw`\lim_{x\to a^-}`)}, por la izquierda.</p>`,
    cam: cam('vasym', 15, { az: 8 }), lit: 'vaEven', look: {}, scene: 'vasym',
    fig: "Asíntotas impares y pares",
  },
  {
    kicker: '1.10', title: "Funciones racionales y huecos", sub: "un factor que se cancela",
    body: `
      <p class="lede">Si <i>a</i> es un cero tanto del numerador como del denominador, con multiplicidad en el numerador al menos tan grande como en el denominador, la gráfica tiene un <b>hueco</b> en <i>x</i> = <i>a</i>: un solo punto faltante.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} r(x) &= \frac{x^2 + x - 6}{x^2 - x - 2} \\ &= \frac{(x - 2)(x + 3)}{(x - 2)(x + 1)} \\ &= \frac{x + 3}{x + 1}, \quad x \ne 2 \end{aligned}`)}</div>
      <p>El factor <i>x</i> − 2 se cancela, una vez arriba y una vez abajo, así que <i>x</i> = ${M.HOLE10[0]} es un hueco. Su altura es el valor que da ahí la forma simplificada, que también es el límite al que se acercan ambos lados:</p>
      <div class="eq">${tex(String.raw`\lim_{x\to 2} r(x) = \frac{2 + 3}{2 + 1} = \frac{5}{3}`)}</div>
      <p>El factor <i>x</i> + 1 no se cancela, así que <i>x</i> = ${M.VA10} es una asíntota vertical; queda <i>x</i> + 3 arriba, así que <i>x</i> = ${M.ZERO10} es el único cero. Observa que 2 no es un cero, aunque hace 0 el numerador.</p>
      <p>Si la multiplicidad es mayor en el denominador, al cancelar queda un factor abajo, y el resultado es una asíntota, no un hueco: ${tex.inline(String.raw`\dfrac{x - 2}{(x - 2)^2} = \dfrac{1}{x - 2}`)} tiene una asíntota vertical en <i>x</i> = 2.</p>`,
    cam: cam('holes', 15.5, { az: -8 }), lit: 'hlHole', look: {}, scene: 'holes',
    fig: "Un hueco en (2, 5/3)",
  },
  {
    kicker: '1.11', title: "Representaciones equivalentes de expresiones polinomiales y racionales", sub: "factorizada, estándar, dividida, desarrollada",
    body: `
      <p class="lede">Una misma función se puede escribir de varias maneras. Cada forma muestra algo que las otras ocultan.</p>
      <ul class="rules">
        <li>La <b>forma estándar</b> ${tex.inline("x^3 - 2x^2 - 5x + 6")} muestra el término principal (comportamiento en los extremos) y la intersección con el eje <i>y</i>, 6.</li>
        <li>La <b>forma factorizada</b> ${tex.inline("(x + 2)(x - 1)(x - 3)")} muestra los ceros y, en una función racional, las asíntotas y los huecos.</li>
      </ul>
      <p>La <b>división larga de polinomios</b> reescribe una función racional como un polinomio más una fracción residual. Divide ${tex.inline("x^2 + x + 1")} entre ${tex.inline("x - 1")}: <i>x</i>(<i>x</i> − 1) quita <i>x</i>² − <i>x</i>, y deja 2<i>x</i> + 1; 2(<i>x</i> − 1) quita 2<i>x</i> − 2, y deja ${M.REM11}.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + x + 1 = (x - 1)(x + ${M.Q11[1]}) + ${M.REM11} \\ \frac{x^2 + x + 1}{x - 1} = x + ${M.Q11[1]} + \frac{${M.REM11}}{x - 1} \end{gathered}`)}</div>
      <p>Al crecer |<i>x</i>| el término residual (la brecha azul) se reduce a 0, así que el cociente <i>y</i> = <i>x</i> + ${M.Q11[1]} es la asíntota oblicua. En general, si <i>p</i> = <i>q</i>·<i>s</i> + <i>t</i>, entonces <i>p</i>/<i>q</i> = <i>s</i> + <i>t</i>/<i>q</i>. Un residuo de 0 significa que el divisor es un factor.</p>
      <p>El <b>teorema del binomio</b> desarrolla ${tex.inline("(a + b)^n")} con los números de la fila <i>n</i> del triángulo de Pascal, cada uno la suma de los dos que tiene encima:</p>
      <div class="eq">${tex(String.raw`(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k`)}</div>
      <p>La fila ${M.BIN11} es ${M.PASCAL[M.BIN11].join(', ')}, así que ${tex.inline(String.raw`(x + ${M.B11})^${M.BIN11} = x^3 + 3x^2(${M.B11}) + 3x(${M.B11})^2 + ${M.B11}^3 = x^3 + ${M.binTerms(M.BIN11, M.B11)[1]}x^2 + ${M.binTerms(M.BIN11, M.B11)[2]}x + ${M.binTerms(M.BIN11, M.B11)[3]}`)}.</p>`,
    cam: cam('equiv', 21, { az: 6, dx: 0.1 }), lit: 'eqGap', look: {}, scene: 'equiv',
    fig: "División y el triángulo de Pascal",
  },
  {
    kicker: '1.12', title: "Transformaciones de funciones", sub: "desplazamientos, estiramientos y reflexiones",
    body: `
      <p class="lede">Se puede construir una función nueva a partir de una función madre <i>f</i> desplazando y estirando su gráfica. La gráfica roja es ${tex.inline(String.raw`g(x) = a\,f\big(b(x - h)\big) + k`)}, construida a partir de la gris ${tex.inline("f(x) = x^3 - 3x")} en [−2, 2]; la figura cambia <i>h</i>, <i>k</i>, <i>a</i> y <i>b</i> de uno en uno.</p>
      ${rows(['form', "la gráfica de <i>f</i> está"], [["<i>f</i>(<i>x</i>) + <i>k</i>", "trasladada verticalmente <i>k</i> unidades (hacia arriba si <i>k</i> &gt; 0)"], ["<i>f</i>(<i>x</i> − <i>h</i>)", "trasladada horizontalmente <i>h</i> unidades (hacia la derecha si <i>h</i> &gt; 0); <i>f</i>(<i>x</i> + <i>h</i>) la mueve a la izquierda"], ["<i>a</i>·<i>f</i>(<i>x</i>)", "dilatada verticalmente por |<i>a</i>|; reflejada respecto al eje <i>x</i> si <i>a</i> &lt; 0"], ["<i>f</i>(<i>bx</i>)", "dilatada horizontalmente por 1/|<i>b</i>|; reflejada respecto al eje <i>y</i> si <i>b</i> &lt; 0"]])}
      <p>Los cambios aditivos trasladan; los multiplicativos dilatan. Los cambios fuera de <i>f</i> actúan sobre las salidas y hacen lo que dicen; los de dentro actúan sobre las entradas y hacen lo contrario: <i>x</i> − ${FIN.h} mueve a la derecha, y <i>b</i> = ${FIN.b} comprime la gráfica a la mitad de su ancho.</p>
      <p>El dominio y el rango se mueven con la gráfica. Al final de la animación de la figura, <i>h</i> = ${FIN.h}, <i>k</i> = ${FIN.k}, <i>a</i> = ${FIN.a}, <i>b</i> = ${FIN.b}:</p>
      <div class="eq">${tex(String.raw`g(x) = ${FIN.a}\,f\big(${FIN.b}(x - ${FIN.h})\big) + ${FIN.k}`)}</div>
      <p>El dominio [−2, 2] se comprime por 1/${FIN.b} y se desplaza ${FIN.h}: [${g(DOMF[0])}, ${g(DOMF[1])}]. El rango [−2, 2] se estira por ${FIN.a} y se desplaza hacia arriba ${FIN.k}: [${g(RANF[0])}, ${g(RANF[1])}]. Las barras azules de los ejes muestran ambos.</p>`,
    cam: cam('transform', 15, { az: -6, dy: 0.2 }), lit: 'tfLive', look: {}, scene: 'transform',
    fig: "g(x) = a·f(b(x − h)) + k",
  },
  {
    kicker: '1.13', title: "Selección de un modelo de función y formulación de supuestos", sub: "qué tipo de función se ajusta, y en qué dominio",
    body: `
      <p class="lede">Para modelar datos, elige el tipo de función cuyo patrón de cambio coincida con el de los datos, y luego enuncia los supuestos y el dominio en el que el modelo tiene sentido.</p>
      <p>Se lanza una pelota hacia arriba; su altura se mide cada segundo (datos hipotéticos):</p>
      ${rows(["<i>t</i> (s)", ...M.T13.map(String)], [["<i>h</i> (m)", ...M.H13.map(h => g(h))], ['change', ...M.D1_13.map(d => g(d))], ["cambio del cambio", ...M.D2_13.map(d => g(d))]])}
      <p>Las primeras diferencias no son constantes, así que un modelo lineal es incorrecto: la recta discontinua por los dos primeros puntos predice ${g(M.lin13(4))} m en <i>t</i> = 4, frente a los ${g(M.H13[4])} m medidos. Las segundas diferencias son constantes, ${g(M.D2_13[0])}, así que una cuadrática se ajusta exactamente:</p>
      <div class="eq">${tex(String.raw`h(t) = -5t^2 + 20t + 1`)}</div>
      <ul class="rules">
        <li><b>lineal</b>: tasa de cambio más o menos constante;</li>
        <li><b>cuadrática</b>: tasas que cambian a un ritmo más o menos constante, o datos que suben y luego bajan simétricamente respecto a un valor extremo;</li>
        <li><b>cúbica</b> o de grado mayor: más giros, o tasas cuya propia tasa cambia;</li>
        <li><b>por partes</b>: patrones distintos en distintos tramos de la entrada;</li>
        <li><b>racional</b>: cantidades inversamente proporcionales, o que se estabilizan hacia un valor.</li>
      </ul>
      <p><b>Supuestos.</b> Este modelo ignora la resistencia del aire y vale solo mientras la pelota está en el aire: desde el lanzamiento hasta que <i>h</i>(<i>t</i>) = 0, 0 ≤ <i>t</i> ≤ ${f(M.LAND13)}. Fuera de ese dominio, sus salidas (alturas negativas) no significan nada.</p>`,
    cam: cam('select', 14.5, { az: 6 }), lit: 'selModel', look: {}, scene: 'select',
    fig: "Una recta que falla, una parábola que se ajusta",
  },
  {
    kicker: '1.14', title: "Construcción y aplicación de modelos de funciones", sub: "de una situación a una función, y de vuelta",
    body: `
      <p class="lede">Construir un modelo significa nombrar la entrada, escribir la salida en términos de ella a partir de la geometría o las reglas de la situación, y hallar el dominio que la situación permite. Entonces el modelo responde preguntas.</p>
      <p>Corta un cuadrado de <i>x</i> × <i>x</i> en cada esquina de una hoja de ${M.L14} × ${M.W14} pulgadas y dobla los lados hacia arriba. La caja tiene <i>x</i> de profundidad, ${M.L14} − 2<i>x</i> de largo y ${M.W14} − 2<i>x</i> de ancho:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} V(x) = x(${M.L14} - 2x)(${M.W14} - 2x) \\ ${M.DOM14[0]} < x < ${M.DOM14[1]} \end{gathered}`)}</div>
      <p>El dominio sale de la situación: un corte debe tener tamaño positivo, y el lado de ${M.W14} pulgadas se agota en <i>x</i> = ${M.DOM14[1]}. El resto del comportamiento de la cúbica (volúmenes negativos más allá) queda fuera del modelo.</p>
      <ul class="rules">
        <li><b>La caja más grande</b>: en la gráfica (o con una calculadora), el máximo está en <i>x</i> ≈ ${f(M.XMAX14)} in, <i>V</i> ≈ ${f(M.VMAX14, 1)} in³.</li>
        <li><b>Una caja de ${M.GOAL14} in³</b>: resuelve <i>V</i>(<i>x</i>) = ${M.GOAL14}. Una solución es exacta, <i>x</i> = ${g(M.SOL14[0])}: ${g(M.SOL14[0])} · ${M.L14 - 2 * M.SOL14[0]} · ${M.W14 - 2 * M.SOL14[0]} = ${M.GOAL14}. La otra es <i>x</i> ≈ ${f(M.SOL14[1])}.</li>
      </ul>
      <p>Otros modelos se construyen de la misma manera. Un polinomio de grado <i>n</i> se puede ajustar a <i>n</i> + 1 puntos con entradas distintas; un modelo racional sirve para un cociente, como un costo promedio ${tex.inline(String.raw`C(n) = \dfrac{500 + 3n}{n}`)} dólares por artículo, cuya asíntota horizontal, 3, es el costo por artículo una vez que los $500 fijos se reparten entre muchos. Da siempre las respuestas en las unidades de la situación, y compruébalas con sus límites.</p>`,
    cam: cam('model', 18.5, { az: -6, dx: 0.5 }), lit: 'mdBox', look: {}, scene: 'model',
    fig: "Una caja abierta y su volumen",
  },
];

const r = (x, n = 3) => g(x, n);
const sw = s => s.c;
export const PLATES = {
  // opener
  cubic0: { text: "Un polinomio de grado 3: tres factores lineales, así que tres ceros. Sube hasta un máximo local, baja hasta un mínimo local y luego sube para siempre.", facts: () => [['p(0)', r(M.p0(0))], ['degree', '3']] },
  zeros0: { text: "Cada factor x − a produce un cero en x = a. La gráfica cruza el eje x en cada uno, porque todos tienen multiplicidad 1.", facts: () => M.ZEROS0.map(z => [`p(${g(z)})`, '0']) },
  sec0: { text: "La recta que pasa por la curva en los dos extremos de un intervalo. Su pendiente, el cambio en la salida entre el cambio en la entrada, es la tasa de cambio promedio ahí.", facts: s => { const a = M.sec0(sw(s)), b = a + M.W0; return [['interval', `[${r(a, 2)}, ${r(b, 2)}]`], ['slope', r(M.aroc(M.p0, a, b), 2)]]; } },
  // 1.1
  tdUp: { text: "Donde f es creciente: una entrada mayor siempre da una salida mayor.", facts: () => [['increasing', `x < ${M.TURN1[0]}, x > ${M.TURN1[1]}`]] },
  tdDown: { text: "Donde f es decreciente: de (−1, 2) hasta (1, −2), una entrada mayor da una salida menor.", facts: () => [['decreasing', `${M.TURN1[0]} < x < ${M.TURN1[1]}`]] },
  tdPt: { text: "Una entrada y su salida. Al moverse la entrada hacia la derecha, observa si la salida sube o baja.", facts: s => { const x = M.pt1(sw(s)); return [['x', r(x, 2)], ['f(x)', r(M.f1(x), 2)]]; } },
  // 1.2
  rtCurve: { text: "f(x) = x²/2. Su tasa de cambio en cualquier x es el propio x, así que es más empinada cuanto más a la derecha vayas.", facts: () => [[`f(${M.A2})`, r(M.f2(M.A2))]] },
  rtPoint: { text: "El punto donde se quiere la tasa de cambio. Un solo punto no muestra ningún cambio; los puntos cercanos sí.", facts: () => [['point', `(${M.A2}, ${r(M.f2(M.A2))})`]] },
  rtSec: { text: "Secantes en [2 − h, 2] y [2, 2 + h]. La pendiente izquierda queda un poco por debajo de la tasa en 2, la derecha un poco por encima; ambas se acercan al reducirse h.", facts: s => { const h = M.h2(sw(s)); return [['h', r(h)], ["pendiente izquierda", r(M.aroc(M.f2, M.A2 - h, M.A2))], ["pendiente derecha", r(M.aroc(M.f2, M.A2, M.A2 + h))]]; } },
  rtTan: { text: "La recta tangente en (2, 2), y = 2x − 2. Su pendiente es la tasa de cambio en x = 2.", facts: () => [['slope', `${M.RATE2}`]] },
  // 1.3
  lqLine: { text: "y = 2x + 1. Su gráfica es una recta: la misma tasa de cambio, 2, en todas partes.", facts: () => [['slope', `${M.D1L[0]}`]] },
  lqQuad: { text: "y = x² − 4x + 5 = (x − 2)² + 1. Su vértice (2, 1) es donde los cambios pasan de negativos a positivos.", facts: () => [['vertex', '(2, 1)']] },
  lqLSteps: { text: "Cada tramo gris mide 1; cada aumento rojo es el cambio en la salida. En una recta, todos son iguales.", facts: () => [['changes', M.D1L.join(', ')]] },
  lqQSteps: { text: "En la parábola, los aumentos crecen en la misma cantidad en cada paso: las segundas diferencias son constantes.", facts: () => [['changes', M.D1Q.map(d => g(d)).join(', ')], ["cambio del cambio", `${M.D2Q[0]}`]] },
  // 1.4
  p4Curve: { text: "x⁴/4 − 2x² + 1, una función par de grado 4. Ambos extremos suben, así que tiene un mínimo global pero no un máximo global.", facts: () => [['degree', '4'], ["coeficiente principal", '1/4']] },
  p4Ext: { text: "Los puntos de giro. En cada uno, la tasa de cambio cambia de signo: de positiva a negativa en el máximo, de negativa a positiva en los mínimos.", facts: () => [["máx. local", `(${M.MAX4}, ${g(M.VMAX4)})`], ["mín. global", `(±2, ${g(M.VMIN4)})`]] },
  p4Inf: { text: "Puntos de inflexión. La tasa de cambio deja de disminuir y empieza a aumentar (o al revés), así que la gráfica pasa de cóncava hacia abajo a cóncava hacia arriba.", facts: () => [['x', `±${r(M.INF4)}`], ['y', r(M.p4(M.INF4))]] },
  p4Tan: { text: "La pendiente en el punto móvil: positiva donde p crece, negativa donde decrece, 0 en cada punto de giro.", facts: s => { const x = M.x4(sw(s)); return [['x', r(x, 2)], ["tasa de cambio", r(M.r4(x), 2)]]; } },
  // 1.5
  cxCurve: { text: "El polinomio de grado 5 con el último factor x² + q. En q = 1 es el ejemplo de la página; su gráfica toca el eje en −2 y lo cruza en 1.", facts: s => [['q', r(M.q5(sw(s)), 2)], ['degree', `${M.DEG5}`]] },
  cxReal: { text: "Los ceros que nunca se mueven: −2, del factor al cuadrado (toca), y 1 (cruza). También están en el eje real del plano complejo.", facts: () => M.REAL5.map(([z, k]) => [`x = ${g(z)}`, `multiplicity ${k}`]) },
  cxPair: { text: "Los ceros de x² + q. Para q < 0 son reales y la gráfica cruza el eje ahí; para q > 0 son un par conjugado, ±i√q, y la gráfica nunca llega a ellos.", facts: s => { const q = M.q5(sw(s)), { real, v } = M.pair5(q); return [['q', r(q, 2)], ['zeros', real ? `±${r(v, 2)}` : `±${r(v, 2)}i`]]; } },
  // 1.6
  endLead: { text: "El término principal −x³. Alejar la vista por s convierte −x³ en −(sx)³/s³ = −x³: se ve igual a cualquier escala.", facts: () => [["x → ∞", '−∞'], ["x → −∞", '∞']] },
  endP: { text: "El polinomio con el zoom actual. Sus términos de menor grado crecen más despacio que x³, así que, alejando lo suficiente, desaparecen en el término principal.", facts: s => { const z = M.zoom6(sw(s)); return [['window', `|x| ≤ ${r(X6 * z, 1)}`], ["p(x)/(−x³) en el borde", r(M.p6(X6 * z) / M.lead6(X6 * z), 3)]]; } },
  // 1.7
  erLow: { text: "3x/(x² + 1): el denominador crece más que el numerador, así que las salidas se reducen hacia 0 en ambos extremos.", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7a(x))]]; } },
  erEq: { text: "(2x² − 1)/(x² + 2): numerador y denominador crecen al mismo ritmo, así que las salidas se acercan al cociente de los coeficientes principales, 2.", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7b(x))]]; } },
  erSlant: { text: "(x² + x + 1)/(x − 1): el numerador tiene un grado más, así que la gráfica sigue la recta y = x + 2. También tiene una asíntota vertical en x = 1.", facts: s => { const x = M.far7(sw(s)); return [['r(x) − (x + 2)', r(M.r7c(x) - M.slant11(x))]]; } },
  // 1.8
  r8Sign: { text: "Roja donde la gráfica está por encima del eje x, azul donde está por debajo. El color cambia solo en un cero o en una asíntota.", facts: () => [["r(x) ≥ 0", "x ≤ −2, −1 < x ≤ 1, x > 3"]] },
  r8Curve: { text: "La función racional. Factorizada, sus ceros y asíntotas se leen directamente.", facts: () => [['zeros', M.ZEROS8.map(z => g(z)).join(', ')], ["fuera del dominio", M.VA8.map(z => g(z)).join(', ')]] },
  r8VA: { text: "x = −1 y x = 3 hacen 0 el denominador y no el numerador: asíntotas verticales. Grados iguales dan la asíntota horizontal y = 1.", facts: () => [['vertical', "x = −1, x = 3"], ['horizontal', `y = ${M.HA8}`]] },
  r8Zeros: { text: "Los ceros, donde el numerador es 0 y el denominador no. Cada uno tiene multiplicidad 1, así que la gráfica cruza el eje ahí.", facts: () => M.ZEROS8.map(z => [`r(${g(z)})`, '0']) },
  r8Probe: { text: "Una entrada de prueba que avanza. Su salida tiene el signo de todo el intervalo en que está.", facts: s => { const x = M.x8(sw(s)), y = M.r8(x); return [['x', r(x, 2)], ['r(x)', Number.isFinite(y) ? r(y, 2) : 'undefined']]; } },
  // 1.9
  vaCurve: { text: "4/((x + 1)(x − 2)²): nunca es 0, porque el numerador es 4; tiende a 0 en ambos extremos.", facts: () => [['r(0)', r(M.r9(0))], ['r(3)', r(M.r9(3))]] },
  vaOdd: { text: "x + 1 cambia de signo en −1, así que las salidas se hunden a −∞ a la izquierda y suben a ∞ a la derecha.", facts: s => { const h = M.h9(sw(s)); return [['r(−1 − h)', r(M.r9(-1 - h), 1)], ['r(−1 + h)', r(M.r9(-1 + h), 1)]]; } },
  vaEven: { text: "(x − 2)² es positivo a ambos lados de 2, así que las salidas suben a ∞ en ambos lados.", facts: s => { const h = M.h9(sw(s)); return [['r(2 − h)', r(M.r9(2 - h), 1)], ['r(2 + h)', r(M.r9(2 + h), 1)]]; } },
  // 1.10
  hlCurve: { text: "La misma gráfica que (x + 3)/(x + 1), con un punto quitado en x = 2.", facts: () => [['simplified', "(x + 3)/(x + 1)"]] },
  hlHole: { text: "x − 2 es un factor tanto del numerador como del denominador, una vez cada uno, así que se cancela. Falta el punto (2, 5/3): r(2) no está definida, pero el límite ahí es 5/3.", facts: () => [['r(2)', 'undefined'], ['limit', r(M.HOLE10[1])]] },
  hlVA: { text: "x + 1 no se cancela: una asíntota vertical en x = −1. Grados iguales: una asíntota horizontal en y = 1.", facts: () => [['vertical', `x = ${M.VA10}`], ['horizontal', `y = ${M.HA10}`]] },
  hlZero: { text: "El único cero, −3, del factor x + 3 que queda en el numerador.", facts: () => [[`r(${M.ZERO10})`, '0']] },
  hlPts: { text: "Puntos que se acercan a x = 2 por cada lado. Ambas alturas tienden a 5/3, la altura del hueco.", facts: s => { const h = M.h10(sw(s)); return [['left', r(M.r10(2 - h))], ['right', r(M.r10(2 + h))]]; } },
  // 1.11
  eqCurve: { text: "La función racional y su forma dividida: x + 2 más una fracción residual que se desvanece en los extremos.", facts: () => [['quotient', "x + 2"], ['remainder', `${M.REM11}`]] },
  eqSlant: { text: "El cociente y = x + 2. Lejos de x = 1, la gráfica corre a su lado: la asíntota oblicua.", facts: () => [['slope', `${M.Q11[0]}`], ['intercept', `${M.Q11[1]}`]] },
  eqGap: { text: "La brecha entre la curva y la recta en la x móvil: exactamente el término residual 3/(x − 1), que se reduce al crecer x.", facts: s => { const x = M.x11(sw(s)); return [['x', r(x, 2)], ["3/(x − 1)", r(M.REM11 / (x - M.D11))]]; } },
  pascal: { text: "Cada número es la suma de los dos que tiene encima. La fila n da los coeficientes de (a + b)ⁿ; la fila 3, en rojo, da (x + 2)³.", facts: () => [["fila 3", M.PASCAL[3].join(' ')], ["fila 4", M.PASCAL[4].join(' ')]] },
  // 1.12
  tfParent: { text: "La función madre x³ − 3x, restringida a [−2, 2]. En ese dominio su rango es [−2, 2].", facts: () => [['domain', '[−2, 2]'], ['range', '[−2, 2]']] },
  tfLive: { text: "g(x) = a·f(b(x − h)) + k. La animación cambia h (a la derecha), k (hacia arriba), a (más alta), b (más angosta), y luego los regresa.", facts: s => { const p = M.tf12(sw(s)); return [['h', r(p.h, 2)], ['k', r(p.k, 2)], ['a', r(p.a, 2)], ['b', r(p.b, 2)]]; } },
  tfSpans: { text: "El dominio de g sobre el eje x y su rango sobre el eje y. h y b mueven el dominio; k y a mueven el rango.", facts: s => { const p = M.tf12(sw(s)), d = M.dom12(p), q = M.range12(p); return [['domain', `[${r(d[0], 2)}, ${r(d[1], 2)}]`], ['range', `[${r(q[0], 2)}, ${r(q[1], 2)}]`]]; } },
  // 1.13
  selLine: { text: "h = 15t + 1, por los dos primeros puntos de datos. Supone una tasa de cambio constante, que los datos no tienen.", facts: () => [["predice h(4)", `${g(M.lin13(4))} m`], ['measured', `${g(M.H13[4])} m`]] },
  selModel: { text: "h = −5t² + 20t + 1 pasa por todos los puntos de datos: las segundas diferencias son constantes, −10.", facts: () => [['peak', `(2, ${g(M.m13(2))})`], ['lands', `t ≈ ${r(M.LAND13, 2)} s`]] },
  selData: { text: "Alturas medidas una vez por segundo (hipotéticas). Simétricas respecto a t = 2, con un solo máximo: señal de una cuadrática.", facts: () => M.T13.map((t, i) => [`t = ${t}`, `${g(M.H13[i])} m`]) },
  selDomain: { text: "Las entradas en que el modelo tiene sentido: desde el lanzamiento, t = 0, hasta la caída, donde h = 0.", facts: () => [['domain', `0 ≤ t ≤ ${r(M.LAND13, 2)}`]] },
  selBall: { text: "La altura de la pelota según el modelo en el instante móvil.", facts: s => { const t = M.t13(sw(s)); return [['t', `${r(t, 2)} s`], ['h', `${r(M.m13(t), 2)} m`]]; } },
  // 1.14
  mdCurve: { text: "V(x) = x(12 − 2x)(8 − 2x), una cúbica, restringida al dominio que permite la caja, 0 < x < 4.", facts: () => [['V(1)', `${g(M.V14(1))} in³`], ['V(2)', `${g(M.V14(2))} in³`]] },
  mdMax: { text: "El volumen máximo, leído en la gráfica: donde la tasa de cambio de V pasa de positiva a negativa.", facts: () => [['x', `≈ ${r(M.XMAX14, 2)} in`], ['V', `≈ ${r(M.VMAX14, 1)} in³`]] },
  mdGoal: { text: `El nivel V = ${M.GOAL14}. Corta la gráfica dos veces dentro del dominio: dos cajas distintas contienen ${M.GOAL14} in³.`, facts: () => M.SOL14.map(x => ['x', `${r(x, 2)} in`]) },
  mdPt: { text: "El corte actual y el volumen de la caja que forma.", facts: s => { const x = M.x14(sw(s)); return [['x', `${r(x, 2)} in`], ['V(x)', `${r(M.V14(x), 1)} in³`]]; } },
  mdBox: { text: "La caja del corte actual: x de profundidad, 12 − 2x de largo, 8 − 2x de ancho. El contorno gris es la hoja original; las esquinas son lo que se cortó.", facts: s => { const x = M.x14(sw(s)); return [['depth', `${r(x, 2)} in`], ['base', `${r(M.L14 - 2 * x, 2)} × ${r(M.W14 - 2 * x, 2)} in`], ['volume', `${r(M.V14(x), 1)} in³`]]; } },
};
