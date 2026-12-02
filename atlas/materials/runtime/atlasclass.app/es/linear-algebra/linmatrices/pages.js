// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const H = M.H90.map(r => r.map(x => +x.toFixed(9)));

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Matrices y transformaciones", sub: "toda matriz es una función del espacio",
    body: `
      <p class="lede">El capítulo 1 usó una matriz para guardar un sistema. Este capítulo la lee al revés: una matriz es una máquina que recibe un vector y entrega otro, ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)}. Si se le dan todos los vectores del plano a la vez, mueve el plano completo.</p>
      <p>La figura lleva el papel cuadriculado a través de tres matrices, una tras otra: un corte, un estiramiento y un giro. Por más que se empuje el papel, sus rectas siguen siendo rectas, las rectas paralelas siguen siendo paralelas, las rectas igualmente espaciadas siguen igualmente espaciadas, y el origen nunca se mueve. Esas son las marcas de una <b>transformación lineal</b>.</p>
      <p>Las flechas roja y azul son los lugares donde caen los dos vectores unitarios ${tex.inline(String.raw`\mathbf{e}_1 = ${cv([1, 0])}`)} y ${tex.inline(String.raw`\mathbf{e}_2 = ${cv([0, 1])}`)}. Son las columnas de la matriz y fijan todo lo demás: cada punto de la cuadrícula es tantos pasos de uno más tantos del otro.</p>
      <p>Todo lo que una computadora dibuja en 2D o 3D, desde una tipografía hasta un cuadro de película, se coloca así, multiplicando coordenadas por matrices.</p>`,
    cam: cam('open', 12.5, { az: -6, dy: 0.5 }), lit: 'oPaper', look: {}, scene: 'open',
    fig: "El plano, deformado por corte, estirado y girado",
  },
  {
    kicker: '2.1', title: "Transformaciones lineales", sub: "las sumas y los múltiplos se conservan",
    body: `
      <p class="lede">Una <b>transformación</b> <i>T</i> de ${tex.inline(String.raw`\mathbb{R}^n`)} a ${tex.inline(String.raw`\mathbb{R}^m`)} asigna a cada vector <b>x</b> de ${tex.inline(String.raw`\mathbb{R}^n`)} una <b>imagen</b> ${tex.inline(String.raw`T(\mathbf{x})`)} en ${tex.inline(String.raw`\mathbb{R}^m`)}. Es <b>lineal</b> cuando, para todos los vectores y escalares,</p>
      <div class="eq">${tex(String.raw`T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad T(c\mathbf{u}) = cT(\mathbf{u})`)}</div>
      <p>Toda transformación matricial ${tex.inline(String.raw`T(\mathbf{x}) = A\mathbf{x}`)} es lineal, porque ${tex.inline(String.raw`A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}`)} y ${tex.inline(String.raw`A(c\mathbf{u}) = cA\mathbf{u}`)}. Una transformación lineal siempre envía <b>0</b> a <b>0</b>, así que ${tex.inline(String.raw`T(\mathbf{x}) = \mathbf{x} + ${cv([1, 0])}`)}, una traslación, no es lineal.</p>
      <p>La figura aplica ${tex.inline(String.raw`A = ${mt(M.AL)}`)} a ${tex.inline(String.raw`\mathbf{u} = ${cv(M.LU_)}`)}, ${tex.inline(String.raw`\mathbf{v} = ${cv(M.LV)}`)} y a su suma ${tex.inline(cv(M.LW))}:</p>
      <div class="eq">${tex(String.raw`A\mathbf{u} = ${cv(M.AU)},\quad A\mathbf{v} = ${cv(M.AV)},\quad A(\mathbf{u} + \mathbf{v}) = ${cv(M.AW)} = A\mathbf{u} + A\mathbf{v}`)}</div>
      <p>El paralelogramo sobre <b>u</b> y <b>v</b> se transforma en el paralelogramo sobre <i>A</i><b>u</b> y <i>A</i><b>v</b>, y su diagonal en su diagonal. Eso es todo lo que dice la linealidad, dibujado: <b>las transformaciones lineales llevan paralelogramos a paralelogramos</b>. Al combinar las dos reglas, ${tex.inline(String.raw`T(c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p) = c_1T(\mathbf{v}_1) + \cdots + c_pT(\mathbf{v}_p)`)}: una transformación lineal respeta toda combinación lineal. Los ingenieros llaman a esto el <b>principio de superposición</b>.</p>`,
    cam: cam('lin', 12, { az: 5, dy: 0.4 }), lit: 'lW', look: {}, scene: 'lin',
    fig: "A(u + v) = Au + Av",
  },
  {
    kicker: '2.2', title: "La matriz de una transformación lineal", sub: "sus columnas son las imágenes de e₁ y e₂",
    body: `
      <p class="lede">Todo vector es una combinación de los vectores unitarios, ${tex.inline(String.raw`\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2`)}, así que por linealidad ${tex.inline(String.raw`T(\mathbf{x}) = x_1T(\mathbf{e}_1) + x_2T(\mathbf{e}_2)`)}. Saber adónde van los vectores unitarios dice adónde va todo.</p>
      <p>Así, toda transformación lineal de ${tex.inline(String.raw`\mathbb{R}^n`)} a ${tex.inline(String.raw`\mathbb{R}^m`)} es una transformación matricial, dada por su <b>matriz estándar</b></p>
      <div class="eq">${tex(String.raw`A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \cdots & T(\mathbf{e}_n) \end{bmatrix}`)}</div>
      <p>Para hallar una matriz, pregunta dónde cae cada vector unitario y escribe las respuestas como columnas. Las cuatro de la figura:</p>
      <ul>
        ${M.GALLERY.map(({ name, A }) => `<li><b>${name}</b>: ${tex.inline(mt(A.map(r => r.map(x => +x.toFixed(3)))))}</li>`).join('')}
      </ul>
      <p>Las columnas de la rotación son ${tex.inline(String.raw`\langle \cos 60^\circ, \sin 60^\circ \rangle`)} y ${tex.inline(String.raw`\langle -\sin 60^\circ, \cos 60^\circ \rangle`)}, así que sus entradas exactas son ${tex.inline(String.raw`\tfrac12`)} y ${tex.inline(String.raw`\pm\tfrac{\sqrt3}{2}`)}.</p>
      <p>Una transformación es <b>uno a uno</b> (inyectiva) si no hay dos vectores con la misma imagen, lo cual para una matriz significa que sus columnas son linealmente independientes. Es <b>sobre</b> (suprayectiva) si todo vector de ${tex.inline(String.raw`\mathbb{R}^m`)} es una imagen, lo cual significa que sus columnas generan ${tex.inline(String.raw`\mathbb{R}^m`)}. La proyección no es ninguna de las dos: aplana el plano sobre el eje <i>x</i>, enviando ⟨1, 0⟩ y ⟨1, 1⟩ al mismo lugar y nada fuera del eje.</p>`,
    cam: cam('std', 15, { az: 3 }), lit: 'gshear', look: {}, scene: 'std',
    fig: "Cuatro matrices estándar, por sus columnas",
  },
  {
    kicker: '2.3', title: "Operaciones con matrices", sub: "multiplicar es hacer una cosa y luego la otra",
    body: `
      <p class="lede">Las matrices del mismo tamaño se suman entrada por entrada y se multiplican por escalares entrada por entrada. La operación interesante es el producto. Aplicar <i>B</i> y luego <i>A</i> envía <b>x</b> a ${tex.inline(String.raw`A(B\mathbf{x})`)}; la única matriz que hace ambas cosas es el <b>producto</b> <i>AB</i>, cuyas columnas son <i>A</i> por las columnas de <i>B</i>:</p>
      <div class="eq">${tex(String.raw`AB = \begin{bmatrix} A\mathbf{b}_1 & A\mathbf{b}_2 & \cdots & A\mathbf{b}_p \end{bmatrix}`)}</div>
      <p>Entrada por entrada, esta es la <b>regla renglón-columna</b>: la entrada (<i>i</i>, <i>j</i>) de <i>AB</i> es el producto punto del renglón <i>i</i> de <i>A</i> con la columna <i>j</i> de <i>B</i>. <i>AB</i> existe cuando <i>A</i> tiene tantas columnas como renglones tiene <i>B</i>: una matriz de <i>m</i> × <i>n</i> por una de <i>n</i> × <i>p</i> da una de <i>m</i> × <i>p</i>.</p>
      <p>El orden importa. Sea <i>A</i> la que gira el plano 90° y <i>B</i> la que lo deforma por corte:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.PA)},\ B = ${mt(M.PB)}, \quad AB = ${mt(M.PAB)},\ BA = ${mt(M.PBA)}`)}</div>
      <p>Deformar y luego girar (<i>AB</i>, a la izquierda) y girar y luego deformar (<i>BA</i>, a la derecha) dejan la bandera en lugares distintos. En general ${tex.inline(String.raw`AB \ne BA`)}, y ${tex.inline(String.raw`AB = AC`)} no significa ${tex.inline(String.raw`B = C`)}. Lo que sí se cumple: ${tex.inline(String.raw`A(BC) = (AB)C`)}, ${tex.inline(String.raw`A(B + C) = AB + AC`)}, y la identidad <i>I</i> no cambia nada.</p>
      <p>La <b>transpuesta</b> ${tex.inline(String.raw`A^T`)} intercambia renglones y columnas, e invierte los productos: ${tex.inline(String.raw`(AB)^T = B^TA^T`)}. Las potencias son productos repetidos: ${tex.inline(String.raw`A^k = A \cdots A`)}.</p>`,
    cam: cam('prod', 14, { az: 0, dy: 0.4 }), lit: 'pAB', look: {}, scene: 'prod',
    fig: "AB y BA: los mismos dos movimientos, en dos órdenes",
  },
  {
    kicker: '2.4', title: "La inversa de una matriz", sub: "deshacer una transformación",
    body: `
      <p class="lede">Una matriz cuadrada <i>A</i> es <b>invertible</b> cuando alguna matriz ${tex.inline('A^{-1}')} la deshace: ${tex.inline(String.raw`A^{-1}A = AA^{-1} = I`)}. Entonces ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} tiene exactamente una solución para cada <b>b</b>, ${tex.inline(String.raw`\mathbf{x} = A^{-1}\mathbf{b}`)}.</p>
      <p>Para una matriz de 2 × 2 ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)} con ${tex.inline(String.raw`ad - bc \ne 0`)}, intercambia los elementos de la diagonal, cambia el signo de los demás y divide entre ${tex.inline("ad - bc")}. La matriz de la figura tiene ${tex.inline(`ad - bc = ${M.det(M.AI)}`)}:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.AI)}, \quad A^{-1} = ${mt(M.AII)}, \quad A^{-1}${cv(M.IB)} = ${cv(M.IX)}`)}</div>
      <p>En la figura <i>A</i> lleva la bandera, y el punto <b>x</b> = ${vec(M.IX)} a <b>b</b> = ${vec(M.IB)}; luego ${tex.inline('A^{-1}')} los regresa a ambos a su lugar.</p>
      <p>Para matrices más grandes, reduce por renglones <i>A</i> junto a <i>I</i>: si <i>A</i> se reduce a <i>I</i>, los mismos pasos convierten <i>I</i> en ${tex.inline('A^{-1}')}, y si no, <i>A</i> no tiene inversa.</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rrr|rrr} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array}\right] \to \left[\begin{array}{rrr|rrr} 1 & 0 & 0 & \frac12 & -\frac12 & \frac12 \\ 0 & 1 & 0 & -\frac12 & \frac12 & \frac12 \\ 0 & 0 & 1 & \frac12 & \frac12 & -\frac12 \end{array}\right]`)}</div>
      <p>Las inversas invierten los productos, como al quitarse los calcetines y los zapatos: ${tex.inline(String.raw`(AB)^{-1} = B^{-1}A^{-1}`)}. También ${tex.inline(String.raw`(A^{-1})^{-1} = A`)} y ${tex.inline(String.raw`(A^T)^{-1} = (A^{-1})^T`)}.</p>`,
    cam: cam('inv', 12, { az: -5, dy: 0.5 }), lit: 'nSolve', look: {}, scene: 'inv',
    fig: "A, y luego A⁻¹ la regresa a su lugar",
  },
  {
    kicker: '2.5', title: "El teorema de la matriz invertible", sub: "muchas preguntas, una sola respuesta",
    body: `
      <p class="lede">Para una matriz cuadrada <i>A</i> de <i>n</i> × <i>n</i>, las siguientes afirmaciones son <b>todas verdaderas o todas falsas</b>:</p>
      <ul>
        <li><i>A</i> es invertible.</li>
        <li><i>A</i> se reduce por renglones a <i>I</i>; tiene <i>n</i> pivotes.</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} tiene solo la solución trivial; las columnas son linealmente independientes; ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} es uno a uno.</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} tiene solución para todo <b>b</b>; las columnas generan ${tex.inline(String.raw`\mathbb{R}^n`)}; ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} es sobre.</li>
        <li>${tex.inline('A^T')} es invertible; ${tex.inline(String.raw`\det A \ne 0`)} (capítulo 3).</li>
      </ul>
      <p>Así, para matrices cuadradas, uno a uno y sobre van juntos. La figura muestra cómo se ve el fallo. ${tex.inline(String.raw`S = ${mt(M.SG)}`)} tiene sus columnas sobre una recta, pues ${tex.inline(String.raw`${cv([2, 1])} = 2${cv([1, 0.5])}`)}. Aplasta todo el plano sobre esa recta (azul): toda salida es un múltiplo de ⟨2, 1⟩, así que ${tex.inline(String.raw`S\mathbf{x} = \mathbf{b}`)} no tiene solución para ninguna <b>b</b> fuera de ella.</p>
      <p>Y no es uno a uno: todo múltiplo de ${vec(M.SG_NULL)} (rojo) cae en <b>0</b>, pues ${tex.inline(String.raw`S${cv(M.SG_NULL)} = ${cv(M.app(M.SG, M.SG_NULL))}`)}. Rectas enteras de puntos se colapsan en puntos únicos. Nada puede volver a desplegar el plano: <i>S</i> no tiene inversa.</p>`,
    cam: cam('imt', 12.5, { az: 4, dy: 0.2 }), lit: 'sNull', look: {}, scene: 'imt',
    fig: "Una matriz singular aplana el plano",
  },
  {
    kicker: '2.6', title: "La factorización LU", sub: "la eliminación, guardada para reutilizarla",
    body: `
      <p class="lede">La reducción por renglones sin intercambios escribe <i>A</i> como <i>LU</i>: <i>U</i> es la forma escalonada, triangular superior, y <i>L</i> es triangular inferior con 1 en su diagonal, y guarda los multiplicadores que usó la eliminación.</p>
      <div class="eq">${tex(String.raw`${mt(M.LA)} = ${mt(M.LL)}${mt(M.LUu)}`)}</div>
      <p>Aquí la eliminación restó ${M.LL[1][0]} × el renglón 1 del renglón 2, y ese ${M.LL[1][0]} está en <i>L</i>. Como transformaciones, <i>A</i> = <i>LU</i> significa que <i>U</i> actúa primero (un estiramiento y un corte a lo largo del eje <i>x</i>), y luego <i>L</i> (un corte a lo largo del eje <i>y</i>), como muestra la figura.</p>
      <p>Para resolver ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} con ${tex.inline(String.raw`\mathbf{b} = ${cv(M.LB)}`)}, resuelve dos sistemas triangulares, cada uno por sustitución:</p>
      <div class="eq">${tex(String.raw`L\mathbf{y} = \mathbf{b} \Rightarrow \mathbf{y} = ${cv(M.LY)}, \qquad U\mathbf{x} = \mathbf{y} \Rightarrow \mathbf{x} = ${cv(M.LX)}`)}</div>
      <p>Comprobación: ${tex.inline(String.raw`${mt(M.LA)}${cv(M.LX)} = ${cv(M.app(M.LA, M.LX))}`)}. ¿Para qué molestarse? Factorizar una matriz de <i>n</i> × <i>n</i> cuesta unas ${tex.inline(String.raw`\tfrac23 n^3`)} operaciones aritméticas, una sola vez; cada nueva <b>b</b> cuesta entonces solo unas ${tex.inline('2n^2')}. El software de ingeniería que resuelve el mismo sistema para miles de lados derechos (cargas sobre un puente, entradas de un circuito) factoriza una vez y reutiliza <i>L</i> y <i>U</i>.</p>`,
    cam: cam('lu', 13, { az: 5, dy: 0.9 }), lit: 'uPaper', look: {}, scene: 'lu',
    fig: "Primero U, luego L: juntas son A",
  },
  {
    kicker: '2.7', title: "Matrices en los gráficos por computadora", sub: "una coordenada más, y los movimientos se vuelven productos",
    body: `
      <p class="lede">Una matriz de 2 × 2 puede girar, reflejar, deformar por corte y estirar, pero nunca trasladar: siempre deja fijo el origen. Los gráficos también necesitan traslaciones, así que dan a cada punto una tercera coordenada, 1. En estas <b>coordenadas homogéneas</b> (<i>x</i>, <i>y</i>) es ${tex.inline(String.raw`(x, y, 1)`)}, y una traslación de (<i>h</i>, <i>k</i>) es una matriz:</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & h \\ 0 & 1 & k \\ 0 & 0 & 1 \end{bmatrix}${"\\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}"} = ${"\\begin{bmatrix} x + h \\\\ y + k \\\\ 1 \\end{bmatrix}"}`)}</div>
      <p>Ahora todo movimiento es una matriz de 3 × 3, y una secuencia de movimientos es un solo producto. Para girar la bandera ${M.HDEG}° alrededor del punto (${M.HC.join(', ')}) en vez del origen: traslada (${M.HC.join(', ')}) al origen, gira y traslada de regreso. Leyendo de derecha a izquierda,</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & ${M.HC[0]} \\ 0 & 1 & ${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & -${M.HC[0]} \\ 0 & 1 & -${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix} = ${mt(H)}`)}</div>
      <p>Comprueba una esquina: la esquina de la bandera en (3, 1) va a ${tex.inline(String.raw`${mt(H)}${"\\begin{bmatrix} 3 \\\\ 1 \\\\ 1 \\end{bmatrix}"} = ${cv([...M.happ(M.H90, [3, 1]).map(v => +v.toFixed(9)), 1])}`)}, un cuarto de vuelta alrededor de (2, 1).</p>
      <p>Los gráficos en 3D usan matrices de 4 × 4 del mismo modo, con una cuarta coordenada; los chips gráficos multiplican millones de puntos por ellas en cada cuadro. Las figuras de este libro se dibujan así.</p>`,
    cam: cam('homog', 12, { az: -5, dy: 0.5 }), lit: 'hFlag', look: {}, scene: 'homog',
    fig: "Un giro alrededor de un punto, como un solo producto de 3 × 3",
  },
];

const mstr = A => `[[${A.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const cur = (k, s, f) => mstr(f(P(k, s)));
export const PLATES = {
  oPaper: { text: "El papel cuadriculado, transformado por la matriz del momento. Las rectas siguen siendo rectas, paralelas y igualmente espaciadas; el origen no se mueve.", facts: s => [['matrix', cur('open', s, u => M.chain(u, M.OPEN))]] },
  oPaperCols: { text: "Las imágenes de e₁ (rojo) y e₂ (azul): la primera y la segunda columna de la matriz.", facts: s => { const A = M.chain(P('open', s), M.OPEN); return [["columna 1", vec([A[0][0], A[1][0]].map(v => +v.toFixed(2)))], ["columna 2", vec([A[0][1], A[1][1]].map(v => +v.toFixed(2)))]]; } },
  lGrid: { text: "La cuadrícula transformada por A = [[2, −1], [1, 1]], que crece desde I y regresa.", facts: s => [["matriz actual", cur('lin', s, u => M.lerpM(M.I2, M.AL, M.hold(u)))]] },
  lGhost: { text: "u = ⟨1, 1⟩, v = ⟨1, −1⟩ y u + v = ⟨2, 0⟩ antes de que actúe A.", facts: () => [['u', vec(M.LU_)], ['v', vec(M.LV)], ["u + v", vec(M.LW)]] },
  lU: { text: "La imagen de u: A⟨1, 1⟩ = ⟨2 − 1, 1 + 1⟩.", facts: () => [["Au", vec(M.AU)]] },
  lV: { text: "La imagen de v: A⟨1, −1⟩ = ⟨2 + 1, 1 − 1⟩.", facts: () => [["Av", vec(M.AV)]] },
  lW: { text: "La imagen de u + v. Es la diagonal del paralelogramo sobre Au y Av: A(u + v) = Au + Av.", facts: () => [['A(u + v)', vec(M.AW)], ["Au + Av", vec(M.add(M.AU, M.AV))]] },
  ...Object.fromEntries(M.GALLERY.flatMap(({ key, name, A }) => [[`g${key}`, { text: `${name}. Its columns are where e₁ and e₂ land.`, facts: () => [['matrix', mstr(A)], ['det', g(M.det(A), 3)]] }],
    [`g${key}Cols`, { text: "T(e₁) en rojo y T(e₂) en azul: léelos como las columnas.", facts: () => [['T(e₁)', vec([A[0][0], A[1][0]].map(v => +v.toFixed(3)))], ['T(e₂)', vec([A[0][1], A[1][1]].map(v => +v.toFixed(3)))]] }]])),
  pAB: { text: "AB: primero el corte (B), luego el giro (A). Un producto se lee de derecha a izquierda.", facts: () => [['AB', mstr(M.PAB)]] },
  pABCols: { text: "Las columnas del producto hasta ahora.", facts: s => { const A = M.prodAt(P('prod', s), M.PB, M.PA); return [["matriz actual", mstr(A)]]; } },
  pBA: { text: "BA: primero el giro (A), luego el corte (B). Una matriz distinta, y por tanto un lugar distinto.", facts: () => [['BA', mstr(M.PBA)]] },
  pBACols: { text: "Las columnas del producto hasta ahora.", facts: s => [["matriz actual", mstr(M.prodAt(P('prod', s), M.PA, M.PB))]] },
  nPaper: { text: "El papel bajo A = [[2, 1], [1, 1]], y luego bajo A⁻¹ = [[1, −1], [−1, 2]], que lo regresa.", facts: s => [["matriz actual", cur('inv', s, M.invAt)], ["det A", g(M.det(M.AI))]] },
  nPaperCols: { text: "Las columnas de la matriz del momento.", facts: s => [["matriz actual", cur('inv', s, M.invAt)]] },
  nSolve: { text: "x = ⟨1, 1⟩ es el único vector con Ax = b = ⟨3, 2⟩; A⁻¹ lo encuentra a partir de b.", facts: () => [['b', vec(M.IB)], ['A⁻¹b', vec(M.IX)]] },
  sDots: { text: "Una red de 5 × 5 puntos, transformada por S = [[1, 2], [½, 1]]. Todos caen sobre la recta que pasa por ⟨2, 1⟩.", facts: s => [["matriz actual", cur('imt', s, M.imtAt)], ["det actual", g(M.det(M.imtAt(P('imt', s))), 3)]] },
  sNull: { text: "Los múltiplos de ⟨−2, 1⟩. S envía cada uno de ellos a 0: ⟨−2 + 2, −1 + 1⟩.", facts: () => [["S⟨−2, 1⟩", vec(M.app(M.SG, M.SG_NULL))]] },
  sCol: { text: "La recta de múltiplos de ⟨2, 1⟩, donde cae toda salida de S. Los vectores fuera de ella nunca se alcanzan.", facts: () => [["S⟨1, 0⟩", vec(M.app(M.SG, [1, 0]))], ["S⟨0, 1⟩", vec(M.app(M.SG, [0, 1]))]] },
  uPaper: { text: "El papel a través de U y luego L. Su producto es A = [[2, 1], [4, 5]].", facts: s => [["matriz actual", cur('lu', s, M.luAt)]] },
  uPaperCols: { text: "Las columnas de la matriz del momento; al final, las columnas de A, ⟨2, 4⟩ y ⟨1, 5⟩.", facts: s => [["matriz actual", cur('lu', s, M.luAt)]] },
  hFlag: { text: "La bandera, girada alrededor de (2, 1) por la única matriz de 3 × 3 T(2, 1) R T(−2, −1).", facts: s => [['angle', `${g(M.homogDeg(P('homog', s)), 1)}°`]] },
  hPivot: { text: "El punto alrededor del cual se gira. Se queda donde está: trasladado a 0, girado (0 sigue siendo 0) y trasladado de regreso.", facts: () => [['pivot', '(2, 1)']] },
  hOrigin: { text: "El origen. Una matriz de 2 × 2 solo puede girar alrededor de él; las coordenadas homogéneas giran alrededor de cualquier punto.", facts: () => [["(0, 0) va a", `(${M.happ(M.H90, [0, 0]).map(v => g(v)).join(', ')})`]] },
};
