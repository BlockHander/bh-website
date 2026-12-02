// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const [m7, m5] = M.ODD;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Demostraciones e inducción", sub: "por qué comprobar ejemplos no basta",
    body: `
      <p class="lede">En 1772, Leonhard Euler notó que ${t("n^2 + n + 41")} da un primo para <i>n</i> = 0, 1, 2, 3, … La figura traza cada valor como una barra, azul mientras es primo.</p>
      <p>Sigue siendo primo en 40 valores seguidos, de <i>n</i> = 0 a ${M.FIRST_FAIL - 1}. Luego, en <i>n</i> = ${M.FIRST_FAIL} da ${M.FAIL_VAL} = ${M.FAIL_ROOT} × ${M.FAIL_ROOT}. (Tenía que fallar para entonces: en <i>n</i> = 40 la fórmula es 40 · 41 + 41 = 41 · 41.)</p>
      <p>Cuarenta ejemplos que la confirmaban no hicieron verdadera la afirmación «siempre es primo». Una <b>demostración</b> es un argumento de que una proposición se cumple en todos los casos, construido a partir de definiciones, axiomas y proposiciones ya demostradas, con cada paso siguiendo una regla de inferencia (capítulo 1).</p>
      <p>Este capítulo es una caja de herramientas de métodos de demostración: la demostración directa (2.1), la demostración por contrapositiva y por contradicción (2.2), la inducción matemática (2.3) y la inducción fuerte (2.4), y cómo puede fallar una inducción (2.5).</p>
    `,
    cam: cam('open'), lit: 'bars', look: {}, scene: 'open',
    fig: "Primo, primo, primo … no es primo",
  },
  {
    kicker: '2.1', title: "Demostración directa", sub: "de la hipótesis, paso a paso, hasta la conclusión",
    body: `
      <p class="lede">Para demostrar <i>p</i> → <i>q</i> directamente, supón <i>p</i> y usa definiciones y hechos conocidos para llegar a <i>q</i>.</p>
      <p>Las definiciones sostienen la demostración. Un entero <i>n</i> es <b>par</b> si ${t("n = 2k")} para algún entero <i>k</i>, e <b>impar</b> si ${t("n = 2k + 1")}.</p>
      <p><b>Afirmación.</b> La suma de dos enteros impares es par.</p>
      <p><b>Demostración.</b> Sean los enteros impares ${t("2a + 1")} y ${t("2b + 1")}, con <i>a</i> y <i>b</i> enteros. Entonces</p>
      <div class="eq">${tex(String.raw`(2a + 1) + (2b + 1) = 2a + 2b + 2 = 2(a + b + 1).`)}</div>
      <p>Como ${t("a + b + 1")} es un entero, la suma es par. ∎</p>
      <p>La figura lo dibuja para ${m7} y ${m5}: cada número impar son pares de unidades con una sobrante (en rojo). Juntas, las dos sobrantes forman un par más: ${m7} + ${m5} = ${M.SUM} = 2 · ${M.SUM / 2}. El dibujo es un caso; el álgebra cubre todos los <i>a</i> y <i>b</i> a la vez.</p>
      <p>Fíjate en los nombres: dos letras <i>distintas</i>, <i>a</i> y <i>b</i>. Escribir ambos impares como ${t("2k + 1")} supondría en silencio que son iguales, y solo demostraría que ${t("n + n")} es par.</p>
    `,
    cam: cam('direct'), lit: 'odds', look: {}, scene: 'direct',
    fig: "Impar más impar",
  },
  {
    kicker: '2.2', title: "Contrapositiva y contradicción", sub: "demostrar una proposición por su otra cara",
    body: `
      <p class="lede">Cuando una demostración directa se atora, ayudan dos métodos indirectos.</p>
      <p><b>Demostración por contrapositiva.</b> Como <i>p</i> → <i>q</i> ≡ ¬<i>q</i> → ¬<i>p</i> (1.2), se demuestra la segunda en su lugar. <b>Afirmación:</b> si ${t('n^2')} es par, entonces <i>n</i> es par. <b>Demostración:</b> supón que <i>n</i> es impar, ${t("n = 2k + 1")}. Entonces ${t("n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1")} es impar. Así, un <i>n</i> impar da un ${t('n^2')} impar, que es la contrapositiva. ∎</p>
      <p><b>Demostración por contradicción.</b> Supón que la proposición es falsa y deduce algo imposible. <b>Afirmación:</b> ${t(String.raw`\sqrt{2}`)} es irracional. <b>Demostración:</b> supón ${t(String.raw`\sqrt{2} = a/b`)} como fracción irreducible. Entonces ${t("a^2 = 2b^2")}, así que ${t('a^2')} es par, así que <i>a</i> es par (la afirmación recién demostrada): ${t("a = 2c")}. Luego ${t("4c^2 = 2b^2")}, así que ${t("b^2 = 2c^2")} y <i>b</i> también es par. Que ambos sean pares contradice que la fracción sea irreducible. ∎</p>
      <p><b>La demostración de Euclides de que hay una infinidad de primos</b> (Elementos, libro IX, proposición 20) es el otro clásico. Supón que los primos fueran solo ${t("p_1, \\dots, p_k")}. Sea ${t("N = p_1 p_2 \\cdots p_k + 1")}. Al dividir <i>N</i> entre cualquier ${t('p_i')} queda residuo 1, así que ninguno de ellos divide a <i>N</i>. Pero <i>N</i> &gt; 1 tiene algún factor primo, que no está en la lista: una contradicción.</p>
      ${tbl(["primos usados", "<i>N</i>", "factores de <i>N</i>"], M.EUCLID.map(([k, N, f]) => [M.PRIMES.slice(0, k).join(', '), N, f.join(' × ')]))}
      <p>Ojo: <i>N</i> no tiene por qué ser primo. Con los primeros ${M.NOT_PRIME_K} primos, ${M.EUCLID[M.NOT_PRIME_K - 1][1]} = ${M.EUCLID[M.NOT_PRIME_K - 1][2].join(' × ')}. La demostración solo necesita que los factores primos de <i>N</i> sean nuevos.</p>
    `,
    cam: cam('contra'), lit: 'newPrime', look: {}, scene: 'contra',
    fig: "Los primos de Euclides",
  },
  {
    kicker: '2.3', title: "Inducción matemática", sub: "un primer dominó, y cada dominó que derriba al siguiente",
    body: `
      <p class="lede">Para demostrar una proposición <i>P</i>(<i>n</i>) para todo entero <i>n</i> ≥ 1, la <b>inducción</b> demuestra dos cosas:</p>
      <ul>
        <li><b>paso base:</b> <i>P</i>(1) es verdadera;</li>
        <li><b>paso inductivo:</b> para todo <i>k</i> ≥ 1, si <i>P</i>(<i>k</i>) es verdadera (la <b>hipótesis de inducción</b>), entonces <i>P</i>(<i>k</i> + 1) es verdadera.</li>
      </ul>
      <p>Entonces <i>P</i>(1) da <i>P</i>(2), que da <i>P</i>(3), y así sucesivamente, como una fila de dominós.</p>
      <p><b>Afirmación.</b> ${t(String.raw`1 + 2 + \cdots + n = \dfrac{n(n+1)}{2}`)} para todo <i>n</i> ≥ 1.</p>
      <p><b>Base.</b> ${t(String.raw`1 = \tfrac{1 \cdot 2}{2}`)}.</p>
      <p><b>Paso inductivo.</b> Supón ${t(String.raw`1 + \cdots + k = \tfrac{k(k+1)}{2}`)}. Suma ${t("k + 1")} a ambos lados:</p>
      <div class="eq">${tex(String.raw`1 + \cdots + k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2},`)}</div>
      <p>que es la fórmula para ${t("k + 1")}. ∎</p>
      <p>La figura muestra por qué la fórmula es verdadera. La suma es una escalera de <i>n</i> columnas. Una segunda escalera, boca abajo, encaja encima y forma un rectángulo de <i>n</i> por <i>n</i> + 1, así que el doble de la suma es ${t('n(n+1)')}. Para <i>n</i> = ${M.NMAX}: 1 + 2 + … + ${M.NMAX} = ${M.NMAX} · ${M.NMAX + 1} / 2 = ${M.tri(M.NMAX)}. Se cuenta que el joven Gauss halló así que 1 + … + 100 = ${M.tri(100)}.</p>
    `,
    cam: cam('induct'), lit: 'copy', look: {}, scene: 'induct',
    fig: "La escalera, duplicada",
  },
  {
    kicker: '2.4', title: "Inducción fuerte", sub: "apoyándose en todos los casos anteriores, no solo en el último",
    body: `
      <p class="lede">En la <b>inducción fuerte</b>, el paso inductivo puede suponer <i>P</i>(<i>j</i>) para <i>todo</i> <i>j</i> hasta <i>k</i>, no solo <i>P</i>(<i>k</i>). Demuestra las mismas proposiciones que la inducción ordinaria, pero algunas demostraciones necesitan remontarse más atrás.</p>
      <p><b>Afirmación.</b> Toda cantidad de franqueo de ${M.FROM} centavos o más puede formarse con estampillas de ${M.STAMPS[0]} y de ${M.STAMPS[1]} centavos.</p>
      <p><b>Base.</b> Cuatro casos, ${M.BASES.join(', ')}:</p>
      ${tbl(['cents', 'stamps'], M.BASES.map(n => [n, M.make(n).join(' + ')]))}
      <p><b>Paso inductivo.</b> Sea <i>k</i> ≥ ${M.BASES.at(-1)} y supón que se puede formar toda cantidad de ${M.FROM} a <i>k</i>. Entonces ${t("k + 1 - 4 = k - 3")} es al menos ${M.FROM} y a lo más <i>k</i>, así que se puede formar; agrega una estampilla de 4 centavos para obtener ${t("k + 1")}. ∎</p>
      <p>El paso se remonta cuatro casos, y por eso necesita cuatro bases. En la figura, cada fila a partir de ${M.FROM + 4} es la fila cuatro lugares arriba más una estampilla roja de 4 centavos.</p>
      <p>La cota es exacta: ${M.LAST_GAP} centavos no se pueden formar (ni ${M.NO_WAY.slice(0, -1).join(', ')}). La inducción fuerte también es la manera de demostrar que todo entero ≥ 2 es un producto de primos: <i>k</i> + 1 es primo o es un producto de dos números menores, cada uno cubierto por la hipótesis.</p>
    `,
    cam: cam('strong'), lit: 'stampRows', look: {}, scene: 'strong',
    fig: "Franqueo con estampillas de 4 y de 5",
  },
  {
    kicker: '2.5', title: "Cuando la inducción sale mal", sub: "¿todos los caballos son del mismo color?",
    body: `
      <p class="lede">Una demostración por inducción es tan buena como su paso más débil. La famosa falsa demostración de George Pólya muestra cómo un paso puede fallar en silencio para un valor de <i>k</i>.</p>
      <p><b>«Afirmación».</b> En cualquier grupo de <i>n</i> caballos, todos son del mismo color.</p>
      <p><b>«Base».</b> Un caballo tiene el mismo color que sí mismo. Verdadero.</p>
      <p><b>«Paso».</b> Toma <i>k</i> + 1 caballos. Los primeros <i>k</i> son de un color por la hipótesis, y los últimos <i>k</i> también. Los dos grupos se traslapan, así que los <i>k</i> + 1 comparten un color.</p>
      <p>El error: los dos grupos comparten ${t("k - 1")} caballos. Para <i>k</i> + 1 = ${M.HMAX} comparten ${M.overlap(M.HMAX)}, pero para <i>k</i> + 1 = 2 no comparten <b>ninguno</b>: el primer caballo y el segundo caballo son grupos separados, y nada une sus colores. El paso de 1 a 2 falla, así que ningún dominó posterior se derriba.</p>
      <p>La lección: el paso inductivo debe cumplirse para <b>todo</b> <i>k</i> desde la base en adelante. Revisa a mano el caso más pequeño del paso.</p>
      <p>Un <b>contraejemplo</b> es la otra manera de mostrar que una afirmación es falsa: un caso en el que falla, como <i>n</i> = ${M.FIRST_FAIL} para el polinomio de Euler.</p>
    `,
    cam: cam('horses'), lit: 'overlap', look: {}, scene: 'horses',
    fig: "El paso de 1 a 2",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  bars: { text: "n² + n + 41 para n de 0 a 40. Azul: primo. La barra roja es el primer valor que no lo es.", facts: s => { const k = M.openAt(at(s, 'open')).k; return [['n', k], ['value', M.euler(k)], ['prime', M.isPrime(M.euler(k)) ? 'yes' : 'no']]; } },
  odds: { text: `Dos números impares, ${m7} = 2·${M.halves(m7)} + 1 y ${m5} = 2·${M.halves(m5)} + 1, como pares con una unidad sobrante. Las dos sobrantes forman un par.`, facts: () => [['sum', M.SUM], ['pairs', M.SUM / 2]] },
  primes: { text: "Una lista de primos, supuestamente todos.", facts: s => [["primos usados", M.contraAt(at(s, 'contra')).k]] },
  euclidN: { text: "N = el producto de los primos de la lista, más 1. Cada primo de la lista deja residuo 1, así que ninguno divide a N.", facts: s => [['N', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][1]]] },
  newPrime: { text: "Un factor primo de N. No puede estar en la lista, así que la lista no tenía todos los primos.", facts: s => [['factors', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][2].join(' × ')]] },
  stairs: { text: "La suma 1 + 2 + … + n como una escalera de n columnas.", facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['n', n], ['sum', M.triSum(n)]]; } },
  copy: { text: "La misma escalera volteada. Junto con la primera llena un rectángulo de n por (n + 1), así que el doble de la suma es n(n + 1).", facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['rectangle', `${n} × ${n + 1} = ${n * (n + 1)}`]]; } },
  stampRows: { text: `Franqueo de ${M.FROM} a ${M.SROWS.at(-1)} centavos. Las primeras cuatro filas son las bases; cada fila posterior agrega una estampilla de 4 centavos a la fila cuatro lugares arriba.`, facts: () => [['bases', M.BASES.join(', ')], ["mayor imposible", `${M.LAST_GAP}¢`]] },
  horses: { text: "Una fila de n + 1 caballos, dividida en los primeros n y los últimos n.", facts: s => [['horses', M.horsesAt(at(s, 'horses')).n1]] },
  overlap: { text: "Los dos grupos de n. El argumento necesita un caballo en ambos; con 2 caballos no hay ninguno.", facts: s => { const n1 = M.horsesAt(at(s, 'horses')).n1; return [['shared', M.overlap(n1)]]; } },
};
