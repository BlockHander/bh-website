// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 2) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const fr = x => { for (const d of [1, 2, 3, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.A;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Valores propios y vectores propios", sub: "las direcciones que una matriz solo estira",
    body: `
      <p class="lede">Haz que un vector <b>x</b> dé una vuelta completa al círculo unitario y observa ${tex.inline(String.raw`A\mathbf{x}`)} para ${tex.inline(String.raw`A = ${mt(A)}`)}. La imagen recorre una elipse y casi siempre apunta en una dirección distinta de la de <b>x</b>: la matriz la gira.</p>
      <p>Casi siempre. A lo largo de ${tex.inline(String.raw`\langle 1, 1\rangle`)}, ${tex.inline(String.raw`A\mathbf{x}`)} apunta en el mismo sentido que <b>x</b>, cinco veces más largo; a lo largo de ${tex.inline(String.raw`\langle 1, -2\rangle`)}, dos veces más largo. Esas direcciones son los <b>vectores propios</b> de la matriz (del alemán <i>eigen</i>, "propio"), y 5 y 2 son sus <b>valores propios</b>.</p>
      <p>En esas direcciones una matriz complicada actúa como una simple multiplicación por un número. Eso facilita las potencias, así que los valores propios deciden en qué terminan los procesos repetidos: poblaciones, vibraciones, el clima, el posicionamiento de las páginas web.</p>`,
    cam: cam('open', 12.5, { az: 4, dy: 0.2 }), lit: 'oX', look: {}, scene: 'open',
    fig: "Ax queda alineado con x solo sobre las rectas azules",
  },
  {
    kicker: '5.1', title: "Vectores propios y valores propios", sub: "Ax = λx",
    body: `
      <p class="lede">Un <b>vector propio</b> de una matriz <i>A</i> de <i>n</i> × <i>n</i> es un vector <b>x</b> <b>distinto de cero</b> con ${tex.inline(String.raw`A\mathbf{x} = \lambda\mathbf{x}`)} para algún escalar λ, que entonces es un <b>valor propio</b> de <i>A</i>. (El vector cero se excluye, pues ${tex.inline(String.raw`A\mathbf{0} = \lambda\mathbf{0}`)} para todo λ.)</p>
      <p>Comprobarlo es una sola multiplicación:</p>
      <div class="eq">${tex(String.raw`${mt(A)}${cv(M.V1)} = ${cv(M.app(A, M.V1))} = ${M.L1}${cv(M.V1)}, \qquad ${mt(A)}${cv(M.V2)} = ${cv(M.app(A, M.V2))} = ${M.L2}${cv(M.V2)}`)}</div>
      <p>Hallar los vectores propios para un λ conocido es resolver ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)}. Para λ = 5, ${tex.inline(String.raw`A - 5I = ${mt(M.minusL(5))}`)}, cuyos dos renglones dicen ${tex.inline("x_1 = x_2")}. Las soluciones forman el espacio nulo de ${tex.inline("A - \\lambda I")}, un subespacio llamado <b>espacio propio</b> de λ: aquí, la recta que pasa por ${tex.inline(String.raw`\langle 1, 1\rangle`)}.</p>
      <p>La figura lleva doce vectores de <b>x</b> hacia <i>A</i><b>x</b>. Diez de ellos giran al crecer; los cuatro que están sobre las rectas azules solo se estiran. Y λ = 0 es un valor propio exactamente cuando ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} tiene una solución distinta de cero, es decir, cuando <i>A</i> no es invertible.</p>
      <p>Los vectores propios de valores propios distintos son siempre linealmente independientes. En una matriz <b>triangular</b> los valores propios son las entradas de la diagonal.</p>`,
    cam: cam('eig', 12.5, { az: 4, dy: 0.2 }), lit: 'eVecs', look: {}, scene: 'eig',
    fig: "La mayoría de los vectores giran; los vectores propios solo se estiran",
  },
  {
    kicker: '5.2', title: "La ecuación característica", sub: "det(A − λI) = 0",
    body: `
      <p class="lede">λ es un valor propio exactamente cuando ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)} tiene una solución distinta de cero, lo cual ocurre exactamente cuando ${tex.inline("A - \\lambda I")} no es invertible:</p>
      <div class="eq">${tex(String.raw`\det(A - \lambda I) = 0`)}</div>
      <p>Esta es la <b>ecuación característica</b>. Para nuestra matriz,</p>
      <div class="eq">${tex(String.raw`\det\begin{bmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{bmatrix} = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - ${M.TR}\lambda + ${M.DET} = (\lambda - ${M.L2})(\lambda - ${M.L1})`)}</div>
      <p>así que los valores propios son ${M.L2} y ${M.L1}. La figura desliza λ de 0 a ${M.LMAX}. A la izquierda, las columnas de ${tex.inline("A - \\lambda I")} generan un paralelogramo de área con signo ${tex.inline('p(\\lambda)')}; a la derecha se grafica ${tex.inline('p(\\lambda)')}. En λ = ${M.L2} y λ = ${M.L1} el paralelogramo se aplasta hasta ser un segmento y la gráfica cruza el cero.</p>
      <p>Para una matriz de 2 × 2, ${tex.inline(String.raw`p(\lambda) = \lambda^2 - (\operatorname{tr} A)\lambda + \det A`)}, donde la <b>traza</b> tr <i>A</i> es la suma de la diagonal: los valores propios suman la traza (${M.L2} + ${M.L1} = ${M.TR}) y se multiplican para dar el determinante (${M.L2} × ${M.L1} = ${M.DET}). Una matriz de <i>n</i> × <i>n</i> tiene un polinomio de grado <i>n</i>, así que a lo más <i>n</i> valores propios; una raíz repetida cuenta con su <b>multiplicidad</b>.</p>
      <p>Dos matrices son <b>semejantes</b> si ${tex.inline("B = P^{-1}AP")} para alguna <i>P</i> invertible. Las matrices semejantes tienen el mismo polinomio característico y, por tanto, los mismos valores propios.</p>`,
    cam: cam('char', 20, { az: 3, dx: 0.35, dy: 0.2 }), lit: 'cPar', look: {}, scene: 'char',
    fig: "El área det(A − λI) es 0 en λ = 2 y 5",
  },
  {
    kicker: '5.3', title: "Diagonalización", sub: "A = PDP⁻¹",
    body: `
      <p class="lede">Si una matriz de <i>n</i> × <i>n</i> tiene <i>n</i> vectores propios independientes, colócalos en las columnas de <i>P</i> y los valores propios, en el mismo orden, en la diagonal de <i>D</i>. Entonces ${tex.inline("AP = PD")}, columna por columna, así que</p>
      <div class="eq">${tex(String.raw`A = PDP^{-1}: \quad ${mt(A)} = ${mt(M.P)}${mt(M.D)}${mf(M.PI)}`)}</div>
      <p>Léelo de derecha a izquierda: ${tex.inline('P^{-1}')} halla las coordenadas de un vector en la base de vectores propios, <i>D</i> estira cada coordenada por su valor propio y <i>P</i> devuelve el resultado a coordenadas estándar. En la figura, la celda sobre ${tex.inline(String.raw`\tfrac12\mathbf{v}_1`)} y ${tex.inline(String.raw`\tfrac12\mathbf{v}_2`)} se estira ${M.L1} veces en un sentido y ${M.L2} veces en el otro, y nunca se deforma por corte: en la base de vectores propios, <i>A</i> es diagonal.</p>
      <p>La ventaja son las potencias. ${tex.inline("A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}")}, y en general</p>
      <div class="eq">${tex(String.raw`A^k = PD^kP^{-1}, \qquad D^k = \begin{bmatrix} ${M.L1}^k & 0 \\ 0 & ${M.L2}^k \end{bmatrix}`)}</div>
      <p>así que ${tex.inline('A^{10}')} cuesta dos productos de matrices en lugar de nueve. Una matriz de <i>n</i> × <i>n</i> con <i>n</i> valores propios distintos siempre es diagonalizable. Una con valores propios repetidos puede no serlo: ${tex.inline(String.raw`\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}`)} tiene λ = 1 dos veces pero solo un vector propio independiente, así que no se puede diagonalizar.</p>`,
    cam: cam('diag', 12, { az: 4, dy: 0.2 }), lit: 'dCell', look: {}, scene: 'diag',
    fig: "En la base de vectores propios, A solo estira: 5 por 2",
  },
  {
    kicker: '5.4', title: "Valores propios complejos", sub: "una rotación disfrazada",
    body: `
      <p class="lede">Una rotación del plano no deja ninguna dirección fija, así que no tiene vectores propios reales. Su ecuación característica tiene, en cambio, raíces complejas. El caso típico es</p>
      <div class="eq">${tex(String.raw`C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}, \qquad \lambda = a \pm bi`)}</div>
      <p>pues ${tex.inline(String.raw`\det(C - \lambda I) = (a - \lambda)^2 + b^2`)}, que es 0 cuando ${tex.inline(String.raw`a - \lambda = \pm bi`)}. Escribe ${tex.inline(String.raw`r = |\lambda| = \sqrt{a^2 + b^2}`)} y φ para el ángulo del punto (<i>a</i>, <i>b</i>): entonces <i>C</i> es una rotación de φ seguida de un escalamiento por <i>r</i>.</p>
      <p>La figura toma ${tex.inline(String.raw`C = ${mt(M.C)}`)}, con ${tex.inline(`\\lambda = ${M.CA} \\pm ${M.CB}i`)}, ${tex.inline(String.raw`r = \sqrt{0.89} \approx ${M.CR.toFixed(3)}`)} y ${tex.inline(String.raw`\varphi = \arctan(0.5/0.8) \approx ${M.CPHI.toFixed(0)}^\circ`)}. Partiendo de ${tex.inline(String.raw`\mathbf{x}_0 = ${cv(M.X0)}`)}, cada paso gira ${M.CPHI.toFixed(0)}° y se encoge por ${M.CR.toFixed(3)}: los puntos describen una espiral hacia el origen. Tras ${M.STEPS} pasos la longitud es ${tex.inline(String.raw`3(${M.CR.toFixed(3)})^{${M.STEPS}} \approx ${M.norm(M.ORBIT.at(-1)).toFixed(2)}`)}.</p>
      <p>Ese es el panorama general de una matriz real de 2 × 2 con valores propios complejos: en una base adecuada es una rotación con escalamiento. Con ${tex.inline("|\\lambda| < 1")} sus potencias describen una espiral hacia adentro, con ${tex.inline("|\\lambda| > 1")} hacia afuera, y con ${tex.inline("|\\lambda| = 1")} giran para siempre sobre una curva cerrada. Los valores propios complejos de una matriz real siempre aparecen en pares conjugados.</p>`,
    cam: cam('cplx', 12, { az: 4, dy: 0.2 }), lit: 'xOrbit', look: {}, scene: 'cplx',
    fig: "Giro de 32°, se encoge a 0.943: una espiral",
  },
  {
    kicker: '5.5', title: "Sistemas dinámicos discretos", sub: "dónde se estabilizan los pasos repetidos",
    body: `
      <p class="lede">Un <b>sistema dinámico discreto</b> es ${tex.inline(String.raw`\mathbf{x}_{k+1} = A\mathbf{x}_k`)}: el estado después de cada paso es la matriz por el estado anterior. Si ${tex.inline(String.raw`\mathbf{x}_0 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2`)} en una base de vectores propios, entonces</p>
      <div class="eq">${tex(String.raw`\mathbf{x}_k = c_1\lambda_1^k\mathbf{v}_1 + c_2\lambda_2^k\mathbf{v}_2`)}</div>
      <p>así que a la larga gana el valor propio más grande, y su vector propio es la dirección en la que se estabiliza el sistema.</p>
      <p>Una <b>cadena de Markov</b> es la versión con probabilidades. Supón que a un día soleado le sigue un día de sol con probabilidad 0.9, y a un día lluvioso le sigue un día de sol con probabilidad 0.5 (números hipotéticos). Con el estado ${tex.inline(String.raw`\mathbf{x} = \langle \text{sunny}, \text{rainy}\rangle`)},</p>
      <div class="eq">${tex(String.raw`P = ${mt(M.MK)}, \qquad \mathbf{x}_{k+1} = P\mathbf{x}_k`)}</div>
      <p>Cada columna de una <b>matriz estocástica</b> como <i>P</i> es un vector de probabilidades, así que λ = 1 siempre es un valor propio. Su vector propio, escalado para que sume 1, es el <b>estado estacionario</b>: ${tex.inline(String.raw`P\mathbf{q} = \mathbf{q}`)} da ${tex.inline("0.1q_1 = 0.5q_2")}, así que ${tex.inline(String.raw`\mathbf{q} = \langle \tfrac56, \tfrac16\rangle`)}. El otro valor propio es ${tex.inline(`\\operatorname{tr} P - 1 = ${g(M.L_2)}`)}, de modo que, partiendo de un día lluvioso, la distancia a <b>q</b> se reduce por un factor de 0.4 cada día: ${tex.inline(String.raw`\langle 0, 1\rangle \to \langle 0.5, 0.5\rangle \to \langle 0.7, 0.3\rangle \to \langle 0.78, 0.22\rangle \to \cdots`)}. A la larga, 5 de cada 6 días son soleados, sin importar cómo sea hoy.</p>
      <p>El posicionamiento original de páginas web de Google, <b>PageRank</b> (Brin y Page, 1998), es el estado estacionario de una cadena de Markov: un navegante imaginario que casi siempre sigue un enlace al azar desde la página actual y de vez en cuando salta a una página al azar. El rango de una página es la fracción del tiempo que el navegante pasa en ella a la larga.</p>`,
    cam: cam('markov', 13.5, { az: 4, dy: 0.2 }), lit: 'mNow', look: {}, scene: 'markov',
    fig: "Desde un día lluvioso, el pronóstico se estabiliza en ⟨5/6, 1/6⟩",
  },
];

