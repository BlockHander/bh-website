// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const mat = A => String.raw`\begin{pmatrix} ${A[0].join(' & ')} \\ ${A[1].join(' & ')} \end{pmatrix}`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Sistemas lineales", sub: "retratos de fase y valores propios",
    body: `
      <p class="lede">Dos cantidades que cambian juntas, cada una a una tasa fijada por ambas, forman un sistema. Escrito con una matriz, un sistema lineal es una sola ecuación:</p>
      <div class="eq">${tex(String.raw`\mathbf{x}' = A\mathbf{x}, \qquad A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}</div>
      <p>Cada punto del plano es un estado (<i>x</i>₁, <i>x</i>₂), y el sistema le da una velocidad: las flechas grises. Una solución es un camino que las sigue, una <b>trayectoria</b>, y todas juntas son el <b>retrato de fase</b>.</p>
      <p>Aquí toda trayectoria se enrosca hacia el origen. El capítulo muestra cómo los valores propios de <i>A</i> deciden la imagen: un punto silla (6.2), un nodo (6.3), una espiral o un centro (6.4) y un mapa de todos ellos (6.5).</p>`,
    cam: cam('spiral', 22, { az: 14, el: 8 }), lit: 'spRun', look: {}, scene: 'spiral',
    fig: "Un sumidero espiral",
  },
  {
    kicker: '6.1', title: "Sistemas de ecuaciones", sub: "y el plano de fase",
    body: `
      <p class="lede">Cualquier ecuación de orden superior se puede escribir como un sistema de primer orden. Para el resorte del capítulo 3, ${t(String.raw`y'' + 0.5y' + 4y = 0`)}, sean ${t(String.raw`x_1 = y`)} y ${t(String.raw`x_2 = y'`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1' &= x_2 \\ x_2' &= -4x_1 - 0.5x_2 \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf{x}' = ${mat(M.A_CV)}\mathbf{x}`)}</div>
      <p>El estado (<i>y</i>, <i>y</i>′), posición y velocidad juntas, es un punto en el <b>plano de fase</b> (izquierda). Mientras el resorte oscila, el punto gira hacia adentro, cruzando el eje <i>y</i> cada vez que la masa está en lo alto o en lo bajo de una oscilación (<i>y</i>′ = 0). La hoja derecha grafica su primera coordenada contra el tiempo: la misma onda amortiguada del capítulo 3.</p>
      <p>El plano de fase omite el tiempo, pero muestra de un vistazo adónde va cada estado inicial. Los sistemas también surgen directamente: dos tanques conectados, dos especies en competencia, las corrientes en un circuito de dos mallas.</p>
      <p>La teoría del capítulo 3 se traslada. Las soluciones de ${t(String.raw`\mathbf{x}' = A\mathbf{x}`)} se pueden sumar y escalar, y dos independientes generan todas.</p>`,
    cam: pair('convP', 'convT', 36), lit: 'cvRun', look: {}, scene: 'convert',
    fig: "y″ + 0.5y′ + 4y = 0 en el plano de fase",
  },
  {
    kicker: '6.2', title: "Valores propios y puntos silla", sub: "soluciones en línea recta",
    body: `
      <p class="lede">Busca soluciones que se muevan a lo largo de una recta fija: ${t(String.raw`\mathbf{x} = e^{\lambda t}\mathbf{v}`)}. Al sustituir se obtiene ${t(String.raw`\lambda e^{\lambda t}\mathbf{v} = e^{\lambda t}A\mathbf{v}`)}, así que</p>
      <div class="eq">${tex(String.raw`A\mathbf{v} = \lambda\mathbf{v}, \qquad \det(A - \lambda I) = 0`)}</div>
      <p>λ es un <b>valor propio</b> y <b>v</b> un <b>vector propio</b>. Para ${t(String.raw`A = ${mat(M.A_SA)}`)}: ${t(String.raw`(1 - \lambda)^2 - 4 = 0`)}, así que λ = 3 con ${t(String.raw`\mathbf{v}_1 = (1, 2)`)}, y λ = −1 con ${t(String.raw`\mathbf{v}_2 = (1, -2)`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{3t}\begin{pmatrix}1\\2\end{pmatrix} + c_2e^{-t}\begin{pmatrix}1\\-2\end{pmatrix}`)}</div>
      <p>Sobre la recta azul por ${t(String.raw`\mathbf{v}_2`)} las soluciones se encogen hacia el origen; sobre la recta por ${t(String.raw`\mathbf{v}_1`)} se alejan de él. Toda otra solución hace ambas cosas: entra a lo largo de ${t(String.raw`\mathbf{v}_2`)} mientras dura el término ${t('e^{-t}')}, y luego sale a lo largo de ${t(String.raw`\mathbf{v}_1`)}. Valores propios reales de signo opuesto forman un <b>punto silla</b>, siempre inestable.</p>
      <p>La solución roja empieza en (−1.2, 2.6): ${t(String.raw`c_1 = ${f(M.SA_P[0] / 2 + M.SA_P[1] / 4)}`)}, ${t(String.raw`c_2 = ${f(M.SA_P[0] / 2 - M.SA_P[1] / 4).replace('−', '-')}`)}.</p>`,
    cam: cam('saddle', 22, { az: -6 }), lit: 'saRun', look: {}, scene: 'saddle',
    fig: "Un punto silla: λ = 3, −1",
  },
  {
    kicker: '6.3', title: "Nodos", sub: "dos valores propios del mismo signo",
    body: `
      <p class="lede">Para ${t(String.raw`A = ${mat([['-3', '\\sqrt2'], ['\\sqrt2', '-2']])}`)}: ${t(String.raw`\lambda^2 + 5\lambda + 4 = 0`)}, así que λ = −1 con ${t(String.raw`\mathbf{v}_1 = (1, \sqrt2)`)} y λ = −4 con ${t(String.raw`\mathbf{v}_2 = (-\sqrt2, 1)`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{-t}\mathbf{v}_1 + c_2e^{-4t}\mathbf{v}_2`)}</div>
      <p>Ambos términos decaen, así que toda solución va al origen: un <b>nodo estable</b>, o sumidero. El término ${t('e^{-4t}')} se extingue mucho más rápido, así que cerca del origen lo que queda es ${t(String.raw`c_1e^{-t}\mathbf{v}_1`)}: las trayectorias llegan tangentes al vector propio <b>lento</b> ${t(String.raw`\mathbf{v}_1`)}. Lejos, corridas hacia atrás, van paralelas al rápido.</p>
      <p>La solución roja desde (−2.6, 1.2) primero cae rápidamente hacia la recta ${t(String.raw`\mathbf{v}_1`)}, y luego se desliza hacia adentro a lo largo de ella.</p>
      <p>Con ambos valores propios positivos las flechas se invierten: un <b>nodo inestable</b>, o fuente. Un valor propio repetido da una estrella (si hay dos vectores propios independientes) o un nodo impropio (si solo hay uno), el límite entre nodos y espirales.</p>`,
    cam: cam('node', 22, { az: 6 }), lit: 'noRun', look: {}, scene: 'node',
    fig: "Un nodo estable: λ = −1, −4",
  },
  {
    kicker: '6.4', title: "Valores propios complejos", sub: "espirales y centros",
    body: `
      <p class="lede">Para ${t(String.raw`A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}: ${t(String.raw`(\lambda + \tfrac12)^2 + 1 = 0`)}, así que ${t(String.raw`\lambda = -\tfrac12 \pm i`)}. No hay una recta real a lo largo de la cual moverse.</p>
      <p>La solución compleja ${t(String.raw`e^{\lambda t}\mathbf{v}`)} aún funciona, y sus partes real e imaginaria son dos soluciones reales. Con ${t(String.raw`\lambda = \alpha \pm i\beta`)} son ${t(String.raw`e^{\alpha t}`)} por combinaciones de ${t(String.raw`\cos\beta t`)} y ${t(String.raw`\sin\beta t`)}: rotación a razón β mientras la distancia cambia por ${t(String.raw`e^{\alpha t}`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = e^{-t/2}\begin{pmatrix} c_1\cos t + c_2\sin t \\ -c_1\sin t + c_2\cos t \end{pmatrix}`)}</div>
      <p>Aquí α = −½ &lt; 0: un <b>sumidero espiral</b>. Una vuelta toma 2π, y cada vuelta reduce la distancia por ${t(String.raw`e^{-\pi}`)} ≈ ${f(Math.exp(-Math.PI), 3)}. El sentido del giro sale de una flecha: en (1, 0), ${t(String.raw`\mathbf{x}' = (-\tfrac12, -1)`)} apunta hacia abajo, así que la espiral gira en sentido horario.</p>
      <p>Si α &gt; 0 la espiral se desenrolla (una fuente). Si α = 0, como en ${t(String.raw`x_1' = x_2,\ x_2' = -x_1`)}, las trayectorias son elipses cerradas alrededor de un <b>centro</b>: el resorte sin amortiguamiento.</p>`,
    cam: cam('spiral', 22, { az: -6 }), lit: 'spFamily', look: {}, scene: 'spiral',
    fig: "λ = −½ ± i",
  },
  {
    kicker: '6.5', title: "El plano traza-determinante", sub: "todos los retratos en un solo mapa",
    body: `
      <p class="lede">Los valores propios de una matriz de 2 × 2 dependen solo de su <b>traza</b> <i>T</i> = <i>a</i> + <i>d</i> y su <b>determinante</b> <i>D</i> = <i>ad</i> − <i>bc</i>:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{T}{2} \pm \sqrt{\frac{T^2}{4} - D}`)}</div>
      <div class="eq">${tex(String.raw`T = \lambda_1 + \lambda_2, \qquad D = \lambda_1\lambda_2`)}</div>
      <p>Así que un solo punto (<i>T</i>, <i>D</i>) decide el retrato:</p>
      <ul>
        <li><i>D</i> &lt; 0: valores propios reales de signo opuesto, un <b>punto silla</b>.</li>
        <li><i>D</i> &gt; 0 debajo de la parábola ${t("T^2 = 4D")}: reales, del mismo signo, un <b>nodo</b>; un sumidero si <i>T</i> &lt; 0, una fuente si <i>T</i> &gt; 0.</li>
        <li>Arriba de la parábola: complejos, una <b>espiral</b>; un sumidero si <i>T</i> &lt; 0, una fuente si <i>T</i> &gt; 0, un <b>centro</b> sobre <i>T</i> = 0.</li>
      </ul>
      <p>El origen es estable exactamente cuando <i>T</i> &lt; 0 y <i>D</i> &gt; 0, la parte superior izquierda. El punto rojo recorre un lazo por todas las regiones, y la hoja de la derecha redibuja el retrato de su matriz: observa cómo un nodo se convierte en espiral cuando el punto cruza la parábola, y un sumidero en fuente cuando cruza <i>T</i> = 0.</p>`,
    cam: pair('trdet', 'live', 45), lit: 'tdNow', look: {}, scene: 'trdet',
    fig: "Traza, determinante y el retrato",
  },
];

