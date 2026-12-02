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
const fr = x => { for (const d of [1, 2, 3, 4, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.NA;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Espacios vectoriales", sub: "generado, base y dimensión",
    body: `
      <p class="lede">Toma dos vectores en el espacio, ${tex.inline(String.raw`\mathbf{a} = ${cv(M.OA)}`)} y ${tex.inline(String.raw`\mathbf{b} = ${cv(M.OB)}`)}, y forma todas las combinaciones ${tex.inline(String.raw`s\mathbf{a} + t\mathbf{b}`)}. Las combinaciones llenan un plano que pasa por el origen, ${tex.inline("x_1 - 2x_2 + x_3 = 0")}. En la figura los coeficientes varían, y la flecha roja nunca sale del plano.</p>
      <p>Ese plano es un <b>espacio vectorial</b> por derecho propio: suma dos de sus vectores, o multiplica uno por un escalar, y sigues en el plano. Es un <b>subespacio</b> de ${tex.inline('\\mathbb{R}^3')}, con <b>a</b> y <b>b</b> como <b>base</b>, dos vectores que lo generan sin que sobre ninguno. Por eso su <b>dimensión</b> es 2.</p>
      <p>Este capítulo precisa esas palabras y encuentra los dos subespacios que toda matriz lleva consigo: los vectores que envía a cero y los vectores que puede alcanzar. Sus dimensiones siempre suman el número de columnas.</p>`,
    cam: cam('open', 10.5, { az: -30, el: 18, dy: 0.4 }), lit: 'oComb', look: {}, scene: 'open',
    fig: "Todo s·a + t·b está en un mismo plano",
  },
  {
    kicker: '4.1', title: "Espacios vectoriales y subespacios", sub: "cerrados bajo sumas y múltiplos",
    body: `
      <p class="lede">Un <b>espacio vectorial</b> es un conjunto <i>V</i> de objetos que se pueden sumar y multiplicar por escalares, según diez reglas (axiomas): las sumas y los múltiplos permanecen en <i>V</i>; la suma es conmutativa y asociativa; existe un vector cero y todo <b>u</b> tiene un opuesto; y la multiplicación por escalares es distributiva y se comporta como con los números. ${tex.inline('\\mathbb{R}^n')} es el modelo, pero los objetos pueden ser cualquier cosa que cumpla las reglas: polinomios de grado a lo más <i>n</i> (${tex.inline('\\mathbb{P}_n')}), matrices de <i>m</i> × <i>n</i>, funciones continuas en un intervalo.</p>
      <p>Un <b>subespacio</b> de <i>V</i> es un subconjunto <i>H</i> con tres propiedades:</p>
      <ul>
        <li>el vector cero de <i>V</i> está en <i>H</i>;</li>
        <li><i>H</i> es cerrado bajo la suma: <b>u</b>, <b>v</b> en <i>H</i> implica que <b>u</b> + <b>v</b> está en <i>H</i>;</li>
        <li><i>H</i> es cerrado bajo la multiplicación por escalares: <b>u</b> en <i>H</i> implica que <i>c</i><b>u</b> está en <i>H</i> para todo escalar <i>c</i>.</li>
      </ul>
      <p>La figura prueba dos rectas en ${tex.inline('\\mathbb{R}^2')}. En ${tex.inline("y = x/2")}, que pasa por el origen, la suma de dos puntos vuelve a caer sobre la recta. En ${tex.inline("y = x/2 + 1")} nunca ocurre: la suma cae sobre ${tex.inline("y = x/2 + 2")}. Esa recta tampoco pasa por el origen, lo cual por sí solo la descalifica.</p>
      <p>El ejemplo fundamental: para cualesquiera ${tex.inline("\\mathbf{v}_1, \\dots, \\mathbf{v}_p")} en <i>V</i>, el <b>conjunto generado</b> ${tex.inline("\\operatorname{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_p\\}")} es un subespacio, pues una suma o un múltiplo de combinaciones lineales es otra combinación lineal. Los únicos subespacios de ${tex.inline('\\mathbb{R}^2')} son el origen solo, las rectas que pasan por el origen y ${tex.inline('\\mathbb{R}^2')} mismo.</p>`,
    cam: cam('sub', 15.5, { az: 4, dy: 0.2 }), lit: 'sSums', look: {}, scene: 'sub',
    fig: "Las sumas se quedan sobre una recta que pasa por 0, y salen de una que no pasa por 0",
  },
  {
    kicker: '4.2', title: "Espacios nulos y espacios columna", sub: "lo que una matriz anula y lo que alcanza",
    body: `
      <p class="lede">Una matriz <i>A</i> de <i>m</i> × <i>n</i> lleva consigo dos subespacios. El <b>espacio nulo</b> ${tex.inline("\\operatorname{Nul} A")} es el conjunto de soluciones de ${tex.inline("A\\mathbf{x} = \\mathbf{0}")}, un subespacio de ${tex.inline('\\mathbb{R}^n')}. El <b>espacio columna</b> ${tex.inline("\\operatorname{Col} A")} es el conjunto generado por las columnas, el conjunto de todos los <b>b</b> para los que ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} tiene solución, un subespacio de ${tex.inline('\\mathbb{R}^m')}.</p>
      <p>Toma ${tex.inline(String.raw`A = ${mt(A)}`)}, cuya tercera columna es la suma de las dos primeras. La reducción por renglones da</p>
      <div class="eq">${tex(String.raw`${mt(A)} \sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}`)}</div>
      <p>así que ${tex.inline("x_1 = -x_3")}, ${tex.inline("x_2 = -x_3")} con ${tex.inline('x_3')} libre, y ${tex.inline(String.raw`\operatorname{Nul} A = \operatorname{Span}\left\{${cv(M.NULL)}\right\}`)}: la recta roja. Los pivotes están en las columnas 1 y 2, así que esas columnas de <i>A</i> generan ${tex.inline("\\operatorname{Col} A")}: el plano azul ${tex.inline("x_3 = x_1 + x_2")}.</p>
      <p>En la figura un punto <b>x</b> recorre todo el espacio, y <i>A</i><b>x</b> (dibujado a media escala) lo sigue, sin salir nunca del plano. Un vector <b>b</b> fuera del plano, como ${tex.inline(String.raw`\langle 1, 1, 0\rangle`)}, hace que ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} sea inconsistente.</p>
      <p>Las mismas palabras sirven para cualquier <b>transformación lineal</b> <i>T</i>: su <b>núcleo</b> es todo lo que se envía a <b>0</b>, y su <b>imagen</b> (o recorrido) es todo lo que alcanza. Para ${tex.inline("T(\\mathbf{x}) = A\\mathbf{x}")}, son Nul <i>A</i> y Col <i>A</i>. Como esta <i>A</i> es igual a su transpuesta, la recta roja resulta perpendicular al plano; el capítulo 6 explica por qué.</p>`,
    cam: cam('nulcol', 10.5, { az: -36, el: 16, dy: 0.3 }), lit: 'nNul', look: {}, scene: 'nulcol',
    fig: "Nul A es una recta, Col A un plano",
  },
  {
    kicker: '4.3', title: "Bases", sub: "suficientes vectores para generar, sin que sobre ninguno",
    body: `
      <p class="lede">Una <b>base</b> de un subespacio <i>H</i> es un conjunto de vectores linealmente independiente que genera <i>H</i>. Con muy pocos vectores no se puede generar; con demasiados no pueden ser independientes. Una base es el punto de equilibrio.</p>
      <p>La <b>base estándar</b> de ${tex.inline('\\mathbb{R}^n')} son las columnas ${tex.inline("\\mathbf{e}_1, \\dots, \\mathbf{e}_n")} de la identidad. Pero cualesquiera <i>n</i> vectores independientes en ${tex.inline('\\mathbb{R}^n')} también forman una base (otra vez el teorema de la matriz invertible). La figura convierte la cuadrícula cuadrada de ${tex.inline("\\mathbf{e}_1, \\mathbf{e}_2")} en la cuadrícula inclinada de ${tex.inline(String.raw`\mathbf{b}_1 = ${cv(M.B1)}`)} y ${tex.inline(String.raw`\mathbf{b}_2 = ${cv(M.B2)}`)}. Son independientes, pues ${tex.inline(String.raw`\det ${mt(M.PB)} = ${n(M.PB[0][0] * M.PB[1][1] - M.PB[0][1] * M.PB[1][0])} \ne 0`)}, así que su cuadrícula sigue cubriendo todo el plano.</p>
      <p><b>El teorema del conjunto generador.</b> Si un vector de un conjunto generador es combinación de los demás, eliminarlo no cambia el conjunto generado. Si sigues eliminando, queda una base. Para la matriz de 4.2, columna 3 = columna 1 + columna 2, así que</p>
      <div class="eq">${tex(String.raw`\operatorname{Col} A = \operatorname{Span}\left\{${cv(A.map(r => r[0]))}, ${cv(A.map(r => r[1]))}\right\}`)}</div>
      <p>En general, <b>las columnas pivote de <i>A</i> forman una base de Col <i>A</i></b>. Tómalas de la propia <i>A</i>, no de su forma escalonada: las operaciones con renglones conservan las relaciones de dependencia entre las columnas, pero cambian el espacio columna.</p>
      <p>Para Nul <i>A</i>, resolver ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} en forma paramétrica da un vector por cada variable libre, y esos vectores son automáticamente independientes: una base.</p>`,
    cam: cam('basis', 12.5, { az: 4, dy: 0.2 }), lit: 'bGrid', look: {}, scene: 'basis',
    fig: "La cuadrícula de una base sigue cubriendo el plano",
  },
  {
    kicker: '4.4', title: "Sistemas de coordenadas", sub: "el mismo vector, dicho de otra manera",
    body: `
      <p class="lede">Si ${tex.inline(String.raw`\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}`)} es una base de <i>V</i>, todo <b>x</b> en <i>V</i> es ${tex.inline(String.raw`c_1\mathbf{b}_1 + \cdots + c_n\mathbf{b}_n`)} para exactamente una lista de coeficientes (dos listas distintas darían una relación de dependencia entre los <b>b</b>). Esos coeficientes son las <b>coordenadas de x respecto de</b> ${tex.inline('\\mathcal{B}')}:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = \begin{bmatrix} c_1 \\ \vdots \\ c_n \end{bmatrix}`)}</div>
      <p>La figura lo recorre con la base de 4.3: ${M.XC[0]} pasos de ${tex.inline('\\mathbf{b}_1')}, luego ${M.XC[1]} de ${tex.inline('\\mathbf{b}_2')}, llega a</p>
      <div class="eq">${tex(String.raw`${M.XC[0]}${cv(M.B1)} + ${M.XC[1]}${cv(M.B2)} = ${cv(M.XV)}`)}</div>
      <p>así que ${tex.inline(String.raw`[\mathbf{x}]_{\mathcal{B}} = ${cv(M.XC)}`)} mientras que las coordenadas estándar del mismo punto son ${tex.inline(String.raw`${cv(M.XV)}`)}. En la cuadrícula de b, <b>x</b> está en un cruce: 3 rectas hacia un lado, 2 rectas hacia arriba.</p>
      <p>La <b>matriz de cambio de coordenadas</b> ${tex.inline(String.raw`P_{\mathcal{B}} = [\,\mathbf{b}_1\ \mathbf{b}_2\,] = ${mt(M.PB)}`)} convierte coordenadas ${tex.inline('\\mathcal{B}')} en coordenadas estándar, ${tex.inline(String.raw`\mathbf{x} = P_{\mathcal{B}}[\mathbf{x}]_{\mathcal{B}}`)}. Para regresar se necesita su inversa:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = P_{\mathcal{B}}^{-1}\mathbf{x} = ${mf(M.PBI)}${cv(M.XV)} = ${cv(M.app(M.PBI, M.XV))}`)}</div>
      <p>Las coordenadas hacen que cualquier espacio de dimensión <i>n</i> se vea como ${tex.inline('\\mathbb{R}^n')}. En ${tex.inline('\\mathbb{P}_2')} con la base ${tex.inline("\\{1, t, t^2\\}")}, el polinomio ${tex.inline("3 - t + 4t^2")} tiene coordenadas ${tex.inline(String.raw`\langle 3, -1, 4\rangle`)}, y sumar polinomios es sumar sus vectores de coordenadas. La función ${tex.inline(String.raw`\mathbf{x} \mapsto [\mathbf{x}]_{\mathcal{B}}`)} es un <b>isomorfismo</b>: uno a uno, sobre y lineal.</p>`,
    cam: cam('coord', 14.5, { az: 4, dy: 0.2 }), lit: 'kWalk', look: {}, scene: 'coord',
    fig: "x = 3b₁ + 2b₂: coordenadas ⟨3, 2⟩",
  },
  {
    kicker: '4.5', title: "Dimensión y rango", sub: "rango + nulidad = número de columnas",
    body: `
      <p class="lede">Toda base de un espacio vectorial <i>V</i> tiene el mismo número de vectores (un conjunto con más vectores que una base debe ser dependiente). Ese número es la <b>dimensión</b> de <i>V</i>: ${tex.inline("\\dim \\mathbb{R}^n = n")}, ${tex.inline("\\dim \\mathbb{P}_n = n + 1")}, un plano que pasa por el origen tiene dimensión 2, y ${tex.inline('\\{\\mathbf{0}\\}')} tiene dimensión 0.</p>
      <p>Para una matriz, el <b>rango</b> es ${tex.inline("\\dim \\operatorname{Col} A")}, el número de columnas pivote, y la <b>nulidad</b> es ${tex.inline("\\dim \\operatorname{Nul} A")}, el número de variables libres. Toda columna es de un tipo o del otro, así que para una matriz de <i>m</i> × <i>n</i>:</p>
      <div class="eq">${tex(String.raw`\operatorname{rank} A + \dim \operatorname{Nul} A = n`)}</div>
      <p>Este es el <b>teorema del rango</b> (también llamado rango–nulidad). Para la matriz de 4.2, ${tex.inline(`${M.RANK} + ${M.NULLITY} = 3`)}. La figura aplica <i>A</i> a una red de ${M.LATTICE.length} puntos que llenan un cubo. El espacio se aplasta: toda la red cae sobre el espacio columna de dimensión 2, y los puntos rojos sobre la recta nula caen en el origen. Se pierde una dimensión, y es justamente el espacio nulo.</p>
      <p>El rango también cuenta los <b>renglones</b> independientes: ${tex.inline("\\dim \\operatorname{Row} A = \\operatorname{rank} A")}, pues los renglones distintos de cero de una forma escalonada son una base del espacio renglón y hay uno por pivote. Así, ${tex.inline("\\operatorname{rank} A^T = \\operatorname{rank} A")}.</p>
      <p>Dos usos rápidos. Una matriz de 5 × 7 tiene rango a lo más 5, así que su espacio nulo tiene dimensión al menos 2: ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} tiene soluciones no triviales. Y una matriz de <i>n</i> × <i>n</i> es invertible exactamente cuando su rango es <i>n</i>, o cuando su espacio nulo es ${tex.inline('\\{\\mathbf{0}\\}')}: dos entradas más para el teorema de la matriz invertible.</p>`,
    cam: cam('rank', 10.5, { az: -32, el: 18, dy: 0.4 }), lit: 'rLattice', look: {}, scene: 'rank',
    fig: "Todo R³ cae sobre un plano: 2 + 1 = 3",
  },
];

