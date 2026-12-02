// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const big = n => n >= 1e6 ? `10<sup>${Math.round(Math.log10(n))}</sup>` : n.toLocaleString('en-US');
const growthTable = `<table class="data"><tr><th>crecimiento</th>${M.TABLE_N.map(n => `<th>n = ${big(n)}</th>`).join('')}</tr>${M.GROWTH.map(G => `<tr><td>${G.big}</td>${M.TABLE_N.map(n => `<td>${M.dur(M.secs(G.f, n))}</td>`).join('')}</tr>`).join('')}</table>`;
const R = M.MASTER;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Análisis de algoritmos", sub: "contar pasos y cómo crecen",
    body: `
      <p class="lede">Un <b>algoritmo</b> es una secuencia finita de pasos precisos que resuelve un problema. Dos algoritmos pueden resolver el mismo problema con costos muy distintos, y el <b>análisis</b> predice ese costo antes de ejecutar cualquier código.</p>
      <p>La figura busca ${M.COVER_T} dos veces en la misma lista ordenada de ${M.COVER_A.length} números. La <b>búsqueda lineal</b> (arriba) revisa un elemento a la vez desde el principio y necesita ${M.COVER_LIN.cmp} comparaciones. La <b>búsqueda binaria</b> (abajo) revisa el medio de lo que queda y descarta la mitad que no puede contener el objetivo: ${M.COVER_BIN.cmp} comparaciones.</p>
      <p>La brecha se ensancha a medida que crece la lista. En el peor caso, la búsqueda lineal necesita n comparaciones y la binaria ⌊log₂ n⌋ + 1:</p>
      <table class="data"><tr><th>n</th><th>lineal</th><th>binaria</th></tr>${M.SIZES.map(n => `<tr><td>${big(n)}</td><td>${M.worstLinear(n).toLocaleString('en-US')}</td><td>${M.worstBinary(n)}</td></tr>`).join('')}</table>
      <p>Este capítulo es el lenguaje para esa comparación: contar pasos (1.1), tasas de crecimiento (1.2), O grande, Ω y Θ (1.3), mejor caso, peor caso y caso promedio (1.4), recurrencias para algoritmos recursivos (1.5–1.6) y costo amortizado (1.7). El código de todo el libro está en Python.</p>`,
    cam: cam([ST.cover, -0.4, 0], 42), lit: 'cBin', look: { p: 0 }, scene: 'cover',
    fig: "Búsqueda lineal contra búsqueda binaria",
  },
  {
    kicker: '1.1', title: "Contar pasos", sub: "el modelo de costo y T(n)",
    body: `
      <p class="lede">Para analizar un algoritmo, cuenta sus <b>pasos básicos</b> (una operación aritmética, una comparación, una asignación, un acceso por índice a una lista) como función del <b>tamaño de la entrada n</b>. Se considera que cada paso básico cuesta el mismo tiempo constante. Esa función es el tiempo de ejecución, <b>T(n)</b>.</p>
      ${pre(M.PAIRS, i => i === 5 ? "el paso contado" : '')}
      <p>El ciclo interno se ejecuta n − 1 veces cuando i = 0, n − 2 veces cuando i = 1, y así hasta 0, por lo que el paso contado se ejecuta</p>
      <p class="eq">(n − 1) + (n − 2) + … + 1 + 0 = n(n − 1)/2</p>
      <p>veces. Para los ${M.PAIRS_N} elementos de la figura son ${M.PAIRS_COUNT}: una ficha por cada par (i, j) con i &lt; j, que llena un triángulo equivalente a la mitad de un cuadrado de n × n.</p>
      <p>El conteo exacto depende de lo que se considere un paso, pero toda elección razonable da n²/2 más términos que crecen más despacio. La <b>forma</b> del crecimiento, aquí cuadrática, es lo que sobrevive a cualquier elección de paso y a cualquier máquina. Un ciclo que se ejecuta n veces con trabajo constante adentro es <b>lineal</b>; dos ciclos anidados sobre n son <b>cuadráticos</b>; un ciclo que reduce su rango a la mitad en cada vuelta se ejecuta unas log₂ n veces.</p>`,
    cam: cam([ST.count + 2.1, 0.1, 0], 38), lit: 'ctPairs', look: { p: 1 }, scene: 'count',
    fig: "Cada par una vez: n(n − 1)/2",
  },
  {
    kicker: '1.2', title: "Tasas de crecimiento", sub: "log n, n, n log n, n², 2ⁿ",
    body: `
      <p class="lede">Para entradas grandes, el término que crece más rápido decide el tiempo de ejecución. Las tasas de crecimiento más comunes, de la más lenta a la más rápida: <b>constante</b> 1, <b>logarítmica</b> log n, <b>lineal</b> n, <b>linealítmica</b> n log n, <b>cuadrática</b> n², <b>cúbica</b> n³, <b>exponencial</b> 2ⁿ y <b>factorial</b> n!.</p>
      <p>En la figura, n va de 1 a 20. Con n = 20, log₂ n es ${M.GROWTH[0].f(20).toFixed(1)}, n log₂ n es ${Math.round(M.GROWTH[2].f(20))}, n² es ${M.GROWTH[3].f(20)}, y 2ⁿ ya se salió del papel hace rato: es ${M.GROWTH[4].f(20).toLocaleString('en-US')}.</p>
      <p>A mil millones de pasos por segundo, el tiempo que necesita cada una:</p>
      ${growthTable}
      <p>Una computadora más rápida multiplica cada fila por la misma constante. No puede llevar a un algoritmo a una fila mejor; solo un algoritmo mejor puede hacerlo. Por eso el análisis descarta los factores constantes y conserva la tasa de crecimiento.</p>`,
    cam: cam([ST.growth + 0.3, 0.2, 0], 28), lit: 'gBoard', look: { p: 2 }, scene: 'growth',
    fig: "Cinco tasas de crecimiento en una hoja",
  },
  {
    kicker: '1.3', title: "O grande, Ω y Θ", sub: "cotas que se cumplen a partir de algún n₀",
    body: `
      <p class="lede">La <b>notación asintótica</b> expresa una tasa de crecimiento sin tomar en cuenta los factores constantes ni las entradas pequeñas.</p>
      <p><b>f(n) es O(g(n))</b> (una cota superior) si existen constantes positivas c y n₀ tales que f(n) ≤ c·g(n) para todo n ≥ n₀.</p>
      <p><b>f(n) es Ω(g(n))</b> (una cota inferior) si existen constantes positivas c y n₀ tales que f(n) ≥ c·g(n) para todo n ≥ n₀.</p>
      <p><b>f(n) es Θ(g(n))</b> (una cota ajustada) si es a la vez O(g(n)) y Ω(g(n)).</p>
      <p>La figura demuestra que f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} es Θ(n²). <b>Superior:</b> toma c = ${M.BIG.hi}. ${M.BIG.hi}n² ≥ ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} significa n² − ${M.BIG.b}n − ${M.BIG.c} ≥ 0, lo cual es cierto desde n = ${M.BIG_N0} (con n = ${M.BIG_N0 - 1}, f vale ${M.bigF(M.BIG_N0 - 1)} y ${M.BIG.hi}n² solo ${M.BIG.hi * (M.BIG_N0 - 1) ** 2}; con n = ${M.BIG_N0}, f vale ${M.bigF(M.BIG_N0)} y ${M.BIG.hi}n² vale ${M.BIG.hi * M.BIG_N0 ** 2}). <b>Inferior:</b> toma c = ${M.BIG.lo}: ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} ≥ ${M.BIG.lo}n² para todo n ≥ 1.</p>
      <p>Los mismos pasos muestran que cualquier polinomio de grado d es Θ(n<sup>d</sup>). Reglas que se siguen de las definiciones: los factores constantes se descartan (5n² es Θ(n²)); en una suma gana el término que crece más rápido (n² + n log n es Θ(n²)); la base de un logaritmo no importa (log₂ n y log₁₀ n difieren por el factor constante log₂ 10).</p>
      <p>O grande es solo una cota superior: n también es O(n²), lo cual es cierto pero holgado. Cuando la cota es ajustada, Θ lo dice.</p>`,
    cam: cam([ST.bigo + 0.3, 0.2, 0], 27), lit: 'bHi', look: { p: 3 }, scene: 'bigo',
    fig: "f(n) contenida entre 3n² y 4n²",
  },
  {
    kicker: '1.4', title: "Mejor caso, peor caso y caso promedio", sub: "el mismo tamaño de entrada, entradas distintas",
    body: `
      <p class="lede">Entradas del mismo tamaño pueden costar cantidades distintas. El <b>peor caso</b> es el mayor número de pasos entre todas las entradas de tamaño n, el <b>mejor caso</b> el menor, y el <b>caso promedio</b> el número esperado según alguna distribución supuesta de las entradas.</p>
      ${pre(M.LINEAR)}
      <p>Búsqueda lineal sobre los ${M.CASE_A.length} valores de la figura: buscar ${M.CASES[0].t}, el primer elemento, toma ${M.CASES[0].cmp} comparación (mejor caso, Θ(1)). Buscar ${M.CASES[1].t}, el último, toma ${M.CASES[1].cmp}, y buscar ${M.CASES[2].t}, que no está, también toma ${M.CASES[2].cmp} (peor caso, Θ(n)).</p>
      <p>Si el objetivo está presente y es igual de probable que esté en cada una de las n posiciones, el número esperado de comparaciones es (1 + 2 + … + n)/n = (n + 1)/2: aquí, ${M.AVG_HIT}. El caso promedio es Θ(n), apenas la mitad del peor.</p>
      <p>El peor caso es la garantía habitual: acota cualquier entrada, no necesita suponer qué entradas llegarán y, para muchos algoritmos, también es el caso común.</p>`,
    cam: cam([ST.cases - 0.4, -0.4, 0], 29), lit: 'csList', look: { p: 4 }, scene: 'cases',
    fig: "Búsqueda lineal: mejor, peor, ausente",
  },
  {
    kicker: '1.5', title: "Recurrencias", sub: "el costo de un algoritmo recursivo",
    body: `
      <p class="lede">El tiempo de ejecución de un algoritmo recursivo es una <b>recurrencia</b>: T(n) definida en términos de T sobre entradas más pequeñas.</p>
      ${pre(M.MERGE)}
      <p>El ordenamiento por mezcla hace dos llamadas recursivas sobre las mitades y las mezcla en unos n pasos, así que</p>
      <p class="eq">T(n) = 2T(n/2) + n,   T(1) = 1</p>
      <p>El <b>árbol de recursión</b> dibuja cada llamada como un nodo que contiene el tamaño de su entrada. El nivel 0 es una llamada sobre ${M.REC_N}; el nivel 1, dos llamadas sobre ${M.REC_N / 2}; el nivel ℓ tiene 2<sup>ℓ</sup> llamadas sobre n/2<sup>ℓ</sup>. Por lo tanto, cada nivel hace 2<sup>ℓ</sup> · n/2<sup>ℓ</sup> = n de trabajo, y al dividir a la mitad se llega al tamaño 1 después de log₂ n niveles, así que hay log₂ n + 1 niveles.</p>
      <p>Para n = ${M.REC_N}: ${M.REC_LEVELS} niveles × ${M.REC_N} = ${M.REC_TOTAL}, que coincide con T(${M.REC_N}) calculada a partir de la recurrencia. En general, T(n) = n(log₂ n + 1), que es <b>Θ(n log n)</b>.</p>
      <p>Una conjetura leída en un árbol se puede demostrar por <b>inducción</b> (el método de sustitución): supón la cota para entradas más pequeñas y muestra que la recurrencia la mantiene.</p>`,
    cam: cam([ST.recur + 0.6, 0, 0], 33), lit: 'rcTree', look: { p: 5 }, scene: 'recur',
    fig: "El árbol de recursión del ordenamiento por mezcla, nivel por nivel",
  },
  {
    kicker: '1.6', title: "El teorema maestro", sub: 'T(n) = aT(n/b) + f(n)',
    body: `
      <p class="lede">Muchos algoritmos de divide y vencerás parten un problema en <b>a</b> subproblemas de tamaño <b>n/b</b> y hacen <b>Θ(n<sup>d</sup>)</b> de trabajo para dividir y combinar. El <b>teorema maestro</b> resuelve esa recurrencia preguntando dónde está el trabajo en el árbol de recursión.</p>
      <p>El nivel ℓ tiene a<sup>ℓ</sup> subproblemas de tamaño n/b<sup>ℓ</sup>, así que hace a<sup>ℓ</sup>(n/b<sup>ℓ</sup>)<sup>d</sup> = n<sup>d</sup>(a/b<sup>d</sup>)<sup>ℓ</sup> de trabajo: una serie geométrica de razón a/b<sup>d</sup>.</p>
      <table class="data"><tr><th>caso</th><th>trabajo por nivel</th><th>T(n)</th></tr>
        <tr><td>a &lt; b<sup>d</sup></td><td>disminuye: domina la raíz</td><td>Θ(n<sup>d</sup>)</td></tr>
        <tr><td>a = b<sup>d</sup></td><td>igual en cada nivel</td><td>Θ(n<sup>d</sup> log n)</td></tr>
        <tr><td>a &gt; b<sup>d</sup></td><td>crece: dominan las hojas</td><td>Θ(n<sup>log_b a</sup>)</td></tr></table>
      <p>La figura dibuja el trabajo de cada nivel para n = ${M.MASTER_N}, cada recurrencia a su propia escala: ${R.map(r => `${r.src} does ${r.levels.join(', ')}`).join('; ')}.</p>
      <p>La búsqueda binaria, T(n) = T(n/2) + 1, tiene a = 1 = 2⁰: Θ(log n). La multiplicación de Karatsuba, T(n) = 3T(n/2) + n, tiene 3 &gt; 2: Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>).</p>
      <p>El teorema requiere subproblemas del mismo tamaño. T(n) = T(n − 1) + n (el peor caso del ordenamiento por inserción) se reduce por resta, no por división: al desenrollarla da n + (n − 1) + … + 1 = Θ(n²).</p>`,
    cam: cam([ST.master, 0.3, 0], 40), lit: 'msEven', look: { p: 6 }, scene: 'master',
    fig: "Trabajo por nivel, tres recurrencias",
  },
  {
    kicker: '1.7', title: "Análisis amortizado", sub: "el costo promedio sobre una secuencia",
    body: `
      <p class="lede">Algunas operaciones suelen ser baratas y de vez en cuando caras. El <b>análisis amortizado</b> acota el costo total de cualquier secuencia de n operaciones y lo divide entre n. A diferencia del caso promedio, no supone nada sobre las entradas: es una garantía de peor caso para toda la secuencia.</p>
      ${pre(M.APPEND)}
      <p>Un <b>arreglo dinámico</b> (la list de Python, el ArrayList de Java) guarda sus elementos en un bloque de tamaño fijo. Cuando el bloque se llena, append reserva uno del <b>doble</b> de tamaño y copia todo. Ese append cuesta Θ(n).</p>
      <p>La figura agrega de 1 a ${M.AM_N} empezando con capacidad 1. Los cambios de tamaño copian ${M.AM.steps.filter(s => s.copy).map(s => s.copy).join(' + ')} = ${M.AM.copies} elementos; con las ${M.AM_N} escrituras, el costo total es ${M.AM.cost}, unos ${(M.AM.cost / M.AM_N).toFixed(1)} por append.</p>
      <p><b>Método agregado:</b> en n appends las copias son 1 + 2 + 4 + … + 2ᵏ con 2ᵏ &lt; n, lo que suma menos de 2n. Al añadir las n escrituras, el total es menor que 3n, así que cada append es <b>O(1) amortizado</b>.</p>
      <p>Crecer en cambio una cantidad constante (digamos 10 espacios a la vez) copia unos n²/20 elementos en n appends: Θ(n) amortizado. La duplicación es lo que lo vuelve constante.</p>`,
    cam: cam([ST.amort + 0.9, -2.4, 0], 44), lit: 'amArr', look: { p: 7 }, scene: 'amort',
    fig: "Un arreglo dinámico que se duplica al llenarse",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cLin: { text: "La búsqueda lineal revisa cada elemento desde el principio hasta encontrar el objetivo: hasta n comparaciones.", facts: () => [["comparaciones para " + M.COVER_T, M.COVER_LIN.cmp], ["peor caso", `${M.COVER_A.length}`]] },
  cBin: { text: "La búsqueda binaria necesita una lista ordenada. Cada comparación con el elemento medio descarta la mitad de lo que queda (oscurecida).", facts: () => [["comparaciones para " + M.COVER_T, M.COVER_BIN.cmp], ["elementos medios sondeados", M.COVER_BIN.mids.join(', ')], ["peor caso", M.worstBinary(M.COVER_A.length)]] },
  ctList: { text: "La lista: i (rojo) elige el primer elemento de un par, j (azul) cada uno de los posteriores.", facts: nowFacts('count') },
  ctPairs: { text: "Una ficha por cada par contado. La fila i contiene los pares (i, j) con j > i: un triángulo, la mitad de n × n.", facts: () => [['n', M.PAIRS_N], ['pairs', M.PAIRS_COUNT], ['n²/2', M.PAIRS_N ** 2 / 2]] },
  gBoard: { text: "Pasos contra tamaño de la entrada para cinco tasas de crecimiento. Los factores constantes suben o bajan una curva; nunca cambian cuál gana para n grande.", facts: s => { const n = M.growthN(s); return M.GROWTH.map(G => [G.name, (+G.f(n).toFixed(1)).toLocaleString('en-US')]); } },
  gN: { text: "El tamaño actual de la entrada y el valor de cada función en él.", facts: s => [['n', M.growthN(s).toFixed(1)]] },
  bF: { text: `f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c}: Θ(n²).`, facts: s => { const n = M.bigN(s); return [['n', n.toFixed(1)], ['f(n)', M.bigF(n).toFixed(0)]]; } },
  bHi: { text: `c·g(n) con c = ${M.BIG.hi}, g(n) = n². Se mantiene por encima de f a partir de n₀ = ${M.BIG_N0}, que es lo que pide O(n²).`, facts: () => [[`f(${M.BIG_N0 - 1})`, M.bigF(M.BIG_N0 - 1)], [`${M.BIG.hi}·${M.BIG_N0 - 1}²`, M.BIG.hi * (M.BIG_N0 - 1) ** 2], [`f(${M.BIG_N0})`, M.bigF(M.BIG_N0)], [`${M.BIG.hi}·${M.BIG_N0}²`, M.BIG.hi * M.BIG_N0 ** 2]] },
  bLo: { text: `c·g(n) con c = ${M.BIG.lo}: por debajo de f para todo n ≥ 1, así que f es Ω(n²). Ambas juntas: Θ(n²).`, facts: () => [['c', M.BIG.lo], ['n₀', 1]] },
  bN0: { text: "n₀: la cota solo tiene que cumplirse de aquí en adelante. Las entradas pequeñas no cuentan.", facts: () => [['n₀', M.BIG_N0]] },
  csList: { text: "Búsqueda lineal sobre seis valores. Cuántas comparaciones se hacen depende de dónde esté el objetivo, no solo de n.", facts: nowFacts('cases') },
  csT: { text: "Tres objetivos: el primer elemento (mejor caso), el último y uno que no está (ambos, peor caso).", facts: () => M.CASES.map(c => [`${c.t}`, c.cmp > 1 ? `${c.cmp} comparisons` : "1 cotejo"]) },
  rcTree: { text: "Cada llamada del ordenamiento por mezcla con n = 8, con el tamaño de su entrada. Cada nivel hace n de trabajo en total; hay log₂ n + 1 niveles.", facts: () => [['levels', M.REC_LEVELS], ["trabajo por nivel", M.REC_N], ['total', M.REC_TOTAL]] },
  msLeaf: { text: `${R[0].src}: cada nivel hace el doble de trabajo que el de arriba, así que las ${MAX(R[0])} de las hojas pesan más que el resto.`, facts: () => [["por nivel", R[0].levels.join(', ')], ['total', R[0].total], ['solution', R[0].ans]] },
  msEven: { text: `${R[1].src}: todos los niveles hacen el mismo trabajo, n, en log n + 1 niveles.`, facts: () => [["por nivel", R[1].levels.join(', ')], ['total', R[1].total], ['solution', R[1].ans]] },
  msRoot: { text: `${R[2].src}: cada nivel hace la mitad del trabajo del de arriba, así que domina el n² de la raíz.`, facts: () => [["por nivel", R[2].levels.join(', ')], ['total', R[2].total], ['solution', R[2].ans]] },
  amArr: { text: "Un arreglo dinámico: cuando se llena, se duplica y copia. El append caro y poco frecuente lo pagan los muchos baratos.", facts: nowFacts('amort') },
};
function MAX(r) { return Math.max(...r.levels); }
