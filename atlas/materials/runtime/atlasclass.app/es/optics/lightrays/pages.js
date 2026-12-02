// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const deg = x => `${x.toFixed(1)}°`;
const n = M.N_GLASS, ex = M.prismPath(M.NRED, M.PR_EX), exB = M.prismPath(M.NBLUE, M.PR_EX);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Luz y rayos", sub: "velocidad, índice y el camino que sigue la luz",
    body: `
      <p class="lede">La luz de A llega a B por muchos caminos posibles, pero toma solo uno. Al cruzar una frontera entre aire y vidrio, ese camino se desvía.</p>
      <p>En la figura una trayectoria de prueba va de A en el aire a B en el vidrio, y cruza la superficie en un punto que se desliza de un lado a otro. La gráfica de abajo suma la longitud de cada tramo, ponderada por lo lento que se mueve la luz ahí. El camino que realmente toma la luz queda en el fondo de esa curva.</p>
      <p>Este capítulo construye la óptica geométrica a partir de esa sola idea. La luz se mueve a <i>c</i>/<i>n</i> en un material; sigue el camino de menor tiempo (principio de Fermat); y de ahí salen la ley de la reflexión, la ley de Snell, la reflexión interna total en la fibra óptica y la separación de la luz blanca en colores por un prisma.</p>
      <p>Los rayos son líneas dibujadas en la dirección en que viaja la luz. Describen bien la luz siempre que los objetos y las aberturas que encuentra sean mucho mayores que su longitud de onda, unos cientos de nanómetros. Los capítulos 5 a 7 tratan la imagen ondulatoria, para cuando no es así.</p>
    `,
    cam: { target: [ST.snell, -2.4, 0], az: 0, el: 6, dist: 48 }, lit: 'sPath', look: {}, scene: 'snell',
    fig: "El camino de menor tiempo",
  },
  {
    kicker: '1.1', title: "La velocidad de la luz y el índice de refracción", sub: "más lenta en el vidrio, con la misma frecuencia",
    body: `
      <p class="lede">En el vacío toda la luz viaja a <i>c</i> = 299 792 458 m/s, exactamente (el metro se define a partir de ella desde 1983). En un material es más lenta, en un factor llamado <b>índice de refracción</b>:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>El aire tiene <i>n</i> = 1.0003, bastante cerca de 1 para casi todo trabajo; el agua, ${M.N_WATER}; el vidrio común, cerca de ${n.toFixed(2)}; el diamante, ${M.N_DIAMOND}. En un vidrio de índice ${n.toFixed(2)}, la luz se mueve a</p>
      <div class="eq">${tex(String.raw`v = \frac{c}{n} = ${st(M.vIn(n))}\ \text{m/s}`)}</div>
      <p>Cuando una onda entra al vidrio, su <b>frecuencia no cambia</b>: cada cresta que llega a la superficie produce una cresta adentro, así que las crestas salen de la superficie con la misma frecuencia con que llegan. Crestas más lentas con la misma frecuencia quedan más juntas, así que la longitud de onda se reduce en el mismo factor:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{\lambda_0}{n} = \frac{${M.LAM0}\ \text{nm}}{${n.toFixed(2)}} = ${M.lamIn(n).toFixed(0)}\ \text{nm}, \qquad f = \frac{c}{\lambda_0} = ${st(M.FREQ)}\ \text{Hz}`)}</div>
      <p>La figura lo dibuja a escala: la onda roja en el aire y la onda azul en el vidrio suben y bajan juntas en la superficie, y en el vidrio caben 1.5 de sus longitudes de onda en el espacio de una en el aire. El color depende de la frecuencia, y por eso una luz roja se ve roja bajo el agua.</p>
      <p>La luz que cruza un espesor <i>d</i> de vidrio tarda lo mismo que tardaría en cruzar <i>nd</i> de vacío. Ese producto, la <b>longitud de camino óptico</b> <i>nd</i>, es lo que minimizan las dos páginas siguientes.</p>
    `,
    cam: { target: [ST.index, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'idxIn', look: {}, scene: 'index',
    fig: "Una onda que entra al vidrio",
  },
  {
    kicker: '1.2', title: "El principio de Fermat y la reflexión", sub: "el camino más corto pasando por un espejo",
    body: `
      <p class="lede">El <b>principio de Fermat</b> (1662): la luz viaja entre dos puntos por el camino que toma el menor tiempo; con más precisión, un camino cuyo tiempo no cambia, a primer orden, cuando el camino se desplaza un poco.</p>
      <p>Toma una fuente <i>A</i> y un ojo <i>B</i> sobre un espejo. En un solo material, el menor tiempo corresponde a la menor longitud. En la figura una trayectoria de prueba toca el espejo en <i>P</i>, y la gráfica de abajo muestra su longitud mientras <i>P</i> se desliza. La más corta mide ${M.FMIN.toFixed(2)} unidades, en <i>x</i> = ${f(M.FX, 0)}.</p>
      <p>El truco para hallarla: refleja <i>A</i> en el espejo. Cada camino de <i>A</i> a <i>P</i> es tan largo como el punteado de la imagen de <i>A</i> a <i>P</i>, así que el camino más corto a <i>B</i> es la línea recta desde la imagen, que cruza el espejo en</p>
      <div class="eq">${tex(String.raw`x_P = \frac{x_A y_B + x_B y_A}{y_A + y_B} = ${f(M.FX, 0).replace('−', '-')}`)}</div>
      <p>con <i>A</i> = (${f(M.FA.x, 0)}, ${M.FA.y}) y <i>B</i> = (${M.FB.x}, ${M.FB.y}); y el camino es tan largo como esa línea recta, √(${M.FB.x - M.FA.x}² + ${M.FA.y + M.FB.y}²) = ${M.FMIN.toFixed(2)}.</p>
      <p>Una línea recta forma ángulos iguales con el espejo a ambos lados, y de ahí la <b>ley de la reflexión</b>: el ángulo de incidencia es igual al ángulo de reflexión, ambos medidos desde la normal, con el rayo incidente, la normal y el rayo reflejado en un mismo plano.</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>Herón de Alejandría demostró esta propiedad del camino más corto en los espejos en el siglo I. El mismo truco de la imagen explica cómo un espejo plano forma una imagen (capítulo 2).</p>
    `,
    cam: { target: [ST.fermat, -1.4, 0], az: 0, el: 6, dist: 46 }, lit: 'fPath', look: {}, scene: 'fermat',
    fig: "El camino más corto pasando por un espejo",
  },
  {
    kicker: '1.3', title: "La ley de Snell", sub: "el camino de menor tiempo a través de una frontera",
    body: `
      <p class="lede">De <i>A</i> en el aire a <i>B</i> en el vidrio, la línea recta no es el camino más rápido. Conviene ir un poco más lejos en el aire, donde la luz es más rápida, y reducir la distancia en el vidrio, como un salvavidas que corre por la playa antes de nadar.</p>
      <p>El tiempo a lo largo de un camino es su longitud óptica dividida entre <i>c</i>, así que la luz minimiza <i>n</i><sub>1</sub>·<i>AP</i> + <i>n</i><sub>2</sub>·<i>PB</i>. Al igualar a cero su derivada respecto de <i>x</i>, se obtiene (<i>x</i> − <i>x</i><sub>A</sub>)/<i>AP</i> = sen θ<sub>1</sub> y (<i>x</i><sub>B</sub> − <i>x</i>)/<i>PB</i> = sen θ<sub>2</sub>, de modo que</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>Esta es la <b>ley de Snell</b>, hallada por Ibn Sahl en Bagdad en 984 y de nuevo por Willebrord Snell en 1621. En la figura el camino óptico mínimo es de ${M.SMIN.toFixed(2)} unidades, frente a ${M.SSTRAIGHT.toFixed(2)} de la línea recta, y cruza en <i>x</i> = ${M.SX.toFixed(2)}, donde</p>
      <div class="eq">${tex(String.raw`${M.N1.toFixed(2)} \sin ${M.anglesAt(M.SX)[0].toFixed(1)}^\circ = ${M.N2.toFixed(2)} \sin ${M.anglesAt(M.SX)[1].toFixed(1)}^\circ`)}</div>
      <p>La luz que entra a un material más lento (mayor <i>n</i>) se desvía <b>hacia</b> la normal; al salir de él, se aleja. Un rayo que llega al vidrio a ${M.SNELL_EX.th1}° de la normal continúa a</p>
      <div class="eq">${tex(String.raw`\theta_2 = \sin^{-1}\!\left(\frac{${M.N_AIR.toFixed(2)} \sin ${M.SNELL_EX.th1}^\circ}{${n.toFixed(2)}}\right) = ${M.SNELL_EX2.toFixed(1)}^\circ`)}</div>
      <p>Algo de luz también se refleja en cada frontera, con θ<sub>r</sub> = θ<sub>1</sub>; cerca de 4% con incidencia normal sobre vidrio (el capítulo 7 da las cantidades).</p>
    `,
    cam: { target: [ST.snell, -1.8, 0], az: 0, el: 6, dist: 46 }, lit: 'sNormal', look: {}, scene: 'snell',
    fig: "La ley de Snell a partir del menor tiempo",
  },
  {
    kicker: '1.4', title: "Reflexión interna total y fibra óptica", sub: "luz atrapada en el vidrio",
    body: `
      <p class="lede">Al pasar de un índice mayor a uno menor, la luz se desvía alejándose de la normal. En el <b>ángulo crítico</b> θ<sub>c</sub> el rayo refractado rozaría la superficie (θ<sub>2</sub> = 90°); más allá no sale nada de luz, y la superficie la refleja toda.</p>
      <div class="eq">${tex(String.raw`\sin\theta_c = \frac{n_2}{n_1} \qquad (n_1 > n_2)`)}</div>
      <p>Del vidrio (${n.toFixed(2)}) al aire, θ<sub>c</sub> = ${deg(M.CRIT_GLASS)}; del agua, ${deg(M.CRIT_WATER)}; del diamante, solo ${deg(M.CRIT_DIAMOND)}, y por eso un diamante tallado atrapa la luz y la devuelve por su parte superior. La reflexión interna total es más completa que la de cualquier espejo metálico, que absorbe unos cuantos por ciento.</p>
      <p>Una <b>fibra óptica</b> es un núcleo de vidrio dentro de un revestimiento de índice un poco menor; aquí ${M.CORE} y ${M.CLAD}. La luz que llega a la pared del núcleo más allá de θ<sub>c</sub> = ${deg(M.CRIT_FIBER)} se queda en el núcleo, rebote tras rebote. La ley de Snell en la cara de entrada convierte eso en un cono de luz que la fibra acepta, su <b>apertura numérica</b>:</p>
      <div class="eq">${tex(String.raw`\text{NA} = \sin\theta_{\max} = \sqrt{n_1^2 - n_2^2} = ${M.NA.toFixed(3)}`)}</div>
      <p>así que la fibra admite luz hasta θ<sub>max</sub> = ${M.ACCEPT.toFixed(1)}° respecto a su eje.</p>
      <p>En la figura el ángulo de entrada recorre de ${M.FIB.lo}° a ${M.FIB.hi}°. Dentro del cono el rayo es guiado a lo largo de la fibra; pasados ${M.ACCEPT.toFixed(1)}° llega a la pared con un ángulo menor que el crítico y se escapa al revestimiento. Las fibras de larga distancia llevan infrarrojo de 1550 nm, donde el sílice absorbe menos, con una pérdida de cerca de 0.2 dB por kilómetro: la mitad de la luz sobrevive unos 15 km.</p>
    `,
    cam: { target: [ST.fiber - 3.2, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'fGuided', look: {}, scene: 'fiber',
    fig: "Luz guiada por una fibra óptica",
  },
  {
    kicker: '1.5', title: "Dispersión y prismas", sub: "el índice depende del color",
    body: `
      <p class="lede">El índice del vidrio no es un solo número: aumenta hacia el azul. La ley de Snell desvía entonces cada color en una cantidad distinta, y la luz blanca se abre en un espectro. Esto es la <b>dispersión</b>, que Newton estudió con prismas en 1666.</p>
      <p>Los fabricantes de vidrio dan el índice en tres líneas estándar: la línea F azul del hidrógeno (${M.LINES.F} nm), la línea d amarilla del helio (${M.LINES.d} nm) y la línea C roja del hidrógeno (${M.LINES.C} nm). Para el flint denso N-SF11 de la figura, <i>n</i><sub>F</sub> = ${M.NBLUE.toFixed(4)}, <i>n</i><sub>d</sub> = ${M.ND.toFixed(4)}, <i>n</i><sub>C</sub> = ${M.NRED.toFixed(4)}. El <b>número de Abbe</b> mide qué tan poco dispersa un vidrio:</p>
      <div class="eq">${tex(String.raw`V_d = \frac{n_d - 1}{n_F - n_C} = \frac{${(M.ND - 1).toFixed(4)}}{${(M.NBLUE - M.NRED).toFixed(4)}} = ${M.abbe(M.SF11).toFixed(1)}`)}</div>
      <p>El vidrio crown N-BK7 tiene <i>V</i><sub>d</sub> ≈ ${M.abbe(M.BK7).toFixed(0)}, así que separa los colores unas ${(M.abbe(M.BK7) / M.abbe(M.SF11)).toFixed(1)} veces menos.</p>
      <p>Un prisma de ángulo de vértice <i>A</i> desvía un rayo en una <b>desviación</b> δ. Es mínima cuando el rayo cruza el prisma de forma simétrica, y ese mínimo da directamente el índice:</p>
      <div class="eq">${tex(String.raw`n = \frac{\sin\frac{A + \delta_{\min}}{2}}{\sin\frac{A}{2}}`)}</div>
      <p>Al revés, la desviación mínima de este prisma en luz amarilla es δ<sub>min</sub> = 2 sen⁻¹(${M.ND.toFixed(4)} × sen 30°) − 60° = ${M.minDev(M.ND).toFixed(2)}°.</p>
      <p>Con una incidencia de ${M.PR_EX}° sobre este prisma, el rojo sale desviado ${deg(ex.dev)} y el azul ${deg(exB.dev)}: un abanico de ${deg(exB.dev - ex.dev)} de ancho. Las gotas de lluvia hacen lo mismo con el agua, y así un arcoíris clasifica la luz del Sol.</p>
    `,
    cam: { target: [ST.prism + 2.2, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pBlue', look: {}, scene: 'prism',
    fig: "Un prisma abre la luz blanca",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  idxGlass: { text: `Vidrio de índice ${n.toFixed(2)}. La luz lo cruza a c/n, así que lleva ${n.toFixed(2)} longitudes de onda en la longitud que contiene una en el vacío.`, facts: () => [['n', n.toFixed(2)], ['v', `${sci(M.vIn(n))} m/s`]] },
  idxAir: { text: `La onda en el aire (n ≈ 1), dibujada a ${M.LAM0} nm. Sus crestas avanzan hacia la derecha a c.`, facts: () => [['λ₀', `${M.LAM0} nm`], ['f', `${sci(M.FREQ)} Hz`]] },
  idxIn: { text: "La misma onda en el vidrio: la misma frecuencia, por lo tanto el mismo color, pero más lenta, así que sus crestas quedan más juntas.", facts: () => [['λ', `${M.lamIn(n).toFixed(0)} nm`], ['f', `${sci(M.FREQ)} Hz`], ['v', `${sci(M.vIn(n))} m/s`]] },
  fMirror: { text: "Un espejo plano a lo largo del fondo del tablero. La luz de A llega a B pasando por un punto de él.", facts: () => [['A', `(${M.FA.x}, ${M.FA.y})`], ['B', `(${M.FB.x}, ${M.FB.y})`]] },
  fPath: { text: "Una trayectoria de prueba de A a P en el espejo y a B. La luz toma la más corta, donde los ángulos respecto a la normal son iguales.", facts: s => fx(s, 'fermat', c => { const x = M.fermatX(c), [a, b] = M.angleRefl(x); return [["x de P", f(x, 2)], ['length', M.pathRefl(x).toFixed(2)], ['θi', deg(a)], ['θr', deg(b)]]; }) },
  fImage: { text: "La imagen de A, tan abajo del espejo como A está arriba. El camino de A a P es tan largo como el punteado de la imagen a P, así que el camino más corto a B queda sobre la línea recta desde la imagen.", facts: () => [["longitud mínima", M.FMIN.toFixed(2)], ["en x", f(M.FX, 0)]] },
  fPlot: { text: "La longitud del camino de A a P y a B, contra la posición de P. El punto es el camino actual; el punto azul es el mínimo, el que toma la luz.", facts: s => fx(s, 'fermat', c => [['length', M.pathRefl(M.fermatX(c)).toFixed(2)], ['least', M.FMIN.toFixed(2)]]) },
  sGlass: { text: `Vidrio de índice ${M.N2.toFixed(2)}, debajo de la superficie. La luz es más lenta aquí, así que cada unidad de camino cuenta ${M.N2.toFixed(2)} veces.`, facts: () => [['n', M.N2.toFixed(2)]] },
  sPath: { text: "Una trayectoria de prueba de A en el aire a P en la superficie y a B en el vidrio. La luz toma la de menor tiempo: el menor camino óptico n₁·AP + n₂·PB.", facts: s => fx(s, 'snell', c => { const x = M.snellX(c); return [["x de P", f(x, 2)], ["camino óptico", M.opl(x).toFixed(3)], ['least', M.SMIN.toFixed(3)]]; }) },
  sNormal: { text: "La normal en P, con los ángulos medidos desde ella. En el camino mínimo, n₁ sen θ₁ es igual a n₂ sen θ₂.", facts: s => fx(s, 'snell', c => { const [a, b] = M.anglesAt(M.snellX(c)); return [['θ₁', deg(a)], ['θ₂', deg(b)], ["n₁ sin θ₁", (M.N1 * M.sind(a)).toFixed(3)], ["n₂ sin θ₂", (M.N2 * M.sind(b)).toFixed(3)]]; }) },
  sPlot: { text: "El camino óptico contra el punto donde el camino cruza la superficie. El mínimo, en azul, es el camino que toma la luz.", facts: () => [["mínimo en x", M.SX.toFixed(2)], ["camino óptico", M.SMIN.toFixed(3)], ["línea recta", M.SSTRAIGHT.toFixed(3)]] },
  fCore: { text: `El núcleo, de índice ${M.CORE}. La luz viaja por él por reflexión interna total en su pared.`, facts: () => [['n₁', `${M.CORE}`], ["ángulo crítico", deg(M.CRIT_FIBER)]] },
  fClad: { text: `El revestimiento, de índice ${M.CLAD}, un poco menor que el del núcleo para que la pared del núcleo refleje totalmente más allá del ángulo crítico.`, facts: () => [['n₂', `${M.CLAD}`]] },
  fCone: { text: "El cono de aceptación: la luz que entra por la cara del extremo dentro de este ángulo respecto al eje es guiada; más allá, se escapa.", facts: () => [['NA', M.NA.toFixed(3)], ['half-angle', deg(M.ACCEPT)]] },
  fIn: { text: "El rayo en el aire, que llega al centro de la cara del extremo con un ángulo θ respecto al eje.", facts: s => fx(s, 'fiber', c => [['θ', deg(M.fiberIn(c))], ['limit', deg(M.ACCEPT)]]) },
  fGuided: { text: "El rayo dentro del núcleo. Llega a la pared con 90° menos su ángulo respecto al eje; pasado el ángulo crítico, se refleja totalmente.", facts: s => fx(s, 'fiber', c => { const a = M.fiberIn(c); return [["ángulo con el eje", deg(M.insideOf(a))], ["en la pared", deg(M.wallOf(a))], ['guided', a <= M.ACCEPT ? 'yes' : "no: se escapa"]]; }) },
  prism: { text: `Un prisma equilátero de vidrio flint denso (Schott N-SF11), de vértice ${M.APEX}°.`, facts: () => [["n_C (rojo)", M.NRED.toFixed(4)], ["<i>n</i><sub>d</sub>", M.ND.toFixed(4)], ["n_F (azul)", M.NBLUE.toFixed(4)]] },
  pWhite: { text: "Luz blanca: todas las longitudes de onda visibles juntas, que llegan a la cara izquierda.", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
  pRed: { text: "Luz roja (656 nm). El índice del vidrio es el más bajo para ella, así que se desvía menos.", facts: s => fx(s, 'prism', c => [['n', M.NRED.toFixed(4)], ['deviation', deg(M.prismPath(M.NRED, M.prismIn(c)).dev)]]) },
  pBlue: { text: "Luz azul (486 nm). El índice es mayor, así que se desvía más.", facts: s => fx(s, 'prism', c => [['n', M.NBLUE.toFixed(4)], ['deviation', deg(M.prismPath(M.NBLUE, M.prismIn(c)).dev)]]) },
  pNormal: { text: "La normal a la cara por donde entra la luz, y el ángulo de incidencia medido desde ella.", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
};