export const PLATES = {
  oCircle: { text: "El círculo unitario (gris) y su imagen bajo A (rojo): una elipse. Su eje mayor no está sobre ninguno de los vectores propios.", facts: () => [['A', '[[4, 1], [2, 3]]']] },
  oEig: { text: "Las rectas que pasan por ⟨1, 1⟩ y ⟨1, −2⟩. Cuando x está en una de ellas, Ax también.", facts: () => [["a lo largo de ⟨1, 1⟩", "Ax = 5x"], ["a lo largo de ⟨1, −2⟩", "Ax = 2x"]] },
  oX: { text: "x sobre el círculo unitario (tinta) y Ax (rojo). El ángulo entre ellos es 0 solo en las direcciones propias.", facts: s => { const x = M.circ(P('open', s)); return [['x', ang(x)], ["Ax", ang(M.app(A, x))], ['turn', `${g(M.turn(x), 1)}°`]]; } },
  eLines: { text: "Los espacios propios: Nul(A − 5I), la recta que pasa por ⟨1, 1⟩, y Nul(A − 2I), la recta que pasa por ⟨1, −2⟩.", facts: () => [["λ = 5", "Span{⟨1, 1⟩}"], ["λ = 2", "Span{⟨1, −2⟩}"]] },
  eFan: { text: "Doce vectores unitarios, separados 30°, llevados parcialmente hacia Av y de regreso. Fuera de las rectas propias, cada uno gira.", facts: s => [["matriz actual", JSON.stringify(M.eigAt(P('eig', s)).map(r => r.map(x => +x.toFixed(2))))]] },
  eVecs: { text: "Cuatro vectores propios unitarios, ±⟨1, 1⟩/√2 y ±⟨1, −2⟩/√5. Permanecen sobre sus rectas, estirados por 5 y por 2.", facts: () => [['λ₁', `${M.L1}`], ['λ₂', `${M.L2}`]] },
  cPar: { text: "El paralelogramo sobre las columnas de A − λI = [[4 − λ, 1], [2, 3 − λ]]. Su área con signo es (4 − λ)(3 − λ) − 2.", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['area', g(M.charP(l))]]; } },
  cGraph: { text: "p(λ) = λ² − 7λ + 10 = (λ − 2)(λ − 5). Sus raíces son los valores propios.", facts: () => [['trace', `${M.TR}`], ['det', `${M.DET}`], ['roots', '2, 5']] },
  cLam: { text: "El punto (λ, p(λ)), con las raíces marcadas en azul.", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['p(λ)', g(M.charP(l))]]; } },
  dLines: { text: "Las rectas que pasan por v₁ = ⟨1, 1⟩ y v₂ = ⟨1, −2⟩: las columnas de P.", facts: () => [['P', '[[1, 1], [1, −2]]']] },
  dCell: { text: "La celda sobre ½v₁ y ½v₂ (gris) y su imagen bajo la matriz del momento (rojo). Se estira a lo largo de las rectas y nunca se deforma por corte.", facts: s => { const B = M.diagAt(P('diag', s)), r1 = M.app(B, M.V1)[0] / M.V1[0], r2 = M.app(B, M.V2)[0] / M.V2[0]; return [["estiramiento a lo largo de v₁", g(r1)], ["estiramiento a lo largo de v₂", g(r2)]]; } },
  dVecs: { text: "v₁ y v₂, a la mitad, transformados por A: Av₁ = 5v₁, Av₂ = 2v₂.", facts: () => [['D', 'diag(5, 2)']] },
  xOrbit: { text: "La órbita de x₀ = ⟨3, 0⟩ bajo C = [[0.8, −0.5], [0.5, 0.8]]: una espiral hacia el origen.", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['step', `${k}`], ['length', g(M.norm(M.ORBIT[k]), 3)]]; } },
  xNow: { text: "Cᵏx₀. Cada paso multiplica su longitud por |λ| = √0.89 ≈ 0.943 y lo gira unos 32°.", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['k', `${k}`], ['Cᵏx₀', ang(M.ORBIT[k])]]; } },
  mLine: { text: "Todos los vectores de probabilidad ⟨soleado, lluvioso⟩, con entradas ≥ 0 que suman 1. P mantiene el estado sobre este segmento.", facts: () => [['P', '[[0.9, 0.5], [0.1, 0.5]]']] },
  mSteady: { text: "q = ⟨5/6, 1/6⟩: el vector propio de P para λ = 1, escalado para que sume 1. Pq = q.", facts: () => [['q', '⟨0.833, 0.167⟩']] },
  mDays: { text: "x₀ = ⟨0, 1⟩ (lluvia hoy) y los pronósticos xₖ = Pᵏx₀ que siguen.", facts: s => { const k = M.dayAt(P('markov', s)); return [['day', `${k}`], ['state', ang(M.STATES[k])]]; } },
  mNow: { text: "El pronóstico de hoy xₖ. Su distancia a q es 0.4ᵏ veces la del primer día.", facts: s => { const k = M.dayAt(P('markov', s)), x = M.STATES[k]; return [['day', `${k}`], ['P(sunny)', g(x[0], 3)], ["distancia a q", g(M.norm(M.sub(x, M.Q)), 4)]]; } },
};
