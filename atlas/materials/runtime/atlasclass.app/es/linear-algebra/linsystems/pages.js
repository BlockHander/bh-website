// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d) || 0);                                              // a number inside LaTeX
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const NL = String.raw` \\ `;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const aug = A => String.raw`\left[\begin{array}{rr|r} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{array}\right]`;
// the camera: aimed at a page's sheet (dx, dy from its center), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Ecuaciones lineales", sub: "rectas, planos y dónde se cortan",
    body: `
      <p class="lede">Una ecuación lineal suma sus incógnitas, cada una multiplicada por un número, e iguala el total a un número: ${tex.inline(String.raw`2x_1 - x_2 + 5x_3 = 7`)}. Sin cuadrados, sin productos de incógnitas, sin raíces cuadradas. Un <b>sistema</b> es un conjunto de varias de ellas que deben cumplirse a la vez.</p>
      <p>Cada ecuación con tres incógnitas es un plano en el espacio. La figura muestra tres:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1 + x_2 + x_3 &= ${M.B3[0]} \\ x_1 - x_2 + 2x_3 &= ${M.B3[1]} \\ 2x_1 + x_2 - x_3 &= ${M.B3[2]} \end{aligned}`)}</div>
      <p>Al cambiar los lados derechos, los planos se deslizan sin girar, y el punto donde se cortan los tres se mueve con ellos. Cuando los planos se detienen donde los ponen las ecuaciones, se cortan exactamente en un punto, ${tex.inline(String.raw`(${M.X3.map(x => n(x)).join(', ')})`)}: comprueba que cumple las tres.</p>
      <p>El álgebra lineal es el estudio de estos sistemas, y de los vectores y las matrices que los describen. Está por debajo de los gráficos por computadora, el ajuste de datos, los motores de búsqueda, el aprendizaje automático, los circuitos y la mecánica cuántica, porque muchísimos problemas son lineales o se resuelven aproximándolos con algo lineal.</p>`,
    cam: cam('open', 13, { az: -28, el: 18, dy: 0.6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "Tres planos, un punto",
  },
  {
    kicker: '1.1', title: "Sistemas de ecuaciones lineales", sub: "una solución, ninguna o infinitas",
    body: `
      <p class="lede">Una <b>solución</b> de un sistema es una lista de números que hace verdadera cada ecuación a la vez. El <b>conjunto solución</b> es el de todas ellas. Dos sistemas son <b>equivalentes</b> cuando tienen el mismo conjunto solución.</p>
      <p>Con dos incógnitas, cada ecuación es una recta, y una solución es un punto que está en todas las rectas. Dos rectas solo pueden cortarse de tres maneras, que la figura muestra de izquierda a derecha:</p>
      <ul>
        <li><b>Una vez.</b> ${tex.inline("x + y = 3")} y ${tex.inline("x - y = 1")} se cruzan en ${tex.inline(String.raw`(${M.CASE_X.join(', ')})`)}: exactamente una solución.</li>
        <li><b>Nunca.</b> ${tex.inline("x + y = 3")} y ${tex.inline("x + y = 1")} son paralelas. Ningún punto tiene suma 3 y suma 1 a la vez: no hay solución. El sistema es <b>inconsistente</b>.</li>
        <li><b>En todas partes.</b> ${tex.inline("2x + 2y = 6")} es la primera ecuación multiplicada por 2, la misma recta. Todo punto de ella es una solución: infinitas.</li>
      </ul>
      <p>El punto gris recorre la primera recta. Resuelve el sistema solo donde también está sobre la azul.</p>
      <p>Los mismos tres resultados valen para cualquier número de ecuaciones e incógnitas. Un sistema lineal tiene <b>ninguna solución, exactamente una o infinitas</b>; nunca exactamente dos. Si tuviera dos, todo punto de la recta que pasa por ellas también sería una solución.</p>`,
    cam: cam('cases', 22, { az: 4 }), lit: 'c0Sol', look: {}, scene: 'cases',
    fig: "Dos rectas se cortan una vez, nunca o en todas partes",
  },
  {
    kicker: '1.2', title: "Reducción por renglones y formas escalonadas", sub: "simplificar las ecuaciones, conservar las soluciones",
    body: `
      <p class="lede">Un sistema se guarda como su <b>matriz aumentada</b>: los coeficientes, luego una barra y luego los lados derechos. Tres <b>operaciones elementales con renglones</b> la convierten en un sistema equivalente: reemplazar un renglón por él mismo más un múltiplo de otro (<b>reemplazo</b>), intercambiar dos renglones (<b>intercambio</b>) y multiplicar un renglón por un número distinto de cero (<b>escalamiento</b>).</p>
      <p>Cada una es reversible y conserva todas las soluciones, así que se pueden usar libremente para simplificar. Toma ${tex.inline("x + 2y = 5")}, ${tex.inline("3x - y = 1")}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} &${aug(M.AUG)} \\ \xrightarrow{R_2 - 3R_1} &${aug(M.STEP1)} \\ \xrightarrow{-\frac{1}{7}R_2} &${aug(M.STEP2)} \\ \xrightarrow{R_1 - 2R_2} &${aug(M.STEP3)} \end{aligned}`)}</div>
      <p>La última matriz dice ${tex.inline(String.raw`x = ${n(M.ROWX[0])},\ y = ${n(M.ROWX[1])}`)}. En la figura cada operación gira una recta, pero siempre alrededor del mismo punto (1, 2): el nuevo renglón es una combinación de renglones que (1, 2) ya cumple.</p>
      <p>Una matriz está en <b>forma escalonada</b> cuando los renglones de solo ceros, si los hay, están al final y la primera entrada distinta de cero de cada renglón (su <b>pivote</b>) queda a la derecha del pivote del renglón de arriba. En la <b>forma escalonada reducida</b> cada pivote es 1 y es la única entrada distinta de cero de su columna. Toda matriz se reduce por renglones a una única forma escalonada reducida.</p>
      <p>Las columnas con pivote pertenecen a las <b>variables básicas</b>; las demás son <b>variables libres</b>, que pueden tomar cualquier valor. Un sistema es consistente exactamente cuando ningún renglón se reduce a ${tex.inline(String.raw`[\,0 \ \cdots \ 0 \mid c\,]`)} con ${tex.inline(String.raw`c \ne 0`)}; entonces tiene una solución si no hay variables libres e infinitas si hay al menos una. Este procedimiento es la <b>eliminación gaussiana</b>, aunque los matemáticos chinos ya lo usaban, sobre tableros de cálculo, en los <i>Nueve capítulos sobre el arte matemático</i> hace unos dos mil años.</p>`,
    cam: cam('rows', 12.5, { az: -6, dy: 0.4 }), lit: 'rSol', look: {}, scene: 'rows',
    fig: "Las operaciones con renglones giran las rectas, no la solución",
  },
  {
    kicker: '1.3', title: "Ecuaciones vectoriales", sub: "el mismo sistema, leído por columnas",
    body: `
      <p class="lede">Un <b>vector</b> en ${tex.inline(String.raw`\mathbb{R}^n`)} es una lista de <i>n</i> números, escrita como columna. Los vectores se suman entrada por entrada y se multiplican por escalares entrada por entrada. Una <b>combinación lineal</b> de ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} es ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p`)} para algunos coeficientes ${tex.inline('c_i')}.</p>
      <p>El sistema de la página anterior pide coeficientes para sus columnas:</p>
      <div class="eq">${tex(String.raw`x_1${cv(M.A1)} + x_2${cv(M.A2)} = ${cv(M.BV)}`)}</div>
      <p>Leída por renglones, son otra vez las dos ecuaciones. Leída como vectores, pregunta: ¿cuánto de ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.A1)}`)} y cuánto de ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.A2)}`)} suman <b>b</b>? La figura coloca ${tex.inline(String.raw`x_1\mathbf{a}_1`)} y ${tex.inline(String.raw`x_2\mathbf{a}_2`)} punta con cola. Con los coeficientes de la reducción por renglones, ${tex.inline(String.raw`x_1 = ${n(M.W[0])}`)} y ${tex.inline(String.raw`x_2 = ${n(M.W[1])}`)}, llegan exactamente a <b>b</b>:</p>
      <div class="eq">${tex(String.raw`${n(M.W[0])}${cv(M.A1)} + ${n(M.W[1])}${cv(M.A2)} = ${cv(M.add(M.A1, M.scale(2, M.A2)))}`)}</div>
      <p>Dos imágenes de un mismo problema: la <b>imagen por renglones</b> (rectas que se cruzan) y la <b>imagen por columnas</b> (flechas que se combinan). Una ecuación vectorial ${tex.inline(String.raw`x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n = \mathbf{b}`)} tiene las mismas soluciones que el sistema cuya matriz aumentada es ${tex.inline(String.raw`[\,\mathbf{a}_1 \ \cdots \ \mathbf{a}_n \mid \mathbf{b}\,]`)}.</p>`,
    cam: cam('cols', 12.5, { az: 6, dy: 0.3 }), lit: 'vX1', look: {}, scene: 'cols',
    fig: "x₁a₁ + x₂a₂ = b, punta con cola",
  },
  {
    kicker: '1.4', title: "La ecuación matricial Ax = b", sub: "y el conjunto generado por las columnas",
    body: `
      <p class="lede">El producto de una matriz <i>A</i> con columnas ${tex.inline(String.raw`\mathbf{a}_1, \dots, \mathbf{a}_n`)} y un vector <b>x</b> en ${tex.inline(String.raw`\mathbb{R}^n`)} es la combinación de las columnas con las entradas de <b>x</b> como coeficientes: ${tex.inline(String.raw`A\mathbf{x} = x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n`)}. Así, un sistema, una ecuación vectorial y la <b>ecuación matricial</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} son tres maneras de escribir un mismo problema.</p>
      <p>El <b>conjunto generado</b> (span) por un conjunto de vectores es el de todas sus combinaciones lineales. ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} tiene solución exactamente cuando <b>b</b> está en el conjunto generado por las columnas de <i>A</i>.</p>
      <p>En la figura, ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.S1)}`)} y ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.S2)}`)} generan un plano que pasa por el origen, el plano ${tex.inline("x_3 = x_1 + x_2")}. La flecha roja es una combinación cuyos coeficientes varían; nunca sale del plano. El vector ${tex.inline(String.raw`${cv(M.BIN)} = \mathbf{a}_1 + \mathbf{a}_2`)} está en él. El vector ${tex.inline(cv(M.BOUT))} no, pues ${tex.inline(`${M.BOUT[0]} + ${M.BOUT[1]} \\ne ${M.BOUT[2]}`)}, y la reducción por renglones también lo dice:</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{array}\right] \xrightarrow{R_3 - R_1 - R_2} \left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & ${n(M.offBy(M.BOUT))} \end{array}\right]`)}</div>
      <p>El último renglón dice ${tex.inline(`0 = ${n(M.offBy(M.BOUT))}`)}: no hay solución. Para una matriz de <i>m</i> × <i>n</i>, las siguientes afirmaciones son todas verdaderas o todas falsas: ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} tiene solución para todo <b>b</b>; las columnas generan ${tex.inline(String.raw`\mathbb{R}^m`)}; <i>A</i> tiene un pivote en cada renglón. Dos columnas nunca pueden generar ${tex.inline(String.raw`\mathbb{R}^3`)}: dan a lo más dos pivotes para tres renglones.</p>`,
    cam: cam('span', 11.5, { az: -32, el: 20, dy: 0.2 }), lit: 'sComb', look: {}, scene: 'span',
    fig: "Dos vectores generan un plano en R³",
  },
  {
    kicker: '1.5', title: "Conjuntos solución de sistemas lineales", sub: "una solución particular más las homogéneas",
    body: `
      <p class="lede">Un sistema ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} es <b>homogéneo</b>. Siempre tiene la <b>solución trivial</b> ${tex.inline(String.raw`\mathbf{x} = \mathbf{0}`)}, y tiene otras exactamente cuando tiene una variable libre.</p>
      <p>Toma la ecuación única ${tex.inline("x_1 + 2x_2 = 0")}. Sea ${tex.inline("x_2 = t")} libre; entonces ${tex.inline("x_1 = -2t")}, y toda solución es</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = t${cv(M.NULLV)}`)}</div>
      <p>Esta es la <b>forma vectorial paramétrica</b>: una recta que pasa por el origen, azul en la figura. Ahora cambia el lado derecho a ${M.EQ[2]}: ${tex.inline(`x_1 + 2x_2 = ${M.EQ[2]}`)}. Una solución es ${tex.inline(String.raw`\mathbf{p} = ${cv(M.PART)}`)}, pues ${tex.inline(`${M.PART[0]} + 2(${M.PART[1]}) = ${M.EQ[2]}`)}. Todas ellas son</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = \mathbf{p} + t\mathbf{v} = ${cv(M.PART)} + t${cv(M.NULLV)}`)}</div>
      <p>la recta roja: la azul trasladada por <b>p</b>. La figura mueve <i>t</i>: la flecha azul ${tex.inline(String.raw`t\mathbf{v}`)} es una solución homogénea, y la misma flecha desde la punta de <b>p</b> termina sobre la recta roja.</p>
      <p>Esto es cierto en todo sistema consistente: <b>las soluciones de</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} <b>son una solución particular más toda solución de</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)}. La razón cabe en una línea: si ${tex.inline(String.raw`A\mathbf{p} = \mathbf{b}`)} y ${tex.inline(String.raw`A\mathbf{v} = \mathbf{0}`)}, entonces ${tex.inline(String.raw`A(\mathbf{p} + \mathbf{v}) = \mathbf{b} + \mathbf{0} = \mathbf{b}`)}.</p>`,
    cam: cam('sols', 14.5, { az: 5, dy: 0.2 }), lit: 'xT', look: {}, scene: 'sols',
    fig: "x = p + tv, junto a x = tv",
  },
  {
    kicker: '1.6', title: "Independencia lineal", sub: "cuando ningún vector sobra",
    body: `
      <p class="lede">Los vectores ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} son <b>linealmente independientes</b> si los únicos coeficientes que hacen ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p = \mathbf{0}`)} son todos cero. Si algunos coeficientes, no todos cero, hacen que la suma sea cero, los vectores son <b>linealmente dependientes</b>, y esa ecuación es una <b>relación de dependencia</b>.</p>
      <p>Toma ${tex.inline(String.raw`\mathbf{v}_1 = ${cv(M.V1)},\ \mathbf{v}_2 = ${cv(M.V2)},\ \mathbf{v}_3 = ${cv(M.V3)}`)}. Como ${tex.inline(String.raw`\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2`)},</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}`)}</div>
      <p>En la figura los tres vectores ponderados, colocados punta con cola, cierran un lazo y terminan donde empezaron. Así se ve la dependencia: uno de los vectores es combinación de los otros y no aporta nada a su conjunto generado. Aquí ${tex.inline(String.raw`\mathbf{v}_1`)} y ${tex.inline(String.raw`\mathbf{v}_2`)} solos ya generan todo ${tex.inline(String.raw`\mathbb{R}^2`)}.</p>
      <p>Comprobarlo es reducir por renglones: las columnas de <i>A</i> son independientes exactamente cuando ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} tiene solo la solución trivial, que es exactamente cuando cada columna tiene un pivote. Algunos atajos:</p>
      <ul>
        <li>Dos vectores son dependientes exactamente cuando uno es múltiplo del otro.</li>
        <li>Todo conjunto que contiene a <b>0</b> es dependiente.</li>
        <li>Más vectores que entradas siempre es dependiente: <i>p</i> vectores en ${tex.inline(String.raw`\mathbb{R}^n`)} con ${tex.inline("p > n")} no pueden tener todos un pivote, pues solo hay <i>n</i> renglones. Tres vectores en ${tex.inline(String.raw`\mathbb{R}^2`)}, como estos, son dependientes antes de hacer cualquier cuenta.</li>
      </ul>`,
    cam: cam('indep', 11.5, { az: -6, dy: 0.3 }), lit: 'iL3', look: {}, scene: 'indep',
    fig: "Una relación de dependencia, que cierra un lazo",
  },
];

