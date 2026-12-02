// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pt = (x, y) => `(${[x, y].map(v => (v < 0 ? '−' : '') + Math.abs(v)).join(', ')})`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Gradientes y optimización", sub: "hacia dónde está lo alto y dónde está la cima",
    body: `
      <p class="lede">Parado en la ladera de una colina, puedes dar un paso en cualquier dirección, y cada dirección tiene su propia pendiente. Un solo vector, el <b>gradiente</b>, reúne todas esas pendientes a la vez.</p>
      <p>La figura está en (1, 1) sobre la colina del capítulo 3. Mientras la dirección azul gira sobre el piso, la tangente roja muestra qué tan empinada sube o baja la colina en esa dirección. La subida es más empinada cuando la flecha azul se alinea con el gradiente.</p>
      <p>La segunda mitad del capítulo usa el gradiente para hallar los puntos más altos y más bajos de una superficie. Dentro de una región, se busca dónde el gradiente es cero. En una frontera o bajo una restricción, se usan los <b>multiplicadores de Lagrange</b>.</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 140, 26, 18), lit: 'dSlope', look: {}, scene: 'dir',
    fig: "La pendiente en cada dirección",
  },
  {
    kicker: '4.1', title: "Derivadas direccionales", sub: "la pendiente en cualquier dirección",
    body: `
      <p class="lede">Las derivadas parciales dan la pendiente hacia el este y hacia el norte. Para un vector unitario <b>u</b> = ⟨<i>a</i>, <i>b</i>⟩ que apunta en cualquier otra dirección, la pendiente es la <b>derivada direccional</b>:</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = f_x a + f_y b = \nabla f \cdot \mathbf u`)}</div>
      <p>En (1, 1), ∇<i>f</i> = ⟨−1/4, −3/4⟩. Mirando al noreste, <b>u</b> = ⟨1, 1⟩/√2:</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = \frac{-\tfrac14 - \tfrac34}{\sqrt2} = -\frac1{\sqrt2} \approx ${f(M.U45, 3)}`)}</div>
      <p>Mirando hacia ⟨3, 4⟩/5 se obtiene −3/20 − 3/5 = ${f(M.U34)}. La dirección debe ser un vector <i>unitario</i>. De lo contrario, la respuesta queda multiplicada por su longitud.</p>
      <p>Como ∇<i>f</i> · <b>u</b> = |∇<i>f</i>| cos θ, la pendiente es máxima, |∇<i>f</i>| = √10/4 ≈ ${f(M.GN, 3)}, cuando <b>u</b> apunta a lo largo de ∇<i>f</i>. Es lo más negativa posible mirando hacia el lado opuesto, y es cero en ángulo recto con ∇<i>f</i>, a lo largo de la curva de nivel. El indicador sigue la pendiente mientras la dirección da una vuelta completa.</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 155, 20, 16), lit: 'dU', look: {}, scene: 'dir',
    fig: "D_u f = ∇f · u",
  },
  {
    kicker: '4.2', title: "El gradiente", sub: "máximo ascenso, a través de las curvas de nivel",
    body: `
      <p class="lede">El <b>gradiente</b> reúne las derivadas parciales en un solo vector sobre el piso:</p>
      <div class="eq">${tex(String.raw`\nabla f = \langle f_x,\ f_y\rangle = \left\langle -\frac x2 + \frac y4,\ -y + \frac x4 \right\rangle`)}</div>
      <p>De 4.1 se siguen dos hechos. ∇<i>f</i> apunta hacia donde <i>f</i> crece más rápido, y su longitud es esa tasa máxima. Y ∇<i>f</i> es <b>perpendicular a la curva de nivel</b> que pasa por el punto, porque a lo largo de una curva de nivel la tasa de cambio es cero.</p>
      <p>En el mapa, las flechas rojas del gradiente cruzan cada contorno azul en ángulo recto. Son más largas donde los contornos se juntan. La bola de tinta las sigue cuesta arriba desde (1.8, −1.6) y se curva hacia la cima. Ese es el camino que seguiría el agua, pero al revés.</p>
      <p>En tres variables, ∇<i>F</i> es perpendicular a la <b>superficie de nivel</b> <i>F</i>(<i>x</i>, <i>y</i>, <i>z</i>) = <i>k</i>, lo que lo convierte en un vector normal del plano tangente. Para la esfera <i>x</i>² + <i>y</i>² + <i>z</i>² = 9 en (2, 2, 1), ∇<i>F</i> = ⟨4, 4, 2⟩, y el plano tangente es 2<i>x</i> + 2<i>y</i> + <i>z</i> = 9.</p>`,
    cam: cam('grad', [0, 0, 0], 150, 58, 16), lit: 'gField', look: {}, scene: 'grad',
    fig: "El campo de gradientes sobre el mapa de curvas de nivel",
  },
  {
    kicker: '4.3', title: "Extremos locales y puntos silla", sub: "el criterio de la segunda derivada",
    body: `
      <p class="lede">En un máximo o mínimo local suave la superficie es horizontal, así que las dos derivadas parciales valen 0. Esos puntos, donde ∇<i>f</i> = <b>0</b>, son los <b>puntos críticos</b>. Para</p>
      <div class="eq">${tex(String.raw`g(x, y) = \frac{x^3 - 3x - y^3 + 3y}{4}`)}</div>
      <p><i>g<sub>x</sub></i> = (3<i>x</i>² − 3)/4 y <i>g<sub>y</sub></i> = (3 − 3<i>y</i>²)/4 se anulan en <i>x</i> = ±1, <i>y</i> = ±1: cuatro puntos críticos. El <b>criterio de la segunda derivada</b> los clasifica usando <i>D</i> = <i>f<sub>xx</sub></i><i>f<sub>yy</sub></i> − <i>f<sub>xy</sub></i>²:</p>
      ${rows(['point', "<i>D</i>", "<i>f<sub>xx</sub></i>", 'type'], M.CRIT.map(c => [pt(c.x, c.y), f(c.D), f(c.fxx, 1), c.kind]))}
      <p>Si <i>D</i> &gt; 0 el punto es un máximo (<i>f<sub>xx</sub></i> &lt; 0) o un mínimo (<i>f<sub>xx</sub></i> &gt; 0). Si <i>D</i> &lt; 0 es un <b>punto silla</b>, que sube en una dirección y baja en otra. Si <i>D</i> = 0 el criterio no dice nada.</p>
      <p>Los anillos pequeños lo muestran. El anillo alrededor del máximo queda por debajo de su centro y el anillo alrededor del mínimo queda por encima. Los anillos alrededor de las sillas suben y bajan dos veces en cada vuelta.</p>`,
    cam: cam('crit', [0, 0, 0], 135, 30, 17), lit: 'cSad1', look: {}, scene: 'crit',
    fig: "Un pico, un hoyo y dos sillas",
  },
  {
    kicker: '4.4', title: "Extremos absolutos", sub: "en una región cerrada y acotada",
    body: `
      <p class="lede">En una región <b>cerrada</b> (incluye su borde) y <b>acotada</b>, una función continua siempre alcanza un máximo absoluto y un mínimo absoluto. Este es el <b>teorema del valor extremo</b>. Los candidatos son los puntos críticos del interior y los mejores puntos del borde.</p>
      <p>Toma <i>h</i> = <i>x</i>² + 2<i>y</i>² − 2<i>x</i> en el disco <i>x</i>² + <i>y</i>² ≤ 4.</p>
      <p><b>En el interior</b>: <i>h<sub>x</sub></i> = 2<i>x</i> − 2 = 0 y <i>h<sub>y</sub></i> = 4<i>y</i> = 0 dan (1, 0), donde <i>h</i> = −1.</p>
      <p><b>En el borde</b>: <i>y</i>² = 4 − <i>x</i>², así que <i>h</i> = 8 − <i>x</i>² − 2<i>x</i> para −2 ≤ <i>x</i> ≤ 2. Su derivada −2<i>x</i> − 2 vale 0 en <i>x</i> = −1, donde <i>h</i> = 9. Los extremos del intervalo dan <i>h</i>(2, 0) = 0 y <i>h</i>(−2, 0) = 8.</p>
      ${rows(['candidate', '(1, 0)', '(−1, ±√3)', '(2, 0)', '(−2, 0)'], [["<i>h</i>", '−1', '9', '0', '8']])}
      <p>El valor mayor es 9 en (−1, ±√3), en el borde. El menor es −1 en (1, 0), en el interior. El punto que recorre el borde de la figura sube y baja por todos los valores del borde.</p>`,
    cam: cam('abs', [0, 0, 1.2], 125, 22, 19), lit: 'aEdge', look: {}, scene: 'abs',
    fig: "El más bajo adentro, el más alto en el borde",
  },
  {
    kicker: '4.5', title: "Multiplicadores de Lagrange", sub: "el mejor punto sobre una restricción",
    body: `
      <p class="lede">Para hacer <i>f</i>(<i>x</i>, <i>y</i>) lo más grande posible sin salirte de la curva <i>g</i>(<i>x</i>, <i>y</i>) = <i>k</i>, camina a lo largo de la curva y observa las curvas de nivel de <i>f</i> que cruzas. En el mejor punto dejas de cruzarlas: la curva de nivel apenas <b>toca</b> la restricción. Las curvas tangentes tienen normales paralelas, así que</p>
      <div class="eq">${tex(String.raw`\nabla f = \lambda\,\nabla g, \qquad g(x, y) = k`)}</div>
      <p>Maximiza <i>f</i> = <i>xy</i> en la circunferencia <i>x</i>² + <i>y</i>² = 2. Entonces ⟨<i>y</i>, <i>x</i>⟩ = λ⟨2<i>x</i>, 2<i>y</i>⟩, así que <i>y</i> = 2λ<i>x</i> y <i>x</i> = 2λ<i>y</i>. Juntas, estas ecuaciones obligan a que <i>x</i>² = <i>y</i>². Con la restricción, <i>x</i>² = <i>y</i>² = 1:</p>
      ${rows(['point', '(1, 1), (−1, −1)', '(1, −1), (−1, 1)'], [["<i>xy</i>", "máximo 1", "mínimo −1"], ['λ', '1/2', '−1/2']])}
      <p>En la figura, el ∇<i>f</i> rojo y el ∇<i>g</i> azul recorren la circunferencia. Se alinean justo donde la circunferencia toca las hipérbolas rojas <i>xy</i> = ±1, que son las curvas de nivel de <i>f</i> que alcanza en sus extremos.</p>
      <p>λ tiene un significado: es la tasa a la que cambia el mejor valor cuando cambia el valor <i>k</i> de la restricción.</p>`,
    cam: cam('lagr', [0, 0, 0], 150, 48, 16), lit: 'lGrads', look: {}, scene: 'lagr',
    fig: "∇f paralelo a ∇g",
  },
];

