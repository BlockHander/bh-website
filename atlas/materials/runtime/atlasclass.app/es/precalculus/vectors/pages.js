// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const vec = v => `⟨${g(v[0])}, ${g(v[1])}⟩`;
const mt = A => String.raw`\begin{bmatrix} ${n(A[0][0])} & ${n(A[0][1])} \\ ${n(A[1][0])} & ${n(A[1][1])} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${n(v[0])} \\ ${n(v[1])} \end{bmatrix}`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

// worked numbers
const DXR = M.avg(M.mx, M.R_A, M.R_B), DYR = M.avg(M.my, M.R_A, M.R_B);
const DXR2 = M.avg(M.mx, M.R_A2, M.R_B2), DYR2 = M.avg(M.my, M.R_A2, M.R_B2);
const SEGD = [M.SEG.B[0] - M.SEG.A[0], M.SEG.B[1] - M.SEG.A[1]];
const UV = M.VW, UMV = [M.VU[0] - M.VV[0], M.VU[1] - M.VV[1]], PQ = [M.P_TO[0] - M.P_FROM[0], M.P_TO[1] - M.P_FROM[1]];
const PA = M.vp(M.V_A), PB = M.vp(M.V_B), DP = [PB[0] - PA[0], PB[1] - PA[1]], AVV = M.scale(1 / (M.V_B - M.V_A), DP);
const DA = M.det(M.MA), ADJ = [[M.MA[1][1], -M.MA[0][1]], [-M.MA[1][0], M.MA[0][0]]];
const S1 = M.stateN(1), S2 = M.stateN(2), S3 = M.stateN(3);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Parámetros, vectores y matrices", sub: "movimiento, dirección y transformación",
    body: `
      <p class="lede">Hasta ahora toda función tomaba una entrada y daba una salida. Este capítulo describe cosas que se mueven y cosas que se mueven con ellas: un punto que recorre una trayectoria, una flecha con longitud y dirección, una cuadrícula de números que gira o estira todo el plano.</p>
      <p>La Unidad 4 forma parte del curso AP Precalculus, pero no se evalúa en el examen AP.</p>
      <p>El punto de la figura recorre un ocho. Su posición es un par de funciones del tiempo, ${tex.inline(String.raw`x = 3\sin t`)} y ${tex.inline(String.raw`y = 2\sin 2t`)}, y la flecha azul muestra hacia dónde se dirige en cada momento. Una gráfica de <i>y</i> contra <i>x</i> nunca podría dibujar esta curva: se cruza a sí misma en el origen.</p>
      <p>Tres herramientas sostienen el capítulo: las <b>funciones paramétricas</b> (las coordenadas de un punto, cada una función de un parámetro <i>t</i>), los <b>vectores</b> (cantidades con magnitud y dirección) y las <b>matrices</b> (arreglos de números que actúan sobre vectores). En el camino aparecen las curvas que dibujan ecuaciones en <i>x</i> y <i>y</i> sin despejar ninguna: círculos, elipses, parábolas e hipérbolas.</p>`,
    cam: cam('open', 14.5, { az: -10, el: 6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "Una trayectoria, y hacia dónde se dirige",
  },
  {
    kicker: '4.1', title: "Funciones paramétricas", sub: "un punto para cada valor de t",
    body: `
      <p class="lede">Una <b>función paramétrica</b> da las dos coordenadas de un punto en términos de una tercera variable, el parámetro <i>t</i>: ${tex.inline(String.raw`f(t) = (x(t), y(t))`)}. Al recorrer <i>t</i> un intervalo, el punto traza una curva, en una dirección.</p>
      <p>Toma ${tex.inline(String.raw`x(t) = t^2 - 1`)} y ${tex.inline(String.raw`y(t) = 2t`)} para ${tex.inline(String.raw`${M.PT0} \le t \le ${M.PT1}`)}. Una tabla de valores da los puntos; unidos en orden de <i>t</i>, dan la curva:</p>
      ${rows(["<i>t</i>", ...M.P_T.map(t => g(t))], [["<i>x</i>(<i>t</i>)", ...M.P_T.map(t => g(M.px(t)))], ["<i>y</i>(<i>t</i>)", ...M.P_T.map(t => g(M.py(t)))]])}
      <p>El punto empieza en (${g(M.px(M.PT0))}, ${g(M.py(M.PT0))}), se mueve a la izquierda y hacia arriba hasta (${g(M.px(0))}, 0) en <i>t</i> = 0, y luego a la derecha y hacia arriba hasta (${g(M.px(M.PT1))}, ${g(M.py(M.PT1))}). Los conos sobre la curva registran esa dirección, que la curva sola no da.</p>
      <p>Esta curva no es la gráfica de una función de <i>x</i>: en <i>x</i> = ${g(M.px(2))} hay dos puntos, ${g(M.py(-2))} y ${g(M.py(2))}. Una curva paramétrica puede hacer eso. <b>Eliminar el parámetro</b> recupera una ecuación en <i>x</i> y <i>y</i>: a partir de ${tex.inline(String.raw`t = y/2`)},</p>
      <div class="eq">${tex(String.raw`x = \left(\frac{y}{2}\right)^2 - 1 = \frac{y^2}{4} - 1`)}</div>
      <p>Esa ecuación conserva los puntos pero pierde el tiempo: ya no dice dónde está el punto en <i>t</i> = 1, ni hacia dónde va.</p>`,
    cam: cam('param', 14, { az: -8 }), lit: 'pPoint', look: {}, scene: 'param',
    fig: "x = t² − 1, y = 2t",
  },
  {
    kicker: '4.2', title: "Funciones paramétricas que modelan el movimiento en el plano", sub: "izquierda y derecha según x(t), arriba y abajo según y(t)",
    body: `
      <p class="lede">Cuando <i>t</i> es el tiempo, una función paramétrica es el movimiento de una partícula en el plano. Cada coordenada se puede leer por separado: <i>x</i>(<i>t</i>) es la posición izquierda–derecha, <i>y</i>(<i>t</i>) la posición arriba–abajo.</p>
      <p>La partícula de aquí tiene ${tex.inline(String.raw`x(t) = t^2 - 4t + 5`)} y ${tex.inline(String.raw`y(t) = t^3 - 6t^2 + 9t`)} para ${tex.inline(String.raw`${M.MT0} \le t \le ${M.MT1}`)}:</p>
      ${rows(["<i>t</i>", ...M.M_T.map(String)], [["<i>x</i>(<i>t</i>)", ...M.M_T.map(t => g(M.mx(t)))], ["<i>y</i>(<i>t</i>)", ...M.M_T.map(t => g(M.my(t)))]])}
      <p>Las dos gráficas bajo la trayectoria separan el movimiento:</p>
      <ul>
        <li><i>x</i>(<i>t</i>) decrece para ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_X} y crece para ${M.TURN_X} &lt; <i>t</i> &lt; ${M.MT1}: la partícula se mueve a la <b>izquierda</b> y luego a la <b>derecha</b>. Su punto más a la izquierda es (${g(M.mx(M.TURN_X))}, ${g(M.my(M.TURN_X))}), en el mínimo de <i>x</i>(<i>t</i>).</li>
        <li><i>y</i>(<i>t</i>) crece para ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_Y[0]}, decrece para ${M.TURN_Y[0]} &lt; <i>t</i> &lt; ${M.TURN_Y[1]} y vuelve a crecer para ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1}: <b>arriba</b>, <b>abajo</b>, <b>arriba</b>. Su mayor altura, ${g(M.my(1))}, se alcanza dos veces, en <i>t</i> = 1 y <i>t</i> = 4.</li>
      </ul>
      <p>En conjunto: para ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1}, ambas coordenadas crecen, así que la partícula se mueve a la derecha y hacia arriba. Para 1 &lt; <i>t</i> &lt; 2 se mueve a la izquierda y hacia abajo. Un giro en una coordenada no es una parada: en <i>t</i> = ${M.TURN_X} la partícula invierte su dirección izquierda–derecha mientras sigue bajando.</p>`,
    cam: cam('motion', 23, { az: -6, dy: 0.3 }), lit: 'mPoint', look: {}, scene: 'motion',
    fig: "Una partícula y sus dos coordenadas",
  },
  {
    kicker: '4.3', title: "Funciones paramétricas y tasas de cambio", sub: "Δx/Δt, Δy/Δt y su cociente",
    body: `
      <p class="lede">En un intervalo de tiempo, cada coordenada tiene su propia <b>tasa de cambio promedio</b>. Su cociente es la tasa de cambio promedio de <i>y</i> respecto a <i>x</i>: la pendiente de la cuerda entre las dos posiciones.</p>
      <div class="eq">${tex(String.raw`\frac{\Delta y}{\Delta x} = \frac{\Delta y / \Delta t}{\Delta x / \Delta t} = \frac{y(b) - y(a)}{x(b) - x(a)}`)}</div>
      <p>Para la partícula de 4.2 en ${tex.inline(String.raw`${M.R_A} \le t \le ${M.R_B}`)}: va de (${g(M.mx(M.R_A))}, ${g(M.my(M.R_A))}) a (${g(M.mx(M.R_B))}, ${g(M.my(M.R_B))}), así que</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \frac{\Delta x}{\Delta t} = \frac{${n(M.mx(M.R_B))} - ${n(M.mx(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DXR)} \\ \frac{\Delta y}{\Delta t} = \frac{${n(M.my(M.R_B))} - ${n(M.my(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DYR)} \\ \frac{\Delta y}{\Delta x} = \frac{${n(DYR)}}{${n(DXR)}} = ${n(DYR / DXR)} \end{gathered}`)}</div>
      <p>En promedio la partícula se movió ${g(DXR)} unidades a la derecha y ${g(DYR)} unidad hacia arriba por segundo, y ${g(DYR / DXR)} unidad hacia arriba por cada unidad a la derecha. En ${tex.inline(String.raw`${M.R_A2} \le t \le ${M.R_B2}`)} las tasas son ${g(DXR2)} y ${g(DYR2)}: a la izquierda y hacia arriba, y la pendiente de la cuerda es ${tex.inline(String.raw`-\tfrac{4}{3}`)}.</p>
      <p>Los signos dan la dirección: un Δ<i>x</i>/Δ<i>t</i> positivo es hacia la derecha, un Δ<i>y</i>/Δ<i>t</i> positivo hacia arriba. Cuando Δ<i>x</i> = 0 el cociente no está definido y la cuerda es vertical, como en [1, 3], donde <i>x</i> empieza y termina en ${g(M.mx(1))}.</p>
      <p>La figura desliza el intervalo de un segundo [<i>t</i>, <i>t</i> + 1] a lo largo de la trayectoria. Cuanto más corto el intervalo, más se acerca su cuerda a la dirección que lleva la partícula en ese instante.</p>`,
    cam: cam('rates', 14.5, { az: 8 }), lit: 'rChord', look: {}, scene: 'rates',
    fig: "Cuerdas en intervalos de un segundo",
  },
  {
    kicker: '4.4', title: "Círculos y rectas definidos paramétricamente", sub: "dar vueltas, y avanzar en línea recta",
    body: `
      <p class="lede">Un punto con ángulo <i>t</i> en un círculo de radio <i>r</i> con centro en (<i>h</i>, <i>k</i>) es ${tex.inline(String.raw`(h + r\cos t,\ k + r\sin t)`)}. Cuando <i>t</i> va de 0 a 2π, da una vuelta, en <b>sentido contrario a las manecillas del reloj</b>, empezando en el punto más a la derecha.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.CIRC.h} + ${M.CIRC.r}\cos t \\ y(t) = ${M.CIRC.k} + ${M.CIRC.r}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>Este es el círculo ${tex.inline(String.raw`(x - ${M.CIRC.h})^2 + (y - ${M.CIRC.k})^2 = ${M.CIRC.r ** 2}`)}, pues ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}. Cambiar el signo del término seno, ${tex.inline(String.raw`y(t) = ${M.CIRC.k} - ${M.CIRC.r}\sin t`)}, traza el mismo círculo <b>en el sentido de las manecillas</b>; recorrer <i>t</i> sobre [0, π] dibuja solo la mitad.</p>
      <p>Un <b>segmento</b> de (<i>x</i>₁, <i>y</i>₁) a (<i>x</i>₂, <i>y</i>₂) se traza a ritmo constante cuando <i>t</i> va de 0 a 1:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = x_1 + (x_2 - x_1)\,t \\ y(t) = y_1 + (y_2 - y_1)\,t \end{gathered}`)}</div>
      <p>De <i>A</i>(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])}) a <i>B</i>(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])}): ${tex.inline(String.raw`x(t) = ${n(M.SEG.A[0])} + ${SEGD[0]}t`)}, ${tex.inline(String.raw`y(t) = ${n(M.SEG.A[1])} + ${SEGD[1]}t`)}. En <i>t</i> = ½ el punto es el punto medio (${g(M.sx(0.5))}, ${g(M.sy(0.5))}). En un intervalo de tiempo [<i>t</i>₁, <i>t</i>₂], en cambio, se sustituye <i>t</i> por ${tex.inline(String.raw`\frac{t - t_1}{t_2 - t_1}`)}.</p>
      <p>Dejar que <i>t</i> tome todos los valores reales extiende el segmento a toda la <b>recta</b>. Su pendiente es el cociente de las tasas, ${SEGD[1]}/${SEGD[0]} = ${g(SEGD[1] / SEGD[0])}, la misma en cada <i>t</i>: eso es lo que la hace una recta.</p>`,
    cam: cam('circ', 14.5, { az: -8 }), lit: 'cTurn', look: {}, scene: 'circ',
    fig: "Un círculo y un segmento, parametrizados",
  },
  {
    kicker: '4.5', title: "Funciones definidas implícitamente", sub: "una ecuación en x y y, sin despejar ninguna",
    body: `
      <p class="lede">Una ecuación en <i>x</i> y <i>y</i> define una curva de forma <b>implícita</b>: la curva es el conjunto de puntos cuyas coordenadas hacen verdadera la ecuación. Ninguna variable tiene que escribirse como función de la otra.</p>
      <div class="eq">${tex(String.raw`x^2 - xy + y^2 = ${M.IMP_C}`)}</div>
      <p>Para probar un punto, se sustituye: (1, 2) da 1 − 2 + 4 = 3, así que está en la curva; (1, 1) da 1, así que no. La curva pasa por seis puntos con coordenadas enteras, marcados en la figura.</p>
      <p>Para hallar los puntos sobre una <i>x</i> dada, despeja <i>y</i>. Como cuadrática en <i>y</i>, ${tex.inline(String.raw`y^2 - xy + (x^2 - 3) = 0`)}, así que</p>
      <div class="eq">${tex(String.raw`y = \frac{x \pm \sqrt{12 - 3x^2}}{2}`)}</div>
      <p>En <i>x</i> = 1 eso es ${tex.inline(String.raw`(1 \pm 3)/2`)}: <i>y</i> = ${g(M.yUp(1))} o ${g(M.yDn(1))}. La recta vertical <i>x</i> = <i>a</i> de la figura corta la curva dos veces para −${M.IMP_X} &lt; <i>a</i> &lt; ${M.IMP_X}, así que <i>y</i> no es función de <i>x</i>; las mitades superior e inferior sí lo son cada una. Se unen donde la raíz cuadrada es 0, en <i>x</i> = ±${M.IMP_X}: el punto más a la derecha es (${M.IMP_X}, ${g(M.yUp(M.IMP_X))}) y el más a la izquierda (−${M.IMP_X}, ${g(M.yUp(-M.IMP_X))}). Más allá de ellos ${tex.inline(String.raw`12 - 3x^2 < 0`)} y no hay ningún punto.</p>
      <p>Intercambiar <i>x</i> y <i>y</i> deja la ecuación sin cambio, así que la curva es simétrica respecto a la recta <i>y</i> = <i>x</i>: su punto más alto es (1, 2), el reflejo de (2, 1). La curva es una elipse, inclinada 45°.</p>`,
    cam: cam('impl', 14.5, { az: 8 }), lit: 'iLine', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3, cortada por x = a",
  },
  {
    kicker: '4.6', title: "Secciones cónicas", sub: "parábola, elipse, hipérbola",
    body: `
      <p class="lede">Corta un cono doble con un plano y el borde del corte es una <b>sección cónica</b>: una elipse (un círculo si el plano está horizontal), una parábola si el plano es paralelo al lado del cono, una hipérbola si corta ambas mitades. Cada una tiene una ecuación de segundo grado en <i>x</i> y <i>y</i>.</p>
      <p>En forma estándar, con el vértice o el centro en (<i>h</i>, <i>k</i>), la parábola, la elipse y la hipérbola son</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (x - h)^2 = 4p(y - k) \\ \frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1 \\ \frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1 \end{gathered}`)}</div>
      ${rows(['', 'here', 'features'], [
        ['parabola', tex.inline(String.raw`x^2 = 4y`), `vértice (0, 0), foco (0, ${M.PARA.p}), directriz <i>y</i> = −${M.PARA.p}`],
        ['ellipse', tex.inline(String.raw`\tfrac{x^2}{9} + \tfrac{y^2}{4} = 1`), `centro (0, 0), ejes ${2 * M.ELL.a} y ${2 * M.ELL.b}, focos (±√5, 0)`],
        ['hyperbola', tex.inline(String.raw`\tfrac{x^2}{4} - y^2 = 1`), `vértices (±${M.HYP.a}, 0), asíntotas <i>y</i> = ±½<i>x</i>`]])}
      <p>Cada cónica es también un conjunto de puntos con una propiedad de distancia, que la figura mide al moverse <i>P</i>. En la parábola, <i>P</i> está tan lejos del foco como de la directriz. En la elipse, las distancias a los dos focos suman ${2 * M.ELL.a}, el eje mayor. En la hipérbola, difieren en ${2 * M.HYP.a}. En ambas, los focos están a una distancia <i>c</i> del centro, con ${tex.inline(String.raw`c^2 = a^2 - b^2`)} en la elipse y ${tex.inline(String.raw`c^2 = a^2 + b^2`)} en la hipérbola.</p>
      <p>Las ramas de la hipérbola se acercan a las rectas ${tex.inline(String.raw`y - k = \pm\frac{b}{a}(x - h)`)} lejos del centro. Una ecuación que no está en forma estándar se lleva a ella <b>completando el cuadrado</b>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + 4y^2 - 2x - 8y + 1 = 0 \\ \Leftrightarrow\; (x - 1)^2 + 4(y - 1)^2 = 4 \\ \Leftrightarrow\; \frac{(x - 1)^2}{4} + (y - 1)^2 = 1 \end{gathered}`)}</div>
      <p>una elipse con centro en (1, 1). Términos cuadráticos en ambas variables con el mismo signo dan una elipse, con signos opuestos una hipérbola; un cuadrado en una sola variable da una parábola.</p>`,
    cam: cam('conic', 22.5, { az: -6, dy: -0.1 }), lit: 'kEll', look: {}, scene: 'conic',
    fig: "Tres cónicas, y las distancias que las definen",
  },
  {
    kicker: '4.7', title: "Parametrización de funciones definidas implícitamente", sub: "un parámetro para una curva que no lo tiene",
    body: `
      <p class="lede">Una curva dada por una ecuación a menudo también se puede trazar con una función paramétrica, que añade una dirección y un punto de partida. El truco es una identidad que la ecuación ya contiene.</p>
      <p>Para la elipse ${tex.inline(String.raw`\frac{x^2}{9} + \frac{y^2}{4} = 1`)}, toma ${tex.inline(String.raw`\frac{x}{3} = \cos t`)} y ${tex.inline(String.raw`\frac{y}{2} = \sin t`)}; entonces la ecuación queda ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}, verdadera para todo <i>t</i>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.ELL.a}\cos t \\ y(t) = ${M.ELL.b}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>La figura construye cada punto con dos círculos: el rayo de ángulo <i>t</i> corta el círculo de radio ${M.ELL.a}, que da <i>x</i>, y el círculo de radio ${M.ELL.b}, que da <i>y</i>. El punto empieza en (${M.ELL.a}, 0) y avanza en sentido contrario a las manecillas del reloj.</p>
      ${rows(['curve', 'parametrization'], [
        ["<i>y</i> = <i>f</i>(<i>x</i>)", tex.inline(String.raw`x = t,\ y = f(t)`)],
        ["<i>x</i> = <i>g</i>(<i>y</i>)", tex.inline(String.raw`x = g(t),\ y = t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\cos t,\ y = k + b\sin t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\sec t,\ y = k + b\tan t`)]])}
      <p>La hipérbola usa ${tex.inline(String.raw`\sec^2 t - \tan^2 t = 1`)}. Una parametrización nunca es única: ${tex.inline(String.raw`x = \tfrac{t^2}{4} - 1,\ y = t`)} para ${tex.inline(String.raw`-4 \le t \le 4`)} traza la misma curva que ${tex.inline(String.raw`x = t^2 - 1,\ y = 2t`)} de 4.1, subiendo la mitad de rápido. Incluso la elipse inclinada de 4.5 tiene una, ${tex.inline(String.raw`x = \sqrt{3}\cos t - \sin t,\ y = \sqrt{3}\cos t + \sin t`)}: al sustituir se obtiene ${tex.inline(String.raw`3\cos^2 t + 3\sin^2 t = 3`)}.</p>`,
    cam: cam('eparam', 15, { az: -8 }), lit: 'ePoint', look: {}, scene: 'eparam',
    fig: "La elipse, a partir de dos círculos",
  },
  {
    kicker: '4.8', title: "Vectores", sub: "una longitud y una dirección",
    body: `
      <p class="lede">Un <b>vector</b> tiene una magnitud y una dirección, y nada más: no importa dónde se dibuje. En el plano se escribe con sus componentes, ${tex.inline(String.raw`\mathbf{v} = \langle a, b \rangle = a\mathbf{i} + b\mathbf{j}`)}, el cambio horizontal y el cambio vertical.</p>
      <p>El vector de <i>P</i>(${g(M.P_FROM[0])}, ${g(M.P_FROM[1])}) a <i>Q</i>(${g(M.P_TO[0])}, ${g(M.P_TO[1])}) es ${vec(PQ)}, final menos inicio. Su <b>magnitud</b> es ${tex.inline(String.raw`\sqrt{${PQ[0]}^2 + (${PQ[1]})^2} = ${M.len(PQ)}`)}, y dividir entre ella da el <b>vector unitario</b> en su dirección, ${vec(M.scale(1 / M.len(PQ), PQ))}. Un vector de magnitud <i>r</i> con ángulo de dirección θ es ${tex.inline(String.raw`\langle r\cos\theta, r\sin\theta \rangle`)}.</p>
      <p>Con <b>u</b> = ${vec(M.VU)} y <b>v</b> = ${vec(M.VV)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{u} + \mathbf{v} = \langle ${UV[0]}, ${UV[1]} \rangle \\ \mathbf{u} - \mathbf{v} = \langle ${UMV[0]}, ${n(UMV[1])} \rangle \\ ${M.VK}\mathbf{u} = \langle ${M.VK * M.VU[0]}, ${M.VK * M.VU[1]} \rangle \qquad |\mathbf{u} + \mathbf{v}| = ${M.len(UV)} \end{gathered}`)}</div>
      <p>Sumar es colocarlos <b>punta con cola</b>: desliza <b>v</b> para que empiece donde termina <b>u</b>, y la suma va del inicio de uno al final del otro. Multiplicar por <i>k</i> multiplica la longitud por |<i>k</i>| e invierte la dirección si <i>k</i> &lt; 0.</p>
      <p>El <b>producto punto</b> multiplica las componentes correspondientes y suma: ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = ${M.VU[0]}(${M.VV[0]}) + ${M.VU[1]}(${M.VV[1]}) = ${M.VDOT}`)}. Da el ángulo entre dos vectores:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\theta = \frac{\mathbf{u} \cdot \mathbf{v}}{|\mathbf{u}|\,|\mathbf{v}|} = \frac{${M.VDOT}}{\sqrt{10}\,\sqrt{5}} = \frac{1}{\sqrt{2}} \\ \theta = ${Math.round(M.VANG)}^\circ \end{gathered}`)}</div>
      <p>Un producto punto de 0 significa que los vectores son perpendiculares: ⟨1, −3⟩ · <b>u</b> = 3 − 3 = 0.</p>`,
    cam: cam('vec', 14.5, { az: 8 }), lit: 'aSum', look: {}, scene: 'vec',
    fig: "u + v, punta con cola",
  },
  {
    kicker: '4.9', title: "Funciones vectoriales", sub: "un vector de posición que se mueve",
    body: `
      <p class="lede">Una <b>función vectorial</b> ${tex.inline(String.raw`\mathbf{p}(t) = \langle x(t), y(t) \rangle`)} es una función paramétrica escrita como vector: la flecha del origen a la partícula en el tiempo <i>t</i>.</p>
      <p>Aquí ${tex.inline(String.raw`\mathbf{p}(t) = \langle 2t,\ 4t - t^2 \rangle`)} para ${tex.inline(String.raw`${M.VT0} \le t \le ${M.VT1}`)}. Su componente <i>x</i> siempre crece, así que la partícula siempre se mueve a la derecha; su componente <i>y</i> sube hasta ${g(M.vy(2))} en <i>t</i> = 2 y luego baja. En <i>t</i> = 2 la partícula está a ${tex.inline(String.raw`|\mathbf{p}(2)| = \sqrt{4^2 + 4^2} = 4\sqrt{2}`)} del origen.</p>
      <p>El cambio de posición entre dos instantes también es un vector, el <b>desplazamiento</b>: ${tex.inline(String.raw`\mathbf{p}(b) - \mathbf{p}(a)`)}. De <i>t</i> = ${M.V_A} a <i>t</i> = ${M.V_B}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{p}(${M.V_B}) - \mathbf{p}(${M.V_A}) = \langle ${PB[0]}, ${PB[1]} \rangle - \langle ${PA[0]}, ${PA[1]} \rangle \\ = \langle ${DP[0]}, ${DP[1]} \rangle \end{gathered}`)}</div>
      <p>Dividido entre los ${M.V_B - M.V_A} segundos que tardó, es la <b>tasa de cambio promedio</b> de <b>p</b>, ${vec(AVV)} por segundo: en promedio ${g(AVV[0])} unidades a la derecha y ningún cambio neto de altura, aunque la partícula subió y bajó en medio.</p>
      <p>La flecha roja de la figura es el desplazamiento durante el siguiente segundo, ${tex.inline(String.raw`\mathbf{p}(t + 1) - \mathbf{p}(t)`)}. Su componente <i>x</i> siempre es 2; su componente <i>y</i>, ${tex.inline(String.raw`3 - 2t`)}, se reduce y se vuelve negativa cuando la trayectoria llega a su punto más alto.</p>`,
    cam: cam('vfun', 14.5, { az: -8 }), lit: 'fDisp', look: {}, scene: 'vfun',
    fig: "p(t), y su cambio en un segundo",
  },
  {
    kicker: '4.10', title: "Matrices", sub: "filas por columnas",
    body: `
      <p class="lede">Una <b>matriz</b> es un arreglo rectangular de números; una matriz de <i>m</i> × <i>n</i> tiene <i>m</i> filas y <i>n</i> columnas. Dos matrices se pueden multiplicar cuando la primera tiene tantas columnas como filas tiene la segunda: (<i>m</i> × <i>n</i>)(<i>n</i> × <i>p</i>) es <i>m</i> × <i>p</i>.</p>
      <p>Cada entrada del producto es un producto punto: la fila <i>i</i> de la primera con la columna <i>j</i> de la segunda. Con</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A = ${mt(M.MA)}, \quad B = ${mt(M.MB)} \\ AB = ${mt(M.MAB)}, \quad BA = ${mt(M.MBA)} \end{gathered}`)}</div>
      <p>la entrada superior izquierda de <i>AB</i> es ${tex.inline(String.raw`${M.MA[0][0]}(${M.MB[0][0]}) + ${M.MA[0][1]}(${M.MB[1][0]}) = ${M.MAB[0][0]}`)}. El orden importa: <i>AB</i> ≠ <i>BA</i>.</p>
      <p>El <b>determinante</b> de una matriz de 2 × 2 es un solo número:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc \\ \det A = ${M.MA[0][0]}(${M.MA[1][1]}) - ${M.MA[0][1]}(${M.MA[1][0]}) = ${DA} \end{gathered}`)}</div>
      <p>Su valor absoluto es el <b>área del paralelogramo</b> que generan sus dos columnas, aquí ⟨${M.MA[0][0]}, ${M.MA[1][0]}⟩ y ⟨${M.MA[0][1]}, ${M.MA[1][1]}⟩: ${DA} unidades cuadradas, como confirman los cuadros de la cuadrícula bajo la figura. Deslizar la segunda columna a lo largo de la primera cambia la forma pero no la base ni la altura, así que el área sigue siendo ${DA}, y también ad − bc. Los determinantes se multiplican: ${tex.inline(String.raw`\det(AB) = \det A \cdot \det B = ${DA}(${M.det(M.MB)}) = ${M.det(M.MAB)}`)}.</p>`,
    cam: cam('mat', 14.5, { az: 8 }), lit: 'dArea', look: {}, scene: 'mat',
    fig: "El determinante como un área",
  },
  {
    kicker: '4.11', title: "La inversa y el determinante de una matriz", sub: "deshacer una matriz, cuando se puede deshacer",
    body: `
      <p class="lede">La <b>identidad</b> ${tex.inline(String.raw`I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}`)} no cambia nada de lo que multiplica. La <b>inversa</b> de <i>A</i> es la matriz ${tex.inline(String.raw`A^{-1}`)} con ${tex.inline(String.raw`AA^{-1} = A^{-1}A = I`)}. Para una matriz de 2 × 2, intercambia la diagonal, cambia el signo de las otras dos entradas y divide entre el determinante:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \\ ${mt(M.MA)}^{-1} = \frac{1}{${DA}}${mt(ADJ)} \\ = ${mt(M.MAI)} \end{gathered}`)}</div>
      <p>La inversa existe exactamente cuando <b>det <i>A</i> ≠ 0</b>. En la figura <i>A</i> lleva el cuadrado unitario a un paralelogramo de área ${DA}, y ${tex.inline(String.raw`A^{-1}`)} lo trae de vuelta, reduciendo las áreas por el mismo factor: ${tex.inline(String.raw`\det(A^{-1}) = 1/${DA}`)}. La matriz ${tex.inline(mt(M.MS))} tiene determinante ${M.det(M.MS)}: sus columnas apuntan en la misma dirección, aplasta el cuadrado sobre una recta, y ninguna matriz puede desaplastarlo.</p>
      <p>Una inversa resuelve un sistema. ${tex.inline(String.raw`3x + y = ${M.SYS_B[0]}`)} y ${tex.inline(String.raw`x + 2y = ${M.SYS_B[1]}`)} es <i>A</i>⟨<i>x</i>, <i>y</i>⟩ = ⟨${M.SYS_B[0]}, ${M.SYS_B[1]}⟩, así que</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \begin{bmatrix} x \\ y \end{bmatrix} = A^{-1}${cv(M.SYS_B)} \\ = \frac{1}{${DA}}\begin{bmatrix} ${ADJ[0][0]}(${M.SYS_B[0]}) ${ADJ[0][1] < 0 ? '-' : '+'} ${Math.abs(ADJ[0][1])}(${M.SYS_B[1]}) \\ ${n(ADJ[1][0])}(${M.SYS_B[0]}) + ${ADJ[1][1]}(${M.SYS_B[1]}) \end{bmatrix} = ${cv(M.SYS_X)} \end{gathered}`)}</div>
      <p>Comprobación: 3(${g(M.SYS_X[0])}) + ${g(M.SYS_X[1])} = ${M.SYS_B[0]} y ${g(M.SYS_X[0])} + 2(${g(M.SYS_X[1])}) = ${M.SYS_B[1]}. Cuando det = 0 el sistema no tiene solución o tiene infinitas, nunca exactamente una.</p>`,
    cam: cam('inv', 21, { dx: 0.5, az: -6 }), lit: 'nSquare', look: {}, scene: 'inv',
    fig: "A, luego A⁻¹; y una matriz sin inversa",
  },
  {
    kicker: '4.12', title: "Transformaciones lineales y matrices", sub: "las columnas son a dónde van i y j",
    body: `
      <p class="lede">Una <b>transformación lineal</b> del plano envía cada vector ⟨<i>x</i>, <i>y</i>⟩ a ⟨<i>ax</i> + <i>by</i>, <i>cx</i> + <i>dy</i>⟩. Eso es multiplicar por la matriz ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}, y queda determinada por lo que hace a dos vectores: su primera columna es a dónde va ${tex.inline(String.raw`\mathbf{i} = \langle 1, 0 \rangle`)}, su segunda a dónde va ${tex.inline(String.raw`\mathbf{j} = \langle 0, 1 \rangle`)}.</p>
      <p>Una transformación lineal mantiene fijo el origen, las rectas rectas y las rectas paralelas paralelas, y respeta sumas y múltiplos: ${tex.inline(String.raw`L(\mathbf{u} + \mathbf{v}) = L(\mathbf{u}) + L(\mathbf{v})`)}, ${tex.inline(String.raw`L(k\mathbf{u}) = kL(\mathbf{u})`)}.</p>
      <p>Girar el plano un ángulo θ en sentido contrario a las manecillas del reloj envía <b>i</b> a ⟨cos θ, sin θ⟩ y <b>j</b> a ⟨−sin θ, cos θ⟩, así que</p>
      <div class="eq">${tex(String.raw`\begin{gathered} R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \\ R_{${M.ROT}^\circ}${cv(M.LP)} = ${mt(M.R90)}${cv(M.LP)} = ${cv(M.app(M.R90, M.LP))} \end{gathered}`)}</div>
      ${rows(['transformation', 'matrix', 'det'], [
        [`rotación de ${M.ROT}°`, tex.inline(mt(M.R90)), String(M.det(M.R90))],
        ["reflexión respecto al eje <i>x</i>", tex.inline(mt(M.REFL_X)), g(M.det(M.REFL_X))],
        [`dilatación por ${M.DIL}`, tex.inline(mt([[M.DIL, 0], [0, M.DIL]])), String(M.DIL ** 2)],
        ["estiramiento horizontal por 2", tex.inline(mt([[2, 0], [0, 1]])), '2']])}
      <p>El determinante es el factor por el que la transformación escala todas las áreas. Las rotaciones y las reflexiones conservan las áreas (|det| = 1); una dilatación por ${M.DIL} las multiplica por ${M.DIL ** 2}. Un determinante negativo significa que el plano se ha volteado: <b>i</b> y <b>j</b> intercambian su orden alrededor del origen.</p>`,
    cam: cam('lin', 14.5, { az: -8 }), lit: 'lCols', look: {}, scene: 'lin',
    fig: "Una rotación, por sus columnas",
  },
  {
    kicker: '4.13', title: "Matrices como funciones", sub: "la composición es multiplicación",
    body: `
      <p class="lede">Una matriz es una función: entran vectores, salen vectores. Hacer una transformación tras otra es una <b>composición</b>, y su matriz es el producto, con la primera que se aplica escrita a la <b>derecha</b>.</p>
      <p>Sea <i>A</i> la que gira el plano 90° y <i>B</i> la que lo estira horizontalmente por 2. Aplicar primero <i>A</i> y luego <i>B</i> es ${tex.inline(String.raw`B(A\mathbf{x}) = (BA)\mathbf{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} BA = ${mt(M.CB)}${mt(M.CA)} = ${mt(M.CBA)} \\ AB = ${mt(M.CAB)} \end{gathered}`)}</div>
      <p>Sigue ⟨${M.CP[0]}, ${M.CP[1]}⟩: <i>A</i> lo gira a ${vec(M.app(M.CA, M.CP))}, luego <i>B</i> lo estira a ${vec(M.app(M.CBA, M.CP))}, igual que ${tex.inline(String.raw`BA${cv(M.CP)}`)}. En el otro orden, <i>AB</i> lo envía a ${vec(M.app(M.CAB, M.CP))}: estirar primero y girar después es una función distinta.</p>
      <p>La matriz <b>inversa</b> es la función inversa: deshace la transformación, y existe solo cuando det ≠ 0. Una composición se deshace en orden inverso, ${tex.inline(String.raw`(BA)^{-1} = A^{-1}B^{-1} = ${mt(M.CBAI)}`)}: desestirar, luego desgirar. Aplicar la misma transformación <i>n</i> veces es la potencia ${tex.inline(String.raw`A^n`)}; cuatro cuartos de vuelta hacen una vuelta completa, así que ${tex.inline(String.raw`A^4 = I`)}.</p>
      <p>Las matrices también actúan sobre cosas que no son posiciones. Un vector puede contener las cantidades en cada uno de varios estados, y una matriz puede moverlas entre los estados, paso tras paso. Eso es lo que sigue.</p>`,
    cam: cam('comp', 14.5, { az: 8 }), lit: 'cmSquare', look: {}, scene: 'comp',
    fig: "Girar y luego estirar: BA",
  },
  {
    kicker: '4.14', title: "Contextos de modelado con matrices", sub: "una matriz de transición, paso a paso",
    body: `
      <p class="lede">Una <b>matriz de transición</b> mueve cantidades entre estados. Cada columna dice a dónde va el contenido de un estado en un paso, así que cada columna suma 1. Multiplicar el <b>vector de estado</b> por la matriz da el siguiente estado.</p>
      <p>Un sistema de bicicletas compartidas tiene dos estaciones (números hipotéticos). Cada noche ${g(M.TM[0][0] * 100)}% de las bicicletas de <i>A</i> se quedan y ${g(M.TM[1][0] * 100)}% se llevan a <i>B</i>; ${g(M.TM[1][1] * 100)}% de las de <i>B</i> se quedan y ${g(M.TM[0][1] * 100)}% van a <i>A</i>. Con ${M.S0[0]} bicicletas en cada una:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} T = ${mt(M.TM)} \\ T${cv(M.S0)} = ${cv(S1)} \\ T^2${cv(M.S0)} = ${cv(S2)} \end{gathered}`)}</div>
      <p>La tercera noche da ${vec(S3)}. Después de <i>n</i> noches el estado es ${tex.inline(String.raw`T^n\mathbf{s}_0`)}. El total sigue siendo ${M.TOTAL}, porque cada columna suma 1. Para volver una noche atrás, multiplica por la inversa: ${tex.inline(String.raw`T^{-1} = ${mt(M.TMI)}`)}, y ${tex.inline(String.raw`T^{-1}${cv(S1)} = ${cv(M.S0)}`)}.</p>
      <p>Las barras de la figura se acomodan hacia un <b>estado estable</b>, un estado que <i>T</i> deja sin cambio: ${tex.inline(String.raw`T\mathbf{s} = \mathbf{s}`)}. En él, las bicicletas que salen de <i>A</i> cada noche deben igualar a las que llegan: ${tex.inline(String.raw`0.2a = 0.3b`)}, con ${tex.inline(String.raw`a + b = ${M.TOTAL}`)}, así que ${vec(M.STEADY)}. Aquí la distancia a él se reduce a la mitad cada noche: ${M.STEADY[0]} − <i>a</i> va ${[M.S0, S1, S2, S3].map(s => g(M.STEADY[0] - s[0])).join(', ')}.</p>`,
    cam: cam('markov', 14.5, { az: -8 }), lit: 'mkA', look: {}, scene: 'markov',
    fig: "Bicicletas en dos estaciones, noche tras noche",
  },
];

// ---------- the breakdowns: one per assembly ----------
const P = (scene, s) => M.phase(scene, s);
const at = (fx, fy, t) => `(${g(fx(t), 2)}, ${g(fy(t), 2)})`;
const mtxt = A => `[[${g(A[0][0], 2)}, ${g(A[0][1], 2)}], [${g(A[1][0], 2)}, ${g(A[1][1], 2)}]]`;
const tOpen = s => 2 * Math.PI * P('open', s), tParam = s => M.PT0 + (M.PT1 - M.PT0) * M.head(P('param', s)), tMotion = s => 4 * M.head(P('motion', s));
const tRates = s => M.slide3(P('rates', s)), tCirc = s => 2 * Math.PI * P('circ', s), tEll = s => 2 * Math.PI * P('eparam', s);
export const PLATES = {
  // opener
  oPath: { text: "Todos los puntos (3 sin t, 2 sin 2t) para 0 ≤ t ≤ 2π. Pasa por el origen dos veces, en t = 0 y t = π, con distinta dirección cada vez; los conos muestran la dirección del recorrido.", facts: () => [["rango de x", `de −${M.OPEN.a} a ${M.OPEN.a}`], ["rango de y", `de −${M.OPEN.b} a ${M.OPEN.b}`]] },
  oPoint: { text: "El punto en el tiempo t. Su x va y viene una vez por vuelta mientras su y va y viene dos veces, y eso es lo que dobla la trayectoria en un ocho.", facts: s => [['t', g(tOpen(s), 2)], ["(x, y)", at(M.ox, M.oy, tOpen(s))]] },
  oDir: { text: `Hacia dónde se dirige el punto: su cambio de posición durante los siguientes ${M.OPEN.dt} s, dividido entre ${M.OPEN.dt}. Intervalos más cortos dan casi la misma flecha.`, facts: s => { const [a, b] = M.odir(tOpen(s)); return [['Δx/Δt', g(a, 2)], ['Δy/Δt', g(b, 2)]]; } },
  // 4.1
  pPath: { text: "La curva x = t² − 1, y = 2t para −2 ≤ t ≤ 2. Al eliminar t se obtiene x = y²/4 − 1, una parábola que abre hacia la derecha.", facts: () => [['start', at(M.px, M.py, M.PT0)], ['end', at(M.px, M.py, M.PT1)]] },
  pTable: { text: "Las cinco filas de la tabla, t = −2 a 2. Unidas en orden de t, bosquejan la curva y su dirección.", facts: () => M.P_T.map(t => [`t = ${g(t)}`, at(M.px, M.py, t)]) },
  pPoint: { text: "El punto (x(t), y(t)) al aumentar t. Sube todo el tiempo, porque y = 2t crece; se mueve a la izquierda hasta t = 0 y a la derecha después.", facts: s => [['t', g(tParam(s), 2)], ["(x, y)", at(M.px, M.py, tParam(s))]] },
  // 4.2
  mPath: { text: "La trayectoria de la partícula en 0 ≤ t ≤ 4, con su posición en cada segundo entero.", facts: () => M.M_T.map(t => [`t = ${t}`, at(M.mx, M.my, t)]) },
  mPoint: { text: "La partícula. Lee su movimiento izquierda–derecha en x(t) y su movimiento arriba–abajo en y(t), por separado.", facts: s => { const t = tMotion(s); return [['t', g(t, 2)], ["(x, y)", at(M.mx, M.my, t)], ['moving', `${M.goesX(t)}, ${M.goesY(t)}`]]; } },
  mX: { text: "x(t) = t² − 4t + 5 contra t. Decreciente hasta t = 2, creciente después: la partícula se mueve a la izquierda y luego a la derecha. El mínimo, x = 1, es el punto más a la izquierda.", facts: s => [['x(t)', g(M.mx(tMotion(s)), 2)]] },
  mY: { text: "y(t) = t³ − 6t² + 9t contra t. Creciente hasta t = 1, decreciente hasta t = 3, creciente otra vez: arriba, abajo, arriba.", facts: s => [['y(t)', g(M.my(tMotion(s)), 2)]] },
  // 4.3
  rPath: { text: "La partícula de 4.2, x = t² − 4t + 5, y = t³ − 6t² + 9t.", facts: () => [['p(2)', at(M.mx, M.my, 2)], ['p(4)', at(M.mx, M.my, 4)]] },
  rWorked: { text: `La cuerda de t = ${M.R_A} a t = ${M.R_B}. Δx/Δt = ${g(DXR)}, Δy/Δt = ${g(DYR)}, así que su pendiente es ${g(DYR / DXR)}.`, facts: () => [['Δx/Δt', g(DXR)], ['Δy/Δt', g(DYR)], ['Δy/Δx', g(DYR / DXR)]] },
  rChord: { text: "La cuerda de p(t) a p(t + 1). Su pendiente es la tasa de cambio promedio de y respecto a x en ese segundo: (Δy/Δt)/(Δx/Δt).", facts: s => { const a = tRates(s), b = a + 1, dx = M.mx(b) - M.mx(a), dy = M.my(b) - M.my(a); return [['interval', `[${g(a, 2)}, ${g(b, 2)}]`], ['Δy/Δx', Math.abs(dx) < 1e-6 ? "indefinida (vertical)" : g(dy / dx, 2)]]; } },
  rLegs: { text: "El cambio horizontal, Δx, y el cambio vertical, Δy, en el segundo. En un segundo también son las tasas promedio Δx/Δt y Δy/Δt.", facts: s => { const a = tRates(s); return [["Δx", g(M.mx(a + 1) - M.mx(a), 2)], ["Δy", g(M.my(a + 1) - M.my(a), 2)]]; } },
  // 4.4
  cCircle: { text: `El círculo de radio ${M.CIRC.r} con centro en (${M.CIRC.h}, ${M.CIRC.k}): (x − ${M.CIRC.h})² + (y − ${M.CIRC.k})² = ${M.CIRC.r ** 2}. Los conos muestran la dirección contraria a las manecillas del reloj.`, facts: () => [['centre', `(${M.CIRC.h}, ${M.CIRC.k})`], ['radius', `${M.CIRC.r}`]] },
  cTurn: { text: "El punto (h + r cos t, k + r sin t) y su radio. El ángulo t se mide en sentido contrario a las manecillas del reloj desde la dirección hacia la derecha.", facts: s => [['t', g(tCirc(s), 2)], ["(x, y)", at(M.cx, M.cy, tCirc(s))]] },
  cSeg: { text: `El segmento de A a B: x = −3 + 8t, y = −2 + 4t para 0 ≤ t ≤ 1. Su pendiente es ${SEGD[1]}/${SEGD[0]}.`, facts: () => [['A', `(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])})`], ['B', `(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])})`]] },
  cMove: { text: "El punto A + t(B − A), que se mueve a ritmo constante de A (t = 0) a B (t = 1).", facts: s => { const t = M.smooth(0.04, 0.92, P('circ', s)); return [['t', g(t, 2)], ["(x, y)", at(M.sx, M.sy, t)]]; } },
  // 4.5
  iCurve: { text: "Todos los puntos con x² − xy + y² = 3: una elipse, inclinada 45°, simétrica respecto a y = x.", facts: () => [["x desde", `de −${M.IMP_X} a ${M.IMP_X}`], ['rightmost', `(${M.IMP_X}, ${g(M.yUp(M.IMP_X))})`]] },
  iPts: { text: "Los seis puntos con coordenadas enteras. Cada uno satisface la ecuación exactamente.", facts: () => M.IMP_PTS.map(([x, y]) => [`(${g(x)}, ${g(y)})`, `${g(M.imp(x, y))}`]) },
  iLine: { text: "La recta x = a corta la curva en y = (a ± √(12 − 3a²))/2: dos valores de y para una x, el superior (rojo) y el inferior (azul).", facts: s => { const a = M.impA(P('impl', s)); return [['a', g(a, 2)], ["y superior", g(M.yUp(a), 2)], ["y inferior", g(M.yDn(a), 2)]]; } },
  // 4.6
  kPara: { text: "y = x²/4, o x² = 4y. Todo punto P está igual de lejos del foco (0, 1) que de la directriz y = −1.", facts: s => { const x = 3 * Math.sin(2 * Math.PI * P('conic', s)), y = M.para(x); return [["al foco", g(M.dist([x, y], [0, M.PARA.p]), 2)], ["a la directriz", g(y + M.PARA.p, 2)]]; } },
  kEll: { text: `x²/9 + y²/4 = 1. Desde cualquier punto P, las distancias a los focos (±√5, 0) suman ${2 * M.ELL.a}, la longitud del eje mayor.`, facts: s => { const t = 2 * Math.PI * P('conic', s), p = [M.ex(t), M.ey(t)], a = M.dist(p, [-M.ELL_C, 0]), b = M.dist(p, [M.ELL_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ + d₂", g(a + b, 2)]]; } },
  kHyp: { text: `x²/4 − y² = 1, dos ramas entre las asíntotas y = ±x/2. Desde cualquier punto P, las distancias a los focos (±√5, 0) difieren en ${2 * M.HYP.a}.`, facts: s => { const y = 1.8 * Math.sin(2 * Math.PI * P('conic', s)), p = [M.hypX(y), y], a = M.dist(p, [-M.HYP_C, 0]), b = M.dist(p, [M.HYP_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ − d₂", g(a - b, 2)]]; } },
  // 4.7
  eCurve: { text: "La elipse x²/9 + y²/4 = 1, trazada en sentido contrario a las manecillas del reloj desde (3, 0) con x = 3 cos t, y = 2 sin t.", facts: () => M.E_T.map((t, i) => [["t = 0", "t = π/2", "t = π", "t = 3π/2"][i], at(M.ex, M.ey, t)]) },
  eCircles: { text: "Círculos de radio 3 y 2 y el rayo de ángulo t. El círculo grande da la x del punto, el pequeño su y.", facts: s => [['t', g(tEll(s), 2)]] },
  ePoint: { text: "El punto (3 cos t, 2 sin t): justo debajo o encima de donde el rayo corta el círculo grande, y a la altura de donde corta el pequeño.", facts: s => [['t', g(tEll(s), 2)], ["(x, y)", at(M.ex, M.ey, tEll(s))]] },
  // 4.8
  aU: { text: "u = ⟨3, 1⟩: 3 en horizontal, 1 hacia arriba. Su ángulo de dirección es cerca de 18.4°.", facts: () => [['|u|', `√10 ≈ ${M.len(M.VU).toFixed(3)}`]] },
  aV: { text: "v = ⟨1, 2⟩. Moverlo no lo cambia: la misma longitud y dirección dondequiera que se dibuje.", facts: () => [['|v|', `√5 ≈ ${M.len(M.VV).toFixed(3)}`]] },
  aSum: { text: "u + v = ⟨3 + 1, 1 + 2⟩ = ⟨4, 3⟩, del inicio de u a la punta de v cuando v empieza donde termina u.", facts: () => [["u + v", vec(UV)], ["|u + v|", `${M.len(UV)}`]] },
  aAngle: { text: "El ángulo entre u y v, a partir del producto punto: cos θ = 5/(√10 · √5) = 1/√2.", facts: () => [["u · v", `${M.VDOT}`], ['θ', `${Math.round(M.VANG)}°`]] },
  // 4.9
  fPath: { text: "La trayectoria de la partícula, p(t) = ⟨2t, 4t − t²⟩, con su posición en cada segundo entero.", facts: () => [0, 1, 2, 3, 4].map(t => [`p(${t})`, vec(M.vp(t))]) },
  fPos: { text: "El vector de posición p(t): sus componentes son las coordenadas de la partícula.", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t)', vec(M.vp(t).map(v => +v.toFixed(2)))], ['|p(t)|', g(M.len(M.vp(t)), 2)]]; } },
  fDisp: { text: "El desplazamiento durante el siguiente segundo, p(t + 1) − p(t) = ⟨2, 3 − 2t⟩: siempre 2 a la derecha; hacia arriba mientras 3 − 2t > 0, hacia abajo después.", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t + 1) − p(t)', `⟨2, ${g(3 - 2 * t, 2)}⟩`]]; } },
  // 4.10
  dArea: { text: `El paralelogramo sobre las columnas de la matriz. Su área es |ad − bc|: ${DA} en todo momento, porque deslizar un lado a lo largo del otro conserva la base y la altura.`, facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [['matrix', mtxt(A)], ["ad − bc", g(M.det(A), 2)]]; } },
  dCols: { text: "Las dos columnas de la matriz, dibujadas como vectores desde el origen. La roja se queda en ⟨3, 1⟩; la azul se desliza a lo largo de ella.", facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [["columna 1", vec([A[0][0], A[1][0]])], ["columna 2", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  // 4.11
  nSquare: { text: `El cuadrado unitario y el papel dentro de él, llevados de I a A y de regreso. A multiplica toda área por ${DA}; A⁻¹ la divide entre ${DA}.`, facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [['matrix', mtxt(A)], ['area', g(M.det(A), 2)]]; } },
  nCols: { text: "A dónde llegan i y j: las columnas de la matriz que hace el traslado.", facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  nSing: { text: "La matriz [[2, 1], [4, 2]]: sus columnas ⟨2, 4⟩ y ⟨1, 2⟩ están en una recta, así que el cuadrado queda aplastado en un segmento de área 0. Muchos puntos caen en el mismo punto, así que nada puede devolverlos.", facts: () => [['det', `${M.det(M.MS)}`], ['inverse', 'none']] },
  // 4.12
  lSquare: { text: "El cuadrado unitario y la cuadrícula a su alrededor, girados junto con el plano. Se conservan las longitudes, los ángulos y las áreas.", facts: s => [['θ', `${g(M.rotDeg(P('lin', s)), 1)}°`], ['det', '1']] },
  lCols: { text: "Las imágenes de i y j. Son las columnas de la matriz: ⟨cos θ, sin θ⟩ y ⟨−sin θ, cos θ⟩.", facts: s => { const A = M.rot(M.rotDeg(P('lin', s))); return [['L(i)', `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ['L(j)', `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  lPoint: { text: `⟨3, 1⟩ = 3i + j, así que su imagen es 3L(i) + L(j). En ${M.ROT}° eso es 3⟨0, 1⟩ + ⟨−1, 0⟩ = ⟨−1, 3⟩.`, facts: s => { const p = M.app(M.rot(M.rotDeg(P('lin', s))), M.LP); return [['image', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.13
  cmSquare: { text: "El cuadrado unitario por A (un cuarto de vuelta), luego por B (duplicar cada x). El resultado es el cuadrado bajo la única matriz BA.", facts: s => { const u = P('comp', s); return [['stage', M.compStage(u)], ['matrix', mtxt(M.compM(u))]]; } },
  cmCols: { text: "Las imágenes de i y j: las columnas de la matriz hasta ahora. Bajo BA son ⟨0, 1⟩ y ⟨−2, 0⟩.", facts: s => { const A = M.compM(P('comp', s)); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  cmPoint: { text: "⟨1, 2⟩ girado por A a ⟨−2, 1⟩, luego estirado por B a ⟨−4, 1⟩. En el otro orden, AB, llegaría a ⟨−2, 2⟩.", facts: s => { const p = M.app(M.compM(P('comp', s)), M.CP); return [['now', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.14
  mkA: { text: `Bicicletas en A cada mañana. De las bicicletas de A, ${g(M.TM[0][0] * 100)}% se quedan; llega ${g(M.TM[0][1] * 100)}% de las de B.`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["en A", g(M.stateN(d)[0], 2)]]; } },
  mkB: { text: `Bicicletas en B cada mañana. De las bicicletas de B, ${g(M.TM[1][1] * 100)}% se quedan; llega ${g(M.TM[1][0] * 100)}% de las de A.`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["en B", g(M.stateN(d)[1], 2)]]; } },
  mkSteady: { text: `El estado estable ⟨${M.STEADY[0]}, ${M.STEADY[1]}⟩: ${g(M.TM[1][0] * 100)}% de ${M.STEADY[0]} salen de A, y ${g(M.TM[0][1] * 100)}% de ${M.STEADY[1]} llegan, ${g(M.TM[1][0] * M.STEADY[0])} en cada sentido.`, facts: () => [["T s", vec(M.app(M.TM, M.STEADY))]] },
};
