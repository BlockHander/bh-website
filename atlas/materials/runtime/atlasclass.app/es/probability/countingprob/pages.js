// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const n0 = x => x.toLocaleString('en-US');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const H = M.HALF, P = M.PERM, S = M.STARS;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Espacios muestrales y conteo", sub: "la probabilidad como conteo",
    body: `
      <p class="lede">¿Cuántas personas deben estar en un salón para que sea más probable que no que dos de ellas cumplan años el mismo día? Con 365 días para repartir, la respuesta es solo ${H}.</p>
      <p>La curva de la figura es esa probabilidad, calculada exactamente para cada tamaño de salón de 1 a ${M.BDAY.max}. Pasa de 1/2 en <i>n</i> = ${H} (${f(M.pMatch(H), 4)}) y llega a 0.99 en <i>n</i> = ${M.N99}. El anillo es un año, y las bolas son un salón de ${H} personas en sus cumpleaños.</p>
      <p>La intuición falla porque la pregunta no es sobre una persona en particular. ${H} personas forman ${M.PAIRS(H)} pares, y cada par es una oportunidad de coincidencia.</p>
      <p>Este capítulo construye la probabilidad desde cero. Empieza con el <b>espacio muestral</b> y tres axiomas. Cuando los resultados son igualmente probables, la probabilidad se vuelve conteo, así que el resto del capítulo trata de contar bien: la regla de la multiplicación, permutaciones y combinaciones, inclusión–exclusión, y estrellas y barras.</p>
      <p>Esta materia es el núcleo de un primer curso universitario de probabilidad, el que toman, después de un año de cálculo, estudiantes de matemáticas, estadística, ingeniería, ciencias de la computación y economía.</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: -6, el: 5, dist: 46 }, lit: 'room', look: {}, scene: 'birthday',
    fig: "Dos personas, un cumpleaños",
  },
  {
    kicker: '1.1', title: "Espacios muestrales y axiomas", sub: "qué es la probabilidad, en tres reglas",
    body: `
      <p class="lede">El <b>espacio muestral</b> S de un experimento es el conjunto de todos sus resultados posibles. Un <b>evento</b> es un subconjunto de S. Una función de probabilidad P asigna a cada evento un número.</p>
      <p>Lanza una moneda tres veces. S tiene 2 × 2 × 2 = 8 resultados, de HHH a TTT. El evento A, “al menos dos caras”, es el subconjunto {HHH, HHT, HTH, THH}. El evento B, “el primer lanzamiento es cara”, es {HHH, HHT, HTH, HTT}.</p>
      <p>Como los eventos son conjuntos, el lenguaje de los conjuntos es el lenguaje de los eventos. A ∪ B (“A o B”) ocurre si al menos uno ocurre; A ∩ B (“A y B”) si ocurren ambos; A<sup>c</sup> si A no ocurre.</p>
      <p><b>Los axiomas.</b> En 1933, Andrey Kolmogorov mostró que toda la probabilidad se deduce de tres reglas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&1.\ \ P(A) \ge 0 \text{ for every event } A \\ &2.\ \ P(S) = 1 \\ &3.\ \ P(A_1 \cup A_2 \cup \cdots) = P(A_1) + P(A_2) + \cdots \\ &\qquad \text{if } A_1, A_2, \ldots \text{ are disjoint}\end{aligned}`)}</div>
      <p>Todo lo demás es consecuencia. A y A<sup>c</sup> son disjuntos y llenan S, así que P(A<sup>c</sup>) = 1 − P(A). Si A ⊆ B, entonces P(A) ≤ P(B). Al partir A ∪ B en piezas disjuntas se obtiene la <b>regla de la suma</b>:</p>
      <div class="eq">${tex(String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B) = \tfrac{${M.NA}}{8} + \tfrac{${M.NB}}{8} - \tfrac{${M.NAB}}{8} = \tfrac{${M.NAorB}}{8}`)}</div>
      <p>La intersección HHH, HHT, HTH se cuenta una vez en P(A) y otra en P(B), así que se resta una vez. En la figura, los ocho resultados están en sus regiones: ${M.NAorB} de ellos están en A o en B.</p>`,
    cam: { target: [ST.coins + 0.2, 3.3, 0], az: 0, el: 3, dist: 37 }, lit: 'eventA', look: {}, scene: 'coins',
    fig: "Ocho resultados",
  },
  {
    kicker: '1.2', title: "La definición ingenua y la regla de la multiplicación", sub: "cuando todos los resultados son igualmente probables",
    body: `
      <p class="lede">Si S es finito y todos los resultados son igualmente probables, la probabilidad de un evento es la fracción de resultados que contiene:</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{|A|}{|S|} = \frac{\text{outcomes in } A}{\text{outcomes in } S}`)}</div>
      <p>Esta es la <b>definición ingenua</b>. Así empezó la probabilidad: en 1654, Blaise Pascal y Pierre de Fermat resolvieron preguntas de apostadores contando resultados igualmente probables. Necesita simetría, así que falla para una moneda cargada o para “¿lloverá mañana?”, donde los resultados no son igualmente probables.</p>
      <p><b>La regla de la multiplicación.</b> Si un experimento tiene etapas, y la etapa 1 tiene <i>n</i><sub>1</sub> resultados, luego para cada uno de ellos la etapa 2 tiene <i>n</i><sub>2</sub>, y así sucesivamente, el experimento completo tiene <i>n</i><sub>1</sub><i>n</i><sub>2</sub>⋯ resultados.</p>
      <p>Elegir un atuendo entre ${M.OUTFIT.stages[0]} camisas, ${M.OUTFIT.stages[1]} pantalones y ${M.OUTFIT.stages[2]} pares de zapatos es un árbol con ${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES} hojas, una por atuendo. Cada camino desde la raíz es un atuendo; el rojo los recorre todos.</p>
      <p>Las etapas no tienen que ser independientes; solo el <i>número</i> de opciones en cada etapa no debe depender de las elecciones anteriores. Los tres lanzamientos de 1.1 son un árbol con 2 × 2 × 2 = 8 hojas.</p>
      <p><b>Muestreo con reemplazo.</b> Elegir <i>k</i> veces entre <i>n</i> objetos, con reemplazo y en orden, da <i>n</i><sup><i>k</i></sup> resultados. Un NIP de 4 dígitos tiene 10<sup>4</sup> = ${n0(1e4)} posibilidades, así que un intento acierta con probabilidad 1/${n0(1e4)}.</p>`,
    cam: { target: [ST.tree - 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'path', look: {}, scene: 'tree',
    fig: "Veinticuatro atuendos",
  },
  {
    kicker: '1.3', title: "Permutaciones y combinaciones", sub: "el orden importa, o no",
    body: `
      <p class="lede">Al elegir <i>k</i> de <i>n</i> objetos distintos <b>sin reemplazo</b>, hay <i>n</i>(<i>n</i> − 1)⋯(<i>n</i> − <i>k</i> + 1) listas ordenadas y C(<i>n</i>, <i>k</i>) conjuntos sin orden:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\binom{n}{k} &= \frac{n(n-1)\cdots(n-k+1)}{k!} \\ &= \frac{n!}{k!\,(n-k)!}\end{aligned}`)}</div>
      <p>Cada conjunto de <i>k</i> se puede ordenar de <i>k</i>! maneras, así que al dividir la cuenta ordenada entre <i>k</i>! se cuenta cada conjunto una sola vez. De ${P.n} personas, se puede elegir presidente, vicepresidente y tesorero de ${P.n} × ${P.n - 1} × ${P.n - 2} = ${M.P_NK} maneras; un comité de ${P.k}, donde el orden no importa, de ${M.P_NK}/${P.k}! = ${M.C_NK} maneras.</p>
      ${tbl(['', "el orden importa", "el orden no importa"], [["con reemplazo", "<i>n</i><sup><i>k</i></sup>", 'C(<i>n</i> + <i>k</i> − 1, <i>k</i>) (1.6)'], ["sin reemplazo", "<i>n</i>!/(<i>n</i> − <i>k</i>)!", 'C(<i>n</i>, <i>k</i>)']])}
      <p><b>El triángulo de Pascal.</b> La fila <i>n</i> lista de C(<i>n</i>, 0) a C(<i>n</i>, <i>n</i>), y cada número es la suma de los dos que tiene encima. Una <b>prueba con historia</b> explica por qué: para elegir <i>k</i> de 8 personas, o se elige a la persona 8 (se eligen <i>k</i> − 1 más de las otras 7) o no (se eligen las <i>k</i> de las 7). Así, C(8, <i>k</i>) = C(7, <i>k</i> − 1) + C(7, <i>k</i>). La fila 8 suma 2<sup>8</sup> = ${2 ** 8}, el número de subconjuntos de 8 personas.</p>
      <p><b>Ejemplo: un full.</b> Una mano de póquer son 5 de 52 cartas, y las C(52, 5) = ${n0(M.HANDS)} manos son igualmente probables. Un full son tres de un valor y dos de otro: se elige el valor de las tres (13), cuáles tres de sus 4 palos (C(4, 3) = 4), el valor del par (quedan 12) y sus dos palos (C(4, 2) = 6):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{full house}) &= \frac{13 \cdot 4 \cdot 12 \cdot 6}{${n0(M.HANDS).replace(/,/g, '{,}')}} \\ &= \frac{${n0(M.FULL).replace(/,/g, '{,}')}}{${n0(M.HANDS).replace(/,/g, '{,}')}} \approx ${f(M.P_FULL, 5)}\end{aligned}`)}</div>`,
    cam: { target: [ST.pascal + 0.4, 3.9, 0], az: 0, el: 3, dist: 33 }, lit: 'pascalRule', look: {}, scene: 'pascal',
    fig: "Triángulo de Pascal",
  },
  {
    kicker: '1.4', title: "El problema de los cumpleaños", sub: "el complemento y un producto",
    body: `
      <p class="lede">En un salón de <i>n</i> personas, ¿cuál es la probabilidad de que al menos dos cumplan años el mismo día? Toma 365 cumpleaños igualmente probables e ignora el 29 de febrero.</p>
      <p>“Al menos una coincidencia” tiene muchos casos. Su complemento, “todos distintos”, tiene uno, así que cuenta ese. La primera persona puede tener cualquiera de los 365 días, la segunda cualquiera de los otros 364, y así sucesivamente (la regla de la multiplicación):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{no match}) \\ &\quad = \frac{365 \cdot 364 \cdots (365 - n + 1)}{365^n}\end{aligned}`)}</div>
      <p>Así, P(al menos una coincidencia) = 1 − P(ninguna coincidencia). Para <i>n</i> = ${H} es ${f(M.pMatch(H), 4)}, apenas más de 1/2. Para <i>n</i> = 30 es ${f(M.pMatch(30), 3)}, y para <i>n</i> = 50, ${f(M.pMatch(50), 3)}. Con 366 personas la coincidencia es segura, por el principio del palomar.</p>
      ${tbl(["<i>n</i>", 10, 20, H, 30, 40, 50, M.N99], [['P(match)', ...[10, 20, H, 30, 40, 50, M.N99].map(n => f(M.pMatch(n), 3))]])}
      <p><b>¿Por qué tan pocas?</b> Lo que cuenta son los pares, y C(<i>n</i>, 2) crece como <i>n</i><sup>2</sup>. ${H} personas forman C(${H}, 2) = ${M.PAIRS(H)} pares, y cada uno coincide con probabilidad 1/365.</p>
      <p><b>Comprobación por simulación.</b> En ${n0(M.SIMB.rooms)} salones al azar de ${H}, ${M.SIM_HITS} tuvieron un cumpleaños compartido: ${f(M.SIM_HITS / M.SIMB.rooms, 3)}, cerca del valor exacto ${f(M.pMatch(H), 3)}.</p>
      <p>Los cumpleaños reales no son del todo uniformes (en algunas épocas del año nace más gente que en otras). Eso solo hace más probable una coincidencia: la distribución uniforme da la menor probabilidad de coincidencia.</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: 0, el: 3, dist: 45 }, lit: 'half', look: {}, scene: 'birthday',
    fig: "Más probable que no, con 23",
  },
  {
    kicker: '1.5', title: "Inclusión–exclusión y el problema de las coincidencias", sub: "suma, resta los traslapes, vuelve a sumar",
    body: `
      <p class="lede">Para dos eventos, P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Para <i>n</i> eventos, la <b>inclusión–exclusión</b> alterna: suma los individuales, resta los pares, suma las ternas, y así sucesivamente.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P\Big(\bigcup_{i=1}^n A_i\Big) &= \sum_i P(A_i) - \sum_{i<j} P(A_i \cap A_j) \\ &\quad + \sum_{i<j<k} P(A_i \cap A_j \cap A_k) - \cdots\end{aligned}`)}</div>
      <p><b>El problema de las coincidencias</b> (Pierre de Montmort, 1708). Se meten <i>n</i> cartas al azar en <i>n</i> sobres con destinatario. ¿Cuál es la probabilidad de que al menos una carta esté en su propio sobre?</p>
      <p>Sea A<sub><i>i</i></sub> “la carta <i>i</i> está en el sobre <i>i</i>”. P(A<sub><i>i</i></sub>) = 1/<i>n</i>. Cualesquiera <i>k</i> cartas dadas coinciden todas con probabilidad (<i>n</i> − <i>k</i>)!/<i>n</i>!, y hay C(<i>n</i>, <i>k</i>) maneras de elegirlas, así que la <i>k</i>-ésima suma es C(<i>n</i>, <i>k</i>)(<i>n</i> − <i>k</i>)!/<i>n</i>! = 1/<i>k</i>!:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{at least one match}) \\ &\quad = 1 - \frac{1}{2!} + \frac{1}{3!} - \cdots + \frac{(-1)^{n+1}}{n!} \\ &\quad \longrightarrow 1 - \frac{1}{e} \approx ${f(M.LIMIT, 4)}\end{aligned}`)}</div>
      <p>La serie es la serie de Taylor de 1 − <i>e</i><sup>−1</sup>. Se estabiliza rápido: con <i>n</i> = 7 ya coincide con el límite en 4 cifras, así que la probabilidad es de alrededor de ${f(100 * M.LIMIT, 0)}% para 7 cartas o para 7 millones.</p>
      <p>Para ${M.MATCH.n} cartas es ${f(M.pAnyMatch(M.MATCH.n), 4)}: ${n0(M.DERANGE(M.MATCH.n))} de los ${M.MATCH.n}! = 720 órdenes no tienen coincidencias. En la figura, ${M.anySoFar(M.MATCH.perms - 1)} de ${M.MATCH.perms} mezclas tuvieron al menos una.</p>`,
    cam: { target: [ST.match - 0.5, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'limit', look: {}, scene: 'match',
    fig: "Cartas en sobres",
  },
  {
    kicker: '1.6', title: "Estrellas y barras", sub: "muestreo con reemplazo, sin importar el orden",
    body: `
      <p class="lede">¿De cuántas maneras se pueden poner <i>k</i> bolas idénticas en <i>n</i> cajas distinguibles? La respuesta es la cuarta entrada de la tabla de muestreo: C(<i>n</i> + <i>k</i> − 1, <i>k</i>).</p>
      <p><b>El código.</b> Escribe cada manera como una fila de ${S.k} estrellas (las bolas) y ${S.n - 1} barras (las paredes entre las ${S.n} cajas). ★★|★★★||★★ significa 2, 3, 0 y 2. Cada fila de ${S.k} estrellas y ${S.n - 1} barras es exactamente una manera, así que cuenta las filas: elige cuáles ${S.n - 1} de los ${S.n + S.k - 1} lugares llevan barras.</p>
      <div class="eq">${tex(String.raw`\binom{n + k - 1}{n - 1} = \binom{${S.n + S.k - 1}}{${S.n - 1}} = ${M.WAYS}`)}</div>
      <p>Si cada caja debe recibir al menos una bola, pon una en cada una primero y luego reparte libremente las otras ${S.k - S.n}: C(${S.k - S.n} + ${S.n - 1}, ${S.n - 1}) = C(${S.k - 1}, ${S.n - 1}) = ${M.WAYS_POS} maneras.</p>
      <p><b>Una advertencia sobre la probabilidad.</b> Estas ${M.WAYS} maneras <i>no</i> son igualmente probables si las bolas se lanzan al azar. Las ${S.k} en la caja 1 pueden darse de una sola manera, pero 2, 2, 2, 1 pueden darse de 7!/(2! 2! 2! 1!) = ${M.fact(7) / 8} maneras una vez que se distinguen las bolas. La definición ingenua necesita resultados igualmente probables, así que cuenta con las bolas etiquetadas. Los físicos llaman bosones a las partículas idénticas que sí siguen este conteo (estadística de Bose–Einstein).</p>
      <p>Estrellas y barras también cuenta soluciones enteras: <i>x</i><sub>1</sub> + ⋯ + <i>x</i><sub>${S.n}</sub> = ${S.k} con cada <i>x</i><sub><i>i</i></sub> ≥ 0 tiene ${M.WAYS} soluciones.</p>`,
    cam: { target: [ST.stars, 0.9, 0], az: 0, el: 3, dist: 35 }, lit: 'code', look: {}, scene: 'stars',
    fig: "Siete bolas, cuatro cajas",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // coins
  outcomes: { text: "Tres lanzamientos de una moneda justa: 8 resultados, cada uno con probabilidad 1/8. Negro es cara, blanco es cruz.", facts: () => [['outcomes', '8'], ['each', f(1 / 8, 3)]] },
  eventA: { text: "A, al menos dos caras: las filas sombreadas y el disco rojo. P(A) = 4/8.", facts: () => [['|A|', `${M.NA}`], ['P(A)', f(M.NA / 8, 3)], ['P(A ∪ B)', f(M.NAorB / 8, 3)]] },
  eventB: { text: "B, el primer lanzamiento es cara: el disco azul. Se traslapa con A en HHH, HHT y HTH.", facts: () => [['|B|', `${M.NB}`], ["|A ∩ B|", `${M.NAB}`], ['P(A ∩ B)', f(M.NAB / 8, 3)]] },
  toss: { text: "Un lanzamiento de tres monedas cae en uno de los 8 resultados al azar. Tras muchos lanzamientos, la mitad cae en A.", facts: s => { const k = M.tossIdx(M.clk(s, 'coins')); return [['toss', `${k + 1}`], ['outcome', M.word(M.OUT[M.TOSSES[k]])], ["en A hasta ahora", `${M.hitsA(k)} of ${k + 1}`]]; } },
  // tree
  branches: { text: "Cada etapa multiplica el número de caminos: 3, luego 12, luego 24.", facts: () => [['shirts', '3'], ["× pantalones", '4'], ["× zapatos", '2'], ['outfits', `${M.LEAVES}`]] },
  path: { text: "Un atuendo es un camino de la raíz a una hoja.", facts: s => { const j = M.leafIdx(M.clk(s, 'tree')), [a, b, c] = M.pathOf(j); return [['outfit', `${j + 1} of ${M.LEAVES}`], ['shirt', `${a + 1}`], ['pants', `${b + 1}`], ['shoes', `${c + 1}`]]; } },
  // pascal
  triangle: { text: "La fila n del triángulo de Pascal lista C(n, k), el número de maneras de elegir k cosas de n.", facts: () => [["filas mostradas", "0 a 8"], ['C(7, 3)', `${M.choose(7, 3)}`]] },
  row8: { text: "Fila 8: las maneras de elegir 0, 1, …, 8 personas de 8. Juntas cuentan todos los subconjuntos.", facts: () => [...[0, 1, 2, 3, 4].map(k => [`C(8, ${k})`, `${M.choose(8, k)}`]), ['sum', `${2 ** 8}`]] },
  pascalRule: { text: "Cada entrada es la suma de las dos de arriba: la persona 8 está en el grupo elegido o no.", facts: s => { const k = M.pascalK(M.clk(s, 'pascal')); return [[`C(8, ${k})`, `${M.choose(8, k)}`], [`C(7, ${k - 1})`, `${M.choose(7, k - 1)}`], [`C(7, ${k})`, `${M.choose(7, k)}`]]; } },
  // birthday
  curve: { text: "P(al menos dos de n personas cumplen años el mismo día), para n de 1 a 60.", facts: s => { const n = M.bdayN(M.clk(s, 'birthday')); return [['n', `${n}`], ['P(match)', f(M.pMatch(n), 4)], ['pairs', `${M.PAIRS(n)}`]]; } },
  half: { text: `En n = ${H} la probabilidad pasa por primera vez de 1/2.`, facts: () => [[`P(coincidencia), n = ${H - 1}`, f(M.pMatch(H - 1), 4)], [`P(coincidencia), n = ${H}`, f(M.pMatch(H), 4)]] },
  year: { text: "El año como un anillo de 365 días, con una marca al inicio de cada mes.", facts: () => [['days', '365'], ['P(a given day)', f(1 / 365, 5)]] },
  room: { text: `Un salón de ${H} personas sacadas al azar, cada una en su cumpleaños.`, facts: s => { const k = M.roomN(M.clk(s, 'birthday')); return [["personas hasta ahora", `${k}`], ['pairs', `${M.PAIRS(k)}`]]; } },
  shared: { text: "Dos personas nacidas el mismo día. En este salón ocurrió en dos días distintos.", facts: () => [["días compartidos", `${new Set(M.SHARED).size}`]] },
  // match
  pn: { text: "La probabilidad de al menos una coincidencia con n cartas, por inclusión–exclusión.", facts: () => [1, 2, 3, 4, 5, 6].map(n => [`n = ${n}`, f(M.pAnyMatch(n), 4)]) },
  limit: { text: "Al crecer n, la probabilidad se estabiliza en 1 − 1/e.", facts: () => [["1 − 1/e", f(M.LIMIT, 6)], ["n = 7", f(M.pAnyMatch(7), 6)]] },
  envelopes: { text: "Seis sobres, con destinatario del 1 al 6.", facts: () => [['orders', '720'], ["sin coincidencia", `${M.DERANGE(6)}`]] },
  letters: { text: "Seis cartas barajadas en los sobres; una carta en su propio sobre se pone roja.", facts: s => { const k = M.permIdx(M.clk(s, 'match')); return [['shuffle', `${k + 1}`], ['matches', `${M.matchesOf(M.PERMS[k])}`], ["al menos una, hasta ahora", `${M.anySoFar(k)} of ${k + 1}`]]; } },
  // stars
  boxes: { text: "Cuatro cajas que se pueden distinguir.", facts: () => [['boxes', `${S.n}`]] },
  balls: { text: "Siete bolas que no: solo importa el conteo en cada caja.", facts: s => { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return w.map((c, i) => [`box ${i + 1}`, `${c}`]); } },
  code: { text: "Cada manera es una fila de 7 estrellas y 3 barras. Elegir los 3 lugares de las barras entre 10 determina la manera.", facts: () => [['places', `${S.n + S.k - 1}`], ['C(10, 3)', `${M.WAYS}`], ["ninguna caja vacía", `${M.WAYS_POS}`]] },
};
