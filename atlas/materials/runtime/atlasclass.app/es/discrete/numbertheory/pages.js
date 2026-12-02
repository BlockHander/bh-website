// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const R = M.RSA;
const neg = x => (x < 0 ? `(−${-x})` : String(x));

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Teoría de números", sub: "los enteros, divididos",
    body: `
      <p class="lede">Son las ${M.START}. Dentro de ${M.ADD} horas serán las ${M.END}, no las ${M.START + M.ADD}. Un reloj cuenta <b>módulo 12</b>: conserva solo el residuo al dividir entre 12.</p>
      <div class="eq">${tex(`${M.START} + ${M.ADD} = ${M.START + M.ADD} \\equiv ${M.END} \\pmod{12}`)}</div>
      <p>La misma aritmética te dice que ${M.DAYS_AHEAD} días después de un lunes cae en ${M.DAY_AFTER}, porque ${M.DAYS_AHEAD} = 7 · ${Math.floor(M.DAYS_AHEAD / 7)} + ${M.mod(M.DAYS_AHEAD, 7)}: las semanas completas no cambian nada, y los ${M.mod(M.DAYS_AHEAD, 7)} que sobran avanzan el día.</p>
      <p>La teoría de números estudia los enteros mediante la divisibilidad y los residuos. Antes considerada la más pura de las matemáticas, hoy protege casi todas las conexiones de internet: el sistema RSA del final de este capítulo está construido por completo con estas ideas.</p>
      <p>El capítulo cubre la divisibilidad y los primos (5.1), el máximo común divisor y el algoritmo de Euclides (5.2), la aritmética modular (5.3), los inversos y el pequeño teorema de Fermat (5.4) y RSA (5.5).</p>
    `,
    cam: cam('open'), lit: 'hand', look: {}, scene: 'open',
    fig: "Aritmética módulo 12",
  },
  {
    kicker: '5.1', title: "Divisibilidad y primos", sub: "la criba de Eratóstenes",
    body: `
      <p class="lede">Para los enteros <i>a</i> ≠ 0 y <i>b</i>, <i>a</i> <b>divide</b> a <i>b</i>, y se escribe ${t("a \\mid b")}, si ${t("b = ak")} para algún entero <i>k</i>. Entonces <i>a</i> es un <b>divisor</b> (factor) de <i>b</i> y <i>b</i> es un <b>múltiplo</b> de <i>a</i>.</p>
      <p><b>El algoritmo de la división.</b> Para cualquier entero <i>a</i> y cualquier <i>d</i> positivo existen <i>q</i> y <i>r</i> únicos con ${t("a = dq + r")} y ${t("0 \\le r < d")}. El residuo <i>r</i> es ${t("a \\bmod d")}.</p>
      <p>Un entero <i>p</i> &gt; 1 es <b>primo</b> si sus únicos divisores positivos son 1 y <i>p</i>; en caso contrario es <b>compuesto</b>. El 1 no es ni lo uno ni lo otro.</p>
      <p><b>El teorema fundamental de la aritmética:</b> todo entero mayor que 1 es un producto de primos de exactamente una manera, salvo el orden. ${[360, 1001, 2026].map(n => `${n} = ${M.factor(n).join(' · ')}`).join('; ')}.</p>
      <p><b>La criba de Eratóstenes</b> halla los primos hasta <i>n</i>: tacha los múltiplos de 2 (pero no el 2), luego los del siguiente número que queda, el 3, luego los del 5, y así sucesivamente. Lo que sobrevive es primo. Basta cribar con los primos hasta ${t('\\sqrt{n}')}, porque un número compuesto tiene un factor no mayor que su raíz cuadrada. Para <i>n</i> = ${M.SIEVE_N} eso significa ${M.SIEVERS.join(', ')}, y sobreviven ${M.PRIMES.length} primos:</p>
      <p>${M.PRIMES.join(', ')}.</p>
      <p>Hay una infinidad de primos (Euclides, capítulo 2), pero se vuelven más escasos: el <b>teorema de los números primos</b> dice que cerca de <i>x</i> aproximadamente 1 de cada ${t("\\ln x")} números es primo.</p>
    `,
    cam: cam('sieve'), lit: 'sieve', look: {}, scene: 'sieve',
    fig: "La criba de Eratóstenes",
  },
  {
    kicker: '5.2', title: "El máximo común divisor", sub: "El algoritmo de Euclides",
    body: `
      <p class="lede">El <b>máximo común divisor</b> ${t("\\gcd(a, b)")} es el mayor entero que divide tanto a <i>a</i> como a <i>b</i>. Dos números con mcd 1 son <b>primos relativos</b>.</p>
      <p>Listar divisores es lento con números grandes. El <b>algoritmo de Euclides</b> (Elementos, libro VII, c. 300 a. C.) es rápido y se apoya en un solo hecho: ${t("\\gcd(a, b) = \\gcd(b, a \\bmod b)")}, pues todo lo que divide a <i>a</i> y a <i>b</i> también divide a ${t("a - qb")}. Divide, conserva el residuo y repite hasta que sea 0:</p>
      ${tbl(['step', 'division', 'remainder'], M.STEPS.map(([a, b, q, r], i) => [i + 1, `${a} = ${q} · ${b} + ${r}`, r]))}
      <p>El último residuo distinto de cero es el mcd: ${t(`\\gcd(${M.GA}, ${M.GB}) = ${M.GCD}`)}.</p>
      <p>La figura lo dibuja como geometría. De un rectángulo de ${M.GA} por ${M.GB} se cortan los cuadrados más grandes que caben (dos de ${M.GB}) y luego, de lo que queda (${M.STEPS[0][3]} por ${M.GB}), otra vez los cuadrados más grandes, y así sucesivamente. Los cuadrados que por fin caben exactamente tienen lado ${M.GCD}, y ${M.GCD} cuadrados cubren todo el rectángulo.</p>
      <p><b>La identidad de Bézout:</b> el mcd siempre es una combinación de los dos números. Al recorrer los pasos hacia atrás, ${M.GCD} = ${neg(M.BEZ[0])} · ${M.GA} + ${neg(M.BEZ[1])} · ${M.GB}. Así se hallan los inversos en 5.4.</p>
      <p>El <b>mínimo común múltiplo</b> se sigue de ahí: ${t("\\operatorname{lcm}(a, b) = ab / \\gcd(a, b)")}, aquí ${M.GA} · ${M.GB} / ${M.GCD} = ${M.LCM}.</p>
    `,
    cam: cam('gcd'), lit: 'squares', look: {}, scene: 'gcd',
    fig: "Cuadrados a partir de un rectángulo",
  },
  {
    kicker: '5.3', title: "Aritmética modular", sub: "congruencia módulo n",
    body: `
      <p class="lede">Los enteros <i>a</i> y <i>b</i> son <b>congruentes módulo n</b>, ${t("a \\equiv b \\pmod n")}, cuando <i>n</i> divide a ${t("a - b")}: dejan el mismo residuo al dividirse entre <i>n</i>. Esta es la relación de equivalencia de 3.4, con <i>n</i> clases.</p>
      <p>La congruencia respeta la suma y la multiplicación. Si ${t("a \\equiv b")} y ${t("c \\equiv d \\pmod n")}, entonces</p>
      <div class="eq">${tex("a + c \\equiv b + d \\quad\\text{and}\\quad ac \\equiv bd \\pmod n.")}</div>
      <p>Así que puedes reducir en cada paso y mantener los números pequeños. La última cifra de ${t('7^{100}')}: las potencias de 7 terminan en 7, 9, 3, 1, 7, … y se repiten cada 4, y 100 es múltiplo de 4, así que ${t('7^{100}')} termina en ${M.powmod(7, 100, 10)}.</p>
      <p>La figura es la <b>tabla de multiplicar módulo 7</b>. Cada fila enumera cada residuo distinto de cero exactamente una vez, y por eso cada fila contiene un 1: todo número distinto de cero tiene un compañero cuyo producto con él es 1. Eso funciona porque 7 es primo.</p>
      <p>Módulo 6 falla. La fila del 2 es ${M.ROW2_MOD6.join(', ')}: nunca llega a 1, porque ${t("\\gcd(2, 6) = 2")}.</p>
      <p>Usos cotidianos: dígitos verificadores (un ISBN-13 es válido cuando una suma ponderada de sus dígitos es ≡ 0 mod 10), tablas hash (se guarda una clave en la posición ${t("k \\bmod m")}) y calendarios.</p>
    `,
    cam: cam('table'), lit: 'modTable', look: {}, scene: 'table',
    fig: "Multiplicación módulo 7",
  },
  {
    kicker: '5.4', title: "Los inversos y el pequeño teorema de Fermat", sub: "división, mod n",
    body: `
      <p class="lede">Un <b>inverso</b> de <i>a</i> módulo <i>n</i> es un número ${t("\\bar a")} con ${t("a \\bar a \\equiv 1 \\pmod n")}. Te permite dividir: resuelve ${t("ax \\equiv b")} como ${t("x \\equiv \\bar a b")}.</p>
      <p>El inverso existe exactamente cuando ${t("\\gcd(a, n) = 1")}, y Bézout (5.2) lo encuentra: si ${t("sa + tn = 1")}, entonces ${t("sa \\equiv 1")}. Módulo 7, el inverso de 3 es ${M.inverse(3, 7)}, pues 3 · ${M.inverse(3, 7)} = ${3 * M.inverse(3, 7)} = 2 · 7 + 1.</p>
      <p>El <b>pequeño teorema de Fermat</b> (1640): si <i>p</i> es primo y <i>p</i> no divide a <i>a</i>, entonces</p>
      <div class="eq">${tex("a^{p-1} \\equiv 1 \\pmod p.")}</div>
      <p>La figura multiplica por ${M.BASE} una y otra vez módulo ${M.P7}: ${M.POWERS.join(', ')}. Después de ${M.P7 - 1} pasos vuelve a 1, así que ${t(`${M.BASE}^{${M.P7 - 1}} \\equiv 1 \\pmod{${M.P7}}`)}. Aquí las potencias recorren todos los residuos distintos de cero, así que 3 es una <b>raíz primitiva</b> módulo 7.</p>
      <p>Por qué se cumple: multiplicar los residuos 1, …, <i>p</i> − 1 por <i>a</i> solo los reordena (cada fila de la tabla de 5.3 es un reordenamiento). Entonces los productos coinciden: ${t("a^{p-1}(p-1)! \\equiv (p-1)!")}, y al cancelar ${t('(p-1)!')} queda ${t("a^{p-1} \\equiv 1")}.</p>
      <p>Una consecuencia: ${t('a^{p-2}')} es el inverso de <i>a</i> módulo <i>p</i>. Y las potencias enormes se reducen: ${t("3^{100} \\bmod 7")}: 100 = 6 · 16 + 4, así que es ${t("3^4 \\bmod 7")} = ${M.powmod(3, 100, 7)}.</p>
    `,
    cam: cam('powers'), lit: 'powers', look: {}, scene: 'powers',
    fig: "Potencias de 3, módulo 7",
  },
  {
    kicker: '5.5', title: "RSA", sub: "un candado público que solo abre una llave",
    body: `
      <p class="lede">En 1977, Rivest, Shamir y Adleman publicaron una manera de que cualquiera envíe un secreto a alguien a quien nunca ha conocido. Su seguridad descansa en una asimetría: multiplicar dos primos grandes es fácil, y se cree que separar el producto de nuevo en ellos es muy difícil.</p>
      <p><b>Cómo se fabrican las claves</b> (con primos pequeños, para poder revisar la aritmética):</p>
      <ol>
        <li>Elige los primos <i>p</i> = ${R.p}, <i>q</i> = ${R.q}. Entonces <i>n</i> = <i>pq</i> = ${R.n}.</li>
        <li>Calcula ${t("\\varphi = (p-1)(q-1)")} = ${R.p - 1} · ${R.q - 1} = ${R.phi}.</li>
        <li>Elige <i>e</i> con ${t("\\gcd(e, \\varphi) = 1")}: <i>e</i> = ${R.e}.</li>
        <li>Halla <i>d</i>, el inverso de <i>e</i> módulo φ (5.4): <i>d</i> = ${R.d}, pues ${R.e} · ${R.d} = ${R.e * R.d} = ${(R.e * R.d - 1) / R.phi} · ${R.phi} + 1.</li>
      </ol>
      <p>Publica la <b>clave pública</b> (<i>n</i>, <i>e</i>) = (${R.n}, ${R.e}). Mantén en secreto la <b>clave privada</b> <i>d</i> = ${R.d}.</p>
      <p><b>Cifrar</b> un mensaje <i>m</i> &lt; <i>n</i>: ${t("c = m^e \\bmod n")}. Para <i>m</i> = ${R.m}: ${t(`${R.m}^{${R.e}} \\bmod ${R.n} = ${R.c}`)}.</p>
      <p><b>Descifrar:</b> ${t("m = c^d \\bmod n")}: ${t(`${R.c}^{${R.d}} \\bmod ${R.n} = ${R.back}`)}, el mensaje original de nuevo.</p>
      <p>Funciona porque ${t("ed \\equiv 1 \\pmod{\\varphi}")}, y el teorema de Fermat (en la forma de Euler) hace que ${t("m^{ed} \\equiv m \\pmod n")}. Para hallar <i>d</i>, un atacante necesita φ, que requiere <i>p</i> y <i>q</i>. Aquí cualquiera puede factorizar ${R.n}; las claves reales usan primos de cientos de dígitos, con los que ningún método conocido en computadoras ordinarias termina en un tiempo útil.</p>
    `,
    cam: cam('rsa'), lit: 'keys', look: {}, scene: 'rsa',
    fig: "Un mensaje a través de RSA",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  clock: { text: "Los enteros módulo 12: doce residuos en un círculo, así que contar más allá de 12 da la vuelta.", facts: () => [['residues', 12]] },
  hand: { text: `La manecilla avanza ${M.ADD} horas desde las ${M.START}.`, facts: () => [[`${M.START} + ${M.ADD}`, `${M.START + M.ADD} ≡ ${M.END}`]] },
  sieve: { text: `Los números del 1 al ${M.SIEVE_N}. Los múltiplos de ${M.SIEVERS.join(', ')} se tachan por turno; los que sobreviven (azul) son primos.`, facts: () => [['primes', M.PRIMES.length], ["primos de la criba", M.SIEVERS.join(', ')]] },
  rect: { text: `Un rectángulo de ${M.GA} por ${M.GB}: sus lados son los dos números.`, facts: () => [['gcd', M.GCD], ['lcm', M.LCM]] },
  squares: { text: "Los cuadrados más grandes que caben, cortados una y otra vez. El tamaño del último cuadrado divide todo lo anterior.", facts: s => [["cuadrados cortados", M.gcdAt(at(s, 'gcd')).k], ["último lado", M.GCD]] },
  modTable: { text: "Los productos a · b mod 7 para a, b = 1 a 6. Cada fila contiene del 1 al 6 una vez, así que cada una tiene un inverso.", facts: s => { const r = M.tableAt(at(s, 'table')).r + 1; return [['row', r], ['inverse', M.inverse(r, M.P7)]]; } },
  residues: { text: "Los residuos de 0 a 6 módulo 7.", facts: () => [['modulus', M.P7]] },
  powers: { text: `Potencias de ${M.BASE} módulo ${M.P7}: cada paso multiplica por ${M.BASE}. Después de ${M.P7 - 1} pasos la potencia es 1, como dice el teorema de Fermat.`, facts: s => { const k = Math.max(1, M.powersAt(at(s, 'powers')).k); return [['power', `3^${k} ≡ ${M.POWERS[k - 1]}`]]; } },
  message: { text: "El mensaje, codificado como un número menor que n.", facts: () => [['m', R.m]] },
  keys: { text: "La clave pública (n, e) cifra; la clave privada d descifra. d es el inverso de e módulo (p − 1)(q − 1).", facts: () => [['n', `${R.p} × ${R.q} = ${R.n}`], ['e', R.e], ['d', R.d]] },
  cipher: { text: "El texto cifrado: lo que ve quien espía.", facts: () => [['c', R.c]] },
};