export const PLATES = {
  dSurf: { text: "La colina del capítulo 3, y el punto (1, 1, 2.5) donde estamos parados.", facts: () => [['f(1, 1)', '2.5'], ["∇f(1, 1)", '⟨−0.25, −0.75⟩']] },
  dU: { text: "Un vector unitario u sobre el piso, que da una vuelta completa. Cada dirección tiene su propia pendiente.", facts: s => [['u', `⟨${f(Math.cos(s.dir))}, ${f(Math.sin(s.dir))}⟩`]] },
  dSlope: { text: "La tangente a la colina en la dirección u. Su pendiente es D_u f = ∇f · u, entre −|∇f| y |∇f|.", facts: s => [["D_u f", f(M.DU(s.dir), 3)], ["la mayor posible", f(M.GN, 3)]] },
  dGrad: { text: "∇f(1, 1) = ⟨−1/4, −3/4⟩, dibujado al doble de su longitud. Mirando hacia allí la pendiente es la más empinada, √10/4.", facts: () => [['|∇f|', f(M.GN, 4)], ['direction', `${f(M.UPHILL * 180 / Math.PI, 1)}° desde +x`]] },
  gMap: { text: "Curvas de nivel de la colina a alturas de 0.5 a 2.5, vistas desde arriba.", facts: () => [['top', '(0, 0)']] },
  gField: { text: "El gradiente en cada punto de la cuadrícula, dibujado a 0.6 de su longitud. Apunta directo cuesta arriba, cruza cada curva de nivel en ángulo recto y solo es cero en la cima.", facts: () => [["∇f(1, 1)", '⟨−0.25, −0.75⟩'], ["∇f(0, 0)", '⟨0, 0⟩']] },
  gClimb: { text: "Una trayectoria que siempre va en la dirección de ∇f. Corta cada curva de nivel en ángulo recto y termina en la cima, donde ∇f = 0.", facts: s => [['progress', `${f(100 * s.grad, 0)}%`]] },
  cSurf: { text: "g(x, y) = (x³ − 3x − y³ + 3y)/4, recortada a −1.6 ≤ z ≤ 1.6. Su gradiente es cero en cuatro puntos.", facts: () => [['g_x', "(3x² − 3)/4"], ['g_y', "(3 − 3y²)/4"]] },
  cMax: { text: "Un máximo local: D > 0 y g_xx < 0. Todos los puntos cercanos son más bajos; el anillo que lo rodea queda por debajo.", facts: () => [['g(−1, 1)', '1'], ['D', '2.25']] },
  cMin: { text: "Un mínimo local: D > 0 y g_xx > 0. El anillo que lo rodea queda por encima.", facts: () => [['g(1, −1)', '−1'], ['D', '2.25']] },
  cSad1: { text: "Una silla: D < 0. A lo largo de x la superficie se curva hacia arriba (g_xx > 0), a lo largo de y se curva hacia abajo (g_yy < 0). El anillo sube y baja dos veces por vuelta.", facts: () => [['g(1, 1)', '0'], ['D', '−2.25']] },
  cSad2: { text: "La otra silla, en (−1, −1): aquí la superficie se curva hacia abajo a lo largo de x y hacia arriba a lo largo de y.", facts: () => [['g(−1, −1)', '0'], ['D', '−2.25']] },
  aSurf: { text: "h(x, y) = x² + 2y² − 2x sobre el disco de radio 2, dibujada a un tercio de su altura.", facts: () => [['h_x', "2x − 2"], ['h_y', '4y']] },
  aEdge: { text: "El borde del disco, elevado sobre la superficie. Sobre él h = 8 − x² − 2x, una función de una variable.", facts: s => { const x = M.HR * Math.cos(s.abs), y = M.HR * Math.sin(s.abs); return [['point', `(${f(x)}, ${f(y)})`], ['h', f(M.Hf(x, y))]]; } },
  aMin: { text: "El único punto crítico dentro del disco, y el punto más bajo de todos.", facts: () => [['(1, 0)', "h = −1"]] },
  aMax: { text: "Los puntos más altos, en el borde, donde 8 − x² − 2x alcanza su máximo en x = −1. Ningún punto crítico del interior podría encontrarlos.", facts: () => [['(−1, ±√3)', "h = 9"]] },
  lSurf: { text: "z = xy, una silla. Sin restricción no tiene ningún máximo.", facts: () => [['∇(xy)', "⟨y, x⟩"]] },
  lCon: { text: "La restricción x² + y² = 2 sobre el piso, y elevada sobre la superficie. La curva elevada sube dos veces y baja dos veces.", facts: s => [["xy aquí", f(Math.cos(s.lagr) * Math.sin(s.lagr) * 2)]] },
  lLevel: { text: "Las hipérbolas xy = 1 y xy = −1. Cada una toca la circunferencia en dos puntos, los extremos con restricción.", facts: () => [['max', "1 en (1, 1), (−1, −1)"], ['min', "−1 en (1, −1), (−1, 1)"]] },
  lGrads: { text: "∇f (rojo, escala 0.75) y ∇g (azul, escala 0.3) en un punto que recorre la circunferencia. Donde son paralelos, ∇f = λ∇g.", facts: s => { const t = s.lagr, x = M.LR * Math.cos(t), y = M.LR * Math.sin(t); return [['∇f', `⟨${f(y)}, ${f(x)}⟩`], ['∇g', `⟨${f(2 * x)}, ${f(2 * y)}⟩`]]; } },
};
