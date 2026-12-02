// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const dt = A => String.raw`\begin{vmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{vmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const A = M.A3;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Determinantes", sub: "cuánto estira el espacio una matriz",
    body: `
      <p class="lede">Una matriz cuadrada tiene un número que dice cuánto estira el espacio: su <b>determinante</b>. Aplica ${tex.inline(String.raw`A = ${mt(A)}`)} al cubo unitario y el cubo se convierte en una caja inclinada, un <b>paralelepípedo</b>, con las columnas de <i>A</i> como aristas. Su volumen es ${tex.inline(String.raw`|\det A| = ${M.D3}`)}.</p>
      <p>Toda región, no solo el cubo, tiene su volumen multiplicado por el mismo factor: una esfera de volumen 2 se convierte en una esfera deformada de volumen ${2 * M.D3}. En el plano, un determinante de 2 × 2 multiplica las áreas.</p>
      <p>El signo indica si la matriz conserva la orientación del espacio (positivo) o la convierte en su imagen en el espejo (negativo). Y un determinante de 0 indica que la matriz aplasta el espacio hasta dejarlo plano, que es justo cuando no se puede deshacer. Esa sola prueba, ${tex.inline(String.raw`\det A \ne 0`)}, se suma a la lista del teorema de la matriz invertible.</p>`,
    cam: cam('open', 11, { az: -30, el: 18, dy: 0.2 }), lit: 'oBox', look: {}, scene: 'open',
    fig: "El cubo unitario se convierte en una caja de volumen 5",
  },
  {
    kicker: '3.1', title: "El determinante de 2 × 2 como un área", sub: "ad − bc, recortado de un rectángulo",
    body: `
      <p class="lede">Para ${tex.inline(String.raw`A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}, ${tex.inline(String.raw`\det A = ad - bc`)}, y ${tex.inline(String.raw`|\det A|`)} es el área del paralelogramo formado por las columnas ${tex.inline(String.raw`\langle a, c\rangle`)} y ${tex.inline(String.raw`\langle b, d\rangle`)}.</p>
      <p>La figura lo comprueba para ${tex.inline(String.raw`A = ${mt(M.AR)}`)}. El rectángulo que rodea al paralelogramo es ${tex.inline(`(a + b)(c + d) = ${M.BOX[0]} \\times ${M.BOX[1]} = ${M.BOX[0] * M.BOX[1]}`)}. Fuera del paralelogramo hay dos triángulos de área ${tex.inline(String.raw`\tfrac12 ac`)}, dos de área ${tex.inline(String.raw`\tfrac12 bd`)} y dos rectángulos pequeños de área <i>bc</i>:</p>
      <div class="eq">${tex(String.raw`(a + b)(c + d) - ac - bd - 2bc = ad - bc`)}</div>
      <p>Con estos números, ${tex.inline(`${M.BOX[0] * M.BOX[1]} - ${M.PIECE_SUM} = ${M.ARD} = 3(2) - 1(1)`)}. Al desarrollar el lado izquierdo se demuestra la fórmula para cualquier paralelogramo en esta posición.</p>
      <p>Notación: el determinante también se escribe con barras rectas, ${tex.inline(String.raw`${dt(M.AR)} = ${M.ARD}`)}. La transformación matricial ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} multiplica todas las áreas por ${tex.inline(String.raw`|\det A|`)}: lleva el cuadrado unitario a este paralelogramo, y cualquier figura se puede cubrir con cuadritos diminutos.</p>`,
    cam: cam('area', 11.5, { az: 4, dy: 0.2 }), lit: 'aPar', look: {}, scene: 'area',
    fig: "ad − bc: el rectángulo, menos sus esquinas",
  },
  {
    kicker: '3.2', title: "Desarrollo por cofactores", sub: "determinantes de cualquier tamaño",
    body: `
      <p class="lede">Un determinante de <i>n</i> × <i>n</i> se construye con determinantes de (<i>n</i> − 1) × (<i>n</i> − 1). Tacha el renglón <i>i</i> y la columna <i>j</i> de <i>A</i> para obtener el <b>menor</b> ${tex.inline('A_{ij}')}; el <b>cofactor</b> es ${tex.inline(String.raw`C_{ij} = (-1)^{i+j}\det A_{ij}`)}, con los signos en forma de tablero de ajedrez. Entonces, a lo largo del primer renglón,</p>
      <div class="eq">${tex(String.raw`\det A = a_{11}C_{11} + a_{12}C_{12} + \cdots + a_{1n}C_{1n}`)}</div>
      <p>Para la matriz del inicio:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${dt(A)} &= ${A[0][0]}${dt(M.minor(A, 0, 0))} - ${A[0][1]}${dt(M.minor(A, 0, 1))} + ${A[0][2]}${dt(M.minor(A, 0, 2))} \\ &= ${A[0][0]}(${M.COF[0]}) - ${A[0][1]}(${-M.COF[1]}) + 0 = ${M.D3} \end{aligned}`)}</div>
      <p>Desarrollar por cualquier renglón o cualquier columna da el mismo número, así que elige el que tenga más ceros. Para una matriz <b>triangular</b>, desarrollar una y otra vez por la primera columna deja solo el producto de la diagonal: ${tex.inline(String.raw`\det\begin{bmatrix} 2 & 7 & 1 \\ 0 & 3 & 5 \\ 0 & 0 & 4 \end{bmatrix} = 2 \cdot 3 \cdot 4 = 24`)}.</p>
      <p>El desarrollo por cofactores es una definición, no un método: un determinante de 25 × 25 tiene ${tex.inline("25! \\approx 1.6 \\times 10^{25}")} términos. La reducción por renglones (la siguiente página) necesita unas ${tex.inline(String.raw`\tfrac23 n^3`)} operaciones, aproximadamente diez mil para <i>n</i> = 25.</p>
      <p>En la figura, la tercera arista de la caja se desliza paralela a la primera. La caja se inclina, pero su volumen sigue siendo ${M.D3}: sumar un múltiplo de una columna a otra nunca cambia un determinante.</p>`,
    cam: cam('cof', 11, { az: -34, el: 16, dy: 0.2 }), lit: 'cBox', look: {}, scene: 'cof',
    fig: "La caja se inclina; su volumen sigue siendo 5",
  },
  {
    kicker: '3.3', title: "Propiedades de los determinantes", sub: "qué hacen las operaciones con renglones",
    body: `
      <p class="lede">Cada operación con renglones cambia el determinante de una manera fija:</p>
      <ul>
        <li><b>Reemplazo</b> (sumar un múltiplo de un renglón a otro): no cambia.</li>
        <li><b>Intercambio</b> (cambiar de lugar dos renglones): el signo se invierte.</li>
        <li><b>Escalamiento</b> de un renglón por <i>k</i>: el determinante se multiplica por <i>k</i>.</li>
      </ul>
      <p>Como ${tex.inline(String.raw`\det A^T = \det A`)}, lo mismo vale para las operaciones con columnas, que es lo que muestra la figura. A partir de ${tex.inline(String.raw`${mt(M.PR)}`)}, reemplaza la segunda columna por ella misma menos ⅓ de la primera. El paralelogramo se deforma hasta quedar vertical, y su área sigue siendo ${M.det2(M.PR)}. Después duplica la segunda columna, y el área se duplica a ${g(M.det2(M.PR_SCALED))}.</p>
      <p>Eso da la manera práctica de calcular: reduce por renglones a la forma escalonada <i>U</i>, usando solo reemplazos e intercambios, y entonces ${tex.inline(String.raw`\det A = (-1)^r \cdot (\text{product of the diagonal of } U)`)}, donde <i>r</i> es el número de intercambios.</p>
      <div class="eq">${tex(String.raw`${dt([[1, 2, 3], [2, 5, 7], [1, 3, 5]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 1, 2]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 0, 1]])} = 1`)}</div>
      <p>Y explica el hecho clave: la reducción por renglones nunca convierte un determinante distinto de cero en 0 ni al revés, así que <b>A es invertible exactamente cuando det A ≠ 0</b>. Una matriz con dos renglones iguales, un renglón de ceros o columnas dependientes tiene determinante 0. Observa también ${tex.inline(String.raw`\det(kA) = k^n \det A`)} para una matriz de <i>n</i> × <i>n</i>: cada renglón queda escalado.</p>`,
    cam: cam('props', 11.5, { az: -4, dy: 0.5 }), lit: 'pPar', look: {}, scene: 'props',
    fig: "Un reemplazo conserva el área; un escalamiento la duplica",
  },
  {
    kicker: '3.4', title: "El determinante de un producto", sub: "los factores de estiramiento se multiplican",
    body: `
      <p class="lede">Para matrices cuadradas del mismo tamaño,</p>
      <div class="eq">${tex(String.raw`\det(AB) = (\det A)(\det B)`)}</div>
      <p>Visto como estiramiento, no sorprende. <i>AB</i> aplica <i>B</i> y luego <i>A</i>. <i>B</i> multiplica todas las áreas por ${tex.inline(String.raw`|\det B|`)}, y luego <i>A</i> multiplica por ${tex.inline(String.raw`|\det A|`)}. En la figura,</p>
      <div class="eq">${tex(String.raw`B = ${mt(M.PB)},\ \det B = ${M.det2(M.PB)}; \quad A = ${mt(M.PA)},\ \det A = ${M.det2(M.PA)}; \quad AB = ${mt(M.PAB)},\ \det AB = ${M.det2(M.PAB)}`)}</div>
      <p>El cuadrado unitario se convierte en un paralelogramo de área ${M.det2(M.PB)}, y luego en uno de área ${M.det2(M.PAB)}.</p>
      <p>Consecuencias: ${tex.inline(String.raw`\det(A^{-1}) = 1/\det A`)}, porque ${tex.inline(String.raw`\det A \cdot \det A^{-1} = \det I = 1`)}; y ${tex.inline(String.raw`\det(A^k) = (\det A)^k`)}. Pero las sumas no se comportan así: ${tex.inline(String.raw`\det(A + B)`)} normalmente no es ${tex.inline(String.raw`\det A + \det B`)}. Por ejemplo ${tex.inline(String.raw`\det I + \det I = 2`)}, mientras que ${tex.inline(String.raw`\det(2I) = 4`)} para matrices de 2 × 2.</p>`,
    cam: cam('prod', 12, { az: 4, dy: 0.4 }), lit: 'mSq', look: {}, scene: 'prod',
    fig: "Área ×2, luego ×3: ×6 en total",
  },
  {
    kicker: '3.5', title: "Orientación: determinantes negativos", sub: "imágenes en el espejo",
    body: `
      <p class="lede">El área nunca es negativa, pero los determinantes sí pueden serlo. El signo registra la <b>orientación</b>. Ir de la primera columna a la segunda en sentido antihorario, como de <b>e</b>₁ a <b>e</b>₂, da un determinante positivo; en sentido horario, uno negativo.</p>
      <p>La figura desliza la identidad hacia la reflexión ${tex.inline(String.raw`${mt(M.REF)}`)} a través de las matrices ${tex.inline(String.raw`\begin{bmatrix} 1 - 2t & 0 \\ 0 & 1 \end{bmatrix}`)}. El determinante baja de 1 pasando por 0, donde la bandera queda aplastada sobre una recta vertical, hasta −1, donde reaparece escrita al revés. Un camino continuo de matrices de una orientación a la otra debe pasar por determinante 0: no hay forma de convertir una mano izquierda en una derecha solo estirando y girando.</p>
      <p>Intercambiar dos columnas intercambia el orden de las aristas, así que invierte el signo. En tres dimensiones el signo indica si las columnas forman un conjunto de orientación derecha, como ${tex.inline(String.raw`\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3`)}, o de orientación izquierda. El <b>producto cruz</b> de la física viene de aquí: ${tex.inline(String.raw`\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = \det[\,\mathbf{u}\ \mathbf{v}\ \mathbf{w}\,]`)}, un volumen con signo.</p>`,
    cam: cam('orient', 10.5, { az: 0, dy: 0.7 }), lit: 'rFlag', look: {}, scene: 'orient',
    fig: "Por el determinante 0 hacia una imagen en el espejo",
  },
  {
    kicker: '3.6', title: "Regla de Cramer", sub: "soluciones como cocientes de determinantes",
    body: `
      <p class="lede">Para una matriz <i>A</i> invertible de <i>n</i> × <i>n</i>, la solución de ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} tiene componentes</p>
      <div class="eq">${tex(String.raw`x_i = \frac{\det A_i(\mathbf{b})}{\det A}`)}</div>
      <p>donde ${tex.inline(String.raw`A_i(\mathbf{b})`)} es <i>A</i> con la columna <i>i</i> reemplazada por <b>b</b>. Para ${tex.inline(String.raw`A = ${mt(M.CA)}`)} y ${tex.inline(String.raw`\mathbf{b} = ${cv(M.CB)}`)}:</p>
      <div class="eq">${tex(String.raw`x_1 = \frac{${dt(M.CA1)}}{${dt(M.CA)}} = \frac{${M.CD1}}{${M.CD}} = ${M.CD1 / M.CD}, \qquad x_2 = \frac{${dt(M.CA2)}}{${M.CD}} = \frac{${M.CD2}}{${M.CD}} = ${M.CD2 / M.CD}`)}</div>
      <p>La figura muestra por qué, para ${tex.inline('x_1')}. El paralelogramo azul sobre ${tex.inline(String.raw`\mathbf{a}_1, \mathbf{a}_2`)} tiene área det <i>A</i>. Estira su primer lado hasta ${tex.inline(String.raw`x_1\mathbf{a}_1`)} y el área se multiplica por ${tex.inline('x_1')}. Ahora desliza ese lado a lo largo de ${tex.inline(String.raw`\mathbf{a}_2`)} hasta que llegue a ${tex.inline(String.raw`\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2`)}: una deformación por corte, que conserva el área. Así, el paralelogramo sobre <b>b</b> y ${tex.inline(String.raw`\mathbf{a}_2`)}, de área ${tex.inline(String.raw`\det A_1(\mathbf{b})`)}, es ${tex.inline('x_1')} veces el azul.</p>
      <p>La regla de Cramer es una buena herramienta para sistemas de 2 × 2 y 3 × 3 y para demostraciones: muestra cómo cambia la solución cuando cambian las entradas. Para sistemas grandes es demasiado lenta; las computadoras reducen por renglones. Aplicada a las columnas de <i>I</i>, da la <b>fórmula de la adjunta</b> ${tex.inline(String.raw`A^{-1} = \tfrac{1}{\det A}\operatorname{adj} A`)}, que para 2 × 2 es el conocido intercambio y cambio de signo.</p>`,
    cam: cam('cramer', 12.5, { az: 4, dy: 0.9 }), lit: 'kB', look: {}, scene: 'cramer',
    fig: "x₁ como cociente de áreas",
  },
];

