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
    kicker: "Capítulo 5", title: "Teoria dos números", sub: "os inteiros, divididos",
    body: `
      <p class="lede">São ${M.START} horas. Daqui a ${M.ADD} horas serão ${M.END} horas, e não ${M.START + M.ADD}. Um relógio conta <b>módulo 12</b>: ele guarda apenas o resto da divisão por 12.</p>
      <div class="eq">${tex(`${M.START} + ${M.ADD} = ${M.START + M.ADD} \\equiv ${M.END} \\pmod{12}`)}</div>
      <p>A mesma aritmética diz que ${M.DAYS_AHEAD} dias depois de uma segunda-feira cai em ${M.DAY_AFTER}, porque ${M.DAYS_AHEAD} = 7 · ${Math.floor(M.DAYS_AHEAD / 7)} + ${M.mod(M.DAYS_AHEAD, 7)}: semanas inteiras não mudam nada, e os ${M.mod(M.DAYS_AHEAD, 7)} que sobram avançam o dia.</p>
      <p>A teoria dos números estuda os inteiros por meio da divisibilidade e dos restos. Já chamada de a mais pura das matemáticas, hoje ela protege quase toda conexão da internet: o sistema RSA, no fim deste capítulo, é construído inteiramente a partir dessas ideias.</p>
      <p>O capítulo trata de divisibilidade e números primos (5.1), do máximo divisor comum e do algoritmo de Euclides (5.2), da aritmética modular (5.3), dos inversos e do pequeno teorema de Fermat (5.4) e do RSA (5.5).</p>`,
    cam: cam('open'), lit: 'hand', look: {}, scene: 'open',
    fig: "Aritmética módulo 12",
  },
  {
    kicker: '5.1', title: "Divisibilidade e números primos", sub: "o crivo de Eratóstenes",
    body: `
      <p class="lede">Para inteiros <i>a</i> ≠ 0 e <i>b</i>, <i>a</i> <b>divide</b> <i>b</i>, o que se escreve ${t("a \\mid b")}, se ${t("b = ak")} para algum inteiro <i>k</i>. Então <i>a</i> é um <b>divisor</b> (fator) de <i>b</i> e <i>b</i> é um <b>múltiplo</b> de <i>a</i>.</p>
      <p><b>O algoritmo da divisão.</b> Para qualquer inteiro <i>a</i> e qualquer <i>d</i> positivo existem <i>q</i> e <i>r</i> únicos com ${t("a = dq + r")} e ${t("0 \\le r < d")}. O resto <i>r</i> é ${t("a \\bmod d")}.</p>
      <p>Um inteiro <i>p</i> &gt; 1 é <b>primo</b> se seus únicos divisores positivos são 1 e <i>p</i>; caso contrário, é <b>composto</b>. O 1 não é nem um nem outro.</p>
      <p><b>O teorema fundamental da aritmética:</b> todo inteiro maior que 1 é um produto de primos de exatamente uma maneira, a menos da ordem. ${[360, 1001, 2026].map(n => `${n} = ${M.factor(n).join(' · ')}`).join('; ')}.</p>
      <p><b>O crivo de Eratóstenes</b> encontra os primos até <i>n</i>: risque os múltiplos de 2 (mas não o 2), depois os do próximo número que sobrou, o 3, depois os do 5, e assim por diante. O que sobrar é primo. Basta peneirar com os primos até ${t('\\sqrt{n}')}, porque um número composto tem um fator que não é maior que sua raiz quadrada. Para <i>n</i> = ${M.SIEVE_N}, isso significa ${M.SIEVERS.join(', ')}, e sobram ${M.PRIMES.length} primos:</p>
      <p>${M.PRIMES.join(', ')}.</p>
      <p>Há infinitos primos (Euclides, Capítulo 2), mas eles rareiam: o <b>teorema dos números primos</b> diz que, perto de <i>x</i>, cerca de 1 em cada ${t("\\ln x")} números é primo.</p>`,
    cam: cam('sieve'), lit: 'sieve', look: {}, scene: 'sieve',
    fig: "O crivo de Eratóstenes",
  },
  {
    kicker: '5.2', title: "O máximo divisor comum", sub: "O algoritmo de Euclides",
    body: `
      <p class="lede">O <b>máximo divisor comum</b> ${t("\\gcd(a, b)")} é o maior inteiro que divide tanto <i>a</i> quanto <i>b</i>. Dois números com mdc 1 são <b>primos entre si</b>.</p>
      <p>Listar divisores é lento para números grandes. O <b>algoritmo de Euclides</b> (Os Elementos, Livro VII, c. 300 a.C.) é rápido e se apoia em um único fato: ${t("\\gcd(a, b) = \\gcd(b, a \\bmod b)")}, pois tudo que divide <i>a</i> e <i>b</i> também divide ${t("a - qb")}. Divida, guarde o resto e repita até que ele seja 0:</p>
      ${tbl(['step', 'division', 'remainder'], M.STEPS.map(([a, b, q, r], i) => [i + 1, `${a} = ${q} · ${b} + ${r}`, r]))}
      <p>O último resto não nulo é o mdc: ${t(`\\gcd(${M.GA}, ${M.GB}) = ${M.GCD}`)}.</p>
      <p>A figura o desenha como geometria. De um retângulo ${M.GA} por ${M.GB} corte os maiores quadrados que cabem (dois ${M.GB}), depois, do que sobrou (${M.STEPS[0][3]} por ${M.GB}), de novo os maiores quadrados, e assim por diante. Os quadrados que finalmente cabem de forma exata têm lado ${M.GCD}, e ${M.GCD} quadrados ladrilham o retângulo inteiro.</p>
      <p><b>Identidade de Bézout:</b> o mdc é sempre uma combinação dos dois números. Percorrendo os passos de trás para frente, ${M.GCD} = ${neg(M.BEZ[0])} · ${M.GA} + ${neg(M.BEZ[1])} · ${M.GB}. É assim que se encontram inversos em 5.4.</p>
      <p>O <b>mínimo múltiplo comum</b> vem em seguida: ${t("\\operatorname{lcm}(a, b) = ab / \\gcd(a, b)")}, aqui ${M.GA} · ${M.GB} / ${M.GCD} = ${M.LCM}.</p>`,
    cam: cam('gcd'), lit: 'squares', look: {}, scene: 'gcd',
    fig: "Quadrados a partir de um retângulo",
  },
  {
    kicker: '5.3', title: "Aritmética modular", sub: "congruência módulo n",
    body: `
      <p class="lede">Os inteiros <i>a</i> e <i>b</i> são <b>congruentes módulo n</b>, ${t("a \\equiv b \\pmod n")}, quando <i>n</i> divide ${t("a - b")}: eles deixam o mesmo resto na divisão por <i>n</i>. Esta é a relação de equivalência de 3.4, com <i>n</i> classes.</p>
      <p>A congruência respeita a adição e a multiplicação. Se ${t("a \\equiv b")} e ${t("c \\equiv d \\pmod n")}, então</p>
      <div class="eq">${tex("a + c \\equiv b + d \\quad\\text{and}\\quad ac \\equiv bd \\pmod n.")}</div>
      <p>Assim, você pode reduzir a cada passo e manter os números pequenos. O último dígito de ${t('7^{100}')}: as potências de 7 terminam em 7, 9, 3, 1, 7, … repetindo-se a cada 4, e 100 é múltiplo de 4, então ${t('7^{100}')} termina em ${M.powmod(7, 100, 10)}.</p>
      <p>A figura é a <b>tabela de multiplicação módulo 7</b>. Cada linha lista cada resíduo não nulo exatamente uma vez, e por isso cada linha contém um 1: todo número não nulo tem um parceiro cujo produto com ele é 1. Isso funciona porque 7 é primo.</p>
      <p>Módulo 6, isso falha. A linha do 2 é ${M.ROW2_MOD6.join(', ')}: ela nunca chega a 1, porque ${t("\\gcd(2, 6) = 2")}.</p>
      <p>Usos do dia a dia: dígitos verificadores (um ISBN-13 é válido quando uma soma ponderada de seus dígitos é ≡ 0 mod 10), tabelas hash (guardar uma chave na posição ${t("k \\bmod m")}) e calendários.</p>`,
    cam: cam('table'), lit: 'modTable', look: {}, scene: 'table',
    fig: "Multiplicação módulo 7",
  },
  {
    kicker: '5.4', title: "Inversos e o pequeno teorema de Fermat", sub: "divisão, mod n",
    body: `
      <p class="lede">Um <b>inverso</b> de <i>a</i> módulo <i>n</i> é um número ${t("\\bar a")} com ${t("a \\bar a \\equiv 1 \\pmod n")}. Ele permite dividir: resolva ${t("ax \\equiv b")} como ${t("x \\equiv \\bar a b")}.</p>
      <p>O inverso existe exatamente quando ${t("\\gcd(a, n) = 1")}, e Bézout (5.2) o encontra: se ${t("sa + tn = 1")}, então ${t("sa \\equiv 1")}. Módulo 7, o inverso de 3 é ${M.inverse(3, 7)}, pois 3 · ${M.inverse(3, 7)} = ${3 * M.inverse(3, 7)} = 2 · 7 + 1.</p>
      <p><b>O pequeno teorema de Fermat</b> (1640): se <i>p</i> é primo e <i>p</i> não divide <i>a</i>, então</p>
      <div class="eq">${tex("a^{p-1} \\equiv 1 \\pmod p.")}</div>
      <p>A figura multiplica por ${M.BASE} repetidas vezes módulo ${M.P7}: ${M.POWERS.join(', ')}. Depois de ${M.P7 - 1} passos, volta a 1, então ${t(`${M.BASE}^{${M.P7 - 1}} \\equiv 1 \\pmod{${M.P7}}`)}. Aqui as potências passam por todos os resíduos não nulos, então 3 é uma <b>raiz primitiva</b> módulo 7.</p>
      <p>Por que vale: multiplicar os resíduos 1, …, <i>p</i> − 1 por <i>a</i> apenas os embaralha (cada linha da tabela de 5.3 é um rearranjo). Assim os produtos concordam: ${t("a^{p-1}(p-1)! \\equiv (p-1)!")}, e cancelando ${t('(p-1)!')} sobra ${t("a^{p-1} \\equiv 1")}.</p>
      <p>Uma consequência: ${t('a^{p-2}')} é o inverso de <i>a</i> módulo <i>p</i>. E potências enormes encolhem: ${t("3^{100} \\bmod 7")}: 100 = 6 · 16 + 4, então é ${t("3^4 \\bmod 7")} = ${M.powmod(3, 100, 7)}.</p>`,
    cam: cam('powers'), lit: 'powers', look: {}, scene: 'powers',
    fig: "Potências de 3, módulo 7",
  },
  {
    kicker: '5.5', title: "RSA", sub: "um cadeado público que só uma chave abre",
    body: `
      <p class="lede">Em 1977, Rivest, Shamir e Adleman publicaram uma forma de qualquer pessoa enviar um segredo a alguém que nunca conheceu. Sua segurança se apoia em uma assimetria: multiplicar dois primos grandes é fácil, e separar o produto de volta nesses primos acredita-se ser muito difícil.</p>
      <p><b>Criando as chaves</b> (com primos pequenos, para que a aritmética possa ser conferida):</p>
      <ol>
        <li>Escolha os primos <i>p</i> = ${R.p}, <i>q</i> = ${R.q}. Então <i>n</i> = <i>pq</i> = ${R.n}.</li>
        <li>Calcule ${t("\\varphi = (p-1)(q-1)")} = ${R.p - 1} · ${R.q - 1} = ${R.phi}.</li>
        <li>Escolha <i>e</i> com ${t("\\gcd(e, \\varphi) = 1")}: <i>e</i> = ${R.e}.</li>
        <li>Encontre <i>d</i>, o inverso de <i>e</i> módulo φ (5.4): <i>d</i> = ${R.d}, pois ${R.e} · ${R.d} = ${R.e * R.d} = ${(R.e * R.d - 1) / R.phi} · ${R.phi} + 1.</li>
      </ol>
      <p>Publique a <b>chave pública</b> (<i>n</i>, <i>e</i>) = (${R.n}, ${R.e}). Mantenha em segredo a <b>chave privada</b> <i>d</i> = ${R.d}.</p>
      <p><b>Cifre</b> uma mensagem <i>m</i> &lt; <i>n</i>: ${t("c = m^e \\bmod n")}. Para <i>m</i> = ${R.m}: ${t(`${R.m}^{${R.e}} \\bmod ${R.n} = ${R.c}`)}.</p>
      <p><b>Decifre:</b> ${t("m = c^d \\bmod n")}: ${t(`${R.c}^{${R.d}} \\bmod ${R.n} = ${R.back}`)}, a mensagem de novo.</p>
      <p>Funciona porque ${t("ed \\equiv 1 \\pmod{\\varphi}")}, e o teorema de Fermat (na forma de Euler) faz ${t("m^{ed} \\equiv m \\pmod n")}. Para encontrar <i>d</i>, um atacante precisa de φ, que precisa de <i>p</i> e <i>q</i>. Aqui qualquer pessoa consegue fatorar ${R.n}; chaves reais usam primos com centenas de dígitos, para os quais nenhum método conhecido em computadores comuns termina em um tempo útil.</p>`,
    cam: cam('rsa'), lit: 'keys', look: {}, scene: 'rsa',
    fig: "Uma mensagem pelo RSA",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  clock: { text: "Os inteiros módulo 12: doze resíduos em um círculo, então contar além de 12 dá a volta.", facts: () => [['residues', 12]] },
  hand: { text: `O ponteiro avança ${M.ADD} horas a partir de ${M.START}.`, facts: () => [[`${M.START} + ${M.ADD}`, `${M.START + M.ADD} ≡ ${M.END}`]] },
  sieve: { text: `Os números de 1 a ${M.SIEVE_N}. Os múltiplos de ${M.SIEVERS.join(', ')} são riscados na sua vez; os que sobram (azul) são primos.`, facts: () => [['primes', M.PRIMES.length], ["primos do crivo", M.SIEVERS.join(', ')]] },
  rect: { text: `Um retângulo de ${M.GA} por ${M.GB}: seus lados são os dois números.`, facts: () => [['gcd', M.GCD], ['lcm', M.LCM]] },
  squares: { text: "Os maiores quadrados que cabem, cortados repetidamente. O tamanho do último quadrado divide todos os anteriores.", facts: s => [["quadrados cortados", M.gcdAt(at(s, 'gcd')).k], ["último lado", M.GCD]] },
  modTable: { text: "Os produtos a · b mod 7 para a, b = 1 a 6. Cada linha contém de 1 a 6 uma vez, então cada um tem inverso.", facts: s => { const r = M.tableAt(at(s, 'table')).r + 1; return [['row', r], ['inverse', M.inverse(r, M.P7)]]; } },
  residues: { text: "Os resíduos de 0 a 6 módulo 7.", facts: () => [['modulus', M.P7]] },
  powers: { text: `Potências de ${M.BASE} módulo ${M.P7}: cada passo multiplica por ${M.BASE}. Depois de ${M.P7 - 1} passos a potência é 1, como diz o teorema de Fermat.`, facts: s => { const k = Math.max(1, M.powersAt(at(s, 'powers')).k); return [['power', `3^${k} ≡ ${M.POWERS[k - 1]}`]]; } },
  message: { text: "A mensagem, codificada como um número menor que n.", facts: () => [['m', R.m]] },
  keys: { text: "A chave pública (n, e) cifra; a chave privada d decifra. d é o inverso de e módulo (p − 1)(q − 1).", facts: () => [['n', `${R.p} × ${R.q} = ${R.n}`], ['e', R.e], ['d', R.d]] },
  cipher: { text: "O texto cifrado: o que quem intercepta a mensagem vê.", facts: () => [['c', R.c]] },
};