const sol = s => M.solve(M.P3, M.openB(P('open', s)));
const at = v => `(${v.map(x => g(x, 2)).join(', ')})`;
export const PLATES = {
  // opener
  oPlane0: { text: "x₁ + x₂ + x₃ = 6: todo punto cuyas coordenadas suman 6. Su normal, ⟨1, 1, 1⟩, es el renglón de coeficientes.", facts: () => [['normal', '⟨1, 1, 1⟩'], ["lado derecho", `${M.B3[0]}`]] },
  oPlane1: { text: "x₁ − x₂ + 2x₃ = 5. Cambiar el lado derecho desliza el plano a lo largo de su normal ⟨1, −1, 2⟩ sin girarlo.", facts: s => [['normal', '⟨1, −1, 2⟩'], ["lado derecho actual", g(M.openB(P('open', s))[1], 2)]] },
  oPlane2: { text: "2x₁ + x₂ − x₃ = 1, el tercer plano. Cualesquiera dos de los planos se cortan en una recta; el tercer plano corta esa recta en un punto.", facts: s => [['normal', '⟨2, 1, −1⟩'], ["lado derecho actual", g(M.openB(P('open', s))[2], 2)]] },
  oPoint: { text: "El único punto que está en los tres planos. Como la normal de ningún plano es combinación de las otras dos, siempre hay exactamente uno, sin importar cómo se deslicen los planos.", facts: s => [["(x₁, x₂, x₃)", at(sol(s))], ["en reposo", '(1, 2, 3)']] },
  // 1.1
  c0L1: { text: "x + y = 3: todos los puntos cuyas coordenadas suman 3.", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c0L2: { text: "x − y = 1, de pendiente 1. Pendientes distintas: las rectas se cruzan exactamente una vez.", facts: () => [['slope', '1'], ['y-intercept', '−1']] },
  c0Sol: { text: "El único punto que está en ambas rectas: 2 + 1 = 3 y 2 − 1 = 1.", facts: () => [["(x, y)", '(2, 1)']] },
  c0Ride: { text: "Un punto que se mueve sobre x + y = 3. Resuelve el sistema solo en (2, 1).", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["x − y", g(2 * x - 3, 2)]]; } },
  c1L1: { text: "x + y = 3.", facts: () => [['slope', '−1']] },
  c1L2: { text: "x + y = 1: la misma pendiente, otra ordenada al origen. Las rectas paralelas nunca se cortan.", facts: () => [['slope', '−1'], ['y-intercept', '1']] },
  c1Ride: { text: "Todo punto de la primera recta tiene x + y = 3, nunca 1: el sistema es inconsistente.", facts: s => { const x = M.rideX(P('cases', s)); return [["x + y", '3'], ['needed', '1']]; } },
  c2L1: { text: "x + y = 3.", facts: () => [['slope', '−1']] },
  c2L2: { text: "2x + 2y = 6 es x + y = 3 multiplicada por 2: los mismos puntos, la misma recta.", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c2Ride: { text: "Todo punto de la recta resuelve ambas ecuaciones: infinitas soluciones, una para cada x.", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["2x + 2y", '6']]; } },
  // 1.2
  rR1: { text: "Renglón 1. El último paso le resta 2 × el renglón 2, y queda x = 1: una recta vertical.", facts: s => [['row', `[${M.rowsAt(P('rows', s))[0].map(x => g(x, 2)).join(', ')}]`]] },
  rR2: { text: "Renglón 2. Restarle 3 × el renglón 1 elimina x, y queda −7y = −14: una recta horizontal, y = 2.", facts: s => [['row', `[${M.rowsAt(P('rows', s))[1].map(x => g(x, 2)).join(', ')}]`], ['step', M.rowStage(P('rows', s))]] },
  rSol: { text: "La solución. Cada operación con renglones reemplaza un renglón por una combinación de renglones, y toda combinación de ecuaciones que (1, 2) cumple, la cumple (1, 2).", facts: () => [['x', '1'], ['y', '2']] },
  // 1.3
  vCols: { text: "Las columnas de la matriz de coeficientes, a₁ = ⟨1, 3⟩ y a₂ = ⟨2, −1⟩: los coeficientes de x y los coeficientes de y.", facts: () => [['a₁', vec(M.A1)], ['a₂', vec(M.A2)]] },
  vX1: { text: "x₁ copias de a₁. Al crecer x₁ se avanza a lo largo de la recta que pasa por a₁.", facts: s => [['x₁', g(M.wts(P('cols', s))[0], 2)], ['x₁a₁', vec(M.scale(M.wts(P('cols', s))[0], M.A1).map(v => +v.toFixed(2)))]] },
  vX2: { text: "x₂ copias de a₂, empezando donde termina x₁a₁. Las dos juntas llegan a b cuando x₁ = 1 y x₂ = 2.", facts: s => [['x₂', g(M.wts(P('cols', s))[1], 2)], ['x₂a₂', vec(M.scale(M.wts(P('cols', s))[1], M.A2).map(v => +v.toFixed(2)))]] },
  vB: { text: "El lado derecho como vector, b = ⟨5, 1⟩.", facts: () => [["1·a₁ + 2·a₂", vec(M.add(M.A1, M.scale(2, M.A2)))]] },
  // 1.4
  sPlane: { text: "Toda combinación de a₁ y a₂. Cada punto tiene x₃ = x₁ + x₂, pues ambas columnas la cumplen. Pasa por el origen (ambos coeficientes 0).", facts: () => [['equation', "x₃ = x₁ + x₂"], ['dimension', '2']] },
  sVecs: { text: "Las dos columnas. Ninguna es múltiplo de la otra, así que juntas generan un plano, no solo una recta.", facts: () => [['a₁', vec(M.S1)], ['a₂', vec(M.S2)]] },
  sComb: { text: "Una combinación s·a₁ + t·a₂ con s y t variables. Cambien como cambien los coeficientes, la punta se queda en el plano.", facts: s => { const [a, b] = M.comb(P('span', s)); return [['s', g(a, 2)], ['t', g(b, 2)], ['sum', vec(M.add(M.scale(a, M.S1), M.scale(b, M.S2)).map(v => +v.toFixed(2)))]]; } },
  sIn: { text: "⟨1, 1, 2⟩ = a₁ + a₂. Está en el conjunto generado, así que Ax = b tiene la solución x = ⟨1, 1⟩.", facts: () => [["x₁ + x₂", '2'], ['x₃', '2']] },
  sOut: { text: "⟨1, 1, 0⟩ está fuera del plano: justo encima de él el plano está a altura 2, donde está ⟨1, 1, 2⟩, y él está a 0. Ningún coeficiente lo alcanza.", facts: () => [["x₁ + x₂", '2'], ['x₃', '0']] },
  // 1.5
  xHom: { text: "Las soluciones de x₁ + 2x₂ = 0: la recta que pasa por el origen en la dirección v = ⟨−2, 1⟩.", facts: () => [['v', vec(M.NULLV)], ['through', '(0, 0)']] },
  xSol: { text: "Las soluciones de x₁ + 2x₂ = 4: la misma dirección, por p. Paralela a la recta homogénea, nunca pasa por el origen.", facts: s => [['x', at(M.solAt(M.tSol(P('sols', s))))], ["x₁ + 2x₂", '4']] },
  xP: { text: "Una solución particular, p = ⟨2, 1⟩. Cualquier otra serviría: ⟨4, 0⟩ da la misma recta.", facts: () => [['p', vec(M.PART)]] },
  xT: { text: "t·v, una solución de la ecuación homogénea, dibujada desde el origen y otra vez desde p.", facts: s => [['t', g(M.tSol(P('sols', s)), 2)], ['t·v', at(M.homAt(M.tSol(P('sols', s))))]] },
  // 1.6
  iVecs: { text: "Tres vectores en R². Solo dos entradas cada uno, así que a lo más dos pivotes: deben ser dependientes.", facts: () => [['v₁', vec(M.V1)], ['v₂', vec(M.V2)], ['v₃', vec(M.V3)]] },
  iL1: { text: "El primer tramo, con coeficiente 1 en v₁.", facts: () => [['weight', '1']] },
  iL2: { text: "El segundo tramo, con coeficiente 1 en v₂, desde la punta de v₁. Juntos llegan a ⟨3, 3⟩ = v₃.", facts: () => [['weight', '1'], ["hasta ahora", vec(M.V3)]] },
  iL3: { text: "El coeficiente −1 en v₃ regresa el camino al inicio: v₁ + v₂ − v₃ = 0, una relación de dependencia.", facts: () => [['weight', '−1'], ['total', '⟨0, 0⟩']] },
};
