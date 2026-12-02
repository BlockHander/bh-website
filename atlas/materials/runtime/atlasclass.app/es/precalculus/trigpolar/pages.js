// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const p = M.piStr;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { PI } = M, W = M.WHEEL, R2 = M.RAD.R, X2 = M.RAD.EX;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Funciones trigonométricas y polares", sub: "dar vueltas, y otra vez vueltas",
    body: `
      <p class="lede">Un punto da vueltas a un círculo. Su altura sube, baja y vuelve a subir, repitiéndose siempre. Las funciones que describen esa altura y ese ancho son el <b>seno</b> y el <b>coseno</b>, y todo lo de este capítulo crece a partir de ellas.</p>
      <p>La figura hace girar un punto en el <b>círculo unitario</b> (radio 1). Su altura, llevada hacia la derecha, dibuja la gráfica de ${tex.inline(String.raw`y = \sin\theta`)} contra el ángulo θ: sube hasta 1 en un cuarto de vuelta, regresa a 0 en media vuelta, baja hasta −1 y vuelve al inicio tras una vuelta completa, θ = 2π.</p>
      <p>El capítulo construye las funciones trigonométricas a partir del círculo (3.1–3.4), las moldea en <b>sinusoides</b> que modelan las mareas, las ruedas y las estaciones (3.5–3.7), añade la tangente, las inversas y las recíprocas (3.8–3.11), y las identidades que las enlazan (3.12). Termina con las <b>coordenadas polares</b>, donde un punto se nombra por su distancia y su ángulo, y con las curvas que dibujan (3.13–3.15).</p>
      <p>Esta es la Unidad 3 de AP Precalculus, cerca de 30–35% del examen.</p>`,
    cam: cam('open', 21, { az: -8, el: 5 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "El círculo unitario y la curva seno",
  },
  {
    kicker: '3.1', title: "Fenómenos periódicos", sub: "el mismo patrón, una y otra vez",
    body: `
      <p class="lede">Una función es <b>periódica</b> si sus salidas se repiten a intervalos regulares: existe un número positivo <i>k</i> con <i>f</i>(<i>x</i> + <i>k</i>) = <i>f</i>(<i>x</i>) para todo <i>x</i>. El menor <i>k</i> de este tipo es el <b>periodo</b>.</p>
      <p>Las mareas, las horas de luz del día, un latido y una rueda que gira son todos periódicos. Un periodo de la gráfica, un <b>ciclo</b>, determina toda la función: cada otro ciclo es una copia desplazada un múltiplo del periodo.</p>
      <p>La figura grafica ${tex.inline(String.raw`g(x) = 2\sin\left(\tfrac{\pi x}{2}\right) + \sin(\pi x)`)}, con periodo ${M.PER.P}. El tramo rojo es un ciclo; los dos puntos rojos, separados ${M.PER.P}, siempre están a la misma altura:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} g(x + ${M.PER.P}) = g(x) \\ g(13) = g(9) = g(5) = g(1) = ${g(M.g1(1))} \end{gathered}`)}</div>
      <p>Lo que ocurre en un ciclo ocurre en todos los ciclos. <i>g</i> alcanza su máximo ${g(M.G1MAX)} en <i>x</i> = 2/3, y también en 2/3 + 4<i>k</i> para todo entero <i>k</i>. Los intervalos donde crece o decrece, y donde es cóncava hacia arriba o hacia abajo, se repiten de la misma forma. También la tasa de cambio promedio: en cualquier intervalo de un periodo completo es 0, porque la función termina donde empezó.</p>`,
    cam: cam('per', 19, { az: -8 }), lit: 'perCycle', look: {}, scene: 'per',
    fig: "Un ciclo, repetido",
  },
  {
    kicker: '3.2', title: "Seno, coseno y tangente", sub: "un ángulo, medido en radios",
    body: `
      <p class="lede">Un ángulo en <b>posición estándar</b> parte del eje <i>x</i> positivo y gira en sentido contrario a las manecillas del reloj (en el sentido de las manecillas para un ángulo negativo) hasta su <b>lado terminal</b>. Su medida en <b>radianes</b> es el arco que abarca, medido en radios.</p>
      <div class="eq">${tex(String.raw`\theta = \frac{s}{r}, \qquad 2\pi \text{ rad} = 360^\circ`)}</div>
      <p>En el círculo unitario la longitud del arco azul es el propio θ; en el círculo de radio ${R2} el arco rojo es ${R2} veces más largo. Para <b>θ = ${X2}</b> radianes el arco rojo es ${g(M.arc(R2, X2))}, y ${X2} rad = ${X2} · 180°/π ≈ ${f(M.deg(X2), 2)}°.</p>
      <p>Donde el lado terminal corta un círculo de radio <i>r</i>, en el punto (<i>x</i>, <i>y</i>), las tres razones no dependen de <i>r</i>, porque los triángulos son semejantes:</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{y}{r}, \quad \cos\theta = \frac{x}{r}, \quad \tan\theta = \frac{y}{x}`)}</div>
      <p>En θ = ${X2} con radio ${R2}, el punto es (${f(R2 * Math.cos(X2), 3)}, ${f(R2 * Math.sin(X2), 3)}), así que sin ${X2} = ${f(R2 * Math.sin(X2), 3)}/${R2} = ${f(Math.sin(X2), 3)} y cos ${X2} = ${f(Math.cos(X2), 3)}. En el círculo unitario, <i>r</i> = 1 y el punto es simplemente (cos θ, sin θ). La tangente es la pendiente del lado terminal.</p>
      <p>Los ángulos que difieren en un número entero de vueltas, θ y θ + 2π<i>k</i>, comparten el lado terminal, así que tienen el mismo seno, coseno y tangente.</p>`,
    cam: cam('rad', 14.5, { az: 6 }), lit: 'radArc', look: {}, scene: 'rad',
    fig: "Un ángulo como arco, en radios",
  },
  {
    kicker: '3.3', title: "Valores de las funciones seno y coseno", sub: "los ángulos especiales y sus signos",
    body: `
      <p class="lede">Para unos cuantos ángulos, los valores exactos salen de dos triángulos: el triángulo 45°–45°–90° (lados 1, 1, √2) y el triángulo 30°–60°–90° (lados 1, √3, 2), dibujados con hipotenusa 1 dentro del círculo unitario.</p>
      ${rows(['θ', '0', 'π/6', 'π/4', 'π/3', 'π/2'], [["sin θ", '0', '1/2', '√2/2', '√3/2', '1'], ["cos θ", '1', '√3/2', '√2/2', '1/2', '0'], ["tan θ", '0', '√3/3', '1', '√3', 'undefined']])}
      <p>Todos los demás ángulos especiales reutilizan estos números. Su <b>ángulo de referencia</b> es el ángulo agudo entre su lado terminal y el eje <i>x</i>; los valores tienen la magnitud de ese ángulo y los signos de las coordenadas del punto en su cuadrante.</p>
      <p><b>Ejemplo.</b> θ = ${p(M.VAL_EX)} termina en el cuadrante II, con ángulo de referencia ${p(M.refAngle(M.VAL_EX))}. Ahí <i>x</i> &lt; 0 y <i>y</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{2}, \quad \sin\tfrac{5\pi}{6} = \tfrac12 \\ \tan\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{3} \end{gathered}`)}</div>
      <p>Signos por cuadrante: en I las tres son positivas; en II solo el seno; en III solo la tangente; en IV solo el coseno. Y como el punto está en el círculo unitario, todo ángulo tiene ${tex.inline(String.raw`\cos^2\theta + \sin^2\theta = 1`)}, así que ambos valores están en [−1, 1].</p>`,
    cam: cam('val', 14, { az: -6 }), lit: 'valLegs', look: {}, scene: 'val',
    fig: "Los puntos especiales del círculo unitario",
  },
  {
    kicker: '3.4', title: "Gráficas de las funciones seno y coseno", sub: "el círculo, desenrollado",
    body: `
      <p class="lede">Al aumentar θ, el punto del círculo unitario da vueltas y vueltas. Su coordenada <i>y</i>, graficada contra θ, es la curva seno; su coordenada <i>x</i> es la curva coseno.</p>
      <p>Ambas funciones aceptan cualquier entrada real y dan salidas en [−1, 1]. Ambas tienen periodo 2π. Se diferencian en dónde empieza un ciclo:</p>
      ${rows(["<i>x</i>", '0', 'π/2', 'π', '3π/2', '2π'], [["sen <i>x</i>", '0', '1', '0', '−1', '0'], ["cos <i>x</i>", '1', '0', '−1', '0', '1']])}
      <p>Lee el corte de la figura en cualquier <i>x</i>: el punto rojo es sin <i>x</i>, el azul cos <i>x</i>. Donde una está en un máximo o un mínimo, la otra es 0.</p>
      <ul class="rules">
        <li><b>El seno es impar</b>: sin(−<i>x</i>) = −sin <i>x</i>, una gráfica simétrica respecto al origen.</li>
        <li><b>El coseno es par</b>: cos(−<i>x</i>) = cos <i>x</i>, una gráfica simétrica respecto al eje <i>y</i>.</li>
        <li>El seno crece en (−π/2, π/2), mientras el punto sube por el lado derecho del círculo, y decrece en (π/2, 3π/2); el coseno decrece en (0, π) y crece en (π, 2π).</li>
      </ul>
      <p>Cada una es periódica: los ceros del seno están en <i>k</i>π, sus máximos en π/2 + 2<i>k</i>π; los ceros del coseno en π/2 + <i>k</i>π, sus máximos en 2<i>k</i>π.</p>`,
    cam: cam('graph', 19, { az: 6 }), lit: 'gSlice', look: {}, scene: 'graph',
    fig: "sin x y cos x, lado a lado",
  },
  {
    kicker: '3.5', title: "Funciones sinusoidales", sub: "amplitud, línea media, periodo",
    body: `
      <p class="lede">Una <b>función sinusoidal</b> es cualquier transformación del seno. El coseno es una: es el seno desplazado π/2 a la izquierda, ${tex.inline(String.raw`\cos\theta = \sin\left(\theta + \tfrac{\pi}{2}\right)`)}.</p>
      <p>Toda sinusoide oscila entre un máximo y un mínimo. Sus características:</p>
      <ul class="rules">
        <li><b>Línea media</b>: la recta horizontal a medio camino entre ambos, ${tex.inline(String.raw`y = \tfrac{\max + \min}{2}`)}.</li>
        <li><b>Amplitud</b>: la distancia de la línea media a un máximo, ${tex.inline(String.raw`\tfrac{\max - \min}{2}`)}.</li>
        <li><b>Periodo</b>: la longitud de un ciclo; la <b>frecuencia</b> es 1/periodo, los ciclos por unidad de entrada.</li>
      </ul>
      <p><b>Ejemplo.</b> La sinusoide de la figura tiene máximo ${M.SIN5.max} y mínimo ${M.SIN5.min}, y se repite cada ${M.SIN5.P}. Así que la línea media es <i>y</i> = (${M.SIN5.max} + ${M.SIN5.min})/2 = ${M.SIN5.D}, la amplitud (${M.SIN5.max} − ${M.SIN5.min})/2 = ${M.SIN5.A}, la frecuencia 1/${M.SIN5.P}, y</p>
      <div class="eq">${tex(String.raw`y = ${M.SIN5.A}\sin\left(\tfrac{2\pi}{${M.SIN5.P}}x\right) + ${M.SIN5.D} = ${M.SIN5.A}\sin\tfrac{\pi x}{3} + ${M.SIN5.D}`)}</div>
      <p>Sigue la recta tangente roja. Por encima de la línea media la gráfica es cóncava hacia abajo; por debajo, cóncava hacia arriba. Cambia de concavidad, en un <b>punto de inflexión</b>, cada vez que cruza la línea media, que es también donde es más empinada.</p>`,
    cam: cam('sinu', 19, { az: -6 }), lit: 'sTan', look: {}, scene: 'sinu',
    fig: "La línea media, la amplitud y el periodo de una sinusoide",
  },
  {
    kicker: '3.6', title: "Transformaciones de funciones sinusoidales", sub: "cuatro números dan forma a toda onda",
    body: `
      <p class="lede">Toda sinusoide se puede escribir ${tex.inline(String.raw`f(x) = a\sin\big(b(x - h)\big) + d`)} (o lo mismo con coseno). Cada número hace un solo trabajo:</p>
      <ul class="rules">
        <li><b>|<i>a</i>|</b> es la amplitud, un estiramiento vertical; <i>a</i> &lt; 0 también refleja la gráfica respecto a su línea media.</li>
        <li><b><i>b</i></b> es una compresión horizontal: el periodo pasa a ser ${tex.inline(String.raw`\tfrac{2\pi}{|b|}`)}.</li>
        <li><b><i>h</i></b> es el desfase: un ciclo que empezaba en 0 empieza en <i>x</i> = <i>h</i>.</li>
        <li><b><i>d</i></b> es el desplazamiento vertical: la línea media es <i>y</i> = <i>d</i>.</li>
      </ul>
      <p>El CED escribe lo mismo como ${tex.inline(String.raw`a\sin\big(b(\theta + c)\big) + d`)}, con <i>c</i> = −<i>h</i>. La figura convierte la gris ${tex.inline(String.raw`\sin x`)} en la curva roja, un número a la vez:</p>
      <div class="eq">${tex(String.raw`f(x) = ${M.EX6.a}\sin\Big(${M.EX6.b}\big(x - \tfrac{\pi}{4}\big)\Big) + ${M.EX6.d}`)}</div>
      <p>Amplitud ${M.EX6.a}, periodo 2π/${M.EX6.b} = ${p(2 * PI / M.EX6.b)}, desfase ${p(M.EX6.c)} a la derecha, línea media <i>y</i> = ${M.EX6.d}. Así que el rango es [${M.EX6.d - M.EX6.a}, ${M.EX6.d + M.EX6.a}], un ciclo empieza en (${p(M.EX6.c)}, ${M.EX6.d}), y el primer máximo llega un cuarto de periodo después, en <i>x</i> = ${p(M.EX6.c + PI / M.EX6.b / 2)}: <i>f</i>(${p(M.EX6.c + PI / M.EX6.b / 2)}) = ${g(M.f6(M.EX6, M.EX6.c + PI / M.EX6.b / 2))}.</p>
      <p>Cuidado con el orden dentro: ${tex.inline(String.raw`\sin(2x - \tfrac{\pi}{2})`)} = ${tex.inline(String.raw`\sin\big(2(x - \tfrac{\pi}{4})\big)`)} desplaza π/4, no π/2. Factoriza primero <i>b</i>.</p>`,
    cam: cam('trans', 18, { az: 6 }), lit: 'tCurve', look: {}, scene: 'trans',
    fig: "sin x, estirada, comprimida, deslizada y elevada",
  },
  {
    kicker: '3.7', title: "Contexto sinusoidal y modelado de datos", sub: "una rueda, escrita como función",
    body: `
      <p class="lede">Todo lo que se repite suavemente se puede modelar con una sinusoide. Lee el máximo, el mínimo, el periodo y dónde empieza un ciclo, y los cuatro números salen solos.</p>
      <p><b>Ejemplo.</b> Una rueda de la fortuna de radio ${W.R} m tiene su centro a ${W.C} m del suelo y da una vuelta cada ${W.P} minutos. Una persona sube en la parte baja en <i>t</i> = 0.</p>
      <ul class="rules">
        <li>Punto más bajo ${W.C - W.R} m, más alto ${W.C + W.R} m: línea media ${W.C}, amplitud ${W.R}.</li>
        <li>Periodo ${W.P} min, así que <i>b</i> = 2π/${W.P} = ${p(2 * PI / W.P)}.</li>
        <li>El recorrido empieza en un mínimo, la forma de −cos, así que no se necesita desfase.</li>
      </ul>
      <div class="eq">${tex(String.raw`h(t) = ${W.C} - ${W.R}\cos\left(\tfrac{2\pi t}{${W.P}}\right)`)}</div>
      <p>Después de ${W.EX} minutos, <i>h</i>(${W.EX}) = ${W.C} − ${W.R} cos(3π/4) ≈ ${f(M.h7(W.EX), 2)} m. La persona está por encima de ${W.LEVEL} m mientras ${tex.inline(String.raw`\cos\left(\tfrac{2\pi t}{8}\right) < -\tfrac12`)}, de <i>t</i> = ${g(M.ABOVE7[0])} a ${g(M.ABOVE7[1])} min: ${g(M.ABOVE7[1] - M.ABOVE7[0])} minutos de cada vuelta.</p>
      <p>A partir de <b>datos</b>, lee los mismos números en una tabla: la mitad de la diferencia entre el valor más alto y el más bajo es la amplitud, su promedio la línea media, el tiempo entre dos picos el periodo. La regresión sinusoidal de una calculadora los ajusta por mínimos cuadrados.</p>`,
    cam: cam('model', 22, { dx: 0, az: -5 }), lit: 'rider', look: {}, scene: 'model',
    fig: "La altura de una persona, contra el tiempo",
  },
  {
    kicker: '3.8', title: "La función tangente", sub: "una pendiente que se va al infinito",
    body: `
      <p class="lede">${tex.inline(String.raw`\tan\theta = \dfrac{\sin\theta}{\cos\theta}`)} es la pendiente del lado terminal. Prolonga el lado hasta que corte la recta vertical <i>x</i> = 1: la corta a la altura tan θ.</p>
      <p>Cuando θ se acerca a π/2, el lado se levanta, el punto de corte sube sin cota, y la gráfica tiene una <b>asíntota vertical</b>. Dondequiera que cos θ = 0, en θ = π/2 + <i>k</i>π, la tangente no está definida.</p>
      <ul class="rules">
        <li>Periodo π, no 2π: θ y θ + π están en una misma recta por el origen, así que tienen la misma pendiente.</li>
        <li>Ceros en <i>k</i>π, donde sin θ = 0; rango todos los números reales.</li>
        <li>Creciente en cada intervalo entre asíntotas; impar, como el seno.</li>
      </ul>
      <p><b>Ejemplo.</b> ${tex.inline(String.raw`\tan\tfrac{\pi}{3} = \dfrac{\sqrt3/2}{1/2} = \sqrt3 \approx`)} ${f(Math.tan(M.TAN_EX), 3)}.</p>
      <p>La tangente se transforma como el seno: ${tex.inline(String.raw`f(x) = a\tan\big(b(x - h)\big) + d`)} tiene periodo ${tex.inline(String.raw`\tfrac{\pi}{|b|}`)}. Así que ${tex.inline(String.raw`y = 2\tan(3x)`)} tiene periodo π/3 y asíntotas en <i>x</i> = π/6 + <i>k</i>π/3.</p>`,
    cam: cam('tan', 21, { az: -6 }), lit: 'tanRay', look: {}, scene: 'tan',
    fig: "El lado corta x = 1 en tan θ",
  },
  {
    kicker: '3.9', title: "Funciones trigonométricas inversas", sub: "de un valor de vuelta a un ángulo",
    body: `
      <p class="lede">El seno toma cada valor de [−1, 1] infinitas veces, así que tal como está no tiene inversa. Conserva un tramo que tome cada valor una sola vez, y ese tramo sí se puede invertir.</p>
      ${rows(['', "dominio restringido", 'inverse', "su dominio", "su rango"], [['sin', "[−π/2, π/2]", 'arcsin', '[−1, 1]', "[−π/2, π/2]"], ['cos', "[0, π]", 'arccos', '[−1, 1]', "[0, π]"], ['tan', "(−π/2, π/2)", 'arctan', "todos los reales", "(−π/2, π/2)"]])}
      <p>${tex.inline(String.raw`\arcsin x`)} (también ${tex.inline(String.raw`\sin^{-1}x`)}) es el ángulo en [−π/2, π/2] cuyo seno es <i>x</i>. Su gráfica es el tramo conservado del seno reflejado respecto a <i>y</i> = <i>x</i>: en la figura cada punto negro (θ, sin θ) tiene un gemelo rojo (sin θ, θ).</p>
      <p><b>Ejemplos.</b></p>
      <div class="eq">${tex(String.raw`\begin{gathered} \arcsin\tfrac12 = \tfrac{\pi}{6}, \quad \arccos\left(-\tfrac12\right) = \tfrac{2\pi}{3} \\ \arctan 1 = \tfrac{\pi}{4} \end{gathered}`)}</div>
      <p>Una inversa solo deshace su propio rango: ${tex.inline(String.raw`\sin(\arcsin x) = x`)} para todo <i>x</i> en [−1, 1], pero ${tex.inline(String.raw`\arcsin\left(\sin\tfrac{5\pi}{6}\right) = \arcsin\tfrac12 = \tfrac{\pi}{6}`)}, no 5π/6.</p>`,
    cam: cam('inv', 13.5, { az: 6 }), lit: 'iPair', look: {}, scene: 'inv',
    fig: "arcsin como un tramo reflejado del seno",
  },
  {
    kicker: '3.10', title: "Ecuaciones e inecuaciones trigonométricas", sub: "todos los ángulos que cumplen",
    body: `
      <p class="lede">Una ecuación como sin <i>x</i> = <i>k</i> pregunta dónde cruza la curva el nivel <i>y</i> = <i>k</i>. En un periodo suele haber dos respuestas; en todos los reales, infinitas.</p>
      <p><b>Ejemplo.</b> Resuelve ${tex.inline(String.raw`2\sin x - 1 = 0`)} en [0, 2π). Entonces sin <i>x</i> = ${M.EQ.EX}. La inversa da una respuesta, arcsin ${M.EQ.EX} = ${p(Math.asin(M.EQ.EX))}; la simetría del círculo da la otra, π − π/6:</p>
      <div class="eq">${tex(String.raw`x = \tfrac{\pi}{6} \quad\text{or}\quad x = \tfrac{5\pi}{6}`)}</div>
      <p>En todos los reales, se suman vueltas completas: ${tex.inline(String.raw`x = \tfrac{\pi}{6} + 2\pi k`)} o ${tex.inline(String.raw`x = \tfrac{5\pi}{6} + 2\pi k`)} para todo entero <i>k</i>.</p>
      <p>Una <b>inecuación</b> pregunta dónde está la curva por encima o por debajo del nivel. Entre los dos cruces el seno está por encima de ${M.EQ.EX}, así que en [0, 2π)</p>
      <div class="eq">${tex(String.raw`\sin x \ge \tfrac12 \iff \tfrac{\pi}{6} \le x \le \tfrac{5\pi}{6}`)}</div>
      <p>En la figura el nivel se mueve; los puntos rojos son las soluciones de sin <i>x</i> = <i>k</i>, y las barras azules la solución de sin <i>x</i> ≥ <i>k</i>.</p>
      <p>Las ecuaciones cuadráticas en el seno se factorizan como cualquier cuadrática: ${tex.inline(String.raw`2\sin^2 x - \sin x - 1 = (2\sin x + 1)(\sin x - 1) = 0`)}, así que sin <i>x</i> = 1 (<i>x</i> = π/2) o sin <i>x</i> = −1/2 (<i>x</i> = 7π/6, 11π/6): tres soluciones en [0, 2π).</p>`,
    cam: cam('eqn', 17.5, { az: -6 }), lit: 'eLevel', look: {}, scene: 'eqn',
    fig: "sin x = k, y sin x ≥ k",
  },
  {
    kicker: '3.11', title: "Las funciones secante, cosecante y cotangente", sub: "uno entre cada una",
    body: `
      <p class="lede">Los recíprocos de las tres funciones completan el conjunto:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sec\theta = \frac{1}{\cos\theta}, \quad \csc\theta = \frac{1}{\sin\theta} \\ \cot\theta = \frac{\cos\theta}{\sin\theta} = \frac{1}{\tan\theta} \end{gathered}`)}</div>
      <p>Un recíproco no está definido donde la original es 0, y es grande donde la original es pequeña. Así que la secante tiene asíntotas verticales dondequiera que cos θ = 0, y donde cos θ = ±1 las dos gráficas se tocan. Como |cos θ| ≤ 1, |sec θ| ≥ 1: la secante nunca toma un valor estrictamente entre −1 y 1.</p>
      ${rows(['', "no definida en", 'range', 'period'], [['sec', "π/2 + <i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['csc', "<i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['cot', "<i>k</i>π", "todos los reales", 'π']])}
      <p><b>Ejemplos.</b> ${tex.inline(String.raw`\sec\tfrac{\pi}{3} = \dfrac{1}{1/2} = 2`)}, ${tex.inline(String.raw`\csc\tfrac{\pi}{6} = 2`)}, ${tex.inline(String.raw`\cot\tfrac{\pi}{4} = 1`)}. Y ${tex.inline(String.raw`\sec\theta = 2`)} tiene las mismas soluciones que cos θ = 1/2: θ = π/3 + 2π<i>k</i> o 5π/3 + 2π<i>k</i>.</p>
      <p>La cosecante es la secante desplazada π/2, como el seno es el coseno desplazado. La cotangente decrece en cada intervalo entre sus asíntotas, lo contrario de la tangente.</p>`,
    cam: cam('recip', 18.5, { az: 6 }), lit: 'rSec', look: {}, scene: 'recip',
    fig: "sec x = 1/cos x",
  },
  {
    kicker: '3.12', title: "Representaciones equivalentes de funciones trigonométricas", sub: "identidades: la misma función, reescrita",
    body: `
      <p class="lede">Una <b>identidad</b> es una ecuación verdadera para toda entrada donde ambos lados están definidos. La primera sale directamente del círculo unitario: el punto (cos θ, sin θ) está a distancia 1 del origen.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sin^2\theta + \cos^2\theta = 1 \\ 1 + \tan^2\theta = \sec^2\theta, \quad 1 + \cot^2\theta = \csc^2\theta \end{gathered}`)}</div>
      <p>(Divide la primera entre cos² θ, o entre sin² θ, para obtener las otras dos.) En la figura, el sin² <i>x</i> rojo y el cos² <i>x</i> azul se intercambian, pero la barra apilada siempre llega a 1.</p>
      <p>Las <b>identidades de suma</b> y las de <b>ángulo doble</b> que se siguen de ellas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \sin(\alpha + \beta) &= \sin\alpha\cos\beta + \cos\alpha\sin\beta \\ \cos(\alpha + \beta) &= \cos\alpha\cos\beta - \sin\alpha\sin\beta \\ \sin 2\theta &= 2\sin\theta\cos\theta \\ \cos 2\theta &= \cos^2\theta - \sin^2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1 \end{aligned}`)}</div>
      <p><b>Ejemplo.</b> sin θ = 3/5 con θ en el cuadrante II. Entonces cos² θ = 1 − 9/25 = 16/25, y el coseno es negativo ahí, así que cos θ = ${g(M.ID.c)} = −4/5. Entonces sin 2θ = 2(3/5)(−4/5) = −24/25 = ${g(M.ID.s2)}, y cos 2θ = 1 − 2(9/25) = 7/25 = ${g(M.ID.c2)}.</p>
      <p>Y sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4 ≈ ${f(M.SIN75, 4)}. Las identidades también reescriben ecuaciones en otras que se pueden resolver: ${tex.inline(String.raw`\cos 2x = \sin x`)} se convierte en ${tex.inline(String.raw`1 - 2\sin^2 x = \sin x`)}, una cuadrática en sin <i>x</i>.</p>`,
    cam: cam('ident', 17, { az: -6 }), lit: 'idSlice', look: {}, scene: 'ident',
    fig: "sin² x + cos² x = 1",
  },
  {
    kicker: '3.13', title: "Trigonometría y coordenadas polares", sub: "una distancia y un ángulo",
    body: `
      <p class="lede">Un punto se puede nombrar por su distancia al origen (el <b>polo</b>) y el ángulo de su rayo: las <b>coordenadas polares</b> (<i>r</i>, θ). La trigonometría de 3.2 convierte entre los dos sistemas.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta, \quad y = r\sin\theta \\ r^2 = x^2 + y^2, \quad \tan\theta = \frac{y}{x} \end{gathered}`)}</div>
      <p><b>De polares a rectangulares.</b> (3, ${p(M.POL.EX)}) es (3 cos ${p(M.POL.EX)}, 3 sin ${p(M.POL.EX)}) = (−3/2, 3√3/2) ≈ (${f(M.toXY(M.POL.R, M.POL.EX)[0])}, ${f(M.toXY(M.POL.R, M.POL.EX)[1], 3)}).</p>
      <p><b>De rectangulares a polares.</b> (${M.RECT13[0]}, ${M.RECT13[1]}): <i>r</i> = √(4 + 4) = 2√2 ≈ ${f(M.toPolar(...M.RECT13)[0], 3)}; tan θ = −1, y el punto está en el cuadrante II, así que θ = ${p(M.toPolar(...M.RECT13)[1])}, no −π/4. Comprueba siempre el cuadrante.</p>
      <p>Un punto tiene muchos nombres: (<i>r</i>, θ + 2π<i>k</i>) es el mismo punto, y también lo es (−<i>r</i>, θ + π). Una <b><i>r</i> negativa</b> significa retroceder, hasta el rayo opuesto a θ: en la figura el punto azul (${M.POL.NEG}, θ) siempre está al otro lado del polo respecto al rojo.</p>
      <p><b>Números complejos.</b> <i>a</i> + <i>bi</i> es el punto (<i>a</i>, <i>b</i>) en el plano complejo, así que también tiene una forma polar, ${tex.inline(String.raw`r(\cos\theta + i\sin\theta)`)}. Por ejemplo ${tex.inline(String.raw`1 + i\sqrt3 = 2\left(\cos\tfrac{\pi}{3} + i\sin\tfrac{\pi}{3}\right)`)}: <i>r</i> = √(1 + 3) = 2 y θ = arctan √3 = π/3.</p>`,
    cam: cam('coord', 14.5, { az: 6 }), lit: 'cPt', look: {}, scene: 'coord',
    fig: "Los puntos (3, θ) y (−2, θ)",
  },
  {
    kicker: '3.14', title: "Gráficas de funciones polares", sub: "r como función de θ",
    body: `
      <p class="lede">Una función polar <i>r</i> = <i>f</i>(θ) da una distancia para cada ángulo. Grafícala barriendo θ y avanzando <i>r</i> sobre cada rayo, o léela en la gráfica ordinaria de <i>r</i> contra θ que está al lado.</p>
      <p><b>Ejemplo.</b> ${tex.inline(String.raw`r = 3\sin 2\theta`)}:</p>
      ${rows(['θ', ...M.ROSE_TH.map(p)], [["<i>r</i>", ...M.ROSE_TH.map(th => g(M.rRose(th)))]])}
      <p>De θ = 0 a π/2, <i>r</i> crece de 0 a 3 (en θ = π/4) y vuelve a reducirse: un pétalo, en el cuadrante I. De π/2 a π, <i>r</i> es negativa, así que cada punto cae sobre el rayo opuesto: el segundo pétalo está en el cuadrante IV, no en el II. Cuatro pétalos en total, de 0 a 2π.</p>
      <p>Las familias que hay que conocer:</p>
      <ul class="rules">
        <li><b>Círculos</b>: <i>r</i> = <i>a</i> (centrado en el polo), <i>r</i> = <i>a</i> cos θ o <i>a</i> sin θ (pasando por él).</li>
        <li><b>Rosas</b>: <i>r</i> = <i>a</i> sin <i>n</i>θ o <i>a</i> cos <i>n</i>θ, pétalos de longitud |<i>a</i>|: <i>n</i> pétalos si <i>n</i> es impar, 2<i>n</i> si <i>n</i> es par.</li>
        <li><b>Caracoles</b> (limaçons): <i>r</i> = <i>a</i> + <i>b</i> cos θ: un hoyuelo o un óvalo cuando |<i>a</i>| &gt; |<i>b</i>|, una cardioide cuando |<i>a</i>| = |<i>b</i>|, un lazo interior cuando |<i>a</i>| &lt; |<i>b</i>| (3.15).</li>
      </ul>`,
    cam: cam('rose', 22, { dy: 0.1, az: -5 }), lit: 'roseTrace', look: {}, scene: 'rose',
    fig: "La rosa r = 3 sin 2θ",
  },
  {
    kicker: '3.15', title: "Tasas de cambio en funciones polares", sub: "hacia el polo, o alejándose",
    body: `
      <p class="lede">Para <i>r</i> = <i>f</i>(θ), el signo de <i>r</i> y la dirección en que cambia indican si el punto se mueve hacia el polo o se aleja de él.</p>
      <ul class="rules">
        <li><i>r</i> positiva y creciente, o negativa y decreciente: la distancia |<i>r</i>| al polo <b>aumenta</b>.</li>
        <li><i>r</i> positiva y decreciente, o negativa y creciente: la distancia <b>disminuye</b>.</li>
      </ul>
      <p>La flecha roja de la figura lo muestra: apunta hacia fuera cuando la distancia crece, hacia dentro cuando se reduce. Donde <i>r</i> tiene un máximo relativo (positivo) o un mínimo relativo (negativo), el punto está a una distancia máxima relativa.</p>
      <p>La <b>tasa de cambio promedio</b> de <i>r</i> en [<i>a</i>, <i>b</i>] es la pendiente de la secante en la gráfica <i>r</i>–θ, en unidades de <i>r</i> por radián. En ${tex.inline(String.raw`r = 1 + 2\cos\theta`)}:</p>
      <div class="eq">${tex(String.raw`\frac{r(\pi/2) - r(0)}{\pi/2 - 0} = \frac{${M.rLim(M.PR_IV[1]).toFixed(0)} - ${M.rLim(M.PR_IV[0])}}{\pi/2} = -\frac{4}{\pi}`)}</div>
      <p>Eso es cerca de ${f(M.avgRate(M.rLim, ...M.PR_IV), 3)} por radián. En [0, π/2], <i>r</i> es positiva y decreciente: el punto se mueve hacia el polo. En [2π/3, π], <i>r</i> baja de 0 a −1, una tasa promedio de −3/π ≈ ${f(M.avgRate(M.rLim, ...M.PR_IV2), 3)}: negativa y decreciente, así que el punto se <i>aleja</i> del polo, trazando el lazo interior.</p>
      <p>Una tasa promedio también estima valores: cerca de θ = 0, <i>r</i> cambia cerca de −4/π por radián en ese intervalo, así que <i>r</i>(π/4) ≈ 3 − (4/π)(π/4) = 2. (El valor verdadero es 1 + √2 ≈ ${f(M.rLim(PI / 4), 3)}; la tasa no es constante.)</p>`,
    cam: cam('prate', 22, { dy: 0.25, az: 5 }), lit: 'lPt', look: {}, scene: 'prate',
    fig: "r = 1 + 2 cos θ: hacia el polo, o alejándose",
  },
];

const ang = th => `${f(th)} rad`;
export const PLATES = {
  // opener
  oCircle: { text: "El círculo unitario: todo punto en él está a distancia 1 del origen, así que x² + y² = 1. Su circunferencia es 2π, de modo que un ángulo en radianes es el arco que abarca.", facts: () => [['radius', '1'], ['circumference', '2π']] },
  oPoint: { text: "El punto de ángulo θ en el círculo unitario es (cos θ, sin θ). El cateto rojo es su altura, sin θ.", facts: s => [['θ', ang(s.open)], ["cos θ", f(Math.cos(s.open), 3)], ["sin θ", f(Math.sin(s.open), 3)]] },
  oSine: { text: "La función seno: ángulo de entrada, altura de salida. Una vuelta completa del punto, 2π, es un ciclo de la gráfica.", facts: () => [['period', '2π'], ['range', '[−1, 1]']] },
  oCarry: { text: "La recta gris lleva la altura del punto hacia el lado: el punto rojo de la gráfica está en (θ, sin θ).", facts: s => [['θ', ang(s.open)], ["sin θ", f(Math.sin(s.open), 3)]] },
  // 3.1
  perCurve: { text: "g(x) = 2 sin(πx/2) + sin(πx): no es una onda seno simple, pero es periódica. Cada 4 unidades se repite exactamente.", facts: () => [['period', `${M.PER.P}`], ['maximum', g(M.G1MAX)], ['minimum', g(-M.G1MAX)]] },
  perCycle: { text: "Un ciclo: la gráfica en cualquier intervalo de longitud 4. Los dos puntos rojos están a 4 de distancia, así que siempre están a la misma altura.", facts: s => [['x', f(s.per)], ['g(x)', f(M.g1(s.per), 3)], ['g(x + 4)', f(M.g1(s.per + M.PER.P), 3)]] },
  perSpan: { text: "El periodo es el menor k con g(x + k) = g(x) para todo x. Aquí k = 4: desplaza la gráfica 4 y cae sobre sí misma.", facts: () => [['period', `${M.PER.P}`], ["tasa promedio en un periodo", '0']] },
  // 3.2
  radCircles: { text: "Círculos de radio 1 y 2.5 con el mismo centro. Un ángulo corta en ellos arcos de distinta longitud, en proporción al radio.", facts: () => [['radii', `1 y ${R2}`]] },
  radRay: { text: "El lado terminal del ángulo. Donde corta el círculo de radio r, el punto (x, y) da sin θ = y/r, cos θ = x/r y tan θ = y/x.", facts: s => [['θ', ang(s.rad)], ["(x, y)", `(${f(R2 * Math.cos(s.rad))}, ${f(R2 * Math.sin(s.rad))})`]] },
  radArc: { text: "Los arcos que corta el ángulo. En el círculo unitario (azul) la longitud del arco es θ; en radio 2.5 (rojo) es 2.5θ. Los radianes miden un ángulo en radios: θ = s/r.", facts: s => [['θ', ang(s.rad)], ["en grados", `${f(M.deg(s.rad), 1)}°`], ["arco rojo", f(M.arc(R2, s.rad))]] },
  radTri: { text: "El triángulo rectángulo bajo el punto: catetos |x| y |y|, hipotenusa r. Es semejante para todo radio, así que las razones dependen solo de θ.", facts: s => [["y/r = sin θ", f(Math.sin(s.rad), 3)], ["x/r = cos θ", f(Math.cos(s.rad), 3)]] },
  // 3.3
  valCircle: { text: "El círculo unitario. Un punto en él con ángulo θ es (cos θ, sin θ), por eso ambos valores están en [−1, 1].", facts: () => [['equation', "x² + y² = 1"]] },
  valSpecial: { text: "Los dieciséis ángulos especiales: múltiplos de π/6 y π/4. Sus coordenadas se construyen con 1/2, √2/2 y √3/2, con los signos fijados por el cuadrante.", facts: () => [['count', `${M.SPECIAL.length}`], ["en el cuadrante I", "π/6, π/4, π/3"]] },
  valPt: { text: "El punto de ángulo θ. Su ángulo de referencia, el ángulo agudo que su rayo forma con el eje x, fija el tamaño de sus coordenadas.", facts: s => [['θ', ang(s.val)], ["ángulo de referencia", ang(M.refAngle(s.val))]] },
  valLegs: { text: "cos θ es la x del punto (azul), sin θ su y (rojo). Cada una es negativa cuando el cateto apunta a la izquierda o hacia abajo.", facts: s => [["cos θ", f(Math.cos(s.val), 3)], ["sin θ", f(Math.sin(s.val), 3)]] },
  // 3.4
  gSin: { text: "y = sin x: ceros en kπ, máximo 1 en π/2 + 2kπ, mínimo −1 en 3π/2 + 2kπ. Impar: simétrica respecto al origen.", facts: () => [['period', '2π'], ['sin(π/2)', '1']] },
  gCos: { text: "y = cos x: la curva seno desplazada π/2 a la izquierda. Máximo 1 en 2kπ, ceros en π/2 + kπ. Par: simétrica respecto al eje y.", facts: () => [['period', '2π'], ["cos 0", '1']] },
  gSlice: { text: "Un corte vertical en una entrada: el punto rojo es sin x, el azul cos x. Sus cuadrados siempre suman 1.", facts: s => [['x', f(s.graph)], ["sen x", f(Math.sin(s.graph), 3)], ["cos x", f(Math.cos(s.graph), 3)]] },
  // 3.5
  sCurve: { text: "y = 3 sin(πx/3) + 4, una sinusoide con máximo 7, mínimo 1 y periodo 6.", facts: () => [['max', `${M.SIN5.max}`], ['min', `${M.SIN5.min}`], ['frequency', `1/${M.SIN5.P}`]] },
  sMid: { text: "La línea media y = 4, a medio camino entre 7 y 1. La gráfica la cruza cada medio periodo, en sus puntos de inflexión, donde es más empinada.", facts: () => [['midline', `y = ${M.SIN5.D}`], ["puntos de inflexión", "x = 0, 3, 6, 9, 12"]] },
  sSpans: { text: "La amplitud es la distancia de la línea media a un máximo, 3; el periodo es la longitud de un ciclo, 6.", facts: () => [['amplitude', `${M.SIN5.A}`], ['period', `${M.SIN5.P}`]] },
  sTan: { text: "La recta tangente recorre la curva. Por encima de la línea media queda sobre la curva (cóncava hacia abajo); por debajo, bajo ella (cóncava hacia arriba).", facts: s => [['x', f(s.sinu)], ['y', f(M.s5(s.sinu), 3)], ['concave', M.s5(s.sinu) > M.SIN5.D + 1e-9 ? 'down' : M.s5(s.sinu) < M.SIN5.D - 1e-9 ? 'up' : 'neither']] },
  // 3.6
  tGhost: { text: "y = sin x, la función madre: amplitud 1, periodo 2π, línea media y = 0, un ciclo que empieza en 0.", facts: () => [["a, b, h, d", '1, 1, 0, 0']] },
  tCurve: { text: "La sinusoide transformada. a fija la amplitud, b el periodo 2π/b, h dónde empieza un ciclo, d la línea media.", facts: s => { const q = M.trans6(s.trans); return [['a', f(q.a)], ['b', f(q.b)], ['h', f(q.c)], ['d', f(q.d)], ['period', f(2 * PI / q.b)]]; } },
  tMid: { text: "La línea media y = d, y el punto (h, d) donde empieza un ciclo: sobre la línea media, subiendo (para a > 0).", facts: s => { const q = M.trans6(s.trans); return [["(h, d)", `(${f(q.c)}, ${f(q.d)})`]]; } },
  // 3.7
  wheel: { text: "Una rueda de radio 20 m, con el centro a 22 m del suelo, una vuelta cada 8 minutos. La altura de la persona es una sinusoide en el tiempo.", facts: () => [['radius', `${W.R} m`], ['centre', `${W.C} m`], ['period', `${W.P} min`]] },
  rider: { text: "La persona, subiendo en la parte baja. La barra roja es la altura h(t), llevada hacia la gráfica.", facts: s => [['t', `${f(s.model)} min`], ['h', `${f(M.h7(s.model), 1)} m`]] },
  hCurve: { text: "h(t) = 22 − 20 cos(2πt/8): línea media 22, amplitud 20, periodo 8. Coseno negativo porque el recorrido empieza en un mínimo.", facts: () => [['h(0)', `${W.C - W.R} m`], ['h(4)', `${W.C + W.R} m`], [`h(${W.EX})`, `${f(M.h7(W.EX), 2)} m`]] },
  hKey: { text: "Los puntos que fijan el modelo: un mínimo y un máximo dan la línea media y la amplitud, dos mínimos el periodo.", facts: () => [['midline', `${W.C} m`], ['amplitude', `${W.R} m`], ['period', `${W.P} min`]] },
  // 3.8
  tanCircle: { text: "El círculo unitario y la recta vertical x = 1, tangente a él en (1, 0): la recta que da su nombre a la tangente.", facts: () => [['line', "x = 1"]] },
  tanRay: { text: "El lado terminal, prolongado hasta cortar x = 1. Su pendiente, y la altura donde corta la recta, es tan θ = sin θ / cos θ.", facts: s => [['θ', ang(s.tan)], ["tan θ", f(Math.tan(s.tan), 3)]] },
  tanCurve: { text: "y = tan x: periodo π, ceros en kπ, creciente en cada rama, toma cada valor real una vez por rama.", facts: () => [['period', 'π'], ['tan(π/3)', f(Math.tan(M.TAN_EX), 3)]] },
  tanAsym: { text: "Asíntotas verticales donde cos x = 0: x = ±π/2, ±3π/2, …. Ahí el rayo es vertical y nunca corta x = 1.", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  // 3.9
  iSin: { text: "El seno restringido a [−π/2, π/2] (negro) toma cada valor de [−1, 1] exactamente una vez, así que tiene inversa. El resto (gris) se omite.", facts: () => [['domain', "[−π/2, π/2]"], ['range', '[−1, 1]']] },
  iArc: { text: "y = arcsin x: el ángulo en [−π/2, π/2] cuyo seno es x. El tramo conservado del seno, reflejado respecto a y = x.", facts: () => [['arcsin(1/2)', p(Math.asin(M.INV_EX))], ['arcsin(1)', 'π/2']] },
  iMirror: { text: "La recta y = x. Intercambiar las coordenadas de cada punto lo refleja respecto a esta recta: eso es lo que hace invertir una función con su gráfica.", facts: () => [['line', "y = x"]] },
  iPair: { text: "Un punto (θ, sin θ) del seno y su gemelo (sin θ, θ) en arcsin, imágenes especulares respecto a y = x.", facts: s => [['θ', f(s.inv, 3)], ["sin θ", f(Math.sin(s.inv), 3)], ['arcsin(sin θ)', f(Math.asin(Math.sin(s.inv)), 3)]] },
  // 3.10
  eCurve: { text: "Un periodo del seno, [0, 2π]. Un nivel entre −1 y 1 lo cruza dos veces en ese periodo.", facts: () => [['period', '2π']] },
  eLevel: { text: "El nivel y = k, y las soluciones de sin x = k: arcsin k y π − arcsin k, llevadas a [0, 2π).", facts: s => { const [a, b] = M.solve10(s.eqn); return [['k', f(s.eqn, 3)], ['solutions', `${f(a, 3)}, ${f(b, 3)}`]]; } },
  eSet: { text: "La solución de sin x ≥ k: las entradas donde la curva está sobre el nivel o por encima, mostradas como intervalos azules en el eje x.", facts: s => [['k', f(s.eqn, 3)], ['intervals', M.above10(s.eqn).map(([a, b]) => `[${f(a)}, ${f(b)}]`).join(' ∪ ')]] },
  // 3.11
  rCos: { text: "y = cos x, entre −1 y 1. Sus ceros se vuelven las asíntotas de la secante; sus picos y valles, donde las dos se tocan.", facts: () => [['range', '[−1, 1]']] },
  rSec: { text: "y = sec x = 1/cos x. Donde cos x es pequeño, sec x es grande; nunca está estrictamente entre −1 y 1.", facts: () => [['sec(π/3)', g(M.sec(M.REC_EX))], ['range', "|y| ≥ 1"]] },
  rAsym: { text: "Asíntotas verticales en x = π/2 + kπ, donde cos x = 0 y 1/cos x no está definida.", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  rPair: { text: "En una entrada, cos x (azul) y su recíproco sec x (rojo). Su producto siempre es 1.", facts: s => [['x', f(s.recip)], ["cos x", f(Math.cos(s.recip), 3)], ["sec x", f(M.sec(s.recip), 3)]] },
  // 3.12
  idSin2: { text: "y = sin² x: siempre entre 0 y 1, con periodo π. Sus picos están en π/2 + kπ.", facts: s => [["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  idCos2: { text: "y = cos² x: sin² x desplazada π/2. Donde una vale 1, la otra vale 0.", facts: s => [["cos² x", f(Math.cos(s.ident) ** 2, 3)]] },
  idOne: { text: "y = 1: la suma sin² x + cos² x, en todo x. Es el círculo unitario, x² + y² = 1, disfrazado.", facts: () => [['sum', '1']] },
  idSlice: { text: "cos² x (azul) con sin² x (rojo) apilada encima: la barra siempre llega exactamente a 1.", facts: s => [['x', f(s.ident)], ["cos² x", f(Math.cos(s.ident) ** 2, 3)], ["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  // 3.13
  cPt: { text: "El punto (3, θ): 3 unidades sobre el rayo de ángulo θ. En coordenadas rectangulares, (3 cos θ, 3 sin θ).", facts: s => { const [x, y] = M.toXY(M.POL.R, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cNeg: { text: "El punto (−2, θ): una r negativa retrocede, hasta el rayo opuesto a θ. Es el mismo punto que (2, θ + π).", facts: s => { const [x, y] = M.toXY(M.POL.NEG, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cAngle: { text: "El ángulo θ, medido en sentido contrario a las manecillas del reloj desde el eje polar (el eje x positivo). Sumar 2π nombra el mismo rayo.", facts: s => [['θ', ang(s.coord)], ["en grados", `${f(M.deg(s.coord), 1)}°`]] },
  // 3.14
  roseCurve: { text: "r = 3 sin 2θ: una rosa de cuatro pétalos de longitud 3, trazada una vez cuando θ va de 0 a 2π.", facts: () => [['petals', '4'], ["r máximo", `${M.ROSE.A} en θ = π/4`]] },
  roseTrace: { text: "El punto de ángulo θ, con el tramo que acaba de trazar. Cuando r es negativa está en el rayo opuesto a θ (gris).", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  roseGraph: { text: "r contra θ en ejes ordinarios: una onda seno de periodo π. Cada arco sobre el eje es un pétalo en su propio rayo; cada hundimiento bajo el eje es un pétalo del lado opuesto.", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  // 3.15
  lCurve: { text: "r = 1 + 2 cos θ, un caracol (limaçon). r = 3 en θ = 0; r = 0 en θ = 2π/3 y 4π/3; entre ellos r es negativa y traza el lazo interior.", facts: () => [['r(0)', `${M.rLim(0)}`], ['r(π)', `${M.rLim(PI)}`]] },
  lPt: { text: "El punto y su distancia |r| al polo. La flecha roja apunta hacia fuera cuando |r| crece, hacia dentro cuando se reduce.", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)], ['distance', M.away(s.prate) > 0 ? 'increasing' : 'decreasing']] },
  lGraph: { text: "r = 1 + 2 cos θ contra θ. Donde está sobre el eje y sube, o bajo el eje y baja, el punto se aleja del polo.", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)]] },
  lChord: { text: "La secante de θ = 0 a π/2: r pasa de 3 a 1, así que la tasa de cambio promedio es −2/(π/2) = −4/π por radián.", facts: () => [["razón de cambio promedio", f(M.avgRate(M.rLim, ...M.PR_IV), 3)]] },
};