export const PLATES = {
  oPlane: { text: "El plano que pasa por el origen generado por a y b: todo punto cumple x₁ − 2x₂ + x₃ = 0. Su normal es a × b = ⟨2, −4, 2⟩.", facts: () => [['equation', "x₁ − 2x₂ + x₃ = 0"], ['dimension', '2']] },
  oVecs: { text: "a = ⟨2, 1, 0⟩ y b = ⟨0, 1, 2⟩. Ninguno es múltiplo del otro, así que son independientes: una base del plano.", facts: () => [['a', ang(M.OA)], ['b', ang(M.OB)]] },
  oComb: { text: "La combinación s·a + t·b con coeficientes variables. Sean cuales sean s y t, cumple x₁ − 2x₂ + x₃ = 0.", facts: s => { const w = M.owts(P('open', s)), v = M.comb(w, [M.OA, M.OB]); return [["s, t", `${g(w[0])}, ${g(w[1])}`], ["s·a + t·b", ang(v)], ["x₁ − 2x₂ + x₃", g(v[0] - 2 * v[1] + v[2])]]; } },
  sLine: { text: "y = x/2, los múltiplos de ⟨2, 1⟩: una recta que pasa por el origen, por tanto un subespacio.", facts: () => [["contiene a 0", 'yes'], ['closed', 'yes']] },
  sOff: { text: "y = x/2 + 1: la misma dirección, desplazada hacia arriba. No pasa por el origen, así que no es un subespacio.", facts: () => [["contiene a 0", 'no'], ['closed', 'no']] },
  sSums: { text: "Dos puntos sobre cada recta y sus sumas. En y = x/2 la suma se queda sobre la recta; en y = x/2 + 1 los desplazamientos se suman, y la suma cae en y = x/2 + 2.", facts: s => { const [a, b] = M.subST(P('sub', s)), p = M.add(M.LOFF, M.scale(a, M.LD)), q = M.add(M.LOFF, M.scale(b, M.LD)), r = M.add(p, q); return [["suma sobre la recta desplazada", ang(r)], ["y − x/2", g(r[1] - r[0] / 2)]]; } },
  nCol: { text: "Col A, generado por las columnas pivote ⟨1, 0, 1⟩ y ⟨0, 1, 1⟩: el plano x₃ = x₁ + x₂. Ax = b es consistente exactamente para los b que están en él.", facts: () => [['basis', '⟨1, 0, 1⟩, ⟨0, 1, 1⟩'], ["dimensión (rango)", `${M.RANK}`]] },
  nNul: { text: "Nul A, las soluciones de Ax = 0: todo múltiplo de ⟨−1, −1, 1⟩. El punto rojo se desliza sobre él, y A envía cada punto de él a 0.", facts: s => { const x = M.scale(M.nullT(P('nulcol', s)), M.unit(M.NULL)); return [['x', ang(x)], ["Ax", ang(M.app(A, x).map(v => Math.abs(v) < 1e-9 ? 0 : v))], ["dimensión (nulidad)", `${M.NULLITY}`]]; } },
  nX: { text: "Un punto x que recorre todo el espacio (tinta) y Ax a media escala (azul). Ax permanece sobre el plano x₃ = x₁ + x₂.", facts: s => { const x = M.wander(P('nulcol', s)), y = M.app(A, x); return [['x', ang(x)], ["Ax", ang(y)], ["x₃ − x₁ − x₂ de Ax", g(y[2] - y[0] - y[1])]]; } },
  bGrid: { text: "Las rectas c₁ = constante y c₂ = constante para la base del momento. Una base de R² siempre da una cuadrícula que cubre el plano.", facts: s => { const B = M.basisAt(P('basis', s)); return [["det [b₁ b₂]", g(B[0][0] * B[1][1] - B[0][1] * B[1][0])]]; } },
  bVecs: { text: "Los vectores de la base, llevados de e₁, e₂ a b₁ = ⟨2, 1⟩, b₂ = ⟨−1, 1⟩.", facts: s => { const B = M.basisAt(P('basis', s)); return [['b₁', ang([B[0][0], B[1][0]])], ['b₂', ang([B[0][1], B[1][1]])]]; } },
  kGrid: { text: "La cuadrícula de la base {b₁, b₂}. Sus cruces son los puntos con coordenadas enteras respecto de B.", facts: () => [['P_B', '[[2, −1], [1, 1]]']] },
  kBasis: { text: "b₁ = ⟨2, 1⟩ y b₂ = ⟨−1, 1⟩, los pasos del recorrido.", facts: () => [['b₁', ang(M.B1)], ['b₂', ang(M.B2)]] },
  kWalk: { text: "El recorrido de 0 a x: 3 pasos de b₁ (rojo) y luego 2 de b₂ (azul). El número de pasos es [x]_B.", facts: s => { const [a, b] = M.walk(P('coord', s)); return [['c₁', g(a)], ['c₂', g(b)], ['at', ang(M.comb([a, b], [M.B1, M.B2]))]]; } },
  kX: { text: "x = ⟨4, 5⟩ en coordenadas estándar; [x]_B = ⟨3, 2⟩. Un punto, dos descripciones.", facts: () => [['x', ang(M.XV)], ['[x]_B', ang(M.XC)]] },
  rCol: { text: "Col A, el plano x₃ = x₁ + x₂. Su dimensión, 2, es el rango de A.", facts: () => [['rank', `${M.RANK}`]] },
  rLattice: { text: "Los 27 puntos con coordenadas −1, 0 o 1, transformados por A (dibujados a ¾ de escala). A toda su intensidad cada uno queda sobre Col A.", facts: s => { const X = M.rankAt(P('rank', s)); return [["fuera del plano", `${M.LATTICE.filter(p => { const y = M.app(X, p); return Math.abs(y[2] - y[0] - y[1]) > 1e-6; }).length} of ${M.LATTICE.length}`]]; } },
  rNul: { text: "La recta nula que pasa por ⟨−1, −1, 1⟩. Sus puntos, ±⟨−1, −1, 1⟩ (rojo), caen en 0: la dimensión que A pierde, la nulidad.", facts: () => [['nullity', `${M.NULLITY}`], ["rango + nulidad", `${M.RANK + M.NULLITY}`]] },
};