const mstr = X => `[[${X.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const vol = X => g(M.det3(X), 2);
export const PLATES = {
  oBox: { text: "El cubo unitario transformado por A: la caja sobre las tres columnas de A. Su volumen crece de 1 a |det A| = 5.", facts: s => { const X = M.openAt(P('open', s)); return [["volumen ahora", vol(X)], ["det A", `${M.D3}`]]; } },
  oBoxCols: { text: "Las imágenes de e₁, e₂, e₃: las columnas de A, ⟨2, 0, 1⟩, ⟨1, 2, 0⟩, ⟨0, 1, 1⟩ a toda su intensidad.", facts: () => [0, 1, 2].map(j => [`column ${j + 1}`, `⟨${M.col(A, j).join(', ')}⟩`]) },
  aPar: { text: "El paralelogramo sobre ⟨3, 1⟩ y ⟨1, 2⟩. Su área es 3·2 − 1·1 = 5.", facts: () => [['ad', '6'], ['bc', '1'], ['area', `${M.ARD}`]] },
  aCols: { text: "Las dos columnas de A: ⟨a, c⟩ y ⟨b, d⟩.", facts: () => [["⟨a, c⟩", '⟨3, 1⟩'], ["⟨b, d⟩", '⟨1, 2⟩']] },
  aBox: { text: "El rectángulo que contiene al paralelogramo, de (a + b) por (c + d).", facts: () => [['size', `${M.BOX[0]} × ${M.BOX[1]}`], ['area', `${M.BOX[0] * M.BOX[1]}`]] },
  aCut: { text: "Lo que queda fuera del paralelogramo: cuatro triángulos y dos cuadrados, 7 unidades cuadradas en total.", facts: () => M.PIECES.map((p, k) => [`${p.kind === 'tri' ? 'triangle' : 'square'} ${k + 1}`, g(p.area)]) },
  cBox: { text: "La caja sobre las columnas de A, con la tercera columna reemplazada por a₃ + s·a₁. Inclinarla a lo largo de una arista conserva la base y la altura, y por tanto el volumen.", facts: s => [['volume', vol(M.cofAt(P('cof', s)))]] },
  cBoxCols: { text: "Las columnas; la tercera se desliza paralela a la primera.", facts: s => { const X = M.cofAt(P('cof', s)); return [["tercera columna", `⟨${M.col(X, 2).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  pGhost: { text: "El paralelogramo de [[3, 1], [1, 2]] antes de cualquier operación con columnas.", facts: () => [['area', '5']] },
  pPar: { text: "El paralelogramo de la matriz del momento.", facts: s => { const X = M.propsAt(P('props', s)); return [['matrix', mstr(X)], ['det', g(M.det2(X), 2)], ['step', M.propsStage(P('props', s))]]; } },
  pCols: { text: "Primera columna ⟨3, 1⟩ fija; la segunda deformada hasta quedar vertical y luego duplicada.", facts: s => { const X = M.propsAt(P('props', s)); return [["columna 2", `⟨${M.col(X, 1).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  mUnit: { text: "El cuadrado unitario, de área 1.", facts: () => [['area', '1']] },
  mSq: { text: "El cuadrado unitario bajo B y luego también bajo A. Su área es el producto de los dos factores de estiramiento.", facts: s => [["área actual", g(M.det2(M.prodAt(P('prod', s))), 2)], ["det B", `${M.det2(M.PB)}`], ["det AB", `${M.det2(M.PAB)}`]] },
  rGhost: { text: "La bandera antes: leída de izquierda a derecha, con el asta a la izquierda.", facts: () => [['det', '1']] },
  rFlag: { text: "La bandera bajo [[1 − 2t, 0], [0, 1]]. En t = ½ es una recta (det 0); en t = 1 es una imagen en el espejo (det −1).", facts: s => [['det', g(M.det2(M.orientAt(P('orient', s))), 2)]] },
  rCols: { text: "La primera columna va de ⟨1, 0⟩ pasando por ⟨0, 0⟩ hasta ⟨−1, 0⟩: el giro de ella a la segunda columna cambia de sentido antihorario a horario.", facts: s => [["columna 1", `⟨${g(M.orientAt(P('orient', s))[0][0], 2)}, 0⟩`]] },
  kA: { text: "El paralelogramo sobre las columnas de A, de área det A = 5.", facts: () => [['a₁', '⟨2, 1⟩'], ['a₂', '⟨1, 3⟩'], ['area', `${M.CD}`]] },
  kB: { text: "Su primer lado estirado a x₁a₁ = 2a₁ y luego deslizado a lo largo de a₂ hasta b. Estirar duplicó el área; deslizar la conservó.", facts: s => { const v = M.cramerSide(P('cramer', s)); return [["primer lado", `⟨${v.map(x => g(x, 2)).join(', ')}⟩`], ['area', g(M.det2([[v[0], M.CA[0][1]], [v[1], M.CA[1][1]]]), 2)]]; } },
  kb: { text: "b = 2a₁ + a₂: el lado derecho del sistema.", facts: () => [['x₁', `${M.CX[0]}`], ['x₂', `${M.CX[1]}`]] },
  kCols: { text: "a₂, la arista que comparten ambos paralelogramos.", facts: () => [['a₂', '⟨1, 3⟩']] },
};