const ff = (x, n = 2) => f(x, n);
const ev = A => M.eig2(A).map(([re, im]) => im ? `${ff(re)} ${im > 0 ? '+' : '−'} ${ff(Math.abs(im))}i` : ff(re)).join(', ');
const run = (tab, key, T) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [['x₁', ff(p[0])], ['x₂', ff(p[1])]]; };
export const PLATES = {
  spField: { text: "En cada punto, la dirección en que se mueve el estado: (−½x₁ + x₂, −x₁ − ½x₂).", facts: () => [['eigenvalues', ev(M.A_SP)]] },
  spFamily: { text: "Trayectorias desde seis inicios, cada una enroscándose en sentido horario hacia el origen.", facts: () => [["reducción por vuelta", ff(Math.exp(-Math.PI), 3)]] },
  spRun: { text: "Una solución, desde (2.6, 0), con su rastro.", facts: run(M.SP_TAB, 'spiral', M.SP_T) },
  cvField: { text: "El campo de direcciones del resorte como sistema: el estado se mueve a la derecha cuando y′ > 0.", facts: () => [['eigenvalues', ev(M.A_CV)]] },
  cvRun: { text: "El estado (y, y′) del resorte, enroscándose hacia adentro mientras la oscilación se apaga.", facts: s => { const p = M.pos(M.CV_TAB, M.grow(M.clk(s, 'convert'), M.CV_T)); return [['y', ff(p[0])], ['y′', ff(p[1])]]; } },
  cvTime: { text: "Su primera coordenada y contra el tiempo: la oscilación del capítulo 3.", facts: s => [['t', ff(M.grow(M.clk(s, 'convert'), M.CV_T), 1)]] },
  saField: { text: "El campo de A = [[1, 1], [4, 1]].", facts: () => [['eigenvalues', ev(M.A_SA)]] },
  saFamily: { text: "Las trayectorias entran a lo largo de v₂ y salen a lo largo de v₁: curvas parecidas a hipérbolas.", facts: () => [['type', "punto silla, inestable"]] },
  saEigen: { text: "Las rectas de los vectores propios. Sobre ellas las soluciones se mueven en línea recta: hacia afuera a lo largo de v₁ = (1, 2), hacia adentro a lo largo de v₂ = (1, −2).", facts: () => [["v₁, λ = 3", '(1, 2)'], ["v₂, λ = −1", '(1, −2)']] },
  saRun: { text: "La solución desde (−1.2, 2.6): 0.05e^(3t)v₁ − 1.25e^(−t)v₂.", facts: run(M.SA_TAB, 'saddle', M.SA_T) },
  noField: { text: "El campo de A = [[−3, √2], [√2, −2]].", facts: () => [['eigenvalues', ev(M.A_NO)]] },
  noFamily: { text: "Toda trayectoria termina en el origen, llegando tangente a v₁.", facts: () => [['type', "nodo estable"]] },
  noEigen: { text: "v₁ = (1, √2) para λ = −1, la dirección lenta; v₂ = (−√2, 1) para λ = −4, la rápida. Son perpendiculares, porque A es simétrica.", facts: () => [['v₁', '(1, √2)'], ['v₂', '(−√2, 1)']] },
  noRun: { text: "La solución desde (−2.6, 1.2): pierde rápido su parte en v₂, y luego se desliza hacia adentro a lo largo de v₁.", facts: run(M.NO_TAB, 'node', M.NO_T) },
  parabola: { text: "T² = 4D: donde los valores propios son iguales. Debajo de ella son reales, arriba son complejos.", facts: () => [["sobre ella", "λ = T/2, dos veces"]] },
  tdAxes: { text: "D = 0 separa los puntos silla del resto; T = 0 (arriba de D = 0) separa los sumideros de las fuentes y contiene los centros.", facts: () => [['stable', "T < 0, D > 0"]] },
  tdNow: { text: "La matriz móvil [[T/2, 1], [T²/4 − D, T/2]], construida para tener esta traza y este determinante.",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['T', ff(T)], ['D', ff(D)], ['eigenvalues', ev(M.matOf(T, D))], ['type', M.kindOf(T, D)]]; } },
  livePortrait: { text: "El retrato de fase de la matriz móvil, redibujado en cada cuadro. Los puntos rojos avanzan en el tiempo; las rectas azules son vectores propios, cuando son reales.",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['type', M.kindOf(T, D)]]; } },
};
