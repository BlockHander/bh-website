// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const O = M.OUTFIT.map(([, xs]) => xs.length);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Conteo", sub: "cuántos hay, sin listarlos todos",
    body: `
      <p class="lede">Un candado de cuatro dígitos tiene ${M.DIGITS} opciones en cada una de sus ${M.WHEELS} ruedas. ¿Cuántos códigos hay? No son 10 + 10 + 10 + 10. Cada elección multiplica las posibilidades: ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} = ${n0(M.CODES)}.</p>
      <p>Contar sin listar es <b>combinatoria</b>. Decide qué tan segura es una contraseña, cuántas pruebas necesita un programa, qué tan probable es una mano de póquer y cuánto tarda un algoritmo, ya que el tiempo de ejecución suele ser un conteo de pasos.</p>
      <p>Este capítulo arma la caja de herramientas: las reglas de la suma y del producto (4.1), las permutaciones (4.2) y las combinaciones (4.3), el triángulo de Pascal y el teorema del binomio (4.4), el principio de las casillas (4.5), la inclusión-exclusión (4.6) y las relaciones de recurrencia (4.7).</p>
    `,
    cam: cam('open'), lit: 'lock', look: {}, scene: 'open',
    fig: "Diez mil códigos",
  },
  {
    kicker: '4.1', title: "Las reglas de la suma y del producto", sub: "o suma, y luego multiplica",
    body: `
      <p class="lede">Dos reglas sustentan todo el conteo.</p>
      <p><b>Regla del producto.</b> Si una tarea es una sucesión de pasos, con <i>m</i> maneras de hacer el primero y <i>n</i> de hacer el segundo (sea cual sea el primero), hay ${t("m \\cdot n")} maneras de hacer ambos.</p>
      <p>En la figura, un atuendo es una camisa (${O[0]} opciones), luego un pantalón (${O[1]}), luego unos zapatos (${O[2]}). El <b>diagrama de árbol</b> se ramifica en cada paso, y cada camino de la raíz a una hoja es un atuendo: ${O.join(' × ')} = ${M.OUTFITS}.</p>
      <p><b>Regla de la suma.</b> Si una tarea puede hacerse de una de dos maneras <i>separadas</i>, con <i>m</i> opciones para la primera y <i>n</i> para la segunda y sin traslape, hay ${t("m + n")} maneras. Elegir un platillo entre ${M.SUMRULE[0]} sopas <i>o</i> ${M.SUMRULE[1]} ensaladas da ${M.SUMRULE[0]} + ${M.SUMRULE[1]} = ${M.SUMRULE[0] + M.SUMRULE[1]} opciones; una sopa <i>y</i> una ensalada da ${M.SUMRULE[0]} × ${M.SUMRULE[1]} = ${M.SUMRULE[0] * M.SUMRULE[1]}.</p>
      <p>Juntas cuentan cosas como las contraseñas. Con 26 letras minúsculas y 10 dígitos, una contraseña de 6 caracteres tiene ${t('36^6')} = ${n0(36 ** 6)} posibilidades; el número de las que tienen <i>al menos un dígito</i> es el total menos las que no tienen ninguno, ${t('36^6 - 26^6')} = ${n0(36 ** 6 - 26 ** 6)}. Contar el complemento suele ser la manera fácil de empezar.</p>
    `,
    cam: cam('tree'), lit: 'outfitTree', look: {}, scene: 'tree',
    fig: "Un árbol de atuendos",
  },
  {
    kicker: '4.2', title: "Permutaciones", sub: "arreglos, donde importa el orden",
    body: `
      <p class="lede">Una <b>permutación</b> es un arreglo ordenado. ¿De cuántas maneras pueden repartirse el oro, la plata y el bronce entre ${M.RUNNERS} corredores?</p>
      <p>Por la regla del producto: ${M.RUNNERS} opciones para el oro, luego quedan ${M.RUNNERS - 1} para la plata y luego ${M.RUNNERS - 2} para el bronce: ${M.RUNNERS} × ${M.RUNNERS - 1} × ${M.RUNNERS - 2} = ${M.PODIUMS}.</p>
      <p>El número de arreglos ordenados de <i>k</i> objetos elegidos de entre <i>n</i> es</p>
      <div class="eq">${tex("P(n, k) = n(n-1)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}")}</div>
      <p>donde ${t("n! = n(n-1)\\cdots 2 \\cdot 1")} («<i>n</i> factorial») y 0! = 1. Ordenar los <i>n</i> da ${t('n!')}: los ${M.RUNNERS} corredores pueden llegar en ${n0(M.fact(M.RUNNERS))} órdenes.</p>
      <p>Los factoriales crecen rápido. Una baraja de 52 cartas puede revolverse en ${t('52!')} ≈ ${(M.fact(52)).toExponential(1).replace('e+', ' × 10<sup>')}</sup> órdenes, así que una baraja bien revuelta casi con certeza queda en un orden en el que ninguna baraja ha estado antes.</p>
      <p><b>Con repetición</b>, el conteo es distinto: una sucesión de longitud <i>k</i> de <i>n</i> símbolos, con repeticiones permitidas, tiene ${t('n^k')} posibilidades (el ${M.DIGITS}<sup>${M.WHEELS}</sup> del candado).</p>
    `,
    cam: cam('perm'), lit: 'podium', look: {}, scene: 'perm',
    fig: "Oro, plata, bronce",
  },
  {
    kicker: '4.3', title: "Combinaciones", sub: "selecciones, donde no importa el orden",
    body: `
      <p class="lede">Una <b>combinación</b> es una selección sin importar el orden. Cuando ${M.PEOPLE} personas se saludan todas de mano, cada saludo es un <i>par</i>, y el par {Ana, Beto} es el mismo que {Beto, Ana}.</p>
      <p>Primero cuenta los pares ordenados: ${M.PEOPLE} × ${M.PEOPLE - 1} = ${M.P(M.PEOPLE, 2)}. Cada saludo se contó dos veces, una en cada orden, así que hay ${M.P(M.PEOPLE, 2)} / 2 = ${M.SHAKES}. En la figura son las ${M.SHAKES} aristas que unen ${M.PEOPLE} puntos.</p>
      <p>En general, cada conjunto de <i>k</i> objetos aparece en ${t('k!')} órdenes, así que el número de subconjuntos de <i>k</i> elementos de un conjunto de <i>n</i> elementos es</p>
      <div class="eq">${tex("\\binom{n}{k} = C(n, k) = \\frac{P(n,k)}{k!} = \\frac{n!}{k!\\,(n-k)!}")}</div>
      <p>que se lee «<i>n</i> combinado con <i>k</i>». Una mano de 5 cartas de una baraja de 52: ${t('\\binom{52}{5}')} = ${n0(M.C(52, 5))}. Elegir cuáles <i>k</i> tomar es lo mismo que elegir cuáles ${t("n - k")} dejar, así que ${t("\\binom{n}{k} = \\binom{n}{n-k}")}.</p>
      ${tbl(['', "el orden importa", "no importa el orden"], [["sin repetición", `<i>P</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>n</i> − <i>k</i>)!`, `<i>C</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>k</i>!(<i>n</i> − <i>k</i>)!)`], ["con repetición", `<i>n</i><sup><i>k</i></sup>`, `<i>C</i>(<i>n</i> + <i>k</i> − 1, <i>k</i>)`]])}
      <p>La última entrada, «estrellas y barras», cuenta selecciones con repetición: 3 bolas de 5 sabores, con repeticiones permitidas, es ${t('\\binom{7}{3}')} = ${M.C(7, 3)}.</p>
    `,
    cam: cam('comb'), lit: 'shakes', look: {}, scene: 'comb',
    fig: "Quince saludos",
  },
  {
    kicker: '4.4', title: "El triángulo de Pascal y el teorema del binomio", sub: "cada entrada es la suma de las dos de arriba",
    body: `
      <p class="lede">Escribe los números ${t('\\binom{n}{k}')} en filas, <i>n</i> = 0, 1, 2, … Cada entrada es la suma de las dos que tiene arriba: la <b>identidad de Pascal</b>,</p>
      <div class="eq">${tex("\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}.")}</div>
      <p>¿Por qué? Fija un elemento de los <i>n</i>. Un subconjunto de <i>k</i> elementos lo contiene (se eligen los otros ${t("k - 1")} de entre ${t("n - 1")}) o no lo contiene (se eligen los <i>k</i> de entre ${t("n - 1")}).</p>
      <p>Las filas son los coeficientes de las potencias de una suma. El <b>teorema del binomio</b>:</p>
      <div class="eq">${tex("(x+y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^{k}")}</div>
      <p>pues cada término toma <i>y</i> de <i>k</i> de los <i>n</i> factores. Por ejemplo, ${t('(x+y)^4')} = ${M.binom(4)}.</p>
      <p>Al hacer <i>x</i> = <i>y</i> = 1 se obtiene ${t("\\sum_k \\binom{n}{k} = 2^n")}: la fila 6 suma ${M.rowSum(6)} = 2<sup>6</sup>, el número de subconjuntos de un conjunto de 6 elementos, como en 3.1.</p>
      <p>El triángulo lleva el nombre del tratado de Blaise Pascal de 1654, pero aparece siglos antes en China (Yang Hui, 1261), Persia e India.</p>
    `,
    cam: cam('pascal'), lit: 'triangle', look: {}, scene: 'pascal',
    fig: "Triángulo de Pascal",
  },
  {
    kicker: '4.5', title: "El principio de las casillas", sub: "más palomas que casillas",
    body: `
      <p class="lede">Si más de <i>k</i> objetos se meten en <i>k</i> cajas, alguna caja recibe al menos dos. Es obvio, y sorprendentemente poderoso.</p>
      <p>Entre cualesquiera ${M.PIGEONS} personas, dos cumplen años el mismo mes: los ${M.HOLES} meses son las cajas, y ${M.PIGEONS} &gt; ${M.HOLES}. La figura las va dejando caer; la ${M.PIGEONS}.ª persona ya no tiene un lugar nuevo adonde ir. El principio no dice <i>cuál</i> mes, solo que alguno debe repetirse.</p>
      <p><b>Generalizado:</b> si <i>N</i> objetos se meten en <i>k</i> cajas, alguna caja contiene al menos ${t("\\lceil N/k \\rceil")}. Entre 100 personas, al menos ${t("\\lceil 100/12 \\rceil")} = ${M.ceilDiv(100, 12)} cumplen años el mismo mes.</p>
      <p>Tres más:</p>
      <ul>
        <li>Elige 6 enteros cualesquiera del 1 al 10: dos de ellos suman 11. (Las cajas son los 5 pares {1, 10}, {2, 9}, {3, 8}, {4, 7}, {5, 6}.)</li>
        <li>En cualquier grupo de personas, dos tienen el mismo número de amigos dentro del grupo. (Con <i>n</i> personas, las cantidades van de 0 a <i>n</i> − 1, pero 0 y <i>n</i> − 1 no pueden darse a la vez.)</li>
        <li>Una función de un conjunto finito más grande a uno más pequeño no puede ser inyectiva (capítulo 3).</li>
      </ul>
    `,
    cam: cam('pigeon'), lit: 'people13', look: {}, scene: 'pigeon',
    fig: "Trece cumpleaños, doce meses",
  },
  {
    kicker: '4.6', title: "Inclusión-exclusión", sub: "suma, resta los traslapes, vuelve a sumar",
    body: `
      <p class="lede">¿Cuántos de los números del 1 al ${M.N100} son divisibles entre 2 o entre 3?</p>
      <p>${M.BY2} son divisibles entre 2 y ${M.BY3} entre 3. Pero ${M.BY2} + ${M.BY3} cuenta dos veces los múltiplos de 6, y hay ${M.BY6} de ellos (${t("\\lfloor 100/6 \\rfloor")}). Réstalos una vez:</p>
      <div class="eq">${tex(`|A \\cup B| = |A| + |B| - |A \\cap B| = ${M.BY2} + ${M.BY3} - ${M.BY6} = ${M.BY2OR3}.`)}</div>
      <p>En la figura, los mosaicos azules son múltiplos de 2, los rojos múltiplos de 3 y los oscuros ambos. ${M.N100 - M.BY2OR3} números no son ni lo uno ni lo otro.</p>
      <p>Con tres conjuntos, se suman los individuales, se restan los pares y se vuelve a sumar la tripleta, que se sumó tres veces y se restó tres veces:</p>
      <div class="eq">${tex("|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|")}</div>
      <p>Divisibles entre 2, 3 o 5: ${M.by(2)} + ${M.by(3)} + ${M.by(5)} − ${M.by(6)} − ${M.by(10)} − ${M.by(15)} + ${M.by(30)} = ${M.BY235}. El patrón continúa para cualquier cantidad de conjuntos, con signos alternados.</p>
    `,
    cam: cam('incl', { dx: 1 }), lit: 'hundred', look: {}, scene: 'incl',
    fig: "Divisibles entre 2 o 3",
  },
  {
    kicker: '4.7', title: "Relaciones de recurrencia", sub: "contar apoyándose en casos más pequeños",
    body: `
      <p class="lede">A veces la cuenta para <i>n</i> se describe más fácilmente a partir de las cuentas para <i>n</i> más pequeñas. Esa descripción es una <b>relación de recurrencia</b>.</p>
      <p><b>Las torres de Hanoi.</b> Mueve una pila de discos de la varilla A a la C, un disco a la vez, sin poner nunca un disco grande sobre uno pequeño. Para mover <i>n</i> discos: mueve los ${t("n - 1")} de arriba a B, mueve el más grande a C y luego mueve los ${t("n - 1")} encima de él. Así, el número de movimientos cumple</p>
      <div class="eq">${tex("T(n) = 2\\,T(n-1) + 1, \\qquad T(1) = 1.")}</div>
      <p>Eso da 1, 3, 7, 15, …, y la inducción (capítulo 2) demuestra que ${t("T(n) = 2^n - 1")}. La figura resuelve ${M.DISCS} discos en ${M.hanoiMoves(M.DISCS)} movimientos. Los ${M.LEGEND} discos de la leyenda tomarían ${t('2^{64} - 1')} ≈ ${M.LEGEND_MOVES.toExponential(1).replace('e+', ' × 10<sup>')}</sup> movimientos: a uno por segundo, unos ${Math.round(M.LEGEND_YEARS / 1e9)} mil millones de años.</p>
      <p>Los <b>números de Fibonacci</b> se definen con ${t("F_n = F_{n-1} + F_{n-2}")} y ${t("F_1 = F_2 = 1")}: ${M.FIB.join(', ')}, … Cuentan, por ejemplo, las maneras de subir <i>n</i> − 1 escalones dando pasos de 1 o 2: el último paso es de 1 o de 2, lo que divide la cuenta en los dos casos más pequeños.</p>
      <p>Las recurrencias describen el tiempo de ejecución de los algoritmos recursivos: la ${t("T(n) = 2T(n/2) + n")} del ordenamiento por mezcla se resuelve en aproximadamente ${t("n \\log_2 n")}.</p>
    `,
    cam: cam('hanoi'), lit: 'discs', look: {}, scene: 'hanoi',
    fig: "Las torres de Hanoi",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  lock: { text: `Un candado de cuatro ruedas: ${M.DIGITS} opciones en cada rueda, elegidas de forma independiente.`, facts: s => [['code', M.openAt(at(s, 'open')).code], ['codes', n0(M.CODES)]] },
  outfitTree: { text: "El árbol de decisiones. Cada nivel es un paso; cada camino de la raíz a una hoja es un atuendo.", facts: () => [['outfits', `${O.join(' × ')} = ${M.OUTFITS}`]] },
  runners: { text: `${M.RUNNERS} corredores, cualquiera de los cuales puede ganar.`, facts: () => [["todos los órdenes de llegada", n0(M.fact(M.RUNNERS))]] },
  podium: { text: "Oro, plata, bronce: importa el orden y ningún corredor ocupa dos lugares.", facts: () => [['ways', `${M.RUNNERS}·${M.RUNNERS - 1}·${M.RUNNERS - 2} = ${M.PODIUMS}`]] },
  shakes: { text: "Un saludo de mano por cada par de personas. Un par no tiene orden.", facts: s => [['drawn', M.combAt(at(s, 'comb')).k], ['total', `C(${M.PEOPLE}, 2) = ${M.SHAKES}`]] },
  people: { text: `${M.PEOPLE} personas, cada una saludando de mano a las otras ${M.PEOPLE - 1}.`, facts: () => [["pares ordenados", M.P(M.PEOPLE, 2)], ['handshakes', M.SHAKES]] },
  triangle: { text: "El triángulo de Pascal: la fila n contiene C(n, 0) … C(n, n), cada una la suma de las dos de arriba.", facts: s => { const n = M.pascalAt(at(s, 'pascal')).n; return [['row', n], ['sum', `${M.rowSum(n)} = 2^${n}`]]; } },
  months: { text: "Los doce meses: las cajas.", facts: () => [['boxes', M.HOLES]] },
  people13: { text: `${M.PIGEONS} personas repartidas en sus meses de nacimiento. La ${M.PIGEONS}.ª tiene que compartir.`, facts: s => [['placed', Math.min(M.pigeonAt(at(s, 'pigeon')).k, M.PIGEONS)]] },
  hundred: { text: "Los números del 1 al 100 en filas de diez. Azul: divisibles entre 2. Rojo: entre 3. Oscuro: entre ambos, es decir, entre 6.", facts: () => [["entre 2", M.BY2], ["entre 3", M.BY3], ["entre 6", M.BY6], ["entre 2 o 3", M.BY2OR3]] },
  pegs: { text: "Tres varillas. Solo el disco de arriba de una varilla puede moverse, y nunca sobre uno más pequeño.", facts: () => [['pegs', 3]] },
  discs: { text: `${M.DISCS} discos, movidos en ${M.hanoiMoves(M.DISCS)} movimientos: T(n) = 2T(n − 1) + 1 = 2ⁿ − 1.`, facts: s => [['move', `${M.hanoiAt(at(s, 'hanoi')).k} of ${M.MOVES.length}`]] },
};
