// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const v3 = (a, n = 3) => `⟨${a.map(x => g(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 125, el = 20, dist = 15) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Vectores y espacio", sub: "tres números para cada punto",
    body: `
      <p class="lede">El cálculo de una variable vive en una recta y en el plano. El cálculo multivariable pasa al espacio, donde un punto necesita tres números y una dirección necesita un vector.</p>
      <p>Este capítulo construye el lenguaje en el que está escrito el resto del libro: las coordenadas en tres dimensiones, los vectores y las dos maneras de multiplicarlos, y los objetos más sencillos del espacio, las rectas y los planos, y las superficies cuádricas curvas.</p>
      <p>La figura va del origen al punto (3, 2, 4), un eje a la vez, y luego toma el camino recto. Su longitud, √29, sale de usar dos veces el teorema de Pitágoras.</p>
      <p>Todo lo que sigue se apoya en estas herramientas. Los planos tangentes necesitan vectores normales (capítulo 3), los gradientes son vectores (capítulo 4) y el flujo necesita el producto cruz (capítulo 7).</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 128, 22, 21), lit: 'diag', look: {}, scene: 'coords',
    fig: "Tres pasos, o uno",
  },
  {
    kicker: '1.1', title: "Coordenadas tridimensionales", sub: "x, y, z y la distancia entre puntos",
    body: `
      <p class="lede">Tres ejes perpendiculares entre sí se cruzan en el origen <i>O</i>. Apunta los dedos de tu mano derecha a lo largo del eje <i>x</i> positivo y dóblalos hacia el eje <i>y</i> positivo: tu pulgar apunta a lo largo del eje <i>z</i> positivo. Ese es un sistema <b>de mano derecha</b>, el que usan todos los libros de texto.</p>
      <p>El punto <i>P</i>(3, 2, 4) es una esquina de una caja de 3 por 2 por 4 cuya esquina opuesta es <i>O</i>. Su distancia a <i>O</i> es la diagonal mayor de la caja. La diagonal del piso es √(3² + 2²), y esa es un cateto de un triángulo rectángulo cuyo otro cateto es la altura 4:</p>
      <div class="eq">${tex(String.raw`|OP| = \sqrt{3^2 + 2^2 + 4^2} = \sqrt{29} \approx ${f(M.DIST0, 3)}`)}</div>
      <p>Entre dos puntos cualesquiera, la misma idea da la <b>fórmula de la distancia</b>:</p>
      <div class="eq">${tex(String.raw`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}`)}</div>
      <p>De (1, −1, 1) a (3, 2, 4) las diferencias son 2, 3 y 3, así que <i>d</i> = √22 ≈ ${f(M.D12, 3)}.</p>
      <p>Los puntos a una distancia fija <i>r</i> de un centro (<i>a</i>, <i>b</i>, <i>c</i>) forman una <b>esfera</b>: (<i>x</i> − <i>a</i>)² + (<i>y</i> − <i>b</i>)² + (<i>z</i> − <i>c</i>)² = <i>r</i>². En el espacio, la ecuación <i>z</i> = 4 no es una recta sino un plano completo, paralelo al piso.</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 118, 18, 19), lit: 'pt', look: {}, scene: 'coords',
    fig: "El punto (3, 2, 4)",
  },
  {
    kicker: '1.2', title: "Vectores", sub: "una longitud y una dirección",
    body: `
      <p class="lede">Un <b>vector</b> tiene longitud y dirección, pero no un lugar fijo. Sus componentes indican cuánto avanza a lo largo de cada eje: <b>u</b> = ⟨2, 1, 2⟩ = 2<b>i</b> + <b>j</b> + 2<b>k</b>, donde <b>i</b>, <b>j</b>, <b>k</b> son los vectores unitarios a lo largo de los ejes.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u| &= \sqrt{2^2 + 1^2 + 2^2} = 3 \\ |\mathbf v| &= \sqrt{1^2 + 3^2 + 0^2} = \sqrt{10} \end{aligned}`)}</div>
      <p>La <b>suma</b> se hace componente por componente, y se dibuja punta con cola: desliza <b>v</b> para que empiece donde termina <b>u</b>, y la suma va del inicio de <b>u</b> al final de <b>v</b>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u + \mathbf v &= \langle 2 + 1,\ 1 + 3,\ 2 + 0\rangle \\ &= \langle 3, 4, 2\rangle \end{aligned}`)}</div>
      <p>La suma es la diagonal del paralelogramo que generan los dos vectores, y <b>u</b> + <b>v</b> = <b>v</b> + <b>u</b>.</p>
      <p>El <b>escalamiento</b> multiplica cada componente: 2<b>u</b> = ⟨4, 2, 4⟩ es el doble de largo, y −<b>u</b> apunta en sentido contrario. Dividir un vector entre su longitud da el <b>vector unitario</b> en su dirección:</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf u} = \frac{\mathbf u}{|\mathbf u|} = \left\langle \tfrac23, \tfrac13, \tfrac23 \right\rangle`)}</div>`,
    cam: cam('vectors', [1.4, 1.6, 0.9], 150, 24, 17), lit: 'sum', look: {}, scene: 'vectors',
    fig: "u + v, punta con cola",
  },
  {
    kicker: '1.3', title: "El producto punto", sub: "cuánto coinciden dos vectores",
    body: `
      <p class="lede">El <b>producto punto</b> multiplica las componentes correspondientes y suma. La respuesta es un número, no un vector:</p>
      <div class="eq">${tex(String.raw`\mathbf u \cdot \mathbf v = 2(1) + 1(3) + 2(0) = ${M.DOT}`)}</div>
      <p>También mide el ángulo θ entre los vectores, por la ley de los cosenos:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \cdot \mathbf v &= |\mathbf u|\,|\mathbf v| \cos\theta \\ \cos\theta &= \frac{5}{3\sqrt{10}} \approx ${f(M.COS, 3)} \\ \theta &\approx ${f(M.deg(M.ANG), 1)}^\circ \end{aligned}`)}</div>
      <p>El signo lo dice todo. Positivo significa que el ángulo es agudo, cero significa que los vectores son <b>perpendiculares</b> (ortogonales), y negativo significa que es obtuso. En la figura, <b>v</b> gira conservando su longitud, y el indicador muestra que <b>u</b> · <b>v</b> sigue a |<b>u</b>||<b>v</b>| cos θ.</p>
      <p>La <b>proyección</b> de <b>v</b> sobre <b>u</b> es la sombra que <b>v</b> proyecta sobre la recta de <b>u</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{proj}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|^2}\,\mathbf u = \frac59\langle 2, 1, 2\rangle \\ \operatorname{comp}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|} = \frac53 \end{aligned}`)}</div>
      <p>El trabajo que realiza una fuerza <b>F</b> en un desplazamiento <b>D</b> es <b>F</b> · <b>D</b>: solo cuenta la parte de la fuerza a lo largo del movimiento.</p>`,
    cam: cam('dot', [1.2, 1.4, 1.1], 150, 24, 17), lit: 'dProj', look: {}, scene: 'dot',
    fig: "La sombra de v sobre u",
  },
  {
    kicker: '1.4', title: "El producto cruz", sub: "un vector perpendicular a ambos",
    body: `
      <p class="lede">El <b>producto cruz</b> de dos vectores en el espacio es un tercer vector, perpendicular a ambos. Lo más fácil es calcularlo como un determinante:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \times \mathbf v &= \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 2 & 1 & 2 \\ 1 & 3 & 0 \end{vmatrix} \\ &= \langle 0 - 6,\ 2 - 0,\ 6 - 1\rangle \\ &= \langle ${M.CROSS.join(', ').replace(/-/g, '−')}\rangle \end{aligned}`)}</div>
      <p>Comprueba que es perpendicular a ambos: ⟨−6, 2, 5⟩ · ⟨2, 1, 2⟩ = −12 + 2 + 10 = 0, y ⟨−6, 2, 5⟩ · ⟨1, 3, 0⟩ = −6 + 6 + 0 = 0.</p>
      <p>Su <b>longitud es el área</b> del paralelogramo que generan <b>u</b> y <b>v</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u \times \mathbf v| &= |\mathbf u|\,|\mathbf v| \sin\theta \\ &= \sqrt{36 + 4 + 25} = \sqrt{65} \approx ${f(M.AREA, 3)} \end{aligned}`)}</div>
      <p>Su dirección sigue la <b>regla de la mano derecha</b>: dobla los dedos de <b>u</b> hacia <b>v</b> y tu pulgar apunta a lo largo de <b>u</b> × <b>v</b>. Si se intercambia el orden, se invierte, así que <b>v</b> × <b>u</b> = −(<b>u</b> × <b>v</b>). Los vectores paralelos no generan área, por lo que su producto cruz es <b>0</b>. Mientras <b>v</b> gira en la figura, la flecha es más larga cuando el ángulo es de 90°.</p>
      <p>Con un tercer vector <b>w</b>, el <b>triple producto escalar</b> |<b>w</b> · (<b>u</b> × <b>v</b>)| es el volumen de la caja inclinada que generan los tres.</p>`,
    cam: cam('cross', [0.6, 1.2, 1.6], 150, 16, 20), lit: 'xC', look: {}, scene: 'cross',
    fig: "u × v, parado sobre su paralelogramo",
  },
  {
    kicker: '1.5', title: "Rectas en el espacio", sub: "un punto y una dirección",
    body: `
      <p class="lede">Una recta en el espacio queda determinada por un punto de ella, <b>r</b><sub>0</sub>, y un vector director <b>d</b>. Todo punto de la recta es <b>r</b><sub>0</sub> más algún múltiplo de <b>d</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \mathbf r_0 + t\,\mathbf d = \langle 1, 0, 3\rangle + t\langle 2, 1, -1\rangle`)}</div>
      <p>Escritas una coordenada a la vez, son las <b>ecuaciones paramétricas</b> <i>x</i> = 1 + 2<i>t</i>, <i>y</i> = <i>t</i>, <i>z</i> = 3 − <i>t</i>. Al despejar <i>t</i> de cada una se obtienen las <b>ecuaciones simétricas</b>:</p>
      <div class="eq">${tex(String.raw`\frac{x - 1}{2} = \frac{y}{1} = \frac{z - 3}{-1}`)}</div>
      <p>En el plano, dos rectas se cruzan o son paralelas. En el espacio hay una tercera opción. La recta azul ⟨0, 3, 1⟩ + <i>s</i>⟨1, −1, 1⟩ no es paralela a la primera, pues su dirección no es múltiplo de ⟨2, 1, −1⟩, y sin embargo nunca se encuentran. Son <b>alabeadas</b> (se cruzan sin cortarse).</p>
      <p>La distancia más corta entre ellas va a lo largo de <b>d</b><sub>1</sub> × <b>d</b><sub>2</sub> = ⟨0, −3, −3⟩, que es perpendicular a ambas rectas. Proyecta sobre él el vector entre sus puntos base: |⟨−1, 3, −2⟩ · ⟨0, −3, −3⟩| / √18 = 3/√18 ≈ ${f(M.SKEW, 3)}.</p>`,
    cam: cam('line', [0.5, 1.2, 1.8], 140, 16, 21), lit: 'lTd', look: {}, scene: 'line',
    fig: "r₀ + t d",
  },
  {
    kicker: '1.6', title: "Planos", sub: "un punto y una normal",
    body: `
      <p class="lede">Un plano queda determinado por un punto <b>r</b><sub>0</sub> de él y un <b>vector normal</b> <b>n</b> perpendicular a él. Un punto <b>r</b> está en el plano exactamente cuando la flecha de <b>r</b><sub>0</sub> a <b>r</b> es perpendicular a <b>n</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf n \cdot (\mathbf r - \mathbf r_0) = 0`)}</div>
      <p>Con <b>n</b> = ⟨1, 2, 2⟩ y <b>r</b><sub>0</sub> = (1, 1, 1): 1(<i>x</i> − 1) + 2(<i>y</i> − 1) + 2(<i>z</i> − 1) = 0, o bien</p>
      <div class="eq">${tex(String.raw`x + 2y + 2z = 5`)}</div>
      <p>Los coeficientes de <i>x</i>, <i>y</i>, <i>z</i> son la normal, así que una normal se lee directamente de la ecuación de cualquier plano. La distancia de un punto (<i>x</i><sub>0</sub>, <i>y</i><sub>0</sub>, <i>z</i><sub>0</sub>) al plano <i>ax</i> + <i>by</i> + <i>cz</i> = <i>d</i> es la de abajo; desde el origen es |0 − 5|/√9 = 5/3.</p>
      <div class="eq">${tex(String.raw`D = \frac{|a x_0 + b y_0 + c z_0 - d|}{\sqrt{a^2 + b^2 + c^2}}`)}</div>
      <p>Para hallar dónde una recta cruza el plano, se sustituye. Para la recta de 1.5: (1 + 2<i>t</i>) + 2<i>t</i> + 2(3 − <i>t</i>) = 5 da 7 + 2<i>t</i> = 5, así que <i>t</i> = ${M.TMEET} y el punto es (${M.MEET.join(', ').replace(/-/g, '−')}).</p>`,
    cam: cam('plane', [1, 1, 1.2], 130, 22, 20), lit: 'pNormal', look: {}, scene: 'plane',
    fig: "x + 2y + 2z = 5 y su normal",
  },
  {
    kicker: '1.7', title: "Superficies cuádricas", sub: "ecuaciones de segundo grado, vistas por sus trazas",
    body: `
      <p class="lede">Una ecuación de primer grado en <i>x</i>, <i>y</i>, <i>z</i> es un plano. Una de segundo grado es una <b>superficie cuádrica</b>. Seis formas cubren casi todos los casos, y cada una se reconoce por sus <b>trazas</b>, las curvas donde corta a los planos <i>x</i> = <i>k</i>, <i>y</i> = <i>k</i> o <i>z</i> = <i>k</i>.</p>
      ${rows(['surface', 'equation', 'traces'], [
        ['ellipsoid', "<i>x</i>²/4 + <i>y</i>²/4 + <i>z</i>² = 1", "todas elipses"],
        ["paraboloide elíptico", "<i>z</i> = <i>x</i>² + <i>y</i>²", "círculos en horizontal, parábolas en vertical"],
        ["paraboloide hiperbólico", "<i>z</i> = <i>x</i>² − <i>y</i>²", "hipérbolas en horizontal, parábolas en vertical"],
        ['cone', "<i>z</i>² = <i>x</i>² + <i>y</i>²", "círculos en horizontal; dos rectas que se cruzan en el eje"],
        ["hiperboloide de una hoja", "<i>x</i>² + <i>y</i>² − <i>z</i>² = 1", "círculos en horizontal, hipérbolas en vertical"],
        ["hiperboloide de dos hojas", "<i>z</i>² − <i>x</i>² − <i>y</i>² = 1", "círculos para |<i>z</i>| &gt; 1, ninguno entre ellos"]])}
      <p>La <b>silla</b> <i>z</i> = <i>x</i>² − <i>y</i>² sube a lo largo del eje <i>x</i> y baja a lo largo del eje <i>y</i>, así que el origen es un mínimo en un sentido y un máximo en el otro. El capítulo 4 llamará a un punto así un punto silla.</p>
      <p>La figura convierte una superficie en la siguiente. Cuenta los signos menos. Sin ninguno, la superficie es cerrada (elipsoide). Con uno, es un hiperboloide de una hoja. Con dos, es un hiperboloide de dos hojas. Cuando una variable aparece solo a la primera potencia, la superficie es un paraboloide.</p>`,
    cam: cam('quadric', [0, 0, 0.5], 128, 20, 19), lit: 'quad', look: {}, scene: 'quadric',
    fig: "Cinco superficies cuádricas, una tras otra",
  },
];

const q = s => M.quadricAt(s.quadric);
export const PLATES = {
  box: { text: "La caja con una esquina en el origen y la esquina opuesta en P. Sus aristas van a lo largo de los ejes y miden 3, 2 y 4.", facts: () => [['edges', '3, 2, 4'], ["diagonal del piso", `√13 ≈ ${f(Math.sqrt(13), 3)}`]] },
  walk: { text: "Los tres pasos que describen las coordenadas: 3 a lo largo de x, 2 a lo largo de y, 4 hacia arriba a lo largo de z. El orden no importa; toda ruta termina en la misma esquina.", facts: () => [['x', '3'], ['y', '2'], ['z', '4']] },
  diag: { text: "La ruta recta de O a P, la diagonal mayor de la caja. El teorema de Pitágoras usado dos veces da su longitud.", facts: () => [['|OP|²', '9 + 4 + 16 = 29'], ['|OP|', `√29 ≈ ${f(M.DIST0, 3)}`]] },
  pt: { text: "El punto P(3, 2, 4). Desde cualquier punto, la caída al piso y luego el recorrido hasta cada eje dan sus coordenadas.", facts: () => [["(x, y, z)", '(3, 2, 4)'], ["distancia desde O", f(M.DIST0, 3)]] },
  u: { text: "El vector u = ⟨2, 1, 2⟩, dibujado desde el origen. La misma flecha dibujada en cualquier otro lugar es el mismo vector.", facts: () => [['components', '⟨2, 1, 2⟩'], ['length', '3']] },
  v: { text: "El vector v = ⟨1, 3, 0⟩. Está en posición horizontal, pues su componente z es 0. Una copia se desliza hasta la punta de u para sumarlos.", facts: () => [['components', '⟨1, 3, 0⟩'], ['length', `√10 ≈ ${f(M.LW, 3)}`]] },
  sum: { text: "u + v, desde el inicio de u hasta el final de v desplazado: la diagonal del paralelogramo que generan los dos vectores.", facts: () => [["u + v", '⟨3, 4, 2⟩'], ['length', `√29 ≈ ${f(M.len(M.SUM), 3)}`]] },
  hat: { text: "El vector unitario û = u/|u|: la dirección de u, de longitud 1.", facts: () => [['û', '⟨2/3, 1/3, 2/3⟩'], ['length', '1']] },
  dU: { text: "El vector fijo u = ⟨2, 1, 2⟩ y toda la recta que pasa por él, sobre la que cae la sombra de v.", facts: () => [['u', '⟨2, 1, 2⟩'], ['|u|', '3']] },
  dV: { text: "v conserva su longitud √10 mientras cambia su ángulo con u. Su producto punto con u es |u||v| cos θ.", facts: s => [['θ', `${f(M.deg(s.dot), 1)}°`], ["u · v", f(M.LU * M.LW * Math.cos(s.dot))]] },
  dProj: { text: "La proyección de v sobre u: el pie de la perpendicular trazada desde la punta de v hasta la recta de u. Apunta en el sentido de u cuando θ < 90° y en sentido contrario cuando θ > 90°.", facts: s => [["componente escalar", f(M.LW * Math.cos(s.dot))], ['projection', v3(M.mul(M.LW * Math.cos(s.dot) / 3, M.UHAT), 2)]] },
  xU: { text: "u = ⟨2, 1, 2⟩, un lado del paralelogramo.", facts: () => [['u', '⟨2, 1, 2⟩']] },
  xV: { text: "v, el otro lado, que gira acercándose a u y alejándose. Su longitud se mantiene en √10.", facts: s => [['θ', `${f(M.deg(s.cross), 1)}°`], ['v', v3(M.swing(s.cross), 2)]] },
  xPar: { text: "El paralelogramo generado por u y v. Su área es base por altura: |u| · |v| sen θ.", facts: s => [['area', f(M.LU * M.LW * Math.sin(s.cross), 3)]] },
  xC: { text: "u × v, perpendicular al paralelogramo, dibujado a 0.4 de su longitud. La regla de la mano derecha fija hacia dónde apunta.", facts: s => { const c = M.cross(M.U, M.swing(s.cross)); return [["u × v", v3(c, 2)], ["|u × v|", f(M.len(c), 3)], ["(u × v) · u", f(M.dot(c, M.U))]]; } },
  lLine: { text: "La recta r(t) = ⟨1, 0, 3⟩ + t⟨2, 1, −1⟩, dibujada para −2.6 ≤ t ≤ 1.6. Continúa sin fin en ambos sentidos.", facts: () => [['parametric', "x = 1 + 2t, y = t, z = 3 − t"]] },
  lR0: { text: "El punto base r₀ = ⟨1, 0, 3⟩, donde t = 0. Cualquier otro punto de la recta serviría como punto base.", facts: () => [['r₀', '⟨1, 0, 3⟩']] },
  lTd: { text: "t veces el vector director, sumado a r₀. Mientras t recorre los valores, la punta recorre toda la recta.", facts: s => [['t', f(s.line)], ['r(t)', v3(M.LINE(s.line), 2)]] },
  lSkew: { text: "Una segunda recta, ⟨0, 3, 1⟩ + s⟨1, −1, 1⟩. No es paralela a la primera y nunca la corta: las rectas alabeadas solo existen en tres o más dimensiones.", facts: () => [["d₁ × d₂", '⟨0, −3, −3⟩'], ["distancia mínima", `1/√2 ≈ ${f(M.SKEW, 3)}`]] },
  pPlane: { text: "El plano x + 2y + 2z = 5. Sus intersecciones con los ejes son x = 5, y = 5/2 y z = 5/2.", facts: () => [['equation', "x + 2y + 2z = 5"], ['through', '(1, 1, 1)']] },
  pNormal: { text: "El vector normal n = ⟨1, 2, 2⟩ en r₀ = (1, 1, 1), dibujado a 0.6 de su longitud. Sus componentes son los coeficientes de la ecuación.", facts: () => [['n', '⟨1, 2, 2⟩'], ['|n|', '3']] },
  pMove: { text: "Un punto r que gira alrededor de r₀ dentro del plano, y el vector r − r₀ de r₀ a él. Se mantiene perpendicular a n en todo momento.", facts: s => { const a = s.plane; return [["n · (r − r₀)", '0'], ["ángulo alrededor de r₀", `${f(M.deg(a % (2 * Math.PI)), 0)}°`]]; } },
  pFoot: { text: "El segmento más corto del origen al plano va a lo largo de n y toca el plano en (5/9)⟨1, 2, 2⟩.", facts: () => [['foot', v3(M.FOOT, 3)], ['distance', `5/3 ≈ ${f(M.PDIST, 3)}`]] },
  pMeet: { text: "La recta de 1.5 cruza el plano donde sus coordenadas cumplen x + 2y + 2z = 5, en t = −1.", facts: () => [['t', `${M.TMEET}`], ['point', '(−1, −1, 4)']] },
  quad: { text: "Una hoja que se transforma de cada cuádrica en la siguiente. En cada una, todo corte paralelo a un plano coordenado es una sección cónica: una elipse, una parábola o una hipérbola.", facts: s => { const Q = M.QUADRICS[q(s).e < 0.5 ? q(s).k : q(s).next]; return [['surface', Q.name], ['equation', Q.eq]]; } },
};
