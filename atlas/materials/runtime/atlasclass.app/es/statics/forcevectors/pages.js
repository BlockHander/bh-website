// Chapter 1 of Statics, page by page: force vectors (after the order of a first engineering-mechanics course:
// scalars and vectors, the parallelogram law, components, Cartesian vectors, position vectors, the dot product).
// Text on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PAR, C = M.CMP, CA = M.CART, PL = M.POLE, D = M.DOT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 13 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Vectores de fuerza", sub: "qué es una fuerza y cómo se suman las fuerzas",
    body: `
      <p class="lede">La <b>estática</b> estudia los cuerpos que no se aceleran: puentes, grúas, repisas, huesos. Todo problema de esta materia se reduce a una exigencia: las fuerzas sobre el cuerpo deben equilibrarse.</p>
      <p>Así que primero, qué es una fuerza. Una fuerza es un <b>vector</b>: tiene una <b>magnitud</b> (qué tan intensa, en newtons), una <b>dirección</b> (un ángulo, o una línea a lo largo de la cual actúa) y un <b>punto de aplicación</b> (donde actúa sobre el cuerpo).</p>
      <p>Un escalar, como una masa o una longitud, solo tiene tamaño. Dos escalares se suman como números; dos fuerzas no. Un jalón de 300 N y otro de 400 N pueden sumar desde 100 N hasta 700 N, según el ángulo entre ellos.</p>
      <p>En la figura, una fuerza de ${M.EYE.F} N jala un tornillo de ojo mientras su dirección oscila de ${M.EYE.a0}° a ${M.EYE.a1}°, medida en sentido contrario a las manecillas del reloj desde el eje <i>x</i>. La magnitud nunca cambia; el efecto sobre el tornillo, sí.</p>`,
    cam: cam('eyebolt', 1.3), lit: 'eyebolt', scene: 'eyebolt', look: {},
    fig: "Una fuerza sobre un tornillo de ojo",
  },
  {
    kicker: '1.1', title: "La ley del paralelogramo", sub: "suma de dos fuerzas",
    body: `
      <p class="lede">Dos fuerzas que actúan en un punto se suman como la diagonal del paralelogramo que forman. Esa diagonal es la <b>resultante</b> <b>F</b><sub>R</sub>.</p>
      <p>La mitad del paralelogramo es un triángulo: desliza <b>F</b><sub>2</sub> para que su cola quede en la punta de <b>F</b><sub>1</sub> (de punta a cola), y <b>F</b><sub>R</sub> va de la primera cola a la última punta. Entonces las dos leyes del triángulo dan la respuesta:</p>
      <div class="eq">${tex(String.raw`F_R^2 = F_1^2 + F_2^2 - 2F_1F_2\cos\phi`)}</div>
      <div class="eq">${tex(String.raw`\frac{F_2}{\sin\alpha} = \frac{F_R}{\sin\phi}`)}</div>
      <p>donde φ es el ángulo del triángulo entre los dos lados, aquí 180° − ${P.between}° = ${P.inner}°.</p>
      ${tbl(['', 'magnitude', 'direction'], [["<b>F</b><sub>1</sub>", `${P.F1} N`, `${P.a1}°`], ["<b>F</b><sub>2</sub>", `${P.F2} N`, `${P.a2}°`], ["<b>F</b><sub>R</sub>", `${f(P.R)} N`, `${f(P.aR)}°`]])}
      <p>La ley de los senos coloca a <b>F</b><sub>R</sub> a ${f(P.alpha)}° de <b>F</b><sub>1</sub>, es decir, a ${P.a1}° + ${f(P.alpha)}° = ${f(P.aR)}°. Observa que ${f(P.R)} N es menos que ${P.F1} + ${P.F2} = ${P.F1 + P.F2} N: las fuerzas en ángulo se oponen en parte entre sí.</p>`,
    cam: cam('parallelogram', 1.5, { dx: -0.4 }), lit: 'parallelogram', scene: 'parallelogram', look: {},
    fig: "La ley del paralelogramo",
  },
  {
    kicker: '1.2', title: "Componentes rectangulares", sub: "una fuerza como dos",
    body: `
      <p class="lede">Cualquier fuerza en un plano puede reemplazarse por dos <b>componentes</b> perpendiculares que al sumarse la reconstruyen: <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b>.</p>
      <p>Con el ángulo θ medido desde el eje <i>x</i>, <i>F</i><sub>x</sub> = <i>F</i> cos θ y <i>F</i><sub>y</sub> = <i>F</i> sen θ. Los dibujos suelen dar un triángulo de pendiente en lugar de un ángulo, y entonces no se necesita trigonometría: cada componente es la fuerza por su lado entre la hipotenusa.</p>
      <p>Esta fuerza de ${C.F} N va a lo largo de una pendiente ${C.rise}-${C.run}-${C.hyp}:</p>
      <div class="eq">${tex(String.raw`F_x = 500\left(\tfrac{4}{5}\right) = 400\ \text{N}, \quad F_y = 500\left(\tfrac{3}{5}\right) = 300\ \text{N}`)}</div>
      <p>Comprobación: √(${f(C.Fx, 0)}² + ${f(C.Fy, 0)}²) = ${f(Math.hypot(C.Fx, C.Fy), 0)} N, y el ángulo es tan⁻¹(3/4) = ${f(C.a, 2)}°.</p>
      <p>El signo de una componente indica su sentido: una fuerza que apunta a la izquierda tiene una <i>F</i><sub>x</sub> negativa. Deja el signo en el número, no en un dibujo que olvidarás.</p>`,
    cam: cam('components', 1.3, { dx: -0.2 }), lit: 'components', scene: 'components', look: {},
    fig: "Una fuerza de 500 N y sus componentes",
  },
  {
    kicker: '1.3', title: "Suma de muchas fuerzas", sub: "suma las componentes",
    body: `
      <p class="lede">Con tres o más fuerzas, el paralelogramo se vuelve tedioso. Descompón cada fuerza en componentes, suma las partes en <i>x</i>, suma las partes en <i>y</i> y reconstruye una sola resultante.</p>
      ${tbl(['force', "<i>F</i><sub>x</sub> (N)", "<i>F</i><sub>y</sub> (N)"], [
        ...M.SUM.map(s => [`${s.name} = ${s.F} N`, f(s.x), f(s.y)]),
        ["<b>suma</b>", `<b>${f(M.SUMX)}</b>`, `<b>${f(M.SUMY)}</b>`]])}
      <p><b>F</b><sub>3</sub> apunta hacia abajo y a la derecha a lo largo de una pendiente 12-5-13, así que sus partes son 260(12/13) = 240 N y −260(5/13) = −100 N.</p>
      <div class="eq">${tex(String.raw`F_R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}, \quad \theta = \tan^{-1}\frac{\Sigma F_y}{\Sigma F_x}`)}</div>
      <p>Entonces <i>F</i><sub>R</sub> = ${f(M.SUMR)} N a ${f(M.SUMA)}° sobre el eje <i>x</i>. En la figura las fuerzas se deslizan de punta a cola y la resultante roja cierra el polígono: la misma respuesta, dibujada.</p>`,
    cam: cam('sum', 1.4, { dx: -0.2 }), lit: 'sum', scene: 'sum', look: {},
    fig: "Tres fuerzas sumadas de punta a cola",
  },
  {
    kicker: '1.4', title: "Vectores cartesianos en 3D", sub: "tres componentes y tres ángulos",
    body: `
      <p class="lede">En el espacio una fuerza tiene tres componentes, <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b> + <i>F</i><sub>z</sub><b>k</b>, las aristas de una caja cuya diagonal es la fuerza.</p>
      <p>Su dirección la dan los <b>ángulos directores</b> α, β, γ que forma con los ejes +<i>x</i>, +<i>y</i> y +<i>z</i>. Sus cosenos son las partes del vector unitario <b>u</b> = <b>F</b>/<i>F</i>, así que están relacionados:</p>
      <div class="eq">${tex(String.raw`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`)}</div>
      <p>Esta fuerza de ${CA.F} N tiene α = ${CA.alpha}° y β = ${CA.beta}°. Entonces cos²γ = 1 − 0.25 − 0.5 = 0.25, así que cos γ = ±0.5; apunta hacia arriba, por lo que γ = ${f(CA.gamma, 0)}°.</p>
      ${tbl(['component', 'value'], [["<i>F</i><sub>x</sub> = <i>F</i> cos α", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub> = <i>F</i> cos β", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub> = <i>F</i> cos γ", `${f(CA.Fz)} N`]])}
      <p>En estática se dibuja <i>z</i> hacia arriba, como aquí. Sumar fuerzas en 3D funciona exactamente como en 1.3, con una tercera columna.</p>`,
    cam: cam('cartesian', 1.0, { az: -32, el: 18, dist: 11 }), lit: 'cartesian', scene: 'cartesian', look: {},
    fig: "Una fuerza de 900 N y su caja de componentes",
  },
  {
    kicker: '1.5', title: "Una fuerza a lo largo de una línea", sub: "vectores de posición y F = F u",
    body: `
      <p class="lede">Los cables y los puntales jalan a lo largo de su propia longitud. Cuando el dibujo da dos puntos en lugar de ángulos, escribe la fuerza como su magnitud por el vector unitario a lo largo de la línea.</p>
      <p>Un cable tensor va desde la parte superior de un poste de ${PL.A[2]} m, A (${PL.A.join(', ')}) m, hasta un anclaje B (${PL.B.join(', ')}) m, y jala con ${f(PL.F / 1000)} kN. El <b>vector de posición</b> de A a B es la cabeza menos la cola:</p>
      <div class="eq">${tex(String.raw`\mathbf r_{AB} = \{4\,\mathbf i + 4\,\mathbf j - 7\,\mathbf k\}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`r_{AB} = \sqrt{4^2+4^2+7^2} = 9\ \text{m}`)}</div>
      <p>Divide entre la longitud para obtener el vector unitario y multiplica por la fuerza:</p>
      <div class="eq">${tex(String.raw`\mathbf F = 1800\left(\tfrac{4}{9}\mathbf i + \tfrac{4}{9}\mathbf j - \tfrac{7}{9}\mathbf k\right)\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf F = \{800\,\mathbf i + 800\,\mathbf j - 1400\,\mathbf k\}\ \text{N}`)}</div>
      <p>El cable jala la punta del poste hacia el anclaje: hacia afuera, de lado y hacia abajo. Los ${f(-PL.Fv[2], 0)} N hacia abajo son la razón por la que los postes con tensores necesitan cimientos firmes.</p>`,
    cam: cam('cable', 1.4, { az: -30, el: 12, dist: 12 }), lit: 'cable', scene: 'cable', look: {},
    fig: "Un cable tensor desde un poste hasta su anclaje",
  },
  {
    kicker: '1.6', title: "El producto punto", sub: "cuánto de una fuerza actúa a lo largo de una línea",
    body: `
      <p class="lede">El <b>producto punto</b> de dos vectores, <b>A</b> · <b>B</b> = <i>A</i><sub>x</sub><i>B</i><sub>x</sub> + <i>A</i><sub>y</sub><i>B</i><sub>y</sub> + <i>A</i><sub>z</sub><i>B</i><sub>z</sub> = <i>AB</i> cos θ, da dos cosas que la estática necesita: el ángulo entre dos líneas y la parte de una fuerza a lo largo de una línea.</p>
      <p>Una fuerza <b>F</b> = {${D.F.map(c => f(c, 0)).join(', ')}} N actúa sobre un tubo que va a lo largo de (${D.u.join(', ')}), así que su vector unitario es <b>u</b> = (2/7, 3/7, 6/7). La parte a lo largo del tubo:</p>
      <div class="eq">${tex(String.raw`F_\parallel = \mathbf F\cdot\mathbf u = \tfrac{300(2) - 200(3) + 600(6)}{7}`)}</div>
      <div class="eq">${tex(String.raw`F_\parallel = \tfrac{3600}{7} = 514.3\ \text{N}`)}</div>
      <p>La magnitud de la fuerza es √(300² + 200² + 600²) = ${f(D.Fm, 0)} N, así que el ángulo entre la fuerza y el tubo es cos⁻¹(${f(D.par)}/${f(D.Fm, 0)}) = ${f(D.theta)}°, y la parte transversal es √(${f(D.Fm, 0)}² − ${f(D.par)}²) = ${f(D.perp)} N.</p>
      <p>La parte a lo largo del tubo lo jala en sentido longitudinal; la parte transversal lo flexiona. El capítulo 3 usa el mismo producto para hallar un momento respecto a un eje.</p>`,
    cam: cam('dot', 2.0, { dx: -0.2, az: -26, el: 14, dist: 11 }), lit: 'dot', scene: 'dot', look: {},
    fig: "Una fuerza proyectada sobre un tubo",
  },
];

export const PLATES = {
  eyebolt: { text: `Una fuerza, tres cosas por saber: ${M.EYE.F} N, su ángulo respecto al eje <i>x</i> y el tornillo de ojo sobre el que actúa. Aquí solo cambia el ángulo.`,
    facts: s => { const a = M.eyeAt(M.T(s, 'eyebolt')), [x, y] = M.polar(M.EYE.F, a); return [['magnitude', `${M.EYE.F} N`], ['direction', `${f(a)}°`], ["<i>F</i><sub>x</sub>", `${f(x)} N`], ["<i>F</i><sub>y</sub>", `${f(y)} N`]]; } },
  parallelogram: { text: "Dos fuerzas en un punto y su resultante: la diagonal del paralelogramo que forman, o el tercer lado del triángulo de punta a cola.",
    facts: () => [["<i>F</i><sub>1</sub>", `${P.F1} N a ${P.a1}°`], ["<i>F</i><sub>2</sub>", `${P.F2} N a ${P.a2}°`], ["<i>F</i><sub>R</sub>", `${f(P.R)} N a ${f(P.aR)}°`]] },
  components: { text: "La fuerza y las dos componentes perpendiculares que al sumarse la reconstruyen. En una pendiente 3-4-5 son 4/5 y 3/5 de la fuerza.",
    facts: () => [["<i>F</i>", `${C.F} N`], ["<i>F</i><sub>x</sub> = <i>F</i>(4/5)", `${f(C.Fx, 0)} N`], ["<i>F</i><sub>y</sub> = <i>F</i>(3/5)", `${f(C.Fy, 0)} N`], ['angle', `${f(C.a, 2)}°`]] },
  sum: { text: "Tres fuerzas sobre una placa de unión, deslizadas de punta a cola. La resultante cierra el polígono; sus componentes son las sumas de las de ellas.",
    facts: () => [["Σ<i>F</i><sub>x</sub>", `${f(M.SUMX)} N`], ["Σ<i>F</i><sub>y</sub>", `${f(M.SUMY)} N`], ["<i>F</i><sub>R</sub>", `${f(M.SUMR)} N`], ['direction', `${f(M.SUMA)}°`]] },
  cartesian: { text: "Una fuerza en el espacio es la diagonal de la caja que forman sus tres componentes. Los cosenos de sus ángulos directores son las partes de su vector unitario.",
    facts: () => [["α, β, γ", `${CA.alpha}°, ${CA.beta}°, ${f(CA.gamma, 0)}°`], ["<i>F</i><sub>x</sub>", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub>", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub>", `${f(CA.Fz)} N`]] },
  cable: { text: "La fuerza del cable sobre el poste apunta de A hacia B. Su vector unitario es r<sub>AB</sub> dividido entre la longitud del cable.",
    facts: () => [["<b>r</b><sub>AB</sub>", `(${PL.r.join(', ')}) m`], ['length', `${f(PL.L, 0)} m`], ["<b>F</b>", `(${PL.Fv.map(c => f(c, 0)).join(', ')}) N`]] },
  dot: { text: "La fuerza se descompone en una parte a lo largo del tubo (F · u) y una parte transversal. Las dos son perpendiculares y al sumarse reconstruyen F.",
    facts: () => [["<i>F</i>", `${f(D.Fm, 0)} N`], ["a lo largo del tubo", `${f(D.par)} N`], ["transversal", `${f(D.perp)} N`], ['angle', `${f(D.theta)}°`]] },
};
